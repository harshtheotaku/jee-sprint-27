// ============================================================================
// JEE Sprint '27 — Interactive Monochrome Physics & Maths Concept Labs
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
