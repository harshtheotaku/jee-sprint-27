import { SYLLABUS_DATA } from './data/syllabus.js';
import { UI_TEXT, CHAPTER_HI, FORMULA_SHEETS_HI, PORTALS_HI } from './data/i18n.js';
import { loadChapterPyqs } from './data/pyq/engine.js';
import { DEFAULT_THEME_CONFIG, applyThemeConfig, openThemeStudioModal } from './theme_studio.js';
import {
  initAutoSync,
  scheduleCloudPush,
  pullAndMergeCloud,
  pushStateNow,
  signInWithGoogle,
  signInWithEmail,
  signUpWithEmail,
  signOutCloud,
  getSyncInfo
} from './sync.js';

const STORAGE_KEY = 'jeeSprint27_state_v2';
const BASE_FLASHCARD_COUNT = 2268;

// Lazy-loaded data stores (loaded on demand per tab so mobile first paint is >90% lighter & faster!)
let BASE_NOTES = [];
let EXTRA_FORMULA_SHEETS = [];
let EXTRA_DIAGRAMS_MAP = {};
let SHORT_NOTES_COMPARE = {};
let CHAPTER_VIDEOS = {};
let ALL_CHAPTER_FLASHCARDS = [];
let HINDI_FLASHCARDS = [];
let ALL_SHORT_NOTES = [];
let DIAGRAMS = {};
let NTA_PORTAL_LINKS = [];
let PYP_ARCHIVE = [];
let BUILTIN_MOCK_TESTS = [];
let MOCK_TESTS_HI = { tests: {}, questions: {} };
let PLANNER_MOD = null;
let REAL_SHIFT_PAPERS = [];
let loadRealShiftPaperFn = null;
let REAL_VERIFIED_PYQS = [];
let ESSENTIAL_DECKS = [];
let ESSENTIAL_FLASHCARDS = [];
let WORKED_EXAMPLES = {};
let EXTRA_COMPARE_TABLES = {};
let CONCEPT_ROADMAPS = {};
let PYQ_PATTERNS = {};
let NCERT_ORGANIC_DRILLS = [];
let NCERT_INORGANIC_DRILLS = [];
let STATEMENT_DRILLS = [];
let MATCH_DRILLS = [];
let NVT_DRILLS = [];
let ORGANIC_CHAINS = [];
let EXAM_EVE_100 = [];
let EXAM_EVE_CATEGORIES = [];
let CONCEPT_LABS_MOD = null;
let CONCEPT_LABS_P2_MOD = null;
let CONCEPT_LABS_P3_MOD = null;
const CONCEPT_LAB_P2_SET = new Set([
  'phy-units', 'phy-wep', 'chem-mole', 'chem-thermo', 'chem-periodic',
  'chem-pblock', 'chem-dfblock', 'chem-coordination', 'chem-salt', 'chem-goc',
  'chem-hydrocarbons', 'chem-haloalkanes', 'chem-alcohols', 'chem-carbonyls',
  'chem-amines', 'chem-biomolecules'
]);
const CONCEPT_LAB_P3_SET = new Set([
  'math-sets', 'math-seq', 'math-pnc', 'math-binomial', 'math-stats',
  'math-trig', 'math-lines', 'math-lcd', 'math-indef', 'math-de', 'math-3d'
]);
const CONCEPT_LAB_CHAPTERS = new Set(SYLLABUS_DATA.map(c => c.id));

const _loaded = {
  shortNotes: false,
  flashcards: false,
  flashcardsHi: false,
  essentials: false,
  formulas: false,
  mocks: false,
  mocksHi: false,
  realShifts: false,
  realPyqs: false,
  vaultPro: false,
  ncertDrills: false,
  statementDrills: false,
  matchDrills: false,
  nvtDrills: false,
  organicChains: false,
  examEve: false,
  conceptLabs: false,
  conceptLabsP2: false,
  conceptLabsP3: false,
  planner: false,
  hiFont: false
};
const _inflight = {};

function ensureHindiFont() {
  if (_loaded.hiFont || !isHi()) return;
  _loaded.hiFont = true;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap';
  document.head.appendChild(link);
}

async function ensureShortNotes() {
  if (_loaded.shortNotes) return;
  if (!_inflight.shortNotes) {
    _inflight.shortNotes = Promise.all([
      import('./data/short_notes/index.js'),
      import('./data/diagrams.js'),
      import('./data/short_notes_boost.js'),
      import('./data/chapter_videos.js')
    ]).then(([snMod, dMod, boostMod, vidMod]) => {
      ALL_SHORT_NOTES = snMod.ALL_SHORT_NOTES;
      DIAGRAMS = dMod.DIAGRAMS;
      EXTRA_DIAGRAMS_MAP = boostMod.EXTRA_DIAGRAMS_MAP;
      SHORT_NOTES_COMPARE = boostMod.SHORT_NOTES_COMPARE;
      CHAPTER_VIDEOS = vidMod.CHAPTER_VIDEOS;
      _loaded.shortNotes = true;
    }).finally(() => { delete _inflight.shortNotes; });
  }
  return _inflight.shortNotes;
}

async function ensureFlashcards(needHi = isHi()) {
  const jobs = [];
  if (!_loaded.flashcards) {
    if (!_inflight.flashcards) {
      _inflight.flashcards = Promise.all([
        import('./data/flashcards/index.js'),
        import('./data/diagrams.js')
      ]).then(([fcMod, dMod]) => {
        ALL_CHAPTER_FLASHCARDS = fcMod.ALL_CHAPTER_FLASHCARDS;
        DIAGRAMS = dMod.DIAGRAMS;
        _loaded.flashcards = true;
      }).finally(() => { delete _inflight.flashcards; });
    }
    jobs.push(_inflight.flashcards);
  }
  if (needHi && !_loaded.flashcardsHi) {
    if (!_inflight.flashcardsHi) {
      _inflight.flashcardsHi = import('./data/flashcards_hi.js').then(m => {
        HINDI_FLASHCARDS = m.HINDI_FLASHCARDS;
        _loaded.flashcardsHi = true;
      }).finally(() => { delete _inflight.flashcardsHi; });
    }
    jobs.push(_inflight.flashcardsHi);
  }
  if (jobs.length) await Promise.all(jobs);
}

async function ensureFormulaSheets() {
  const jobs = [];
  if (!_loaded.formulas) {
    if (!_inflight.formulas) {
      _inflight.formulas = Promise.all([
        import('./data/physics.js'),
        import('./data/chemistry.js'),
        import('./data/maths.js'),
        import('./data/formula_extras.js')
      ]).then(([pMod, cMod, mMod, eMod]) => {
        EXTRA_FORMULA_SHEETS = eMod.EXTRA_FORMULA_SHEETS;
        BASE_NOTES = [...pMod.PHYSICS_NOTES, ...cMod.CHEMISTRY_NOTES, ...mMod.MATHS_NOTES, ...eMod.EXTRA_FORMULA_SHEETS];
        _loaded.formulas = true;
      }).finally(() => { delete _inflight.formulas; });
    }
    jobs.push(_inflight.formulas);
  }
  if (ui.notesScope === 'all63' && !_loaded.shortNotes) {
    jobs.push(ensureShortNotes());
  }
  if (jobs.length) await Promise.all(jobs);
}

async function ensureMocks(needHi = isHi()) {
  const jobs = [];
  if (!_loaded.mocks) {
    if (!_inflight.mocks) {
      _inflight.mocks = import('./data/mock_tests.js').then(m => {
        NTA_PORTAL_LINKS = m.NTA_PORTAL_LINKS;
        PYP_ARCHIVE = m.PYP_ARCHIVE;
        BUILTIN_MOCK_TESTS = m.BUILTIN_MOCK_TESTS;
        _loaded.mocks = true;
      }).finally(() => { delete _inflight.mocks; });
    }
    jobs.push(_inflight.mocks);
  }
  if (needHi && !_loaded.mocksHi) {
    if (!_inflight.mocksHi) {
      _inflight.mocksHi = import('./data/mock_tests_hi.js').then(m => {
        MOCK_TESTS_HI = m.MOCK_TESTS_HI;
        _loaded.mocksHi = true;
      }).finally(() => { delete _inflight.mocksHi; });
    }
    jobs.push(_inflight.mocksHi);
  }
  if (jobs.length) await Promise.all(jobs);
}

async function ensurePlanner() {
  if (_loaded.planner && PLANNER_MOD) return PLANNER_MOD;
  if (!_inflight.planner) {
    _inflight.planner = import('./planner.js').then(m => {
      PLANNER_MOD = m;
      _loaded.planner = true;
      return m;
    }).finally(() => { delete _inflight.planner; });
  }
  return _inflight.planner;
}

async function ensureRealShifts() {
  if (_loaded.realShifts) return;
  if (!_inflight.realShifts) {
    _inflight.realShifts = import('./data/real_shifts/index.js').then(m => {
      REAL_SHIFT_PAPERS = m.REAL_SHIFT_PAPERS || [];
      loadRealShiftPaperFn = m.loadRealShiftPaper;
      _loaded.realShifts = true;
    }).catch(() => { _loaded.realShifts = true; }).finally(() => { delete _inflight.realShifts; });
  }
  return _inflight.realShifts;
}

async function ensureRealPyqs() {
  if (_loaded.realPyqs) return;
  if (!_inflight.realPyqs) {
    _inflight.realPyqs = import('./data/real_pyqs.js').then(m => {
      REAL_VERIFIED_PYQS = m.REAL_VERIFIED_PYQS || [];
      _loaded.realPyqs = true;
    }).catch(() => { _loaded.realPyqs = true; }).finally(() => { delete _inflight.realPyqs; });
  }
  return _inflight.realPyqs;
}

async function ensureEssentialCards() {
  if (_loaded.essentials) return;
  if (!_inflight.essentials) {
    _inflight.essentials = import('./data/flashcards_essentials.js').then(m => {
      ESSENTIAL_DECKS = m.ESSENTIAL_DECKS || [];
      ESSENTIAL_FLASHCARDS = m.ESSENTIAL_FLASHCARDS || [];
      _loaded.essentials = true;
    }).catch(() => { _loaded.essentials = true; }).finally(() => { delete _inflight.essentials; });
  }
  return _inflight.essentials;
}

async function ensureVaultPro() {
  if (_loaded.vaultPro) return;
  if (!_inflight.vaultPro) {
    _inflight.vaultPro = Promise.all([
      import('./data/chapter_vault_pro.js').catch(() => ({})),
      import('./data/roadmaps_part2.js').catch(() => ({})),
      import('./data/pyq_patterns.js').catch(() => ({}))
    ]).then(([m, r2, pm]) => {
      WORKED_EXAMPLES = m.WORKED_EXAMPLES || {};
      EXTRA_COMPARE_TABLES = m.EXTRA_COMPARE_TABLES || {};
      CONCEPT_ROADMAPS = { ...(m.CONCEPT_ROADMAPS || {}), ...(r2.CONCEPT_ROADMAPS_PART2 || {}) };
      PYQ_PATTERNS = pm.PYQ_PATTERNS || {};
      _loaded.vaultPro = true;
    }).catch(() => { _loaded.vaultPro = true; }).finally(() => { delete _inflight.vaultPro; });
  }
  return _inflight.vaultPro;
}

async function ensureNcertDrills() {
  if (_loaded.ncertDrills) return;
  if (!_inflight.ncertDrills) {
    _inflight.ncertDrills = import('./data/ncert_drills.js').then(m => {
      NCERT_ORGANIC_DRILLS = m.NCERT_ORGANIC_DRILLS || [];
      NCERT_INORGANIC_DRILLS = m.NCERT_INORGANIC_DRILLS || [];
      _loaded.ncertDrills = true;
    }).catch(() => { _loaded.ncertDrills = true; }).finally(() => { delete _inflight.ncertDrills; });
  }
  return _inflight.ncertDrills;
}

async function ensureStatementDrills() {
  if (_loaded.statementDrills) return;
  if (!_inflight.statementDrills) {
    _inflight.statementDrills = import('./data/statement_drills.js').then(m => {
      STATEMENT_DRILLS = m.STATEMENT_DRILLS || [];
      _loaded.statementDrills = true;
    }).catch(() => { _loaded.statementDrills = true; }).finally(() => { delete _inflight.statementDrills; });
  }
  return _inflight.statementDrills;
}

async function ensureMatchDrills() {
  if (_loaded.matchDrills) return;
  if (!_inflight.matchDrills) {
    _inflight.matchDrills = import('./data/match_drills.js').then(m => {
      MATCH_DRILLS = m.MATCH_DRILLS || [];
      _loaded.matchDrills = true;
    }).catch(() => { _loaded.matchDrills = true; }).finally(() => { delete _inflight.matchDrills; });
  }
  return _inflight.matchDrills;
}

async function ensureNvtDrills() {
  if (_loaded.nvtDrills) return;
  if (!_inflight.nvtDrills) {
    _inflight.nvtDrills = import('./data/nvt_drills.js').then(m => {
      NVT_DRILLS = m.NVT_DRILLS || [];
      _loaded.nvtDrills = true;
    }).catch(() => { _loaded.nvtDrills = true; }).finally(() => { delete _inflight.nvtDrills; });
  }
  return _inflight.nvtDrills;
}

async function ensureOrganicChains() {
  if (_loaded.organicChains) return;
  if (!_inflight.organicChains) {
    _inflight.organicChains = import('./data/organic_chains.js').then(m => {
      ORGANIC_CHAINS = m.ORGANIC_CHAINS || [];
      _loaded.organicChains = true;
    }).catch(() => { _loaded.organicChains = true; }).finally(() => { delete _inflight.organicChains; });
  }
  return _inflight.organicChains;
}

async function ensureExamEve() {
  if (_loaded.examEve) return;
  if (!_inflight.examEve) {
    _inflight.examEve = import('./data/exam_eve_cram.js').then(m => {
      EXAM_EVE_100 = m.EXAM_EVE_100 || [];
      EXAM_EVE_CATEGORIES = m.EXAM_EVE_CATEGORIES || [];
      _loaded.examEve = true;
    }).catch(() => { _loaded.examEve = true; }).finally(() => { delete _inflight.examEve; });
  }
  return _inflight.examEve;
}

async function ensureConceptLabs() {
  if (_loaded.conceptLabs && CONCEPT_LABS_MOD) return CONCEPT_LABS_MOD;
  if (!_inflight.conceptLabs) {
    _inflight.conceptLabs = import('./concept_labs.js').then(m => {
      CONCEPT_LABS_MOD = m;
      _loaded.conceptLabs = true;
      return m;
    }).catch(() => { _loaded.conceptLabs = true; return null; }).finally(() => { delete _inflight.conceptLabs; });
  }
  return _inflight.conceptLabs;
}

async function ensureConceptLabsP2() {
  if (_loaded.conceptLabsP2 && CONCEPT_LABS_P2_MOD) return CONCEPT_LABS_P2_MOD;
  if (!_inflight.conceptLabsP2) {
    _inflight.conceptLabsP2 = import('./concept_labs_part2.js').then(m => {
      CONCEPT_LABS_P2_MOD = m;
      _loaded.conceptLabsP2 = true;
      return m;
    }).catch(() => { _loaded.conceptLabsP2 = true; return null; }).finally(() => { delete _inflight.conceptLabsP2; });
  }
  return _inflight.conceptLabsP2;
}

async function ensureConceptLabsP3() {
  if (_loaded.conceptLabsP3 && CONCEPT_LABS_P3_MOD) return CONCEPT_LABS_P3_MOD;
  if (!_inflight.conceptLabsP3) {
    _inflight.conceptLabsP3 = import('./concept_labs_part3.js').then(m => {
      CONCEPT_LABS_P3_MOD = m;
      _loaded.conceptLabsP3 = true;
      return m;
    }).catch(() => { _loaded.conceptLabsP3 = true; return null; }).finally(() => { delete _inflight.conceptLabsP3; });
  }
  return _inflight.conceptLabsP3;
}

function unmountAllConceptLabs() {
  if (CONCEPT_LABS_MOD?.unmountConceptLab) CONCEPT_LABS_MOD.unmountConceptLab();
  if (CONCEPT_LABS_P2_MOD?.unmountConceptLabPart2) CONCEPT_LABS_P2_MOD.unmountConceptLabPart2();
  if (CONCEPT_LABS_P3_MOD?.unmountConceptLabPart3) CONCEPT_LABS_P3_MOD.unmountConceptLabPart3();
}

async function mountChapterConceptLab(chapterId, hostEl) {
  unmountAllConceptLabs();
  if (!hostEl) return;
  if (CONCEPT_LAB_P2_SET.has(chapterId)) {
    const mod = await ensureConceptLabsP2();
    if (mod?.mountConceptLabPart2 && ui.snActiveChapterId === chapterId && ui.snMode === 'reader' && document.body.contains(hostEl)) {
      mod.mountConceptLabPart2(chapterId, hostEl);
    }
    return;
  }
  if (CONCEPT_LAB_P3_SET.has(chapterId)) {
    const mod = await ensureConceptLabsP3();
    if (mod?.mountConceptLabPart3 && ui.snActiveChapterId === chapterId && ui.snMode === 'reader' && document.body.contains(hostEl)) {
      mod.mountConceptLabPart3(chapterId, hostEl);
    }
    return;
  }
  const mod = await ensureConceptLabs();
  if (mod?.mountConceptLab && ui.snActiveChapterId === chapterId && ui.snMode === 'reader' && document.body.contains(hostEl)) {
    mod.mountConceptLab(chapterId, hostEl);
  }
}

// Safely escape text, render markdown ![alt](url) diagrams as framed images, and preserve newlines
function renderRichText(raw) {
  if (!raw) return '';
  const escaped = escapeHTML(String(raw));
  return escaped
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, url) => {
      const safeUrl = url.replace(/"/g, '&quot;');
      return `<img class="q-inline-img" src="${safeUrl}" alt="${alt}" loading="lazy" />`;
    })
    .replace(/\n/g, '<br>');
}

function renderLoadingBox(targetEl, label = 'Loading…') {
  if (!targetEl) return;
  targetEl.innerHTML = `
    <div class="card skeleton-shell" role="status" aria-live="polite">
      <div class="skel-row"><span class="skel-bar w-40"></span><span class="skel-bar w-20"></span></div>
      <div class="skel-bar w-75"></div>
      <div class="skel-bar w-55"></div>
      <div class="skel-meta"><span class="sync-dot syncing"></span><span>${escapeHTML(label)}</span></div>
    </div>
  `;
}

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
    themeConfig: { ...DEFAULT_THEME_CONFIG },
    lang: 'en',        // 'en' | 'hi'
    targetDate: '2027-01-22',
    syllabus: {},
    bookmarks: {},
    starredCards: {},
    snProgress: {},
    studyLog: {},      // { [YYYY-MM-DD]: { mins, cards, pyqs, physics, chemistry, maths } }
    vaultChecks: {},   // { [chapterId]: { lecture, notes, pyq, dpp } }
    chapterNotes: {},  // { [chapterId]: string }
    planner: { dailyHours: 7, weakSubject: 'chemistry', mode: 'high-roi', tasks: [] },
    customNotes: [],
    customCards: [],
    cardProgress: {},
    reviewedToday: { date: todayISO(), count: 0 },
    mocks: [],
    mockReports: [],
    mistakes: [],
    pyqProgress: {},   // { [qId]: { chapterId, status: 'correct'|'wrong', userAnswer } }
    pyqBookmarks: {},  // { [qId]: true }
    dailySprintDoneDate: null,
    ncertDrillProgress: {}, // { [drillId]: 'correct' | 'wrong' }
    statementProgress: {},  // { [stmtId]: 'correct' | 'wrong' }
    matchProgress: {},      // { [matchId]: 'correct' | 'wrong' }
    nvtProgress: {},        // { [nvtId]: 'correct' | 'wrong' }
    chainProgress: {},      // { [chainId]: true }
    examEveLocked: {},      // { [eveId]: true }
    recentItems: []         // [{ kind: 'note'|'formula'|'cards'|'pyq', id, label }]
  };
}

let state = loadState();
let ui = {
  view: 'dashboard',
  // Short Notes
  snMode: 'browser',       // 'browser' | 'reader'
  snSubject: 'all',
  snStatus: 'all',         // 'all' | 'unrevised' | 'revised'
  snTier: 'all',
  snSearch: '',
  snActiveChapterId: null,
  snFontSize: 'md',        // 'sm' | 'md' | 'lg'
  snBlur: false,
  cbtFont: 'md',           // 'sm' | 'md' | 'lg'
  pypFilter: 'all',        // 'all' | '2026' | '2025' | '2024' | 'hard' | 'unattempted'
  pypSearch: '',

  // Formula Sheets (Clean NCERT Focus View)
  fsMode: 'browser',       // 'browser' | 'reader'
  fsActiveSheetId: null,
  fsCompact: false,
  notesSubject: 'all',
  notesScope: 'all63',     // 'all63' | 'master'
  notesSearch: '',
  bookmarksOnly: false,
  blurMode: false,
  notesCompact: false,
  notesCollapsed: {},
  notesAllCollapsed: false,
  notesLimit: window.innerWidth <= 860 ? 6 : 10,

  // Flashcards
  fcMode: 'browser',
  fcDepth: 'essential',    // 'essential' (~14/ch) | 'full' (36/ch)
  fcSubject: 'all',
  fcSort: 'default',       // 'default' | 'due' | 'weak' | 'tier'
  fcTagFilter: 'all',
  fcChapterSearch: '',
  fcHindiOnlyInHiMode: true,
  fcActiveChapterId: null,
  fcActiveDeckTag: 'all',
  fcCramMode: false,
  fcShuffledOrder: null,
  fcCurrentId: null,
  fcFlipped: false,
  fcSessionCount: 0,
  fcStreak: 0,
  fcLastUndo: null,

  // Chapterwise PYQ Quiz
  pyqMode: 'browser',      // 'browser' | 'runner'
  pyqBank: 'verified',     // 'verified' (Real NTA PYQs) | 'ncert' (NCERT Drills) | 'drills' (Extra Speed Drills)
  pyqDiffFilter: 'all',    // 'all' | 'Easy' | 'Moderate' | 'Hard'
  pyqSubject: 'all',
  pyqTier: 'all',
  pyqSearch: '',
  pyqActiveChapterId: null,
  pyqYearFilter: 'all',    // 'all' | 'latest' | '2026' | '2025' | '2024' | 'older' | 'unsolved' | 'wrong' | 'bookmarked'
  pyqLoadedList: [],
  pyqIndex: 0,
  pyqSelectedOpt: null,    // transient selection before clicking Check
  pyqChecked: false,

  // NCERT Organic & Inorganic Rapid-Fire Drill Trainer
  ncertTrack: 'organic',   // 'organic' | 'inorganic' | 'mixed'
  ncertCategory: 'all',
  ncertOnlyWrong: false,
  ncertIndex: 0,
  ncertSelected: null,
  ncertStreak: 0,

  // NTA Statement I/II & Assertion-Reason Sniper
  stmtSubject: 'all',      // 'all' | 'physics' | 'chemistry' | 'maths'
  stmtFormat: 'all',       // 'all' | 'statement' | 'assertion-reason'
  stmtOnlyUnmastered: false,
  stmtIndex: 0,
  stmtSelected: null,
  stmtStreak: 0,

  // 60 NTA Match-the-List (List I <-> List II)
  matchSubject: 'all',
  matchOnlyUnmastered: false,
  matchIndex: 0,
  matchSelected: null,
  matchStreak: 0,

  // 100 NTA Section-B Integer (NVT) Sprint
  nvtSubject: 'all',
  nvtDiff: 'all',
  nvtOnlyUnmastered: false,
  nvtIndex: 0,
  nvtChecked: false,
  nvtLastVal: '',
  nvtStreak: 0,

  // 40 Multi-Step Organic Synthesis Chains
  chainCategory: 'all',
  chainOnlyUnsolved: false,
  chainIndex: 0,
  chainStepIdx: 0,
  chainStepSelected: null,

  // Exam-Eve 30-Min Hyper-Cram Studio
  eveCategory: 'all',
  eveOnlyUnlocked: false,
  eveIndex: 0,
  eveRevealed: false,
  eveRemainingSecs: 1800,
  eveTimer: null,

  // Hands-Free Flashcard Audio Recall
  fcAudioOn: false,
  rpTargetPct: 99.0,

  // Syllabus
  sylSubject: 'all',
  sylSmart: 'all',
  sylSearch: '',

  // Mocks
  mocksSubtab: 'cbt-hub',
  activeReportId: null,
  reviewFilter: 'all',
  mistakeSubject: 'all',
  mistakeStatus: 'open'
};

let cbt = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('jeeSprint27_state_v1');
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const merged = { ...defaultState(), ...parsed };
    if (!merged.starredCards || typeof merged.starredCards !== 'object') merged.starredCards = {};
    if (!merged.snProgress || typeof merged.snProgress !== 'object') merged.snProgress = {};
    if (!merged.studyLog || typeof merged.studyLog !== 'object') merged.studyLog = {};
    if (!merged.vaultChecks || typeof merged.vaultChecks !== 'object') merged.vaultChecks = {};
    if (!merged.chapterNotes || typeof merged.chapterNotes !== 'object') merged.chapterNotes = {};
    if (!merged.pyqBookmarks || typeof merged.pyqBookmarks !== 'object') merged.pyqBookmarks = {};
    if (!merged.planner || typeof merged.planner !== 'object') {
      merged.planner = { dailyHours: 7, weakSubject: 'chemistry', mode: 'high-roi', tasks: [] };
    }
    if (!Array.isArray(merged.planner.tasks)) merged.planner.tasks = [];
    if (!merged.reviewedToday || merged.reviewedToday.date !== todayISO()) {
      merged.reviewedToday = { date: todayISO(), count: 0 };
    }
    return merged;
  } catch {
    return defaultState();
  }
}

function saveState(skipCloud = false) {
  state._updatedAt = Date.now();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  if (!skipCloud) scheduleCloudPush();
}

// ==================== I18N HELPERS ====================
function isHi() { return state.lang === 'hi'; }

function t(key, fallback = '') {
  const dict = UI_TEXT[state.lang] || UI_TEXT.en || {};
  return dict[key] ?? UI_TEXT.en?.[key] ?? fallback ?? key;
}

function subjLabel(subj) {
  if (subj === 'physics') return t('physics', 'Physics');
  if (subj === 'chemistry') return t('chemistry', 'Chemistry');
  if (subj === 'maths') return t('maths', 'Mathematics');
  return subj;
}

function chName(chapterId, fallback = '') {
  if (isHi() && CHAPTER_HI[chapterId]?.name) return CHAPTER_HI[chapterId].name;
  const ch = SYLLABUS_DATA.find(c => c.id === chapterId);
  return ch ? ch.name : fallback;
}

function chTopic(chapterId, fallback = '') {
  if (isHi() && CHAPTER_HI[chapterId]?.topic) return CHAPTER_HI[chapterId].topic;
  const ch = SYLLABUS_DATA.find(c => c.id === chapterId);
  return ch ? ch.topic : fallback;
}

function errTypeLabel(type) {
  if (isHi() && UI_TEXT.hi?.errTypes?.[type]) return UI_TEXT.hi.errTypes[type];
  return type;
}

function tagLabel(tag) {
  if (isHi() && UI_TEXT.hi?.tags?.[tag]) return UI_TEXT.hi.tags[tag];
  return tag;
}

function applyLanguage() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll('#langSwitch .lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === state.lang);
  });
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const val = t(key, '');
    if (val) el.textContent = val;
  });
  // Update timer mode & toggle labels
  const activePreset = document.querySelector('.preset-btn.active');
  if (activePreset) {
    document.getElementById('timerModeLabel').textContent = t(activePreset.dataset.label, 'Focus Sprint');
  }
  // Round 1–6 Deep Hindi/English UI Parity
  const hi = isHi();
  const setTxt = (id, en, hiTxt) => { const e = document.getElementById(id); if (e) e.textContent = hi ? hiTxt : en; };
  setTxt('launchExamEveBtn', '⚡ 30-Min Exam-Eve Cram', '⚡ 30-मिनट एग्जाम-ईव क्रैम');
  setTxt('openRoiMatrixBtn', '28-Shift Blind-Spot Matrix', '28-शिफ्ट ब्लाइंड-स्पॉट मैट्रिक्स');
  setTxt('launchDailySprintBtn', 'Start 10-Q Sprint →', '10-प्रश्न स्प्रिंट शुरू करें →');
  setTxt('launchOrgDrillBtn', 'Practice Reagents →', 'अभिकर्मक अभ्यास →');
  setTxt('launchInorgDrillBtn', 'Practice Traps →', 'अपवाद अभ्यास →');
  setTxt('launchStmtDrillBtn', 'Start Sniper →', 'कथन अभ्यास →');
  setTxt('launchFixMistakesCbtBtn', '↺ Launch "Fix My Mistakes" CBT', '↺ "गलतियाँ सुधारें" CBT शुरू करें');
  setTxt('printErrorBookletBtn', 'Print A4 Error Booklet', 'A4 मिस्टेक बुकलेट प्रिंट');
  setTxt('cbtRoughSheetBtn', 'Rough Sheet (R)', 'रफ़ शीट (R)');
  const pyqTabLabels = {
    verified: hi ? 'असली NTA PYQs' : 'Verified NTA PYQs',
    nvt: hi ? 'पूर्णांक NVT (100)' : 'Integer NVT (100)',
    statements: hi ? 'कथन I/II व A-R' : 'Statement I/II & A-R',
    match: hi ? 'सूची मिलान (60)' : 'Match List (60)',
    chains: hi ? 'ऑर्गेनिक चेन (40)' : 'Organic Chains (40)',
    ncert: hi ? 'NCERT ड्रिल्स' : 'NCERT Drills',
    drills: hi ? 'अतिरिक्त अभ्यास' : 'Extra Drills'
  };
  document.querySelectorAll('#pyqBankModeToggle .seg-btn').forEach(b => {
    if (pyqTabLabels[b.dataset.bank]) b.textContent = pyqTabLabels[b.dataset.bank];
  });
  updateTimerUI();
  updateCountdown();
}

// ==================== GENERAL HELPERS ====================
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
    } catch { /* fallback */ }
  }
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => { el.hidden = true; }, 2800);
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
  if (isHi() && ui.fcHindiOnlyInHiMode) {
    return [...HINDI_FLASHCARDS, ...state.customCards];
  }
  return [...(isHi() ? HINDI_FLASHCARDS : []), ...ALL_CHAPTER_FLASHCARDS, ...state.customCards];
}

function getAllCardsCountFast() {
  if (_loaded.flashcards) return getAllCards().length;
  return BASE_FLASHCARD_COUNT + state.customCards.length;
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
function getNormalizedThemeConfig() {
  const mode = state.themeConfig?.mode || (state.theme === 'dark' ? 'dark' : 'light');
  return {
    ...DEFAULT_THEME_CONFIG,
    mode,
    presetId: state.themeConfig?.presetId || (mode === 'dark' ? 'dark-titanium' : 'light-paper'),
    ...(state.themeConfig || {})
  };
}

function applyTheme() {
  const cfg = getNormalizedThemeConfig();
  state.theme = cfg.mode;
  state.themeConfig = cfg;
  applyThemeConfig(cfg, state.theme);
}

function showThemeStudio() {
  closeMobileSidebar(true);
  openThemeStudioModal({
    getConfig: () => getNormalizedThemeConfig(),
    onUpdate: (nextCfg) => {
      state.themeConfig = nextCfg;
      state.theme = nextCfg.mode;
      applyTheme();
      saveState();
    },
    openModal,
    closeModal,
    isHi: isHi()
  });
}

function updateCountdown() {
  const diff = daysBetween(todayISO(), state.targetDate);
  document.getElementById('daysLeftNum').textContent = diff >= 0 ? diff : 0;
  const d = new Date(state.targetDate + 'T00:00:00');
  const locale = isHi() ? 'hi-IN' : 'en-IN';
  document.getElementById('targetDateLabel').textContent = d.toLocaleDateString(locale, { month: 'short', day: 'numeric', year: 'numeric' });
}

// ==================== MOBILE COLLAPSIBLE LEFT SIDEBAR ====================
function openMobileSidebar() {
  const sb = document.getElementById('appSidebar');
  const bd = document.getElementById('sidebarBackdrop');
  const btn = document.getElementById('mobileMenuBtn');
  if (!sb) return;
  sb.classList.add('open');
  if (bd) {
    bd.hidden = false;
    requestAnimationFrame(() => bd.classList.add('open'));
  }
  if (btn) btn.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
  pushNavHistory(false, 'sidebar');
}

function closeMobileSidebar(silent = false) {
  const sb = document.getElementById('appSidebar');
  const bd = document.getElementById('sidebarBackdrop');
  const btn = document.getElementById('mobileMenuBtn');
  if (!sb) return;
  const wasOpen = sb.classList.contains('open');
  sb.classList.remove('open');
  if (bd) {
    bd.classList.remove('open');
    clearTimeout(closeMobileSidebar._t);
    closeMobileSidebar._t = setTimeout(() => {
      if (!sb.classList.contains('open')) bd.hidden = true;
    }, 260);
  }
  if (btn) btn.setAttribute('aria-expanded', 'false');
  if (!cbt) document.body.style.overflow = '';
  if (wasOpen && !silent) pushNavHistory(true);
}

function updateMobileTitle(viewName) {
  const el = document.getElementById('mobileViewTitle');
  if (!el) return;
  const map = {
    dashboard: t('navDashboard', 'Dashboard'),
    planner: t('navPlanner', 'Study Planner'),
    shortnotes: t('navShortNotes', 'Short Notes'),
    flashcards: t('navFlashcards', 'Flashcards'),
    pyq: t('navPyq', 'PYQ Quiz'),
    notes: t('navNotes', 'Formula Sheets'),
    mocks: t('navMocks', 'NTA Mocks'),
    syllabus: t('navSyllabus', 'Syllabus')
  };
  el.textContent = map[viewName] || 'JEE Sprint \'27';
}

// ==================== SPA BROWSER HISTORY ROUTER (FIXES BACK BUTTON / SWIPE-BACK) ====================
let _navPopping = false;
let _lastNavSig = '';

function getActiveOverlayName() {
  const rs = document.getElementById('roughSheetOverlay');
  if (rs && !rs.hidden) return 'rough';
  const mb = document.getElementById('modalBackdrop');
  if (mb && !mb.hidden) return 'modal';
  const eve = document.getElementById('examEveOverlay');
  if (eve && !eve.hidden) return 'eve';
  if (cbt) return 'cbt';
  const sb = document.getElementById('appSidebar');
  if (sb && sb.classList.contains('open')) return 'sidebar';
  return null;
}

function getNavSnapshot(overlayOverride = undefined) {
  return {
    view: ui.view,
    snMode: ui.snMode,
    snCh: ui.snActiveChapterId || null,
    fcMode: ui.fcMode,
    fcCh: ui.fcActiveChapterId || null,
    pyqMode: ui.pyqMode,
    pyqBank: ui.pyqBank,
    pyqCh: ui.pyqActiveChapterId || null,
    fsMode: ui.fsMode,
    fsId: ui.fsActiveSheetId || null,
    mocksSubtab: ui.mocksSubtab,
    overlay: overlayOverride !== undefined ? overlayOverride : getActiveOverlayName()
  };
}

function navSnapshotToHash(snap) {
  let h = `#${snap.view || 'dashboard'}`;
  if (snap.view === 'shortnotes' && snap.snMode === 'reader' && snap.snCh) h += `/${snap.snCh}`;
  else if (snap.view === 'flashcards' && snap.fcMode === 'player' && snap.fcCh) h += `/${snap.fcCh}`;
  else if (snap.view === 'pyq') {
    if (snap.pyqMode === 'runner' && snap.pyqCh) h += `/runner/${snap.pyqCh}`;
    else if (snap.pyqBank && snap.pyqBank !== 'verified') h += `/${snap.pyqBank}`;
  } else if (snap.view === 'notes' && snap.fsMode === 'reader' && snap.fsId) h += `/${snap.fsId}`;
  else if (snap.view === 'mocks' && snap.mocksSubtab && snap.mocksSubtab !== 'cbt-hub') h += `/${snap.mocksSubtab}`;
  if (snap.overlay) h += `/_${snap.overlay}`;
  return h;
}

function pushNavHistory(replace = false, overlayOverride = undefined) {
  if (_navPopping || typeof window === 'undefined' || !window.history) return;
  const snap = getNavSnapshot(overlayOverride);
  const sig = JSON.stringify(snap);
  if (!replace && sig === _lastNavSig) return;
  _lastNavSig = sig;
  const hash = navSnapshotToHash(snap);
  try {
    if (replace) window.history.replaceState(snap, '', hash);
    else window.history.pushState(snap, '', hash);
  } catch { /* ignore SecurityError on file:// */ }
}

function applyInitialHashRoute() {
  const raw = (window.location.hash || '').replace(/^#/, '').split('/_')[0];
  if (!raw) return;
  const parts = raw.split('/').filter(Boolean);
  const validViews = new Set(['dashboard', 'planner', 'shortnotes', 'flashcards', 'pyq', 'notes', 'mocks', 'syllabus']);
  if (!parts.length || !validViews.has(parts[0])) return;
  ui.view = parts[0];
  if (parts[0] === 'shortnotes' && parts[1]) {
    ui.snMode = 'reader'; ui.snActiveChapterId = parts[1];
  } else if (parts[0] === 'flashcards' && parts[1]) {
    ui.fcMode = 'player'; ui.fcActiveChapterId = parts[1];
  } else if (parts[0] === 'pyq' && parts[1]) {
    if (parts[1] === 'runner' && parts[2]) { ui.pyqMode = 'runner'; ui.pyqActiveChapterId = parts[2]; }
    else if (['verified', 'nvt', 'statements', 'match', 'chains', 'ncert', 'drills'].includes(parts[1])) { ui.pyqBank = parts[1]; }
  } else if (parts[0] === 'notes' && parts[1]) {
    ui.fsMode = 'reader'; ui.fsActiveSheetId = parts[1];
  } else if (parts[0] === 'mocks' && parts[1]) {
    if (['cbt-hub', 'auto-report', 'rank-predictor', 'mock-log', 'mistake-log'].includes(parts[1])) ui.mocksSubtab = parts[1];
  }
}

async function handlePopState(e) {
  const target = (e.state && e.state.view) ? e.state : {
    view: 'dashboard', snMode: 'browser', snCh: null, fcMode: 'browser', fcCh: null,
    pyqMode: 'browser', pyqBank: 'verified', pyqCh: null, fsMode: 'browser', fsId: null,
    mocksSubtab: 'cbt-hub', overlay: null
  };

  // 1. Guard active CBT exam against accidental back swipe
  if (cbt && target.overlay !== 'cbt') {
    const leave = confirm(isHi() ? 'बिना सबमिट किए टेस्ट से बाहर निकलें?' : 'Exit CBT test without submitting?');
    if (!leave) {
      pushNavHistory(false, 'cbt');
      return;
    }
    clearInterval(cbt.timerInterval);
    cbt = null;
    closeRoughSheet(true);
    document.getElementById('cbtOverlay').hidden = true;
    document.body.style.overflow = '';
  }

  _navPopping = true;
  try {
    // 2. Dismiss open overlays if target state does not have them
    const rs = document.getElementById('roughSheetOverlay');
    if (rs && !rs.hidden && target.overlay !== 'rough') closeRoughSheet(true);

    const mb = document.getElementById('modalBackdrop');
    if (mb && !mb.hidden && target.overlay !== 'modal') closeModal(true);

    const eve = document.getElementById('examEveOverlay');
    if (eve && !eve.hidden && target.overlay !== 'eve') closeExamEveMode(true);

    const sb = document.getElementById('appSidebar');
    if (sb && sb.classList.contains('open') && target.overlay !== 'sidebar') closeMobileSidebar(true);

    // 3. Restore view & sub-mode cleanly
    const prevView = ui.view;
    if (target.view !== 'flashcards' || target.fcMode !== 'player') stopFlashcardAudio();
    if ((target.view !== 'shortnotes' || target.snMode !== 'reader')) {
      unmountAllConceptLabs();
    }

    ui.view = target.view || 'dashboard';
    ui.snMode = target.snMode || 'browser';
    ui.snActiveChapterId = target.snCh || ui.snActiveChapterId;
    ui.fcMode = target.fcMode || 'browser';
    ui.fcActiveChapterId = target.fcCh || ui.fcActiveChapterId;
    ui.pyqMode = target.pyqMode || 'browser';
    ui.pyqBank = target.pyqBank || 'verified';
    ui.pyqActiveChapterId = target.pyqCh || ui.pyqActiveChapterId;
    ui.fsMode = target.fsMode || 'browser';
    ui.fsActiveSheetId = target.fsId || ui.fsActiveSheetId;
    ui.mocksSubtab = target.mocksSubtab || 'cbt-hub';

    updateMobileTitle(ui.view);
    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === ui.view);
    });
    document.querySelectorAll('.view').forEach(sec => {
      sec.classList.toggle('active', sec.id === `view-${ui.view}`);
    });
    if (prevView !== ui.view) window.scrollTo({ top: 0, behavior: 'instant' });

    if (ui.view === 'pyq' && ui.pyqMode === 'runner' && ui.pyqActiveChapterId && !ui.pyqLoadedList.length) {
      await openChapterPyq(ui.pyqActiveChapterId, ui.pyqYearFilter);
    } else {
      await renderCurrentView();
    }
    _lastNavSig = JSON.stringify(getNavSnapshot());
  } finally {
    _navPopping = false;
  }
}

function switchView(viewName) {
  if (viewName !== 'flashcards') stopFlashcardAudio();
  if (viewName !== 'shortnotes') unmountAllConceptLabs();
  ui.view = viewName;
  closeMobileSidebar(true);
  updateMobileTitle(viewName);
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });
  document.querySelectorAll('#mobileBottomNav .mb-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });
  document.querySelectorAll('.view').forEach(sec => {
    sec.classList.toggle('active', sec.id === `view-${viewName}`);
  });
  window.scrollTo({ top: 0, behavior: 'instant' });
  pushNavHistory();
  renderCurrentView();
}

async function renderCurrentView() {
  ensureHindiFont();
  updateDueBadge();
  updatePlannerBadge();
  updateMobileTitle(ui.view);
  if (ui.view === 'dashboard') { renderDashboard(); return; }
  if (ui.view === 'planner') {
    if (!_loaded.planner) {
      renderLoadingBox(document.getElementById('plannerBodyContainer'), isHi() ? 'स्टडी प्लानर लोड हो रहा है…' : 'Loading Study Planner…');
      await ensurePlanner();
    }
    if (ui.view === 'planner') renderPlannerView();
    return;
  }
  if (ui.view === 'syllabus') { renderSyllabus(); return; }
  if (ui.view === 'pyq') {
    if (ui.pyqBank === 'verified' && !_loaded.realPyqs) {
      renderLoadingBox(document.getElementById(ui.pyqMode === 'runner' ? 'pyqRunnerContent' : 'pyqChapterGrid'), 'Loading Verified NTA PYQs…');
      await ensureRealPyqs();
    }
    if (ui.view === 'pyq') renderPyqView();
    return;
  }

  if (ui.view === 'shortnotes') {
    if (!_loaded.shortNotes || !_loaded.vaultPro) {
      renderLoadingBox(document.getElementById(ui.snMode === 'reader' ? 'snReaderContent' : 'snChapterGrid'), isHi() ? 'शॉर्ट नोट्स लोड हो रहे हैं…' : 'Loading Short Notes…');
      await Promise.all([ensureShortNotes(), ensureVaultPro()]);
    }
    if (ui.snMode === 'reader' && !_loaded.flashcards) {
      ensureFlashcards(isHi()).then(() => { if (ui.view === 'shortnotes' && ui.snMode === 'reader') renderShortNoteReader(); });
    }
    if (ui.view === 'shortnotes') renderShortNotesView();
    return;
  }

  if (ui.view === 'flashcards') {
    if (!_loaded.flashcards || !_loaded.essentials || (isHi() && !_loaded.flashcardsHi)) {
      renderLoadingBox(document.getElementById(ui.fcMode === 'player' ? 'flashcardStage' : 'fcChapterGrid'), isHi() ? 'फ्लैशकार्ड्स लोड हो रहे हैं…' : 'Loading Flashcards…');
      await Promise.all([ensureFlashcards(isHi()), ensureEssentialCards()]);
      updateDueBadge();
    }
    if (ui.view === 'flashcards') renderFlashcardsView();
    return;
  }

  if (ui.view === 'notes') {
    if (!_loaded.formulas || !_loaded.shortNotes) {
      renderLoadingBox(document.getElementById(ui.fsMode === 'reader' ? 'fsReaderContent' : 'notesContainer'), isHi() ? 'सूत्र शीट लोड हो रही हैं…' : 'Loading NCERT Formula Sheets…');
      await Promise.all([ensureFormulaSheets(), ensureShortNotes()]);
    }
    if (ui.view === 'notes') renderNotes();
    return;
  }

  if (ui.view === 'mocks') {
    if (!_loaded.realShifts || !_loaded.mocks || (isHi() && !_loaded.mocksHi)) {
      await Promise.all([ensureRealShifts(), ensureMocks(isHi())]);
    }
    if (ui.view === 'mocks') renderMocksView();
  }
}

function updateDueBadge() {
  document.getElementById('dueBadge').textContent = getAllCardsCountFast();
}

function updatePlannerBadge() {
  const el = document.getElementById('plannerTodayBadge');
  if (!el) return;
  const today = todayISO();
  const pending = (state.planner?.tasks || []).filter(t => !t.done && t.date <= today).length;
  el.textContent = pending;
}

function logStudyActivity({ mins = 0, cards = 0, pyqs = 0, subject = null } = {}) {
  const today = todayISO();
  if (!state.studyLog) state.studyLog = {};
  const cur = state.studyLog[today] || { mins: 0, cards: 0, pyqs: 0, physics: 0, chemistry: 0, maths: 0 };
  cur.mins = (cur.mins || 0) + mins;
  cur.cards = (cur.cards || 0) + cards;
  cur.pyqs = (cur.pyqs || 0) + pyqs;
  if (subject && ['physics', 'chemistry', 'maths'].includes(subject)) {
    cur[subject] = (cur[subject] || 0) + mins;
  }
  state.studyLog[today] = cur;
  updateSidebarDailyGoal();
}

function updateSidebarDailyGoal() {
  const txtEl = document.getElementById('sidebarGoalText');
  const fillEl = document.getElementById('sidebarGoalFill');
  if (!txtEl || !fillEl) return;
  const todayMins = (state.studyLog && state.studyLog[todayISO()]?.mins) || 0;
  const targetHrs = Number(state.planner?.dailyHours || 7);
  const targetMins = Math.max(60, targetHrs * 60);
  const pct = Math.min(100, Math.round((todayMins / targetMins) * 100));
  const hrs = Math.floor(todayMins / 60);
  const rem = todayMins % 60;
  const doneStr = hrs ? (rem ? `${hrs}h ${rem}m` : `${hrs}h`) : `${todayMins}m`;
  txtEl.textContent = `${doneStr} / ${targetHrs}h`;
  fillEl.style.width = `${pct}%`;
}

// ==================== FOCUS TIMER ====================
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
  const txt = formatTime(timerState.remainingSecs);
  document.getElementById('timerDisplay').textContent = txt;
  document.getElementById('timerToggleBtn').textContent = timerState.running ? t('pause', 'Pause') : t('start', 'Start');
  const pill = document.getElementById('floatingTimerPill');
  const pTxt = document.getElementById('floatingTimerText');
  if (pill && pTxt) {
    pill.hidden = !timerState.running;
    pTxt.textContent = txt;
  }
}

function beepDone() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t0 = ctx.currentTime + i * 0.14;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(0.09, t0 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.6);
    });
  } catch { /* ignore */ }
}

function showFocusCompleteModal(doneMins) {
  if (cbt || !document.getElementById('modalBackdrop')?.hidden) return;
  const todayMins = (state.studyLog && state.studyLog[todayISO()]?.mins) || doneMins;
  const targetHrs = Number(state.planner?.dailyHours || 7);
  openModal(`
    <div style="text-align:center;padding:8px 4px;">
      <span class="tag tier1" style="margin-bottom:10px;display:inline-flex;">FOCUS SPRINT COMPLETE</span>
      <h2 style="font-size:24px;margin:4px 0 6px;">+${doneMins}m Deep Focus Logged</h2>
      <p class="subtitle" style="margin-bottom:18px;">Today's study total: <strong>${todayMins}m</strong> / ${targetHrs}h goal · Added to your 90-day consistency heatmap.</p>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
        <button type="button" class="btn btn-secondary btn-sm" id="fcBreak5Btn">Start 5m Break</button>
        <button type="button" class="btn btn-primary btn-sm" id="fcNext25Btn">Start Next 25m Sprint →</button>
        <button type="button" class="btn btn-ghost btn-sm" id="fcDoneModalBtn">Done</button>
      </div>
    </div>
  `);
  document.getElementById('fcDoneModalBtn')?.addEventListener('click', () => closeModal());
  document.getElementById('fcBreak5Btn')?.addEventListener('click', () => {
    closeModal();
    setTimerPreset(5, 'Short Break');
    toggleTimer();
  });
  document.getElementById('fcNext25Btn')?.addEventListener('click', () => {
    closeModal();
    setTimerPreset(25, 'focusSprint');
    toggleTimer();
  });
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
        const doneMins = Math.max(1, Math.round(timerState.totalSecs / 60));
        logStudyActivity({ mins: doneMins });
        saveState();
        updateTimerUI();
        beepDone();
        if (ui.view === 'dashboard') renderStudyHeatmap();
        showToast(isHi() ? `सत्र पूरा! +${doneMins}m स्टडी लॉग हुई।` : `Session complete! +${doneMins}m logged to your study heatmap.`);
        showFocusCompleteModal(doneMins);
      }
    }, 1000);
  }
  updateTimerUI();
}

// ==================== OFFLINE PROCEDURAL FOCUS AMBIENCE (WEB AUDIO) ====================
const ambientAudio = { mode: 'off', ctx: null, src: null, gain: null };
function stopAmbientNoise() {
  try {
    if (ambientAudio.gain && ambientAudio.ctx) {
      ambientAudio.gain.gain.exponentialRampToValueAtTime(0.0001, ambientAudio.ctx.currentTime + 0.18);
    }
    const oldSrc = ambientAudio.src;
    const oldCtx = ambientAudio.ctx;
    setTimeout(() => {
      try { oldSrc?.stop(); oldCtx?.close(); } catch { /* ignore */ }
    }, 200);
  } catch { /* ignore */ }
  ambientAudio.src = null;
  ambientAudio.ctx = null;
  ambientAudio.gain = null;
  ambientAudio.mode = 'off';
  updateAmbientNoiseUI();
}
function startAmbientNoise(mode) {
  stopAmbientNoise();
  if (mode === 'off') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      if (mode === 'brown') {
        lastOut = (lastOut + 0.02 * white) / 1.02;
        data[i] = lastOut * 3.2;
      } else {
        // Soft rain pink-ish shimmer
        lastOut = lastOut * 0.92 + white * 0.08;
        data[i] = lastOut * 1.9 + white * 0.06;
      }
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = mode === 'brown' ? 'lowpass' : 'bandpass';
    filter.frequency.value = mode === 'brown' ? 320 : 1150;
    filter.Q.value = mode === 'brown' ? 0.7 : 0.45;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(mode === 'brown' ? 0.14 : 0.09, ctx.currentTime + 0.4);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();

    ambientAudio.ctx = ctx;
    ambientAudio.src = src;
    ambientAudio.gain = gain;
    ambientAudio.mode = mode;
    updateAmbientNoiseUI();
  } catch {
    ambientAudio.mode = 'off';
    updateAmbientNoiseUI();
  }
}
function cycleAmbientNoise() {
  const next = ambientAudio.mode === 'off' ? 'brown' : ambientAudio.mode === 'brown' ? 'rain' : 'off';
  if (next === 'off') stopAmbientNoise();
  else startAmbientNoise(next);
}
function updateAmbientNoiseUI() {
  const btn = document.getElementById('ambientNoiseBtn');
  const lbl = document.getElementById('ambientNoiseLabel');
  if (!btn || !lbl) return;
  const active = ambientAudio.mode !== 'off';
  btn.classList.toggle('active', active);
  lbl.textContent = ambientAudio.mode === 'brown'
    ? (isHi() ? 'ब्राउन नॉइज़ · चालू' : 'Brown Noise · On')
    : ambientAudio.mode === 'rain'
    ? (isHi() ? 'हल्की बारिश · चालू' : 'Soft Rain · On')
    : (isHi() ? 'फोकस साउंड: बंद' : 'Ambience: Off');
}

function setTimerPreset(mins, labelKey) {
  clearInterval(timerState.interval);
  timerState.running = false;
  timerState.totalSecs = mins * 60;
  timerState.remainingSecs = mins * 60;
  document.getElementById('timerModeLabel').textContent = t(labelKey, labelKey);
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

function recordRecentStudy(kind, id, label) {
  if (!id || !label) return;
  if (!Array.isArray(state.recentItems)) state.recentItems = [];
  state.recentItems = [
    { kind, id, label: String(label).slice(0, 34) },
    ...state.recentItems.filter(x => !(x.kind === kind && x.id === id))
  ].slice(0, 4);
  saveState();
}

function renderContinueStrip() {
  const strip = document.getElementById('continueStudyStrip');
  if (!strip) return;
  const items = Array.isArray(state.recentItems) ? state.recentItems : [];
  if (!items.length) { strip.hidden = true; return; }
  strip.hidden = false;
  const kindLabels = { note: 'NOTES', formula: 'FORMULAS', cards: 'CARDS', pyq: 'PYQ' };
  strip.innerHTML = `
    <span class="continue-lbl">${isHi() ? 'जहाँ छोड़ा था वहाँ से जारी रखें' : 'Continue'}</span>
    ${items.map((it, i) => `
      <button type="button" class="continue-chip" data-recent-idx="${i}">
        <span class="continue-chip-type">${kindLabels[it.kind] || 'OPEN'}</span>
        <span>${escapeHTML(it.label)}</span>
      </button>
    `).join('')}
  `;
  strip.querySelectorAll('[data-recent-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      const it = items[Number(btn.dataset.recentIdx)];
      if (!it) return;
      if (it.kind === 'note') openShortNote(it.id);
      else if (it.kind === 'formula') openFormulaSheet(it.id);
      else if (it.kind === 'cards') openChapterDeck(it.id, false);
      else if (it.kind === 'pyq') openChapterPyq(it.id, 'all');
    });
  });
}

function renderDashboardTodayQueue() {
  const host = document.getElementById('dashTodayQueueBody');
  const titleEl = document.getElementById('dashTodayTitle');
  const subEl = document.getElementById('dashTodaySub');
  if (!host) return;

  const today = todayISO();
  const tasks = (state.planner?.tasks || []).filter(tk => tk.date === today);
  const doneCount = tasks.filter(tk => tk.done).length;
  const remainMins = tasks.filter(tk => !tk.done).reduce((s, tk) => s + (tk.mins || 45), 0);

  if (titleEl) {
    titleEl.textContent = tasks.length
      ? (isHi() ? `आज की अध्ययन सूची (${doneCount}/${tasks.length} पूर्ण)` : `Today's Study Queue (${doneCount}/${tasks.length} done)`)
      : (isHi() ? 'आज की अध्ययन सूची' : "Today's Study Queue");
  }
  if (subEl) {
    if (!tasks.length) {
      subEl.textContent = isHi()
        ? 'आज के लिए कोई लक्ष्य तय नहीं — 1 क्लिक में 14-दिन की योजना बनाएँ।'
        : 'No tasks scheduled for today yet — generate a personalized 14-day study plan in 1 click.';
    } else if (doneCount === tasks.length) {
      subEl.textContent = isHi()
        ? 'शानदार! आज के सभी लक्ष्य पूरे हो गए।'
        : 'All scheduled tasks for today are complete — great consistency.';
    } else {
      const hrs = Math.floor(remainMins / 60);
      const mins = remainMins % 60;
      const remLabel = hrs ? `${hrs}h ${mins}m` : `${mins}m`;
      subEl.textContent = isHi()
        ? `लगभग ${remLabel} शेष · पूरा होने पर चेक करें या सीधे अध्याय खोलें।`
        : `${remLabel} remaining today · Check off completed blocks or jump straight into revision.`;
    }
  }

  if (!tasks.length) {
    host.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:6px 2px 2px;">
        <span style="font-size:13px;color:var(--ink-secondary);">${isHi() ? 'अपने कमजोर विषय और दैनिक घंटों के अनुसार स्वचालित टाइमटेबल बनाएँ।' : 'Auto-schedule high-ROI chapters based on your daily study hours & weakest subject.'}</span>
        <button type="button" class="btn btn-primary btn-sm" id="dashBuildPlanBtn">${isHi() ? '14-दिन का प्लान बनाएँ →' : "Build Today's 14-Day Plan →"}</button>
      </div>
    `;
    document.getElementById('dashBuildPlanBtn')?.addEventListener('click', () => switchView('planner'));
    return;
  }

  host.innerHTML = `
    <div class="dash-today-list">
      ${tasks.map(tk => {
        const isRev = /revise|revision/i.test(tk.action || tk.title || '');
        const actionLabel = isRev ? (isHi() ? 'दोहराएँ' : 'Revise') : (isHi() ? 'पढ़ें' : 'Study');
        const labelText = tk.chapterId ? chName(tk.chapterId) : (tk.title || 'Study Task');
        const detailMeta = [tk.action || tk.subtitle || '', tk.mins ? `${tk.mins}m` : ''].filter(Boolean).join(' · ');
        return `
          <div class="dash-today-item ${tk.done ? 'done' : ''}">
            <input type="checkbox" class="dash-today-chk" data-dtq-toggle="${escapeHTML(tk.id)}" ${tk.done ? 'checked' : ''} aria-label="Mark task done" />
            <div class="dash-today-body">
              <div class="dash-today-title">
                ${tk.subject ? `<span class="tag ${tk.subject}" style="margin-right:6px;">${subjLabel(tk.subject)}</span>` : ''}${escapeHTML(labelText)}
              </div>
              ${detailMeta ? `<div class="dash-today-meta">${escapeHTML(detailMeta)}</div>` : ''}
            </div>
            <div class="dash-today-actions">
              ${!tk.done ? `<button type="button" class="btn btn-ghost btn-sm" data-dtq-snooze="${escapeHTML(tk.id)}" title="${isHi() ? 'कल के लिए टालें' : 'Move to Tomorrow'}">→ ${isHi() ? 'कल' : 'Tomorrow'}</button>` : ''}
              ${tk.chapterId ? `<button type="button" class="btn btn-secondary btn-sm" onclick="window.__openShortNote('${tk.chapterId}')">${actionLabel}</button>` : ''}
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  host.querySelectorAll('[data-dtq-toggle]').forEach(cb => {
    cb.addEventListener('change', () => {
      const task = (state.planner?.tasks || []).find(x => x.id === cb.dataset.dtqToggle);
      if (!task) return;
      task.done = cb.checked;
      if (task.done) logStudyActivity({ mins: Math.min(180, task.mins || 45), subject: task.subject });
      saveState();
      updatePlannerBadge();
      renderDashboard();
    });
  });
  host.querySelectorAll('[data-dtq-snooze]').forEach(btn => {
    btn.addEventListener('click', () => {
      snoozePlannerTaskToTomorrow(btn.dataset.dtqSnooze);
      renderDashboard();
    });
  });
}

function tomorrowISO() {
  const d = new Date(todayISO() + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

function snoozePlannerTaskToTomorrow(taskId) {
  const task = (state.planner?.tasks || []).find(x => x.id === taskId);
  if (!task) return;
  task.date = tomorrowISO();
  task.rescheduled = true;
  saveState();
  updatePlannerBadge();
  showToast(isHi() ? 'कार्य कल के शेड्यूल में भेज दिया गया।' : 'Moved task to tomorrow’s queue.');
}

function renderWelcomeSetupBanner() {
  const banner = document.getElementById('welcomeSetupBanner');
  if (!banner) return;
  const hasTasks = (state.planner?.tasks || []).length > 0;
  if (state.welcomeDismissed || hasTasks) {
    banner.hidden = true;
    return;
  }
  const weakSubj = state.planner?.weakSubject || 'chemistry';
  const dailyHrs = Number(state.planner?.dailyHours || 6);
  banner.hidden = false;
  banner.innerHTML = `
    <div class="welcome-setup-top">
      <div>
        <h3>${isHi() ? '10 सेकंड में अपनी JEE तैयारी सेट करें' : 'Personalize your JEE study plan in 10 seconds'}</h3>
        <p>${isHi() ? 'अपना सबसे कमजोर विषय और दैनिक समय चुनें — हम तुरंत आपका 14-दिन का प्लान बना देंगे।' : 'Pick your weakest subject & daily study hours — we will build your 14-day schedule automatically.'}</p>
      </div>
      <button type="button" class="btn btn-ghost btn-sm" id="welcomeDismissBtn" title="Dismiss">${isHi() ? 'छोड़ें' : 'Skip'}</button>
    </div>
    <div class="welcome-setup-controls">
      <div class="welcome-ctrl-group">
        <span class="welcome-ctrl-label">${isHi() ? 'कमजोर विषय:' : 'Boost Subject:'}</span>
        ${[
          { k: 'physics', l: isHi() ? 'भौतिकी' : 'Physics' },
          { k: 'chemistry', l: isHi() ? 'रसायन' : 'Chemistry' },
          { k: 'maths', l: isHi() ? 'गणित' : 'Maths' }
        ].map(s => `<button type="button" class="welcome-pill ${weakSubj === s.k ? 'active' : ''}" data-welcome-subj="${s.k}">${s.l}</button>`).join('')}
      </div>
      <div class="welcome-ctrl-group">
        <span class="welcome-ctrl-label">${isHi() ? 'रोज़ाना:' : 'Daily Goal:'}</span>
        ${[4, 6, 8, 10].map(h => `<button type="button" class="welcome-pill ${dailyHrs === h ? 'active' : ''}" data-welcome-hrs="${h}">${h}h</button>`).join('')}
      </div>
      <div class="welcome-setup-actions">
        <button type="button" class="btn btn-secondary btn-sm" id="welcomeThemeBtn">${isHi() ? 'थीम चुनें' : 'Customize Theme'}</button>
        <button type="button" class="btn btn-primary btn-sm" id="welcomeBuildPlanBtn">${isHi() ? '14-दिन प्लान बनाएँ →' : 'Build My 14-Day Plan →'}</button>
      </div>
    </div>
  `;

  banner.querySelectorAll('[data-welcome-subj]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!state.planner) state.planner = { dailyHours: 6, weakSubject: 'chemistry', mode: 'high-roi', tasks: [] };
      state.planner.weakSubject = btn.dataset.welcomeSubj;
      saveState();
      renderWelcomeSetupBanner();
    });
  });
  banner.querySelectorAll('[data-welcome-hrs]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!state.planner) state.planner = { dailyHours: 6, weakSubject: 'chemistry', mode: 'high-roi', tasks: [] };
      state.planner.dailyHours = Number(btn.dataset.welcomeHrs);
      saveState();
      updateSidebarDailyGoal();
      renderWelcomeSetupBanner();
    });
  });
  document.getElementById('welcomeThemeBtn')?.addEventListener('click', () => showThemeStudio());
  document.getElementById('welcomeDismissBtn')?.addEventListener('click', () => {
    state.welcomeDismissed = true;
    saveState();
    banner.hidden = true;
  });
  document.getElementById('welcomeBuildPlanBtn')?.addEventListener('click', async () => {
    const btn = document.getElementById('welcomeBuildPlanBtn');
    if (btn) { btn.disabled = true; btn.textContent = isHi() ? 'बना रहा है…' : 'Building…'; }
    state.welcomeDismissed = true;
    await generateAndSavePlan(true);
    saveState();
    renderDashboard();
    showToast(isHi() ? 'आपका 14-दिन का अध्ययन प्लान तैयार है!' : 'Your personalized 14-day study plan is ready!');
  });
}

function renderDashboard() {
  renderWelcomeSetupBanner();
  renderContinueStrip();
  renderDashboardTodayQueue();
  updateSidebarDailyGoal();
  const greetEl = document.getElementById('heroGreetingEyebrow');
  if (greetEl) {
    const hr = new Date().getHours();
    const sal = hr < 5 ? (isHi() ? 'लेट नाइट स्प्रिंट' : 'LATE NIGHT SPRINT')
      : hr < 12 ? (isHi() ? 'सुप्रभात' : 'GOOD MORNING')
      : hr < 17 ? (isHi() ? 'शुभ दोपहर' : 'GOOD AFTERNOON')
      : (isHi() ? 'शुभ संध्या' : 'GOOD EVENING');
    const daysLeft = Math.max(0, daysBetween(todayISO(), state.targetDate));
    greetEl.textContent = `${sal} · JEE MAIN 2027 · ${daysLeft} ${isHi() ? 'दिन शेष' : 'DAYS LEFT'}`;
  }
  const streakPill = document.getElementById('heroStreakPill');
  if (streakPill) {
    const todayMins = (state.studyLog && state.studyLog[todayISO()]?.mins) || 0;
    let streak = 0;
    const d = new Date(todayISO() + 'T00:00:00Z');
    for (let i = 0; i < 90; i++) {
      const iso = d.toISOString().slice(0, 10);
      const entry = state.studyLog?.[iso];
      if (entry && ((entry.mins || 0) > 0 || (entry.cards || 0) > 0 || (entry.pyqs || 0) > 0)) {
        streak++;
        d.setUTCDate(d.getUTCDate() - 1);
      } else if (i === 0) {
        d.setUTCDate(d.getUTCDate() - 1);
      } else {
        break;
      }
    }
    if (streak > 0 || todayMins > 0) {
      streakPill.hidden = false;
      streakPill.textContent = streak > 0
        ? (todayMins > 0 ? `${streak}d Streak · ${todayMins}m today` : `${streak}d Streak`)
        : `${todayMins}m today`;
    } else {
      streakPill.hidden = true;
    }
  }
  const overall = computeSubjectStats();
  document.getElementById('kpiReadiness').textContent = `${overall.pct}%`;
  document.getElementById('kpiChaptersDone').textContent = isHi()
    ? `${overall.doneCount} / ${overall.totalCount} अध्याय पूर्ण`
    : `${overall.doneCount} / ${overall.totalCount} chapters done`;

  const heroPct = document.getElementById('heroReadinessPct');
  const heroArc = document.getElementById('heroReadinessArc');
  if (heroPct) heroPct.textContent = `${overall.pct}%`;
  if (heroArc) heroArc.style.strokeDashoffset = String(314.16 * (1 - overall.pct / 100));

  const totalCardCount = getAllCardsCountFast();
  document.getElementById('kpiDueCards').textContent = totalCardCount.toLocaleString();
  if (state.reviewedToday.date !== todayISO()) state.reviewedToday = { date: todayISO(), count: 0 };
  const mastered = Object.values(state.cardProgress).filter(p => (p?.intervalDays || 0) >= 7).length;
  document.getElementById('kpiReviewedToday').textContent = isHi()
    ? `आज ${state.reviewedToday.count} दोहराए · ${mastered} मजबूत`
    : `${state.reviewedToday.count} reviewed today · ${mastered} strong`;

  const sortedMocks = [...state.mocks].sort((a, b) => a.date.localeCompare(b.date));
  const latest = sortedMocks[sortedMocks.length - 1];
  if (latest) {
    const tot = latest.phy + latest.chem + latest.math;
    document.getElementById('kpiLatestMock').textContent = `${tot} / 300`;
    document.getElementById('kpiEstPercentile').textContent = isHi()
      ? `अनुमानित ~${estimatePercentile(tot)} %ile (${latest.name})`
      : `Est. ~${estimatePercentile(tot)} %ile (${latest.name})`;
  } else {
    document.getElementById('kpiLatestMock').textContent = '—';
    document.getElementById('kpiEstPercentile').textContent = isHi() ? 'NTA CBT मॉक देकर विश्लेषण देखें' : 'Take an NTA CBT mock to auto-analyze';
  }

  const openMistakes = state.mistakes.filter(m => !m.resolved);
  document.getElementById('kpiOpenMistakes').textContent = openMistakes.length;
  if (openMistakes.length) {
    const counts = {};
    openMistakes.forEach(m => { counts[m.type] = (counts[m.type] || 0) + 1; });
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    document.getElementById('kpiTopErrorType').textContent = isHi()
      ? `प्रमुख त्रुटि: ${errTypeLabel(top[0])} (${top[1]})`
      : `Top leak: ${top[0]} (${top[1]})`;
  } else {
    document.getElementById('kpiTopErrorType').textContent = isHi() ? 'मॉक से स्वतः सहेजी जाएँगी' : 'Auto-captured from completed mocks';
  }

  // Practice Studio status pills
  const digestPill = document.getElementById('dailyDigestStatusPill');
  if (digestPill) {
    digestPill.textContent = state.dailyDigestDoneDate === todayISO()
      ? (isHi() ? '✓ आज पूर्ण' : '✓ Done Today')
      : (isHi() ? '10 चरण तैयार' : '10 steps ready');
  }
  const sprintPill = document.getElementById('dailySprintStatusPill');
  if (sprintPill) {
    sprintPill.textContent = state.dailySprintDoneDate === todayISO()
      ? (isHi() ? '✓ आज पूर्ण' : '✓ Done Today')
      : (isHi() ? 'तैयार' : 'Ready');
  }
  const drillProg = state.ncertDrillProgress || {};
  const orgDone = Object.entries(drillProg).filter(([k, v]) => k.startsWith('org-') && v === 'correct').length;
  const inorgDone = Object.entries(drillProg).filter(([k, v]) => k.startsWith('inorg-') && v === 'correct').length;
  const stmtDone = Object.values(state.statementProgress || {}).filter(v => v === 'correct').length;
  const orgPill = document.getElementById('orgDrillStatPill');
  const inorgPill = document.getElementById('inorgDrillStatPill');
  const stmtPill = document.getElementById('stmtDrillStatPill');
  if (orgPill) orgPill.textContent = orgDone ? `${orgDone}/60 ${isHi() ? 'मजबूत' : 'mastered'}` : 'NCERT';
  if (inorgPill) inorgPill.textContent = inorgDone ? `${inorgDone}/50 ${isHi() ? 'मजबूत' : 'mastered'}` : 'NCERT';
  if (stmtPill) stmtPill.textContent = stmtDone ? `${stmtDone}/150 ${isHi() ? 'मजबूत' : 'mastered'}` : 'PCM';

  const subjects = ['physics', 'chemistry', 'maths'];
  document.getElementById('subjectBars').innerHTML = subjects.map(key => {
    const st = computeSubjectStats(key);
    return `
      <div class="sub-bar-row">
        <div class="sub-bar-top">
          <span>${subjLabel(key)}</span>
          <span>${st.pct}% <span style="color:var(--ink-muted);font-weight:500;">(${st.doneCount}/${st.totalCount})</span></span>
        </div>
        <div class="sub-bar-track"><div class="sub-bar-fill ${key}" style="width:${st.pct}%"></div></div>
      </div>
    `;
  }).join('');

  const recs = [
    {
      tagClass: 'tier1',
      tag: isHi() ? 'नोट्स' : 'NOTES',
      text: isHi()
        ? 'वन-शॉट शॉर्ट नोट्स से 5 मिनट में उच्च-वेटेज अध्याय दोहराएँ'
        : 'Revise a Tier-1 chapter in 6 mins with One-Shot Short Notes',
      actionLabel: isHi() ? 'पढ़ें' : 'Read',
      onClick: `window.__openShortNote('phy-modern')`
    },
    {
      tagClass: 'tier1',
      tag: isHi() ? 'मॉक' : 'MOCK',
      text: isHi()
        ? 'NTA CBT मॉक टेस्ट दें (JEE Main Jan Full Sprint)'
        : 'Take a built-in NTA CBT Mock (JEE Main Jan Full Sprint)',
      actionLabel: isHi() ? 'शुरू करें' : 'Launch',
      onClick: `window.__startCbt('jee-2026-jan-s1')`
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
      tag: subjLabel(ch.subject).slice(0, 4),
      text: isHi() ? `Tier-1 डेक: ${chName(ch.id)}` : `Tier-1 Deck: ${ch.name}`,
      actionLabel: isHi() ? 'कार्ड्स' : 'Study Deck',
      onClick: `window.__openChapterDeck('${ch.id}', false)`
    });
  });

  document.getElementById('roiRecommendations').innerHTML = recs.slice(0, 5).map(r => `
    <li class="action-item">
      <div class="action-item-left">
        <span class="tag ${r.tagClass}">${r.tag}</span>
        <span>${escapeHTML(r.text)}</span>
      </div>
      <button class="btn btn-secondary btn-sm" onclick="${r.onClick}">${r.actionLabel}</button>
    </li>
  `).join('');

  renderStudyHeatmap();
  renderMockSVGChart(document.getElementById('dashMockChart'), sortedMocks);
}

function renderStudyHeatmap() {
  const wrap = document.getElementById('studyHeatmapGrid');
  const meta = document.getElementById('heatmapSummaryMeta');
  if (!wrap) return;

  const today = todayISO();
  const log = state.studyLog || {};
  const days = [];
  for (let i = 89; i >= 0; i--) {
    const d = new Date(today + 'T00:00:00Z');
    d.setUTCDate(d.getUTCDate() - i);
    const iso = d.toISOString().slice(0, 10);
    const entry = log[iso] || { mins: 0, cards: 0, pyqs: 0 };
    const score = (entry.mins || 0) + (entry.cards || 0) * 1.5 + (entry.pyqs || 0) * 3;
    const lvl = score <= 0 ? 0 : score < 35 ? 1 : score < 90 ? 2 : score < 180 ? 3 : 4;
    days.push({ iso, entry, lvl });
  }

  // Compute active streak + 7-day study hours
  let streak = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].lvl > 0) streak++;
    else if (i < days.length - 1) break;
  }
  const weekMins = days.slice(-7).reduce((a, d) => a + (d.entry.mins || 0), 0);
  const weekHrs = (weekMins / 60).toFixed(1);
  const todayMins = (log[today]?.mins || 0);
  if (meta) {
    meta.textContent = isHi()
      ? `${streak} दिन स्ट्रीक · इस सप्ताह ${weekHrs}h · आज ${todayMins}m`
      : `${streak}d streak · ${weekHrs}h this week · ${todayMins}m today`;
  }

  wrap.innerHTML = `
    <div class="heatmap-cells">
      ${days.map(d => {
        const tip = `${d.iso}: ${d.entry.mins || 0}m · ${d.entry.cards || 0} cards · ${d.entry.pyqs || 0} PYQs`;
        return `<span class="hm-cell lvl-${d.lvl} ${d.iso === today ? 'is-today' : ''}" data-hm-tip="${escapeHTML(tip)}" title="${escapeHTML(tip)}"></span>`;
      }).join('')}
    </div>
    <div class="heatmap-legend">
      <span>${isHi() ? 'पिछले 90 दिन' : 'Last 90 days'}</span>
      <div class="heatmap-legend-scale">
        <span>${isHi() ? 'कम' : 'Less'}</span>
        <i class="hm-cell lvl-0"></i><i class="hm-cell lvl-1"></i><i class="hm-cell lvl-2"></i><i class="hm-cell lvl-3"></i><i class="hm-cell lvl-4"></i>
        <span>${isHi() ? 'अधिक' : 'More'}</span>
      </div>
    </div>
  `;
  wrap.querySelectorAll('[data-hm-tip]').forEach(cell => {
    cell.addEventListener('click', () => showToast(cell.dataset.hmTip));
  });
}

// ==================== SMART STUDY PLANNER & BACKLOG MANAGER ====================
function renderPlannerView() {
  const container = document.getElementById('plannerBodyContainer');
  if (!container || !PLANNER_MOD) return;

  const p = state.planner || { dailyHours: 7, weakSubject: 'chemistry', mode: 'high-roi', tasks: [] };
  const hoursInput = document.getElementById('plannerDailyHours');
  const hoursVal = document.getElementById('plannerHoursVal');
  const weakSel = document.getElementById('plannerWeakSubject');
  const modeSel = document.getElementById('plannerModeSelect');
  if (hoursInput) hoursInput.value = p.dailyHours || 7;
  if (hoursVal) hoursVal.textContent = `${p.dailyHours || 7}h`;
  if (weakSel) weakSel.value = p.weakSubject || 'chemistry';
  if (modeSel) modeSel.value = p.mode || 'high-roi';

  const today = todayISO();
  const tasks = p.tasks || [];
  const backlog = tasks.filter(t => !t.done && t.date < today);
  const todayTasks = tasks.filter(t => t.date === today);
  const upcoming = tasks.filter(t => t.date > today);
  const spacedDue = PLANNER_MOD.getSpacedRevisionDue(SYLLABUS_DATA, state.syllabus, today);

  const todayDone = todayTasks.filter(t => t.done).length;
  const todayPct = todayTasks.length ? Math.round((todayDone / todayTasks.length) * 100) : 0;

  // Group upcoming by date (up to next 7 days)
  const upcomingByDate = {};
  upcoming.forEach(t => {
    if (!upcomingByDate[t.date]) upcomingByDate[t.date] = [];
    upcomingByDate[t.date].push(t);
  });
  const upcomingDates = Object.keys(upcomingByDate).sort().slice(0, 7);

  const renderTaskRow = (t) => {
    const chSt = t.chapterId ? getChapterState(t.chapterId) : null;
    const isReviseMode = p.mode === 'revision' || (chSt && chSt.status !== 'not-started') || (t.subtitle || '').toLowerCase().includes('revise');
    const actionBtnLabel = isReviseMode ? (isHi() ? 'दोहराएँ' : 'Revise') : (isHi() ? 'पढ़ें' : 'Study');
    return `
    <div class="planner-task-row ${t.done ? 'is-done' : ''}">
      <label class="planner-check-wrap">
        <input type="checkbox" data-plan-toggle="${escapeHTML(t.id)}" ${t.done ? 'checked' : ''} />
        <div class="planner-task-copy">
          <div class="planner-task-title">
            <span class="tag ${t.subject || 'physics'}">${subjLabel(t.subject || 'physics').slice(0, 4)}</span>
            <strong>${escapeHTML(t.chapterId ? chName(t.chapterId, t.title) : t.title)}</strong>
            ${t.tier === 1 ? '<span class="pill-muted">Tier 1</span>' : ''}
            ${t.rescheduled ? '<span class="pill-muted">Rebalanced</span>' : ''}
          </div>
          <div class="planner-task-sub">${escapeHTML(t.subtitle || '')} · ${t.mins || 60}m</div>
        </div>
      </label>
      <div class="planner-task-actions">
        ${t.chapterId ? `<button class="btn btn-primary btn-sm" onclick="window.__openShortNote('${t.chapterId}')">${actionBtnLabel}</button>` : ''}
        ${t.chapterId ? `<button class="btn btn-secondary btn-sm" onclick="window.__openChapterPyq('${t.chapterId}', 'all')">PYQs</button>` : ''}
        ${t.chapterId && !t.done ? `<button class="btn btn-ghost btn-sm" data-plan-snooze="${escapeHTML(t.id)}" title="Push task to tomorrow's schedule">→ Tomorrow</button>` : ''}
        ${t.chapterId && !t.done ? `<button class="btn btn-ghost btn-sm" data-plan-already-done="${escapeHTML(t.id)}" title="Mark chapter Already Done & swap in next chapter">Already Done ✓</button>` : ''}
        ${t.isMock ? `<button class="btn btn-primary btn-sm" onclick="window.__jumpMocksSubtab('cbt-hub')">Open CBT</button>` : ''}
        <button class="btn btn-ghost btn-sm" data-plan-del="${escapeHTML(t.id)}" title="Remove">✕</button>
      </div>
    </div>
  `;
  };

  container.innerHTML = `
    <div class="planner-layout">
      <div class="card">
        <div class="card-head">
          <div>
            <h2>${isHi() ? `आज का लक्ष्य (${today})` : `Today's Study Queue (${today})`}</h2>
            <span class="pill-muted">${todayDone}/${todayTasks.length} done (${todayPct}%)</span>
          </div>
          <button class="btn btn-ghost btn-sm" id="plannerQuickAddInlineBtn" type="button">+ Custom Task</button>
        </div>
        <div class="deck-mini-bar" style="margin-bottom:10px;"><div class="deck-mini-fill" style="width:${todayPct}%"></div></div>
        <div class="planner-quick-chips">
          <span class="pill-muted" style="font-size:11px;">Quick add:</span>
          <button type="button" class="pqc-btn" data-quick-block="Formula Sheet Active Recall|25|chemistry">+ 25m Formulas</button>
          <button type="button" class="pqc-btn" data-quick-block="15-Q Timed PYQ Speed Sprint|30|physics">+ 30m PYQ Sprint</button>
          <button type="button" class="pqc-btn" data-quick-block="Deep Mock Error &amp; Trap Review|45|maths">+ 45m Error Review</button>
        </div>
        ${todayTasks.length
          ? `<div class="planner-task-list">${todayTasks.map(renderTaskRow).join('')}</div>`
          : `<div class="empty-state" style="padding:26px 14px;">
              <p style="margin-bottom:12px;">${isHi() ? 'अभी कोई दैनिक प्लान नहीं बना है। ऊपर "Generate 14-Day Plan" पर क्लिक करें!' : 'No schedule generated yet. Click <strong>Generate 14-Day Plan</strong> above to auto-build your weightage-prioritized timetable!'}</p>
              <button class="btn btn-primary btn-sm" id="plannerEmptyGenBtn" type="button">Generate My 14-Day Timetable →</button>
            </div>`
        }
      </div>

      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="card">
          <div class="card-head">
            <div>
              <h2>Backlog Manager</h2>
              <span class="pill-muted">${backlog.length} overdue tasks</span>
            </div>
            ${backlog.length ? `<button class="btn btn-primary btn-sm" id="rebalanceBacklogBtn" type="button">Auto-Rebalance →</button>` : ''}
          </div>
          ${backlog.length
            ? `<div class="planner-task-list">${backlog.slice(0, 8).map(renderTaskRow).join('')}</div>`
            : `<p style="font-size:13px;color:var(--ink-secondary);padding:6px 0;">Zero overdue backlog! Any unchecked task from past days appears here for 1-click rebalancing.</p>`
          }
        </div>

        <div class="card">
          <div class="card-head">
            <div>
              <h2>Spaced Revision Radar</h2>
              <span class="pill-muted">1d → 3d → 7d → 15d curve</span>
            </div>
            <span class="tag tier1">${spacedDue.length} due</span>
          </div>
          ${spacedDue.length
            ? `<div class="planner-rev-list">
                ${spacedDue.slice(0, 8).map(item => `
                  <div class="planner-rev-row">
                    <div style="min-width:0;">
                      <div style="font-weight:600;font-size:13.5px;">${escapeHTML(chName(item.chapter.id, item.chapter.name))}</div>
                      <div style="font-size:11.5px;color:var(--ink-secondary);">Rev #${item.revisions} · ${item.elapsedDays}d ago${item.overdueDays > 0 ? ` · ${item.overdueDays}d overdue` : ' · Due today'}</div>
                    </div>
                    <button class="btn btn-secondary btn-sm" onclick="window.__openShortNote('${item.chapter.id}')">Revise →</button>
                  </div>
                `).join('')}
              </div>`
            : `<p style="font-size:13px;color:var(--ink-secondary);padding:6px 0;">Mark chapters revised inside any Chapter Vault or Syllabus Tracker — they will automatically reappear here right before you forget them.</p>`
          }
        </div>
      </div>
    </div>

    ${upcomingDates.length ? `
      <div class="card" style="margin-top:18px;">
        <div class="card-head">
          <h2>Upcoming Roadmap (${upcomingDates.length} Days)</h2>
          <span class="pill-muted">${upcoming.length} scheduled blocks</span>
        </div>
        <div class="planner-days-grid">
          ${upcomingDates.map(dt => `
            <div class="planner-day-col">
              <div class="planner-day-head">${escapeHTML(dt)} · ${upcomingByDate[dt].reduce((a, x) => a + (x.mins || 60), 0)}m</div>
              ${upcomingByDate[dt].map(t => `
                <div class="planner-mini-item">
                  <span class="tag ${t.subject || 'physics'}" style="font-size:9.5px;padding:1px 6px;">${subjLabel(t.subject || 'physics').slice(0, 3)}</span>
                  <span class="planner-mini-title">${escapeHTML(t.chapterId ? chName(t.chapterId, t.title) : t.title)}</span>
                  ${t.chapterId ? `<button class="link-btn" style="font-size:11px;margin-left:auto;" onclick="window.__openShortNote('${t.chapterId}')">→</button>` : ''}
                </div>
              `).join('')}
            </div>
          `).join('')}
        </div>
      </div>
    ` : ''}
  `;

  document.getElementById('plannerEmptyGenBtn')?.addEventListener('click', generateAndSavePlan);
  document.getElementById('plannerQuickAddInlineBtn')?.addEventListener('click', showAddPlannerTaskModal);
  document.getElementById('rebalanceBacklogBtn')?.addEventListener('click', () => {
    const res = PLANNER_MOD.rebalanceBacklogTasks(state.planner.tasks, todayISO());
    state.planner.tasks = res.tasks;
    saveState();
    updatePlannerBadge();
    showToast(`Rebalanced ${res.movedCount} overdue task(s) across the next 5 days!`);
    renderPlannerView();
  });

  container.querySelectorAll('[data-plan-toggle]').forEach(cb => {
    cb.addEventListener('change', () => {
      const task = (state.planner.tasks || []).find(t => t.id === cb.dataset.planToggle);
      if (!task) return;
      task.done = cb.checked;
      if (task.done) logStudyActivity({ mins: Math.min(180, task.mins || 45), subject: task.subject });
      saveState();
      updatePlannerBadge();
      renderPlannerView();
    });
  });

  container.querySelectorAll('[data-plan-already-done]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const task = (state.planner.tasks || []).find(t => t.id === btn.dataset.planAlreadyDone);
      if (!task || !task.chapterId) return;
      const cur = getChapterState(task.chapterId);
      state.syllabus[task.chapterId] = {
        ...cur,
        status: 'done',
        lastRevised: todayISO(),
        revisions: Math.max(1, cur.revisions || 0)
      };
      saveState();
      showToast(`Marked ${chName(task.chapterId)} as Already Done — updating timetable!`);
      await generateAndSavePlan(true);
    });
  });

  container.querySelectorAll('[data-quick-block]').forEach(btn => {
    btn.addEventListener('click', () => {
      const [title, minsStr, subj] = btn.dataset.quickBlock.split('|');
      if (!state.planner) state.planner = { dailyHours: 7, weakSubject: 'chemistry', mode: 'high-roi', tasks: [] };
      if (!Array.isArray(state.planner.tasks)) state.planner.tasks = [];
      state.planner.tasks.unshift({
        id: 'qb-' + Date.now() + '-' + Math.random().toString(36).slice(2, 5),
        date: todayISO(),
        title,
        subtitle: 'Quick Focus Block',
        subject: subj || 'physics',
        mins: Number(minsStr) || 30,
        done: false
      });
      saveState();
      updatePlannerBadge();
      showToast(`Added "${title}" to Today's Queue!`);
      renderPlannerView();
    });
  });

  container.querySelectorAll('[data-plan-snooze]').forEach(btn => {
    btn.addEventListener('click', () => {
      snoozePlannerTaskToTomorrow(btn.dataset.planSnooze);
      renderPlannerView();
    });
  });

  container.querySelectorAll('[data-plan-del]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.planner.tasks = (state.planner.tasks || []).filter(t => t.id !== btn.dataset.planDel);
      saveState();
      updatePlannerBadge();
      renderPlannerView();
    });
  });
}

async function generateAndSavePlan(silent = false) {
  await ensurePlanner();
  const dailyHours = Number(document.getElementById('plannerDailyHours')?.value || state.planner?.dailyHours || 7);
  const weakSubject = document.getElementById('plannerWeakSubject')?.value || state.planner?.weakSubject || 'chemistry';
  const mode = document.getElementById('plannerModeSelect')?.value || state.planner?.mode || 'high-roi';
  const generated = PLANNER_MOD.generateSmartTimetable({
    syllabusData: SYLLABUS_DATA,
    syllabusState: state.syllabus,
    todayISO: todayISO(),
    dailyHours,
    weakSubject,
    mode,
    daysCount: 14
  });
  // Keep any completed tasks from today so user doesn't lose today's checkmarks
  const doneToday = (state.planner?.tasks || []).filter(t => t.done && t.date === todayISO());
  state.planner = { dailyHours, weakSubject, mode, tasks: [...doneToday, ...generated] };
  saveState();
  updatePlannerBadge();
  if (!silent) showToast(`Timetable updated (${dailyHours}h/day · ${generated.length} blocks)!`);
  renderPlannerView();
}

function showAddPlannerTaskModal() {
  const chOptions = `<option value="">— General / Custom Task —</option>` +
    SYLLABUS_DATA.map(c => `<option value="${c.id}">${escapeHTML(chName(c.id, c.name))}</option>`).join('');
  openModal(`
    <h2>Add Study Task</h2>
    <form class="form-grid" id="addPlannerTaskForm">
      <div>
        <label class="field-label">Link Chapter (optional)</label>
        <select name="chapterId" class="select-input" style="width:100%;">${chOptions}</select>
      </div>
      <div>
        <label class="field-label">Task Title</label>
        <input name="title" class="field-input" style="width:100%;" placeholder="e.g. Solve 30 Electrochemistry PYQs" required />
      </div>
      <div class="form-row-2">
        <div>
          <label class="field-label">Date</label>
          <input type="date" name="date" class="field-input" style="width:100%;" value="${todayISO()}" required />
        </div>
        <div>
          <label class="field-label">Duration (mins)</label>
          <input type="number" name="mins" class="field-input" style="width:100%;" value="60" min="15" max="300" required />
        </div>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-ghost" id="cancelModalBtn">Cancel</button>
        <button type="submit" class="btn btn-primary">Add to Planner</button>
      </div>
    </form>
  `);
  document.getElementById('cancelModalBtn').onclick = closeModal;
  document.getElementById('addPlannerTaskForm').onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const chId = fd.get('chapterId') || null;
    const ch = chId ? SYLLABUS_DATA.find(c => c.id === chId) : null;
    if (!state.planner) state.planner = { dailyHours: 7, weakSubject: 'chemistry', mode: 'high-roi', tasks: [] };
    state.planner.tasks.unshift({
      id: 'custom-task-' + Date.now(),
      date: fd.get('date'),
      chapterId: chId,
      subject: ch ? ch.subject : 'chemistry',
      title: String(fd.get('title')).trim(),
      subtitle: 'Custom study block',
      mins: Number(fd.get('mins') || 60),
      done: false,
      tier: ch ? ch.weight : 2
    });
    saveState();
    updatePlannerBadge();
    closeModal();
    renderPlannerView();
  };
}

function renderMockSVGChart(container, sortedMocks) {
  if (!sortedMocks.length) {
    container.innerHTML = `<div class="empty-state">${isHi()
      ? 'अभी कोई मॉक नहीं दिया गया है। अपना ग्राफ देखने के लिए कोई <strong>NTA CBT मॉक</strong> शुरू करें।'
      : 'No mocks completed yet. Start any <strong>NTA CBT Mock</strong> or use the <strong>External NTA OMR Analyzer</strong> to plot your trajectory.'}</div>`;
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
  const poly = pts.length > 1 ? `<polyline fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round" points="${pts.map(p => `${p.x},${p.y}`).join(' ')}"/>` : '';
  const area = pts.length > 1 ? `<polygon fill="var(--brand-soft)" opacity="0.55" points="${padL},${padT + plotH} ${pts.map(p => `${p.x},${p.y}`).join(' ')} ${pts[pts.length - 1].x},${padT + plotH}"/>` : '';
  const dots = pts.map(p => `
    <g>
      <circle cx="${p.x}" cy="${p.y}" r="5" fill="var(--surface)" stroke="var(--ink)" stroke-width="2.5">
        <title>${escapeHTML(p.m.name)}: ${p.total}/300 (P:${p.m.phy} C:${p.m.chem} M:${p.m.math})</title>
      </circle>
      <text x="${p.x}" y="${p.y - 10}" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700" font-family="JetBrains Mono">${p.total}</text>
      <text x="${p.x}" y="${h - 10}" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5">${escapeHTML(p.m.name.slice(0, 12))}</text>
    </g>`).join('');
  container.innerHTML = `<svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;max-height:220px;">${grid}${area}${poly}${dots}</svg>`;
}

// ==================== ONE-SHOT SHORT NOTES ====================
function getChapterVideo(note) {
  const entry = CHAPTER_VIDEOS[note.chapterId];
  if (entry && entry.url) return entry;
  const q = encodeURIComponent(`${note.en?.title || note.chapterId} One Shot JEE Main Physics Wallah`);
  return { url: `https://www.youtube.com/results?search_query=${q}`, duration: '', title: note.en?.title || '' };
}
function renderShortNotesView() {
  pushNavHistory();
  const browser = document.getElementById('snBrowserView');
  const reader = document.getElementById('snReaderView');
  if (ui.snMode === 'browser') {
    browser.hidden = false;
    reader.hidden = true;
    renderShortNotesBrowser();
  } else {
    browser.hidden = true;
    reader.hidden = false;
    renderShortNoteReader();
  }
}

function renderShortNotesBrowser() {
  const q = ui.snSearch.trim().toLowerCase();
  const lang = state.lang;

  const revisedTotal = ALL_SHORT_NOTES.filter(n => getChapterState(n.chapterId).lastRevised).length;
  const stripEl = document.getElementById('snProgressStrip');
  if (stripEl) {
    const pctAll = Math.round((revisedTotal / Math.max(1, ALL_SHORT_NOTES.length)) * 100);
    stripEl.innerHTML = `
      <span><strong>${revisedTotal} / ${ALL_SHORT_NOTES.length}</strong> ${isHi() ? 'अध्याय संशोधित' : 'chapters revised'} (${pctAll}%)</span>
      <span>${isHi() ? 'हर अध्याय में विषय चेकलिस्ट, तुलना तालिका, सूत्र ब्लर और 3-कार्ड स्व-परीक्षण शामिल हैं।' : 'Every chapter includes topic checklists, formula blur recall, comparison tables & 3-card active-recall check.'}</span>
    `;
  }

  const list = ALL_SHORT_NOTES.filter(note => {
    if (ui.snSubject !== 'all' && note.subject !== ui.snSubject) return false;
    if (ui.snTier !== 'all' && String(note.weight) !== ui.snTier) return false;
    const isRev = !!getChapterState(note.chapterId).lastRevised;
    if (ui.snStatus === 'revised' && !isRev) return false;
    if (ui.snStatus === 'unrevised' && isRev) return false;
    if (!q) return true;
    const en = note.en || {};
    const hi = note.hi || {};
    const topicsText = (en.topics || []).map(tp => tp.heading).join(' ');
    const formText = (en.formulas || []).map(f => `${f.name} ${f.expr}`).join(' ');
    const hay = `${en.title} ${en.tagline} ${hi.title} ${hi.tagline} ${topicsText} ${formText} ${(en.tricks || []).join(' ')} ${(hi.tricks || []).join(' ')}`.toLowerCase();
    return hay.includes(q);
  });

  const grid = document.getElementById('snChapterGrid');
  if (!list.length) {
    grid.innerHTML = `<div class="card empty-state"><div>${isHi() ? 'इस फ़िल्टर में कोई शॉर्ट नोट्स नहीं मिले।' : 'No short notes match this filter.'}</div><button type="button" class="btn btn-secondary btn-sm empty-reset-btn" id="snResetFiltersBtn">${isHi() ? 'फ़िल्टर रीसेट करें' : 'Reset Filters'}</button></div>`;
    document.getElementById('snResetFiltersBtn')?.addEventListener('click', () => {
      ui.snSubject = 'all'; ui.snStatus = 'all'; ui.snTier = 'all'; ui.snSearch = '';
      document.querySelectorAll('#snSubjectFilter .seg-btn').forEach(b => b.classList.toggle('active', b.dataset.subject === 'all'));
      const s1 = document.getElementById('snStatusFilter'); if (s1) s1.value = 'all';
      const s2 = document.getElementById('snTierFilter'); if (s2) s2.value = 'all';
      const qEl = document.getElementById('snSearch'); if (qEl) qEl.value = '';
      renderShortNotesBrowser();
    });
    return;
  }

  grid.innerHTML = list.map(note => {
    const loc = note[lang] || note.en;
    const cs = getChapterState(note.chapterId);
    const vid = getChapterVideo(note);
    const ytUrl = vid.url;
    const tierTxt = note.weight === 1 ? t('tier1', 'Tier 1') : note.weight === 2 ? t('tier2', 'Tier 2') : t('tier3', 'Tier 3');
    const totalTopics = (loc.topics || []).length;
    const checkedMap = (state.snProgress && state.snProgress[note.chapterId]) || {};
    const doneTopics = Object.values(checkedMap).filter(Boolean).length;
    const topicPct = totalTopics ? Math.min(100, Math.round((doneTopics / totalTopics) * 100)) : 0;
    const hasCompare = !!SHORT_NOTES_COMPARE[note.chapterId];
    return `
      <article class="deck-card">
        <div class="deck-card-top">
          <span class="tag ${note.subject}">${subjLabel(note.subject)}</span>
          <div style="display:flex;gap:5px;align-items:center;">
            ${cs.lastRevised ? `<span class="pill-muted">✓</span>` : ''}
            ${hasCompare ? `<span class="pill-muted">${isHi() ? 'टेबल' : 'Table'}</span>` : ''}
            <span class="pill-muted">${escapeHTML(note.readTime || '6 min')}</span>
            <span class="tag tier${note.weight}">${tierTxt}</span>
          </div>
        </div>
        <div class="deck-card-title">${escapeHTML(loc.title)}</div>
        <p style="font-size:12.5px;color:var(--ink-secondary);line-height:1.5;">${escapeHTML(loc.tagline)}</p>
        <div class="deck-card-stats">
          <span>${doneTopics}/${totalTopics} ${isHi() ? 'टॉपिक' : 'topics'}</span>
          <span>·</span>
          <span>${(loc.formulas || []).length} ${isHi() ? 'सूत्र' : 'formulas'}</span>
          <span>·</span>
          <span>${(loc.tricks || []).length} ${isHi() ? 'ट्रिक्स' : 'tricks'}</span>
        </div>
        <div class="deck-mini-bar"><div class="deck-mini-fill" style="width:${cs.lastRevised && topicPct === 0 ? 100 : topicPct}%"></div></div>
        <div class="deck-card-actions">
          <button class="btn btn-primary btn-sm" data-open-sn="${note.chapterId}">${t('snReadNote', 'Read Notes')}</button>
          <a class="btn btn-secondary btn-sm" href="${ytUrl}" target="_blank" rel="noopener noreferrer" title="${escapeHTML(vid.title)}">PW Video${vid.year ? " · '" + escapeHTML(vid.year.slice(-2)) : ''} ↗</a>
        </div>
      </article>
    `;
  }).join('');
}

function openShortNote(chapterId) {
  ui.snMode = 'reader';
  ui.snActiveChapterId = chapterId;
  recordRecentStudy('note', chapterId, chName(chapterId));
  switchView('shortnotes');
}

function renderShortNoteReader() {
  const idx = ALL_SHORT_NOTES.findIndex(n => n.chapterId === ui.snActiveChapterId);
  const note = idx >= 0 ? ALL_SHORT_NOTES[idx] : ALL_SHORT_NOTES[0];
  if (!note) return;
  ui.snActiveChapterId = note.chapterId;

  const loc = note[state.lang] || note.en;
  const cs = getChapterState(note.chapterId);
  const vid = getChapterVideo(note);
  const ytUrl = vid.url;
  const prevNote = idx > 0 ? ALL_SHORT_NOTES[idx - 1] : null;
  const nextNote = idx < ALL_SHORT_NOTES.length - 1 ? ALL_SHORT_NOTES[idx + 1] : null;

  // Combine native diagrams + mapped supplemental diagrams cleanly (deduplicated)
  const diagKeys = [...new Set([...(note.diagrams || []), ...(EXTRA_DIAGRAMS_MAP[note.chapterId] || [])])];
  const diagHtml = diagKeys.filter(k => DIAGRAMS[k]).map(k => DIAGRAMS[k]).join('');

  const topics = loc.topics || [];
  const checkedMap = (state.snProgress && state.snProgress[note.chapterId]) || {};
  const doneTopics = topics.filter((_, i) => !!checkedMap[i]).length;
  const progressPct = topics.length ? Math.round((doneTopics / topics.length) * 100) : 0;

  const compare = SHORT_NOTES_COMPARE[note.chapterId] || EXTRA_COMPARE_TABLES[note.chapterId] || null;
  const roadmap = CONCEPT_ROADMAPS[note.chapterId] || null;
  const workedExamples = WORKED_EXAMPLES[note.chapterId] || [];
  const pyqPatterns = PYQ_PATTERNS[note.chapterId] || [];
  const vchk = (state.vaultChecks && state.vaultChecks[note.chapterId]) || { lecture: false, notes: false, pyq: !!cs.pyqDone, dpp: false };
  const personalNote = (state.chapterNotes && state.chapterNotes[note.chapterId]) || '';
  const intervals = [1, 3, 7, 15, 30];
  let nextRevStr = isHi() ? 'शुरू नहीं' : 'Not scheduled';
  if (cs.lastRevised) {
    const d = new Date(cs.lastRevised + 'T00:00:00Z');
    d.setUTCDate(d.getUTCDate() + intervals[Math.min(intervals.length - 1, Math.max(0, (cs.revisions || 1) - 1))]);
    nextRevStr = d.toISOString().slice(0, 10);
  }

  // Pull 3 active-recall flashcards from this exact chapter for instant post-reading self-check!
  const chapterCards = getAllCards().filter(c => c.chapterId === note.chapterId);
  const checkCards = chapterCards.slice(0, 3);

  unmountAllConceptLabs();
  const hasLab = CONCEPT_LAB_CHAPTERS.has(note.chapterId);

  const el = document.getElementById('snReaderContent');
  el.className = `sn-font-${ui.snFontSize} ${ui.snBlur ? 'sn-blur-active' : ''}`;
  el.innerHTML = `
    <div class="sn-reader-header">
      <div class="sn-reader-top">
        <button class="btn btn-ghost btn-sm" id="snBackBtn" style="padding-left:0;">${t('snBackToList', '← All Short Notes')}</button>
        <div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap;">
          <span class="tag ${note.subject}">${subjLabel(note.subject)}</span>
          <span class="pill-muted">${escapeHTML(note.readTime || '6 min')}</span>
          <span class="pill-muted">${doneTopics}/${topics.length} ${isHi() ? 'पूर्ण' : 'checked'}</span>
          <span class="pill-muted">Rev #${cs.revisions || 0}${cs.lastRevised ? ` · Next: ${nextRevStr}` : ''}</span>
        </div>
      </div>
      <h1 class="sn-reader-title">${escapeHTML(loc.title)}</h1>
      <p class="sn-reader-tagline">${escapeHTML(loc.tagline)}</p>
      <div class="sn-reader-progress"><div class="sn-reader-progress-fill" style="width:${progressPct}%"></div></div>
      <div class="vault-mastery-bar">
        <div class="vault-checks">
          <button type="button" class="vault-chip ${vchk.lecture ? 'checked' : ''}" data-vault-chk="lecture">${vchk.lecture ? '✓ ' : ''}Lecture</button>
          <button type="button" class="vault-chip ${vchk.notes ? 'checked' : ''}" data-vault-chk="notes">${vchk.notes ? '✓ ' : ''}Notes</button>
          <button type="button" class="vault-chip ${vchk.pyq || cs.pyqDone ? 'checked' : ''}" data-vault-chk="pyq">${vchk.pyq || cs.pyqDone ? '✓ ' : ''}PYQs</button>
          <button type="button" class="vault-chip ${vchk.dpp ? 'checked' : ''}" data-vault-chk="dpp">${vchk.dpp ? '✓ ' : ''}DPP / Practice</button>
        </div>
        <div class="vault-conf-wrap">
          <span style="font-size:11.5px;color:var(--ink-secondary);font-weight:600;">Confidence:</span>
          <div class="conf-stars">
            ${[1, 2, 3, 4, 5].map(v => `<button type="button" class="star-dot ${(cs.confidence || 3) >= v ? 'on' : ''}" data-vault-conf="${v}" title="Confidence ${v}/5"></button>`).join('')}
          </div>
        </div>
      </div>
      <div class="sn-reader-actions">
        <a class="btn btn-primary btn-sm" href="${ytUrl}" target="_blank" rel="noopener noreferrer" title="${escapeHTML(vid.title)}">${t('snWatchPw', 'Watch Chapter Lecture ↗')}${vid.year ? " ('" + escapeHTML(vid.year.slice(-2)) + (vid.duration ? ' · ' + escapeHTML(vid.duration) : '') + ')' : ''}</a>
        <button class="btn btn-secondary btn-sm" onclick="window.__openChapterPyq('${note.chapterId}', 'latest')">${isHi() ? '100+ PYQ हल करें' : 'Solve 100+ PYQs'}</button>
        <button class="btn btn-secondary btn-sm" onclick="window.__openChapterDeck('${note.chapterId}', false)">${t('snPracticeCards', 'Practice Flashcards')}</button>
        ${(loc.formulas || []).length >= 4 ? `<button class="btn btn-secondary btn-sm" id="snQuizFormulasBtn" type="button">⚡ ${isHi() ? 'सूत्र क्विज़' : 'Quiz Formulas'}</button>` : ''}
        <button class="btn btn-secondary btn-sm" id="snMarkRevBtn">${t('markRevised', '✓ Mark Revised')}</button>
        <button class="btn btn-ghost btn-sm" onclick="window.print()">${t('printView', 'Print / PDF')}</button>
      </div>
    </div>

    <div class="sn-sticky-toc">
      <div class="sn-toc-links">
        <a class="sn-toc-pill" href="#snSecTopics">${isHi() ? 'कॉन्सेप्ट्स' : 'Concepts'} (${topics.length})</a>
        ${compare ? `<a class="sn-toc-pill" href="#snSecCompare">${isHi() ? 'तुलना टेबल' : 'Compare Table'}</a>` : ''}
        <a class="sn-toc-pill" href="#snSecFormulas">${isHi() ? 'सूत्र' : 'Formulas'} (${(loc.formulas || []).length})</a>
        <a class="sn-toc-pill" href="#snSecTricks">${isHi() ? 'ट्रिक्स & PYQ' : 'Tricks & Traps'}</a>
        ${pyqPatterns.length ? `<a class="sn-toc-pill" href="#snSecPatterns">${isHi() ? 'PYQ पैटर्न' : 'Blueprints'} (${pyqPatterns.length})</a>` : ''}
        ${workedExamples.length ? `<a class="sn-toc-pill" href="#snSecWorked">${isHi() ? 'हल उदाहरण' : 'Examples'} (${workedExamples.length})</a>` : ''}
        ${checkCards.length ? `<a class="sn-toc-pill" href="#snSecCheck">${isHi() ? 'स्व-परीक्षण' : '3-Card Check'}</a>` : ''}
        ${hasLab ? `<a class="sn-toc-pill" href="#snSecLab">${isHi() ? 'इंटरैक्टिव लैब' : 'Interactive Lab'}</a>` : ''}
      </div>
      <div style="display:flex;gap:6px;align-items:center;">
        <button class="sn-toc-pill ${ui.snBlur ? 'active' : ''}" id="snToggleBlurBtn" type="button">
          ${ui.snBlur ? (isHi() ? 'सूत्र छिपाएँ: ON' : 'Hide Formulas: ON') : (isHi() ? 'सूत्र छिपाएँ' : 'Hide Formulas')}
        </button>
        <button class="sn-toc-pill" id="snFoldAllBtn" type="button" title="Collapse or expand all sections">
          ${isHi() ? 'सब छिपाएँ' : 'Fold All'}
        </button>
        <button class="sn-toc-pill" id="snFontCycleBtn" type="button" title="Adjust Reading Font Size">
          ${ui.snFontSize === 'sm' ? 'A−' : ui.snFontSize === 'lg' ? 'A+' : 'A'}
        </button>
      </div>
    </div>

    ${diagHtml ? `<div class="sn-diagrams-row">${diagHtml}</div>` : ''}

    ${roadmap ? `
      <div class="sn-roadmap-card" id="snSecRoadmap">
        <div class="card-head" style="margin-bottom:4px;">
          <h2>${escapeHTML(roadmap.title)}</h2>
          <div style="display:flex;gap:6px;align-items:center;">
            <span class="pill-muted">Visual Concept Map</span>
            <button type="button" class="sn-fold-btn" data-sn-fold="snSecRoadmap">Collapse</button>
          </div>
        </div>
        <div class="sn-fold-body">
          <p style="font-size:12.5px;color:var(--ink-secondary);">${escapeHTML(roadmap.caption || '')}</p>
          <div class="sn-roadmap-svg">${roadmap.svg}</div>
        </div>
      </div>
    ` : ''}

    <div id="snSecTopics" class="sn-topics-grid">
      ${topics.map((tp, i) => {
        const isDone = !!checkedMap[i];
        return `
          <article class="sn-topic-card ${isDone ? 'done-topic' : ''}">
            <div class="sn-topic-head">
              <h3>${escapeHTML(tp.heading)}</h3>
              <button class="sn-topic-check ${isDone ? 'checked' : ''}" data-sn-topic="${i}" type="button">
                ${isDone ? '✓ Done' : 'Mark Done'}
              </button>
            </div>
            <ul class="sn-topic-list">
              ${(tp.points || []).map(pt => `<li>${escapeHTML(pt)}</li>`).join('')}
            </ul>
          </article>
        `;
      }).join('')}
    </div>

    ${compare ? `
      <div id="snSecCompare" class="sn-compare-card">
        <div class="sn-compare-head">
          <h3>${escapeHTML(compare.title)}</h3>
          <div style="display:flex;gap:6px;align-items:center;">
            <span class="pill-muted">${isHi() ? 'त्वरित तुलना' : 'At-a-Glance Comparison'}</span>
            <button type="button" class="sn-fold-btn" data-sn-fold="snSecCompare">${isHi() ? 'छिपाएँ' : 'Collapse'}</button>
          </div>
        </div>
        <div class="sn-compare-table-wrap">
          <table class="sn-compare-table">
            <thead>
              <tr>${compare.headers.map(h => `<th>${escapeHTML(h)}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${compare.rows.map(r => `<tr>${r.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    ` : ''}

    <div id="snSecFormulas" class="card">
      <div class="card-head">
        <h2>${t('snFormulas', 'Complete Formula Sheet')}</h2>
        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
          <span class="pill-muted">${(loc.formulas || []).length} ${isHi() ? 'महत्वपूर्ण सूत्र' : 'key equations'}${ui.snBlur ? ' · Tap blurred formula to test recall' : ''}</span>
          <button type="button" class="sn-fold-btn" data-sn-fold="snSecFormulas">${isHi() ? 'छिपाएँ' : 'Collapse'}</button>
        </div>
      </div>
      <div class="sn-formula-grid">
        ${(loc.formulas || []).map((f, fi) => `
          <div class="sn-formula-tile">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
              <span class="sn-formula-name">${fi < 3 ? '<span class="hot-badge">HOT</span> ' : ''}${escapeHTML(f.name)}</span>
              <button class="formula-mini-btn" data-sn-copy="${fi}" title="Copy formula">Copy</button>
            </div>
            <div class="sn-formula-expr">${escapeHTML(f.expr)}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <div id="snSecTricks" class="sn-tricks-grid">
      <div class="sn-tricks-card">
        <h3>${t('snTricks', 'JEE Shortcuts & Tricks')}</h3>
        <ul>${(loc.tricks || []).map(tr => `<li>${escapeHTML(tr)}</li>`).join('')}</ul>
      </div>
      <div class="sn-pyq-card">
        <h3>${t('snPyq', 'NTA PYQ Focus & Common Traps')}</h3>
        <ul>${(loc.pyqFocus || []).map(pf => `<li>${escapeHTML(pf)}</li>`).join('')}</ul>
      </div>
    </div>

    ${pyqPatterns.length ? `
      <div class="card" id="snSecPatterns" style="margin-top:18px;">
        <div class="card-head" style="margin-bottom:4px;">
          <h2>${isHi() ? 'NTA सबसे अधिक पूछे जाने वाले प्रश्न पैटर्न' : 'NTA Most-Repeated Question Blueprints'} (${pyqPatterns.length})</h2>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
            <span class="pill-muted">Spot the Trigger → Apply 5-Sec Shortcut</span>
            <button type="button" class="sn-fold-btn" data-sn-fold="snSecPatterns">${isHi() ? 'छिपाएँ' : 'Collapse'}</button>
          </div>
        </div>
        <div class="sn-patterns-grid">
          ${pyqPatterns.map(bp => `
            <article class="sn-pattern-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                <span class="tag tier1">${escapeHTML(bp.freqTag || 'High Frequency')}</span>
              </div>
              <div class="sn-pattern-title">${escapeHTML(bp.pattern)}</div>
              <div class="sn-pattern-trigger"><strong>Trigger:</strong> ${escapeHTML(bp.trigger)}</div>
              <div class="sn-pattern-shortcut"><strong>Shortcut:</strong> ${escapeHTML(bp.shortcut)}</div>
            </article>
          `).join('')}
        </div>
      </div>
    ` : ''}

    ${workedExamples.length ? `
      <div class="card" id="snSecWorked" style="margin-top:18px;">
        <div class="card-head" style="margin-bottom:4px;">
          <h2>Solved JEE Main Examples (${workedExamples.length})</h2>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
            <span class="pill-muted">Exam-Day Method + Traps Avoided</span>
            <button type="button" class="sn-fold-btn" data-sn-fold="snSecWorked">${isHi() ? 'छिपाएँ' : 'Collapse'}</button>
          </div>
        </div>
        <div class="sn-worked-grid">
          ${workedExamples.map((ex, ei) => `
            <article class="sn-worked-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                <span class="tag tier1">Example ${ei + 1}</span>
                <span class="pill-muted">${escapeHTML(ex.title || '')}</span>
              </div>
              <div class="sn-worked-q">${escapeHTML(ex.problem)}</div>
              ${ex.approach ? `<div class="sn-worked-approach">Approach: ${escapeHTML(ex.approach)}</div>` : ''}
              <ol class="sn-worked-steps">
                ${(ex.steps || []).map(st => `<li>${escapeHTML(st)}</li>`).join('')}
              </ol>
              <div class="sn-worked-ans">Answer: ${escapeHTML(ex.answer)}</div>
              ${ex.trap ? `<div class="sn-worked-trap"><strong>Common Trap:</strong> ${escapeHTML(ex.trap)}</div>` : ''}
            </article>
          `).join('')}
        </div>
      </div>
    ` : ''}

    ${checkCards.length ? `
      <div id="snSecCheck" class="sn-selfcheck-card">
        <div class="card-head" style="margin-bottom:4px;">
          <h2>${isHi() ? '3-कार्ड तुरंत याददाश्त जाँच' : 'Instant 3-Card Active Recall Check'}</h2>
          <button class="link-btn" onclick="window.__openChapterDeck('${note.chapterId}', false)">${isHi() ? 'सभी फ्लैशकार्ड खोलें →' : 'Open Full Chapter Deck →'}</button>
        </div>
        <p style="font-size:12.5px;color:var(--ink-secondary);">${isHi() ? 'पढ़ने के तुरंत बाद खुद को जाँचें — उत्तर देखने के लिए किसी भी कार्ड पर टैप करें।' : 'Lock what you just read into memory — tap each card below to test yourself before moving on.'}</p>
        <div class="sn-selfcheck-grid">
          ${checkCards.map((c, ci) => `
            <div class="sn-mini-fc" data-sn-minifc="${ci}">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="tag tier2">${escapeHTML(c.tag || 'Recall')}</span>
                <span class="pill-muted">${isHi() ? 'टैप करें' : 'Tap to reveal'}</span>
              </div>
              <div class="sn-mini-fc-q">${escapeHTML(c.front)}</div>
              <div class="sn-mini-fc-a" hidden>${escapeHTML(c.back)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    ` : ''}

    ${hasLab ? `<div class="concept-lab-card" id="snSecLab" style="margin-top:18px;"><div class="empty-state" style="padding:20px;">Loading Interactive Monochrome Concept Lab…</div></div>` : ''}

    <div class="card vault-scratchpad-card" id="snSecScratchpad" style="margin-top:18px;">
      <div class="card-head">
        <div>
          <h2>${isHi() ? 'मेरे निजी अध्याय नोट्स (ऑटो-सिंक)' : 'My Personal Chapter Scratchpad (Auto-Synced)'}</h2>
          <span class="pill-muted" id="snScratchStatus">${personalNote ? 'Saved' : 'Add your own tricks, coaching points or weak spots'}</span>
        </div>
      </div>
      <textarea id="snPersonalScratchpad" class="field-textarea vault-scratchpad-input" placeholder="${isHi() ? 'यहाँ अपने शॉर्टकट, गलतियाँ या क्लास नोट्स लिखें — यह अपने-आप क्लाउड में सिंक होता रहेगा...' : 'Write your own shortcuts, coaching tricks, or mistake reminders for this chapter — auto-saves & syncs to cloud...'}">${escapeHTML(personalNote)}</textarea>
    </div>

    <div style="display:flex;justify-content:space-between;margin-top:24px;gap:10px;flex-wrap:wrap;">
      ${prevNote ? `<button class="btn btn-secondary" onclick="window.__openShortNote('${prevNote.chapterId}')">← ${escapeHTML((prevNote[state.lang] || prevNote.en).title.slice(0, 32))}</button>` : '<span></span>'}
      ${nextNote ? `<button class="btn btn-primary" onclick="window.__openShortNote('${nextNote.chapterId}')">${escapeHTML((nextNote[state.lang] || nextNote.en).title.slice(0, 32))} →</button>` : ''}
    </div>
  `;

  renderMath(el);

  if (hasLab) {
    const labHost = document.getElementById('snSecLab');
    mountChapterConceptLab(note.chapterId, labHost);
  }

  // Live Scroll-Spy on Chapter Vault Sticky TOC
  if (window.__snTocObserver) { window.__snTocObserver.disconnect(); window.__snTocObserver = null; }
  const tocLinks = [...el.querySelectorAll('.sn-toc-links a[href^="#"]')];
  if (tocLinks.length && typeof IntersectionObserver !== 'undefined') {
    const secMap = new Map();
    tocLinks.forEach(a => {
      const target = document.getElementById(a.getAttribute('href').slice(1));
      if (target) secMap.set(target, a);
    });
    const obs = new IntersectionObserver((entries) => {
      const visible = entries.filter(en => en.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (!visible.length) return;
      const activeLink = secMap.get(visible[0].target);
      if (!activeLink) return;
      tocLinks.forEach(a => a.classList.toggle('active', a === activeLink));
    }, { rootMargin: '-18% 0px -65% 0px', threshold: 0.01 });
    secMap.forEach((_, target) => obs.observe(target));
    window.__snTocObserver = obs;
  }

  document.getElementById('snBackBtn')?.addEventListener('click', () => {
    unmountAllConceptLabs();
    ui.snMode = 'browser';
    renderShortNotesView();
  });
  document.getElementById('snToggleBlurBtn')?.addEventListener('click', () => {
    ui.snBlur = !ui.snBlur;
    renderShortNoteReader();
  });
  document.getElementById('snFontCycleBtn')?.addEventListener('click', () => {
    ui.snFontSize = ui.snFontSize === 'md' ? 'lg' : ui.snFontSize === 'lg' ? 'sm' : 'md';
    renderShortNoteReader();
  });
  el.querySelectorAll('[data-sn-topic]').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.snTopic);
      if (!state.snProgress) state.snProgress = {};
      if (!state.snProgress[note.chapterId]) state.snProgress[note.chapterId] = {};
      state.snProgress[note.chapterId][i] = !state.snProgress[note.chapterId][i];
      saveState();
      renderShortNoteReader();
    });
  });
  el.querySelectorAll('.sn-formula-expr').forEach(box => {
    box.addEventListener('click', () => {
      if (ui.snBlur) box.classList.toggle('revealed');
    });
  });
  el.querySelectorAll('[data-sn-copy]').forEach(btn => {
    btn.addEventListener('click', () => {
      const f = (loc.formulas || [])[Number(btn.dataset.snCopy)];
      if (f) {
        navigator.clipboard?.writeText(`${f.name}: ${f.expr}`).catch(() => {});
        const orig = btn.textContent;
        btn.textContent = isHi() ? 'कॉपी ✓' : 'Copied ✓';
        btn.disabled = true;
        setTimeout(() => { btn.textContent = orig; btn.disabled = false; }, 1200);
      }
    });
  });
  document.getElementById('snQuizFormulasBtn')?.addEventListener('click', () => {
    const items = (loc.formulas || []).map(f => ({ label: f.name, formula: f.expr, note: '' }));
    launchFormulaSheetQuiz({ title: loc.title, subject: note.subject }, items);
  });
  el.querySelectorAll('[data-sn-fold]').forEach(btn => {
    btn.addEventListener('click', () => {
      const sec = document.getElementById(btn.dataset.snFold);
      if (!sec) return;
      const folded = sec.classList.toggle('sn-section-folded');
      btn.textContent = folded
        ? (isHi() ? 'दिखाएँ' : 'Expand')
        : (isHi() ? 'छिपाएँ' : 'Collapse');
    });
  });
  document.getElementById('snFoldAllBtn')?.addEventListener('click', () => {
    const foldBtns = [...el.querySelectorAll('[data-sn-fold]')];
    if (!foldBtns.length) return;
    const anyExpanded = foldBtns.some(b => !document.getElementById(b.dataset.snFold)?.classList.contains('sn-section-folded'));
    foldBtns.forEach(b => {
      const sec = document.getElementById(b.dataset.snFold);
      if (!sec) return;
      sec.classList.toggle('sn-section-folded', anyExpanded);
      b.textContent = anyExpanded ? (isHi() ? 'दिखाएँ' : 'Expand') : (isHi() ? 'छिपाएँ' : 'Collapse');
    });
    const allBtn = document.getElementById('snFoldAllBtn');
    if (allBtn) allBtn.textContent = anyExpanded ? (isHi() ? 'सब दिखाएँ' : 'Expand All') : (isHi() ? 'सब छिपाएँ' : 'Fold All');
  });
  el.querySelectorAll('[data-sn-minifc]').forEach(card => {
    card.addEventListener('click', () => {
      const ans = card.querySelector('.sn-mini-fc-a');
      if (ans) ans.hidden = !ans.hidden;
    });
  });
  el.querySelectorAll('[data-vault-chk]').forEach(btn => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.vaultChk;
      if (!state.vaultChecks) state.vaultChecks = {};
      const cur = state.vaultChecks[note.chapterId] || { lecture: false, notes: false, pyq: !!cs.pyqDone, dpp: false };
      cur[k] = !cur[k];
      state.vaultChecks[note.chapterId] = cur;
      const syl = getChapterState(note.chapterId);
      const nextSyl = { ...syl };
      if (k === 'pyq') nextSyl.pyqDone = cur.pyq;
      if (cur.lecture && cur.notes && cur.pyq && cur.dpp) nextSyl.status = 'mastered';
      else if ((cur.lecture || cur.notes) && nextSyl.status === 'not-started') nextSyl.status = 'revising';
      state.syllabus[note.chapterId] = nextSyl;
      saveState();
      renderShortNoteReader();
    });
  });
  el.querySelectorAll('[data-vault-conf]').forEach(btn => {
    btn.addEventListener('click', () => {
      const cur = getChapterState(note.chapterId);
      state.syllabus[note.chapterId] = { ...cur, confidence: Number(btn.dataset.vaultConf) };
      saveState();
      renderShortNoteReader();
    });
  });
  const scratchEl = document.getElementById('snPersonalScratchpad');
  if (scratchEl) {
    let scratchTimer = null;
    scratchEl.addEventListener('input', () => {
      const stEl = document.getElementById('snScratchStatus');
      if (stEl) stEl.textContent = 'Saving…';
      clearTimeout(scratchTimer);
      scratchTimer = setTimeout(() => {
        if (!state.chapterNotes) state.chapterNotes = {};
        state.chapterNotes[note.chapterId] = scratchEl.value;
        saveState();
        if (stEl) stEl.textContent = 'Saved ✓';
      }, 450);
    });
  }
  document.getElementById('snMarkRevBtn')?.addEventListener('click', () => {
    const cur = getChapterState(note.chapterId);
    state.syllabus[note.chapterId] = {
      ...cur,
      status: cur.status === 'not-started' ? 'revising' : cur.status,
      lastRevised: todayISO(),
      revisions: (cur.revisions || 0) + 1
    };
    saveState();
    showToast(isHi() ? 'आज के लिए रिवीजन दर्ज किया गया!' : 'Chapter marked revised today!');
    renderShortNoteReader();
  });
}

// ==================== CHAPTER-WISE FLASHCARDS ====================
function renderFlashcardsView() {
  pushNavHistory();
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

function pickEssentialSubset(cards, maxCount = 14) {
  if (cards.length <= maxCount) return cards;
  const priorityOrder = ['Graph', 'Diagram', 'JEE Trap', 'Reaction', 'NCERT Fact', 'Formula', 'Shortcut', 'Concept'];
  const picked = [];
  const seen = new Set();
  let round = 0;
  while (picked.length < maxCount && round < 6) {
    for (const tag of priorityOrder) {
      if (picked.length >= maxCount) break;
      const match = cards.find(c => !seen.has(c.id) && (c.tag === tag || (tag === 'Graph' && isGraphOrDiagramCard(c))));
      if (match) { seen.add(match.id); picked.push(match); }
    }
    round++;
  }
  for (const c of cards) {
    if (picked.length >= maxCount) break;
    if (!seen.has(c.id)) { seen.add(c.id); picked.push(c); }
  }
  return picked;
}

function renderChapterDeckBrowser() {
  const allCards = getAllCards();
  const graphCount = allCards.filter(isGraphOrDiagramCard).length;
  const subEl = document.getElementById('fcBankSubtitle');
  if (isHi()) {
    subEl.innerHTML = `${allCards.length.toLocaleString()} कार्ड्स · सभी 63 अध्याय (${graphCount} ग्राफ/डायग्राम) —
      <button class="link-btn" id="toggleHiCardPoolBtn" style="text-decoration:underline;">
        ${ui.fcHindiOnlyInHiMode ? 'सभी 2,583 द्विभाषी कार्ड्स दिखाएँ' : 'केवल शुद्ध हिन्दी कार्ड्स (315) दिखाएँ'}
      </button>`;
    document.getElementById('toggleHiCardPoolBtn')?.addEventListener('click', () => {
      ui.fcHindiOnlyInHiMode = !ui.fcHindiOnlyInHiMode;
      updateDueBadge();
      renderChapterDeckBrowser();
    });
  } else {
    subEl.textContent = ui.fcDepth === 'essential'
      ? `Focused Essential Mode (~14 highest-ROI cards/chapter) + Dimensions, Constants & NCERT Exceptions — zero overwhelm.`
      : `Full Deck Mode (${allCards.length.toLocaleString()} cards across ${SYLLABUS_DATA.length} chapters · ${graphCount} visuals).`;
  }

  document.querySelectorAll('#fcDepthToggle .seg-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.depth === ui.fcDepth);
  });

  // Render the 3 pinned JEE Essential Mastery Decks (Dimensions, Constants, NCERT Chemistry)
  const essWrap = document.getElementById('fcEssentialsStrip');
  if (essWrap) {
    const nowEss = Date.now();
    essWrap.innerHTML = (ESSENTIAL_DECKS || []).map(dk => {
      const dkCards = ESSENTIAL_FLASHCARDS.filter(c => c.chapterId === dk.id);
      const due = dkCards.filter(c => isCardDue(c, nowEss)).length;
      return `
        <button class="fc-ess-card" type="button" data-open-deck="${dk.id}" data-cram="0">
          <div class="fc-ess-top">
            <span class="tag ${dk.subject || 'physics'}">${escapeHTML(dk.badge || 'Essential')}</span>
            <span class="pill-muted">${due} due / ${dkCards.length}</span>
          </div>
          <div class="fc-ess-title">${escapeHTML(dk.title)}</div>
          <div class="fc-ess-desc">${escapeHTML(dk.description)}</div>
        </button>
      `;
    }).join('');
  }

  // Update Weak & Starred quick-pill count
  const weakOrStarCount = allCards.filter(c => {
    const p = state.cardProgress[c.id];
    return !!(state.starredCards && state.starredCards[c.id]) || (p && (p.intervalDays <= 1 || p.ease < 2.2));
  }).length;
  const weakMeta = document.getElementById('fcWeakCountMeta');
  if (weakMeta) {
    weakMeta.textContent = weakOrStarCount
      ? (isHi() ? `${weakOrStarCount} कठिन / स्टार कार्ड्स` : `${weakOrStarCount} hard & starred cards ready`)
      : (isHi() ? 'कठिन व स्टार किए कार्ड्स अभ्यास करें' : 'Review hard & bookmarked cards');
  }

  const q = ui.fcChapterSearch.trim().toLowerCase();
  const now = Date.now();
  const byChapter = new Map();
  for (const c of allCards) {
    const cid = c.chapterId || 'custom';
    if (!byChapter.has(cid)) byChapter.set(cid, []);
    byChapter.get(cid).push(c);
  }

  let decks = SYLLABUS_DATA
    .filter(ch => ui.fcSubject === 'all' || ch.subject === ui.fcSubject)
    .map(ch => {
      let cards = byChapter.get(ch.id) || [];
      if (ui.fcDepth === 'essential' && ui.fcTagFilter === 'all' && !q) {
        cards = pickEssentialSubset(cards, 14);
      }
      if (ui.fcTagFilter === 'Graph') cards = cards.filter(isGraphOrDiagramCard);
      else if (ui.fcTagFilter !== 'all') cards = cards.filter(c => c.tag === ui.fcTagFilter);
      if (q) {
        const nameMatch = `${ch.name} ${chName(ch.id)} ${ch.topic}`.toLowerCase().includes(q);
        if (!nameMatch) cards = cards.filter(c => `${c.front} ${c.back}`.toLowerCase().includes(q));
      }
      const due = cards.filter(c => isCardDue(c, now)).length;
      const strong = cards.filter(c => (state.cardProgress[c.id]?.intervalDays || 0) >= 7).length;
      const diagrams = cards.filter(isGraphOrDiagramCard).length;
      const pct = cards.length ? Math.round((strong / cards.length) * 100) : 0;
      return { ch, cards, due, strong, diagrams, pct };
    })
    .filter(d => d.cards.length > 0);

  if (ui.fcSort === 'due') decks.sort((a, b) => b.due - a.due);
  else if (ui.fcSort === 'weak') decks.sort((a, b) => a.pct - b.pct || a.ch.weight - b.ch.weight);
  else if (ui.fcSort === 'tier') decks.sort((a, b) => a.ch.weight - b.ch.weight || b.due - a.due);

  const grid = document.getElementById('fcChapterGrid');
  if (!decks.length) {
    grid.innerHTML = `<div class="card empty-state"><div>${isHi() ? 'कोई अध्याय डेक नहीं मिला।' : 'No chapter decks match your filter.'}</div><button type="button" class="btn btn-secondary btn-sm empty-reset-btn" id="fcResetFiltersBtn">${isHi() ? 'फ़िल्टर रीसेट करें' : 'Reset Filters'}</button></div>`;
    document.getElementById('fcResetFiltersBtn')?.addEventListener('click', () => {
      ui.fcSubject = 'all'; ui.fcTag = 'all'; ui.fcSearch = '';
      document.querySelectorAll('#fcSubjectFilter .seg-btn').forEach(b => b.classList.toggle('active', b.dataset.subject === 'all'));
      const tEl = document.getElementById('fcTagFilter'); if (tEl) tEl.value = 'all';
      const qEl = document.getElementById('fcChapterSearch'); if (qEl) qEl.value = '';
      renderFlashcardsBrowser();
    });
    return;
  }

  grid.innerHTML = decks.map(({ ch, cards, due, strong, diagrams, pct }) => {
    const tierTxt = ch.weight === 1 ? t('tier1', 'Tier 1') : ch.weight === 2 ? t('tier2', 'Tier 2') : t('tier3', 'Tier 3');
    return `
      <article class="deck-card subj-${ch.subject}">
        <div class="deck-card-top">
          <span class="tag ${ch.subject}">${subjLabel(ch.subject)}</span>
          <div style="display:flex;gap:5px;align-items:center;">
            ${diagrams ? `<span class="pill-muted">${diagrams} ${isHi() ? 'चित्र' : 'Visuals'}</span>` : ''}
            <span class="tag tier${ch.weight}">${tierTxt}</span>
          </div>
        </div>
        <div class="deck-card-title">${escapeHTML(chName(ch.id, ch.name))}</div>
        <div class="deck-card-stats">
          <span>${cards.length} ${isHi() ? 'कार्ड' : 'cards'}</span>
          <span>·</span>
          <span style="color:var(--ink);font-weight:700;">${due} ${isHi() ? 'शेष' : 'due'}</span>
          <span>·</span>
          <span>${pct}% ${isHi() ? 'मजबूत' : 'strong'}</span>
        </div>
        <div class="deck-mini-bar"><div class="deck-mini-fill" style="width:${pct}%"></div></div>
        <div class="deck-card-actions">
          <button class="btn btn-primary btn-sm" data-open-deck="${ch.id}" data-cram="0">${t('fcStudyDue', 'Study Due')} (${due})</button>
          <button class="btn btn-secondary btn-sm" data-open-deck="${ch.id}" data-cram="1">${t('fcCramAll', 'Cram All')} (${cards.length})</button>
        </div>
      </article>
    `;
  }).join('');
}

function openChapterDeck(chapterId, cramMode = false) {
  ui.fcMode = 'player';
  ui.fcActiveChapterId = chapterId;
  if (!String(chapterId).startsWith('__')) recordRecentStudy('cards', chapterId, chName(chapterId));
  ui.fcCramMode = cramMode;
  ui.fcActiveDeckTag = 'all';
  ui.fcShuffledOrder = null;
  ui.fcCurrentId = null;
  ui.fcFlipped = false;
  switchView('flashcards');
}

function getActiveDeckAllCards() {
  const all = getAllCards();
  const now = Date.now();
  let list;
  if (ui.fcActiveChapterId === '__ALL_GRAPHS__') {
    list = all.filter(isGraphOrDiagramCard);
  } else if (ui.fcActiveChapterId === '__DAILY_SPRINT__') {
    // Balanced 25-card daily mix prioritizing Chemistry + Tier-1 Physics & Maths due cards
    const tier1Ids = new Set(SYLLABUS_DATA.filter(c => c.weight === 1).map(c => c.id));
    const due = all.filter(c => isCardDue(c, now));
    const pool = due.length >= 25 ? due : all;
    const chem = pool.filter(c => c.subject === 'chemistry' && tier1Ids.has(c.chapterId)).slice(0, 11);
    const phy = pool.filter(c => c.subject === 'physics' && tier1Ids.has(c.chapterId)).slice(0, 8);
    const math = pool.filter(c => c.subject === 'maths' && tier1Ids.has(c.chapterId)).slice(0, 6);
    list = [...chem, ...phy, ...math];
    if (!list.length) list = pool.slice(0, 25);
  } else if (ui.fcActiveChapterId === '__CHEM_RESCUE__') {
    list = all.filter(c => c.subject === 'chemistry');
  } else if (ui.fcActiveChapterId && ui.fcActiveChapterId.startsWith('__ESS_')) {
    list = ESSENTIAL_FLASHCARDS.filter(c => c.chapterId === ui.fcActiveChapterId);
  } else if (ui.fcActiveChapterId === '__WEAK_STARRED__') {
    const pool = [...all, ...ESSENTIAL_FLASHCARDS];
    list = pool.filter(c => {
      const p = state.cardProgress[c.id];
      return !!(state.starredCards && state.starredCards[c.id]) || (p && (p.intervalDays <= 1 || p.ease < 2.2));
    });
  } else {
    list = all.filter(c => c.chapterId === ui.fcActiveChapterId);
    if (ui.fcDepth === 'essential' && ui.fcActiveDeckTag === 'all') {
      list = pickEssentialSubset(list, 14);
    }
  }

  if (ui.fcActiveDeckTag === 'Graph') list = list.filter(isGraphOrDiagramCard);
  else if (ui.fcActiveDeckTag === 'Starred') list = list.filter(c => !!(state.starredCards && state.starredCards[c.id]));
  else if (ui.fcActiveDeckTag !== 'all') list = list.filter(c => c.tag === ui.fcActiveDeckTag);

  if (ui.fcShuffledOrder) {
    const idxMap = new Map(ui.fcShuffledOrder.map((id, i) => [id, i]));
    list = [...list].sort((a, b) => (idxMap.get(a.id) ?? 99999) - (idxMap.get(b.id) ?? 99999));
  }
  return list;
}

function getActiveDeckQueue() {
  const list = getActiveDeckAllCards();
  if (ui.fcCramMode || ui.fcActiveChapterId === '__WEAK_STARRED__') return list;
  const now = Date.now();
  return list.filter(c => isCardDue(c, now));
}

function getCardMaturity(prog) {
  if (!prog || !prog.reps) return { label: isHi() ? 'नया' : 'New', cls: '' };
  if (prog.intervalDays >= 7) return { label: isHi() ? 'मजबूत' : 'Mastered', cls: 'mastered' };
  if (prog.intervalDays >= 2) return { label: isHi() ? 'सीख रहे हैं' : 'Young', cls: '' };
  return { label: isHi() ? 'पुनरावृत्ति' : 'Learning', cls: '' };
}

function renderFlashcardPlayer() {
  const specialTitles = {
    '__ALL_GRAPHS__': isHi() ? 'सभी ग्राफ़ और डायग्राम अभ्यास' : 'All Graphs & Diagrams Visual Drill',
    '__DAILY_SPRINT__': isHi() ? 'दैनिक 25-कार्ड स्प्रिंट (P+C+M)' : 'Daily 25-Card High-ROI Sprint',
    '__CHEM_RESCUE__': isHi() ? 'रसायन विज्ञान रेस्क्यू अभ्यास' : 'Chemistry Rescue Drill (All Chapters)',
    '__WEAK_STARRED__': isHi() ? 'कठिन व स्टार किए गए कार्ड्स' : 'Weak & Starred Cards Drill',
    '__ESS_DIMENSIONS__': 'Important Dimensions & Units',
    '__ESS_CONSTANTS__': 'Most-Asked JEE Constants & Values',
    '__ESS_NCERT_CHEM__': 'NCERT Chemistry Colours, Tests & Exceptions'
  };
  document.getElementById('fcDeckTitle').textContent =
    specialTitles[ui.fcActiveChapterId] || chName(ui.fcActiveChapterId, 'Chapter Deck');

  document.querySelectorAll('#fcDeckTagTabs .seg-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.tag === ui.fcActiveDeckTag);
  });

  const undoBtn = document.getElementById('fcUndoBtn');
  if (undoBtn) undoBtn.disabled = !ui.fcLastUndo;

  const allInDeck = getActiveDeckAllCards();
  const queue = getActiveDeckQueue();
  const now = Date.now();
  const dueCount = allInDeck.filter(c => isCardDue(c, now)).length;
  const strongCount = allInDeck.filter(c => (state.cardProgress[c.id]?.intervalDays || 0) >= 7).length;

  document.getElementById('fcQueueStats').textContent = isHi()
    ? `${dueCount} शेष · ${strongCount}/${allInDeck.length} मजबूत`
    : `${dueCount} due · ${strongCount}/${allInDeck.length} strong`;
  const sessEl = document.getElementById('fcSessionStats');
  if (sessEl) {
    sessEl.textContent = isHi()
      ? `सत्र: ${ui.fcSessionCount} · स्ट्रीक: ${ui.fcStreak}`
      : `Session: ${ui.fcSessionCount} · Streak: ${ui.fcStreak}`;
  }
  document.getElementById('cramModeBtn').textContent = ui.fcCramMode
    ? t('fcCramMode', 'Mode: Cram All')
    : t('fcDueMode', 'Mode: Due Queue');

  const stage = document.getElementById('flashcardStage');
  const pctDone = allInDeck.length ? Math.round(((allInDeck.length - dueCount) / allInDeck.length) * 100) : 100;
  document.getElementById('fcDeckProgressFill').style.width = `${ui.fcCramMode ? 100 : pctDone}%`;

  const openNoteBtn = document.getElementById('fcOpenChapterNoteBtn');

  if (!queue.length) {
    ui.fcCurrentId = null;
    if (openNoteBtn) openNoteBtn.hidden = true;
    stage.innerHTML = `
      <div class="card empty-state" style="padding:44px 24px;">
        <h2 style="margin-bottom:8px;">${isHi() ? 'अध्याय के सभी शेष कार्ड पूरे!' : 'Queue Complete!'}</h2>
        <p style="margin-bottom:18px;">${isHi() ? `इस सत्र के सभी कार्ड पूरे हो गए (${allInDeck.length} कुल)।` : `All due cards complete (${allInDeck.length} total in this filter).`}</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          ${allInDeck.length ? `<button class="btn btn-primary" id="switchToCramInline">${t('fcCramAll', 'Cram All')} (${allInDeck.length})</button>` : ''}
          <button class="btn btn-secondary" id="returnDecksInline">${t('fcBackDecks', '← All Chapters')}</button>
        </div>
      </div>
    `;
    document.getElementById('switchToCramInline')?.addEventListener('click', () => { ui.fcCramMode = true; renderFlashcardPlayer(); });
    document.getElementById('returnDecksInline')?.addEventListener('click', () => { ui.fcMode = 'browser'; renderFlashcardsView(); });
    return;
  }

  let card = queue.find(c => c.id === ui.fcCurrentId);
  if (!card) {
    card = queue[0];
    ui.fcCurrentId = card.id;
    ui.fcFlipped = false;
  }

  if (openNoteBtn) {
    const hasNote = !!card.chapterId && SYLLABUS_DATA.some(c => c.id === card.chapterId);
    openNoteBtn.hidden = !hasNote;
    openNoteBtn.onclick = () => openShortNote(card.chapterId);
  }

  const pos = queue.indexOf(card) + 1;
  const prog = state.cardProgress[card.id] || { intervalDays: 0, ease: 2.5, reps: 0 };
  const maturity = getCardMaturity(prog);
  const nextGood = prog.reps === 0 ? 1 : prog.reps === 1 ? 3 : Math.round(prog.intervalDays * prog.ease);
  const nextEasy = Math.max(4, Math.round((prog.intervalDays || 2) * prog.ease * 1.4));
  const isCustom = state.customCards.some(c => c.id === card.id);
  const isStarred = !!(state.starredCards && state.starredCards[card.id]);
  const frontSvg = card.frontDiagram && DIAGRAMS[card.frontDiagram] ? DIAGRAMS[card.frontDiagram] : '';
  const backSvg = card.diagram && DIAGRAMS[card.diagram] ? DIAGRAMS[card.diagram] : '';

  stage.innerHTML = `
    <div class="fc-card" id="activeFlashcard">
      <span class="fc-swipe-pill left" aria-hidden="true">← ${t('fcAgain', 'Again')}</span>
      <span class="fc-swipe-pill right" aria-hidden="true">${t('fcGood', 'Good')} →</span>
      <div>
        <div class="fc-card-meta">
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
            <span class="tag ${card.subject}">${subjLabel(card.subject)}</span>
            ${card.tag ? `<span class="tag tier2">${escapeHTML(tagLabel(card.tag))}</span>` : ''}
            <span class="fc-maturity ${maturity.cls}">${maturity.label}</span>
            <span class="fc-chapter">${escapeHTML(chName(card.chapterId, card.chapter))}</span>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <button class="star-btn ${isStarred ? 'starred' : ''}" id="fcStarCardBtn" title="Bookmark card (S)">${isStarred ? '★' : '☆'}</button>
            <span class="pill-muted">${pos} / ${queue.length}</span>
            ${isCustom ? `<button class="btn btn-ghost btn-sm" id="delCurrentCardBtn">✕</button>` : ''}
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
      <div class="fc-hint">${!ui.fcFlipped ? t('fcTapFlip', 'Tap card or press Space to reveal answer') : (isHi() ? 'नीचे रेट करें या स्वाइप करें' : 'Rate below or swipe right (Good) / left (Again)')}</div>
    </div>

    ${ui.fcFlipped ? `
      <div class="fc-rating-bar">
        <button class="rate-btn again" data-grade="1"><strong>1 · ${t('fcAgain', 'Again')}</strong><span>5m</span></button>
        <button class="rate-btn hard" data-grade="2"><strong>2 · ${t('fcHard', 'Hard')}</strong><span>1d</span></button>
        <button class="rate-btn good" data-grade="3"><strong>3 · ${t('fcGood', 'Good')}</strong><span>${nextGood}d</span></button>
        <button class="rate-btn easy" data-grade="4"><strong>4 · ${t('fcEasy', 'Easy')}</strong><span>${nextEasy}d</span></button>
      </div>
    ` : `
      <div style="display:flex;justify-content:space-between;margin-top:14px;">
        <button class="btn btn-ghost btn-sm" id="fcPrevBtn">${t('fcPrev', '← Prev')}</button>
        <button class="btn btn-primary" id="fcFlipBtn">${t('fcShowAnswer', 'Show Answer')}</button>
        <button class="btn btn-ghost btn-sm" id="fcSkipBtn">${t('fcSkip', 'Skip →')}</button>
      </div>
    `}

    <div class="fc-kbd-bar">
      <span><kbd>Space</kbd> Flip</span>
      <span><kbd>1</kbd>–<kbd>4</kbd> Rate</span>
      <span><kbd>S</kbd> Star</span>
      <span><kbd>Z</kbd> Undo</span>
      <span><kbd>←</kbd> <kbd>→</kbd> Skip</span>
    </div>
  `;

  renderMath(stage);

  const cardEl = document.getElementById('activeFlashcard');
  let touchX = null;
  cardEl?.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  cardEl?.addEventListener('touchmove', (e) => {
    if (touchX === null || !ui.fcFlipped) return;
    const dx = e.touches[0].clientX - touchX;
    cardEl.classList.toggle('swipe-good', dx > 45);
    cardEl.classList.toggle('swipe-again', dx < -45);
  }, { passive: true });
  cardEl?.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    cardEl.classList.remove('swipe-good', 'swipe-again');
    if (Math.abs(dx) > 65 && ui.fcFlipped) gradeCurrentCard(dx > 0 ? 3 : 1);
  });
  cardEl?.addEventListener('click', (e) => {
    if (e.target.closest('#delCurrentCardBtn') || e.target.closest('#fcStarCardBtn')) return;
    if (!ui.fcFlipped) { ui.fcFlipped = true; renderFlashcardPlayer(); }
  });
  document.getElementById('fcStarCardBtn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleStarCurrentCard();
  });
  document.getElementById('fcFlipBtn')?.addEventListener('click', () => { ui.fcFlipped = true; renderFlashcardPlayer(); });
  document.getElementById('fcPrevBtn')?.addEventListener('click', () => stepCard(-1));
  document.getElementById('fcSkipBtn')?.addEventListener('click', () => stepCard(1));
  document.getElementById('delCurrentCardBtn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    state.customCards = state.customCards.filter(c => c.id !== card.id);
    delete state.cardProgress[card.id];
    ui.fcCurrentId = null;
    saveState();
    renderFlashcardPlayer();
  });
  stage.querySelectorAll('.rate-btn').forEach(btn => {
    btn.addEventListener('click', () => gradeCurrentCard(Number(btn.dataset.grade)));
  });

  const audioBtn = document.getElementById('fcAudioToggleBtn');
  if (audioBtn) {
    audioBtn.classList.toggle('audio-active', !!ui.fcAudioOn);
    audioBtn.textContent = ui.fcAudioOn
      ? (isHi() ? '⏹ सुनना बंद' : '⏹ Stop Audio')
      : (isHi() ? '🔊 सुनकर दोहराएँ' : '🔊 Listen');
  }
}

let _fcAudioTimer = null;
function latexToSpeech(str) {
  return String(str || '')
    .replace(/\$\$/g, ' ')
    .replace(/\$/g, ' ')
    .replace(/\\xrightarrow\{([^}]*)\}/g, ' reacts with $1 to give ')
    .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '$1 over $2')
    .replace(/\\sqrt\{([^}]*)\}/g, 'square root of $1')
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\\mathrm\{([^}]*)\}/g, '$1')
    .replace(/\\Delta/g, 'delta ')
    .replace(/\\varepsilon_0|\\epsilon_0/g, 'epsilon naught ')
    .replace(/\\mu_0/g, 'mu naught ')
    .replace(/\\pi/g, 'pi ')
    .replace(/\\theta/g, 'theta ')
    .replace(/\\omega/g, 'omega ')
    .replace(/\\lambda/g, 'lambda ')
    .replace(/\\rightarrow|\\to|\\implies/g, ' gives ')
    .replace(/\\rightleftharpoons/g, ' in equilibrium with ')
    .replace(/\\times/g, ' times ')
    .replace(/\\approx/g, ' approximately ')
    .replace(/\^2\b|\^\{2\}/g, ' squared')
    .replace(/\^3\b|\^\{3\}/g, ' cubed')
    .replace(/\^\{([^}]*)\}/g, ' to the power $1')
    .replace(/[_^{}\\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stopFlashcardAudio() {
  clearTimeout(_fcAudioTimer);
  _fcAudioTimer = null;
  ui.fcAudioOn = false;
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  const audioBtn = document.getElementById('fcAudioToggleBtn');
  if (audioBtn) {
    audioBtn.classList.remove('audio-active');
    audioBtn.textContent = isHi() ? '🔊 सुनकर दोहराएँ' : '🔊 Listen';
  }
}

function speakFlashcardCycle() {
  if (!ui.fcAudioOn || ui.view !== 'flashcards' || ui.fcMode !== 'player') return;
  if (!('speechSynthesis' in window)) {
    showToast('Speech synthesis is not supported in this browser.');
    stopFlashcardAudio();
    return;
  }
  const queue = getActiveDeckQueue();
  const card = queue.find(c => c.id === ui.fcCurrentId) || queue[0];
  if (!card) { stopFlashcardAudio(); return; }
  ui.fcCurrentId = card.id;
  ui.fcFlipped = false;
  renderFlashcardPlayer();

  window.speechSynthesis.cancel();
  const frontUtter = new SpeechSynthesisUtterance(latexToSpeech(card.front));
  frontUtter.lang = isHi() ? 'hi-IN' : 'en-IN';
  frontUtter.rate = 1.02;
  frontUtter.onend = () => {
    if (!ui.fcAudioOn) return;
    _fcAudioTimer = setTimeout(() => {
      if (!ui.fcAudioOn) return;
      ui.fcFlipped = true;
      renderFlashcardPlayer();
      const backUtter = new SpeechSynthesisUtterance(latexToSpeech(card.back));
      backUtter.lang = isHi() ? 'hi-IN' : 'en-IN';
      backUtter.rate = 1.02;
      backUtter.onend = () => {
        if (!ui.fcAudioOn) return;
        _fcAudioTimer = setTimeout(() => {
          if (!ui.fcAudioOn) return;
          stepCard(1);
          speakFlashcardCycle();
        }, 2000);
      };
      window.speechSynthesis.speak(backUtter);
    }, 3000);
  };
  window.speechSynthesis.speak(frontUtter);
}

function toggleFlashcardAudio() {
  if (ui.fcAudioOn) {
    stopFlashcardAudio();
    showToast(isHi() ? 'ऑडियो रिवीजन बंद किया गया' : 'Hands-free audio paused');
  } else {
    ui.fcAudioOn = true;
    showToast(isHi() ? 'ऑडियो रिवीजन शुरू — प्रश्न → 3 सेकंड रुकें → उत्तर' : 'Hands-free audio started — Front → 3s recall → Back');
    speakFlashcardCycle();
  }
}

function toggleStarCurrentCard() {
  if (!ui.fcCurrentId) return;
  if (!state.starredCards) state.starredCards = {};
  if (state.starredCards[ui.fcCurrentId]) delete state.starredCards[ui.fcCurrentId];
  else state.starredCards[ui.fcCurrentId] = true;
  saveState();
  renderFlashcardPlayer();
}

function undoLastGrade() {
  if (!ui.fcLastUndo) return;
  const { cardId, prevProg, prevSession, prevStreak } = ui.fcLastUndo;
  if (prevProg) state.cardProgress[cardId] = prevProg;
  else delete state.cardProgress[cardId];
  ui.fcCurrentId = cardId;
  ui.fcFlipped = true;
  ui.fcSessionCount = prevSession;
  ui.fcStreak = prevStreak;
  ui.fcLastUndo = null;
  saveState();
  showToast(isHi() ? 'पिछली रेटिंग पूर्ववत की गई।' : 'Undid last rating.');
  renderFlashcardPlayer();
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
  const prevSnapshot = state.cardProgress[card.id] ? { ...state.cardProgress[card.id] } : null;
  ui.fcLastUndo = {
    cardId: card.id,
    prevProg: prevSnapshot,
    prevSession: ui.fcSessionCount,
    prevStreak: ui.fcStreak
  };

  const prev = state.cardProgress[card.id] || { intervalDays: 0, ease: 2.5, reps: 0 };
  let { intervalDays, ease, reps } = prev;
  let dueAt;

  if (grade === 1) { reps = 0; intervalDays = 0; ease = Math.max(1.3, ease - 0.2); dueAt = now + 5 * 60 * 1000; ui.fcStreak = 0; }
  else if (grade === 2) { reps = Math.max(1, reps); intervalDays = 1; ease = Math.max(1.3, ease - 0.12); dueAt = now + 86400000; ui.fcStreak += 1; }
  else if (grade === 3) { intervalDays = reps === 0 ? 1 : reps === 1 ? 3 : Math.round(intervalDays * ease); reps += 1; dueAt = now + intervalDays * 86400000; ui.fcStreak += 1; }
  else { intervalDays = Math.max(4, Math.round((intervalDays || 2) * ease * 1.4)); ease = Math.min(3.0, ease + 0.12); reps += 1; dueAt = now + intervalDays * 86400000; ui.fcStreak += 1; }

  ui.fcSessionCount += 1;
  state.cardProgress[card.id] = { dueAt, intervalDays, ease, reps };
  if (state.reviewedToday.date !== todayISO()) state.reviewedToday = { date: todayISO(), count: 0 };
  state.reviewedToday.count += 1;
  logStudyActivity({ cards: 1 });
  saveState();

  const nextQueue = getActiveDeckQueue();
  if ((ui.fcCramMode || ui.fcActiveChapterId === '__WEAK_STARRED__') && nextQueue.length > 1) {
    const idx = nextQueue.findIndex(c => c.id === card.id);
    ui.fcCurrentId = nextQueue[(idx + 1) % nextQueue.length].id;
  } else {
    const diff = nextQueue.find(c => c.id !== card.id);
    ui.fcCurrentId = diff ? diff.id : (nextQueue[0]?.id || null);
  }
  ui.fcFlipped = false;
  renderFlashcardPlayer();
}

// ==================== FORMULA SHEETS (ALL 63 CHAPTERS + MASTER PACKS) ====================
function buildFormulaSheetsPool() {
  const masterSheets = BASE_NOTES.map(sheet => {
    const hi = isHi() ? FORMULA_SHEETS_HI[sheet.id] : null;
    return {
      ...sheet,
      title: hi?.title || sheet.title,
      summary: hi?.summary || sheet.summary,
      traps: hi?.traps || sheet.traps,
      items: sheet.items.map((it, idx) => ({
        ...it,
        label: hi?.items?.[idx]?.label || it.label,
        note: hi?.items?.[idx]?.note || it.note,
        key: `${sheet.id}::${idx}`,
        isCustom: false
      }))
    };
  });

  if (ui.notesScope === 'master') return masterSheets;

  // All 63 Chapters mode: include ALL 63 dedicated chapter sheets derived from ALL_SHORT_NOTES + the 6 Master Cheat Packs!
  const chapterSheets = ALL_SHORT_NOTES.map(sn => {
    const loc = sn[state.lang] || sn.en;
    const syl = SYLLABUS_DATA.find(s => s.id === sn.chapterId);
    const extraPack = BASE_NOTES.find(b => b.syllabusId === sn.chapterId);
    const items = (loc.formulas || []).map((f, idx) => ({
      label: f.name,
      formula: f.expr,
      note: '',
      key: `chfs-${sn.chapterId}::${idx}`,
      isCustom: false
    }));
    const traps = [...(loc.pyqFocus || []), ...(extraPack?.traps || [])].slice(0, 4);
    return {
      id: `chfs-${sn.chapterId}`,
      syllabusId: sn.chapterId,
      subject: sn.subject,
      title: loc.title,
      weight: sn.weight || syl?.weight || 2,
      avgQs: syl ? `${syl.avgQs} Qs/shift` : 'High-Yield',
      summary: loc.tagline || '',
      items,
      traps
    };
  });

  // Put our 6 Master Comparison Packs + all 63 dedicated chapter sheets together cleanly!
  const pinnedMasters = EXTRA_FORMULA_SHEETS.map(sheet => ({
    ...sheet,
    items: sheet.items.map((it, idx) => ({ ...it, key: `${sheet.id}::${idx}`, isCustom: false }))
  }));
  return [...pinnedMasters, ...chapterSheets];
}

function openFormulaSheet(sheetId) {
  ui.fsMode = 'reader';
  ui.fsActiveSheetId = sheetId;
  const label = sheetId.startsWith('chfs-') ? chName(sheetId.slice(5)) : (EXTRA_FORMULA_SHEETS.find(s => s.id === sheetId)?.title || sheetId);
  recordRecentStudy('formula', sheetId, label);
  switchView('notes');
}

function getAllFormulaSheetsList() {
  const sheets = buildFormulaSheetsPool();
  if (state.customNotes.length) {
    ['physics', 'chemistry', 'maths'].forEach(subj => {
      const mine = state.customNotes.filter(n => n.subject === subj);
      if (mine.length) {
        sheets.unshift({
          id: `custom-${subj}`,
          syllabusId: null,
          subject: subj,
          isMaster: true,
          title: isHi() ? `मेरे कस्टम सूत्र — ${subjLabel(subj)}` : `My Custom ${subjLabel(subj)} Formulas`,
          weight: 1,
          avgQs: isHi() ? 'व्यक्तिगत' : 'Personal',
          summary: isHi() ? 'आपके द्वारा जोड़े गए सूत्र और ट्रिक्स।' : 'Formulas and shortcuts you added yourself.',
          items: mine.map(n => ({
            key: `custom::${n.id}`, customId: n.id,
            label: `${n.chapterTitle ? n.chapterTitle + ' — ' : ''}${n.label}`,
            formula: n.formula, note: n.note, isCustom: true
          })),
          traps: []
        });
      }
    });
  }
  return sheets;
}

function renderNotes() {
  pushNavHistory();
  const browserView = document.getElementById('fsBrowserView');
  const readerView = document.getElementById('fsReaderView');
  if (!browserView || !readerView) return;

  if (ui.fsMode === 'reader' && ui.fsActiveSheetId) {
    browserView.hidden = true;
    readerView.hidden = false;
    renderFormulaFocusReader();
    return;
  }

  browserView.hidden = false;
  readerView.hidden = true;

  const masterWrap = document.getElementById('fsMasterGridWrap');
  const container = document.getElementById('notesContainer');
  const q = ui.notesSearch.trim().toLowerCase();
  const sheets = getAllFormulaSheetsList();
  const masterIds = new Set(EXTRA_FORMULA_SHEETS.map(s => s.id));

  const filtered = sheets
    .filter(s => ui.notesSubject === 'all' || s.subject === ui.notesSubject)
    .map(s => {
      const matchedItems = s.items.filter(it => {
        if (ui.bookmarksOnly && !state.bookmarks[it.key]) return false;
        if (!q) return true;
        const linesTxt = Array.isArray(it.lines) ? it.lines.map(l => `${l.eq} ${l.desc}`).join(' ') : '';
        return `${s.title} ${it.label} ${it.formula || ''} ${linesTxt} ${it.note || ''}`.toLowerCase().includes(q);
      });
      const trapsMatch = !q || (s.traps || []).some(tr => tr.toLowerCase().includes(q));
      if (matchedItems.length === 0 && (!trapsMatch || ui.bookmarksOnly)) return null;
      return { ...s, isMaster: s.isMaster || masterIds.has(s.id), matchedCount: matchedItems.length };
    })
    .filter(Boolean);

  const subEl = document.getElementById('fsCountSubtitle');
  if (subEl) {
    const totalF = filtered.reduce((a, s) => a + s.items.length, 0);
    subEl.textContent = isHi()
      ? `${filtered.length} साफ NCERT शीट्स (${totalF} सूत्र) — किसी भी अध्याय पर टैप करके बिना भटकाव के पढ़ें।`
      : `${filtered.length} clean NCERT sheets (${totalF} equations & reactions) — tap any chapter to study distraction-free.`;
  }

  const masters = filtered.filter(s => s.isMaster);
  const chapters = filtered.filter(s => !s.isMaster);

  const renderDirCard = (s) => {
    const cs = s.syllabusId ? getChapterState(s.syllabusId) : null;
    const starCount = s.items.filter(it => state.bookmarks[it.key]).length;
    return `
      <button type="button" class="fs-dir-card ${s.isMaster ? 'is-master' : ''}" data-open-fs="${escapeHTML(s.id)}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;width:100%;">
          <span class="tag ${s.subject}">${subjLabel(s.subject)}</span>
          <div style="display:flex;gap:5px;align-items:center;">
            ${starCount ? `<span class="pill-muted">★ ${starCount}</span>` : ''}
            ${cs?.lastRevised ? `<span class="pill-muted">✓</span>` : ''}
            <span class="pill-muted">${s.items.length} items</span>
          </div>
        </div>
        <div class="fs-dir-title">${escapeHTML(s.title)}</div>
        <div class="fs-dir-sub">${escapeHTML((s.summary || '').slice(0, 90))}${(s.summary || '').length > 90 ? '…' : ''}</div>
      </button>
    `;
  };

  if (masterWrap) {
    masterWrap.innerHTML = masters.length ? `
      <div class="fs-master-section">
        <div class="fs-section-label">NCERT Master Reference Sheets (${masters.length})</div>
        <div class="fs-directory-grid">${masters.map(renderDirCard).join('')}</div>
      </div>
      ${chapters.length ? `<div class="fs-section-label">Chapter-Wise Formula Sheets (${chapters.length})</div>` : ''}
    ` : '';
  }

  if (!chapters.length && !masters.length) {
    container.innerHTML = `<div class="card empty-state" style="grid-column:1/-1;"><div>${isHi() ? 'कोई सूत्र नहीं मिला।' : 'No formula sheets match your search.'}</div><button type="button" class="btn btn-secondary btn-sm empty-reset-btn" id="fsResetFiltersBtn">${isHi() ? 'फ़िल्टर रीसेट करें' : 'Reset Filters'}</button></div>`;
    document.getElementById('fsResetFiltersBtn')?.addEventListener('click', () => {
      ui.notesSubject = 'all'; ui.notesSearch = ''; ui.bookmarkedOnly = false;
      document.querySelectorAll('#notesSubjectFilter .seg-btn').forEach(b => b.classList.toggle('active', b.dataset.subject === 'all'));
      const qEl = document.getElementById('notesSearch'); if (qEl) qEl.value = '';
      const bmEl = document.getElementById('bookmarksOnlyToggle'); if (bmEl) bmEl.checked = false;
      renderNotes();
    });
    return;
  }

  container.innerHTML = chapters.map(renderDirCard).join('');
}

function renderFormulaFocusReader() {
  const el = document.getElementById('fsReaderContent');
  if (!el) return;
  const allSheets = getAllFormulaSheetsList();
  const idx = allSheets.findIndex(s => s.id === ui.fsActiveSheetId);
  const sheet = idx >= 0 ? allSheets[idx] : allSheets[0];
  if (!sheet) { ui.fsMode = 'browser'; renderNotes(); return; }
  ui.fsActiveSheetId = sheet.id;

  const prevSheet = idx > 0 ? allSheets[idx - 1] : null;
  const nextSheet = idx < allSheets.length - 1 ? allSheets[idx + 1] : null;
  const cs = sheet.syllabusId ? getChapterState(sheet.syllabusId) : null;
  const items = ui.bookmarksOnly ? sheet.items.filter(it => state.bookmarks[it.key]) : sheet.items;

  // Render clean multi-line NCERT format (if item has structured `lines`, show each reaction on its own spacious line!)
  const renderItemBody = (it) => {
    if (Array.isArray(it.lines) && it.lines.length) {
      return `
        <div class="fs-ncert-lines">
          ${it.lines.map(ln => `
            <div class="fs-ncert-line">
              <div class="fs-ncert-eq">${escapeHTML(ln.eq)}</div>
              ${ln.desc ? `<div class="fs-ncert-desc">${escapeHTML(ln.desc)}</div>` : ''}
            </div>
          `).join('')}
        </div>
      `;
    }
    // Clean fallback for single/multi-line chapter formulas (split by newline or legacy pipe)
    const rawStr = String(it.formula || '');
    const parts = rawStr.includes('\n')
      ? rawStr.split(/\n+/).map(s => s.trim()).filter(Boolean)
      : rawStr.split(/\s+\|\s+/).map(s => s.trim()).filter(Boolean);
    if (parts.length > 1) {
      return `
        <div class="fs-ncert-lines">
          ${parts.map(p => `<div class="fs-ncert-line"><div class="fs-ncert-eq">${escapeHTML(p)}</div></div>`).join('')}
        </div>
      `;
    }
    return `
      <div class="fs-ncert-line">
        <div class="fs-ncert-eq">${escapeHTML(rawStr)}</div>
      </div>
    `;
  };

  el.innerHTML = `
    <div class="fs-focus-wrap">
      <div class="fs-focus-head">
        <div class="fs-focus-head-top">
          <button class="btn btn-ghost btn-sm" id="fsBackBtn" style="padding-left:0;">← All Formula Sheets</button>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
            <span class="tag ${sheet.subject}">${subjLabel(sheet.subject)}</span>
            <span class="pill-muted">${items.length} equations</span>
            ${cs?.lastRevised ? `<span class="pill-muted">✓ Revised ${cs.lastRevised}</span>` : ''}
          </div>
        </div>
        <h1 class="fs-focus-title">${escapeHTML(sheet.title)}</h1>
        <p class="fs-focus-sub">${escapeHTML(sheet.summary || '')}</p>
        <div class="fs-focus-actions">
          ${items.length >= 4 ? `<button class="btn btn-primary btn-sm" id="fsQuizSheetBtn" type="button">⚡ Quiz This Sheet (${Math.min(10, items.length)} Qs)</button>` : ''}
          <button class="btn btn-secondary btn-sm" id="fsReaderBlurBtn">${ui.blurMode ? 'Recall Blur: ON' : 'Recall Blur: OFF'}</button>
          <button class="btn btn-secondary btn-sm" id="fsCompactBtn" type="button">${ui.fsCompact ? 'View: Compact Grid' : 'View: Spacious'}</button>
          ${sheet.syllabusId ? `<button class="btn btn-secondary btn-sm" onclick="window.__openShortNote('${sheet.syllabusId}')">Short Notes</button>` : ''}
          ${sheet.syllabusId ? `<button class="btn btn-secondary btn-sm" onclick="window.__openChapterDeck('${sheet.syllabusId}', false)">Flashcards</button>` : ''}
          ${sheet.syllabusId ? `<button class="btn btn-secondary btn-sm" id="fsReaderRevBtn">${cs?.lastRevised === todayISO() ? '✓ Revised Today' : '✓ Mark Revised'}</button>` : ''}
          <button class="btn btn-ghost btn-sm" onclick="window.print()">A4 PDF</button>
        </div>
        ${items.length >= 6 ? `
          <div class="fs-in-sheet-filter">
            <input type="search" id="fsInSheetSearch" class="field-input" placeholder="${isHi() ? 'इस शीट में सूत्र या अभिक्रिया खोजें...' : 'Filter formulas or reactions inside this sheet...'}" autocomplete="off" />
            <span class="pill-muted" id="fsInSheetCount">${items.length} / ${items.length}</span>
          </div>
          <div class="fs-jump-strip" aria-label="Jump to formula">
            ${items.map((it, fi) => `<button type="button" class="fs-jump-chip" data-fs-jump="fsCard-${fi}">${escapeHTML(String(it.label || '').slice(0, 28))}</button>`).join('')}
          </div>
        ` : ''}
      </div>

      <div class="fs-ncert-list ${ui.fsCompact ? 'is-compact' : ''}">
        ${items.map((it, fi) => {
          const starred = !!state.bookmarks[it.key];
          return `
            <article class="fs-ncert-card" id="fsCard-${fi}">
              <div class="fs-ncert-top">
                <span class="fs-ncert-label">${escapeHTML(it.label)}</span>
                <div class="fs-hover-actions">
                  <button class="formula-mini-btn" data-copy-formula="${escapeHTML(it.formula || '')}" data-copy-label="${escapeHTML(it.label)}">Copy</button>
                  <button class="formula-mini-btn" data-formula-to-card="${escapeHTML(it.label)}" data-card-expr="${escapeHTML(it.formula || '')}" data-card-note="${escapeHTML(it.note || '')}" data-card-subj="${sheet.subject}" data-card-ch="${sheet.syllabusId || ''}">+ Card</button>
                  ${it.isCustom ? `<button class="formula-mini-btn" data-del-custom-note="${it.customId}">✕</button>` : ''}
                  <button class="star-btn ${starred ? 'starred' : ''}" data-bookmark="${it.key}" title="Star formula">${starred ? '★' : '☆'}</button>
                </div>
              </div>
              ${renderItemBody(it)}
              ${it.note ? `<div class="fs-ncert-note">${escapeHTML(it.note)}</div>` : ''}
            </article>
          `;
        }).join('')}
      </div>

      ${sheet.traps && sheet.traps.length ? `
        <div class="card">
          <div class="traps-title" style="margin-bottom:8px;">${t('fsTraps', 'NCERT & JEE Main Traps')}</div>
          <ul style="padding-left:18px;display:flex;flex-direction:column;gap:6px;font-size:13.5px;color:var(--ink-secondary);line-height:1.55;">
            ${sheet.traps.map(tr => `<li>${escapeHTML(tr)}</li>`).join('')}
          </ul>
        </div>
      ` : ''}

      <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:6px;">
        ${prevSheet ? `<button class="btn btn-secondary" data-open-fs="${escapeHTML(prevSheet.id)}">← ${escapeHTML(prevSheet.title.slice(0, 30))}</button>` : '<span></span>'}
        ${nextSheet ? `<button class="btn btn-primary" data-open-fs="${escapeHTML(nextSheet.id)}">${escapeHTML(nextSheet.title.slice(0, 30))} →</button>` : ''}
      </div>
    </div>
  `;

  renderMath(el);

  document.getElementById('fsBackBtn')?.addEventListener('click', () => {
    ui.fsMode = 'browser';
    renderNotes();
  });
  document.getElementById('fsReaderBlurBtn')?.addEventListener('click', () => {
    ui.blurMode = !ui.blurMode;
    document.body.classList.toggle('blur-mode', ui.blurMode);
    renderFormulaFocusReader();
  });
  document.getElementById('fsCompactBtn')?.addEventListener('click', () => {
    ui.fsCompact = !ui.fsCompact;
    renderFormulaFocusReader();
  });
  el.querySelectorAll('[data-fs-jump]').forEach(chip => {
    chip.addEventListener('click', () => {
      const target = document.getElementById(chip.dataset.fsJump);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
  document.getElementById('fsQuizSheetBtn')?.addEventListener('click', () => {
    launchFormulaSheetQuiz(sheet, items);
  });
  document.getElementById('fsReaderRevBtn')?.addEventListener('click', () => {
    if (!sheet.syllabusId) return;
    const cur = getChapterState(sheet.syllabusId);
    state.syllabus[sheet.syllabusId] = { ...cur, status: cur.status === 'not-started' ? 'revising' : cur.status, lastRevised: todayISO(), revisions: (cur.revisions || 0) + 1 };
    saveState();
    showToast('Marked revised!');
    renderFormulaFocusReader();
  });
  document.getElementById('fsInSheetSearch')?.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    const cards = [...el.querySelectorAll('.fs-ncert-card')];
    let shown = 0;
    cards.forEach(c => {
      const ok = !q || c.textContent.toLowerCase().includes(q);
      c.hidden = !ok;
      if (ok) shown++;
    });
    const cnt = document.getElementById('fsInSheetCount');
    if (cnt) cnt.textContent = `${shown} / ${cards.length}`;
  });
}

function launchFormulaSheetQuiz(sheet, items) {
  const pool = items
    .map(it => ({
      label: it.label,
      eq: (Array.isArray(it.lines) && it.lines.length) ? it.lines[0].eq : String(it.formula || '').split('\n')[0],
      note: it.note || ''
    }))
    .filter(x => x.label && x.eq);
  if (pool.length < 4) { showToast('Need at least 4 formulas on this sheet to quiz.'); return; }

  const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(10, pool.length));
  let idx = 0, score = 0, picked = null;

  const buildOpts = (target) => {
    const distractors = pool.filter(x => x.label !== target.label && x.eq !== target.eq)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const all = [target, ...distractors].sort(() => Math.random() - 0.5);
    return { all, correctIdx: all.indexOf(target) };
  };
  let curOpts = buildOpts(shuffled[0]);

  const renderModalQ = () => {
    const host = document.getElementById('fquizModalBody');
    if (!host) return;
    if (idx >= shuffled.length) {
      const pct = Math.round((score / shuffled.length) * 100);
      host.innerHTML = `
        <div class="empty-state" style="padding:24px 12px;">
          <h3 style="font-size:22px;margin-bottom:6px;">${score} / ${shuffled.length} (${pct}%)</h3>
          <p style="margin-bottom:16px;">${pct >= 80 ? 'Sharp formula recall!' : 'Review the blurred sheet once more to lock these in.'}</p>
          <div style="display:flex;gap:8px;justify-content:center;">
            <button type="button" class="btn btn-primary btn-sm" id="fqRestartBtn">Quiz Again</button>
            <button type="button" class="btn btn-secondary btn-sm" id="fqCloseBtn">Done</button>
          </div>
        </div>
      `;
      document.getElementById('fqRestartBtn')?.addEventListener('click', () => { idx = 0; score = 0; picked = null; curOpts = buildOpts(shuffled[0]); renderModalQ(); });
      document.getElementById('fqCloseBtn')?.addEventListener('click', () => closeModal());
      return;
    }
    const target = shuffled[idx];
    const letters = ['A', 'B', 'C', 'D'];
    host.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <span class="pill-muted">Formula ${idx + 1} / ${shuffled.length}</span>
        <span class="fc-stats">Score: ${score}/${idx + (picked !== null ? 1 : 0)}</span>
      </div>
      <div style="font-size:15.5px;font-weight:700;margin-bottom:12px;color:var(--ink);">Pick the exact equation for: <span style="text-decoration:underline;">${escapeHTML(target.label)}</span></div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${curOpts.all.map((o, oi) => {
          let cls = '';
          if (picked !== null) {
            if (oi === curOpts.correctIdx) cls = 'correct';
            else if (oi === picked) cls = 'wrong';
          }
          return `<button type="button" class="fquiz-opt ${cls}" data-fq-opt="${oi}" ${picked !== null ? 'disabled' : ''}>
            <strong>(${letters[oi]})</strong> ${escapeHTML(o.eq)}
          </button>`;
        }).join('')}
      </div>
      ${picked !== null ? `
        <div class="ncert-note-box" style="margin-top:12px;">
          <strong>${picked === curOpts.correctIdx ? '✓ Correct!' : `✕ Correct: (${letters[curOpts.correctIdx]})`}</strong>
          ${target.note ? `<br/>${escapeHTML(target.note)}` : ''}
        </div>
        <div style="display:flex;justify-content:flex-end;margin-top:12px;">
          <button type="button" class="btn btn-primary btn-sm" id="fqNextBtn">${idx === shuffled.length - 1 ? 'See Score →' : 'Next Formula →'}</button>
        </div>
      ` : ''}
    `;
    renderMath(host);
    host.querySelectorAll('[data-fq-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (picked !== null) return;
        picked = Number(btn.dataset.fqOpt);
        if (picked === curOpts.correctIdx) score++;
        logStudyActivity({ mins: 1, cards: 1, subject: sheet.subject });
        renderModalQ();
      });
    });
    document.getElementById('fqNextBtn')?.addEventListener('click', () => {
      idx++; picked = null;
      if (idx < shuffled.length) curOpts = buildOpts(shuffled[idx]);
      renderModalQ();
    });
  };

  openModal(`
    <h2 style="margin-bottom:4px;">⚡ Formula Active-Recall Quiz</h2>
    <p class="subtitle" style="margin-bottom:14px;">${escapeHTML(sheet.title)}</p>
    <div id="fquizModalBody"></div>
  `);
  renderModalQ();
}

// ==================== NTA MOCKS, CBT ENGINE & AUTO-ANALYZER (BILINGUAL) ====================
function getLocalizedMock(test) {
  if (!isHi()) return test;
  const hiMeta = MOCK_TESTS_HI.tests?.[test.id];
  return {
    ...test,
    title: hiMeta?.title || test.title,
    subtitle: hiMeta?.subtitle || test.subtitle,
    questions: test.questions.map(q => {
      const hq = MOCK_TESTS_HI.questions?.[q.id];
      if (!hq) return q;
      return {
        ...q,
        chapter: chName(q.chapterId, q.chapter),
        question: hq.question || q.question,
        options: q.type === 'mcq' && Array.isArray(hq.options) ? hq.options : q.options,
        solution: hq.solution || q.solution
      };
    })
  };
}

async function renderMocksView() {
  pushNavHistory();
  document.querySelectorAll('#mocksSubtabs .seg-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.subtab === ui.mocksSubtab);
  });
  ['cbt-hub', 'auto-report', 'rank-predictor', 'mock-log', 'mistake-log'].forEach(tab => {
    document.getElementById(`panel-${tab}`)?.classList.toggle('active', ui.mocksSubtab === tab);
  });

  if (ui.mocksSubtab === 'cbt-hub') renderCbtHub();
  if (ui.mocksSubtab === 'auto-report') renderAutoAnalysis();
  if (ui.mocksSubtab === 'rank-predictor') {
    if (!_loaded.planner) await ensurePlanner();
    renderRankPredictor();
  }
  if (ui.mocksSubtab === 'mock-log') renderMockHistory();
  if (ui.mocksSubtab === 'mistake-log') renderMistakeNotebook();
}

function renderRankPredictor() {
  const el = document.getElementById('rankPredictorContainer');
  if (!el || !PLANNER_MOD) return;

  const latest = state.mocks.length ? state.mocks[state.mocks.length - 1] : null;
  if (ui.rpPhy === undefined) ui.rpPhy = latest ? Math.max(0, Math.min(100, latest.phy)) : 64;
  if (ui.rpChem === undefined) ui.rpChem = latest ? Math.max(0, Math.min(100, latest.chem)) : 68;
  if (ui.rpMath === undefined) ui.rpMath = latest ? Math.max(0, Math.min(100, latest.math)) : 48;
  if (!ui.rpDiff) ui.rpDiff = 'moderate';

  const total = ui.rpPhy + ui.rpChem + ui.rpMath;
  const pred = PLANNER_MOD.predictPercentileAndRank(total, ui.rpDiff);

  const weakestSubj = ui.rpChem <= ui.rpPhy && ui.rpChem <= ui.rpMath ? 'Chemistry'
    : ui.rpPhy <= ui.rpMath ? 'Physics' : 'Mathematics';

  el.innerHTML = `
    <div class="rp-grid">
      <div class="card">
        <div class="card-head">
          <h2>Interactive Marks → Percentile &amp; AIR Simulator</h2>
          <span class="pill-muted">NTA 2024–2026 Curves</span>
        </div>
        <div class="rp-sliders">
          <div class="rp-slider-row">
            <div class="rp-slider-head">
              <span>Physics</span>
              <strong id="rpPhyVal">${ui.rpPhy} / 100</strong>
            </div>
            <input type="range" id="rpPhyRange" class="mono-range" min="0" max="100" step="1" value="${ui.rpPhy}" />
          </div>
          <div class="rp-slider-row">
            <div class="rp-slider-head">
              <span>Chemistry</span>
              <strong id="rpChemVal">${ui.rpChem} / 100</strong>
            </div>
            <input type="range" id="rpChemRange" class="mono-range" min="0" max="100" step="1" value="${ui.rpChem}" />
          </div>
          <div class="rp-slider-row">
            <div class="rp-slider-head">
              <span>Mathematics</span>
              <strong id="rpMathVal">${ui.rpMath} / 100</strong>
            </div>
            <input type="range" id="rpMathRange" class="mono-range" min="0" max="100" step="1" value="${ui.rpMath}" />
          </div>
          <div style="margin-top:8px;">
            <label class="field-label">Shift Difficulty</label>
            <div class="segmented" id="rpDiffSeg" style="width:100%;">
              <button type="button" class="seg-btn ${ui.rpDiff === 'hard' ? 'active' : ''}" data-rp-diff="hard" style="flex:1;">Hard Shift</button>
              <button type="button" class="seg-btn ${ui.rpDiff === 'moderate' ? 'active' : ''}" data-rp-diff="moderate" style="flex:1;">Moderate Shift</button>
              <button type="button" class="seg-btn ${ui.rpDiff === 'easy' ? 'active' : ''}" data-rp-diff="easy" style="flex:1;">Easy Shift</button>
            </div>
          </div>
        </div>
      </div>

      <div class="card rp-result-card">
        <span class="pill-muted">Projected JEE Main Outcome (14.5L Candidates)</span>
        <div class="rp-big-row">
          <div>
            <div class="rp-big-num">${pred.percentile.toFixed(2)}%ile</div>
            <div class="rp-big-lbl">Estimated Percentile</div>
          </div>
          <div>
            <div class="rp-big-num">~${pred.rank.toLocaleString()}</div>
            <div class="rp-big-lbl">Projected CRL Rank</div>
          </div>
          <div>
            <div class="rp-big-num">${total}<span style="font-size:16px;color:var(--ink-muted);">/300</span></div>
            <div class="rp-big-lbl">Total Score</div>
          </div>
        </div>
        <div class="rp-band-box">
          <strong>Target College Band:</strong> ${escapeHTML(pred.collegeBand)}
        </div>
        <div class="rp-gap-box">
          ${pred.gapTo99 === 0
            ? `<strong>✓ 99%ile Zone Reached!</strong> (${pred.target99Marks}+ marks for a ${ui.rpDiff} shift). Push ${weakestSubj} by +16 marks for 99.5%ile+!`
            : `<strong>+${pred.gapTo99} marks needed for 99.0%ile</strong> (~${pred.target99Marks}/300 in a ${ui.rpDiff} shift) — fastest gain is +${Math.ceil(pred.gapTo99 / 4)} more correct Qs in <strong>${weakestSubj}</strong>.`
          }
        </div>
      </div>
    </div>

    ${(() => {
      const targetPct = ui.rpTargetPct || 99.0;
      let targetMarks = 300;
      for (let m = 0; m <= 300; m++) {
        if (PLANNER_MOD.predictPercentileAndRank(m, ui.rpDiff).percentile >= targetPct) {
          targetMarks = m;
          break;
        }
      }
      const gapMarks = Math.max(0, targetMarks - total);
      const qsNeeded = Math.ceil(gapMarks / 4);
      const weakestKey = ui.rpChem <= ui.rpPhy && ui.rpChem <= ui.rpMath ? 'chemistry'
        : ui.rpPhy <= ui.rpMath ? 'physics' : 'maths';

      // Score unmastered chapters by expected JEE marks ROI + weakness bias
      const gapClosers = SYLLABUS_DATA
        .map(ch => {
          const cs = getChapterState(ch.id);
          if (cs.status === 'mastered' && (cs.confidence || 3) >= 4) return null;
          const estMarks = ch.weight === 1 ? 8 : ch.weight === 2 ? 4 : 4;
          const urgency = (ch.weight === 1 ? 45 : ch.weight === 2 ? 22 : 8)
            + (ch.subject === weakestKey ? 24 : 0)
            + (6 - (cs.confidence || 3)) * 10
            + (cs.status === 'not-started' ? 14 : 6);
          return { ...ch, cs, estMarks, urgency };
        })
        .filter(Boolean)
        .sort((a, b) => b.urgency - a.urgency)
        .slice(0, 8);

      const estCovered = gapClosers.reduce((s, c) => s + c.estMarks, 0);
      const targets = [97.0, 98.5, 99.0, 99.5, 99.9];

      return `
        <div class="card rp-gap-planner">
          <div class="card-head" style="flex-wrap:wrap;gap:8px;">
            <div>
              <h2>${isHi() ? 'लक्ष्य परसेंटाइल रिवर्स गैप प्लानर' : 'Target-Percentile Reverse Gap Planner'}</h2>
              <p class="subtitle">${isHi() ? 'अपना लक्ष्य चुनें — सबसे तेज़ अंक बढ़ाने वाले टॉप 8 अध्याय देखें।' : 'Pick your target percentile to compute the exact mark gap and the fastest high-ROI unmastered chapters to close it.'}</p>
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="rpQueueGapChaptersBtn" ${gapClosers.length ? '' : 'disabled'}>
              ${isHi() ? '+ प्लानर में जोड़ें' : '+ Queue Gap-Closers into Planner'}
            </button>
          </div>
          <div class="rp-gap-targets" id="rpTargetPills">
            ${targets.map(tp => `<button type="button" class="btn btn-sm ${targetPct === tp ? 'btn-primary' : 'btn-secondary'}" data-rp-target="${tp}">${tp}%ile</button>`).join('')}
          </div>
          <div class="rp-gap-summary">
            <div class="rp-gap-stat">
              <div class="rp-gap-stat-lbl">${isHi() ? 'आवश्यक स्कोर' : `Marks for ${targetPct}%ile`}</div>
              <div class="rp-gap-stat-val">${targetMarks} / 300</div>
            </div>
            <div class="rp-gap-stat">
              <div class="rp-gap-stat-lbl">${isHi() ? 'अंकों का अंतर' : 'Exact Mark Gap'}</div>
              <div class="rp-gap-stat-val">${gapMarks === 0 ? '✓ Achieved' : `+${gapMarks} marks (${qsNeeded} Qs)`}</div>
            </div>
            <div class="rp-gap-stat">
              <div class="rp-gap-stat-lbl">${isHi() ? 'इन 8 अध्यायों से संभावित लाभ' : 'Potential Gain (Top 8 Ch)'}</div>
              <div class="rp-gap-stat-val">+${estCovered} marks</div>
            </div>
          </div>
          <div class="rp-gap-chapter-list">
            ${gapClosers.map(c => `
              <div class="rp-gap-row">
                <div class="rp-gap-row-left">
                  <div class="rp-gap-row-title">${escapeHTML(chName(c.id, c.name))}</div>
                  <div class="rp-gap-row-meta">${subjLabel(c.subject)} · Tier ${c.weight} · Est. +${c.estMarks} marks · Conf ${c.cs.confidence || 3}/5</div>
                </div>
                <div style="display:flex;gap:5px;flex-shrink:0;">
                  <button type="button" class="btn btn-secondary btn-sm" onclick="window.__openShortNote('${c.id}')">${isHi() ? 'पढ़ें' : 'Notes'}</button>
                  <button type="button" class="btn btn-ghost btn-sm" onclick="window.__openChapterPyq('${c.id}', 'all')">PYQs</button>
                </div>
              </div>
            `).join('') || `<div class="empty-state span-2">Every high-ROI chapter is already mastered! Keep taking full 75-Q NTA shifts.</div>`}
          </div>
        </div>
      `;
    })()}
  `;

  ['Phy', 'Chem', 'Math'].forEach(k => {
    const inp = document.getElementById(`rp${k}Range`);
    inp?.addEventListener('input', () => {
      ui[`rp${k}`] = Number(inp.value);
      renderRankPredictor();
    });
  });
  el.querySelectorAll('[data-rp-diff]').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.rpDiff = btn.dataset.rpDiff;
      renderRankPredictor();
    });
  });
  el.querySelectorAll('[data-rp-target]').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.rpTargetPct = Number(btn.dataset.rpTarget);
      renderRankPredictor();
    });
  });
  document.getElementById('rpQueueGapChaptersBtn')?.addEventListener('click', () => {
    if (!state.planner) state.planner = { dailyHours: 7, weakSubject: 'chemistry', mode: 'high-roi', tasks: [] };
    if (!Array.isArray(state.planner.tasks)) state.planner.tasks = [];
    const today = todayISO();
    const weakestKey = ui.rpChem <= ui.rpPhy && ui.rpChem <= ui.rpMath ? 'chemistry'
      : ui.rpPhy <= ui.rpMath ? 'physics' : 'maths';
    const top4 = SYLLABUS_DATA
      .map(ch => {
        const cs = getChapterState(ch.id);
        if (cs.status === 'mastered' && (cs.confidence || 3) >= 4) return null;
        const urgency = (ch.weight === 1 ? 45 : ch.weight === 2 ? 22 : 8) + (ch.subject === weakestKey ? 24 : 0) + (6 - (cs.confidence || 3)) * 10;
        return { ...ch, cs, urgency };
      })
      .filter(Boolean)
      .sort((a, b) => b.urgency - a.urgency)
      .slice(0, 4);
    let added = 0;
    top4.forEach((ch, idx) => {
      const d = new Date(today + 'T00:00:00Z');
      d.setUTCDate(d.getUTCDate() + Math.floor(idx / 2));
      const iso = d.toISOString().slice(0, 10);
      if (state.planner.tasks.some(tk => tk.date === iso && tk.chapterId === ch.id && !tk.done)) return;
      state.planner.tasks.unshift({
        id: `pt-gap-${Date.now()}-${idx}`,
        date: iso,
        chapterId: ch.id,
        subject: ch.subject,
        title: chName(ch.id, ch.name),
        action: `Gap-Closer (${ui.rpTargetPct || 99}%ile) · Notes + 15 PYQs`,
        mins: 90,
        tier: ch.weight,
        done: false,
        custom: true
      });
      added++;
    });
    saveState();
    updatePlannerBadge();
    showToast(added ? `Queued ${added} Gap-Closer chapters into your Study Planner!` : 'Gap-Closer chapters are already in your Planner!');
  });
}

function getExamStrategy() {
  const def = { order: ['chemistry', 'physics', 'maths'], mins: { chemistry: 45, physics: 65, maths: 70 } };
  const s = state.examStrategy;
  if (!s || !Array.isArray(s.order) || !s.mins) return def;
  return {
    order: s.order.length === 3 ? s.order : def.order,
    mins: {
      chemistry: Math.max(15, Number(s.mins.chemistry) || 45),
      physics: Math.max(15, Number(s.mins.physics) || 65),
      maths: Math.max(15, Number(s.mins.maths) || 70)
    }
  };
}

function renderExamStrategyCard() {
  const host = document.getElementById('examStrategyCard');
  if (!host) return;
  const st = getExamStrategy();
  const totalM = st.mins.chemistry + st.mins.physics + st.mins.maths;
  const orderKey = st.order.join('-');
  const orderPresets = [
    { k: 'chemistry-physics-maths', lbl: 'Chem → Phy → Maths (Topper Pick)' },
    { k: 'physics-chemistry-maths', lbl: 'Phy → Chem → Maths' },
    { k: 'maths-physics-chemistry', lbl: 'Maths → Phy → Chem' }
  ];
  const budgetPresets = [
    { lbl: '45 / 65 / 70 (Balanced)', c: 45, p: 65, m: 70 },
    { lbl: '35 / 65 / 80 (Maths Focus)', c: 35, p: 65, m: 80 },
    { lbl: '60 / 60 / 60 (Equal)', c: 60, p: 60, m: 60 }
  ];
  host.innerHTML = `
    <div class="card-head" style="flex-wrap:wrap;gap:8px;">
      <div>
        <h2>${isHi() ? '3-घंटे का पेपर प्रयास रणनीति (लाइव CBT पेसिंग)' : '3-Hour Paper Attempt Strategy & Live CBT Pacing'}</h2>
        <span class="pill-muted">${isHi() ? 'CBT में विषय क्रम और लाइव समय बजट ट्रैक करें।' : 'Orders CBT subject tabs & tracks live subject pacing during every mock.'}</span>
      </div>
      <span class="tag ${totalM === 180 ? 'tier2' : 'tier1'}">${totalM}m / 180m</span>
    </div>
    <div class="strat-row">
      <div class="strat-group">
        <span class="field-label" style="margin-bottom:6px;">Attempt Order</span>
        <div class="segmented" style="flex-wrap:wrap;">
          ${orderPresets.map(op => `<button type="button" class="seg-btn ${orderKey === op.k ? 'active' : ''}" data-strat-order="${op.k}">${op.lbl}</button>`).join('')}
        </div>
      </div>
      <div class="strat-group">
        <span class="field-label" style="margin-bottom:6px;">Quick 180m Splits (C / P / M)</span>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${budgetPresets.map(bp => `<button type="button" class="btn btn-secondary btn-sm" data-strat-split="${bp.c}:${bp.p}:${bp.m}">${bp.lbl}</button>`).join('')}
        </div>
      </div>
    </div>
    <div class="strat-sliders">
      ${st.order.map((subj, idx) => `
        <div class="strat-subj-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
            <span style="font-size:12px;font-weight:700;">#${idx + 1} ${subjLabel(subj)}</span>
            <strong style="font-family:'JetBrains Mono',monospace;font-size:13px;">${st.mins[subj]} min</strong>
          </div>
          <input type="range" class="mono-range" min="20" max="100" step="5" value="${st.mins[subj]}" data-strat-mins="${subj}" />
        </div>
      `).join('')}
    </div>
  `;

  host.querySelectorAll('[data-strat-order]').forEach(btn => {
    btn.addEventListener('click', () => {
      const cur = getExamStrategy();
      state.examStrategy = { ...cur, order: btn.dataset.stratOrder.split('-') };
      saveState();
      renderExamStrategyCard();
    });
  });
  host.querySelectorAll('[data-strat-split]').forEach(btn => {
    btn.addEventListener('click', () => {
      const [c, p, m] = btn.dataset.stratSplit.split(':').map(Number);
      const cur = getExamStrategy();
      state.examStrategy = { ...cur, mins: { chemistry: c, physics: p, maths: m } };
      saveState();
      renderExamStrategyCard();
    });
  });
  host.querySelectorAll('[data-strat-mins]').forEach(inp => {
    inp.addEventListener('input', () => {
      const cur = getExamStrategy();
      cur.mins[inp.dataset.stratMins] = Number(inp.value);
      state.examStrategy = cur;
      saveState();
      renderExamStrategyCard();
    });
  });
}

function renderCbtHub() {
  renderExamStrategyCard();
  const tbody = document.getElementById('pypArchiveTbody');
  if (!tbody) return;
  if (!REAL_SHIFT_PAPERS.length) {
    tbody.innerHTML = `<tr><td colspan="4" class="empty-state">Loading actual 75-question NTA JEE Main shift papers…</td></tr>`;
    return;
  }
  const attemptedSet = new Set(state.mockReports.map(r => r.testId));
  const attemptedCount = REAL_SHIFT_PAPERS.filter(p => attemptedSet.has(p.id)).length;
  const metaEl = document.getElementById('pypArchiveMeta');
  if (metaEl) {
    metaEl.textContent = attemptedCount
      ? `${attemptedCount}/${REAL_SHIFT_PAPERS.length} completed`
      : `${REAL_SHIFT_PAPERS.length} real shifts`;
  }
  const q = (ui.pypSearch || '').trim().toLowerCase();
  const filtered = REAL_SHIFT_PAPERS.filter(p => {
    if (ui.pypFilter === '2026' || ui.pypFilter === '2025' || ui.pypFilter === '2024') {
      if (String(p.year) !== ui.pypFilter) return false;
    } else if (ui.pypFilter === 'hard') {
      if (!/hard/i.test(p.difficulty || '')) return false;
    } else if (ui.pypFilter === 'unattempted') {
      if (attemptedSet.has(p.id)) return false;
    }
    if (q) {
      const hay = `${p.shiftLabel} ${p.session} ${p.year} ${p.difficulty}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="4" class="empty-state"><div>No shift papers match this filter.</div><button type="button" class="btn btn-secondary btn-sm empty-reset-btn" id="pypResetBtn">Reset Shift Filter</button></td></tr>`;
    document.getElementById('pypResetBtn')?.addEventListener('click', () => {
      ui.pypFilter = 'all'; ui.pypSearch = '';
      document.querySelectorAll('#pypFilterTabs .seg-btn').forEach(b => b.classList.toggle('active', b.dataset.pypFilter === 'all'));
      const s = document.getElementById('pypShiftSearch'); if (s) s.value = '';
      renderCbtHub();
    });
    return;
  }

  tbody.innerHTML = filtered.map(p => {
    const past = state.mockReports.filter(r => r.testId === p.id);
    const best = past.length ? Math.max(...past.map(r => r.rawScore)) : null;
    return `
    <tr>
      <td>
        <span class="chap-name">${escapeHTML(p.shiftLabel)}${best !== null ? ` <span class="tag tier1" style="margin-left:6px;font-size:10.5px;">✓ Best ${best}/300</span>` : ''}</span>
        <span class="chap-sub">${escapeHTML(p.session)} · ${p.year} · 75 Qs · 3 Hours</span>
      </td>
      <td data-label="Difficulty"><span class="tag ${p.difficulty === 'Hard' ? 'tier1' : 'tier2'}">${escapeHTML(p.difficulty)}</span></td>
      <td data-label="99 %ile Mark" style="font-family:'JetBrains Mono',monospace;font-weight:600;">~${escapeHTML(String(p.target99Score))} / 300</td>
      <td data-label="Actions">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" data-start-real-shift="${escapeHTML(p.id)}">Play CBT (3h · 75 Qs)</button>
          <a class="btn btn-secondary btn-sm" href="https://www.nta.ac.in/Quiz" target="_blank" rel="noopener noreferrer" title="Open Official NTA CBT Portal (Select JEE-Main)">Open NTA Portal ↗</a>
        </div>
      </td>
    </tr>
  `;
  }).join('');
}

function launchCbtSession(test) {
  const mins = test.durationMinutes || 180;
  cbt = {
    test, index: 0, remainingSecs: mins * 60, startedAt: Date.now(), qEnteredAt: Date.now(),
    responses: {}, marked: {}, visited: { [test.questions[0].id]: true }, timeSpent: {}, timerInterval: null
  };
  document.getElementById('cbtTestTitle').textContent = test.title;
  document.getElementById('cbtOverlay').hidden = false;
  document.body.style.overflow = 'hidden';
  pushNavHistory(false, 'cbt');
  updateCbtTimerDisplay();
  cbt.timerInterval = setInterval(() => {
    cbt.remainingSecs--;
    updateCbtTimerDisplay();
    if (cbt.remainingSecs <= 0) submitCbtMock(true);
  }, 1000);
  renderCbtQuestion();
}

async function startRealShiftCbt(shiftId) {
  showToast('Loading actual 75-question NTA shift paper…');
  await ensureRealShifts();
  if (!loadRealShiftPaperFn) return;
  try {
    const paper = await loadRealShiftPaperFn(shiftId);
    if (!paper || !paper.questions?.length) {
      showToast('Could not load shift paper.');
      return;
    }
    launchCbtSession(paper);
  } catch (err) {
    showToast('Failed to load shift paper: ' + (err?.message || 'error'));
  }
}

async function launchCustomCbt() {
  const subj = document.getElementById('customCbtSubject')?.value || 'all';
  const diff = document.getElementById('customCbtDiff')?.value || 'all';
  const [countStr, minsStr] = (document.getElementById('customCbtCount')?.value || '25:45').split(':');
  const count = Number(countStr) || 25;
  const mins = Number(minsStr) || 45;

  showToast('Building custom timed CBT test from verified NTA PYQs…');
  await ensureRealPyqs();
  let pool = [...REAL_VERIFIED_PYQS];
  if (subj !== 'all') pool = pool.filter(q => q.subject === subj);
  if (diff !== 'all') pool = pool.filter(q => (q.diff || 'Moderate').toLowerCase() === diff.toLowerCase());
  if (pool.length < count) {
    // Relax difficulty filter if needed to reach requested count
    pool = subj === 'all' ? [...REAL_VERIFIED_PYQS] : REAL_VERIFIED_PYQS.filter(q => q.subject === subj);
  }
  // Shuffle cleanly
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  let chosen;
  if (subj === 'all') {
    const per = Math.floor(count / 3);
    const phy = pool.filter(q => q.subject === 'physics').slice(0, per);
    const chem = pool.filter(q => q.subject === 'chemistry').slice(0, per);
    const math = pool.filter(q => q.subject === 'maths').slice(0, count - phy.length - chem.length);
    chosen = [...phy, ...chem, ...math];
  } else {
    chosen = pool.slice(0, count);
  }
  if (!chosen.length) {
    showToast('No verified PYQs matched that filter.');
    return;
  }
  launchCbtSession({
    id: `custom-cbt-${Date.now()}`,
    title: `Custom NTA CBT (${subj === 'all' ? 'PCM' : subjLabel(subj)} · ${chosen.length} Qs · ${mins}m)`,
    durationMinutes: mins,
    totalMarks: chosen.length * 4,
    questions: chosen
  });
}

async function launchDailyAdaptiveSprint() {
  showToast('Building your Daily 10-Q Adaptive NTA Sprint…');
  await ensureRealPyqs();
  if (!REAL_VERIFIED_PYQS.length) {
    showToast('Verified NTA PYQs are loading — try again in a second.');
    return;
  }
  const today = todayISO();
  // Rank every chapter by weakness/urgency (low confidence, not started, stale revision, tier 1)
  const chUrgency = {};
  for (const ch of SYLLABUS_DATA) {
    const cs = getChapterState(ch.id);
    const staleDays = cs.lastRevised ? daysBetween(cs.lastRevised, today) : 45;
    chUrgency[ch.id] = (6 - (cs.confidence || 3)) * 18 + (ch.weight === 1 ? 22 : ch.weight === 2 ? 10 : 0) + Math.min(30, staleDays);
  }
  const pickForSubject = (subj, count) => {
    const pool = REAL_VERIFIED_PYQS
      .filter(q => q.subject === subj)
      .map(q => ({
        q,
        score: (chUrgency[q.chapterId] || 20)
          + (!state.pyqProgress?.[q.id] ? 35 : state.pyqProgress[q.id].status === 'wrong' ? 50 : 0)
          + Math.random() * 28
      }))
      .sort((a, b) => b.score - a.score);
    const picked = [];
    const usedChap = {};
    for (const item of pool) {
      if (picked.length >= count) break;
      if ((usedChap[item.q.chapterId] || 0) >= 2 && pool.length > count * 2) continue;
      picked.push(item.q);
      usedChap[item.q.chapterId] = (usedChap[item.q.chapterId] || 0) + 1;
    }
    return picked;
  };
  const chosen = [
    ...pickForSubject('physics', 3),
    ...pickForSubject('chemistry', 4),
    ...pickForSubject('maths', 3)
  ];
  if (!chosen.length) {
    showToast('Could not assemble sprint questions.');
    return;
  }
  launchCbtSession({
    id: `daily-sprint-${today}`,
    title: `Daily 10-Q Adaptive NTA Sprint (${today})`,
    durationMinutes: 20,
    totalMarks: chosen.length * 4,
    questions: chosen
  });
}

async function startCbtMock(testId) {
  await ensureRealShifts();
  const realMatch = REAL_SHIFT_PAPERS.find(p => p.id === testId);
  if (realMatch) return startRealShiftCbt(realMatch.id);
  if (REAL_SHIFT_PAPERS.length) return startRealShiftCbt(REAL_SHIFT_PAPERS[0].id);
  await ensureMocks(isHi());
  const raw = BUILTIN_MOCK_TESTS.find(t => t.id === testId) || BUILTIN_MOCK_TESTS[0];
  if (!raw) return;
  launchCbtSession(getLocalizedMock(raw));
}

function recordCurrentQuestionTime() {
  if (!cbt) return;
  const q = cbt.test.questions[cbt.index];
  cbt.timeSpent[q.id] = (cbt.timeSpent[q.id] || 0) + (Date.now() - cbt.qEnteredAt) / 1000;
  cbt.qEnteredAt = Date.now();
}

function updateCbtTimerDisplay() {
  if (!cbt) return;
  const el = document.getElementById('cbtTimerDisplay');
  if (el) {
    el.textContent = formatTime(cbt.remainingSecs);
    el.classList.toggle('cbt-timer-low', cbt.remainingSecs <= 600);
  }
  updateCbtPacingPill();
}

function getScaledSubjectBudgetSecs(subject) {
  if (!cbt) return 3600;
  const st = getExamStrategy();
  const qs = cbt.test.questions;
  const activeSubjs = ['physics', 'chemistry', 'maths'].filter(s => qs.some(q => q.subject === s));
  const stratSum = activeSubjs.reduce((sum, s) => sum + (st.mins[s] || 60), 0) || 180;
  const testTotalMins = cbt.test.durationMinutes || 180;
  return Math.round(((st.mins[subject] || 60) / stratSum) * testTotalMins * 60);
}

function updateCbtPacingPill() {
  const pill = document.getElementById('cbtPacingPill');
  if (!cbt || !pill) return;
  const curQ = cbt.test.questions[cbt.index];
  if (!curQ) return;
  const subj = curQ.subject;
  const liveDelta = Math.max(0, (Date.now() - cbt.qEnteredAt) / 1000);
  const spentSecs = cbt.test.questions
    .filter(x => x.subject === subj)
    .reduce((sum, x) => sum + (cbt.timeSpent[x.id] || 0), 0) + liveDelta;
  const budgetSecs = getScaledSubjectBudgetSecs(subj);
  const spentM = Math.floor(spentSecs / 60);
  const budgetM = Math.max(1, Math.round(budgetSecs / 60));
  const over = spentSecs > budgetSecs;
  pill.className = `cbt-pacing-pill ${over ? 'over' : ''}`;
  pill.textContent = over
    ? `${subjLabel(subj)}: ${spentM}m / ${budgetM}m (+${Math.ceil((spentSecs - budgetSecs) / 60)}m over)`
    : `Target · ${subjLabel(subj)}: ${spentM}m / ${budgetM}m`;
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
  const strat = getExamStrategy();
  const subjs = strat.order.filter(s => qs.some(x => x.subject === s));

  document.getElementById('cbtSubjectBar').innerHTML = subjs.map(s => {
    const firstIdx = qs.findIndex(x => x.subject === s);
    const ansCount = qs.filter(x => x.subject === s && cbt.responses[x.id] !== undefined && cbt.responses[x.id] !== '').length;
    const totCount = qs.filter(x => x.subject === s).length;
    return `<button class="cbt-subj-btn ${q.subject === s ? 'active' : ''}" data-cbt-goto="${firstIdx}">${subjLabel(s)} (${ansCount}/${totCount})</button>`;
  }).join('') + `<span class="cbt-pacing-pill" id="cbtPacingPill"></span>`;
  updateCbtPacingPill();

  const isNumQ = q.type !== 'mcq';
  document.getElementById('cbtQNumber').textContent = isHi()
    ? `प्रश्न ${cbt.index + 1} / ${qs.length} (${isNumQ ? 'संख्यात्मक' : 'बहुविकल्पीय MCQ'})`
    : `Question ${cbt.index + 1} of ${qs.length} (${isNumQ ? 'Numerical' : 'Single Choice MCQ'})`;
  document.getElementById('cbtQChapter').textContent = `${subjLabel(q.subject)} · ${q.chapter || ''}${q.examTag ? ' · ' + q.examTag : ''}`;
  const imgHtml = q.image ? `<img class="cbt-q-img" src="${escapeHTML(q.image)}" alt="Question diagram" loading="lazy" />` : '';
  document.getElementById('cbtQStem').innerHTML = renderRichText(q.question) + imgHtml;

  const optsEl = document.getElementById('cbtQOptions');
  const saved = cbt.responses[q.id];
  if (q.type === 'mcq') {
    if (!cbt.eliminated) cbt.eliminated = {};
    const elimSet = cbt.eliminated[q.id] || {};
    const letters = ['A', 'B', 'C', 'D'];
    optsEl.innerHTML = q.options.map((opt, idx) => `
      <div class="opt-elim-row">
        <button class="cbt-opt-btn ${saved === idx ? 'selected' : ''} ${elimSet[idx] ? 'opt-eliminated' : ''}" data-cbt-opt="${idx}" type="button" title="Click to select · Right-click to strike out">
          <span class="cbt-opt-letter">${letters[idx]}</span>
          <span>${renderRichText(opt)}</span>
        </button>
        <button class="opt-elim-btn ${elimSet[idx] ? 'active' : ''}" data-cbt-elim="${idx}" type="button" title="${elimSet[idx] ? 'Restore option' : 'Eliminate / Strike out option'}" aria-label="Strike out option ${letters[idx]}">×</button>
      </div>
    `).join('');
  } else {
    optsEl.innerHTML = `
      <label class="field-label">${isHi() ? 'संख्यात्मक उत्तर दर्ज करें:' : 'Enter Numerical Answer:'}</label>
      <input type="text" inputmode="decimal" id="cbtNumField" class="field-input cbt-num-input"
        value="${saved !== undefined ? escapeHTML(String(saved)) : ''}" placeholder="e.g. 42" />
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
  let answered = 0, markedCount = 0;
  const qs = cbt.test.questions;
  document.getElementById('cbtPaletteGrid').innerHTML = qs.map((q, i) => {
    const hasAns = cbt.responses[q.id] !== undefined && cbt.responses[q.id] !== '';
    if (hasAns) answered++;
    if (cbt.marked[q.id]) markedCount++;
    let cls = cbt.marked[q.id] ? 'marked' : hasAns ? 'answered' : cbt.visited[q.id] ? 'not-answered' : '';
    if (i === cbt.index) cls += ' current';
    return `<button class="pal-btn ${cls}" data-cbt-goto="${i}">${i + 1}</button>`;
  }).join('');
  const leftCount = Math.max(0, qs.length - answered);
  const sumEl = document.getElementById('cbtPaletteSummary');
  if (sumEl) {
    sumEl.innerHTML = `
      <div class="cbt-pal-stat"><strong>${answered}</strong><span>${isHi() ? 'उत्तर दिए' : 'Answered'}</span></div>
      <div class="cbt-pal-stat"><strong>${markedCount}</strong><span>${isHi() ? 'समीक्षा' : 'Review'}</span></div>
      <div class="cbt-pal-stat"><strong>${leftCount}</strong><span>${isHi() ? 'शेष' : 'Left'}</span></div>
    `;
  }
  const mobBtn = document.getElementById('cbtMobilePalBtn');
  if (mobBtn) mobBtn.textContent = `${isHi() ? 'सूची' : 'Palette'} (${answered}/${qs.length})`;
  const pFill = document.getElementById('cbtProgressFill');
  if (pFill) pFill.style.width = `${qs.length ? Math.round((answered / qs.length) * 100) : 0}%`;
}

function doExitCbtMockNow() {
  if (!cbt) return;
  clearInterval(cbt.timerInterval);
  cbt = null;
  closeRoughSheet(true);
  closeModal(true);
  document.getElementById('cbtOverlay').hidden = true;
  document.body.style.overflow = '';
  pushNavHistory(true);
}

function exitCbtMock() {
  if (!cbt) return;
  const qs = cbt.test.questions;
  const answered = qs.filter(q => cbt.responses[q.id] !== undefined && cbt.responses[q.id] !== '').length;
  openModal(`
    <h2 style="margin-bottom:4px;">${isHi() ? 'मॉक टेस्ट से बाहर निकलें?' : 'Exit Mock Without Submitting?'}</h2>
    <p class="subtitle" style="margin-bottom:14px;">${isHi() ? `आपने अभी तक ${answered}/${qs.length} प्रश्नों के उत्तर दिए हैं। बिना सबमिट किए बाहर निकलने पर यह प्रयास सहेजा नहीं जाएगा।` : `You have answered <strong>${answered} of ${qs.length}</strong> questions so far. Exiting now discards this attempt without generating an analysis report.`}</p>
    <div class="modal-actions">
      <button type="button" class="btn btn-secondary" id="cbtStayBtn">${isHi() ? '← टेस्ट पर लौटें' : '← Return to Test'}</button>
      <button type="button" class="btn btn-danger" id="cbtConfirmExitBtn">${isHi() ? 'बिना सेव बाहर निकलें' : 'Exit Without Submitting'}</button>
    </div>
  `);
  document.getElementById('cbtStayBtn')?.addEventListener('click', () => closeModal());
  document.getElementById('cbtConfirmExitBtn')?.addEventListener('click', doExitCbtMockNow);
}

function isNumericalMatch(u, c) {
  const un = parseFloat(String(u).trim()), cn = parseFloat(String(c).trim());
  return !Number.isNaN(un) && !Number.isNaN(cn) && Math.abs(un - cn) <= 0.02;
}

function submitCbtMock(autoTimeout = false, confirmed = false) {
  if (!cbt) return;
  if (!autoTimeout && !confirmed) {
    const qs = cbt.test.questions;
    const subjs = ['physics', 'chemistry', 'maths'].filter(s => qs.some(q => q.subject === s));
    const answered = qs.filter(q => cbt.responses[q.id] !== undefined && cbt.responses[q.id] !== '').length;
    const markedCnt = qs.filter(q => cbt.marked[q.id]).length;
    const unans = qs.length - answered;
    openModal(`
      <h2 style="margin-bottom:4px;">${isHi() ? 'टेस्ट सबमिट करने से पहले समीक्षा' : 'Ready to Submit Exam?'}</h2>
      <p class="subtitle" style="margin-bottom:14px;">${escapeHTML(cbt.test.title)} · ${isHi() ? 'शेष समय' : 'Time left'}: <strong>${formatTime(cbt.remainingSecs)}</strong></p>
      <div class="cbt-submit-grid">
        ${subjs.map(s => {
          const sq = qs.filter(q => q.subject === s);
          const sa = sq.filter(q => cbt.responses[q.id] !== undefined && cbt.responses[q.id] !== '').length;
          return `<div class="cbt-sub-stat"><span>${subjLabel(s)}</span><strong>${sa} / ${sq.length}</strong></div>`;
        }).join('')}
      </div>
      <div class="cbt-submit-meta">
        <span><strong>${answered}</strong> ${isHi() ? 'उत्तर दिए' : 'Answered'}</span>
        <span><strong>${markedCnt}</strong> ${isHi() ? 'समीक्षा हेतु' : 'Marked Review'}</span>
        <span><strong>${unans}</strong> ${isHi() ? 'अनुत्तरित' : 'Unanswered'}</span>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-secondary" id="cbtSubmitCancelBtn">${isHi() ? '← टेस्ट पर लौटें' : '← Return to Test'}</button>
        <button type="button" class="btn btn-primary" id="cbtSubmitConfirmBtn">${isHi() ? 'सबमिट और विश्लेषण करें →' : 'Submit & Auto-Analyze →'}</button>
      </div>
    `);
    document.getElementById('cbtSubmitCancelBtn')?.addEventListener('click', () => closeModal());
    document.getElementById('cbtSubmitConfirmBtn')?.addEventListener('click', () => {
      closeModal(true);
      submitCbtMock(false, true);
    });
    return;
  }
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
    let status = 'skipped', marks = 0;
    if (attempted) {
      const ok = q.type === 'mcq' ? resp === q.answer : isNumericalMatch(resp, q.answer);
      status = ok ? 'correct' : 'wrong';
      marks = ok ? 4 : -1;
    }
    const st = subjStats[q.subject];
    st.max += 4; st.score += marks; st[status] += 1; st.time += tSpent;

    if (!chapterStats[q.chapterId]) {
      chapterStats[q.chapterId] = { chapterId: q.chapterId, chapter: q.chapter, subject: q.subject, correct: 0, wrong: 0, skipped: 0, time: 0 };
    }
    chapterStats[q.chapterId][status] += 1;
    chapterStats[q.chapterId].time += tSpent;

    questionResults.push({
      id: q.id, subject: q.subject, chapterId: q.chapterId, chapter: q.chapter, type: q.type,
      examTag: q.examTag || null, image: q.image || null,
      question: q.question, options: q.options || null, correctAnswer: q.answer,
      userAnswer: attempted ? resp : null, status, marks, timeSecs: tSpent, solution: q.solution
    });
  }

  const rawScore = subjStats.physics.score + subjStats.chemistry.score + subjStats.maths.score;
  const scaleSubject = s => s.max ? Math.round((s.score / s.max) * 100) : 0;
  const scaledPhy = scaleSubject(subjStats.physics), scaledChem = scaleSubject(subjStats.chemistry), scaledMath = scaleSubject(subjStats.maths);
  const scaledTotal = scaledPhy + scaledChem + scaledMath;
  const totalCorrect = subjStats.physics.correct + subjStats.chemistry.correct + subjStats.maths.correct;
  const totalWrong = subjStats.physics.wrong + subjStats.chemistry.wrong + subjStats.maths.wrong;
  const totalAttempted = totalCorrect + totalWrong;
  const accuracy = totalAttempted ? Math.round((totalCorrect / totalAttempted) * 100) : 0;
  const maxMarks = test.totalMarks || test.questions.length * 4;
  const reportId = 'rep-' + Date.now();

  if (String(test.id || '').startsWith('daily-sprint-')) {
    state.dailySprintDoneDate = todayISO();
  }
  logStudyActivity({ mins: Math.max(1, Math.round(totalTimeSecs / 60)), pyqs: totalAttempted });

  state.mockReports.unshift({
    id: reportId, testId: test.id, name: test.title, date: todayISO(),
    rawScore, maxMarks, scaledPhy, scaledChem, scaledMath, scaledTotal, accuracy,
    totalCorrect, totalWrong, totalSkipped: test.questions.length - totalAttempted,
    totalQuestions: test.questions.length, totalTimeSecs, subjStats,
    chapterStats: Object.values(chapterStats), questionResults, importedToMistakes: false,
    pushedWeakToPlanner: false
  });
  state.mocks.push({
    id: 'mk-' + Date.now(), reportId, name: test.title, date: todayISO(),
    phy: scaledPhy, chem: scaledChem, math: scaledMath, accuracy,
    notes: `CBT (${rawScore}/${maxMarks} → ${scaledTotal}/300)`
  });
  saveState();

  closeRoughSheet();
  cbt = null;
  document.getElementById('cbtOverlay').hidden = true;
  document.body.style.overflow = '';
  ui.activeReportId = reportId;
  ui.mocksSubtab = 'auto-report';
  ui.reviewFilter = 'all';
  showToast(isHi() ? 'मॉक सबमिट और विश्लेषित!' : 'Mock submitted & auto-analyzed!');
  switchView('mocks');
}

function downloadMockScoreCard(report) {
  if (!report) return;
  try {
    const W = 1200, H = 680;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const cs = getComputedStyle(document.documentElement);
    const bg = cs.getPropertyValue('--bg').trim() || '#000000';
    const surf = cs.getPropertyValue('--surface').trim() || '#141416';
    const ink = cs.getPropertyValue('--ink').trim() || '#F4F4F6';
    const inkSec = cs.getPropertyValue('--ink-secondary').trim() || '#A1A1AA';
    const primary = cs.getPropertyValue('--primary').trim() || '#F4F4F6';
    const primaryInk = cs.getPropertyValue('--primary-ink').trim() || '#000000';
    const border = cs.getPropertyValue('--border-strong').trim() || 'rgba(128,128,128,0.28)';

    const roundRect = (x, y, w, h, r) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    };

    // Canvas Background
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Main Card Shell
    roundRect(42, 42, W - 84, H - 84, 28);
    ctx.fillStyle = surf;
    ctx.fill();
    ctx.strokeStyle = border;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Header Badge + Brand
    roundRect(84, 82, 340, 34, 17);
    ctx.fillStyle = primary;
    ctx.fill();
    ctx.fillStyle = primaryInk;
    ctx.font = '700 13px -apple-system, BlinkMacSystemFont, Inter, sans-serif';
    ctx.fillText("JEE SPRINT '27 · NTA CBT REPORT", 104, 104);

    ctx.fillStyle = inkSec;
    ctx.font = '600 16px -apple-system, BlinkMacSystemFont, Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(`${report.date || todayISO()}  ·  Time ${formatTime(report.totalTimeSecs || 0)}`, W - 84, 104);
    ctx.textAlign = 'left';

    // Test Name
    ctx.fillStyle = ink;
    ctx.font = '700 32px -apple-system, BlinkMacSystemFont, Inter, sans-serif';
    ctx.fillText(String(report.name || 'NTA JEE Main Mock').slice(0, 52), 84, 166);

    // Big Score Hero Row
    ctx.fillStyle = ink;
    ctx.font = '800 84px -apple-system, BlinkMacSystemFont, Inter, sans-serif';
    ctx.fillText(`${report.scaledTotal}`, 84, 272);
    const numW = ctx.measureText(`${report.scaledTotal}`).width;
    ctx.fillStyle = inkSec;
    ctx.font = '600 34px -apple-system, BlinkMacSystemFont, Inter, sans-serif';
    ctx.fillText('/ 300', 96 + numW, 272);

    // Right Stat Pills
    const stats = [
      { lbl: 'EST. PERCENTILE', val: `~${estimatePercentile(report.scaledTotal)}%ile` },
      { lbl: 'ACCURACY', val: `${report.accuracy || 0}%` },
      { lbl: 'CORRECT / WRONG', val: `+${report.totalCorrect || 0} / −${report.totalWrong || 0}` }
    ];
    stats.forEach((st, i) => {
      const bx = 560 + i * 195;
      roundRect(bx, 198, 180, 92, 18);
      ctx.fillStyle = bg;
      ctx.fill();
      ctx.strokeStyle = border;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = inkSec;
      ctx.font = '700 11px -apple-system, BlinkMacSystemFont, Inter, sans-serif';
      ctx.fillText(st.lbl, bx + 18, 226);
      ctx.fillStyle = ink;
      ctx.font = '700 24px -apple-system, BlinkMacSystemFont, Inter, sans-serif';
      ctx.fillText(st.val, bx + 18, 266);
    });

    // 3-Column Subject Breakdown
    const subjs = [
      { key: 'physics', label: 'Physics', score: report.scaledPhy ?? 0 },
      { key: 'chemistry', label: 'Chemistry', score: report.scaledChem ?? 0 },
      { key: 'maths', label: 'Mathematics', score: report.scaledMath ?? 0 }
    ];
    subjs.forEach((s, i) => {
      const sx = 84 + i * 354;
      const st = report.subjStats?.[s.key] || { correct: 0, wrong: 0, skipped: 0 };
      roundRect(sx, 336, 332, 200, 20);
      ctx.fillStyle = bg;
      ctx.fill();
      ctx.strokeStyle = border;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = inkSec;
      ctx.font = '700 14px -apple-system, BlinkMacSystemFont, Inter, sans-serif';
      ctx.fillText(s.label.toUpperCase(), sx + 24, 372);

      ctx.fillStyle = ink;
      ctx.font = '800 44px -apple-system, BlinkMacSystemFont, Inter, sans-serif';
      ctx.fillText(`${s.score}`, sx + 24, 430);
      ctx.fillStyle = inkSec;
      ctx.font = '600 18px -apple-system, BlinkMacSystemFont, Inter, sans-serif';
      ctx.fillText('/ 100', sx + 24 + ctx.measureText(`${s.score}`).width + 8, 430);

      // Progress Bar
      roundRect(sx + 24, 456, 284, 10, 5);
      ctx.fillStyle = surf;
      ctx.fill();
      const fillW = Math.max(8, Math.min(284, (Math.max(0, s.score) / 100) * 284));
      roundRect(sx + 24, 456, fillW, 10, 5);
      ctx.fillStyle = primary;
      ctx.fill();

      ctx.fillStyle = inkSec;
      ctx.font = '600 14px -apple-system, BlinkMacSystemFont, Inter, sans-serif';
      ctx.fillText(`✓ ${st.correct} Correct  ·  ✕ ${st.wrong} Wrong  ·  ${st.skipped} Skip`, sx + 24, 504);
    });

    // Footer Watermark
    ctx.fillStyle = inkSec;
    ctx.font = '600 14px -apple-system, BlinkMacSystemFont, Inter, sans-serif';
    ctx.fillText('Free Offline JEE Main Prep Studio · harshtheotaku.github.io/jee-sprint-27', 84, 598);

    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `jee-scorecard-${report.date || todayISO()}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast(isHi() ? 'स्कोर कार्ड PNG डाउनलोड हो गया!' : 'Score Card PNG downloaded!');
  } catch (err) {
    showToast('Could not generate Score Card PNG.');
  }
}

function renderAutoAnalysis() {
  const el = document.getElementById('autoAnalysisContainer');
  if (!state.mockReports.length) {
    el.innerHTML = `<div class="card empty-state" style="padding:44px 20px;">
      <h2 style="margin-bottom:8px;">${isHi() ? 'अभी कोई स्वचालित रिपोर्ट नहीं है' : 'No Auto-Analysis Reports Yet'}</h2>
      <p style="margin-bottom:16px;">${isHi() ? 'कोई भी NTA CBT मॉक टेस्ट पूरा करें या बाहरी OMR एनालाइज़र का उपयोग करें।' : 'Complete any built-in NTA CBT Mock or Daily Adaptive Sprint to inspect deep time-per-question analytics.'}</p>
      <button class="btn btn-primary" onclick="window.__jumpMocksSubtab('cbt-hub')">${isHi() ? 'NTA मॉक्स देखें →' : 'Browse NTA Mocks →'}</button>
    </div>`;
    return;
  }

  const report = state.mockReports.find(r => r.id === ui.activeReportId) || state.mockReports[0];
  ui.activeReportId = report.id;
  const qRes = report.questionResults || [];
  const timeTraps = qRes.filter(q => q.timeSecs >= 120 && q.status !== 'correct');
  const fastRight = qRes.filter(q => q.status === 'correct' && q.timeSecs > 0 && q.timeSecs <= 90);
  const slowRight = qRes.filter(q => q.status === 'correct' && q.timeSecs > 120);
  const rushedWrong = qRes.filter(q => q.status === 'wrong' && q.timeSecs > 0 && q.timeSecs <= 35);
  const rightList = qRes.filter(q => q.status === 'correct');
  const wrongList = qRes.filter(q => q.status === 'wrong');
  const avgRightSec = rightList.length ? Math.round(rightList.reduce((a, b) => a + (b.timeSecs || 0), 0) / rightList.length) : 0;
  const avgWrongSec = wrongList.length ? Math.round(wrongList.reduce((a, b) => a + (b.timeSecs || 0), 0) / wrongList.length) : 0;
  const maxQSec = Math.max(60, ...qRes.map(q => q.timeSecs || 0));
  const retryableCount = qRes.filter(q => q.status !== 'correct').length;

  const weakChapters = (report.chapterStats || [])
    .filter(c => c.wrong > 0 || c.skipped > 0)
    .sort((a, b) => (b.wrong * 2 + b.skipped) - (a.wrong * 2 + a.skipped));

  const reviewItems = qRes
    .map((q, origIdx) => ({ ...q, origIdx }))
    .filter(q => {
      if (ui.reviewFilter === 'all') return true;
      if (ui.reviewFilter === 'traps') return q.timeSecs >= 120 && q.status !== 'correct';
      return q.status === ui.reviewFilter;
    });
  const letters = ['A', 'B', 'C', 'D'];

  el.innerHTML = `
    <div class="card" style="margin-bottom:18px;">
      <div class="card-head" style="flex-wrap:wrap;">
        <div>
          <h2>${escapeHTML(report.name)} — ${isHi() ? 'स्वचालित विश्लेषण' : 'Deep Exam Analysis'}</h2>
          <p class="subtitle">${report.date} · ${isHi() ? 'समय' : 'Time'}: ${formatTime(report.totalTimeSecs || 0)} · Avg ${avgRightSec}s/correct · ${avgWrongSec}s/wrong</p>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          ${state.mockReports.length > 1 ? `<select id="reportSelector" class="select-input">${state.mockReports.map(r => `<option value="${r.id}" ${r.id === report.id ? 'selected' : ''}>${escapeHTML(r.name)} (${r.scaledTotal}/300)</option>`).join('')}</select>` : ''}
          <button class="btn btn-secondary btn-sm" id="downloadScoreCardBtn" type="button">↓ Score Card PNG</button>
          ${retryableCount > 0 ? `
            <button class="btn btn-secondary btn-sm" id="retryWrongCbtBtn" type="button">
              ↺ Retry ${retryableCount} Missed/Skipped Qs
            </button>
          ` : ''}
          ${qRes.length && report.totalWrong > 0 ? `
            <button class="btn btn-primary btn-sm" id="importWrongToMistakesBtn" ${report.importedToMistakes ? 'disabled' : ''}>
              ${report.importedToMistakes ? (isHi() ? '✓ आयातित' : '✓ In Mistake Notebook') : (isHi() ? `${report.totalWrong} गलत प्रश्न → मिस्टेक व कार्ड्स में जोड़ें` : `Import ${report.totalWrong} Wrong → Mistakes & Cards`)}
            </button>
          ` : ''}
        </div>
      </div>

      <div class="kpi-grid" style="margin-bottom:0;">
        <div class="kpi-card">
          <span class="kpi-label">${isHi() ? 'स्कोर (स्केल्ड / 300)' : 'Score (Scaled / 300)'}</span>
          <div class="kpi-value">${report.scaledTotal} / 300</div>
          <span class="kpi-foot">${report.rawScore}/${report.maxMarks} · ~${estimatePercentile(report.scaledTotal)}%ile</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">${isHi() ? 'सटीकता (Accuracy)' : 'Accuracy'}</span>
          <div class="kpi-value">${report.accuracy}%</div>
          <span class="kpi-foot">${report.totalCorrect}✓ · ${report.totalWrong}✕ · ${report.totalSkipped} ${isHi() ? 'छोड़े' : 'skipped'}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">${isHi() ? 'नेगेटिव मार्क्स हानि' : 'Negative Marks Leak'}</span>
          <div class="kpi-value accent-rose">−${report.totalWrong}</div>
          <span class="kpi-foot">${isHi() ? `कुल नुकसान: ${report.totalWrong * 5} अंक` : `Swing cost: ${report.totalWrong * 5} marks`}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">${isHi() ? 'टाइम ट्रैप (>2m)' : 'Time Traps (>2m)'}</span>
          <div class="kpi-value">${timeTraps.length}</div>
          <span class="kpi-foot">${timeTraps.length ? (isHi() ? '2 मिनट से अधिक समय व्यर्थ' : 'Spent >2m and missed') : (isHi() ? 'बेहतरीन गति!' : 'Great pacing!')}</span>
        </div>
      </div>
    </div>

    ${qRes.length ? `
      <div class="card" style="margin-bottom:18px;">
        <div class="card-head" style="flex-wrap:wrap;">
          <div>
            <h2>Planned vs. Actual Subject Time Budget</h2>
            <p class="subtitle">Compare your 3-hour paper strategy against actual time spent per subject.</p>
          </div>
        </div>
        <div class="cbt-submit-grid" style="margin-bottom:0;">
          ${(() => {
            const strat = getExamStrategy();
            const activeSubjs = strat.order.filter(s => (report.subjStats?.[s]?.max || 0) > 0);
            const sumBudget = activeSubjs.reduce((a, s) => a + (strat.mins[s] || 60), 0) || 180;
            const refMins = Math.max(10, Math.round((report.totalQuestions || 75) * 2.4));
            return activeSubjs.map(s => {
              const actualM = Math.round((report.subjStats?.[s]?.time || 0) / 60);
              const plannedM = Math.max(1, Math.round(((strat.mins[s] || 60) / sumBudget) * Math.min(180, refMins)));
              const diff = actualM - plannedM;
              return `<div class="cbt-sub-stat">
                <span>${subjLabel(s)} (Plan: ${plannedM}m)</span>
                <strong>${actualM}m <span style="font-size:12px;font-weight:600;color:${diff > 5 ? 'var(--danger)' : 'var(--success)'};">${diff > 0 ? `+${diff}m` : `${diff}m`}</span></strong>
              </div>`;
            }).join('');
          })()}
        </div>
      </div>

      <div class="card" style="margin-bottom:18px;">
        <div class="card-head" style="flex-wrap:wrap;">
          <div>
            <h2>Pacing Diagnosis &amp; Time-Per-Question Heatmap</h2>
            <p class="subtitle">Click any bar below to jump straight to that question's solution. Outlined red bars = Time-Sink Traps (&gt;2 min missed).</p>
          </div>
          <span class="pill-muted">Avg ✓ ${avgRightSec}s · Avg ✕ ${avgWrongSec}s</span>
        </div>
        <div class="cbt-pacing-grid">
          <div class="cbt-pacing-box">
            <span class="cbt-pacing-lbl">Fast &amp; Accurate</span>
            <span class="cbt-pacing-val ok">${fastRight.length}</span>
            <span class="cbt-pacing-sub">&le;90s &amp; correct (+${fastRight.length * 4})</span>
          </div>
          <div class="cbt-pacing-box">
            <span class="cbt-pacing-lbl">Slow &amp; Accurate</span>
            <span class="cbt-pacing-val">${slowRight.length}</span>
            <span class="cbt-pacing-sub">&gt;2 min but correct</span>
          </div>
          <div class="cbt-pacing-box">
            <span class="cbt-pacing-lbl">Silly Rush (&le;35s)</span>
            <span class="cbt-pacing-val bad">${rushedWrong.length}</span>
            <span class="cbt-pacing-sub">Answered too fast &amp; lost −1</span>
          </div>
          <div class="cbt-pacing-box">
            <span class="cbt-pacing-lbl">Time-Sink Traps</span>
            <span class="cbt-pacing-val bad">${timeTraps.length}</span>
            <span class="cbt-pacing-sub">&gt;2 min spent, 0 or −1 mark</span>
          </div>
        </div>
        <div class="cbt-time-heatmap-wrap">
          <div class="cbt-time-heatmap" id="cbtTimeHeatmap">
            ${qRes.map((q, i) => {
              const hPct = Math.max(10, Math.min(100, Math.round(((q.timeSecs || 5) / maxQSec) * 100)));
              const isTrap = q.timeSecs >= 120 && q.status !== 'correct';
              return `
                <button type="button" class="cbt-time-col" data-jump-rev="${i}" title="Q${i + 1} (${subjLabel(q.subject)}): ${q.status.toUpperCase()} · ${q.timeSecs}s">
                  <span class="cbt-time-bar ${q.status} ${isTrap ? 'trap' : ''}" style="height:${hPct}%;"></span>
                  <span class="cbt-time-num">${i + 1}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    ` : ''}

    <div class="dash-grid" style="margin-bottom:18px;">
      <div class="card">
        <div class="card-head"><h2>${isHi() ? 'विषयवार प्रदर्शन (/100)' : 'Subject-Wise Split (/100)'}</h2></div>
        <div class="subject-bars">
          ${['physics', 'chemistry', 'maths'].map(s => {
            const st = report.subjStats[s];
            const scaled = s === 'physics' ? report.scaledPhy : s === 'chemistry' ? report.scaledChem : report.scaledMath;
            const acc = (st.correct + st.wrong) ? Math.round((st.correct / (st.correct + st.wrong)) * 100) : 0;
            const avgS = (st.correct + st.wrong + st.skipped) ? Math.round((st.time || 0) / (st.correct + st.wrong + st.skipped)) : 0;
            return `<div class="sub-bar-row">
              <div class="sub-bar-top"><span>${subjLabel(s)}</span><span><strong>${scaled}/100</strong> <span style="color:var(--ink-muted);">(${st.correct}✓ ${st.wrong}✕ · ${acc}% · ~${avgS}s/Q)</span></span></div>
              <div class="sub-bar-track"><div class="sub-bar-fill ${s}" style="width:${Math.max(0, scaled)}%"></div></div>
            </div>`;
          }).join('')}
        </div>
      </div>

      <div class="card">
        <div class="card-head" style="flex-wrap:wrap;gap:8px;">
          <h2>${isHi() ? 'कमज़ोर अध्याय (तुरंत दोहराएँ)' : 'Weak Chapters Detected'}</h2>
          ${weakChapters.length ? `
            <button class="btn btn-secondary btn-sm" id="pushWeakToPlannerBtn" type="button" ${report.pushedWeakToPlanner ? 'disabled' : ''}>
              ${report.pushedWeakToPlanner ? '✓ Added to Planner' : '+ Push Top Weak to Planner'}
            </button>
          ` : ''}
        </div>
        ${weakChapters.length ? `<ul class="action-list">${weakChapters.slice(0, 6).map(c => `
          <li class="action-item">
            <div class="action-item-left">
              <span class="tag ${c.subject}">${subjLabel(c.subject).slice(0,3)}</span>
              <span><strong>${escapeHTML(chName(c.chapterId, c.chapter))}</strong> — ${c.wrong}✕, ${c.skipped} ${isHi() ? 'छोड़े' : 'skip'}</span>
            </div>
            <div style="display:flex;gap:5px;">
              <button class="btn btn-secondary btn-sm" onclick="window.__openShortNote('${c.chapterId}')">${isHi() ? 'नोट्स' : 'Notes'}</button>
              <button class="btn btn-secondary btn-sm" onclick="window.__openChapterDeck('${c.chapterId}', false)">${isHi() ? 'कार्ड्स' : 'Cards'}</button>
            </div>
          </li>`).join('')}</ul>` : `<div class="empty-state">${isHi() ? 'कोई कमज़ोर अध्याय नहीं!' : 'Zero weak chapters!'}</div>`}
      </div>
    </div>

    ${qRes.length ? `
      <div class="card">
        <div class="card-head" style="flex-wrap:wrap;">
          <h2>${isHi() ? 'प्रश्न-दर-प्रश्न समाधान' : 'Question-by-Question Review & Solutions'}</h2>
          <div class="segmented" id="reviewFilterTabs">
            <button class="seg-btn ${ui.reviewFilter === 'all' ? 'active' : ''}" data-rfilter="all">${t('all', 'All')} (${qRes.length})</button>
            <button class="seg-btn ${ui.reviewFilter === 'wrong' ? 'active' : ''}" data-rfilter="wrong">${isHi() ? 'गलत' : 'Wrong'} (${report.totalWrong})</button>
            <button class="seg-btn ${ui.reviewFilter === 'skipped' ? 'active' : ''}" data-rfilter="skipped">${isHi() ? 'छोड़े' : 'Skipped'} (${report.totalSkipped})</button>
            <button class="seg-btn ${ui.reviewFilter === 'traps' ? 'active' : ''}" data-rfilter="traps">Traps &gt;2m (${timeTraps.length})</button>
            <button class="seg-btn ${ui.reviewFilter === 'correct' ? 'active' : ''}" data-rfilter="correct">${isHi() ? 'सही' : 'Correct'} (${report.totalCorrect})</button>
          </div>
        </div>
        <div class="analysis-review-list">
          ${reviewItems.map(q => {
            const uDisp = q.userAnswer === null ? (isHi() ? 'अनुत्तरित' : 'Unattempted') : (q.type === 'mcq' && q.options ? `(${letters[q.userAnswer]}) ${q.options[q.userAnswer]}` : q.userAnswer);
            const cDisp = q.type === 'mcq' && q.options ? `(${letters[q.correctAnswer]}) ${q.options[q.correctAnswer]}` : q.correctAnswer;
            const imgTag = q.image ? `<img class="cbt-q-img" src="${escapeHTML(q.image)}" alt="Question diagram" loading="lazy" />` : '';
            return `<div class="review-item ${q.status}" id="revQ-${q.origIdx}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                  <span class="tag ${q.subject}">${subjLabel(q.subject)}</span>
                  <span class="pill-muted">${escapeHTML(chName(q.chapterId, q.chapter))}</span>
                  ${q.examTag ? `<span class="pill-muted">${escapeHTML(q.examTag)}</span>` : ''}
                  <span class="pill-muted">${q.timeSecs}s${q.timeSecs >= 120 && q.status !== 'correct' ? ' · Trap' : ''}</span>
                </div>
                <strong style="font-family:'JetBrains Mono',monospace;">${q.marks > 0 ? '+4' : q.marks < 0 ? '−1' : '0'}</strong>
              </div>
              <div style="font-weight:600;">Q${q.origIdx + 1}. ${renderRichText(q.question)}${imgTag}</div>
              <div style="font-size:13px;color:var(--ink-secondary);">${isHi() ? 'आपका उत्तर' : 'Your Answer'}: <strong>${renderRichText(String(uDisp))}</strong> | ${isHi() ? 'सही उत्तर' : 'Correct'}: <strong>${renderRichText(String(cDisp))}</strong></div>
              <div class="review-solution"><strong>${isHi() ? 'हल' : 'Solution'}:</strong> ${renderRichText(q.solution)}</div>
            </div>`;
          }).join('')}
        </div>
      </div>
    ` : ''}
  `;

  renderMath(el);
  document.getElementById('reportSelector')?.addEventListener('change', (e) => { ui.activeReportId = e.target.value; ui.reviewFilter = 'all'; renderAutoAnalysis(); });
  document.getElementById('downloadScoreCardBtn')?.addEventListener('click', () => downloadMockScoreCard(report));
  el.querySelectorAll('#reviewFilterTabs .seg-btn').forEach(b => b.addEventListener('click', () => { ui.reviewFilter = b.dataset.rfilter; renderAutoAnalysis(); }));
  el.querySelectorAll('#cbtTimeHeatmap [data-jump-rev]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = btn.dataset.jumpRev;
      if (ui.reviewFilter !== 'all') {
        ui.reviewFilter = 'all';
        renderAutoAnalysis();
      }
      setTimeout(() => {
        document.getElementById(`revQ-${idx}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 30);
    });
  });
  document.getElementById('retryWrongCbtBtn')?.addEventListener('click', () => {
    const missed = qRes.filter(q => q.status !== 'correct').map(q => ({
      id: q.id, subject: q.subject, chapterId: q.chapterId, chapter: q.chapter,
      type: q.type, examTag: q.examTag, image: q.image,
      question: q.question, options: q.options, answer: q.correctAnswer, solution: q.solution
    }));
    if (!missed.length) return;
    const mins = Math.max(10, Math.min(180, Math.round(missed.length * 2.4)));
    launchCbtSession({
      id: `retry-${report.testId || 'mock'}-${Date.now()}`,
      title: `Retry Missed (${missed.length} Qs) — ${report.name}`,
      durationMinutes: mins,
      totalMarks: missed.length * 4,
      questions: missed
    });
  });
  document.getElementById('pushWeakToPlannerBtn')?.addEventListener('click', () => {
    if (report.pushedWeakToPlanner || !weakChapters.length) return;
    if (!state.planner) state.planner = { dailyHours: 7, weakSubject: 'chemistry', mode: 'high-roi', tasks: [] };
    if (!Array.isArray(state.planner.tasks)) state.planner.tasks = [];
    const today = todayISO();
    const topWeak = weakChapters.slice(0, 3);
    let added = 0;
    topWeak.forEach((wc, idx) => {
      const already = state.planner.tasks.some(tk => tk.date === today && tk.chapterId === wc.chapterId && !tk.done);
      if (already) return;
      state.planner.tasks.unshift({
        id: `pt-weak-${Date.now()}-${idx}`,
        date: today,
        chapterId: wc.chapterId,
        subject: wc.subject,
        title: chName(wc.chapterId, wc.chapter),
        action: `Revise Notes + Fix ${wc.wrong} Mock Errors`,
        mins: 90,
        tier: 1,
        done: false,
        custom: true
      });
      added++;
    });
    report.pushedWeakToPlanner = true;
    saveState();
    updatePlannerBadge();
    showToast(added ? `Added ${added} weak chapters to Today's Study Planner!` : 'Already queued in Today\'s Planner!');
    renderAutoAnalysis();
  });
  document.getElementById('importWrongToMistakesBtn')?.addEventListener('click', () => {
    if (report.importedToMistakes) return;
    const wrongQs = qRes.filter(q => q.status === 'wrong');
    wrongQs.forEach((q, i) => {
      state.mistakes.unshift({
        id: `merr-${Date.now()}-${i}`, subject: q.subject, chapter: chName(q.chapterId, q.chapter),
        type: q.timeSecs >= 120 ? 'Time Pressure' : 'Conceptual Gap',
        question: `[${report.name}] ${q.question}`, fix: q.solution,
        resolved: false, convertedToCard: true, createdAt: todayISO()
      });
      state.customCards.unshift({
        id: `mcard-${Date.now()}-${i}`, chapterId: q.chapterId, subject: q.subject,
        chapter: chName(q.chapterId, q.chapter), tag: 'JEE Trap',
        front: `[Mock Error] ${q.question}`, back: q.solution
      });
    });
    report.importedToMistakes = true;
    saveState(); updateDueBadge();
    showToast(isHi() ? `${wrongQs.length} गलतियाँ मिस्टेक नोटबुक व फ्लैशकार्ड्स में जोड़ी गईं!` : `Imported ${wrongQs.length} wrong Qs!`);
    renderAutoAnalysis();
  });
}

function renderMockHistory() {
  const sorted = [...state.mocks].sort((a, b) => a.date.localeCompare(b.date));
  renderMockSVGChart(document.getElementById('mocksDetailChart'), sorted);
  renderSubjectLeakSVGChart(document.getElementById('mocksSubjectLeakChart'), sorted);
  const tbody = document.getElementById('mocksTbody');
  if (!sorted.length) {
    tbody.innerHTML = `<tr><td colspan="9" class="empty-state">${isHi() ? 'अभी कोई मॉक दर्ज नहीं है।' : 'No mocks logged yet.'}</td></tr>`;
    return;
  }
  tbody.innerHTML = [...sorted].reverse().map(m => {
    const total = m.phy + m.chem + m.math;
    return `<tr>
      <td><span class="chap-name">${escapeHTML(m.name)}</span>${m.notes ? `<span class="chap-sub">${escapeHTML(m.notes)}</span>` : ''}</td>
      <td style="font-family:'JetBrains Mono',monospace;font-size:12px;">${m.date}</td>
      <td style="font-family:'JetBrains Mono',monospace;font-weight:600;">${m.phy}</td>
      <td style="font-family:'JetBrains Mono',monospace;font-weight:600;">${m.chem}</td>
      <td style="font-family:'JetBrains Mono',monospace;font-weight:600;">${m.math}</td>
      <td style="font-family:'JetBrains Mono',monospace;font-weight:700;">${total}</td>
      <td><span class="pill-muted">~${estimatePercentile(total)}%</span></td>
      <td style="font-family:'JetBrains Mono',monospace;">${m.accuracy ? m.accuracy + '%' : '—'}</td>
      <td><div style="display:flex;gap:4px;">${m.reportId ? `<button class="btn btn-secondary btn-sm" data-view-report="${m.reportId}">${isHi() ? 'रिपोर्ट' : 'Report'}</button>` : ''}<button class="btn btn-ghost btn-sm" data-del-mock="${m.id}">✕</button></div></td>
    </tr>`;
  }).join('');
}

function renderSubjectLeakSVGChart(container, sortedMocks) {
  if (!container) return;
  const pill = document.getElementById('mocksLeakSummaryPill');
  if (!sortedMocks.length) {
    if (pill) pill.textContent = isHi() ? '1+ मॉक दर्ज करें' : 'Log 1+ mock';
    container.innerHTML = `<div class="empty-state" style="padding:26px 12px;">${isHi() ? 'विषयवार प्रगति और नेगेटिव मार्क्स ट्रेंड देखने के लिए CBT मॉक दें।' : 'Complete a CBT mock or log a score to unlock your P / C / M trajectory & negative-mark leak chart.'}</div>`;
    return;
  }

  const reportsById = {};
  (state.mockReports || []).forEach(r => { reportsById[r.id] = r; });
  const totalNegLeak = sortedMocks.reduce((sum, m) => sum + (reportsById[m.reportId]?.totalWrong || 0), 0);
  const avgPhy = Math.round(sortedMocks.reduce((s, m) => s + (m.phy || 0), 0) / sortedMocks.length);
  const avgChem = Math.round(sortedMocks.reduce((s, m) => s + (m.chem || 0), 0) / sortedMocks.length);
  const avgMath = Math.round(sortedMocks.reduce((s, m) => s + (m.math || 0), 0) / sortedMocks.length);
  if (pill) pill.textContent = `Avg P:${avgPhy} · C:${avgChem} · M:${avgMath}${totalNegLeak ? ` · −${totalNegLeak} neg leak` : ''}`;

  const W = 680, H = 205, padL = 38, padR = 20, padT = 22, padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const xAt = (i) => sortedMocks.length === 1 ? padL + plotW / 2 : padL + (i / (sortedMocks.length - 1)) * plotW;
  const yAt = (v) => padT + plotH - (Math.max(0, Math.min(100, v)) / 100) * plotH;

  const mkPath = (key) => sortedMocks.map((m, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)},${yAt(m[key] || 0).toFixed(1)}`).join(' ');
  const gridLines = [0, 25, 50, 75, 100].map(v => `
    <line x1="${padL}" y1="${yAt(v)}" x2="${W - padR}" y2="${yAt(v)}" stroke="currentColor" stroke-opacity="0.1" />
    <text x="${padL - 8}" y="${yAt(v) + 4}" text-anchor="end" font-size="10" fill="currentColor" fill-opacity="0.5">${v}</text>
  `).join('');

  const leakBars = sortedMocks.map((m, i) => {
    const rep = reportsById[m.reportId];
    const wrong = rep?.totalWrong || 0;
    const barH = Math.min(plotH * 0.45, wrong * 3.2);
    const x = xAt(i);
    return `
      ${wrong ? `<rect x="${(x - 7).toFixed(1)}" y="${(padT + plotH - barH).toFixed(1)}" width="14" height="${barH.toFixed(1)}" rx="3" fill="var(--danger)" fill-opacity="0.22" />` : ''}
      <text x="${x.toFixed(1)}" y="${H - 12}" text-anchor="middle" font-size="10" fill="currentColor" fill-opacity="0.55">${escapeHTML((m.date || '').slice(5))}</text>
    `;
  }).join('');

  container.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;color:var(--ink);">
      ${gridLines}
      ${leakBars}
      <path d="${mkPath('phy')}" fill="none" stroke="currentColor" stroke-width="2.4" />
      <path d="${mkPath('chem')}" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4" stroke-opacity="0.72" />
      <path d="${mkPath('math')}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="2 3" stroke-opacity="0.52" />
      ${sortedMocks.map((m, i) => `
        <circle cx="${xAt(i)}" cy="${yAt(m.phy || 0)}" r="3.4" fill="currentColor" />
        <circle cx="${xAt(i)}" cy="${yAt(m.chem || 0)}" r="3" fill="var(--surface)" stroke="currentColor" stroke-width="1.8" />
        <rect x="${xAt(i) - 2.6}" y="${yAt(m.math || 0) - 2.6}" width="5.2" height="5.2" fill="currentColor" fill-opacity="0.6" />
      `).join('')}
      <g transform="translate(${padL}, 12)" font-size="10.5" fill="currentColor">
        <line x1="0" y1="-3" x2="16" y2="-3" stroke="currentColor" stroke-width="2.4"/><text x="22" y="1">Physics (Avg ${avgPhy})</text>
        <line x1="140" y1="-3" x2="156" y2="-3" stroke="currentColor" stroke-width="2" stroke-dasharray="5 3" stroke-opacity="0.72"/><text x="162" y="1">Chemistry (Avg ${avgChem})</text>
        <line x1="295" y1="-3" x2="311" y2="-3" stroke="currentColor" stroke-width="1.8" stroke-dasharray="2 3" stroke-opacity="0.55"/><text x="317" y="1">Maths (Avg ${avgMath})</text>
        <rect x="442" y="-8" width="10" height="9" rx="2" fill="var(--danger)" fill-opacity="0.3"/><text x="457" y="1">−1 Leak Bars</text>
      </g>
    </svg>
  `;
}

function renderMistakeNotebook() {
  const allOpen = state.mistakes.filter(m => !m.resolved);
  const resolvedCount = state.mistakes.length - allOpen.length;
  const resPill = document.getElementById('mistakeResolvedPill');
  if (resPill) resPill.textContent = state.mistakes.length ? `${resolvedCount} / ${state.mistakes.length} resolved` : '0 logged';
  const totalForBars = allOpen.length || 1;
  document.getElementById('errorBreakdownBars').innerHTML = ERROR_TYPES.map(type => {
    const count = allOpen.filter(m => m.type === type).length;
    const pct = allOpen.length ? Math.round((count / totalForBars) * 100) : 0;
    return `<div class="err-stat"><div class="err-stat-top"><span>${escapeHTML(errTypeLabel(type))}</span><span style="font-family:'JetBrains Mono',monospace;">${count} (${pct}%)</span></div><div class="err-bar-track"><div class="err-bar-fill" style="width:${pct}%"></div></div></div>`;
  }).join('');

  const mq = (ui.mistakeSearch || '').trim().toLowerCase();
  const filtered = state.mistakes.filter(m => {
    if (ui.mistakeSubject !== 'all' && m.subject !== ui.mistakeSubject) return false;
    if (ui.mistakeStatus === 'open' && m.resolved) return false;
    if (ui.mistakeStatus === 'resolved' && !m.resolved) return false;
    if (mq && !`${m.chapter} ${m.type} ${m.question} ${m.fix}`.toLowerCase().includes(mq)) return false;
    return true;
  });

  const listEl = document.getElementById('mistakesList');
  if (!filtered.length) {
    const hasFilter = state.mistakes.length > 0 && (ui.mistakeSubject !== 'all' || ui.mistakeStatus !== 'all' || !!mq);
    listEl.innerHTML = `<div class="card empty-state span-2"><div>${isHi() ? 'इस फ़िल्टर में कोई गलती दर्ज नहीं है।' : 'No mistakes in this view.'}</div>${hasFilter ? `<button type="button" class="btn btn-secondary btn-sm empty-reset-btn" id="mistakeResetFiltersBtn">${isHi() ? 'फ़िल्टर रीसेट करें' : 'Reset Filters'}</button>` : ''}</div>`;
    document.getElementById('mistakeResetFiltersBtn')?.addEventListener('click', () => {
      ui.mistakeSubject = 'all'; ui.mistakeStatus = 'all'; ui.mistakeSearch = '';
      const s1 = document.getElementById('mistakeSubjectFilter'); if (s1) s1.value = 'all';
      const s2 = document.getElementById('mistakeStatusFilter'); if (s2) s2.value = 'all';
      const s3 = document.getElementById('mistakeSearchInput'); if (s3) s3.value = '';
      renderMistakeNotebook();
    });
    return;
  }

  listEl.innerHTML = filtered.map(m => `
    <article class="mistake-card ${m.resolved ? 'resolved' : ''}">
      <div class="mistake-head">
        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
          <span class="tag ${m.subject}">${subjLabel(m.subject)}</span>
          <span class="pill-muted">${escapeHTML(m.chapter)}</span>
        </div>
        <span class="tag tier1">${escapeHTML(errTypeLabel(m.type))}</span>
      </div>
      <div class="mistake-q">${escapeHTML(m.question)}</div>
      <div class="mistake-fix"><strong>${isHi() ? 'सुधार / नियम' : 'Fix / Solution'}:</strong> ${escapeHTML(m.fix)}</div>
      <div class="mistake-actions">
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="btn btn-secondary btn-sm" data-toggle-mistake="${m.id}">${m.resolved ? (isHi() ? '↺ फिर खोलें' : '↺ Reopen') : (isHi() ? '✓ सुधारा' : '✓ Resolved')}</button>
          <button class="btn btn-secondary btn-sm" data-mistake-to-card="${m.id}" ${m.convertedToCard ? 'disabled' : ''}>${m.convertedToCard ? (isHi() ? 'कार्ड में है' : 'In Deck') : (isHi() ? 'फ्लैशकार्ड बनाएँ' : 'Make Flashcard')}</button>
        </div>
        <button class="btn btn-ghost btn-sm" data-del-mistake="${m.id}">${isHi() ? 'हटाएँ' : 'Delete'}</button>
      </div>
    </article>
  `).join('');
  renderMath(listEl);
}

// ==================== SYLLABUS TRACKER ====================
function renderSyllabus() {
  const sumHost = document.getElementById('sylSummaryStrip');
  if (sumHost) {
    sumHost.innerHTML = ['physics', 'chemistry', 'maths'].map(sub => {
      const st = computeSubjectStats(sub);
      const isAct = ui.sylSubject === sub;
      return `
        <button type="button" class="syl-sum-card ${isAct ? 'active' : ''}" data-syl-sum="${sub}">
          <div class="syl-sum-top">
            <span class="tag ${sub}">${subjLabel(sub)}</span>
            <strong>${st.pct}%</strong>
          </div>
          <div class="syl-sum-track"><div class="syl-sum-fill" style="width:${st.pct}%"></div></div>
          <div class="syl-sum-meta">${st.doneCount} / ${st.totalCount} ${isHi() ? 'अध्याय पूर्ण' : 'chapters done'}</div>
        </button>
      `;
    }).join('');
    sumHost.querySelectorAll('[data-syl-sum]').forEach(b => {
      b.addEventListener('click', () => {
        ui.sylSubject = ui.sylSubject === b.dataset.sylSum ? 'all' : b.dataset.sylSum;
        document.querySelectorAll('#sylSubjectFilter .seg-btn').forEach(seg => seg.classList.toggle('active', seg.dataset.subject === ui.sylSubject));
        renderSyllabus();
      });
    });
  }
  const tbody = document.getElementById('syllabusTbody');
  const q = ui.sylSearch.trim().toLowerCase();
  const today = todayISO();

  const rows = SYLLABUS_DATA.filter(ch => {
    if (ui.sylSubject !== 'all' && ch.subject !== ui.sylSubject) return false;
    if (q && !`${ch.name} ${chName(ch.id)} ${ch.topic}`.toLowerCase().includes(q)) return false;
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
    tbody.innerHTML = `<tr><td colspan="6" class="empty-state"><div>${isHi() ? 'कोई अध्याय नहीं मिला।' : 'No chapters match this filter.'}</div><button type="button" class="btn btn-secondary btn-sm empty-reset-btn" id="sylResetFiltersBtn">${isHi() ? 'फ़िल्टर रीसेट करें' : 'Reset Filters'}</button></td></tr>`;
    document.getElementById('sylResetFiltersBtn')?.addEventListener('click', () => {
      ui.sylSubject = 'all'; ui.sylSmart = 'all'; ui.sylSearch = '';
      document.querySelectorAll('#sylSubjectFilter .seg-btn').forEach(b => b.classList.toggle('active', b.dataset.subject === 'all'));
      const smEl = document.getElementById('sylSmartFilter'); if (smEl) smEl.value = 'all';
      const qEl = document.getElementById('sylSearch'); if (qEl) qEl.value = '';
      renderSyllabus();
    });
    return;
  }

  tbody.innerHTML = rows.map(ch => {
    const cs = getChapterState(ch.id);
    const tierLabel = ch.weight === 1 ? t('tier1', 'Tier 1') : ch.weight === 2 ? t('tier2', 'Tier 2') : t('tier3', 'Tier 3');
    const daysAgo = cs.lastRevised ? daysBetween(cs.lastRevised, today) : null;
    const isStale = daysAgo !== null && daysAgo > 10;

    return `
      <tr>
        <td>
          <span class="chap-name">${escapeHTML(chName(ch.id, ch.name))}</span>
          <span class="chap-sub">
            <span class="tag ${ch.subject}" style="margin-right:4px;">${subjLabel(ch.subject).slice(0,3)}</span>
            ${escapeHTML(chTopic(ch.id, ch.topic))} · ~${ch.avgQs} Qs ·
            <button class="link-btn" style="font-size:11.5px;" onclick="window.__openShortNote('${ch.id}')">${isHi() ? 'शॉर्ट नोट्स' : 'Short Notes'}</button> ·
            <button class="link-btn" style="font-size:11.5px;" onclick="window.__openChapterPyq('${ch.id}', 'latest')">${isHi() ? '100+ PYQ' : '100+ PYQs'}</button> ·
            <button class="link-btn" style="font-size:11.5px;" onclick="window.__openChapterDeck('${ch.id}', false)">${t('navFlashcards', 'Flashcards')}</button>
          </span>
        </td>
        <td data-label="ROI Tier"><span class="tag tier${ch.weight}">${tierLabel}</span></td>
        <td data-label="Status">
          <select class="status-select ${cs.status}" data-syl-status="${ch.id}">
            <option value="not-started" ${cs.status === 'not-started' ? 'selected' : ''}>${t('stNotStarted', 'Not Started')}</option>
            <option value="revising" ${cs.status === 'revising' ? 'selected' : ''}>${t('stRevising', 'Revising')}</option>
            <option value="done" ${cs.status === 'done' ? 'selected' : ''}>${t('stDone', 'Done')}</option>
            <option value="mastered" ${cs.status === 'mastered' ? 'selected' : ''}>${t('stMastered', 'Mastered')}</option>
          </select>
        </td>
        <td data-label="Confidence">
          <div class="conf-pills">
            ${[1, 2, 3, 4, 5].map(n => `<button class="conf-btn ${cs.confidence === n ? 'active' : ''}" data-syl-conf="${ch.id}" data-val="${n}">${n}</button>`).join('')}
          </div>
        </td>
        <td data-label="PYQs">
          <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;">
            <input type="checkbox" data-syl-pyq="${ch.id}" ${cs.pyqDone ? 'checked' : ''} />
            <span style="font-size:12px;color:var(--ink-secondary);">${cs.pyqDone ? t('pyqDone', 'Done') : t('pyqPending', 'Pending')}</span>
          </label>
        </td>
        <td data-label="Last Revised">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${cs.lastRevised
              ? `<span class="${isStale ? 'stale-badge' : ''}" style="font-size:12px;">${daysAgo === 0 ? (isHi() ? 'आज' : 'Today') : `${daysAgo}d`} ${isStale ? '!' : ''}</span>`
              : `<span style="font-size:12px;color:var(--ink-muted);">—</span>`
            }
            <button class="btn btn-secondary btn-sm" data-syl-revise="${ch.id}">${t('reviseBtn', '+ Revise')}</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

// ==================== CHAPTERWISE PYQ QUIZ (100+ / CHAPTER) ====================
function renderPyqView() {
  pushNavHistory();
  const browser = document.getElementById('pyqBrowserView');
  const runner = document.getElementById('pyqRunnerView');
  if (ui.pyqMode === 'browser') {
    browser.hidden = false;
    runner.hidden = true;
    renderPyqBrowser();
  } else {
    browser.hidden = true;
    runner.hidden = false;
    renderPyqRunner();
  }
}

function renderPyqBrowser() {
  pushNavHistory();
  const progEntries = Object.values(state.pyqProgress || {});
  const totSolved = progEntries.length;
  const totCorrect = progEntries.filter(p => p.status === 'correct').length;
  const overallAcc = totSolved ? Math.round((totCorrect / totSolved) * 100) : 0;
  document.getElementById('pyqOverallStats').textContent = isHi()
    ? `${totSolved} हल किए · ${overallAcc}% सटीकता`
    : `${totSolved} solved · ${overallAcc}% accuracy`;

  document.querySelectorAll('#pyqBankModeToggle .seg-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.bank === ui.pyqBank);
  });

  const grid = document.getElementById('pyqChapterGrid');
  const ncertStage = document.getElementById('ncertDrillStage');
  const stmtStage = document.getElementById('statementDrillStage');
  const matchStage = document.getElementById('matchDrillStage');
  const nvtStage = document.getElementById('nvtDrillStage');
  const chainStage = document.getElementById('organicChainStage');
  const pyqToolbar = document.querySelector('#pyqBrowserView .toolbar');
  const bankSub = document.getElementById('pyqBankSubtitle');

  const hideAllSpecial = () => {
    if (ncertStage) ncertStage.hidden = true;
    if (stmtStage) stmtStage.hidden = true;
    if (matchStage) matchStage.hidden = true;
    if (nvtStage) nvtStage.hidden = true;
    if (chainStage) chainStage.hidden = true;
  };

  if (ui.pyqBank === 'ncert') {
    if (grid) grid.hidden = true;
    if (pyqToolbar) pyqToolbar.hidden = true;
    hideAllSpecial();
    if (ncertStage) ncertStage.hidden = false;
    if (bankSub) {
      bankSub.textContent = isHi()
        ? '110 NCERT ऑर्गेनिक अभिकर्मक और इनऑर्गेनिक रंग/अपवाद अभ्यास — तुरंत NCERT व्याख्या सहित।'
        : '110 rapid-fire NCERT Organic Reagent Conversions & Inorganic Colour/Exception Traps with instant NCERT references.';
    }
    renderNcertDrillTrainer();
    return;
  }

  if (ui.pyqBank === 'nvt') {
    if (grid) grid.hidden = true;
    if (pyqToolbar) pyqToolbar.hidden = true;
    hideAllSpecial();
    if (nvtStage) nvtStage.hidden = false;
    if (bankSub) {
      bankSub.textContent = isHi()
        ? '100 NTA सेक्शन-B पूर्णांक (Integer NVT) स्प्रिंट प्रश्न — +4/−1 अंकन और विस्तृत हल सहित।'
        : '100 NTA Section-B Integer-Answer (NVT) Sprint questions (+4/−1 mandatory format) across all 63 chapters.';
    }
    renderNvtDrillTrainer();
    return;
  }

  if (ui.pyqBank === 'statements') {
    if (grid) grid.hidden = true;
    if (pyqToolbar) pyqToolbar.hidden = true;
    hideAllSpecial();
    if (stmtStage) stmtStage.hidden = false;
    if (bankSub) {
      bankSub.textContent = isHi()
        ? '150 NTA नए पैटर्न के कथन I/II और अभिकथन-कारण (Assertion-Reason) प्रश्न — भौतिकी, रसायन और गणित NCERT लाइन-दर-लाइन।'
        : '150 NTA 2024–2026 pattern Statement I/II & Assertion-Reason conceptual traps across Physics, Chemistry & Maths.';
    }
    renderStatementDrillTrainer();
    return;
  }

  if (ui.pyqBank === 'match') {
    if (grid) grid.hidden = true;
    if (pyqToolbar) pyqToolbar.hidden = true;
    hideAllSpecial();
    if (matchStage) matchStage.hidden = false;
    if (bankSub) {
      bankSub.textContent = isHi()
        ? '60 NTA सूची-मिलान (List-I ↔ List-II) प्रश्न — भौतिकी (20), रसायन (20), गणित (20)।'
        : '60 NTA JEE Main 2024–2026 pattern Match-the-List (List-I ↔ List-II) matrix drills across Physics, Chemistry & Maths.';
    }
    renderMatchDrillTrainer();
    return;
  }

  if (ui.pyqBank === 'chains') {
    if (grid) grid.hidden = true;
    if (pyqToolbar) pyqToolbar.hidden = true;
    hideAllSpecial();
    if (chainStage) chainStage.hidden = false;
    if (bankSub) {
      bankSub.textContent = isHi()
        ? '40 बहु-चरणीय ऑर्गेनिक संश्लेषण शृंखलाएँ (A → B → C → D) — हर चरण को NCERT अभिकर्मकों के साथ हल करें।'
        : '40 multi-step NCERT Organic Synthesis Chains (A → B → C → D) — solve each intermediate step interactively.';
    }
    renderOrganicChainTrainer();
    return;
  }

  if (grid) grid.hidden = false;
  if (pyqToolbar) pyqToolbar.hidden = false;
  hideAllSpecial();

  const byChapter = {};
  for (const p of progEntries) {
    if (!byChapter[p.chapterId]) byChapter[p.chapterId] = { solved: 0, correct: 0 };
    byChapter[p.chapterId].solved += 1;
    if (p.status === 'correct') byChapter[p.chapterId].correct += 1;
  }

  const q = ui.pyqSearch.trim().toLowerCase();
  const list = SYLLABUS_DATA.filter(ch => {
    if (ui.pyqSubject !== 'all' && ch.subject !== ui.pyqSubject) return false;
    if (ui.pyqTier !== 'all' && String(ch.weight) !== ui.pyqTier) return false;
    if (!q) return true;
    return `${ch.name} ${chName(ch.id)} ${ch.topic}`.toLowerCase().includes(q);
  });

  if (!list.length) {
    grid.innerHTML = `<div class="card empty-state"><div>${isHi() ? 'कोई अध्याय नहीं मिला।' : 'No chapters match this filter.'}</div><button type="button" class="btn btn-secondary btn-sm empty-reset-btn" id="pyqResetFiltersBtn">${isHi() ? 'फ़िल्टर रीसेट करें' : 'Reset Filters'}</button></div>`;
    document.getElementById('pyqResetFiltersBtn')?.addEventListener('click', () => {
      ui.pyqSubject = 'all'; ui.pyqTier = 'all'; ui.pyqSearch = '';
      document.querySelectorAll('#pyqSubjectFilter .seg-btn').forEach(b => b.classList.toggle('active', b.dataset.subject === 'all'));
      const tEl = document.getElementById('pyqTierFilter'); if (tEl) tEl.value = 'all';
      const qEl = document.getElementById('pyqChapterSearch'); if (qEl) qEl.value = '';
      renderPyqChapterBrowser();
    });
    return;
  }

  if (bankSub) {
    bankSub.textContent = ui.pyqBank === 'verified'
      ? `${REAL_VERIFIED_PYQS.length} verified real NTA JEE Main PYQs across all 63 chapters — exact shift, date & year shown above every question.`
      : `6,600+ chapterwise numerical & conceptual speed drills across all 63 chapters for high-volume practice.`;
  }

  // Count real verified PYQs per chapter when in verified mode
  const realCountByChap = {};
  if (ui.pyqBank === 'verified') {
    for (const rq of REAL_VERIFIED_PYQS) {
      realCountByChap[rq.chapterId] = (realCountByChap[rq.chapterId] || 0) + 1;
    }
  }

  grid.innerHTML = list.map(ch => {
    const st = byChapter[ch.id] || { solved: 0, correct: 0 };
    const acc = st.solved ? Math.round((st.correct / st.solved) * 100) : 0;
    const totalAvail = ui.pyqBank === 'verified' ? (realCountByChap[ch.id] || 0) : 100;
    const pct = totalAvail ? Math.min(100, Math.round((st.solved / totalAvail) * 100)) : 0;
    const tierTxt = ch.weight === 1 ? t('tier1', 'Tier 1') : ch.weight === 2 ? t('tier2', 'Tier 2') : t('tier3', 'Tier 3');
    return `
      <article class="deck-card">
        <div class="deck-card-top">
          <span class="tag ${ch.subject}">${subjLabel(ch.subject)}</span>
          <div style="display:flex;gap:5px;align-items:center;">
            <span class="pill-muted">${ui.pyqBank === 'verified' ? `${totalAvail} NTA PYQs` : '100+ Drills'}</span>
            <span class="tag tier${ch.weight}">${tierTxt}</span>
          </div>
        </div>
        <div class="deck-card-title">${escapeHTML(chName(ch.id, ch.name))}</div>
        <div class="deck-card-stats">
          <span>${ui.pyqBank === 'verified' ? 'Exact Shift · Date · Year' : 'Speed Practice Set'}</span>
          <span>·</span>
          <span style="color:var(--ink);font-weight:700;">${st.solved} ${isHi() ? 'हल' : 'solved'}</span>
          ${st.solved ? `<span>·</span><span>${acc}% ${isHi() ? 'सही' : 'acc'}</span>` : ''}
        </div>
        <div class="deck-mini-bar"><div class="deck-mini-fill" style="width:${pct}%"></div></div>
        <div class="pyq-deck-actions">
          <button class="btn btn-primary btn-sm" data-pyq-open="${ch.id}" data-pyq-filter="all">${ui.pyqBank === 'verified' ? 'Practice Real PYQs' : 'Latest 2026–25'}</button>
          <button class="btn btn-secondary btn-sm" data-pyq-open="${ch.id}" data-pyq-filter="unsolved">Unsolved</button>
        </div>
        <button class="btn btn-ghost btn-sm" style="width:100%;" data-pyq-cbt="${ch.id}">
          ${t('pyqTimedBtn', 'Timed Chapter CBT (Auto-Analyzed)')}
        </button>
      </article>
    `;
  }).join('');
}

async function openNcertDrills(track = 'organic') {
  ui.pyqMode = 'browser';
  ui.pyqBank = 'ncert';
  ui.ncertTrack = track;
  ui.ncertCategory = 'all';
  ui.ncertOnlyWrong = false;
  ui.ncertIndex = 0;
  ui.ncertSelected = null;
  switchView('pyq');
}

async function renderNcertDrillTrainer() {
  const stage = document.getElementById('ncertDrillStage');
  if (!stage) return;
  if (!_loaded.ncertDrills) {
    renderLoadingBox(stage, 'Loading NCERT Organic Reagent & Inorganic Trap Drills…');
    await ensureNcertDrills();
  }
  const poolBase = ui.ncertTrack === 'organic'
    ? NCERT_ORGANIC_DRILLS
    : ui.ncertTrack === 'inorganic'
      ? NCERT_INORGANIC_DRILLS
      : [...NCERT_ORGANIC_DRILLS, ...NCERT_INORGANIC_DRILLS];

  if (!poolBase.length) {
    stage.innerHTML = `<div class="card empty-state">NCERT Drills module is still loading — please refresh in a moment.</div>`;
    return;
  }

  const prog = state.ncertDrillProgress || {};
  const cats = [...new Set(poolBase.map(d => d.category))];
  const filtered = poolBase.filter(d => {
    if (ui.ncertCategory !== 'all' && d.category !== ui.ncertCategory) return false;
    if (ui.ncertOnlyWrong && prog[d.id] === 'correct') return false;
    return true;
  });

  if (ui.ncertIndex >= filtered.length) ui.ncertIndex = Math.max(0, filtered.length - 1);
  const item = filtered[ui.ncertIndex];
  const mastered = poolBase.filter(d => prog[d.id] === 'correct').length;
  const wrongCnt = poolBase.filter(d => prog[d.id] === 'wrong').length;
  const letters = ['A', 'B', 'C', 'D'];

  const topBar = `
    <div class="ncert-drill-bar">
      <div class="segmented" id="ncertTrackTabs">
        <button class="seg-btn ${ui.ncertTrack === 'organic' ? 'active' : ''}" data-ntrk="organic">Organic Reagents (${NCERT_ORGANIC_DRILLS.length})</button>
        <button class="seg-btn ${ui.ncertTrack === 'inorganic' ? 'active' : ''}" data-ntrk="inorganic">Inorganic Traps (${NCERT_INORGANIC_DRILLS.length})</button>
        <button class="seg-btn ${ui.ncertTrack === 'mixed' ? 'active' : ''}" data-ntrk="mixed">Mixed (${NCERT_ORGANIC_DRILLS.length + NCERT_INORGANIC_DRILLS.length})</button>
      </div>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
        <select id="ncertCatSelect" class="select-input">
          <option value="all">All Topics (${poolBase.length})</option>
          ${cats.map(c => `<option value="${escapeHTML(c)}" ${ui.ncertCategory === c ? 'selected' : ''}>${escapeHTML(c)}</option>`).join('')}
        </select>
        <button class="btn btn-secondary btn-sm ${ui.ncertOnlyWrong ? 'active' : ''}" id="ncertUnmasteredBtn" type="button">
          ${ui.ncertOnlyWrong ? 'Showing: Unmastered' : 'Filter: Unmastered'}
        </button>
        <button class="btn btn-ghost btn-sm" id="ncertShuffleBtn" type="button">⇄ Shuffle</button>
        <span class="fc-stats">${mastered}/${poolBase.length} mastered · Streak ${ui.ncertStreak}${wrongCnt ? ` · ${wrongCnt} retry` : ''}</span>
      </div>
    </div>
  `;

  if (!item) {
    stage.innerHTML = `<div class="ncert-drill-shell">${topBar}<div class="card empty-state" style="padding:36px 20px;">All drills in this filter are mastered! Switch filter or shuffle to review again.</div></div>`;
    wireNcertDrillControls(filtered);
    return;
  }

  const picked = ui.ncertSelected;
  const revealed = picked !== null;
  const isRight = revealed && picked === item.answer;

  stage.innerHTML = `
    <div class="ncert-drill-shell">
      ${topBar}
      <div class="ncert-drill-card">
        <div class="ncert-drill-meta">
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span class="tag ${item.id.startsWith('org-') ? 'chemistry' : 'physics'}">${escapeHTML(item.category)}</span>
            <span class="pill-muted">${escapeHTML(chName(item.chapterId))}</span>
            ${prog[item.id] === 'correct' ? `<span class="tag tier1">✓ Mastered</span>` : prog[item.id] === 'wrong' ? `<span class="tag" style="color:var(--danger);border-color:var(--danger);">Needs Retry</span>` : ''}
          </div>
          <span class="pill-muted" style="font-family:'JetBrains Mono',monospace;">Drill ${ui.ncertIndex + 1} / ${filtered.length}</span>
        </div>

        <div class="ncert-drill-prompt">${escapeHTML(item.prompt)}</div>
        <div class="ncert-reaction-box">${escapeHTML(item.reaction)}</div>

        <div class="ncert-opt-grid">
          ${item.options.map((opt, idx) => {
            let cls = '';
            if (revealed) {
              if (idx === item.answer) cls = 'correct';
              else if (idx === picked) cls = 'wrong';
            }
            return `
              <button type="button" class="ncert-opt-btn ${cls}" data-ncert-opt="${idx}" ${revealed ? 'disabled' : ''}>
                <span class="ncert-opt-badge">${letters[idx]}</span>
                <span>${escapeHTML(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${revealed ? `
          <div class="ncert-note-box">
            <strong>${isRight ? '✓ Correct!' : `✕ Correct answer: (${letters[item.answer]})`}</strong><br/>
            ${escapeHTML(item.ncertNote)}
          </div>
        ` : ''}

        <div class="ncert-drill-foot">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-secondary btn-sm" id="ncertPrevBtn" type="button" ${ui.ncertIndex <= 0 ? 'disabled' : ''}>← Prev</button>
            <button class="btn btn-primary btn-sm" id="ncertNextBtn" type="button">Next Drill →</button>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-ghost btn-sm" onclick="window.__openShortNote('${item.chapterId}')">Open Chapter Notes →</button>
          </div>
        </div>
      </div>
    </div>
  `;

  renderMath(stage);
  wireNcertDrillControls(filtered, item);
}

function wireNcertDrillControls(filtered, currentItem = null) {
  const stage = document.getElementById('ncertDrillStage');
  if (!stage) return;
  stage.querySelectorAll('#ncertTrackTabs .seg-btn').forEach(b => {
    b.addEventListener('click', () => {
      ui.ncertTrack = b.dataset.ntrk;
      ui.ncertCategory = 'all';
      ui.ncertIndex = 0;
      ui.ncertSelected = null;
      renderNcertDrillTrainer();
    });
  });
  document.getElementById('ncertCatSelect')?.addEventListener('change', (e) => {
    ui.ncertCategory = e.target.value;
    ui.ncertIndex = 0;
    ui.ncertSelected = null;
    renderNcertDrillTrainer();
  });
  document.getElementById('ncertUnmasteredBtn')?.addEventListener('click', () => {
    ui.ncertOnlyWrong = !ui.ncertOnlyWrong;
    ui.ncertIndex = 0;
    ui.ncertSelected = null;
    renderNcertDrillTrainer();
  });
  document.getElementById('ncertShuffleBtn')?.addEventListener('click', () => {
    ui.ncertIndex = filtered.length ? Math.floor(Math.random() * filtered.length) : 0;
    ui.ncertSelected = null;
    renderNcertDrillTrainer();
  });
  stage.querySelectorAll('[data-ncert-opt]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!currentItem || ui.ncertSelected !== null) return;
      const choice = Number(btn.dataset.ncertOpt);
      ui.ncertSelected = choice;
      const ok = choice === currentItem.answer;
      if (!state.ncertDrillProgress || typeof state.ncertDrillProgress !== 'object') state.ncertDrillProgress = {};
      if (!state.statementProgress || typeof state.statementProgress !== 'object') state.statementProgress = {};
      state.ncertDrillProgress[currentItem.id] = ok ? 'correct' : 'wrong';
      ui.ncertStreak = ok ? ui.ncertStreak + 1 : 0;
      logStudyActivity({ mins: 1, pyqs: 1, subject: 'chemistry' });
      saveState();
      renderNcertDrillTrainer();
    });
  });
  document.getElementById('ncertPrevBtn')?.addEventListener('click', () => {
    if (ui.ncertIndex > 0) { ui.ncertIndex--; ui.ncertSelected = null; renderNcertDrillTrainer(); }
  });
  document.getElementById('ncertNextBtn')?.addEventListener('click', () => {
    if (!filtered.length) return;
    ui.ncertIndex = (ui.ncertIndex + 1) % filtered.length;
    ui.ncertSelected = null;
    renderNcertDrillTrainer();
  });
}

async function openStatementDrills(subject = 'all') {
  ui.pyqMode = 'browser';
  ui.pyqBank = 'statements';
  ui.stmtSubject = subject;
  ui.stmtFormat = 'all';
  ui.stmtOnlyUnmastered = false;
  ui.stmtIndex = 0;
  ui.stmtSelected = null;
  switchView('pyq');
}

async function renderStatementDrillTrainer() {
  const stage = document.getElementById('statementDrillStage');
  if (!stage) return;
  if (!_loaded.statementDrills) {
    renderLoadingBox(stage, 'Loading 150 NTA Statement I/II & Assertion-Reason Drills…');
    await ensureStatementDrills();
  }
  if (!STATEMENT_DRILLS.length) {
    stage.innerHTML = `<div class="card empty-state">Statement I/II &amp; Assertion-Reason bank is loading — please refresh shortly.</div>`;
    return;
  }

  const prog = state.statementProgress || {};
  const filtered = STATEMENT_DRILLS.filter(d => {
    if (ui.stmtSubject !== 'all' && d.subject !== ui.stmtSubject) return false;
    if (ui.stmtFormat !== 'all' && d.format !== ui.stmtFormat) return false;
    if (ui.stmtOnlyUnmastered && prog[d.id] === 'correct') return false;
    return true;
  });

  if (ui.stmtIndex >= filtered.length) ui.stmtIndex = Math.max(0, filtered.length - 1);
  const item = filtered[ui.stmtIndex];
  const mastered = STATEMENT_DRILLS.filter(d => prog[d.id] === 'correct').length;
  const wrongCnt = STATEMENT_DRILLS.filter(d => prog[d.id] === 'wrong').length;
  const letters = ['A', 'B', 'C', 'D'];

  const topBar = `
    <div class="ncert-drill-bar">
      <div class="segmented" id="stmtSubjTabs">
        <button class="seg-btn ${ui.stmtSubject === 'all' ? 'active' : ''}" data-ssubj="all">${t('all', 'All')} (${STATEMENT_DRILLS.length})</button>
        <button class="seg-btn ${ui.stmtSubject === 'physics' ? 'active' : ''}" data-ssubj="physics">${subjLabel('physics')}</button>
        <button class="seg-btn ${ui.stmtSubject === 'chemistry' ? 'active' : ''}" data-ssubj="chemistry">${subjLabel('chemistry')}</button>
        <button class="seg-btn ${ui.stmtSubject === 'maths' ? 'active' : ''}" data-ssubj="maths">${subjLabel('maths')}</button>
      </div>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
        <select id="stmtFormatSelect" class="select-input">
          <option value="all" ${ui.stmtFormat === 'all' ? 'selected' : ''}>All Formats</option>
          <option value="statement" ${ui.stmtFormat === 'statement' ? 'selected' : ''}>Statement I &amp; II</option>
          <option value="assertion-reason" ${ui.stmtFormat === 'assertion-reason' ? 'selected' : ''}>Assertion &amp; Reason</option>
        </select>
        <button class="btn btn-secondary btn-sm ${ui.stmtOnlyUnmastered ? 'active' : ''}" id="stmtUnmasteredBtn" type="button">
          ${ui.stmtOnlyUnmastered ? 'Showing: Unmastered' : 'Filter: Unmastered'}
        </button>
        <button class="btn btn-ghost btn-sm" id="stmtShuffleBtn" type="button">⇄ Shuffle</button>
        <span class="fc-stats">${mastered}/${STATEMENT_DRILLS.length} mastered · Streak ${ui.stmtStreak}${wrongCnt ? ` · ${wrongCnt} retry` : ''}</span>
      </div>
    </div>
  `;

  if (!item) {
    stage.innerHTML = `<div class="ncert-drill-shell">${topBar}<div class="card empty-state" style="padding:36px 20px;">All questions in this filter are mastered! Switch filter or shuffle to revise again.</div></div>`;
    wireStmtControls(filtered);
    return;
  }

  const picked = ui.stmtSelected;
  const revealed = picked !== null;
  const isRight = revealed && picked === item.answer;
  const isAR = item.format === 'assertion-reason';

  stage.innerHTML = `
    <div class="ncert-drill-shell">
      ${topBar}
      <div class="ncert-drill-card">
        <div class="ncert-drill-meta">
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span class="tag ${item.subject}">${subjLabel(item.subject)}</span>
            <span class="tag tier1">${isAR ? 'Assertion & Reason' : 'Statement I & II'}</span>
            <span class="pill-muted">${escapeHTML(chName(item.chapterId))}</span>
            ${prog[item.id] === 'correct' ? `<span class="tag tier1">✓ Mastered</span>` : prog[item.id] === 'wrong' ? `<span class="tag" style="color:var(--danger);border-color:var(--danger);">Needs Retry</span>` : ''}
          </div>
          <span class="pill-muted" style="font-family:'JetBrains Mono',monospace;">Q ${ui.stmtIndex + 1} / ${filtered.length}</span>
        </div>

        <div class="stmt-pair">
          <div class="stmt-box">
            <span class="stmt-label">${isAR ? 'Assertion (A)' : 'Statement I'}</span>
            <div class="stmt-text">${renderRichText(item.statement1)}</div>
          </div>
          <div class="stmt-box">
            <span class="stmt-label">${isAR ? 'Reason (R)' : 'Statement II'}</span>
            <div class="stmt-text">${renderRichText(item.statement2)}</div>
          </div>
        </div>

        <div class="ncert-opt-grid">
          ${item.options.map((opt, idx) => {
            let cls = '';
            if (revealed) {
              if (idx === item.answer) cls = 'correct';
              else if (idx === picked) cls = 'wrong';
            }
            return `
              <button type="button" class="ncert-opt-btn ${cls}" data-stmt-opt="${idx}" ${revealed ? 'disabled' : ''}>
                <span class="ncert-opt-badge">${letters[idx]}</span>
                <span>${escapeHTML(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${revealed ? `
          <div class="ncert-note-box">
            <strong>${isRight ? (isHi() ? '✓ बिल्कुल सही (+4)' : '✓ Correct (+4)') : `${isHi() ? '✕ सही उत्तर' : '✕ Correct answer'}: (${letters[item.answer]})`}</strong><br/>
            ${renderRichText(item.ncertNote)}
          </div>
        ` : ''}

        <div class="ncert-drill-foot">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-secondary btn-sm" id="stmtPrevBtn" type="button" ${ui.stmtIndex <= 0 ? 'disabled' : ''}>← Prev</button>
            <button class="btn btn-primary btn-sm" id="stmtNextBtn" type="button">Next Question →</button>
          </div>
          <button class="btn btn-ghost btn-sm" onclick="window.__openShortNote('${item.chapterId}')">${isHi() ? 'अध्याय नोट्स खोलें →' : 'Open Chapter Notes →'}</button>
        </div>
      </div>
    </div>
  `;

  renderMath(stage);
  wireStmtControls(filtered, item);
}

function wireStmtControls(filtered, currentItem = null) {
  const stage = document.getElementById('statementDrillStage');
  if (!stage) return;
  stage.querySelectorAll('#stmtSubjTabs .seg-btn').forEach(b => {
    b.addEventListener('click', () => {
      ui.stmtSubject = b.dataset.ssubj;
      ui.stmtIndex = 0;
      ui.stmtSelected = null;
      renderStatementDrillTrainer();
    });
  });
  document.getElementById('stmtFormatSelect')?.addEventListener('change', (e) => {
    ui.stmtFormat = e.target.value;
    ui.stmtIndex = 0;
    ui.stmtSelected = null;
    renderStatementDrillTrainer();
  });
  document.getElementById('stmtUnmasteredBtn')?.addEventListener('click', () => {
    ui.stmtOnlyUnmastered = !ui.stmtOnlyUnmastered;
    ui.stmtIndex = 0;
    ui.stmtSelected = null;
    renderStatementDrillTrainer();
  });
  document.getElementById('stmtShuffleBtn')?.addEventListener('click', () => {
    ui.stmtIndex = filtered.length ? Math.floor(Math.random() * filtered.length) : 0;
    ui.stmtSelected = null;
    renderStatementDrillTrainer();
  });
  stage.querySelectorAll('[data-stmt-opt]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!currentItem || ui.stmtSelected !== null) return;
      const choice = Number(btn.dataset.stmtOpt);
      ui.stmtSelected = choice;
      const ok = choice === currentItem.answer;
      if (!state.statementProgress || typeof state.statementProgress !== 'object') state.statementProgress = {};
      state.statementProgress[currentItem.id] = ok ? 'correct' : 'wrong';
      ui.stmtStreak = ok ? ui.stmtStreak + 1 : 0;
      logStudyActivity({ mins: 1, pyqs: 1, subject: currentItem.subject });
      saveState();
      renderStatementDrillTrainer();
    });
  });
  document.getElementById('stmtPrevBtn')?.addEventListener('click', () => {
    if (ui.stmtIndex > 0) { ui.stmtIndex--; ui.stmtSelected = null; renderStatementDrillTrainer(); }
  });
  document.getElementById('stmtNextBtn')?.addEventListener('click', () => {
    if (!filtered.length) return;
    ui.stmtIndex = (ui.stmtIndex + 1) % filtered.length;
    ui.stmtSelected = null;
    renderStatementDrillTrainer();
  });
}

async function renderMatchDrillTrainer() {
  const stage = document.getElementById('matchDrillStage');
  if (!stage) return;
  if (!_loaded.matchDrills) {
    renderLoadingBox(stage, 'Loading 60 NTA Match-the-List Drills…');
    await ensureMatchDrills();
  }
  if (!MATCH_DRILLS.length) {
    stage.innerHTML = `<div class="card empty-state">Match-the-List drill bank is still loading — please try again shortly.</div>`;
    return;
  }

  const prog = state.matchProgress || {};
  const filtered = MATCH_DRILLS.filter(d => {
    if (ui.matchSubject !== 'all' && d.subject !== ui.matchSubject) return false;
    if (ui.matchOnlyUnmastered && prog[d.id] === 'correct') return false;
    return true;
  });
  if (ui.matchIndex >= filtered.length) ui.matchIndex = Math.max(0, filtered.length - 1);
  const item = filtered[ui.matchIndex];
  const mastered = MATCH_DRILLS.filter(d => prog[d.id] === 'correct').length;
  const letters = ['A', 'B', 'C', 'D'];

  const topBar = `
    <div class="ncert-drill-bar">
      <div class="segmented" id="matchSubjTabs">
        <button class="seg-btn ${ui.matchSubject === 'all' ? 'active' : ''}" data-msubj="all">${t('all', 'All')} (${MATCH_DRILLS.length})</button>
        <button class="seg-btn ${ui.matchSubject === 'physics' ? 'active' : ''}" data-msubj="physics">${subjLabel('physics')}</button>
        <button class="seg-btn ${ui.matchSubject === 'chemistry' ? 'active' : ''}" data-msubj="chemistry">${subjLabel('chemistry')}</button>
        <button class="seg-btn ${ui.matchSubject === 'maths' ? 'active' : ''}" data-msubj="maths">${subjLabel('maths')}</button>
      </div>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
        <button class="btn btn-secondary btn-sm ${ui.matchOnlyUnmastered ? 'active' : ''}" id="matchUnmasteredBtn" type="button">
          ${ui.matchOnlyUnmastered ? 'Showing: Unmastered' : 'Filter: Unmastered'}
        </button>
        <button class="btn btn-ghost btn-sm" id="matchShuffleBtn" type="button">⇄ Shuffle</button>
        <span class="fc-stats">${mastered}/${MATCH_DRILLS.length} mastered · Streak ${ui.matchStreak}</span>
      </div>
    </div>
  `;

  if (!item) {
    stage.innerHTML = `<div class="ncert-drill-shell">${topBar}<div class="card empty-state" style="padding:36px 20px;">All Match-the-List questions in this filter are mastered!</div></div>`;
    wireMatchControls(filtered);
    return;
  }

  const picked = ui.matchSelected;
  const revealed = picked !== null;
  const isRight = revealed && picked === item.answer;

  stage.innerHTML = `
    <div class="ncert-drill-shell">
      ${topBar}
      <div class="ncert-drill-card">
        <div class="ncert-drill-meta">
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span class="tag ${item.subject}">${subjLabel(item.subject)}</span>
            <span class="tag tier1">Match List-I ↔ List-II</span>
            <span class="pill-muted">${escapeHTML(chName(item.chapterId))}</span>
            ${prog[item.id] === 'correct' ? `<span class="tag tier1">✓ Mastered</span>` : ''}
          </div>
          <span class="pill-muted" style="font-family:'JetBrains Mono',monospace;">Q ${ui.matchIndex + 1} / ${filtered.length}</span>
        </div>

        <div class="ncert-drill-prompt">${escapeHTML(item.title)}</div>

        <div class="match-table-wrap">
          <table class="match-table">
            <thead>
              <tr>
                <th>${escapeHTML(item.list1Header || 'List-I')}</th>
                <th>${escapeHTML(item.list2Header || 'List-II')}</th>
              </tr>
            </thead>
            <tbody>
              ${[0, 1, 2, 3].map(r => `
                <tr>
                  <td><span class="match-key-badge">${escapeHTML(item.list1[r]?.key || '')}</span>${escapeHTML(item.list1[r]?.text || '')}</td>
                  <td><span class="match-key-badge">${escapeHTML(item.list2[r]?.key || '')}</span>${escapeHTML(item.list2[r]?.text || '')}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <div class="ncert-opt-grid">
          ${item.options.map((opt, idx) => {
            let cls = '';
            if (revealed) {
              if (idx === item.answer) cls = 'correct';
              else if (idx === picked) cls = 'wrong';
            }
            return `
              <button type="button" class="ncert-opt-btn ${cls}" data-match-opt="${idx}" ${revealed ? 'disabled' : ''}>
                <span class="ncert-opt-badge">${letters[idx]}</span>
                <span style="font-family:'JetBrains Mono',monospace;font-size:13px;">${escapeHTML(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${revealed ? `
          <div class="ncert-note-box">
            <strong>${isRight ? '✓ Correct (+4)' : `✕ Correct code: (${letters[item.answer]}) ${escapeHTML(item.options[item.answer])}`}</strong><br/>
            ${escapeHTML(item.explanation)}
          </div>
        ` : ''}

        <div class="ncert-drill-foot">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-secondary btn-sm" id="matchPrevBtn" type="button" ${ui.matchIndex <= 0 ? 'disabled' : ''}>← Prev</button>
            <button class="btn btn-primary btn-sm" id="matchNextBtn" type="button">Next Match →</button>
          </div>
          <button class="btn btn-ghost btn-sm" onclick="window.__openShortNote('${item.chapterId}')">Open Chapter Notes →</button>
        </div>
      </div>
    </div>
  `;

  renderMath(stage);
  wireMatchControls(filtered, item);
}

function wireMatchControls(filtered, currentItem = null) {
  const stage = document.getElementById('matchDrillStage');
  if (!stage) return;
  stage.querySelectorAll('#matchSubjTabs .seg-btn').forEach(b => {
    b.addEventListener('click', () => {
      ui.matchSubject = b.dataset.msubj;
      ui.matchIndex = 0; ui.matchSelected = null;
      renderMatchDrillTrainer();
    });
  });
  document.getElementById('matchUnmasteredBtn')?.addEventListener('click', () => {
    ui.matchOnlyUnmastered = !ui.matchOnlyUnmastered;
    ui.matchIndex = 0; ui.matchSelected = null;
    renderMatchDrillTrainer();
  });
  document.getElementById('matchShuffleBtn')?.addEventListener('click', () => {
    ui.matchIndex = filtered.length ? Math.floor(Math.random() * filtered.length) : 0;
    ui.matchSelected = null;
    renderMatchDrillTrainer();
  });
  stage.querySelectorAll('[data-match-opt]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!currentItem || ui.matchSelected !== null) return;
      const choice = Number(btn.dataset.matchOpt);
      ui.matchSelected = choice;
      const ok = choice === currentItem.answer;
      if (!state.matchProgress || typeof state.matchProgress !== 'object') state.matchProgress = {};
      state.matchProgress[currentItem.id] = ok ? 'correct' : 'wrong';
      ui.matchStreak = ok ? ui.matchStreak + 1 : 0;
      logStudyActivity({ mins: 1, pyqs: 1, subject: currentItem.subject });
      saveState();
      renderMatchDrillTrainer();
    });
  });
  document.getElementById('matchPrevBtn')?.addEventListener('click', () => {
    if (ui.matchIndex > 0) { ui.matchIndex--; ui.matchSelected = null; renderMatchDrillTrainer(); }
  });
  document.getElementById('matchNextBtn')?.addEventListener('click', () => {
    if (!filtered.length) return;
    ui.matchIndex = (ui.matchIndex + 1) % filtered.length;
    ui.matchSelected = null;
    renderMatchDrillTrainer();
  });
}

async function renderNvtDrillTrainer() {
  const stage = document.getElementById('nvtDrillStage');
  if (!stage) return;
  if (!_loaded.nvtDrills) {
    renderLoadingBox(stage, isHi() ? '100 NTA पूर्णांक (NVT) प्रश्न लोड हो रहे हैं…' : 'Loading 100 NTA Section-B Integer (NVT) Sprint Drills…');
    await ensureNvtDrills();
  }
  if (!NVT_DRILLS.length) {
    stage.innerHTML = `<div class="card empty-state">Section-B Integer Sprint bank is still loading — try again in a moment.</div>`;
    return;
  }

  const prog = state.nvtProgress || {};
  const filtered = NVT_DRILLS.filter(d => {
    if (ui.nvtSubject !== 'all' && d.subject !== ui.nvtSubject) return false;
    if (ui.nvtDiff !== 'all' && d.diff !== ui.nvtDiff) return false;
    if (ui.nvtOnlyUnmastered && prog[d.id] === 'correct') return false;
    return true;
  });
  if (ui.nvtIndex >= filtered.length) ui.nvtIndex = Math.max(0, filtered.length - 1);
  const item = filtered[ui.nvtIndex];
  const mastered = NVT_DRILLS.filter(d => prog[d.id] === 'correct').length;

  const topBar = `
    <div class="ncert-drill-bar">
      <div class="segmented" id="nvtSubjTabs">
        <button class="seg-btn ${ui.nvtSubject === 'all' ? 'active' : ''}" data-nvtsubj="all">${t('all', 'All')} (${NVT_DRILLS.length})</button>
        <button class="seg-btn ${ui.nvtSubject === 'physics' ? 'active' : ''}" data-nvtsubj="physics">${subjLabel('physics')}</button>
        <button class="seg-btn ${ui.nvtSubject === 'chemistry' ? 'active' : ''}" data-nvtsubj="chemistry">${subjLabel('chemistry')}</button>
        <button class="seg-btn ${ui.nvtSubject === 'maths' ? 'active' : ''}" data-nvtsubj="maths">${subjLabel('maths')}</button>
      </div>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
        <select id="nvtDiffSel" class="select-input">
          <option value="all" ${ui.nvtDiff === 'all' ? 'selected' : ''}>All Difficulty</option>
          <option value="Easy" ${ui.nvtDiff === 'Easy' ? 'selected' : ''}>Easy</option>
          <option value="Moderate" ${ui.nvtDiff === 'Moderate' ? 'selected' : ''}>Moderate</option>
          <option value="Hard" ${ui.nvtDiff === 'Hard' ? 'selected' : ''}>Hard</option>
        </select>
        <button class="btn btn-secondary btn-sm ${ui.nvtOnlyUnmastered ? 'active' : ''}" id="nvtUnmasteredBtn" type="button">
          ${ui.nvtOnlyUnmastered ? 'Showing: Unmastered' : 'Filter: Unmastered'}
        </button>
        <button class="btn btn-secondary btn-sm" id="nvtRoughBtn" type="button" title="Toggle Rough Sheet (R)">${isHi() ? 'रफ़ शीट (R)' : 'Rough Sheet (R)'}</button>
        <button class="btn btn-ghost btn-sm" id="nvtShuffleBtn" type="button">⇄ Shuffle</button>
        <span class="fc-stats">${mastered}/${NVT_DRILLS.length} · Streak ${ui.nvtStreak}</span>
      </div>
    </div>
  `;

  if (!item) {
    stage.innerHTML = `<div class="ncert-drill-shell">${topBar}<div class="card empty-state" style="padding:36px 20px;">All Section-B Integer questions in this filter are mastered!</div></div>`;
    wireNvtControls(filtered);
    return;
  }

  const checked = ui.nvtChecked;
  const isRight = checked && String(ui.nvtLastVal).trim() === String(item.answer).trim();

  stage.innerHTML = `
    <div class="ncert-drill-shell">
      ${topBar}
      <div class="ncert-drill-card">
        <div class="ncert-drill-meta">
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span class="tag ${item.subject}">${subjLabel(item.subject)}</span>
            <span class="tag tier1">Section B · Integer (+4/−1)</span>
            <span class="pill-muted">${escapeHTML(chName(item.chapterId))}</span>
            <span class="pill-muted">${escapeHTML(item.diff || 'Moderate')}</span>
            ${prog[item.id] === 'correct' ? `<span class="tag tier1">✓ Mastered</span>` : ''}
          </div>
          <span class="pill-muted" style="font-family:'JetBrains Mono',monospace;">NVT ${ui.nvtIndex + 1} / ${filtered.length}</span>
        </div>

        <div class="ncert-drill-prompt" style="font-size:16px;line-height:1.65;">${renderRichText(item.question)}</div>

        <div class="nvt-input-row">
          <input type="text" inputmode="numeric" id="nvtAnsInput" class="nvt-num-box" value="${escapeHTML(ui.nvtLastVal)}" placeholder="Integer" ${checked ? 'disabled' : ''} autocomplete="off" />
          ${!checked
            ? `<button type="button" class="btn btn-primary" id="nvtCheckBtn">${isHi() ? 'उत्तर जाँचें (Enter)' : 'Check Answer (Enter)'}</button>`
            : `<button type="button" class="btn btn-secondary" id="nvtRetryBtn">${isHi() ? 'पुनः प्रयास' : 'Try Again'}</button>`
          }
        </div>
        ${!checked ? `
          <div class="nvt-keypad" id="nvtKeypad">
            ${['1','2','3','4','5','6','7','8','9','0','-','⌫'].map(k => `<button type="button" class="nvt-key" data-nkey="${k}">${k}</button>`).join('')}
          </div>
        ` : ''}

        ${checked ? `
          <div class="ncert-note-box">
            <strong>${isRight ? (isHi() ? '✓ बिल्कुल सही (+4)!' : '✓ Exact Integer Match (+4)!') : `${isHi() ? '✕ सही पूर्णांक उत्तर' : '✕ Correct Integer'}: ${escapeHTML(String(item.answer))}`}</strong><br/>
            ${renderRichText(item.solution)}
          </div>
        ` : ''}

        <div class="ncert-drill-foot">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-secondary btn-sm" id="nvtPrevBtn" type="button" ${ui.nvtIndex <= 0 ? 'disabled' : ''}>← Prev</button>
            <button class="btn btn-primary btn-sm" id="nvtNextBtn" type="button">Next Integer Q →</button>
          </div>
          <button class="btn btn-ghost btn-sm" onclick="window.__openShortNote('${item.chapterId}')">${isHi() ? 'अध्याय नोट्स →' : 'Open Chapter Notes →'}</button>
        </div>
      </div>
    </div>
  `;

  renderMath(stage);
  wireNvtControls(filtered, item);
  if (!checked) document.getElementById('nvtAnsInput')?.focus();
}

function wireNvtControls(filtered, currentItem = null) {
  const stage = document.getElementById('nvtDrillStage');
  if (!stage) return;
  stage.querySelectorAll('#nvtSubjTabs .seg-btn').forEach(b => {
    b.addEventListener('click', () => {
      ui.nvtSubject = b.dataset.nvtsubj;
      ui.nvtIndex = 0; ui.nvtChecked = false; ui.nvtLastVal = '';
      renderNvtDrillTrainer();
    });
  });
  document.getElementById('nvtDiffSel')?.addEventListener('change', (e) => {
    ui.nvtDiff = e.target.value;
    ui.nvtIndex = 0; ui.nvtChecked = false; ui.nvtLastVal = '';
    renderNvtDrillTrainer();
  });
  document.getElementById('nvtUnmasteredBtn')?.addEventListener('click', () => {
    ui.nvtOnlyUnmastered = !ui.nvtOnlyUnmastered;
    ui.nvtIndex = 0; ui.nvtChecked = false; ui.nvtLastVal = '';
    renderNvtDrillTrainer();
  });
  document.getElementById('nvtRoughBtn')?.addEventListener('click', toggleRoughSheet);
  document.getElementById('nvtShuffleBtn')?.addEventListener('click', () => {
    ui.nvtIndex = filtered.length ? Math.floor(Math.random() * filtered.length) : 0;
    ui.nvtChecked = false; ui.nvtLastVal = '';
    renderNvtDrillTrainer();
  });
  const inp = document.getElementById('nvtAnsInput');
  const submitNvt = () => {
    if (!currentItem || !inp) return;
    const raw = inp.value.trim();
    if (raw === '') { showToast('Type an integer answer first.'); return; }
    ui.nvtLastVal = raw;
    ui.nvtChecked = true;
    const ok = raw === String(currentItem.answer).trim() || (Number.isFinite(Number(raw)) && Number(raw) === Number(currentItem.answer));
    if (!state.nvtProgress || typeof state.nvtProgress !== 'object') state.nvtProgress = {};
    state.nvtProgress[currentItem.id] = ok ? 'correct' : 'wrong';
    ui.nvtStreak = ok ? ui.nvtStreak + 1 : 0;
    logStudyActivity({ mins: 2, pyqs: 1, subject: currentItem.subject });
    saveState();
    renderNvtDrillTrainer();
  };
  document.getElementById('nvtCheckBtn')?.addEventListener('click', submitNvt);
  inp?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); submitNvt(); } });
  document.getElementById('nvtKeypad')?.addEventListener('click', (e) => {
    const k = e.target.closest('[data-nkey]')?.dataset.nkey;
    if (!k || !inp) return;
    if (k === '⌫') inp.value = inp.value.slice(0, -1);
    else if (k === '-') inp.value = inp.value.startsWith('-') ? inp.value.slice(1) : '-' + inp.value;
    else inp.value += k;
    inp.focus();
  });
  document.getElementById('nvtRetryBtn')?.addEventListener('click', () => {
    ui.nvtChecked = false; ui.nvtLastVal = '';
    renderNvtDrillTrainer();
  });
  document.getElementById('nvtPrevBtn')?.addEventListener('click', () => {
    if (ui.nvtIndex > 0) { ui.nvtIndex--; ui.nvtChecked = false; ui.nvtLastVal = ''; renderNvtDrillTrainer(); }
  });
  document.getElementById('nvtNextBtn')?.addEventListener('click', () => {
    if (!filtered.length) return;
    ui.nvtIndex = (ui.nvtIndex + 1) % filtered.length;
    ui.nvtChecked = false; ui.nvtLastVal = '';
    renderNvtDrillTrainer();
  });
}

async function renderOrganicChainTrainer() {
  const stage = document.getElementById('organicChainStage');
  if (!stage) return;
  if (!_loaded.organicChains) {
    renderLoadingBox(stage, 'Loading 40 Multi-Step Organic Synthesis Chains…');
    await ensureOrganicChains();
  }
  if (!ORGANIC_CHAINS.length) {
    stage.innerHTML = `<div class="card empty-state">Organic synthesis chains are loading — try again in a moment.</div>`;
    return;
  }

  const prog = state.chainProgress || {};
  const cats = [...new Set(ORGANIC_CHAINS.map(c => c.category))];
  const filtered = ORGANIC_CHAINS.filter(c => {
    if (ui.chainCategory !== 'all' && c.category !== ui.chainCategory) return false;
    if (ui.chainOnlyUnsolved && prog[c.id]) return false;
    return true;
  });
  if (ui.chainIndex >= filtered.length) ui.chainIndex = Math.max(0, filtered.length - 1);
  const chain = filtered[ui.chainIndex];
  const solvedTotal = ORGANIC_CHAINS.filter(c => prog[c.id]).length;
  const letters = ['A', 'B', 'C', 'D'];
  const nodeLabels = ['(A)', '(B)', '(C)', '(D)'];

  const topBar = `
    <div class="ncert-drill-bar">
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
        <select id="chainCatSelect" class="select-input">
          <option value="all">All Synthesis Tracks (${ORGANIC_CHAINS.length})</option>
          ${cats.map(c => `<option value="${escapeHTML(c)}" ${ui.chainCategory === c ? 'selected' : ''}>${escapeHTML(c)}</option>`).join('')}
        </select>
        <button class="btn btn-secondary btn-sm ${ui.chainOnlyUnsolved ? 'active' : ''}" id="chainUnsolvedBtn" type="button">
          ${ui.chainOnlyUnsolved ? 'Showing: Unsolved' : 'Filter: Unsolved'}
        </button>
        <button class="btn btn-ghost btn-sm" id="chainShuffleBtn" type="button">⇄ Random Chain</button>
      </div>
      <span class="fc-stats">${solvedTotal}/${ORGANIC_CHAINS.length} chains solved</span>
    </div>
  `;

  if (!chain) {
    stage.innerHTML = `<div class="ncert-drill-shell">${topBar}<div class="card empty-state" style="padding:36px 20px;">All chains in this filter are solved! Switch filter to revise again.</div></div>`;
    wireChainControls(filtered);
    return;
  }

  const stepIdx = Math.min(ui.chainStepIdx, chain.steps.length - 1);
  const step = chain.steps[stepIdx];
  const picked = ui.chainStepSelected;
  const revealed = picked !== null;
  const isRight = revealed && picked === step.answer;
  const isLastStep = stepIdx === chain.steps.length - 1;

  const stepperHtml = `
    <div class="chain-stepper-wrap">
      <div class="chain-stepper">
        <div class="chain-node start">
          <span class="chain-node-lbl">Start</span>
          <span class="chain-node-val">${escapeHTML(chain.startCompound)}</span>
        </div>
        ${chain.steps.map((st, idx) => {
          const isDone = idx < stepIdx || (idx === stepIdx && isRight);
          const isCurr = idx === stepIdx && !isRight;
          return `
            <div class="chain-arrow">
              <span class="chain-arrow-reagent">${escapeHTML(st.reagent)}</span>
              <span class="chain-arrow-line">───▶</span>
            </div>
            <div class="chain-node ${isDone ? 'done' : isCurr ? 'active' : ''}">
              <span class="chain-node-lbl">${isDone ? '✓ ' : ''}${nodeLabels[idx] || `Step ${idx + 1}`}</span>
              <span class="chain-node-val">${isDone ? escapeHTML(st.product) : '?'}</span>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;

  stage.innerHTML = `
    <div class="ncert-drill-shell">
      ${topBar}
      <div class="ncert-drill-card">
        <div class="ncert-drill-meta">
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span class="tag chemistry">${escapeHTML(chain.category)}</span>
            <span class="tag tier2">${escapeHTML(chain.difficulty || 'Moderate')}</span>
            <span class="pill-muted">Step ${stepIdx + 1} of ${chain.steps.length}</span>
            ${prog[chain.id] ? `<span class="tag tier1">✓ Chain Solved</span>` : ''}
          </div>
          <span class="pill-muted" style="font-family:'JetBrains Mono',monospace;">Chain ${ui.chainIndex + 1} / ${filtered.length}</span>
        </div>

        <h3 style="font-size:17.5px;color:var(--ink);">${escapeHTML(chain.title)}</h3>
        ${stepperHtml}

        <div class="ncert-drill-prompt">${escapeHTML(step.ask)}</div>

        <div class="ncert-opt-grid">
          ${step.options.map((opt, idx) => {
            let cls = '';
            if (revealed) {
              if (idx === step.answer) cls = 'correct';
              else if (idx === picked) cls = 'wrong';
            }
            return `
              <button type="button" class="ncert-opt-btn ${cls}" data-chain-opt="${idx}" ${revealed ? 'disabled' : ''}>
                <span class="ncert-opt-badge">${letters[idx]}</span>
                <span>${escapeHTML(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${revealed ? `
          <div class="ncert-note-box">
            <strong>${isRight ? '✓ Correct intermediate!' : `✕ Correct intermediate: (${letters[step.answer]}) ${escapeHTML(step.product)}`}</strong><br/>
            ${escapeHTML(step.hint)}
          </div>
        ` : ''}

        <div class="ncert-drill-foot">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-secondary btn-sm" id="chainPrevBtn" type="button" ${ui.chainIndex <= 0 ? 'disabled' : ''}>← Prev Chain</button>
            ${revealed && !isLastStep ? `<button class="btn btn-primary btn-sm" id="chainNextStepBtn" type="button">Continue to Step ${stepIdx + 2} →</button>` : ''}
            ${revealed && isLastStep ? `<button class="btn btn-primary btn-sm" id="chainNextChainBtn" type="button">Next Chain →</button>` : ''}
            ${!revealed ? `<button class="btn btn-ghost btn-sm" id="chainSkipBtn" type="button">Skip Chain →</button>` : ''}
          </div>
          <button class="btn btn-ghost btn-sm" onclick="window.__openShortNote('${chain.chapterId}')">Open Chapter Notes →</button>
        </div>
      </div>
    </div>
  `;

  renderMath(stage);
  wireChainControls(filtered, chain);
}

function wireChainControls(filtered, currentChain = null) {
  const stage = document.getElementById('organicChainStage');
  if (!stage) return;
  document.getElementById('chainCatSelect')?.addEventListener('change', (e) => {
    ui.chainCategory = e.target.value;
    ui.chainIndex = 0; ui.chainStepIdx = 0; ui.chainStepSelected = null;
    renderOrganicChainTrainer();
  });
  document.getElementById('chainUnsolvedBtn')?.addEventListener('click', () => {
    ui.chainOnlyUnsolved = !ui.chainOnlyUnsolved;
    ui.chainIndex = 0; ui.chainStepIdx = 0; ui.chainStepSelected = null;
    renderOrganicChainTrainer();
  });
  document.getElementById('chainShuffleBtn')?.addEventListener('click', () => {
    ui.chainIndex = filtered.length ? Math.floor(Math.random() * filtered.length) : 0;
    ui.chainStepIdx = 0; ui.chainStepSelected = null;
    renderOrganicChainTrainer();
  });
  stage.querySelectorAll('[data-chain-opt]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!currentChain || ui.chainStepSelected !== null) return;
      const choice = Number(btn.dataset.chainOpt);
      ui.chainStepSelected = choice;
      const step = currentChain.steps[ui.chainStepIdx];
      if (choice === step.answer && ui.chainStepIdx === currentChain.steps.length - 1) {
        if (!state.chainProgress || typeof state.chainProgress !== 'object') state.chainProgress = {};
        state.chainProgress[currentChain.id] = true;
        logStudyActivity({ mins: 2, pyqs: currentChain.steps.length, subject: 'chemistry' });
        saveState();
      }
      renderOrganicChainTrainer();
    });
  });
  document.getElementById('chainNextStepBtn')?.addEventListener('click', () => {
    ui.chainStepIdx++;
    ui.chainStepSelected = null;
    renderOrganicChainTrainer();
  });
  const advanceChain = () => {
    if (!filtered.length) return;
    ui.chainIndex = (ui.chainIndex + 1) % filtered.length;
    ui.chainStepIdx = 0; ui.chainStepSelected = null;
    renderOrganicChainTrainer();
  };
  document.getElementById('chainNextChainBtn')?.addEventListener('click', advanceChain);
  document.getElementById('chainSkipBtn')?.addEventListener('click', advanceChain);
  document.getElementById('chainPrevBtn')?.addEventListener('click', () => {
    if (ui.chainIndex > 0) { ui.chainIndex--; ui.chainStepIdx = 0; ui.chainStepSelected = null; renderOrganicChainTrainer(); }
  });
}

// ==================== EXAM-EVE 30-MIN HYPER-CRAM STUDIO ====================
async function openExamEveMode() {
  const overlay = document.getElementById('examEveOverlay');
  const body = document.getElementById('examEveBody');
  if (!overlay || !body) return;
  overlay.hidden = false;
  document.body.style.overflow = 'hidden';
  pushNavHistory(false, 'eve');
  if (!_loaded.examEve) {
    renderLoadingBox(body, 'Loading Top-100 Must-Not-Forget Exam-Eve Pack…');
    await ensureExamEve();
  }
  if (!ui.eveTimer) {
    ui.eveRemainingSecs = 1800;
    const tEl = document.getElementById('examEveTimer');
    if (tEl) tEl.textContent = formatTime(ui.eveRemainingSecs);
    ui.eveTimer = setInterval(() => {
      ui.eveRemainingSecs = Math.max(0, ui.eveRemainingSecs - 1);
      const el = document.getElementById('examEveTimer');
      if (el) el.textContent = formatTime(ui.eveRemainingSecs);
      if (ui.eveRemainingSecs === 0) { clearInterval(ui.eveTimer); ui.eveTimer = null; showToast('30-Minute Exam-Eve Cram Complete! You are ready.'); }
    }, 1000);
  }
  renderExamEveBody();
}

function closeExamEveMode(silent = false) {
  const overlay = document.getElementById('examEveOverlay');
  const wasOpen = overlay && !overlay.hidden;
  if (overlay) overlay.hidden = true;
  if (ui.eveTimer) { clearInterval(ui.eveTimer); ui.eveTimer = null; }
  if (!cbt) document.body.style.overflow = '';
  if (wasOpen && !silent) pushNavHistory(true);
}

function renderExamEveBody() {
  const body = document.getElementById('examEveBody');
  if (!body) return;
  if (!EXAM_EVE_100.length) {
    body.innerHTML = `<div class="card empty-state">Top-100 Exam-Eve Pack is still loading — try again shortly.</div>`;
    return;
  }
  const locked = state.examEveLocked || {};
  const lockedCount = EXAM_EVE_100.filter(x => locked[x.id]).length;
  const pill = document.getElementById('examEveProgressPill');
  if (pill) pill.textContent = `${lockedCount} / ${EXAM_EVE_100.length} locked`;

  const list = EXAM_EVE_100.filter(item => {
    if (ui.eveCategory !== 'all' && item.category !== ui.eveCategory) return false;
    if (ui.eveOnlyUnlocked && locked[item.id]) return false;
    return true;
  });
  if (ui.eveIndex >= list.length) ui.eveIndex = Math.max(0, list.length - 1);
  const item = list[ui.eveIndex];

  const catBar = `
    <div class="eve-cat-bar">
      <button type="button" class="btn btn-sm ${ui.eveCategory === 'all' ? 'btn-primary' : 'btn-secondary'}" data-eve-cat="all">All (${EXAM_EVE_100.length})</button>
      ${EXAM_EVE_CATEGORIES.map(c => `<button type="button" class="btn btn-sm ${ui.eveCategory === c ? 'btn-primary' : 'btn-secondary'}" data-eve-cat="${escapeHTML(c)}">${escapeHTML(c)}</button>`).join('')}
      <button type="button" class="btn btn-sm ${ui.eveOnlyUnlocked ? 'btn-primary' : 'btn-ghost'}" id="eveFilterUnlockedBtn">${ui.eveOnlyUnlocked ? 'Showing: Need Review' : 'Only Need Review'}</button>
    </div>
  `;

  if (!item) {
    body.innerHTML = catBar + `<div class="card empty-state" style="padding:40px 20px;"><h2>100% Locked In!</h2><p>Every single fact in this filter is mastered. Reset filter or switch category.</p></div>`;
    wireExamEveEvents(list);
    return;
  }

  body.innerHTML = `
    ${catBar}
    <div class="eve-card">
      <div class="ncert-drill-meta">
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <span class="tag ${item.subject}">${subjLabel(item.subject)}</span>
          <span class="pill-muted">${escapeHTML(item.category)}</span>
          ${locked[item.id] ? `<span class="tag tier1">✓ Locked In</span>` : ''}
        </div>
        <span class="pill-muted" style="font-family:'JetBrains Mono',monospace;">Fact ${ui.eveIndex + 1} / ${list.length}</span>
      </div>
      <div class="eve-card-title">${escapeHTML(item.title)}</div>
      <div class="eve-card-prompt">${escapeHTML(item.prompt)}</div>
      ${ui.eveRevealed ? `
        <div class="eve-answer-box">${renderRichText(item.answer)}</div>
        ${item.trap ? `<div class="eve-trap-box"><strong>JEE Trap Alert:</strong> ${escapeHTML(item.trap)}</div>` : ''}
      ` : `
        <button type="button" class="btn btn-primary" id="eveRevealBtn" style="align-self:flex-start;">Reveal Answer (Space)</button>
      `}
      <div class="eve-actions">
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn btn-secondary btn-sm" id="evePrevBtn" ${ui.eveIndex <= 0 ? 'disabled' : ''}>← Prev</button>
          <button type="button" class="btn btn-secondary btn-sm" id="eveNextBtn">Next →</button>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-ghost btn-sm" id="eveNeedReviewBtn">↺ Review Again (A)</button>
          <button type="button" class="btn btn-primary btn-sm" id="eveLockInBtn">✓ Locked In (G)</button>
        </div>
      </div>
    </div>
  `;
  renderMath(body);
  wireExamEveEvents(list, item);
}

function wireExamEveEvents(list, currentItem = null) {
  const body = document.getElementById('examEveBody');
  if (!body) return;
  body.querySelectorAll('[data-eve-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.eveCategory = btn.dataset.eveCat;
      ui.eveIndex = 0; ui.eveRevealed = false;
      renderExamEveBody();
    });
  });
  document.getElementById('eveFilterUnlockedBtn')?.addEventListener('click', () => {
    ui.eveOnlyUnlocked = !ui.eveOnlyUnlocked;
    ui.eveIndex = 0; ui.eveRevealed = false;
    renderExamEveBody();
  });
  document.getElementById('eveRevealBtn')?.addEventListener('click', () => { ui.eveRevealed = true; renderExamEveBody(); });
  document.getElementById('evePrevBtn')?.addEventListener('click', () => {
    if (ui.eveIndex > 0) { ui.eveIndex--; ui.eveRevealed = false; renderExamEveBody(); }
  });
  const nextEve = () => {
    if (!list.length) return;
    ui.eveIndex = (ui.eveIndex + 1) % list.length;
    ui.eveRevealed = false;
    renderExamEveBody();
  };
  document.getElementById('eveNextBtn')?.addEventListener('click', nextEve);
  document.getElementById('eveLockInBtn')?.addEventListener('click', () => {
    if (!currentItem) return;
    if (!state.examEveLocked || typeof state.examEveLocked !== 'object') state.examEveLocked = {};
    state.examEveLocked[currentItem.id] = true;
    saveState();
    nextEve();
  });
  document.getElementById('eveNeedReviewBtn')?.addEventListener('click', () => {
    if (!currentItem) return;
    if (state.examEveLocked) delete state.examEveLocked[currentItem.id];
    saveState();
    nextEve();
  });
}

// ==================== FIX-MY-MISTAKES CBT & A4 ERROR BOOKLET ====================
async function launchFixMyMistakesCbt() {
  showToast('Assembling your personal "Fix My Mistakes" CBT test…');
  await ensureRealPyqs();
  const seen = new Set();
  const picked = [];

  // 1) Wrong questions from past CBT mock reports
  for (const rep of (state.mockReports || [])) {
    for (const q of (rep.questionResults || [])) {
      if (q.status === 'wrong' && !seen.has(q.id)) {
        seen.add(q.id);
        picked.push({
          id: q.id, subject: q.subject, chapterId: q.chapterId, chapter: q.chapter,
          type: q.type, examTag: q.examTag, image: q.image,
          question: q.question, options: q.options, answer: q.correctAnswer, solution: q.solution
        });
      }
    }
  }
  // 2) Wrong verified NTA PYQs from pyqProgress
  const wrongPyqIds = new Set(Object.entries(state.pyqProgress || {}).filter(([, p]) => p?.status === 'wrong').map(([id]) => id));
  for (const rq of REAL_VERIFIED_PYQS) {
    if (wrongPyqIds.has(rq.id) && !seen.has(rq.id)) {
      seen.add(rq.id);
      picked.push(rq);
    }
  }
  // 3) Top up to 15 questions with real NTA PYQs from weakest / low-confidence chapters
  if (picked.length < 15) {
    const weakChIds = new Set(SYLLABUS_DATA.filter(c => (getChapterState(c.id).confidence || 3) <= 2 || c.weight === 1).map(c => c.id));
    const extras = REAL_VERIFIED_PYQS.filter(q => !seen.has(q.id) && weakChIds.has(q.chapterId));
    for (let i = extras.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [extras[i], extras[j]] = [extras[j], extras[i]];
    }
    for (const ex of extras) {
      if (picked.length >= 15) break;
      seen.add(ex.id);
      picked.push(ex);
    }
  }
  const finalQs = picked.slice(0, 25);
  if (!finalQs.length) {
    showToast('No mistake questions found yet.');
    return;
  }
  launchCbtSession({
    id: `fix-mistakes-${Date.now()}`,
    title: `Fix My Mistakes CBT (${finalQs.length} Targeted Qs)`,
    durationMinutes: Math.max(15, Math.round(finalQs.length * 2.4)),
    totalMarks: finalQs.length * 4,
    questions: finalQs
  });
}

async function printPersonalErrorBooklet() {
  await ensureFormulaSheets();
  const host = document.getElementById('printBookletHost');
  if (!host) return;
  const openMistakes = (state.mistakes || []).filter(m => !m.resolved);
  const weakChs = SYLLABUS_DATA.filter(c => (getChapterState(c.id).confidence || 3) <= 2);
  const starredFormulas = [];
  for (const sheet of getAllFormulaSheetsList()) {
    for (const it of (sheet.items || [])) {
      if (state.bookmarks?.[it.key]) starredFormulas.push({ sheet: sheet.title, ...it });
    }
  }

  host.hidden = false;
  host.innerHTML = `
    <div class="pb-head">
      <h1>JEE Sprint '27 — Personal Error &amp; Weak-Chapter Booklet</h1>
      <p>Generated ${todayISO()} · ${openMistakes.length} Open Mistakes · ${starredFormulas.length} Starred Formulas · ${weakChs.length} Weak Chapters</p>
    </div>
    <h2 class="pb-sec-title">1. Open Mistakes &amp; Fixes (${openMistakes.length})</h2>
    ${openMistakes.length ? openMistakes.map((m, i) => `
      <div class="pb-item">
        <strong>#${i + 1} [${subjLabel(m.subject)} · ${escapeHTML(m.chapter)} · ${escapeHTML(m.type)}]</strong><br/>
        <div>${renderRichText(m.question)}</div>
        <div style="margin-top:4px;"><strong>Fix:</strong> ${renderRichText(m.fix)}</div>
      </div>
    `).join('') : `<div class="pb-item">Zero open mistakes logged!</div>`}

    <h2 class="pb-sec-title">2. Starred Formulas to Memorize (${starredFormulas.length})</h2>
    ${starredFormulas.length ? starredFormulas.map(f => `
      <div class="pb-item">
        <strong>${escapeHTML(f.label)}</strong> <em>(${escapeHTML(f.sheet)})</em><br/>
        <div>${renderRichText(f.formula || (f.lines || []).map(l => l.eq).join('\n'))}</div>
      </div>
    `).join('') : `<div class="pb-item">Star any formula in Formula Sheets (★) and it will automatically appear here.</div>`}

    <h2 class="pb-sec-title">3. Weakest Chapters (Confidence ≤ 2/5)</h2>
    ${weakChs.length ? weakChs.map(c => `
      <div class="pb-item"><strong>${escapeHTML(c.name)}</strong> (${subjLabel(c.subject)} · Tier ${c.weight}) — ${escapeHTML(c.topic)}</div>
    `).join('') : `<div class="pb-item">No chapters marked confidence ≤ 2/5.</div>`}
  `;
  renderMath(host);
  document.body.classList.add('printing-booklet');
  setTimeout(() => {
    window.print();
    const cleanup = () => {
      document.body.classList.remove('printing-booklet');
      host.hidden = true;
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    setTimeout(cleanup, 1500);
  }, 150);
}

async function openChapterPyq(chapterId, yearFilter = 'all') {
  ui.pyqMode = 'runner';
  ui.pyqActiveChapterId = chapterId;
  recordRecentStudy('pyq', chapterId, chName(chapterId));
  ui.pyqYearFilter = yearFilter;
  ui.pyqDiffFilter = 'all';
  ui.pyqIndex = 0;
  ui.pyqSelectedOpt = null;
  ui.pyqChecked = false;
  ui.pyqPracticeMode = ui.pyqPracticeMode || 'practice';
  ui.pyqExamAnswers = {};
  ui.pyqExamSubmitted = false;
  ui.pyqExamStartedAt = Date.now();
  ui.pyqExamEndedAt = null;
  ui.pyqLoadedList = [];
  switchView('pyq');

  const el = document.getElementById('pyqRunnerContent');
  el.innerHTML = `<div class="card empty-state">${ui.pyqBank === 'verified' ? 'Loading Verified NTA PYQs…' : 'Loading chapter speed drills…'}</div>`;

  try {
    if (ui.pyqBank === 'verified') {
      await ensureRealPyqs();
      ui.pyqLoadedList = REAL_VERIFIED_PYQS
        .filter(q => q.chapterId === chapterId)
        .sort((a, b) => (b.year || 0) - (a.year || 0));
    } else {
      ui.pyqLoadedList = await loadChapterPyqs(chapterId);
    }
    renderPyqRunner();
  } catch (err) {
    el.innerHTML = `<div class="card empty-state">Could not load chapter PYQ bank (${escapeHTML(err.message)}).</div>`;
  }
}

function getFilteredPyqList() {
  let list = ui.pyqLoadedList || [];
  const prog = state.pyqProgress || {};
  const bms = state.pyqBookmarks || {};
  if (ui.pyqYearFilter === 'latest') list = list.filter(q => q.year >= 2025);
  else if (ui.pyqYearFilter === '2026') list = list.filter(q => q.year === 2026);
  else if (ui.pyqYearFilter === '2025') list = list.filter(q => q.year === 2025);
  else if (ui.pyqYearFilter === '2024') list = list.filter(q => q.year === 2024);
  else if (ui.pyqYearFilter === 'older') list = list.filter(q => q.year <= 2023);
  else if (ui.pyqYearFilter === 'unsolved') list = list.filter(q => !prog[q.id]);
  else if (ui.pyqYearFilter === 'wrong') list = list.filter(q => prog[q.id]?.status === 'wrong');
  else if (ui.pyqYearFilter === 'bookmarked') list = list.filter(q => !!bms[q.id]);

  if (ui.pyqDiffFilter && ui.pyqDiffFilter !== 'all') {
    list = list.filter(q => (q.diff || 'Moderate').toLowerCase() === ui.pyqDiffFilter.toLowerCase());
  }
  return list;
}

function renderPyqRunner() {
  const el = document.getElementById('pyqRunnerContent');
  const all = ui.pyqLoadedList || [];
  const filtered = getFilteredPyqList();
  const prog = state.pyqProgress || {};

  const chSolved = all.filter(q => prog[q.id]).length;
  const chCorrect = all.filter(q => prog[q.id]?.status === 'correct').length;
  const chWrong = chSolved - chCorrect;
  const chScore = chCorrect * 4 - chWrong;
  const chAcc = chSolved ? Math.round((chCorrect / chSolved) * 100) : 0;

  if (ui.pyqIndex >= filtered.length) ui.pyqIndex = Math.max(0, filtered.length - 1);
  const q = filtered[ui.pyqIndex];

  const count26 = all.filter(x => x.year === 2026).length;
  const count25 = all.filter(x => x.year === 2025).length;
  const countLatest = count26 + count25;
  const countWrong = all.filter(x => prog[x.id]?.status === 'wrong').length;
  const countBm = all.filter(x => state.pyqBookmarks?.[x.id]).length;

  const filterBar = `
    <div class="toolbar" style="margin-bottom:12px;">
      <div class="segmented" id="pyqYearTabs">
        <button class="seg-btn ${ui.pyqYearFilter === 'all' ? 'active' : ''}" data-yf="all">${t('all', 'All')} (${all.length})</button>
        <button class="seg-btn ${ui.pyqYearFilter === 'latest' ? 'active' : ''}" data-yf="latest">2026–25 (${countLatest})</button>
        <button class="seg-btn ${ui.pyqYearFilter === '2026' ? 'active' : ''}" data-yf="2026">2026 (${count26})</button>
        <button class="seg-btn ${ui.pyqYearFilter === '2025' ? 'active' : ''}" data-yf="2025">2025 (${count25})</button>
        <button class="seg-btn ${ui.pyqYearFilter === '2024' ? 'active' : ''}" data-yf="2024">2024</button>
        <button class="seg-btn ${ui.pyqYearFilter === 'older' ? 'active' : ''}" data-yf="older">2023–20</button>
        <button class="seg-btn ${ui.pyqYearFilter === 'unsolved' ? 'active' : ''}" data-yf="unsolved">Unsolved</button>
        <button class="seg-btn ${ui.pyqYearFilter === 'wrong' ? 'active' : ''}" data-yf="wrong">Wrong (${countWrong})</button>
        <button class="seg-btn ${ui.pyqYearFilter === 'bookmarked' ? 'active' : ''}" data-yf="bookmarked">★ Saved (${countBm})</button>
      </div>
      <div class="toolbar-right">
        ${filtered.some(x => !prog[x.id]) ? `<button class="btn btn-secondary btn-sm" id="pyqNextUnsolvedBtn" type="button" title="Jump to next unsolved question">Next Unsolved →</button>` : ''}
        <select id="pyqDiffSelect" class="select-input">
          <option value="all" ${ui.pyqDiffFilter === 'all' ? 'selected' : ''}>All Difficulty</option>
          <option value="Easy" ${ui.pyqDiffFilter === 'Easy' ? 'selected' : ''}>Easy</option>
          <option value="Moderate" ${ui.pyqDiffFilter === 'Moderate' ? 'selected' : ''}>Moderate</option>
          <option value="Hard" ${ui.pyqDiffFilter === 'Hard' ? 'selected' : ''}>Hard</option>
        </select>
      </div>
    </div>
  `;

  const isExamMode = ui.pyqPracticeMode === 'exam';
  const examAnsMap = ui.pyqExamAnswers || {};
  const examAnsweredCount = filtered.filter(item => examAnsMap[item.id] !== undefined && examAnsMap[item.id] !== '').length;

  const headerHtml = `
    <div class="pyq-runner-head">
      <div>
        <button class="btn btn-ghost btn-sm" id="pyqBackBtn" style="padding-left:0;margin-bottom:4px;">${t('pyqBackBtn', '← All 63 Chapters')}</button>
        <h2 style="font-size:21px;">${escapeHTML(chName(ui.pyqActiveChapterId))}</h2>
        <p style="font-size:12.5px;color:var(--ink-secondary);margin-top:2px;">
          ${isExamMode
            ? (isHi() ? `एग्जाम मोड · सभी उत्तर सबमिट करने के बाद परिणाम व समाधान दिखेंगे (${examAnsweredCount}/${filtered.length} उत्तर दिए)` : `Exam Mode · Answers & solutions unlock after submitting the full test (${examAnsweredCount}/${filtered.length} answered)`)
            : (ui.pyqBank === 'verified'
              ? `${all.length} verified real NTA JEE Main PYQs · pick option & click Submit Answer`
              : `${all.length} chapter speed practice drills · pick option & click Submit Answer`)}
        </p>
      </div>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
        <div class="segmented" id="pyqPracticeExamToggle" role="tablist" aria-label="PYQ Mode">
          <button type="button" class="seg-btn ${!isExamMode ? 'active' : ''}" data-pyq-pmode="practice">${isHi() ? 'अभ्यास मोड' : 'Practice Mode'}</button>
          <button type="button" class="seg-btn ${isExamMode ? 'active' : ''}" data-pyq-pmode="exam">${isHi() ? 'एग्जाम मोड' : 'Exam Mode'}</button>
        </div>
        <button class="btn btn-ghost btn-sm" id="pyqToggleRunnerBankBtn" type="button">
          ${ui.pyqBank === 'verified' ? 'Switch to Speed Drills' : 'Switch to Verified NTA PYQs'}
        </button>
        <button class="btn btn-secondary btn-sm" id="pyqRoughSheetBtn" type="button" title="Toggle Rough Sheet Scratchpad (R)">Rough Sheet (R)</button>
        ${!isExamMode ? `<span class="fc-stats">${chSolved}/${all.length} · ${chAcc}% · ${chScore >= 0 ? '+' : ''}${chScore}</span>` : `<span class="fc-stats">${examAnsweredCount}/${filtered.length} ${isHi() ? 'हल' : 'answered'}</span>`}
        ${isExamMode && !ui.pyqExamSubmitted
          ? `<button class="btn btn-primary btn-sm" id="pyqSubmitExamTopBtn" type="button">${isHi() ? 'टेस्ट सबमिट करें' : 'Submit Exam'} (${examAnsweredCount}/${filtered.length})</button>`
          : `<button class="btn btn-primary btn-sm" id="pyqLaunchCbtBtn">${t('pyqTimedBtn', 'Timed CBT')}</button>`}
        <button class="btn btn-secondary btn-sm" onclick="window.__openShortNote('${ui.pyqActiveChapterId}')">${isHi() ? 'शॉर्ट नोट्स' : 'Short Notes'}</button>
      </div>
    </div>
  `;

  if (!q) {
    el.innerHTML = headerHtml + filterBar + `<div class="card empty-state"><div>${isHi() ? 'इस फ़िल्टर में कोई प्रश्न नहीं बचा!' : 'No questions in this filter! Try switching to All.'}</div><button type="button" class="btn btn-secondary btn-sm empty-reset-btn" id="pyqResetFilterInlineBtn">${isHi() ? 'सभी प्रश्न दिखाएँ' : 'Show All Questions'}</button></div>`;
    wirePyqRunnerCommon();
    document.getElementById('pyqResetFilterInlineBtn')?.addEventListener('click', () => {
      ui.pyqYearFilter = 'all'; ui.pyqDiffFilter = 'all'; ui.pyqIndex = 0; ui.pyqSelectedOpt = null; ui.pyqChecked = false;
      renderPyqRunner();
    });
    return;
  }

  const letters = ['A', 'B', 'C', 'D'];

  // ==================== EXAM MODE SUBMITTED RESULTS VIEW ====================
  if (isExamMode && ui.pyqExamSubmitted) {
    let correct = 0, wrong = 0, skipped = 0;
    const rows = filtered.map((item, idx) => {
      const uVal = examAnsMap[item.id];
      const hasAns = uVal !== undefined && uVal !== '';
      let st = 'skipped', marks = 0;
      if (hasAns) {
        const ok = item.type === 'mcq' ? uVal === item.answer : isNumericalMatch(uVal, item.answer);
        if (ok) { st = 'correct'; marks = 4; correct++; }
        else { st = 'wrong'; marks = -1; wrong++; }
      } else {
        skipped++;
      }
      return { item, idx, uVal, st, marks };
    });
    const score = correct * 4 - wrong;
    const maxScore = filtered.length * 4;
    const attempted = correct + wrong;
    const acc = attempted ? Math.round((correct / attempted) * 100) : 0;
    const elapsedSecs = Math.max(1, Math.round(((ui.pyqExamEndedAt || Date.now()) - (ui.pyqExamStartedAt || Date.now())) / 1000));

    el.innerHTML = headerHtml + `
      <div class="card pyq-exam-result-card" style="margin-bottom:18px;">
        <div class="card-head" style="flex-wrap:wrap;gap:10px;">
          <div>
            <span class="tag tier1" style="margin-bottom:6px;display:inline-flex;">EXAM MODE RESULT</span>
            <h2 style="font-size:22px;">${score} / ${maxScore} <span style="font-size:14px;font-weight:600;color:var(--ink-secondary);">(${acc}% accuracy · ${formatTime(elapsedSecs)})</span></h2>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-secondary btn-sm" id="pyqRetakeExamBtn">↺ ${isHi() ? 'फिर से टेस्ट दें' : 'Retake Exam'}</button>
            <button type="button" class="btn btn-primary btn-sm" id="pyqBackToPracticeBtn">${isHi() ? 'प्रैक्टिस मोड पर लौटें' : 'Switch to Practice Mode'}</button>
          </div>
        </div>
        <div class="cbt-submit-grid" style="margin-bottom:0;">
          <div class="cbt-sub-stat"><span>${isHi() ? 'सही (+4)' : 'Correct (+4)'}</span><strong style="color:var(--success);">${correct}</strong></div>
          <div class="cbt-sub-stat"><span>${isHi() ? 'गलत (−1)' : 'Wrong (−1)'}</span><strong style="color:var(--danger);">${wrong}</strong></div>
          <div class="cbt-sub-stat"><span>${isHi() ? 'छोड़े गए' : 'Skipped'}</span><strong>${skipped}</strong></div>
          <div class="cbt-sub-stat"><span>${isHi() ? 'कुल स्कोर' : 'Total Score'}</span><strong>${score} / ${maxScore}</strong></div>
        </div>
      </div>

      <div class="review-list">
        ${rows.map(({ item, idx, uVal, st, marks }) => {
          const uDisp = st === 'skipped'
            ? (isHi() ? 'अनुत्तरित' : 'Unattempted')
            : (item.type === 'mcq' && item.options ? `(${letters[uVal]}) ${item.options[uVal]}` : uVal);
          const cDisp = item.type === 'mcq' && item.options ? `(${letters[item.answer]}) ${item.options[item.answer]}` : item.answer;
          const imgTag = item.image ? `<img class="cbt-q-img" src="${escapeHTML(item.image)}" alt="Question diagram" loading="lazy" />` : '';
          const badge = item.examTag ? `NTA JEE Main · ${item.examTag}` : (item.shift || item.year || '');
          return `
            <div class="review-item ${st}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                  <span class="pill-muted">Q${idx + 1}</span>
                  ${badge ? `<span class="pyq-nta-badge">${escapeHTML(String(badge))}</span>` : ''}
                  <span class="pill-muted">${escapeHTML(item.diff || 'Moderate')}</span>
                </div>
                <strong style="font-family:'JetBrains Mono',monospace;">${marks > 0 ? '+4' : marks < 0 ? '−1' : '0'}</strong>
              </div>
              <div style="font-weight:600;">${renderRichText(item.question)}${imgTag}</div>
              <div style="font-size:13px;color:var(--ink-secondary);">${isHi() ? 'आपका उत्तर' : 'Your Answer'}: <strong>${renderRichText(String(uDisp))}</strong> | ${isHi() ? 'सही उत्तर' : 'Correct'}: <strong>${renderRichText(String(cDisp))}</strong></div>
              <div class="review-solution"><strong>${isHi() ? 'समाधान' : 'Solution'}:</strong> ${renderRichText(item.solution)}</div>
            </div>
          `;
        }).join('')}
      </div>
    `;
    renderMath(el);
    wirePyqRunnerCommon();
    document.getElementById('pyqRetakeExamBtn')?.addEventListener('click', () => {
      ui.pyqExamAnswers = {};
      ui.pyqExamSubmitted = false;
      ui.pyqExamStartedAt = Date.now();
      ui.pyqExamEndedAt = null;
      ui.pyqIndex = 0;
      renderPyqRunner();
    });
    document.getElementById('pyqBackToPracticeBtn')?.addEventListener('click', () => {
      ui.pyqPracticeMode = 'practice';
      ui.pyqExamSubmitted = false;
      ui.pyqSelectedOpt = null;
      ui.pyqChecked = false;
      renderPyqRunner();
    });
    return;
  }

  const saved = isExamMode ? null : prog[q.id];
  const isRevealed = !isExamMode && (ui.pyqChecked || !!saved);
  const userAns = isExamMode
    ? (examAnsMap[q.id] !== undefined ? examAnsMap[q.id] : null)
    : (saved ? saved.userAnswer : ui.pyqSelectedOpt);
  let isRight = false;
  if (isRevealed && userAns !== null && userAns !== undefined) {
    isRight = q.type === 'mcq' ? userAns === q.answer : isNumericalMatch(userAns, q.answer);
  }

  const stripHtml = `
    <div class="pyq-q-strip" id="pyqNumStrip">
      ${filtered.map((item, idx) => {
        let cls = '';
        if (isExamMode) {
          const hasAns = examAnsMap[item.id] !== undefined && examAnsMap[item.id] !== '';
          cls = `${hasAns ? 'exam-ans' : ''} ${idx === ui.pyqIndex ? 'active' : ''}`;
        } else {
          const st = prog[item.id]?.status;
          cls = `${st === 'correct' ? 'ok' : st === 'wrong' ? 'bad' : ''} ${idx === ui.pyqIndex ? 'active' : ''}`;
        }
        return `<button class="pyq-num-pill ${cls}" data-pyq-jump="${idx}">${idx + 1}</button>`;
      }).join('')}
    </div>
  `;

  let inputHtml = '';
  if (q.type === 'mcq') {
    if (!ui.pyqEliminated) ui.pyqEliminated = {};
    const elimSet = ui.pyqEliminated[q.id] || {};
    inputHtml = `<div class="pyq-opt-list">
      ${q.options.map((opt, idx) => {
        let cls = '';
        if (isRevealed) {
          if (idx === q.answer) cls = 'correct';
          else if (idx === userAns) cls = 'wrong';
        } else if (userAns === idx) {
          cls = 'selected';
        }
        if (!isRevealed && elimSet[idx]) cls += ' opt-eliminated';
        return `<div class="opt-elim-row">
          <button class="pyq-opt ${cls}" data-pyq-opt="${idx}" ${isRevealed ? 'disabled' : ''} title="${isRevealed ? '' : 'Click to select · Right-click to eliminate'}">
            <span class="pyq-opt-letter">${letters[idx]}</span>
            <span>${renderRichText(opt)}</span>
          </button>
          ${!isRevealed ? `<button class="opt-elim-btn ${elimSet[idx] ? 'active' : ''}" data-pyq-elim="${idx}" type="button" title="${elimSet[idx] ? 'Restore option' : 'Strike out option'}" aria-label="Eliminate option ${letters[idx]}">×</button>` : ''}
        </div>`;
      }).join('')}
    </div>`;
  } else {
    inputHtml = `
      <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
        <input type="text" inputmode="decimal" id="pyqNumInput" class="field-input cbt-num-input"
          value="${userAns !== null && userAns !== undefined ? escapeHTML(String(userAns)) : ''}"
          placeholder="${isHi() ? 'संख्यात्मक उत्तर लिखें...' : 'Enter numerical answer...'}" ${isRevealed ? 'disabled' : ''} />
        ${!isExamMode && !isRevealed ? `<button class="btn btn-primary" id="pyqCheckNumBtn">${isHi() ? 'उत्तर सबमिट करें' : 'Submit Answer'}</button>` : ''}
      </div>
    `;
  }

  const solHtml = isRevealed ? `
    <div class="pyq-solution-box ${isRight ? 'is-correct' : 'is-wrong'}">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
        <strong style="color:${isRight ? 'var(--success)' : 'var(--danger)'};">
          ${isRight ? (isHi() ? '✓ बिल्कुल सही (+4)' : '✓ Correct (+4)') : (isHi() ? '✕ गलत (−1)' : '✕ Incorrect (−1)')}
          · ${isHi() ? 'सही उत्तर' : 'Answer'}: ${q.type === 'mcq' ? `(${letters[q.answer]})` : escapeHTML(String(q.answer))}
        </strong>
        <div style="display:flex;gap:6px;">
          <button class="btn btn-ghost btn-sm" id="pyqRetryBtn">${isHi() ? 'पुनः प्रयास' : 'Retry'}</button>
          <button class="btn btn-secondary btn-sm" id="pyqToMistakeBtn">${t('pyqSaveMistake', '+ Save to Mistakes & Cards')}</button>
        </div>
      </div>
      <div><strong>${isHi() ? 'समाधान' : 'Solution'}:</strong> ${renderRichText(q.solution)}</div>
    </div>
  ` : '';

  const isBookmarkedQ = !!(state.pyqBookmarks && state.pyqBookmarks[q.id]);
  const exactShiftBadge = q.examTag
    ? `NTA JEE Main · ${q.examTag}`
    : (q.date && q.shift ? `NTA JEE Main · ${q.date} · ${q.shift}` : `JEE Main · ${q.shift || q.year || 'Practice'}`);
  const pyqImgHtml = q.image ? `<img class="cbt-q-img" src="${escapeHTML(q.image)}" alt="Question diagram" loading="lazy" />` : '';

  el.innerHTML = headerHtml + filterBar + stripHtml + `
    <div class="pyq-question-card">
      <div class="pyq-q-meta">
        <div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap;">
          <span class="pyq-nta-badge">${escapeHTML(exactShiftBadge)}</span>
          <span class="pill-muted">Q${ui.pyqIndex + 1} / ${filtered.length}</span>
          <span class="tag tier2">${q.type !== 'mcq' ? (isHi() ? 'संख्यात्मक' : 'Numerical') : 'MCQ'} · +4/−1</span>
          <span class="pill-muted">${escapeHTML(q.diff || 'Moderate')}</span>
          ${isExamMode ? `<span class="tag tier1">EXAM MODE</span>` : ''}
        </div>
        <div style="display:flex;gap:6px;align-items:center;">
          <button type="button" class="btn btn-ghost btn-sm" data-open-rough="1" title="Open Rough Sheet (R)">Rough (R)</button>
          <button type="button" class="btn btn-ghost btn-sm" id="pyqBookmarkBtn" title="Bookmark question (B)">
            ${isBookmarkedQ ? '★ Saved' : '☆ Save'}
          </button>
        </div>
      </div>
      <div class="pyq-stem">${renderRichText(q.question)}${pyqImgHtml}</div>
      ${inputHtml}
      ${solHtml}
      <div class="pyq-card-footer">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-secondary" id="pyqPrevBtn" ${ui.pyqIndex === 0 ? 'disabled' : ''}>← ${isHi() ? 'पिछला' : 'Previous'}</button>
          ${isExamMode && userAns !== null && userAns !== '' ? `<button class="btn btn-ghost" id="pyqExamClearBtn" type="button">${isHi() ? 'हटाएँ' : 'Clear'}</button>` : ''}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${!isExamMode && !isRevealed && q.type === 'mcq' ? `<button class="btn btn-primary" id="pyqCheckMcqBtn" ${userAns === null ? 'disabled' : ''}>${isHi() ? 'उत्तर सबमिट करें' : 'Submit Answer'}</button>` : ''}
          ${isExamMode ? `<button class="btn btn-secondary" id="pyqSubmitExamBtn" type="button">${isHi() ? 'पूरा टेस्ट सबमिट करें' : 'Submit Full Test'} (${examAnsweredCount}/${filtered.length})</button>` : ''}
          <button class="btn ${(!isExamMode && !isRevealed && q.type === 'mcq') ? 'btn-secondary' : 'btn-primary'}" id="pyqNextBtn" ${ui.pyqIndex >= filtered.length - 1 ? 'disabled' : ''}>${isExamMode ? (isHi() ? 'सेव व अगला →' : 'Save & Next →') : (isHi() ? 'अगला प्रश्न →' : 'Next Question →')}</button>
        </div>
      </div>
      <div class="fc-kbd-bar" style="margin-top:12px;">
        <span><kbd>A</kbd>–<kbd>D</kbd> Select</span>
        <span><kbd>Enter</kbd> ${isExamMode ? 'Next' : 'Submit'}</span>
        <span><kbd>←</kbd> <kbd>→</kbd> Prev / Next</span>
        <span><kbd>B</kbd> Save</span>
        <span><kbd>R</kbd> Rough Sheet</span>
      </div>
    </div>
  `;

  renderMath(el);
  wirePyqRunnerCommon();

  const submitWholePyqExam = () => {
    const doGrade = () => {
      let solvedCnt = 0;
      filtered.forEach(item => {
        const uVal = examAnsMap[item.id];
        if (uVal !== undefined && uVal !== '') {
          const ok = item.type === 'mcq' ? uVal === item.answer : isNumericalMatch(uVal, item.answer);
          state.pyqProgress[item.id] = { chapterId: item.chapterId, status: ok ? 'correct' : 'wrong', userAnswer: uVal };
          solvedCnt++;
        }
      });
      if (solvedCnt) logStudyActivity({ pyqs: solvedCnt, mins: Math.max(1, Math.round((Date.now() - (ui.pyqExamStartedAt || Date.now())) / 60000)) });
      saveState();
      ui.pyqExamSubmitted = true;
      ui.pyqExamEndedAt = Date.now();
      closeModal(true);
      renderPyqRunner();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    const unans = filtered.length - examAnsweredCount;
    openModal(`
      <h2 style="margin-bottom:4px;">${isHi() ? 'पूरा PYQ टेस्ट सबमिट करें?' : 'Submit Chapter Exam?'}</h2>
      <p class="subtitle" style="margin-bottom:14px;">${escapeHTML(chName(ui.pyqActiveChapterId))} · <strong>${examAnsweredCount} / ${filtered.length}</strong> ${isHi() ? 'उत्तर दिए' : 'answered'}${unans ? ` · ${unans} ${isHi() ? 'अनुत्तरित' : 'unanswered'}` : ''}</p>
      <div class="modal-actions">
        <button type="button" class="btn btn-secondary" id="pyqExamSubCancel">${isHi() ? '← टेस्ट पर लौटें' : '← Keep Solving'}</button>
        <button type="button" class="btn btn-primary" id="pyqExamSubConfirm">${isHi() ? 'सबमिट करें व परिणाम देखें →' : 'Submit & View Results →'}</button>
      </div>
    `);
    document.getElementById('pyqExamSubCancel')?.addEventListener('click', () => closeModal());
    document.getElementById('pyqExamSubConfirm')?.addEventListener('click', doGrade);
  };

  document.getElementById('pyqSubmitExamBtn')?.addEventListener('click', submitWholePyqExam);
  document.getElementById('pyqSubmitExamTopBtn')?.addEventListener('click', submitWholePyqExam);
  document.getElementById('pyqExamClearBtn')?.addEventListener('click', () => {
    delete ui.pyqExamAnswers[q.id];
    renderPyqRunner();
  });

  document.getElementById('pyqDiffSelect')?.addEventListener('change', (e) => {
    ui.pyqDiffFilter = e.target.value;
    ui.pyqIndex = 0; ui.pyqSelectedOpt = null; ui.pyqChecked = false;
    renderPyqRunner();
  });
  document.getElementById('pyqToggleRunnerBankBtn')?.addEventListener('click', () => {
    ui.pyqBank = ui.pyqBank === 'verified' ? 'drills' : 'verified';
    openChapterPyq(ui.pyqActiveChapterId, 'all');
  });
  document.getElementById('pyqNextUnsolvedBtn')?.addEventListener('click', () => {
    const start = ui.pyqIndex + 1;
    const isUn = (x) => isExamMode ? (examAnsMap[x.id] === undefined || examAnsMap[x.id] === '') : !prog[x.id];
    let nextIdx = filtered.findIndex((x, i) => i >= start && isUn(x));
    if (nextIdx === -1) nextIdx = filtered.findIndex(isUn);
    if (nextIdx >= 0) {
      ui.pyqIndex = nextIdx;
      ui.pyqSelectedOpt = null;
      ui.pyqChecked = false;
      renderPyqRunner();
    } else {
      showToast(isHi() ? 'इस फ़िल्टर के सभी प्रश्न हल हो चुके हैं!' : 'All questions in this filter are answered!');
    }
  });
  el.querySelectorAll('[data-open-rough]').forEach(b => b.addEventListener('click', toggleRoughSheet));
  document.getElementById('pyqBookmarkBtn')?.addEventListener('click', () => {
    if (!state.pyqBookmarks) state.pyqBookmarks = {};
    if (state.pyqBookmarks[q.id]) delete state.pyqBookmarks[q.id];
    else state.pyqBookmarks[q.id] = true;
    saveState();
    renderPyqRunner();
  });

  // Keep active question pill scrolled into view
  el.querySelector('.pyq-num-pill.active')?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });

  el.querySelectorAll('[data-pyq-jump]').forEach(b => b.addEventListener('click', () => {
    ui.pyqIndex = Number(b.dataset.pyqJump);
    ui.pyqSelectedOpt = null; ui.pyqChecked = false;
    renderPyqRunner();
  }));

  el.querySelectorAll('[data-pyq-opt]').forEach(b => {
    b.addEventListener('click', () => {
      if (isRevealed) return;
      const picked = Number(b.dataset.pyqOpt);
      if (ui.pyqEliminated?.[q.id]?.[picked]) delete ui.pyqEliminated[q.id][picked];
      if (isExamMode) {
        if (!ui.pyqExamAnswers) ui.pyqExamAnswers = {};
        ui.pyqExamAnswers[q.id] = picked;
        renderPyqRunner();
      } else {
        // Practice Mode: select ONLY — student clicks "Submit Answer" to check!
        ui.pyqSelectedOpt = picked;
        renderPyqRunner();
      }
    });
    b.addEventListener('contextmenu', (e) => {
      if (isRevealed) return;
      e.preventDefault();
      const idx = Number(b.dataset.pyqOpt);
      if (!ui.pyqEliminated) ui.pyqEliminated = {};
      if (!ui.pyqEliminated[q.id]) ui.pyqEliminated[q.id] = {};
      ui.pyqEliminated[q.id][idx] = !ui.pyqEliminated[q.id][idx];
      renderPyqRunner();
    });
  });

  document.getElementById('pyqCheckMcqBtn')?.addEventListener('click', () => {
    if (ui.pyqSelectedOpt === null || ui.pyqSelectedOpt === undefined) return;
    const ok = ui.pyqSelectedOpt === q.answer;
    state.pyqProgress[q.id] = { chapterId: q.chapterId, status: ok ? 'correct' : 'wrong', userAnswer: ui.pyqSelectedOpt };
    logStudyActivity({ pyqs: 1 });
    ui.pyqChecked = true;
    saveState();
    renderPyqRunner();
  });

  el.querySelectorAll('[data-pyq-elim]').forEach(b => b.addEventListener('click', (e) => {
    e.stopPropagation();
    const idx = Number(b.dataset.pyqElim);
    if (!ui.pyqEliminated) ui.pyqEliminated = {};
    if (!ui.pyqEliminated[q.id]) ui.pyqEliminated[q.id] = {};
    ui.pyqEliminated[q.id][idx] = !ui.pyqEliminated[q.id][idx];
    renderPyqRunner();
  }));

  if (isExamMode) {
    document.getElementById('pyqNumInput')?.addEventListener('input', (e) => {
      if (!ui.pyqExamAnswers) ui.pyqExamAnswers = {};
      const val = e.target.value.trim();
      if (val === '') delete ui.pyqExamAnswers[q.id];
      else ui.pyqExamAnswers[q.id] = val;
      // Refresh pill state without stealing input focus
      const pill = el.querySelector(`[data-pyq-jump="${ui.pyqIndex}"]`);
      if (pill) pill.classList.toggle('exam-ans', val !== '');
    });
  } else {
    document.getElementById('pyqCheckNumBtn')?.addEventListener('click', () => {
      const val = document.getElementById('pyqNumInput')?.value.trim();
      if (!val) return;
      const ok = isNumericalMatch(val, q.answer);
      state.pyqProgress[q.id] = { chapterId: q.chapterId, status: ok ? 'correct' : 'wrong', userAnswer: val };
      logStudyActivity({ pyqs: 1 });
      ui.pyqChecked = true;
      saveState();
      renderPyqRunner();
    });
  }

  document.getElementById('pyqNumInput')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      if (isExamMode) document.getElementById('pyqNextBtn')?.click();
      else document.getElementById('pyqCheckNumBtn')?.click();
    }
  });

  document.getElementById('pyqRetryBtn')?.addEventListener('click', () => {
    delete state.pyqProgress[q.id];
    ui.pyqSelectedOpt = null; ui.pyqChecked = false;
    saveState();
    renderPyqRunner();
  });

  document.getElementById('pyqToMistakeBtn')?.addEventListener('click', () => {
    const cname = chName(q.chapterId);
    state.mistakes.unshift({
      id: 'pyqerr-' + Date.now(), subject: q.subject, chapter: cname,
      type: 'Conceptual Gap', question: `[${q.shift} PYQ] ${q.question}`, fix: q.solution,
      resolved: false, convertedToCard: true, createdAt: todayISO()
    });
    state.customCards.unshift({
      id: 'pyqcard-' + Date.now(), chapterId: q.chapterId, subject: q.subject,
      chapter: cname, tag: 'JEE Trap', front: `[${q.shift} PYQ] ${q.question}`, back: q.solution
    });
    saveState(); updateDueBadge();
    showToast(isHi() ? 'मिस्टेक नोटबुक और फ्लैशकार्ड्स में सहेजा गया!' : 'Saved to Mistake Notebook & Flashcards!');
  });

  document.getElementById('pyqPrevBtn')?.addEventListener('click', () => {
    if (ui.pyqIndex > 0) { ui.pyqIndex--; ui.pyqSelectedOpt = null; ui.pyqChecked = false; renderPyqRunner(); }
  });
  document.getElementById('pyqNextBtn')?.addEventListener('click', () => {
    if (ui.pyqIndex < filtered.length - 1) { ui.pyqIndex++; ui.pyqSelectedOpt = null; ui.pyqChecked = false; renderPyqRunner(); }
  });
}

function wirePyqRunnerCommon() {
  document.getElementById('pyqBackBtn')?.addEventListener('click', () => {
    ui.pyqMode = 'browser';
    renderPyqView();
  });
  document.querySelectorAll('#pyqPracticeExamToggle [data-pyq-pmode]').forEach(btn => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.pyqPmode;
      if (ui.pyqPracticeMode === next) return;
      ui.pyqPracticeMode = next;
      ui.pyqSelectedOpt = null;
      ui.pyqChecked = false;
      if (next === 'exam') {
        ui.pyqExamAnswers = {};
        ui.pyqExamSubmitted = false;
        ui.pyqExamStartedAt = Date.now();
        ui.pyqExamEndedAt = null;
        ui.pyqIndex = 0;
        showToast(isHi() ? 'एग्जाम मोड शुरू — सबमिट करने पर परिणाम दिखेगा!' : 'Exam Mode active — results & solutions unlock on Submit!');
      } else {
        ui.pyqExamSubmitted = false;
      }
      renderPyqRunner();
    });
  });
  document.querySelectorAll('#pyqYearTabs .seg-btn').forEach(b => b.addEventListener('click', () => {
    ui.pyqYearFilter = b.dataset.yf;
    ui.pyqIndex = 0; ui.pyqSelectedOpt = null; ui.pyqChecked = false;
    if (ui.pyqPracticeMode === 'exam') { ui.pyqExamAnswers = {}; ui.pyqExamSubmitted = false; ui.pyqExamStartedAt = Date.now(); }
    renderPyqRunner();
  }));
  document.getElementById('pyqLaunchCbtBtn')?.addEventListener('click', () => {
    startChapterTimedCbt(ui.pyqActiveChapterId);
  });
  document.getElementById('pyqRoughSheetBtn')?.addEventListener('click', () => {
    toggleRoughSheet();
  });
}

async function startChapterTimedCbt(chapterId) {
  const list = await loadChapterPyqs(chapterId);
  if (!list.length) return;
  // Prioritize latest 2026-2025 questions: pick top 25 (20 MCQ + 5 Numerical if available)
  const mcqs = list.filter(q => q.type === 'mcq').slice(0, 20);
  const nums = list.filter(q => q.type === 'num').slice(0, 5);
  const picked = [...mcqs, ...nums];
  if (picked.length < 25) {
    for (const q of list) {
      if (!picked.includes(q)) picked.push(q);
      if (picked.length === 25) break;
    }
  }
  const cname = chName(chapterId);
  const syntheticTest = {
    id: `chap-cbt-${chapterId}`,
    title: `${cname} — Latest 25Q PYQ CBT`,
    durationMinutes: 45,
    totalMarks: picked.length * 4,
    questions: picked.map(q => ({ ...q, chapter: cname }))
  };
  cbt = {
    test: syntheticTest, index: 0, remainingSecs: 45 * 60, startedAt: Date.now(), qEnteredAt: Date.now(),
    responses: {}, marked: {}, visited: { [syntheticTest.questions[0].id]: true }, timeSpent: {}, timerInterval: null
  };
  document.getElementById('cbtTestTitle').textContent = syntheticTest.title;
  document.getElementById('cbtOverlay').hidden = false;
  document.body.style.overflow = 'hidden';
  pushNavHistory(false, 'cbt');
  updateCbtTimerDisplay();
  cbt.timerInterval = setInterval(() => {
    cbt.remainingSecs--;
    updateCbtTimerDisplay();
    if (cbt.remainingSecs <= 0) submitCbtMock(true);
  }, 1000);
  renderCbtQuestion();
}

// ==================== MODALS ====================
function openModal(html, opts = {}) {
  const backdrop = document.getElementById('modalBackdrop');
  const content = document.getElementById('modalContent');
  content.classList.toggle('modal-wide', !!opts.wide);
  content.innerHTML = html;
  backdrop.hidden = false;
  pushNavHistory(false, 'modal');
  if (!opts.noAutoFocus) content.querySelector('input, textarea, select')?.focus();
}
function closeModal(silent = false) {
  const bd = document.getElementById('modalBackdrop');
  const wasOpen = bd && !bd.hidden;
  if (bd) bd.hidden = true;
  if (wasOpen && !silent) pushNavHistory(true);
}

function showOmrCompanionModal(defaultPaperName = 'Official NTA Mock / PYP') {
  openModal(`
    <h2>${isHi() ? 'बाहरी NTA मॉक / PYP ऑटो-एनालाइज़र' : 'External NTA Mock / PYP Auto-Analyzer'}</h2>
    <p style="font-size:12.5px;color:var(--ink-secondary);margin-bottom:14px;">
      ${isHi() ? 'प्रत्येक विषय में सही और गलत प्रश्नों की संख्या दर्ज करें — +4/−1 स्कोर, पर्सेन्टाइल और ग्राफ़ स्वतः तैयार हो जाएगा!' : 'Enter Correct & Wrong counts per subject (out of 25 Qs each) for instant +4/−1 scoring, percentile & chart.'}
    </p>
    <form class="form-grid" id="omrAnalyzeForm">
      <div class="form-row-2">
        <div><label class="field-label">${isHi() ? 'पेपर का नाम' : 'Paper / Shift Name'}</label><input name="name" class="field-input" style="width:100%;" value="${escapeHTML(defaultPaperName)}" required /></div>
        <div><label class="field-label">${isHi() ? 'तिथि' : 'Date'}</label><input type="date" name="date" class="field-input" style="width:100%;" value="${todayISO()}" required /></div>
      </div>
      <div class="form-row-3">
        <div><label class="field-label">${subjLabel('physics')} ✓</label><input type="number" name="pC" min="0" max="25" value="18" class="field-input" style="width:100%;" required /></div>
        <div><label class="field-label">${subjLabel('physics')} ✕</label><input type="number" name="pW" min="0" max="25" value="3" class="field-input" style="width:100%;" required /></div>
        <div><label class="field-label">${isHi() ? 'समय (मिनट)' : 'Time (m)'}</label><input type="number" name="pT" min="0" max="180" value="55" class="field-input" style="width:100%;" /></div>
      </div>
      <div class="form-row-3">
        <div><label class="field-label">${subjLabel('chemistry')} ✓</label><input type="number" name="cC" min="0" max="25" value="19" class="field-input" style="width:100%;" required /></div>
        <div><label class="field-label">${subjLabel('chemistry')} ✕</label><input type="number" name="cW" min="0" max="25" value="2" class="field-input" style="width:100%;" required /></div>
        <div><label class="field-label">${isHi() ? 'समय (मिनट)' : 'Time (m)'}</label><input type="number" name="cT" min="0" max="180" value="45" class="field-input" style="width:100%;" /></div>
      </div>
      <div class="form-row-3">
        <div><label class="field-label">${subjLabel('maths')} ✓</label><input type="number" name="mC" min="0" max="25" value="12" class="field-input" style="width:100%;" required /></div>
        <div><label class="field-label">${subjLabel('maths')} ✕</label><input type="number" name="mW" min="0" max="25" value="4" class="field-input" style="width:100%;" required /></div>
        <div><label class="field-label">${isHi() ? 'समय (मिनट)' : 'Time (m)'}</label><input type="number" name="mT" min="0" max="180" value="80" class="field-input" style="width:100%;" /></div>
      </div>
      <div><label class="field-label">${isHi() ? 'कमज़ोर अध्याय (वैकल्पिक)' : 'Weak Chapters (comma-separated, optional)'}</label><input name="weakChaps" class="field-input" style="width:100%;" /></div>
      <div class="modal-actions">
        <button type="button" class="btn btn-ghost" id="cancelModalBtn">${isHi() ? 'रद्द करें' : 'Cancel'}</button>
        <button type="submit" class="btn btn-primary">${isHi() ? 'विश्लेषण करें →' : 'Generate Auto-Analysis →'}</button>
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
    const pS = pC * 4 - pW, cS = cC * 4 - cW, mS = mC * 4 - mW, total = pS + cS + mS;
    const totC = pC + cC + mC, totW = pW + cW + mW, totAtt = totC + totW;
    const accuracy = totAtt ? Math.round((totC / totAtt) * 100) : 0;
    const weakList = String(fd.get('weakChaps') || '').split(',').map(s => s.trim()).filter(Boolean).map(name => {
      const match = SYLLABUS_DATA.find(ch => ch.name.toLowerCase().includes(name.toLowerCase()));
      return { chapterId: match ? match.id : 'phy-modern', chapter: match ? match.name : name, subject: match ? match.subject : 'physics', correct: 0, wrong: 1, skipped: 0, time: 0 };
    });
    const reportId = 'rep-' + Date.now();
    state.mockReports.unshift({
      id: reportId, testId: 'external-omr', name: fd.get('name').trim(), date: fd.get('date'),
      rawScore: total, maxMarks: 300, scaledPhy: pS, scaledChem: cS, scaledMath: mS, scaledTotal: total,
      accuracy, totalCorrect: totC, totalWrong: totW, totalSkipped: Math.max(0, 75 - totAtt), totalQuestions: 75,
      totalTimeSecs: pT + cT + mT,
      subjStats: {
        physics: { score: pS, max: 100, correct: pC, wrong: pW, skipped: Math.max(0, 25 - pC - pW), time: pT },
        chemistry: { score: cS, max: 100, correct: cC, wrong: cW, skipped: Math.max(0, 25 - cC - cW), time: cT },
        maths: { score: mS, max: 100, correct: mC, wrong: mW, skipped: Math.max(0, 25 - mC - mW), time: mT }
      },
      chapterStats: weakList, questionResults: [], importedToMistakes: false
    });
    state.mocks.push({ id: 'mk-' + Date.now(), reportId, name: fd.get('name').trim(), date: fd.get('date'), phy: pS, chem: cS, math: mS, accuracy, notes: `OMR (${totC}✓/${totW}✕)` });
    saveState(); closeModal();
    ui.activeReportId = reportId; ui.mocksSubtab = 'auto-report';
    showToast(isHi() ? 'मॉक विश्लेषित!' : 'External NTA Mock auto-analyzed!');
    renderCurrentView();
  };
}

function showAddNoteModal() {
  openModal(`
    <h2>${isHi() ? 'कस्टम सूत्र जोड़ें' : 'Add Custom Formula / Note'}</h2>
    <form class="form-grid" id="addNoteForm">
      <div class="form-row-2">
        <div><label class="field-label">${isHi() ? 'विषय' : 'Subject'}</label><select name="subject" class="select-input" style="width:100%;"><option value="physics">${subjLabel('physics')}</option><option value="chemistry">${subjLabel('chemistry')}</option><option value="maths">${subjLabel('maths')}</option></select></div>
        <div><label class="field-label">${isHi() ? 'अध्याय' : 'Chapter'}</label><input name="chapterTitle" class="field-input" style="width:100%;" required /></div>
      </div>
      <div><label class="field-label">${isHi() ? 'शीर्षक' : 'Formula Title'}</label><input name="label" class="field-input" style="width:100%;" required /></div>
      <div><label class="field-label">${isHi() ? 'सूत्र ($LaTeX$ सहित)' : 'Formula (supports $LaTeX$)'}</label><input name="formula" class="field-input" style="width:100%;" required /></div>
      <div><label class="field-label">${isHi() ? 'नोट / ट्रिक' : 'Condition / Trap Note'}</label><textarea name="note" class="field-textarea"></textarea></div>
      <div class="modal-actions"><button type="button" class="btn btn-ghost" id="cancelModalBtn">${isHi() ? 'रद्द' : 'Cancel'}</button><button type="submit" class="btn btn-primary">${isHi() ? 'सहेजें' : 'Save'}</button></div>
    </form>
  `);
  document.getElementById('cancelModalBtn').onclick = closeModal;
  document.getElementById('addNoteForm').onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    state.customNotes.unshift({ id: 'cn-' + Date.now(), subject: fd.get('subject'), chapterTitle: fd.get('chapterTitle').trim(), label: fd.get('label').trim(), formula: fd.get('formula').trim(), note: fd.get('note').trim() });
    saveState(); closeModal(); renderNotes();
  };
}

function showAddCardModal(defaultChapterId = null) {
  const chOptions = SYLLABUS_DATA.map(c => `<option value="${c.id}" ${c.id === defaultChapterId ? 'selected' : ''}>${escapeHTML(chName(c.id, c.name))}</option>`).join('');
  openModal(`
    <h2>${isHi() ? 'नया फ्लैशकार्ड बनाएँ' : 'Create Active-Recall Flashcard'}</h2>
    <form class="form-grid" id="addCardForm">
      <div class="form-row-2">
        <div><label class="field-label">${isHi() ? 'अध्याय' : 'Chapter'}</label><select name="chapterId" class="select-input" style="width:100%;">${chOptions}</select></div>
        <div><label class="field-label">${isHi() ? 'श्रेणी' : 'Tag'}</label><select name="tag" class="select-input" style="width:100%;"><option value="Formula">Formula</option><option value="JEE Trap">JEE Trap</option><option value="Concept">Concept</option><option value="Reaction">Reaction</option><option value="Shortcut">Shortcut</option></select></div>
      </div>
      <div><label class="field-label">${isHi() ? 'प्रश्न (Front)' : 'Front (Question — $LaTeX$)'}</label><textarea name="front" class="field-textarea" required></textarea></div>
      <div><label class="field-label">${isHi() ? 'उत्तर (Back)' : 'Back (Answer — $LaTeX$)'}</label><textarea name="back" class="field-textarea" required></textarea></div>
      <div class="modal-actions"><button type="button" class="btn btn-ghost" id="cancelModalBtn">${isHi() ? 'रद्द' : 'Cancel'}</button><button type="submit" class="btn btn-primary">${isHi() ? 'जोड़ें' : 'Add Card'}</button></div>
    </form>
  `);
  document.getElementById('cancelModalBtn').onclick = closeModal;
  document.getElementById('addCardForm').onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const ch = SYLLABUS_DATA.find(c => c.id === fd.get('chapterId')) || SYLLABUS_DATA[0];
    const id = 'cc-' + Date.now();
    state.customCards.unshift({ id, chapterId: ch.id, subject: ch.subject, chapter: ch.name, tag: fd.get('tag'), front: fd.get('front').trim(), back: fd.get('back').trim() });
    ui.fcCurrentId = id; ui.fcFlipped = false;
    saveState(); closeModal(); renderCurrentView();
  };
}

function showAddMockModal() {
  openModal(`
    <h2>${isHi() ? 'मॉक स्कोर दर्ज करें (/ 300)' : 'Manual Mock Score Log (/ 300)'}</h2>
    <form class="form-grid" id="addMockForm">
      <div class="form-row-2">
        <div><label class="field-label">${isHi() ? 'टेस्ट नाम' : 'Test Name'}</label><input name="name" class="field-input" style="width:100%;" required /></div>
        <div><label class="field-label">${isHi() ? 'तिथि' : 'Date'}</label><input type="date" name="date" class="field-input" style="width:100%;" value="${todayISO()}" required /></div>
      </div>
      <div class="form-row-3">
        <div><label class="field-label">${subjLabel('physics')}</label><input type="number" name="phy" min="-25" max="100" class="field-input" style="width:100%;" required /></div>
        <div><label class="field-label">${subjLabel('chemistry')}</label><input type="number" name="chem" min="-25" max="100" class="field-input" style="width:100%;" required /></div>
        <div><label class="field-label">${subjLabel('maths')}</label><input type="number" name="math" min="-25" max="100" class="field-input" style="width:100%;" required /></div>
      </div>
      <div class="form-row-2">
        <div><label class="field-label">${isHi() ? 'सटीकता %' : 'Accuracy %'}</label><input type="number" name="accuracy" min="0" max="100" class="field-input" style="width:100%;" /></div>
        <div><label class="field-label">${isHi() ? 'मुख्य नोट' : 'Takeaway'}</label><input name="notes" class="field-input" style="width:100%;" /></div>
      </div>
      <div class="modal-actions"><button type="button" class="btn btn-ghost" id="cancelModalBtn">${isHi() ? 'रद्द' : 'Cancel'}</button><button type="submit" class="btn btn-primary">${isHi() ? 'सहेजें' : 'Save'}</button></div>
    </form>
  `);
  document.getElementById('cancelModalBtn').onclick = closeModal;
  document.getElementById('addMockForm').onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    state.mocks.push({ id: 'mk-' + Date.now(), name: fd.get('name').trim(), date: fd.get('date'), phy: Number(fd.get('phy')), chem: Number(fd.get('chem')), math: Number(fd.get('math')), accuracy: fd.get('accuracy') ? Number(fd.get('accuracy')) : null, notes: fd.get('notes').trim() });
    saveState(); closeModal(); ui.mocksSubtab = 'mock-log'; renderCurrentView();
  };
}

function showAddMistakeModal() {
  openModal(`
    <h2>${isHi() ? 'गलती / मिस्टेक दर्ज करें' : 'Log a Mistake / Exam Trap'}</h2>
    <form class="form-grid" id="addMistakeForm">
      <div class="form-row-2">
        <div><label class="field-label">${isHi() ? 'विषय' : 'Subject'}</label><select name="subject" class="select-input" style="width:100%;"><option value="physics">${subjLabel('physics')}</option><option value="chemistry">${subjLabel('chemistry')}</option><option value="maths">${subjLabel('maths')}</option></select></div>
        <div><label class="field-label">${isHi() ? 'त्रुटि प्रकार' : 'Error Type'}</label><select name="type" class="select-input" style="width:100%;">${ERROR_TYPES.map(tp => `<option value="${tp}">${escapeHTML(errTypeLabel(tp))}</option>`).join('')}</select></div>
      </div>
      <div><label class="field-label">${isHi() ? 'अध्याय' : 'Chapter'}</label><input name="chapter" class="field-input" style="width:100%;" required /></div>
      <div><label class="field-label">${isHi() ? 'क्या गलती हुई' : 'What Went Wrong ($LaTeX$)'}</label><textarea name="question" class="field-textarea" required></textarea></div>
      <div><label class="field-label">${isHi() ? 'सही नियम / सुधार' : 'The Fix / Rule ($LaTeX$)'}</label><textarea name="fix" class="field-textarea" required></textarea></div>
      <div class="modal-actions"><button type="button" class="btn btn-ghost" id="cancelModalBtn">${isHi() ? 'रद्द' : 'Cancel'}</button><button type="submit" class="btn btn-primary">${isHi() ? 'सहेजें' : 'Save'}</button></div>
    </form>
  `);
  document.getElementById('cancelModalBtn').onclick = closeModal;
  document.getElementById('addMistakeForm').onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    state.mistakes.unshift({ id: 'err-' + Date.now(), subject: fd.get('subject'), chapter: fd.get('chapter').trim(), type: fd.get('type'), question: fd.get('question').trim(), fix: fd.get('fix').trim(), resolved: false, convertedToCard: false, createdAt: todayISO() });
    saveState(); closeModal(); ui.mocksSubtab = 'mistake-log'; renderCurrentView();
  };
}

function showTargetDateModal() {
  openModal(`
    <h2>${isHi() ? 'परीक्षा की लक्ष्य तिथि चुनें' : 'Set Target JEE Main Jan 2027 Date'}</h2>
    <form class="form-grid" id="targetDateForm">
      <div><label class="field-label">${isHi() ? 'परीक्षा तिथि' : 'Exam Date'}</label><input type="date" name="targetDate" class="field-input" style="width:100%;" value="${state.targetDate}" required /></div>
      <div class="modal-actions"><button type="button" class="btn btn-ghost" id="cancelModalBtn">${isHi() ? 'रद्द' : 'Cancel'}</button><button type="submit" class="btn btn-primary">${isHi() ? 'अपडेट करें' : 'Update'}</button></div>
    </form>
  `);
  document.getElementById('cancelModalBtn').onclick = closeModal;
  document.getElementById('targetDateForm').onsubmit = (e) => {
    e.preventDefault();
    state.targetDate = new FormData(e.target).get('targetDate');
    saveState(); updateCountdown(); closeModal();
  };
}

async function showWeightageMatrixModal() {
  openModal(`
    <h2 style="margin-bottom:4px;">28-Shift Real Weightage &amp; Blind-Spot Matrix</h2>
    <p class="subtitle" style="margin-bottom:12px;">Live frequency computed from our 2,134 actual 2025–2026 NTA shift questions vs. your current mastery.</p>
    <div id="roiMatrixBody"><div class="empty-state" style="padding:28px;">Analyzing 28 real NTA shifts…</div></div>
  `);
  await ensureRealPyqs();

  const counts = {};
  for (const q of REAL_VERIFIED_PYQS) {
    counts[q.chapterId] = (counts[q.chapterId] || 0) + 1;
  }
  const maxFreq = Math.max(1, ...Object.values(counts));
  const rowsAll = SYLLABUS_DATA.map(ch => {
    const cs = getChapterState(ch.id);
    const freq = counts[ch.id] || 0;
    const perShift = (freq / 28).toFixed(2);
    const conf = cs.confidence || 3;
    const isHighFreq = freq >= 34;
    const isStrong = cs.status === 'mastered' || (cs.status === 'done' && conf >= 4);
    const quad = isHighFreq && !isStrong ? 'blindspot' : isHighFreq && isStrong ? 'fortress' : !isHighFreq && !isStrong ? 'medium' : 'bonus';
    return { ...ch, cs, freq, perShift, conf, quad };
  }).sort((a, b) => b.freq - a.freq);

  let subjFilter = 'all';
  let quadFilter = 'all';
  const body = document.getElementById('roiMatrixBody');
  const renderMatrix = () => {
    if (!body) return;
    const blind = rowsAll.filter(r => r.quad === 'blindspot').length;
    const fort = rowsAll.filter(r => r.quad === 'fortress').length;
    const med = rowsAll.filter(r => r.quad === 'medium').length;
    const bon = rowsAll.filter(r => r.quad === 'bonus').length;
    const filtered = rowsAll.filter(r => {
      if (subjFilter !== 'all' && r.subject !== subjFilter) return false;
      if (quadFilter !== 'all' && r.quad !== quadFilter) return false;
      return true;
    });
    body.innerHTML = `
      <div class="roi-quad-strip">
        <div class="roi-quad-box"><span>Blind Spots</span><strong style="color:var(--danger);">${blind}</strong></div>
        <div class="roi-quad-box"><span>Fortress</span><strong style="color:var(--success);">${fort}</strong></div>
        <div class="roi-quad-box"><span>Targets</span><strong>${med}</strong></div>
        <div class="roi-quad-box"><span>Bonus Done</span><strong>${bon}</strong></div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:space-between;align-items:center;">
        <div class="segmented" id="roiSubjSeg">
          <button type="button" class="seg-btn ${subjFilter === 'all' ? 'active' : ''}" data-rsub="all">All</button>
          <button type="button" class="seg-btn ${subjFilter === 'physics' ? 'active' : ''}" data-rsub="physics">Phy</button>
          <button type="button" class="seg-btn ${subjFilter === 'chemistry' ? 'active' : ''}" data-rsub="chemistry">Chem</button>
          <button type="button" class="seg-btn ${subjFilter === 'maths' ? 'active' : ''}" data-rsub="maths">Math</button>
        </div>
        <select id="roiQuadSel" class="select-input">
          <option value="all" ${quadFilter === 'all' ? 'selected' : ''}>All Chapters (Sorted by Real NTA Freq)</option>
          <option value="blindspot" ${quadFilter === 'blindspot' ? 'selected' : ''}>High-Yield Blind Spots First (${blind})</option>
          <option value="fortress" ${quadFilter === 'fortress' ? 'selected' : ''}>Fortress Mastered (${fort})</option>
        </select>
      </div>
      <div class="roi-matrix-list">
        ${filtered.map(r => `
          <div class="roi-matrix-row ${r.quad === 'blindspot' ? 'blindspot' : ''}">
            <div style="min-width:0;">
              <div class="qj-row-title">${escapeHTML(chName(r.id, r.name))}</div>
              <div class="qj-row-meta">
                ${subjLabel(r.subject)} · <strong>${r.freq} Qs</strong> across 28 shifts (~${r.perShift}/shift) · Conf ${r.conf}/5
                ${r.quad === 'blindspot' ? ' · <strong style="color:var(--danger);">BLIND SPOT</strong>' : ''}
              </div>
              <div class="roi-bar-track"><div class="roi-bar-fill" style="width:${Math.round((r.freq / maxFreq) * 100)}%"></div></div>
            </div>
            <div style="display:flex;gap:5px;flex-shrink:0;">
              <button type="button" class="btn btn-secondary btn-sm" data-roi-note="${r.id}">Notes</button>
              <button type="button" class="btn btn-ghost btn-sm" data-roi-pyq="${r.id}">PYQs</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
    body.querySelectorAll('[data-rsub]').forEach(b => b.addEventListener('click', () => { subjFilter = b.dataset.rsub; renderMatrix(); }));
    document.getElementById('roiQuadSel')?.addEventListener('change', (e) => { quadFilter = e.target.value; renderMatrix(); });
    body.querySelectorAll('[data-roi-note]').forEach(b => b.addEventListener('click', () => { closeModal(true); openShortNote(b.dataset.roiNote); }));
    body.querySelectorAll('[data-roi-pyq]').forEach(b => b.addEventListener('click', () => { closeModal(true); openChapterPyq(b.dataset.roiPyq, 'all'); }));
  };
  renderMatrix();
}

function showQuickJumpModal() {
  openModal(`
    <h2 style="margin-bottom:4px;">${isHi() ? 'क्विक जंप — कोई भी अध्याय या टूल खोजें' : 'Quick Jump — Chapters, Labs & Tools'}</h2>
    <p class="subtitle" style="margin-bottom:12px;">${isHi() ? 'अध्याय, लैब या अभ्यास टूल का नाम टाइप करें (↑ ↓ Enter)।' : 'Jump straight to any of 63 chapters, 63 live Concept Labs, Exam-Eve Cram, Chains, Constants, or Theme Studio (↑ ↓ Enter).'}</p>
    <input type="search" id="qjSearchInput" class="field-input" style="width:100%;" placeholder="${isHi() ? 'उदा. Electrochemistry, Exam-Eve, Chains, Constants, Theme...' : 'e.g. Electrochemistry, Exam-Eve, Chains, Constants, Theme...'}" autocomplete="off" />
    <div id="qjResultsList" class="qj-list"></div>
  `);

  const input = document.getElementById('qjSearchInput');
  const listEl = document.getElementById('qjResultsList');
  let activeIdx = 0;

  const jumpToFormulaSheet = async (sheetId) => {
    closeModal(true);
    openFormulaSheet(sheetId);
  };

  const quickTools = [
    { id: 'eve', title: '⚡ Exam-Eve "Last 30 Minutes" Hyper-Cram (100 Facts)', meta: '30-min countdown · Top 100 must-not-forget formulas & traps', keys: 'exam eve cram last 30 min hyper' },
    { id: 'digest', title: '☀ Smart 15-Min Daily Revision Digest (10 Steps)', meta: '4 due flashcards + 3 mistakes/traps + 3 weak-chapter formulas', keys: 'daily digest morning warmup 15 min revision' },
    { id: 'sprint', title: 'Daily 10-Q Adaptive NTA PYQ Sprint', meta: '20-min timed · 3 Phy + 4 Chem + 3 Math from weakest chapters', keys: 'daily sprint adaptive pyq 10' },
    { id: 'matrix', title: '28-Shift Real Weightage & Blind-Spot Matrix', meta: 'Real frequency from 2,134 NTA shift Qs vs your confidence', keys: 'weightage roi blind spot matrix shifts' },
    { id: 'statements', title: 'NTA Statement I/II & Assertion-Reason Sniper (150 Qs)', meta: 'Physics (60) · Chemistry (65) · Maths (25) NCERT traps', keys: 'statement assertion reason sniper trap' },
    { id: 'match', title: 'NTA Match-the-List Matrix Trainer (60 Qs)', meta: 'List-I ↔ List-II across Physics (20), Chemistry (20), Maths (20)', keys: 'match list column matrix pair' },
    { id: 'nvt', title: 'NTA Section-B Integer (NVT) Sprint (100 Qs)', meta: 'Exact integer answers (+4/−1) with keypad & Rough Sheet across all 63 chapters', keys: 'nvt integer numerical section b sprint' },
    { id: 'chains', title: '40 Multi-Step Organic Synthesis Chains (A → B → C → D)', meta: '136 interactive NCERT conversion steps', keys: 'organic synthesis chains conversion' },
    { id: 'ncert', title: '110 NCERT Organic Reagent & Inorganic Colour Drills', meta: '60 Organic + 50 Inorganic rapid-fire traps', keys: 'ncert reagent inorganic colour test' },
    { id: 'fix', title: '↺ Launch "Fix My Mistakes" Auto-CBT', meta: 'Targeted timed test from your wrong Qs & weak chapters', keys: 'fix mistakes error cbt wrong' },
    { id: 'theme', title: 'Theme & Appearance Studio (24 Presets + Custom Colours)', meta: 'Dark/Light presets, live Background/Surface/Text/Accent hex pickers, text size & corners', keys: 'theme dark light color colour custom appearance nord gruvbox mocha midnight' },
    { id: 'constants', title: 'Physical Constants & Universal Values (K)', meta: 'Instant lookup for h, c, G, kB, R, ε₀, μ₀, e, NA, F & conversions', keys: 'constants physical values planck boltzmann rydberg gas constant k' },
    { id: 'periodic', title: 'Interactive JEE Periodic Table & NCERT Traps (P)', meta: 'All 118 elements · Electronic configs, oxidation states & IE/EA/Radius anomalies', keys: 'periodic table elements chemistry d block f block lanthanoid anomalies p' },
    { id: 'zen', title: 'Toggle Zen Focus Mode ([)', meta: 'Collapse or expand desktop sidebar for distraction-free reading width', keys: 'zen focus sidebar collapse hide full width' }
  ];

  const syncActiveRow = () => {
    const rowEls = [...listEl.querySelectorAll('.qj-row')];
    if (!rowEls.length) return;
    activeIdx = Math.max(0, Math.min(activeIdx, rowEls.length - 1));
    rowEls.forEach((r, i) => r.classList.toggle('qj-active', i === activeIdx));
    rowEls[activeIdx]?.scrollIntoView({ block: 'nearest' });
  };

  const renderResults = (query) => {
    const q = query.trim().toLowerCase();
    const matchedTools = quickTools.filter(tl => !q || `${tl.title} ${tl.meta} ${tl.keys}`.toLowerCase().includes(q));
    const matchedPacks = EXTRA_FORMULA_SHEETS.filter(p => !q || `${p.title} ${p.summary} ${p.subject}`.toLowerCase().includes(q));
    const matchedChaps = SYLLABUS_DATA.filter(ch => {
      if (!q) return true;
      const hi = CHAPTER_HI[ch.id]?.name || '';
      const labTag = CONCEPT_LAB_CHAPTERS.has(ch.id) ? 'interactive lab simulator' : '';
      return `${ch.name} ${ch.topic} ${ch.subject} ${hi} ${labTag}`.toLowerCase().includes(q);
    }).slice(0, q ? 20 : 10);

    const rows = [];
    const recents = !q && Array.isArray(state.recentItems) ? state.recentItems.slice(0, 3) : [];
    if (recents.length) {
      rows.push(`<div class="qj-section-lbl">${isHi() ? 'हाल ही में देखे गए' : 'Recently Visited'}</div>`);
      recents.forEach(item => {
        const attr = item.kind === 'sn' ? `data-qj-sn="${item.id}"`
          : item.kind === 'fs' ? `data-qj-fs="${item.id}"`
          : item.kind === 'fc' ? `data-qj-fc="${item.id}"`
          : `data-qj-pyq="${item.id}"`;
        rows.push(`
          <div class="qj-row">
            <div style="min-width:0;">
              <div class="qj-row-title">${escapeHTML(item.title)}</div>
              <div class="qj-row-meta">${escapeHTML(item.badge || 'Recent')}</div>
            </div>
            <div class="qj-row-actions">
              <button class="btn btn-primary btn-sm" ${attr}>Resume →</button>
            </div>
          </div>
        `);
      });
    }

    if (matchedTools.length) {
      rows.push(`<div class="qj-section-lbl">${isHi() ? 'तुरंत टूल' : 'Quick Tools'}</div>`);
      matchedTools.slice(0, q ? 5 : 4).forEach(tl => {
        rows.push(`
          <div class="qj-row">
            <div style="min-width:0;">
              <div class="qj-row-title">${escapeHTML(tl.title)}</div>
              <div class="qj-row-meta">${escapeHTML(tl.meta)}</div>
            </div>
            <div class="qj-row-actions">
              <button class="btn btn-primary btn-sm" data-qj-tool="${tl.id}">Launch →</button>
            </div>
          </div>
        `);
      });
    }
    if (q && matchedPacks.length) {
      rows.push(`<div class="qj-section-lbl">${isHi() ? 'मास्टर फॉर्मूला पैक' : 'Master Formula Packs'}</div>`);
      matchedPacks.forEach(p => {
        rows.push(`
          <div class="qj-row">
            <div style="min-width:0;">
              <div class="qj-row-title">${escapeHTML(p.title)}</div>
              <div class="qj-row-meta">${subjLabel(p.subject)} · Master Cheat Pack · ${p.items.length} formulas</div>
            </div>
            <div class="qj-row-actions">
              <button class="btn btn-primary btn-sm" data-qj-fs="${p.id}">Open Sheet →</button>
            </div>
          </div>
        `);
      });
    }
    if (matchedChaps.length) {
      rows.push(`<div class="qj-section-lbl">${isHi() ? 'अध्याय (63)' : 'Chapters (63)'}</div>`);
      matchedChaps.forEach(ch => {
        const hasLab = CONCEPT_LAB_CHAPTERS.has(ch.id);
        rows.push(`
          <div class="qj-row">
            <div style="min-width:0;">
              <div class="qj-row-title">${escapeHTML(chName(ch.id, ch.name))}${hasLab ? ' <span class="tag tier1" style="font-size:10px;padding:1px 6px;margin-left:4px;">LIVE LAB</span>' : ''}</div>
              <div class="qj-row-meta">${subjLabel(ch.subject)} · Tier ${ch.weight} · ${ch.avgQs} Qs/shift</div>
            </div>
            <div class="qj-row-actions">
              <button class="btn btn-secondary btn-sm" data-qj-sn="${ch.id}">Notes</button>
              <button class="btn btn-secondary btn-sm" data-qj-fs="chfs-${ch.id}">Formulas</button>
              <button class="btn btn-secondary btn-sm" data-qj-fc="${ch.id}">Cards</button>
              <button class="btn btn-ghost btn-sm" data-qj-pyq="${ch.id}">PYQs</button>
            </div>
          </div>
        `);
      });
    }

    listEl.innerHTML = rows.length
      ? rows.join('')
      : `<div class="empty-state" style="padding:20px;">${isHi() ? 'कोई अध्याय नहीं मिला।' : 'No matching chapters found.'}</div>`;
    activeIdx = 0;
    syncActiveRow();
  };

  renderResults('');
  input.focus();
  input.addEventListener('input', (e) => renderResults(e.target.value));
  input.addEventListener('keydown', (e) => {
    const rowEls = [...listEl.querySelectorAll('.qj-row')];
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      activeIdx = Math.min(rowEls.length - 1, activeIdx + 1);
      syncActiveRow();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      activeIdx = Math.max(0, activeIdx - 1);
      syncActiveRow();
    } else if (e.key === 'Enter') {
      const targetRow = rowEls[activeIdx] || rowEls[0];
      const btn = targetRow?.querySelector('button');
      if (btn) { e.preventDefault(); btn.click(); }
    }
  });
  listEl.addEventListener('click', (e) => {
    const tl = e.target.closest('[data-qj-tool]');
    if (tl) {
      closeModal(true);
      const id = tl.dataset.qjTool;
      if (id === 'eve') openExamEveMode();
      else if (id === 'digest') launchDailyRevisionDigest();
      else if (id === 'sprint') launchDailyAdaptiveSprint();
      else if (id === 'matrix') showWeightageMatrixModal();
      else if (id === 'statements') openStatementDrills('all');
      else if (id === 'match') { ui.pyqMode = 'browser'; ui.pyqBank = 'match'; switchView('pyq'); }
      else if (id === 'nvt') { ui.pyqMode = 'browser'; ui.pyqBank = 'nvt'; switchView('pyq'); }
      else if (id === 'chains') { ui.pyqMode = 'browser'; ui.pyqBank = 'chains'; switchView('pyq'); }
      else if (id === 'ncert') openNcertDrills('organic');
      else if (id === 'fix') launchFixMyMistakesCbt();
      else if (id === 'theme') showThemeStudio();
      else if (id === 'constants') showConstantsModal();
      else if (id === 'periodic') showPeriodicTableModal();
      else if (id === 'zen') toggleZenSidebar();
      return;
    }
    const sn = e.target.closest('[data-qj-sn]');
    if (sn) { closeModal(true); openShortNote(sn.dataset.qjSn); return; }
    const fs = e.target.closest('[data-qj-fs]');
    if (fs) { jumpToFormulaSheet(fs.dataset.qjFs); return; }
    const fc = e.target.closest('[data-qj-fc]');
    if (fc) { closeModal(true); openChapterDeck(fc.dataset.qjFc, false); return; }
    const pyq = e.target.closest('[data-qj-pyq]');
    if (pyq) { closeModal(true); openChapterPyq(pyq.dataset.qjPyq, 'latest'); return; }
  });
}

// ==================== AUTOMATIC CLOUD SYNC UI ====================
function updateSyncIndicators(info = getSyncInfo()) {
  const sDot = document.getElementById('sidebarSyncDot');
  const sLbl = document.getElementById('sidebarSyncLabel');
  const hDot = document.getElementById('heroSyncDot');
  const hLbl = document.getElementById('heroSyncLabel');
  const mDot = document.getElementById('mobileSyncDot');

  const status = info.status || 'local';
  const labels = {
    synced: { sb: isHi() ? 'सिंक ✓' : 'Synced', hero: isHi() ? 'क्लाउड सिंक सक्रिय' : 'Cloud Synced' },
    syncing: { sb: isHi() ? 'सिंक हो रहा…' : 'Syncing…', hero: isHi() ? 'सिंक हो रहा है…' : 'Syncing…' },
    offline: { sb: isHi() ? 'ऑफ़लाइन' : 'Offline', hero: isHi() ? 'ऑफ़लाइन · लोकल सेव' : 'Offline · Saved Locally' },
    error: { sb: isHi() ? 'सिंक त्रुटि' : 'Sync Retry', hero: isHi() ? 'सिंक पुनः प्रयास' : 'Sync Retrying' },
    local: { sb: isHi() ? 'ऑटो-सिंक' : 'Auto-Sync', hero: isHi() ? 'ऑटो-सेव · क्लाउड जोड़ें' : 'Auto-Saved · Enable Cloud Sync' }
  };
  const copy = labels[status] || labels.local;

  if (sDot) sDot.className = `sync-dot ${status}`;
  if (sLbl) sLbl.textContent = copy.sb;
  if (hDot) hDot.className = `sync-dot ${status}`;
  if (hLbl) hLbl.textContent = copy.hero;
  if (mDot) mDot.className = `sync-dot ${status}`;
}

function exportLocalBackup() {
  try {
    const payload = JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), state }, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `jee-sprint-27-backup-${todayISO()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(isHi() ? 'बैकअप फ़ाइल डाउनलोड हो गई!' : 'Backup JSON downloaded!');
  } catch (err) {
    showToast('Backup export failed.');
  }
}

function wireBackupButtons(hostEl) {
  hostEl?.querySelector('#backupExportBtn')?.addEventListener('click', exportLocalBackup);
  const inp = hostEl?.querySelector('#backupImportInput');
  hostEl?.querySelector('#backupImportBtn')?.addEventListener('click', () => inp?.click());
  inp?.addEventListener('change', async () => {
    const file = inp.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const incoming = parsed?.state || parsed;
      if (!incoming || typeof incoming !== 'object') throw new Error('Invalid backup');
      state = { ...defaultState(), ...incoming };
      saveState();
      applyTheme();
      applyLanguage();
      renderCurrentView();
      closeModal();
      showToast(isHi() ? 'बैकअप सफलतापूर्वक रिस्टोर हुआ!' : 'Backup restored successfully!');
    } catch {
      showToast(isHi() ? 'अमान्य बैकअप फ़ाइल।' : 'Invalid backup JSON file.');
    }
  });
}

function showCloudSyncModal(initialMode = 'signin') {
  const backupStrip = `
    <div class="backup-strip">
      <div style="font-size:12px;color:var(--ink-secondary);font-weight:600;">${isHi() ? 'लोकल JSON बैकअप' : 'Offline Backup & Restore'}</div>
      <div style="display:flex;gap:6px;align-items:center;">
        <button type="button" class="btn btn-secondary btn-sm" id="backupExportBtn">${isHi() ? 'एक्सपोर्ट (.json)' : 'Export JSON'}</button>
        <button type="button" class="btn btn-ghost btn-sm" id="backupImportBtn">${isHi() ? 'इम्पोर्ट' : 'Import'}</button>
        <input type="file" id="backupImportInput" accept="application/json,.json" hidden />
      </div>
    </div>
  `;
  const info = getSyncInfo();
  if (info.user) {
    const timeStr = info.lastSyncedAt
      ? info.lastSyncedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      : (isHi() ? 'सक्रिय' : 'Active');
    openModal(`
      <h2 style="margin-bottom:4px;">${isHi() ? 'स्वचालित क्लाउड सिंक' : 'Automatic Cloud Sync'}</h2>
      <p class="subtitle">${isHi() ? 'आपके सभी नोट्स, फ्लैशकार्ड, PYQ और मॉक्स अपने-आप सिंक होते हैं।' : 'Your notes, flashcards, PYQs, formulas & mocks sync automatically across devices.'}</p>
      <div class="sync-status-card">
        <div style="display:flex;align-items:center;gap:10px;min-width:0;">
          <i class="sync-dot ${info.status}"></i>
          <div style="min-width:0;">
            <div style="font-weight:700;font-size:13.5px;overflow:hidden;text-overflow:ellipsis;">${escapeHTML(info.email || 'Signed In')}</div>
            <div style="font-size:11.5px;color:var(--ink-secondary);">${info.status === 'synced' ? (isHi() ? `अंतिम सिंक: ${timeStr}` : `Synced automatically · ${timeStr}`) : escapeHTML(info.error || info.status)}</div>
          </div>
        </div>
        <span class="pill-muted">${isHi() ? 'सक्रिय' : 'LIVE'}</span>
      </div>
      ${backupStrip}
      <div class="modal-actions" style="justify-content:space-between;">
        <button type="button" class="btn btn-ghost" id="syncSignOutBtn">${isHi() ? 'साइन आउट' : 'Sign Out'}</button>
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn btn-secondary" id="syncNowBtn">${isHi() ? 'अभी सिंक करें' : 'Sync Now'}</button>
          <button type="button" class="btn btn-primary" id="closeSyncModalBtn">${isHi() ? 'बंद करें' : 'Done'}</button>
        </div>
      </div>
    `);
    wireBackupButtons(document.getElementById('modalContent'));
    document.getElementById('closeSyncModalBtn').onclick = closeModal;
    document.getElementById('syncNowBtn').onclick = async (e) => {
      const btn = e.currentTarget;
      btn.disabled = true;
      btn.textContent = isHi() ? 'सिंक हो रहा…' : 'Syncing…';
      await pullAndMergeCloud(true);
      await pushStateNow();
      showToast(isHi() ? 'क्लाउड से सिंक हो गया!' : 'Synced with cloud!');
      showCloudSyncModal();
    };
    document.getElementById('syncSignOutBtn').onclick = async () => {
      await signOutCloud();
      closeModal();
      showToast(isHi() ? 'साइन आउट हो गया (लोकल ऑटो-सेव जारी है)।' : 'Signed out (local auto-save still active).');
    };
    return;
  }

  let mode = initialMode;
  const renderAuthModal = (errMsg = '', infoMsg = '') => {
    openModal(`
      <h2 style="margin-bottom:4px;">${isHi() ? 'स्वचालित क्लाउड सिंक चालू करें' : 'Enable Automatic Cloud Sync'}</h2>
      <p class="subtitle" style="margin-bottom:14px;">${isHi() ? 'इस डिवाइस पर डेटा अपने-आप सेव हो रहा है। एक बार साइन-इन करें ताकि फोन, टैबलेट और लैपटॉप पर सब ऑटो-सिंक रहे।' : 'Progress auto-saves locally already. Sign in once to automatically sync across your laptop, phone & tablet in real time.'}</p>
      <button type="button" class="btn google-auth-btn" id="googleSignInBtn">
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="M21.8 12.23c0-.72-.06-1.41-.18-2.08H12v3.94h5.5a4.7 4.7 0 0 1-2.04 3.08v2.56h3.3c1.93-1.78 3.04-4.4 3.04-7.5Z"/>
          <path fill="currentColor" opacity=".82" d="M12 22c2.76 0 5.07-.91 6.76-2.47l-3.3-2.56c-.91.61-2.08.97-3.46.97-2.66 0-4.91-1.8-5.72-4.21H2.87v2.64A10.2 10.2 0 0 0 12 22Z"/>
          <path fill="currentColor" opacity=".64" d="M6.28 13.73a6.12 6.12 0 0 1 0-3.46V7.63H2.87a10.2 10.2 0 0 0 0 8.74l3.41-2.64Z"/>
          <path fill="currentColor" opacity=".92" d="M12 6.06c1.5 0 2.85.52 3.91 1.53l2.93-2.93C17.06 2.99 14.76 2 12 2A10.2 10.2 0 0 0 2.87 7.63l3.41 2.64C7.09 7.86 9.34 6.06 12 6.06Z"/>
        </svg>
        <span>${isHi() ? 'Google से लॉगिन करें' : 'Continue with Google'}</span>
      </button>
      <div class="auth-or-divider"><span>${isHi() ? 'या ईमेल से' : 'or with email'}</span></div>
      <div class="segmented" style="margin-bottom:14px;width:100%;">
        <button type="button" class="seg-btn ${mode === 'signin' ? 'active' : ''}" id="syncTabSignIn" style="flex:1;">${isHi() ? 'साइन इन' : 'Sign In'}</button>
        <button type="button" class="seg-btn ${mode === 'signup' ? 'active' : ''}" id="syncTabSignUp" style="flex:1;">${isHi() ? 'नया अकाउंट' : 'Create Account'}</button>
      </div>
      <form class="form-grid" id="cloudAuthForm">
        ${errMsg ? `<div class="sync-error-box">${escapeHTML(errMsg)}</div>` : ''}
        ${infoMsg ? `<div class="sync-info-box">${escapeHTML(infoMsg)}</div>` : ''}
        <div>
          <label class="field-label">${isHi() ? 'ईमेल' : 'Email'}</label>
          <input type="email" name="email" class="field-input" style="width:100%;" placeholder="you@example.com" required autocomplete="email" />
        </div>
        <div>
          <label class="field-label">${isHi() ? 'पासवर्ड' : 'Password'}</label>
          <input type="password" name="password" class="field-input" style="width:100%;" placeholder="${mode === 'signup' ? 'Min 6 characters' : '••••••••'}" minlength="6" required autocomplete="${mode === 'signup' ? 'new-password' : 'current-password'}" />
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn-ghost" id="cancelModalBtn">${isHi() ? 'बाद में' : 'Later'}</button>
          <button type="submit" class="btn btn-primary" id="cloudAuthSubmitBtn">${mode === 'signin' ? (isHi() ? 'साइन इन व सिंक करें' : 'Sign In & Auto-Sync') : (isHi() ? 'अकाउंट बनाएँ' : 'Create Account')}</button>
        </div>
      </form>
      ${backupStrip}
    `);
    wireBackupButtons(document.getElementById('modalContent'));

    document.getElementById('cancelModalBtn').onclick = closeModal;
    document.getElementById('googleSignInBtn').onclick = async (e) => {
      const btn = e.currentTarget;
      btn.disabled = true;
      btn.querySelector('span').textContent = isHi() ? 'Google पर जा रहे हैं…' : 'Redirecting to Google…';
      try {
        await signInWithGoogle();
      } catch (err) {
        renderAuthModal(err?.message || 'Google sign-in failed.');
      }
    };
    document.getElementById('syncTabSignIn').onclick = () => { mode = 'signin'; renderAuthModal(); };
    document.getElementById('syncTabSignUp').onclick = () => { mode = 'signup'; renderAuthModal(); };
    document.getElementById('cloudAuthForm').onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const email = String(fd.get('email') || '').trim();
      const password = String(fd.get('password') || '');
      const btn = document.getElementById('cloudAuthSubmitBtn');
      btn.disabled = true;
      btn.textContent = isHi() ? 'प्रतीक्षा करें…' : 'Connecting…';
      try {
        if (mode === 'signin') {
          await signInWithEmail(email, password);
          closeModal();
          showToast(isHi() ? 'ऑटो-सिंक चालू हो गया!' : 'Auto-Sync connected & synced!');
        } else {
          const res = await signUpWithEmail(email, password);
          if (res.session) {
            closeModal();
            showToast(isHi() ? 'अकाउंट बन गया व ऑटो-सिंक चालू!' : 'Account created & Auto-Sync active!');
          } else {
            renderAuthModal('', isHi() ? 'अपने ईमेल में कन्फ़र्मेशन लिंक पर क्लिक करें, फिर यहाँ साइन-इन करें।' : 'Check your email to confirm your account, then sign in here to start auto-sync.');
          }
        }
      } catch (err) {
        renderAuthModal(err?.message || 'Authentication failed. Please check your email and password.');
      }
    };
  };

  renderAuthModal();
}

// ==================== GLOBAL HELPERS & EVENT WIRING ====================
window.__openChapterDeck = (cid, cram) => openChapterDeck(cid, !!cram);
window.__openShortNote = (cid) => openShortNote(cid);
window.__openChapterPyq = (cid, yf) => openChapterPyq(cid, yf || 'latest');
window.__startCbt = (tid) => startCbtMock(tid);
window.__jumpMocksSubtab = (sub) => { ui.mocksSubtab = sub; switchView('mocks'); };

function bindEvents() {
  // Language toggle (EN | हिन्दी)
  document.querySelectorAll('#langSwitch .lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.lang = btn.dataset.lang;
      saveState();
      applyLanguage();
      renderCurrentView();
      showToast(state.lang === 'hi' ? 'हिन्दी मोड सक्रिय!' : 'Switched to English');
    });
  });

  // Nav
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.dataset.view === 'flashcards') ui.fcMode = 'browser';
      if (btn.dataset.view === 'shortnotes') ui.snMode = 'browser';
      if (btn.dataset.view === 'pyq') ui.pyqMode = 'browser';
      if (btn.dataset.view === 'notes') ui.fsMode = 'browser';
      switchView(btn.dataset.view);
    });
  });
  document.querySelectorAll('[data-jump]').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.jump));
  });

  // Mobile Collapsible Left Sidebar & Topbar Controls
  document.getElementById('mobileMenuBtn')?.addEventListener('click', () => {
    const sb = document.getElementById('appSidebar');
    if (sb?.classList.contains('open')) closeMobileSidebar();
    else openMobileSidebar();
  });
  document.getElementById('sidebarCloseBtn')?.addEventListener('click', closeMobileSidebar);
  document.getElementById('sidebarBackdrop')?.addEventListener('click', closeMobileSidebar);
  document.getElementById('mobileQuickJumpBtn')?.addEventListener('click', showQuickJumpModal);
  document.getElementById('mobileSyncBtn')?.addEventListener('click', () => showCloudSyncModal());
  document.getElementById('mobileThemeBtn')?.addEventListener('click', () => {
    showThemeStudio();
  });
  // Swipe left on open mobile sidebar to collapse smoothly
  let sbTouchStartX = 0;
  const appSidebarEl = document.getElementById('appSidebar');
  appSidebarEl?.addEventListener('touchstart', (e) => { sbTouchStartX = e.touches[0].clientX; }, { passive: true });
  appSidebarEl?.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - sbTouchStartX;
    if (dx < -55 && appSidebarEl.classList.contains('open')) closeMobileSidebar();
  }, { passive: true });

  document.getElementById('sidebarCountdown').addEventListener('click', () => { closeMobileSidebar(); showTargetDateModal(); });
  document.getElementById('openQuickJumpBtn')?.addEventListener('click', () => { closeMobileSidebar(); showQuickJumpModal(); });
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (!cbt) showQuickJumpModal();
    }
  });
  document.getElementById('themeToggleBtn').addEventListener('click', () => {
    showThemeStudio();
  });
  document.getElementById('cloudSyncBtn')?.addEventListener('click', () => { closeMobileSidebar(); showCloudSyncModal(); });
  document.getElementById('heroSyncBtn')?.addEventListener('click', () => showCloudSyncModal());

  // Dashboard Quick Study Log + Planner Controls
  document.getElementById('quickLog30mBtn')?.addEventListener('click', () => {
    logStudyActivity({ mins: 30 });
    saveState();
    renderStudyHeatmap();
    showToast(isHi() ? '+30 मिनट लॉग किए गए!' : '+30m logged to today\'s study heatmap!');
  });
  document.getElementById('quickLog60mBtn')?.addEventListener('click', () => {
    logStudyActivity({ mins: 60 });
    saveState();
    renderStudyHeatmap();
    showToast(isHi() ? '+1 घंटा लॉग किया गया!' : '+1h logged to today\'s study heatmap!');
  });
  let plannerHoursTimer = null;
  document.getElementById('plannerDailyHours')?.addEventListener('input', (e) => {
    const el = document.getElementById('plannerHoursVal');
    if (el) el.textContent = `${e.target.value}h`;
    clearTimeout(plannerHoursTimer);
    plannerHoursTimer = setTimeout(() => generateAndSavePlan(true), 220);
  });
  document.getElementById('plannerWeakSubject')?.addEventListener('change', () => generateAndSavePlan(false));
  document.getElementById('plannerModeSelect')?.addEventListener('change', () => generateAndSavePlan(false));
  document.getElementById('plannerGenerateBtn')?.addEventListener('click', () => generateAndSavePlan(false));
  document.getElementById('plannerAddTaskBtn')?.addEventListener('click', showAddPlannerTaskModal);

  // Timer
  document.getElementById('timerToggleBtn').addEventListener('click', toggleTimer);
  document.getElementById('timerResetBtn').addEventListener('click', () => {
    clearInterval(timerState.interval); timerState.running = false;
    timerState.remainingSecs = timerState.totalSecs; updateTimerUI();
  });
  document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      setTimerPreset(Number(btn.dataset.mins), btn.dataset.label);
    });
  });

  // Short Notes
  document.querySelectorAll('#snSubjectFilter .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#snSubjectFilter .seg-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      ui.snSubject = btn.dataset.subject;
      renderShortNotesBrowser();
    });
  });
  document.getElementById('snStatusFilter')?.addEventListener('change', (e) => { ui.snStatus = e.target.value; renderShortNotesBrowser(); });
  document.getElementById('snTierFilter').addEventListener('change', (e) => { ui.snTier = e.target.value; renderShortNotesBrowser(); });
  document.getElementById('snSearch').addEventListener('input', (e) => { ui.snSearch = e.target.value; renderShortNotesBrowser(); });
  document.getElementById('snChapterGrid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open-sn]');
    if (btn) openShortNote(btn.dataset.openSn);
  });

  // Chapterwise PYQ Quiz Browser
  document.querySelectorAll('#pyqBankModeToggle .seg-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      ui.pyqBank = btn.dataset.bank;
      if (ui.pyqBank === 'verified' && !_loaded.realPyqs) {
        renderLoadingBox(document.getElementById('pyqChapterGrid'), 'Loading Verified NTA PYQs…');
        await ensureRealPyqs();
      }
      renderPyqBrowser();
    });
  });
  document.querySelectorAll('#pyqSubjectFilter .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#pyqSubjectFilter .seg-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      ui.pyqSubject = btn.dataset.subject;
      renderPyqBrowser();
    });
  });
  document.getElementById('pyqTierFilter').addEventListener('change', (e) => { ui.pyqTier = e.target.value; renderPyqBrowser(); });
  document.getElementById('pyqChapterSearch').addEventListener('input', (e) => { ui.pyqSearch = e.target.value; renderPyqBrowser(); });
  document.getElementById('pyqChapterGrid').addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-pyq-open]');
    if (openBtn) { openChapterPyq(openBtn.dataset.pyqOpen, openBtn.dataset.pyqFilter || 'latest'); return; }
    const cbtBtn = e.target.closest('[data-pyq-cbt]');
    if (cbtBtn) startChapterTimedCbt(cbtBtn.dataset.pyqCbt);
  });

  // Flashcards
  document.querySelectorAll('#fcDepthToggle .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.fcDepth = btn.dataset.depth;
      renderChapterDeckBrowser();
    });
  });
  document.getElementById('fcEssentialsStrip')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open-deck]');
    if (btn) openChapterDeck(btn.dataset.openDeck, btn.dataset.cram === '1');
  });
  document.getElementById('fcDailySprintBtn')?.addEventListener('click', () => openChapterDeck('__DAILY_SPRINT__', false));
  document.getElementById('fcChemRescueBtn')?.addEventListener('click', () => openChapterDeck('__CHEM_RESCUE__', false));
  document.getElementById('fcWeakCardsBtn')?.addEventListener('click', () => openChapterDeck('__WEAK_STARRED__', true));
  document.getElementById('fcSortSelect')?.addEventListener('change', (e) => { ui.fcSort = e.target.value; renderChapterDeckBrowser(); });
  document.getElementById('fcUndoBtn')?.addEventListener('click', undoLastGrade);

  document.querySelectorAll('#fcSubjectFilter .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#fcSubjectFilter .seg-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      ui.fcSubject = btn.dataset.subject;
      renderChapterDeckBrowser();
    });
  });
  document.getElementById('fcTagFilter').addEventListener('change', (e) => { ui.fcTagFilter = e.target.value; renderChapterDeckBrowser(); });
  document.getElementById('fcChapterSearch').addEventListener('input', (e) => { ui.fcChapterSearch = e.target.value; renderChapterDeckBrowser(); });
  document.getElementById('studyAllGraphsBtn').addEventListener('click', () => openChapterDeck('__ALL_GRAPHS__', true));
  document.getElementById('addCardModalBtn').addEventListener('click', () => showAddCardModal());
  document.getElementById('addCardToChapterBtn').addEventListener('click', () => showAddCardModal(ui.fcActiveChapterId));
  document.getElementById('fcChapterGrid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open-deck]');
    if (btn) openChapterDeck(btn.dataset.openDeck, btn.dataset.cram === '1');
  });
  document.getElementById('fcBackToDecksBtn').addEventListener('click', () => { stopFlashcardAudio(); ui.fcMode = 'browser'; renderFlashcardsView(); });
  document.getElementById('fcAudioToggleBtn')?.addEventListener('click', toggleFlashcardAudio);
  document.getElementById('cramModeBtn').addEventListener('click', () => { ui.fcCramMode = !ui.fcCramMode; ui.fcCurrentId = null; ui.fcFlipped = false; renderFlashcardPlayer(); });
  document.getElementById('shuffleDeckBtn').addEventListener('click', () => {
    const ids = getActiveDeckAllCards().map(c => c.id);
    for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
    ui.fcShuffledOrder = ids; ui.fcCurrentId = null; ui.fcFlipped = false;
    showToast(isHi() ? 'डेक शफ़ल हो गया!' : 'Deck shuffled!');
    renderFlashcardPlayer();
  });
  document.querySelectorAll('#fcDeckTagTabs .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => { ui.fcActiveDeckTag = btn.dataset.tag; ui.fcCurrentId = null; ui.fcFlipped = false; renderFlashcardPlayer(); });
  });

  document.addEventListener('keydown', (e) => {
    if (cbt || ui.view !== 'flashcards' || ui.fcMode !== 'player') return;
    if (!document.getElementById('modalBackdrop').hidden) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (e.code === 'Space') { e.preventDefault(); if (ui.fcCurrentId && !ui.fcFlipped) { ui.fcFlipped = true; renderFlashcardPlayer(); } }
    else if (ui.fcFlipped && ['1', '2', '3', '4'].includes(e.key)) gradeCurrentCard(Number(e.key));
    else if (e.key === 'z' || e.key === 'Z') undoLastGrade();
    else if (e.key === 's' || e.key === 'S') toggleStarCurrentCard();
    else if (e.key === 'ArrowRight') stepCard(1);
    else if (e.key === 'ArrowLeft') stepCard(-1);
  });

  // Formula Sheets (Clean NCERT Focus View)
  document.querySelectorAll('#notesSubjectFilter .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#notesSubjectFilter .seg-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      ui.notesSubject = btn.dataset.subject;
      renderNotes();
    });
  });
  document.getElementById('notesSearch')?.addEventListener('input', (e) => { ui.notesSearch = e.target.value; renderNotes(); });
  document.getElementById('bookmarksOnlyToggle')?.addEventListener('change', (e) => { ui.bookmarksOnly = e.target.checked; renderNotes(); });
  document.getElementById('addNoteModalBtn')?.addEventListener('click', showAddNoteModal);
  document.getElementById('view-notes')?.addEventListener('click', (e) => {
    const openFs = e.target.closest('[data-open-fs]');
    if (openFs) { openFormulaSheet(openFs.dataset.openFs); return; }

    const copyBtn = e.target.closest('[data-copy-formula]');
    if (copyBtn) {
      const txt = `${copyBtn.dataset.copyLabel}: ${copyBtn.dataset.copyFormula}`;
      navigator.clipboard?.writeText(txt).catch(() => {});
      const orig = copyBtn.textContent;
      copyBtn.textContent = isHi() ? 'कॉपी ✓' : 'Copied ✓';
      copyBtn.disabled = true;
      setTimeout(() => { copyBtn.textContent = orig; copyBtn.disabled = false; }, 1200);
      return;
    }
    const toCard = e.target.closest('[data-formula-to-card]');
    if (toCard) {
      const chId = toCard.dataset.cardCh || (SYLLABUS_DATA.find(c => c.subject === toCard.dataset.cardSubj)?.id || 'phy-modern');
      const ch = SYLLABUS_DATA.find(c => c.id === chId);
      const label = toCard.dataset.formulaToCard;
      const expr = toCard.dataset.cardExpr || '';
      const note = toCard.dataset.cardNote || '';
      state.customCards.unshift({
        id: 'fs-card-' + Date.now(),
        chapterId: chId,
        subject: toCard.dataset.cardSubj || ch?.subject || 'physics',
        chapter: ch ? ch.name : 'Formula Sheet',
        tag: 'Formula',
        front: `Formula: ${label}`,
        back: note ? `${expr} — ${note}` : expr
      });
      saveState();
      updateDueBadge();
      showToast(isHi() ? 'फ्लैशकार्ड में जोड़ा गया!' : 'Saved to Flashcards!');
      return;
    }
    const bm = e.target.closest('[data-bookmark]');
    if (bm) {
      if (state.bookmarks[bm.dataset.bookmark]) delete state.bookmarks[bm.dataset.bookmark];
      else state.bookmarks[bm.dataset.bookmark] = true;
      saveState();
      renderNotes();
      return;
    }
    const del = e.target.closest('[data-del-custom-note]');
    if (del) { state.customNotes = state.customNotes.filter(n => n.id !== del.dataset.delCustomNote); saveState(); renderNotes(); return; }
    const mathBox = e.target.closest('.fs-ncert-eq, .formula-math');
    if (mathBox && ui.blurMode) mathBox.classList.toggle('revealed');
  });

  // Mocks & Mistakes
  document.querySelectorAll('#mocksSubtabs .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => { ui.mocksSubtab = btn.dataset.subtab; renderMocksView(); });
  });
  document.querySelectorAll('#pypFilterTabs .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#pypFilterTabs .seg-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      ui.pypFilter = btn.dataset.pypFilter;
      renderCbtHub();
    });
  });
  document.getElementById('pypShiftSearch')?.addEventListener('input', (e) => {
    ui.pypSearch = e.target.value;
    renderCbtHub();
  });
  document.getElementById('addMockBtn')?.addEventListener('click', showAddMockModal);
  document.getElementById('addMistakeBtn')?.addEventListener('click', showAddMistakeModal);
  document.getElementById('launchCustomCbtBtn')?.addEventListener('click', launchCustomCbt);
  document.getElementById('panel-cbt-hub')?.addEventListener('click', (e) => {
    const rs = e.target.closest('[data-start-real-shift]'); if (rs) { startRealShiftCbt(rs.dataset.startRealShift); return; }
    const s = e.target.closest('[data-start-cbt]'); if (s) { startCbtMock(s.dataset.startCbt); return; }
  });
  document.getElementById('mocksTbody').addEventListener('click', (e) => {
    const rep = e.target.closest('[data-view-report]'); if (rep) { ui.activeReportId = rep.dataset.viewReport; ui.mocksSubtab = 'auto-report'; renderMocksView(); return; }
    const del = e.target.closest('[data-del-mock]'); if (del) { state.mocks = state.mocks.filter(m => m.id !== del.dataset.delMock); saveState(); renderMocksView(); }
  });
  document.getElementById('mistakeSubjectFilter').addEventListener('change', (e) => { ui.mistakeSubject = e.target.value; renderMistakeNotebook(); });
  document.getElementById('mistakeStatusFilter').addEventListener('change', (e) => { ui.mistakeStatus = e.target.value; renderMistakeNotebook(); });
  document.getElementById('mistakeSearchInput')?.addEventListener('input', (e) => { ui.mistakeSearch = e.target.value; renderMistakeNotebook(); });
  document.getElementById('mistakesList').addEventListener('click', (e) => {
    const tog = e.target.closest('[data-toggle-mistake]');
    if (tog) { const m = state.mistakes.find(x => x.id === tog.dataset.toggleMistake); if (m) { m.resolved = !m.resolved; saveState(); renderMistakeNotebook(); } return; }
    const conv = e.target.closest('[data-mistake-to-card]');
    if (conv) {
      const m = state.mistakes.find(x => x.id === conv.dataset.mistakeToCard);
      if (m && !m.convertedToCard) {
        const ch = SYLLABUS_DATA.find(c => c.name.toLowerCase().includes(m.chapter.toLowerCase()));
        state.customCards.unshift({ id: 'err-card-' + Date.now(), chapterId: ch ? ch.id : 'phy-modern', subject: m.subject, chapter: m.chapter, tag: 'JEE Trap', front: `[Error · ${m.type}] ${m.question}`, back: m.fix });
        m.convertedToCard = true; saveState(); updateDueBadge(); renderMistakeNotebook();
      }
      return;
    }
    const del = e.target.closest('[data-del-mistake]');
    if (del) { state.mistakes = state.mistakes.filter(x => x.id !== del.dataset.delMistake); saveState(); renderMistakeNotebook(); }
  });

  // CBT Overlay
  document.getElementById('cbtOverlay').addEventListener('click', (e) => {
    if (!cbt) return;
    const g = e.target.closest('[data-cbt-goto]');
    if (g) {
      gotoCbtIndex(Number(g.dataset.cbtGoto));
      document.getElementById('cbtPalettePane')?.classList.remove('mobile-open');
      return;
    }
    const elBtn = e.target.closest('[data-cbt-elim]');
    if (elBtn) {
      const qid = cbt.test.questions[cbt.index].id;
      const idx = Number(elBtn.dataset.cbtElim);
      if (!cbt.eliminated) cbt.eliminated = {};
      if (!cbt.eliminated[qid]) cbt.eliminated[qid] = {};
      cbt.eliminated[qid][idx] = !cbt.eliminated[qid][idx];
      renderCbtQuestion();
      return;
    }
    const o = e.target.closest('[data-cbt-opt]');
    if (o) {
      const qid = cbt.test.questions[cbt.index].id;
      const idx = Number(o.dataset.cbtOpt);
      cbt.responses[qid] = idx;
      if (cbt.eliminated?.[qid]?.[idx]) delete cbt.eliminated[qid][idx];
      renderCbtQuestion();
    }
  });
  document.getElementById('cbtOverlay').addEventListener('contextmenu', (e) => {
    if (!cbt) return;
    const o = e.target.closest('[data-cbt-opt]');
    if (!o) return;
    e.preventDefault();
    const qid = cbt.test.questions[cbt.index].id;
    const idx = Number(o.dataset.cbtOpt);
    if (!cbt.eliminated) cbt.eliminated = {};
    if (!cbt.eliminated[qid]) cbt.eliminated[qid] = {};
    cbt.eliminated[qid][idx] = !cbt.eliminated[qid][idx];
    renderCbtQuestion();
  });
  document.getElementById('cbtMobilePalBtn')?.addEventListener('click', () => {
    document.getElementById('cbtPalettePane')?.classList.toggle('mobile-open');
  });
  document.getElementById('cbtPaletteCloseBtn')?.addEventListener('click', () => {
    document.getElementById('cbtPalettePane')?.classList.remove('mobile-open');
  });
  document.getElementById('cbtFontBtn')?.addEventListener('click', () => {
    ui.cbtFont = ui.cbtFont === 'md' ? 'lg' : ui.cbtFont === 'lg' ? 'sm' : 'md';
    const ov = document.getElementById('cbtOverlay');
    if (ov) {
      ov.classList.toggle('cbt-font-lg', ui.cbtFont === 'lg');
      ov.classList.toggle('cbt-font-sm', ui.cbtFont === 'sm');
    }
    const fb = document.getElementById('cbtFontBtn');
    if (fb) fb.textContent = ui.cbtFont === 'lg' ? 'A+' : ui.cbtFont === 'sm' ? 'A−' : 'A';
  });
  document.getElementById('cbtExitBtn').addEventListener('click', exitCbtMock);
  document.getElementById('cbtRoughSheetBtn')?.addEventListener('click', toggleRoughSheet);
  document.getElementById('cbtSubmitBtn').addEventListener('click', () => submitCbtMock(false));

  // Dashboard High-Speed Practice Studio
  document.getElementById('launchDailyDigestBtn')?.addEventListener('click', () => launchDailyRevisionDigest());
  document.getElementById('launchDailySprintBtn')?.addEventListener('click', () => launchDailyAdaptiveSprint());
  document.getElementById('launchOrgDrillBtn')?.addEventListener('click', () => openNcertDrills('organic'));
  document.getElementById('launchInorgDrillBtn')?.addEventListener('click', () => openNcertDrills('inorganic'));
  document.getElementById('launchStmtDrillBtn')?.addEventListener('click', () => openStatementDrills('all'));
  document.getElementById('launchExamEveBtn')?.addEventListener('click', () => openExamEveMode());
  document.getElementById('examEveCloseBtn')?.addEventListener('click', closeExamEveMode);
  document.getElementById('launchFixMistakesCbtBtn')?.addEventListener('click', () => launchFixMyMistakesCbt());
  document.getElementById('printErrorBookletBtn')?.addEventListener('click', () => printPersonalErrorBooklet());
  initRoughSheetEvents();
  document.getElementById('cbtPrevBtn').addEventListener('click', () => gotoCbtIndex(cbt.index - 1));
  document.getElementById('cbtSaveNextBtn').addEventListener('click', () => {
    if (!cbt) return;
    delete cbt.marked[cbt.test.questions[cbt.index].id];
    if (cbt.index < cbt.test.questions.length - 1) gotoCbtIndex(cbt.index + 1); else renderCbtPalette();
  });
  document.getElementById('cbtMarkReviewBtn').addEventListener('click', () => {
    if (!cbt) return;
    cbt.marked[cbt.test.questions[cbt.index].id] = true;
    if (cbt.index < cbt.test.questions.length - 1) gotoCbtIndex(cbt.index + 1); else renderCbtPalette();
  });
  document.getElementById('cbtClearBtn').addEventListener('click', () => {
    if (!cbt) return;
    const id = cbt.test.questions[cbt.index].id;
    delete cbt.responses[id]; delete cbt.marked[id]; renderCbtQuestion();
  });

  // Syllabus
  document.querySelectorAll('#sylSubjectFilter .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#sylSubjectFilter .seg-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active'); ui.sylSubject = btn.dataset.subject; renderSyllabus();
    });
  });
  document.getElementById('sylSmartFilter').addEventListener('change', (e) => { ui.sylSmart = e.target.value; renderSyllabus(); });
  document.getElementById('sylSearch').addEventListener('input', (e) => { ui.sylSearch = e.target.value; renderSyllabus(); });
  document.getElementById('openRoiMatrixBtn')?.addEventListener('click', () => showWeightageMatrixModal());
  document.getElementById('markAllRevisionReadyBtn').addEventListener('click', () => {
    SYLLABUS_DATA.forEach(ch => { const cs = getChapterState(ch.id); if (cs.status === 'not-started') state.syllabus[ch.id] = { ...cs, status: 'done' }; });
    saveState(); showToast(isHi() ? 'सभी अध्याय पूर्ण अंकित!' : 'All chapters set to Done!'); renderSyllabus();
  });
  document.getElementById('syllabusTbody').addEventListener('change', (e) => {
    const s = e.target.closest('[data-syl-status]'); if (s) { state.syllabus[s.dataset.sylStatus] = { ...getChapterState(s.dataset.sylStatus), status: s.value }; saveState(); renderSyllabus(); return; }
    const p = e.target.closest('[data-syl-pyq]'); if (p) { state.syllabus[p.dataset.sylPyq] = { ...getChapterState(p.dataset.sylPyq), pyqDone: p.checked }; saveState(); renderSyllabus(); }
  });
  document.getElementById('syllabusTbody').addEventListener('click', (e) => {
    const c = e.target.closest('[data-syl-conf]'); if (c) { state.syllabus[c.dataset.sylConf] = { ...getChapterState(c.dataset.sylConf), confidence: Number(c.dataset.val) }; saveState(); renderSyllabus(); return; }
    const r = e.target.closest('[data-syl-revise]'); if (r) { const id = r.dataset.sylRevise; const cs = getChapterState(id); state.syllabus[id] = { ...cs, status: cs.status === 'not-started' ? 'revising' : cs.status, lastRevised: todayISO(), revisions: (cs.revisions || 0) + 1 }; saveState(); showToast(isHi() ? 'रिवीजन दर्ज!' : 'Revision logged!'); renderSyllabus(); }
  });

  document.getElementById('modalBackdrop').addEventListener('click', (e) => { if (e.target.id === 'modalBackdrop') closeModal(); });
  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable;
    const eveOverlay = document.getElementById('examEveOverlay');
    const inEve = eveOverlay && !eveOverlay.hidden;

    if (e.key === 'Escape') {
      const rs = document.getElementById('roughSheetOverlay');
      if (rs && !rs.hidden) { closeRoughSheet(); return; }
      if (inEve) { closeExamEveMode(); return; }
      if (!document.getElementById('modalBackdrop').hidden) closeModal();
      else closeMobileSidebar();
      return;
    }
    if (inEve && !isTyping && !e.metaKey && !e.ctrlKey && !e.altKey) {
      if (e.key === ' ') { e.preventDefault(); document.getElementById('eveRevealBtn')?.click(); return; }
      if (e.key === 'g' || e.key === 'G') { e.preventDefault(); document.getElementById('eveLockInBtn')?.click(); return; }
      if (e.key === 'a' || e.key === 'A') { e.preventDefault(); document.getElementById('eveNeedReviewBtn')?.click(); return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); document.getElementById('eveNextBtn')?.click(); return; }
      if (e.key === 'ArrowLeft') { e.preventDefault(); document.getElementById('evePrevBtn')?.click(); return; }
    }
    if (e.altKey && !e.metaKey && !e.ctrlKey && !isTyping && !cbt && !inEve && document.getElementById('modalBackdrop')?.hidden) {
      const altViews = ['dashboard', 'planner', 'shortnotes', 'flashcards', 'pyq', 'notes', 'mocks', 'syllabus'];
      const num = Number(e.key);
      if (num >= 1 && num <= 8) {
        e.preventDefault();
        switchView(altViews[num - 1]);
        return;
      }
    }
    if (!isTyping && !e.metaKey && !e.ctrlKey && !e.altKey) {
      if (e.key === '[') { e.preventDefault(); toggleZenSidebar(); return; }
      if ((e.key === 'd' || e.key === 'D') && !cbt && !(ui.view === 'pyq' && ui.pyqMode === 'runner') && document.getElementById('modalBackdrop')?.hidden) {
        e.preventDefault();
        quickFlipLightDark();
        return;
      }
      if ((e.key === 'k' || e.key === 'K') && !cbt) { e.preventDefault(); showConstantsModal(); return; }
      if ((e.key === 'p' || e.key === 'P') && !cbt && document.getElementById('modalBackdrop')?.hidden) { e.preventDefault(); showPeriodicTableModal(); return; }
      if (e.key === '?' && !cbt) { e.preventDefault(); showShortcutsModal(); return; }
      if (e.key === 'r' || e.key === 'R') {
        const inExam = !!cbt || (ui.view === 'pyq' && (ui.pyqMode === 'runner' || ui.pyqBank === 'nvt'));
        if (inExam) { e.preventDefault(); toggleRoughSheet(); return; }
      }
      // Keyboard shortcuts inside active NTA CBT Mock!
      if (cbt && document.getElementById('roughSheetOverlay')?.hidden) {
        const q = cbt.test.questions[cbt.index];
        const optMap = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
        const lk = e.key.toLowerCase();
        if (q?.type === 'mcq' && optMap[lk] !== undefined) {
          e.preventDefault();
          cbt.responses[q.id] = optMap[lk];
          renderCbtQuestion();
          return;
        }
        if (e.key === 'ArrowRight') { e.preventDefault(); gotoCbtIndex(cbt.index + 1); return; }
        if (e.key === 'ArrowLeft') { e.preventDefault(); gotoCbtIndex(cbt.index - 1); return; }
        if (lk === 'm') { e.preventDefault(); document.getElementById('cbtMarkReviewBtn')?.click(); return; }
        if (e.key === 'Enter') { e.preventDefault(); document.getElementById('cbtSaveNextBtn')?.click(); return; }
      }
      // Keyboard shortcuts inside Chapterwise PYQ Runner!
      if (!cbt && ui.view === 'pyq' && ui.pyqMode === 'runner' && document.getElementById('modalBackdrop')?.hidden && document.getElementById('roughSheetOverlay')?.hidden) {
        const lk = e.key.toLowerCase();
        const optMap = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
        if (optMap[lk] !== undefined) {
          const optBtn = document.querySelector(`#pyqRunnerView [data-pyq-opt="${optMap[lk]}"]:not(:disabled)`);
          if (optBtn) { e.preventDefault(); optBtn.click(); return; }
        }
        if (e.key === 'Enter') {
          const subBtn = document.getElementById('pyqCheckMcqBtn');
          if (subBtn && !subBtn.disabled) { e.preventDefault(); subBtn.click(); return; }
          const nb = document.getElementById('pyqNextBtn');
          if (nb && !nb.disabled) { e.preventDefault(); nb.click(); return; }
        }
        if (e.key === 'ArrowRight') {
          const nb = document.getElementById('pyqNextBtn');
          if (nb && !nb.disabled) { e.preventDefault(); nb.click(); return; }
        }
        if (e.key === 'ArrowLeft') {
          const pb = document.getElementById('pyqPrevBtn');
          if (pb && !pb.disabled) { e.preventDefault(); pb.click(); return; }
        }
        if (lk === 'b') {
          const bm = document.getElementById('pyqBookmarkBtn');
          if (bm) { e.preventDefault(); bm.click(); return; }
        }
      }
    }
  });

  // UX Wave A: Zen Sidebar Collapse, Utility Dock, Reading Progress & Back-to-Top
  document.querySelectorAll('#mobileBottomNav .mb-tab').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });
  document.querySelectorAll('[data-kpi-jump]').forEach(card => {
    const go = () => {
      const target = card.dataset.kpiJump;
      if (target === 'mistakes') { ui.mocksSubtab = 'mistake-log'; switchView('mocks'); }
      else switchView(target);
    };
    card.addEventListener('click', go);
    card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });
  document.getElementById('desktopSidebarToggleBtn')?.addEventListener('click', toggleZenSidebar);
  document.getElementById('ambientNoiseBtn')?.addEventListener('click', cycleAmbientNoise);
  document.getElementById('zenSidebarReopenBtn')?.addEventListener('click', toggleZenSidebar);
  document.getElementById('floatingTimerPill')?.addEventListener('click', toggleTimer);
  document.getElementById('periodicFabBtn')?.addEventListener('click', () => {
    if (cbt) { showToast('Periodic Table is disabled during live CBT mocks.'); return; }
    showPeriodicTableModal();
  });
  document.getElementById('constantsFabBtn')?.addEventListener('click', () => {
    if (cbt) { showToast('Constants sheet is disabled during live CBT mocks.'); return; }
    showConstantsModal();
  });
  document.getElementById('shortcutsFabBtn')?.addEventListener('click', showShortcutsModal);
  document.getElementById('scrollTopBtn')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('offline', () => {
    const lbl = document.getElementById('sidebarSyncLabel');
    if (lbl) lbl.textContent = isHi() ? 'ऑफ़लाइन' : 'Offline';
    showToast(isHi() ? 'ऑफ़लाइन मोड — आपका सारा डेटा लोकल सेव होता रहेगा।' : 'Offline mode — all notes, PYQs & progress keep saving locally.');
  });
  window.addEventListener('online', () => {
    updateSyncIndicators();
    showToast(isHi() ? 'वापस ऑनलाइन!' : 'Back online — sync ready.');
  });

  let _scrollRaf = null;
  window.addEventListener('scroll', () => {
    if (_scrollRaf) return;
    _scrollRaf = requestAnimationFrame(() => {
      _scrollRaf = null;
      const top = window.scrollY || document.documentElement.scrollTop || 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const bar = document.getElementById('readingProgressBar');
      if (bar) bar.style.width = `${Math.min(100, Math.round((top / max) * 100))}%`;
      const topBtn = document.getElementById('scrollTopBtn');
      if (topBtn) topBtn.hidden = top < 420;
    });
  }, { passive: true });
}

function quickFlipLightDark() {
  const cur = state.themeConfig || { ...DEFAULT_THEME_CONFIG, mode: state.theme === 'dark' ? 'dark' : 'light' };
  const nextMode = cur.mode === 'dark' ? 'light' : 'dark';
  const nextPreset = cur.presetId === 'custom'
    ? 'custom'
    : (nextMode === 'dark' ? 'dark-titanium' : 'light-paper');
  state.theme = nextMode;
  state.themeConfig = { ...cur, mode: nextMode, presetId: nextPreset };
  applyTheme();
  saveState();
  showToast(nextMode === 'dark' ? (isHi() ? 'डार्क मोड चालू' : 'Switched to Dark mode') : (isHi() ? 'लाइट मोड चालू' : 'Switched to Light mode'));
}

function toggleZenSidebar() {
  const collapsed = document.body.classList.toggle('zen-sidebar-collapsed');
  const btn = document.getElementById('zenSidebarReopenBtn');
  if (btn) btn.hidden = !collapsed;
  showToast(collapsed ? 'Zen Focus Mode ON — Press [ to restore sidebar' : 'Sidebar restored');
}

function showConstantsModal() {
  const list = [
    ['Speed of light ($c$)', '$3 \\times 10^8\\text{ m/s}$'],
    ['Planck constant ($h$)', '$6.626 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$'],
    ['Photon shortcut ($hc$)', '$1240\\text{ eV}\\cdot\\text{nm} = 12400\\text{ eV}\\cdot\\text{\\AA}$'],
    ['Gravitational constant ($G$)', '$6.67 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2\\text{kg}^{-2}$'],
    ['Coulomb constant ($1/4\\pi\\varepsilon_0$)', '$9 \\times 10^9\\text{ N}\\cdot\\text{m}^2\\text{C}^{-2}$'],
    ['Permittivity ($\\varepsilon_0$)', '$8.854 \\times 10^{-12}\\text{ F/m}$'],
    ['Permeability ($\\mu_0$)', '$4\\pi \\times 10^{-7}\\text{ T}\\cdot\\text{m/A}$'],
    ['Gas constant ($R$)', '$8.314\\text{ J/mol}\\cdot\\text{K} \\approx 0.0821\\text{ L}\\cdot\\text{atm}$'],
    ['Boltzmann constant ($k_B$)', '$1.38 \\times 10^{-23}\\text{ J/K}$'],
    ['Avogadro number ($N_A$)', '$6.022 \\times 10^{23}\\text{ mol}^{-1}$'],
    ['Faraday constant ($F$)', '$96500\\text{ C/mol}$'],
    ['Stefan–Boltzmann ($\\sigma$)', '$5.67 \\times 10^{-8}\\text{ W}\\cdot\\text{m}^{-2}\\text{K}^{-4}$'],
    ['Rydberg constant ($R_\\infty$)', '$1.097 \\times 10^7\\text{ m}^{-1}$'],
    ['Bohr energy ($E_1$) & radius ($a_0$)', '$-13.6\\text{ eV},\\; 0.529\\text{ \\AA}$'],
    ['Nernst factor ($2.303RT/F$ at $298\\text{ K}$)', '$0.0591\\text{ V}$'],
    ['Fast Math Values', '$\\ln 2 = 0.693,\\; \\ln 10 = 2.303,\\; \\pi^2 \\approx 9.87,\\; \\sqrt{2} \\approx 1.414,\\; \\sqrt{3} \\approx 1.732$']
  ];
  openModal(`
    <h2 style="margin-bottom:4px;">${isHi() ? 'JEE भौतिक स्थिरांक और त्वरित मान' : 'JEE Constants & Fast Math Reference'}</h2>
    <p class="subtitle" style="margin-bottom:10px;">Press <kbd>K</kbd> anytime during practice or short notes for instant lookup (disabled during live CBT mocks).</p>
    <div class="const-grid">
      ${list.map(([n, v]) => `
        <div class="const-card">
          <span class="const-name">${n}</span>
          <span class="const-val">${v}</span>
        </div>
      `).join('')}
    </div>
  `);
  renderMath(document.getElementById('modalContent'));
}

async function launchDailyRevisionDigest() {
  openModal(`<div class="empty-state" style="padding:28px;">Assembling your personalized 15-Min Daily Revision Digest…</div>`, { noAutoFocus: true });
  await Promise.all([ensureFlashcards(isHi()), ensureShortNotes()]);

  const items = [];
  // 1. 4 Due / Weak Flashcards
  const allCards = getAllCards();
  const weakCards = [...allCards]
    .sort((a, b) => {
      const pa = state.cardProgress?.[a.id]?.intervalDays || 0;
      const pb = state.cardProgress?.[b.id]?.intervalDays || 0;
      const ca = getChapterState(a.chapterId)?.confidence || 3;
      const cb = getChapterState(b.chapterId)?.confidence || 3;
      return (pa - pb) || (ca - cb) || (Math.random() - 0.5);
    })
    .slice(0, 4);
  weakCards.forEach(c => items.push({
    kind: 'FLASHCARD',
    subject: c.subject || 'physics',
    subtitle: chName(c.chapterId, c.chapter || ''),
    prompt: c.front,
    answer: c.back,
    cardId: c.id
  }));

  // 2. 3 Open Mistakes (or high-ROI JEE Traps if < 3 logged)
  const openMistakes = (state.mistakes || []).filter(m => !m.resolved).slice(0, 3);
  openMistakes.forEach(m => items.push({
    kind: 'MISTAKE FIX',
    subject: m.subject || 'chemistry',
    subtitle: `${m.chapter || ''} · ${m.type || 'Error'}`,
    prompt: m.question,
    answer: m.fix,
    mistakeId: m.id
  }));
  if (openMistakes.length < 3) {
    const traps = allCards.filter(c => /trap|exception|ncert/i.test(c.tag || '') && !weakCards.includes(c))
      .sort(() => Math.random() - 0.5)
      .slice(0, 3 - openMistakes.length);
    traps.forEach(c => items.push({
      kind: 'JEE TRAP',
      subject: c.subject || 'chemistry',
      subtitle: chName(c.chapterId, c.chapter || ''),
      prompt: c.front,
      answer: c.back,
      cardId: c.id
    }));
  }

  // 3. 3 Weak-Chapter High-ROI Formulas
  const weakNotes = [...ALL_SHORT_NOTES]
    .sort((a, b) => (getChapterState(a.chapterId)?.confidence || 3) - (getChapterState(b.chapterId)?.confidence || 3) || (a.weight - b.weight))
    .slice(0, 8)
    .sort(() => Math.random() - 0.5);
  let formAdded = 0;
  for (const n of weakNotes) {
    if (formAdded >= 3) break;
    const loc = n[state.lang] || n.en;
    const fList = loc?.formulas || [];
    if (!fList.length) continue;
    const f = fList[Math.floor(Math.random() * Math.min(5, fList.length))];
    items.push({
      kind: 'FORMULA RECALL',
      subject: n.subject,
      subtitle: loc.title,
      prompt: `Recall formula: ${f.name}`,
      answer: f.expr
    });
    formAdded++;
  }

  if (!items.length) {
    closeModal();
    showToast('Could not assemble digest right now.');
    return;
  }

  let idx = 0, revealed = false, lockedCount = 0;
  const renderStep = () => {
    const total = items.length;
    if (idx >= total) {
      state.dailyDigestDoneDate = todayISO();
      logStudyActivity({ mins: 15, cards: weakCards.length });
      saveState();
      beepDone();
      if (ui.view === 'dashboard') renderDashboard();
      openModal(`
        <div style="text-align:center;padding:12px 4px;">
          <span class="tag tier1" style="margin-bottom:10px;display:inline-flex;">DAILY DIGEST COMPLETE</span>
          <h2 style="font-size:24px;margin:4px 0 6px;">${lockedCount} / ${total} Locked In!</h2>
          <p class="subtitle" style="margin-bottom:18px;">+15m warmup logged to your 90-day consistency heatmap. Your brain is primed for deep PYQs.</p>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" id="ddGoSprintBtn">Launch Daily 10-Q Sprint →</button>
            <button type="button" class="btn btn-secondary btn-sm" id="ddCloseDoneBtn">Back to Dashboard</button>
          </div>
        </div>
      `, { noAutoFocus: true });
      document.getElementById('ddCloseDoneBtn')?.addEventListener('click', () => closeModal());
      document.getElementById('ddGoSprintBtn')?.addEventListener('click', () => { closeModal(true); launchDailyAdaptiveSprint(); });
      return;
    }

    const cur = items[idx];
    const pct = Math.round(((idx + (revealed ? 0.5 : 0)) / total) * 100);
    openModal(`
      <div class="dd-modal">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
            <span class="tag ${cur.subject}">${escapeHTML(cur.kind)}</span>
            <span class="pill-muted">${escapeHTML(cur.subtitle)}</span>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="fc-stats">${idx + 1} / ${total}</span>
            <button type="button" class="btn btn-ghost btn-sm" id="ddQuitBtn">✕</button>
          </div>
        </div>
        <div class="deck-mini-bar" style="margin-bottom:16px;"><div class="deck-mini-fill" style="width:${pct}%"></div></div>
        <div class="dd-prompt-box">${renderRichText(cur.prompt)}</div>
        ${revealed ? `
          <div class="dd-answer-box">${renderRichText(cur.answer)}</div>
          <div class="modal-actions" style="justify-content:space-between;margin-top:16px;">
            <button type="button" class="btn btn-secondary" id="ddAgainBtn">Review Again</button>
            <button type="button" class="btn btn-primary" id="ddGotItBtn">Locked In ✓ →</button>
          </div>
        ` : `
          <div class="modal-actions" style="margin-top:16px;">
            <button type="button" class="btn btn-primary" id="ddRevealBtn" style="width:100%;">Reveal Answer</button>
          </div>
        `}
      </div>
    `, { noAutoFocus: true });
    renderMath(document.getElementById('modalContent'));
    document.getElementById('ddQuitBtn')?.addEventListener('click', () => closeModal());
    document.getElementById('ddRevealBtn')?.addEventListener('click', () => { revealed = true; renderStep(); });
    document.getElementById('ddAgainBtn')?.addEventListener('click', () => {
      items.push(cur);
      idx++; revealed = false; renderStep();
    });
    document.getElementById('ddGotItBtn')?.addEventListener('click', () => {
      lockedCount++;
      if (cur.mistakeId) {
        const m = state.mistakes.find(x => x.id === cur.mistakeId);
        if (m) m.resolved = true;
      }
      idx++; revealed = false; renderStep();
    });
  };
  renderStep();
}

let _periodicMod = null;
async function showPeriodicTableModal() {
  if (!_periodicMod) {
    openModal(`<div class="empty-state" style="padding:28px;">Loading 118-element JEE Periodic Table…</div>`, { wide: true, noAutoFocus: true });
    _periodicMod = await import('./data/periodic_table.js');
  }
  const { PERIODIC_ELEMENTS, JEE_PERIODIC_TRENDS } = _periodicMod;
  let activeZ = 24; // Start on Chromium (famous JEE exception!)
  let blockFilter = 'all'; // 'all' | 's' | 'p' | 'd' | 'f' | 'trap'
  let searchQ = '';

  const renderPt = () => {
    const q = searchQ.trim().toLowerCase();
    const matches = (el) => {
      if (blockFilter === 'trap' && !el.isTrap) return false;
      if (['s', 'p', 'd', 'f'].includes(blockFilter) && el.block !== blockFilter) return false;
      if (q && !`${el.z} ${el.sym} ${el.name} ${el.cfg} ${el.jee}`.toLowerCase().includes(q)) return false;
      return true;
    };
    const sel = PERIODIC_ELEMENTS.find(e => e.z === activeZ) || PERIODIC_ELEMENTS[0];
    const mainRows = [];
    for (let p = 1; p <= 7; p++) {
      for (let g = 1; g <= 18; g++) {
        const el = PERIODIC_ELEMENTS.find(e => e.period === p && e.group === g);
        if (el) {
          const hit = matches(el);
          mainRows.push(`<button type="button" class="pt-tile blk-${el.block} ${el.z === sel.z ? 'selected' : ''} ${el.isTrap ? 'is-trap' : ''} ${hit ? '' : 'dim'}" data-pt-z="${el.z}" title="${el.z} ${el.name} (${el.mass})">
            <span class="pt-z">${el.z}</span>
            <strong class="pt-sym">${el.sym}</strong>
            <span class="pt-nm">${el.name.slice(0, 6)}</span>
          </button>`);
        } else {
          mainRows.push(`<span class="pt-gap" aria-hidden="true"></span>`);
        }
      }
    }
    const lanth = PERIODIC_ELEMENTS.filter(e => e.z >= 58 && e.z <= 71);
    const actin = PERIODIC_ELEMENTS.filter(e => e.z >= 90 && e.z <= 103);
    const fRow = (lbl, list) => `
      <div class="pt-f-row">
        <span class="pt-f-lbl">${lbl}</span>
        ${list.map(el => {
          const hit = matches(el);
          return `<button type="button" class="pt-tile blk-f ${el.z === sel.z ? 'selected' : ''} ${el.isTrap ? 'is-trap' : ''} ${hit ? '' : 'dim'}" data-pt-z="${el.z}" title="${el.z} ${el.name}">
            <span class="pt-z">${el.z}</span>
            <strong class="pt-sym">${el.sym}</strong>
            <span class="pt-nm">${el.name.slice(0, 6)}</span>
          </button>`;
        }).join('')}
      </div>
    `;

    const root = document.getElementById('ptModalRoot');
    const inner = `
      <div id="ptModalRoot" class="pt-shell">
        <div class="pt-top-bar">
          <div>
            <h2 style="margin:0 0 2px;">${isHi() ? 'JEE इंटरैक्टिव आवर्त सारणी (118 तत्व + NCERT अपवाद)' : 'Interactive JEE Periodic Table (118 Elements + NCERT Traps)'}</h2>
            <p class="subtitle" style="margin:0;">Tap any element for config, oxidation states &amp; JEE exceptions · Press <kbd>P</kbd> anytime.</p>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" id="ptCloseBtn">✕</button>
        </div>

        <div class="pt-inspector">
          <div class="pt-insp-badge">
            <span class="pt-insp-z">Z = ${sel.z}</span>
            <strong class="pt-insp-sym">${sel.sym}</strong>
            <span class="pt-insp-mass">${sel.mass} u</span>
          </div>
          <div class="pt-insp-info">
            <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-bottom:4px;">
              <strong style="font-size:16px;">${escapeHTML(sel.name)}</strong>
              <span class="tag tier2">${sel.block}-block · Grp ${sel.group || 'f'} · Per ${sel.period}</span>
              ${sel.isTrap ? `<span class="tag tier1">★ JEE Exception</span>` : ''}
            </div>
            <div class="pt-insp-meta">
              <span><strong>Config:</strong> ${escapeHTML(sel.cfg)}</span>
              <span><strong>Oxidation:</strong> ${escapeHTML(sel.ox)}</span>
              <span><strong>EN:</strong> ${escapeHTML(sel.en)}</span>
            </div>
            <div class="pt-insp-jee">${escapeHTML(sel.jee)}</div>
          </div>
        </div>

        <div class="pt-controls">
          <div class="segmented" id="ptBlockSeg">
            <button type="button" class="seg-btn ${blockFilter === 'all' ? 'active' : ''}" data-pt-blk="all">All (118)</button>
            <button type="button" class="seg-btn ${blockFilter === 'trap' ? 'active' : ''}" data-pt-blk="trap">★ JEE Exceptions</button>
            <button type="button" class="seg-btn ${blockFilter === 's' ? 'active' : ''}" data-pt-blk="s">s-block</button>
            <button type="button" class="seg-btn ${blockFilter === 'p' ? 'active' : ''}" data-pt-blk="p">p-block</button>
            <button type="button" class="seg-btn ${blockFilter === 'd' ? 'active' : ''}" data-pt-blk="d">d-block</button>
            <button type="button" class="seg-btn ${blockFilter === 'f' ? 'active' : ''}" data-pt-blk="f">f-block</button>
          </div>
          <input type="search" id="ptSearchInp" class="field-input" style="height:34px;font-size:12.5px;min-width:190px;" value="${escapeHTML(searchQ)}" placeholder="Search Cr, 24, lanthanoid..." />
        </div>

        <div class="pt-scroll-wrap">
          <div class="pt-grid">${mainRows.join('')}</div>
          <div class="pt-f-wrap">
            ${fRow('4f · Ln', lanth)}
            ${fRow('5f · An', actin)}
          </div>
        </div>

        <div class="pt-trends-grid">
          ${JEE_PERIODIC_TRENDS.map(tr => `<div class="pt-trend-chip"><strong>${escapeHTML(tr.label)}:</strong> ${escapeHTML(tr.text)}</div>`).join('')}
        </div>
      </div>
    `;
    if (root) root.outerHTML = inner;
    else openModal(inner, { wide: true, noAutoFocus: true });

    const host = document.getElementById('ptModalRoot');
    host?.querySelector('#ptCloseBtn')?.addEventListener('click', () => closeModal());
    host?.querySelectorAll('[data-pt-z]').forEach(btn => {
      btn.addEventListener('click', () => { activeZ = Number(btn.dataset.ptZ); renderPt(); });
    });
    host?.querySelectorAll('[data-pt-blk]').forEach(btn => {
      btn.addEventListener('click', () => { blockFilter = btn.dataset.ptBlk; renderPt(); });
    });
    const sInp = host?.querySelector('#ptSearchInp');
    sInp?.addEventListener('input', (e) => {
      searchQ = e.target.value;
      const pos = sInp.selectionStart;
      renderPt();
      const nextInp = document.getElementById('ptSearchInp');
      if (nextInp) { nextInp.focus(); try { nextInp.setSelectionRange(pos, pos); } catch {} }
    });
  };
  renderPt();
}

function showShortcutsModal() {
  const rows = [
    ['Quick Jump (Chapters, Labs, Tools)', '⌘K / Ctrl+K'],
    ['Switch Main Views (Home → Syllabus)', 'Alt + 1–8'],
    ['Quick Flip Dark / Light Mode', 'D'],
    ['Zen Focus Mode (Collapse Sidebar)', '['],
    ['Physical Constants Reference', 'K'],
    ['Interactive JEE Periodic Table', 'P'],
    ['Exam-Hall Rough Sheet (CBT / PYQ / NVT)', 'R'],
    ['CBT: Pick Option A–D', 'A–D / 1–4'],
    ['CBT: Save & Next / Mark Review', 'Enter / M'],
    ['PYQ Runner: Select / Submit / Save', 'A–D / Enter / B'],
    ['Flashcards: Flip / Rate 1–4', 'Space / 1–4'],
    ['Flashcards: Star / Undo', 'S / Z'],
    ['Exam-Eve Cram: Reveal / Lock / Again', 'Space / G / A'],
    ['Close Overlay / Step Back', 'Esc']
  ];
  openModal(`
    <h2 style="margin-bottom:4px;">${isHi() ? 'कीबोर्ड शॉर्टकट्स' : 'Keyboard Shortcuts'}</h2>
    <p class="subtitle">Navigate the entire studio without touching the mouse.</p>
    <div class="kbd-sheet-list">
      ${rows.map(([lbl, key]) => `<div class="kbd-sheet-row"><span>${lbl}</span><kbd>${key}</kbd></div>`).join('')}
    </div>
  `);
}

// ==================== MONOCHROME EXAM-HALL ROUGH SHEET ENGINE ====================
const roughState = {
  tool: 'pen-fine', // 'pen-fine' | 'pen-bold' | 'eraser'
  gridOn: true,
  drawing: false,
  strokes: [],      // [{ tool, pts: [{x, y}] }]
  current: null,
  ctx: null,
  canvas: null,
  dpr: 1
};

function resizeRoughCanvas() {
  const canvas = roughState.canvas;
  const wrap = document.getElementById('roughCanvasWrap');
  if (!canvas || !wrap) return;
  const rect = wrap.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  roughState.dpr = dpr;
  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);
  roughState.ctx = canvas.getContext('2d');
  redrawRoughCanvas();
}

function redrawRoughCanvas() {
  const { ctx, canvas, dpr, strokes } = roughState;
  if (!ctx || !canvas) return;
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.scale(dpr, dpr);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const inkColor = getComputedStyle(document.documentElement).getPropertyValue('--ink').trim() || '#000000';
  for (const st of strokes) {
    if (!st.pts.length) continue;
    ctx.save();
    if (st.tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = 22;
      ctx.strokeStyle = 'rgba(0,0,0,1)';
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.lineWidth = st.tool === 'pen-bold' ? 3.8 : 1.9;
      ctx.strokeStyle = inkColor;
    }
    ctx.beginPath();
    ctx.moveTo(st.pts[0].x, st.pts[0].y);
    for (let i = 1; i < st.pts.length; i++) {
      const prev = st.pts[i - 1];
      const curr = st.pts[i];
      ctx.quadraticCurveTo(prev.x, prev.y, (prev.x + curr.x) / 2, (prev.y + curr.y) / 2);
    }
    if (st.pts.length === 1) ctx.lineTo(st.pts[0].x + 0.1, st.pts[0].y + 0.1);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

function openRoughSheet() {
  const overlay = document.getElementById('roughSheetOverlay');
  if (!overlay) return;
  overlay.hidden = false;
  pushNavHistory(false, 'rough');
  requestAnimationFrame(resizeRoughCanvas);
}

function closeRoughSheet(silent = false) {
  const overlay = document.getElementById('roughSheetOverlay');
  const wasOpen = overlay && !overlay.hidden;
  if (overlay) overlay.hidden = true;
  if (wasOpen && !silent) pushNavHistory(true);
}

function toggleRoughSheet() {
  const overlay = document.getElementById('roughSheetOverlay');
  if (!overlay) return;
  if (overlay.hidden) openRoughSheet(); else closeRoughSheet();
}

function initRoughSheetEvents() {
  const canvas = document.getElementById('roughSheetCanvas');
  if (!canvas) return;
  roughState.canvas = canvas;

  const getPt = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  canvas.addEventListener('pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId);
    roughState.drawing = true;
    roughState.current = { tool: roughState.tool, pts: [getPt(e)] };
    roughState.strokes.push(roughState.current);
    redrawRoughCanvas();
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!roughState.drawing || !roughState.current) return;
    roughState.current.pts.push(getPt(e));
    redrawRoughCanvas();
  });
  const endStroke = () => { roughState.drawing = false; roughState.current = null; };
  canvas.addEventListener('pointerup', endStroke);
  canvas.addEventListener('pointercancel', endStroke);

  document.querySelectorAll('#roughToolGroup .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#roughToolGroup .seg-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      roughState.tool = btn.dataset.rtool;
    });
  });
  document.getElementById('roughGridToggleBtn')?.addEventListener('click', (e) => {
    roughState.gridOn = !roughState.gridOn;
    document.getElementById('roughCanvasWrap')?.classList.toggle('grid-on', roughState.gridOn);
    e.currentTarget.textContent = roughState.gridOn ? 'Grid: ON' : 'Grid: OFF';
  });
  document.getElementById('roughUndoBtn')?.addEventListener('click', () => {
    roughState.strokes.pop();
    redrawRoughCanvas();
  });
  document.getElementById('roughClearBtn')?.addEventListener('click', () => {
    roughState.strokes = [];
    redrawRoughCanvas();
  });
  document.getElementById('roughCloseBtn')?.addEventListener('click', closeRoughSheet);
  window.addEventListener('resize', () => {
    const overlay = document.getElementById('roughSheetOverlay');
    if (overlay && !overlay.hidden) resizeRoughCanvas();
  });
}

function registerOfflinePwa() {
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

function init() {
  applyTheme();
  applyLanguage();
  applyInitialHashRoute();
  bindEvents();
  window.addEventListener('popstate', handlePopState);
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === ui.view);
  });
  document.querySelectorAll('.view').forEach(sec => {
    sec.classList.toggle('active', sec.id === `view-${ui.view}`);
  });
  pushNavHistory(true);
  renderCurrentView();
  updateSyncIndicators();
  registerOfflinePwa();
  initAutoSync({
    storageKey: STORAGE_KEY,
    getState: () => state,
    applyMergedState: (merged, persistLocal = true) => {
      state = { ...defaultState(), ...merged };
      if (!state.starredCards || typeof state.starredCards !== 'object') state.starredCards = {};
      if (!state.snProgress || typeof state.snProgress !== 'object') state.snProgress = {};
      if (!state.ncertDrillProgress || typeof state.ncertDrillProgress !== 'object') state.ncertDrillProgress = {};
      if (!state.statementProgress || typeof state.statementProgress !== 'object') state.statementProgress = {};
      if (persistLocal) localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      applyTheme();
      applyLanguage();
      renderCurrentView();
    },
    onStatusChange: (info) => updateSyncIndicators(info)
  });
}

init();
