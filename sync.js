// Automatic Local + Supabase Cloud Sync Engine for JEE Sprint '27
// - Instant localStorage persistence + cross-tab storage sync (works offline)
// - Automatic debounced Supabase upsert, smart merge, focus/online pull & Realtime sync when signed in

const SUPABASE_URL = 'https://kypafzhjdwnhsiyltndw.supabase.co';
const SUPABASE_KEY = 'sb_publishable_p-5p3ZhELAxfZu7IaaC2rA_1vCIv22R';
const TABLE_NAME = 'jee_sprint_states';

let supabase = null;
let supabaseInitPromise = null;
let currentUser = null;
let realtimeChannel = null;
let pushTimer = null;
let pendingPush = false;
let isApplyingRemote = false;
let lastSyncedAt = null;
let syncStatus = 'local'; // 'local' | 'syncing' | 'synced' | 'offline' | 'error'
let syncErrorMsg = '';
let callbacks = {
  getState: () => ({}),
  applyMergedState: () => {},
  onStatusChange: () => {}
};

const STATUS_RANK = { 'not-started': 0, 'in-progress': 1, 'done': 2, 'revising': 3, 'mastered': 4 };

function setStatus(status, errMsg = '') {
  syncStatus = status;
  syncErrorMsg = errMsg;
  callbacks.onStatusChange(getSyncInfo());
}

export function getSyncInfo() {
  return {
    status: syncStatus,
    user: currentUser,
    email: currentUser?.email || null,
    lastSyncedAt,
    error: syncErrorMsg
  };
}

async function getClient() {
  if (supabase) return supabase;
  if (!supabaseInitPromise) {
    supabaseInitPromise = import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm')
      .then(({ createClient }) => {
        supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
          auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true
          }
        });
        return supabase;
      })
      .catch((err) => {
        supabaseInitPromise = null;
        throw err;
      });
  }
  return supabaseInitPromise;
}

function mergeById(listA = [], listB = []) {
  const map = new Map();
  for (const item of [...listA, ...listB]) {
    if (item && item.id) map.set(item.id, item);
  }
  return Array.from(map.values());
}

export function mergeStates(local, remote) {
  if (!remote || typeof remote !== 'object') return local;
  if (!local || typeof local !== 'object') return remote;

  const localTs = Number(local._updatedAt || 0);
  const remoteTs = Number(remote._updatedAt || 0);
  const newer = remoteTs > localTs ? remote : local;
  const older = remoteTs > localTs ? local : remote;

  // Syllabus: keep highest progress per chapter
  const syllabus = { ...(older.syllabus || {}) };
  for (const [cid, val] of Object.entries(newer.syllabus || {})) {
    const prev = syllabus[cid];
    if (!prev) {
      syllabus[cid] = val;
    } else {
      const prevRank = STATUS_RANK[prev.status] ?? 0;
      const valRank = STATUS_RANK[val.status] ?? 0;
      syllabus[cid] = {
        status: valRank >= prevRank ? val.status : prev.status,
        confidence: Math.max(prev.confidence || 0, val.confidence || 0),
        pyqDone: !!(prev.pyqDone || val.pyqDone),
        lastRevised: [prev.lastRevised, val.lastRevised].filter(Boolean).sort().pop() || null,
        revisions: Math.max(prev.revisions || 0, val.revisions || 0)
      };
    }
  }

  // Card progress: keep higher reps or newer dueAt
  const cardProgress = { ...(older.cardProgress || {}) };
  for (const [id, val] of Object.entries(newer.cardProgress || {})) {
    const prev = cardProgress[id];
    if (!prev || (val.reps || 0) > (prev.reps || 0) || ((val.reps || 0) === (prev.reps || 0) && (val.dueAt || 0) >= (prev.dueAt || 0))) {
      cardProgress[id] = val;
    }
  }

  // PYQ progress: merge per question, keeping newer/solved
  const pyqProgress = { ...(older.pyqProgress || {}), ...(newer.pyqProgress || {}) };

  // Short notes checklists: keep checked subtopics from both
  const snProgress = { ...(older.snProgress || {}) };
  for (const [cid, map] of Object.entries(newer.snProgress || {})) {
    snProgress[cid] = { ...(snProgress[cid] || {}), ...(map || {}) };
  }

  // Study consistency log: merge per date taking max activity
  const studyLog = { ...(older.studyLog || {}) };
  for (const [dt, v] of Object.entries(newer.studyLog || {})) {
    const prev = studyLog[dt];
    if (!prev) {
      studyLog[dt] = v;
    } else {
      studyLog[dt] = {
        mins: Math.max(prev.mins || 0, v.mins || 0),
        cards: Math.max(prev.cards || 0, v.cards || 0),
        pyqs: Math.max(prev.pyqs || 0, v.pyqs || 0),
        physics: Math.max(prev.physics || 0, v.physics || 0),
        chemistry: Math.max(prev.chemistry || 0, v.chemistry || 0),
        maths: Math.max(prev.maths || 0, v.maths || 0)
      };
    }
  }

  // Unified Chapter Vault checklists (lecture, notes, pyq, dpp)
  const vaultChecks = { ...(older.vaultChecks || {}) };
  for (const [cid, v] of Object.entries(newer.vaultChecks || {})) {
    const prev = vaultChecks[cid] || {};
    vaultChecks[cid] = {
      lecture: !!(prev.lecture || v.lecture),
      notes: !!(prev.notes || v.notes),
      pyq: !!(prev.pyq || v.pyq),
      dpp: !!(prev.dpp || v.dpp)
    };
  }

  // Personal chapter scratchpad notes (newer text wins per chapter, never wipe non-empty with empty)
  const chapterNotes = { ...(older.chapterNotes || {}) };
  for (const [cid, txt] of Object.entries(newer.chapterNotes || {})) {
    if (typeof txt === 'string' && (txt.length > 0 || !chapterNotes[cid])) chapterNotes[cid] = txt;
  }

  // Study Planner config & tasks
  const planner = newer.planner && Array.isArray(newer.planner.tasks)
    ? newer.planner
    : (older.planner || { dailyHours: 7, weakSubject: 'chemistry', mode: 'high-roi', tasks: [] });

  // Reviewed today: if same date, take max count; otherwise newer date
  let reviewedToday = newer.reviewedToday || older.reviewedToday;
  if (local.reviewedToday && remote.reviewedToday && local.reviewedToday.date === remote.reviewedToday.date) {
    reviewedToday = {
      date: local.reviewedToday.date,
      count: Math.max(local.reviewedToday.count || 0, remote.reviewedToday.count || 0)
    };
  }

  return {
    ...older,
    ...newer,
    syllabus,
    cardProgress,
    pyqProgress,
    snProgress,
    studyLog,
    vaultChecks,
    chapterNotes,
    planner,
    reviewedToday,
    bookmarks: newer.bookmarks || older.bookmarks || {},
    starredCards: newer.starredCards || older.starredCards || {},
    pyqBookmarks: newer.pyqBookmarks || older.pyqBookmarks || {},
    customCards: mergeById(older.customCards, newer.customCards),
    customNotes: mergeById(older.customNotes, newer.customNotes),
    mocks: mergeById(older.mocks, newer.mocks),
    mockReports: mergeById(older.mockReports, newer.mockReports),
    mistakes: mergeById(older.mistakes, newer.mistakes),
    _updatedAt: Math.max(localTs, remoteTs, Date.now())
  };
}

export async function pushStateNow() {
  if (!currentUser || isApplyingRemote) return false;
  if (!navigator.onLine) {
    pendingPush = true;
    setStatus('offline');
    return false;
  }
  clearTimeout(pushTimer);
  pushTimer = null;
  pendingPush = false;
  setStatus('syncing');

  try {
    const client = await getClient();
    const snapshot = callbacks.getState();
    const nowIso = new Date().toISOString();
    const { error } = await client
      .from(TABLE_NAME)
      .upsert(
        {
          user_id: currentUser.id,
          state: snapshot,
          updated_at: nowIso
        },
        { onConflict: 'user_id' }
      );
    if (error) throw error;
    lastSyncedAt = new Date();
    setStatus('synced');
    return true;
  } catch (err) {
    pendingPush = true;
    setStatus(navigator.onLine ? 'error' : 'offline', err?.message || 'Sync error');
    return false;
  }
}

export function scheduleCloudPush() {
  if (!currentUser || isApplyingRemote) return;
  if (!navigator.onLine) {
    pendingPush = true;
    setStatus('offline');
    return;
  }
  setStatus('syncing');
  clearTimeout(pushTimer);
  pushTimer = setTimeout(() => {
    pushStateNow();
  }, 900);
}

export async function pullAndMergeCloud(pushIfLocalNewer = true) {
  if (!currentUser) return false;
  if (!navigator.onLine) {
    setStatus('offline');
    return false;
  }
  setStatus('syncing');

  try {
    const client = await getClient();
    const { data, error } = await client
      .from(TABLE_NAME)
      .select('state, updated_at')
      .eq('user_id', currentUser.id)
      .maybeSingle();

    if (error) throw error;

    const local = callbacks.getState();
    if (data && data.state && Object.keys(data.state).length > 0) {
      const remoteState = {
        ...data.state,
        _updatedAt: Number(data.state._updatedAt || new Date(data.updated_at).getTime() || 0)
      };
      const localTs = Number(local._updatedAt || 0);
      const merged = mergeStates(local, remoteState);

      isApplyingRemote = true;
      try {
        callbacks.applyMergedState(merged);
      } finally {
        isApplyingRemote = false;
      }

      // If local had unsynced changes or newer timestamp, write merged copy back to cloud
      if (pushIfLocalNewer && (pendingPush || localTs > remoteState._updatedAt)) {
        await pushStateNow();
        return true;
      }
      lastSyncedAt = new Date();
      setStatus('synced');
      return true;
    } else if (pushIfLocalNewer) {
      // First-time cloud setup for this user: upload existing local progress automatically
      await pushStateNow();
      return true;
    }

    lastSyncedAt = new Date();
    setStatus('synced');
    return true;
  } catch (err) {
    setStatus(navigator.onLine ? 'error' : 'offline', err?.message || 'Pull failed');
    return false;
  }
}

async function subscribeRealtime() {
  unsubscribeRealtime();
  if (!currentUser) return;
  try {
    const client = await getClient();
    realtimeChannel = client
      .channel(`jee-sync-${currentUser.id}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: TABLE_NAME,
          filter: `user_id=eq.${currentUser.id}`
        },
        (payload) => {
          const remote = payload.new?.state;
          if (!remote) return;
          const local = callbacks.getState();
          const remoteTs = Number(remote._updatedAt || 0);
          const localTs = Number(local._updatedAt || 0);
          if (remoteTs <= localTs) return;
          const merged = mergeStates(local, remote);
          isApplyingRemote = true;
          try {
            callbacks.applyMergedState(merged);
            lastSyncedAt = new Date();
            setStatus('synced');
          } finally {
            isApplyingRemote = false;
          }
        }
      )
      .subscribe();
  } catch {
    // Realtime is best-effort; visibility/focus pull still keeps devices in sync
  }
}

function unsubscribeRealtime() {
  if (realtimeChannel && supabase) {
    try { supabase.removeChannel(realtimeChannel); } catch {}
  }
  realtimeChannel = null;
}

export async function signInWithGoogle() {
  const client = await getClient();
  const redirectTo = window.location.origin + window.location.pathname;
  const { data, error } = await client.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo }
  });
  if (error) throw error;
  return data;
}

export async function signInWithEmail(email, password) {
  const client = await getClient();
  const { data, error } = await client.auth.signInWithPassword({ email, password });
  if (error) throw error;
  currentUser = data.user;
  await pullAndMergeCloud(true);
  await subscribeRealtime();
  return data;
}

export async function signUpWithEmail(email, password) {
  const client = await getClient();
  const { data, error } = await client.auth.signUp({ email, password });
  if (error) throw error;
  if (data.session && data.user) {
    currentUser = data.user;
    await pullAndMergeCloud(true);
    await subscribeRealtime();
  }
  return data;
}

export async function signOutCloud() {
  unsubscribeRealtime();
  clearTimeout(pushTimer);
  pendingPush = false;
  currentUser = null;
  lastSyncedAt = null;
  try {
    const client = await getClient();
    await client.auth.signOut();
  } catch {}
  setStatus('local');
}

export async function initAutoSync(opts) {
  callbacks = { ...callbacks, ...opts };

  // 1. Instant cross-tab auto-sync in the same browser (even when offline or signed out)
  window.addEventListener('storage', (e) => {
    if (e.key === opts.storageKey && e.newValue) {
      try {
        const incoming = JSON.parse(e.newValue);
        const merged = mergeStates(callbacks.getState(), incoming);
        isApplyingRemote = true;
        try {
          callbacks.applyMergedState(merged, false);
        } finally {
          isApplyingRemote = false;
        }
      } catch {}
    }
  });

  // 2. Re-sync automatically when returning to tab or reconnecting
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && currentUser) {
      if (pendingPush) pushStateNow();
      else pullAndMergeCloud(false);
    }
  });

  window.addEventListener('online', () => {
    if (!currentUser) { setStatus('local'); return; }
    if (pendingPush) pushStateNow();
    else pullAndMergeCloud(true);
  });

  window.addEventListener('offline', () => {
    if (currentUser) setStatus('offline');
  });

  // 3. Silently restore Supabase session if signed in
  try {
    const client = await getClient();
    const { data } = await client.auth.getSession();
    if (data?.session?.user) {
      currentUser = data.session.user;
      // Clean OAuth hash/code params from URL bar after Google login redirect
      if (window.location.hash.includes('access_token') || window.location.search.includes('code=')) {
        try { window.history.replaceState({}, document.title, window.location.pathname); } catch {}
      }
      await pullAndMergeCloud(true);
      await subscribeRealtime();
    } else {
      setStatus('local');
    }

    client.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        const changed = !currentUser || currentUser.id !== session.user.id;
        currentUser = session.user;
        if (window.location.hash.includes('access_token') || window.location.search.includes('code=')) {
          try { window.history.replaceState({}, document.title, window.location.pathname); } catch {}
        }
        if (changed) {
          await pullAndMergeCloud(true);
          await subscribeRealtime();
        }
      } else if (event === 'SIGNED_OUT') {
        unsubscribeRealtime();
        currentUser = null;
        lastSyncedAt = null;
        setStatus('local');
      }
    });
  } catch {
    setStatus('local');
  }
}
