// ============================================================================
// JEE Sprint '27 — Interactive Monochrome Concept Labs (Part 2: 16 Chapters)
// Completes 100% (63/63) Interactive Apple-Monochrome DPR-Retina Canvas Labs
// Zero external libraries · Live CSS Tokens · Light & OLED Dark Mode Reactive
// ============================================================================

export const CONCEPT_LAB_META_P2 = {
  'phy-units': {
    title: 'Dimensional Analysis & Error Propagation Lab',
    subtitle: 'Tune powers p, q, r and % errors in X = aᵖbᵍ/cʳ to see why denominator errors still add positively.',
    formulaHint: 'δX/X = |p|(δa/a) + |q|(δb/b) + |r|(δc/c)',
  },
  'phy-wep': {
    title: 'Vertical Circular Motion & Loop-the-Loop Lab',
    subtitle: 'Vary bottom launch speed v₀ and radius R across Oscillation, Slack-String Leave, and Full-Loop regimes.',
    formulaHint: 'Osc < √(2gR)  ·  Loop ≥ √(5gR)  ·  T = mv²/R + mg cosθ',
  },
  'chem-mole': {
    title: 'Limiting Reagent & Stoichiometry Yield Lab',
    subtitle: 'Compare initial vs final moles across classic reactions to identify the limiting reagent, excess, and yield.',
    formulaHint: 'ξ = min(n_A/a, n_B/b)  ·  Yield = c · ξ',
  },
  'chem-thermo': {
    title: 'Gibbs Free Energy ΔG = ΔH − TΔS Spontaneity Lab',
    subtitle: 'Sweep ΔH, ΔS, and T to map spontaneous vs non-spontaneous zones and exact crossover temperature T*.',
    formulaHint: 'ΔG = ΔH − TΔS  ·  T* = ΔH / ΔS  ·  ΔG < 0 ⇒ Spont',
  },
  'chem-periodic': {
    title: 'Period 2 & 3 Ionization Energy & Radius Anomaly Lab',
    subtitle: 'Inspect NCERT periodic trends and electronic anomalies: Be > B, N > O, Mg > Al, P > S, and Cl > F.',
    formulaHint: 'Half-filled p³ & Full s² resist IE₁  ·  Δ_egH: Cl > F',
  },
  'chem-pblock': {
    title: 'Oxoacids of Phosphorus & Sulphur Explorer',
    subtitle: 'Inspect crisp structural bond diagrams (P–OH, P–H, P=O, S–O–O–S) with exact oxidation state & basicity.',
    formulaHint: 'Basicity = # of –OH  ·  Reducing = # of P–H  ·  Peroxo O = −1',
  },
  'chem-dfblock': {
    title: '3d-Series Spin-Only Magnetic Moment μ Lab',
    subtitle: 'Fill 3d orbitals via Hund’s rule across Sc³⁺–Zn²⁺ to trace μ = √(n(n+2)) peaking at d⁵ (5.92 BM).',
    formulaHint: 'μ = √(n(n+2)) BM  ·  d⁰ / d¹⁰ ⇒ Colourless & Diamagnetic',
  },
  'chem-coordination': {
    title: 'Crystal Field Splitting (Δ₀ vs P) & CFSE Lab',
    subtitle: 'Compare Weak vs Strong field ligands in Octahedral & Tetrahedral fields with live orbital filling and CFSE.',
    formulaHint: 'O_h: −0.4 n(t₂g) + 0.6 n(e_g)  ·  Δ_t = (4/9)Δ₀ < P',
  },
  'chem-salt': {
    title: 'Qualitative Salt Analysis Group I–V & Anions Explorer',
    subtitle: 'Walk through NCERT group reagents, precipitate colours, K_sp selective precipitation, and confirmatory tests.',
    formulaHint: 'Common-ion control of [S²⁻] & [OH⁻] separates Groups II–IV',
  },
  'chem-goc': {
    title: 'Carbocation Stability & Electronic Effects Comparator',
    subtitle: 'Compare ±I, ±R, and α-H hyperconjugation across para-substituents for C⁺, C⁻, and Ar–COOH acidity.',
    formulaHint: 'EDG (+R/+I/+H) stabilizes C⁺  ·  EWG (−R/−I) stabilizes C⁻',
  },
  'chem-hydrocarbons': {
    title: 'Alkene Stability (ΔH_hyd) & Markovnikov Energy Profile',
    subtitle: 'Relate α-H hyperconjugation to lower |ΔH_hyd| alongside the HBr carbocation transition-state energy curve.',
    formulaHint: 'More α-H ⇒ Lower |ΔH_hyd| ⇒ More Stable  ·  3° > 2° > 1° C⁺',
  },
  'chem-haloalkanes': {
    title: 'S_N1 vs S_N2 Reaction Coordinate & Rate Lab',
    subtitle: 'Toggle substrate (CH₃X → 3°) and solvent (Protic vs Aprotic) to compare 2-step racemization vs 1-step inversion.',
    formulaHint: 'S_N2: CH₃>1°>2° (Aprotic)  ·  S_N1: 3°>2° (Protic, Carbocation)',
  },
  'chem-alcohols': {
    title: 'Substituted Phenol Acidity (pK_a) & Oxidation Lab',
    subtitle: 'Inspect how −R/−I groups stabilize phenoxide (p-NO₂ > o-NO₂ > m-NO₂) and compare 1°/2°/3° alcohol oxidations.',
    formulaHint: 'Lower pK_a ⇒ Stronger Acid  ·  p-NO₂ (7.15) > o-NO₂ (7.23)',
  },
  'chem-carbonyls': {
    title: 'Carbonyl Reactivity & Aldol vs Cannizzaro Classifier',
    subtitle: 'Rank nucleophilic addition reactivity and verify α-H count, Aldol, Cannizzaro, Tollens, Fehling & Iodoform tests.',
    formulaHint: 'α-H ≥ 1 ⇒ Aldol  ·  0 α-H ⇒ Cannizzaro  ·  PhCHO fails Fehling',
  },
  'chem-amines': {
    title: 'Aqueous vs Gas-Phase Amine Basicity (213 vs 231) Lab',
    subtitle: 'Visualize how inductive, H-bond solvation, and steric effects create 2°>1°>3° (Me) vs 2°>3°>1° (Et).',
    formulaHint: 'Gas: 3°>2°>1°  ·  Aq Me: 2°>1°>3° (213)  ·  Aq Et: 2°>3°>1° (231)',
  },
  'chem-biomolecules': {
    title: 'Amino Acid Zwitterion Titration & Isoelectric Point (pI)',
    subtitle: 'Sweep solution pH across Glycine, Aspartic Acid, and Lysine to track net charge, titration curve, and pI.',
    formulaHint: 'Neutral: pI = ½(pK₁+pK₂)  ·  At pH = pI: Net Charge = 0',
  },
};

export function hasConceptLabPart2(chapterId) {
  return Boolean(chapterId && Object.prototype.hasOwnProperty.call(CONCEPT_LAB_META_P2, chapterId));
}

// ----------------------------------------------------------------------------
// Lifecycle Management (zero leaks across navigation & re-mounts)
// ----------------------------------------------------------------------------
let activeSessionP2 = null;

export function unmountConceptLabPart2() {
  if (!activeSessionP2) return;
  const s = activeSessionP2;
  activeSessionP2 = null;

  if (s.rafId != null && typeof cancelAnimationFrame === 'function') {
    cancelAnimationFrame(s.rafId);
  }
  if (s.resizeObserver && typeof s.resizeObserver.disconnect === 'function') {
    s.resizeObserver.disconnect();
  }
  if (s.themeObserver && typeof s.themeObserver.disconnect === 'function') {
    s.themeObserver.disconnect();
  }
  if (s.onResize && typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
    window.removeEventListener('resize', s.onResize);
  }
  if (typeof s.cleanup === 'function') {
    try {
      s.cleanup();
    } catch {
      // ignore cleanup errors on detached nodes
    }
  }
}

// ----------------------------------------------------------------------------
// Complementary Apple Monochrome Styles (paired with styles.css .lab-* classes)
// ----------------------------------------------------------------------------
const STYLE_TAG_ID_P2 = 'concept-labs-p2-monochrome-styles';

function ensureLabStylesP2() {
  if (typeof document === 'undefined' || !document.head) return;
  if (document.getElementById(STYLE_TAG_ID_P2)) return;

  const style = document.createElement('style');
  style.id = STYLE_TAG_ID_P2;
  style.textContent = `
.lab-p2-shell {
  background: var(--surface, #FFFFFF);
  border: 1px solid var(--border, #E6E6E9);
  border-radius: var(--radius-lg, 18px);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 13px;
  color: var(--ink, #000000);
}
.lab-p2-head-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.lab-formula-pill {
  font-family: "SF Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 11px;
  color: var(--ink-secondary, #66666E);
  background: var(--surface-subtle, #F4F4F6);
  border: 1px solid var(--border, #E6E6E9);
  border-radius: 999px;
  padding: 4px 10px;
  white-space: nowrap;
}
.lab-reset-btn,
.lab-preset-btn {
  appearance: none;
  border: 1px solid var(--border-strong, #D6D6DC);
  background: var(--surface, #FFFFFF);
  color: var(--ink-secondary, #66666E);
  font-size: 11.5px;
  font-weight: 600;
  padding: 5px 10px;
  border-radius: 999px;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}
.lab-reset-btn {
  color: var(--ink, #000000);
}
.lab-reset-btn:hover,
.lab-preset-btn:hover {
  background: var(--surface-subtle, #F4F4F6);
  color: var(--ink, #000000);
}
.lab-preset-btn.is-active {
  background: var(--ink, #000000);
  color: var(--surface, #FFFFFF);
  border-color: var(--ink, #000000);
}
.lab-ctrl-card {
  background: var(--surface-subtle, #F4F4F6);
  border: 1px solid var(--border, #E6E6E9);
  border-radius: 11px;
  padding: 8px 11px;
}
.lab-range {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 4px;
  border-radius: 999px;
  background: var(--border-strong, #D6D6DC);
  outline: none;
  cursor: pointer;
  margin-top: 3px;
}
.lab-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: var(--ink, #000000);
  border: 2px solid var(--surface, #FFFFFF);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.28);
  cursor: pointer;
}
.lab-range::-moz-range-thumb {
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: var(--ink, #000000);
  border: 2px solid var(--surface, #FFFFFF);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.28);
  cursor: pointer;
}
.lab-kpi strong.is-success { color: var(--success, #248A3D); }
.lab-kpi strong.is-danger { color: var(--danger, #D70015); }
.lab-kpi small {
  font-size: 10.5px;
  color: var(--ink-secondary, #66666E);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.lab-p2-presets-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}
@media (max-width: 680px) {
  .lab-formula-pill { white-space: normal; }
}
`;
  document.head.appendChild(style);
}

// ----------------------------------------------------------------------------
// Live Palette & DPR-Retina Canvas Utilities
// ----------------------------------------------------------------------------
const FONT_SANS = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", sans-serif';
const FONT_MONO = '"SF Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';

function getPalette() {
  const root = typeof document !== 'undefined' ? document.documentElement : null;
  const isDark = Boolean(root && root.getAttribute && root.getAttribute('data-theme') === 'dark');
  const cs = root && typeof getComputedStyle === 'function' ? getComputedStyle(root) : null;
  const read = (name, fallback) => {
    if (!cs || typeof cs.getPropertyValue !== 'function') return fallback;
    const val = cs.getPropertyValue(name);
    return val && val.trim() ? val.trim() : fallback;
  };
  return {
    isDark,
    ink: read('--ink', isDark ? '#F4F4F6' : '#000000'),
    inkSecondary: read('--ink-secondary', isDark ? '#9999A1' : '#66666E'),
    inkMuted: read('--ink-muted', isDark ? '#66666E' : '#9999A1'),
    borderStrong: read('--border-strong', isDark ? 'rgba(230,230,233,0.22)' : '#D6D6DC'),
    border: read('--border', isDark ? 'rgba(230,230,233,0.12)' : '#E6E6E9'),
    surface: read('--surface', isDark ? '#141416' : '#FFFFFF'),
    surfaceSubtle: read('--surface-subtle', isDark ? '#1D1D20' : '#F4F4F6'),
    success: read('--success', isDark ? '#32D74B' : '#248A3D'),
    danger: read('--danger', isDark ? '#FF453A' : '#D70015'),
  };
}

function withAlpha(color, alpha) {
  const c = String(color || '').trim();
  if (c.startsWith('#')) {
    let hex = c.slice(1);
    if (hex.length === 3) hex = hex.split('').map((ch) => ch + ch).join('');
    if (hex.length === 6) {
      const r = parseInt(hex.slice(0, 2), 16);
      const g = parseInt(hex.slice(2, 4), 16);
      const b = parseInt(hex.slice(4, 6), 16);
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
  }
  const m = c.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);
  if (m) return `rgba(${m[1]}, ${m[2]}, ${m[3]}, ${alpha})`;
  return c;
}

function setupCanvas(canvas, cssHeight = 256) {
  const parent = canvas.parentElement;
  const rawW = (parent && parent.clientWidth) || canvas.clientWidth || 580;
  const cssWidth = Math.max(Math.floor(rawW - 12), 280);
  const dpr = Math.min((typeof window !== 'undefined' && window.devicePixelRatio) || 1, 2);
  const targetW = Math.round(cssWidth * dpr);
  const targetH = Math.round(cssHeight * dpr);

  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }
  if (canvas.style) canvas.style.height = `${cssHeight}px`;

  const ctx = canvas.getContext('2d');
  if (ctx && typeof ctx.setTransform === 'function') {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  return { ctx, w: cssWidth, h: cssHeight, dpr };
}

function clearCanvas(ctx, w, h, pal) {
  ctx.fillStyle = pal.surfaceSubtle;
  ctx.fillRect(0, 0, w, h);
}

function roundRectPath(ctx, x, y, w, h, r) {
  const rad = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

function drawPill(ctx, x, y, text, pal, align = 'left', accentColor = null, fillOverride = null) {
  ctx.save();
  ctx.font = `600 10.5px ${FONT_MONO}`;
  const padX = 7;
  const h = 19;
  const tw = ctx.measureText ? ctx.measureText(text).width : text.length * 6.5;
  const bw = tw + padX * 2;
  let bx = x;
  if (align === 'right') bx = x - bw;
  else if (align === 'center') bx = x - bw / 2;

  roundRectPath(ctx, bx, y, bw, h, 6);
  ctx.fillStyle = fillOverride || withAlpha(pal.surface, 0.92);
  ctx.fill();
  ctx.strokeStyle = accentColor ? withAlpha(accentColor, 0.55) : pal.borderStrong;
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = accentColor || pal.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, bx + padX, y + h / 2 + 0.5);
  ctx.restore();
}

function drawDot(ctx, x, y, r, fill, stroke = null, lw = 1.5) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
  ctx.restore();
}

function drawArrow(ctx, x1, y1, x2, y2, color, lw = 1.8, head = 7) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  if (Math.hypot(dx, dy) < 2) return;
  const ang = Math.atan2(dy, dx);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lw;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * Math.cos(ang - 0.42), y2 - head * Math.sin(ang - 0.42));
  ctx.lineTo(x2 - head * Math.cos(ang + 0.42), y2 - head * Math.sin(ang + 0.42));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawSpinArrow(ctx, cx, cy, up, color, h = 15) {
  const half = h / 2;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx, cy + half);
  ctx.lineTo(cx, cy - half);
  if (up) {
    ctx.moveTo(cx, cy - half);
    ctx.lineTo(cx - 3.5, cy - half + 4.5);
  } else {
    ctx.moveTo(cx, cy + half);
    ctx.lineTo(cx + 3.5, cy + half - 4.5);
  }
  ctx.stroke();
  ctx.restore();
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function fmt(n, d = 2) {
  if (!Number.isFinite(n)) return '—';
  return Number(n).toFixed(d);
}

// ----------------------------------------------------------------------------
// UI Builders (reusing .lab-controls, .lab-ctrl, .lab-kpis, .lab-presets)
// ----------------------------------------------------------------------------
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function buildPresets(parent, options, activeVal, onSelect, extraBtns = []) {
  const row = el('div', 'lab-p2-presets-row');
  const group = el('div', 'lab-presets');
  const btns = new Map();

  for (const opt of options) {
    const btn = el('button', 'lab-preset-btn', opt.label);
    btn.type = 'button';
    if (opt.value === activeVal) btn.classList.add('is-active');
    btn.addEventListener('click', () => {
      for (const [k, b] of btns) b.classList.toggle('is-active', k === opt.value);
      onSelect(opt.value);
    });
    btns.set(opt.value, btn);
    group.appendChild(btn);
  }
  row.appendChild(group);

  if (extraBtns.length) {
    const right = el('div', 'lab-presets');
    for (const eb of extraBtns) right.appendChild(eb);
    row.appendChild(right);
  }

  parent.appendChild(row);
  return {
    setActive(val) {
      for (const [k, b] of btns) b.classList.toggle('is-active', k === val);
    },
  };
}

function buildSliders(parent, specs, onChange) {
  const grid = el('div', 'lab-controls');
  const map = {};
  for (const sp of specs) {
    const wrap = el('div', 'lab-ctrl lab-ctrl-card');
    const top = el('div', 'lab-ctrl-top');
    const lbl = el('span', '', sp.label);
    const valEl = el('strong', '', sp.format(sp.value));
    top.append(lbl, valEl);

    const input = el('input', 'lab-range');
    input.type = 'range';
    input.min = String(sp.min);
    input.max = String(sp.max);
    input.step = String(sp.step);
    input.value = String(sp.value);
    input.setAttribute('aria-label', sp.label);

    input.addEventListener('input', () => {
      const v = parseFloat(input.value);
      valEl.textContent = sp.format(v);
      onChange(sp.key, v);
    });

    wrap.append(top, input);
    grid.appendChild(wrap);
    map[sp.key] = {
      input,
      valEl,
      setValue(v) {
        input.value = String(v);
        valEl.textContent = sp.format(v);
      },
    };
  }
  parent.appendChild(grid);
  return map;
}

function buildKpis(parent, defs) {
  const strip = el('div', 'lab-kpis');
  const refs = {};
  for (const d of defs) {
    const card = el('div', 'lab-kpi');
    const lbl = el('span', '', d.label);
    const val = el('strong', '', '—');
    const sub = el('small', '', d.sub || '');
    card.append(lbl, val, sub);
    strip.appendChild(card);
    refs[d.key] = { val, sub };
  }
  parent.appendChild(strip);
  return {
    set(key, text, subText, tone) {
      const r = refs[key];
      if (!r) return;
      r.val.textContent = text;
      r.val.classList.remove('is-success', 'is-danger');
      if (tone === 'success') r.val.classList.add('is-success');
      else if (tone === 'danger') r.val.classList.add('is-danger');
      if (subText !== undefined) r.sub.textContent = subText;
    },
  };
}

// ============================================================================
// LAB 1: phy-units — Dimensional Analysis & Error Propagation Lab
// ============================================================================
function initPhyUnitsLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const presets = {
    pendulum: { label: 'g = 4π²L / T²', p: 1, q: 0, r: 2, da: 1.0, db: 0.5, dc: 2.0 },
    young: { label: 'Y = FL / (πr²ΔL)', p: 1, q: 1, r: 2, da: 1.0, db: 1.5, dc: 2.0 },
    density: { label: 'ρ = m / a³', p: 1, q: 0, r: 3, da: 1.5, db: 0.5, dc: 1.0 },
    custom: { label: 'X = a²b¹·⁵ / c³', p: 2, q: 1.5, r: 3, da: 1.5, db: 2.0, dc: 1.0 },
  };
  const state = { preset: 'custom', p: 2, q: 1.5, r: 3, da: 1.5, db: 2.0, dc: 1.0 };

  const presetCtrl = buildPresets(
    controlsEl,
    Object.entries(presets).map(([k, v]) => ({ label: v.label, value: k })),
    state.preset,
    (val) => {
      state.preset = val;
      Object.assign(state, presets[val]);
      for (const k of ['p', 'q', 'r', 'da', 'db', 'dc']) sliders[k].setValue(state[k]);
      draw();
    }
  );

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'p', label: 'Power p (of a)', min: 0, max: 4, step: 0.5, value: state.p, format: (v) => `${v}` },
      { key: 'q', label: 'Power q (of b)', min: 0, max: 4, step: 0.5, value: state.q, format: (v) => `${v}` },
      { key: 'r', label: 'Denom Power r (of c⁻ʳ)', min: 0, max: 4, step: 0.5, value: state.r, format: (v) => `${v}` },
      { key: 'da', label: '% Error δa', min: 0.2, max: 5, step: 0.1, value: state.da, format: (v) => `${v.toFixed(1)}%` },
      { key: 'db', label: '% Error δb', min: 0.2, max: 5, step: 0.1, value: state.db, format: (v) => `${v.toFixed(1)}%` },
      { key: 'dc', label: '% Error δc', min: 0.2, max: 5, step: 0.1, value: state.dc, format: (v) => `${v.toFixed(1)}%` },
    ],
    (key, v) => {
      state[key] = v;
      draw();
    }
  );

  const kpis = buildKpis(kpiEl, [
    { key: 'total', label: 'Max % Error δX' },
    { key: 'dom', label: 'Dominant Error Source' },
    { key: 'denom', label: 'Denom c⁻ʳ Adds (+)' },
    { key: 'expr', label: 'Active Formula' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 252);
    clearCanvas(ctx, w, h, pal);

    const cA = Math.abs(state.p) * state.da;
    const cB = Math.abs(state.q) * state.db;
    const cC = Math.abs(state.r) * state.dc;
    const total = cA + cB + cC;
    const safeTotal = total > 1e-9 ? total : 1;

    const parts = [
      { key: 'a', label: `|p|·δa = ${state.p} × ${state.da.toFixed(1)}%`, val: cA, fill: pal.ink, textOn: pal.surface, tag: 'Numerator aᵖ' },
      { key: 'b', label: `|q|·δb = ${state.q} × ${state.db.toFixed(1)}%`, val: cB, fill: pal.inkSecondary, textOn: pal.surface, tag: 'Numerator bᵍ' },
      { key: 'c', label: `|+r|·δc = ${state.r} × ${state.dc.toFixed(1)}%`, val: cC, fill: pal.danger, textOn: '#FFFFFF', tag: 'Denom c⁻ʳ (ADDS +)' },
    ];
    const dom = parts.reduce((best, cur) => (cur.val > best.val ? cur : best), parts[0]);

    const padX = 22;
    const barW = w - padX * 2;

    // Header formula + stacked total bar
    ctx.fillStyle = pal.ink;
    ctx.font = `700 12.5px ${FONT_SANS}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Stacked Worst-Case Relative Error Budget (All Terms Add Positively)', padX, 14);
    drawPill(ctx, w - padX, 11, `δX = ±${fmt(total, 2)}%`, pal, 'right', total > 10 ? pal.danger : pal.ink);

    // Stacked bar background
    const sy = 40;
    const sh = 34;
    roundRectPath(ctx, padX, sy, barW, sh, 9);
    ctx.fillStyle = pal.surface;
    ctx.fill();
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Stacked segments
    ctx.save();
    roundRectPath(ctx, padX + 1, sy + 1, barW - 2, sh - 2, 8);
    ctx.clip();
    let curX = padX + 1;
    for (const part of parts) {
      const segW = ((barW - 2) * part.val) / safeTotal;
      if (segW > 0.5) {
        ctx.fillStyle = part.fill;
        ctx.fillRect(curX, sy + 1, segW, sh - 2);
        if (segW > 46) {
          ctx.fillStyle = part.textOn;
          ctx.font = `700 10.5px ${FONT_MONO}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(`${part.key}: ${Math.round((part.val / safeTotal) * 100)}%`, curX + segW / 2, sy + sh / 2);
        }
        curX += segW;
      }
    }
    ctx.restore();

    // Individual component horizontal bars
    const rowStartY = 92;
    const rowH = 44;
    const maxScale = Math.max(total, 5);
    const trackX = padX + 132;
    const trackW = Math.max(barW - 210, 80);

    parts.forEach((part, idx) => {
      const y = rowStartY + idx * rowH;
      const pct = total > 1e-9 ? (part.val / total) * 100 : 0;
      const isDom = part.key === dom.key && total > 0;

      ctx.fillStyle = isDom ? pal.ink : pal.inkSecondary;
      ctx.font = `${isDom ? '700' : '600'} 11.5px ${FONT_SANS}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(part.tag, padX, y + 3);

      ctx.fillStyle = pal.inkMuted;
      ctx.font = `500 10.5px ${FONT_MONO}`;
      ctx.fillText(part.label, padX, y + 20);

      // Bar track
      roundRectPath(ctx, trackX, y + 8, trackW, 18, 6);
      ctx.fillStyle = pal.surface;
      ctx.fill();
      ctx.strokeStyle = pal.border;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Bar fill
      const fw = Math.max(0, (part.val / maxScale) * trackW);
      if (fw > 1) {
        roundRectPath(ctx, trackX, y + 8, fw, 18, 6);
        ctx.fillStyle = part.fill;
        ctx.fill();
      }

      // Value readout on right
      ctx.fillStyle = part.key === 'c' ? pal.danger : pal.ink;
      ctx.font = `700 11px ${FONT_MONO}`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(`+${fmt(part.val, 2)}% (${Math.round(pct)}%)`, w - padX, y + 17);
    });

    // Bottom conceptual callout explaining why denominator adds
    ctx.fillStyle = pal.inkSecondary;
    ctx.font = `500 11px ${FONT_SANS}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText(
      'Rule: ln X = p ln a + q ln b − r ln c  ⇒  (ΔX/X)_max = |p|(Δa/a) + |q|(Δb/b) + |−r|(Δc/c)',
      padX,
      h - 10
    );

    kpis.set('total', `±${fmt(total, 2)}%`, 'Worst-case max error', total > 12 ? 'danger' : undefined);
    kpis.set(
      'dom',
      total > 0 ? `${dom.key} (${Math.round((dom.val / safeTotal) * 100)}%)` : 'None',
      `Contributes +${fmt(dom.val, 2)}%`,
      dom.key === 'c' ? 'danger' : undefined
    );
    kpis.set('denom', `+${fmt(cC, 2)}%`, `NEVER −${fmt(cC, 2)}% (signs align)`, cC > 0 ? 'danger' : undefined);
    kpis.set('expr', `a^${state.p} · b^${state.q} / c^${state.r}`, `Σ powers = ${fmt(state.p + state.q + state.r, 1)}`);
  }

  onRegister({
    redraw: draw,
    reset() {
      state.preset = 'custom';
      Object.assign(state, presets.custom);
      presetCtrl.setActive('custom');
      for (const k of ['p', 'q', 'r', 'da', 'db', 'dc']) sliders[k].setValue(state[k]);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 2: phy-wep — Vertical Circular Motion & Loop-the-Loop Lab
// ============================================================================
function initPhyWepLab({ canvas, controlsEl, kpiEl, session, onRegister }) {
  const g = 9.8;
  const m = 1.0;
  const state = { v0: 9.0, R: 2.0, playing: true, phase: 0 };

  const playBtn = el('button', 'lab-preset-btn is-active', 'Pause');
  playBtn.type = 'button';
  playBtn.addEventListener('click', () => {
    state.playing = !state.playing;
    playBtn.textContent = state.playing ? 'Pause' : 'Play';
    playBtn.classList.toggle('is-active', state.playing);
  });

  const regimePresets = [
    { label: 'Oscillate (<√2gR)', value: 'osc' },
    { label: 'Slack Leave (√2gR–√5gR)', value: 'slack' },
    { label: 'Critical Loop (√5gR)', value: 'crit' },
    { label: 'Full Loop (>√5gR)', value: 'full' },
  ];

  const presetCtrl = buildPresets(
    controlsEl,
    regimePresets,
    'slack',
    (mode) => {
      const vOsc = Math.sqrt(2 * g * state.R);
      const vLoop = Math.sqrt(5 * g * state.R);
      if (mode === 'osc') state.v0 = clamp(Number((vOsc * 0.72).toFixed(1)), 2, 14);
      else if (mode === 'slack') state.v0 = clamp(Number(((vOsc + vLoop) * 0.5).toFixed(1)), 2, 14);
      else if (mode === 'crit') state.v0 = clamp(Number((vLoop + 0.05).toFixed(1)), 2, 14);
      else state.v0 = clamp(Number((vLoop * 1.2).toFixed(1)), 2, 14);
      sliders.v0.setValue(state.v0);
      state.phase = 0;
      drawFrame();
    },
    [playBtn]
  );

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'v0', label: 'Bottom Launch Speed v₀', min: 2, max: 14, step: 0.1, value: state.v0, format: (v) => `${v.toFixed(1)} m/s` },
      { key: 'R', label: 'Circle Radius R', min: 1.0, max: 4.0, step: 0.2, value: state.R, format: (v) => `${v.toFixed(1)} m` },
    ],
    (key, v) => {
      state[key] = v;
      state.phase = 0;
      syncPresetBadge();
      drawFrame();
    }
  );

  const kpis = buildKpis(kpiEl, [
    { key: 'regime', label: 'Motion Regime' },
    { key: 'tension', label: 'Live Tension T(θ)' },
    { key: 'speed', label: 'Live Speed v(θ)' },
    { key: 'crit', label: 'Critical Speeds' },
  ]);

  function getRegime() {
    const vOsc = Math.sqrt(2 * g * state.R);
    const vLoop = Math.sqrt(5 * g * state.R);
    if (state.v0 < vOsc - 1e-3) return { type: 'osc', vOsc, vLoop };
    if (state.v0 < vLoop - 1e-3) return { type: 'slack', vOsc, vLoop };
    return { type: 'loop', vOsc, vLoop };
  }

  function syncPresetBadge() {
    const reg = getRegime();
    if (reg.type === 'osc') presetCtrl.setActive('osc');
    else if (reg.type === 'slack') presetCtrl.setActive('slack');
    else if (Math.abs(state.v0 - reg.vLoop) < 0.35) presetCtrl.setActive('crit');
    else presetCtrl.setActive('full');
  }

  function drawFrame() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 256);
    clearCanvas(ctx, w, h, pal);

    const { v0, R } = state;
    const { type, vOsc, vLoop } = getRegime();

    // Layout: Left circle schematic (46%), Right T(θ) & v(θ) graph (54%)
    const leftW = Math.min(w * 0.45, 255);
    const cx = leftW * 0.52;
    const cy = h * 0.52;
    const radPx = Math.min(leftW * 0.37, h * 0.37, 84);

    // Draw circular track
    ctx.save();
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, cy, radPx, 0, Math.PI * 2);
    ctx.stroke();

    // Horizontal mid-line (θ = 90°) and vertical axis
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = pal.border;
    ctx.beginPath();
    ctx.moveTo(cx - radPx - 10, cy);
    ctx.lineTo(cx + radPx + 10, cy);
    ctx.moveTo(cx, cy - radPx - 8);
    ctx.lineTo(cx, cy + radPx + 8);
    ctx.stroke();
    ctx.restore();

    // Pivot O
    drawDot(ctx, cx, cy, 3.2, pal.ink);
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `600 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('O', cx + 6, cy - 6);

    // Compute bob position (world: x right, y up; θ=0 at bottom (0,-R), counter-clockwise)
    let theta = 0;
    let bobWx = 0;
    let bobWy = -R;
    let isSlack = false;
    let liveT = m * (v0 * v0 / R + g);
    let liveV = v0;
    let thetaCrit = Math.PI;

    if (type === 'osc') {
      const cosMax = clamp(1 - (v0 * v0) / (2 * g * R), -1, 1);
      thetaCrit = Math.acos(cosMax);
      theta = thetaCrit * Math.sin(state.phase);
      bobWx = R * Math.sin(theta);
      bobWy = -R * Math.cos(theta);
      liveV = Math.sqrt(Math.max(0, v0 * v0 - 2 * g * R * (1 - Math.cos(theta))));
      liveT = Math.max(0, m * ((v0 * v0) / R + g * (3 * Math.cos(theta) - 2)));

      // Highlight swept oscillation arc
      ctx.save();
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(cx, cy, radPx, Math.PI / 2 - thetaCrit, Math.PI / 2 + thetaCrit);
      ctx.stroke();
      ctx.restore();
    } else if (type === 'slack') {
      const cosLeave = clamp(2 / 3 - (v0 * v0) / (3 * g * R), -1, 1);
      thetaCrit = Math.acos(cosLeave); // between π/2 and π
      const vLeave = Math.sqrt(Math.max(0, g * R * (-cosLeave)));
      const xL = R * Math.sin(thetaCrit);
      const yL = -R * Math.cos(thetaCrit);
      // Tangent unit vector at θ (CCW): (cosθ, sinθ)
      const vxL = vLeave * Math.cos(thetaCrit);
      const vyL = vLeave * Math.sin(thetaCrit);
      const tFlight = Math.max(0.25, (2 * vyL) / g + 0.35);

      // Draw dashed slack projectile arc
      ctx.save();
      ctx.strokeStyle = pal.danger;
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let i = 0; i <= 36; i++) {
        const dt = (tFlight * i) / 36;
        const pxW = xL + vxL * dt;
        const pyW = yL + vyL * dt - 0.5 * g * dt * dt;
        if (Math.hypot(pxW, pyW) > R * 1.03 && i > 2) break;
        const sx = cx + (pxW / R) * radPx;
        const sy = cy - (pyW / R) * radPx;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
      ctx.restore();

      // Mark leave point
      const leaveSx = cx + (xL / R) * radPx;
      const leaveSy = cy - (yL / R) * radPx;
      drawDot(ctx, leaveSx, leaveSy, 4.2, pal.danger, pal.surface, 1.5);

      // Cycle: 0..1 goes up circle to thetaCrit, 1..1.75 flies on parabola
      const cyc = state.phase % 1.75;
      if (cyc <= 1.0) {
        theta = cyc * thetaCrit;
        bobWx = R * Math.sin(theta);
        bobWy = -R * Math.cos(theta);
        liveV = Math.sqrt(Math.max(0, v0 * v0 - 2 * g * R * (1 - Math.cos(theta))));
        liveT = Math.max(0, m * ((v0 * v0) / R + g * (3 * Math.cos(theta) - 2)));
      } else {
        isSlack = true;
        theta = thetaCrit;
        const dt = ((cyc - 1.0) / 0.75) * tFlight * 0.85;
        bobWx = xL + vxL * dt;
        bobWy = yL + vyL * dt - 0.5 * g * dt * dt;
        const vx = vxL;
        const vy = vyL - g * dt;
        liveV = Math.hypot(vx, vy);
        liveT = 0;
      }
    } else {
      theta = ((state.phase % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      bobWx = R * Math.sin(theta);
      bobWy = -R * Math.cos(theta);
      liveV = Math.sqrt(Math.max(0, v0 * v0 - 2 * g * R * (1 - Math.cos(theta))));
      liveT = Math.max(0, m * ((v0 * v0) / R + g * (3 * Math.cos(theta) - 2)));

      ctx.save();
      ctx.strokeStyle = withAlpha(pal.success, 0.45);
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, radPx, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    const bobSx = cx + (bobWx / R) * radPx;
    const bobSy = cy - (bobWy / R) * radPx;

    // Draw string (wavy/dashed if slack, crisp solid if taut)
    ctx.save();
    if (isSlack) {
      ctx.strokeStyle = pal.danger;
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.quadraticCurveTo((cx + bobSx) / 2 + 8, (cy + bobSy) / 2 + 12, bobSx, bobSy);
      ctx.stroke();
    } else {
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(bobSx, bobSy);
      ctx.stroke();
    }
    ctx.restore();

    // Draw bob
    drawDot(ctx, bobSx, bobSy, 6.5, isSlack ? pal.danger : pal.ink, pal.surface, 2);

    // Top & bottom labels on circle
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `600 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText('180° (Top)', cx, cy - radPx - 5);
    ctx.textBaseline = 'top';
    ctx.fillText('0° (Bottom)', cx, cy + radPx + 5);

    // Right panel: T(θ) and v(θ) graph across θ ∈ [0°, 180°]
    const gx = leftW + 18;
    const gw = Math.max(w - gx - 18, 120);
    const gy = 34;
    const gh = h - 66;

    // Graph box
    roundRectPath(ctx, gx, gy, gw, gh, 10);
    ctx.fillStyle = pal.surface;
    ctx.fill();
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = pal.ink;
    ctx.font = `700 11px ${FONT_SANS}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Tension T(θ) [solid] & Speed v(θ) [dashed]', gx + 8, 13);

    const maxT = Math.max(m * ((v0 * v0) / R + g) * 1.12, 35);
    const tZeroY = gy + gh - 24;
    const plotTop = gy + 14;
    const plotSpanY = Math.max(tZeroY - plotTop, 40);

    // T = 0 baseline
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(gx + 10, tZeroY);
    ctx.lineTo(gx + gw - 10, tZeroY);
    ctx.stroke();

    const toGx = (th) => gx + 14 + (clamp(th, 0, Math.PI) / Math.PI) * (gw - 28);
    const toTy = (Tval) => tZeroY - (clamp(Tval, -maxT * 0.15, maxT) / maxT) * plotSpanY;
    const toVy = (Vval) => tZeroY - (clamp(Vval, 0, Math.max(v0 * 1.15, 6)) / Math.max(v0 * 1.15, 6)) * plotSpanY;

    // Plot T(θ)
    ctx.save();
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    let started = false;
    for (let i = 0; i <= 90; i++) {
      const th = (Math.PI * i) / 90;
      if (th > thetaCrit + 1e-4) break;
      const Tv = Math.max(0, m * ((v0 * v0) / R + g * (3 * Math.cos(th) - 2)));
      const px = toGx(th);
      const py = toTy(Tv);
      if (!started) {
        ctx.moveTo(px, py);
        started = true;
      } else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Plot v(θ) dashed
    ctx.strokeStyle = pal.inkSecondary;
    ctx.setLineDash([4, 3]);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    started = false;
    for (let i = 0; i <= 90; i++) {
      const th = (Math.PI * i) / 90;
      if (th > thetaCrit + 1e-4) break;
      const Vv = Math.sqrt(Math.max(0, v0 * v0 - 2 * g * R * (1 - Math.cos(th))));
      const px = toGx(th);
      const py = toVy(Vv);
      if (!started) {
        ctx.moveTo(px, py);
        started = true;
      } else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();

    // Mark current θ cursor (fold θ > π symmetrically into [0, π])
    const effTheta = Math.abs(theta) <= Math.PI ? Math.abs(theta) : Math.PI * 2 - Math.abs(theta);
    const curGx = toGx(effTheta);
    drawDot(ctx, curGx, toTy(liveT), 4.5, isSlack ? pal.danger : pal.ink, pal.surface, 1.5);
    drawDot(ctx, curGx, toVy(liveV), 3.5, pal.inkSecondary, pal.surface, 1.2);

    // Axis ticks
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `600 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('0°', toGx(0), tZeroY + 5);
    ctx.fillText('90°', toGx(Math.PI / 2), tZeroY + 5);
    ctx.fillText('180°', toGx(Math.PI), tZeroY + 5);

    // Status pill inside graph
    const pillText =
      type === 'osc'
        ? `θ_max = ${fmt((thetaCrit * 180) / Math.PI, 1)}°`
        : type === 'slack'
        ? `Slacks at θ = ${fmt((thetaCrit * 180) / Math.PI, 1)}°`
        : `T_top = ${fmt(Math.max(0, m * ((v0 * v0) / R - 5 * g)), 1)} N`;
    drawPill(ctx, gx + gw - 8, gy + 8, pillText, pal, 'right', type === 'loop' ? pal.success : type === 'slack' ? pal.danger : pal.ink);

    // Update KPIs
    if (type === 'osc') {
      kpis.set('regime', 'Oscillates (Pendulum)', `Max θ = ${fmt((thetaCrit * 180) / Math.PI, 1)}° (< 90°)`);
    } else if (type === 'slack') {
      kpis.set('regime', 'Leaves Circle (Slack)', `T = 0 at θ = ${fmt((thetaCrit * 180) / Math.PI, 1)}°`, 'danger');
    } else {
      kpis.set('regime', 'Completes Full Loop!', `v_top = ${fmt(Math.sqrt(Math.max(0, v0 * v0 - 4 * g * R)), 2)} m/s`, 'success');
    }
    kpis.set('tension', `${fmt(liveT, 1)} N`, isSlack ? 'String SLACK (T = 0)' : `m = 1 kg · θ = ${fmt((effTheta * 180) / Math.PI, 0)}°`, isSlack ? 'danger' : undefined);
    kpis.set('speed', `${fmt(liveV, 2)} m/s`, `Bottom v₀ = ${fmt(v0, 1)} m/s`);
    kpis.set('crit', `${fmt(vOsc, 2)} / ${fmt(vLoop, 2)}`, '√2gR (90°) / √5gR (Loop) m/s');
  }

  let lastTs = 0;
  function tick(ts) {
    if (activeSessionP2 !== session) return;
    if (!lastTs) lastTs = ts;
    const dt = Math.min((ts - lastTs) / 1000, 0.05);
    lastTs = ts;
    if (state.playing) {
      const reg = getRegime();
      const rate = reg.type === 'osc' ? 2.2 : reg.type === 'slack' ? 0.72 : 1.7 + (state.v0 / Math.max(state.R, 1)) * 0.14;
      state.phase += dt * rate;
      drawFrame();
    }
    if (typeof requestAnimationFrame === 'function') {
      session.rafId = requestAnimationFrame(tick);
    }
  }

  onRegister({
    redraw: drawFrame,
    reset() {
      state.v0 = 9.0;
      state.R = 2.0;
      state.phase = 0;
      state.playing = true;
      playBtn.textContent = 'Pause';
      playBtn.classList.add('is-active');
      sliders.v0.setValue(state.v0);
      sliders.R.setValue(state.R);
      syncPresetBadge();
      drawFrame();
    },
  });

  syncPresetBadge();
  drawFrame();
  if (typeof requestAnimationFrame === 'function') {
    session.rafId = requestAnimationFrame(tick);
  }
}

// ============================================================================
// LAB 3: chem-mole — Limiting Reagent & Stoichiometry Yield Lab
// ============================================================================
function initChemMoleLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const reactions = {
    haber: { label: 'Haber: N₂ + 3H₂ → 2NH₃', a: 1, b: 3, c: 2, d: 0, A: 'N₂', B: 'H₂', C: 'NH₃', D: '', nA: 3, nB: 6 },
    water: { label: 'Water: 2H₂ + O₂ → 2H₂O', a: 2, b: 1, c: 2, d: 0, A: 'H₂', B: 'O₂', C: 'H₂O', D: '', nA: 5, nB: 4 },
    comb: { label: 'CH₄ + 2O₂ → CO₂ + 2H₂O', a: 1, b: 2, c: 1, d: 2, A: 'CH₄', B: 'O₂', C: 'CO₂', D: 'H₂O', nA: 3, nB: 4 },
  };
  const state = { rxn: 'haber', nA: 3, nB: 6 };

  const presetCtrl = buildPresets(
    controlsEl,
    Object.entries(reactions).map(([k, v]) => ({ label: v.label, value: k })),
    state.rxn,
    (val) => {
      state.rxn = val;
      state.nA = reactions[val].nA;
      state.nB = reactions[val].nB;
      sliders.nA.setValue(state.nA);
      sliders.nB.setValue(state.nB);
      draw();
    }
  );

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'nA', label: 'Initial Moles Reactant A (n_A)', min: 0.5, max: 12, step: 0.5, value: state.nA, format: (v) => `${v.toFixed(1)} mol` },
      { key: 'nB', label: 'Initial Moles Reactant B (n_B)', min: 0.5, max: 12, step: 0.5, value: state.nB, format: (v) => `${v.toFixed(1)} mol` },
    ],
    (k, v) => {
      state[k] = v;
      draw();
    }
  );

  const kpis = buildKpis(kpiEl, [
    { key: 'lr', label: 'Limiting Reagent (LR)' },
    { key: 'excess', label: 'Excess Remaining' },
    { key: 'yield', label: 'Theoretical Yield' },
    { key: 'extent', label: 'Extent ξ = min(n/coeff)' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 254);
    clearCanvas(ctx, w, h, pal);

    const rx = reactions[state.rxn];
    const ratioA = state.nA / rx.a;
    const ratioB = state.nB / rx.b;
    const xi = Math.min(ratioA, ratioB);
    const remA = Math.max(0, state.nA - rx.a * xi);
    const remB = Math.max(0, state.nB - rx.b * xi);
    const prodC = rx.c * xi;
    const prodD = rx.d * xi;

    const eqEps = 1e-6;
    const lr =
      Math.abs(ratioA - ratioB) < eqEps ? 'BOTH' : ratioA < ratioB ? 'A' : 'B';

    const padX = 24;
    const topY = 44;
    const baseY = h - 42;
    const plotH = Math.max(baseY - topY, 90);

    // Header equation + ratio pill
    ctx.fillStyle = pal.ink;
    ctx.font = `700 12.5px ${FONT_SANS}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(`Before (dashed outline) vs After Reaction (solid fill)`, padX, 14);
    drawPill(
      ctx,
      w - padX,
      11,
      `n_${rx.A}/${rx.a} = ${fmt(ratioA, 2)}  vs  n_${rx.B}/${rx.b} = ${fmt(ratioB, 2)}`,
      pal,
      'right'
    );

    const species = [
      { name: rx.A, before: state.nA, after: remA, isLR: lr === 'A' || lr === 'BOTH', isProd: false },
      { name: rx.B, before: state.nB, after: remB, isLR: lr === 'B' || lr === 'BOTH', isProd: false },
      { name: rx.C, before: 0, after: prodC, isLR: false, isProd: true },
    ];
    if (rx.d > 0) {
      species.push({ name: rx.D, before: 0, after: prodD, isLR: false, isProd: true });
    }

    const maxVal = Math.max(...species.map((s) => Math.max(s.before, s.after)), 4) * 1.18;
    const colW = (w - padX * 2) / species.length;
    const barW = Math.min(colW * 0.42, 62);

    // Horizontal baseline + grid
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    for (let i = 1; i <= 3; i++) {
      const gy = baseY - (plotH * i) / 3;
      ctx.beginPath();
      ctx.moveTo(padX, gy);
      ctx.lineTo(w - padX, gy);
      ctx.stroke();
    }
    ctx.strokeStyle = pal.borderStrong;
    ctx.beginPath();
    ctx.moveTo(padX, baseY);
    ctx.lineTo(w - padX, baseY);
    ctx.stroke();

    species.forEach((sp, idx) => {
      const cx = padX + colW * (idx + 0.5);
      const bx = cx - barW / 2;

      // Before ghost bar (for reactants)
      if (sp.before > 0) {
        const bh = (sp.before / maxVal) * plotH;
        ctx.save();
        roundRectPath(ctx, bx, baseY - bh, barW, bh, 6);
        ctx.fillStyle = withAlpha(pal.inkMuted, 0.14);
        ctx.fill();
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = pal.inkSecondary;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();

        // Initial mole tag above ghost bar
        ctx.fillStyle = pal.inkSecondary;
        ctx.font = `600 10px ${FONT_MONO}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(`init ${fmt(sp.before, 1)}`, cx, baseY - bh - 4);
      }

      // After solid bar
      if (sp.after > 0.01) {
        const ah = (sp.after / maxVal) * plotH;
        roundRectPath(ctx, bx, baseY - ah, barW, ah, 6);
        ctx.fillStyle = sp.isProd ? pal.ink : pal.inkSecondary;
        ctx.fill();

        ctx.fillStyle = sp.isProd ? pal.ink : pal.inkSecondary;
        ctx.font = `700 10.5px ${FONT_MONO}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        const labelY = sp.before > sp.after + 0.5 ? baseY - ah - 3 : baseY - ah - 4;
        if (sp.isProd || sp.before - sp.after > maxVal * 0.14) {
          ctx.fillText(`${fmt(sp.after, 2)} mol`, cx, labelY);
        }
      }

      // Badge for LR or Yield
      if (sp.isLR) {
        drawPill(ctx, cx, baseY - 26, 'LIMITING · 0', pal, 'center', pal.danger);
      } else if (sp.isProd) {
        drawPill(ctx, cx, Math.max(topY + 2, baseY - (sp.after / maxVal) * plotH - 25), 'YIELD', pal, 'center', pal.success);
      }

      // X-axis species label
      ctx.fillStyle = pal.ink;
      ctx.font = `700 12px ${FONT_SANS}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(sp.name, cx, baseY + 8);
      ctx.fillStyle = pal.inkMuted;
      ctx.font = `500 10px ${FONT_MONO}`;
      ctx.fillText(sp.isProd ? 'Product' : sp.isLR ? 'Depleted' : `Left ${fmt(sp.after, 2)}`, cx, baseY + 24);
    });

    if (lr === 'BOTH') {
      kpis.set('lr', 'Exact Stoichiometric', `${rx.A} & ${rx.B} both finish`, 'success');
      kpis.set('excess', '0.00 mol', 'Zero excess reactant');
    } else if (lr === 'A') {
      kpis.set('lr', `${rx.A} (Limiting)`, `Smaller ratio: ${fmt(ratioA, 2)}`, 'danger');
      kpis.set('excess', `${fmt(remB, 2)} mol ${rx.B}`, `Used ${fmt(rx.b * xi, 2)} of ${fmt(state.nB, 1)} mol`);
    } else {
      kpis.set('lr', `${rx.B} (Limiting)`, `Smaller ratio: ${fmt(ratioB, 2)}`, 'danger');
      kpis.set('excess', `${fmt(remA, 2)} mol ${rx.A}`, `Used ${fmt(rx.a * xi, 2)} of ${fmt(state.nA, 1)} mol`);
    }
    const yieldStr = rx.d > 0 ? `${fmt(prodC, 2)} ${rx.C} + ${fmt(prodD, 2)} ${rx.D}` : `${fmt(prodC, 2)} mol ${rx.C}`;
    kpis.set('yield', yieldStr, '100% theoretical yield', 'success');
    kpis.set('extent', `${fmt(xi, 2)} mol`, `min(${fmt(ratioA, 2)}, ${fmt(ratioB, 2)})`);
  }

  onRegister({
    redraw: draw,
    reset() {
      state.rxn = 'haber';
      state.nA = reactions.haber.nA;
      state.nB = reactions.haber.nB;
      presetCtrl.setActive('haber');
      sliders.nA.setValue(state.nA);
      sliders.nB.setValue(state.nB);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 4: chem-thermo — Gibbs Free Energy ΔG = ΔH − TΔS Spontaneity Lab
// ============================================================================
function initChemThermoLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const cases = {
    highT: { label: 'High-T Spont (+ΔH, +ΔS)', dH: 80, dS: 160, T: 650 },
    lowT: { label: 'Low-T Spont (−ΔH, −ΔS)', dH: -75, dS: -150, T: 350 },
    always: { label: 'Always Spont (−ΔH, +ΔS)', dH: -60, dS: 120, T: 400 },
    never: { label: 'Never Spont (+ΔH, −ΔS)', dH: 60, dS: -120, T: 400 },
  };
  const state = { caseKey: 'highT', dH: 80, dS: 160, T: 650 };

  const presetCtrl = buildPresets(
    controlsEl,
    Object.entries(cases).map(([k, v]) => ({ label: v.label, value: k })),
    state.caseKey,
    (val) => {
      state.caseKey = val;
      Object.assign(state, cases[val]);
      sliders.dH.setValue(state.dH);
      sliders.dS.setValue(state.dS);
      sliders.T.setValue(state.T);
      draw();
    }
  );

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'dH', label: 'Enthalpy ΔH', min: -120, max: 120, step: 5, value: state.dH, format: (v) => `${v > 0 ? '+' : ''}${v} kJ/mol` },
      { key: 'dS', label: 'Entropy ΔS', min: -300, max: 300, step: 10, value: state.dS, format: (v) => `${v > 0 ? '+' : ''}${v} J/mol·K` },
      { key: 'T', label: 'Temperature T', min: 100, max: 1000, step: 10, value: state.T, format: (v) => `${v} K` },
    ],
    (k, v) => {
      state[k] = v;
      draw();
    }
  );

  const kpis = buildKpis(kpiEl, [
    { key: 'dg', label: 'Gibbs ΔG = ΔH − TΔS' },
    { key: 'verdict', label: 'Spontaneity at T' },
    { key: 'tstar', label: 'Crossover T* = ΔH/ΔS' },
    { key: 'regime', label: '4-Case Rule' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 254);
    clearCanvas(ctx, w, h, pal);

    const { dH, dS, T } = state;
    const dSkJ = dS / 1000; // kJ / (mol K)
    const dG = dH - T * dSkJ;
    const hasCross = Math.abs(dS) > 1e-6 && (dH / dSkJ) > 0;
    const Tstar = Math.abs(dS) > 1e-6 ? dH / dSkJ : NaN;

    const padL = 52;
    const padR = 24;
    const padT = 26;
    const padB = 34;
    const pw = w - padL - padR;
    const ph = h - padT - padB;

    const tMin = 0;
    const tMax = 1050;
    const gAt0 = dH;
    const gAtMax = dH - tMax * dSkJ;
    const gBound = Math.max(130, Math.abs(gAt0) * 1.15, Math.abs(gAtMax) * 1.12);

    const toX = (temp) => padL + ((temp - tMin) / (tMax - tMin)) * pw;
    const toY = (gVal) => padT + ph / 2 - (clamp(gVal, -gBound, gBound) / gBound) * (ph / 2);
    const zeroY = toY(0);

    // Shade Non-Spontaneous (ΔG > 0, top half) and Spontaneous (ΔG < 0, bottom half)
    ctx.fillStyle = withAlpha(pal.danger, pal.isDark ? 0.08 : 0.05);
    ctx.fillRect(padL, padT, pw, zeroY - padT);
    ctx.fillStyle = withAlpha(pal.success, pal.isDark ? 0.09 : 0.06);
    ctx.fillRect(padL, zeroY, pw, padT + ph - zeroY);

    // Region corner labels
    ctx.font = `600 10px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'top';
    ctx.fillStyle = withAlpha(pal.danger, 0.85);
    ctx.fillText('NON-SPONTANEOUS (ΔG > 0)', w - padR - 6, padT + 5);
    ctx.textBaseline = 'bottom';
    ctx.fillStyle = withAlpha(pal.success, 0.9);
    ctx.fillText('SPONTANEOUS (ΔG < 0)', w - padR - 6, padT + ph - 5);

    // Axes
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, padT + ph);
    ctx.moveTo(padL, zeroY);
    ctx.lineTo(w - padR, zeroY);
    ctx.stroke();

    // T-axis ticks
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `600 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (const tk of [0, 200, 400, 600, 800, 1000]) {
      const tx = toX(tk);
      ctx.beginPath();
      ctx.moveTo(tx, zeroY - 3);
      ctx.lineTo(tx, zeroY + 3);
      ctx.stroke();
      ctx.fillText(`${tk}K`, tx, padT + ph + 7);
    }

    // Y-axis labels
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(`+${Math.round(gBound)}`, padL - 6, padT + 4);
    ctx.fillText('0', padL - 6, zeroY);
    ctx.fillText(`−${Math.round(gBound)}`, padL - 6, padT + ph - 4);

    // Plot ΔG(T) straight line clipped to plot area
    ctx.save();
    ctx.beginPath();
    ctx.rect(padL, padT, pw, ph);
    ctx.clip();
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(toX(tMin), toY(gAt0));
    ctx.lineTo(toX(tMax), toY(gAtMax));
    ctx.stroke();
    ctx.restore();

    // Mark T* crossover if on screen
    if (hasCross && Tstar >= 0 && Tstar <= tMax) {
      const cx = toX(Tstar);
      ctx.save();
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = pal.inkSecondary;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(cx, padT);
      ctx.lineTo(cx, padT + ph);
      ctx.stroke();
      ctx.restore();

      drawDot(ctx, cx, zeroY, 4.5, pal.surface, pal.ink, 2);
      drawPill(ctx, clamp(cx, padL + 48, w - padR - 48), zeroY - 26, `T* = ${Math.round(Tstar)} K`, pal, 'center');
    }

    // Current T point + drop line
    const curX = toX(T);
    const curY = toY(dG);
    const toneColor = Math.abs(dG) < 0.4 ? pal.ink : dG < 0 ? pal.success : pal.danger;
    ctx.save();
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = withAlpha(toneColor, 0.7);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(curX, zeroY);
    ctx.lineTo(curX, curY);
    ctx.stroke();
    ctx.restore();

    drawDot(ctx, curX, curY, 5.5, toneColor, pal.surface, 2);
    drawPill(
      ctx,
      curX > w * 0.65 ? curX - 10 : curX + 10,
      clamp(curY - 10, padT + 4, padT + ph - 22),
      `ΔG = ${dG > 0 ? '+' : ''}${fmt(dG, 1)} kJ`,
      pal,
      curX > w * 0.65 ? 'right' : 'left',
      toneColor
    );

    // KPIs
    kpis.set('dg', `${dG > 0 ? '+' : ''}${fmt(dG, 1)} kJ/mol`, `−TΔS = ${(-T * dSkJ) > 0 ? '+' : ''}${fmt(-T * dSkJ, 1)} kJ`, dG < -0.4 ? 'success' : dG > 0.4 ? 'danger' : undefined);
    kpis.set(
      'verdict',
      Math.abs(dG) < 0.4 ? 'At Equilibrium (ΔG ≈ 0)' : dG < 0 ? 'Spontaneous (ΔG < 0)' : 'Non-Spontaneous',
      `At T = ${T} K`,
      dG < -0.4 ? 'success' : dG > 0.4 ? 'danger' : undefined
    );
    kpis.set(
      'tstar',
      hasCross ? `${Math.round(Tstar)} K` : 'No Crossover',
      hasCross ? `${Math.round(Tstar - 273.15)} °C` : 'Sign never flips for T > 0'
    );
    let regimeText = 'Constant ΔG = ΔH';
    if (dH < 0 && dS > 0) regimeText = 'Always Spont (All T)';
    else if (dH > 0 && dS < 0) regimeText = 'Never Spont (All T)';
    else if (dH > 0 && dS > 0) regimeText = 'Spont at High T > T*';
    else if (dH < 0 && dS < 0) regimeText = 'Spont at Low T < T*';
    kpis.set('regime', regimeText, `Slope = −ΔS = ${fmt(-dSkJ, 2)} kJ/K`);
  }

  onRegister({
    redraw: draw,
    reset() {
      state.caseKey = 'highT';
      Object.assign(state, cases.highT);
      presetCtrl.setActive('highT');
      sliders.dH.setValue(state.dH);
      sliders.dS.setValue(state.dS);
      sliders.T.setValue(state.T);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 5: chem-periodic — Period 2 & 3 Ionization Energy & Radius Anomaly Lab
// ============================================================================
function initChemPeriodicLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const P2 = [
    { sym: 'Li', cfg: '2s¹', ie: 520, rad: 152, eg: -60, note: 'Largest metallic radius in P2' },
    { sym: 'Be', cfg: '2s²', ie: 899, rad: 111, eg: 66, note: 'Anomaly: Be > B (stable full 2s²)' },
    { sym: 'B', cfg: '2s²2p¹', ie: 801, rad: 88, eg: -27, note: '2p¹ easier to remove than 2s²' },
    { sym: 'C', cfg: '2s²2p²', ie: 1086, rad: 77, eg: -122, note: 'Higher Z_eff contracts radius' },
    { sym: 'N', cfg: '2s²2p³', ie: 1402, rad: 74, eg: 31, note: 'Anomaly: N > O (half-filled 2p³)' },
    { sym: 'O', cfg: '2s²2p⁴', ie: 1314, rad: 66, eg: -141, note: '2p⁴ spin pairing eases ionization' },
    { sym: 'F', cfg: '2s²2p⁵', ie: 1681, rad: 64, eg: -328, note: 'Compact 2p repulsion ⇒ |Δ_egH| F < Cl' },
    { sym: 'Ne', cfg: '2s²2p⁶', ie: 2081, rad: 160, eg: 116, note: 'van der Waals radius jump & max IE₁' },
  ];
  const P3 = [
    { sym: 'Na', cfg: '3s¹', ie: 496, rad: 186, eg: -53, note: 'New n=3 shell increases radius' },
    { sym: 'Mg', cfg: '3s²', ie: 738, rad: 160, eg: 67, note: 'Anomaly: Mg > Al (stable full 3s²)' },
    { sym: 'Al', cfg: '3s²3p¹', ie: 578, rad: 143, eg: -42, note: '3p¹ shielded by 3s² electrons' },
    { sym: 'Si', cfg: '3s²3p²', ie: 786, rad: 117, eg: -134, note: 'Steady Z_eff increase across P3' },
    { sym: 'P', cfg: '3s²3p³', ie: 1012, rad: 110, eg: -72, note: 'Anomaly: P > S (half-filled 3p³)' },
    { sym: 'S', cfg: '3s²3p⁴', ie: 1000, rad: 104, eg: -200, note: '|Δ_egH| S (−200) > O (−141)' },
    { sym: 'Cl', cfg: '3s²3p⁵', ie: 1251, rad: 99, eg: -349, note: 'Anomaly: Most negative Δ_egH (Cl > F)!' },
    { sym: 'Ar', cfg: '3s²3p⁶', ie: 1521, rad: 190, eg: 96, note: 'van der Waals radius jump & octet' },
  ];
  const groups = ['Grp 1', 'Grp 2', 'Grp 13', 'Grp 14', 'Grp 15', 'Grp 16', 'Grp 17', 'Grp 18'];
  const state = { prop: 'ie', period: 'both', idx: 4 };

  const propCtrl = buildPresets(
    controlsEl,
    [
      { label: 'IE₁ (kJ/mol)', value: 'ie' },
      { label: 'Atomic Radius (pm)', value: 'rad' },
      { label: 'Electron Gain Δ_egH', value: 'eg' },
    ],
    state.prop,
    (v) => {
      state.prop = v;
      draw();
    }
  );

  const periodCtrl = buildPresets(
    controlsEl,
    [
      { label: 'Period 2 (Li→Ne)', value: 'p2' },
      { label: 'Period 3 (Na→Ar)', value: 'p3' },
      { label: 'Compare P2 vs P3', value: 'both' },
    ],
    state.period,
    (v) => {
      state.period = v;
      draw();
    }
  );

  const sliders = buildSliders(
    controlsEl,
    [
      {
        key: 'idx',
        label: 'Inspect Group Column',
        min: 0,
        max: 7,
        step: 1,
        value: state.idx,
        format: (v) => {
          const idx = clamp(Math.round(v), 0, 7);
          return `${groups[idx]} (${P2[idx].sym} / ${P3[idx].sym})`;
        },
      },
    ],
    (k, v) => {
      state[k] = clamp(Math.round(v), 0, 7);
      draw();
    }
  );

  const kpis = buildKpis(kpiEl, [
    { key: 'p2', label: 'Period 2 Value' },
    { key: 'p3', label: 'Period 3 Value' },
    { key: 'anom', label: 'NCERT Anomaly Watch' },
    { key: 'why', label: 'Electronic Reason' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 254);
    clearCanvas(ctx, w, h, pal);

    const padL = 52;
    const padR = 26;
    const padT = 34;
    const padB = 38;
    const pw = w - padL - padR;
    const ph = h - padT - padB;

    const key = state.prop;
    const unit = key === 'rad' ? 'pm' : 'kJ/mol';
    const allVals = [...P2.map((e) => e[key]), ...P3.map((e) => e[key])];
    const minV = key === 'eg' ? -390 : 0;
    const maxV = key === 'ie' ? 2250 : key === 'rad' ? 210 : 150;

    const toX = (i) => padL + (pw * i) / 7;
    const toY = (v) => padT + ph - ((v - minV) / (maxV - minV)) * ph;

    // Grid & axes
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const val = minV + ((maxV - minV) * i) / 4;
      const gy = toY(val);
      ctx.beginPath();
      ctx.moveTo(padL, gy);
      ctx.lineTo(w - padR, gy);
      ctx.stroke();

      ctx.fillStyle = pal.inkMuted;
      ctx.font = `600 9.5px ${FONT_MONO}`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${Math.round(val)}`, padL - 6, gy);
    }

    // Zero line for Δ_egH
    if (key === 'eg') {
      const zy = toY(0);
      ctx.strokeStyle = pal.borderStrong;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(padL, zy);
      ctx.lineTo(w - padR, zy);
      ctx.stroke();
    }

    // Active column guide
    const selX = toX(state.idx);
    ctx.save();
    ctx.fillStyle = withAlpha(pal.ink, pal.isDark ? 0.08 : 0.05);
    ctx.fillRect(selX - 18, padT, 36, ph);
    ctx.restore();

    const drawSeries = (arr, dashed, labelColor) => {
      ctx.save();
      ctx.strokeStyle = labelColor;
      ctx.lineWidth = dashed ? 1.8 : 2.3;
      if (dashed) ctx.setLineDash([5, 3]);
      ctx.beginPath();
      arr.forEach((item, i) => {
        const px = toX(i);
        const py = toY(item[key]);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
      ctx.restore();

      arr.forEach((item, i) => {
        const px = toX(i);
        const py = toY(item[key]);
        const isAnom =
          (key === 'ie' && (i === 1 || i === 4)) ||
          (key === 'eg' && i === 6) ||
          (key === 'rad' && i === 7);
        const r = i === state.idx ? 5.5 : isAnom ? 4.4 : 3.2;
        const fill = isAnom ? pal.danger : labelColor;
        drawDot(ctx, px, py, r, fill, pal.surface, 1.5);

        if (i === state.idx || isAnom) {
          ctx.fillStyle = isAnom ? pal.danger : labelColor;
          ctx.font = `700 10px ${FONT_MONO}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = dashed ? 'top' : 'bottom';
          ctx.fillText(item.sym, px, dashed ? py + 7 : py - 7);
        }
      });
    };

    if (state.period === 'p2' || state.period === 'both') drawSeries(P2, false, pal.ink);
    if (state.period === 'p3' || state.period === 'both') drawSeries(P3, state.period === 'both', state.period === 'both' ? pal.inkSecondary : pal.ink);

    // X-axis group labels
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `600 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    groups.forEach((gLbl, i) => {
      const px = toX(i);
      ctx.fillStyle = i === state.idx ? pal.ink : pal.inkMuted;
      ctx.fillText(`${P2[i].sym}/${P3[i].sym}`, px, padT + ph + 7);
      ctx.fillStyle = pal.inkMuted;
      ctx.fillText(gLbl.replace('Grp ', 'G'), px, padT + ph + 20);
    });

    // Top legend & anomaly pill
    const pillTitle =
      key === 'ie'
        ? 'Anomalies: Be>B · N>O · Mg>Al · P>S'
        : key === 'rad'
        ? 'Jump at Grp 18: van der Waals Radius'
        : 'Anomaly: Cl (−349) > F (−328) & S > O';
    drawPill(ctx, padL, 8, pillTitle, pal, 'left', pal.danger);
    if (state.period === 'both') {
      drawPill(ctx, w - padR, 8, 'Solid: P2  ·  Dashed: P3', pal, 'right');
    }

    const e2 = P2[state.idx];
    const e3 = P3[state.idx];
    kpis.set('p2', `${e2.sym}: ${e2[key]} ${unit}`, `[He] ${e2.cfg}`);
    kpis.set('p3', `${e3.sym}: ${e3[key]} ${unit}`, `[Ne] ${e3.cfg}`);
    const anomLabel =
      key === 'ie' && state.idx === 1
        ? 'Be > B & Mg > Al'
        : key === 'ie' && state.idx === 4
        ? 'N > O & P > S'
        : key === 'eg' && state.idx === 6
        ? 'Cl > F (−349 vs −328)'
        : key === 'eg' && state.idx === 5
        ? 'S > O (−200 vs −141)'
        : key === 'rad' && state.idx === 7
        ? 'Ne/Ar vdW Radius Jump'
        : 'Regular Periodic Trend';
    const isHit = anomLabel !== 'Regular Periodic Trend';
    kpis.set('anom', anomLabel, groups[state.idx], isHit ? 'danger' : undefined);
    kpis.set('why', state.period === 'p3' ? e3.note : e2.note, 'NCERT Class 11 Ch.3');
  }

  onRegister({
    redraw: draw,
    reset() {
      state.prop = 'ie';
      state.period = 'both';
      state.idx = 4;
      propCtrl.setActive('ie');
      periodCtrl.setActive('both');
      sliders.idx.setValue(4);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 6: chem-pblock — Oxoacids of Phosphorus & Sulphur Explorer
// ============================================================================
function initChemPblockLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const ACIDS = {
    h3po2: {
      label: 'H₃PO₂',
      name: 'Hypophosphorous (Phosphinic) Acid',
      center: 'P',
      os: '+1',
      basicity: '1 (Monobasic)',
      bonds: '1 P=O · 1 P–OH · 2 P–H',
      nature: 'Strong Reducing (2 P–H)',
      tone: 'success',
      kind: 'p',
      top: '=O',
      bottom: 'OH',
      left: 'H',
      right: 'H',
    },
    h3po3: {
      label: 'H₃PO₃',
      name: 'Orthophosphorous (Phosphonic) Acid',
      center: 'P',
      os: '+3',
      basicity: '2 (Dibasic)',
      bonds: '1 P=O · 2 P–OH · 1 P–H',
      nature: 'Reducing (1 P–H) · Disproportionates',
      tone: 'success',
      kind: 'p',
      top: '=O',
      bottom: 'H',
      left: 'OH',
      right: 'OH',
    },
    h3po4: {
      label: 'H₃PO₄',
      name: 'Orthophosphoric Acid',
      center: 'P',
      os: '+5',
      basicity: '3 (Tribasic)',
      bonds: '1 P=O · 3 P–OH · 0 P–H',
      nature: 'Non-Reducing (0 P–H)',
      tone: undefined,
      kind: 'p',
      top: '=O',
      bottom: 'OH',
      left: 'OH',
      right: 'OH',
    },
    h2so4: {
      label: 'H₂SO₄',
      name: 'Sulphuric Acid',
      center: 'S',
      os: '+6',
      basicity: '2 (Dibasic)',
      bonds: '2 S=O · 2 S–OH · 0 O–O',
      nature: 'Strong Acid · Dehydrating',
      tone: undefined,
      kind: 's1',
      top: '=O',
      bottom: '=O',
      left: 'OH',
      right: 'OH',
    },
    h2so5: {
      label: 'H₂SO₅ (Caro)',
      name: "Caro's Acid (Peroxomonosulphuric)",
      center: 'S',
      os: '+6 (NOT +8!)',
      basicity: '2 (Dibasic)',
      bonds: '2 S=O · 1 S–OH · 1 S–O–O–H',
      nature: '1 Peroxo (–O–O–) · Strong Oxidizer',
      tone: 'danger',
      kind: 'caro',
    },
    h2s2o8: {
      label: 'H₂S₂O₈ (Marshall)',
      name: "Marshall's Acid (Peroxodisulphuric)",
      center: 'S',
      os: '+6 (each S)',
      basicity: '2 (Dibasic)',
      bonds: '4 S=O · 2 S–OH · 1 S–O–O–S',
      nature: 'Peroxo Bridge (–O–O–) · Hydrolyses → H₂O₂',
      tone: 'danger',
      kind: 'marshall',
    },
  };
  const state = { acid: 'h3po2' };

  const presetCtrl = buildPresets(
    controlsEl,
    Object.entries(ACIDS).map(([k, v]) => ({ label: v.label, value: k })),
    state.acid,
    (v) => {
      state.acid = v;
      draw();
    }
  );

  const kpis = buildKpis(kpiEl, [
    { key: 'os', label: 'Oxidation State' },
    { key: 'bas', label: 'Basicity (–OH)' },
    { key: 'bonds', label: 'Bond Inventory' },
    { key: 'nat', label: 'NCERT Key Property' },
  ]);

  function drawDoubleBond(ctx, x1, y1, x2, y2, color) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = (-dy / len) * 3.2;
    const ny = (dx / len) * 3.2;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(x1 + nx, y1 + ny);
    ctx.lineTo(x2 + nx, y2 + ny);
    ctx.moveTo(x1 - nx, y1 - ny);
    ctx.lineTo(x2 - nx, y2 - ny);
    ctx.stroke();
    ctx.restore();
  }

  function drawSingleBond(ctx, x1, y1, x2, y2, color, dashed = false) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.0;
    if (dashed) ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  function drawAtomNode(ctx, x, y, text, pal, accent = null, r = 16) {
    drawDot(ctx, x, y, r, pal.surface, accent || pal.ink, accent ? 2.1 : 1.7);
    ctx.fillStyle = accent || pal.ink;
    ctx.font = `700 12px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x, y + 0.5);
  }

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 254);
    clearCanvas(ctx, w, h, pal);

    const a = ACIDS[state.acid];
    ctx.fillStyle = pal.ink;
    ctx.font = `700 13px ${FONT_SANS}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(a.name, 20, 14);
    drawPill(ctx, w - 20, 11, `OS: ${a.os}  ·  Basicity: ${a.basicity.split(' ')[0]}`, pal, 'right', a.tone === 'danger' ? pal.danger : pal.ink);

    const cx = w * 0.5;
    const cy = h * 0.54;
    const L = 64;

    if (a.kind === 'p' || a.kind === 's1') {
      // Top (=O)
      drawDoubleBond(ctx, cx, cy - 18, cx, cy - L + 16, pal.ink);
      drawAtomNode(ctx, cx, cy - L, 'O', pal);

      // Bottom
      if (a.bottom === '=O') {
        drawDoubleBond(ctx, cx, cy + 18, cx, cy + L - 16, pal.ink);
        drawAtomNode(ctx, cx, cy + L, 'O', pal);
      } else {
        drawSingleBond(ctx, cx, cy + 18, cx, cy + L - 16, a.bottom === 'H' ? pal.success : pal.ink);
        drawAtomNode(ctx, cx, cy + L, a.bottom, pal, a.bottom === 'H' ? pal.success : pal.ink);
      }

      // Left
      drawSingleBond(ctx, cx - 18, cy, cx - L - 18, cy, a.left === 'H' ? pal.success : pal.ink);
      drawAtomNode(ctx, cx - L - 34, cy, a.left, pal, a.left === 'H' ? pal.success : pal.ink, 17);

      // Right
      drawSingleBond(ctx, cx + 18, cy, cx + L + 18, cy, a.right === 'H' ? pal.success : pal.ink);
      drawAtomNode(ctx, cx + L + 34, cy, a.right, pal, a.right === 'H' ? pal.success : pal.ink, 17);

      // Center atom
      drawAtomNode(ctx, cx, cy, a.center, pal, pal.ink, 19);

      // Explanatory legend tags
      if (a.kind === 'p') {
        drawPill(ctx, 20, h - 30, 'P–OH = Ionizable (Basicity)', pal, 'left');
        drawPill(ctx, w - 20, h - 30, 'P–H = Reducing Power (Non-ionizable)', pal, 'right', pal.success);
      } else {
        drawPill(ctx, 20, h - 30, 'Tetrahedral sp³ S (+6)', pal, 'left');
        drawPill(ctx, w - 20, h - 30, '2 S–OH ⇒ Dibasic Acid', pal, 'right');
      }
    } else if (a.kind === 'caro') {
      const sx = cx - 42;
      // S=O top & bottom
      drawDoubleBond(ctx, sx, cy - 18, sx, cy - L + 16, pal.ink);
      drawAtomNode(ctx, sx, cy - L, 'O', pal);
      drawDoubleBond(ctx, sx, cy + 18, sx, cy + L - 16, pal.ink);
      drawAtomNode(ctx, sx, cy + L, 'O', pal);
      // Left HO–
      drawSingleBond(ctx, sx - 18, cy, sx - 68, cy, pal.ink);
      drawAtomNode(ctx, sx - 84, cy, 'HO', pal, pal.ink, 17);
      // Right –O–O–H peroxo chain
      const o1x = sx + 58;
      const o2x = sx + 114;
      const hx = sx + 164;
      drawSingleBond(ctx, sx + 18, cy, o1x - 16, cy, pal.ink);
      drawSingleBond(ctx, o1x + 16, cy, o2x - 16, cy, pal.danger);
      drawSingleBond(ctx, o2x + 16, cy, hx - 14, cy, pal.ink);

      // Peroxo dashed box
      ctx.save();
      ctx.setLineDash([4, 3]);
      roundRectPath(ctx, o1x - 22, cy - 26, o2x - o1x + 44, 52, 10);
      ctx.strokeStyle = pal.danger;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();

      drawAtomNode(ctx, sx, cy, 'S', pal, pal.ink, 19);
      drawAtomNode(ctx, o1x, cy, 'O', pal, pal.danger, 15);
      drawAtomNode(ctx, o2x, cy, 'O', pal, pal.danger, 15);
      drawAtomNode(ctx, hx, cy, 'H', pal, pal.ink, 14);

      drawPill(ctx, (o1x + o2x) / 2, cy + 32, 'Peroxo O(−1)–O(−1)', pal, 'center', pal.danger);
      drawPill(ctx, 20, h - 30, 'Why OS = +6 (not +8): Two peroxo O atoms are −1 each!', pal, 'left', pal.danger);
    } else {
      // Marshall's acid H2S2O8: HO-S(=O)2-O-O-S(=O)2-OH
      const s1x = cx - 95;
      const s2x = cx + 95;
      const o1x = cx - 28;
      const o2x = cx + 28;
      const dY = 54;

      // S1 & S2 double bonds
      for (const sx of [s1x, s2x]) {
        drawDoubleBond(ctx, sx, cy - 17, sx, cy - dY + 14, pal.ink);
        drawAtomNode(ctx, sx, cy - dY, 'O', pal, pal.ink, 14);
        drawDoubleBond(ctx, sx, cy + 17, sx, cy + dY - 14, pal.ink);
        drawAtomNode(ctx, sx, cy + dY, 'O', pal, pal.ink, 14);
      }

      // Outer OH groups
      const lh = Math.max(24, s1x - 62);
      const rh = Math.min(w - 24, s2x + 62);
      drawSingleBond(ctx, lh + 16, cy, s1x - 17, cy, pal.ink);
      drawSingleBond(ctx, s2x + 17, cy, rh - 16, cy, pal.ink);
      drawAtomNode(ctx, lh, cy, 'HO', pal, pal.ink, 16);
      drawAtomNode(ctx, rh, cy, 'OH', pal, pal.ink, 16);

      // Bridge S1-O-O-S2
      drawSingleBond(ctx, s1x + 17, cy, o1x - 14, cy, pal.ink);
      drawSingleBond(ctx, o1x + 14, cy, o2x - 14, cy, pal.danger);
      drawSingleBond(ctx, o2x + 14, cy, s2x - 17, cy, pal.ink);

      ctx.save();
      ctx.setLineDash([4, 3]);
      roundRectPath(ctx, o1x - 20, cy - 24, o2x - o1x + 40, 48, 10);
      ctx.strokeStyle = pal.danger;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();

      drawAtomNode(ctx, s1x, cy, 'S', pal, pal.ink, 17);
      drawAtomNode(ctx, s2x, cy, 'S', pal, pal.ink, 17);
      drawAtomNode(ctx, o1x, cy, 'O', pal, pal.danger, 14);
      drawAtomNode(ctx, o2x, cy, 'O', pal, pal.danger, 14);

      drawPill(ctx, cx, cy + 30, 'Peroxo Bridge O(−1)–O(−1)', pal, 'center', pal.danger);
      drawPill(ctx, 20, h - 30, 'Zero S–S bond! Symmetric S–O–O–S linkage ⇒ each S is +6', pal, 'left');
    }

    kpis.set('os', a.os, `Central ${a.center} atom`, a.tone === 'danger' ? 'danger' : undefined);
    kpis.set('bas', a.basicity, 'Replaceable –OH protons');
    kpis.set('bonds', a.bonds, 'Exact NCERT Lewis structure');
    kpis.set('nat', a.nature, a.label, a.tone);
  }

  onRegister({
    redraw: draw,
    reset() {
      state.acid = 'h3po2';
      presetCtrl.setActive('h3po2');
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 7: chem-dfblock — 3d-Series Spin-Only Magnetic Moment μ Lab
// ============================================================================
function initChemDfblockLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const METALS = [
    { z: 21, sym: 'Sc', name: 'Scandium', maxOx: 3 },
    { z: 22, sym: 'Ti', name: 'Titanium', maxOx: 3 },
    { z: 23, sym: 'V', name: 'Vanadium', maxOx: 3 },
    { z: 24, sym: 'Cr', name: 'Chromium', maxOx: 3 },
    { z: 25, sym: 'Mn', name: 'Manganese', maxOx: 3 },
    { z: 26, sym: 'Fe', name: 'Iron', maxOx: 3 },
    { z: 27, sym: 'Co', name: 'Cobalt', maxOx: 3 },
    { z: 28, sym: 'Ni', name: 'Nickel', maxOx: 3 },
    { z: 29, sym: 'Cu', name: 'Copper', maxOx: 3 },
    { z: 30, sym: 'Zn', name: 'Zinc', maxOx: 2 },
  ];
  const state = { idx: 4, ox: 2 }; // Mn2+ default (d5 peak 5.92 BM)

  const oxCtrl = buildPresets(
    controlsEl,
    [
      { label: 'M²⁺ (+2 State)', value: 2 },
      { label: 'M³⁺ (+3 State)', value: 3 },
    ],
    state.ox,
    (v) => {
      state.ox = v;
      draw();
    }
  );

  const quickCtrl = buildPresets(
    controlsEl,
    [
      { label: 'Sc³⁺ (d⁰)', value: '0:3' },
      { label: 'Cr³⁺ (d³)', value: '3:3' },
      { label: 'Mn²⁺ (d⁵ Peak)', value: '4:2' },
      { label: 'Fe³⁺ (d⁵)', value: '5:3' },
      { label: 'Cu²⁺ (d⁹)', value: '8:2' },
      { label: 'Zn²⁺ (d¹⁰)', value: '9:2' },
    ],
    '4:2',
    (val) => {
      const [i, o] = val.split(':').map(Number);
      state.idx = i;
      state.ox = o;
      sliders.idx.setValue(i);
      oxCtrl.setActive(o);
      draw();
    }
  );

  const sliders = buildSliders(
    controlsEl,
    [
      {
        key: 'idx',
        label: '3d Element (Z = 21–30)',
        min: 0,
        max: 9,
        step: 1,
        value: state.idx,
        format: (v) => {
          const idx = clamp(Math.round(v), 0, METALS.length - 1);
          return `${METALS[idx].sym} (Z = ${METALS[idx].z})`;
        },
      },
    ],
    (k, v) => {
      state[k] = clamp(Math.round(v), 0, METALS.length - 1);
      draw();
    }
  );

  const kpis = buildKpis(kpiEl, [
    { key: 'ion', label: 'Selected Ion & Config' },
    { key: 'unp', label: 'Unpaired Electrons (n)' },
    { key: 'mu', label: 'Magnetic Moment μ' },
    { key: 'col', label: 'Colour & Magnetism' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 256);
    clearCanvas(ctx, w, h, pal);

    const metal = METALS[state.idx];
    const effOx = state.ox > metal.maxOx ? metal.maxOx : state.ox;
    const dCount = clamp(metal.z - 18 - effOx, 0, 10);
    const nUnp = Math.min(dCount, 10 - dCount);
    const mu = Math.sqrt(nUnp * (nUnp + 2));
    const colourless = dCount === 0 || dCount === 10;
    const sup = effOx === 2 ? '²⁺' : '³⁺';
    const ionLabel = `${metal.sym}${sup}`;

    // Top section: 5 3d orbital boxes with Hund's rule filling
    ctx.fillStyle = pal.ink;
    ctx.font = `700 12px ${FONT_SANS}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(`3d Orbital Occupancy — ${ionLabel} ([Ar] 3d^${dCount})`, 20, 12);

    if (colourless) {
      drawPill(ctx, w - 20, 9, `Colourless & Diamagnetic (d^${dCount})`, pal, 'right', pal.danger);
    } else {
      drawPill(ctx, w - 20, 9, `Coloured · Paramagnetic (n = ${nUnp})`, pal, 'right', pal.success);
    }

    const orbNames = ['d_xy', 'd_yz', 'd_xz', 'd_x²-y²', 'd_z²'];
    const boxW = Math.min(54, (w - 80) / 5);
    const boxH = 38;
    const gap = 8;
    const totalBoxW = 5 * boxW + 4 * gap;
    const startX = (w - totalBoxW) / 2;
    const boxY = 38;

    for (let i = 0; i < 5; i++) {
      const bx = startX + i * (boxW + gap);
      const hasUp = dCount > i;
      const hasDown = dCount > i + 5;
      const isSingle = hasUp && !hasDown;

      roundRectPath(ctx, bx, boxY, boxW, boxH, 8);
      ctx.fillStyle = isSingle ? withAlpha(pal.ink, pal.isDark ? 0.14 : 0.08) : pal.surface;
      ctx.fill();
      ctx.strokeStyle = isSingle ? pal.ink : pal.borderStrong;
      ctx.lineWidth = isSingle ? 1.8 : 1.1;
      ctx.stroke();

      if (hasUp) {
        drawSpinArrow(ctx, bx + boxW * (hasDown ? 0.36 : 0.5), boxY + boxH / 2, true, pal.ink, 18);
      }
      if (hasDown) {
        drawSpinArrow(ctx, bx + boxW * 0.64, boxY + boxH / 2, false, pal.inkSecondary, 18);
      }

      ctx.fillStyle = pal.inkMuted;
      ctx.font = `600 9.5px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(orbNames[i], bx + boxW / 2, boxY + boxH + 4);
    }

    // Bottom section: μ = √(n(n+2)) curve across d⁰ → d¹⁰
    const gx = 48;
    const gw = w - gx - 24;
    const gy = 112;
    const gh = h - gy - 30;
    const maxMu = 6.5;

    roundRectPath(ctx, gx, gy, gw, gh, 9);
    ctx.fillStyle = pal.surface;
    ctx.fill();
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.stroke();

    const toX = (d) => gx + 16 + ((gw - 32) * d) / 10;
    const toY = (mVal) => gy + gh - 12 - (mVal / maxMu) * (gh - 26);

    // Tent curve
    ctx.save();
    ctx.strokeStyle = pal.inkSecondary;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let d = 0; d <= 10; d++) {
      const nu = Math.min(d, 10 - d);
      const mv = Math.sqrt(nu * (nu + 2));
      const px = toX(d);
      const py = toY(mv);
      if (d === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();

    // Points & labels along d⁰..d¹⁰
    for (let d = 0; d <= 10; d++) {
      const nu = Math.min(d, 10 - d);
      const mv = Math.sqrt(nu * (nu + 2));
      const px = toX(d);
      const py = toY(mv);
      const active = d === dCount;
      const isEdge = d === 0 || d === 10;
      drawDot(
        ctx,
        px,
        py,
        active ? 5.6 : 3.2,
        active ? (isEdge ? pal.danger : pal.ink) : isEdge ? pal.danger : pal.surface,
        active ? pal.surface : pal.inkSecondary,
        active ? 2 : 1.3
      );

      ctx.fillStyle = active ? pal.ink : pal.inkMuted;
      ctx.font = `${active ? '700' : '500'} 9.5px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(`d${d}`, px, gy + gh + 5);
    }

    // Highlight active μ pill
    const actX = toX(dCount);
    const actY = toY(mu);
    drawPill(
      ctx,
      clamp(actX, gx + 54, gx + gw - 54),
      Math.max(gy + 5, actY - 26),
      `${ionLabel}: μ = ${fmt(mu, 2)} BM`,
      pal,
      'center',
      colourless ? pal.danger : pal.ink
    );

    // Y-axis label
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `600 9px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText('5.92', gx - 6, toY(Math.sqrt(35)));
    ctx.fillText('0 BM', gx - 6, toY(0));

    kpis.set('ion', `${ionLabel} ([Ar] 3d^${dCount})`, state.ox > metal.maxOx ? 'Zn only forms stable Zn²⁺' : `${metal.name} (Z = ${metal.z})`);
    kpis.set('unp', `${nUnp} unpaired`, dCount === 5 ? 'Max half-filled stability!' : `Paired e⁻ = ${dCount - nUnp}`);
    kpis.set('mu', `${fmt(mu, 2)} BM`, `√(${nUnp}×${nUnp + 2}) = √${nUnp * (nUnp + 2)}`);
    kpis.set(
      'col',
      colourless ? 'Colourless · Diamagnetic' : 'Coloured · Paramagnetic',
      colourless ? 'No d–d electronic transition' : 'd–d transition absorbs visible light',
      colourless ? 'danger' : 'success'
    );
  }

  onRegister({
    redraw: draw,
    reset() {
      state.idx = 4;
      state.ox = 2;
      sliders.idx.setValue(4);
      oxCtrl.setActive(2);
      quickCtrl.setActive('4:2');
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 8: chem-coordination — Crystal Field Splitting (Δ₀ vs P) & CFSE Lab
// ============================================================================
function initChemCoordinationLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const state = { d: 6, geom: 'oh', field: 'strong' };

  const geomCtrl = buildPresets(
    controlsEl,
    [
      { label: 'Octahedral (O_h)', value: 'oh' },
      { label: 'Tetrahedral (T_d)', value: 'td' },
    ],
    state.geom,
    (v) => {
      state.geom = v;
      draw();
    }
  );

  const fieldCtrl = buildPresets(
    controlsEl,
    [
      { label: 'Weak Field (Δ₀ < P · High Spin)', value: 'weak' },
      { label: 'Strong Field (Δ₀ > P · Low Spin)', value: 'strong' },
    ],
    state.field,
    (v) => {
      state.field = v;
      draw();
    }
  );

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'd', label: 'd-Electron Count', min: 1, max: 10, step: 1, value: state.d, format: (v) => `d^${clamp(Math.round(v), 1, 10)}` },
    ],
    (k, v) => {
      state[k] = clamp(Math.round(v), 1, 10);
      draw();
    }
  );

  const kpis = buildKpis(kpiEl, [
    { key: 'cfg', label: 'Split Configuration' },
    { key: 'cfse', label: 'CFSE Energy' },
    { key: 'mag', label: 'Unpaired n & μ' },
    { key: 'spin', label: 'Spin Regime' },
  ]);

  function computeFilling(d, geom, field) {
    if (geom === 'oh') {
      // Lower = t2g (3 boxes, -0.4 Δo), Upper = eg (2 boxes, +0.6 Δo)
      const t2g = [0, 0, 0];
      const eg = [0, 0];
      const lowSpin = field === 'strong';
      let rem = d;
      if (lowSpin) {
        // Fill t2g up to 6 (Hund's within t2g), then eg
        for (let i = 0; i < 3 && rem > 0; i++, rem--) t2g[i]++;
        for (let i = 0; i < 3 && rem > 0; i++, rem--) t2g[i]++;
        for (let i = 0; i < 2 && rem > 0; i++, rem--) eg[i]++;
        for (let i = 0; i < 2 && rem > 0; i++, rem--) eg[i]++;
      } else {
        // High spin: 3 t2g up, 2 eg up, then pair t2g, then pair eg
        for (let i = 0; i < 3 && rem > 0; i++, rem--) t2g[i]++;
        for (let i = 0; i < 2 && rem > 0; i++, rem--) eg[i]++;
        for (let i = 0; i < 3 && rem > 0; i++, rem--) t2g[i]++;
        for (let i = 0; i < 2 && rem > 0; i++, rem--) eg[i]++;
      }
      const nT = t2g.reduce((a, b) => a + b, 0);
      const nE = eg.reduce((a, b) => a + b, 0);
      const cfse = -0.4 * nT + 0.6 * nE;
      const unp = [...t2g, ...eg].filter((c) => c === 1).length;
      const freePairs = Math.max(0, d - 5);
      const actualPairs = [...t2g, ...eg].filter((c) => c === 2).length;
      const extraP = Math.max(0, actualPairs - freePairs);
      return { lower: t2g, upper: eg, nLow: nT, nHigh: nE, cfse, unp, extraP, lowLabel: 't₂g (−0.4 Δ₀)', highLabel: 'e_g (+0.6 Δ₀)', sym: 'Δ₀', isLowSpin: lowSpin && d >= 4 && d <= 7 };
    }
    // Tetrahedral: ALWAYS High Spin (Δt = 4/9 Δo < P)
    // Lower = e (2 boxes, -0.6 Δt), Upper = t2 (3 boxes, +0.4 Δt)
    const eOrb = [0, 0];
    const t2Orb = [0, 0, 0];
    let rem = d;
    for (let i = 0; i < 2 && rem > 0; i++, rem--) eOrb[i]++;
    for (let i = 0; i < 3 && rem > 0; i++, rem--) t2Orb[i]++;
    for (let i = 0; i < 2 && rem > 0; i++, rem--) eOrb[i]++;
    for (let i = 0; i < 3 && rem > 0; i++, rem--) t2Orb[i]++;
    const nE = eOrb.reduce((a, b) => a + b, 0);
    const nT2 = t2Orb.reduce((a, b) => a + b, 0);
    const cfse = -0.6 * nE + 0.4 * nT2;
    const unp = [...eOrb, ...t2Orb].filter((c) => c === 1).length;
    return { lower: eOrb, upper: t2Orb, nLow: nE, nHigh: nT2, cfse, unp, extraP: 0, lowLabel: 'e (−0.6 Δ_t)', highLabel: 't₂ (+0.4 Δ_t)', sym: 'Δ_t', isLowSpin: false };
  }

  function drawOrbitalRow(ctx, boxes, startX, cy, boxW, boxH, pal) {
    const gap = 6;
    boxes.forEach((cnt, idx) => {
      const bx = startX + idx * (boxW + gap);
      roundRectPath(ctx, bx, cy - boxH / 2, boxW, boxH, 7);
      ctx.fillStyle = cnt === 1 ? withAlpha(pal.ink, pal.isDark ? 0.14 : 0.08) : pal.surface;
      ctx.fill();
      ctx.strokeStyle = cnt > 0 ? pal.ink : pal.borderStrong;
      ctx.lineWidth = cnt > 0 ? 1.6 : 1.1;
      ctx.stroke();
      if (cnt >= 1) drawSpinArrow(ctx, bx + boxW * (cnt === 2 ? 0.35 : 0.5), cy, true, pal.ink, 17);
      if (cnt === 2) drawSpinArrow(ctx, bx + boxW * 0.65, cy, false, pal.inkSecondary, 17);
    });
    return boxes.length * boxW + (boxes.length - 1) * gap;
  }

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 256);
    clearCanvas(ctx, w, h, pal);

    const res = computeFilling(state.d, state.geom, state.field);
    const mu = Math.sqrt(res.unp * (res.unp + 2));
    const isOh = state.geom === 'oh';

    const baryY = h * 0.52;
    const splitSpan = isOh ? (state.field === 'strong' ? 116 : 86) : 64;
    const highY = baryY - splitSpan * (isOh ? 0.6 : 0.4);
    const lowY = baryY + splitSpan * (isOh ? 0.4 : 0.6);

    const leftX = 24;
    const freeW = Math.min(110, w * 0.22);
    const splitX = Math.max(leftX + freeW + 64, w * 0.44);
    const boxW = Math.min(40, (w - splitX - 110) / 3);
    const boxH = 30;

    // Barycentre dashed line
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(leftX, baryY);
    ctx.lineTo(w - 22, baryY);
    ctx.stroke();
    ctx.restore();

    // Free-ion degenerate bar on left
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(leftX + 10, baryY);
    ctx.lineTo(leftX + freeW, baryY);
    ctx.stroke();

    ctx.fillStyle = pal.inkSecondary;
    ctx.font = `600 10.5px ${FONT_SANS}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`Free Ion d^${state.d}`, leftX + (freeW + 10) / 2, baryY - 8);
    ctx.textBaseline = 'top';
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `500 9.5px ${FONT_MONO}`;
    ctx.fillText('Barycentre (0.0)', leftX + (freeW + 10) / 2, baryY + 8);

    // Connecting splitting diagonals
    ctx.save();
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = pal.inkMuted;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(leftX + freeW, baryY);
    ctx.lineTo(splitX - 8, highY);
    ctx.moveTo(leftX + freeW, baryY);
    ctx.lineTo(splitX - 8, lowY);
    ctx.stroke();
    ctx.restore();

    // Draw upper and lower orbital rows
    const upW = drawOrbitalRow(ctx, res.upper, splitX, highY, boxW, boxH, pal);
    const loW = drawOrbitalRow(ctx, res.lower, splitX, lowY, boxW, boxH, pal);

    // Labels to right of boxes
    const lblX = splitX + Math.max(upW, loW) + 12;
    ctx.fillStyle = pal.ink;
    ctx.font = `700 11px ${FONT_MONO}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(res.highLabel, lblX, highY);
    ctx.fillText(res.lowLabel, lblX, lowY);

    // Vertical Δ bracket between lowY and highY
    const brX = splitX - 24;
    drawArrow(ctx, brX, baryY, brX, highY + 4, pal.inkSecondary, 1.3, 5);
    drawArrow(ctx, brX, baryY, brX, lowY - 4, pal.inkSecondary, 1.3, 5);
    ctx.fillStyle = pal.ink;
    ctx.font = `700 11px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(res.sym, brX - 6, baryY);

    // Header badge
    ctx.fillStyle = pal.ink;
    ctx.font = `700 12.5px ${FONT_SANS}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(isOh ? 'Octahedral Crystal Field Splitting (O_h)' : 'Tetrahedral Splitting (T_d · Inverted)', 20, 12);

    const badgeText = !isOh
      ? 'Δ_t = (4/9)Δ₀ < P ⇒ Always High Spin'
      : res.isLowSpin
      ? 'Δ₀ > P · Pairing Favoured (Low Spin)'
      : state.field === 'strong'
      ? 'Δ₀ > P · Same Config for d¹–d³/d⁸–d¹⁰'
      : 'Δ₀ < P · Hund Unpaired (High Spin)';
    drawPill(ctx, w - 20, 9, badgeText, pal, 'right', res.isLowSpin ? pal.success : pal.ink);

    // KPIs
    const cfgStr = isOh ? `t₂g^${res.nLow} e_g^${res.nHigh}` : `e^${res.nLow} t₂^${res.nHigh}`;
    const cfseStr = `${fmt(res.cfse, 1)} ${res.sym}${res.extraP > 0 ? ` + ${res.extraP}P` : ''}`;
    kpis.set('cfg', cfgStr, isOh ? 'Octahedral d-orbitals' : 'Tetrahedral d-orbitals');
    kpis.set('cfse', cfseStr, res.cfse === 0 ? 'Zero net crystal-field stabilization' : 'Stabilization below barycentre', res.cfse <= -1.2 ? 'success' : undefined);
    kpis.set('mag', `n = ${res.unp} · ${fmt(mu, 2)} BM`, res.unp === 0 ? 'Diamagnetic' : 'Paramagnetic');
    kpis.set(
      'spin',
      !isOh ? 'Always High Spin' : res.isLowSpin ? 'Low Spin Complex' : 'High Spin Complex',
      !isOh ? 'Δ_t is too small to pair' : state.field === 'strong' ? 'Strong field (CN⁻, CO, en)' : 'Weak field (I⁻, Cl⁻, F⁻, H₂O)'
    );
  }

  onRegister({
    redraw: draw,
    reset() {
      state.d = 6;
      state.geom = 'oh';
      state.field = 'strong';
      sliders.d.setValue(6);
      geomCtrl.setActive('oh');
      fieldCtrl.setActive('strong');
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 9: chem-salt — Qualitative Salt Analysis Group I–V & Anions Explorer
// ============================================================================
function initChemSaltLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const GROUPS = {
    g1: {
      label: 'Grp I (Pb²⁺/Ag⁺)',
      title: 'Group I Cations — Insoluble Chlorides',
      reagent: 'Dilute HCl',
      medium: 'Acidic (low Cl⁻ suffices)',
      ppt: 'White ppt: PbCl₂ / AgCl',
      pptShade: 0.08,
      solubility: 'PbCl₂ dissolves in hot water; AgCl dissolves in aq. NH₃',
      confirmatory: 'Pb²⁺ + 2KI → Yellow PbI₂ (golden spangles)',
      formula: 'Pb²⁺ + 2Cl⁻ → PbCl₂↓ (White)',
      note: 'AgCl + 2NH₃ → [Ag(NH₃)₂]⁺Cl⁻ (soluble colourless complex)',
    },
    g2: {
      label: 'Grp II (Cu²⁺/Cd²⁺)',
      title: 'Group II Cations — Low-K_sp Acidic Sulphides',
      reagent: 'H₂S gas in dil. HCl',
      medium: 'Common-ion H⁺ suppresses [S²⁻]',
      ppt: 'CuS (Black) · CdS (Yellow)',
      pptShade: 0.85,
      solubility: 'Insoluble in dil. HCl; CuS dissolves in 50% HNO₃',
      confirmatory: 'Cu²⁺ + K₄[Fe(CN)₆] → Chocolate-brown Cu₂[Fe(CN)₆]',
      formula: 'Cu²⁺ + S²⁻ → CuS↓ (Black, ultra-low K_sp)',
      note: 'Cu²⁺ + excess NH₄OH → Deep Prussian-blue [Cu(NH₃)₄]²⁺',
    },
    g3: {
      label: 'Grp III (Fe³⁺/Al³⁺)',
      title: 'Group III Cations — Sparingly Soluble Hydroxides',
      reagent: 'NH₄OH + excess NH₄Cl',
      medium: 'NH₄⁺ suppresses [OH⁻] (prevents Mg(OH)₂)',
      ppt: 'Fe(OH)₃ (Red-brown) · Al(OH)₃ (White gel)',
      pptShade: 0.55,
      solubility: 'Al(OH)₃ is amphoteric (dissolves in NaOH → [Al(OH)₄]⁻)',
      confirmatory: 'Fe³⁺ + SCN⁻ → Blood-red [Fe(SCN)]²⁺',
      formula: 'Fe³⁺ + 3OH⁻ → Fe(OH)₃↓ (Reddish-brown)',
      note: 'Fe³⁺ + K₄[Fe(CN)₆] → Prussian blue Fe₄[Fe(CN)₆]₃',
    },
    g4: {
      label: 'Grp IV (Zn²⁺/Mn²⁺/Ni²⁺)',
      title: 'Group IV Cations — Higher-K_sp Basic Sulphides',
      reagent: 'H₂S in NH₄OH + NH₄Cl',
      medium: 'Basic medium maximizes [S²⁻]',
      ppt: 'ZnS (White) · MnS (Buff) · NiS (Black)',
      pptShade: 0.35,
      solubility: 'ZnS dissolves in dil. HCl; NiS/CoS need aqua regia',
      confirmatory: 'Ni²⁺ + DMG (NH₄OH) → Rosy-red [Ni(DMG)₂]↓',
      formula: 'Ni²⁺ + 2DMG + 2OH⁻ → [Ni(DMG)₂]↓ (Rosy-red)',
      note: 'Zn²⁺ + K₄[Fe(CN)₆] → Bluish-white K₂Zn₃[Fe(CN)₆]₂',
    },
    g5: {
      label: 'Grp V (Ba²⁺/Sr²⁺/Ca²⁺)',
      title: 'Group V Cations — Alkaline Earth Carbonates',
      reagent: '(NH₄)₂CO₃ + NH₄Cl + NH₄OH',
      medium: 'Buffered pH ~9 avoids MgCO₃ ppt',
      ppt: 'White ppt: BaCO₃ · SrCO₃ · CaCO₃',
      pptShade: 0.1,
      solubility: 'All dissolve in dilute CH₃COOH (Acetic acid)',
      confirmatory: 'Flames: Ba Apple-green · Sr Crimson · Ca Brick-red',
      formula: 'Ba²⁺ + CrO₄²⁻ → BaCrO₄↓ (Yellow, insol. in AcOH)',
      note: 'Test order mandatory: Ba²⁺ (K₂CrO₄) → Sr²⁺ ((NH₄)₂SO₄) → Ca²⁺ ((NH₄)₂C₂O₄)',
    },
    anions: {
      label: 'Anions (CO₃²⁻/SO₃²⁻/NO₃⁻/Cl⁻)',
      title: 'NCERT Acid Radicals — Dilute & Conc. H₂SO₄ Tests',
      reagent: 'Dil. H₂SO₄ (CO₃²⁻, SO₃²⁻) / Conc. (NO₃⁻, Cl⁻)',
      medium: 'Gas evolution & Redox Ring Tests',
      ppt: 'CO₂ (Milky CaCO₃) · SO₂ (Green Cr³⁺)',
      pptShade: 0.45,
      solubility: 'NO₃⁻: Brown Ring [Fe(H₂O)₅(NO)]²⁺ at junction',
      confirmatory: 'Cl⁻ + K₂Cr₂O₇ + conc. H₂SO₄ → Red CrO₂Cl₂ vapours',
      formula: 'Fe²⁺ + NO + 5H₂O → [Fe(H₂O)₅NO]²⁺ (Brown Ring)',
      note: 'SO₂ turns acidified K₂Cr₂O₇ orange → green; CO₂ has no effect on dichromate!',
    },
  };
  const state = { grp: 'g3' };

  const presetCtrl = buildPresets(
    controlsEl,
    Object.entries(GROUPS).map(([k, v]) => ({ label: v.label, value: k })),
    state.grp,
    (v) => {
      state.grp = v;
      draw();
    }
  );

  const kpis = buildKpis(kpiEl, [
    { key: 'reag', label: 'Group Reagent' },
    { key: 'ppt', label: 'Precipitate / Observation' },
    { key: 'sol', label: 'Solubility & Medium' },
    { key: 'conf', label: 'NCERT Confirmatory Test' },
  ]);

  function drawTestTube(ctx, cx, topY, tw, th, pal, fillFrac, pptFrac, pptShade, label) {
    const r = tw / 2;
    const x = cx - r;
    const botY = topY + th;

    // Liquid body
    const liqTop = botY - th * fillFrac;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x + 2, liqTop);
    ctx.lineTo(x + 2, botY - r);
    ctx.arc(cx, botY - r, r - 2, Math.PI, 0, true);
    ctx.lineTo(x + tw - 2, liqTop);
    ctx.closePath();
    ctx.fillStyle = withAlpha(pal.inkMuted, 0.14);
    ctx.fill();

    // Settled precipitate layer at bottom
    if (pptFrac > 0) {
      const pptTop = botY - th * pptFrac;
      ctx.beginPath();
      ctx.moveTo(x + 2, pptTop);
      ctx.lineTo(x + 2, botY - r);
      ctx.arc(cx, botY - r, r - 2, Math.PI, 0, true);
      ctx.lineTo(x + tw - 2, pptTop);
      ctx.closePath();
      ctx.fillStyle = withAlpha(pal.ink, clamp(pptShade, 0.12, 0.88));
      ctx.fill();
    }
    ctx.restore();

    // Tube glass outline + rim
    ctx.save();
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(x, topY);
    ctx.lineTo(x, botY - r);
    ctx.arc(cx, botY - r, r, Math.PI, 0, true);
    ctx.lineTo(x + tw, topY);
    ctx.moveTo(x - 4, topY);
    ctx.lineTo(x + tw + 4, topY);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = pal.inkSecondary;
    ctx.font = `600 10px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(label, cx, botY + 7);
  }

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 254);
    clearCanvas(ctx, w, h, pal);

    const g = GROUPS[state.grp];
    ctx.fillStyle = pal.ink;
    ctx.font = `700 12.5px ${FONT_SANS}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(g.title, 20, 12);
    drawPill(ctx, w - 20, 9, g.reagent, pal, 'right');

    // Three-stage visual workflow: Tube 1 (Salt Aq) → Tube 2 (Precipitate) → Confirmatory Card
    const tubeY = 58;
    const tubeH = 112;
    const tubeW = 36;
    const t1x = Math.max(66, w * 0.14);
    const t2x = Math.max(194, w * 0.38);

    drawTestTube(ctx, t1x, tubeY, tubeW, tubeH, pal, 0.62, 0, 0, 'Original Soln');
    drawArrow(ctx, t1x + 30, tubeY + tubeH * 0.45, t2x - 30, tubeY + tubeH * 0.45, pal.ink, 1.8, 7);
    ctx.fillStyle = pal.inkSecondary;
    ctx.font = `600 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText('+ Reagent', (t1x + t2x) / 2, tubeY + tubeH * 0.45 - 6);

    drawTestTube(ctx, t2x, tubeY, tubeW, tubeH, pal, 0.68, 0.25, g.pptShade, 'Precipitate');

    // Arrow to Confirmatory Box
    const cardX = Math.max(t2x + 48, w * 0.50);
    const cardW = Math.max(w - cardX - 20, 140);
    drawArrow(ctx, t2x + 26, tubeY + tubeH * 0.45, cardX - 6, tubeY + tubeH * 0.45, pal.inkSecondary, 1.6, 6);

    roundRectPath(ctx, cardX, 50, cardW, 134, 11);
    ctx.fillStyle = pal.surface;
    ctx.fill();
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Text inside confirmatory card (clean line wrapping)
    const writeWrapped = (text, x, y, maxW, lineH, font, color) => {
      ctx.font = font;
      ctx.fillStyle = color;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      const words = text.split(' ');
      let line = '';
      let curY = y;
      for (const word of words) {
        const test = line ? `${line} ${word}` : word;
        const tw = ctx.measureText ? ctx.measureText(test).width : test.length * 6.2;
        if (tw > maxW && line) {
          ctx.fillText(line, x, curY);
          line = word;
          curY += lineH;
        } else {
          line = test;
        }
      }
      if (line) ctx.fillText(line, x, curY);
      return curY + lineH;
    };

    let ty = 60;
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `700 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('KEY EQUATION & CONFIRMATORY TEST', cardX + 12, ty);
    ty += 16;
    ty = writeWrapped(g.formula, cardX + 12, ty, cardW - 24, 15, `700 11px ${FONT_MONO}`, pal.ink);
    ty += 6;
    ty = writeWrapped(g.confirmatory, cardX + 12, ty, cardW - 24, 15, `600 11px ${FONT_SANS}`, pal.success);
    ty += 4;
    writeWrapped(g.note, cardX + 12, ty, cardW - 24, 14, `500 10.5px ${FONT_SANS}`, pal.inkSecondary);

    // Bottom Ksp / common-ion note bar
    drawPill(ctx, 20, h - 30, `Mechanism: ${g.medium}  ·  ${g.ppt}`, pal, 'left');

    kpis.set('reag', g.reagent, g.medium);
    kpis.set('ppt', g.ppt, 'Group precipitate');
    kpis.set('sol', g.solubility, 'Selective separation');
    kpis.set('conf', g.confirmatory, 'High-yield JEE Lab test', 'success');
  }

  onRegister({
    redraw: draw,
    reset() {
      state.grp = 'g3';
      presetCtrl.setActive('g3');
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 10: chem-goc — Carbocation Stability & Electronic Effects Comparator
// ============================================================================
function initChemGocLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const SUBS = [
    { key: 'ome', label: '−OCH₃', effect: '+R > −I (Strong EDG)', cat: 96, ani: 14, pka: 4.47, I: '−I', R: '+R', H: '0' },
    { key: 'me', label: '−CH₃', effect: '+I, +H (3 α-H)', cat: 76, ani: 28, pka: 4.37, I: '+I', R: '0', H: '+3 α-H' },
    { key: 'h', label: '−H', effect: 'Reference Baseline', cat: 55, ani: 45, pka: 4.20, I: '0', R: '0', H: '0' },
    { key: 'cl', label: '−Cl', effect: '−I > +R (Net EWG)', cat: 42, ani: 62, pka: 3.98, I: '−I', R: '+R (weak)', H: '0' },
    { key: 'cn', label: '−CN', effect: '−I, −R (Strong EWG)', cat: 22, ani: 84, pka: 3.55, I: '−I', R: '−R', H: '0' },
    { key: 'no2', label: '−NO₂', effect: '−I, −R (Strongest EWG)', cat: 10, ani: 98, pka: 3.42, I: '−I', R: '−R', H: '0' },
  ];
  const state = { mode: 'cat', sub: 'ome' };

  const modeCtrl = buildPresets(
    controlsEl,
    [
      { label: 'Carbocation Stability (Ar–CH₂⁺)', value: 'cat' },
      { label: 'Carbanion Stability (Ar–CH₂⁻)', value: 'ani' },
      { label: 'Benzoic Acid pK_a (Ar–COOH)', value: 'pka' },
    ],
    state.mode,
    (v) => {
      state.mode = v;
      draw();
    }
  );

  const subCtrl = buildPresets(
    controlsEl,
    SUBS.map((s) => ({ label: `p-${s.label}`, value: s.key })),
    state.sub,
    (v) => {
      state.sub = v;
      draw();
    }
  );

  const kpis = buildKpis(kpiEl, [
    { key: 'sub', label: 'Para Substituent' },
    { key: 'eff', label: 'Electronic Effects' },
    { key: 'metric', label: 'Stability / Acid Metric' },
    { key: 'order', label: 'JEE Ranking Order' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 254);
    clearCanvas(ctx, w, h, pal);

    const sel = SUBS.find((s) => s.key === state.sub) || SUBS[0];
    const modeTitle =
      state.mode === 'cat'
        ? 'Relative Carbocation Stability (Para-Substituted Benzyl C⁺)'
        : state.mode === 'ani'
        ? 'Relative Carbanion Stability (Para-Substituted Benzyl C⁻)'
        : 'Acidity Strength vs pK_a (Lower pK_a = Stronger Acid)';

    ctx.fillStyle = pal.ink;
    ctx.font = `700 12px ${FONT_SANS}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(modeTitle, 20, 12);
    drawPill(ctx, w - 20, 9, `Selected: p-${sel.label} (${sel.effect})`, pal, 'right');

    const padL = 36;
    const padR = 24;
    const topY = 48;
    const baseY = h - 46;
    const plotH = baseY - topY;
    const colW = (w - padL - padR) / SUBS.length;
    const barW = Math.min(colW * 0.56, 52);

    // Baseline
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(padL, baseY);
    ctx.lineTo(w - padR, baseY);
    ctx.stroke();

    SUBS.forEach((item, idx) => {
      const cx = padL + colW * (idx + 0.5);
      const isSel = item.key === state.sub;
      // Score normalized 0..100 (for pKa, higher bar = stronger acid = lower pKa)
      const score =
        state.mode === 'cat'
          ? item.cat
          : state.mode === 'ani'
          ? item.ani
          : clamp(((4.8 - item.pka) / 1.6) * 100, 12, 98);
      const bh = (score / 100) * plotH;
      const bx = cx - barW / 2;

      roundRectPath(ctx, bx, baseY - bh, barW, bh, 7);
      ctx.fillStyle = isSel ? pal.ink : withAlpha(pal.inkSecondary, pal.isDark ? 0.35 : 0.25);
      ctx.fill();
      if (isSel) {
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Value above bar
      ctx.fillStyle = isSel ? pal.ink : pal.inkSecondary;
      ctx.font = `${isSel ? '700' : '600'} 10px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      const valTxt = state.mode === 'pka' ? `pKₐ ${item.pka.toFixed(2)}` : `${score}`;
      ctx.fillText(valTxt, cx, baseY - bh - 5);

      // X labels + I/R tags
      ctx.fillStyle = isSel ? pal.ink : pal.inkSecondary;
      ctx.font = `${isSel ? '700' : '600'} 11px ${FONT_MONO}`;
      ctx.textBaseline = 'top';
      ctx.fillText(item.label, cx, baseY + 7);

      ctx.fillStyle = pal.inkMuted;
      ctx.font = `500 9.5px ${FONT_MONO}`;
      const tag = item.R !== '0' ? item.R.split(' ')[0] : item.H !== '0' ? '+H' : item.I;
      ctx.fillText(tag, cx, baseY + 23);
    });

    // KPIs
    kpis.set('sub', `p-${sel.label}`, `I: ${sel.I} · R: ${sel.R} · H: ${sel.H}`);
    kpis.set('eff', sel.effect, state.mode === 'cat' ? 'Dispersion of +ve charge stabilizes C⁺' : 'Dispersion of −ve charge stabilizes anion');
    if (state.mode === 'pka') {
      kpis.set('metric', `pK_a = ${sel.pka.toFixed(2)}`, sel.pka < 4.2 ? 'Stronger than Benzoic acid' : sel.pka > 4.2 ? 'Weaker than Benzoic acid' : 'Reference Benzoic acid', sel.pka < 4.0 ? 'success' : undefined);
      kpis.set('order', '−NO₂ > −CN > −Cl > −H > −CH₃ > −OCH₃', 'Acidity decreases EDG →');
    } else if (state.mode === 'cat') {
      kpis.set('metric', `Stability Index ${sel.cat}/100`, sel.cat > 55 ? 'Stabilized by EDG' : sel.cat < 55 ? 'Destabilized by EWG' : 'Baseline Benzyl C⁺', sel.cat > 70 ? 'success' : sel.cat < 30 ? 'danger' : undefined);
      kpis.set('order', '−OCH₃ > −CH₃ > −H > −Cl > −CN > −NO₂', 'Carbocation stability order');
    } else {
      kpis.set('metric', `Stability Index ${sel.ani}/100`, sel.ani > 45 ? 'Stabilized by EWG' : sel.ani < 45 ? 'Destabilized by EDG' : 'Baseline Benzyl C⁻', sel.ani > 70 ? 'success' : sel.ani < 30 ? 'danger' : undefined);
      kpis.set('order', '−NO₂ > −CN > −Cl > −H > −CH₃ > −OCH₃', 'Carbanion stability order');
    }
  }

  onRegister({
    redraw: draw,
    reset() {
      state.mode = 'cat';
      state.sub = 'ome';
      modeCtrl.setActive('cat');
      subCtrl.setActive('ome');
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 11: chem-hydrocarbons — Alkene Stability (ΔH_hyd) & Markovnikov Profile
// ============================================================================
function initChemHydrocarbonsLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const ALKENES = [
    { key: 'ethene', label: 'Ethylene', alphaH: 0, dh: 137, rank: '#6 (Least)', cPlus: '1° Et⁺ (Unstable)', eaMaj: 88, eaMin: 88, sym: true },
    { key: 'propene', label: 'Propene', alphaH: 3, dh: 126, rank: '#5', cPlus: '2° i-Pr⁺ vs 1° n-Pr⁺', eaMaj: 64, eaMin: 88, sym: false },
    { key: 'cis2b', label: 'cis-2-Butene', alphaH: 6, dh: 120, rank: '#4 (Steric clash)', cPlus: '2° sec-Bu⁺', eaMaj: 62, eaMin: 62, sym: true },
    { key: 'isobut', label: 'Isobutene', alphaH: 6, dh: 118, rank: '#3 (Geminal)', cPlus: '3° t-Bu⁺ vs 1° i-Bu⁺', eaMaj: 46, eaMin: 86, sym: false },
    { key: 'trans2b', label: 'trans-2-Butene', alphaH: 6, dh: 115, rank: '#2 (Low strain)', cPlus: '2° sec-Bu⁺', eaMaj: 60, eaMin: 60, sym: true },
    { key: 'tetra', label: '2,3-Me₂-but-2-ene', alphaH: 12, dh: 111, rank: '#1 (Saytzeff Peak)', cPlus: '3° Carbocation', eaMaj: 44, eaMin: 44, sym: true },
  ];
  const state = { alk: 'isobut' };

  const presetCtrl = buildPresets(
    controlsEl,
    ALKENES.map((a) => ({ label: a.label, value: a.key })),
    state.alk,
    (v) => {
      state.alk = v;
      draw();
    }
  );

  const kpis = buildKpis(kpiEl, [
    { key: 'ah', label: 'Hyperconjugating α-H' },
    { key: 'dh', label: 'Heat of Hyd |ΔH_hyd|' },
    { key: 'rank', label: 'Stability Rank' },
    { key: 'mark', label: 'HBr Markovnikov C⁺' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 256);
    clearCanvas(ctx, w, h, pal);

    const sel = ALKENES.find((a) => a.key === state.alk) || ALKENES[3];

    // Left panel (52%): ΔH_hyd energy drop ladder to common Alkane baseline
    const leftW = Math.floor(w * 0.52);
    const padL = 20;
    const baseY = h - 34;
    const topY = 44;
    const spanY = baseY - topY;

    ctx.fillStyle = pal.ink;
    ctx.font = `700 11.5px ${FONT_SANS}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Alkene Stability via |ΔH_hyd| (kJ/mol)', padL, 12);

    // Alkane baseline
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(padL, baseY);
    ctx.lineTo(leftW - 10, baseY);
    ctx.stroke();
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `600 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Common Alkane Reference Level (E = 0)', padL, baseY + 6);

    const colW = (leftW - padL - 16) / ALKENES.length;
    ALKENES.forEach((a, i) => {
      const cx = padL + colW * (i + 0.5);
      const frac = clamp((a.dh - 98) / 46, 0.14, 0.96);
      const y = baseY - frac * spanY;
      const isSel = a.key === state.alk;

      // Energy level horizontal bar
      ctx.strokeStyle = isSel ? pal.ink : pal.inkSecondary;
      ctx.lineWidth = isSel ? 3.2 : 1.8;
      ctx.beginPath();
      ctx.moveTo(cx - colW * 0.34, y);
      ctx.lineTo(cx + colW * 0.34, y);
      ctx.stroke();

      // Downward ΔH_hyd drop arrow
      if (isSel) {
        drawArrow(ctx, cx, y + 3, cx, baseY - 3, pal.ink, 1.8, 6);
      } else {
        ctx.save();
        ctx.setLineDash([2, 2]);
        ctx.strokeStyle = pal.borderStrong;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx, y + 3);
        ctx.lineTo(cx, baseY - 2);
        ctx.stroke();
        ctx.restore();
      }

      // Label above level
      ctx.fillStyle = isSel ? pal.ink : pal.inkMuted;
      ctx.font = `${isSel ? '700' : '600'} 9.5px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText(`${a.dh}`, cx, y - 4);
      ctx.fillText(`${a.alphaH}α`, cx, y - 15);
    });

    // Right panel (48%): HBr Addition Markovnikov Energy Profile
    const rx = leftW + 12;
    const rw = w - rx - 18;
    const ry = 38;
    const rh = h - 68;

    ctx.fillStyle = pal.ink;
    ctx.font = `700 11.5px ${FONT_SANS}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('HBr Addition: Major vs Minor C⁺ TS', rx, 12);

    roundRectPath(ctx, rx, ry, rw, rh, 10);
    ctx.fillStyle = pal.surface;
    ctx.fill();
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.stroke();

    const toRx = (t) => rx + 12 + t * (rw - 24);
    const toRy = (e) => ry + rh - 16 - (e / 100) * (rh - 30);

    const drawProfile = (ea, color, dashed) => {
      const cInt = Math.max(18, ea - 26);
      const ts2 = cInt + 16;
      const pts = [
        [0.0, 32],
        [0.16, 34],
        [0.36, ea],
        [0.54, cInt],
        [0.72, ts2],
        [0.92, 16],
        [1.0, 14],
      ];
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = dashed ? 1.5 : 2.3;
      if (dashed) ctx.setLineDash([4, 3]);
      ctx.beginPath();
      for (let i = 0; i < pts.length; i++) {
        const px = toRx(pts[i][0]);
        const py = toRy(pts[i][1]);
        if (i === 0) ctx.moveTo(px, py);
        else {
          const prevX = toRx(pts[i - 1][0]);
          const prevY = toRy(pts[i - 1][1]);
          const mx = (prevX + px) / 2;
          ctx.bezierCurveTo(mx, prevY, mx, py, px, py);
        }
      }
      ctx.stroke();
      ctx.restore();
    };

    if (!sel.sym) {
      drawProfile(sel.eaMin, pal.danger, true);
      drawPill(ctx, toRx(0.36), Math.max(ry + 6, toRy(sel.eaMin) - 22), 'Minor (1° C⁺)', pal, 'center', pal.danger);
    }
    drawProfile(sel.eaMaj, pal.ink, false);
    drawPill(
      ctx,
      toRx(0.54),
      clamp(toRy(Math.max(18, sel.eaMaj - 26)) + 6, ry + 26, ry + rh - 24),
      sel.sym ? 'Symmetric C⁺' : 'Markovnikov Major',
      pal,
      'center',
      pal.success
    );

    ctx.fillStyle = pal.inkMuted;
    ctx.font = `600 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('Reaction Coordinate →', rx + rw / 2, ry + rh + 7);

    kpis.set('ah', `${sel.alphaH} α-H`, `${sel.alphaH + 1} hyperconjugation forms`);
    kpis.set('dh', `${sel.dh} kJ/mol`, 'Lower |ΔH_hyd| = Higher stability', sel.dh <= 118 ? 'success' : undefined);
    kpis.set('rank', sel.rank, 'trans-2-Butene > cis-2-Butene');
    kpis.set('mark', sel.cPlus, sel.sym ? 'Single equivalent product' : 'Lower E_a via more stable C⁺');
  }

  onRegister({
    redraw: draw,
    reset() {
      state.alk = 'isobut';
      presetCtrl.setActive('isobut');
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 12: chem-haloalkanes — S_N1 vs S_N2 Reaction Coordinate & Rate Lab
// ============================================================================
function initChemHaloalkanesLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const SUBS = {
    me: { label: 'CH₃–X (Methyl)', sn2Base: 98, sn1Base: 2 },
    p1: { label: '1° (RCH₂–X)', sn2Base: 82, sn1Base: 6 },
    p2: { label: '2° (R₂CH–X)', sn2Base: 42, sn1Base: 44 },
    p3: { label: '3° (R₃C–X)', sn2Base: 2, sn1Base: 98 },
  };
  const state = { sub: 'p3', solvent: 'protic' };

  const subCtrl = buildPresets(
    controlsEl,
    Object.entries(SUBS).map(([k, v]) => ({ label: v.label, value: k })),
    state.sub,
    (v) => {
      state.sub = v;
      draw();
    }
  );

  const solvCtrl = buildPresets(
    controlsEl,
    [
      { label: 'Polar Protic (H₂O / EtOH)', value: 'protic' },
      { label: 'Polar Aprotic (DMSO / Acetone)', value: 'aprotic' },
    ],
    state.solvent,
    (v) => {
      state.solvent = v;
      draw();
    }
  );

  const kpis = buildKpis(kpiEl, [
    { key: 'dom', label: 'Dominant Pathway' },
    { key: 'rate', label: 'Rate Law' },
    { key: 'stereo', label: 'Stereochemistry' },
    { key: 'solv', label: 'Solvent Role' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 256);
    clearCanvas(ctx, w, h, pal);

    const s = SUBS[state.sub];
    const protic = state.solvent === 'protic';
    const sn1Score = clamp(Math.round(s.sn1Base * (protic ? 1.15 : 0.48)), 1, 100);
    const sn2Score = clamp(Math.round(s.sn2Base * (protic ? 0.62 : 1.15)), 1, 100);
    const winner = Math.abs(sn1Score - sn2Score) <= 8 ? 'COMPETE' : sn1Score > sn2Score ? 'SN1' : 'SN2';

    // Left (62%): Potential energy coordinate
    const gx = 20;
    const gw = Math.floor(w * 0.60);
    const gy = 38;
    const gh = h - 68;

    ctx.fillStyle = pal.ink;
    ctx.font = `700 12px ${FONT_SANS}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Reaction Coordinate: S_N1 (2-Step) vs S_N2 (1-Step)', gx, 12);

    roundRectPath(ctx, gx, gy, gw, gh, 10);
    ctx.fillStyle = pal.surface;
    ctx.fill();
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.stroke();

    const toX = (t) => gx + 14 + t * (gw - 28);
    const toY = (e) => gy + gh - 16 - (e / 100) * (gh - 28);

    // Higher score = lower activation energy barrier!
    const ea1 = clamp(94 - sn1Score * 0.52, 42, 92);
    const ea2 = clamp(94 - sn2Score * 0.52, 42, 92);

    const drawSpline = (pts, color, lw, dashed) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = lw;
      if (dashed) ctx.setLineDash([4, 3]);
      ctx.beginPath();
      for (let i = 0; i < pts.length; i++) {
        const px = toX(pts[i][0]);
        const py = toY(pts[i][1]);
        if (i === 0) ctx.moveTo(px, py);
        else {
          const prevX = toX(pts[i - 1][0]);
          const prevY = toY(pts[i - 1][1]);
          const mx = (prevX + px) / 2;
          ctx.bezierCurveTo(mx, prevY, mx, py, px, py);
        }
      }
      ctx.stroke();
      ctx.restore();
    };

    const sn1Pts = [
      [0.0, 28],
      [0.14, 30],
      [0.34, ea1],
      [0.52, Math.max(20, ea1 - 24)],
      [0.72, Math.max(32, ea1 - 12)],
      [0.92, 16],
      [1.0, 14],
    ];
    const sn2Pts = [
      [0.0, 28],
      [0.20, 34],
      [0.50, ea2],
      [0.80, 24],
      [1.0, 14],
    ];

    const sn1Dom = winner === 'SN1' || winner === 'COMPETE';
    const sn2Dom = winner === 'SN2' || winner === 'COMPETE';

    drawSpline(sn1Pts, sn1Dom ? pal.ink : pal.inkMuted, sn1Dom ? 2.4 : 1.5, !sn1Dom);
    drawSpline(sn2Pts, sn2Dom ? pal.success : pal.inkMuted, sn2Dom ? 2.4 : 1.5, !sn2Dom);

    // Annotate Carbocation valley (SN1) & Pentavalent TS (SN2)
    drawDot(ctx, toX(0.52), toY(Math.max(20, ea1 - 24)), 3.6, sn1Dom ? pal.ink : pal.inkMuted);
    drawDot(ctx, toX(0.50), toY(ea2), 3.6, sn2Dom ? pal.success : pal.inkMuted);

    drawPill(ctx, gx + 10, gy + 8, `S_N1: 2-Step (R⁺ Int.)`, pal, 'left', sn1Dom ? pal.ink : pal.inkMuted);
    drawPill(ctx, gx + gw - 10, gy + 8, `S_N2: 1-Step (TS‡)`, pal, 'right', sn2Dom ? pal.success : pal.inkMuted);

    ctx.fillStyle = pal.inkMuted;
    ctx.font = `600 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('Reaction Progress →', gx + gw / 2, gy + gh + 7);

    // Right (38%): Live Relative Rate Comparison Bars
    const rx = gx + gw + 16;
    const rw = Math.max(w - rx - 18, 120);

    ctx.fillStyle = pal.ink;
    ctx.font = `700 12px ${FONT_SANS}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Relative Rate Score', rx, 12);

    const bars = [
      { label: 'S_N1 Rate (k[RX])', val: sn1Score, col: sn1Dom ? pal.ink : pal.inkMuted, sub: 'Carbocation RDS' },
      { label: 'S_N2 Rate (k[RX][Nu⁻])', val: sn2Score, col: sn2Dom ? pal.success : pal.inkMuted, sub: 'Backside Attack' },
    ];
    bars.forEach((b, i) => {
      const y = 46 + i * 74;
      ctx.fillStyle = pal.ink;
      ctx.font = `700 11px ${FONT_MONO}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(b.label, rx, y);
      ctx.fillStyle = pal.inkMuted;
      ctx.font = `500 10px ${FONT_SANS}`;
      ctx.fillText(b.sub, rx, y + 15);

      roundRectPath(ctx, rx, y + 32, rw, 18, 6);
      ctx.fillStyle = pal.surface;
      ctx.fill();
      ctx.strokeStyle = pal.border;
      ctx.lineWidth = 1;
      ctx.stroke();

      const fw = Math.max(4, (b.val / 100) * rw);
      roundRectPath(ctx, rx, y + 32, fw, 18, 6);
      ctx.fillStyle = b.col;
      ctx.fill();

      ctx.fillStyle = pal.ink;
      ctx.font = `700 10.5px ${FONT_MONO}`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';
      ctx.fillText(`${b.val}`, rx + rw, y);
    });

    // Stereochemistry banner at bottom right
    const stereoTxt =
      winner === 'SN1'
        ? 'Racemization (±) + Rearrangement'
        : winner === 'SN2'
        ? '100% Walden Inversion (No R⁺)'
        : 'Competing S_N1 / S_N2 Mix';
    drawPill(ctx, rx, h - 32, stereoTxt, pal, 'left', winner === 'SN2' ? pal.success : pal.ink);

    // KPIs
    kpis.set('dom', winner === 'COMPETE' ? 'Competing (S_N1 ≈ S_N2)' : `${winner} Dominates`, `${s.label}`, winner === 'SN2' ? 'success' : undefined);
    kpis.set('rate', winner === 'SN1' ? 'Rate = k[R–X]' : winner === 'SN2' ? 'Rate = k[R–X][Nu⁻]' : 'Both 1st & 2nd order', winner === 'SN1' ? 'Unimolecular (Independent of Nu⁻)' : 'Bimolecular concerted');
    kpis.set('stereo', winner === 'SN1' ? 'Racemization (±)' : winner === 'SN2' ? 'Walden Inversion' : 'Partial Inversion', winner === 'SN1' ? 'Planar sp² carbocation' : 'Backside 180° attack');
    kpis.set('solv', protic ? 'Stabilizes C⁺ & X⁻ (H-bond)' : 'Naked unsolvated Nu⁻', protic ? 'Favours S_N1 ionization' : 'Accelerates S_N2 dramatically');
  }

  onRegister({
    redraw: draw,
    reset() {
      state.sub = 'p3';
      state.solvent = 'protic';
      subCtrl.setActive('p3');
      solvCtrl.setActive('protic');
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 13: chem-alcohols — Substituted Phenol Acidity (pK_a) & Oxidation Lab
// ============================================================================
function initChemAlcoholsLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const PHENOLS = [
    { key: 'pno2', label: 'p-NO₂', name: 'p-Nitrophenol', pka: 7.15, eff: 'Strong −R, −I (Best phenoxide delocalization)', trap: 'More acidic than o-NO₂ (no intra H-bond)' },
    { key: 'ono2', label: 'o-NO₂', name: 'o-Nitrophenol', pka: 7.23, eff: 'Strong −R, −I + Intramolecular H-bond', trap: 'Steam volatile! Intra H-bond holds H⁺ slightly' },
    { key: 'mno2', label: 'm-NO₂', name: 'm-Nitrophenol', pka: 8.35, eff: '−I Only (No −R resonance at meta!)', trap: 'Weaker than o/p-NO₂ but stronger than PhOH' },
    { key: 'pcl', label: 'p-Cl', name: 'p-Chlorophenol', pka: 9.38, eff: '−I > +R (Net electron withdrawing)', trap: 'Halogens are −I dominant on acidity' },
    { key: 'h', label: 'H (Phenol)', name: 'Unsubstituted Phenol', pka: 9.98, eff: 'Phenoxide resonance in ring (Baseline)', trap: 'pK_a 9.98 vs Ethanol 15.9 (~10⁶× stronger!)' },
    { key: 'pme', label: 'p-CH₃', name: 'p-Cresol', pka: 10.14, eff: '+I, +H (Intensifies −ve charge on O⁻)', trap: 'Destabilizes phenoxide ⇒ weaker acid' },
    { key: 'pome', label: 'p-OCH₃', name: 'p-Methoxyphenol', pka: 10.21, eff: 'Strong +R > −I (Most destabilizes O⁻)', trap: 'Weakest substituted phenol in this set!' },
  ];
  const state = { ph: 'pno2' };

  const presetCtrl = buildPresets(
    controlsEl,
    PHENOLS.map((p) => ({ label: p.label, value: p.key })),
    state.ph,
    (v) => {
      state.ph = v;
      draw();
    }
  );

  const kpis = buildKpis(kpiEl, [
    { key: 'pka', label: 'Acid pK_a' },
    { key: 'ratio', label: 'K_a / K_a(Phenol)' },
    { key: 'stab', label: 'Phenoxide Effect' },
    { key: 'trap', label: 'NCERT Trap & Oxidation' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 256);
    clearCanvas(ctx, w, h, pal);

    const sel = PHENOLS.find((p) => p.key === state.ph) || PHENOLS[0];
    const kaRatio = Math.pow(10, 9.98 - sel.pka);

    ctx.fillStyle = pal.ink;
    ctx.font = `700 12.5px ${FONT_SANS}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(`Substituted Phenol pK_a Scale — ${sel.name}`, 20, 12);

    const ratioTxt = kaRatio >= 10 ? `${Math.round(kaRatio)}× stronger` : kaRatio >= 1 ? `${fmt(kaRatio, 2)}× Phenol` : `${fmt(kaRatio, 2)}× weaker`;
    drawPill(ctx, w - 20, 9, `pK_a = ${sel.pka.toFixed(2)}  (${ratioTxt})`, pal, 'right', sel.pka < 9.98 ? pal.success : sel.pka > 9.98 ? pal.danger : pal.ink);

    // Horizontal pKa axis (6.8 → 10.6)
    const padL = 32;
    const padR = 32;
    const axisY = 112;
    const minPka = 6.7;
    const maxPka = 10.6;
    const toX = (pka) => padL + ((pka - minPka) / (maxPka - minPka)) * (w - padL - padR);

    // Gradient-free monochrome track + stronger/weaker arrow cues
    roundRectPath(ctx, padL, axisY - 4, w - padL - padR, 8, 4);
    ctx.fillStyle = pal.surface;
    ctx.fill();
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Fill active segment from Phenol (9.98) to selected pKa
    const refX = toX(9.98);
    const selX = toX(sel.pka);
    ctx.fillStyle = sel.pka < 9.98 ? withAlpha(pal.success, 0.35) : withAlpha(pal.danger, 0.32);
    ctx.fillRect(Math.min(refX, selX), axisY - 3, Math.abs(selX - refX), 6);

    ctx.fillStyle = pal.success;
    ctx.font = `700 10px ${FONT_MONO}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('← STRONGER ACID (Lower pK_a)', padL, axisY + 14);
    ctx.fillStyle = pal.danger;
    ctx.textAlign = 'right';
    ctx.fillText('WEAKER ACID (Higher pK_a) →', w - padR, axisY + 14);

    // Plot all 7 phenols as vertical lollipop stems (staggered heights to avoid label overlap)
    const stems = [-46, -24, -46, -34, -48, -24, -48];
    PHENOLS.forEach((p, i) => {
      const px = toX(p.pka);
      const isSel = p.key === state.ph;
      const stemTop = axisY + stems[i];

      ctx.strokeStyle = isSel ? pal.ink : pal.borderStrong;
      ctx.lineWidth = isSel ? 2.2 : 1.2;
      ctx.beginPath();
      ctx.moveTo(px, axisY);
      ctx.lineTo(px, stemTop);
      ctx.stroke();

      drawDot(ctx, px, stemTop, isSel ? 5.2 : 3.2, isSel ? pal.ink : pal.surface, pal.ink, isSel ? 2 : 1.3);

      ctx.fillStyle = isSel ? pal.ink : pal.inkMuted;
      ctx.font = `${isSel ? '700' : '600'} 10px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText(p.label.replace(' (Phenol)', ''), px, stemTop - 6);
    });

    // Bottom section: Alcohol Oxidation Pathways quick-reference strip (NCERT)
    const boxY = 152;
    const boxH = h - boxY - 14;
    const oxCards = [
      { title: '1° Alcohol (RCH₂OH)', mild: 'PCC / Cu, 573K → RCHO', strong: 'KMnO₄ / CrO₃ → RCOOH' },
      { title: '2° Alcohol (R₂CHOH)', mild: 'PCC / Cu, 573K → Ketone', strong: 'CrO₃ → Ketone (R₂CO)' },
      { title: '3° Alcohol (R₃COH)', mild: 'PCC → No Oxidation', strong: 'Cu, 573K → Alkene (Dehydr.)' },
    ];
    const cw = (w - 40 - 16) / 3;
    oxCards.forEach((c, i) => {
      const cx = 20 + i * (cw + 8);
      roundRectPath(ctx, cx, boxY, cw, boxH, 9);
      ctx.fillStyle = pal.surface;
      ctx.fill();
      ctx.strokeStyle = pal.border;
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = pal.ink;
      ctx.font = `700 10.5px ${FONT_SANS}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(c.title, cx + 9, boxY + 9);

      ctx.fillStyle = pal.inkSecondary;
      ctx.font = `600 9.5px ${FONT_MONO}`;
      ctx.fillText(c.mild, cx + 9, boxY + 29);
      ctx.fillStyle = i === 2 ? pal.danger : pal.inkMuted;
      ctx.fillText(c.strong, cx + 9, boxY + 46);
    });

    kpis.set('pka', `${sel.pka.toFixed(2)}`, sel.name, sel.pka < 9.98 ? 'success' : sel.pka > 9.98 ? 'danger' : undefined);
    kpis.set('ratio', `${kaRatio >= 10 ? Math.round(kaRatio) : fmt(kaRatio, 2)}×`, 'Relative to PhOH (pK_a 9.98)');
    kpis.set('stab', sel.eff, 'Conjugate base stability');
    kpis.set('trap', sel.trap, 'High-yield JEE Organic fact');
  }

  onRegister({
    redraw: draw,
    reset() {
      state.ph = 'pno2';
      presetCtrl.setActive('pno2');
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 14: chem-carbonyls — Carbonyl Reactivity & Aldol vs Cannizzaro Classifier
// ============================================================================
function initChemCarbonylsLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const CARBS = [
    { key: 'hcho', label: 'HCHO', name: 'Formaldehyde', react: 100, alphaH: 0, aldol: false, cann: true, toll: true, fehl: true, iodo: false, reason: 'Min steric + max δ+ on C=O' },
    { key: 'ch3cho', label: 'CH₃CHO', name: 'Acetaldehyde', react: 78, alphaH: 3, aldol: true, cann: false, toll: true, fehl: true, iodo: true, reason: '3 α-H + CH₃CO– group' },
    { key: 'phcho', label: 'PhCHO', name: 'Benzaldehyde', react: 56, alphaH: 0, aldol: false, cann: true, toll: true, fehl: false, iodo: false, reason: 'NCERT trap: Tollens ✓, Fehling ✕!' },
    { key: 'tbu', label: '(CH₃)₃CCHO', name: 'Pivaldehyde', react: 48, alphaH: 0, aldol: false, cann: true, toll: true, fehl: true, iodo: false, reason: '0 α-H (bulky t-Bu) ⇒ Cannizzaro' },
    { key: 'acet', label: 'CH₃COCH₃', name: 'Acetone', react: 40, alphaH: 6, aldol: true, cann: false, toll: false, fehl: false, iodo: true, reason: 'Ketone: two +I CH₃ lower δ+' },
    { key: 'phco', label: 'PhCOCH₃', name: 'Acetophenone', react: 26, alphaH: 3, aldol: true, cann: false, toll: false, fehl: false, iodo: true, reason: 'Resonance + steric hindrance' },
  ];
  const state = { carb: 'phcho' };

  const presetCtrl = buildPresets(
    controlsEl,
    CARBS.map((c) => ({ label: c.label, value: c.key })),
    state.carb,
    (v) => {
      state.carb = v;
      draw();
    }
  );

  const kpis = buildKpis(kpiEl, [
    { key: 'ah', label: 'α-Hydrogen Count' },
    { key: 'ac', label: 'Aldol vs Cannizzaro' },
    { key: 'tf', label: 'Tollens / Fehling' },
    { key: 'iodo', label: 'Iodoform (CHI₃)' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 256);
    clearCanvas(ctx, w, h, pal);

    const sel = CARBS.find((c) => c.key === state.carb) || CARBS[0];

    // Left (54%): Nucleophilic Addition Reactivity horizontal bars
    const lx = 20;
    const lw = Math.floor(w * 0.52);

    ctx.fillStyle = pal.ink;
    ctx.font = `700 12px ${FONT_SANS}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Nucleophilic Addition Reactivity Rank', lx, 12);

    const rowY0 = 40;
    const rowStep = 33;
    const lblW = 84;
    const barMaxW = Math.max(lw - lblW - 14, 70);

    CARBS.forEach((c, i) => {
      const y = rowY0 + i * rowStep;
      const isSel = c.key === state.carb;

      ctx.fillStyle = isSel ? pal.ink : pal.inkSecondary;
      ctx.font = `${isSel ? '700' : '600'} 10.5px ${FONT_MONO}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(c.label, lx, y + 10);

      roundRectPath(ctx, lx + lblW, y + 2, barMaxW, 16, 5);
      ctx.fillStyle = pal.surface;
      ctx.fill();
      ctx.strokeStyle = pal.border;
      ctx.lineWidth = 1;
      ctx.stroke();

      const fw = Math.max(8, (c.react / 100) * barMaxW);
      roundRectPath(ctx, lx + lblW, y + 2, fw, 16, 5);
      ctx.fillStyle = isSel ? pal.ink : withAlpha(pal.inkSecondary, pal.isDark ? 0.36 : 0.28);
      ctx.fill();

      ctx.fillStyle = isSel ? pal.surface : pal.ink;
      ctx.font = `700 9.5px ${FONT_MONO}`;
      ctx.textAlign = 'right';
      ctx.fillText(`${c.react}`, lx + lblW + fw - 5, y + 10.5);
    });

    // Right (46%): 5-Test Live Classification Matrix
    const rx = lx + lw + 16;
    const rw = Math.max(w - rx - 18, 150);

    ctx.fillStyle = pal.ink;
    ctx.font = `700 12px ${FONT_SANS}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(`Live Test Matrix: ${sel.label}`, rx, 12);

    roundRectPath(ctx, rx, 36, rw, h - 52, 10);
    ctx.fillStyle = pal.surface;
    ctx.fill();
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.1;
    ctx.stroke();

    const tests = [
      { name: 'Aldol Condensation', pass: sel.aldol, note: sel.aldol ? `${sel.alphaH} α-H present` : '0 α-H' },
      { name: 'Cannizzaro Reaction', pass: sel.cann, note: sel.cann ? 'No α-H + conc. NaOH' : 'Has α-H' },
      { name: "Tollens' (Ag Mirror)", pass: sel.toll, note: sel.toll ? 'Aldehyde oxidized' : 'Ketones fail' },
      { name: "Fehling's (Red Cu₂O)", pass: sel.fehl, note: sel.key === 'phcho' ? 'Aromatic fails!' : sel.fehl ? 'Aliphatic –CHO' : 'Negative' },
      { name: 'Iodoform (Yellow CHI₃)', pass: sel.iodo, note: sel.iodo ? 'CH₃–C=O unit' : 'No CH₃CO–' },
    ];

    tests.forEach((t, i) => {
      const y = 48 + i * 33;
      ctx.fillStyle = pal.ink;
      ctx.font = `600 11px ${FONT_SANS}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(t.name, rx + 11, y);

      ctx.fillStyle = pal.inkMuted;
      ctx.font = `500 9.5px ${FONT_MONO}`;
      ctx.fillText(t.note, rx + 11, y + 14);

      drawPill(
        ctx,
        rx + rw - 10,
        y + 3,
        t.pass ? '✓ YES' : '✕ NO',
        pal,
        'right',
        t.pass ? pal.success : pal.danger
      );
    });

    kpis.set('ah', `${sel.alphaH} α-H`, sel.name);
    kpis.set('ac', sel.aldol ? 'Aldol Positive' : 'Cannizzaro Positive', sel.aldol ? 'Dil. NaOH → β-hydroxy carbonyl' : 'Conc. NaOH → Alcohol + Acid salt', 'success');
    kpis.set('tf', `Tollens ${sel.toll ? '✓' : '✕'} · Fehling ${sel.fehl ? '✓' : '✕'}`, sel.reason, sel.key === 'phcho' ? 'danger' : undefined);
    kpis.set('iodo', sel.iodo ? '✓ Yellow CHI₃ ppt' : '✕ Negative', sel.iodo ? 'Contains CH₃–CO– motif' : 'Lacks CH₃–CO– motif', sel.iodo ? 'success' : undefined);
  }

  onRegister({
    redraw: draw,
    reset() {
      state.carb = 'phcho';
      presetCtrl.setActive('phcho');
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 15: chem-amines — Aqueous vs Gas-Phase Amine Basicity (213 vs 231) Lab
// ============================================================================
function initChemAminesLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const MODES = {
    aqMe: {
      label: 'Aqueous Methyl (213)',
      order: '2° > 1° > 3° > NH₃  (Code: 213)',
      strongest: '(CH₃)₂NH (pK_b 3.27)',
      weakest: 'NH₃ (pK_b 4.75)',
      mech: 'Solvation + small Me beats 3° steric drop',
      items: [
        { name: '(CH₃)₂NH', cls: '2°', pkb: 3.27, score: 92, tag: '#1 Best Balance' },
        { name: 'CH₃NH₂', cls: '1°', pkb: 3.38, score: 86, tag: '#2 Strong H-bond' },
        { name: '(CH₃)₃N', cls: '3°', pkb: 4.22, score: 56, tag: '#3 Poor Solvation' },
        { name: 'NH₃', cls: '0°', pkb: 4.75, score: 36, tag: '#4 No +I Alkyl' },
      ],
      factors: [
        { name: '+I Inductive', val: 65, note: '3° > 2° > 1°' },
        { name: 'H-Bond Solvation', val: 90, note: '1° > 2° > 3° (Dominates Me)' },
        { name: 'Steric Hindrance', val: 58, note: 'Hurts 3° protonation' },
      ],
    },
    aqEt: {
      label: 'Aqueous Ethyl (231)',
      order: '2° > 3° > 1° > NH₃  (Code: 231)',
      strongest: '(C₂H₅)₂NH (pK_b 3.00)',
      weakest: 'NH₃ (pK_b 4.75)',
      mech: 'Stronger +I of 3 Ethyl groups overtakes 1°!',
      items: [
        { name: '(C₂H₅)₂NH', cls: '2°', pkb: 3.00, score: 96, tag: '#1 Peak Basicity' },
        { name: '(C₂H₅)₃N', cls: '3°', pkb: 3.25, score: 85, tag: '#2 Strong +I Wins' },
        { name: 'C₂H₅NH₂', cls: '1°', pkb: 3.29, score: 80, tag: '#3 Just Below 3°' },
        { name: 'NH₃', cls: '0°', pkb: 4.75, score: 34, tag: '#4 Baseline' },
      ],
      factors: [
        { name: '+I Inductive', val: 92, note: '3 Et pushes e⁻ strongly!' },
        { name: 'H-Bond Solvation', val: 70, note: '1° > 2° > 3°' },
        { name: 'Steric Hindrance', val: 76, note: 'Blocks 3° from #1' },
      ],
    },
    gas: {
      label: 'Gas Phase (321)',
      order: '3° > 2° > 1° > NH₃  (Pure +I)',
      strongest: 'R₃N (3° Amine)',
      weakest: 'NH₃',
      mech: 'Zero solvent ⇒ Pure +I alkyl electron donation',
      items: [
        { name: 'R₃N', cls: '3°', pkb: null, score: 96, tag: '#1 Max +I (3 R)' },
        { name: 'R₂NH', cls: '2°', pkb: null, score: 74, tag: '#2 Two +I R' },
        { name: 'RNH₂', cls: '1°', pkb: null, score: 52, tag: '#3 One +I R' },
        { name: 'NH₃', cls: '0°', pkb: null, score: 26, tag: '#4 No Alkyl' },
      ],
      factors: [
        { name: '+I Inductive', val: 100, note: 'Sole governing factor!' },
        { name: 'H-Bond Solvation', val: 0, note: 'Absent in gas phase' },
        { name: 'Steric Hindrance', val: 10, note: 'Minimal for bare H⁺' },
      ],
    },
    aryl: {
      label: 'Aryl Amines (Aniline)',
      order: 'NH₃ > p-OMe > p-Me > Aniline > p-NO₂',
      strongest: 'NH₃ (pK_b 4.75) >> Aniline',
      weakest: 'p-NO₂-Aniline (pK_b 13.0)',
      mech: 'N lone pair delocalized into benzene (+R)',
      items: [
        { name: 'NH₃', cls: 'Ref', pkb: 4.75, score: 96, tag: 'Localized LP' },
        { name: 'p-OMe-An', cls: 'EDG', pkb: 8.70, score: 62, tag: '+R boosts base' },
        { name: 'Aniline', cls: 'Ar', pkb: 9.38, score: 50, tag: '5 Res. forms' },
        { name: 'p-NO₂-An', cls: 'EWG', pkb: 13.00, score: 16, tag: '−R drains LP' },
      ],
      factors: [
        { name: 'Ring Delocalization', val: 95, note: 'Aniline 10⁴× weaker than NH₃' },
        { name: 'EDG (+R / +I)', val: 70, note: 'Increases N electron density' },
        { name: 'EWG (−R / −I)', val: 90, note: 'Drastically lowers basicity' },
      ],
    },
  };
  const state = { mode: 'aqMe' };

  const presetCtrl = buildPresets(
    controlsEl,
    Object.entries(MODES).map(([k, v]) => ({ label: v.label, value: k })),
    state.mode,
    (v) => {
      state.mode = v;
      draw();
    }
  );

  const kpis = buildKpis(kpiEl, [
    { key: 'ord', label: 'Basicity Order' },
    { key: 'top', label: 'Strongest Base' },
    { key: 'bot', label: 'Weakest Base' },
    { key: 'why', label: 'Governing Physics' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 256);
    clearCanvas(ctx, w, h, pal);

    const m = MODES[state.mode];
    const leftW = Math.floor(w * 0.62);

    ctx.fillStyle = pal.ink;
    ctx.font = `700 12px ${FONT_SANS}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(`Basicity Strength (Taller = Stronger Base / Lower pK_b)`, 20, 12);

    // Left vertical bar chart
    const padL = 26;
    const topY = 48;
    const baseY = h - 42;
    const plotH = baseY - topY;
    const colW = (leftW - padL - 10) / m.items.length;
    const barW = Math.min(colW * 0.54, 52);

    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(padL, baseY);
    ctx.lineTo(leftW - 8, baseY);
    ctx.stroke();

    m.items.forEach((it, idx) => {
      const cx = padL + colW * (idx + 0.5);
      const bh = (it.score / 100) * plotH;
      const bx = cx - barW / 2;
      const isTop = idx === 0;

      roundRectPath(ctx, bx, baseY - bh, barW, bh, 7);
      ctx.fillStyle = isTop ? pal.ink : withAlpha(pal.inkSecondary, pal.isDark ? 0.55 - idx * 0.1 : 0.45 - idx * 0.08);
      ctx.fill();

      // pKb or Rank above bar
      ctx.fillStyle = isTop ? pal.ink : pal.inkSecondary;
      ctx.font = `700 10px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText(it.pkb !== null ? `pK_b ${it.pkb.toFixed(2)}` : `Rank #${idx + 1}`, cx, baseY - bh - 5);

      // Species name & class below bar
      ctx.fillStyle = isTop ? pal.ink : pal.inkSecondary;
      ctx.font = `${isTop ? '700' : '600'} 10.5px ${FONT_MONO}`;
      ctx.textBaseline = 'top';
      ctx.fillText(it.name, cx, baseY + 7);
      ctx.fillStyle = pal.inkMuted;
      ctx.font = `500 9.5px ${FONT_MONO}`;
      ctx.fillText(it.cls, cx, baseY + 22);
    });

    // Right panel: Competing Factors Breakdown
    const rx = leftW + 14;
    const rw = Math.max(w - rx - 18, 130);

    ctx.fillStyle = pal.ink;
    ctx.font = `700 12px ${FONT_SANS}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Competing Factor Balance', rx, 12);

    roundRectPath(ctx, rx, 36, rw, h - 52, 10);
    ctx.fillStyle = pal.surface;
    ctx.fill();
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.stroke();

    m.factors.forEach((f, i) => {
      const fy = 48 + i * 54;
      ctx.fillStyle = pal.ink;
      ctx.font = `700 10.5px ${FONT_SANS}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(f.name, rx + 10, fy);

      roundRectPath(ctx, rx + 10, fy + 16, rw - 20, 10, 4);
      ctx.fillStyle = pal.surfaceSubtle;
      ctx.fill();
      if (f.val > 0) {
        roundRectPath(ctx, rx + 10, fy + 16, Math.max(6, ((rw - 20) * f.val) / 100), 10, 4);
        ctx.fillStyle = i === 0 ? pal.ink : pal.inkSecondary;
        ctx.fill();
      }

      ctx.fillStyle = pal.inkMuted;
      ctx.font = `500 9.5px ${FONT_MONO}`;
      ctx.fillText(f.note, rx + 10, fy + 30);
    });

    kpis.set('ord', m.order, 'NCERT Class 12 Amines', 'success');
    kpis.set('top', m.strongest, 'Lowest pK_b');
    kpis.set('bot', m.weakest, 'Highest pK_b');
    kpis.set('why', m.mech, '3-factor thermodynamic trade-off');
  }

  onRegister({
    redraw: draw,
    reset() {
      state.mode = 'aqMe';
      presetCtrl.setActive('aqMe');
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 16: chem-biomolecules — Amino Acid Zwitterion Titration & pI Lab
// ============================================================================
function initChemBiomoleculesLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const AMINOS = {
    gly: {
      label: 'Glycine (Neutral)',
      pks: [2.34, 9.60],
      charges: [1, 0, -1],
      pI: (2.34 + 9.60) / 2,
      piFormula: '½(pK₁ + pK₂) = ½(2.34 + 9.60)',
      forms: ['⁺H₃N–CH₂–COOH (+1)', '⁺H₃N–CH₂–COO⁻ (0 Zwitterion)', 'H₂N–CH₂–COO⁻ (−1)'],
    },
    asp: {
      label: 'Aspartic Acid (Acidic)',
      pks: [1.88, 3.65, 9.60],
      charges: [1, 0, -1, -2],
      pI: (1.88 + 3.65) / 2,
      piFormula: '½(pK₁ + pK_R) = ½(1.88 + 3.65)',
      forms: ['Cation (+1)', 'Zwitterion (0)', 'Mono-Anion (−1)', 'Di-Anion (−2)'],
    },
    lys: {
      label: 'Lysine (Basic)',
      pks: [2.18, 8.95, 10.53],
      charges: [2, 1, 0, -1],
      pI: (8.95 + 10.53) / 2,
      piFormula: '½(pK₂ + pK_R) = ½(8.95 + 10.53)',
      forms: ['Di-Cation (+2)', 'Mono-Cation (+1)', 'Zwitterion (0)', 'Anion (−1)'],
    },
  };
  const state = { aa: 'gly', pH: 6.0 };

  const presetCtrl = buildPresets(
    controlsEl,
    Object.entries(AMINOS).map(([k, v]) => ({ label: v.label, value: k })),
    state.aa,
    (v) => {
      state.aa = v;
      state.pH = Number(AMINOS[v].pI.toFixed(1));
      sliders.pH.setValue(state.pH);
      draw();
    }
  );

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'pH', label: 'Solution pH', min: 0.5, max: 13.5, step: 0.1, value: state.pH, format: (v) => `pH ${v.toFixed(1)}` },
    ],
    (k, v) => {
      state[k] = v;
      draw();
    }
  );

  const kpis = buildKpis(kpiEl, [
    { key: 'pi', label: 'Isoelectric Point pI' },
    { key: 'dom', label: 'Dominant Species' },
    { key: 'chg', label: 'Net Charge at pH' },
    { key: 'drift', label: 'Electric Field Drift' },
  ]);

  function calcSpecies(aa, pH) {
    // Log-safe fractional distribution to prevent overflow at extreme pH
    const logW = [0];
    for (let i = 0; i < aa.pks.length; i++) {
      logW.push(logW[i] + (pH - aa.pks[i]));
    }
    const maxLog = Math.max(...logW);
    const weights = logW.map((lw) => Math.pow(10, lw - maxLog));
    const sum = weights.reduce((a, b) => a + b, 0) || 1;
    const fracs = weights.map((w) => w / sum);
    let netQ = 0;
    let bestIdx = 0;
    for (let i = 0; i < fracs.length; i++) {
      netQ += fracs[i] * aa.charges[i];
      if (fracs[i] > fracs[bestIdx]) bestIdx = i;
    }
    const eqOH = aa.charges[0] - netQ; // equivalents of OH- added from fully protonated state
    return { fracs, netQ, bestIdx, eqOH };
  }

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 256);
    clearCanvas(ctx, w, h, pal);

    const aa = AMINOS[state.aa];
    const maxEq = aa.pks.length;
    const cur = calcSpecies(aa, state.pH);

    // Left (60%): Titration curve (Equiv OH⁻ on X vs pH on Y)
    const gx = 42;
    const gw = Math.floor(w * 0.56);
    const gy = 34;
    const gh = h - 64;

    ctx.fillStyle = pal.ink;
    ctx.font = `700 12px ${FONT_SANS}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(`Titration Curve: ${aa.label}`, 20, 11);

    roundRectPath(ctx, gx, gy, gw, gh, 9);
    ctx.fillStyle = pal.surface;
    ctx.fill();
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.stroke();

    const toX = (eq) => gx + 10 + (clamp(eq, 0, maxEq) / maxEq) * (gw - 20);
    const toY = (ph) => gy + gh - 8 - (clamp(ph, 0, 14) / 14) * (gh - 16);

    // Horizontal pH grid (0, 7, 14)
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    for (const pv of [0, 7, 14]) {
      const py = toY(pv);
      ctx.beginPath();
      ctx.moveTo(gx, py);
      ctx.lineTo(gx + gw, py);
      ctx.stroke();
      ctx.fillStyle = pal.inkMuted;
      ctx.font = `600 9px ${FONT_MONO}`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${pv}`, gx - 6, py);
    }

    // Horizontal dashed pI line
    const piY = toY(aa.pI);
    ctx.save();
    ctx.setLineDash([4, 3]);
    ctx.strokeStyle = pal.success;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(gx, piY);
    ctx.lineTo(gx + gw, piY);
    ctx.stroke();
    ctx.restore();
    drawPill(ctx, gx + gw - 6, clamp(piY - 22, gy + 4, gy + gh - 22), `pI = ${aa.pI.toFixed(2)}`, pal, 'right', pal.success);

    // Plot smooth titration curve by sweeping pH 0.4 → 13.6
    ctx.save();
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let i = 0; i <= 132; i++) {
      const phVal = 0.4 + (13.2 * i) / 132;
      const eqVal = calcSpecies(aa, phVal).eqOH;
      const px = toX(eqVal);
      const py = toY(phVal);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();

    // Mark pKa buffer midpoints
    aa.pks.forEach((pk, i) => {
      const eqAtPk = calcSpecies(aa, pk).eqOH;
      drawDot(ctx, toX(eqAtPk), toY(pk), 3.4, pal.surface, pal.inkSecondary, 1.5);
    });

    // Current pH dot
    const curX = toX(cur.eqOH);
    const curY = toY(state.pH);
    const atPI = Math.abs(cur.netQ) < 0.08;
    const dotCol = atPI ? pal.success : pal.ink;
    drawDot(ctx, curX, curY, 5.5, dotCol, pal.surface, 2);

    ctx.fillStyle = pal.inkMuted;
    ctx.font = `600 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(`Equivalents of OH⁻ (0 → ${maxEq})`, gx + gw / 2, gy + gh + 7);

    // Right (38%): Species Fraction Bars & Electrophoresis Status
    const rx = gx + gw + 16;
    const rw = Math.max(w - rx - 18, 128);

    ctx.fillStyle = pal.ink;
    ctx.font = `700 12px ${FONT_SANS}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Live Species Distribution', rx, 11);

    roundRectPath(ctx, rx, gy, rw, gh, 9);
    ctx.fillStyle = pal.surface;
    ctx.fill();
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.stroke();

    const stepH = Math.min(36, (gh - 48) / aa.forms.length);
    aa.forms.forEach((form, i) => {
      const fy = gy + 10 + i * stepH;
      const frac = cur.fracs[i];
      const isBest = i === cur.bestIdx;

      ctx.fillStyle = isBest ? pal.ink : pal.inkSecondary;
      ctx.font = `${isBest ? '700' : '500'} 10px ${FONT_MONO}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(form.length > 20 ? form.slice(0, 19) + '…' : form, rx + 9, fy);

      ctx.textAlign = 'right';
      ctx.fillText(`${Math.round(frac * 100)}%`, rx + rw - 9, fy);

      roundRectPath(ctx, rx + 9, fy + 14, rw - 18, 9, 4);
      ctx.fillStyle = pal.surfaceSubtle;
      ctx.fill();
      if (frac > 0.01) {
        roundRectPath(ctx, rx + 9, fy + 14, Math.max(4, (rw - 18) * frac), 9, 4);
        ctx.fillStyle = aa.charges[i] === 0 ? pal.success : isBest ? pal.ink : pal.inkMuted;
        ctx.fill();
      }
    });

    const driftTag = atPI
      ? 'Stationary (Zwitterion)'
      : cur.netQ > 0
      ? '→ Migrates to Cathode (−)'
      : '→ Migrates to Anode (+)';
    drawPill(ctx, rx + rw / 2, gy + gh - 26, driftTag, pal, 'center', atPI ? pal.success : pal.ink);

    // KPIs
    kpis.set('pi', `${aa.pI.toFixed(2)}`, aa.piFormula, 'success');
    kpis.set('dom', aa.forms[cur.bestIdx], `${Math.round(cur.fracs[cur.bestIdx] * 100)}% of molecules`);
    kpis.set('chg', `${cur.netQ > 0.005 ? '+' : ''}${fmt(cur.netQ, 2)}`, atPI ? 'Isoelectric neutrality!' : cur.netQ > 0 ? 'Net Cationic' : 'Net Anionic', atPI ? 'success' : undefined);
    kpis.set('drift', atPI ? 'Zero Drift (pH ≈ pI)' : cur.netQ > 0 ? 'Toward Cathode (−)' : 'Toward Anode (+)', 'Minimum solubility at pI');
  }

  onRegister({
    redraw: draw,
    reset() {
      state.aa = 'gly';
      state.pH = 6.0;
      presetCtrl.setActive('gly');
      sliders.pH.setValue(6.0);
      draw();
    },
  });
  draw();
}

// ============================================================================
// Registry & Public Mount Function
// ============================================================================
const LAB_INITIALIZERS_P2 = {
  'phy-units': initPhyUnitsLab,
  'phy-wep': initPhyWepLab,
  'chem-mole': initChemMoleLab,
  'chem-thermo': initChemThermoLab,
  'chem-periodic': initChemPeriodicLab,
  'chem-pblock': initChemPblockLab,
  'chem-dfblock': initChemDfblockLab,
  'chem-coordination': initChemCoordinationLab,
  'chem-salt': initChemSaltLab,
  'chem-goc': initChemGocLab,
  'chem-hydrocarbons': initChemHydrocarbonsLab,
  'chem-haloalkanes': initChemHaloalkanesLab,
  'chem-alcohols': initChemAlcoholsLab,
  'chem-carbonyls': initChemCarbonylsLab,
  'chem-amines': initChemAminesLab,
  'chem-biomolecules': initChemBiomoleculesLab,
};

export function mountConceptLabPart2(chapterId, containerEl) {
  unmountConceptLabPart2();

  if (!hasConceptLabPart2(chapterId) || !containerEl) {
    return false;
  }

  ensureLabStylesP2();

  const meta = CONCEPT_LAB_META_P2[chapterId];
  const initFn = LAB_INITIALIZERS_P2[chapterId];

  containerEl.innerHTML = '';
  const shell = el('section', 'lab-p2-shell');
  shell.setAttribute('data-lab-chapter', chapterId);

  const head = el('div', 'lab-head');
  const titleWrap = el('div');
  const h2 = el('h2', '', meta.title);
  const p = el('p', '', meta.subtitle);
  titleWrap.append(h2, p);

  const headRight = el('div', 'lab-p2-head-right');
  const formulaPill = el('span', 'lab-formula-pill', meta.formulaHint);
  const resetBtn = el('button', 'lab-reset-btn', 'Reset');
  resetBtn.type = 'button';
  headRight.append(formulaPill, resetBtn);
  head.append(titleWrap, headRight);

  const canvasWrap = el('div', 'lab-canvas-wrap');
  const canvas = el('canvas', 'lab-canvas');
  canvasWrap.appendChild(canvas);

  const controlsEl = el('div');
  controlsEl.style.display = 'flex';
  controlsEl.style.flexDirection = 'column';
  controlsEl.style.gap = '10px';
  const kpiEl = el('div');

  shell.append(head, canvasWrap, controlsEl, kpiEl);
  containerEl.appendChild(shell);

  const session = {
    chapterId,
    rafId: null,
    resizeObserver: null,
    themeObserver: null,
    onResize: null,
    cleanup: null,
    redraw: null,
    reset: null,
  };
  activeSessionP2 = session;

  initFn({
    canvas,
    controlsEl,
    kpiEl,
    session,
    onRegister({ redraw, reset, cleanup }) {
      session.redraw = redraw;
      session.reset = reset;
      session.cleanup = cleanup || null;
    },
  });

  resetBtn.addEventListener('click', () => {
    if (session.reset) session.reset();
  });

  const handleResize = () => {
    if (activeSessionP2 === session && session.redraw) {
      session.redraw();
    }
  };

  if (typeof ResizeObserver === 'function') {
    const ro = new ResizeObserver(handleResize);
    ro.observe(canvasWrap);
    session.resizeObserver = ro;
  } else if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('resize', handleResize);
    session.onResize = handleResize;
  }

  if (typeof MutationObserver === 'function' && typeof document !== 'undefined') {
    const mo = new MutationObserver(handleResize);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    session.themeObserver = mo;
  }

  return true;
}
