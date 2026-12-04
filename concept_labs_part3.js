// ============================================================================
// JEE Sprint '27 — Interactive Monochrome Concept Labs (Part 3: 11 Maths Labs)
// Zero-dependency HTML5 2D Canvas Engine · Apple Monochrome & Titanium Palette
// ============================================================================

export const CONCEPT_LAB_META_P3 = {
  'math-sets': {
    title: '3-Set Venn Diagram & Inclusion-Exclusion Lab',
    subtitle: 'Tune |A|, |B|, |C| and overlaps to inspect exact disjoint region counts, |A∪B∪C|, and De Morgan complements.',
    formulaHint: '|A∪B∪C| = Σ|A| − Σ|A∩B| + |A∩B∩C|  ·  |(A∪B∪C)′| = |A′∩B′∩C′|',
  },
  'math-seq': {
    title: 'AP, GP & AM–GM–HM Inequality Visualizer',
    subtitle: 'Compare the semicircle geometric proof of AM ≥ GM ≥ HM alongside GP partial sum S_n convergence to a/(1 − r).',
    formulaHint: 'AM = (a+b)/2 ≥ GM = √(ab) ≥ HM = 2ab/(a+b)  ·  S_∞ = a/(1 − r)',
  },
  'math-pnc': {
    title: 'Permutations, Combinations & Derangements Lab',
    subtitle: 'Compare ⁿCᵣ, ⁿPᵣ, circular (n − 1)!, and exact Derangements Dₙ as Dₙ/n! converges to 1/e ≈ 0.3679.',
    formulaHint: 'ⁿPᵣ = r! · ⁿCᵣ  ·  Dₙ = n! Σ(−1)ᵏ/k!  ·  Dₙ/n! → 1/e',
  },
  'math-binomial': {
    title: 'Binomial Expansion & Numerically Greatest Term Lab',
    subtitle: 'Inspect every term T_{r+1} = ⁿCᵣ xʳ, pinpoint the Numerically Greatest Term & Middle Term(s), and verify (1 + x)ⁿ.',
    formulaHint: 'T_{r+1} = ⁿCᵣ xʳ  ·  m = (n+1)|x|/(1+|x|)  ·  ΣT = (1+x)ⁿ',
  },
  'math-stats': {
    title: 'Mean, Variance & Shift-Scale (Y = aX + b) Invariance Lab',
    subtitle: 'Transform X into Y = aX + b to see mean shift & scale while standard deviation σ_Y = |a|σ_X stays invariant to shift b.',
    formulaHint: 'Ȳ = aX̄ + b  ·  σ_Y = |a|σ_X  ·  Var(Y) = a² Var(X)',
  },
  'math-trig': {
    title: 'Unit Circle & Inverse Trig Principal Branch Explorer',
    subtitle: 'Sweep θ across [−360°, +360°] to contrast the Unit Circle angle with the principal branch f⁻¹(f(θ)) sawtooth wave.',
    formulaHint: 'sin⁻¹∈[−π/2,π/2]  ·  cos⁻¹∈[0,π]  ·  tan⁻¹∈(−π/2,π/2)',
  },
  'math-lines': {
    title: 'Straight Lines Angle, Foot & Mirror Image Lab',
    subtitle: 'Move point P(x₀, y₀) and line y = mx + c to compute exact Foot M, Mirror Image P′, and perpendicular distance d.',
    formulaHint: 'd = |mx₀ − y₀ + c| / √(1 + m²)  ·  PM = MP′ ⊥ L',
  },
  'math-lcd': {
    title: 'Limits, Discontinuity & Corner Non-Differentiability Explorer',
    subtitle: 'Approach x → a from left & right to inspect open/closed dots, LHL vs RHL arrows, corner tangents, and verdict.',
    formulaHint: 'Continuous: LHL = RHL = f(a)  ·  Differentiable: LHD = RHD',
  },
  'math-indef': {
    title: 'Antiderivative Family F(x) + C & Slope Field Lab',
    subtitle: 'Slide constant C to shift F(x) + C vertically across the tangent slope field f(x) without altering any local slope.',
    formulaHint: '∫ f(x) dx = F(x) + C  ·  d/dx[F(x) + C] = f(x)',
  },
  'math-de': {
    title: 'First-Order ODE Direction Field & RK4 Solution Tracer',
    subtitle: 'Choose a classic JEE differential equation and initial condition (x₀, y₀) to trace the live RK4 integral curve.',
    formulaHint: 'dy/dx = f(x, y)  ·  RK4 Integral Trajectory through (x₀, y₀)',
  },
  'math-3d': {
    title: '3D-Projected Skew Lines & Shortest Distance Lab',
    subtitle: 'Orbit 3D axes to inspect skew lines L₁, L₂, their perpendicular common-normal bridge d, and coplanarity (d = 0).',
    formulaHint: 'd = |(a₂ − a₁)·(b₁ × b₂)| / |b₁ × b₂|  ·  d = 0 ⇒ Coplanar',
  },
};

export function hasConceptLabPart3(chapterId) {
  return Boolean(chapterId && Object.prototype.hasOwnProperty.call(CONCEPT_LAB_META_P3, chapterId));
}

// ----------------------------------------------------------------------------
// Lifecycle Management (zero leaked rAFs, ResizeObservers, MutationObservers)
// ----------------------------------------------------------------------------
let activeSessionP3 = null;

export function unmountConceptLabPart3() {
  if (!activeSessionP3) return;
  const s = activeSessionP3;
  activeSessionP3 = null;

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
      // ignore detached DOM cleanup errors
    }
  }
}

// ----------------------------------------------------------------------------
// Self-Contained Apple Monochrome & Titanium Styles (scoped complements)
// ----------------------------------------------------------------------------
const STYLE_TAG_ID_P3 = 'concept-labs-p3-monochrome-styles';

function ensureLabStylesP3() {
  if (typeof document === 'undefined' || !document.head) return;
  if (document.getElementById(STYLE_TAG_ID_P3)) return;

  const style = document.createElement('style');
  style.id = STYLE_TAG_ID_P3;
  style.textContent = `
.lab-p3-shell {
  display: flex;
  flex-direction: column;
  gap: 12px;
  color: var(--ink, #000000);
}
.lab-p3-head-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.lab-p3-formula {
  font-family: "SF Mono", "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  color: var(--ink-secondary, #66666E);
  background: var(--surface-subtle, #F4F4F6);
  border: 1px solid var(--border, #E6E6E9);
  border-radius: 999px;
  padding: 4px 10px;
  white-space: nowrap;
}
.lab-p3-reset {
  appearance: none;
  border: 1px solid var(--border-strong, #D6D6DC);
  background: var(--surface, #FFFFFF);
  color: var(--ink, #000000);
  font-size: 11.5px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
  cursor: pointer;
  transition: background 0.15s ease;
}
.lab-p3-reset:hover {
  background: var(--surface-hover, #E6E6E9);
}
.lab-p3-preset-btn {
  appearance: none;
  border: 1px solid var(--border-strong, #D6D6DC);
  background: var(--surface-subtle, #F4F4F6);
  color: var(--ink-secondary, #66666E);
  font-size: 11.5px;
  font-weight: 600;
  padding: 5px 10px;
  border-radius: 999px;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}
.lab-p3-preset-btn:hover {
  color: var(--ink, #000000);
  border-color: var(--ink-muted, #9999A1);
}
.lab-p3-preset-btn.is-active {
  background: var(--ink, #000000);
  color: var(--surface, #FFFFFF);
  border-color: var(--ink, #000000);
}
.lab-ctrl {
  background: var(--surface-subtle, #F4F4F6);
  border: 1px solid var(--border, #E6E6E9);
  border-radius: 11px;
  padding: 8px 11px;
}
.lab-p3-range {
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
.lab-p3-range::-webkit-slider-thumb {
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
.lab-p3-range::-moz-range-thumb {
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
@media (max-width: 680px) {
  .lab-p3-formula { white-space: normal; }
}
`;
  document.head.appendChild(style);
}

// ----------------------------------------------------------------------------
// Shared Palette, DPR Retina Canvas, Math & Drawing Primitives
// ----------------------------------------------------------------------------
const FONT_SANS = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", sans-serif';
const FONT_MONO = '"SF Mono", "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';

function getPalette() {
  const root = typeof document !== 'undefined' ? document.documentElement : null;
  const isDark = Boolean(root && root.getAttribute('data-theme') === 'dark');
  const cs = root && typeof getComputedStyle === 'function' ? getComputedStyle(root) : null;
  const read = (name, fallback) => {
    const v = cs ? cs.getPropertyValue(name) : '';
    return v && v.trim() ? v.trim() : fallback;
  };
  return {
    isDark,
    ink: read('--ink', isDark ? '#F4F4F6' : '#000000'),
    inkSecondary: read('--ink-secondary', isDark ? '#9999A1' : '#66666E'),
    inkMuted: read('--ink-muted', isDark ? '#66666E' : '#9999A1'),
    borderStrong: read('--border-strong', isDark ? 'rgba(230,230,233,0.22)' : '#D6D6DC'),
    border: read('--border', isDark ? 'rgba(230,230,233,0.11)' : '#E6E6E9'),
    surface: read('--surface', isDark ? '#141416' : '#FFFFFF'),
    surfaceSubtle: read('--surface-subtle', isDark ? '#1D1D20' : '#F4F4F6'),
    success: read('--success', isDark ? '#32D74B' : '#248A3D'),
    danger: read('--danger', isDark ? '#FF453A' : '#D70015'),
  };
}

function withAlpha(color, alpha) {
  const c = String(color || '').trim();
  const a = Math.max(0, Math.min(1, Number(alpha) || 0));
  if (c.startsWith('#')) {
    let hex = c.slice(1);
    if (hex.length === 3) hex = hex.split('').map((ch) => ch + ch).join('');
    if (hex.length === 6) {
      const r = parseInt(hex.slice(0, 2), 16);
      const g = parseInt(hex.slice(2, 4), 16);
      const b = parseInt(hex.slice(4, 6), 16);
      return `rgba(${r}, ${g}, ${b}, ${a})`;
    }
  }
  const m = c.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);
  if (m) return `rgba(${m[1]}, ${m[2]}, ${m[3]}, ${a})`;
  return c;
}

function setupCanvas(canvas, cssHeight = 270) {
  const parent = canvas.parentElement;
  const rawW = (parent && parent.clientWidth ? parent.clientWidth - 12 : 0) || canvas.clientWidth || 600;
  const cssWidth = Math.max(Math.floor(rawW), 280);
  const dpr = Math.min((typeof window !== 'undefined' && window.devicePixelRatio) || 1, 2);
  const targetW = Math.round(cssWidth * dpr);
  const targetH = Math.round(cssHeight * dpr);

  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }
  if (canvas.style) canvas.style.height = `${cssHeight}px`;

  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w: cssWidth, h: cssHeight, dpr };
}

function clearCanvas(ctx, w, h, pal) {
  ctx.fillStyle = pal.surfaceSubtle;
  ctx.fillRect(0, 0, w, h);
}

function fmt(v, digits = 2) {
  if (!Number.isFinite(v)) return '—';
  const cleaned = Math.abs(v) < 1e-9 ? 0 : v;
  return cleaned.toFixed(digits);
}

function fmtCompact(v) {
  if (!Number.isFinite(v)) return '—';
  const abs = Math.abs(v);
  if (abs === 0) return '0';
  if (abs >= 1e7) return v.toExponential(2);
  if (abs >= 1000) return Math.round(v).toLocaleString('en-US');
  if (Math.abs(v - Math.round(v)) < 1e-6) return String(Math.round(v));
  if (abs >= 100) return v.toFixed(1);
  if (abs >= 10) return v.toFixed(2);
  return v.toFixed(3).replace(/\.?0+$/, '');
}

function drawDot(ctx, x, y, r, fill, stroke = null, strokeW = 1.6) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = strokeW;
    ctx.stroke();
  }
  ctx.restore();
}

function drawArrow(ctx, x1, y1, x2, y2, color, lineW = 1.6, headSize = 7, dash = null) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  if (Math.hypot(dx, dy) < 1e-4) return;
  const ang = Math.atan2(dy, dx);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lineW;
  if (dash) ctx.setLineDash(dash);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - headSize * Math.cos(ang - 0.42), y2 - headSize * Math.sin(ang - 0.42));
  ctx.lineTo(x2 - headSize * Math.cos(ang + 0.42), y2 - headSize * Math.sin(ang + 0.42));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawPill(ctx, x, y, text, pal, align = 'left', accent = null) {
  ctx.save();
  ctx.font = `600 10.5px ${FONT_MONO}`;
  const padX = 7;
  const bh = 19;
  const tw = ctx.measureText(text).width;
  const bw = tw + padX * 2;
  let bx = x;
  if (align === 'right') bx = x - bw;
  else if (align === 'center') bx = x - bw / 2;

  const r = 6;
  ctx.fillStyle = withAlpha(pal.surface, 0.92);
  ctx.strokeStyle = accent ? withAlpha(accent, 0.65) : pal.borderStrong;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(bx + r, y);
  ctx.lineTo(bx + bw - r, y);
  ctx.quadraticCurveTo(bx + bw, y, bx + bw, y + r);
  ctx.lineTo(bx + bw, y + bh - r);
  ctx.quadraticCurveTo(bx + bw, y + bh, bx + bw - r, y + bh);
  ctx.lineTo(bx + r, y + bh);
  ctx.quadraticCurveTo(bx, y + bh, bx, y + bh - r);
  ctx.lineTo(bx, y + r);
  ctx.quadraticCurveTo(bx, y, bx + r, y);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = accent || pal.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, bx + padX, y + bh / 2 + 0.5);
  ctx.restore();
}

function drawAxes2D(ctx, rect, xMin, xMax, yMin, yMax, pal, xStep = 1, yStep = 1) {
  const { x, y, w, h } = rect;
  const sx = (vx) => x + ((vx - xMin) / (xMax - xMin)) * w;
  const sy = (vy) => y + h - ((vy - yMin) / (yMax - yMin)) * h;

  ctx.save();
  // Subtle grid lines
  ctx.strokeStyle = withAlpha(pal.inkMuted, 0.22);
  ctx.lineWidth = 1;
  const gxStart = Math.ceil(xMin / xStep) * xStep;
  for (let gx = gxStart; gx <= xMax + 1e-6; gx += xStep) {
    const px = sx(gx);
    ctx.beginPath();
    ctx.moveTo(px, y);
    ctx.lineTo(px, y + h);
    ctx.stroke();
  }
  const gyStart = Math.ceil(yMin / yStep) * yStep;
  for (let gy = gyStart; gy <= yMax + 1e-6; gy += yStep) {
    const py = sy(gy);
    ctx.beginPath();
    ctx.moveTo(x, py);
    ctx.lineTo(x + w, py);
    ctx.stroke();
  }

  // Main axes
  ctx.strokeStyle = pal.borderStrong;
  ctx.lineWidth = 1.3;
  if (yMin <= 0 && yMax >= 0) {
    const py0 = sy(0);
    ctx.beginPath();
    ctx.moveTo(x, py0);
    ctx.lineTo(x + w, py0);
    ctx.stroke();
  }
  if (xMin <= 0 && xMax >= 0) {
    const px0 = sx(0);
    ctx.beginPath();
    ctx.moveTo(px0, y);
    ctx.lineTo(px0, y + h);
    ctx.stroke();
  }
  ctx.restore();

  return { sx, sy };
}

// ----------------------------------------------------------------------------
// UI Builders (using exact .lab-controls, .lab-ctrl, .lab-kpis, .lab-presets)
// ----------------------------------------------------------------------------
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function buildPresets(parent, presets, activeKey, onSelect) {
  const wrap = el('div', 'lab-presets');
  const map = new Map();
  for (const p of presets) {
    const btn = el('button', 'lab-p3-preset-btn', p.label);
    btn.type = 'button';
    if (p.key === activeKey) btn.classList.add('is-active');
    btn.addEventListener('click', () => {
      for (const [k, b] of map) b.classList.toggle('is-active', k === p.key);
      onSelect(p.key, p);
    });
    map.set(p.key, btn);
    wrap.appendChild(btn);
  }
  parent.appendChild(wrap);
  return {
    setActive(key) {
      for (const [k, b] of map) b.classList.toggle('is-active', k === key);
    },
  };
}

function buildControls(parent, specs, onChange) {
  const grid = el('div', 'lab-controls');
  const api = {};
  for (const sp of specs) {
    const ctrl = el('div', 'lab-ctrl');
    const top = el('div', 'lab-ctrl-top');
    const lbl = el('span', '', sp.label);
    const strong = el('strong', '', sp.format(sp.value));
    top.append(lbl, strong);

    const input = el('input', 'lab-p3-range');
    input.type = 'range';
    input.min = String(sp.min);
    input.max = String(sp.max);
    input.step = String(sp.step);
    input.value = String(sp.value);
    input.setAttribute('aria-label', sp.label);

    input.addEventListener('input', () => {
      const val = parseFloat(input.value);
      strong.textContent = sp.format(val);
      onChange(sp.key, val);
    });

    ctrl.append(top, input);
    grid.appendChild(ctrl);
    api[sp.key] = {
      input,
      strong,
      setValue(v) {
        input.value = String(v);
        strong.textContent = sp.format(v);
      },
      setRange(min, max, val) {
        input.min = String(min);
        input.max = String(max);
        if (val !== undefined) {
          input.value = String(val);
          strong.textContent = sp.format(val);
        }
      },
    };
  }
  parent.appendChild(grid);
  return api;
}

function buildKpis(parent, defs) {
  const wrap = el('div', 'lab-kpis');
  const refs = {};
  for (const d of defs) {
    const card = el('div', 'lab-kpi');
    const lbl = el('span', '', d.label);
    const val = el('strong', '', '—');
    const sub = el('small', '', d.sub || '');
    card.append(lbl, val, sub);
    wrap.appendChild(card);
    refs[d.key] = { val, sub };
  }
  parent.appendChild(wrap);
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
// LAB 1: math-sets — 3-Set Venn Diagram & Inclusion-Exclusion Lab
// ============================================================================
function initSetsLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { nA: 34, nB: 30, nC: 28, nAB: 12, nBC: 10, nCA: 9, nABC: 5 };
  const state = { ...defaults };

  const presets = [
    { key: 'balanced', label: 'Balanced Survey', v: { nA: 34, nB: 30, nC: 28, nAB: 12, nBC: 10, nCA: 9, nABC: 5 } },
    { key: 'disjointBC', label: 'B ∩ C = ∅', v: { nA: 32, nB: 24, nC: 22, nAB: 8, nBC: 0, nCA: 7, nABC: 0 } },
    { key: 'dense', label: 'High Overlap', v: { nA: 42, nB: 40, nC: 38, nAB: 22, nBC: 20, nCA: 19, nABC: 14 } },
    { key: 'infeasible', label: 'Trap: Over-counted', v: { nA: 20, nB: 20, nC: 20, nAB: 14, nBC: 14, nCA: 14, nABC: 2 } },
  ];

  const presetBar = buildPresets(controlsEl, presets, 'balanced', (_k, p) => {
    Object.assign(state, p.v);
    for (const [k, val] of Object.entries(state)) ctrls[k].setValue(val);
    redraw();
  });

  const ctrls = buildControls(
    controlsEl,
    [
      { key: 'nA', label: '|A|', min: 10, max: 50, step: 1, value: state.nA, format: (v) => String(v) },
      { key: 'nB', label: '|B|', min: 10, max: 50, step: 1, value: state.nB, format: (v) => String(v) },
      { key: 'nC', label: '|C|', min: 10, max: 50, step: 1, value: state.nC, format: (v) => String(v) },
      { key: 'nAB', label: '|A ∩ B|', min: 0, max: 30, step: 1, value: state.nAB, format: (v) => String(v) },
      { key: 'nBC', label: '|B ∩ C|', min: 0, max: 30, step: 1, value: state.nBC, format: (v) => String(v) },
      { key: 'nCA', label: '|C ∩ A|', min: 0, max: 30, step: 1, value: state.nCA, format: (v) => String(v) },
      { key: 'nABC', label: '|A ∩ B ∩ C|', min: 0, max: 20, step: 1, value: state.nABC, format: (v) => String(v) },
    ],
    (k, v) => {
      state[k] = Math.round(v);
      presetBar.setActive(null);
      redraw();
    }
  );

  const kpis = buildKpis(kpiEl, [
    { key: 'union', label: '|A ∪ B ∪ C|', sub: 'Inclusion-Exclusion' },
    { key: 'only1', label: 'Exactly One Set', sub: 'A₀ + B₀ + C₀' },
    { key: 'only2', label: 'Exactly Two Sets', sub: 'AB₀ + BC₀ + CA₀' },
    { key: 'demorgan', label: 'De Morgan |(A∪B∪C)′|', sub: '= |A′ ∩ B′ ∩ C′|' },
  ]);

  function redraw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 280);
    clearCanvas(ctx, w, h, pal);

    const { nA, nB, nC, nAB, nBC, nCA, nABC } = state;
    const abOnly = nAB - nABC;
    const bcOnly = nBC - nABC;
    const caOnly = nCA - nABC;
    const aOnly = nA - nAB - nCA + nABC;
    const bOnly = nB - nAB - nBC + nABC;
    const cOnly = nC - nBC - nCA + nABC;
    const union = nA + nB + nC - nAB - nBC - nCA + nABC;
    const U = Math.max(100, Math.ceil((Math.max(union, 0) + 12) / 10) * 10);
    const outside = U - union;
    const valid = abOnly >= 0 && bcOnly >= 0 && caOnly >= 0 && aOnly >= 0 && bOnly >= 0 && cOnly >= 0 && outside >= 0;

    const split = w > 520;
    const vennBox = split ? { x: 14, y: 14, w: w * 0.58 - 20, h: h - 28 } : { x: 14, y: 14, w: w - 28, h: h - 28 };

    // Universe box
    ctx.save();
    ctx.fillStyle = pal.surface;
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(vennBox.x, vennBox.y, vennBox.w, vennBox.h, 10) : ctx.rect(vennBox.x, vennBox.y, vennBox.w, vennBox.h);
    ctx.fill();
    ctx.stroke();

    ctx.font = `700 11px ${FONT_MONO}`;
    ctx.fillStyle = pal.inkSecondary;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(`U (|U| = ${U})`, vennBox.x + 10, vennBox.y + 8);

    // Three circles geometry
    const cx = vennBox.x + vennBox.w * 0.5;
    const cy = vennBox.y + vennBox.h * 0.54;
    const R = Math.min(vennBox.w * 0.25, vennBox.h * 0.30, 68);
    const sep = R * 0.68;

    const cA = { x: cx - sep * 0.86, y: cy - sep * 0.44 };
    const cB = { x: cx + sep * 0.86, y: cy - sep * 0.44 };
    const cC = { x: cx, y: cy + sep * 0.78 };

    // Subtle monochrome layered fills
    const circles = [
      { c: cA, label: 'A', total: nA, dash: [], lw: 2.0, fillA: pal.isDark ? 0.10 : 0.06, lx: cA.x - R * 0.86, ly: cA.y - R * 0.78 },
      { c: cB, label: 'B', total: nB, dash: [5, 3], lw: 1.8, fillA: pal.isDark ? 0.08 : 0.05, lx: cB.x + R * 0.86, ly: cB.y - R * 0.78 },
      { c: cC, label: 'C', total: nC, dash: [2, 3], lw: 1.8, fillA: pal.isDark ? 0.08 : 0.05, lx: cC.x + R * 0.92, ly: cC.y + R * 0.72 },
    ];

    for (const item of circles) {
      ctx.beginPath();
      ctx.arc(item.c.x, item.c.y, R, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha(pal.ink, item.fillA);
      ctx.fill();
    }
    for (const item of circles) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(item.c.x, item.c.y, R, 0, Math.PI * 2);
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = item.lw;
      ctx.setLineDash(item.dash);
      ctx.stroke();
      ctx.restore();

      ctx.font = `700 11.5px ${FONT_MONO}`;
      ctx.fillStyle = pal.ink;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${item.label}(${item.total})`, item.lx, item.ly);
    }

    // Region count labels
    const regions = [
      { x: cA.x - R * 0.42, y: cA.y - R * 0.16, val: aOnly, tag: 'A₀' },
      { x: cB.x + R * 0.42, y: cB.y - R * 0.16, val: bOnly, tag: 'B₀' },
      { x: cC.x, y: cC.y + R * 0.46, val: cOnly, tag: 'C₀' },
      { x: cx, y: cA.y - R * 0.18, val: abOnly, tag: 'AB₀' },
      { x: cx + sep * 0.48, y: cy + sep * 0.24, val: bcOnly, tag: 'BC₀' },
      { x: cx - sep * 0.48, y: cy + sep * 0.24, val: caOnly, tag: 'CA₀' },
      { x: cx, y: cy + sep * 0.02, val: nABC, tag: '∩3', bold: true },
    ];

    for (const reg of regions) {
      const bad = reg.val < 0;
      ctx.font = `${reg.bold ? '800 13px' : '700 11.5px'} ${FONT_MONO}`;
      ctx.fillStyle = bad ? pal.danger : pal.ink;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(reg.val), reg.x, reg.y);
    }

    // Outside complement corner
    ctx.font = `600 10.5px ${FONT_MONO}`;
    ctx.fillStyle = outside < 0 ? pal.danger : pal.inkSecondary;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`Outside = ${outside}`, vennBox.x + 10, vennBox.y + vennBox.h - 8);

    drawPill(
      ctx,
      vennBox.x + vennBox.w - 8,
      vennBox.y + 8,
      valid ? 'Valid Partition ✓' : 'Infeasible (Region < 0)',
      pal,
      'right',
      valid ? pal.success : pal.danger
    );

    // Right breakdown panel
    if (split) {
      const px = vennBox.x + vennBox.w + 14;
      const py = 14;
      const pw = w - px - 14;
      const ph = h - 28;
      ctx.fillStyle = pal.surface;
      ctx.strokeStyle = pal.border;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(px, py, pw, ph, 10) : ctx.rect(px, py, pw, ph);
      ctx.fill();
      ctx.stroke();

      const lines = [
        { k: 'INCLUSION-EXCLUSION', v: '', head: true },
        { k: 'Σ|A| = |A|+|B|+|C|', v: `${nA + nB + nC}` },
        { k: 'Σ|A∩B| (pairwise)', v: `−${nAB + nBC + nCA}` },
        { k: '|A∩B∩C| (triple)', v: `+${nABC}` },
        { k: '|A ∪ B ∪ C|', v: `${union}`, strong: true },
        { k: 'REGION BREAKDOWN', v: '', head: true },
        { k: 'Only 1 set', v: `${aOnly + bOnly + cOnly}` },
        { k: 'Exactly 2 sets', v: `${abOnly + bcOnly + caOnly}` },
        { k: 'At least 2 sets', v: `${abOnly + bcOnly + caOnly + nABC}` },
        { k: '|(A∪B∪C)′| = |A′∩B′∩C′|', v: `${outside}`, strong: true, accent: outside < 0 ? pal.danger : pal.success },
      ];

      let yy = py + 18;
      for (const ln of lines) {
        if (ln.head) {
          ctx.font = `700 9.5px ${FONT_SANS}`;
          ctx.fillStyle = pal.inkMuted;
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(ln.k, px + 12, yy);
          yy += 18;
        } else {
          ctx.font = `${ln.strong ? '700' : '500'} 11px ${FONT_SANS}`;
          ctx.fillStyle = ln.strong ? pal.ink : pal.inkSecondary;
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(ln.k, px + 12, yy);

          ctx.font = `700 11.5px ${FONT_MONO}`;
          ctx.fillStyle = ln.accent || pal.ink;
          ctx.textAlign = 'right';
          ctx.fillText(ln.v, px + pw - 12, yy);
          yy += ln.strong ? 24 : 19;
        }
      }
    }
    ctx.restore();

    const onlyOne = aOnly + bOnly + cOnly;
    const onlyTwo = abOnly + bcOnly + caOnly;
    kpis.set('union', String(union), valid ? `Sum of 7 regions = ${onlyOne + onlyTwo + nABC}` : 'Check overlap bounds', valid ? undefined : 'danger');
    kpis.set('only1', String(onlyOne), `A₀=${aOnly}, B₀=${bOnly}, C₀=${cOnly}`, (aOnly < 0 || bOnly < 0 || cOnly < 0) ? 'danger' : undefined);
    kpis.set('only2', String(onlyTwo), `At least 2 = ${onlyTwo + nABC}`, (abOnly < 0 || bcOnly < 0 || caOnly < 0) ? 'danger' : undefined);
    kpis.set('demorgan', String(outside), `|U| − |A∪B∪C| = ${U} − ${union}`, valid ? 'success' : 'danger');
  }

  onRegister({
    redraw,
    reset() {
      Object.assign(state, defaults);
      for (const [k, v] of Object.entries(state)) ctrls[k].setValue(v);
      presetBar.setActive('balanced');
      redraw();
    },
  });
  redraw();
}

// ============================================================================
// LAB 2: math-seq — AP, GP & AM–GM–HM Inequality Visualizer
// ============================================================================
function initSeqLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { a: 4, b: 16, r: 0.6 };
  const state = { ...defaults };

  const presets = [
    { key: 'classic', label: 'a=4, b=16 (r=0.6)', v: { a: 4, b: 16, r: 0.6 } },
    { key: 'equal', label: 'Equality (a=b=8)', v: { a: 8, b: 8, r: 0.5 } },
    { key: 'skew', label: 'High Skew (1 & 16)', v: { a: 1, b: 16, r: 0.75 } },
    { key: 'div', label: 'Divergent GP (r=1.1)', v: { a: 3, b: 12, r: 1.1 } },
  ];

  const presetBar = buildPresets(controlsEl, presets, 'classic', (_k, p) => {
    Object.assign(state, p.v);
    for (const [k, val] of Object.entries(state)) ctrls[k].setValue(val);
    redraw();
  });

  const ctrls = buildControls(
    controlsEl,
    [
      { key: 'a', label: 'Number a (GP first term)', min: 1, max: 10, step: 0.5, value: state.a, format: (v) => fmt(v, 1) },
      { key: 'b', label: 'Number b', min: 1, max: 20, step: 0.5, value: state.b, format: (v) => fmt(v, 1) },
      { key: 'r', label: 'Common Ratio r', min: 0.2, max: 1.2, step: 0.05, value: state.r, format: (v) => fmt(v, 2) },
    ],
    (k, v) => {
      state[k] = v;
      presetBar.setActive(null);
      redraw();
    }
  );

  const kpis = buildKpis(kpiEl, [
    { key: 'amgmhm', label: 'AM ≥ GM ≥ HM', sub: 'Equality iff a = b' },
    { key: 'ident', label: 'GM² = AM · HM', sub: 'Geometric Mean link' },
    { key: 'sinf', label: 'Infinite GP S_∞', sub: 'a / (1 − r) for |r| < 1' },
    { key: 's10', label: '10th Partial Sum S₁₀', sub: 'GP convergence' },
  ]);

  function redraw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 280);
    clearCanvas(ctx, w, h, pal);

    const { a, b, r } = state;
    const AM = (a + b) / 2;
    const GM = Math.sqrt(a * b);
    const HM = (2 * a * b) / (a + b);
    const isEq = Math.abs(a - b) < 1e-6;
    const converges = Math.abs(r) < 1 - 1e-6;
    const sInf = converges ? a / (1 - r) : Infinity;

    const N = 12;
    const sums = [];
    for (let n = 1; n <= N; n++) {
      const sn = Math.abs(r - 1) < 1e-6 ? a * n : (a * (1 - Math.pow(r, n))) / (1 - r);
      sums.push(sn);
    }

    const leftW = Math.floor(w * 0.49);
    const rightX = leftW + 12;
    const rightW = w - rightX - 12;

    // --- LEFT PANEL: Semicircle Proof of AM ≥ GM ≥ HM ---
    ctx.save();
    ctx.fillStyle = pal.surface;
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(10, 10, leftW - 14, h - 20, 10) : ctx.rect(10, 10, leftW - 14, h - 20);
    ctx.fill();
    ctx.stroke();

    ctx.font = `700 10.5px ${FONT_MONO}`;
    ctx.fillStyle = pal.inkSecondary;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('SEMICIRCLE PROOF: AM ≥ GM ≥ HM', 20, 18);

    const padX = 24;
    const availW = leftW - 14 - padX * 2;
    const Rpx = Math.min(availW / 2, (h - 95) * 0.88);
    const cx = 10 + (leftW - 14) / 2;
    const baseY = h - 54;
    const leftX = cx - Rpx;
    const rightDiamX = cx + Rpx;
    const scale = (2 * Rpx) / (a + b);

    // Semicircle arc
    ctx.beginPath();
    ctx.arc(cx, baseY, Rpx, Math.PI, 0, false);
    ctx.fillStyle = withAlpha(pal.ink, pal.isDark ? 0.05 : 0.03);
    ctx.fill();
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Diameter split into a and b at D
    const dx = leftX + a * scale;
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(leftX, baseY);
    ctx.lineTo(rightDiamX, baseY);
    ctx.stroke();

    // Point P directly above D on semicircle: DP = GM
    const gmPx = GM * scale;
    const px = dx;
    const py = baseY - gmPx;

    // Segment OP = AM (radius)
    ctx.strokeStyle = pal.inkSecondary;
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(cx, baseY);
    ctx.lineTo(px, py);
    ctx.stroke();
    ctx.setLineDash([]);

    // Segment DP = GM (vertical)
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(dx, baseY);
    ctx.lineTo(px, py);
    ctx.stroke();

    // Altitude DQ onto OP: Q is projection of D onto OP; PQ = HM!
    const vx = px - cx;
    const vy = py - baseY;
    const vLen2 = vx * vx + vy * vy || 1;
    const tProj = ((dx - cx) * vx + (baseY - baseY) * vy) / vLen2;
    const qx = cx + tProj * vx;
    const qy = baseY + tProj * vy;

    // Draw DQ subtle dashed and PQ = HM bold accent
    ctx.strokeStyle = pal.inkMuted;
    ctx.lineWidth = 1.2;
    ctx.setLineDash([2, 2]);
    ctx.beginPath();
    ctx.moveTo(dx, baseY);
    ctx.lineTo(qx, qy);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = pal.success;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(qx, qy);
    ctx.stroke();

    // Right angle tick at D
    const sq = 7;
    const sqDir = dx >= cx ? -1 : 1;
    ctx.strokeStyle = pal.inkSecondary;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(dx + sqDir * sq, baseY);
    ctx.lineTo(dx + sqDir * sq, baseY - sq);
    ctx.lineTo(dx, baseY - sq);
    ctx.stroke();

    drawDot(ctx, cx, baseY, 3.2, pal.surface, pal.ink, 1.5);
    drawDot(ctx, dx, baseY, 3.5, pal.ink);
    drawDot(ctx, px, py, 4, pal.ink, pal.surface, 1.5);
    drawDot(ctx, qx, qy, 3.2, pal.success, pal.surface, 1.2);

    // Diameter segment labels a and b
    ctx.font = `600 10.5px ${FONT_MONO}`;
    ctx.fillStyle = pal.inkSecondary;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(`a=${fmt(a, 1)}`, (leftX + dx) / 2, baseY + 8);
    ctx.fillText(`b=${fmt(b, 1)}`, (dx + rightDiamX) / 2, baseY + 8);

    // Legend row at bottom of left panel
    ctx.font = `600 10px ${FONT_MONO}`;
    ctx.fillStyle = pal.ink;
    ctx.textAlign = 'left';
    ctx.fillText(`AM(OP)=${fmt(AM, 2)}  GM(DP)=${fmt(GM, 2)}  HM(PQ)=${fmt(HM, 2)}`, 18, h - 24);
    if (isEq) {
      drawPill(ctx, leftW - 12, 36, 'a = b ⇒ AM=GM=HM', pal, 'right', pal.success);
    }
    ctx.restore();

    // --- RIGHT PANEL: GP Partial Sum S_n Convergence ---
    ctx.save();
    ctx.fillStyle = pal.surface;
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(rightX, 10, rightW, h - 20, 10) : ctx.rect(rightX, 10, rightW, h - 20);
    ctx.fill();
    ctx.stroke();

    ctx.font = `700 10.5px ${FONT_MONO}`;
    ctx.fillStyle = pal.inkSecondary;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('GP PARTIAL SUMS S_n = a(1−rⁿ)/(1−r)', rightX + 12, 18);

    const plot = { x: rightX + 38, y: 46, w: rightW - 52, h: h - 92 };
    const maxVal = converges ? Math.max(sInf * 1.15, sums[N - 1] * 1.1) : Math.max(sums[N - 1] * 1.1, a * 2);
    const { sx, sy } = drawAxes2D(ctx, plot, 0.5, N + 0.5, 0, maxVal, pal, 2, maxVal / 4);

    // Asymptote S_∞ if convergent
    if (converges) {
      const yInf = sy(sInf);
      ctx.save();
      ctx.strokeStyle = pal.success;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(plot.x, yInf);
      ctx.lineTo(plot.x + plot.w, yInf);
      ctx.stroke();
      ctx.restore();
      drawPill(ctx, plot.x + plot.w, Math.max(plot.y - 2, yInf - 22), `S_∞ = ${fmt(sInf, 2)}`, pal, 'right', pal.success);
    } else {
      drawPill(ctx, plot.x + plot.w, plot.y, 'Diverges (r ≥ 1)', pal, 'right', pal.danger);
    }

    // Bars + polyline for S_n
    const barW = Math.max(5, (plot.w / N) * 0.42);
    ctx.beginPath();
    for (let i = 0; i < N; i++) {
      const bx = sx(i + 1);
      const by = sy(sums[i]);
      ctx.fillStyle = withAlpha(pal.ink, pal.isDark ? 0.22 : 0.14);
      ctx.fillRect(bx - barW / 2, by, barW, sy(0) - by);
      if (i === 0) ctx.moveTo(bx, by);
      else ctx.lineTo(bx, by);
    }
    ctx.strokeStyle = converges ? pal.ink : pal.danger;
    ctx.lineWidth = 2;
    ctx.stroke();

    for (let i = 0; i < N; i++) {
      drawDot(ctx, sx(i + 1), sy(sums[i]), 3, converges ? pal.ink : pal.danger, pal.surface, 1.2);
    }

    // Axis ticks
    ctx.font = `500 10px ${FONT_MONO}`;
    ctx.fillStyle = pal.inkMuted;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (const tick of [1, 4, 8, 12]) {
      ctx.fillText(`n=${tick}`, sx(tick), plot.y + plot.h + 6);
    }
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText('0', plot.x - 6, sy(0));
    ctx.fillText(fmtCompact(maxVal), plot.x - 6, plot.y + 4);
    ctx.restore();

    kpis.set('amgmhm', `${fmt(AM, 2)} ≥ ${fmt(GM, 2)} ≥ ${fmt(HM, 2)}`, isEq ? 'Equality holds (a = b)' : `AM − GM = ${fmt(AM - GM, 2)}`, isEq ? 'success' : undefined);
    kpis.set('ident', `${fmt(GM * GM, 2)} = ${fmt(AM * HM, 2)}`, 'Exact identity verified ✓', 'success');
    kpis.set('sinf', converges ? fmt(sInf, 2) : '∞ (Diverges)', converges ? `|r| = ${fmt(r, 2)} < 1` : 'Requires |r| < 1', converges ? 'success' : 'danger');
    kpis.set('s10', fmt(sums[9], 2), converges ? `${fmt((sums[9] / sInf) * 100, 1)}% of S_∞` : `Growing exponentially`);
  }

  onRegister({
    redraw,
    reset() {
      Object.assign(state, defaults);
      for (const [k, v] of Object.entries(state)) ctrls[k].setValue(v);
      presetBar.setActive('classic');
      redraw();
    },
  });
  redraw();
}

// ============================================================================
// LAB 3: math-pnc — Permutations, Combinations & Derangements Lab
// ============================================================================
function initPncLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { n: 6, r: 3 };
  const state = { ...defaults };

  const fact = [1];
  for (let i = 1; i <= 12; i++) fact[i] = fact[i - 1] * i;
  const derange = [1, 0];
  for (let i = 2; i <= 12; i++) derange[i] = (i - 1) * (derange[i - 1] + derange[i - 2]);

  const presets = [
    { key: 'n4', label: 'n=4, r=2 (D₄=9)', v: { n: 4, r: 2 } },
    { key: 'n5', label: 'n=5, r=2 (D₅=44)', v: { n: 5, r: 2 } },
    { key: 'n6', label: 'n=6, r=3 (Peak ⁿCᵣ)', v: { n: 6, r: 3 } },
    { key: 'n10', label: 'n=10, r=5 (Large n)', v: { n: 10, r: 5 } },
  ];

  const presetBar = buildPresets(controlsEl, presets, 'n6', (_k, p) => {
    state.n = p.v.n;
    state.r = p.v.r;
    ctrls.n.setValue(state.n);
    ctrls.r.setRange(0, state.n, state.r);
    redraw();
  });

  const ctrls = buildControls(
    controlsEl,
    [
      { key: 'n', label: 'Total Objects n', min: 2, max: 10, step: 1, value: state.n, format: (v) => String(Math.round(v)) },
      { key: 'r', label: 'Selection Size r', min: 0, max: state.n, step: 1, value: state.r, format: (v) => String(Math.round(v)) },
    ],
    (k, v) => {
      if (k === 'n') {
        state.n = Math.round(v);
        if (state.r > state.n) state.r = state.n;
        ctrls.r.setRange(0, state.n, state.r);
      } else {
        state.r = Math.min(state.n, Math.max(0, Math.round(v)));
      }
      presetBar.setActive(null);
      redraw();
    }
  );

  const kpis = buildKpis(kpiEl, [
    { key: 'ncr', label: 'ⁿCᵣ (Combinations)', sub: 'Unordered subsets' },
    { key: 'npr', label: 'ⁿPᵣ (Permutations)', sub: '= r! × ⁿCᵣ' },
    { key: 'circ', label: 'Circular (n − 1)!', sub: 'Ring arrangements' },
    { key: 'dn', label: 'Derangements Dₙ', sub: 'Dₙ / n! → 1/e' },
  ]);

  function redraw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 280);
    clearCanvas(ctx, w, h, pal);

    const { n, r } = state;
    const nCr = Math.round(fact[n] / (fact[r] * fact[n - r]));
    const nPr = Math.round(fact[n] / fact[n - r]);
    const circ = fact[n - 1];
    const dn = derange[n];
    const nFact = fact[n];
    const pDerange = dn / nFact;
    const invE = 1 / Math.E;

    const split = w > 500;
    const leftW = split ? Math.floor(w * 0.53) : w - 20;
    const rightX = leftW + 18;
    const rightW = w - rightX - 10;

    // --- LEFT PANEL: Log-scale Bar Comparison ---
    ctx.save();
    ctx.fillStyle = pal.surface;
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(10, 10, leftW, h - 20, 10) : ctx.rect(10, 10, leftW, h - 20);
    ctx.fill();
    ctx.stroke();

    ctx.font = `700 10.5px ${FONT_MONO}`;
    ctx.fillStyle = pal.inkSecondary;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(`COUNT COMPARISON (n=${n}, r=${r} · log₁₀ scale)`, 20, 18);

    const bars = [
      { label: `${n}C${r}`, val: nCr, shade: 0.45 },
      { label: `${n}P${r}`, val: nPr, shade: 0.72 },
      { label: `(${n}-1)!`, val: circ, shade: 0.30 },
      { label: `D_${n}`, val: dn, shade: 1.0, accent: true },
      { label: `${n}!`, val: nFact, shade: 0.18 },
    ];

    const maxLog = Math.max(1.2, Math.log10(nFact + 1));
    const plot = { x: 24, y: 48, w: leftW - 36, h: h - 98 };
    const slotW = plot.w / bars.length;
    const bw = Math.min(40, slotW * 0.56);

    // Baseline
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(plot.x, plot.y + plot.h);
    ctx.lineTo(plot.x + plot.w, plot.y + plot.h);
    ctx.stroke();

    bars.forEach((b, idx) => {
      const bx = plot.x + idx * slotW + (slotW - bw) / 2;
      const frac = b.val <= 0 ? 0.03 : Math.log10(b.val + 1) / maxLog;
      const bh = Math.max(4, frac * plot.h);
      const by = plot.y + plot.h - bh;

      ctx.fillStyle = b.accent ? pal.ink : withAlpha(pal.ink, b.shade);
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(bx, by, bw, bh, [5, 5, 0, 0]) : ctx.rect(bx, by, bw, bh);
      ctx.fill();

      ctx.font = `700 10px ${FONT_MONO}`;
      ctx.fillStyle = pal.ink;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText(fmtCompact(b.val), bx + bw / 2, by - 4);

      ctx.font = `600 10.5px ${FONT_MONO}`;
      ctx.fillStyle = b.accent ? pal.ink : pal.inkSecondary;
      ctx.textBaseline = 'top';
      ctx.fillText(b.label, bx + bw / 2, plot.y + plot.h + 7);
    });
    ctx.restore();

    // --- RIGHT PANEL: D_k / k! -> 1/e Convergence ---
    if (split) {
      ctx.save();
      ctx.fillStyle = pal.surface;
      ctx.strokeStyle = pal.border;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(rightX, 10, rightW, h - 20, 10) : ctx.rect(rightX, 10, rightW, h - 20);
      ctx.fill();
      ctx.stroke();

      ctx.font = `700 10.5px ${FONT_MONO}`;
      ctx.fillStyle = pal.inkSecondary;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText('DERANGEMENT PROBABILITY Dₖ / k!', rightX + 12, 18);

      const rp = { x: rightX + 38, y: 46, w: rightW - 50, h: h - 94 };
      const { sx, sy } = drawAxes2D(ctx, rp, 1, 10, 0, 0.56, pal, 1, 0.14);

      // 1/e horizontal reference
      const ye = sy(invE);
      ctx.save();
      ctx.strokeStyle = pal.success;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([5, 3]);
      ctx.beginPath();
      ctx.moveTo(rp.x, ye);
      ctx.lineTo(rp.x + rp.w, ye);
      ctx.stroke();
      ctx.restore();
      drawPill(ctx, rp.x + rp.w, ye - 22, '1/e ≈ 0.3679', pal, 'right', pal.success);

      // Curve across k = 1..10
      ctx.beginPath();
      for (let k = 1; k <= 10; k++) {
        const px = sx(k);
        const py = sy(derange[k] / fact[k]);
        if (k === 1) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 1.8;
      ctx.stroke();

      for (let k = 1; k <= 10; k++) {
        const active = k === n;
        drawDot(ctx, sx(k), sy(derange[k] / fact[k]), active ? 5.2 : 3, active ? pal.ink : pal.surface, pal.ink, active ? 2 : 1.5);
      }

      // Axis ticks
      ctx.font = `500 9.5px ${FONT_MONO}`;
      ctx.fillStyle = pal.inkMuted;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      for (const tk of [1, 3, 5, 7, 10]) ctx.fillText(String(tk), sx(tk), rp.y + rp.h + 6);
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText('0.0', rp.x - 5, sy(0));
      ctx.fillText('0.5', rp.x - 5, sy(0.5));
      ctx.restore();
    }

    kpis.set('ncr', fmtCompact(nCr), `${n}! / (${r}!·${n - r}!)`);
    kpis.set('npr', fmtCompact(nPr), `${fmtCompact(fact[r])} × ${fmtCompact(nCr)}`);
    kpis.set('circ', fmtCompact(circ), `Necklace = ${n > 2 ? fmtCompact(circ / 2) : circ}`);
    kpis.set('dn', fmtCompact(dn), `Dₙ/n! = ${fmt(pDerange, 4)} (err ${fmt(Math.abs(pDerange - invE), 4)})`, Math.abs(pDerange - invE) < 0.01 ? 'success' : undefined);
  }

  onRegister({
    redraw,
    reset() {
      state.n = defaults.n;
      state.r = defaults.r;
      ctrls.n.setValue(state.n);
      ctrls.r.setRange(0, state.n, state.r);
      presetBar.setActive('n6');
      redraw();
    },
  });
  redraw();
}

// ============================================================================
// LAB 4: math-binomial — Binomial Expansion & Numerically Greatest Term Lab
// ============================================================================
function initBinomialLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { n: 10, x: 0.8 };
  const state = { ...defaults };

  const presets = [
    { key: 'sym', label: 'Symmetric (x=1, n=10)', v: { n: 10, x: 1.0 } },
    { key: 'tie', label: 'Equal Twin NGT (n=9, x=1)', v: { n: 9, x: 1.0 } },
    { key: 'skewR', label: 'Right Skew (x=1.8, n=8)', v: { n: 8, x: 1.8 } },
    { key: 'smallX', label: 'Small x (x=0.35, n=12)', v: { n: 12, x: 0.35 } },
  ];

  const presetBar = buildPresets(controlsEl, presets, null, (_k, p) => {
    Object.assign(state, p.v);
    ctrls.n.setValue(state.n);
    ctrls.x.setValue(state.x);
    redraw();
  });

  const ctrls = buildControls(
    controlsEl,
    [
      { key: 'n', label: 'Exponent n', min: 3, max: 18, step: 1, value: state.n, format: (v) => String(Math.round(v)) },
      { key: 'x', label: 'Value x in (1 + x)ⁿ', min: 0.2, max: 2.5, step: 0.05, value: state.x, format: (v) => fmt(v, 2) },
    ],
    (k, v) => {
      state[k] = k === 'n' ? Math.round(v) : v;
      presetBar.setActive(null);
      redraw();
    }
  );

  const kpis = buildKpis(kpiEl, [
    { key: 'ngt', label: 'Numerically Greatest Term', sub: 'Peak bar T_{r+1}' },
    { key: 'mval', label: 'm = (n+1)|x| / (1+|x|)', sub: 'Integer ⇒ twin NGTs' },
    { key: 'mid', label: 'Middle Term(s)', sub: 'Even: 1 · Odd: 2' },
    { key: 'sum', label: 'Sum Σ T_{r+1} = (1+x)ⁿ', sub: 'Exact expansion check' },
  ]);

  function nCrVal(n, r) {
    let res = 1;
    const k = Math.min(r, n - r);
    for (let i = 1; i <= k; i++) res = (res * (n - k + i)) / i;
    return res;
  }

  function redraw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 280);
    clearCanvas(ctx, w, h, pal);

    const { n, x } = state;
    const terms = [];
    let sumT = 0;
    let maxT = 0;
    for (let r = 0; r <= n; r++) {
      const val = nCrVal(n, r) * Math.pow(x, r);
      terms.push(val);
      sumT += val;
      if (val > maxT) maxT = val;
    }
    const exactPow = Math.pow(1 + x, n);

    const m = ((n + 1) * Math.abs(x)) / (1 + Math.abs(x));
    const isIntM = Math.abs(m - Math.round(m)) < 1e-6;
    const ngtIndices = isIntM
      ? [Math.max(0, Math.round(m) - 1), Math.min(n, Math.round(m))]
      : [Math.min(n, Math.max(0, Math.floor(m)))];
    const midIndices = n % 2 === 0 ? [n / 2] : [(n - 1) / 2, (n + 1) / 2];

    ctx.save();
    ctx.fillStyle = pal.surface;
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(10, 10, w - 20, h - 20, 10) : ctx.rect(10, 10, w - 20, h - 20);
    ctx.fill();
    ctx.stroke();

    const plot = { x: 46, y: 48, w: w - 68, h: h - 98 };
    const slotW = plot.w / (n + 1);
    const barW = Math.max(6, Math.min(34, slotW * 0.68));
    const yScale = maxT > 0 ? (plot.h - 14) / maxT : 1;

    // Horizontal reference gridlines
    ctx.strokeStyle = withAlpha(pal.inkMuted, 0.22);
    ctx.lineWidth = 1;
    for (let g = 0; g <= 4; g++) {
      const gy = plot.y + plot.h - (g / 4) * (plot.h - 14);
      ctx.beginPath();
      ctx.moveTo(plot.x, gy);
      ctx.lineTo(plot.x + plot.w, gy);
      ctx.stroke();
    }

    // Envelope polyline
    ctx.beginPath();
    for (let r = 0; r <= n; r++) {
      const cx = plot.x + (r + 0.5) * slotW;
      const cy = plot.y + plot.h - terms[r] * yScale;
      if (r === 0) ctx.moveTo(cx, cy);
      else ctx.lineTo(cx, cy);
    }
    ctx.strokeStyle = withAlpha(pal.inkSecondary, 0.55);
    ctx.lineWidth = 1.4;
    ctx.setLineDash([4, 3]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw bars
    for (let r = 0; r <= n; r++) {
      const cx = plot.x + (r + 0.5) * slotW;
      const bh = Math.max(2, terms[r] * yScale);
      const bx = cx - barW / 2;
      const by = plot.y + plot.h - bh;
      const isNgt = ngtIndices.includes(r);
      const isMid = midIndices.includes(r);

      ctx.fillStyle = isNgt ? pal.ink : isMid ? withAlpha(pal.ink, 0.34) : withAlpha(pal.ink, pal.isDark ? 0.20 : 0.14);
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(bx, by, barW, bh, [4, 4, 0, 0]) : ctx.rect(bx, by, barW, bh);
      ctx.fill();

      if (isMid && !isNgt) {
        ctx.save();
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 1.3;
        ctx.setLineDash([3, 2]);
        ctx.stroke();
        ctx.restore();
      }

      if (isNgt) {
        drawDot(ctx, cx, by - 5, 3, pal.success);
      }

      // Term index label (avoid crowding when n > 12)
      if (n <= 12 || r % 2 === 0 || isNgt || r === n) {
        ctx.font = `${isNgt ? '700' : '500'} 9.5px ${FONT_MONO}`;
        ctx.fillStyle = isNgt ? pal.ink : pal.inkMuted;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(`T${r + 1}`, cx, plot.y + plot.h + 6);
      }
    }

    // Y-axis baseline & peak label
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(plot.x, plot.y + plot.h);
    ctx.lineTo(plot.x + plot.w, plot.y + plot.h);
    ctx.stroke();

    ctx.font = `500 9.5px ${FONT_MONO}`;
    ctx.fillStyle = pal.inkMuted;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText('0', plot.x - 6, plot.y + plot.h);
    ctx.fillText(fmtCompact(maxT), plot.x - 6, plot.y + 14);

    // Header tags
    const ngtLabel = ngtIndices.map((r) => `T${r + 1}`).join(' = ');
    drawPill(ctx, 20, 18, `NGT: ${ngtLabel} (${fmtCompact(maxT)})`, pal, 'left', pal.success);
    drawPill(ctx, w - 20, 18, `ΣT = ${fmtCompact(exactPow)} ✓`, pal, 'right');

    // Compact legend
    ctx.font = `600 10px ${FONT_MONO}`;
    ctx.fillStyle = pal.inkSecondary;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`Solid: NGT (${ngtLabel})   ·   Dashed border: Middle Term (${midIndices.map((r) => `T${r + 1}`).join(', ')})`, 20, h - 14);
    ctx.restore();

    kpis.set('ngt', `${ngtLabel} = ${fmtCompact(maxT)}`, isIntM ? 'Twin equal peak terms!' : `At r = ${ngtIndices[0]}`, 'success');
    kpis.set('mval', fmt(m, 3), isIntM ? 'Exact integer ⇒ T_m = T_{m+1}' : `⌊m⌋ + 1 = ${Math.floor(m) + 1}`);
    kpis.set('mid', midIndices.map((r) => `T${r + 1}`).join(' & '), `Val: ${fmtCompact(terms[midIndices[0]])}`);
    kpis.set('sum', fmtCompact(sumT), `(1+${fmt(x, 2)})^${n} = ${fmtCompact(exactPow)}`, 'success');
  }

  onRegister({
    redraw,
    reset() {
      Object.assign(state, defaults);
      ctrls.n.setValue(state.n);
      ctrls.x.setValue(state.x);
      presetBar.setActive(null);
      redraw();
    },
  });
  redraw();
}

// ============================================================================
// LAB 5: math-stats — Mean, Variance & Shift-Scale (Y = aX + b) Invariance Lab
// ============================================================================
function initStatsLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const baseX = [2, 4, 5, 6, 7, 8, 10]; // Exact mean = 6, Exact Var = 6, σ = √6 ≈ 2.4495
  const defaults = { a: 1.5, b: 4.0 };
  const state = { ...defaults };

  const presets = [
    { key: 'both', label: 'Scale & Shift (1.5X + 4)', v: { a: 1.5, b: 4.0 } },
    { key: 'shift', label: 'Pure Shift (a=1, b=+6)', v: { a: 1.0, b: 6.0 } },
    { key: 'stretch', label: 'Double Spread (a=2, b=0)', v: { a: 2.0, b: 0.0 } },
    { key: 'shrink', label: 'Compress (a=0.5, b=−4)', v: { a: 0.5, b: -4.0 } },
  ];

  const presetBar = buildPresets(controlsEl, presets, 'both', (_k, p) => {
    Object.assign(state, p.v);
    ctrls.a.setValue(state.a);
    ctrls.b.setValue(state.b);
    redraw();
  });

  const ctrls = buildControls(
    controlsEl,
    [
      { key: 'a', label: 'Scale Factor a', min: 0.5, max: 2.5, step: 0.1, value: state.a, format: (v) => fmt(v, 1) },
      { key: 'b', label: 'Shift Constant b', min: -10, max: 10, step: 0.5, value: state.b, format: (v) => (v >= 0 ? `+${fmt(v, 1)}` : fmt(v, 1)) },
    ],
    (k, v) => {
      state[k] = v;
      presetBar.setActive(null);
      redraw();
    }
  );

  const kpis = buildKpis(kpiEl, [
    { key: 'mean', label: 'Mean X̄ → Ȳ', sub: 'Ȳ = aX̄ + b' },
    { key: 'sd', label: 'Std Dev σ_X → σ_Y', sub: 'σ_Y = |a|σ_X (indep. of b)' },
    { key: 'var', label: 'Variance Var(Y)', sub: '= a² Var(X)' },
    { key: 'shift', label: 'Shift b Invariance', sub: 'Origin shift Δσ = 0' },
  ]);

  function redraw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 280);
    clearCanvas(ctx, w, h, pal);

    const { a, b } = state;
    const meanX = 6.0;
    const varX = 6.0;
    const sdX = Math.sqrt(varX);
    const arrY = baseX.map((v) => a * v + b);
    const meanY = a * meanX + b;
    const varY = a * a * varX;
    const sdY = Math.abs(a) * sdX;

    const allVals = [...baseX, ...arrY, meanX - sdX, meanX + sdX, meanY - sdY, meanY + sdY];
    const minV = Math.min(-10, Math.floor(Math.min(...allVals) / 5) * 5 - 3);
    const maxV = Math.max(25, Math.ceil(Math.max(...allVals) / 5) * 5 + 3);

    ctx.save();
    ctx.fillStyle = pal.surface;
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(10, 10, w - 20, h - 20, 10) : ctx.rect(10, 10, w - 20, h - 20);
    ctx.fill();
    ctx.stroke();

    const padL = 32;
    const padR = 26;
    const sx = (v) => padL + ((v - minV) / (maxV - minV)) * (w - padL - padR);
    const yTop = 108;
    const yBot = 204;

    // Subtle vertical grid lines every 5 units
    ctx.strokeStyle = withAlpha(pal.inkMuted, 0.22);
    ctx.lineWidth = 1;
    const step = maxV - minV > 40 ? 10 : 5;
    for (let g = Math.ceil(minV / step) * step; g <= maxV; g += step) {
      const px = sx(g);
      ctx.beginPath();
      ctx.moveTo(px, 44);
      ctx.lineTo(px, h - 38);
      ctx.stroke();

      ctx.font = `500 9.5px ${FONT_MONO}`;
      ctx.fillStyle = pal.inkMuted;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(String(g), px, h - 34);
    }

    // Connecting mapping guides X_i -> Y_i
    ctx.strokeStyle = withAlpha(pal.inkMuted, 0.30);
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 3]);
    for (let i = 0; i < baseX.length; i++) {
      ctx.beginPath();
      ctx.moveTo(sx(baseX[i]), yTop + 6);
      ctx.lineTo(sx(arrY[i]), yBot - 6);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // --- ORIGINAL DATASET X (Dashed) ---
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(padL, yTop);
    ctx.lineTo(w - padR, yTop);
    ctx.stroke();

    // Bell envelope for X (dashed)
    ctx.save();
    ctx.strokeStyle = pal.inkSecondary;
    ctx.lineWidth = 1.6;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    for (let px = padL; px <= w - padR; px += 2) {
      const vx = minV + ((px - padL) / (w - padL - padR)) * (maxV - minV);
      const z = (vx - meanX) / sdX;
      const gy = yTop - 42 * Math.exp(-0.5 * z * z);
      if (px === padL) ctx.moveTo(px, gy);
      else ctx.lineTo(px, gy);
    }
    ctx.stroke();
    ctx.restore();

    // ±1σ_X bracket
    const xL = sx(meanX - sdX);
    const xR = sx(meanX + sdX);
    ctx.strokeStyle = pal.inkSecondary;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(xL, yTop - 48);
    ctx.lineTo(xR, yTop - 48);
    ctx.moveTo(xL, yTop - 52);
    ctx.lineTo(xL, yTop - 44);
    ctx.moveTo(xR, yTop - 52);
    ctx.lineTo(xR, yTop - 44);
    ctx.stroke();

    ctx.font = `600 10px ${FONT_MONO}`;
    ctx.fillStyle = pal.inkSecondary;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`X̄=${fmt(meanX, 1)}  (±σ_X=${fmt(sdX, 2)})`, sx(meanX), yTop - 52);

    // X mean stem & dots
    ctx.strokeStyle = pal.inkSecondary;
    ctx.setLineDash([3, 2]);
    ctx.beginPath();
    ctx.moveTo(sx(meanX), yTop);
    ctx.lineTo(sx(meanX), yTop - 42);
    ctx.stroke();
    ctx.setLineDash([]);
    for (const v of baseX) drawDot(ctx, sx(v), yTop, 4, pal.surface, pal.inkSecondary, 1.8);

    // --- TRANSFORMED DATASET Y = aX + b (Solid) ---
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(padL, yBot);
    ctx.lineTo(w - padR, yBot);
    ctx.stroke();

    // Shaded ±1σ_Y band
    const yL = sx(meanY - sdY);
    const yR = sx(meanY + sdY);
    ctx.fillStyle = withAlpha(pal.ink, pal.isDark ? 0.10 : 0.06);
    ctx.fillRect(yL, yBot - 44, yR - yL, 44);

    // Solid bell envelope for Y
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let px = padL; px <= w - padR; px += 2) {
      const vy = minV + ((px - padL) / (w - padL - padR)) * (maxV - minV);
      const z = (vy - meanY) / sdY;
      const gy = yBot - 42 * Math.exp(-0.5 * z * z);
      if (px === padL) ctx.moveTo(px, gy);
      else ctx.lineTo(px, gy);
    }
    ctx.stroke();

    // ±1σ_Y bracket
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(yL, yBot - 48);
    ctx.lineTo(yR, yBot - 48);
    ctx.moveTo(yL, yBot - 52);
    ctx.lineTo(yL, yBot - 44);
    ctx.moveTo(yR, yBot - 52);
    ctx.lineTo(yR, yBot - 44);
    ctx.stroke();

    ctx.font = `700 10.5px ${FONT_MONO}`;
    ctx.fillStyle = pal.ink;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`Ȳ=${fmt(meanY, 1)}  (±σ_Y=${fmt(sdY, 2)})`, sx(meanY), yBot - 52);

    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(sx(meanY), yBot);
    ctx.lineTo(sx(meanY), yBot - 42);
    ctx.stroke();

    for (const v of arrY) drawDot(ctx, sx(v), yBot, 4.3, pal.ink, pal.surface, 1.3);

    // Top pills
    const bSign = b >= 0 ? `+ ${fmt(b, 1)}` : `− ${fmt(Math.abs(b), 1)}`;
    drawPill(ctx, 20, 18, `Y = ${fmt(a, 1)}X ${bSign}`, pal, 'left');
    const pureShift = Math.abs(a - 1) < 1e-6;
    drawPill(
      ctx,
      w - 20,
      18,
      pureShift ? 'a = 1 ⇒ σ_Y = σ_X (Shift Invariant!)' : `σ_Y / σ_X = |a| = ${fmt(Math.abs(a), 1)}`,
      pal,
      'right',
      pureShift ? pal.success : null
    );
    ctx.restore();

    kpis.set('mean', `${fmt(meanX, 1)} → ${fmt(meanY, 2)}`, `${fmt(a, 1)}(6) ${bSign}`);
    kpis.set('sd', `${fmt(sdX, 2)} → ${fmt(sdY, 2)}`, `Scaled by |a| = ${fmt(Math.abs(a), 1)}`, pureShift ? 'success' : undefined);
    kpis.set('var', fmt(varY, 2), `a²·6 = ${fmt(a * a, 2)} × 6`);
    kpis.set('shift', 'Δσ from b = 0', pureShift ? 'Pure translation preserves spread' : 'Only scale a changes σ', 'success');
  }

  onRegister({
    redraw,
    reset() {
      Object.assign(state, defaults);
      ctrls.a.setValue(state.a);
      ctrls.b.setValue(state.b);
      presetBar.setActive('both');
      redraw();
    },
  });
  redraw();
}

// ============================================================================
// LAB 6: math-trig — Unit Circle & Inverse Trig Principal Branch Explorer
// ============================================================================
function initTrigLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { fn: 'sin', deg: 150 };
  const state = { ...defaults };

  const fnModes = [
    { key: 'sin', label: 'sin⁻¹(sin θ)' },
    { key: 'cos', label: 'cos⁻¹(cos θ)' },
    { key: 'tan', label: 'tan⁻¹(tan θ)' },
  ];

  const modeBar = buildPresets(controlsEl, fnModes, state.fn, (k) => {
    state.fn = k;
    redraw();
  });

  const anglePresets = [
    { key: 'a150', label: 'θ = 150° (JEE Trap)', deg: 150 },
    { key: 'a240', label: 'θ = 240°', deg: 240 },
    { key: 'am120', label: 'θ = −120°', deg: -120 },
    { key: 'a45', label: 'θ = 45° (Principal)', deg: 45 },
  ];
  const angBar = buildPresets(controlsEl, anglePresets, 'a150', (_k, p) => {
    state.deg = p.deg;
    ctrls.deg.setValue(state.deg);
    redraw();
  });

  const ctrls = buildControls(
    controlsEl,
    [
      { key: 'deg', label: 'Angle θ (degrees)', min: -360, max: 360, step: 1, value: state.deg, format: (v) => `${Math.round(v)}°` },
    ],
    (_k, v) => {
      state.deg = Math.round(v);
      angBar.setActive(null);
      redraw();
    }
  );

  const kpis = buildKpis(kpiEl, [
    { key: 'inp', label: 'Input Angle θ', sub: 'Degrees · Radians' },
    { key: 'out', label: 'Principal Output α', sub: 'f⁻¹(f(θ))' },
    { key: 'val', label: 'Trig Value f(θ)', sub: 'Shared ratio' },
    { key: 'verdict', label: 'Branch Check', sub: 'Is f⁻¹(f(θ)) = θ?' },
  ]);

  function evalBranch(fn, rad) {
    if (fn === 'sin') {
      const val = Math.sin(rad);
      return { val, out: Math.asin(Math.max(-1, Math.min(1, val))), undef: false };
    }
    if (fn === 'cos') {
      const val = Math.cos(rad);
      return { val, out: Math.acos(Math.max(-1, Math.min(1, val))), undef: false };
    }
    const c = Math.cos(rad);
    if (Math.abs(c) < 1e-4) return { val: NaN, out: NaN, undef: true };
    const val = Math.tan(rad);
    return { val, out: Math.atan(val), undef: false };
  }

  function redraw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 286);
    clearCanvas(ctx, w, h, pal);

    const { fn, deg } = state;
    const rad = (deg * Math.PI) / 180;
    const res = evalBranch(fn, rad);
    const outDeg = res.undef ? NaN : (res.out * 180) / Math.PI;
    const isPrincipal = !res.undef && Math.abs(outDeg - deg) < 0.25;

    const split = w > 500;
    const leftW = split ? Math.floor(w * 0.38) : w - 20;
    const rightX = leftW + 18;
    const rightW = w - rightX - 10;

    // --- LEFT PANEL: Unit Circle ---
    ctx.save();
    ctx.fillStyle = pal.surface;
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(10, 10, leftW, h - 20, 10) : ctx.rect(10, 10, leftW, h - 20);
    ctx.fill();
    ctx.stroke();

    ctx.font = `700 10.5px ${FONT_MONO}`;
    ctx.fillStyle = pal.inkSecondary;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('UNIT CIRCLE & PRINCIPAL ARC', 20, 18);

    const cx = 10 + leftW / 2;
    const cy = h / 2 + 8;
    const R = Math.min(leftW * 0.35, h * 0.32, 82);

    // Axes
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - R - 18, cy);
    ctx.lineTo(cx + R + 18, cy);
    ctx.moveTo(cx, cy - R - 18);
    ctx.lineTo(cx, cy + R + 18);
    ctx.stroke();

    // Base unit circle
    ctx.strokeStyle = withAlpha(pal.inkMuted, 0.55);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();

    // Principal branch highlighted arc (canvas y is inverted: -angle)
    ctx.strokeStyle = pal.success;
    ctx.lineWidth = 4;
    ctx.beginPath();
    if (fn === 'cos') {
      // [0, pi] -> top semicircle: from 0 counter-clockwise to -pi
      ctx.arc(cx, cy, R, 0, -Math.PI, true);
    } else {
      // [-pi/2, pi/2] -> right semicircle: from +pi/2 counter-clockwise to -pi/2
      ctx.arc(cx, cy, R, Math.PI / 2, -Math.PI / 2, true);
    }
    ctx.stroke();

    // Raw angle θ point (dashed radius)
    const tx = cx + R * Math.cos(rad);
    const ty = cy - R * Math.sin(rad);
    ctx.strokeStyle = pal.inkSecondary;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(tx, ty);
    ctx.stroke();
    ctx.setLineDash([]);
    drawDot(ctx, tx, ty, 4.2, pal.surface, pal.inkSecondary, 1.8);

    // Principal angle α point (solid radius)
    if (!res.undef) {
      const px = cx + R * Math.cos(res.out);
      const py = cy - R * Math.sin(res.out);

      // Show shared projection chord between θ and α
      ctx.strokeStyle = withAlpha(isPrincipal ? pal.success : pal.danger, 0.7);
      ctx.lineWidth = 1.3;
      ctx.setLineDash([3, 2]);
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(px, py);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(px, py);
      ctx.stroke();
      drawDot(ctx, px, py, 5, isPrincipal ? pal.success : pal.ink, pal.surface, 1.5);
    }

    // Arc legend
    ctx.font = `600 10px ${FONT_MONO}`;
    ctx.fillStyle = pal.inkSecondary;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    const rangeTxt = fn === 'cos' ? 'Principal Arc: [0°, 180°]' : fn === 'sin' ? 'Principal Arc: [−90°, 90°]' : 'Principal Arc: (−90°, 90°)';
    ctx.fillText(rangeTxt, cx, h - 16);
    ctx.restore();

    // --- RIGHT PANEL: Principal Branch Sawtooth Graph ---
    if (split) {
      ctx.save();
      ctx.fillStyle = pal.surface;
      ctx.strokeStyle = pal.border;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(rightX, 10, rightW, h - 20, 10) : ctx.rect(rightX, 10, rightW, h - 20);
      ctx.fill();
      ctx.stroke();

      ctx.font = `700 10.5px ${FONT_MONO}`;
      ctx.fillStyle = pal.inkSecondary;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(`GRAPH: y = ${fn}⁻¹(${fn} θ)  vs  y = θ`, rightX + 12, 18);

      const yMin = fn === 'cos' ? -30 : -120;
      const yMax = fn === 'cos' ? 210 : 120;
      const plot = { x: rightX + 40, y: 46, w: rightW - 54, h: h - 94 };
      const { sx, sy } = drawAxes2D(ctx, plot, -360, 360, yMin, yMax, pal, 90, 90);

      // Principal range horizontal strip
      const rLow = fn === 'cos' ? 0 : -90;
      const rHigh = fn === 'cos' ? 180 : 90;
      ctx.fillStyle = withAlpha(pal.success, pal.isDark ? 0.08 : 0.06);
      ctx.fillRect(plot.x, sy(rHigh), plot.w, sy(rLow) - sy(rHigh));

      // Clip graph curves strictly to plot box
      ctx.save();
      ctx.beginPath();
      ctx.rect(plot.x, plot.y, plot.w, plot.h);
      ctx.clip();

      // Dashed identity y = θ
      ctx.strokeStyle = withAlpha(pal.inkMuted, 0.55);
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(sx(-360), sy(-360));
      ctx.lineTo(sx(360), sy(360));
      ctx.stroke();
      ctx.setLineDash([]);

      // Asymptotes for tan
      if (fn === 'tan') {
        ctx.strokeStyle = withAlpha(pal.danger, 0.4);
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        for (const aDeg of [-270, -90, 90, 270]) {
          ctx.beginPath();
          ctx.moveTo(sx(aDeg), plot.y);
          ctx.lineTo(sx(aDeg), plot.y + plot.h);
          ctx.stroke();
        }
        ctx.setLineDash([]);
      }

      // Solid sawtooth / triangle / periodic curve
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      let started = false;
      let prevY = 0;
      for (let d = -360; d <= 360; d += 1) {
        const ev = evalBranch(fn, (d * Math.PI) / 180);
        if (ev.undef) {
          started = false;
          continue;
        }
        const yd = (ev.out * 180) / Math.PI;
        if (started && Math.abs(yd - prevY) > 60) {
          ctx.stroke();
          ctx.beginPath();
          started = false;
        }
        const px = sx(d);
        const py = sy(yd);
        if (!started) {
          ctx.moveTo(px, py);
          started = true;
        } else {
          ctx.lineTo(px, py);
        }
        prevY = yd;
      }
      ctx.stroke();

      // Active θ vertical guide and live dot
      ctx.strokeStyle = withAlpha(isPrincipal ? pal.success : pal.danger, 0.55);
      ctx.lineWidth = 1.2;
      ctx.setLineDash([3, 2]);
      ctx.beginPath();
      ctx.moveTo(sx(deg), plot.y);
      ctx.lineTo(sx(deg), plot.y + plot.h);
      ctx.stroke();
      ctx.setLineDash([]);

      if (!res.undef) {
        drawDot(ctx, sx(deg), sy(outDeg), 5.2, isPrincipal ? pal.success : pal.danger, pal.surface, 1.6);
      }
      ctx.restore();

      // Axis ticks
      ctx.font = `500 9.5px ${FONT_MONO}`;
      ctx.fillStyle = pal.inkMuted;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      for (const tk of [-360, -180, 0, 180, 360]) ctx.fillText(`${tk}°`, sx(tk), plot.y + plot.h + 6);
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      for (const yt of fn === 'cos' ? [0, 90, 180] : [-90, 0, 90]) ctx.fillText(`${yt}°`, plot.x - 5, sy(yt));

      drawPill(
        ctx,
        plot.x + plot.w,
        16,
        res.undef ? 'Asymptote (Undefined)' : isPrincipal ? 'Principal Branch: y = θ ✓' : `Folded: ${deg}° → ${fmt(outDeg, 0)}°`,
        pal,
        'right',
        res.undef || !isPrincipal ? pal.danger : pal.success
      );
      ctx.restore();
    }

    kpis.set('inp', `${deg}°`, `${fmt(rad / Math.PI, 2)}π rad`);
    kpis.set('out', res.undef ? 'Undefined' : `${fmt(outDeg, 1)}°`, res.undef ? 'cos θ = 0 asymptote' : `${fmt(res.out / Math.PI, 2)}π rad`, res.undef ? 'danger' : isPrincipal ? 'success' : undefined);
    kpis.set('val', res.undef ? '±∞' : fmt(res.val, 3), `${fn}(${deg}°)`);
    kpis.set(
      'verdict',
      res.undef ? 'Asymptote' : isPrincipal ? 'Direct: = θ ✓' : 'Trap! Folded',
      res.undef ? 'Not in domain of tan' : isPrincipal ? 'Inside principal range' : `${fn}⁻¹(${fn} ${deg}°) ≠ ${deg}°`,
      isPrincipal ? 'success' : 'danger'
    );
  }

  onRegister({
    redraw,
    reset() {
      Object.assign(state, defaults);
      modeBar.setActive(state.fn);
      angBar.setActive('a150');
      ctrls.deg.setValue(state.deg);
      redraw();
    },
  });
  redraw();
}

// ============================================================================
// LAB 7: math-lines — Straight Lines Angle, Foot & Mirror Image Lab
// ============================================================================
function initLinesLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { m: 1.0, c: 0.0, x0: -2.0, y0: 3.0 };
  const state = { ...defaults };

  const presets = [
    { key: 'yx', label: 'Mirror in y = x', v: { m: 1.0, c: 0.0, x0: -2.0, y0: 3.0 } },
    { key: 'neg', label: 'm = −0.5, c = 1', v: { m: -0.5, c: 1.0, x0: 2.0, y0: 3.0 } },
    { key: 'on', label: 'Point on Line (d = 0)', v: { m: 1.0, c: 1.0, x0: 1.0, y0: 2.0 } },
    { key: 'steep', label: 'Steep m = 2, c = −1', v: { m: 2.0, c: -1.0, x0: -2.5, y0: 1.5 } },
  ];

  const presetBar = buildPresets(controlsEl, presets, 'yx', (_k, p) => {
    Object.assign(state, p.v);
    for (const [k, val] of Object.entries(state)) ctrls[k].setValue(val);
    redraw();
  });

  const ctrls = buildControls(
    controlsEl,
    [
      { key: 'm', label: 'Slope m', min: -3, max: 3, step: 0.1, value: state.m, format: (v) => fmt(v, 1) },
      { key: 'c', label: 'Intercept c', min: -4, max: 4, step: 0.2, value: state.c, format: (v) => fmt(v, 1) },
      { key: 'x0', label: 'Point x₀', min: -5, max: 5, step: 0.2, value: state.x0, format: (v) => fmt(v, 1) },
      { key: 'y0', label: 'Point y₀', min: -5, max: 5, step: 0.2, value: state.y0, format: (v) => fmt(v, 1) },
    ],
    (k, v) => {
      state[k] = v;
      presetBar.setActive(null);
      redraw();
    }
  );

  const kpis = buildKpis(kpiEl, [
    { key: 'dist', label: 'Perp. Distance d', sub: '|mx₀ − y₀ + c| / √(1+m²)' },
    { key: 'foot', label: 'Foot of Perp. M', sub: 'Midpoint of P and P′' },
    { key: 'img', label: 'Mirror Image P′', sub: 'Reflection across L' },
    { key: 'angle', label: 'Inclination θ', sub: 'tan θ = m, θ ∈ [0°,180°)' },
  ]);

  function redraw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 290);
    clearCanvas(ctx, w, h, pal);

    const { m, c, x0, y0 } = state;
    // Line: m*x - y + c = 0  => a = m, b = -1
    const a = m;
    const b = -1;
    const denom = a * a + b * b;
    const signed = a * x0 + b * y0 + c;
    const d = Math.abs(signed) / Math.sqrt(denom);
    const xM = x0 - (a * signed) / denom;
    const yM = y0 - (b * signed) / denom;
    const xP = x0 - (2 * a * signed) / denom;
    const yP = y0 - (2 * b * signed) / denom;

    let incDeg = (Math.atan(m) * 180) / Math.PI;
    if (incDeg < 0) incDeg += 180;
    const onLine = d < 0.02;

    ctx.save();
    ctx.fillStyle = pal.surface;
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(10, 10, w - 20, h - 20, 10) : ctx.rect(10, 10, w - 20, h - 20);
    ctx.fill();
    ctx.stroke();

    // Equal-aspect coordinate mapping so 90° looks strictly 90°!
    const plot = { x: 24, y: 20, w: w - 48, h: h - 40 };
    const ySpan = 12; // [-6, +6]
    const pxPerUnit = plot.h / ySpan;
    const xHalf = plot.w / (2 * pxPerUnit);
    const { sx, sy } = drawAxes2D(ctx, plot, -xHalf, xHalf, -6, 6, pal, 2, 2);

    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.x, plot.y, plot.w, plot.h);
    ctx.clip();

    // Draw line y = mx + c
    const xl1 = -xHalf - 2;
    const xl2 = xHalf + 2;
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.moveTo(sx(xl1), sy(m * xl1 + c));
    ctx.lineTo(sx(xl2), sy(m * xl2 + c));
    ctx.stroke();

    // Inclination arc on x-axis if x-intercept is visible
    if (Math.abs(m) > 0.05) {
      const xInt = -c / m;
      if (xInt > -xHalf + 1 && xInt < xHalf - 1) {
        const ix = sx(xInt);
        const iy = sy(0);
        ctx.strokeStyle = pal.inkSecondary;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(ix, iy, 18, 0, -(incDeg * Math.PI) / 180, true);
        ctx.stroke();
      }
    }

    // Perpendicular segment P — M — P'
    if (!onLine) {
      ctx.strokeStyle = pal.inkSecondary;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 3]);
      ctx.beginPath();
      ctx.moveTo(sx(x0), sy(y0));
      ctx.lineTo(sx(xP), sy(yP));
      ctx.stroke();
      ctx.setLineDash([]);

      // Right angle square at M (using unit vectors along line and normal)
      const invLen = 1 / Math.sqrt(1 + m * m);
      const ux = invLen;
      const uy = m * invLen; // along line (math coords)
      const nx = (x0 - xM) / d;
      const ny = (y0 - yM) / d; // from M toward P
      const sq = 0.35;
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(sx(xM + ux * sq), sy(yM + uy * sq));
      ctx.lineTo(sx(xM + ux * sq + nx * sq), sy(yM + uy * sq + ny * sq));
      ctx.lineTo(sx(xM + nx * sq), sy(yM + ny * sq));
      ctx.stroke();

      // Distance label midway along PM
      const mx = (sx(x0) + sx(xM)) / 2;
      const my = (sy(y0) + sy(yM)) / 2;
      ctx.font = `700 10.5px ${FONT_MONO}`;
      ctx.fillStyle = pal.ink;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(`d=${fmt(d, 2)}`, mx + 7, my);
    }

    // Plot P, M, P'
    drawDot(ctx, sx(xM), sy(yM), 4.2, pal.surface, pal.success, 2);
    drawDot(ctx, sx(xP), sy(yP), 5.0, pal.surface, pal.ink, 2.2);
    drawDot(ctx, sx(x0), sy(y0), 5.2, pal.ink, pal.surface, 1.5);

    ctx.font = `700 11px ${FONT_MONO}`;
    ctx.fillStyle = pal.ink;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`P(${fmt(x0, 1)},${fmt(y0, 1)})`, sx(x0) + 7, sy(y0) - 5);
    if (!onLine) {
      ctx.fillStyle = pal.success;
      ctx.fillText(`M`, sx(xM) + 7, sy(yM) - 4);
      ctx.fillStyle = pal.inkSecondary;
      ctx.fillText(`P′(${fmt(xP, 1)},${fmt(yP, 1)})`, sx(xP) + 7, sy(yP) - 5);
    }
    ctx.restore();

    const cTxt = c >= 0 ? `+ ${fmt(c, 1)}` : `− ${fmt(Math.abs(c), 1)}`;
    drawPill(ctx, 20, 18, `L: y = ${fmt(m, 1)}x ${cTxt}`, pal, 'left');
    drawPill(ctx, w - 20, 18, onLine ? 'P lies on Line (d = 0) ✓' : `PM = MP′ = ${fmt(d, 2)}`, pal, 'right', onLine ? pal.success : null);
    ctx.restore();

    kpis.set('dist', fmt(d, 3), onLine ? 'Point satisfies line eqn!' : `PP′ = 2d = ${fmt(2 * d, 2)}`, onLine ? 'success' : undefined);
    kpis.set('foot', `(${fmt(xM, 2)}, ${fmt(yM, 2)})`, 'Orthogonal projection');
    kpis.set('img', `(${fmt(xP, 2)}, ${fmt(yP, 2)})`, 'Symmetric reflection');
    kpis.set('angle', `${fmt(incDeg, 1)}°`, `Normal slope = ${Math.abs(m) < 1e-4 ? '∞' : fmt(-1 / m, 2)}`);
  }

  onRegister({
    redraw,
    reset() {
      Object.assign(state, defaults);
      for (const [k, v] of Object.entries(state)) ctrls[k].setValue(v);
      presetBar.setActive('yx');
      redraw();
    },
  });
  redraw();
}

// ============================================================================
// LAB 8: math-lcd — Limits, Discontinuity & Corner Non-Differentiability Lab
// ============================================================================
function initLcdLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const cases = {
    removable: {
      label: 'Removable (x²−1)/(x−1)',
      a: 1,
      yMin: -1,
      yMax: 4,
      fn: (x) => (Math.abs(x - 1) < 1e-6 ? 0.5 : (x * x - 1) / (x - 1)),
      lhl: 2,
      rhl: 2,
      fa: 0.5,
      limExists: true,
      cont: false,
      diff: false,
      verdict: 'Removable Discontinuity',
      sub: 'LHL = RHL = 2 ≠ f(1) = 0.5',
      holes: [{ x: 1, y: 2 }],
      solids: [{ x: 1, y: 0.5 }],
    },
    jump: {
      label: 'Jump sign(x)',
      a: 0,
      yMin: -2,
      yMax: 2,
      fn: (x) => (Math.abs(x) < 1e-6 ? 0 : x > 0 ? 1 : -1),
      lhl: -1,
      rhl: 1,
      fa: 0,
      limExists: false,
      cont: false,
      diff: false,
      verdict: 'Jump Discontinuity',
      sub: 'LHL = −1 ≠ RHL = +1 (Limit DNE)',
      holes: [{ x: 0, y: -1 }, { x: 0, y: 1 }],
      solids: [{ x: 0, y: 0 }],
    },
    corner: {
      label: 'Corner |x − 1|',
      a: 1,
      yMin: -0.6,
      yMax: 3.2,
      fn: (x) => Math.abs(x - 1),
      lhl: 0,
      rhl: 0,
      fa: 0,
      limExists: true,
      cont: true,
      diff: false,
      verdict: 'Continuous, Not Diff.',
      sub: 'Sharp V-corner: LHD = −1 ≠ RHD = +1',
      holes: [],
      solids: [{ x: 1, y: 0 }],
      corner: true,
    },
    osc: {
      label: 'Oscillating sin(1/x)',
      a: 0,
      yMin: -1.6,
      yMax: 1.6,
      fn: (x) => (Math.abs(x) < 1e-5 ? NaN : Math.sin(1 / x)),
      lhl: NaN,
      rhl: NaN,
      fa: NaN,
      limExists: false,
      cont: false,
      diff: false,
      verdict: 'Oscillating (Limit DNE)',
      sub: 'Fluctuates infinitely in [−1, 1]',
      holes: [],
      solids: [],
    },
    sinc: {
      label: 'Standard sin(x)/x',
      a: 0,
      yMin: -0.5,
      yMax: 1.5,
      fn: (x) => (Math.abs(x) < 1e-6 ? NaN : Math.sin(x) / x),
      lhl: 1,
      rhl: 1,
      fa: NaN,
      limExists: true,
      cont: false,
      diff: false,
      verdict: 'Limit = 1 (Removable Hole)',
      sub: 'JEE Standard: lim sin(x)/x = 1',
      holes: [{ x: 0, y: 1 }],
      solids: [],
    },
  };

  const defaults = { mode: 'corner', delta: 0.65 };
  const state = { ...defaults };

  const presetList = Object.entries(cases).map(([key, c]) => ({ key, label: c.label }));
  const presetBar = buildPresets(controlsEl, presetList, state.mode, (k) => {
    state.mode = k;
    redraw();
  });

  const ctrls = buildControls(
    controlsEl,
    [
      {
        key: 'delta',
        label: 'Approach Offset δ = x − a',
        min: -2.0,
        max: 2.0,
        step: 0.02,
        value: state.delta,
        format: (v) => (Math.abs(v) < 0.005 ? '0 (at a)' : v > 0 ? `+${fmt(v, 2)} (RHL)` : `${fmt(v, 2)} (LHL)`),
      },
    ],
    (_k, v) => {
      state.delta = v;
      redraw();
    }
  );

  const kpis = buildKpis(kpiEl, [
    { key: 'lhl', label: 'LHL (x → a⁻)', sub: 'Left-hand limit' },
    { key: 'rhl', label: 'RHL (x → a⁺)', sub: 'Right-hand limit' },
    { key: 'probe', label: 'Probe f(a + δ)', sub: 'Live approach value' },
    { key: 'verdict', label: 'Cont. / Diff. Verdict', sub: 'At x = a' },
  ]);

  function redraw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 286);
    clearCanvas(ctx, w, h, pal);

    const cfg = cases[state.mode];
    const { a, yMin, yMax } = cfg;
    const xMin = a - 2.6;
    const xMax = a + 2.6;
    const probeX = a + state.delta;
    const probeY = cfg.fn(probeX);

    ctx.save();
    ctx.fillStyle = pal.surface;
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(10, 10, w - 20, h - 20, 10) : ctx.rect(10, 10, w - 20, h - 20);
    ctx.fill();
    ctx.stroke();

    const plot = { x: 44, y: 42, w: w - 66, h: h - 80 };
    const { sx, sy } = drawAxes2D(ctx, plot, xMin, xMax, yMin, yMax, pal, 1, 1);

    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.x, plot.y, plot.w, plot.h);
    ctx.clip();

    // Vertical reference line x = a
    ctx.strokeStyle = withAlpha(pal.inkMuted, 0.7);
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(sx(a), plot.y);
    ctx.lineTo(sx(a), plot.y + plot.h);
    ctx.stroke();
    ctx.setLineDash([]);

    // Plot left branch (x < a) and right branch (x > a) separately so jumps never bridge!
    const drawBranch = (fromX, toX) => {
      const steps = state.mode === 'osc' ? 600 : 180;
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      let started = false;
      for (let i = 0; i <= steps; i++) {
        const vx = fromX + ((toX - fromX) * i) / steps;
        if (Math.abs(vx - a) < (state.mode === 'osc' ? 0.035 : 0.008)) {
          started = false;
          continue;
        }
        const vy = cfg.fn(vx);
        if (!Number.isFinite(vy)) {
          started = false;
          continue;
        }
        const px = sx(vx);
        const py = sy(vy);
        if (!started) {
          ctx.moveTo(px, py);
          started = true;
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.stroke();
    };
    drawBranch(xMin, a);
    drawBranch(a, xMax);

    // Corner left & right tangent slopes callout
    if (cfg.corner) {
      drawArrow(ctx, sx(a), sy(0), sx(a - 0.9), sy(0.9), pal.danger, 2.0, 7);
      drawArrow(ctx, sx(a), sy(0), sx(a + 0.9), sy(0.9), pal.success, 2.0, 7);
      ctx.font = `700 10px ${FONT_MONO}`;
      ctx.fillStyle = pal.danger;
      ctx.textAlign = 'right';
      ctx.fillText('LHD = −1', sx(a - 0.95), sy(0.95));
      ctx.fillStyle = pal.success;
      ctx.textAlign = 'left';
      ctx.fillText('RHD = +1', sx(a + 0.95), sy(0.95));
    }

    // LHL and RHL approach arrows along x-axis near a
    drawArrow(ctx, sx(a - 0.9), sy(yMin) - 10, sx(a - 0.14), sy(yMin) - 10, pal.inkSecondary, 1.4, 6);
    drawArrow(ctx, sx(a + 0.9), sy(yMin) - 10, sx(a + 0.14), sy(yMin) - 10, pal.inkSecondary, 1.4, 6);

    // Open holes & closed solid points
    for (const hl of cfg.holes) {
      drawDot(ctx, sx(hl.x), sy(hl.y), 5.2, pal.surface, pal.ink, 2.2);
    }
    for (const sd of cfg.solids) {
      drawDot(ctx, sx(sd.x), sy(sd.y), 5.0, pal.ink, pal.surface, 1.4);
    }

    // Active probe dot & crosshairs
    if (Number.isFinite(probeY)) {
      const px = sx(probeX);
      const py = sy(probeY);
      ctx.strokeStyle = withAlpha(pal.ink, 0.35);
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(px, plot.y + plot.h);
      ctx.lineTo(px, py);
      ctx.lineTo(plot.x, py);
      ctx.stroke();
      ctx.setLineDash([]);

      const toneColor = Math.abs(state.delta) < 0.005 ? pal.ink : state.delta < 0 ? pal.danger : pal.success;
      drawDot(ctx, px, py, 5.5, toneColor, pal.surface, 1.8);
    }
    ctx.restore();

    // Axis labels
    ctx.font = `600 10px ${FONT_MONO}`;
    ctx.fillStyle = pal.inkMuted;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(`x = a (${a})`, sx(a), plot.y + plot.h + 6);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let yt = Math.ceil(yMin); yt <= Math.floor(yMax); yt++) {
      ctx.fillText(String(yt), plot.x - 6, sy(yt));
    }

    drawPill(ctx, 20, 16, `x = ${fmt(probeX, 2)}  (${state.delta < -0.005 ? 'LHL side' : state.delta > 0.005 ? 'RHL side' : 'At a'})`, pal, 'left');
    drawPill(ctx, w - 20, 16, cfg.verdict, pal, 'right', cfg.cont ? pal.success : pal.danger);
    ctx.restore();

    kpis.set('lhl', Number.isFinite(cfg.lhl) ? fmt(cfg.lhl, 2) : 'DNE (Osc.)', `As x → ${a}⁻`, Number.isFinite(cfg.lhl) ? undefined : 'danger');
    kpis.set('rhl', Number.isFinite(cfg.rhl) ? fmt(cfg.rhl, 2) : 'DNE (Osc.)', `As x → ${a}⁺`, Number.isFinite(cfg.rhl) ? undefined : 'danger');
    kpis.set('probe', Number.isFinite(probeY) ? fmt(probeY, 3) : 'Undefined', `f(${a}) = ${Number.isFinite(cfg.fa) ? fmt(cfg.fa, 2) : 'undef'}`);
    kpis.set('verdict', cfg.cont ? (cfg.diff ? 'Cont & Diff ✓' : 'Cont · Not Diff') : 'Discontinuous', cfg.sub, cfg.cont ? 'success' : 'danger');
  }

  onRegister({
    redraw,
    reset() {
      Object.assign(state, defaults);
      presetBar.setActive(state.mode);
      ctrls.delta.setValue(state.delta);
      redraw();
    },
  });
  redraw();
}

// ============================================================================
// LAB 9: math-indef — Antiderivative Family F(x) + C & Slope Field Lab
// ============================================================================
function initIndefLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const families = {
    poly: {
      label: '2x → x² + C',
      fText: '2x',
      FText: 'x²',
      f: (x) => 2 * x,
      F: (x) => x * x,
      singularity: null,
    },
    cos: {
      label: 'cos x → sin x + C',
      fText: 'cos x',
      FText: 'sin x',
      f: (x) => Math.cos(x),
      F: (x) => Math.sin(x),
      singularity: null,
    },
    inv: {
      label: '1/x → ln|x| + C',
      fText: '1/x',
      FText: 'ln|x|',
      f: (x) => (Math.abs(x) < 0.08 ? NaN : 1 / x),
      F: (x) => (Math.abs(x) < 0.04 ? NaN : Math.log(Math.abs(x))),
      singularity: 0,
    },
    exp: {
      label: 'eˣ → eˣ + C',
      fText: 'eˣ',
      FText: 'eˣ',
      f: (x) => Math.exp(x),
      F: (x) => Math.exp(x),
      singularity: null,
    },
  };

  const defaults = { mode: 'cos', C: 0.8, x0: 1.0 };
  const state = { ...defaults };

  const presetBar = buildPresets(
    controlsEl,
    Object.entries(families).map(([key, fam]) => ({ key, label: fam.label })),
    state.mode,
    (k) => {
      state.mode = k;
      redraw();
    }
  );

  const ctrls = buildControls(
    controlsEl,
    [
      { key: 'C', label: 'Constant of Integration C', min: -3, max: 3, step: 0.1, value: state.C, format: (v) => (v >= 0 ? `+${fmt(v, 1)}` : fmt(v, 1)) },
      { key: 'x0', label: 'Slope Probe x₀', min: -3, max: 3, step: 0.1, value: state.x0, format: (v) => fmt(v, 1) },
    ],
    (k, v) => {
      state[k] = v;
      redraw();
    }
  );

  const kpis = buildKpis(kpiEl, [
    { key: 'integrand', label: 'Integrand f(x)', sub: 'Slope field dy/dx' },
    { key: 'curve', label: 'Active Antiderivative', sub: 'Vertical family shift' },
    { key: 'slope', label: 'Tangent Slope at x₀', sub: 'Independent of C!' },
    { key: 'val', label: 'Point F(x₀) + C', sub: 'Active curve height' },
  ]);

  function redraw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 286);
    clearCanvas(ctx, w, h, pal);

    const fam = families[state.mode];
    const { C, x0 } = state;
    const xMin = -3.8;
    const xMax = 3.8;
    const yMin = -4.2;
    const yMax = 4.2;

    ctx.save();
    ctx.fillStyle = pal.surface;
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(10, 10, w - 20, h - 20, 10) : ctx.rect(10, 10, w - 20, h - 20);
    ctx.fill();
    ctx.stroke();

    const plot = { x: 40, y: 38, w: w - 60, h: h - 66 };
    const { sx, sy } = drawAxes2D(ctx, plot, xMin, xMax, yMin, yMax, pal, 1, 1);

    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.x, plot.y, plot.w, plot.h);
    ctx.clip();

    // Monochrome slope field dashes: dy/dx = f(x) (parallel vertically in every column!)
    const cols = 17;
    const rows = 11;
    const scaleX = plot.w / (xMax - xMin);
    const scaleY = plot.h / (yMax - yMin);
    ctx.strokeStyle = withAlpha(pal.inkMuted, pal.isDark ? 0.45 : 0.42);
    ctx.lineWidth = 1.15;
    for (let i = 0; i <= cols; i++) {
      const gx = xMin + ((xMax - xMin) * i) / cols;
      const slope = fam.f(gx);
      if (!Number.isFinite(slope)) continue;
      // Convert mathematical slope to screen-space direction vector
      const vx = scaleX;
      const vy = -slope * scaleY;
      const len = Math.hypot(vx, vy) || 1;
      const half = 6.5;
      const dxp = (vx / len) * half;
      const dyp = (vy / len) * half;

      for (let j = 0; j <= rows; j++) {
        const gy = yMin + ((yMax - yMin) * j) / rows;
        const px = sx(gx);
        const py = sy(gy);
        ctx.beginPath();
        ctx.moveTo(px - dxp, py - dyp);
        ctx.lineTo(px + dxp, py + dyp);
        ctx.stroke();
      }
    }

    // Singularity asymptote for 1/x
    if (fam.singularity !== null) {
      ctx.strokeStyle = withAlpha(pal.danger, 0.55);
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(sx(0), plot.y);
      ctx.lineTo(sx(0), plot.y + plot.h);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Helper to plot F(x) + shift cleanly (splitting across singularity)
    const plotAntideriv = (shift, stroke, lw, dash = null) => {
      ctx.save();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw;
      if (dash) ctx.setLineDash(dash);
      ctx.beginPath();
      let started = false;
      const N = 260;
      for (let i = 0; i <= N; i++) {
        const vx = xMin + ((xMax - xMin) * i) / N;
        if (fam.singularity !== null && Math.abs(vx - fam.singularity) < 0.06) {
          ctx.stroke();
          ctx.beginPath();
          started = false;
          continue;
        }
        const vy = fam.F(vx) + shift;
        if (!Number.isFinite(vy) || vy < yMin - 3 || vy > yMax + 3) {
          started = false;
          continue;
        }
        const px = sx(vx);
        const py = sy(vy);
        if (!started) {
          ctx.moveTo(px, py);
          started = true;
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.stroke();
      ctx.restore();
    };

    // Stacked parallel family curves C ∈ {-2, -1, 0, 1, 2}
    for (const k of [-2, -1, 0, 1, 2]) {
      plotAntideriv(k, k === 0 ? withAlpha(pal.inkSecondary, 0.65) : withAlpha(pal.inkMuted, 0.45), k === 0 ? 1.4 : 1.0, [4, 4]);
    }

    // Active highlighted curve F(x) + C
    plotAntideriv(C, pal.ink, 2.7);

    // Probe point, tangent line segment, and +C vertical shift arrow from F(x0) to F(x0)+C
    const baseY = fam.F(x0);
    const activeY = baseY + C;
    const localSlope = fam.f(x0);
    if (Number.isFinite(baseY) && Number.isFinite(localSlope)) {
      if (Math.abs(C) > 0.12) {
        drawArrow(ctx, sx(x0), sy(baseY), sx(x0), sy(activeY), pal.success, 1.8, 7);
      }
      // Tangent segment at (x0, activeY)
      const vx = scaleX;
      const vy = -localSlope * scaleY;
      const len = Math.hypot(vx, vy) || 1;
      const tHalf = 26;
      ctx.strokeStyle = pal.success;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(sx(x0) - (vx / len) * tHalf, sy(activeY) - (vy / len) * tHalf);
      ctx.lineTo(sx(x0) + (vx / len) * tHalf, sy(activeY) + (vy / len) * tHalf);
      ctx.stroke();

      drawDot(ctx, sx(x0), sy(baseY), 3.4, pal.surface, pal.inkSecondary, 1.5);
      drawDot(ctx, sx(x0), sy(activeY), 5.2, pal.ink, pal.surface, 1.6);
    }
    ctx.restore();

    const cSign = C >= 0 ? `+ ${fmt(C, 1)}` : `− ${fmt(Math.abs(C), 1)}`;
    drawPill(ctx, 20, 14, `y = ${fam.FText} ${cSign}`, pal, 'left');
    drawPill(
      ctx,
      w - 20,
      14,
      Number.isFinite(localSlope) ? `Slope at x₀: f(${fmt(x0, 1)}) = ${fmt(localSlope, 2)}` : 'Singularity at x = 0',
      pal,
      'right',
      Number.isFinite(localSlope) ? pal.success : pal.danger
    );
    ctx.restore();

    kpis.set('integrand', `f(x) = ${fam.fText}`, 'Identical slope in every column');
    kpis.set('curve', `${fam.FText} ${cSign}`, 'Shifted vertically by C');
    kpis.set('slope', Number.isFinite(localSlope) ? fmt(localSlope, 3) : 'Undefined', 'dC/dx = 0 (invariant!)', Number.isFinite(localSlope) ? 'success' : 'danger');
    kpis.set('val', Number.isFinite(activeY) ? fmt(activeY, 3) : 'Undefined', `F(${fmt(x0, 1)}) = ${Number.isFinite(baseY) ? fmt(baseY, 2) : '—'}`);
  }

  onRegister({
    redraw,
    reset() {
      Object.assign(state, defaults);
      presetBar.setActive(state.mode);
      ctrls.C.setValue(state.C);
      ctrls.x0.setValue(state.x0);
      redraw();
    },
  });
  redraw();
}

// ============================================================================
// LAB 10: math-de — First-Order ODE Direction Field & RK4 Solution Tracer
// ============================================================================
function initDeLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const odes = {
    exp: {
      label: 'dy/dx = y (Exp)',
      eq: 'dy/dx = y',
      method: 'Variable Separable · y = C eˣ',
      vec: (_x, y) => ({ dx: 1, dy: y }),
      slope: (_x, y) => y,
      asym: null,
    },
    circle: {
      label: 'dy/dx = −x/y (Circles)',
      eq: 'dy/dx = −x/y',
      method: 'Separable · x² + y² = R²',
      vec: (x, y) => ({ dx: y, dy: -x }),
      slope: (x, y) => (Math.abs(y) < 1e-4 ? NaN : -x / y),
      asym: null,
    },
    linear: {
      label: 'dy/dx = y − x (Linear IF)',
      eq: 'dy/dx − y = −x',
      method: 'IF = e⁻ˣ · y = x + 1 + C eˣ',
      vec: (x, y) => ({ dx: 1, dy: y - x }),
      slope: (x, y) => y - x,
      asym: 'line',
    },
    logistic: {
      label: 'dy/dx = y(1 − y/4) (Logistic)',
      eq: 'dy/dx = y(1 − y/4)',
      method: 'Equilibria: y = 0, y = 4',
      vec: (_x, y) => ({ dx: 1, dy: y * (1 - y / 4) }),
      slope: (_x, y) => y * (1 - y / 4),
      asym: 'logistic',
    },
  };

  const defaults = { mode: 'linear', x0: 0.0, y0: 1.6 };
  const state = { ...defaults };

  const presetBar = buildPresets(
    controlsEl,
    Object.entries(odes).map(([key, o]) => ({ key, label: o.label })),
    state.mode,
    (k) => {
      state.mode = k;
      if (k === 'circle' && Math.hypot(state.x0, state.y0) < 0.4) {
        state.x0 = 0;
        state.y0 = 2.0;
        ctrls.x0.setValue(state.x0);
        ctrls.y0.setValue(state.y0);
      }
      redraw();
    }
  );

  const ctrls = buildControls(
    controlsEl,
    [
      { key: 'x0', label: 'Initial x₀', min: -3, max: 3, step: 0.2, value: state.x0, format: (v) => fmt(v, 1) },
      { key: 'y0', label: 'Initial y₀', min: -3, max: 3, step: 0.2, value: state.y0, format: (v) => fmt(v, 1) },
    ],
    (k, v) => {
      state[k] = v;
      redraw();
    }
  );

  const kpis = buildKpis(kpiEl, [
    { key: 'ode', label: 'Differential Equation', sub: '1st-order ODE' },
    { key: 'ic', label: 'Initial Condition (x₀, y₀)', sub: 'Unique Picard curve' },
    { key: 'slope', label: 'Local Slope dy/dx', sub: 'At (x₀, y₀)' },
    { key: 'method', label: 'Solution Family', sub: 'JEE Method' },
  ]);

  // Arc-length normalized RK4 integrator: handles steep slopes & circles with zero NaNs
  function traceRK4(ode, x0, y0, dir, maxSteps = 260, ds = 0.06) {
    const pts = [[x0, y0]];
    let x = x0;
    let y = y0;

    const unitDir = (px, py) => {
      const v = ode.vec(px, py);
      const mag = Math.hypot(v.dx, v.dy);
      if (!Number.isFinite(mag) || mag < 1e-7) return null;
      return { ux: (dir * v.dx) / mag, uy: (dir * v.dy) / mag };
    };

    for (let i = 0; i < maxSteps; i++) {
      const k1 = unitDir(x, y);
      if (!k1) break;
      const k2 = unitDir(x + 0.5 * ds * k1.ux, y + 0.5 * ds * k1.uy);
      if (!k2) break;
      const k3 = unitDir(x + 0.5 * ds * k2.ux, y + 0.5 * ds * k2.uy);
      if (!k3) break;
      const k4 = unitDir(x + ds * k3.ux, y + ds * k3.uy);
      if (!k4) break;

      x += (ds / 6) * (k1.ux + 2 * k2.ux + 2 * k3.ux + k4.ux);
      y += (ds / 6) * (k1.uy + 2 * k2.uy + 2 * k3.uy + k4.uy);

      if (!Number.isFinite(x) || !Number.isFinite(y) || Math.abs(x) > 8.5 || Math.abs(y) > 8.5) break;
      pts.push([x, y]);
      if (i > 20 && Math.hypot(x - x0, y - y0) < ds * 1.1) break; // Closed orbit (circle)
    }
    return pts;
  }

  function redraw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 290);
    clearCanvas(ctx, w, h, pal);

    const ode = odes[state.mode];
    const { x0, y0 } = state;

    ctx.save();
    ctx.fillStyle = pal.surface;
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(10, 10, w - 20, h - 20, 10) : ctx.rect(10, 10, w - 20, h - 20);
    ctx.fill();
    ctx.stroke();

    // Equal-aspect grid so circles are true circles!
    const plot = { x: 26, y: 20, w: w - 52, h: h - 40 };
    const yHalf = 4.6;
    const pxPerUnit = plot.h / (2 * yHalf);
    const xHalf = plot.w / (2 * pxPerUnit);
    const { sx, sy } = drawAxes2D(ctx, plot, -xHalf, xHalf, -yHalf, yHalf, pal, 1, 1);

    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.x, plot.y, plot.w, plot.h);
    ctx.clip();

    // Direction field ticks
    const stepX = Math.max(0.55, (2 * xHalf) / 20);
    const stepY = (2 * yHalf) / 13;
    ctx.strokeStyle = withAlpha(pal.inkMuted, pal.isDark ? 0.50 : 0.45);
    ctx.lineWidth = 1.15;
    for (let gx = -xHalf + stepX * 0.4; gx <= xHalf; gx += stepX) {
      for (let gy = -yHalf + stepY * 0.4; gy <= yHalf; gy += stepY) {
        const v = ode.vec(gx, gy);
        const mag = Math.hypot(v.dx, v.dy);
        if (!Number.isFinite(mag) || mag < 1e-6) continue;
        const ux = v.dx / mag;
        const uy = -v.dy / mag; // canvas y inverted
        const half = 6.2;
        const px = sx(gx);
        const py = sy(gy);
        ctx.beginPath();
        ctx.moveTo(px - ux * half, py - uy * half);
        ctx.lineTo(px + ux * half, py + uy * half);
        ctx.stroke();
      }
    }

    // Special equilibrium / asymptote guides
    if (ode.asym === 'logistic') {
      ctx.strokeStyle = withAlpha(pal.success, 0.7);
      ctx.lineWidth = 1.3;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(plot.x, sy(4));
      ctx.lineTo(plot.x + plot.w, sy(4));
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (ode.asym === 'line') {
      ctx.strokeStyle = withAlpha(pal.inkSecondary, 0.5);
      ctx.lineWidth = 1.2;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(sx(-xHalf), sy(-xHalf + 1));
      ctx.lineTo(sx(xHalf), sy(xHalf + 1));
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // RK4 solution trajectory (forward + backward)
    const fwd = traceRK4(ode, x0, y0, +1, 280, 0.06);
    const bwd = traceRK4(ode, x0, y0, -1, 280, 0.06);

    const drawPath = (pts) => {
      if (pts.length < 2) return;
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      pts.forEach(([px, py], idx) => {
        const cx = sx(px);
        const cy = sy(py);
        if (idx === 0) ctx.moveTo(cx, cy);
        else ctx.lineTo(cx, cy);
      });
      ctx.stroke();
    };
    drawPath(bwd);
    drawPath(fwd);

    // Local tangent arrow & Initial Condition dot (x0, y0)
    const v0 = ode.vec(x0, y0);
    const m0 = Math.hypot(v0.dx, v0.dy);
    if (m0 > 1e-6) {
      drawArrow(ctx, sx(x0), sy(y0), sx(x0) + (v0.dx / m0) * 26, sy(y0) - (v0.dy / m0) * 26, pal.success, 2.0, 7);
    }
    drawDot(ctx, sx(x0), sy(y0), 5.5, pal.ink, pal.surface, 1.8);
    ctx.restore();

    const sl = ode.slope(x0, y0);
    drawPill(ctx, 20, 16, ode.eq, pal, 'left');
    drawPill(ctx, w - 20, 16, `IC (${fmt(x0, 1)}, ${fmt(y0, 1)}) · RK4 ✓`, pal, 'right', pal.success);
    ctx.restore();

    kpis.set('ode', ode.eq, '1st-Order Direction Field');
    kpis.set('ic', `(${fmt(x0, 1)}, ${fmt(y0, 1)})`, state.mode === 'circle' ? `Radius R = ${fmt(Math.hypot(x0, y0), 2)}` : 'Seed point on integral curve');
    kpis.set('slope', Number.isFinite(sl) ? fmt(sl, 3) : 'Vertical (∞)', `Tangent angle ${Number.isFinite(sl) ? fmt((Math.atan(sl) * 180) / Math.PI, 1) + '°' : '90°'}`);
    kpis.set('method', ode.method.split('·')[0].trim(), ode.method.split('·')[1]?.trim() || 'Exact analytic form', 'success');
  }

  onRegister({
    redraw,
    reset() {
      Object.assign(state, defaults);
      presetBar.setActive(state.mode);
      ctrls.x0.setValue(state.x0);
      ctrls.y0.setValue(state.y0);
      redraw();
    },
  });
  redraw();
}

// ============================================================================
// LAB 11: math-3d — 3D-Projected Skew Lines & Shortest Distance Lab
// ============================================================================
function init3dLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { yaw: 34, h: 2.4, alpha: 55 };
  const state = { ...defaults };

  const presets = [
    { key: 'skew', label: 'Classic JEE Skew', v: { yaw: 34, h: 2.4, alpha: 55 } },
    { key: 'ortho', label: 'Orthogonal Skew (α=90°)', v: { yaw: 42, h: 2.8, alpha: 90 } },
    { key: 'coplanar', label: 'Coplanar Intersect (h=0)', v: { yaw: 28, h: 0.0, alpha: 50 } },
    { key: 'parallel', label: 'Parallel Lines (α=0°)', v: { yaw: 38, h: 2.5, alpha: 0 } },
  ];

  const presetBar = buildPresets(controlsEl, presets, 'skew', (_k, p) => {
    Object.assign(state, p.v);
    for (const [k, val] of Object.entries(state)) ctrls[k].setValue(val);
    redraw();
  });

  const ctrls = buildControls(
    controlsEl,
    [
      { key: 'yaw', label: '3D View Yaw', min: -180, max: 180, step: 2, value: state.yaw, format: (v) => `${Math.round(v)}°` },
      { key: 'h', label: 'Vertical Separation h', min: 0, max: 5, step: 0.1, value: state.h, format: (v) => fmt(v, 1) },
      { key: 'alpha', label: 'Twist Angle α', min: 0, max: 90, step: 1, value: state.alpha, format: (v) => `${Math.round(v)}°` },
    ],
    (k, v) => {
      state[k] = v;
      presetBar.setActive(null);
      redraw();
    }
  );

  const kpis = buildKpis(kpiEl, [
    { key: 'dist', label: 'Shortest Distance d', sub: 'Common normal length' },
    { key: 'cross', label: '|b₁ × b₂| = sin α', sub: 'Parallel iff = 0' },
    { key: 'cop', label: 'Coplanarity Check', sub: '[a₂−a₁  b₁  b₂] = 0?' },
    { key: 'rel', label: '3D Line Relation', sub: 'Skew / Parallel / Intersect' },
  ]);

  // 3D Vector primitives
  const sub3 = (u, v) => [u[0] - v[0], u[1] - v[1], u[2] - v[2]];
  const dot3 = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
  const cross3 = (u, v) => [
    u[1] * v[2] - u[2] * v[1],
    u[2] * v[0] - u[0] * v[2],
    u[0] * v[1] - u[1] * v[0],
  ];
  const norm3 = (u) => Math.hypot(u[0], u[1], u[2]);

  function redraw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 296);
    clearCanvas(ctx, w, h, pal);

    const yawRad = (state.yaw * Math.PI) / 180;
    const pitchRad = (25 * Math.PI) / 180;
    const sep = state.h;
    const alphaRad = (state.alpha * Math.PI) / 180;

    // Genuine 3D line definitions:
    // L1: r = a1 + λ b1  (on z = -sep/2, along x-axis)
    // L2: r = a2 + μ b2  (on z = +sep/2, rotated by α in xy-plane)
    const b1 = [1, 0, 0];
    const b2 = [Math.cos(alphaRad), Math.sin(alphaRad), 0];
    const a1 = [0.6, 0, -sep / 2];
    const a2 = [0.5 * Math.cos(alphaRad), 0.5 * Math.sin(alphaRad), sep / 2];
    const diff = sub3(a2, a1);
    const nVec = cross3(b1, b2);
    const nNorm = norm3(nVec);
    const isParallel = nNorm < 1e-4;
    const stp = Math.abs(dot3(diff, nVec));
    const shortestD = isParallel ? norm3(cross3(diff, b1)) / norm3(b1) : stp / nNorm;
    const isCoplanar = isParallel || shortestD < 1e-3;
    const isIntersecting = !isParallel && shortestD < 1e-3;

    // Closest foot points P1 on L1 and P2 on L2
    const P1 = [0, 0, -sep / 2];
    const P2 = [0, 0, sep / 2];

    ctx.save();
    ctx.fillStyle = pal.surface;
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(10, 10, w - 20, h - 20, 10) : ctx.rect(10, 10, w - 20, h - 20);
    ctx.fill();
    ctx.stroke();

    const cx = w * 0.5;
    const cy = h * 0.54;
    const scale = Math.min(w, h) * 0.115;

    // 3D -> 2D isometric/camera projection (z is vertical up!)
    const cosY = Math.cos(yawRad);
    const sinY = Math.sin(yawRad);
    const cosP = Math.cos(pitchRad);
    const sinP = Math.sin(pitchRad);
    const proj = ([x, y, z]) => {
      const rx = x * cosY - y * sinY;
      const ry = x * sinY + y * cosY;
      const sx2 = cx + rx * scale;
      const sy2 = cy - (z * cosP - ry * sinP) * scale;
      return { x: sx2, y: sy2, depth: ry * cosP + z * sinP };
    };

    // Subtle 3D reference ground grid at z = -sep/2
    const gz = -sep / 2;
    ctx.strokeStyle = withAlpha(pal.inkMuted, pal.isDark ? 0.18 : 0.16);
    ctx.lineWidth = 1;
    for (let g = -3; g <= 3; g++) {
      const pA = proj([g, -3, gz]);
      const pB = proj([g, 3, gz]);
      ctx.beginPath();
      ctx.moveTo(pA.x, pA.y);
      ctx.lineTo(pB.x, pB.y);
      ctx.stroke();

      const pC = proj([-3, g, gz]);
      const pD = proj([3, g, gz]);
      ctx.beginPath();
      ctx.moveTo(pC.x, pC.y);
      ctx.lineTo(pD.x, pD.y);
      ctx.stroke();
    }

    // 3D Coordinate Axes (X, Y, Z)
    const origin = proj([0, 0, 0]);
    const axes = [
      { to: [3.4, 0, 0], label: 'X' },
      { to: [0, 3.4, 0], label: 'Y' },
      { to: [0, 0, 3.3], label: 'Z' },
    ];
    for (const ax of axes) {
      const end = proj(ax.to);
      drawArrow(ctx, origin.x, origin.y, end.x, end.y, pal.borderStrong, 1.25, 6);
      ctx.font = `600 10px ${FONT_MONO}`;
      ctx.fillStyle = pal.inkMuted;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(ax.label, end.x + (end.x - origin.x) * 0.08, end.y + (end.y - origin.y) * 0.08);
    }

    // Draw Line L1 (solid thick monochrome ink)
    const L = 3.2;
    const l1a = proj([-L * b1[0], -L * b1[1], -sep / 2]);
    const l1b = proj([L * b1[0], L * b1[1], -sep / 2]);
    drawArrow(ctx, l1a.x, l1a.y, l1b.x, l1b.y, pal.ink, 2.3, 8);
    ctx.font = `700 11px ${FONT_MONO}`;
    ctx.fillStyle = pal.ink;
    ctx.textAlign = 'left';
    ctx.fillText('L₁ (b₁)', l1b.x + 5, l1b.y);

    // Draw Line L2 (dashed monochrome ink-secondary/ink)
    const l2a = proj([-L * b2[0], -L * b2[1], sep / 2]);
    const l2b = proj([L * b2[0], L * b2[1], sep / 2]);
    drawArrow(ctx, l2a.x, l2a.y, l2b.x, l2b.y, pal.inkSecondary, 2.2, 8, [6, 3]);
    ctx.fillStyle = pal.inkSecondary;
    ctx.fillText('L₂ (b₂)', l2b.x + 5, l2b.y);

    // Twist angle α projection arc on lower plane
    if (state.alpha > 2) {
      ctx.save();
      ctx.strokeStyle = withAlpha(pal.inkMuted, 0.7);
      ctx.lineWidth = 1.2;
      ctx.setLineDash([2, 2]);
      const pRef = proj([1.6 * b2[0], 1.6 * b2[1], -sep / 2]);
      const p0 = proj(P1);
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(pRef.x, pRef.y);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      for (let i = 0; i <= 18; i++) {
        const t = (alphaRad * i) / 18;
        const pt = proj([1.15 * Math.cos(t), 1.15 * Math.sin(t), -sep / 2]);
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();
      ctx.restore();
    }

    // Glowing perpendicular Common-Normal Bridge segment P1 — P2
    const q1 = proj(P1);
    const q2 = proj(P2);
    const bridgeColor = isCoplanar ? pal.success : pal.danger;

    if (shortestD > 0.04) {
      // Soft outer glow
      ctx.save();
      ctx.strokeStyle = withAlpha(bridgeColor, pal.isDark ? 0.34 : 0.22);
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(q1.x, q1.y);
      ctx.lineTo(q2.x, q2.y);
      ctx.stroke();

      // Core bridge
      ctx.strokeStyle = bridgeColor;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(q1.x, q1.y);
      ctx.lineTo(q2.x, q2.y);
      ctx.stroke();

      // 3D-projected right-angle markers at P1 (with b1) and P2 (with b2)
      const sq = Math.min(0.45, sep * 0.32);
      const r1a = proj([sq * b1[0], sq * b1[1], -sep / 2]);
      const r1b = proj([sq * b1[0], sq * b1[1], -sep / 2 + sq]);
      const r1c = proj([0, 0, -sep / 2 + sq]);
      ctx.strokeStyle = bridgeColor;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(r1a.x, r1a.y);
      ctx.lineTo(r1b.x, r1b.y);
      ctx.lineTo(r1c.x, r1c.y);
      ctx.stroke();

      const r2a = proj([sq * b2[0], sq * b2[1], sep / 2]);
      const r2b = proj([sq * b2[0], sq * b2[1], sep / 2 - sq]);
      const r2c = proj([0, 0, sep / 2 - sq]);
      ctx.beginPath();
      ctx.moveTo(r2a.x, r2a.y);
      ctx.lineTo(r2b.x, r2b.y);
      ctx.lineTo(r2c.x, r2c.y);
      ctx.stroke();
      ctx.restore();

      drawDot(ctx, q1.x, q1.y, 4.4, bridgeColor, pal.surface, 1.5);
      drawDot(ctx, q2.x, q2.y, 4.4, bridgeColor, pal.surface, 1.5);

      const midX = (q1.x + q2.x) / 2;
      const midY = (q1.y + q2.y) / 2;
      drawPill(ctx, midX + 10, midY - 9, `d = ${fmt(shortestD, 2)}`, pal, 'left', bridgeColor);
    } else {
      drawDot(ctx, q1.x, q1.y, 6, pal.success, pal.surface, 2);
      drawPill(ctx, q1.x + 10, q1.y - 10, 'Intersection (d = 0) ✓', pal, 'left', pal.success);
    }

    const statusTxt = isIntersecting
      ? 'Coplanar · Intersecting (d = 0) ✓'
      : isParallel
      ? `Parallel Coplanar (d = ${fmt(shortestD, 2)})`
      : `Skew Non-Coplanar (d = ${fmt(shortestD, 2)})`;
    drawPill(ctx, 20, 16, `Yaw ${Math.round(state.yaw)}°  ·  α = ${Math.round(state.alpha)}°`, pal, 'left');
    drawPill(ctx, w - 20, 16, statusTxt, pal, 'right', isCoplanar ? pal.success : pal.danger);
    ctx.restore();

    kpis.set('dist', fmt(shortestD, 2), isParallel ? '|(a₂−a₁)×b₁| / |b₁|' : '|(a₂−a₁)·(b₁×b₂)| / |b₁×b₂|', isIntersecting ? 'success' : undefined);
    kpis.set('cross', fmt(nNorm, 3), `sin(${Math.round(state.alpha)}°)`);
    kpis.set('cop', isCoplanar ? 'Coplanar ✓' : 'Non-Coplanar', `STP = ${fmt(stp, 3)}`, isCoplanar ? 'success' : 'danger');
    kpis.set('rel', isIntersecting ? 'Intersecting' : isParallel ? 'Parallel' : 'Skew Lines', isIntersecting ? 'Meet at origin' : isParallel ? 'Zero twist (α = 0°)' : 'No intersection, non-parallel');
  }

  onRegister({
    redraw,
    reset() {
      Object.assign(state, defaults);
      for (const [k, v] of Object.entries(state)) ctrls[k].setValue(v);
      presetBar.setActive('skew');
      redraw();
    },
  });
  redraw();
}

// ============================================================================
// Mount / Registry Wiring for Part 3 (11 Mathematics Labs)
// ============================================================================
const LAB_INITIALIZERS_P3 = {
  'math-sets': initSetsLab,
  'math-seq': initSeqLab,
  'math-pnc': initPncLab,
  'math-binomial': initBinomialLab,
  'math-stats': initStatsLab,
  'math-trig': initTrigLab,
  'math-lines': initLinesLab,
  'math-lcd': initLcdLab,
  'math-indef': initIndefLab,
  'math-de': initDeLab,
  'math-3d': init3dLab,
};

export function mountConceptLabPart3(chapterId, containerEl) {
  unmountConceptLabPart3();

  if (!hasConceptLabPart3(chapterId) || !containerEl) {
    return false;
  }

  ensureLabStylesP3();

  const meta = CONCEPT_LAB_META_P3[chapterId];
  const initFn = LAB_INITIALIZERS_P3[chapterId];

  containerEl.innerHTML = '';
  const shell = el('section', 'lab-p3-shell');
  shell.setAttribute('data-lab-chapter', chapterId);

  const head = el('div', 'lab-head');
  const titleBox = el('div');
  const h2 = el('h2', '', meta.title);
  const sub = el('p', '', meta.subtitle);
  titleBox.append(h2, sub);

  const headRight = el('div', 'lab-p3-head-right');
  const formulaPill = el('span', 'lab-p3-formula', meta.formulaHint);
  const resetBtn = el('button', 'lab-p3-reset', 'Reset');
  resetBtn.type = 'button';
  headRight.append(formulaPill, resetBtn);
  head.append(titleBox, headRight);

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
  activeSessionP3 = session;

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
    if (activeSessionP3 === session && session.redraw) {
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
