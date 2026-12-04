// ============================================================================
// JEE Sprint '27 — Interactive Monochrome Physics, Chemistry & Maths Concept Labs
// Zero-dependency HTML5 2D Canvas Engine · Apple Monochrome & Titanium Palette
// ============================================================================

export const CONCEPT_LAB_META = {
  'phy-kinematics': {
    title: 'Projectile Motion & Complementary Range Lab',
    subtitle: 'Compare launch angle θ with its complementary ghost arc (90° − θ) hitting the exact same range R.',
    formulaHint: 'R = u²sin(2θ)/g  ·  H/R = ¼ tanθ',
  },
  'phy-ray-optics': {
    title: 'Thin Lens & Spherical Mirror Ray Tracer',
    subtitle: 'Trace principal rays under Cartesian sign convention to inspect real, virtual, inverted, and erect images.',
    formulaHint: 'Lens: 1/v − 1/u = 1/f  ·  Mirror: 1/v + 1/u = 1/f',
  },
  'phy-shm': {
    title: 'SHM & Reference Circle Phasor Lab',
    subtitle: 'Watch uniform circular motion project live onto displacement x(t) and velocity v(t) waveforms.',
    formulaHint: 'x = A sin(ωt + φ)  ·  v = Aω cos(ωt + φ)  ·  a = −ω²x',
  },
  'phy-ac': {
    title: 'Series LCR Resonance & Phasor Lab',
    subtitle: 'Sweep R, L, C, and driving frequency f to visualize sharp resonance, Q-factor, and impedance phase.',
    formulaHint: 'f₀ = 1/(2π√LC)  ·  Z = √(R² + (X_L − X_C)²)',
  },
  'phy-wave-optics': {
    title: 'YDSE Interference Fringe Pattern Lab',
    subtitle: 'Tune wavelength λ, slit separation d, and screen distance D to see real-time fringe spacing β.',
    formulaHint: 'β = λD/d  ·  I(y) = 4I₀ cos²(πdy / λD)',
  },
  'phy-modern': {
    title: 'Photoelectric Effect & Stopping Potential Lab',
    subtitle: 'Vary photon energy hν and intensity across metals to separate threshold φ₀ from saturation current.',
    formulaHint: 'K_max = hν − φ₀ = eV₀  ·  I_sat ∝ Intensity',
  },
  'math-conics': {
    title: 'Unified Conics Eccentricity Morph Lab',
    subtitle: 'Morph a single focus-directrix conic across Circle, Ellipse, Parabola, and Hyperbola via e = PF / PM.',
    formulaHint: 'r(θ) = l / (1 + e cosθ)  ·  PF / PM = e',
  },
  'math-def': {
    title: "Definite Integral & King's Property Area Lab",
    subtitle: "Inspect Riemann rectangles against exact area and verify King's mirror symmetry f(a + b − x).",
    formulaHint: '∫ₐᵇ f(x)dx = ∫ₐᵇ f(a + b − x)dx',
  },
  'phy-thermo': {
    title: 'Carnot & PV Cycle Work Lab',
    subtitle: 'Compare Isothermal, Adiabatic, Isobaric paths and the full Carnot loop with shaded work area and efficiency.',
    formulaHint: 'η = 1 − T_C/T_H  ·  PV^γ = const  ·  W = ∫ P dV',
  },
  'phy-capacitors': {
    title: 'RC Circuit Charging & Discharging Transient Lab',
    subtitle: 'Inspect exponential capacitor voltage V_C(t) and current i(t) curves across τ = RC (63.2% / 36.8%) milestones.',
    formulaHint: 'τ = RC  ·  V_C = V₀(1 − e⁻ᵗ/ᵀ)  ·  i = (V₀/R)e⁻ᵗ/ᵀ',
  },
  'phy-waves': {
    title: 'Standing Waves, Organ Pipes & Beats Lab',
    subtitle: 'Animate harmonic nodes (N) & antinodes (A) across strings and organ pipes, or live two-frequency beat envelopes.',
    formulaHint: 'Open/String: nv/2L  ·  Closed: (2k−1)v/4L  ·  f_b = |f₁−f₂|',
  },
  'phy-electrostatics': {
    title: '2-Charge Electric Field & Potential Axis Lab',
    subtitle: 'Visualize 2D field cues, axial E(x) & V(x) curves, and exact equilibrium null points along the line joining charges.',
    formulaHint: 'E = kq/r²  ·  V = kq/r  ·  Null: q₁/r₁² + q₂/r₂² = 0',
  },
  'phy-gravitation': {
    title: 'Kepler Elliptical Orbit & g(r) Profile Lab',
    subtitle: 'Watch equal-area Kepler sweeping around the Sun focus or explore Earth gravity g(r) across depth and altitude.',
    formulaHint: 'v_max/v_min = (1+e)/(1−e)  ·  g_in ∝ r  ·  g_out ∝ 1/r²',
  },
  'chem-kinetics': {
    title: '0th, 1st & 2nd Order Kinetics Decay Lab',
    subtitle: 'Compare linear (0th), exponential (1st), and hyperbolic (2nd) decay with Arrhenius temperature scaling & half-lives.',
    formulaHint: '0th: [A]₀/2k  ·  1st: ln2/k  ·  2nd: 1/(k[A]₀)',
  },
  'chem-equilibrium': {
    title: 'Acid-Base Titration & Henderson Buffer pH Lab',
    subtitle: 'Trace pH vs titrant volume to inspect the Henderson buffer zone (pKₐ ± 1), equivalence pH, and indicator choice.',
    formulaHint: 'pH = pKₐ + log([A⁻]/[HA])  ·  Half-Eq: pH = pKₐ',
  },
  'math-complex': {
    title: 'Argand Plane n-th Roots of Unity & Rotation Lab',
    subtitle: 'Plot z = r e^(iθ), its rotated square z², and all n-th roots forming a crisp regular n-gon on the Argand plane.',
    formulaHint: 'w_k = r^(1/n) e^(i(θ+2πk)/n)  ·  Σ w_k = 0',
  },
  'math-vectors': {
    title: 'Vector Dot, Cross & Projection Visualizer',
    subtitle: 'Explore parallelogram area |a × b|, orthogonal projection |a|cosθ, and dot-product sign across 0°–180°.',
    formulaHint: 'a·b = |a||b|cosθ  ·  |a×b| = |a||b|sinθ  ·  Proj = |a|cosθ',
  },
  'math-prob': {
    title: 'Binomial Distribution B(n, p) Lab',
    subtitle: 'Inspect discrete probabilities P(X = k), mean μ = np, mode, and ±1σ spread across trial count n and probability p.',
    formulaHint: 'P(X=k) = ⁿCₖ pᵏ(1−p)ⁿ⁻ᵏ  ·  μ = np  ·  σ = √(npq)',
  },
};

export function hasConceptLab(chapterId) {
  return Boolean(chapterId && Object.prototype.hasOwnProperty.call(CONCEPT_LAB_META, chapterId));
}

// ----------------------------------------------------------------------------
// Lifecycle Management (zero leaks across navigation & re-mounts)
// ----------------------------------------------------------------------------
let activeSession = null;

export function unmountConceptLab() {
  if (!activeSession) return;
  const s = activeSession;
  activeSession = null;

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
// Self-Contained Apple Monochrome & Titanium Styles (injected once)
// ----------------------------------------------------------------------------
const STYLE_TAG_ID = 'concept-labs-monochrome-styles';

function ensureLabStyles() {
  if (typeof document === 'undefined') return;
  if (document.getElementById(STYLE_TAG_ID)) return;

  const style = document.createElement('style');
  style.id = STYLE_TAG_ID;
  style.textContent = `
.clab-shell {
  background: var(--surface, #FFFFFF);
  border: 1px solid var(--border, #E6E6E9);
  border-radius: var(--radius-lg, 18px);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  color: var(--ink, #000000);
}
.clab-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  flex-wrap: wrap;
}
.clab-title-wrap {
  min-width: 0;
  flex: 1 1 240px;
}
.clab-title {
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--ink, #000000);
  line-height: 1.25;
}
.clab-sub {
  font-size: 12.5px;
  color: var(--ink-secondary, #66666E);
  margin-top: 3px;
  line-height: 1.4;
}
.clab-head-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.clab-formula-pill {
  font-family: "SF Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 11px;
  color: var(--ink-secondary, #66666E);
  background: var(--surface-subtle, #F4F4F6);
  border: 1px solid var(--border, #E6E6E9);
  border-radius: 999px;
  padding: 4px 10px;
  white-space: nowrap;
}
.clab-reset-btn {
  appearance: none;
  border: 1px solid var(--border-strong, #D6D6DC);
  background: var(--surface, #FFFFFF);
  color: var(--ink, #000000);
  font-size: 11.5px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
  cursor: pointer;
  transition: background 0.15s ease, opacity 0.15s ease;
}
.clab-reset-btn:hover {
  background: var(--surface-hover, #E6E6E9);
}
.clab-canvas-wrap {
  position: relative;
  width: 100%;
  border-radius: var(--radius, 14px);
  border: 1px solid var(--border, #E6E6E9);
  background: var(--surface-subtle, #F4F4F6);
  overflow: hidden;
}
.lab-canvas {
  display: block;
  width: 100%;
  height: 256px;
}
.clab-controls {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.clab-seg-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}
.clab-seg-group {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 3px;
  padding: 3px;
  border-radius: 11px;
  background: var(--surface-subtle, #F4F4F6);
  border: 1px solid var(--border, #E6E6E9);
}
.clab-seg-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--ink-secondary, #66666E);
  font-size: 12px;
  font-weight: 600;
  padding: 5px 10px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}
.clab-seg-btn:hover {
  color: var(--ink, #000000);
}
.clab-seg-btn.is-active {
  background: var(--primary, #000000);
  color: var(--primary-ink, #FFFFFF);
}
.clab-action-btn {
  appearance: none;
  border: 1px solid var(--border-strong, #D6D6DC);
  background: var(--surface, #FFFFFF);
  color: var(--ink, #000000);
  font-size: 12px;
  font-weight: 600;
  padding: 5px 12px;
  border-radius: 9px;
  cursor: pointer;
  transition: background 0.15s ease;
}
.clab-action-btn:hover {
  background: var(--surface-hover, #E6E6E9);
}
.clab-action-btn.is-primary {
  background: var(--primary, #000000);
  color: var(--primary-ink, #FFFFFF);
  border-color: var(--primary, #000000);
}
.clab-slider-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 10px 14px;
}
.clab-slider-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
  background: var(--surface-subtle, #F4F4F6);
  border: 1px solid var(--border, #E6E6E9);
  border-radius: 11px;
  padding: 8px 11px;
}
.clab-slider-top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 6px;
}
.clab-slider-label {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--ink-secondary, #66666E);
}
.clab-slider-val {
  font-family: "SF Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 12px;
  font-weight: 700;
  color: var(--ink, #000000);
  font-variant-numeric: tabular-nums;
}
.clab-range {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 4px;
  border-radius: 999px;
  background: var(--border-strong, #D6D6DC);
  outline: none;
  cursor: pointer;
}
.clab-range::-webkit-slider-thumb {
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
.clab-range::-moz-range-thumb {
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: var(--ink, #000000);
  border: 2px solid var(--surface, #FFFFFF);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.28);
  cursor: pointer;
}
.clab-kpi-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
}
.clab-kpi {
  background: var(--surface-subtle, #F4F4F6);
  border: 1px solid var(--border, #E6E6E9);
  border-radius: 11px;
  padding: 8px 10px;
  min-width: 0;
}
.clab-kpi-label {
  font-size: 10.5px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--ink-muted, #9999A1);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.clab-kpi-val {
  font-family: "SF Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 13.5px;
  font-weight: 700;
  color: var(--ink, #000000);
  font-variant-numeric: tabular-nums;
  margin-top: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.clab-kpi-val.is-success { color: var(--success, #248A3D); }
.clab-kpi-val.is-danger { color: var(--danger, #D70015); }
.clab-kpi-sub {
  font-size: 10.5px;
  color: var(--ink-secondary, #66666E);
  margin-top: 1px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
@media (max-width: 680px) {
  .clab-kpi-strip {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .clab-formula-pill {
    white-space: normal;
  }
}
`;
  document.head.appendChild(style);
}

// ----------------------------------------------------------------------------
// Live Palette & Canvas Drawing Utilities
// ----------------------------------------------------------------------------
const FONT_SANS = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", sans-serif';
const FONT_MONO = '"SF Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';

function getPalette() {
  const root = document.documentElement;
  const cs = getComputedStyle(root);
  const read = (name, fallback) => {
    const val = cs.getPropertyValue(name);
    return val && val.trim() ? val.trim() : fallback;
  };
  const isDark = root.getAttribute('data-theme') === 'dark';
  return {
    isDark,
    ink: read('--ink', isDark ? '#F4F4F6' : '#000000'),
    inkSecondary: read('--ink-secondary', isDark ? '#9999A1' : '#66666E'),
    inkMuted: read('--ink-muted', isDark ? '#66666E' : '#9999A1'),
    borderStrong: read('--border-strong', isDark ? 'rgba(230,230,233,0.20)' : '#D6D6DC'),
    border: read('--border', isDark ? 'rgba(230,230,233,0.11)' : '#E6E6E9'),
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
    if (hex.length === 3) {
      hex = hex.split('').map((ch) => ch + ch).join('');
    }
    if (hex.length === 6) {
      const r = parseInt(hex.slice(0, 2), 16);
      const g = parseInt(hex.slice(2, 4), 16);
      const b = parseInt(hex.slice(4, 6), 16);
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
  }
  const rgbMatch = c.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);
  if (rgbMatch) {
    return `rgba(${rgbMatch[1]}, ${rgbMatch[2]}, ${rgbMatch[3]}, ${alpha})`;
  }
  return c;
}

function setupCanvas(canvas, cssHeight) {
  const parent = canvas.parentElement;
  const cssWidth = Math.max(Math.floor((parent && parent.clientWidth) || canvas.clientWidth || 560), 260);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const targetW = Math.round(cssWidth * dpr);
  const targetH = Math.round(cssHeight * dpr);

  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }
  canvas.style.height = `${cssHeight}px`;

  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w: cssWidth, h: cssHeight, dpr };
}

function clearCanvas(ctx, w, h, pal) {
  ctx.fillStyle = pal.surfaceSubtle;
  ctx.fillRect(0, 0, w, h);
}

function drawArrowHead(ctx, x1, y1, x2, y2, size, color) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - size * Math.cos(ang - 0.42), y2 - size * Math.sin(ang - 0.42));
  ctx.lineTo(x2 - size * Math.cos(ang + 0.42), y2 - size * Math.sin(ang + 0.42));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawDot(ctx, x, y, r, fill, stroke, strokeW = 1.5) {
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

function drawPillTag(ctx, x, y, text, pal, align = 'left', accentColor = null) {
  ctx.save();
  ctx.font = `600 10.5px ${FONT_MONO}`;
  const padX = 7;
  const h = 19;
  const tw = ctx.measureText(text).width;
  const bw = tw + padX * 2;
  let bx = x;
  if (align === 'right') bx = x - bw;
  else if (align === 'center') bx = x - bw / 2;

  ctx.fillStyle = withAlpha(pal.surface, 0.9);
  ctx.strokeStyle = accentColor ? withAlpha(accentColor, 0.55) : pal.borderStrong;
  ctx.lineWidth = 1;
  ctx.beginPath();
  const r = 6;
  ctx.moveTo(bx + r, y);
  ctx.lineTo(bx + bw - r, y);
  ctx.quadraticCurveTo(bx + bw, y, bx + bw, y + r);
  ctx.lineTo(bx + bw, y + h - r);
  ctx.quadraticCurveTo(bx + bw, y + h, bx + bw - r, y + h);
  ctx.lineTo(bx + r, y + h);
  ctx.quadraticCurveTo(bx, y + h, bx, y + h - r);
  ctx.lineTo(bx, y + r);
  ctx.quadraticCurveTo(bx, y, bx + r, y);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = accentColor || pal.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, bx + padX, y + h / 2 + 0.5);
  ctx.restore();
}

// ----------------------------------------------------------------------------
// UI Builders (Sliders, Segmented Controls, KPI Strip)
// ----------------------------------------------------------------------------
function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function buildKpiStrip(container, defs) {
  const strip = createEl('div', 'clab-kpi-strip');
  const refs = {};
  for (const def of defs) {
    const card = createEl('div', 'clab-kpi');
    const lbl = createEl('div', 'clab-kpi-label', def.label);
    const val = createEl('div', 'clab-kpi-val', '—');
    const sub = createEl('div', 'clab-kpi-sub', def.sub || '');
    card.append(lbl, val, sub);
    strip.appendChild(card);
    refs[def.key] = { val, sub };
  }
  container.appendChild(strip);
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

function buildSliders(parent, specs, onChange) {
  const grid = createEl('div', 'clab-slider-grid');
  const controls = {};
  for (const sp of specs) {
    const item = createEl('div', 'clab-slider-item');
    const top = createEl('div', 'clab-slider-top');
    const label = createEl('label', 'clab-slider-label', sp.label);
    const valEl = createEl('span', 'clab-slider-val', sp.format(sp.value));
    top.append(label, valEl);

    const input = createEl('input', 'clab-range');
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

    item.append(top, input);
    grid.appendChild(item);
    controls[sp.key] = {
      input,
      valEl,
      setValue(v) {
        input.value = String(v);
        valEl.textContent = sp.format(v);
      },
    };
  }
  parent.appendChild(grid);
  return controls;
}

function buildSegmented(parent, options, activeValue, onSelect, extraButtons = []) {
  const row = createEl('div', 'clab-seg-row');
  const group = createEl('div', 'clab-seg-group');
  const buttons = new Map();

  for (const opt of options) {
    const btn = createEl('button', 'clab-seg-btn', opt.label);
    btn.type = 'button';
    if (opt.value === activeValue) btn.classList.add('is-active');
    btn.addEventListener('click', () => {
      for (const [val, b] of buttons) {
        b.classList.toggle('is-active', val === opt.value);
      }
      onSelect(opt.value);
    });
    buttons.set(opt.value, btn);
    group.appendChild(btn);
  }
  row.appendChild(group);

  if (extraButtons.length) {
    const right = createEl('div');
    right.style.display = 'flex';
    right.style.gap = '6px';
    right.style.flexWrap = 'wrap';
    for (const eb of extraButtons) {
      right.appendChild(eb);
    }
    row.appendChild(right);
  }

  parent.appendChild(row);
  return {
    setActive(val) {
      for (const [k, b] of buttons) {
        b.classList.toggle('is-active', k === val);
      }
    },
  };
}

// ============================================================================
// LAB 1: phy-kinematics — Projectile Motion & Complementary Range Lab
// ============================================================================
function initKinematicsLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { u: 35, theta: 35, g: 9.8 };
  const state = { ...defaults };

  const seg = buildSegmented(
    controlsEl,
    [
      { label: 'g = 9.8 m/s²', value: 9.8 },
      { label: 'g = 10 m/s²', value: 10 },
    ],
    state.g,
    (v) => {
      state.g = v;
      draw();
    }
  );

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'u', label: 'Launch Speed u', min: 10, max: 60, step: 1, value: state.u, format: (v) => `${v} m/s` },
      { key: 'theta', label: 'Launch Angle θ', min: 5, max: 85, step: 1, value: state.theta, format: (v) => `${v}°` },
    ],
    (key, val) => {
      state[key] = val;
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'hmax', label: 'Max Height H' },
    { key: 'tof', label: 'Time of Flight T' },
    { key: 'range', label: 'Range R (Same for θc)' },
    { key: 'ratio', label: 'H / R (= ¼ tan θ)' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 256);
    clearCanvas(ctx, w, h, pal);

    const { u, theta, g } = state;
    const rad = (theta * Math.PI) / 180;
    const compDeg = 90 - theta;
    const compRad = (compDeg * Math.PI) / 180;

    const T = (2 * u * Math.sin(rad)) / g;
    const H = (u * u * Math.sin(rad) * Math.sin(rad)) / (2 * g);
    const R = (u * u * Math.sin(2 * rad)) / g;
    const Hc = (u * u * Math.sin(compRad) * Math.sin(compRad)) / (2 * g);
    const Tc = (2 * u * Math.sin(compRad)) / g;
    const ratio = H / (R || 1);

    const padL = 44;
    const padR = 24;
    const padT = 26;
    const padB = 34;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    // Envelope scale based on current speed u so sweeping θ visibly morphs within R_max = u²/g
    const maxWorldX = Math.max((u * u) / g, 10) * 1.08;
    const maxWorldY = Math.max((u * u) / (2 * g), 5) * 1.16;

    const toX = (x) => padL + (x / maxWorldX) * plotW;
    const toY = (y) => h - padB - (y / maxWorldY) * plotH;

    // Subtle grid lines
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    for (let i = 1; i <= 4; i++) {
      const gy = padT + (plotH * i) / 4;
      ctx.beginPath();
      ctx.moveTo(padL, gy);
      ctx.lineTo(w - padR, gy);
      ctx.stroke();
    }

    // Axes
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(padL, padT - 4);
    ctx.lineTo(padL, h - padB);
    ctx.lineTo(w - padR + 4, h - padB);
    ctx.stroke();

    // Axis labels
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `500 10px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${maxWorldY.toFixed(0)}m`, padL - 6, padT + 4);
    ctx.fillText(`${(maxWorldY / 2).toFixed(0)}m`, padL - 6, padT + plotH / 2);
    ctx.fillText('0', padL - 6, h - padB);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('0', padL, h - padB + 6);
    ctx.fillText(`${(maxWorldX / 2).toFixed(0)}m`, toX(maxWorldX / 2), h - padB + 6);
    ctx.fillText(`${maxWorldX.toFixed(0)}m`, toX(maxWorldX), h - padB + 6);

    const drawArc = (angRad, dashed, strokeColor, lineWidth) => {
      const vx = u * Math.cos(angRad);
      const vy = u * Math.sin(angRad);
      const tFlight = (2 * vy) / g;
      ctx.save();
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = lineWidth;
      if (dashed) ctx.setLineDash([5, 4]);
      ctx.beginPath();
      const steps = 80;
      for (let i = 0; i <= steps; i++) {
        const t = (tFlight * i) / steps;
        const x = vx * t;
        const y = vy * t - 0.5 * g * t * t;
        const px = toX(x);
        const py = toY(Math.max(0, y));
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    };

    // Ghost complementary arc (90° - θ)
    if (Math.abs(compDeg - theta) > 0.5) {
      drawArc(compRad, true, pal.inkMuted, 1.75);
      const cxApex = toX(R / 2);
      const cyApex = toY(Hc);
      drawDot(ctx, cxApex, cyApex, 3.2, pal.surface, pal.inkMuted, 1.5);
      ctx.fillStyle = pal.inkMuted;
      ctx.font = `600 10px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText(`90°−θ (${compDeg}°): H=${Hc.toFixed(1)}m`, cxApex, Math.max(padT + 10, cyApex - 6));
    }

    // Main trajectory arc
    drawArc(rad, false, pal.ink, 2.4);

    // Apex drop line + marker for primary arc
    const apexX = toX(R / 2);
    const apexY = toY(H);
    ctx.save();
    ctx.strokeStyle = withAlpha(pal.ink, 0.25);
    ctx.setLineDash([3, 3]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(apexX, apexY);
    ctx.lineTo(apexX, toY(0));
    ctx.stroke();
    ctx.restore();

    drawDot(ctx, apexX, apexY, 4, pal.ink, pal.surface, 1.5);
    ctx.fillStyle = pal.ink;
    ctx.font = `700 10.5px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    const apexLabelY = Math.abs(apexY - toY(Hc)) < 16 && H < Hc ? apexY + 14 : apexY - 6;
    ctx.fillText(`H = ${H.toFixed(1)}m`, apexX, Math.max(padT + 10, apexLabelY));

    // Shared landing range marker
    const landX = toX(R);
    const landY = toY(0);
    drawDot(ctx, landX, landY, 4.5, pal.success, pal.surface, 1.5);
    ctx.fillStyle = pal.success;
    ctx.font = `700 10.5px ${FONT_MONO}`;
    ctx.textAlign = landX > w - 70 ? 'right' : 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`R=${R.toFixed(1)}m`, landX, landY - 8);

    // Launch vector & angle arc at origin
    const vecLen = 36;
    const ox = toX(0);
    const oy = toY(0);
    const vx2 = ox + vecLen * Math.cos(rad);
    const vy2 = oy - vecLen * Math.sin(rad);
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(vx2, vy2);
    ctx.stroke();
    drawArrowHead(ctx, ox, oy, vx2, vy2, 7, pal.ink);

    ctx.strokeStyle = pal.inkSecondary;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(ox, oy, 18, -rad, 0);
    ctx.stroke();

    // Legend top-right
    drawPillTag(ctx, w - 12, 10, `— θ=${theta}°   -- ${compDeg}°`, pal, 'right');

    // Update KPIs
    kpis.set('hmax', `${H.toFixed(2)} m`, `Ghost Hc = ${Hc.toFixed(1)} m`);
    kpis.set('tof', `${T.toFixed(2)} s`, `Ghost Tc = ${Tc.toFixed(2)} s`);
    kpis.set('range', `${R.toFixed(2)} m`, theta === 45 ? 'Max Range (θ = 45°)' : `Equal at ${compDeg}°`, theta === 45 ? 'success' : null);
    kpis.set('ratio', `${ratio.toFixed(3)}`, `¼ tan(${theta}°) = ${(0.25 * Math.tan(rad)).toFixed(3)}`);
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults);
      seg.setActive(state.g);
      sliders.u.setValue(state.u);
      sliders.theta.setValue(state.theta);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 2: phy-ray-optics — Thin Lens & Spherical Mirror Ray Tracer
// ============================================================================
function initRayOpticsLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { mode: 'convex-lens', fAbs: 20, uAbs: 35 };
  const state = { ...defaults };

  const seg = buildSegmented(
    controlsEl,
    [
      { label: 'Convex Lens', value: 'convex-lens' },
      { label: 'Concave Lens', value: 'concave-lens' },
      { label: 'Concave Mirror', value: 'concave-mirror' },
      { label: 'Convex Mirror', value: 'convex-mirror' },
    ],
    state.mode,
    (v) => {
      state.mode = v;
      draw();
    }
  );

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'fAbs', label: 'Focal Length |f|', min: 10, max: 40, step: 1, value: state.fAbs, format: (v) => `${v} cm` },
      { key: 'uAbs', label: 'Object Distance |u|', min: 10, max: 90, step: 1, value: state.uAbs, format: (v) => `${v} cm` },
    ],
    (key, val) => {
      state[key] = val;
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'v', label: 'Image Distance v' },
    { key: 'm', label: 'Magnification m' },
    { key: 'nature', label: 'Image Nature' },
    { key: 'orient', label: 'Orientation & Size' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 256);
    clearCanvas(ctx, w, h, pal);

    const { mode, fAbs, uAbs } = state;
    const isLens = mode === 'convex-lens' || mode === 'concave-lens';
    const isConvex = mode === 'convex-lens' || mode === 'convex-mirror';

    // Cartesian sign convention (object on left: u = -uAbs)
    const u = -uAbs;
    const f =
      mode === 'convex-lens' || mode === 'convex-mirror'
        ? +fAbs
        : -fAbs;

    const invV = isLens ? 1 / f + 1 / u : 1 / f - 1 / u;
    const atInfinity = Math.abs(invV) < 1e-4;
    const v = atInfinity ? Infinity : 1 / invV;
    const m = atInfinity ? Infinity : isLens ? v / u : -v / u;
    const isReal = atInfinity ? false : isLens ? v > 0 : v < 0;

    const midX = w * 0.5;
    const midY = h * 0.54;
    const worldHalfX = 105; // cm from center to each edge
    const pxPerCm = (w * 0.45) / worldHalfX;
    const objH = 44; // px height of object arrow

    const toX = (cm) => midX + cm * pxPerCm;

    // Principal axis
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(14, midY);
    ctx.lineTo(w - 14, midY);
    ctx.stroke();

    // Draw Optical Element at center (midX)
    const elH = 82;
    ctx.save();
    if (isLens) {
      ctx.fillStyle = withAlpha(pal.ink, pal.isDark ? 0.12 : 0.06);
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      if (isConvex) {
        ctx.moveTo(midX, midY - elH);
        ctx.quadraticCurveTo(midX + 16, midY, midX, midY + elH);
        ctx.quadraticCurveTo(midX - 16, midY, midX, midY - elH);
      } else {
        ctx.moveTo(midX - 9, midY - elH);
        ctx.lineTo(midX + 9, midY - elH);
        ctx.quadraticCurveTo(midX + 1, midY, midX + 9, midY + elH);
        ctx.lineTo(midX - 9, midY + elH);
        ctx.quadraticCurveTo(midX - 1, midY, midX - 9, midY - elH);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Optical center dashed vertical plane
      ctx.strokeStyle = withAlpha(pal.inkMuted, 0.5);
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(midX, midY - elH - 8);
      ctx.lineTo(midX, midY + elH + 8);
      ctx.stroke();
    } else {
      // Spherical mirror (reflecting face on left, silvered hatches on right)
      const curveBulge = mode === 'concave-mirror' ? 14 : -14;
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(midX - curveBulge * 0.6, midY - elH);
      ctx.quadraticCurveTo(midX + curveBulge, midY, midX - curveBulge * 0.6, midY + elH);
      ctx.stroke();

      // Silvered hatching on back (right side)
      ctx.strokeStyle = pal.inkMuted;
      ctx.lineWidth = 1;
      for (let t = 0.08; t <= 0.92; t += 0.07) {
        const y = midY - elH + t * 2 * elH;
        const uNorm = (y - midY) / elH;
        const x = midX + curveBulge * (1 - uNorm * uNorm) - curveBulge * 0.6 * uNorm * uNorm;
        ctx.beginPath();
        ctx.moveTo(x + 1, y);
        ctx.lineTo(x + 8, y - 5);
        ctx.stroke();
      }
    }
    ctx.restore();

    // Draw F and 2F/C ticks
    const markTick = (cm, label) => {
      const tx = toX(cm);
      if (tx < 18 || tx > w - 18) return;
      drawDot(ctx, tx, midY, 2.8, pal.inkSecondary, null);
      ctx.fillStyle = pal.inkSecondary;
      ctx.font = `600 9.5px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(label, tx, midY + 6);
    };

    if (isLens) {
      markTick(-fAbs, 'F');
      markTick(-2 * fAbs, '2F');
      markTick(fAbs, "F'");
      markTick(2 * fAbs, "2F'");
    } else if (mode === 'concave-mirror') {
      markTick(-fAbs, 'F');
      markTick(-2 * fAbs, 'C');
    } else {
      markTick(fAbs, 'F');
      markTick(2 * fAbs, 'C');
    }

    // Object arrow at u = -uAbs
    const objX = toX(u);
    const objTopY = midY - objH;
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(objX, midY);
    ctx.lineTo(objX, objTopY);
    ctx.stroke();
    drawArrowHead(ctx, objX, midY, objX, objTopY, 8, pal.ink);
    ctx.fillStyle = pal.ink;
    ctx.font = `700 10.5px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText('O', objX, objTopY - 4);

    // Helper: draw ray segment with optional midpoint arrowhead
    const drawRay = (x1, y1, x2, y2, color, dashed = false, arrow = false) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = dashed ? 1.25 : 1.6;
      if (dashed) ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.restore();
      if (arrow) {
        const mx = x1 + (x2 - x1) * 0.55;
        const my = y1 + (y2 - y1) * 0.55;
        drawArrowHead(ctx, x1, y1, mx, my, 6, color);
      }
    };

    // Helper: project a line from (x0, y0) with slope dy/dx to target x
    const rayYAt = (x0, y0, dx, dy, targetX) => y0 + ((targetX - x0) * dy) / (dx || 1e-6);

    const ray1Color = pal.ink;
    const ray2Color = pal.inkSecondary;
    const extColor = pal.inkMuted;

    // Principal Ray 1: Parallel from object tip to element at (midX, objTopY)
    drawRay(objX, objTopY, midX, objTopY, ray1Color, false, true);

    if (mode === 'convex-lens') {
      const fX = toX(fAbs);
      const dx = fX - midX;
      const dy = midY - objTopY;
      const endX = w - 12;
      drawRay(midX, objTopY, endX, rayYAt(midX, objTopY, dx, dy, endX), ray1Color, false, true);
      if (!atInfinity && !isReal) {
        const imgX = toX(v);
        const imgY = midY - m * objH;
        drawRay(midX, objTopY, Math.max(12, imgX), rayYAt(midX, objTopY, dx, dy, Math.max(12, imgX)), extColor, true, false);
        void imgY;
      }
    } else if (mode === 'concave-lens') {
      const fX = toX(-fAbs);
      const dx = midX - fX;
      const dy = objTopY - midY;
      const endX = w - 12;
      drawRay(midX, objTopY, endX, rayYAt(midX, objTopY, dx, dy, endX), ray1Color, false, true);
      drawRay(midX, objTopY, fX, midY, extColor, true, false);
    } else if (mode === 'concave-mirror') {
      const fX = toX(-fAbs);
      const dx = fX - midX;
      const dy = midY - objTopY;
      const endX = 12;
      drawRay(midX, objTopY, endX, rayYAt(midX, objTopY, dx, dy, endX), ray1Color, false, true);
      if (!atInfinity && !isReal) {
        const extX = Math.min(w - 12, toX(v));
        drawRay(midX, objTopY, extX, rayYAt(midX, objTopY, dx, dy, extX), extColor, true, false);
      }
    } else {
      // convex-mirror: reflects diverging from right focus (+fAbs)
      const fX = toX(fAbs);
      const dx = midX - fX;
      const dy = objTopY - midY;
      const endX = 12;
      drawRay(midX, objTopY, endX, rayYAt(midX, objTopY, dx, dy, endX), ray1Color, false, true);
      drawRay(midX, objTopY, fX, midY, extColor, true, false);
    }

    // Principal Ray 2: Through optical center (lens) or pole reflection (mirror)
    if (isLens) {
      const dx = midX - objX;
      const dy = midY - objTopY;
      const endX = w - 12;
      drawRay(objX, objTopY, midX, midY, ray2Color, false, true);
      drawRay(midX, midY, endX, rayYAt(midX, midY, dx, dy, endX), ray2Color, false, true);
      if (!atInfinity && !isReal && v < u) {
        const extX = Math.max(12, toX(v));
        drawRay(objX, objTopY, extX, rayYAt(midX, midY, dx, dy, extX), extColor, true, false);
      }
    } else {
      // Mirror: strikes pole (midX, midY) and reflects symmetrically across principal axis
      drawRay(objX, objTopY, midX, midY, ray2Color, false, true);
      const dx = objX - midX; // negative
      const dy = midY - objTopY; // positive (downward on left)
      const endX = 12;
      drawRay(midX, midY, endX, rayYAt(midX, midY, dx, dy, endX), ray2Color, false, true);
      if (!atInfinity && !isReal) {
        const extX = Math.min(w - 12, toX(v));
        drawRay(midX, midY, extX, rayYAt(midX, midY, dx, dy, extX), extColor, true, false);
      }
    }

    // Draw Image Arrow (if finite & inside reasonable canvas range)
    if (!atInfinity) {
      const rawImgX = toX(v);
      const imgInBounds = rawImgX >= 14 && rawImgX <= w - 14;
      if (imgInBounds) {
        const clampedM = Math.max(-2.1, Math.min(2.1, m));
        const imgTopY = midY - clampedM * objH;
        const imgColor = isReal ? pal.success : pal.danger;

        ctx.save();
        ctx.strokeStyle = imgColor;
        ctx.lineWidth = 2.4;
        if (!isReal) ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(rawImgX, midY);
        ctx.lineTo(rawImgX, imgTopY);
        ctx.stroke();
        ctx.restore();
        drawArrowHead(ctx, rawImgX, midY, rawImgX, imgTopY, 8, imgColor);

        ctx.fillStyle = imgColor;
        ctx.font = `700 10.5px ${FONT_MONO}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = clampedM >= 0 ? 'bottom' : 'top';
        ctx.fillText('I', rawImgX, clampedM >= 0 ? imgTopY - 4 : imgTopY + 4);
      } else {
        const side = rawImgX > w - 14 ? 'right' : 'left';
        drawPillTag(
          ctx,
          side === 'right' ? w - 12 : 12,
          h - 28,
          `Image off-frame: v = ${v > 0 ? '+' : ''}${v.toFixed(1)} cm`,
          pal,
          side
        );
      }
    } else {
      drawPillTag(ctx, w / 2, 12, 'Object at Focus → Parallel Rays (Image at ∞)', pal, 'center');
    }

    // Top badges
    drawPillTag(ctx, 12, 10, `f = ${f > 0 ? '+' : ''}${f} cm · u = ${u} cm`, pal, 'left');
    if (!atInfinity) {
      drawPillTag(
        ctx,
        w - 12,
        10,
        isReal ? 'REAL IMAGE' : 'VIRTUAL IMAGE',
        pal,
        'right',
        isReal ? pal.success : pal.danger
      );
    }

    // Update KPIs
    if (atInfinity) {
      kpis.set('v', '∞', 'Emergent rays parallel');
      kpis.set('m', '∞', 'Highly magnified');
      kpis.set('nature', 'At Infinity', 'Object placed at Focus');
      kpis.set('orient', 'Parallel Rays', 'No finite intersection');
    } else {
      const sizeWord = Math.abs(Math.abs(m) - 1) < 0.05 ? 'Same Size' : Math.abs(m) > 1 ? 'Magnified' : 'Diminished';
      kpis.set('v', `${v > 0 ? '+' : ''}${v.toFixed(1)} cm`, isLens ? (v > 0 ? 'Right of lens' : 'Left of lens') : (v < 0 ? 'In front of mirror' : 'Behind mirror'));
      kpis.set('m', `${m > 0 ? '+' : ''}${m.toFixed(2)}×`, `|hᵢ / hₒ| = ${Math.abs(m).toFixed(2)}`);
      kpis.set('nature', isReal ? 'Real' : 'Virtual', isReal ? 'Solid ray intersection' : 'Dashed back-extension', isReal ? 'success' : 'danger');
      kpis.set('orient', m < 0 ? 'Inverted' : 'Erect', sizeWord);
    }
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults);
      seg.setActive(state.mode);
      sliders.fAbs.setValue(state.fAbs);
      sliders.uAbs.setValue(state.uAbs);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 3: phy-shm — SHM & Reference Circle Phasor Lab (Animated)
// ============================================================================
function initShmLab({ canvas, controlsEl, kpiEl, onRegister, session }) {
  const defaults = { A: 2.0, omega: 1.8, phiDeg: 30 };
  const state = { ...defaults, t: 0, playing: true };

  const playBtn = createEl('button', 'clab-action-btn is-primary', 'Pause');
  playBtn.type = 'button';
  const zeroBtn = createEl('button', 'clab-action-btn', 't = 0');
  zeroBtn.type = 'button';

  playBtn.addEventListener('click', () => {
    state.playing = !state.playing;
    playBtn.textContent = state.playing ? 'Pause' : 'Play';
    playBtn.classList.toggle('is-primary', state.playing);
  });

  zeroBtn.addEventListener('click', () => {
    state.t = 0;
    draw();
  });

  const topRow = createEl('div', 'clab-seg-row');
  const note = createEl('span', 'clab-slider-label', 'Live phasor projection: solid x(t) · dashed v(t)');
  const btnWrap = createEl('div');
  btnWrap.style.display = 'flex';
  btnWrap.style.gap = '6px';
  btnWrap.append(playBtn, zeroBtn);
  topRow.append(note, btnWrap);
  controlsEl.appendChild(topRow);

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'A', label: 'Amplitude A', min: 0.5, max: 3.0, step: 0.1, value: state.A, format: (v) => `${v.toFixed(1)} m` },
      { key: 'omega', label: 'Angular Freq ω', min: 0.5, max: 4.0, step: 0.1, value: state.omega, format: (v) => `${v.toFixed(1)} rad/s` },
      { key: 'phiDeg', label: 'Initial Phase φ', min: 0, max: 360, step: 5, value: state.phiDeg, format: (v) => `${v}°` },
    ],
    (key, val) => {
      state[key] = val;
      if (!state.playing) draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'x', label: 'Displacement x' },
    { key: 'v', label: 'Velocity v' },
    { key: 'a', label: 'Acceleration a' },
    { key: 'ke', label: 'KE / TE' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 256);
    clearCanvas(ctx, w, h, pal);

    const { A, omega, phiDeg, t } = state;
    const phi = (phiDeg * Math.PI) / 180;
    const phase = omega * t + phi;

    const xVal = A * Math.sin(phase);
    const vVal = A * omega * Math.cos(phase);
    const aVal = -omega * omega * xVal;
    const keFrac = Math.cos(phase) * Math.cos(phase);

    // Split geometry: left reference circle, right waveforms
    const midY = h * 0.52;
    const maxR = Math.min(h * 0.34, w * 0.16);
    const cx = Math.max(maxR + 24, w * 0.21);
    const r = (A / 3.0) * maxR;

    const waveL = cx + maxR + 30;
    const waveR = w - 16;
    const waveW = Math.max(80, waveR - waveL);

    // Outer max amplitude ring
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, midY, maxR, 0, Math.PI * 2);
    ctx.stroke();

    // Circle crosshairs
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - maxR - 8, midY);
    ctx.lineTo(cx + maxR + 8, midY);
    ctx.moveTo(cx, midY - maxR - 8);
    ctx.lineTo(cx, midY + maxR + 8);
    ctx.stroke();

    // Active reference circle
    ctx.strokeStyle = pal.inkSecondary;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, midY, r, 0, Math.PI * 2);
    ctx.stroke();

    // Rotating phasor point
    const px = cx + r * Math.cos(phase);
    const py = midY - r * Math.sin(phase);

    // Angle arc
    ctx.strokeStyle = pal.inkMuted;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(cx, midY, Math.min(18, r * 0.45), -(phase % (Math.PI * 2)), 0);
    ctx.stroke();

    // Phasor radius arrow
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, midY);
    ctx.lineTo(px, py);
    ctx.stroke();
    drawDot(ctx, px, py, 4.5, pal.ink, pal.surface, 1.5);

    // Vertical SHM oscillating dot on circle's vertical diameter
    drawDot(ctx, cx, py, 3.8, pal.success, pal.surface, 1.2);

    // Dashed horizontal projection line directly from phasor tip to wave start
    ctx.save();
    ctx.strokeStyle = withAlpha(pal.ink, 0.45);
    ctx.setLineDash([4, 3]);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(waveL, py);
    ctx.stroke();
    ctx.restore();

    // Wave panel axes
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(waveL, midY - maxR - 10);
    ctx.lineTo(waveL, midY + maxR + 10);
    ctx.moveTo(waveL, midY);
    ctx.lineTo(waveR, midY);
    ctx.stroke();

    // Plot x(t) solid & v(t) dashed over past time window
    const timeSpan = 6.0; // seconds visible across wave width
    const vScale = maxR / (3.0 * 4.0); // keeps v within panel, boosts gently
    const vAmpPx = Math.min(maxR * 0.96, r * Math.max(0.6, Math.min(1.35, omega / 1.8)));

    // v(t) dashed curve
    ctx.save();
    ctx.strokeStyle = pal.inkMuted;
    ctx.lineWidth = 1.6;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    const samples = 110;
    for (let i = 0; i <= samples; i++) {
      const frac = i / samples;
      const tau = frac * timeSpan;
      const ph = phase - omega * tau;
      const gx = waveL + frac * waveW;
      const gy = midY - vAmpPx * Math.cos(ph);
      if (i === 0) ctx.moveTo(gx, gy);
      else ctx.lineTo(gx, gy);
    }
    ctx.stroke();
    ctx.restore();
    void vScale;

    // x(t) solid curve
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let i = 0; i <= samples; i++) {
      const frac = i / samples;
      const tau = frac * timeSpan;
      const ph = phase - omega * tau;
      const gx = waveL + frac * waveW;
      const gy = midY - r * Math.sin(ph);
      if (i === 0) ctx.moveTo(gx, gy);
      else ctx.lineTo(gx, gy);
    }
    ctx.stroke();

    // Live dots at wave origin (t now)
    drawDot(ctx, waveL, py, 4.2, pal.ink, pal.surface, 1.5);
    const vyNow = midY - vAmpPx * Math.cos(phase);
    drawDot(ctx, waveL, vyNow, 3.5, pal.surface, pal.inkMuted, 1.6);

    // Compact KE/PE energy bar along bottom of circle
    const barW = maxR * 2;
    const barX = cx - maxR;
    const barY = h - 22;
    ctx.fillStyle = pal.border;
    ctx.fillRect(barX, barY, barW, 5);
    ctx.fillStyle = pal.ink;
    ctx.fillRect(barX, barY, barW * keFrac, 5);
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `600 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`KE ${(keFrac * 100).toFixed(0)}%`, barX, barY - 3);
    ctx.textAlign = 'right';
    ctx.fillText(`PE ${((1 - keFrac) * 100).toFixed(0)}%`, barX + barW, barY - 3);

    // Header labels
    drawPillTag(ctx, 12, 10, `T = ${((2 * Math.PI) / omega).toFixed(2)} s`, pal, 'left');
    drawPillTag(ctx, w - 12, 10, '— x(t)   -- v(t)', pal, 'right');

    // Update KPIs
    kpis.set('x', `${xVal >= 0 ? '+' : ''}${xVal.toFixed(2)} m`, `Max ±${A.toFixed(1)} m`);
    kpis.set('v', `${vVal >= 0 ? '+' : ''}${vVal.toFixed(2)} m/s`, `v_max = ${(A * omega).toFixed(1)} m/s`);
    kpis.set('a', `${aVal >= 0 ? '+' : ''}${aVal.toFixed(2)} m/s²`, `a_max = ${(A * omega * omega).toFixed(1)} m/s²`);
    kpis.set('ke', `${(keFrac * 100).toFixed(0)}%`, `PE / TE = ${((1 - keFrac) * 100).toFixed(0)}%`);
  }

  let lastTs = null;
  function tick(ts) {
    if (activeSession !== session) return;
    if (lastTs != null && state.playing) {
      const dt = Math.min((ts - lastTs) / 1000, 0.05);
      state.t += dt;
    }
    lastTs = ts;
    draw();
    session.rafId = requestAnimationFrame(tick);
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults, { t: 0, playing: true });
      playBtn.textContent = 'Pause';
      playBtn.classList.add('is-primary');
      sliders.A.setValue(state.A);
      sliders.omega.setValue(state.omega);
      sliders.phiDeg.setValue(state.phiDeg);
      draw();
    },
  });

  if (typeof requestAnimationFrame === 'function') {
    session.rafId = requestAnimationFrame(tick);
  } else {
    draw();
  }
}

// ============================================================================
// LAB 4: phy-ac — Series LCR Resonance & Phasor Lab
// ============================================================================
function initAcLcrLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { R: 24, LmH: 40, CuF: 6.0, f: 325 };
  const state = { ...defaults };
  const Vrms = 100; // Volts reference

  const snapBtn = createEl('button', 'clab-action-btn', 'Snap to Resonance f₀');
  snapBtn.type = 'button';

  const topRow = createEl('div', 'clab-seg-row');
  const note = createEl('span', 'clab-slider-label', 'V_rms = 100 V · Shaded zone = half-power bandwidth (Δf = f₀ / Q)');
  topRow.append(note, snapBtn);
  controlsEl.appendChild(topRow);

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'R', label: 'Resistance R', min: 10, max: 100, step: 2, value: state.R, format: (v) => `${v} Ω` },
      { key: 'LmH', label: 'Inductance L', min: 10, max: 100, step: 2, value: state.LmH, format: (v) => `${v} mH` },
      { key: 'CuF', label: 'Capacitance C', min: 1, max: 20, step: 0.5, value: state.CuF, format: (v) => `${v.toFixed(1)} μF` },
      { key: 'f', label: 'Driving Freq f', min: 50, max: 1600, step: 5, value: state.f, format: (v) => `${v} Hz` },
    ],
    (key, val) => {
      state[key] = val;
      draw();
    }
  );

  snapBtn.addEventListener('click', () => {
    const L = state.LmH * 1e-3;
    const C = state.CuF * 1e-6;
    const f0 = Math.round(1 / (2 * Math.PI * Math.sqrt(L * C)));
    const clamped = Math.max(50, Math.min(1600, f0));
    state.f = clamped;
    sliders.f.setValue(clamped);
    draw();
  });

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'f0', label: 'Resonance f₀' },
    { key: 'Z', label: 'Impedance Z' },
    { key: 'phase', label: 'Phase φ & cos φ' },
    { key: 'Q', label: 'Q-Factor & I_rms' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 256);
    clearCanvas(ctx, w, h, pal);

    const R = state.R;
    const L = state.LmH * 1e-3;
    const C = state.CuF * 1e-6;
    const f = state.f;

    const f0 = 1 / (2 * Math.PI * Math.sqrt(L * C));
    const XL = 2 * Math.PI * f * L;
    const XC = 1 / (2 * Math.PI * f * C);
    const Xnet = XL - XC;
    const Z = Math.hypot(R, Xnet);
    const Icurr = Vrms / Z;
    const Imax = Vrms / R;
    const phiRad = Math.atan2(Xnet, R);
    const phiDeg = (phiRad * 180) / Math.PI;
    const pf = R / Z;
    const Q = (1 / R) * Math.sqrt(L / C);
    const atResonance = Math.abs(f - f0) / f0 < 0.03;

    // Layout: Left resonance plot (~66%), Right impedance phasor (~34%)
    const splitX = Math.floor(w * 0.66);
    const padL = 42;
    const padR = 16;
    const padT = 30;
    const padB = 34;
    const plotW = splitX - padL - padR;
    const plotH = h - padT - padB;

    const fMin = 40;
    const fMax = Math.max(1600, f0 * 1.65);
    const toFX = (freq) => padL + ((freq - fMin) / (fMax - fMin)) * plotW;
    const toIY = (curr) => h - padB - (curr / (Imax * 1.12)) * plotH;

    // Axes for I(f)
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(padL, padT - 4);
    ctx.lineTo(padL, h - padB);
    ctx.lineTo(padL + plotW + 4, h - padB);
    ctx.stroke();

    // Half-power level I_max / sqrt(2)
    const iHalf = Imax / Math.SQRT2;
    const yHalf = toIY(iHalf);
    ctx.save();
    ctx.strokeStyle = pal.borderStrong;
    ctx.setLineDash([3, 3]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, yHalf);
    ctx.lineTo(padL + plotW, yHalf);
    ctx.stroke();
    ctx.restore();

    // Resonance vertical guide
    if (f0 >= fMin && f0 <= fMax) {
      const x0 = toFX(f0);
      ctx.save();
      ctx.strokeStyle = withAlpha(pal.inkMuted, 0.7);
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(x0, padT);
      ctx.lineTo(x0, h - padB);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = pal.inkSecondary;
      ctx.font = `600 9.5px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText(`f₀=${f0.toFixed(0)}Hz`, x0, padT - 2);
    }

    // Plot I(f) curve & shade half-power bandwidth region
    const samples = 140;
    ctx.beginPath();
    for (let i = 0; i <= samples; i++) {
      const fq = fMin + ((fMax - fMin) * i) / samples;
      const xl = 2 * Math.PI * fq * L;
      const xc = 1 / (2 * Math.PI * fq * C);
      const curr = Vrms / Math.hypot(R, xl - xc);
      const px = toFX(fq);
      const py = toIY(curr);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Shaded fill under curve where I >= I_max / sqrt(2)
    ctx.save();
    ctx.fillStyle = withAlpha(pal.ink, pal.isDark ? 0.16 : 0.09);
    ctx.beginPath();
    let started = false;
    let lastPx = padL;
    for (let i = 0; i <= samples; i++) {
      const fq = fMin + ((fMax - fMin) * i) / samples;
      const xl = 2 * Math.PI * fq * L;
      const xc = 1 / (2 * Math.PI * fq * C);
      const curr = Vrms / Math.hypot(R, xl - xc);
      if (curr >= iHalf) {
        const px = toFX(fq);
        const py = toIY(curr);
        if (!started) {
          ctx.moveTo(px, h - padB);
          ctx.lineTo(px, py);
          started = true;
        } else {
          ctx.lineTo(px, py);
        }
        lastPx = px;
      }
    }
    if (started) {
      ctx.lineTo(lastPx, h - padB);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Active operating point dot at (f, Icurr)
    const fx = toFX(Math.min(fMax, Math.max(fMin, f)));
    const iy = toIY(Icurr);
    ctx.save();
    ctx.strokeStyle = withAlpha(atResonance ? pal.success : pal.ink, 0.35);
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(fx, iy);
    ctx.lineTo(fx, h - padB);
    ctx.stroke();
    ctx.restore();
    drawDot(ctx, fx, iy, 5, atResonance ? pal.success : pal.ink, pal.surface, 1.8);

    // Axis ticks
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `500 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${Imax.toFixed(1)}A`, padL - 5, toIY(Imax));
    ctx.fillText('0', padL - 5, h - padB);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(`${fMin}`, padL, h - padB + 6);
    ctx.fillText(`${Math.round((fMin + fMax) / 2)} Hz`, padL + plotW / 2, h - padB + 6);
    ctx.fillText(`${Math.round(fMax)}`, padL + plotW, h - padB + 6);

    // Divider line
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(splitX, 16);
    ctx.lineTo(splitX, h - 16);
    ctx.stroke();

    // Right panel: Impedance Phasor Diagram
    const pOx = splitX + 26;
    const pOy = h * 0.54;
    const pMaxR = Math.min(w - pOx - 22, h * 0.34);
    const scale = pMaxR / Math.max(Z, R, Math.abs(Xnet), 40);

    // Reference axes
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pOx, pOy - pMaxR - 10);
    ctx.lineTo(pOx, pOy + pMaxR + 10);
    ctx.moveTo(pOx - 6, pOy);
    ctx.lineTo(pOx + pMaxR + 10, pOy);
    ctx.stroke();

    const rEndX = pOx + R * scale;
    const xEndY = pOy - Xnet * scale;

    // R vector along +x
    ctx.strokeStyle = pal.inkSecondary;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pOx, pOy);
    ctx.lineTo(rEndX, pOy);
    ctx.stroke();
    drawArrowHead(ctx, pOx, pOy, rEndX, pOy, 6, pal.inkSecondary);

    // Net reactance (X_L - X_C) vector along y
    if (Math.abs(Xnet * scale) > 3) {
      ctx.strokeStyle = pal.inkMuted;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(pOx, pOy);
      ctx.lineTo(pOx, xEndY);
      ctx.stroke();
      drawArrowHead(ctx, pOx, pOy, pOx, xEndY, 6, pal.inkMuted);

      ctx.save();
      ctx.strokeStyle = pal.borderStrong;
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(rEndX, pOy);
      ctx.lineTo(rEndX, xEndY);
      ctx.lineTo(pOx, xEndY);
      ctx.stroke();
      ctx.restore();
    }

    // Resultant Z vector
    const zColor = atResonance ? pal.success : pal.ink;
    ctx.strokeStyle = zColor;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(pOx, pOy);
    ctx.lineTo(rEndX, xEndY);
    ctx.stroke();
    drawArrowHead(ctx, pOx, pOy, rEndX, xEndY, 7.5, zColor);

    // Phasor labels
    ctx.fillStyle = pal.inkSecondary;
    ctx.font = `600 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('R', (pOx + rEndX) / 2, pOy + 5);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Z', rEndX + 5, xEndY);

    const regime = atResonance ? 'RESONANT (XL≈XC)' : Xnet > 0 ? 'INDUCTIVE (XL>XC)' : 'CAPACITIVE (XC>XL)';
    drawPillTag(ctx, w - 12, 10, regime, pal, 'right', atResonance ? pal.success : null);

    // Update KPIs
    kpis.set('f0', `${f0.toFixed(1)} Hz`, `Δf = ${(f0 / (Q || 1)).toFixed(1)} Hz`, atResonance ? 'success' : null);
    kpis.set('Z', `${Z.toFixed(1)} Ω`, `XL=${XL.toFixed(0)} · XC=${XC.toFixed(0)} Ω`);
    kpis.set('phase', `${phiDeg >= 0 ? '+' : ''}${phiDeg.toFixed(1)}°`, `cos φ = ${pf.toFixed(3)}`);
    kpis.set('Q', `Q = ${Q.toFixed(2)}`, `I = ${Icurr.toFixed(2)} A (max ${Imax.toFixed(1)} A)`);
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults);
      sliders.R.setValue(state.R);
      sliders.LmH.setValue(state.LmH);
      sliders.CuF.setValue(state.CuF);
      sliders.f.setValue(state.f);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 5: phy-wave-optics — YDSE Interference Fringe Pattern Lab
// ============================================================================
function initYdseLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { lamNm: 550, dMm: 0.6, Dm: 1.2 };
  const state = { ...defaults };

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'lamNm', label: 'Wavelength λ', min: 400, max: 700, step: 10, value: state.lamNm, format: (v) => `${v} nm` },
      { key: 'dMm', label: 'Slit Separation d', min: 0.2, max: 1.5, step: 0.05, value: state.dMm, format: (v) => `${v.toFixed(2)} mm` },
      { key: 'Dm', label: 'Screen Distance D', min: 0.5, max: 2.5, step: 0.1, value: state.Dm, format: (v) => `${v.toFixed(1)} m` },
    ],
    (key, val) => {
      state[key] = val;
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'beta', label: 'Fringe Width β' },
    { key: 'theta', label: 'Angular Width λ/d' },
    { key: 'dark1', label: '1st Dark Fringe' },
    { key: 'count', label: 'Bright Fringes (±6mm)' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 256);
    clearCanvas(ctx, w, h, pal);

    const lam = state.lamNm * 1e-9;
    const d = state.dMm * 1e-3;
    const D = state.Dm;
    const betaM = (lam * D) / d;
    const betaMm = betaM * 1e3;
    const thetaMrad = (lam / d) * 1e3;

    const padL = 40;
    const padR = 18;
    const plotW = w - padL - padR;
    const ySpanMm = 6.0; // -6mm to +6mm screen window

    const stripTop = 26;
    const stripH = 66;
    const graphTop = stripTop + stripH + 26;
    const graphBot = h - 30;
    const graphH = graphBot - graphTop;

    const toX = (yMm) => padL + ((yMm + ySpanMm) / (2 * ySpanMm)) * plotW;

    // 1) Crisp Monochrome Optical Fringe Strip (true luminance on dark detector screen)
    const steps = Math.max(120, Math.floor(plotW));
    const colW = plotW / steps;
    for (let i = 0; i < steps; i++) {
      const yMm = -ySpanMm + ((i + 0.5) / steps) * (2 * ySpanMm);
      const phase = (Math.PI * yMm) / betaMm;
      const intensity = Math.cos(phase) * Math.cos(phase);
      // Pure Apple Titanium Monochrome luminance (0 to 244)
      const lum = Math.round(Math.pow(intensity, 0.72) * 244);
      ctx.fillStyle = `rgb(${lum}, ${lum}, ${Math.min(248, lum + 2)})`;
      ctx.fillRect(padL + i * colW, stripTop, colW + 0.7, stripH);
    }

    // Crisp bezel around optical detector strip
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.25;
    ctx.strokeRect(padL, stripTop, plotW, stripH);

    // Label strip
    ctx.fillStyle = pal.inkSecondary;
    ctx.font = `600 10px ${FONT_MONO}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText('SCREEN INTERFERENCE STRIP (MONOCHROME)', padL, stripTop - 5);

    // β caliper bracket between central max (0) and 1st bright max (+β)
    const x0 = toX(0);
    const x1 = toX(betaMm);
    if (x1 <= padL + plotW - 4 && x1 - x0 >= 10) {
      const calY = stripTop + stripH + 12;
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(x0, calY - 4);
      ctx.lineTo(x0, calY + 4);
      ctx.moveTo(x0, calY);
      ctx.lineTo(x1, calY);
      ctx.moveTo(x1, calY - 4);
      ctx.lineTo(x1, calY + 4);
      ctx.stroke();

      ctx.fillStyle = pal.ink;
      ctx.font = `700 10px ${FONT_MONO}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(`β = ${betaMm.toFixed(2)} mm`, Math.min(x1 + 6, w - 92), calY);
    }

    // 2) Intensity Graph I(y) = 4 I0 cos²(π y / β) aligned pixel-for-pixel
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    ctx.moveTo(padL, graphTop);
    ctx.lineTo(padL, graphBot);
    ctx.lineTo(padL + plotW, graphBot);
    ctx.stroke();

    // Central maximum dashed reference
    ctx.save();
    ctx.strokeStyle = withAlpha(pal.inkMuted, 0.55);
    ctx.setLineDash([3, 3]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x0, graphTop);
    ctx.lineTo(x0, graphBot);
    ctx.stroke();
    ctx.restore();

    // Fill + stroke cos² intensity curve
    const gSamples = 240;
    ctx.beginPath();
    ctx.moveTo(padL, graphBot);
    for (let i = 0; i <= gSamples; i++) {
      const yMm = -ySpanMm + (i / gSamples) * (2 * ySpanMm);
      const phase = (Math.PI * yMm) / betaMm;
      const inten = Math.cos(phase) * Math.cos(phase);
      const gx = padL + (i / gSamples) * plotW;
      const gy = graphBot - inten * (graphH - 6);
      ctx.lineTo(gx, gy);
    }
    ctx.lineTo(padL + plotW, graphBot);
    ctx.closePath();
    ctx.fillStyle = withAlpha(pal.ink, pal.isDark ? 0.16 : 0.09);
    ctx.fill();

    ctx.beginPath();
    for (let i = 0; i <= gSamples; i++) {
      const yMm = -ySpanMm + (i / gSamples) * (2 * ySpanMm);
      const phase = (Math.PI * yMm) / betaMm;
      const inten = Math.cos(phase) * Math.cos(phase);
      const gx = padL + (i / gSamples) * plotW;
      const gy = graphBot - inten * (graphH - 6);
      if (i === 0) ctx.moveTo(gx, gy);
      else ctx.lineTo(gx, gy);
    }
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Y-axis intensity ticks
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `500 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText('4I₀', padL - 5, graphTop + 6);
    ctx.fillText('0', padL - 5, graphBot);

    // X-axis position ticks
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (const tick of [-6, -3, 0, 3, 6]) {
      const tx = toX(tick);
      ctx.fillText(`${tick > 0 ? '+' : ''}${tick}mm`, tx, graphBot + 6);
    }

    const nMax = Math.floor(ySpanMm / betaMm);
    const totalBright = 2 * nMax + 1;

    kpis.set('beta', `${betaMm.toFixed(2)} mm`, 'Adjacent bright/dark gap');
    kpis.set('theta', `${thetaMrad.toFixed(2)} mrad`, `${((thetaMrad * 180) / (Math.PI * 1000)).toFixed(3)}°`);
    kpis.set('dark1', `±${(betaMm / 2).toFixed(2)} mm`, 'y = ±β/2 (I = 0)');
    kpis.set('count', `${totalBright}`, `Order n = −${nMax} to +${nMax}`);
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults);
      sliders.lamNm.setValue(state.lamNm);
      sliders.dMm.setValue(state.dMm);
      sliders.Dm.setValue(state.Dm);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 6: phy-modern — Photoelectric Effect & Stopping Potential Lab
// ============================================================================
const PHOTO_METALS = {
  Cs: { label: 'Cs (2.14 eV)', phi: 2.14 },
  Na: { label: 'Na (2.75 eV)', phi: 2.75 },
  Cu: { label: 'Cu (4.65 eV)', phi: 4.65 },
  Pt: { label: 'Pt (5.65 eV)', phi: 5.65 },
};

function initModernPhotoelectricLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { metal: 'Na', hv: 4.5, intensity: 70 };
  const state = { ...defaults };

  const seg = buildSegmented(
    controlsEl,
    Object.entries(PHOTO_METALS).map(([k, v]) => ({ label: v.label, value: k })),
    state.metal,
    (v) => {
      state.metal = v;
      draw();
    }
  );

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'hv', label: 'Photon Energy hν', min: 1.5, max: 7.5, step: 0.1, value: state.hv, format: (v) => `${v.toFixed(1)} eV` },
      { key: 'intensity', label: 'Intensity I', min: 20, max: 100, step: 5, value: state.intensity, format: (v) => `${v}%` },
    ],
    (key, val) => {
      state[key] = val;
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'kmax', label: 'Max KE (K_max)' },
    { key: 'v0', label: 'Stopping Pot. V₀' },
    { key: 'lam0', label: 'Threshold λ₀' },
    { key: 'status', label: 'Emission & I_sat' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 256);
    clearCanvas(ctx, w, h, pal);

    const phi = PHOTO_METALS[state.metal].phi;
    const hv = state.hv;
    const inten = state.intensity;
    const emitting = hv > phi + 1e-6;
    const kMax = emitting ? hv - phi : 0;
    const v0 = kMax; // Volts
    const lam0 = 1240 / phi;
    const lamIn = 1240 / hv;

    const midSplit = Math.floor(w * 0.49);

    // ---- LEFT PLOT: Einstein K_max vs hν ----
    const lPadL = 38;
    const lPadR = 14;
    const lPadT = 28;
    const lPadB = 34;
    const lW = midSplit - lPadL - lPadR;
    const lH = h - lPadT - lPadB;

    const hvMax = 8.0;
    const kMaxAxis = 6.0;
    const toLX = (e) => lPadL + (e / hvMax) * lW;
    const toLY = (k) => h - lPadB - (k / kMaxAxis) * lH;

    // Axes
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(lPadL, lPadT);
    ctx.lineTo(lPadL, h - lPadB);
    ctx.lineTo(lPadL + lW, h - lPadB);
    ctx.stroke();

    // Title
    ctx.fillStyle = pal.inkSecondary;
    ctx.font = `600 10px ${FONT_MONO}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText('K_max (eV) vs hν (eV)', lPadL, lPadT - 6);

    // Einstein line: K = hν - φ₀ (solid for hν >= φ₀)
    const xThresh = toLX(phi);
    const yZero = toLY(0);
    const endHv = Math.min(hvMax, phi + kMaxAxis);
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(xThresh, yZero);
    ctx.lineTo(toLX(endHv), toLY(endHv - phi));
    ctx.stroke();

    // Threshold dot φ₀
    drawDot(ctx, xThresh, yZero, 3.8, pal.surface, pal.ink, 1.8);
    ctx.fillStyle = pal.inkSecondary;
    ctx.font = `600 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(`φ₀=${phi}`, xThresh, yZero + 6);

    // Current operating point on K_max vs hν
    const curX = toLX(hv);
    const curY = toLY(kMax);
    ctx.save();
    ctx.strokeStyle = withAlpha(emitting ? pal.success : pal.danger, 0.4);
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(curX, curY);
    ctx.lineTo(curX, yZero);
    if (emitting) {
      ctx.moveTo(curX, curY);
      ctx.lineTo(lPadL, curY);
    }
    ctx.stroke();
    ctx.restore();
    drawDot(ctx, curX, curY, 4.8, emitting ? pal.success : pal.danger, pal.surface, 1.6);

    // Left axis labels
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `500 9px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText('6', lPadL - 5, toLY(6));
    ctx.fillText('3', lPadL - 5, toLY(3));
    ctx.fillText('0', lPadL - 5, yZero);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('0', lPadL, yZero + 6);
    ctx.fillText('8eV', lPadL + lW, yZero + 6);

    // Center divider
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(midSplit, 14);
    ctx.lineTo(midSplit, h - 14);
    ctx.stroke();

    // ---- RIGHT PLOT: Photocurrent i vs Collector Potential V ----
    const rPadL = midSplit + 24;
    const rPadR = 16;
    const rPadT = 28;
    const rPadB = 34;
    const rW = w - rPadL - rPadR;
    const rH = h - rPadT - rPadB;

    const vMin = -6.0;
    const vMax = 4.0;
    const toRX = (volt) => rPadL + ((volt - vMin) / (vMax - vMin)) * rW;
    const toRY = (pct) => h - rPadB - (pct / 110) * rH;

    const rx0 = toRX(0);
    const ry0 = toRY(0);

    // Axes
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(rPadL, ry0);
    ctx.lineTo(rPadL + rW, ry0);
    ctx.moveTo(rx0, rPadT);
    ctx.lineTo(rx0, ry0 + 4);
    ctx.stroke();

    ctx.fillStyle = pal.inkSecondary;
    ctx.font = `600 10px ${FONT_MONO}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText('Photocurrent i vs Voltage V', rPadL, rPadT - 6);

    const drawIVCurve = (satPct, color, dashed, lw) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = lw;
      if (dashed) ctx.setLineDash([4, 4]);
      ctx.beginPath();
      const steps = 100;
      for (let i = 0; i <= steps; i++) {
        const volt = vMin + ((vMax - vMin) * i) / steps;
        let curr = 0;
        if (emitting && volt > -v0) {
          const span = Math.max(0.55, v0 * 0.55 + 0.8);
          const u = (volt + v0) / span;
          curr = satPct * (1 - Math.exp(-2.6 * u));
        }
        const px = toRX(volt);
        const py = toRY(curr);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    };

    if (emitting) {
      // Ghost 100% intensity curve to show -V0 invariance with intensity
      if (inten < 98) {
        drawIVCurve(100, pal.inkMuted, true, 1.3);
      }
      drawIVCurve(inten, pal.ink, false, 2.2);

      // Stopping potential dot at (-V0, 0)
      const stopX = toRX(Math.max(vMin, -v0));
      drawDot(ctx, stopX, ry0, 4.5, pal.success, pal.surface, 1.5);
      ctx.fillStyle = pal.success;
      ctx.font = `700 9.5px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(`−V₀=${(-v0).toFixed(1)}V`, stopX, ry0 + 6);

      // Saturation current horizontal guide
      const satY = toRY(inten);
      ctx.save();
      ctx.strokeStyle = withAlpha(pal.inkMuted, 0.45);
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(rx0, satY);
      ctx.lineTo(rPadL + rW, satY);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = pal.inkSecondary;
      ctx.font = `600 9px ${FONT_MONO}`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'bottom';
      ctx.fillText(`I_sat (${inten}%)`, rPadL + rW, satY - 3);
    } else {
      ctx.strokeStyle = pal.danger;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(rPadL, ry0);
      ctx.lineTo(rPadL + rW, ry0);
      ctx.stroke();
      drawPillTag(ctx, rPadL + rW / 2, rPadT + rH * 0.38, 'hν ≤ φ₀ · NO EMISSION', pal, 'center', pal.danger);
    }

    // Right axis ticks
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `500 9px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('-6V', rPadL, ry0 + 6);
    ctx.fillText('0', rx0, ry0 + 6);
    ctx.fillText('+4V', rPadL + rW, ry0 + 6);

    // KPIs
    kpis.set('kmax', `${kMax.toFixed(2)} eV`, emitting ? `hν (${hv.toFixed(1)}) − φ₀ (${phi})` : `Need +${(phi - hv).toFixed(2)} eV`);
    kpis.set('v0', `${v0.toFixed(2)} V`, 'Independent of intensity');
    kpis.set('lam0', `${lam0.toFixed(0)} nm`, `Incident λ = ${lamIn.toFixed(0)} nm`);
    kpis.set('status', emitting ? `Active · ${inten}%` : 'Blocked', emitting ? 'Electrons emitted' : 'Below threshold (hν ≤ φ₀)', emitting ? 'success' : 'danger');
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults);
      seg.setActive(state.metal);
      sliders.hv.setValue(state.hv);
      sliders.intensity.setValue(state.intensity);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 7: math-conics — Unified Conics Eccentricity Morph Lab
// ============================================================================
function initConicsLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { e: 0.6, alphaDeg: 52 };
  const state = { ...defaults };
  const lConst = 1.6; // Fixed semi-latus rectum so e=0 stays a finite crisp circle

  const presets = [
    { label: 'e = 0 Circle', value: 0.0 },
    { label: 'e = 0.6 Ellipse', value: 0.6 },
    { label: 'e = 1.0 Parabola', value: 1.0 },
    { label: 'e = 1.5 Hyperbola', value: 1.5 },
  ];

  const seg = buildSegmented(controlsEl, presets, state.e, (v) => {
    state.e = v;
    sliders.e.setValue(v);
    draw();
  });

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'e', label: 'Eccentricity e', min: 0.0, max: 2.2, step: 0.02, value: state.e, format: (v) => v.toFixed(2) },
      { key: 'alphaDeg', label: 'Point Angle θ on Conic', min: -135, max: 135, step: 3, value: state.alphaDeg, format: (v) => `${v}°` },
    ],
    (key, val) => {
      state[key] = val;
      if (key === 'e') {
        const match = presets.find((p) => Math.abs(p.value - val) < 0.005);
        seg.setActive(match ? match.value : null);
      }
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'type', label: 'Conic Family' },
    { key: 'ratio', label: 'Verified PF / PM' },
    { key: 'seg', label: 'PF  &  PM' },
    { key: 'latus', label: 'Semi-Latus Rectum l' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 256);
    clearCanvas(ctx, w, h, pal);

    const e = state.e;
    const typeName =
      e < 0.01 ? 'Circle' : Math.abs(e - 1.0) < 0.015 ? 'Parabola' : e < 1.0 ? 'Ellipse' : 'Hyperbola';

    // Focus F placed slightly right of center so left-opening ellipse/parabola and right directrix both shine
    const fx = w * (e > 1.05 ? 0.48 : 0.56);
    const fy = h * 0.52;
    const pxPerUnit = Math.min(w * 0.095, h * 0.21);

    const toX = (ux) => fx + ux * pxPerUnit;
    const toY = (uy) => fy - uy * pxPerUnit;

    // Subtle axes through focus F
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(14, fy);
    ctx.lineTo(w - 14, fy);
    ctx.moveTo(fx, 14);
    ctx.lineTo(fx, h - 14);
    ctx.stroke();

    // Directrix line at x = l / e (when finite & visible)
    const dirXUnit = e > 0.02 ? lConst / e : Infinity;
    const dirPx = isFinite(dirXUnit) ? toX(dirXUnit) : Infinity;
    const dirVisible = isFinite(dirPx) && dirPx <= w - 18 && dirPx >= 18;
    if (dirVisible) {
      ctx.save();
      ctx.strokeStyle = pal.inkSecondary;
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(dirPx, 16);
      ctx.lineTo(dirPx, h - 16);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = pal.inkSecondary;
      ctx.font = `600 9.5px ${FONT_MONO}`;
      ctx.textAlign = dirPx > w - 68 ? 'right' : 'left';
      ctx.textBaseline = 'top';
      ctx.fillText('Directrix', dirPx > w - 68 ? dirPx - 5 : dirPx + 5, 18);
    }

    // Plot unified polar conic r(θ) = l / (1 + e cosθ) cleanly splitting asymptote jumps
    ctx.save();
    ctx.beginPath();
    ctx.rect(8, 8, w - 16, h - 16);
    ctx.clip();

    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.2;
    const steps = 720;
    let penDown = false;
    let prevX = 0;
    let prevY = 0;

    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const th = -Math.PI + (2 * Math.PI * i) / steps;
      const denom = 1 + e * Math.cos(th);
      if (Math.abs(denom) < 0.04) {
        penDown = false;
        continue;
      }
      const r = lConst / denom;
      if (Math.abs(r) > 28) {
        penDown = false;
        continue;
      }
      const cx = toX(r * Math.cos(th));
      const cy = toY(r * Math.sin(th));
      if (!penDown || Math.hypot(cx - prevX, cy - prevY) > 65) {
        ctx.moveTo(cx, cy);
        penDown = true;
      } else {
        ctx.lineTo(cx, cy);
      }
      prevX = cx;
      prevY = cy;
    }
    ctx.stroke();
    ctx.restore();

    // Semi-latus rectum segment through Focus F (0,0) -> (0, l)
    ctx.save();
    ctx.strokeStyle = withAlpha(pal.inkMuted, 0.75);
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(fx, fy);
    ctx.lineTo(fx, toY(lConst));
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `600 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText('l', fx - 5, toY(lConst * 0.5));

    // Clamp point angle so P stays on the primary focus-branch and comfortably visible
    let alphaRad = (state.alphaDeg * Math.PI) / 180;
    if (e >= 0.92) {
      const maxCos = (0.36 - 1) / e; // ensure 1 + e cos(alpha) >= 0.36
      const maxAng = Math.acos(Math.max(-0.98, Math.min(0.98, maxCos)));
      alphaRad = Math.max(-maxAng, Math.min(maxAng, alphaRad));
    }

    const rP = lConst / (1 + e * Math.cos(alphaRad));
    const uxP = rP * Math.cos(alphaRad);
    const uyP = rP * Math.sin(alphaRad);
    const pxP = toX(uxP);
    const pyP = toY(uyP);

    const PF = Math.abs(rP);
    const PM = e > 0.005 ? Math.abs(dirXUnit - uxP) : Infinity;

    // Dashed PF segment
    ctx.save();
    ctx.strokeStyle = pal.success;
    ctx.setLineDash([4, 3]);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(fx, fy);
    ctx.lineTo(pxP, pyP);
    ctx.stroke();
    ctx.restore();

    // Dashed PM horizontal perpendicular segment to directrix
    if (dirVisible) {
      ctx.save();
      ctx.strokeStyle = pal.inkSecondary;
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(pxP, pyP);
      ctx.lineTo(dirPx, pyP);
      ctx.stroke();
      ctx.restore();

      // Right-angle square at foot M
      const sq = 6;
      const sign = pxP < dirPx ? -1 : 1;
      ctx.strokeStyle = pal.inkSecondary;
      ctx.lineWidth = 1;
      ctx.strokeRect(dirPx + (sign < 0 ? -sq : 0), pyP - sq, sq, sq);

      drawDot(ctx, dirPx, pyP, 3.5, pal.surface, pal.inkSecondary, 1.5);
      ctx.fillStyle = pal.inkSecondary;
      ctx.font = `700 10px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText('PM', (pxP + dirPx) / 2, pyP - 4);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('M', dirPx + 5, pyP);
    }

    // Focus F & moving point P markers
    drawDot(ctx, fx, fy, 4.2, pal.ink, pal.surface, 1.5);
    ctx.fillStyle = pal.ink;
    ctx.font = `700 10px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'top';
    ctx.fillText('F', fx - 6, fy + 4);

    drawDot(ctx, pxP, pyP, 4.8, pal.success, pal.surface, 1.6);
    ctx.fillStyle = pal.success;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText('P', pxP, pyP - 6);
    ctx.fillText('PF', (fx + pxP) / 2 - 8, (fy + pyP) / 2 - 4);

    // Top badges
    drawPillTag(ctx, 12, 10, `${typeName.toUpperCase()} · e = ${e.toFixed(2)}`, pal, 'left');
    if (!dirVisible && e < 0.02) {
      drawPillTag(ctx, w - 12, 10, 'Directrix → ∞', pal, 'right');
    }

    // KPIs
    const ratioVal = isFinite(PM) && PM > 0 ? PF / PM : 0;
    kpis.set('type', typeName, e < 1 ? 'Closed bounded curve' : e === 1 ? 'Single open branch' : 'Two unbounded branches');
    kpis.set('ratio', `${ratioVal.toFixed(2)}`, `Exact target e = ${e.toFixed(2)}`, 'success');
    kpis.set('seg', `PF=${PF.toFixed(2)}`, isFinite(PM) ? `PM = ${PM.toFixed(2)}` : 'PM → ∞');
    kpis.set('latus', `l = ${lConst.toFixed(2)}`, `Vertex at ${(lConst / (1 + e)).toFixed(2)}`);
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults);
      seg.setActive(state.e);
      sliders.e.setValue(state.e);
      sliders.alphaDeg.setValue(state.alphaDeg);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 8: math-def — Definite Integral & King's Property Area Lab
// ============================================================================
const INTEGRAL_FUNCS = {
  x2: {
    label: 'x²',
    fn: (x) => x * x,
    exact: (a, b) => (b * b * b - a * a * a) / 3,
    yMax: 16.5,
  },
  sin: {
    label: 'sin(x)',
    fn: (x) => Math.sin(x),
    exact: (a, b) => Math.cos(a) - Math.cos(b),
    yMax: 1.25,
    yMin: -1.1,
  },
  inv1x2: {
    label: '1/(1+x²)',
    fn: (x) => 1 / (1 + x * x),
    exact: (a, b) => Math.atan(b) - Math.atan(a),
    yMax: 1.15,
  },
  abs: {
    label: '|x−2|',
    fn: (x) => Math.abs(x - 2),
    exact: (a, b) => 0.5 * (b - 2) * Math.abs(b - 2) - 0.5 * (a - 2) * Math.abs(a - 2),
    yMax: 2.3,
  },
};

function initDefiniteIntegralLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { fnKey: 'x2', a: 0.4, b: 3.2, n: 12, showKing: true };
  const state = { ...defaults };

  const kingBtn = createEl('button', 'clab-action-btn is-primary', "King's Mirror: ON");
  kingBtn.type = 'button';
  kingBtn.addEventListener('click', () => {
    state.showKing = !state.showKing;
    kingBtn.textContent = state.showKing ? "King's Mirror: ON" : "King's Mirror: OFF";
    kingBtn.classList.toggle('is-primary', state.showKing);
    draw();
  });

  const seg = buildSegmented(
    controlsEl,
    Object.entries(INTEGRAL_FUNCS).map(([k, v]) => ({ label: v.label, value: k })),
    state.fnKey,
    (v) => {
      state.fnKey = v;
      draw();
    },
    [kingBtn]
  );

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'a', label: 'Lower Bound a', min: 0.0, max: 3.6, step: 0.1, value: state.a, format: (v) => v.toFixed(1) },
      { key: 'b', label: 'Upper Bound b', min: 0.4, max: 4.0, step: 0.1, value: state.b, format: (v) => v.toFixed(1) },
      { key: 'n', label: 'Rectangles n', min: 4, max: 60, step: 1, value: state.n, format: (v) => `${v}` },
    ],
    (key, val) => {
      state[key] = val;
      if (key === 'a' && state.a >= state.b - 0.15) {
        state.b = Math.min(4.0, Number((state.a + 0.2).toFixed(1)));
        sliders.b.setValue(state.b);
      } else if (key === 'b' && state.b <= state.a + 0.15) {
        state.a = Math.max(0.0, Number((state.b - 0.2).toFixed(1)));
        sliders.a.setValue(state.a);
      }
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'exact', label: 'Exact Integral' },
    { key: 'mid', label: 'Midpoint Sum M_n' },
    { key: 'trap', label: 'Trapezoid Rule T_n' },
    { key: 'king', label: "King's ∫ f(a+b−x)" },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 256);
    clearCanvas(ctx, w, h, pal);

    const spec = INTEGRAL_FUNCS[state.fnKey];
    const f = spec.fn;
    const { a, b, n, showKing } = state;

    const exact = spec.exact(a, b);
    const dx = (b - a) / n;

    let midSum = 0;
    let kingMidSum = 0;
    for (let i = 0; i < n; i++) {
      const xm = a + (i + 0.5) * dx;
      midSum += f(xm) * dx;
      kingMidSum += f(a + b - xm) * dx;
    }

    let trapSum = 0.5 * (f(a) + f(b));
    for (let i = 1; i < n; i++) {
      trapSum += f(a + i * dx);
    }
    trapSum *= dx;

    const padL = 42;
    const padR = 18;
    const padT = 26;
    const padB = 34;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const xMin = 0;
    const xMax = 4.2;
    const yMin = spec.yMin ?? 0;
    const yMax = spec.yMax;

    const toX = (x) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
    const toY = (y) => h - padB - ((y - yMin) / (yMax - yMin)) * plotH;
    const yZero = toY(0);

    // Subtle horizontal grid
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 3; i++) {
      const gy = padT + (plotH * i) / 3;
      ctx.beginPath();
      ctx.moveTo(padL, gy);
      ctx.lineTo(w - padR, gy);
      ctx.stroke();
    }

    // Riemann Midpoint Rectangles over [a, b]
    const rectFill = withAlpha(pal.ink, pal.isDark ? 0.18 : 0.11);
    const rectNegFill = withAlpha(pal.danger, pal.isDark ? 0.22 : 0.14);
    for (let i = 0; i < n; i++) {
      const xL = a + i * dx;
      const xR = xL + dx;
      const ym = f(xL + 0.5 * dx);
      const pxL = toX(xL);
      const pxR = toX(xR);
      const py = toY(ym);
      const topY = Math.min(py, yZero);
      const rectH = Math.abs(yZero - py);

      ctx.fillStyle = ym >= 0 ? rectFill : rectNegFill;
      ctx.fillRect(pxL, topY, Math.max(0.5, pxR - pxL), rectH);

      ctx.strokeStyle = withAlpha(pal.inkSecondary, n > 35 ? 0.35 : 0.55);
      ctx.lineWidth = 0.9;
      ctx.strokeRect(pxL, topY, Math.max(0.5, pxR - pxL), rectH);
    }

    // Axes
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(padL, padT - 4);
    ctx.lineTo(padL, h - padB);
    ctx.moveTo(padL, yZero);
    ctx.lineTo(w - padR + 4, yZero);
    ctx.stroke();

    // Vertical bound markers at a, b, and symmetry midpoint (a+b)/2
    const drawBoundLine = (xVal, label, muted = false) => {
      const bx = toX(xVal);
      ctx.save();
      ctx.strokeStyle = muted ? pal.borderStrong : pal.inkSecondary;
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(bx, padT);
      ctx.lineTo(bx, h - padB);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = muted ? pal.inkMuted : pal.ink;
      ctx.font = `600 9.5px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(label, bx, h - padB + 6);
    };
    drawBoundLine(a, `a=${a.toFixed(1)}`);
    drawBoundLine(b, `b=${b.toFixed(1)}`);
    if (showKing && b - a >= 0.7) {
      drawBoundLine((a + b) / 2, 'mid', true);
    }

    // King's reflected curve f(a + b - x) dashed on [a, b]
    if (showKing) {
      ctx.save();
      ctx.strokeStyle = pal.success;
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      const kSteps = 100;
      for (let i = 0; i <= kSteps; i++) {
        const xv = a + ((b - a) * i) / kSteps;
        const yv = f(a + b - xv);
        const px = toX(xv);
        const py = toY(yv);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    }

    // Primary curve f(x) solid across domain
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    const steps = 160;
    for (let i = 0; i <= steps; i++) {
      const xv = xMin + ((xMax - xMin) * i) / steps;
      const px = toX(xv);
      const py = toY(f(xv));
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Y-axis ticks
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `500 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(yMax.toFixed(1), padL - 5, padT + 4);
    ctx.fillText('0', padL - 5, yZero);
    if (yMin < 0) ctx.fillText(yMin.toFixed(1), padL - 5, h - padB);

    // Legend
    drawPillTag(ctx, w - 12, 10, showKing ? `— f(x)  -- f(a+b−x)` : `— f(x) = ${spec.label}`, pal, 'right');

    const midErr = Math.abs(midSum - exact);
    const trapErr = Math.abs(trapSum - exact);
    kpis.set('exact', exact.toFixed(4), `Analytical ∫ ${spec.label} dx`, 'success');
    kpis.set('mid', midSum.toFixed(4), `|err| = ${midErr.toFixed(4)} (n=${n})`);
    kpis.set('trap', trapSum.toFixed(4), `|err| = ${trapErr.toFixed(4)}`);
    kpis.set('king', kingMidSum.toFixed(4), `Identical area = ${exact.toFixed(4)}`);
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults);
      seg.setActive(state.fnKey);
      kingBtn.textContent = "King's Mirror: ON";
      kingBtn.classList.add('is-primary');
      sliders.a.setValue(state.a);
      sliders.b.setValue(state.b);
      sliders.n.setValue(state.n);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 9: phy-thermo — Carnot & PV Cycle Work Lab
// ============================================================================
function initThermoLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { mode: 'carnot', gamma: 5 / 3, tH: 600, tC: 300, vRatio: 2.5 };
  const state = { ...defaults };

  const gammaBtn = createEl('button', 'clab-action-btn', 'γ = 5/3 (Monoatomic)');
  gammaBtn.type = 'button';

  function syncGammaBtn() {
    const isMono = state.gamma > 1.5;
    gammaBtn.textContent = isMono ? 'γ = 5/3 (Monoatomic)' : 'γ = 7/5 (Diatomic)';
  }

  gammaBtn.addEventListener('click', () => {
    state.gamma = state.gamma > 1.5 ? 7 / 5 : 5 / 3;
    syncGammaBtn();
    draw();
  });

  const seg = buildSegmented(
    controlsEl,
    [
      { label: 'Carnot Cycle', value: 'carnot' },
      { label: 'Isothermal', value: 'isothermal' },
      { label: 'Adiabatic', value: 'adiabatic' },
      { label: 'Isobaric', value: 'isobaric' },
    ],
    state.mode,
    (v) => {
      state.mode = v;
      draw();
    },
    [gammaBtn]
  );

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'tH', label: 'Hot Temp T_H', min: 400, max: 900, step: 10, value: state.tH, format: (v) => `${v} K` },
      { key: 'tC', label: 'Cold Temp T_C', min: 200, max: 500, step: 10, value: state.tC, format: (v) => `${v} K` },
      { key: 'vRatio', label: 'Vol Ratio V₂/V₁', min: 1.5, max: 5.0, step: 0.1, value: state.vRatio, format: (v) => `${v.toFixed(1)}×` },
    ],
    (key, val) => {
      state[key] = val;
      if (state.tC > state.tH - 40) {
        if (key === 'tH') {
          state.tC = Math.max(200, state.tH - 40);
          sliders.tC.setValue(state.tC);
        } else {
          state.tH = Math.min(900, state.tC + 40);
          sliders.tH.setValue(state.tH);
        }
      }
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'eta', label: 'Carnot η' },
    { key: 'work', label: 'Work Done W' },
    { key: 'qh', label: 'Heat Input Q_H' },
    { key: 'du', label: 'Internal ΔU' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 256);
    clearCanvas(ctx, w, h, pal);

    const R = 8.314; // J/(mol·K), 1 mol ideal gas
    const { mode, gamma, tH, tC, vRatio } = state;
    const V1 = 1.0;
    const V2 = V1 * vRatio;
    const etaCarnot = 1 - tC / tH;

    const padL = 46;
    const padR = 20;
    const padT = 28;
    const padB = 34;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    // Pressure in normalized units P = R*T/V (kPa·L = J; display scaled kPa for V1 = 1 L)
    const pIso = (T, V) => (R * T) / V;
    const pA = pIso(tH, V1);

    // Determine domain bounds
    let vMax = V2 * 1.15;
    let pMax = pA * 1.16;

    // Carnot state vertices
    const adExpFactor = Math.pow(tH / tC, 1 / (gamma - 1));
    const vB = V2;
    const pB = pIso(tH, vB);
    const vC = vB * adExpFactor;
    const pC = pIso(tC, vC);
    const vD = V1 * adExpFactor;
    const pD = pIso(tC, vD);

    if (mode === 'carnot') {
      vMax = Math.max(vC * 1.12, 3.0);
    }

    const toX = (v) => padL + (v / vMax) * plotW;
    const toY = (p) => h - padB - (p / pMax) * plotH;

    // Subtle grid
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    for (let i = 1; i <= 3; i++) {
      const gy = padT + (plotH * i) / 4;
      ctx.beginPath();
      ctx.moveTo(padL, gy);
      ctx.lineTo(w - padR, gy);
      ctx.stroke();
    }

    // Axes
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(padL, padT - 4);
    ctx.lineTo(padL, h - padB);
    ctx.lineTo(w - padR + 4, h - padB);
    ctx.stroke();

    // Axis captions
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `600 10px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText('P', padL - 8, padT + 2);
    ctx.fillText('0', padL - 6, h - padB);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('V₁', toX(V1), h - padB + 6);
    if (mode === 'carnot') {
      ctx.fillText('V_C', toX(vC), h - padB + 6);
    } else {
      ctx.fillText('V₂', toX(V2), h - padB + 6);
    }
    ctx.textAlign = 'right';
    ctx.fillText('Volume V →', w - padR, h - padB + 6);

    const sampleCurve = (vStart, vEnd, pFn, steps = 48) => {
      const pts = [];
      for (let i = 0; i <= steps; i++) {
        const v = vStart + ((vEnd - vStart) * i) / steps;
        pts.push([toX(v), toY(pFn(v))]);
      }
      return pts;
    };

    const strokePts = (pts, color, lw, dashed = false) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = lw;
      if (dashed) ctx.setLineDash([5, 4]);
      ctx.beginPath();
      pts.forEach(([px, py], idx) => {
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
      ctx.restore();
    };

    let workJ = 0;
    let qInJ = 0;
    let dUJ = 0;
    let etaSub = `1 − ${tC}/${tH}`;

    if (mode === 'carnot') {
      const ab = sampleCurve(V1, vB, (v) => pIso(tH, v), 44);
      const bc = sampleCurve(vB, vC, (v) => pB * Math.pow(vB / v, gamma), 44);
      const cd = sampleCurve(vC, vD, (v) => pIso(tC, v), 44);
      const da = sampleCurve(vD, V1, (v) => pD * Math.pow(vD / v, gamma), 44);

      // Shaded enclosed work area
      ctx.save();
      ctx.fillStyle = withAlpha(pal.ink, pal.isDark ? 0.17 : 0.10);
      ctx.beginPath();
      const loop = [...ab, ...bc.slice(1), ...cd.slice(1), ...da.slice(1)];
      loop.forEach(([px, py], i) => {
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Draw legs: isotherms solid, adiabats dashed
      strokePts(ab, pal.ink, 2.3, false);
      strokePts(bc, pal.inkSecondary, 1.9, true);
      strokePts(cd, pal.ink, 2.1, false);
      strokePts(da, pal.inkSecondary, 1.9, true);

      // Mid-leg directional arrows
      const arrowOn = (pts, col) => {
        const m = Math.floor(pts.length * 0.5);
        drawArrowHead(ctx, pts[m - 1][0], pts[m - 1][1], pts[m + 1][0], pts[m + 1][1], 6.5, col);
      };
      arrowOn(ab, pal.ink);
      arrowOn(bc, pal.inkSecondary);
      arrowOn(cd, pal.ink);
      arrowOn(da, pal.inkSecondary);

      // Vertices A, B, C, D
      const verts = [
        { lbl: 'A', x: toX(V1), y: toY(pA), dy: -9 },
        { lbl: 'B', x: toX(vB), y: toY(pB), dy: -9 },
        { lbl: 'C', x: toX(vC), y: toY(pC), dy: 12 },
        { lbl: 'D', x: toX(vD), y: toY(pD), dy: 12 },
      ];
      for (const vt of verts) {
        drawDot(ctx, vt.x, vt.y, 3.6, pal.ink, pal.surface, 1.3);
        ctx.fillStyle = pal.ink;
        ctx.font = `700 10px ${FONT_MONO}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(vt.lbl, vt.x, Math.max(padT + 8, Math.min(h - padB - 8, vt.y + vt.dy)));
      }

      // Centroid W_net label
      const cx = (toX(V1) + toX(vB) + toX(vC) + toX(vD)) / 4;
      const cy = (toY(pA) + toY(pB) + toY(pC) + toY(pD)) / 4;
      ctx.fillStyle = pal.ink;
      ctx.font = `700 10px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('W_net', cx, cy);

      qInJ = R * tH * Math.log(vRatio);
      const qOutJ = R * tC * Math.log(vRatio);
      workJ = qInJ - qOutJ;
      dUJ = 0;

      drawPillTag(ctx, w - 12, 10, `— Isotherm (${tH}K/${tC}K)  -- Adiabat`, pal, 'right');
    } else {
      let mainPts = [];
      let refPts = null;
      let refLabel = '';
      if (mode === 'isothermal') {
        mainPts = sampleCurve(V1, V2, (v) => pIso(tH, v), 64);
        refPts = sampleCurve(V1, V2, (v) => pA * Math.pow(V1 / v, gamma), 64);
        refLabel = '-- Adiabat (steeper)';
        workJ = R * tH * Math.log(vRatio);
        dUJ = 0;
        qInJ = workJ;
      } else if (mode === 'adiabatic') {
        mainPts = sampleCurve(V1, V2, (v) => pA * Math.pow(V1 / v, gamma), 64);
        refPts = sampleCurve(V1, V2, (v) => pIso(tH, v), 64);
        refLabel = '-- Isotherm (T_H)';
        const t2 = tH * Math.pow(vRatio, 1 - gamma);
        workJ = (R * (tH - t2)) / (gamma - 1);
        dUJ = -workJ;
        qInJ = 0;
        etaSub = `T₂ = ${t2.toFixed(0)} K`;
      } else {
        // isobaric
        mainPts = sampleCurve(V1, V2, () => pA, 48);
        const t2 = tH * vRatio;
        workJ = R * tH * (vRatio - 1);
        dUJ = (R * tH * (vRatio - 1)) / (gamma - 1);
        qInJ = workJ + dUJ;
        etaSub = `T₂ = ${t2.toFixed(0)} K`;
      }

      // Shade work area under curve down to V axis
      ctx.save();
      ctx.fillStyle = withAlpha(pal.ink, pal.isDark ? 0.16 : 0.10);
      ctx.beginPath();
      ctx.moveTo(toX(V1), toY(0));
      for (const [px, py] of mainPts) ctx.lineTo(px, py);
      ctx.lineTo(toX(V2), toY(0));
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Drop lines at V1 and V2
      ctx.save();
      ctx.strokeStyle = pal.borderStrong;
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(mainPts[0][0], mainPts[0][1]);
      ctx.lineTo(mainPts[0][0], toY(0));
      ctx.moveTo(mainPts[mainPts.length - 1][0], mainPts[mainPts.length - 1][1]);
      ctx.lineTo(mainPts[mainPts.length - 1][0], toY(0));
      ctx.stroke();
      ctx.restore();

      if (refPts) strokePts(refPts, pal.inkMuted, 1.5, true);
      strokePts(mainPts, pal.ink, 2.4, false);

      const mid = Math.floor(mainPts.length * 0.5);
      drawArrowHead(ctx, mainPts[mid - 1][0], mainPts[mid - 1][1], mainPts[mid + 1][0], mainPts[mid + 1][1], 7, pal.ink);
      drawDot(ctx, mainPts[0][0], mainPts[0][1], 4, pal.ink, pal.surface, 1.4);
      drawDot(ctx, mainPts[mainPts.length - 1][0], mainPts[mainPts.length - 1][1], 4, pal.success, pal.surface, 1.4);

      drawPillTag(ctx, w - 12, 10, refLabel ? `— Active  ${refLabel}` : `— Isobaric (P = const)`, pal, 'right');
    }

    // Update KPIs
    const fmtKJ = (j) => `${(j / 1000).toFixed(2)} kJ`;
    kpis.set('eta', `${(etaCarnot * 100).toFixed(1)}%`, etaSub, mode === 'carnot' ? 'success' : undefined);
    kpis.set('work', fmtKJ(workJ), `1 mol · γ = ${gamma.toFixed(2)}`);
    kpis.set('qh', fmtKJ(qInJ), mode === 'adiabatic' ? 'Q = 0 (Adiabatic)' : 'Heat absorbed');
    kpis.set('du', `${dUJ >= 0 ? '+' : ''}${(dUJ / 1000).toFixed(2)} kJ`, mode === 'carnot' ? 'Closed cycle → ΔU = 0' : mode === 'isothermal' ? 'ΔT = 0 → ΔU = 0' : 'n C_v ΔT');
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults);
      seg.setActive(state.mode);
      syncGammaBtn();
      sliders.tH.setValue(state.tH);
      sliders.tC.setValue(state.tC);
      sliders.vRatio.setValue(state.vRatio);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 10: phy-capacitors — RC Circuit Charging & Discharging Transient Lab
// ============================================================================
function initRcCircuitLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { mode: 'charge', R: 4.0, C: 50, V0: 12, tTau: 1.0 };
  const state = { ...defaults };

  const seg = buildSegmented(
    controlsEl,
    [
      { label: 'Charging', value: 'charge' },
      { label: 'Discharging', value: 'discharge' },
    ],
    state.mode,
    (v) => {
      state.mode = v;
      draw();
    }
  );

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'R', label: 'Resistance R', min: 1, max: 10, step: 0.5, value: state.R, format: (v) => `${v.toFixed(1)} kΩ` },
      { key: 'C', label: 'Capacitance C', min: 10, max: 200, step: 5, value: state.C, format: (v) => `${v} μF` },
      { key: 'V0', label: 'Voltage V₀', min: 5, max: 24, step: 1, value: state.V0, format: (v) => `${v} V` },
      { key: 'tTau', label: 'Time t / τ', min: 0, max: 5, step: 0.05, value: state.tTau, format: (v) => `${v.toFixed(2)} τ` },
    ],
    (key, val) => {
      state[key] = val;
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'tau', label: 'Time Constant τ' },
    { key: 'vc', label: 'Capacitor V_C(t)' },
    { key: 'curr', label: 'Current i(t)' },
    { key: 'energy', label: 'Stored Energy U' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 256);
    clearCanvas(ctx, w, h, pal);

    const { mode, R, C, V0, tTau } = state;
    const isCharge = mode === 'charge';
    const tauMs = R * C; // kΩ * μF = ms
    const i0Ma = V0 / R; // V / kΩ = mA
    const expNow = Math.exp(-tTau);
    const vcFrac = isCharge ? 1 - expNow : expNow;
    const iFrac = expNow;

    const vcNow = V0 * vcFrac;
    const iNow = i0Ma * iFrac;
    const qUc = C * vcNow; // μC
    const uMj = 0.5 * C * vcNow * vcNow * 1e-3; // mJ

    const padL = 46;
    const padR = 46;
    const padT = 28;
    const padB = 34;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const toX = (u) => padL + (u / 5) * plotW;
    const toY = (frac) => h - padB - frac * plotH;

    // Horizontal grid lines
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    for (const frac of [0.25, 0.5, 0.75, 1.0]) {
      const gy = toY(frac);
      ctx.beginPath();
      ctx.moveTo(padL, gy);
      ctx.lineTo(w - padR, gy);
      ctx.stroke();
    }

    // Axes (left = V_C, right = i)
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(padL, padT - 4);
    ctx.lineTo(padL, h - padB);
    ctx.lineTo(w - padR, h - padB);
    ctx.lineTo(w - padR, padT - 4);
    ctx.stroke();

    // Axis ticks
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `500 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${V0}V`, padL - 6, toY(1));
    ctx.fillText(`${(V0 / 2).toFixed(1)}V`, padL - 6, toY(0.5));
    ctx.fillText('0', padL - 6, toY(0));

    ctx.textAlign = 'left';
    ctx.fillText(`${i0Ma.toFixed(1)}mA`, w - padR + 6, toY(1));
    ctx.fillText(`${(i0Ma / 2).toFixed(1)}mA`, w - padR + 6, toY(0.5));
    ctx.fillText('0', w - padR + 6, toY(0));

    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (let k = 0; k <= 5; k++) {
      ctx.fillText(k === 0 ? '0' : `${k}τ`, toX(k), h - padB + 6);
    }

    // τ = RC guide line (63.2% charging / 36.8% discharging)
    const tauX = toX(1);
    const tauFrac = isCharge ? 1 - Math.exp(-1) : Math.exp(-1);
    const tauY = toY(tauFrac);
    ctx.save();
    ctx.strokeStyle = withAlpha(pal.success, 0.55);
    ctx.setLineDash([4, 3]);
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(tauX, padT);
    ctx.lineTo(tauX, h - padB);
    ctx.moveTo(padL, tauY);
    ctx.lineTo(tauX, tauY);
    ctx.stroke();
    ctx.restore();

    drawDot(ctx, tauX, tauY, 3.5, pal.success, pal.surface, 1.3);
    ctx.fillStyle = pal.success;
    ctx.font = `700 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText(isCharge ? 'τ: 63.2% V₀' : 'τ: 36.8% V₀', tauX + 5, tauY - 4);

    // Subtle fill under V_C(t) up to current scrubber tTau
    ctx.save();
    ctx.fillStyle = withAlpha(pal.ink, pal.isDark ? 0.14 : 0.08);
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(0));
    const fillSteps = Math.max(2, Math.round(tTau * 24));
    for (let i = 0; i <= fillSteps; i++) {
      const u = (tTau * i) / fillSteps;
      const f = isCharge ? 1 - Math.exp(-u) : Math.exp(-u);
      ctx.lineTo(toX(u), toY(f));
    }
    ctx.lineTo(toX(tTau), toY(0));
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Dashed curve: i(t)
    ctx.save();
    ctx.strokeStyle = pal.inkMuted;
    ctx.lineWidth = 1.8;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    const steps = 120;
    for (let i = 0; i <= steps; i++) {
      const u = (5 * i) / steps;
      const px = toX(u);
      const py = toY(Math.exp(-u));
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();

    // Solid curve: V_C(t)
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const u = (5 * i) / steps;
      const f = isCharge ? 1 - Math.exp(-u) : Math.exp(-u);
      const px = toX(u);
      const py = toY(f);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Scrubber vertical line & live dots
    const curX = toX(tTau);
    ctx.save();
    ctx.strokeStyle = withAlpha(pal.ink, 0.45);
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(curX, padT);
    ctx.lineTo(curX, h - padB);
    ctx.stroke();
    ctx.restore();

    drawDot(ctx, curX, toY(vcFrac), 4.6, pal.ink, pal.surface, 1.6);
    drawDot(ctx, curX, toY(iFrac), 3.8, pal.surface, pal.inkMuted, 1.8);

    // Top tags
    drawPillTag(ctx, padL + 4, 8, `t = ${(tTau * tauMs).toFixed(1)} ms (${tTau.toFixed(2)}τ)`, pal, 'left');
    drawPillTag(ctx, w - padR - 4, 8, '— V_C(t)   -- i(t)', pal, 'right');

    // Update KPIs
    kpis.set('tau', `${tauMs.toFixed(0)} ms`, `R·C = ${R.toFixed(1)}kΩ × ${C}μF`);
    kpis.set('vc', `${vcNow.toFixed(2)} V`, `${(vcFrac * 100).toFixed(1)}% of V₀`, isCharge ? 'success' : undefined);
    kpis.set('curr', `${iNow.toFixed(2)} mA`, `${(iFrac * 100).toFixed(1)}% of I₀ (${i0Ma.toFixed(1)} mA)`);
    kpis.set('energy', `${uMj.toFixed(2)} mJ`, `Charge q = ${qUc.toFixed(0)} μC`);
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults);
      seg.setActive(state.mode);
      sliders.R.setValue(state.R);
      sliders.C.setValue(state.C);
      sliders.V0.setValue(state.V0);
      sliders.tTau.setValue(state.tTau);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 11: phy-waves — Standing Waves, Organ Pipes & Beats Lab (Animated)
// ============================================================================
function initWavesLab({ canvas, controlsEl, kpiEl, onRegister, session }) {
  const defaults = { mode: 'string', n: 3, L: 1.0, f1: 220, f2: 224 };
  const state = { ...defaults, t: 0, playing: true };

  const playBtn = createEl('button', 'clab-action-btn is-primary', 'Pause');
  playBtn.type = 'button';
  playBtn.addEventListener('click', () => {
    state.playing = !state.playing;
    playBtn.textContent = state.playing ? 'Pause' : 'Play';
    playBtn.classList.toggle('is-primary', state.playing);
  });

  const seg = buildSegmented(
    controlsEl,
    [
      { label: 'String', value: 'string' },
      { label: 'Open Pipe', value: 'open' },
      { label: 'Closed Pipe', value: 'closed' },
      { label: 'Beats', value: 'beats' },
    ],
    state.mode,
    (v) => {
      state.mode = v;
      syncSliderVisibility();
      draw();
    },
    [playBtn]
  );

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'n', label: 'Harmonic Mode n', min: 1, max: 6, step: 1, value: state.n, format: (v) => `n = ${v}` },
      { key: 'L', label: 'Length L', min: 0.5, max: 2.0, step: 0.1, value: state.L, format: (v) => `${v.toFixed(1)} m` },
      { key: 'f1', label: 'Frequency f₁', min: 200, max: 240, step: 1, value: state.f1, format: (v) => `${v} Hz` },
      { key: 'f2', label: 'Frequency f₂', min: 200, max: 240, step: 1, value: state.f2, format: (v) => `${v} Hz` },
    ],
    (key, val) => {
      state[key] = val;
      if (!state.playing) draw();
    }
  );

  function syncSliderVisibility() {
    const isBeats = state.mode === 'beats';
    if (sliders.n.input.parentElement) sliders.n.input.parentElement.style.display = isBeats ? 'none' : '';
    if (sliders.L.input.parentElement) sliders.L.input.parentElement.style.display = isBeats ? 'none' : '';
    if (sliders.f1.input.parentElement) sliders.f1.input.parentElement.style.display = isBeats ? '' : 'none';
    if (sliders.f2.input.parentElement) sliders.f2.input.parentElement.style.display = isBeats ? '' : 'none';
  }
  syncSliderVisibility();

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'k1', label: 'Frequency' },
    { key: 'k2', label: 'Wavelength / Period' },
    { key: 'k3', label: 'Nodes & Antinodes' },
    { key: 'k4', label: 'Harmonic / Beats' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 256);
    clearCanvas(ctx, w, h, pal);

    const { mode, n, L, f1, f2, t } = state;
    const padL = 34;
    const padR = 34;
    const midY = h * 0.54;
    const spanW = w - padL - padR;

    if (mode === 'beats') {
      const df = Math.abs(f1 - f2);
      const fAvg = 0.5 * (f1 + f2);
      const amp = h * 0.28;
      // Scale visual carrier frequency nicely so beats are unmistakable on screen
      const windowSec = 0.6;
      const carrierCycles = 18 + (fAvg - 200) * 0.25;
      const scroll = t * 0.14;

      // Center axis
      ctx.strokeStyle = pal.borderStrong;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padL, midY);
      ctx.lineTo(w - padR, midY);
      ctx.stroke();

      // Beat envelope ±cos(π Δf τ)
      const samples = 240;
      for (const sign of [1, -1]) {
        ctx.save();
        ctx.strokeStyle = pal.success;
        ctx.lineWidth = 1.4;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        for (let i = 0; i <= samples; i++) {
          const frac = i / samples;
          const tau = frac * windowSec + scroll;
          const env = sign * amp * Math.abs(Math.cos(Math.PI * df * tau));
          const px = padL + frac * spanW;
          const py = midY - env;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.restore();
      }

      // Superposed carrier wave
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      for (let i = 0; i <= samples * 2; i++) {
        const frac = i / (samples * 2);
        const tau = frac * windowSec + scroll;
        const val = Math.cos(Math.PI * df * tau) * Math.cos(2 * Math.PI * (carrierCycles / windowSec) * tau);
        const px = padL + frac * spanW;
        const py = midY - amp * val;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      drawPillTag(ctx, 12, 10, `f₁=${f1} Hz  ·  f₂=${f2} Hz`, pal, 'left');
      drawPillTag(ctx, w - 12, 10, df === 0 ? 'Unison (No Beats)' : `f_beat = ${df} Hz`, pal, 'right', df > 0 ? pal.success : null);

      kpis.set('k1', `${df} Hz`, 'Beat freq |f₁ − f₂|', df > 0 ? 'success' : undefined);
      kpis.set('k2', df > 0 ? `${(1 / df).toFixed(3)} s` : '∞', 'Beat period 1/|f₁−f₂|');
      kpis.set('k3', `${fAvg.toFixed(1)} Hz`, 'Carrier average (f₁+f₂)/2');
      kpis.set('k4', df === 0 ? 'Constant Amp' : `${df} beats/s`, 'Max → Min → Max');
      return;
    }

    // Standing Wave Modes: string, open, closed
    const vSound = mode === 'string' ? 120 : 340;
    const harmonicOrder = mode === 'closed' ? 2 * n - 1 : n;
    const lambda = mode === 'closed' ? (4 * L) / harmonicOrder : (2 * L) / harmonicOrder;
    const freq = vSound / lambda;
    const amp = h * 0.24;
    const cosT = Math.cos(t * 3.4);

    // Pipe walls or String fixed clamps
    const wallYTop = midY - amp - 12;
    const wallYBot = midY + amp + 12;
    if (mode === 'string') {
      // Fixed end posts
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(padL, midY - 26);
      ctx.lineTo(padL, midY + 26);
      ctx.moveTo(w - padR, midY - 26);
      ctx.lineTo(w - padR, midY + 26);
      ctx.stroke();
    } else {
      // Organ pipe top & bottom walls
      ctx.strokeStyle = pal.inkSecondary;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(padL, wallYTop);
      ctx.lineTo(w - padR, wallYTop);
      ctx.moveTo(padL, wallYBot);
      ctx.lineTo(w - padR, wallYBot);
      if (mode === 'closed') {
        ctx.moveTo(padL, wallYTop);
        ctx.lineTo(padL, wallYBot);
      }
      ctx.stroke();
    }

    // Equilibrium dashed axis
    ctx.save();
    ctx.strokeStyle = pal.borderStrong;
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, midY);
    ctx.lineTo(w - padR, midY);
    ctx.stroke();
    ctx.restore();

    const spatial = (u) => {
      if (mode === 'string') return Math.sin(n * Math.PI * u);
      if (mode === 'open') return Math.cos(n * Math.PI * u);
      return Math.sin((harmonicOrder * Math.PI * u) / 2);
    };

    const drawStanding = (mult, color, lw, dashed) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = lw;
      if (dashed) ctx.setLineDash([4, 4]);
      ctx.beginPath();
      const steps = 160;
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const px = padL + u * spanW;
        const py = midY - amp * spatial(u) * mult;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    };

    // Envelope guides
    drawStanding(1, withAlpha(pal.inkMuted, 0.45), 1.1, true);
    drawStanding(-1, withAlpha(pal.inkMuted, 0.45), 1.1, true);
    // Ghost anti-phase & primary live wave
    drawStanding(-cosT, withAlpha(pal.inkSecondary, 0.35), 1.3, false);
    drawStanding(cosT, pal.ink, 2.4, false);

    // Compute Nodes (N) & Antinodes (A)
    const nodes = [];
    const antinodes = [];
    if (mode === 'string') {
      for (let k = 0; k <= n; k++) nodes.push(k / n);
      for (let k = 0; k < n; k++) antinodes.push((k + 0.5) / n);
    } else if (mode === 'open') {
      for (let k = 0; k < n; k++) nodes.push((k + 0.5) / n);
      for (let k = 0; k <= n; k++) antinodes.push(k / n);
    } else {
      for (let k = 0; k < n; k++) nodes.push((2 * k) / harmonicOrder);
      for (let k = 0; k < n; k++) antinodes.push((2 * k + 1) / harmonicOrder);
    }

    // Render Node (N) markers
    for (const u of nodes) {
      const px = padL + u * spanW;
      drawDot(ctx, px, midY, 4.2, pal.ink, pal.surface, 1.4);
      ctx.fillStyle = pal.ink;
      ctx.font = `700 9.5px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText('N', px, midY + 7);
    }

    // Render Antinode (A) markers
    for (const u of antinodes) {
      const px = padL + u * spanW;
      const py = midY - amp * spatial(u) * cosT;
      drawDot(ctx, px, py, 3.6, pal.success, pal.surface, 1.3);
      ctx.fillStyle = pal.success;
      ctx.font = `700 9.5px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText('A', px, wallYTop - 3);
    }

    drawPillTag(ctx, 12, 10, `v = ${vSound} m/s · L = ${L.toFixed(1)} m`, pal, 'left');
    drawPillTag(
      ctx,
      w - 12,
      10,
      mode === 'closed' ? `Odd Harmonic #${harmonicOrder}` : `Harmonic n = ${n}`,
      pal,
      'right'
    );

    const overtoneText = n === 1 ? 'Fundamental' : `${n - 1}${n === 2 ? 'st' : n === 3 ? 'nd' : n === 4 ? 'rd' : 'th'} Overtone`;
    kpis.set('k1', `${freq.toFixed(1)} Hz`, `v = ${vSound} m/s`, 'success');
    kpis.set('k2', `${lambda.toFixed(2)} m`, `λ = ${mode === 'closed' ? `4L/${harmonicOrder}` : `2L/${n}`}`);
    kpis.set('k3', `${nodes.length} N / ${antinodes.length} A`, mode === 'closed' ? 'Closed=N, Open=A' : mode === 'open' ? 'Both ends A' : 'Both ends N');
    kpis.set('k4', `${harmonicOrder}${harmonicOrder === 1 ? 'st' : harmonicOrder === 2 ? 'nd' : harmonicOrder === 3 ? 'rd' : 'th'} Harm.`, overtoneText);
  }

  let lastTs = null;
  function tick(ts) {
    if (activeSession !== session) return;
    if (lastTs != null && state.playing) {
      const dt = Math.min((ts - lastTs) / 1000, 0.05);
      state.t += dt;
    }
    lastTs = ts;
    draw();
    session.rafId = requestAnimationFrame(tick);
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults, { t: 0, playing: true });
      seg.setActive(state.mode);
      playBtn.textContent = 'Pause';
      playBtn.classList.add('is-primary');
      sliders.n.setValue(state.n);
      sliders.L.setValue(state.L);
      sliders.f1.setValue(state.f1);
      sliders.f2.setValue(state.f2);
      syncSliderVisibility();
      draw();
    },
  });

  draw();
  if (typeof requestAnimationFrame === 'function') {
    session.rafId = requestAnimationFrame(tick);
  }
}

// ============================================================================
// LAB 12: phy-electrostatics — 2-Charge Electric Field & Potential Axis Lab
// ============================================================================
function initElectrostaticsLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { preset: 'dipole', q1: 4.0, q2: -4.0, d: 4.0 };
  const state = { ...defaults };

  const seg = buildSegmented(
    controlsEl,
    [
      { label: 'Dipole (+q, −q)', value: 'dipole' },
      { label: 'Like (+q, +q)', value: 'like' },
      { label: 'Asymmetric', value: 'asym' },
    ],
    state.preset,
    (v) => {
      state.preset = v;
      if (v === 'dipole') {
        state.q1 = 4.0;
        state.q2 = -4.0;
      } else if (v === 'like') {
        state.q1 = 4.0;
        state.q2 = 4.0;
      } else {
        state.q1 = 6.0;
        state.q2 = -2.0;
      }
      sliders.q1.setValue(state.q1);
      sliders.q2.setValue(state.q2);
      draw();
    }
  );

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'q1', label: 'Charge q₁', min: -6, max: 6, step: 0.5, value: state.q1, format: (v) => `${v > 0 ? '+' : ''}${v.toFixed(1)} μC` },
      { key: 'q2', label: 'Charge q₂', min: -6, max: 6, step: 0.5, value: state.q2, format: (v) => `${v > 0 ? '+' : ''}${v.toFixed(1)} μC` },
      { key: 'd', label: 'Separation d', min: 2.0, max: 8.0, step: 0.5, value: state.d, format: (v) => `${v.toFixed(1)} m` },
    ],
    (key, val) => {
      state[key] = val;
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'nullPt', label: 'Null Point (E=0)' },
    { key: 'emid', label: 'Midpoint E(0)' },
    { key: 'vmid', label: 'Midpoint V(0)' },
    { key: 'force', label: 'Coulomb Force' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 256);
    clearCanvas(ctx, w, h, pal);

    const { q1, q2, d } = state;
    const kC = 8.98755; // k * 1e-6 gives kN/C or kV when q is in μC and r in m
    const x1 = -d / 2;
    const x2 = d / 2;

    const padL = 34;
    const padR = 20;
    const plotW = w - padL - padR;
    const xMin = -8;
    const xMax = 8;
    const toX = (x) => padL + ((x - xMin) / (xMax - xMin)) * plotW;

    // Top band: 2D field & equipotential strip (y: 24..110)
    const fieldCy = 68;
    const sepY = 116;

    // Divider between 2D field view and 1D E(x)/V(x) plot
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, sepY);
    ctx.lineTo(w - padR, sepY);
    ctx.stroke();

    // 2D field vector grid in top band
    const rows = [-2.0, -0.95, 0.95, 2.0];
    const cols = 15;
    for (const wy of rows) {
      const py = fieldCy - wy * 16;
      for (let c = 0; c < cols; c++) {
        const wx = xMin + 0.6 + ((xMax - xMin - 1.2) * c) / (cols - 1);
        const px = toX(wx);
        const dx1 = wx - x1;
        const dx2 = wx - x2;
        const r1sq = dx1 * dx1 + wy * wy;
        const r2sq = dx2 * dx2 + wy * wy;
        if (r1sq < 0.55 || r2sq < 0.55) continue;
        const ex = (q1 * dx1) / Math.pow(r1sq, 1.5) + (q2 * dx2) / Math.pow(r2sq, 1.5);
        const ey = (q1 * wy) / Math.pow(r1sq, 1.5) + (q2 * wy) / Math.pow(r2sq, 1.5);
        const mag = Math.hypot(ex, ey);
        if (mag < 1e-4) continue;
        const len = Math.min(11, 5.5 + Math.log1p(mag * 1.4) * 2.2);
        const ux = (ex / mag) * len;
        const uy = -(ey / mag) * len; // canvas y inverted
        ctx.strokeStyle = withAlpha(pal.inkSecondary, Math.min(0.85, 0.25 + mag * 0.25));
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(px - ux * 0.5, py - uy * 0.5);
        ctx.lineTo(px + ux * 0.5, py + uy * 0.5);
        ctx.stroke();
        drawArrowHead(ctx, px - ux * 0.5, py - uy * 0.5, px + ux * 0.5, py + uy * 0.5, 4.2, withAlpha(pal.inkSecondary, 0.75));
      }
    }

    // Equipotential cue rings around q1 & q2
    for (const [qx, qv] of [
      [x1, q1],
      [x2, q2],
    ]) {
      if (Math.abs(qv) < 0.01) continue;
      const cx = toX(qx);
      ctx.save();
      ctx.strokeStyle = withAlpha(pal.inkMuted, 0.28);
      ctx.setLineDash([2, 3]);
      ctx.lineWidth = 1;
      for (const rad of [17, 29]) {
        ctx.beginPath();
        ctx.arc(cx, fieldCy, rad, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Charge axis line in top band
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, fieldCy);
    ctx.lineTo(w - padR, fieldCy);
    ctx.stroke();

    // Draw Charges q1 & q2
    const drawCharge = (x, q, tag) => {
      const cx = toX(x);
      const isPos = q > 0;
      const isZero = Math.abs(q) < 0.01;
      const fill = isZero ? pal.surface : isPos ? pal.ink : pal.surface;
      const stroke = pal.ink;
      drawDot(ctx, cx, fieldCy, 9, fill, stroke, 2);
      ctx.fillStyle = isZero ? pal.inkMuted : isPos ? pal.surface : pal.ink;
      ctx.font = `700 12px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(isZero ? '0' : isPos ? '+' : '−', cx, fieldCy + 0.5);

      ctx.fillStyle = pal.ink;
      ctx.font = `600 9.5px ${FONT_MONO}`;
      ctx.textBaseline = 'top';
      ctx.fillText(tag, cx, fieldCy + 12);
    };
    drawCharge(x1, q1, 'q₁');
    drawCharge(x2, q2, 'q₂');

    // Bottom band: E_x(x) solid & V(x) dashed along axis (y: 126..234)
    const gTop = 128;
    const gBot = h - 22;
    const gMid = (gTop + gBot) / 2;
    const gHalf = (gBot - gTop) / 2 - 4;

    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(padL, gMid);
    ctx.lineTo(w - padR, gMid);
    ctx.moveTo(toX(0), gTop);
    ctx.lineTo(toX(0), gBot);
    ctx.stroke();

    // Exact axial E_x(x) and V(x) (in kN/C and kV)
    const evalE = (x) => {
      const d1 = x - x1;
      const d2 = x - x2;
      return kC * ((q1 * Math.sign(d1)) / (d1 * d1) + (q2 * Math.sign(d2)) / (d2 * d2));
    };
    const evalV = (x) => kC * (q1 / Math.abs(x - x1) + q2 / Math.abs(x - x2));

    const eScale = 22; // kN/C maps to half-height via soft clamp
    const vScale = 26; // kV maps to half-height via soft clamp
    const plotAxial = (fn, scale, color, lw, dashed) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = lw;
      if (dashed) ctx.setLineDash([5, 4]);
      const steps = 240;
      let penDown = false;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const x = xMin + ((xMax - xMin) * i) / steps;
        if (Math.abs(x - x1) < 0.24 || Math.abs(x - x2) < 0.24) {
          penDown = false;
          continue;
        }
        const val = fn(x);
        const norm = Math.tanh(val / scale);
        const px = toX(x);
        const py = gMid - norm * gHalf;
        if (!penDown) {
          ctx.moveTo(px, py);
          penDown = true;
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.stroke();
      ctx.restore();
    };

    plotAxial(evalV, vScale, pal.inkMuted, 1.7, true);
    plotAxial(evalE, eScale, pal.ink, 2.2, false);

    // Compute exact Null Point (E_x = 0)
    let nullX = null;
    let nullNote = 'None';
    if (Math.abs(q1) < 0.01 && Math.abs(q2) < 0.01) {
      nullNote = 'Zero charges';
    } else if (Math.abs(q1) < 0.01 || Math.abs(q2) < 0.01) {
      nullNote = 'Only at ∞';
    } else if (q1 * q2 > 0) {
      const sq1 = Math.sqrt(Math.abs(q1));
      const sq2 = Math.sqrt(Math.abs(q2));
      nullX = x1 + (d * sq1) / (sq1 + sq2);
      nullNote = 'Between charges';
    } else if (Math.abs(Math.abs(q1) - Math.abs(q2)) < 0.01) {
      nullNote = 'None (Dipole)';
    } else {
      const sq1 = Math.sqrt(Math.abs(q1));
      const sq2 = Math.sqrt(Math.abs(q2));
      if (Math.abs(q1) < Math.abs(q2)) {
        nullX = x1 - (d * sq1) / (sq2 - sq1);
        nullNote = 'Left of q₁';
      } else {
        nullX = x2 + (d * sq2) / (sq1 - sq2);
        nullNote = 'Right of q₂';
      }
    }

    if (nullX !== null && nullX >= xMin && nullX <= xMax) {
      const nx = toX(nullX);
      ctx.save();
      ctx.strokeStyle = pal.success;
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(nx, 24);
      ctx.lineTo(nx, gBot);
      ctx.stroke();
      ctx.restore();
      drawDot(ctx, nx, fieldCy, 4.2, pal.success, pal.surface, 1.4);
      drawDot(ctx, nx, gMid, 4.2, pal.success, pal.surface, 1.4);
      ctx.fillStyle = pal.success;
      ctx.font = `700 9.5px ${FONT_MONO}`;
      ctx.textAlign = nx > w - 75 ? 'right' : 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(`Null (${nullX.toFixed(2)}m)`, nx + (nx > w - 75 ? -5 : 5), gTop + 2);
    }

    // X-axis ticks
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `500 9px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (const xv of [-6, -3, 0, 3, 6]) {
      ctx.fillText(`${xv}m`, toX(xv), gBot + 4);
    }

    drawPillTag(ctx, 12, 8, '2D Field + Axial E(x) & V(x)', pal, 'left');
    drawPillTag(ctx, w - 12, 8, '— E_x(x)   -- V(x)', pal, 'right');

    // Midpoint KPIs
    const rMid = d / 2;
    const eMid = kC * (q1 / (rMid * rMid) - q2 / (rMid * rMid)); // along +x
    const vMid = kC * (q1 / rMid + q2 / rMid);
    const fMn = (kC * Math.abs(q1 * q2)) / (d * d); // mN (since 1e-12 * 9e9 = 9e-3 N = 9 mN)

    kpis.set(
      'nullPt',
      nullX !== null ? `x = ${nullX >= 0 ? '+' : ''}${nullX.toFixed(2)} m` : 'None',
      nullNote,
      nullX !== null ? 'success' : undefined
    );
    kpis.set('emid', `${eMid >= 0 ? '+' : ''}${eMid.toFixed(1)} kN/C`, 'Along +x at x = 0');
    kpis.set('vmid', `${vMid >= 0 ? '+' : ''}${vMid.toFixed(1)} kV`, Math.abs(vMid) < 0.05 ? 'Zero-potential plane' : 'Scalar sum at x = 0');
    kpis.set(
      'force',
      `${fMn.toFixed(2)} mN`,
      q1 * q2 < 0 ? 'Attractive' : q1 * q2 > 0 ? 'Repulsive' : 'Zero force'
    );
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults);
      seg.setActive(state.preset);
      sliders.q1.setValue(state.q1);
      sliders.q2.setValue(state.q2);
      sliders.d.setValue(state.d);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 13: phy-gravitation — Kepler Elliptical Orbit & g(r) Profile Lab
// ============================================================================
function initGravitationLab({ canvas, controlsEl, kpiEl, onRegister, session }) {
  const defaults = { mode: 'kepler', e: 0.5, a: 2.0, rRatio: 1.5 };
  const state = { ...defaults, t: 0, playing: true };

  const playBtn = createEl('button', 'clab-action-btn is-primary', 'Pause');
  playBtn.type = 'button';
  playBtn.addEventListener('click', () => {
    state.playing = !state.playing;
    playBtn.textContent = state.playing ? 'Pause' : 'Play';
    playBtn.classList.toggle('is-primary', state.playing);
  });

  const seg = buildSegmented(
    controlsEl,
    [
      { label: 'Kepler Orbit', value: 'kepler' },
      { label: 'Earth g(r) Profile', value: 'gravity' },
    ],
    state.mode,
    (v) => {
      state.mode = v;
      syncModeUI();
      draw();
    },
    [playBtn]
  );

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'e', label: 'Eccentricity e', min: 0.0, max: 0.75, step: 0.05, value: state.e, format: (v) => v.toFixed(2) },
      { key: 'a', label: 'Semi-Major Axis a', min: 1.0, max: 4.0, step: 0.2, value: state.a, format: (v) => `${v.toFixed(1)} AU` },
      { key: 'rRatio', label: 'Radius r / Rₑ', min: 0.05, max: 4.0, step: 0.05, value: state.rRatio, format: (v) => `${v.toFixed(2)} Rₑ` },
    ],
    (key, val) => {
      state[key] = val;
      if (!state.playing || state.mode === 'gravity') draw();
    }
  );

  function syncModeUI() {
    const isKepler = state.mode === 'kepler';
    playBtn.style.display = isKepler ? '' : 'none';
    if (sliders.e.input.parentElement) sliders.e.input.parentElement.style.display = isKepler ? '' : 'none';
    if (sliders.a.input.parentElement) sliders.a.input.parentElement.style.display = isKepler ? '' : 'none';
    if (sliders.rRatio.input.parentElement) sliders.rRatio.input.parentElement.style.display = isKepler ? 'none' : '';
  }
  syncModeUI();

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'k1', label: 'v_max / v_min' },
    { key: 'k2', label: 'Period T' },
    { key: 'k3', label: 'Peri / Aphelion' },
    { key: 'k4', label: 'Orbital Speed' },
  ]);

  function solveKepler(M, e) {
    let E = M;
    for (let i = 0; i < 6; i++) {
      E = E - (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    }
    return E;
  }

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 256);
    clearCanvas(ctx, w, h, pal);

    if (state.mode === 'kepler') {
      const { e, a, t } = state;
      const b = a * Math.sqrt(1 - e * e);
      const cx = w * 0.5;
      const cy = h * 0.54;
      const scale = Math.min((w * 0.38) / a, (h * 0.38) / Math.max(b, 0.5));
      const rx = a * scale;
      const ry = b * scale;
      const sunX = cx + e * rx; // Sun at right focus
      const sunY = cy;

      // Crosshairs through ellipse center
      ctx.strokeStyle = pal.border;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - rx - 14, cy);
      ctx.lineTo(cx + rx + 14, cy);
      ctx.moveTo(cx, cy - ry - 10);
      ctx.lineTo(cx, cy + ry + 10);
      ctx.stroke();

      // Equal-area sector swept over fixed ΔM (Kepler's 2nd Law)
      const meanRate = 1.15 / Math.sqrt(a);
      const Mnow = (t * meanRate) % (Math.PI * 2);
      const dM = 0.45;
      ctx.save();
      ctx.fillStyle = withAlpha(pal.ink, pal.isDark ? 0.19 : 0.11);
      ctx.beginPath();
      ctx.moveTo(sunX, sunY);
      const secSteps = 24;
      for (let i = 0; i <= secSteps; i++) {
        const Mi = Mnow - dM + (dM * i) / secSteps;
        const Ei = solveKepler(Mi, e);
        const px = cx + rx * Math.cos(Ei);
        const py = cy - ry * Math.sin(Ei);
        ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Orbit ellipse polyline
      ctx.strokeStyle = pal.inkSecondary;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      const oSteps = 120;
      for (let i = 0; i <= oSteps; i++) {
        const ang = (Math.PI * 2 * i) / oSteps;
        const px = cx + rx * Math.cos(ang);
        const py = cy - ry * Math.sin(ang);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();

      // Sun at focus
      drawDot(ctx, sunX, sunY, 7.5, pal.ink, pal.surface, 2);
      ctx.fillStyle = pal.inkMuted;
      ctx.font = `600 9.5px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText('Sun (F)', sunX, sunY + 11);

      // Perihelion & Aphelion labels
      ctx.fillText('Peri', cx + rx + 14, cy + 5);
      ctx.fillText('Aph', cx - rx - 14, cy + 5);

      // Planet live position & radius vector
      const Enow = solveKepler(Mnow, e);
      const px = cx + rx * Math.cos(Enow);
      const py = cy - ry * Math.sin(Enow);
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(sunX, sunY);
      ctx.lineTo(px, py);
      ctx.stroke();

      // Tangent velocity arrow scaled by vis-viva speed
      const rAu = a * (1 - e * Math.cos(Enow));
      const vKmS = 29.78 * Math.sqrt(2 / rAu - 1 / a);
      const tx = -rx * Math.sin(Enow);
      const ty = -ry * Math.cos(Enow);
      const tMag = Math.hypot(tx, ty) || 1;
      const vArrowLen = Math.min(34, 10 + (vKmS / 42) * 20);
      const vx2 = px + (tx / tMag) * vArrowLen;
      const vy2 = py + (ty / tMag) * vArrowLen;
      ctx.strokeStyle = pal.success;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(vx2, vy2);
      ctx.stroke();
      drawArrowHead(ctx, px, py, vx2, vy2, 6, pal.success);
      drawDot(ctx, px, py, 4.8, pal.ink, pal.surface, 1.5);

      const vRatio = (1 + e) / (1 - e);
      const periodYr = Math.pow(a, 1.5);
      drawPillTag(ctx, 12, 10, 'Shaded: Equal Area / Δt (Kepler II)', pal, 'left');
      drawPillTag(ctx, w - 12, 10, `r = ${rAu.toFixed(2)} AU`, pal, 'right');

      kpis.set('k1', `${vRatio.toFixed(2)}×`, 'v_max/v_min = (1+e)/(1−e)', 'success');
      kpis.set('k2', `${periodYr.toFixed(2)} yr`, `T² = a³ (a = ${a.toFixed(1)} AU)`);
      kpis.set('k3', `${(a * (1 - e)).toFixed(2)} / ${(a * (1 + e)).toFixed(2)}`, 'r_min / r_max (AU)');
      kpis.set('k4', `${vKmS.toFixed(1)} km/s`, 'Vis-viva √(GM(2/r−1/a))');
      return;
    }

    // Mode 2: Earth g(r) Depth & Altitude Profile
    const { rRatio } = state;
    const g0 = 9.8;
    const padL = 46;
    const padR = 20;
    const padT = 28;
    const padB = 34;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const toX = (rr) => padL + (rr / 4.0) * plotW;
    const toY = (gr) => h - padB - (gr / 1.15) * plotH;

    // Shaded Earth interior band (0 <= r <= R_e)
    ctx.fillStyle = withAlpha(pal.ink, pal.isDark ? 0.10 : 0.06);
    ctx.fillRect(padL, padT, toX(1) - padL, plotH);

    // Subtle horizontal grid
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    for (const frac of [0.25, 0.5, 0.75, 1.0]) {
      const gy = toY(frac);
      ctx.beginPath();
      ctx.moveTo(padL, gy);
      ctx.lineTo(w - padR, gy);
      ctx.stroke();
    }

    // Axes
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(padL, padT - 4);
    ctx.lineTo(padL, h - padB);
    ctx.lineTo(w - padR + 4, h - padB);
    ctx.stroke();

    // Surface guide line at r = R_e
    ctx.save();
    ctx.strokeStyle = pal.inkSecondary;
    ctx.setLineDash([4, 3]);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(toX(1), padT);
    ctx.lineTo(toX(1), h - padB);
    ctx.stroke();
    ctx.restore();

    // Plot g(r)/g0 curve
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(0));
    ctx.lineTo(toX(1), toY(1));
    const steps = 120;
    for (let i = 1; i <= steps; i++) {
      const rr = 1 + (3 * i) / steps;
      ctx.lineTo(toX(rr), toY(1 / (rr * rr)));
    }
    ctx.stroke();

    // Active probe dot
    const gFrac = rRatio <= 1 ? rRatio : 1 / (rRatio * rRatio);
    const gVal = g0 * gFrac;
    const px = toX(rRatio);
    const py = toY(gFrac);

    ctx.save();
    ctx.strokeStyle = withAlpha(pal.success, 0.6);
    ctx.setLineDash([3, 3]);
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px, h - padB);
    ctx.moveTo(padL, py);
    ctx.lineTo(px, py);
    ctx.stroke();
    ctx.restore();
    drawDot(ctx, px, py, 5, pal.success, pal.surface, 1.6);

    // Axis labels
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `500 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText('g₀', padL - 6, toY(1));
    ctx.fillText('0.5g₀', padL - 6, toY(0.5));
    ctx.fillText('0', padL - 6, toY(0));

    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (const rr of [0, 1, 2, 3, 4]) {
      ctx.fillText(rr === 0 ? '0' : `${rr}Rₑ`, toX(rr), h - padB + 6);
    }

    drawPillTag(ctx, padL + 4, 8, 'Inside: g ∝ r  |  Outside: g ∝ 1/r²', pal, 'left');
    drawPillTag(ctx, w - 12, 8, rRatio < 1 ? 'Inside Earth (Depth)' : rRatio === 1 ? 'Surface Peak' : 'Above Surface', pal, 'right');

    const ReKm = 6371;
    const locLabel =
      rRatio < 1
        ? `Depth ${((1 - rRatio) * ReKm).toFixed(0)} km`
        : Math.abs(rRatio - 1) < 0.01
          ? 'Earth Surface'
          : `Alt ${((rRatio - 1) * ReKm).toFixed(0)} km`;
    const veKmS = rRatio >= 1 ? 11.19 / Math.sqrt(rRatio) : 11.19 * Math.sqrt(1.5 - 0.5 * rRatio * rRatio);

    kpis.set('k1', `${gVal.toFixed(2)} m/s²`, `g(r) at ${rRatio.toFixed(2)} Rₑ`, 'success');
    kpis.set('k2', `${(gFrac * 100).toFixed(1)}%`, 'Fraction g / g₀');
    kpis.set('k3', locLabel, rRatio <= 1 ? 'Linear ramp' : 'Inverse-square');
    kpis.set('k4', `${veKmS.toFixed(2)} km/s`, 'Escape velocity v_e(r)');
  }

  let lastTs = null;
  function tick(ts) {
    if (activeSession !== session) return;
    if (lastTs != null && state.playing && state.mode === 'kepler') {
      const dt = Math.min((ts - lastTs) / 1000, 0.05);
      state.t += dt;
    }
    lastTs = ts;
    if (state.mode === 'kepler') {
      draw();
    }
    session.rafId = requestAnimationFrame(tick);
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults, { t: 0, playing: true });
      seg.setActive(state.mode);
      playBtn.textContent = 'Pause';
      playBtn.classList.add('is-primary');
      sliders.e.setValue(state.e);
      sliders.a.setValue(state.a);
      sliders.rRatio.setValue(state.rRatio);
      syncModeUI();
      draw();
    },
  });

  draw();
  if (typeof requestAnimationFrame === 'function') {
    session.rafId = requestAnimationFrame(tick);
  }
}

// ============================================================================
// LAB 14: chem-kinetics — 0th, 1st & 2nd Order Kinetics Decay Lab
// ============================================================================
function initKineticsLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { focus: 'all', a0: 2.0, kBase: 0.3, temp: 300 };
  const state = { ...defaults };

  const seg = buildSegmented(
    controlsEl,
    [
      { label: 'All Orders', value: 'all' },
      { label: '0th Order', value: 'zero' },
      { label: '1st Order', value: 'first' },
      { label: '2nd Order', value: 'second' },
    ],
    state.focus,
    (v) => {
      state.focus = v;
      draw();
    }
  );

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'a0', label: 'Initial [A]₀', min: 0.5, max: 4.0, step: 0.1, value: state.a0, format: (v) => `${v.toFixed(1)} M` },
      { key: 'kBase', label: 'Rate Const k (300K)', min: 0.1, max: 1.0, step: 0.05, value: state.kBase, format: (v) => v.toFixed(2) },
      { key: 'temp', label: 'Temperature T', min: 280, max: 400, step: 5, value: state.temp, format: (v) => `${v} K` },
    ],
    (key, val) => {
      state[key] = val;
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'keff', label: 'Effective k(T)' },
    { key: 'thalf', label: 'Half-Life t½' },
    { key: 't75', label: 't₇₅% Milestone' },
    { key: 't90', label: 't₉₀% Milestone' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 256);
    clearCanvas(ctx, w, h, pal);

    const { focus, a0, kBase, temp } = state;
    // Arrhenius temperature factor with representative E_a = 15 kJ/mol
    const EaOverR = 15000 / 8.314;
    const arrFactor = Math.exp(-EaOverR * (1 / temp - 1 / 300));
    const k = kBase * arrFactor;

    // Order formulas
    const orders = {
      zero: {
        name: '0th Order',
        fn: (t) => Math.max(0, a0 - k * t),
        t50: a0 / (2 * k),
        t75: (0.75 * a0) / k,
        t90: (0.9 * a0) / k,
      },
      first: {
        name: '1st Order',
        fn: (t) => a0 * Math.exp(-k * t),
        t50: Math.LN2 / k,
        t75: (2 * Math.LN2) / k,
        t90: Math.LN10 / k,
      },
      second: {
        name: '2nd Order',
        fn: (t) => a0 / (1 + k * a0 * t),
        t50: 1 / (k * a0),
        t75: 3 / (k * a0),
        t90: 9 / (k * a0),
      },
    };

    const padL = 46;
    const padR = 20;
    const padT = 28;
    const padB = 34;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const tMax = 12;
    const yMax = 4.2;
    const toX = (t) => padL + (t / tMax) * plotW;
    const toY = (c) => h - padB - (c / yMax) * plotH;

    // Reference percentage guides for current [A]0: 50%, 25%, 10%
    for (const [frac, lbl] of [
      [0.5, '50%'],
      [0.25, '25%'],
      [0.1, '10%'],
    ]) {
      const gy = toY(a0 * frac);
      ctx.save();
      ctx.strokeStyle = pal.border;
      ctx.setLineDash([3, 4]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padL, gy);
      ctx.lineTo(w - padR, gy);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = pal.inkMuted;
      ctx.font = `500 8.5px ${FONT_MONO}`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(lbl, w - padR - 2, gy - 5);
    }

    // Axes
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(padL, padT - 4);
    ctx.lineTo(padL, h - padB);
    ctx.lineTo(w - padR + 4, h - padB);
    ctx.stroke();

    // Axis ticks
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `500 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText('4.0M', padL - 6, toY(4));
    ctx.fillText('2.0M', padL - 6, toY(2));
    ctx.fillText('0', padL - 6, toY(0));

    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (const tv of [0, 3, 6, 9, 12]) {
      ctx.fillText(`${tv}s`, toX(tv), h - padB + 6);
    }

    const drawOrderCurve = (key, dash, baseWidth, baseColor) => {
      const isDim = focus !== 'all' && focus !== key;
      const isEmph = focus === key;
      ctx.save();
      ctx.strokeStyle = isDim ? withAlpha(pal.inkMuted, 0.28) : isEmph ? pal.ink : baseColor;
      ctx.lineWidth = isEmph ? 2.6 : baseWidth;
      if (dash.length) ctx.setLineDash(dash);
      ctx.beginPath();
      const steps = 140;
      for (let i = 0; i <= steps; i++) {
        const tv = (tMax * i) / steps;
        const cv = orders[key].fn(tv);
        const px = toX(tv);
        const py = toY(cv);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    };

    drawOrderCurve('zero', [3, 3], 1.7, pal.inkMuted);
    drawOrderCurve('second', [7, 4], 1.9, pal.inkSecondary);
    drawOrderCurve('first', [], 2.3, pal.ink);

    // Mark t½, t75%, t90% for active order (default: 1st order in 'all' view)
    const activeKey = focus === 'all' ? 'first' : focus;
    const act = orders[activeKey];
    const marks = [
      { t: act.t50, frac: 0.5, lbl: 't½', col: pal.success },
      { t: act.t75, frac: 0.25, lbl: 't₇₅', col: pal.ink },
      { t: act.t90, frac: 0.1, lbl: 't₉₀', col: pal.inkSecondary },
    ];
    for (const m of marks) {
      if (m.t <= tMax) {
        const mx = toX(m.t);
        const my = toY(a0 * m.frac);
        ctx.save();
        ctx.strokeStyle = withAlpha(m.col, 0.5);
        ctx.setLineDash([3, 3]);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(mx, my);
        ctx.lineTo(mx, h - padB);
        ctx.stroke();
        ctx.restore();
        drawDot(ctx, mx, my, 4, m.col, pal.surface, 1.4);
        ctx.fillStyle = m.col;
        ctx.font = `700 9.5px ${FONT_MONO}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(m.lbl, mx, my - 5);
      }
    }

    // In 'all' view also show dots at 0th & 2nd half-lives
    if (focus === 'all') {
      for (const extraKey of ['zero', 'second']) {
        const th = orders[extraKey].t50;
        if (th <= tMax) {
          drawDot(ctx, toX(th), toY(a0 * 0.5), 3.2, pal.surface, pal.inkSecondary, 1.5);
        }
      }
    }

    drawPillTag(ctx, padL + 4, 8, `Arrhenius: ${arrFactor.toFixed(2)}× (${temp} K)`, pal, 'left');
    drawPillTag(ctx, w - 12, 8, '··· 0th   — 1st   -- 2nd', pal, 'right');

    const fmtT = (v) => (v > 99 ? `${v.toFixed(0)} s` : `${v.toFixed(2)} s`);
    kpis.set('keff', k.toFixed(3), `${arrFactor.toFixed(2)}× vs 300 K`, arrFactor > 1.05 ? 'success' : undefined);
    kpis.set(
      'thalf',
      fmtT(act.t50),
      focus === 'all' ? `0th:${orders.zero.t50.toFixed(1)}s · 2nd:${orders.second.t50.toFixed(1)}s` : `${act.name} half-life`,
      'success'
    );
    kpis.set('t75', fmtT(act.t75), `= ${(act.t75 / act.t50).toFixed(2)} × t½`);
    kpis.set('t90', fmtT(act.t90), `= ${(act.t90 / act.t50).toFixed(2)} × t½`);
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults);
      seg.setActive(state.focus);
      sliders.a0.setValue(state.a0);
      sliders.kBase.setValue(state.kBase);
      sliders.temp.setValue(state.temp);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 15: chem-equilibrium — Acid-Base Titration & Henderson Buffer pH Lab
// ============================================================================
function initEquilibriumLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { mode: 'wa-sb', pka: 4.8, M: 0.1 };
  const state = { ...defaults };

  const seg = buildSegmented(
    controlsEl,
    [
      { label: 'Weak Acid + Strong Base', value: 'wa-sb' },
      { label: 'Strong Acid + Strong Base', value: 'sa-sb' },
      { label: 'Weak Base + Strong Acid', value: 'wb-sa' },
    ],
    state.mode,
    (v) => {
      state.mode = v;
      draw();
    }
  );

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'pka', label: 'pKₐ (or pK_b)', min: 3.0, max: 9.0, step: 0.2, value: state.pka, format: (v) => v.toFixed(1) },
      { key: 'M', label: 'Molarity M (25 mL)', min: 0.05, max: 0.5, step: 0.05, value: state.M, format: (v) => `${v.toFixed(2)} M` },
    ],
    (key, val) => {
      state[key] = val;
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'initPh', label: 'Initial pH' },
    { key: 'halfEq', label: 'Half-Equiv pH' },
    { key: 'eqPh', label: 'Equivalence pH' },
    { key: 'indicator', label: 'Best Indicator' },
  ]);

  // Exact monotonic bisection solver for weak acid (Ka) titrated with strong base
  function solveWeakAcidPh(Va, Ca, Vb, Cb, pKa) {
    const Ka = Math.pow(10, -pKa);
    const Kw = 1e-14;
    const vt = Va + Vb;
    const ca = (Ca * Va) / vt;
    const cb = (Cb * Vb) / vt;
    let lo = 0;
    let hi = 14;
    for (let i = 0; i < 42; i++) {
      const mid = 0.5 * (lo + hi);
      const h = Math.pow(10, -mid);
      // Charge balance: [H+] + [Na+] - [OH-] - [A-] = 0 (strictly decreasing in pH)
      const f = h + cb - Kw / h - (ca * Ka) / (h + Ka);
      if (f > 0) lo = mid;
      else hi = mid;
    }
    return 0.5 * (lo + hi);
  }

  function evalPh(V) {
    const Va = 25;
    const { mode, pka, M } = state;
    const Kw = 1e-14;
    if (mode === 'sa-sb') {
      const cNet = (M * (Va - V)) / (Va + V);
      const h = 0.5 * (cNet + Math.sqrt(cNet * cNet + 4 * Kw));
      return -Math.log10(Math.max(h, 1e-15));
    }
    if (mode === 'wa-sb') {
      return solveWeakAcidPh(Va, M, V, M, pka);
    }
    // wb-sa: exact symmetry via pOH = weak-acid solver with pKb = pka
    return 14 - solveWeakAcidPh(Va, M, V, M, pka);
  }

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 256);
    clearCanvas(ctx, w, h, pal);

    const { mode, pka } = state;
    const padL = 42;
    const padR = 20;
    const padT = 26;
    const padB = 34;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const vMax = 50;
    const toX = (v) => padL + (v / vMax) * plotW;
    const toY = (ph) => h - padB - (ph / 14) * plotH;

    // Indicator transition strips along right side
    const drawIndBand = (phLo, phHi, label, isRec) => {
      const yTop = toY(phHi);
      const yBot = toY(phLo);
      ctx.fillStyle = isRec ? withAlpha(pal.success, pal.isDark ? 0.2 : 0.14) : withAlpha(pal.inkMuted, 0.08);
      ctx.fillRect(padL, yTop, plotW, yBot - yTop);
      ctx.fillStyle = isRec ? pal.success : pal.inkMuted;
      ctx.font = `600 8.5px ${FONT_MONO}`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, w - padR - 4, (yTop + yBot) / 2);
    };

    const recPhen = mode === 'wa-sb' || mode === 'sa-sb';
    const recMo = mode === 'wb-sa' || mode === 'sa-sb';
    drawIndBand(8.2, 10.0, 'Phenolphthalein', recPhen);
    drawIndBand(3.1, 4.4, 'Methyl Orange', recMo);

    // Henderson Buffer Zone shading (pK_a ± 1 for WA, or 14 − pK_b ± 1 for WB)
    if (mode !== 'sa-sb') {
      const centerPh = mode === 'wa-sb' ? pka : 14 - pka;
      const bTop = toY(Math.min(14, centerPh + 1));
      const bBot = toY(Math.max(0, centerPh - 1));
      const bx1 = toX(2.5);
      const bx2 = toX(22.5);
      ctx.fillStyle = withAlpha(pal.ink, pal.isDark ? 0.14 : 0.08);
      ctx.fillRect(bx1, bTop, bx2 - bx1, bBot - bTop);
      ctx.strokeStyle = withAlpha(pal.inkSecondary, 0.35);
      ctx.lineWidth = 1;
      ctx.strokeRect(bx1, bTop, bx2 - bx1, bBot - bTop);
      ctx.fillStyle = pal.inkSecondary;
      ctx.font = `600 9px ${FONT_MONO}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText('Buffer Zone (±1)', bx1 + 4, bTop + 3);
    }

    // pH = 7 neutral line
    ctx.save();
    ctx.strokeStyle = pal.borderStrong;
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, toY(7));
    ctx.lineTo(w - padR, toY(7));
    ctx.stroke();
    ctx.restore();

    // Axes
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(padL, padT - 4);
    ctx.lineTo(padL, h - padB);
    ctx.lineTo(w - padR + 4, h - padB);
    ctx.stroke();

    // Ticks
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `500 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (const ph of [0, 7, 14]) {
      ctx.fillText(`${ph}`, padL - 6, toY(ph));
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (const vv of [0, 12.5, 25, 37.5, 50]) {
      ctx.fillText(`${vv}mL`, toX(vv), h - padB + 6);
    }

    // Titration curve
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    const steps = 180;
    for (let i = 0; i <= steps; i++) {
      const vv = (vMax * i) / steps;
      const px = toX(vv);
      const py = toY(evalPh(vv));
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Half-equivalence & Equivalence markers
    const phInit = evalPh(0);
    const phHalf = evalPh(12.5);
    const phEq = evalPh(25);

    const eqX = toX(25);
    const eqY = toY(phEq);
    ctx.save();
    ctx.strokeStyle = withAlpha(pal.success, 0.55);
    ctx.setLineDash([3, 3]);
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(eqX, padT);
    ctx.lineTo(eqX, h - padB);
    ctx.stroke();
    ctx.restore();
    drawDot(ctx, eqX, eqY, 4.6, pal.success, pal.surface, 1.5);
    ctx.fillStyle = pal.success;
    ctx.font = `700 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(`Eq (${phEq.toFixed(2)})`, eqX + 6, eqY);

    if (mode !== 'sa-sb') {
      const hx = toX(12.5);
      const hy = toY(phHalf);
      drawDot(ctx, hx, hy, 4, pal.ink, pal.surface, 1.4);
      ctx.fillStyle = pal.ink;
      ctx.font = `600 9px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText(mode === 'wa-sb' ? `pH=pKₐ` : `pH=14−pK_b`, hx, hy - 6);
    }

    drawPillTag(ctx, padL + 4, 8, `V_eq = 25.0 mL  ·  M = ${state.M.toFixed(2)} M`, pal, 'left');

    const eqNature = Math.abs(phEq - 7) < 0.08 ? 'Neutral' : phEq > 7 ? 'Basic salt hydrolysis' : 'Acidic salt hydrolysis';
    const bestInd = mode === 'wa-sb' ? 'Phenolphthalein' : mode === 'wb-sa' ? 'Methyl Orange' : 'Either (pH 3–10)';
    kpis.set('initPh', phInit.toFixed(2), 'At V = 0 mL');
    kpis.set('halfEq', phHalf.toFixed(2), mode === 'sa-sb' ? 'No buffer region' : mode === 'wa-sb' ? `≈ pKₐ (${pka.toFixed(1)})` : `≈ 14−pK_b (${(14 - pka).toFixed(1)})`);
    kpis.set('eqPh', phEq.toFixed(2), eqNature, 'success');
    kpis.set('indicator', bestInd, mode === 'wa-sb' ? 'Range 8.2–10.0' : mode === 'wb-sa' ? 'Range 3.1–4.4' : 'Steep jump at V_eq');
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults);
      seg.setActive(state.mode);
      sliders.pka.setValue(state.pka);
      sliders.M.setValue(state.M);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 16: math-complex — Argand Plane n-th Roots of Unity & Rotation Lab
// ============================================================================
function initComplexLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { preset: 'custom', r: 1.5, thetaDeg: 60, n: 5 };
  const state = { ...defaults };

  const seg = buildSegmented(
    controlsEl,
    [
      { label: 'General z = r e^(iθ)', value: 'custom' },
      { label: 'Roots of Unity (z=1)', value: 'unity' },
      { label: 'Cube Roots (1, ω, ω²)', value: 'omega' },
    ],
    state.preset,
    (v) => {
      state.preset = v;
      if (v === 'unity') {
        state.r = 1.0;
        state.thetaDeg = 0;
        state.n = 6;
      } else if (v === 'omega') {
        state.r = 1.0;
        state.thetaDeg = 0;
        state.n = 3;
      } else {
        state.r = 1.5;
        state.thetaDeg = 60;
        state.n = 5;
      }
      sliders.r.setValue(state.r);
      sliders.thetaDeg.setValue(state.thetaDeg);
      sliders.n.setValue(state.n);
      draw();
    }
  );

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'r', label: 'Modulus r = |z|', min: 0.5, max: 3.0, step: 0.1, value: state.r, format: (v) => v.toFixed(1) },
      { key: 'thetaDeg', label: 'Argument θ', min: 0, max: 360, step: 5, value: state.thetaDeg, format: (v) => `${v}°` },
      { key: 'n', label: 'Root Order n', min: 2, max: 8, step: 1, value: state.n, format: (v) => `n = ${v}` },
    ],
    (key, val) => {
      state[key] = val;
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'rect', label: 'Cartesian z' },
    { key: 'euler', label: 'Euler / Polar' },
    { key: 'z2', label: 'Rotation z²' },
    { key: 'roots', label: 'n-th Roots (n-gon)' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 256);
    clearCanvas(ctx, w, h, pal);

    const { r, thetaDeg, n } = state;
    const theta = (thetaDeg * Math.PI) / 180;
    const rootR = Math.pow(r, 1 / n);

    const cx = w * 0.5;
    const cy = h * 0.52;
    const maxCoord = Math.max(2.6, r * 1.18, rootR * 1.35);
    const scale = Math.min(w * 0.4, h * 0.42) / maxCoord;
    const toX = (re) => cx + re * scale;
    const toY = (im) => cy - im * scale;

    // Subtle concentric unit circle |z| = 1
    ctx.save();
    ctx.strokeStyle = pal.border;
    ctx.setLineDash([3, 3]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, 1 * scale, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Root circle |w| = r^(1/n)
    ctx.save();
    ctx.strokeStyle = pal.borderStrong;
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(cx, cy, rootR * scale, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Argand Axes (Re / Im)
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(20, cy);
    ctx.lineTo(w - 20, cy);
    ctx.moveTo(cx, 18);
    ctx.lineTo(cx, h - 18);
    ctx.stroke();

    ctx.fillStyle = pal.inkMuted;
    ctx.font = `600 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText('Re(z)', w - 22, cy - 4);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Im(z)', cx + 6, 18);

    // Compute n-th roots w_k
    const roots = [];
    for (let k = 0; k < n; k++) {
      const ang = (theta + 2 * Math.PI * k) / n;
      roots.push({
        k,
        ang,
        px: toX(rootR * Math.cos(ang)),
        py: toY(rootR * Math.sin(ang)),
      });
    }

    // Regular n-gon fill & edges
    ctx.save();
    ctx.fillStyle = withAlpha(pal.ink, pal.isDark ? 0.13 : 0.07);
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    roots.forEach((rt, idx) => {
      if (idx === 0) ctx.moveTo(rt.px, rt.py);
      else ctx.lineTo(rt.px, rt.py);
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Spokes and root vertices w_0 .. w_{n-1}
    for (const rt of roots) {
      ctx.strokeStyle = withAlpha(pal.inkSecondary, 0.35);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(rt.px, rt.py);
      ctx.stroke();

      const isPrincipal = rt.k === 0;
      drawDot(ctx, rt.px, rt.py, isPrincipal ? 4.4 : 3.4, isPrincipal ? pal.success : pal.ink, pal.surface, 1.4);

      const lx = cx + (rootR * scale + 13) * Math.cos(rt.ang);
      const ly = cy - (rootR * scale + 13) * Math.sin(rt.ang);
      ctx.fillStyle = isPrincipal ? pal.success : pal.inkSecondary;
      ctx.font = `600 9px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`w${rt.k}`, lx, ly);
    }

    // Vector z² (dashed, clipped nicely inside canvas bounds)
    const r2 = r * r;
    const th2 = 2 * theta;
    const r2Vis = Math.min(r2, maxCoord * 0.96);
    const z2x = toX(r2Vis * Math.cos(th2));
    const z2y = toY(r2Vis * Math.sin(th2));
    ctx.save();
    ctx.strokeStyle = pal.inkMuted;
    ctx.setLineDash([4, 3]);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(z2x, z2y);
    ctx.stroke();
    ctx.restore();
    drawArrowHead(ctx, cx, cy, z2x, z2y, 6, pal.inkMuted);
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `600 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('z²', z2x + 6, z2y);

    // Primary vector z
    const zx = toX(r * Math.cos(theta));
    const zy = toY(r * Math.sin(theta));
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(zx, zy);
    ctx.stroke();
    drawArrowHead(ctx, cx, cy, zx, zy, 7.5, pal.ink);
    drawDot(ctx, zx, zy, 3.8, pal.ink, pal.surface, 1.3);

    // Angle arc θ
    if (thetaDeg > 0) {
      ctx.strokeStyle = pal.inkSecondary;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.min(20, r * scale * 0.45), -theta, 0);
      ctx.stroke();
    }

    drawPillTag(ctx, 12, 10, `Regular ${n}-gon · Δθ = ${(360 / n).toFixed(1)}°`, pal, 'left');
    drawPillTag(ctx, w - 12, 10, '— z   -- z²   ● w₀', pal, 'right');

    const re = r * Math.cos(theta);
    const im = r * Math.sin(theta);
    const thetaPi = thetaDeg / 180;
    kpis.set('rect', `${re.toFixed(2)} ${im >= 0 ? '+' : '−'} ${Math.abs(im).toFixed(2)}i`, `|z| = ${r.toFixed(1)}`);
    kpis.set('euler', `${r.toFixed(1)}·e^(i·${thetaPi.toFixed(2)}π)`, `arg(z) = ${thetaDeg}°`, 'success');
    kpis.set('z2', `${r2.toFixed(2)} ∠ ${(thetaDeg * 2) % 360}°`, 'Modulus² & angle ×2');
    kpis.set('roots', `|w| = ${rootR.toFixed(2)}`, `Σ w_k = 0 · ${n} roots`);
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults);
      seg.setActive(state.preset);
      sliders.r.setValue(state.r);
      sliders.thetaDeg.setValue(state.thetaDeg);
      sliders.n.setValue(state.n);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 17: math-vectors — Vector Dot, Cross & Projection Visualizer
// ============================================================================
function initVectorsLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { a: 4.0, b: 5.0, theta: 50 };
  const state = { ...defaults };

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'a', label: 'Magnitude |a|', min: 1.0, max: 6.0, step: 0.2, value: state.a, format: (v) => v.toFixed(1) },
      { key: 'b', label: 'Magnitude |b|', min: 1.0, max: 6.0, step: 0.2, value: state.b, format: (v) => v.toFixed(1) },
      { key: 'theta', label: 'Angle θ', min: 0, max: 180, step: 1, value: state.theta, format: (v) => `${v}°` },
    ],
    (key, val) => {
      state[key] = val;
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'dot', label: 'Dot Product a · b' },
    { key: 'cross', label: 'Cross Area |a × b|' },
    { key: 'proj', label: 'Proj of a on b' },
    { key: 'res', label: 'Resultant |a + b|' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 256);
    clearCanvas(ctx, w, h, pal);

    const { a, b, theta } = state;
    const rad = (theta * Math.PI) / 180;
    const dot = a * b * Math.cos(rad);
    const cross = a * b * Math.sin(rad);
    const proj = a * Math.cos(rad);
    const res = Math.sqrt(a * a + b * b + 2 * dot);

    // Responsive coordinate frame keeping both acute & obtuse angles comfortably inside frame
    const ox = w * 0.36;
    const oy = h * 0.76;
    const scale = Math.min((w * 0.28) / 6, (h * 0.56) / 6);

    const bx = ox + b * scale;
    const by = oy;
    const ax = ox + a * Math.cos(rad) * scale;
    const ay = oy - a * Math.sin(rad) * scale;
    const sumX = ax + (bx - ox);
    const sumY = ay;
    const footX = ax;
    const footY = oy;

    // Subtle baseline along b (extended left for obtuse negative projection)
    ctx.save();
    ctx.strokeStyle = pal.borderStrong;
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(20, oy);
    ctx.lineTo(w - 20, oy);
    ctx.stroke();
    ctx.restore();

    // Shaded Parallelogram Area = |a × b|
    if (cross > 0.05) {
      ctx.save();
      ctx.fillStyle = withAlpha(pal.ink, pal.isDark ? 0.14 : 0.08);
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(bx, by);
      ctx.lineTo(sumX, sumY);
      ctx.lineTo(ax, ay);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = withAlpha(pal.inkSecondary, 0.45);
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(sumX, sumY);
      ctx.lineTo(ax, ay);
      ctx.stroke();
      ctx.restore();

      const pcx = (ox + bx + sumX + ax) / 4;
      const pcy = (oy + by + sumY + ay) / 4;
      ctx.fillStyle = pal.inkSecondary;
      ctx.font = `700 10px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`Area = ${cross.toFixed(1)}`, pcx, pcy);
    }

    // Perpendicular drop line from tip of a onto line of b + right-angle square
    if (theta > 2 && theta < 178) {
      ctx.save();
      ctx.strokeStyle = pal.inkMuted;
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(footX, footY);
      ctx.stroke();
      ctx.restore();

      const sq = 7;
      const dir = proj >= 0 ? -1 : 1;
      ctx.strokeStyle = pal.inkMuted;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(footX + dir * sq, footY);
      ctx.lineTo(footX + dir * sq, footY - sq);
      ctx.lineTo(footX, footY - sq);
      ctx.stroke();
    }

    // Highlighted Projection segment along b
    const projColor = Math.abs(proj) < 0.05 ? pal.inkMuted : proj > 0 ? pal.success : pal.danger;
    ctx.strokeStyle = projColor;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(footX, footY);
    ctx.stroke();

    // Vector b
    ctx.strokeStyle = pal.inkSecondary;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(bx, by);
    ctx.stroke();
    drawArrowHead(ctx, ox, oy, bx, by, 8, pal.inkSecondary);

    // Vector a
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(ax, ay);
    ctx.stroke();
    drawArrowHead(ctx, ox, oy, ax, ay, 8.5, pal.ink);
    drawDot(ctx, ox, oy, 3.6, pal.ink, pal.surface, 1.3);

    // Angle arc θ
    if (theta > 0) {
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(ox, oy, 22, -rad, 0);
      ctx.stroke();
      ctx.fillStyle = pal.ink;
      ctx.font = `600 9.5px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${theta}°`, ox + 32 * Math.cos(rad / 2), oy - 32 * Math.sin(rad / 2));
    }

    // Labels for a, b, and projection
    ctx.fillStyle = pal.ink;
    ctx.font = `700 11px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`a (${a.toFixed(1)})`, ax, ay - 8);

    ctx.fillStyle = pal.inkSecondary;
    ctx.textBaseline = 'top';
    ctx.fillText(`b (${b.toFixed(1)})`, bx, by + 8);

    ctx.fillStyle = projColor;
    ctx.font = `600 9.5px ${FONT_MONO}`;
    ctx.fillText(`Proj = ${proj.toFixed(2)}`, (ox + footX) / 2, oy + 14);

    drawPillTag(ctx, 12, 10, cross > 0.05 ? 'a × b : ⊙ Out of Plane (+k̂)' : 'a × b = 0 (Collinear)', pal, 'left');
    drawPillTag(
      ctx,
      w - 12,
      10,
      theta < 90 ? 'Acute (a·b > 0)' : theta === 90 ? 'Orthogonal (a·b = 0)' : 'Obtuse (a·b < 0)',
      pal,
      'right',
      theta < 90 ? pal.success : theta > 90 ? pal.danger : null
    );

    kpis.set(
      'dot',
      dot.toFixed(2),
      theta === 90 ? 'Perpendicular (cos90°=0)' : theta < 90 ? 'Positive (Acute)' : 'Negative (Obtuse)',
      theta < 90 ? 'success' : theta > 90 ? 'danger' : undefined
    );
    kpis.set('cross', cross.toFixed(2), 'Parallelogram area |a||b|sinθ');
    kpis.set('proj', proj.toFixed(2), `|a|cosθ = ${a.toFixed(1)}·cos${theta}°`);
    kpis.set('res', res.toFixed(2), '√(a² + b² + 2ab cosθ)');
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults);
      sliders.a.setValue(state.a);
      sliders.b.setValue(state.b);
      sliders.theta.setValue(state.theta);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 18: math-prob — Binomial Distribution B(n, p) Lab
// ============================================================================
function initBinomialLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { n: 12, p: 0.4 };
  const state = { ...defaults };

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'n', label: 'Trials n', min: 4, max: 30, step: 1, value: state.n, format: (v) => `${v}` },
      { key: 'p', label: 'Success Prob p', min: 0.05, max: 0.95, step: 0.05, value: state.p, format: (v) => v.toFixed(2) },
    ],
    (key, val) => {
      state[key] = val;
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'mean', label: 'Mean μ = np' },
    { key: 'var', label: 'Variance σ²' },
    { key: 'sd', label: 'Std Dev σ' },
    { key: 'mode', label: 'Mode & P(mode)' },
  ]);

  // Precompute log factorials up to n = 30
  const logFact = [0];
  for (let i = 1; i <= 32; i++) logFact[i] = logFact[i - 1] + Math.log(i);

  function binomPmf(n, k, p) {
    const logC = logFact[n] - logFact[k] - logFact[n - k];
    return Math.exp(logC + k * Math.log(p) + (n - k) * Math.log(1 - p));
  }

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 256);
    clearCanvas(ctx, w, h, pal);

    const { n, p } = state;
    const q = 1 - p;
    const mu = n * p;
    const variance = n * p * q;
    const sigma = Math.sqrt(variance);

    const probs = [];
    let maxP = 0;
    let pWithin1Sigma = 0;
    for (let k = 0; k <= n; k++) {
      const pk = binomPmf(n, k, p);
      probs.push(pk);
      if (pk > maxP) maxP = pk;
      if (k >= mu - sigma && k <= mu + sigma) pWithin1Sigma += pk;
    }

    const modeIndices = [];
    for (let k = 0; k <= n; k++) {
      if (Math.abs(probs[k] - maxP) < 1e-6) modeIndices.push(k);
    }

    const padL = 44;
    const padR = 18;
    const padT = 32;
    const padB = 34;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const yMax = Math.max(maxP * 1.18, 0.08);
    const slotW = plotW / (n + 1);
    const toCenterX = (k) => padL + (k + 0.5) * slotW;
    const toY = (val) => h - padB - (val / yMax) * plotH;

    // Horizontal grid lines
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    for (let i = 1; i <= 3; i++) {
      const gy = padT + (plotH * i) / 4;
      ctx.beginPath();
      ctx.moveTo(padL, gy);
      ctx.lineTo(w - padR, gy);
      ctx.stroke();
    }

    // μ ± σ shaded backdrop band
    const sLoX = Math.max(padL, toCenterX(mu - sigma));
    const sHiX = Math.min(w - padR, toCenterX(mu + sigma));
    ctx.fillStyle = withAlpha(pal.ink, pal.isDark ? 0.09 : 0.05);
    ctx.fillRect(sLoX, padT, Math.max(0, sHiX - sLoX), plotH);

    // Histogram bars
    const barW = Math.max(3, slotW * 0.72);
    const labelStep = n <= 14 ? 1 : n <= 24 ? 2 : 5;
    for (let k = 0; k <= n; k++) {
      const pk = probs[k];
      const cx = toCenterX(k);
      const bx = cx - barW / 2;
      const by = toY(pk);
      const bh = Math.max(0.5, h - padB - by);
      const isMode = modeIndices.includes(k);
      const inSigma = k >= mu - sigma && k <= mu + sigma;

      ctx.fillStyle = isMode
        ? pal.ink
        : inSigma
          ? withAlpha(pal.ink, pal.isDark ? 0.36 : 0.25)
          : withAlpha(pal.ink, pal.isDark ? 0.16 : 0.11);
      ctx.fillRect(bx, by, barW, bh);

      if (isMode) {
        ctx.fillStyle = pal.success;
        ctx.fillRect(bx, by, barW, Math.min(3.5, bh));
      }

      if (k % labelStep === 0 || k === n) {
        ctx.fillStyle = isMode ? pal.ink : pal.inkMuted;
        ctx.font = `${isMode ? '700' : '500'} 9px ${FONT_MONO}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(String(k), cx, h - padB + 6);
      }
    }

    // Subtle Normal approximation dashed curve
    if (sigma > 0.35) {
      ctx.save();
      ctx.strokeStyle = withAlpha(pal.inkSecondary, 0.55);
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      const steps = 120;
      const normC = 1 / (sigma * Math.sqrt(2 * Math.PI));
      for (let i = 0; i <= steps; i++) {
        const kv = (n * i) / steps;
        const nv = normC * Math.exp(-0.5 * Math.pow((kv - mu) / sigma, 2));
        const px = toCenterX(kv);
        const py = toY(nv);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    }

    // Mean μ vertical line & μ ± σ bracket
    const muX = toCenterX(mu);
    ctx.save();
    ctx.strokeStyle = pal.success;
    ctx.setLineDash([4, 3]);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(muX, padT);
    ctx.lineTo(muX, h - padB);
    ctx.stroke();
    ctx.restore();

    // μ ± σ top bracket bar
    const brY = padT + 6;
    ctx.strokeStyle = pal.inkSecondary;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(sLoX, brY - 3);
    ctx.lineTo(sLoX, brY + 3);
    ctx.moveTo(sLoX, brY);
    ctx.lineTo(sHiX, brY);
    ctx.moveTo(sHiX, brY - 3);
    ctx.lineTo(sHiX, brY + 3);
    ctx.stroke();

    // Axes
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(padL, padT - 4);
    ctx.lineTo(padL, h - padB);
    ctx.lineTo(w - padR + 4, h - padB);
    ctx.stroke();

    // Y-axis ticks
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `500 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${(yMax * 100).toFixed(0)}%`, padL - 6, padT + 4);
    ctx.fillText(`${(yMax * 50).toFixed(0)}%`, padL - 6, padT + plotH / 2);
    ctx.fillText('0', padL - 6, h - padB);

    drawPillTag(ctx, padL + 4, 8, `μ = ${mu.toFixed(2)}  ·  μ ± σ = [${Math.max(0, mu - sigma).toFixed(1)}, ${Math.min(n, mu + sigma).toFixed(1)}]`, pal, 'left');
    drawPillTag(ctx, w - 12, 8, `B(${n}, ${p.toFixed(2)})`, pal, 'right');

    const modeStr = modeIndices.join(' & ');
    kpis.set('mean', mu.toFixed(2), `n=${n}, p=${p.toFixed(2)}, q=${q.toFixed(2)}`);
    kpis.set('var', variance.toFixed(2), 'σ² = n·p·(1 − p)');
    kpis.set('sd', sigma.toFixed(2), `P(|X−μ|≤σ) = ${(pWithin1Sigma * 100).toFixed(1)}%`);
    kpis.set('mode', `k = ${modeStr}`, `P(mode) = ${(maxP * 100).toFixed(1)}%`, 'success');
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults);
      sliders.n.setValue(state.n);
      sliders.p.setValue(state.p);
      draw();
    },
  });
  draw();
}

// ----------------------------------------------------------------------------
// Lab Registry & Public Mount API
// ----------------------------------------------------------------------------
const LAB_INITIALIZERS = {
  'phy-kinematics': initKinematicsLab,
  'phy-ray-optics': initRayOpticsLab,
  'phy-shm': initShmLab,
  'phy-ac': initAcLcrLab,
  'phy-wave-optics': initYdseLab,
  'phy-modern': initModernPhotoelectricLab,
  'math-conics': initConicsLab,
  'math-def': initDefiniteIntegralLab,
  'phy-thermo': initThermoLab,
  'phy-capacitors': initRcCircuitLab,
  'phy-waves': initWavesLab,
  'phy-electrostatics': initElectrostaticsLab,
  'phy-gravitation': initGravitationLab,
  'chem-kinetics': initKineticsLab,
  'chem-equilibrium': initEquilibriumLab,
  'math-complex': initComplexLab,
  'math-vectors': initVectorsLab,
  'math-prob': initBinomialLab,
};

export function mountConceptLab(chapterId, containerEl) {
  unmountConceptLab();

  if (!hasConceptLab(chapterId) || !containerEl) {
    return false;
  }

  ensureLabStyles();

  const meta = CONCEPT_LAB_META[chapterId];
  const initFn = LAB_INITIALIZERS[chapterId];

  // Build self-contained monochrome lab DOM
  containerEl.innerHTML = '';
  const shell = createEl('section', 'clab-shell');
  shell.setAttribute('data-lab-chapter', chapterId);

  const head = createEl('div', 'clab-head');
  const titleWrap = createEl('div', 'clab-title-wrap');
  const titleEl = createEl('div', 'clab-title', meta.title);
  const subEl = createEl('div', 'clab-sub', meta.subtitle);
  titleWrap.append(titleEl, subEl);

  const headRight = createEl('div', 'clab-head-right');
  const formulaPill = createEl('span', 'clab-formula-pill', meta.formulaHint);
  const resetBtn = createEl('button', 'clab-reset-btn', 'Reset');
  resetBtn.type = 'button';
  headRight.append(formulaPill, resetBtn);
  head.append(titleWrap, headRight);

  const canvasWrap = createEl('div', 'clab-canvas-wrap');
  const canvas = createEl('canvas', 'lab-canvas');
  canvasWrap.appendChild(canvas);

  const controlsEl = createEl('div', 'clab-controls');
  const kpiEl = createEl('div');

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
  activeSession = session;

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

  // Responsive redraw on container resize
  const handleResize = () => {
    if (activeSession === session && session.redraw) {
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

  // Live Light <-> OLED Dark Mode theme reactivity
  if (typeof MutationObserver === 'function' && typeof document !== 'undefined') {
    const mo = new MutationObserver(handleResize);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    session.themeObserver = mo;
  }

  return true;
}
