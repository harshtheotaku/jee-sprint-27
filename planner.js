// Smart JEE Study Planner, Backlog Rebalancer, Spaced Revision Queue & Marks-vs-Percentile Predictor
// Pure ES module (lazy-loaded on demand for zero mobile startup overhead)

// NTA JEE Main 2024–2026 normalized Marks -> Percentile anchor curves (Total out of 300)
const PERCENTILE_CURVES = {
  hard: [
    [260, 99.99], [235, 99.95], [215, 99.90], [195, 99.75], [178, 99.50],
    [162, 99.00], [148, 98.50], [136, 98.00], [122, 97.00], [108, 95.50],
    [94,  93.50], [80,  90.50], [66,  86.00], [52,  80.00], [38,  71.00],
    [24,  58.00], [10,  40.00], [0,   20.00]
  ],
  moderate: [
    [275, 99.99], [252, 99.95], [232, 99.90], [212, 99.75], [196, 99.50],
    [180, 99.00], [166, 98.50], [154, 98.00], [138, 97.00], [122, 95.50],
    [106, 93.50], [90,  90.50], [74,  86.00], [58,  80.00], [42,  71.00],
    [28,  58.00], [12,  40.00], [0,   18.00]
  ],
  easy: [
    [286, 99.99], [268, 99.95], [250, 99.90], [232, 99.75], [216, 99.50],
    [200, 99.00], [186, 98.50], [172, 98.00], [156, 97.00], [138, 95.50],
    [120, 93.50], [102, 90.50], [86,  86.00], [68,  80.00], [50,  71.00],
    [34,  58.00], [16,  40.00], [0,   15.00]
  ]
};

export function predictPercentileAndRank(totalMarks, difficulty = 'moderate', totalCandidates = 1450000) {
  const m = Math.max(-75, Math.min(300, Number(totalMarks) || 0));
  const curve = PERCENTILE_CURVES[difficulty] || PERCENTILE_CURVES.moderate;
  let pct = 10.0;
  if (m >= curve[0][0]) {
    pct = Math.min(99.999, curve[0][1] + ((m - curve[0][0]) / 40) * 0.009);
  } else if (m <= 0) {
    pct = Math.max(1.0, 15 + m * 0.2);
  } else {
    for (let i = 0; i < curve.length - 1; i++) {
      const [mHi, pHi] = curve[i];
      const [mLo, pLo] = curve[i + 1];
      if (m <= mHi && m >= mLo) {
        const ratio = (m - mLo) / Math.max(1, mHi - mLo);
        pct = pLo + ratio * (pHi - pLo);
        break;
      }
    }
  }
  const rank = Math.max(1, Math.round(((100 - pct) / 100) * totalCandidates));
  const target99Marks = difficulty === 'hard' ? 162 : difficulty === 'easy' ? 200 : 180;
  const gapTo99 = Math.max(0, target99Marks - m);

  let collegeBand = 'Keep pushing — focus on Tier-1 high-ROI chapters first';
  if (pct >= 99.5) collegeBand = 'Top NIT CSE / IIIT Hyderabad / DTU & NSUT CSE + JEE Adv Top Track';
  else if (pct >= 99.0) collegeBand = 'Top 5 NITs (ECE/EE/Mech) · Mid NIT CSE · IIIT Allahabad / DTU';
  else if (pct >= 98.0) collegeBand = 'Good NITs (Core & Circuital) · Top IIITs · JEE Advanced Qualified';
  else if (pct >= 96.0) collegeBand = 'Mid/New NITs · IIITs · Top State Engineering Colleges';
  else if (pct >= 93.2) collegeBand = 'JEE Advanced Cutoff Zone · GFTIs & State Govt Colleges';

  return {
    percentile: Number(pct.toFixed(2)),
    rank,
    target99Marks,
    gapTo99,
    collegeBand
  };
}

function addDaysISO(baseISO, delta) {
  const d = new Date(baseISO + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + delta);
  return d.toISOString().slice(0, 10);
}

/**
 * Generates a realistic, weightage-prioritized 14-day study timetable tailored to:
 * - User's unmastered chapters (Tier 1 first, weak subject boosted!)
 * - Daily study hours (4–12h)
 * - Strategy: 'high-roi' | 'balanced' | 'revision'
 */
export function generateSmartTimetable({
  syllabusData,
  syllabusState,
  todayISO,
  dailyHours = 7,
  weakSubject = 'chemistry',
  mode = 'high-roi',
  daysCount = 14
}) {
  const hrs = Math.max(3, Math.min(14, Number(dailyHours) || 7));
  const tasksPerDay = hrs >= 9 ? 4 : hrs >= 6 ? 3 : 2;

  // Score every chapter by exam ROI + weak subject priority + completion urgency
  const scored = syllabusData
    .map(ch => {
      const cs = syllabusState[ch.id] || { status: 'not-started', confidence: 3, pyqDone: false, lastRevised: null, revisions: 0 };
      const tierScore = ch.weight === 1 ? 60 : ch.weight === 2 ? 32 : 12;
      const weakBoost = ch.subject === weakSubject ? 26 : 0;
      const confGap = (5 - (cs.confidence || 3)) * 10;
      let statusBoost = 0;
      if (mode === 'revision') {
        statusBoost = cs.status === 'done' || cs.status === 'revising' ? 35 : cs.status === 'mastered' ? 10 : 18;
      } else {
        statusBoost = cs.status === 'not-started' ? 32 : cs.status === 'revising' ? 22 : cs.status === 'done' && !cs.pyqDone ? 18 : 4;
      }
      if (mode === 'high-roi' && ch.weight === 3) statusBoost -= 25;
      return { ch, cs, score: tierScore + weakBoost + confGap + statusBoost };
    })
    .sort((a, b) => b.score - a.score);

  // Interleave subjects so a student doesn't get burned out on 4 Physics chapters in one day
  const bySubj = { physics: [], chemistry: [], maths: [] };
  scored.forEach(item => { if (bySubj[item.ch.subject]) bySubj[item.ch.subject].push(item); });

  const order = weakSubject === 'chemistry'
    ? ['chemistry', 'physics', 'chemistry', 'maths']
    : weakSubject === 'physics'
      ? ['physics', 'chemistry', 'physics', 'maths']
      : weakSubject === 'maths'
        ? ['maths', 'chemistry', 'maths', 'physics']
        : ['chemistry', 'physics', 'maths'];

  const queue = [];
  let guard = 0;
  while (queue.length < daysCount * tasksPerDay && guard < 300) {
    const subj = order[guard % order.length];
    const next = bySubj[subj]?.shift() || bySubj.chemistry.shift() || bySubj.physics.shift() || bySubj.maths.shift();
    if (!next) break;
    queue.push(next);
    guard++;
  }

  const tasks = [];
  const blockMins = Math.round((hrs * 60) / tasksPerDay / 15) * 15;
  let qIdx = 0;

  for (let d = 0; d < daysCount; d++) {
    const date = addDaysISO(todayISO, d);
    // Every 7th day include a Mock + Error Analysis block
    const isMockDay = d > 0 && (d + 1) % 7 === 0;
    const slots = isMockDay ? Math.max(1, tasksPerDay - 1) : tasksPerDay;

    for (let s = 0; s < slots; s++) {
      const item = queue[qIdx++];
      if (!item) break;
      const { ch, cs } = item;
      const actionType = mode === 'revision'
        ? 'Revise Notes + 25 PYQs'
        : cs.status === 'not-started'
          ? 'Short Notes + Core Formulas + 20 PYQs'
          : !cs.pyqDone
            ? 'Solve 30 Chapter PYQs + Flashcards'
            : 'Quick Revision + Weak Cards Drill';

      tasks.push({
        id: `plan-${date}-${ch.id}-${s}`,
        date,
        chapterId: ch.id,
        subject: ch.subject,
        title: ch.name,
        subtitle: actionType,
        mins: Math.max(45, blockMins),
        done: false,
        tier: ch.weight
      });
    }

    if (isMockDay) {
      tasks.push({
        id: `plan-${date}-mock`,
        date,
        chapterId: null,
        subject: 'maths',
        title: 'NTA CBT Mock Test + Auto-Analysis',
        subtitle: 'Attempt mock + import wrong Qs to Mistake Log',
        mins: 180,
        done: false,
        tier: 1,
        isMock: true
      });
    }
  }

  return tasks;
}

/**
 * Rebalances all overdue unchecked tasks cleanly across the next 5 days starting today
 */
export function rebalanceBacklogTasks(tasks, todayISO) {
  const overdue = tasks.filter(t => !t.done && t.date < todayISO);
  if (!overdue.length) return { tasks, movedCount: 0 };

  const updated = tasks.map(t => ({ ...t }));
  const overdueIds = new Set(overdue.map(t => t.id));
  let slot = 0;
  for (const t of updated) {
    if (overdueIds.has(t.id)) {
      t.date = addDaysISO(todayISO, slot % 5);
      t.rescheduled = true;
      slot++;
    }
  }
  return { tasks: updated, movedCount: overdue.length };
}

/**
 * Computes chapters due for Spaced Revision (1d -> 3d -> 7d -> 15d curve)
 */
export function getSpacedRevisionDue(syllabusData, syllabusState, todayISO) {
  const intervals = [1, 3, 7, 15, 30];
  const due = [];
  const todayMs = new Date(todayISO + 'T00:00:00').getTime();

  for (const ch of syllabusData) {
    const cs = syllabusState[ch.id];
    if (!cs || !cs.lastRevised) continue;
    const revCount = Math.max(1, cs.revisions || 1);
    const waitDays = intervals[Math.min(intervals.length - 1, revCount - 1)];
    const lastMs = new Date(cs.lastRevised + 'T00:00:00').getTime();
    const elapsedDays = Math.floor((todayMs - lastMs) / 86400000);
    const nextDueISO = addDaysISO(cs.lastRevised, waitDays);
    if (elapsedDays >= waitDays) {
      due.push({
        chapter: ch,
        revisions: revCount,
        elapsedDays,
        overdueDays: elapsedDays - waitDays,
        nextDueISO
      });
    }
  }

  return due.sort((a, b) => (a.chapter.weight - b.chapter.weight) || (b.overdueDays - a.overdueDays));
}

export function getNextRevisionLabel(cs) {
  if (!cs || !cs.lastRevised) return 'Not started';
  const intervals = [1, 3, 7, 15, 30];
  const idx = Math.min(intervals.length - 1, Math.max(0, (cs.revisions || 1) - 1));
  return addDaysISO(cs.lastRevised, intervals[idx]);
}
