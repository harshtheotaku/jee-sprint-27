import { SYLLABUS_DATA } from './data/syllabus.js';
import { PHYSICS_NOTES } from './data/physics.js';
import { CHEMISTRY_NOTES } from './data/chemistry.js';
import { MATHS_NOTES } from './data/maths.js';
import { ALL_CHAPTER_FLASHCARDS } from './data/flashcards/index.js';
import { DIAGRAMS } from './data/diagrams.js';
import { NTA_PORTAL_LINKS, PYP_ARCHIVE, BUILTIN_MOCK_TESTS } from './data/mock_tests.js';

const STORAGE_KEY = 'jeeSprint27_state_v2';
const BASE_NOTES = [...PHYSICS_NOTES, ...CHEMISTRY_NOTES, ...MATHS_NOTES];
const ERROR_TYPES = [
  'Silly / Calc Mistake',
  'Forgot Formula',
  'Conceptual Gap',
  'Misread Question',
  'Time Pressure'
];

// ==================== STATE ====================
function defaultState() {
  return {
    theme: 'light',
    targetDate: '2027-01-22',
    syllabus: {},
    bookmarks: {},
    customNotes: [],
    customCards: [],
    cardProgress: {},
    reviewedToday: { date: todayISO(), count: 0 },
    mocks: [],
    mockReports: [],   // Full auto-analysis reports from completed CBT mocks or OMR analyzer
    mistakes: []
  };
}

let state = loadState();
let ui = {
  view: 'dashboard',
  notesSubject: 'all',
  notesSearch: '',
  bookmarksOnly: false,
  blurMode: false,

  // Flashcards state
  fcMode: 'browser',       // 'browser' | 'player'
  fcSubject: 'all',
  fcTagFilter: 'all',
  fcChapterSearch: '',
  fcActiveChapterId: null, // chapterId or '__ALL_GRAPHS__'
  fcActiveDeckTag: 'all',
  fcCramMode: false,
  fcShuffledOrder: null,
  fcCurrentId: null,
  fcFlipped: false,

  // Syllabus state
  sylSubject: 'all',
  sylSmart: 'all',
  sylSearch: '',

  // Mocks state
  mocksSubtab: 'cbt-hub',  // 'cbt-hub' | 'auto-report' | 'mock-log' | 'mistake-log'
  activeReportId: null,
  reviewFilter: 'all',     // 'all' | 'wrong' | 'skipped' | 'correct'
  mistakeSubject: 'all',
  mistakeStatus: 'open'
};

// Active CBT Session (in-memory while exam is running)
let cbt = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('jeeSprint27_state_v1');
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const merged = { ...defaultState(), ...parsed };
    if (!merged.reviewedToday || merged.reviewedToday.date !== todayISO()) {
      merged.reviewedToday = { date: todayISO(), count: 0 };
    }
    return merged;
  } catch {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function todayISO() {
  const d = new Date();
  const tzOffset = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - tzOffset).toISOString().slice(0, 10);
}

function daysBetween(dateStrA, dateStrB) {
  if (!dateStrA || !dateStrB) return null;
  const a = new Date(dateStrA + 'T00:00:00');
  const b = new Date(dateStrB + 'T00:00:00');
  return Math.round((b - a) / 86400000);
}

function escapeHTML(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderMath(el = document.body) {
  if (typeof window.renderMathInElement === 'function') {
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false },
          { left: '\\[', right: '\\]', display: true }
        ],
        throwOnError: false
      });
    } catch { /* fallback to plain text */ }
  }
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => { t.hidden = true; }, 2800);
}

function estimatePercentile(totalOutOf300) {
  if (totalOutOf300 >= 260) return '99.9+';
  if (totalOutOf300 >= 230) return '99.7–99.9';
  if (totalOutOf300 >= 200) return '99.3–99.6';
  if (totalOutOf300 >= 180) return '98.8–99.2';
  if (totalOutOf300 >= 160) return '98.0–98.7';
  if (totalOutOf300 >= 140) return '96.8–97.9';
  if (totalOutOf300 >= 120) return '95.0–96.7';
  if (totalOutOf300 >= 100) return '92.0–94.9';
  if (totalOutOf300 >= 80)  return '88.0–91.9';
  return '< 88';
}

function getAllCards() {
  return [...ALL_CHAPTER_FLASHCARDS, ...state.customCards];
}

function isCardDue(card, now = Date.now()) {
  const prog = state.cardProgress[card.id];
  return !prog || prog.dueAt <= now;
}

function isGraphOrDiagramCard(card) {
  return !!(card.diagram || card.frontDiagram || card.tag === 'Graph' || card.tag === 'Diagram');
}

function getChapterState(id) {
  return state.syllabus[id] || {
    status: 'not-started',
    confidence: 3,
    pyqDone: false,
    lastRevised: null,
    revisions: 0
  };
}

// ==================== NAVIGATION & THEME ====================
function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
}

function updateCountdown() {
  const diff = daysBetween(todayISO(), state.targetDate);
  document.getElementById('daysLeftNum').textContent = diff >= 0 ? diff : 0;
  const d = new Date(state.targetDate + 'T00:00:00');
  document.getElementById('targetDateLabel').textContent = d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
}

function switchView(viewName) {
  ui.view = viewName;
  document.querySelectorAll('.nav-item, .bnav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });
  document.querySelectorAll('.view').forEach(sec => {
    sec.classList.toggle('active', sec.id === `view-${viewName}`);
  });
  window.scrollTo({ top: 0, behavior: 'instant' });
  renderCurrentView();
}

function renderCurrentView() {
  updateDueBadge();
  if (ui.view === 'dashboard') renderDashboard();
  if (ui.view === 'flashcards') renderFlashcardsView();
  if (ui.view === 'notes') renderNotes();
  if (ui.view === 'mocks') renderMocksView();
  if (ui.view === 'syllabus') renderSyllabus();
}

function updateDueBadge() {
  const total = getAllCards().length;
  document.getElementById('dueBadge').textContent = total;
}

// ==================== SIDEBAR FOCUS TIMER ====================
let timerState = { totalSecs: 25 * 60, remainingSecs: 25 * 60, running: false, interval: null };

function formatTime(secs) {
  const s = Math.max(0, Math.floor(secs));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  const pad = n => String(n).padStart(2, '0');
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(rem)}` : `${pad(m)}:${pad(rem)}`;
}

function updateTimerUI() {
  document.getElementById('timerDisplay').textContent = formatTime(timerState.remainingSecs);
  document.getElementById('timerToggleBtn').textContent = timerState.running ? 'Pause' : 'Start';
}

function beepDone() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 660;
    gain.gain.value = 0.12;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.35);
  } catch { /* ignore */ }
}

function toggleTimer() {
  if (timerState.running) {
    clearInterval(timerState.interval);
    timerState.running = false;
  } else {
    if (timerState.remainingSecs <= 0) timerState.remainingSecs = timerState.totalSecs;
    timerState.running = true;
    timerState.interval = setInterval(() => {
      timerState.remainingSecs--;
      updateTimerUI();
      if (timerState.remainingSecs <= 0) {
        clearInterval(timerState.interval);
        timerState.running = false;
        updateTimerUI();
        beepDone();
        showToast('Session complete! Take a short break.');
      }
    }, 1000);
  }
  updateTimerUI();
}

function setTimerPreset(mins, label) {
  clearInterval(timerState.interval);
  timerState.running = false;
  timerState.totalSecs = mins * 60;
  timerState.remainingSecs = mins * 60;
  document.getElementById('timerModeLabel').textContent = label;
  updateTimerUI();
}

// ==================== DASHBOARD ====================
function computeSubjectStats(subjectFilter = null) {
  const list = subjectFilter ? SYLLABUS_DATA.filter(c => c.subject === subjectFilter) : SYLLABUS_DATA;
  let weightedEarned = 0, weightedTotal = 0, doneCount = 0;
  for (const ch of list) {
    const w = ch.weight === 1 ? 3 : ch.weight === 2 ? 2 : 1;
    weightedTotal += w;
    const cs = getChapterState(ch.id);
    if (cs.status === 'mastered') { weightedEarned += w; doneCount++; }
    else if (cs.status === 'done') { weightedEarned += w * 0.8; doneCount++; }
    else if (cs.status === 'revising') { weightedEarned += w * 0.45; }
  }
  return {
    pct: weightedTotal ? Math.round((weightedEarned / weightedTotal) * 100) : 0,
    doneCount,
    totalCount: list.length
  };
}

function renderDashboard() {
  const overall = computeSubjectStats();
  document.getElementById('kpiReadiness').textContent = `${overall.pct}%`;
  document.getElementById('kpiChaptersDone').textContent = `${overall.doneCount} / ${overall.totalCount} chapters done`;
  const heroPct = document.getElementById('heroReadinessPct');
  const heroArc = document.getElementById('heroReadinessArc');
  if (heroPct) heroPct.textContent = `${overall.pct}%`;
  if (heroArc) {
    const circ = 314.16;
    heroArc.style.strokeDashoffset = String(circ * (1 - overall.pct / 100));
  }

  const allCards = getAllCards();
  document.getElementById('kpiDueCards').textContent = allCards.length.toLocaleString();
  if (state.reviewedToday.date !== todayISO()) state.reviewedToday = { date: todayISO(), count: 0 };
  const mastered = allCards.filter(c => (state.cardProgress[c.id]?.intervalDays || 0) >= 7).length;
  document.getElementById('kpiReviewedToday').textContent = `${state.reviewedToday.count} reviewed today · ${mastered} strong`;

  const sortedMocks = [...state.mocks].sort((a, b) => a.date.localeCompare(b.date));
  const latest = sortedMocks[sortedMocks.length - 1];
  if (latest) {
    const tot = latest.phy + latest.chem + latest.math;
    document.getElementById('kpiLatestMock').textContent = `${tot} / 300`;
    document.getElementById('kpiEstPercentile').textContent = `Est. ~${estimatePercentile(tot)} %ile (${latest.name})`;
  } else {
    document.getElementById('kpiLatestMock').textContent = '—';
    document.getElementById('kpiEstPercentile').textContent = 'Take an NTA CBT mock to auto-analyze';
  }

  const openMistakes = state.mistakes.filter(m => !m.resolved);
  document.getElementById('kpiOpenMistakes').textContent = openMistakes.length;
  if (openMistakes.length) {
    const counts = {};
    openMistakes.forEach(m => { counts[m.type] = (counts[m.type] || 0) + 1; });
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    document.getElementById('kpiTopErrorType').textContent = `Top leak: ${top[0]} (${top[1]})`;
  } else {
    document.getElementById('kpiTopErrorType').textContent = 'Auto-captured from completed mocks';
  }

  const subjects = [
    { key: 'physics', label: 'Physics' },
    { key: 'chemistry', label: 'Chemistry' },
    { key: 'maths', label: 'Mathematics' }
  ];
  document.getElementById('subjectBars').innerHTML = subjects.map(s => {
    const st = computeSubjectStats(s.key);
    return `
      <div class="sub-bar-row">
        <div class="sub-bar-top">
          <span>${s.label}</span>
          <span>${st.pct}% <span style="color:var(--ink-muted);font-weight:500;">(${st.doneCount}/${st.totalCount})</span></span>
        </div>
        <div class="sub-bar-track"><div class="sub-bar-fill ${s.key}" style="width:${st.pct}%"></div></div>
      </div>
    `;
  }).join('');

  const recs = [
    {
      tagClass: 'tier1',
      tag: 'MOCK',
      text: `Take a built-in NTA CBT Mock (${BUILTIN_MOCK_TESTS[0].title}) for instant chapter-wise auto-analysis`,
      actionLabel: 'Launch',
      onClick: `window.__startCbt('${BUILTIN_MOCK_TESTS[0].id}')`
    }
  ];

  const today = todayISO();
  const tier1Needing = SYLLABUS_DATA
    .filter(c => c.weight === 1)
    .map(c => {
      const cs = getChapterState(c.id);
      const staleDays = cs.lastRevised ? daysBetween(cs.lastRevised, today) : 999;
      let score = (cs.confidence <= 2 ? 40 : 0) + (cs.status === 'not-started' ? 30 : 0) + (!cs.pyqDone ? 20 : 0) + (staleDays > 10 ? 15 : 0);
      return { ...c, cs, score };
    })
    .filter(c => c.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  tier1Needing.forEach(ch => {
    recs.push({
      tagClass: ch.subject,
      tag: ch.subject.slice(0, 4),
      text: `Revise Tier-1 Deck: ${ch.name} (35+ cards)`,
      actionLabel: 'Study Deck',
      onClick: `window.__openChapterDeck('${ch.id}', false)`
    });
  });

  if (openMistakes.length) {
    recs.push({
      tagClass: 'tier1',
      tag: 'ERRORS',
      text: `Fix ${openMistakes.length} open mistakes & convert traps into flashcards`,
      actionLabel: 'Inspect',
      onClick: `window.__jumpMocksSubtab('mistake-log')`
    });
  }

  document.getElementById('roiRecommendations').innerHTML = recs.slice(0, 5).map(r => `
    <li class="action-item">
      <div class="action-item-left">
        <span class="tag ${r.tagClass}">${r.tag}</span>
        <span>${escapeHTML(r.text)}</span>
      </div>
      <button class="btn btn-secondary btn-sm" onclick="${r.onClick}">${r.actionLabel}</button>
    </li>
  `).join('');

  renderMockSVGChart(document.getElementById('dashMockChart'), sortedMocks);
}

function renderMockSVGChart(container, sortedMocks) {
  if (!sortedMocks.length) {
    container.innerHTML = `<div class="empty-state">No mocks completed yet. Start any <strong>NTA CBT Mock</strong> or use the <strong>External NTA OMR Analyzer</strong> to plot your trajectory automatically.</div>`;
    return;
  }
  const w = 720, h = 195, padL = 42, padR = 24, padT = 18, padB = 34;
  const plotW = w - padL - padR, plotH = h - padT - padB, maxScore = 300;
  const pts = sortedMocks.map((m, i) => {
    const total = m.phy + m.chem + m.math;
    const x = sortedMocks.length === 1 ? padL + plotW / 2 : padL + (i / (sortedMocks.length - 1)) * plotW;
    const y = padT + plotH - (Math.max(0, Math.min(total, maxScore)) / maxScore) * plotH;
    return { x, y, total, m };
  });
  const grid = [0, 100, 150, 200, 250, 300].map(v => {
    const y = padT + plotH - (v / maxScore) * plotH;
    return `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="var(--border)" stroke-dasharray="${v === 200 ? '4,3' : '0'}"/>
            <text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="var(--ink-muted)" font-size="10.5" font-family="JetBrains Mono">${v}</text>`;
  }).join('');
  const poly = pts.length > 1 ? `<polyline fill="none" stroke="var(--phy)" stroke-width="2.6" stroke-linejoin="round" points="${pts.map(p => `${p.x},${p.y}`).join(' ')}"/>` : '';
  const area = pts.length > 1 ? `<polygon fill="var(--phy-soft)" opacity="0.6" points="${padL},${padT + plotH} ${pts.map(p => `${p.x},${p.y}`).join(' ')} ${pts[pts.length - 1].x},${padT + plotH}"/>` : '';
  const dots = pts.map(p => `
    <g>
      <circle cx="${p.x}" cy="${p.y}" r="5" fill="var(--surface)" stroke="var(--phy)" stroke-width="2.5">
        <title>${escapeHTML(p.m.name)}: ${p.total}/300 (P:${p.m.phy} C:${p.m.chem} M:${p.m.math})</title>
      </circle>
      <text x="${p.x}" y="${p.y - 10}" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700" font-family="JetBrains Mono">${p.total}</text>
      <text x="${p.x}" y="${h - 10}" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5">${escapeHTML(p.m.name.slice(0, 12))}</text>
    </g>`).join('');
  container.innerHTML = `<svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;max-height:220px;">${grid}${area}${poly}${dots}</svg>`;
}

// ==================== CHAPTER-WISE FLASHCARDS ====================
function renderFlashcardsView() {
  const browserEl = document.getElementById('fcBrowserView');
  const playerEl = document.getElementById('fcPlayerView');
  if (ui.fcMode === 'browser') {
    browserEl.hidden = false;
    playerEl.hidden = true;
    renderChapterDeckBrowser();
  } else {
    browserEl.hidden = true;
    playerEl.hidden = false;
    renderFlashcardPlayer();
  }
}

function renderChapterDeckBrowser() {
  const allCards = getAllCards();
  const graphCount = allCards.filter(isGraphOrDiagramCard).length;
  document.getElementById('fcBankSubtitle').textContent =
    `${allCards.length.toLocaleString()} total cards across ${SYLLABUS_DATA.length} chapters (${graphCount} with graphs/diagrams) — tap any chapter to study.`;

  const q = ui.fcChapterSearch.trim().toLowerCase();
  const now = Date.now();

  // Group cards by chapterId
  const byChapter = new Map();
  for (const c of allCards) {
    const cid = c.chapterId || 'custom';
    if (!byChapter.has(cid)) byChapter.set(cid, []);
    byChapter.get(cid).push(c);
  }

  const decks = SYLLABUS_DATA
    .filter(ch => ui.fcSubject === 'all' || ch.subject === ui.fcSubject)
    .map(ch => {
      let cards = byChapter.get(ch.id) || [];
      if (ui.fcTagFilter === 'Graph') {
        cards = cards.filter(isGraphOrDiagramCard);
      } else if (ui.fcTagFilter !== 'all') {
        cards = cards.filter(c => c.tag === ui.fcTagFilter);
      }
      if (q) {
        const nameMatch = `${ch.name} ${ch.topic}`.toLowerCase().includes(q);
        if (!nameMatch) {
          cards = cards.filter(c => `${c.front} ${c.back}`.toLowerCase().includes(q));
        }
      }
      const due = cards.filter(c => isCardDue(c, now)).length;
      const strong = cards.filter(c => (state.cardProgress[c.id]?.intervalDays || 0) >= 7).length;
      const diagrams = cards.filter(isGraphOrDiagramCard).length;
      return { ch, cards, due, strong, diagrams };
    })
    .filter(d => d.cards.length > 0);

  const grid = document.getElementById('fcChapterGrid');
  if (!decks.length) {
    grid.innerHTML = `<div class="card empty-state">No chapter decks match your filter. Try changing the card type or search term.</div>`;
    return;
  }

  grid.innerHTML = decks.map(({ ch, cards, due, strong, diagrams }) => {
    const pct = cards.length ? Math.round((strong / cards.length) * 100) : 0;
    const tierClass = `tier${ch.weight}`;
    const tierTxt = ch.weight === 1 ? 'Tier 1' : ch.weight === 2 ? 'Tier 2' : 'Tier 3';
    return `
      <article class="deck-card subj-${ch.subject}">
        <div class="deck-card-top">
          <span class="tag ${ch.subject}">${ch.subject}</span>
          <div style="display:flex;gap:5px;align-items:center;">
            ${diagrams ? `<span class="pill-muted">${diagrams} Visuals</span>` : ''}
            <span class="tag ${tierClass}">${tierTxt}</span>
          </div>
        </div>
        <div class="deck-card-title">${escapeHTML(ch.name)}</div>
        <div class="deck-card-stats">
          <span>${cards.length} cards</span>
          <span>·</span>
          <span style="color:var(--phy);font-weight:700;">${due} due</span>
          <span>·</span>
          <span style="color:var(--chem);">${pct}% strong</span>
        </div>
        <div class="deck-mini-bar"><div class="deck-mini-fill" style="width:${pct}%"></div></div>
        <div class="deck-card-actions">
          <button class="btn btn-primary btn-sm" data-open-deck="${ch.id}" data-cram="0">Study Due (${due})</button>
          <button class="btn btn-secondary btn-sm" data-open-deck="${ch.id}" data-cram="1">Cram All (${cards.length})</button>
        </div>
      </article>
    `;
  }).join('');
}

function openChapterDeck(chapterId, cramMode = false) {
  ui.fcMode = 'player';
  ui.fcActiveChapterId = chapterId;
  ui.fcCramMode = cramMode;
  ui.fcActiveDeckTag = 'all';
  ui.fcShuffledOrder = null;
  ui.fcCurrentId = null;
  ui.fcFlipped = false;
  switchView('flashcards');
}

function getActiveDeckAllCards() {
  const all = getAllCards();
  let list;
  if (ui.fcActiveChapterId === '__ALL_GRAPHS__') {
    list = all.filter(isGraphOrDiagramCard);
  } else {
    list = all.filter(c => c.chapterId === ui.fcActiveChapterId);
  }
  if (ui.fcActiveDeckTag === 'Graph') {
    list = list.filter(isGraphOrDiagramCard);
  } else if (ui.fcActiveDeckTag !== 'all') {
    list = list.filter(c => c.tag === ui.fcActiveDeckTag);
  }
  if (ui.fcShuffledOrder) {
    const idxMap = new Map(ui.fcShuffledOrder.map((id, i) => [id, i]));
    list = [...list].sort((a, b) => (idxMap.get(a.id) ?? 99999) - (idxMap.get(b.id) ?? 99999));
  }
  return list;
}

function getActiveDeckQueue() {
  const list = getActiveDeckAllCards();
  if (ui.fcCramMode) return list;
  const now = Date.now();
  return list.filter(c => isCardDue(c, now));
}

function renderFlashcardPlayer() {
  const ch = SYLLABUS_DATA.find(c => c.id === ui.fcActiveChapterId);
  document.getElementById('fcDeckTitle').textContent =
    ui.fcActiveChapterId === '__ALL_GRAPHS__'
      ? 'All Graphs & Diagrams Visual Drill'
      : (ch ? ch.name : 'Chapter Deck');

  document.querySelectorAll('#fcDeckTagTabs .seg-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.tag === ui.fcActiveDeckTag);
  });

  const allInDeck = getActiveDeckAllCards();
  const queue = getActiveDeckQueue();
  const now = Date.now();
  const dueCount = allInDeck.filter(c => isCardDue(c, now)).length;
  const strongCount = allInDeck.filter(c => (state.cardProgress[c.id]?.intervalDays || 0) >= 7).length;

  document.getElementById('fcQueueStats').textContent = `${dueCount} due · ${strongCount}/${allInDeck.length} strong`;
  document.getElementById('cramModeBtn').textContent = ui.fcCramMode ? 'Mode: Cram All' : 'Mode: Due Queue';

  const stage = document.getElementById('flashcardStage');
  const pctDone = allInDeck.length ? Math.round(((allInDeck.length - dueCount) / allInDeck.length) * 100) : 100;
  document.getElementById('fcDeckProgressFill').style.width = `${ui.fcCramMode ? 100 : pctDone}%`;

  if (!queue.length) {
    ui.fcCurrentId = null;
    stage.innerHTML = `
      <div class="card empty-state" style="padding:44px 24px;">
        <h2 style="margin-bottom:8px;">Chapter Queue Complete! 🎉</h2>
        <p style="margin-bottom:18px;">You've finished all due cards in this filter (${allInDeck.length} cards total). Switch to <strong>Cram All</strong> to keep drilling or return to all chapters.</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <button class="btn btn-primary" id="switchToCramInline">Cram All (${allInDeck.length})</button>
          <button class="btn btn-secondary" id="returnDecksInline">← All Chapters</button>
        </div>
      </div>
    `;
    document.getElementById('switchToCramInline')?.addEventListener('click', () => {
      ui.fcCramMode = true;
      renderFlashcardPlayer();
    });
    document.getElementById('returnDecksInline')?.addEventListener('click', () => {
      ui.fcMode = 'browser';
      renderFlashcardsView();
    });
    return;
  }

  let card = queue.find(c => c.id === ui.fcCurrentId);
  if (!card) {
    card = queue[0];
    ui.fcCurrentId = card.id;
    ui.fcFlipped = false;
  }

  const pos = queue.indexOf(card) + 1;
  const prog = state.cardProgress[card.id] || { intervalDays: 0, ease: 2.5, reps: 0 };
  const nextGood = prog.reps === 0 ? 1 : prog.reps === 1 ? 3 : Math.round(prog.intervalDays * prog.ease);
  const nextEasy = Math.max(4, Math.round((prog.intervalDays || 2) * prog.ease * 1.4));
  const isCustom = state.customCards.some(c => c.id === card.id);
  const frontSvg = card.frontDiagram && DIAGRAMS[card.frontDiagram] ? DIAGRAMS[card.frontDiagram] : '';
  const backSvg = card.diagram && DIAGRAMS[card.diagram] ? DIAGRAMS[card.diagram] : '';

  stage.innerHTML = `
    <div class="fc-card" id="activeFlashcard">
      <div>
        <div class="fc-card-meta">
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
            <span class="tag ${card.subject}">${card.subject}</span>
            ${card.tag ? `<span class="tag tier2">${escapeHTML(card.tag)}</span>` : ''}
            <span class="fc-chapter">${escapeHTML(card.chapter)}</span>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="pill-muted">${pos} / ${queue.length}</span>
            ${isCustom ? `<button class="btn btn-ghost btn-sm" id="delCurrentCardBtn" title="Delete custom card">✕</button>` : ''}
          </div>
        </div>
        <div class="fc-front">${escapeHTML(card.front)}</div>
        ${frontSvg}
        ${ui.fcFlipped ? `
          <div class="fc-divider"></div>
          <div class="fc-back">${escapeHTML(card.back)}</div>
          ${backSvg}
        ` : ''}
      </div>
      ${!ui.fcFlipped
        ? `<div class="fc-hint">Tap card or press <kbd>Space</kbd> to reveal answer</div>`
        : `<div class="fc-hint">Rate below or swipe right (Good) / left (Again)</div>`
      }
    </div>

    ${ui.fcFlipped ? `
      <div class="fc-rating-bar">
        <button class="rate-btn again" data-grade="1"><strong>1 · Again</strong><span>5 min</span></button>
        <button class="rate-btn hard" data-grade="2"><strong>2 · Hard</strong><span>1 day</span></button>
        <button class="rate-btn good" data-grade="3"><strong>3 · Good</strong><span>${nextGood}d</span></button>
        <button class="rate-btn easy" data-grade="4"><strong>4 · Easy</strong><span>${nextEasy}d</span></button>
      </div>
    ` : `
      <div style="display:flex;justify-content:space-between;margin-top:12px;">
        <button class="btn btn-ghost btn-sm" id="fcPrevBtn">← Previous</button>
        <button class="btn btn-primary" id="fcFlipBtn">Show Answer</button>
        <button class="btn btn-ghost btn-sm" id="fcSkipBtn">Skip →</button>
      </div>
    `}
  `;

  renderMath(stage);

  const cardEl = document.getElementById('activeFlashcard');
  // Tap to flip + Tablet Touch Swipe (left = Again, right = Good when flipped)
  let touchX = null;
  cardEl?.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  cardEl?.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 65 && ui.fcFlipped) {
      gradeCurrentCard(dx > 0 ? 3 : 1);
    }
  });

  cardEl?.addEventListener('click', (e) => {
    if (e.target.closest('#delCurrentCardBtn')) return;
    if (!ui.fcFlipped) {
      ui.fcFlipped = true;
      renderFlashcardPlayer();
    }
  });
  document.getElementById('fcFlipBtn')?.addEventListener('click', () => {
    ui.fcFlipped = true;
    renderFlashcardPlayer();
  });
  document.getElementById('fcPrevBtn')?.addEventListener('click', () => stepCard(-1));
  document.getElementById('fcSkipBtn')?.addEventListener('click', () => stepCard(1));
  document.getElementById('delCurrentCardBtn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    state.customCards = state.customCards.filter(c => c.id !== card.id);
    delete state.cardProgress[card.id];
    ui.fcCurrentId = null;
    saveState();
    showToast('Custom flashcard deleted.');
    renderFlashcardPlayer();
  });
  stage.querySelectorAll('.rate-btn').forEach(btn => {
    btn.addEventListener('click', () => gradeCurrentCard(Number(btn.dataset.grade)));
  });
}

function stepCard(delta) {
  const queue = getActiveDeckQueue();
  if (queue.length <= 1) return;
  const idx = queue.findIndex(c => c.id === ui.fcCurrentId);
  ui.fcCurrentId = queue[(idx + delta + queue.length) % queue.length].id;
  ui.fcFlipped = false;
  renderFlashcardPlayer();
}

function gradeCurrentCard(grade) {
  const queue = getActiveDeckQueue();
  const card = queue.find(c => c.id === ui.fcCurrentId);
  if (!card) return;

  const now = Date.now();
  const prev = state.cardProgress[card.id] || { intervalDays: 0, ease: 2.5, reps: 0 };
  let { intervalDays, ease, reps } = prev;
  let dueAt;

  if (grade === 1) {
    reps = 0; intervalDays = 0; ease = Math.max(1.3, ease - 0.2); dueAt = now + 5 * 60 * 1000;
  } else if (grade === 2) {
    reps = Math.max(1, reps); intervalDays = 1; ease = Math.max(1.3, ease - 0.12); dueAt = now + 86400000;
  } else if (grade === 3) {
    intervalDays = reps === 0 ? 1 : reps === 1 ? 3 : Math.round(intervalDays * ease);
    reps += 1; dueAt = now + intervalDays * 86400000;
  } else {
    intervalDays = Math.max(4, Math.round((intervalDays || 2) * ease * 1.4));
    ease = Math.min(3.0, ease + 0.12); reps += 1; dueAt = now + intervalDays * 86400000;
  }

  state.cardProgress[card.id] = { dueAt, intervalDays, ease, reps };
  if (state.reviewedToday.date !== todayISO()) state.reviewedToday = { date: todayISO(), count: 0 };
  state.reviewedToday.count += 1;
  saveState();

  const nextQueue = getActiveDeckQueue();
  if (ui.fcCramMode && nextQueue.length > 1) {
    const idx = nextQueue.findIndex(c => c.id === card.id);
    ui.fcCurrentId = nextQueue[(idx + 1) % nextQueue.length].id;
  } else {
    const diff = nextQueue.find(c => c.id !== card.id);
    ui.fcCurrentId = diff ? diff.id : (nextQueue[0]?.id || null);
  }
  ui.fcFlipped = false;
  renderFlashcardPlayer();
}

// ==================== FORMULA SHEETS ====================
function renderNotes() {
  const container = document.getElementById('notesContainer');
  const q = ui.notesSearch.trim().toLowerCase();

  const sheets = BASE_NOTES.map(sheet => ({
    ...sheet,
    items: sheet.items.map((it, idx) => ({ ...it, key: `${sheet.id}::${idx}`, isCustom: false }))
  }));

  if (state.customNotes.length) {
    ['physics', 'chemistry', 'maths'].forEach(subj => {
      const mine = state.customNotes.filter(n => n.subject === subj);
      if (mine.length) {
        sheets.unshift({
          id: `custom-${subj}`,
          syllabusId: null,
          subject: subj,
          title: `My Custom ${subj.charAt(0).toUpperCase() + subj.slice(1)} Formulas`,
          weight: 1,
          avgQs: 'Personal',
          summary: 'Formulas and shortcuts you added yourself.',
          items: mine.map(n => ({
            key: `custom::${n.id}`,
            customId: n.id,
            label: `${n.chapterTitle ? n.chapterTitle + ' — ' : ''}${n.label}`,
            formula: n.formula,
            note: n.note,
            isCustom: true
          })),
          traps: []
        });
      }
    });
  }

  const filtered = sheets
    .filter(s => ui.notesSubject === 'all' || s.subject === ui.notesSubject)
    .map(s => {
      const matchedItems = s.items.filter(it => {
        if (ui.bookmarksOnly && !state.bookmarks[it.key]) return false;
        if (!q) return true;
        return `${s.title} ${it.label} ${it.formula} ${it.note}`.toLowerCase().includes(q);
      });
      const trapsMatch = !q || (s.traps || []).some(t => t.toLowerCase().includes(q));
      if (matchedItems.length === 0 && (!trapsMatch || ui.bookmarksOnly)) return null;
      return { ...s, items: matchedItems.length ? matchedItems : s.items };
    })
    .filter(Boolean);

  if (!filtered.length) {
    container.innerHTML = `<div class="card empty-state">No formulas match your filter.</div>`;
    return;
  }

  container.innerHTML = filtered.map(sheet => {
    const cs = sheet.syllabusId ? getChapterState(sheet.syllabusId) : null;
    const revText = cs && cs.lastRevised ? `Revised ${cs.lastRevised}` : 'Not marked revised';
    return `
      <article class="note-sheet">
        <div class="note-sheet-head">
          <div>
            <div class="note-meta-badges">
              <span class="tag ${sheet.subject}">${sheet.subject}</span>
              <span class="tag tier1">${escapeHTML(sheet.avgQs)}</span>
              ${cs ? `<span class="pill-muted">${revText}</span>` : ''}
            </div>
            <h2 class="note-sheet-title">${escapeHTML(sheet.title)}</h2>
            <p class="note-sheet-summary">${escapeHTML(sheet.summary)}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${sheet.syllabusId ? `<button class="btn btn-secondary btn-sm" onclick="window.__openChapterDeck('${sheet.syllabusId}', false)">⚡ Study Cards</button>` : ''}
            ${sheet.syllabusId ? `<button class="btn btn-secondary btn-sm" data-revise-sheet="${sheet.syllabusId}">✓ Mark Revised</button>` : ''}
          </div>
        </div>
        <div class="formula-list">
          ${sheet.items.map(it => {
            const starred = !!state.bookmarks[it.key];
            return `
              <div class="formula-item">
                <div class="formula-top">
                  <span class="formula-label">${escapeHTML(it.label)}</span>
                  <div style="display:flex;gap:4px;align-items:center;">
                    ${it.isCustom ? `<button class="btn btn-ghost btn-sm" style="padding:2px 6px;" data-del-custom-note="${it.customId}">✕</button>` : ''}
                    <button class="star-btn ${starred ? 'starred' : ''}" data-bookmark="${it.key}">${starred ? '★' : '☆'}</button>
                  </div>
                </div>
                <div class="formula-math">${escapeHTML(it.formula)}</div>
                ${it.note ? `<div class="formula-note">${escapeHTML(it.note)}</div>` : ''}
              </div>
            `;
          }).join('')}
        </div>
        ${sheet.traps && sheet.traps.length ? `
          <div class="traps-box">
            <div class="traps-title">⚠ JEE Main Traps & Exceptions</div>
            <ul>${sheet.traps.map(t => `<li>${escapeHTML(t)}</li>`).join('')}</ul>
          </div>
        ` : ''}
      </article>
    `;
  }).join('');

  renderMath(container);
}

// ==================== NTA MOCKS, CBT ENGINE & AUTO-ANALYZER ====================
function renderMocksView() {
  document.querySelectorAll('#mocksSubtabs .seg-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.subtab === ui.mocksSubtab);
  });
  ['cbt-hub', 'auto-report', 'mock-log', 'mistake-log'].forEach(tab => {
    document.getElementById(`panel-${tab}`)?.classList.toggle('active', ui.mocksSubtab === tab);
  });

  if (ui.mocksSubtab === 'cbt-hub') renderCbtHub();
  if (ui.mocksSubtab === 'auto-report') renderAutoAnalysis();
  if (ui.mocksSubtab === 'mock-log') renderMockHistory();
  if (ui.mocksSubtab === 'mistake-log') renderMistakeNotebook();
}

function renderCbtHub() {
  // 1. Official NTA Portals
  document.getElementById('ntaPortalsGrid').innerHTML = NTA_PORTAL_LINKS.map(p => `
    <a class="portal-card" href="${escapeHTML(p.url)}" target="_blank" rel="noopener noreferrer">
      <strong><span>${escapeHTML(p.title || p.name)}</span><span>↗</span></strong>
      <span>${escapeHTML(p.description)}</span>
    </a>
  `).join('');

  // 2. Built-in Playable NTA CBT Mocks
  document.getElementById('builtinMocksGrid').innerHTML = BUILTIN_MOCK_TESTS.map(test => {
    const maxMarks = test.totalMarks || test.maxMarks || test.questions.length * 4;
    const mins = test.durationMinutes || test.durationMins || 60;
    const pastAttempts = state.mockReports.filter(r => r.testId === test.id);
    const best = pastAttempts.length ? Math.max(...pastAttempts.map(r => r.rawScore)) : null;
    return `
      <div class="mock-launch-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <span class="tag physics">${escapeHTML(test.difficulty || 'NTA Pattern')}</span>
          ${best !== null ? `<span class="pill-muted">Best: ${best}/${maxMarks}</span>` : ''}
        </div>
        <h3>${escapeHTML(test.title)}</h3>
        <p style="font-size:12.5px;color:var(--ink-secondary);">${escapeHTML(test.subtitle || test.description || '')}</p>
        <div class="mock-launch-meta">
          <span>${test.questions.length} Qs</span>
          <span>·</span>
          <span>${mins} mins</span>
          <span>·</span>
          <span>${maxMarks} marks</span>
        </div>
        <button class="btn btn-primary btn-sm" style="margin-top:auto;" data-start-cbt="${test.id}">
          Start CBT Mock &amp; Auto-Analyze →
        </button>
      </div>
    `;
  }).join('');

  // 3. Last Years' PYP Archive Table
  document.getElementById('pypArchiveTbody').innerHTML = PYP_ARCHIVE.map(p => `
    <tr>
      <td>
        <span class="chap-name">${escapeHTML(p.shiftLabel)}</span>
        <span class="chap-sub">${escapeHTML(p.session)} · ${p.year}</span>
      </td>
      <td><span class="tag ${p.difficulty === 'Hard' ? 'tier1' : p.difficulty === 'Moderate' ? 'tier2' : 'chemistry'}">${escapeHTML(p.difficulty)}</span></td>
      <td style="font-family:'JetBrains Mono',monospace;font-weight:600;">~${escapeHTML(String(p.target99Score))} / 300</td>
      <td>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${p.builtInMockId
            ? `<button class="btn btn-primary btn-sm" data-start-cbt="${p.builtInMockId}">Play CBT Mock</button>`
            : `<button class="btn btn-secondary btn-sm" data-open-omr="${escapeHTML(p.shiftLabel)}">OMR Auto-Analyzer</button>`
          }
          <a class="btn btn-ghost btn-sm" href="${escapeHTML(p.officialPortalUrl)}" target="_blank" rel="noopener noreferrer">NTA Portal ↗</a>
        </div>
      </td>
    </tr>
  `).join('');
}

// ==================== CBT EXAM ENGINE ====================
function startCbtMock(testId) {
  const test = BUILTIN_MOCK_TESTS.find(t => t.id === testId);
  if (!test) return;

  const mins = test.durationMinutes || test.durationMins || 60;
  cbt = {
    test,
    index: 0,
    remainingSecs: mins * 60,
    startedAt: Date.now(),
    qEnteredAt: Date.now(),
    responses: {},       // { [qId]: optionIdx | string }
    marked: {},          // { [qId]: true }
    visited: { [test.questions[0].id]: true },
    timeSpent: {},       // { [qId]: seconds }
    timerInterval: null
  };

  document.getElementById('cbtTestTitle').textContent = test.title;
  document.getElementById('cbtOverlay').hidden = false;
  document.body.style.overflow = 'hidden';

  updateCbtTimerDisplay();
  cbt.timerInterval = setInterval(() => {
    cbt.remainingSecs--;
    updateCbtTimerDisplay();
    if (cbt.remainingSecs <= 0) {
      submitCbtMock(true);
    }
  }, 1000);

  renderCbtQuestion();
}

function recordCurrentQuestionTime() {
  if (!cbt) return;
  const q = cbt.test.questions[cbt.index];
  const elapsed = (Date.now() - cbt.qEnteredAt) / 1000;
  cbt.timeSpent[q.id] = (cbt.timeSpent[q.id] || 0) + elapsed;
  cbt.qEnteredAt = Date.now();
}

function updateCbtTimerDisplay() {
  if (!cbt) return;
  document.getElementById('cbtTimerDisplay').textContent = formatTime(cbt.remainingSecs);
}

function gotoCbtIndex(newIndex) {
  if (!cbt || newIndex < 0 || newIndex >= cbt.test.questions.length) return;
  recordCurrentQuestionTime();
  cbt.index = newIndex;
  cbt.visited[cbt.test.questions[newIndex].id] = true;
  renderCbtQuestion();
}

function renderCbtQuestion() {
  if (!cbt) return;
  const qs = cbt.test.questions;
  const q = qs[cbt.index];

  // Subject bar
  const subjs = ['physics', 'chemistry', 'maths'].filter(s => qs.some(x => x.subject === s));
  document.getElementById('cbtSubjectBar').innerHTML = subjs.map(s => {
    const firstIdx = qs.findIndex(x => x.subject === s);
    const ansCount = qs.filter(x => x.subject === s && cbt.responses[x.id] !== undefined && cbt.responses[x.id] !== '').length;
    const totCount = qs.filter(x => x.subject === s).length;
    return `<button class="cbt-subj-btn ${q.subject === s ? 'active' : ''}" data-cbt-goto="${firstIdx}">
      ${s.charAt(0).toUpperCase() + s.slice(1)} (${ansCount}/${totCount})
    </button>`;
  }).join('');

  document.getElementById('cbtQNumber').textContent = `Question ${cbt.index + 1} of ${qs.length} (${q.type === 'num' ? 'Numerical' : 'Single Choice MCQ'})`;
  document.getElementById('cbtQChapter').textContent = `${q.subject.toUpperCase()} · ${q.chapter}`;
  document.getElementById('cbtQStem').innerHTML = escapeHTML(q.question);

  const optsEl = document.getElementById('cbtQOptions');
  const saved = cbt.responses[q.id];
  if (q.type === 'mcq') {
    const letters = ['A', 'B', 'C', 'D'];
    optsEl.innerHTML = q.options.map((opt, idx) => `
      <button class="cbt-opt-btn ${saved === idx ? 'selected' : ''}" data-cbt-opt="${idx}">
        <span class="cbt-opt-letter">${letters[idx]}</span>
        <span>${escapeHTML(opt)}</span>
      </button>
    `).join('');
  } else {
    optsEl.innerHTML = `
      <label class="field-label">Enter Numerical Answer (integer or decimal):</label>
      <input type="text" inputmode="decimal" id="cbtNumField" class="field-input cbt-num-input"
        value="${saved !== undefined ? escapeHTML(String(saved)) : ''}" placeholder="e.g. 42 or 2.5" />
    `;
    document.getElementById('cbtNumField')?.addEventListener('input', (e) => {
      const val = e.target.value.trim();
      if (val === '') delete cbt.responses[q.id];
      else cbt.responses[q.id] = val;
      renderCbtPalette();
    });
  }

  renderCbtPalette();
  renderMath(document.getElementById('cbtOverlay'));
}

function renderCbtPalette() {
  if (!cbt) return;
  const grid = document.getElementById('cbtPaletteGrid');
  grid.innerHTML = cbt.test.questions.map((q, i) => {
    const hasAns = cbt.responses[q.id] !== undefined && cbt.responses[q.id] !== '';
    const isMarked = !!cbt.marked[q.id];
    const isVisited = !!cbt.visited[q.id];
    let cls = '';
    if (isMarked) cls = 'marked';
    else if (hasAns) cls = 'answered';
    else if (isVisited) cls = 'not-answered';
    if (i === cbt.index) cls += ' current';
    return `<button class="pal-btn ${cls}" data-cbt-goto="${i}">${i + 1}</button>`;
  }).join('');
}

function exitCbtMock() {
  if (!cbt) return;
  if (!confirm('Exit mock without submitting? Your current responses will be discarded.')) return;
  clearInterval(cbt.timerInterval);
  cbt = null;
  document.getElementById('cbtOverlay').hidden = true;
  document.body.style.overflow = '';
}

function isNumericalMatch(userVal, correctVal) {
  const u = parseFloat(String(userVal).trim());
  const c = parseFloat(String(correctVal).trim());
  if (Number.isNaN(u) || Number.isNaN(c)) return false;
  return Math.abs(u - c) <= 0.02;
}

function submitCbtMock(autoTimeout = false) {
  if (!cbt) return;
  if (!autoTimeout && !confirm('Submit test now and generate your Automatic Post-Mock Analysis?')) return;
  recordCurrentQuestionTime();
  clearInterval(cbt.timerInterval);

  const test = cbt.test;
  const totalTimeSecs = Math.round((Date.now() - cbt.startedAt) / 1000);
  const subjStats = {
    physics: { score: 0, max: 0, correct: 0, wrong: 0, skipped: 0, time: 0 },
    chemistry: { score: 0, max: 0, correct: 0, wrong: 0, skipped: 0, time: 0 },
    maths: { score: 0, max: 0, correct: 0, wrong: 0, skipped: 0, time: 0 }
  };
  const chapterStats = {};
  const questionResults = [];

  for (const q of test.questions) {
    const resp = cbt.responses[q.id];
    const attempted = resp !== undefined && resp !== '';
    const tSpent = Math.round(cbt.timeSpent[q.id] || 0);
    let status = 'skipped';
    let marks = 0;

    if (attempted) {
      const ok = q.type === 'mcq' ? resp === q.answer : isNumericalMatch(resp, q.answer);
      status = ok ? 'correct' : 'wrong';
      marks = ok ? 4 : -1;
    }

    const st = subjStats[q.subject];
    st.max += 4;
    st.score += marks;
    st[status] += 1;
    st.time += tSpent;

    if (!chapterStats[q.chapterId]) {
      chapterStats[q.chapterId] = { chapterId: q.chapterId, chapter: q.chapter, subject: q.subject, correct: 0, wrong: 0, skipped: 0, time: 0 };
    }
    chapterStats[q.chapterId][status] += 1;
    chapterStats[q.chapterId].time += tSpent;

    questionResults.push({
      id: q.id,
      subject: q.subject,
      chapterId: q.chapterId,
      chapter: q.chapter,
      type: q.type,
      question: q.question,
      options: q.options || null,
      correctAnswer: q.answer,
      userAnswer: attempted ? resp : null,
      status,
      marks,
      timeSecs: tSpent,
      solution: q.solution
    });
  }

  const rawScore = subjStats.physics.score + subjStats.chemistry.score + subjStats.maths.score;
  const scaleSubject = s => s.max ? Math.round((s.score / s.max) * 100) : 0;
  const scaledPhy = scaleSubject(subjStats.physics);
  const scaledChem = scaleSubject(subjStats.chemistry);
  const scaledMath = scaleSubject(subjStats.maths);
  const scaledTotal = scaledPhy + scaledChem + scaledMath;

  const totalCorrect = subjStats.physics.correct + subjStats.chemistry.correct + subjStats.maths.correct;
  const totalWrong = subjStats.physics.wrong + subjStats.chemistry.wrong + subjStats.maths.wrong;
  const totalAttempted = totalCorrect + totalWrong;
  const accuracy = totalAttempted ? Math.round((totalCorrect / totalAttempted) * 100) : 0;
  const reportId = 'rep-' + Date.now();

  const maxMarks = test.totalMarks || test.maxMarks || test.questions.length * 4;
  const report = {
    id: reportId,
    testId: test.id,
    name: test.title,
    date: todayISO(),
    rawScore,
    maxMarks,
    scaledPhy, scaledChem, scaledMath, scaledTotal,
    accuracy,
    totalCorrect,
    totalWrong,
    totalSkipped: test.questions.length - totalAttempted,
    totalQuestions: test.questions.length,
    totalTimeSecs,
    subjStats,
    chapterStats: Object.values(chapterStats),
    questionResults,
    importedToMistakes: false
  };

  state.mockReports.unshift(report);
  state.mocks.push({
    id: 'mk-' + Date.now(),
    reportId,
    name: test.title,
    date: todayISO(),
    phy: scaledPhy,
    chem: scaledChem,
    math: scaledMath,
    accuracy,
    notes: `Auto-analyzed CBT (${rawScore}/${maxMarks} raw → ${scaledTotal}/300 scaled)`
  });
  saveState();

  cbt = null;
  document.getElementById('cbtOverlay').hidden = true;
  document.body.style.overflow = '';

  ui.activeReportId = reportId;
  ui.mocksSubtab = 'auto-report';
  ui.reviewFilter = 'all';
  showToast('Mock submitted & auto-analyzed!');
  switchView('mocks');
}

// ==================== AUTOMATIC ANALYSIS REPORT RENDERER ====================
function renderAutoAnalysis() {
  const el = document.getElementById('autoAnalysisContainer');
  if (!state.mockReports.length) {
    el.innerHTML = `
      <div class="card empty-state" style="padding:44px 20px;">
        <h2 style="margin-bottom:8px;">No Auto-Analysis Reports Yet</h2>
        <p style="margin-bottom:16px;">Complete any built-in <strong>NTA CBT Mock</strong> or submit responses via the <strong>External NTA OMR Analyzer</strong> to get instant chapter-wise diagnostics, time-trap alerts, and one-click mistake-to-flashcard conversion.</p>
        <button class="btn btn-primary" onclick="window.__jumpMocksSubtab('cbt-hub')">Browse NTA Mocks →</button>
      </div>
    `;
    return;
  }

  const report = state.mockReports.find(r => r.id === ui.activeReportId) || state.mockReports[0];
  ui.activeReportId = report.id;

  const negLost = report.totalWrong; // -1 per wrong
  const potentialIfZeroWrong = report.rawScore + report.totalWrong * 5;
  const timeTraps = (report.questionResults || []).filter(q => q.timeSecs >= 120 && q.status !== 'correct');
  const weakChapters = (report.chapterStats || [])
    .filter(c => c.wrong > 0 || c.skipped > 0)
    .sort((a, b) => (b.wrong * 2 + b.skipped) - (a.wrong * 2 + a.skipped));

  const selectorHtml = state.mockReports.length > 1 ? `
    <select id="reportSelector" class="select-input">
      ${state.mockReports.map(r => `<option value="${r.id}" ${r.id === report.id ? 'selected' : ''}>${escapeHTML(r.name)} (${r.date}) — ${r.scaledTotal}/300</option>`).join('')}
    </select>
  ` : '';

  const reviewItems = (report.questionResults || []).filter(q => ui.reviewFilter === 'all' || q.status === ui.reviewFilter);
  const letters = ['A', 'B', 'C', 'D'];

  el.innerHTML = `
    <div class="card" style="margin-bottom:16px;">
      <div class="card-head" style="flex-wrap:wrap;">
        <div>
          <h2>${escapeHTML(report.name)} — Automatic Analysis</h2>
          <p class="subtitle">Completed ${report.date} · Time taken: ${formatTime(report.totalTimeSecs || 0)}</p>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          ${selectorHtml}
          ${report.questionResults?.length && report.totalWrong > 0 ? `
            <button class="btn btn-primary btn-sm" id="importWrongToMistakesBtn" ${report.importedToMistakes ? 'disabled' : ''}>
              ${report.importedToMistakes ? '✓ Wrong Qs Imported' : `⚡ Import ${report.totalWrong} Wrong Qs → Mistakes & Flashcards`}
            </button>
          ` : ''}
        </div>
      </div>

      <div class="kpi-grid" style="margin-bottom:0;">
        <div class="kpi-card">
          <span class="kpi-label">Score (Scaled / 300)</span>
          <div class="kpi-value accent-indigo">${report.scaledTotal} / 300</div>
          <span class="kpi-foot">Raw: ${report.rawScore}/${report.maxMarks} · Est. ~${estimatePercentile(report.scaledTotal)}%ile</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Accuracy</span>
          <div class="kpi-value accent-emerald">${report.accuracy}%</div>
          <span class="kpi-foot">${report.totalCorrect}✓ · ${report.totalWrong}✕ · ${report.totalSkipped} skipped</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Negative Marks Leak</span>
          <div class="kpi-value accent-rose">−${negLost}</div>
          <span class="kpi-foot">Wrong answers cost ${report.totalWrong * 5} swing marks (up to ${potentialIfZeroWrong}/${report.maxMarks})</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Time Traps (&gt;2m)</span>
          <div class="kpi-value">${timeTraps.length}</div>
          <span class="kpi-foot">${timeTraps.length ? 'Spent >2m and missed/skipped' : 'Great pacing discipline!'}</span>
        </div>
      </div>
    </div>

    <div class="dash-grid" style="margin-bottom:16px;">
      <div class="card">
        <div class="card-head"><h2>Subject-Wise Split (Scaled / 100)</h2></div>
        <div class="subject-bars">
          ${['physics', 'chemistry', 'maths'].map(s => {
            const st = report.subjStats[s];
            const scaled = s === 'physics' ? report.scaledPhy : s === 'chemistry' ? report.scaledChem : report.scaledMath;
            const acc = (st.correct + st.wrong) ? Math.round((st.correct / (st.correct + st.wrong)) * 100) : 0;
            return `
              <div class="sub-bar-row">
                <div class="sub-bar-top">
                  <span style="text-transform:capitalize;">${s}</span>
                  <span><strong>${scaled}/100</strong> <span style="color:var(--ink-muted);font-weight:500;">(${st.correct}✓ ${st.wrong}✕ · ${acc}% acc)</span></span>
                </div>
                <div class="sub-bar-track"><div class="sub-bar-fill ${s}" style="width:${Math.max(0, scaled)}%"></div></div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="card">
        <div class="card-head">
          <h2>Weak Chapters Detected</h2>
          <span class="pill-muted">Jump straight to 35+ cards</span>
        </div>
        ${weakChapters.length ? `
          <ul class="action-list">
            ${weakChapters.slice(0, 5).map(c => `
              <li class="action-item">
                <div class="action-item-left">
                  <span class="tag ${c.subject}">${c.subject.slice(0,3)}</span>
                  <span><strong>${escapeHTML(c.chapter)}</strong> — ${c.wrong} wrong, ${c.skipped} skipped</span>
                </div>
                <button class="btn btn-secondary btn-sm" onclick="window.__openChapterDeck('${c.chapterId}', false)">Drill Cards</button>
              </li>
            `).join('')}
          </ul>
        ` : `<div class="empty-state">Clean sweep — zero weak chapters in this mock!</div>`}
      </div>
    </div>

    ${report.questionResults?.length ? `
      <div class="card">
        <div class="card-head" style="flex-wrap:wrap;">
          <h2>Question-by-Question Review &amp; Solutions</h2>
          <div class="segmented" id="reviewFilterTabs">
            <button class="seg-btn ${ui.reviewFilter === 'all' ? 'active' : ''}" data-rfilter="all">All (${report.questionResults.length})</button>
            <button class="seg-btn ${ui.reviewFilter === 'wrong' ? 'active' : ''}" data-rfilter="wrong">Wrong (${report.totalWrong})</button>
            <button class="seg-btn ${ui.reviewFilter === 'skipped' ? 'active' : ''}" data-rfilter="skipped">Skipped (${report.totalSkipped})</button>
            <button class="seg-btn ${ui.reviewFilter === 'correct' ? 'active' : ''}" data-rfilter="correct">Correct (${report.totalCorrect})</button>
          </div>
        </div>
        <div class="analysis-review-list">
          ${reviewItems.map((q, idx) => {
            const uDisp = q.userAnswer === null ? 'Unattempted' : (q.type === 'mcq' ? `(${letters[q.userAnswer]}) ${q.options[q.userAnswer]}` : q.userAnswer);
            const cDisp = q.type === 'mcq' ? `(${letters[q.correctAnswer]}) ${q.options[q.correctAnswer]}` : q.correctAnswer;
            return `
              <div class="review-item ${q.status}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                  <div style="display:flex;gap:6px;align-items:center;">
                    <span class="tag ${q.subject}">${q.subject}</span>
                    <span class="pill-muted">${escapeHTML(q.chapter)}</span>
                    <span class="pill-muted">⏱ ${q.timeSecs}s ${q.timeSecs >= 120 && q.status !== 'correct' ? '⚠ Time Trap' : ''}</span>
                  </div>
                  <strong style="font-family:'JetBrains Mono',monospace;color:${q.marks > 0 ? 'var(--chem)' : q.marks < 0 ? 'var(--danger)' : 'var(--ink-muted)'};">
                    ${q.marks > 0 ? '+4' : q.marks < 0 ? '−1' : '0'}
                  </strong>
                </div>
                <div style="font-weight:600;font-size:14.5px;">Q${idx + 1}. ${escapeHTML(q.question)}</div>
                <div style="font-size:13px;color:var(--ink-secondary);">
                  Your Answer: <strong>${escapeHTML(String(uDisp))}</strong> &nbsp;|&nbsp; Correct: <strong style="color:var(--chem);">${escapeHTML(String(cDisp))}</strong>
                </div>
                <div class="review-solution"><strong>Solution:</strong> ${escapeHTML(q.solution)}</div>
              </div>
            `;
          }).join('') || `<div class="empty-state">No questions in this filter.</div>`}
        </div>
      </div>
    ` : ''}
  `;

  renderMath(el);

  document.getElementById('reportSelector')?.addEventListener('change', (e) => {
    ui.activeReportId = e.target.value;
    ui.reviewFilter = 'all';
    renderAutoAnalysis();
  });

  el.querySelectorAll('#reviewFilterTabs .seg-btn').forEach(b => {
    b.addEventListener('click', () => {
      ui.reviewFilter = b.dataset.rfilter;
      renderAutoAnalysis();
    });
  });

  document.getElementById('importWrongToMistakesBtn')?.addEventListener('click', () => {
    if (report.importedToMistakes) return;
    const wrongQs = report.questionResults.filter(q => q.status === 'wrong');
    wrongQs.forEach((q, idx) => {
      state.mistakes.unshift({
        id: `merr-${Date.now()}-${idx}`,
        subject: q.subject,
        chapter: q.chapter,
        type: q.timeSecs >= 120 ? 'Time Pressure' : 'Conceptual Gap',
        question: `[${report.name}] ${q.question}`,
        fix: q.solution,
        resolved: false,
        convertedToCard: true,
        createdAt: todayISO()
      });
      state.customCards.unshift({
        id: `mcard-${Date.now()}-${idx}`,
        chapterId: q.chapterId,
        subject: q.subject,
        chapter: q.chapter,
        tag: 'JEE Trap',
        front: `[Mock Error] ${q.question}`,
        back: q.solution
      });
    });
    report.importedToMistakes = true;
    saveState();
    updateDueBadge();
    showToast(`Imported ${wrongQs.length} mistakes into Mistake Notebook & Flashcards!`);
    renderAutoAnalysis();
  });
}

function renderMockHistory() {
  const sorted = [...state.mocks].sort((a, b) => a.date.localeCompare(b.date));
  renderMockSVGChart(document.getElementById('mocksDetailChart'), sorted);

  const tbody = document.getElementById('mocksTbody');
  if (!sorted.length) {
    tbody.innerHTML = `<tr><td colspan="9" class="empty-state">No mocks logged yet.</td></tr>`;
    return;
  }
  tbody.innerHTML = [...sorted].reverse().map(m => {
    const total = m.phy + m.chem + m.math;
    return `
      <tr>
        <td>
          <span class="chap-name">${escapeHTML(m.name)}</span>
          ${m.notes ? `<span class="chap-sub">${escapeHTML(m.notes)}</span>` : ''}
        </td>
        <td style="font-family:'JetBrains Mono',monospace;font-size:12px;">${m.date}</td>
        <td style="font-family:'JetBrains Mono',monospace;color:var(--phy);font-weight:600;">${m.phy}</td>
        <td style="font-family:'JetBrains Mono',monospace;color:var(--chem);font-weight:600;">${m.chem}</td>
        <td style="font-family:'JetBrains Mono',monospace;color:var(--math);font-weight:600;">${m.math}</td>
        <td style="font-family:'JetBrains Mono',monospace;font-weight:700;">${total}</td>
        <td><span class="pill-muted">~${estimatePercentile(total)}%</span></td>
        <td style="font-family:'JetBrains Mono',monospace;">${m.accuracy ? m.accuracy + '%' : '—'}</td>
        <td>
          <div style="display:flex;gap:4px;">
            ${m.reportId ? `<button class="btn btn-secondary btn-sm" data-view-report="${m.reportId}">Report</button>` : ''}
            <button class="btn btn-ghost btn-sm" data-del-mock="${m.id}">✕</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function renderMistakeNotebook() {
  const allOpen = state.mistakes.filter(m => !m.resolved);
  const totalForBars = allOpen.length || 1;
  document.getElementById('errorBreakdownBars').innerHTML = ERROR_TYPES.map(type => {
    const count = allOpen.filter(m => m.type === type).length;
    const pct = allOpen.length ? Math.round((count / totalForBars) * 100) : 0;
    return `
      <div class="err-stat">
        <div class="err-stat-top"><span>${type}</span><span style="font-family:'JetBrains Mono',monospace;">${count} (${pct}%)</span></div>
        <div class="err-bar-track"><div class="err-bar-fill" style="width:${pct}%"></div></div>
      </div>
    `;
  }).join('');

  const filtered = state.mistakes.filter(m => {
    if (ui.mistakeSubject !== 'all' && m.subject !== ui.mistakeSubject) return false;
    if (ui.mistakeStatus === 'open' && m.resolved) return false;
    if (ui.mistakeStatus === 'resolved' && !m.resolved) return false;
    return true;
  });

  const listEl = document.getElementById('mistakesList');
  if (!filtered.length) {
    listEl.innerHTML = `<div class="card empty-state span-2">No mistakes in this view. Complete an NTA CBT mock or log errors manually!</div>`;
    return;
  }

  listEl.innerHTML = filtered.map(m => `
    <article class="mistake-card ${m.resolved ? 'resolved' : ''}">
      <div class="mistake-head">
        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
          <span class="tag ${m.subject}">${m.subject}</span>
          <span class="pill-muted">${escapeHTML(m.chapter)}</span>
        </div>
        <span class="tag tier1">${escapeHTML(m.type)}</span>
      </div>
      <div class="mistake-q">${escapeHTML(m.question)}</div>
      <div class="mistake-fix"><strong>Fix / Solution:</strong> ${escapeHTML(m.fix)}</div>
      <div class="mistake-actions">
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="btn btn-secondary btn-sm" data-toggle-mistake="${m.id}">${m.resolved ? '↺ Reopen' : '✓ Resolved'}</button>
          <button class="btn btn-secondary btn-sm" data-mistake-to-card="${m.id}" ${m.convertedToCard ? 'disabled' : ''}>
            ${m.convertedToCard ? '⚡ In Deck' : '⚡ Make Flashcard'}
          </button>
        </div>
        <button class="btn btn-ghost btn-sm" data-del-mistake="${m.id}">Delete</button>
      </div>
    </article>
  `).join('');

  renderMath(listEl);
}

// ==================== SYLLABUS TRACKER ====================
function renderSyllabus() {
  const tbody = document.getElementById('syllabusTbody');
  const q = ui.sylSearch.trim().toLowerCase();
  const today = todayISO();

  const rows = SYLLABUS_DATA.filter(ch => {
    if (ui.sylSubject !== 'all' && ch.subject !== ui.sylSubject) return false;
    if (q && !`${ch.name} ${ch.topic}`.toLowerCase().includes(q)) return false;
    const cs = getChapterState(ch.id);
    if (ui.sylSmart === 'tier1' && ch.weight !== 1) return false;
    if (ui.sylSmart === 'weak' && cs.confidence > 2) return false;
    if (ui.sylSmart === 'pyq-pending' && cs.pyqDone) return false;
    if (ui.sylSmart === 'stale') {
      const days = cs.lastRevised ? daysBetween(cs.lastRevised, today) : 999;
      if (days <= 10) return false;
    }
    return true;
  });

  if (!rows.length) {
    tbody.innerHTML = `<tr><td colspan="6" class="empty-state">No chapters match this filter.</td></tr>`;
    return;
  }

  tbody.innerHTML = rows.map(ch => {
    const cs = getChapterState(ch.id);
    const tierLabel = ch.weight === 1 ? 'Tier 1 · High' : ch.weight === 2 ? 'Tier 2 · Core' : 'Tier 3 · Low';
    const daysAgo = cs.lastRevised ? daysBetween(cs.lastRevised, today) : null;
    const isStale = daysAgo !== null && daysAgo > 10;

    return `
      <tr>
        <td>
          <span class="chap-name">${escapeHTML(ch.name)}</span>
          <span class="chap-sub">
            <span class="tag ${ch.subject}" style="margin-right:5px;">${ch.subject.slice(0,3)}</span>
            ${escapeHTML(ch.topic)} · ~${ch.avgQs} Qs ·
            <button class="link-btn" style="font-size:11.5px;" onclick="window.__openChapterDeck('${ch.id}', false)">⚡ Flashcards</button>
          </span>
        </td>
        <td><span class="tag tier${ch.weight}">${tierLabel}</span></td>
        <td>
          <select class="status-select ${cs.status}" data-syl-status="${ch.id}">
            <option value="not-started" ${cs.status === 'not-started' ? 'selected' : ''}>Not Started</option>
            <option value="revising" ${cs.status === 'revising' ? 'selected' : ''}>Revising</option>
            <option value="done" ${cs.status === 'done' ? 'selected' : ''}>Done</option>
            <option value="mastered" ${cs.status === 'mastered' ? 'selected' : ''}>Mastered</option>
          </select>
        </td>
        <td>
          <div class="conf-pills">
            ${[1, 2, 3, 4, 5].map(n => `<button class="conf-btn ${cs.confidence === n ? 'active' : ''}" data-syl-conf="${ch.id}" data-val="${n}">${n}</button>`).join('')}
          </div>
        </td>
        <td>
          <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;">
            <input type="checkbox" data-syl-pyq="${ch.id}" ${cs.pyqDone ? 'checked' : ''} />
            <span style="font-size:12px;color:var(--ink-secondary);">${cs.pyqDone ? 'Done' : 'Pending'}</span>
          </label>
        </td>
        <td>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${cs.lastRevised
              ? `<span class="${isStale ? 'stale-badge' : ''}" style="font-size:12px;">${daysAgo === 0 ? 'Today' : `${daysAgo}d ago`} ${isStale ? '⚠' : ''}</span>`
              : `<span style="font-size:12px;color:var(--ink-muted);">Never</span>`
            }
            <button class="btn btn-secondary btn-sm" data-syl-revise="${ch.id}">+ Revise</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

// ==================== MODALS ====================
function openModal(html) {
  const backdrop = document.getElementById('modalBackdrop');
  const content = document.getElementById('modalContent');
  content.innerHTML = html;
  backdrop.hidden = false;
  content.querySelector('input, textarea, select')?.focus();
}
function closeModal() {
  document.getElementById('modalBackdrop').hidden = true;
}

function showOmrCompanionModal(defaultPaperName = 'Official NTA Mock / PYP') {
  openModal(`
    <h2>External NTA Mock / PYP Auto-Analyzer</h2>
    <p style="font-size:12.5px;color:var(--ink-secondary);margin-bottom:14px;">
      Took an official NTA Abhyas / NTA Quiz / PDF shift paper? Enter your Correct &amp; Wrong counts per subject (out of 25 Qs each) and we'll automatically compute your +4/−1 score, percentile, negative-mark leak, and plot it on your trend chart!
    </p>
    <form class="form-grid" id="omrAnalyzeForm">
      <div class="form-row-2">
        <div>
          <label class="field-label">Paper / Shift Name</label>
          <input name="name" class="field-input" style="width:100%;" value="${escapeHTML(defaultPaperName)}" required />
        </div>
        <div>
          <label class="field-label">Date</label>
          <input type="date" name="date" class="field-input" style="width:100%;" value="${todayISO()}" required />
        </div>
      </div>
      <div class="form-row-3">
        <div>
          <label class="field-label">Physics Correct (0-25)</label>
          <input type="number" name="pC" min="0" max="25" value="18" class="field-input" style="width:100%;" required />
        </div>
        <div>
          <label class="field-label">Physics Wrong (0-25)</label>
          <input type="number" name="pW" min="0" max="25" value="3" class="field-input" style="width:100%;" required />
        </div>
        <div>
          <label class="field-label">Physics Time (mins)</label>
          <input type="number" name="pT" min="0" max="180" value="55" class="field-input" style="width:100%;" />
        </div>
      </div>
      <div class="form-row-3">
        <div>
          <label class="field-label">Chem Correct (0-25)</label>
          <input type="number" name="cC" min="0" max="25" value="19" class="field-input" style="width:100%;" required />
        </div>
        <div>
          <label class="field-label">Chem Wrong (0-25)</label>
          <input type="number" name="cW" min="0" max="25" value="2" class="field-input" style="width:100%;" required />
        </div>
        <div>
          <label class="field-label">Chem Time (mins)</label>
          <input type="number" name="cT" min="0" max="180" value="45" class="field-input" style="width:100%;" />
        </div>
      </div>
      <div class="form-row-3">
        <div>
          <label class="field-label">Maths Correct (0-25)</label>
          <input type="number" name="mC" min="0" max="25" value="12" class="field-input" style="width:100%;" required />
        </div>
        <div>
          <label class="field-label">Maths Wrong (0-25)</label>
          <input type="number" name="mW" min="0" max="25" value="4" class="field-input" style="width:100%;" required />
        </div>
        <div>
          <label class="field-label">Maths Time (mins)</label>
          <input type="number" name="mT" min="0" max="180" value="80" class="field-input" style="width:100%;" />
        </div>
      </div>
      <div>
        <label class="field-label">Weak Chapters Noted (comma-separated, optional)</label>
        <input name="weakChaps" class="field-input" style="width:100%;" placeholder="e.g. Rotational Motion, Coordination Compounds, Definite Integration" />
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-ghost" id="cancelModalBtn">Cancel</button>
        <button type="submit" class="btn btn-primary">Generate Auto-Analysis →</button>
      </div>
    </form>
  `);
  document.getElementById('cancelModalBtn').onclick = closeModal;
  document.getElementById('omrAnalyzeForm').onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const pC = Number(fd.get('pC')), pW = Number(fd.get('pW')), pT = Number(fd.get('pT') || 60) * 60;
    const cC = Number(fd.get('cC')), cW = Number(fd.get('cW')), cT = Number(fd.get('cT') || 45) * 60;
    const mC = Number(fd.get('mC')), mW = Number(fd.get('mW')), mT = Number(fd.get('mT') || 75) * 60;

    const pS = pC * 4 - pW, cS = cC * 4 - cW, mS = mC * 4 - mW;
    const total = pS + cS + mS;
    const totC = pC + cC + mC, totW = pW + cW + mW;
    const totAtt = totC + totW;
    const accuracy = totAtt ? Math.round((totC / totAtt) * 100) : 0;

    const weakList = String(fd.get('weakChaps') || '').split(',').map(s => s.trim()).filter(Boolean).map(name => {
      const match = SYLLABUS_DATA.find(ch => ch.name.toLowerCase().includes(name.toLowerCase()));
      return {
        chapterId: match ? match.id : 'phy-modern',
        chapter: match ? match.name : name,
        subject: match ? match.subject : 'physics',
        correct: 0, wrong: 1, skipped: 0, time: 0
      };
    });

    const reportId = 'rep-' + Date.now();
    const report = {
      id: reportId,
      testId: 'external-omr',
      name: fd.get('name').trim(),
      date: fd.get('date'),
      rawScore: total,
      maxMarks: 300,
      scaledPhy: pS, scaledChem: cS, scaledMath: mS, scaledTotal: total,
      accuracy,
      totalCorrect: totC,
      totalWrong: totW,
      totalSkipped: Math.max(0, 75 - totAtt),
      totalQuestions: 75,
      totalTimeSecs: pT + cT + mT,
      subjStats: {
        physics: { score: pS, max: 100, correct: pC, wrong: pW, skipped: Math.max(0, 25 - pC - pW), time: pT },
        chemistry: { score: cS, max: 100, correct: cC, wrong: cW, skipped: Math.max(0, 25 - cC - cW), time: cT },
        maths: { score: mS, max: 100, correct: mC, wrong: mW, skipped: Math.max(0, 25 - mC - mW), time: mT }
      },
      chapterStats: weakList,
      questionResults: [],
      importedToMistakes: false
    };

    state.mockReports.unshift(report);
    state.mocks.push({
      id: 'mk-' + Date.now(),
      reportId,
      name: report.name,
      date: report.date,
      phy: pS, chem: cS, math: mS,
      accuracy,
      notes: `External NTA OMR Analysis (${totC}✓ / ${totW}✕)`
    });
    saveState();
    closeModal();
    ui.activeReportId = reportId;
    ui.mocksSubtab = 'auto-report';
    showToast('External NTA Mock auto-analyzed!');
    renderCurrentView();
  };
}

function showAddNoteModal() {
  openModal(`
    <h2>Add Custom Formula / Short Note</h2>
    <form class="form-grid" id="addNoteForm">
      <div class="form-row-2">
        <div>
          <label class="field-label">Subject</label>
          <select name="subject" class="select-input" style="width:100%;">
            <option value="physics">Physics</option>
            <option value="chemistry">Chemistry</option>
            <option value="maths">Mathematics</option>
          </select>
        </div>
        <div>
          <label class="field-label">Chapter</label>
          <input name="chapterTitle" class="field-input" style="width:100%;" placeholder="e.g. Electrostatics" required />
        </div>
      </div>
      <div>
        <label class="field-label">Formula Title</label>
        <input name="label" class="field-input" style="width:100%;" required />
      </div>
      <div>
        <label class="field-label">Formula (supports $LaTeX$)</label>
        <input name="formula" class="field-input" style="width:100%;" placeholder="$E = \\frac{\\rho r}{3\\varepsilon_0}$" required />
      </div>
      <div>
        <label class="field-label">Condition / JEE Trap Note</label>
        <textarea name="note" class="field-textarea"></textarea>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-ghost" id="cancelModalBtn">Cancel</button>
        <button type="submit" class="btn btn-primary">Save Formula</button>
      </div>
    </form>
  `);
  document.getElementById('cancelModalBtn').onclick = closeModal;
  document.getElementById('addNoteForm').onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    state.customNotes.unshift({
      id: 'cn-' + Date.now(),
      subject: fd.get('subject'),
      chapterTitle: fd.get('chapterTitle').trim(),
      label: fd.get('label').trim(),
      formula: fd.get('formula').trim(),
      note: fd.get('note').trim()
    });
    saveState();
    closeModal();
    showToast('Custom formula saved!');
    renderNotes();
  };
}

function showAddCardModal(defaultChapterId = null) {
  const chOptions = SYLLABUS_DATA.map(c =>
    `<option value="${c.id}" ${c.id === defaultChapterId ? 'selected' : ''}>[${c.subject.slice(0,3).toUpperCase()}] ${escapeHTML(c.name)}</option>`
  ).join('');
  openModal(`
    <h2>Create Active-Recall Flashcard</h2>
    <form class="form-grid" id="addCardForm">
      <div class="form-row-2">
        <div>
          <label class="field-label">Chapter</label>
          <select name="chapterId" class="select-input" style="width:100%;">${chOptions}</select>
        </div>
        <div>
          <label class="field-label">Tag</label>
          <select name="tag" class="select-input" style="width:100%;">
            <option value="Formula">Formula</option>
            <option value="JEE Trap">JEE Trap</option>
            <option value="Concept">Concept</option>
            <option value="Reaction">Reaction</option>
            <option value="Shortcut">Shortcut</option>
          </select>
        </div>
      </div>
      <div>
        <label class="field-label">Front (Question — supports $LaTeX$)</label>
        <textarea name="front" class="field-textarea" required></textarea>
      </div>
      <div>
        <label class="field-label">Back (Answer — supports $LaTeX$)</label>
        <textarea name="back" class="field-textarea" required></textarea>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-ghost" id="cancelModalBtn">Cancel</button>
        <button type="submit" class="btn btn-primary">Add to Chapter Deck</button>
      </div>
    </form>
  `);
  document.getElementById('cancelModalBtn').onclick = closeModal;
  document.getElementById('addCardForm').onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const ch = SYLLABUS_DATA.find(c => c.id === fd.get('chapterId')) || SYLLABUS_DATA[0];
    const id = 'cc-' + Date.now();
    state.customCards.unshift({
      id,
      chapterId: ch.id,
      subject: ch.subject,
      chapter: ch.name,
      tag: fd.get('tag'),
      front: fd.get('front').trim(),
      back: fd.get('back').trim()
    });
    ui.fcCurrentId = id;
    ui.fcFlipped = false;
    saveState();
    closeModal();
    showToast(`Added card to ${ch.name}!`);
    renderCurrentView();
  };
}

function showAddMockModal() {
  openModal(`
    <h2>Manual Mock Score Log (/ 300)</h2>
    <form class="form-grid" id="addMockForm">
      <div class="form-row-2">
        <div><label class="field-label">Test Name</label><input name="name" class="field-input" style="width:100%;" placeholder="e.g. Allen AITS #4" required /></div>
        <div><label class="field-label">Date</label><input type="date" name="date" class="field-input" style="width:100%;" value="${todayISO()}" required /></div>
      </div>
      <div class="form-row-3">
        <div><label class="field-label">Physics (/100)</label><input type="number" name="phy" min="-25" max="100" class="field-input" style="width:100%;" required /></div>
        <div><label class="field-label">Chemistry (/100)</label><input type="number" name="chem" min="-25" max="100" class="field-input" style="width:100%;" required /></div>
        <div><label class="field-label">Maths (/100)</label><input type="number" name="math" min="-25" max="100" class="field-input" style="width:100%;" required /></div>
      </div>
      <div class="form-row-2">
        <div><label class="field-label">Accuracy %</label><input type="number" name="accuracy" min="0" max="100" class="field-input" style="width:100%;" /></div>
        <div><label class="field-label">Takeaway</label><input name="notes" class="field-input" style="width:100%;" /></div>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-ghost" id="cancelModalBtn">Cancel</button>
        <button type="submit" class="btn btn-primary">Save Mock</button>
      </div>
    </form>
  `);
  document.getElementById('cancelModalBtn').onclick = closeModal;
  document.getElementById('addMockForm').onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    state.mocks.push({
      id: 'mk-' + Date.now(),
      name: fd.get('name').trim(),
      date: fd.get('date'),
      phy: Number(fd.get('phy')),
      chem: Number(fd.get('chem')),
      math: Number(fd.get('math')),
      accuracy: fd.get('accuracy') ? Number(fd.get('accuracy')) : null,
      notes: fd.get('notes').trim()
    });
    saveState();
    closeModal();
    ui.mocksSubtab = 'mock-log';
    showToast('Mock score logged!');
    renderCurrentView();
  };
}

function showAddMistakeModal() {
  openModal(`
    <h2>Log a Mistake / Exam Trap</h2>
    <form class="form-grid" id="addMistakeForm">
      <div class="form-row-2">
        <div>
          <label class="field-label">Subject</label>
          <select name="subject" class="select-input" style="width:100%;">
            <option value="physics">Physics</option>
            <option value="chemistry">Chemistry</option>
            <option value="maths">Mathematics</option>
          </select>
        </div>
        <div>
          <label class="field-label">Error Category</label>
          <select name="type" class="select-input" style="width:100%;">
            ${ERROR_TYPES.map(t => `<option value="${t}">${t}</option>`).join('')}
          </select>
        </div>
      </div>
      <div><label class="field-label">Chapter</label><input name="chapter" class="field-input" style="width:100%;" required /></div>
      <div><label class="field-label">What Went Wrong (supports $LaTeX$)</label><textarea name="question" class="field-textarea" required></textarea></div>
      <div><label class="field-label">The Fix / Rule (supports $LaTeX$)</label><textarea name="fix" class="field-textarea" required></textarea></div>
      <div class="modal-actions">
        <button type="button" class="btn btn-ghost" id="cancelModalBtn">Cancel</button>
        <button type="submit" class="btn btn-primary">Save Mistake</button>
      </div>
    </form>
  `);
  document.getElementById('cancelModalBtn').onclick = closeModal;
  document.getElementById('addMistakeForm').onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    state.mistakes.unshift({
      id: 'err-' + Date.now(),
      subject: fd.get('subject'),
      chapter: fd.get('chapter').trim(),
      type: fd.get('type'),
      question: fd.get('question').trim(),
      fix: fd.get('fix').trim(),
      resolved: false,
      convertedToCard: false,
      createdAt: todayISO()
    });
    saveState();
    closeModal();
    ui.mocksSubtab = 'mistake-log';
    showToast('Mistake saved!');
    renderCurrentView();
  };
}

function showTargetDateModal() {
  openModal(`
    <h2>Set Target JEE Main Jan 2027 Date</h2>
    <form class="form-grid" id="targetDateForm">
      <div><label class="field-label">Exam Date</label><input type="date" name="targetDate" class="field-input" style="width:100%;" value="${state.targetDate}" required /></div>
      <div class="modal-actions">
        <button type="button" class="btn btn-ghost" id="cancelModalBtn">Cancel</button>
        <button type="submit" class="btn btn-primary">Update</button>
      </div>
    </form>
  `);
  document.getElementById('cancelModalBtn').onclick = closeModal;
  document.getElementById('targetDateForm').onsubmit = (e) => {
    e.preventDefault();
    state.targetDate = new FormData(e.target).get('targetDate');
    saveState();
    updateCountdown();
    closeModal();
    showToast('Countdown updated!');
  };
}

// ==================== BACKUP / RESTORE ====================
function exportBackup() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `jee-sprint-27-backup-${todayISO()}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Backup JSON downloaded.');
}

function importBackup(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      state = { ...defaultState(), ...JSON.parse(reader.result) };
      saveState();
      applyTheme();
      updateCountdown();
      renderCurrentView();
      showToast('Backup restored!');
    } catch { showToast('Invalid backup file.'); }
  };
  reader.readAsText(file);
}

// ==================== GLOBAL HELPERS & EVENTS ====================
window.__openChapterDeck = (cid, cram) => openChapterDeck(cid, !!cram);
window.__startCbt = (tid) => startCbtMock(tid);
window.__jumpMocksSubtab = (sub) => { ui.mocksSubtab = sub; switchView('mocks'); };

function bindEvents() {
  // Sidebar + Bottom Nav
  document.querySelectorAll('.nav-item, .bnav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.dataset.view === 'flashcards') ui.fcMode = 'browser';
      switchView(btn.dataset.view);
    });
  });
  document.querySelectorAll('[data-jump]').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.jump));
  });

  document.getElementById('sidebarCountdown').addEventListener('click', showTargetDateModal);
  document.getElementById('themeToggleBtn').addEventListener('click', () => {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    saveState();
    applyTheme();
  });
  document.getElementById('exportBtn').addEventListener('click', exportBackup);
  document.getElementById('importInput').addEventListener('change', (e) => {
    if (e.target.files[0]) importBackup(e.target.files[0]);
    e.target.value = '';
  });

  // Focus Timer
  document.getElementById('timerToggleBtn').addEventListener('click', toggleTimer);
  document.getElementById('timerResetBtn').addEventListener('click', () => {
    clearInterval(timerState.interval);
    timerState.running = false;
    timerState.remainingSecs = timerState.totalSecs;
    updateTimerUI();
  });
  document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      setTimerPreset(Number(btn.dataset.mins), btn.dataset.label);
    });
  });

  // Flashcards Browser Controls
  document.querySelectorAll('#fcSubjectFilter .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#fcSubjectFilter .seg-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      ui.fcSubject = btn.dataset.subject;
      renderChapterDeckBrowser();
    });
  });
  document.getElementById('fcTagFilter').addEventListener('change', (e) => {
    ui.fcTagFilter = e.target.value;
    renderChapterDeckBrowser();
  });
  document.getElementById('fcChapterSearch').addEventListener('input', (e) => {
    ui.fcChapterSearch = e.target.value;
    renderChapterDeckBrowser();
  });
  document.getElementById('studyAllGraphsBtn').addEventListener('click', () => openChapterDeck('__ALL_GRAPHS__', true));
  document.getElementById('addCardModalBtn').addEventListener('click', () => showAddCardModal());
  document.getElementById('addCardToChapterBtn').addEventListener('click', () => showAddCardModal(ui.fcActiveChapterId));

  document.getElementById('fcChapterGrid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open-deck]');
    if (btn) openChapterDeck(btn.dataset.openDeck, btn.dataset.cram === '1');
  });

  // Flashcards Player Controls
  document.getElementById('fcBackToDecksBtn').addEventListener('click', () => {
    ui.fcMode = 'browser';
    renderFlashcardsView();
  });
  document.getElementById('cramModeBtn').addEventListener('click', () => {
    ui.fcCramMode = !ui.fcCramMode;
    ui.fcCurrentId = null;
    ui.fcFlipped = false;
    renderFlashcardPlayer();
  });
  document.getElementById('shuffleDeckBtn').addEventListener('click', () => {
    const ids = getActiveDeckAllCards().map(c => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    ui.fcShuffledOrder = ids;
    ui.fcCurrentId = null;
    ui.fcFlipped = false;
    showToast('Deck shuffled!');
    renderFlashcardPlayer();
  });
  document.querySelectorAll('#fcDeckTagTabs .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.fcActiveDeckTag = btn.dataset.tag;
      ui.fcCurrentId = null;
      ui.fcFlipped = false;
      renderFlashcardPlayer();
    });
  });

  // Keyboard shortcuts in Flashcards Player
  document.addEventListener('keydown', (e) => {
    if (cbt) return;
    if (ui.view !== 'flashcards' || ui.fcMode !== 'player') return;
    if (!document.getElementById('modalBackdrop').hidden) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;

    if (e.code === 'Space') {
      e.preventDefault();
      if (ui.fcCurrentId && !ui.fcFlipped) { ui.fcFlipped = true; renderFlashcardPlayer(); }
    } else if (ui.fcFlipped && ['1', '2', '3', '4'].includes(e.key)) {
      gradeCurrentCard(Number(e.key));
    } else if (e.key === 'ArrowRight') {
      stepCard(1);
    } else if (e.key === 'ArrowLeft') {
      stepCard(-1);
    }
  });

  // Formula Sheets Controls
  document.querySelectorAll('#notesSubjectFilter .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#notesSubjectFilter .seg-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      ui.notesSubject = btn.dataset.subject;
      renderNotes();
    });
  });
  document.getElementById('notesSearch').addEventListener('input', (e) => { ui.notesSearch = e.target.value; renderNotes(); });
  document.getElementById('bookmarksOnlyToggle').addEventListener('change', (e) => { ui.bookmarksOnly = e.target.checked; renderNotes(); });
  document.getElementById('blurModeBtn').addEventListener('click', () => {
    ui.blurMode = !ui.blurMode;
    document.body.classList.toggle('blur-mode', ui.blurMode);
    document.getElementById('blurModeBtn').textContent = `Recall Blur: ${ui.blurMode ? 'ON' : 'OFF'}`;
    document.querySelectorAll('.formula-math.revealed').forEach(el => el.classList.remove('revealed'));
  });
  document.getElementById('printNotesBtn').addEventListener('click', () => window.print());
  document.getElementById('addNoteModalBtn').addEventListener('click', showAddNoteModal);

  document.getElementById('notesContainer').addEventListener('click', (e) => {
    const bm = e.target.closest('[data-bookmark]');
    if (bm) {
      if (state.bookmarks[bm.dataset.bookmark]) delete state.bookmarks[bm.dataset.bookmark];
      else state.bookmarks[bm.dataset.bookmark] = true;
      saveState(); renderNotes(); return;
    }
    const rev = e.target.closest('[data-revise-sheet]');
    if (rev) {
      const id = rev.dataset.reviseSheet;
      const cs = getChapterState(id);
      state.syllabus[id] = { ...cs, status: cs.status === 'not-started' ? 'revising' : cs.status, lastRevised: todayISO(), revisions: (cs.revisions || 0) + 1 };
      saveState(); showToast('Marked revised today!'); renderNotes(); return;
    }
    const del = e.target.closest('[data-del-custom-note]');
    if (del) {
      state.customNotes = state.customNotes.filter(n => n.id !== del.dataset.delCustomNote);
      saveState(); renderNotes(); return;
    }
    const mathBox = e.target.closest('.formula-math');
    if (mathBox && ui.blurMode) mathBox.classList.toggle('revealed');
  });

  // Mocks & PYPs Controls
  document.querySelectorAll('#mocksSubtabs .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.mocksSubtab = btn.dataset.subtab;
      renderMocksView();
    });
  });
  document.getElementById('addMockBtn').addEventListener('click', showAddMockModal);
  document.getElementById('addMistakeBtn').addEventListener('click', showAddMistakeModal);
  document.getElementById('openOmrCompanionBtn').addEventListener('click', () => showOmrCompanionModal());

  document.getElementById('panel-cbt-hub').addEventListener('click', (e) => {
    const startBtn = e.target.closest('[data-start-cbt]');
    if (startBtn) { startCbtMock(startBtn.dataset.startCbt); return; }
    const omrBtn = e.target.closest('[data-open-omr]');
    if (omrBtn) { showOmrCompanionModal(omrBtn.dataset.openOmr); }
  });

  document.getElementById('mocksTbody').addEventListener('click', (e) => {
    const rep = e.target.closest('[data-view-report]');
    if (rep) {
      ui.activeReportId = rep.dataset.viewReport;
      ui.mocksSubtab = 'auto-report';
      renderMocksView();
      return;
    }
    const del = e.target.closest('[data-del-mock]');
    if (del) {
      state.mocks = state.mocks.filter(m => m.id !== del.dataset.delMock);
      saveState(); renderMocksView();
    }
  });

  document.getElementById('mistakeSubjectFilter').addEventListener('change', (e) => { ui.mistakeSubject = e.target.value; renderMistakeNotebook(); });
  document.getElementById('mistakeStatusFilter').addEventListener('change', (e) => { ui.mistakeStatus = e.target.value; renderMistakeNotebook(); });
  document.getElementById('mistakesList').addEventListener('click', (e) => {
    const tog = e.target.closest('[data-toggle-mistake]');
    if (tog) {
      const m = state.mistakes.find(x => x.id === tog.dataset.toggleMistake);
      if (m) { m.resolved = !m.resolved; saveState(); renderMistakeNotebook(); }
      return;
    }
    const conv = e.target.closest('[data-mistake-to-card]');
    if (conv) {
      const m = state.mistakes.find(x => x.id === conv.dataset.mistakeToCard);
      if (m && !m.convertedToCard) {
        const ch = SYLLABUS_DATA.find(c => c.name.toLowerCase().includes(m.chapter.toLowerCase()));
        state.customCards.unshift({
          id: 'err-card-' + Date.now(),
          chapterId: ch ? ch.id : 'phy-modern',
          subject: m.subject,
          chapter: m.chapter,
          tag: 'JEE Trap',
          front: `[Error Recall · ${m.type}] ${m.question}`,
          back: m.fix
        });
        m.convertedToCard = true;
        saveState(); updateDueBadge(); showToast('Added to chapter flashcard deck!'); renderMistakeNotebook();
      }
      return;
    }
    const del = e.target.closest('[data-del-mistake]');
    if (del) {
      state.mistakes = state.mistakes.filter(x => x.id !== del.dataset.delMistake);
      saveState(); renderMistakeNotebook();
    }
  });

  // CBT Overlay Delegated Events
  document.getElementById('cbtOverlay').addEventListener('click', (e) => {
    if (!cbt) return;
    const goto = e.target.closest('[data-cbt-goto]');
    if (goto) { gotoCbtIndex(Number(goto.dataset.cbtGoto)); return; }
    const opt = e.target.closest('[data-cbt-opt]');
    if (opt) {
      const q = cbt.test.questions[cbt.index];
      cbt.responses[q.id] = Number(opt.dataset.cbtOpt);
      renderCbtQuestion();
    }
  });
  document.getElementById('cbtExitBtn').addEventListener('click', exitCbtMock);
  document.getElementById('cbtSubmitBtn').addEventListener('click', () => submitCbtMock(false));
  document.getElementById('cbtPrevBtn').addEventListener('click', () => gotoCbtIndex(cbt.index - 1));
  document.getElementById('cbtSaveNextBtn').addEventListener('click', () => {
    if (!cbt) return;
    const q = cbt.test.questions[cbt.index];
    delete cbt.marked[q.id];
    if (cbt.index < cbt.test.questions.length - 1) gotoCbtIndex(cbt.index + 1);
    else renderCbtPalette();
  });
  document.getElementById('cbtMarkReviewBtn').addEventListener('click', () => {
    if (!cbt) return;
    const q = cbt.test.questions[cbt.index];
    cbt.marked[q.id] = true;
    if (cbt.index < cbt.test.questions.length - 1) gotoCbtIndex(cbt.index + 1);
    else renderCbtPalette();
  });
  document.getElementById('cbtClearBtn').addEventListener('click', () => {
    if (!cbt) return;
    const q = cbt.test.questions[cbt.index];
    delete cbt.responses[q.id];
    delete cbt.marked[q.id];
    renderCbtQuestion();
  });

  // Syllabus Tracker
  document.querySelectorAll('#sylSubjectFilter .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#sylSubjectFilter .seg-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      ui.sylSubject = btn.dataset.subject;
      renderSyllabus();
    });
  });
  document.getElementById('sylSmartFilter').addEventListener('change', (e) => { ui.sylSmart = e.target.value; renderSyllabus(); });
  document.getElementById('sylSearch').addEventListener('input', (e) => { ui.sylSearch = e.target.value; renderSyllabus(); });
  document.getElementById('markAllRevisionReadyBtn').addEventListener('click', () => {
    SYLLABUS_DATA.forEach(ch => {
      const cs = getChapterState(ch.id);
      if (cs.status === 'not-started') state.syllabus[ch.id] = { ...cs, status: 'done' };
    });
    saveState(); showToast('All chapters set to Done!'); renderSyllabus();
  });
  document.getElementById('syllabusTbody').addEventListener('change', (e) => {
    const statusSel = e.target.closest('[data-syl-status]');
    if (statusSel) { state.syllabus[statusSel.dataset.sylStatus] = { ...getChapterState(statusSel.dataset.sylStatus), status: statusSel.value }; saveState(); renderSyllabus(); return; }
    const pyqCb = e.target.closest('[data-syl-pyq]');
    if (pyqCb) { state.syllabus[pyqCb.dataset.sylPyq] = { ...getChapterState(pyqCb.dataset.sylPyq), pyqDone: pyqCb.checked }; saveState(); renderSyllabus(); }
  });
  document.getElementById('syllabusTbody').addEventListener('click', (e) => {
    const confBtn = e.target.closest('[data-syl-conf]');
    if (confBtn) { state.syllabus[confBtn.dataset.sylConf] = { ...getChapterState(confBtn.dataset.sylConf), confidence: Number(confBtn.dataset.val) }; saveState(); renderSyllabus(); return; }
    const revBtn = e.target.closest('[data-syl-revise]');
    if (revBtn) {
      const id = revBtn.dataset.sylRevise;
      const cs = getChapterState(id);
      state.syllabus[id] = { ...cs, status: cs.status === 'not-started' ? 'revising' : cs.status, lastRevised: todayISO(), revisions: (cs.revisions || 0) + 1 };
      saveState(); showToast('Revision logged!'); renderSyllabus();
    }
  });

  // Modal close
  document.getElementById('modalBackdrop').addEventListener('click', (e) => { if (e.target.id === 'modalBackdrop') closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !document.getElementById('modalBackdrop').hidden) closeModal(); });
}

function init() {
  applyTheme();
  updateCountdown();
  updateTimerUI();
  bindEvents();
  renderCurrentView();
  window.addEventListener('load', () => renderMath(document.body));
}

init();
