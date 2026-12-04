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
  'phy-rotation': {
    title: 'Rolling Race on Inclined Plane Lab',
    subtitle: 'Race a Solid Sphere, Solid Cylinder, Hollow Sphere, and Ring down an incline—flagging pure rolling vs slipping live.',
    formulaHint: 'a = g sinθ / (1 + β)  ·  μ_min = tanθ / (1 + 1/β)',
  },
  'phy-current': {
    title: 'Wheatstone Bridge & Meter Bridge Balance Lab',
    subtitle: 'Tune R₁–R₄ and supply V to inspect node potentials V_B, V_D, live galvanometer needle deflection I_g, and null balance.',
    formulaHint: 'Balanced: R₁R₄ = R₂R₃  ·  V_B = V_D  ·  I_g = 0',
  },
  'phy-magnetism': {
    title: 'Charged Particle Cyclotron & Helical Motion in B Lab',
    subtitle: 'Animate circular (θ = 90°) or 3D-projected helical trajectories in uniform B across proton, alpha, and electron presets.',
    formulaHint: 'R = mv sinθ / (qB)  ·  T = 2πm / (qB)  ·  p = v cosθ · T',
  },
  'phy-semiconductors': {
    title: 'Zener Diode Voltage Regulator & Logic Gates Lab',
    subtitle: 'Switch between live Zener breakdown regulation (I_s, I_L, I_Z, P_Z) and an interactive 2-input Logic Gate truth-table tester.',
    formulaHint: 'V_out = V_Z (ON)  ·  I_Z = I_s − I_L  ·  Y = f(A, B)',
  },
  'chem-atomic': {
    title: 'Bohr Energy Ladder & Hydrogen Spectral Series Lab',
    subtitle: 'Select upper/lower orbits (n₂ → n₁) and nuclear charge Z to inspect quantized E_n levels, ΔE, λ, and spectral series.',
    formulaHint: 'E_n = −13.6 Z²/n² eV  ·  1/λ = R_H Z²(1/n₁² − 1/n₂²)',
  },
  'chem-electro': {
    title: 'Nernst Cell Potential & Equilibrium K_c Lab',
    subtitle: 'Sweep E°_cell, electrons n, log₁₀Q, and temperature T to plot E_cell vs log₁₀Q, equilibrium log₁₀K_c, and ΔG.',
    formulaHint: 'E = E° − (2.303RT / nF) log₁₀Q  ·  ΔG = −nFE',
  },
  'math-quadratic': {
    title: 'Quadratic Parabola & Location of Roots Lab',
    subtitle: 'Vary a, b, c, and reference line x = k to inspect discriminant D, vertex, roots α & β, and JEE Location-of-Roots rules.',
    formulaHint: 'D = b² − 4ac  ·  V(−b/2a, −D/4a)  ·  a·f(k) < 0 ⇒ α < k < β',
  },
  'math-aod': {
    title: 'Maxima, Minima, Tangent & Normal Analyzer',
    subtitle: 'Trace f(x) solid, derivative f′(x) dashed, live tangent & normal lines at x₀, and highlighted local extrema & inflections.',
    formulaHint: 'y − y₀ = f′(x₀)(x − x₀)  ·  m_N = −1/f′(x₀)  ·  f′=0, f″≶0',
  },
  'phy-experimental': {
    title: 'Vernier Calipers & Screw Gauge Simulator',
    subtitle: 'Toggle Vernier Calipers (LC 0.1 mm) and Screw Gauge (LC 0.01 mm) to inspect coinciding divisions and Zero Error correction.',
    formulaHint: 'Observed = MSR + (VSR/CSR × LC)  ·  Corrected = Obs − Zero Error',
  },
  'phy-nlm': {
    title: 'Block Friction Regime & Force Curve Lab',
    subtitle: 'Inspect scaled FBD vectors (F, f, N, mg) alongside the f vs F ramp-drop-plateau graph across Static, Limiting & Kinetic regimes.',
    formulaHint: 'f_s ≤ μ_s N  ·  f_k = μ_k N  ·  a = (F − f_k)/m',
  },
  'phy-com': {
    title: '1D Elastic & Inelastic Collision Lab',
    subtitle: 'Animate colliding blocks across elastic (e = 1) to plastic (e = 0) impacts with velocity vectors, constant v_cm, and ΔKE loss.',
    formulaHint: 'm₁u₁ + m₂u₂ = m₁v₁ + m₂v₂  ·  e = (v₂ − v₁)/(u₁ − u₂)',
  },
  'phy-solids-fluids': {
    title: 'Torricelli Efflux Tank & Max Range Lab',
    subtitle: 'Vary water height H and hole depth y to trace the parabolic efflux stream, complementary hole (H − y), and max range at y = H/2.',
    formulaHint: 'v = √(2gy)  ·  R = 2√(y(H − y))  ·  R_max = H at y = H/2',
  },
  'phy-emi': {
    title: 'Motional EMF Sliding Rod & Faraday Flux Lab',
    subtitle: 'Animate a conducting rod sliding on ⊗ B-field rails with live Lenz current loop, braking force F_m, and Joule thermal power.',
    formulaHint: 'ℰ = Blv  ·  I = Blv/R  ·  F_m = B²l²v/R  ·  P = I²R',
  },
  'chem-solutions': {
    title: "Raoult's Law & Non-Ideal Azeotrope Explorer",
    subtitle: 'Compare Ideal, Positive (Ethanol+H₂O), and Negative (HNO₃+H₂O) deviation curves, vapor mole fraction y_A, and azeotropes.',
    formulaHint: 'P_total = x_A P°_A + x_B P°_B  ·  y_A = P_A / P_total',
  },
  'chem-bonding': {
    title: 'Interactive VSEPR 3D Geometry & Lone-Pair Lab',
    subtitle: 'Combine Bond Pairs (2–6) & Lone Pairs (0–3) within SN 2–6 to inspect 3D wedge/dash geometry, lone-pair lobes, angles & polarity.',
    formulaHint: 'SN = BP + LP  ·  LP–LP > LP–BP > BP–BP repulsion',
  },
  'math-matrices': {
    title: '2×2 Matrix Transformation & Determinant Area Lab',
    subtitle: 'Transform the coordinate grid & unit square via A = [[a,b],[c,d]] to visualize area scaling |det(A)| and singular collapse.',
    formulaHint: 'Area′ = |det(A)| = |ad − bc|  ·  tr(A) = a + d  ·  det = 0 ⇒ Singular',
  },
  'math-circles': {
    title: 'Two Circles Common Tangents & Radical Axis Lab',
    subtitle: 'Adjust r₁, r₂, and separation d to count direct & transverse common tangents (4→0), Radical Axis, and orthogonality.',
    formulaHint: 'Radical Axis: S₁ − S₂ = 0  ·  Orthogonal: d² = r₁² + r₂²',
  },
  'math-area': {
    title: 'Area Between Two Curves Explorer',
    subtitle: 'Shade exact enclosed regions across classic JEE curve pairs with intersection markers and exact analytical area formulas.',
    formulaHint: 'A = ∫ₐᵇ |f(x) − g(x)| dx  ·  Two Parabolas: 16a²/3',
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

// ============================================================================
// LAB 19: phy-rotation — Rolling Race on Inclined Plane Lab (Animated)
// ============================================================================
function initRotationLab({ canvas, controlsEl, kpiEl, onRegister, session }) {
  const defaults = { theta: 30, h: 5.0, mu: 0.25 };
  const state = { ...defaults, t: 0, playing: true };

  const BODIES = [
    { id: 'ss', name: 'Solid Sphere', short: 'S. Sphere', beta: 2 / 5, betaStr: '2/5' },
    { id: 'sc', name: 'Solid Cylinder', short: 'S. Cyl', beta: 1 / 2, betaStr: '1/2' },
    { id: 'hs', name: 'Hollow Sphere', short: 'H. Sphere', beta: 2 / 3, betaStr: '2/3' },
    { id: 'rg', name: 'Thin Ring', short: 'Ring', beta: 1, betaStr: '1' },
  ];

  const playBtn = createEl('button', 'clab-action-btn is-primary', 'Pause');
  playBtn.type = 'button';
  const restartBtn = createEl('button', 'clab-action-btn', 'Restart Race');
  restartBtn.type = 'button';

  playBtn.addEventListener('click', () => {
    state.playing = !state.playing;
    playBtn.textContent = state.playing ? 'Pause' : 'Play';
    playBtn.classList.toggle('is-primary', state.playing);
  });

  restartBtn.addEventListener('click', () => {
    state.t = 0;
    draw();
  });

  const topRow = createEl('div', 'clab-seg-row');
  const note = createEl('span', 'clab-slider-label', 'Simultaneous race: Solid Sphere (2/5) · Cylinder (1/2) · Hollow Sphere (2/3) · Ring (1)');
  const btnWrap = createEl('div');
  btnWrap.style.display = 'flex';
  btnWrap.style.gap = '6px';
  btnWrap.append(playBtn, restartBtn);
  topRow.append(note, btnWrap);
  controlsEl.appendChild(topRow);

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'theta', label: 'Incline Angle θ', min: 10, max: 60, step: 1, value: state.theta, format: (v) => `${v}°` },
      { key: 'h', label: 'Incline Height h', min: 1.0, max: 10.0, step: 0.5, value: state.h, format: (v) => `${v.toFixed(1)} m` },
      { key: 'mu', label: 'Static Friction μ_s', min: 0.05, max: 0.6, step: 0.01, value: state.mu, format: (v) => v.toFixed(2) },
    ],
    (key, val) => {
      state[key] = val;
      state.t = 0;
      if (!state.playing) draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'winner', label: 'Fastest Body (#1)' },
    { key: 'rolling', label: 'Pure Roll vs Slip' },
    { key: 'vbot', label: 'Bottom Speed v_bot' },
    { key: 'ke', label: 'KE_rot / KE_tot' },
  ]);

  function computePhysics() {
    const g = 9.8;
    const rad = (state.theta * Math.PI) / 180;
    const sinT = Math.sin(rad);
    const cosT = Math.cos(rad);
    const tanT = Math.tan(rad);
    const L = state.h / Math.max(sinT, 0.05);

    const rows = BODIES.map((b) => {
      const muMin = tanT / (1 + 1 / b.beta);
      const pureRoll = state.mu >= muMin - 1e-9;
      let a;
      let keRotFrac;
      let alphaR; // alpha * R (linear tangential angular acceleration)
      if (pureRoll) {
        a = (g * sinT) / (1 + b.beta);
        alphaR = a;
        keRotFrac = b.beta / (1 + b.beta);
      } else {
        a = Math.max(0.05, g * (sinT - state.mu * cosT));
        alphaR = (state.mu * g * cosT) / b.beta;
        const v2 = 2 * a * L;
        const tFin = Math.sqrt((2 * L) / a);
        const wR = alphaR * tFin;
        const rot2 = b.beta * wR * wR;
        keRotFrac = rot2 / Math.max(v2 + rot2, 1e-9);
      }
      const tFinish = Math.sqrt((2 * L) / Math.max(a, 1e-6));
      const vBot = Math.sqrt(2 * a * L);
      return {
        ...b,
        muMin,
        pureRoll,
        a,
        alphaR,
        tFinish,
        vBot,
        keRotFrac,
      };
    });

    const maxT = Math.max(...rows.map((r) => r.tFinish));
    return { g, rad, sinT, cosT, tanT, L, rows, maxT };
  }

  function drawBodyGlyph(ctx, x, y, r, bodyId, angle, isPure, pal) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    const strokeCol = isPure ? pal.ink : pal.danger;
    if (bodyId === 'ss') {
      // Solid Sphere: filled ink circle + subtle inner highlight ring + white cross spoke
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = strokeCol;
      ctx.fill();
      ctx.strokeStyle = pal.surface;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-r * 0.65, 0);
      ctx.lineTo(r * 0.65, 0);
      ctx.moveTo(0, -r * 0.65);
      ctx.lineTo(0, r * 0.65);
      ctx.stroke();
    } else if (bodyId === 'sc') {
      // Solid Cylinder: shaded disc + bold rim + spoke
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = withAlpha(strokeCol, pal.isDark ? 0.35 : 0.22);
      ctx.fill();
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(r * 0.9, 0);
      ctx.moveTo(0, 0);
      ctx.lineTo(-r * 0.45, r * 0.78);
      ctx.stroke();
      drawDot(ctx, 0, 0, 2, strokeCol);
    } else if (bodyId === 'hs') {
      // Hollow Sphere: thick outer shell + hollow center + radial mark
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = pal.surface;
      ctx.fill();
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = 3.2;
      ctx.stroke();
      ctx.strokeStyle = withAlpha(strokeCol, 0.55);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.62);
      ctx.lineTo(0, r * 0.62);
      ctx.stroke();
    } else {
      // Thin Ring: crisp thin outer hoop + notch marker
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = 1.8;
      ctx.stroke();
      drawDot(ctx, r, 0, 2.2, strokeCol);
      drawDot(ctx, -r, 0, 1.6, withAlpha(strokeCol, 0.5));
    }

    ctx.restore();
  }

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 268);
    clearCanvas(ctx, w, h, pal);

    const phys = computePhysics();
    const cycleDur = phys.maxT + 1.1;
    const simT = state.t % cycleDur;

    // Layout: left 60% stacked inclined race lanes, right 40% live leaderboard
    const splitX = Math.max(210, Math.min(w - 155, w * 0.59));
    const padL = 22;
    const padR = 14;

    // Visual slope angle clamped so all 4 lanes stay cleanly inside canvas height
    const visDeg = Math.max(13, Math.min(27, state.theta * 0.46 + 5));
    const visRad = (visDeg * Math.PI) / 180;
    const laneRun = Math.max(120, splitX - padL - 26);
    const laneDrop = Math.min(72, laneRun * Math.tan(visRad));
    const laneGap = 40;
    const startY0 = 46;
    const radiusPx = 8.5;

    // Left panel header pill
    drawPillTag(ctx, 12, 8, `θ = ${state.theta}° · h = ${state.h.toFixed(1)} m · L = ${phys.L.toFixed(1)} m`, pal, 'left');
    drawPillTag(ctx, w - 12, 8, `t = ${Math.min(simT, phys.maxT).toFixed(2)} s`, pal, 'right');

    // Vertical divider
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(splitX, 34);
    ctx.lineTo(splitX, h - 12);
    ctx.stroke();

    // Draw 4 parallel inclined race tracks
    const dx = laneRun;
    const dy = laneDrop;
    const lenPx = Math.hypot(dx, dy);
    const ux = dx / lenPx;
    const uy = dy / lenPx;
    const nx = uy; // upward normal x (wait: slope goes down-right, ux>0, uy>0 -> upward normal is (+uy, -ux))
    const ny = -ux;

    phys.rows.forEach((row, idx) => {
      const yTop = startY0 + idx * laneGap;
      const xTop = padL + 10;
      const xBot = xTop + dx;
      const yBot = yTop + dy;

      // Subtle incline ramp wedge fill for bottom track or hairline rail for each lane
      ctx.strokeStyle = row.pureRoll ? pal.borderStrong : withAlpha(pal.danger, 0.45);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(xTop, yTop);
      ctx.lineTo(xBot, yBot);
      ctx.stroke();

      // Finish tick at bottom of lane
      ctx.strokeStyle = pal.inkMuted;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(xBot, yBot - 11);
      ctx.lineTo(xBot, yBot + 4);
      ctx.stroke();

      // Short lane label at start
      ctx.fillStyle = pal.inkSecondary;
      ctx.font = `600 9.5px ${FONT_MONO}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'bottom';
      ctx.fillText(row.short, xTop, yTop - 9);

      // Compute position along incline
      const tClamped = Math.min(simT, row.tFinish);
      const sPhys = Math.min(phys.L, 0.5 * row.a * tClamped * tClamped);
      const frac = sPhys / Math.max(phys.L, 1e-6);
      const distPx = frac * Math.max(lenPx - radiusPx * 2.2, 10) + radiusPx;
      const cx = xTop + ux * distPx + nx * (radiusPx + 1.2);
      const cy = yTop + uy * distPx + ny * (radiusPx + 1.2);

      // Rotation angle: pure rolling matches visual arc length; slipping rotates slower by alphaR / a
      const rotRatio = row.pureRoll ? 1 : Math.min(1, row.alphaR / Math.max(row.a, 1e-6));
      const rotAngle = (distPx / radiusPx) * rotRatio;

      // Progress trail on ramp
      ctx.strokeStyle = row.pureRoll ? withAlpha(pal.ink, 0.45) : withAlpha(pal.danger, 0.65);
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(xTop, yTop);
      ctx.lineTo(xTop + ux * distPx, yTop + uy * distPx);
      ctx.stroke();

      drawBodyGlyph(ctx, cx, cy, radiusPx, row.id, rotAngle, row.pureRoll, pal);
    });

    // Bottom angle annotation near last track
    const lastYTop = startY0 + 3 * laneGap;
    const baseBotY = lastYTop + dy;
    ctx.strokeStyle = pal.border;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(padL + 10, baseBotY);
    ctx.lineTo(padL + 10 + dx, baseBotY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `500 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`θ = ${state.theta}°`, padL + 10 + dx - 10, baseBotY - 3);

    // Right panel: Live Telemetry Cards
    const panelX = splitX + 12;
    const panelW = w - panelX - padR;
    const sorted = [...phys.rows].sort((a, b) => a.tFinish - b.tFinish);
    const rankMap = new Map(sorted.map((r, i) => [r.id, i + 1]));

    phys.rows.forEach((row, idx) => {
      const cardY = 38 + idx * 54;
      const cardH = 46;
      ctx.fillStyle = withAlpha(pal.surface, 0.85);
      ctx.strokeStyle = row.pureRoll ? pal.border : withAlpha(pal.danger, 0.45);
      ctx.lineWidth = 1;
      ctx.fillRect(panelX, cardY, panelW, cardH);
      ctx.strokeRect(panelX, cardY, panelW, cardH);

      const rank = rankMap.get(row.id);
      ctx.fillStyle = pal.ink;
      ctx.font = `700 10.5px ${FONT_SANS}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(`#${rank} ${row.name} (β=${row.betaStr})`, panelX + 8, cardY + 6);

      // PURE / SLIP badge
      const badgeText = row.pureRoll ? 'PURE' : 'SLIP';
      const badgeCol = row.pureRoll ? pal.success : pal.danger;
      ctx.fillStyle = badgeCol;
      ctx.font = `700 9.5px ${FONT_MONO}`;
      ctx.textAlign = 'right';
      ctx.fillText(badgeText, panelX + panelW - 8, cardY + 7);

      // Telemetry line
      ctx.fillStyle = pal.inkSecondary;
      ctx.font = `500 9.5px ${FONT_MONO}`;
      ctx.textAlign = 'left';
      ctx.fillText(
        `a=${row.a.toFixed(2)}  v=${row.vBot.toFixed(1)}  KR=${(row.keRotFrac * 100).toFixed(0)}%`,
        panelX + 8,
        cardY + 25
      );
    });

    // Update KPIs
    const winner = sorted[0];
    const pureCount = phys.rows.filter((r) => r.pureRoll).length;
    const ss = phys.rows[0];
    const rg = phys.rows[3];
    kpis.set(
      'winner',
      `${winner.short} (${winner.a.toFixed(2)} m/s²)`,
      `t_bot = ${winner.tFinish.toFixed(2)} s · L = ${phys.L.toFixed(1)} m`,
      'success'
    );
    kpis.set(
      'rolling',
      `${pureCount} / 4 Pure Roll`,
      `μ_min: ${ss.muMin.toFixed(2)} (Sph) – ${rg.muMin.toFixed(2)} (Ring)`,
      pureCount === 4 ? 'success' : pureCount === 0 ? 'danger' : undefined
    );
    kpis.set(
      'vbot',
      `${ss.vBot.toFixed(2)} / ${rg.vBot.toFixed(2)} m/s`,
      'Solid Sphere vs Thin Ring'
    );
    kpis.set(
      'ke',
      `${(ss.keRotFrac * 100).toFixed(1)}% / ${(rg.keRotFrac * 100).toFixed(1)}%`,
      'Rotational KE share (Sph / Ring)'
    );
  }

  let lastTs = null;
  function tick(ts) {
    if (activeSession !== session) return;
    if (lastTs != null && state.playing) {
      const dt = Math.min(Math.max((ts - lastTs) / 1000, 0), 0.05);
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
      sliders.theta.setValue(state.theta);
      sliders.h.setValue(state.h);
      sliders.mu.setValue(state.mu);
      draw();
    },
  });

  draw();
  if (typeof requestAnimationFrame === 'function') {
    session.rafId = requestAnimationFrame(tick);
  }
}

// ============================================================================
// LAB 20: phy-current — Wheatstone Bridge & Meter Bridge Balance Lab
// ============================================================================
function initCurrentBridgeLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { R1: 4.0, R2: 6.0, R3: 6.0, R4: 9.0, V: 12 };
  const state = { ...defaults, preset: 'balanced' };
  const Rg = 10.0; // Galvanometer coil resistance (Ω)

  const autoBalBtn = createEl('button', 'clab-action-btn is-primary', 'Auto-Balance');
  autoBalBtn.type = 'button';

  const seg = buildSegmented(
    controlsEl,
    [
      { label: 'Balanced', value: 'balanced' },
      { label: 'Unbalanced', value: 'unbalanced' },
      { label: 'Meter 1:3', value: 'meter' },
    ],
    state.preset,
    (v) => {
      state.preset = v;
      if (v === 'balanced') {
        Object.assign(state, { R1: 4.0, R2: 6.0, R3: 6.0, R4: 9.0 });
      } else if (v === 'unbalanced') {
        Object.assign(state, { R1: 4.0, R2: 12.0, R3: 10.0, R4: 6.0 });
      } else {
        Object.assign(state, { R1: 3.0, R2: 9.0, R3: 5.0, R4: 15.0 });
      }
      sliders.R1.setValue(state.R1);
      sliders.R2.setValue(state.R2);
      sliders.R3.setValue(state.R3);
      sliders.R4.setValue(state.R4);
      draw();
    },
    [autoBalBtn]
  );

  autoBalBtn.addEventListener('click', () => {
    const exactR4 = (state.R2 * state.R3) / state.R1;
    const roundedR4 = Math.round(exactR4 * 10) / 10;
    if (roundedR4 >= 1 && roundedR4 <= 20 && Math.abs(state.R1 * roundedR4 - state.R2 * state.R3) < 0.04) {
      state.R4 = roundedR4;
    } else {
      // Guaranteed exact balance within [1, 20]: match ratio R3 = R1, R4 = R2
      state.R3 = state.R1;
      state.R4 = state.R2;
      sliders.R3.setValue(state.R3);
    }
    sliders.R4.setValue(state.R4);
    state.preset = 'balanced';
    seg.setActive('balanced');
    draw();
  });

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'R1', label: 'Arm R₁ (A–B)', min: 1, max: 20, step: 0.5, value: state.R1, format: (v) => `${v.toFixed(1)} Ω` },
      { key: 'R2', label: 'Arm R₂ (A–D)', min: 1, max: 20, step: 0.5, value: state.R2, format: (v) => `${v.toFixed(1)} Ω` },
      { key: 'R3', label: 'Arm R₃ (B–C)', min: 1, max: 20, step: 0.5, value: state.R3, format: (v) => `${v.toFixed(1)} Ω` },
      { key: 'R4', label: 'Arm R₄ (D–C)', min: 1, max: 20, step: 0.5, value: state.R4, format: (v) => `${v.toFixed(1)} Ω` },
      { key: 'V', label: 'Supply Voltage V', min: 6, max: 24, step: 1, value: state.V, format: (v) => `${v} V` },
    ],
    (key, val) => {
      state[key] = val;
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'ig', label: 'Galvanometer I_g' },
    { key: 'nodes', label: 'Node Potentials' },
    { key: 'balance', label: 'Bridge Condition' },
    { key: 'req', label: 'Equivalent R_eq' },
  ]);

  function drawResistorSeg(ctx, x1, y1, x2, y2, label, valueText, labelSide, pal) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    const ux = dx / len;
    const uy = dy / len;
    const nx = -uy;
    const ny = ux;

    const zStart = len * 0.28;
    const zEnd = len * 0.72;
    const teeth = 5;
    const amp = 5.5;

    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x1 + ux * zStart, y1 + uy * zStart);
    for (let i = 0; i < teeth; i++) {
      const f1 = zStart + ((i + 0.25) / teeth) * (zEnd - zStart);
      const f2 = zStart + ((i + 0.75) / teeth) * (zEnd - zStart);
      ctx.lineTo(x1 + ux * f1 + nx * amp, y1 + uy * f1 + ny * amp);
      ctx.lineTo(x1 + ux * f2 - nx * amp, y1 + uy * f2 - ny * amp);
    }
    ctx.lineTo(x1 + ux * zEnd, y1 + uy * zEnd);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    // Label offset
    const mx = (x1 + x2) / 2 + nx * labelSide * 17;
    const my = (y1 + y2) / 2 + ny * labelSide * 17;
    ctx.fillStyle = pal.ink;
    ctx.font = `700 10px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, mx, my - 5.5);
    ctx.fillStyle = pal.inkSecondary;
    ctx.font = `500 9.5px ${FONT_MONO}`;
    ctx.fillText(valueText, mx, my + 6);
  }

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 268);
    clearCanvas(ctx, w, h, pal);

    const { R1, R2, R3, R4, V } = state;

    // Exact Nodal Analysis (A = V, C = 0, Rg between B & D)
    const G1 = 1 / R1;
    const G2 = 1 / R2;
    const G3 = 1 / R3;
    const G4 = 1 / R4;
    const Gg = 1 / Rg;

    const a11 = G1 + G3 + Gg;
    const a22 = G2 + G4 + Gg;
    const det = a11 * a22 - Gg * Gg;
    const VB = (V * (G1 * a22 + Gg * G2)) / det;
    const VD = (V * (G2 * a11 + Gg * G1)) / det;
    const dV = VB - VD;
    const Ig = dV / Rg; // Amps (positive: B -> D)
    const Itot = (V - VB) / R1 + (V - VD) / R2;
    const Req = V / Math.max(Itot, 1e-9);

    const lhs = R1 * R4;
    const rhs = R2 * R3;
    const isBalanced = Math.abs(lhs - rhs) < 0.05;

    // Split layout: left 57% Diamond Bridge Schematic, right 43% Galvanometer Dial + Meter Bridge bar
    const splitX = Math.max(210, Math.min(w - 165, w * 0.57));

    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(splitX, 34);
    ctx.lineTo(splitX, h - 12);
    ctx.stroke();

    // Diamond coordinates
    const cx = splitX * 0.55;
    const cy = h * 0.54;
    const rx = Math.min(splitX * 0.31, 86);
    const ry = Math.min(h * 0.33, 84);

    const ptA = { x: cx, y: cy - ry };
    const ptC = { x: cx, y: cy + ry };
    const ptB = { x: cx - rx, y: cy };
    const ptD = { x: cx + rx, y: cy };

    // Supply battery rail on far left of diamond
    const batX = Math.max(24, ptB.x - 42);
    ctx.strokeStyle = pal.inkSecondary;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(ptA.x, ptA.y);
    ctx.lineTo(batX, ptA.y);
    ctx.lineTo(batX, cy - 8);
    ctx.moveTo(batX, cy + 8);
    ctx.lineTo(batX, ptC.y);
    ctx.lineTo(ptC.x, ptC.y);
    ctx.stroke();

    // Battery plates
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(batX - 9, cy - 8);
    ctx.lineTo(batX + 9, cy - 8);
    ctx.stroke();
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(batX - 5, cy + 8);
    ctx.lineTo(batX + 5, cy + 8);
    ctx.stroke();

    ctx.fillStyle = pal.ink;
    ctx.font = `700 10px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${V}V`, batX, cy - 20);

    // 4 bridge arms
    drawResistorSeg(ctx, ptA.x, ptA.y, ptB.x, ptB.y, 'R₁', `${R1.toFixed(1)}Ω`, 1, pal);
    drawResistorSeg(ctx, ptA.x, ptA.y, ptD.x, ptD.y, 'R₂', `${R2.toFixed(1)}Ω`, -1, pal);
    drawResistorSeg(ctx, ptB.x, ptB.y, ptC.x, ptC.y, 'R₃', `${R3.toFixed(1)}Ω`, -1, pal);
    drawResistorSeg(ctx, ptD.x, ptD.y, ptC.x, ptC.y, 'R₄', `${R4.toFixed(1)}Ω`, 1, pal);

    // Central galvanometer branch B — G — D
    const gColor = isBalanced ? pal.success : pal.danger;
    ctx.strokeStyle = isBalanced ? withAlpha(pal.success, 0.75) : pal.ink;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(ptB.x, ptB.y);
    ctx.lineTo(cx - 15, cy);
    ctx.moveTo(cx + 15, cy);
    ctx.lineTo(ptD.x, ptD.y);
    ctx.stroke();

    // Galvanometer badge circle
    drawDot(ctx, cx, cy, 15, pal.surface, gColor, 2);
    ctx.fillStyle = gColor;
    ctx.font = `700 12px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('G', cx, cy + 0.5);

    // Current direction arrow along B-D if unbalanced
    if (!isBalanced) {
      if (Ig > 0) {
        drawArrowHead(ctx, ptB.x + 8, cy, cx - 18, cy, 6.5, pal.danger);
      } else {
        drawArrowHead(ctx, ptD.x - 8, cy, cx + 18, cy, 6.5, pal.danger);
      }
    }

    // Node dots & potentials
    drawDot(ctx, ptA.x, ptA.y, 4, pal.ink, pal.surface, 1.4);
    drawDot(ctx, ptC.x, ptC.y, 4, pal.ink, pal.surface, 1.4);
    drawDot(ctx, ptB.x, ptB.y, 4.5, gColor, pal.surface, 1.4);
    drawDot(ctx, ptD.x, ptD.y, 4.5, gColor, pal.surface, 1.4);

    ctx.fillStyle = pal.ink;
    ctx.font = `700 10px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`A (${V.toFixed(1)}V)`, ptA.x, ptA.y - 7);
    ctx.textBaseline = 'top';
    ctx.fillText('C (0.0V)', ptC.x, ptC.y + 7);

    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(`B`, ptB.x - 8, ptB.y - 6);
    ctx.fillStyle = pal.inkSecondary;
    ctx.font = `600 9.5px ${FONT_MONO}`;
    ctx.fillText(`${VB.toFixed(2)}V`, ptB.x - 8, ptB.y + 6);

    ctx.fillStyle = pal.ink;
    ctx.font = `700 10px ${FONT_MONO}`;
    ctx.textAlign = 'left';
    ctx.fillText(`D`, ptD.x + 8, ptD.y - 6);
    ctx.fillStyle = pal.inkSecondary;
    ctx.font = `600 9.5px ${FONT_MONO}`;
    ctx.fillText(`${VD.toFixed(2)}V`, ptD.x + 8, ptD.y + 6);

    // RIGHT PANEL: Top = Analog Galvanometer Meter, Bottom = 100 cm Meter Bridge Bar
    const rLeft = splitX + 14;
    const rRight = w - 14;
    const rW = Math.max(110, rRight - rLeft);
    const dialCx = rLeft + rW / 2;
    const dialCy = 136;
    const dialR = Math.min(rW * 0.43, 72);

    // Dial arc backdrop
    ctx.beginPath();
    ctx.arc(dialCx, dialCy, dialR, Math.PI, 0);
    ctx.fillStyle = withAlpha(pal.surface, 0.9);
    ctx.fill();
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Scale ticks (-5 to +5)
    for (let i = -5; i <= 5; i++) {
      const ang = -Math.PI / 2 + (i / 5) * (Math.PI * 0.42);
      const rIn = i === 0 ? dialR - 14 : dialR - 9;
      const rOut = dialR - 2;
      ctx.strokeStyle = i === 0 ? pal.success : pal.inkMuted;
      ctx.lineWidth = i === 0 ? 2 : 1.1;
      ctx.beginPath();
      ctx.moveTo(dialCx + Math.sin(ang) * rIn, dialCy - Math.cos(ang) * rIn);
      ctx.lineTo(dialCx + Math.sin(ang) * rOut, dialCy - Math.cos(ang) * rOut);
      ctx.stroke();
    }

    ctx.fillStyle = pal.inkMuted;
    ctx.font = `600 9px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText('0', dialCx, dialCy - dialR + 24);
    ctx.fillText('−', dialCx - dialR * 0.72, dialCy - dialR * 0.24);
    ctx.fillText('+', dialCx + dialR * 0.72, dialCy - dialR * 0.24);

    // Needle deflection smooth tanh response
    const deflect = Math.tanh(Ig / 0.28); // [-1, +1]
    const needleAng = deflect * (Math.PI * 0.42);
    const needleLen = dialR - 11;
    ctx.strokeStyle = gColor;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(dialCx, dialCy);
    ctx.lineTo(dialCx + Math.sin(needleAng) * needleLen, dialCy - Math.cos(needleAng) * needleLen);
    ctx.stroke();
    drawDot(ctx, dialCx, dialCy, 4.5, pal.ink, pal.surface, 1.5);

    ctx.fillStyle = gColor;
    ctx.font = `700 10.5px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(
      isBalanced ? 'NULL BALANCE (I_g = 0)' : `I_g = ${(Ig * 1000).toFixed(1)} mA`,
      dialCx,
      dialCy + 8
    );

    // Bottom: 100 cm Meter Bridge Equivalent Wire
    const mbY = h - 52;
    const mbL = rLeft + 6;
    const mbR = rRight - 6;
    const mbW = Math.max(60, mbR - mbL);

    ctx.fillStyle = pal.inkSecondary;
    ctx.font = `600 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText('Meter Bridge (100 cm wire)', mbL, mbY - 12);

    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(mbL, mbY);
    ctx.lineTo(mbR, mbY);
    ctx.stroke();

    // Potential divider fractions along 100cm wire (l_B from R1/R3, l_D from R2/R4)
    const lB = (R1 / (R1 + R3)) * 100;
    const lD = (R2 / (R2 + R4)) * 100;
    const xB = mbL + (lB / 100) * mbW;
    const xD = mbL + (lD / 100) * mbW;

    drawDot(ctx, xB, mbY, 4, pal.ink, pal.surface, 1.2);
    drawDot(ctx, xD, mbY, 4, gColor, pal.surface, 1.2);

    ctx.fillStyle = pal.inkMuted;
    ctx.font = `500 9px ${FONT_MONO}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('0 cm', mbL, mbY + 7);
    ctx.textAlign = 'right';
    ctx.fillText('100 cm', mbR, mbY + 7);
    ctx.textAlign = 'center';
    ctx.fillStyle = gColor;
    ctx.fillText(
      isBalanced ? `Null l = ${lB.toFixed(1)} cm` : `l₁=${lB.toFixed(0)} vs l₂=${lD.toFixed(0)} cm`,
      (mbL + mbR) / 2,
      mbY + 20
    );

    // Top pills
    drawPillTag(ctx, 12, 8, `R_g = ${Rg} Ω · R₁R₄ = ${lhs.toFixed(1)} · R₂R₃ = ${rhs.toFixed(1)}`, pal, 'left');
    drawPillTag(ctx, w - 12, 8, isBalanced ? 'BALANCED' : 'UNBALANCED', pal, 'right', gColor);

    // KPIs
    const dirStr = isBalanced ? 'Null · No bridge flow' : Ig > 0 ? 'Flows B → D' : 'Flows D → B';
    kpis.set(
      'ig',
      `${Math.abs(Ig * 1000) < 0.05 ? '0.0' : (Ig * 1000).toFixed(1)} mA`,
      dirStr,
      isBalanced ? 'success' : 'danger'
    );
    kpis.set(
      'nodes',
      `${VB.toFixed(2)} / ${VD.toFixed(2)} V`,
      `V_B − V_D = ${dV >= 0 ? '+' : ''}${dV.toFixed(2)} V`
    );
    kpis.set(
      'balance',
      isBalanced ? 'R₁R₄ = R₂R₃' : 'R₁R₄ ≠ R₂R₃',
      `${lhs.toFixed(1)} vs ${rhs.toFixed(1)} Ω²`,
      isBalanced ? 'success' : 'danger'
    );
    kpis.set(
      'req',
      `${Req.toFixed(2)} Ω`,
      `Supply I = ${(Itot * 1000).toFixed(0)} mA`
    );
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults, { preset: 'balanced' });
      seg.setActive(state.preset);
      sliders.R1.setValue(state.R1);
      sliders.R2.setValue(state.R2);
      sliders.R3.setValue(state.R3);
      sliders.R4.setValue(state.R4);
      sliders.V.setValue(state.V);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 21: phy-magnetism — Charged Particle Cyclotron & Helical Motion in B Lab
// ============================================================================
function initMagnetismLab({ canvas, controlsEl, kpiEl, onRegister, session }) {
  const PARTICLES = {
    proton: { label: 'Proton p⁺', sym: 'p⁺', q: 1.6022e-19, m: 1.6726e-27, sign: +1 },
    alpha: { label: 'Alpha α²⁺', sym: 'α²⁺', q: 3.2044e-19, m: 6.6447e-27, sign: +1 },
    electron: { label: 'Electron e⁻', sym: 'e⁻', q: -1.6022e-19, m: 9.1094e-31, sign: -1 },
  };

  const defaults = { particle: 'proton', v6: 5.0, theta: 60, B: 0.8 };
  const state = { ...defaults, t: 0, playing: true };

  const playBtn = createEl('button', 'clab-action-btn is-primary', 'Pause');
  playBtn.type = 'button';
  const resetPhaseBtn = createEl('button', 'clab-action-btn', 'θ = 90° Circle');
  resetPhaseBtn.type = 'button';

  playBtn.addEventListener('click', () => {
    state.playing = !state.playing;
    playBtn.textContent = state.playing ? 'Pause' : 'Play';
    playBtn.classList.toggle('is-primary', state.playing);
  });

  resetPhaseBtn.addEventListener('click', () => {
    state.theta = 90;
    sliders.theta.setValue(90);
    draw();
  });

  const seg = buildSegmented(
    controlsEl,
    [
      { label: 'Proton p⁺', value: 'proton' },
      { label: 'Alpha α²⁺', value: 'alpha' },
      { label: 'Electron e⁻', value: 'electron' },
    ],
    state.particle,
    (v) => {
      state.particle = v;
      draw();
    },
    [playBtn, resetPhaseBtn]
  );

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'v6', label: 'Speed v', min: 1.0, max: 10.0, step: 0.5, value: state.v6, format: (v) => `${v.toFixed(1)}×10⁶ m/s` },
      { key: 'theta', label: 'Pitch Angle θ (v, B)', min: 15, max: 90, step: 1, value: state.theta, format: (v) => `${v}°` },
      { key: 'B', label: 'Magnetic Field B', min: 0.2, max: 2.0, step: 0.1, value: state.B, format: (v) => `${v.toFixed(1)} T` },
    ],
    (key, val) => {
      state[key] = val;
      if (!state.playing) draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'R', label: 'Cyclotron Radius R' },
    { key: 'T', label: 'Time Period T' },
    { key: 'p', label: 'Helical Pitch p' },
    { key: 'fc', label: 'Cyclotron Freq f_c' },
  ]);

  function fmtLen(mVal) {
    if (mVal < 1e-9) return '0 mm';
    if (mVal >= 0.01) return `${(mVal * 100).toFixed(2)} cm`;
    if (mVal >= 1e-3) return `${(mVal * 1000).toFixed(2)} mm`;
    return `${(mVal * 1e6).toFixed(1)} µm`;
  }

  function fmtTime(sVal) {
    if (sVal >= 1e-9) return `${(sVal * 1e9).toFixed(2)} ns`;
    return `${(sVal * 1e12).toFixed(1)} ps`;
  }

  function fmtFreq(hzVal) {
    if (hzVal >= 1e9) return `${(hzVal / 1e9).toFixed(2)} GHz`;
    return `${(hzVal / 1e6).toFixed(2)} MHz`;
  }

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 260);
    clearCanvas(ctx, w, h, pal);

    const pt = PARTICLES[state.particle];
    const v = state.v6 * 1e6;
    const rad = (state.theta * Math.PI) / 180;
    const vPerp = v * Math.sin(rad);
    const vPar = v * Math.cos(rad);
    const qAbs = Math.abs(pt.q);

    const R = (pt.m * vPerp) / (qAbs * state.B);
    const T = (2 * Math.PI * pt.m) / (qAbs * state.B);
    const fc = 1 / T;
    const pitch = vPar * T;
    const isCircular = state.theta >= 89.5;

    // Visual angular speed scaled cleanly so higher B spins faster (independent of v, per cyclotron law!)
    const omegaVis = 2.6 * state.B * (state.particle === 'alpha' ? 0.65 : state.particle === 'electron' ? 1.45 : 1.0);
    const phase = pt.sign * omegaVis * state.t;

    // Normalized visual radius relative to preset's mid-range so every particle fills canvas crisply
    const refR = (pt.m * 5e6) / (qAbs * 0.8);
    const rNorm = Math.max(0.24, Math.min(1.55, R / refR));

    if (isCircular) {
      // Pure Circular Cyclotron View in uniform B (into page ⊗)
      const cx = w * 0.5;
      const cy = h * 0.54;
      const maxR = Math.min(h * 0.34, w * 0.28);
      const rPx = Math.max(18, Math.min(maxR, maxR * 0.66 * rNorm));

      // Uniform B-field ⊗ grid
      ctx.strokeStyle = withAlpha(pal.inkMuted, 0.32);
      ctx.lineWidth = 1;
      const step = 34;
      for (let gx = 28; gx < w - 20; gx += step) {
        for (let gy = 40; gy < h - 18; gy += step) {
          ctx.beginPath();
          ctx.arc(gx, gy, 4.5, 0, Math.PI * 2);
          ctx.moveTo(gx - 3, gy - 3);
          ctx.lineTo(gx + 3, gy + 3);
          ctx.moveTo(gx + 3, gy - 3);
          ctx.lineTo(gx - 3, gy + 3);
          ctx.stroke();
        }
      }

      // Orbit circle
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, rPx, 0, Math.PI * 2);
      ctx.stroke();

      // Particle position
      const px = cx + rPx * Math.cos(phase);
      const py = cy - rPx * Math.sin(phase);

      // Radius vector
      ctx.save();
      ctx.strokeStyle = pal.inkMuted;
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(px, py);
      ctx.stroke();
      ctx.restore();
      drawDot(ctx, cx, cy, 3, pal.inkMuted);

      // Velocity tangent vector
      const tx = -Math.sin(phase) * pt.sign;
      const ty = -Math.cos(phase) * pt.sign;
      const vLen = 30;
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + tx * vLen, py + ty * vLen);
      ctx.stroke();
      drawArrowHead(ctx, px, py, px + tx * vLen, py + ty * vLen, 6.5, pal.ink);

      // Centripetal Lorentz force F = q(v × B) inward
      const fx = (cx - px) / rPx;
      const fy = (cy - py) / rPx;
      const fLen = Math.min(28, rPx * 0.72);
      ctx.strokeStyle = pal.success;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + fx * fLen, py + fy * fLen);
      ctx.stroke();
      drawArrowHead(ctx, px, py, px + fx * fLen, py + fy * fLen, 6, pal.success);

      // Particle marker
      drawDot(ctx, px, py, 6, pal.ink, pal.surface, 2);
      ctx.fillStyle = pal.ink;
      ctx.font = `700 10px ${FONT_MONO}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(`R = ${fmtLen(R)}`, (cx + px) / 2 + 6, (cy + py) / 2);

      drawPillTag(ctx, 12, 10, `Uniform B = ${state.B.toFixed(1)} T (⊗ into page) · ${pt.sym}`, pal, 'left');
      drawPillTag(ctx, w - 12, 10, `Circular Orbit · ${pt.sign > 0 ? 'CCW (+q)' : 'CW (−q)'}`, pal, 'right', pal.success);
    } else {
      // Split View: Left = Cross-section (⊥ B), Right = 3D Oblique Helix along B
      const splitX = Math.max(128, Math.min(200, w * 0.34));
      ctx.strokeStyle = pal.border;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(splitX, 34);
      ctx.lineTo(splitX, h - 12);
      ctx.stroke();

      // Left Cross-Section
      const lcx = splitX * 0.5;
      const lcy = h * 0.56;
      const lMaxR = Math.min(splitX * 0.36, h * 0.3);
      const lR = Math.max(14, Math.min(lMaxR, lMaxR * 0.72 * rNorm));

      ctx.strokeStyle = pal.borderStrong;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(lcx - lMaxR - 6, lcy);
      ctx.lineTo(lcx + lMaxR + 6, lcy);
      ctx.moveTo(lcx, lcy - lMaxR - 6);
      ctx.lineTo(lcx, lcy + lMaxR + 6);
      ctx.stroke();

      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(lcx, lcy, lR, 0, Math.PI * 2);
      ctx.stroke();

      const lpx = lcx + lR * Math.cos(phase);
      const lpy = lcy - lR * Math.sin(phase);
      ctx.strokeStyle = pal.success;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(lpx, lpy);
      ctx.lineTo(lpx + (lcx - lpx) * 0.48, lpy + (lcy - lpy) * 0.48);
      ctx.stroke();
      drawDot(ctx, lpx, lpy, 5, pal.ink, pal.surface, 1.5);

      ctx.fillStyle = pal.inkSecondary;
      ctx.font = `600 9.5px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText('⊥ B View (R)', lcx, h - 22);

      // Right 3D Projected Helix along horizontal B field lines
      const hL = splitX + 20;
      const hR = w - 18;
      const hW = Math.max(120, hR - hL);
      const hMidY = h * 0.56;
      const helixR = Math.max(14, Math.min(54, 34 * rNorm));

      // Horizontal uniform B field lines
      ctx.strokeStyle = withAlpha(pal.inkMuted, 0.25);
      ctx.lineWidth = 1;
      for (const dy of [-46, 0, 46]) {
        const fy = hMidY + dy;
        ctx.beginPath();
        ctx.moveTo(hL, fy);
        ctx.lineTo(hR, fy);
        ctx.stroke();
        drawArrowHead(ctx, hR - 14, fy, hR, fy, 5, withAlpha(pal.inkMuted, 0.45));
      }
      ctx.fillStyle = pal.inkMuted;
      ctx.font = `700 10px ${FONT_MONO}`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'bottom';
      ctx.fillText('B →', hR - 2, hMidY - 50);

      // Pitch in pixels scales with cos(theta) and v / B
      const turns = 2.6;
      const pitchPx = Math.max(24, Math.min(hW * 0.48, (hW / turns) * (0.45 + 0.9 * Math.cos(rad))));
      const totalTurns = Math.min(4.2, (hW - 18) / pitchPx);
      const totalAng = totalTurns * Math.PI * 2;
      const skewX = 0.26; // subtle oblique 3D depth foreshortening

      const helixPt = (u) => {
        const ang = pt.sign * u;
        const xAxis = hL + 10 + (u / (Math.PI * 2)) * pitchPx;
        const y3d = helixR * Math.sin(ang);
        const z3d = helixR * Math.cos(ang); // +z in front, -z behind
        return {
          x: xAxis + z3d * skewX,
          y: hMidY - y3d,
          z: z3d,
        };
      };

      // Draw back segments (dashed/muted) then front segments (solid crisp ink)
      const steps = 220;
      for (let pass = 0; pass < 2; pass++) {
        ctx.save();
        ctx.strokeStyle = pass === 0 ? withAlpha(pal.inkMuted, 0.48) : pal.ink;
        ctx.lineWidth = pass === 0 ? 1.4 : 2.2;
        if (pass === 0) ctx.setLineDash([4, 3]);
        ctx.beginPath();
        let penDown = false;
        for (let i = 0; i <= steps; i++) {
          const u = (i / steps) * totalAng;
          const p = helixPt(u);
          const isFront = p.z >= 0;
          if ((pass === 1 && isFront) || (pass === 0 && !isFront)) {
            if (!penDown) {
              ctx.moveTo(p.x, p.y);
              penDown = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            penDown = false;
          }
        }
        ctx.stroke();
        ctx.restore();
      }

      // Animated particle cycling along helix
      const uLive = (omegaVis * state.t) % totalAng;
      const liveP = helixPt(uLive);
      drawDot(ctx, liveP.x, liveP.y, 5.8, pal.ink, pal.surface, 1.8);

      // Pitch dimension bracket between turn 0 crest and turn 1 crest (if >= 1 turn fits)
      if (totalTurns >= 1.1) {
        const crestU = Math.PI / 2;
        const c1 = helixPt(crestU);
        const c2 = helixPt(crestU + Math.PI * 2);
        const brY = hMidY - helixR - 14;
        ctx.strokeStyle = pal.success;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(c1.x, brY - 3);
        ctx.lineTo(c1.x, brY + 3);
        ctx.moveTo(c1.x, brY);
        ctx.lineTo(c2.x, brY);
        ctx.moveTo(c2.x, brY - 3);
        ctx.lineTo(c2.x, brY + 3);
        ctx.stroke();

        ctx.fillStyle = pal.success;
        ctx.font = `700 9.5px ${FONT_MONO}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(`pitch p = ${fmtLen(pitch)}`, (c1.x + c2.x) / 2, brY - 3);
      }

      drawPillTag(ctx, 12, 10, `${pt.label} · v = ${state.v6.toFixed(1)}×10⁶ m/s · θ = ${state.theta}°`, pal, 'left');
      drawPillTag(ctx, w - 12, 10, `Helical Path · B = ${state.B.toFixed(1)} T`, pal, 'right');
    }

    // KPIs
    kpis.set('R', fmtLen(R), `v_⊥ = ${(vPerp / 1e6).toFixed(2)}×10⁶ m/s`, 'success');
    kpis.set('T', fmtTime(T), 'Independent of v and θ');
    kpis.set('p', isCircular ? '0 (Circular)' : fmtLen(pitch), `v_∥ = ${(vPar / 1e6).toFixed(2)}×10⁶ m/s`);
    kpis.set('fc', fmtFreq(fc), `${pt.sign > 0 ? '+q (CCW)' : '−q (CW)'} · q/m`);
  }

  let lastTs = null;
  function tick(ts) {
    if (activeSession !== session) return;
    if (lastTs != null && state.playing) {
      const dt = Math.min(Math.max((ts - lastTs) / 1000, 0), 0.05);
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
      seg.setActive(state.particle);
      playBtn.textContent = 'Pause';
      playBtn.classList.add('is-primary');
      sliders.v6.setValue(state.v6);
      sliders.theta.setValue(state.theta);
      sliders.B.setValue(state.B);
      draw();
    },
  });

  draw();
  if (typeof requestAnimationFrame === 'function') {
    session.rafId = requestAnimationFrame(tick);
  }
}

// ============================================================================
// LAB 22: phy-semiconductors — Zener Diode Voltage Regulator & Logic Gates Lab
// ============================================================================
function initSemiconductorsLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = {
    mode: 'zener',
    Vin: 16.0,
    Vz: 8.0,
    Rs: 200,
    RL: 500,
    gate: 'NAND',
    A: 1,
    B: 0,
  };
  const state = { ...defaults };

  const GATES = {
    NAND: { expr: "Y = (A · B)'", note: 'Universal Gate', fn: (a, b) => (a & b ? 0 : 1) },
    NOR: { expr: "Y = (A + B)'", note: 'Universal Gate', fn: (a, b) => (a | b ? 0 : 1) },
    XOR: { expr: 'Y = A ⊕ B', note: "A'B + AB' (Odd parity)", fn: (a, b) => (a ^ b ? 1 : 0) },
    XNOR: { expr: 'Y = A ⊙ B', note: "AB + A'B' (Equality)", fn: (a, b) => (a === b ? 1 : 0) },
    AND: { expr: 'Y = A · B', note: 'HIGH only if A=B=1', fn: (a, b) => (a & b ? 1 : 0) },
    OR: { expr: 'Y = A + B', note: 'LOW only if A=B=0', fn: (a, b) => (a | b ? 1 : 0) },
  };

  const modeSeg = buildSegmented(
    controlsEl,
    [
      { label: 'Zener Regulator', value: 'zener' },
      { label: 'Logic Gate Tester', value: 'logic' },
    ],
    state.mode,
    (v) => {
      state.mode = v;
      syncModeUI();
      draw();
    }
  );

  // Zener sliders container
  const zenerWrap = createEl('div');
  const sliders = buildSliders(
    zenerWrap,
    [
      { key: 'Vin', label: 'Input V_in', min: 6, max: 24, step: 0.5, value: state.Vin, format: (v) => `${v.toFixed(1)} V` },
      { key: 'Vz', label: 'Zener V_Z', min: 5, max: 12, step: 0.5, value: state.Vz, format: (v) => `${v.toFixed(1)} V` },
      { key: 'Rs', label: 'Series R_s', min: 50, max: 500, step: 10, value: state.Rs, format: (v) => `${v} Ω` },
      { key: 'RL', label: 'Load R_L', min: 100, max: 2000, step: 50, value: state.RL, format: (v) => `${v} Ω` },
    ],
    (key, val) => {
      state[key] = val;
      draw();
    }
  );
  controlsEl.appendChild(zenerWrap);

  // Logic gate controls container
  const logicWrap = createEl('div');
  logicWrap.style.display = 'flex';
  logicWrap.style.flexDirection = 'column';
  logicWrap.style.gap = '8px';

  const btnA = createEl('button', 'clab-action-btn', 'Input A = 1');
  btnA.type = 'button';
  const btnB = createEl('button', 'clab-action-btn', 'Input B = 0');
  btnB.type = 'button';

  function syncLogicButtons() {
    btnA.textContent = `Input A = ${state.A}`;
    btnA.classList.toggle('is-primary', state.A === 1);
    btnB.textContent = `Input B = ${state.B}`;
    btnB.classList.toggle('is-primary', state.B === 1);
  }

  btnA.addEventListener('click', () => {
    state.A = state.A ? 0 : 1;
    syncLogicButtons();
    draw();
  });
  btnB.addEventListener('click', () => {
    state.B = state.B ? 0 : 1;
    syncLogicButtons();
    draw();
  });

  const gateSeg = buildSegmented(
    logicWrap,
    ['NAND', 'NOR', 'XOR', 'XNOR', 'AND', 'OR'].map((g) => ({ label: g, value: g })),
    state.gate,
    (v) => {
      state.gate = v;
      draw();
    },
    [btnA, btnB]
  );
  controlsEl.appendChild(logicWrap);

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'k1', label: 'Output / Gate' },
    { key: 'k2', label: 'Branch Currents / Inputs' },
    { key: 'k3', label: 'Zener I_Z / Output Y' },
    { key: 'k4', label: 'Zener P_Z / Identity' },
  ]);

  function syncModeUI() {
    zenerWrap.style.display = state.mode === 'zener' ? 'block' : 'none';
    logicWrap.style.display = state.mode === 'logic' ? 'flex' : 'none';
    syncLogicButtons();
  }
  syncModeUI();

  function drawZenerView(ctx, w, h, pal) {
    const { Vin, Vz, Rs, RL } = state;
    const Vth = (Vin * RL) / (Rs + RL);
    const zenerOn = Vth >= Vz - 1e-9;

    const Vout = zenerOn ? Vz : Vth;
    const Is = zenerOn ? (Vin - Vz) / Rs : Vin / (Rs + RL);
    const IL = Vout / RL;
    const Iz = zenerOn ? Math.max(0, Is - IL) : 0;
    const Pz = Vz * Iz; // Watts

    const splitX = Math.max(210, Math.min(w - 155, w * 0.56));
    const statusCol = zenerOn ? pal.success : pal.danger;

    // Divider
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(splitX, 34);
    ctx.lineTo(splitX, h - 12);
    ctx.stroke();

    // LEFT: Zener Regulator Schematic
    const topY = 74;
    const botY = h - 38;
    const xSrc = 34;
    const xRs1 = 68;
    const xRs2 = Math.min(splitX * 0.44, 134);
    const xZen = Math.min(splitX * 0.62, 190);
    const xLoad = splitX - 38;
    const midY = (topY + botY) / 2;

    // Wires
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    // Top rail
    ctx.moveTo(xSrc, topY);
    ctx.lineTo(xRs1, topY);
    ctx.moveTo(xRs2, topY);
    ctx.lineTo(xLoad, topY);
    // Bottom GND rail
    ctx.moveTo(xSrc, botY);
    ctx.lineTo(xLoad, botY);
    // Left source vertical legs
    ctx.moveTo(xSrc, topY);
    ctx.lineTo(xSrc, midY - 12);
    ctx.moveTo(xSrc, midY + 12);
    ctx.lineTo(xSrc, botY);
    // Zener branch legs
    ctx.moveTo(xZen, topY);
    ctx.lineTo(xZen, midY - 11);
    ctx.moveTo(xZen, midY + 11);
    ctx.lineTo(xZen, botY);
    // Load branch legs
    ctx.moveTo(xLoad, topY);
    ctx.lineTo(xLoad, midY - 22);
    ctx.moveTo(xLoad, midY + 22);
    ctx.lineTo(xLoad, botY);
    ctx.stroke();

    // Vin Source circle
    drawDot(ctx, xSrc, midY, 12, pal.surface, pal.ink, 1.6);
    ctx.fillStyle = pal.ink;
    ctx.font = `700 9px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Vᵢₙ', xSrc, midY + 0.5);
    ctx.fillStyle = pal.inkSecondary;
    ctx.font = `600 9px ${FONT_MONO}`;
    ctx.fillText(`${Vin.toFixed(1)}V`, xSrc, botY + 13);

    // Rs resistor box
    ctx.fillStyle = pal.surface;
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 1.6;
    ctx.fillRect(xRs1, topY - 7, xRs2 - xRs1, 14);
    ctx.strokeRect(xRs1, topY - 7, xRs2 - xRs1, 14);
    ctx.fillStyle = pal.ink;
    ctx.font = `600 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`R_s ${Rs}Ω`, (xRs1 + xRs2) / 2, topY - 10);

    // Reverse-biased Zener diode symbol (cathode bar on top with bent Z wings, triangle pointing UP)
    ctx.fillStyle = zenerOn ? withAlpha(pal.success, 0.25) : pal.surface;
    ctx.strokeStyle = statusCol;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(xZen, midY - 10);
    ctx.lineTo(xZen - 10, midY + 10);
    ctx.lineTo(xZen + 10, midY + 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Zener cathode Z-bar
    ctx.beginPath();
    ctx.moveTo(xZen - 12, midY - 14);
    ctx.lineTo(xZen - 9, midY - 10);
    ctx.lineTo(xZen + 9, midY - 10);
    ctx.lineTo(xZen + 12, midY - 6);
    ctx.stroke();

    ctx.fillStyle = statusCol;
    ctx.font = `700 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(`V_Z ${Vz.toFixed(1)}V`, xZen - 13, midY + 2);

    // Load resistor RL vertical box
    ctx.fillStyle = pal.surface;
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 1.6;
    ctx.fillRect(xLoad - 7, midY - 22, 14, 44);
    ctx.strokeRect(xLoad - 7, midY - 22, 14, 44);
    ctx.fillStyle = pal.ink;
    ctx.font = `600 9px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(`R_L ${RL}Ω`, xLoad - 2, botY + 8);

    // Current arrows & labels
    drawArrowHead(ctx, xRs2 + 2, topY, xRs2 + 18, topY, 5.5, pal.ink);
    ctx.fillStyle = pal.ink;
    ctx.font = `600 9px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`I_s ${(Is * 1000).toFixed(1)}mA`, (xRs2 + xZen) / 2 + 4, topY - 6);

    if (zenerOn && Iz > 1e-5) {
      drawArrowHead(ctx, xZen, topY + 6, xZen, topY + 22, 5.5, pal.success);
    }
    drawArrowHead(ctx, xLoad, topY + 6, xLoad, topY + 22, 5.5, pal.inkSecondary);

    drawDot(ctx, xZen, topY, 3.2, pal.ink);
    drawDot(ctx, xZen, botY, 3.2, pal.ink);

    // Vout callout
    ctx.fillStyle = statusCol;
    ctx.font = `700 10px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`V_out = ${Vout.toFixed(2)} V`, (xZen + xLoad) / 2, topY - 18);

    // RIGHT: Reverse-Bias Zener I-V Breakdown Curve (3rd Quadrant: V_rev left, I_rev down)
    const pL = splitX + 18;
    const pR = w - 16;
    const pT = 46;
    const pB = h - 26;
    const pW = Math.max(80, pR - pL);
    const pH = pB - pT;

    const axX = pR - 18; // V = 0 axis near right
    const axY = pT + 22; // I = 0 axis near top

    // Axes
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(pL, axY);
    ctx.lineTo(pR, axY);
    ctx.moveTo(axX, pT);
    ctx.lineTo(axX, pB);
    ctx.stroke();

    const maxVAxis = 15; // V
    const maxIAxis = 160; // mA
    const toVx = (vRev) => axX - (Math.min(vRev, maxVAxis) / maxVAxis) * (axX - pL - 6);
    const toIy = (iMa) => axY + (Math.min(iMa, maxIAxis) / maxIAxis) * (pB - axY - 8);

    // Idealized sharp Zener breakdown curve
    const vzX = toVx(Vz);
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(axX, axY);
    ctx.lineTo(vzX + 6, axY + 2);
    ctx.quadraticCurveTo(vzX, axY + 3, vzX, axY + 14);
    ctx.lineTo(vzX, pB - 6);
    ctx.stroke();

    // Dashed Vz knee reference
    ctx.save();
    ctx.strokeStyle = withAlpha(pal.inkMuted, 0.5);
    ctx.setLineDash([3, 3]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(vzX, pT + 4);
    ctx.lineTo(vzX, axY);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = pal.inkSecondary;
    ctx.font = `600 9px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`−V_Z (${Vz.toFixed(1)}V)`, vzX, axY - 4);

    // Live operating point Q
    const qx = toVx(Vout);
    const qy = toIy(Iz * 1000);
    drawDot(ctx, qx, qy, 5.2, statusCol, pal.surface, 1.6);

    ctx.fillStyle = pal.inkMuted;
    ctx.font = `500 9px ${FONT_MONO}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('−V (Reverse)', pL, axY + 4);
    ctx.textAlign = 'right';
    ctx.fillText('−I_Z', axX - 4, pB - 12);

    drawPillTag(ctx, 12, 8, `V_th = V_in·R_L/(R_s+R_L) = ${Vth.toFixed(2)} V`, pal, 'left');
    drawPillTag(ctx, w - 12, 8, zenerOn ? 'ZENER ON (REGULATING)' : 'ZENER OFF (UNREGULATED)', pal, 'right', statusCol);

    kpis.set('k1', `${Vout.toFixed(2)} V`, zenerOn ? 'Zener ON · Regulated at V_Z' : 'Zener OFF · V_th < V_Z', zenerOn ? 'success' : 'danger');
    kpis.set('k2', `${(Is * 1000).toFixed(1)} / ${(IL * 1000).toFixed(1)} mA`, 'Series I_s / Load I_L');
    kpis.set('k3', `${(Iz * 1000).toFixed(1)} mA`, 'Zener Current I_Z = I_s − I_L', zenerOn ? 'success' : undefined);
    kpis.set('k4', `${(Pz * 1000).toFixed(0)} mW`, `Power P_Z = V_Z · I_Z`);
  }

  function drawLogicView(ctx, w, h, pal) {
    const gInfo = GATES[state.gate];
    const Y = gInfo.fn(state.A, state.B);
    const splitX = Math.max(215, Math.min(w - 160, w * 0.56));

    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(splitX, 34);
    ctx.lineTo(splitX, h - 12);
    ctx.stroke();

    // LEFT: Gate Symbol + Input Wires + Output LED
    const cy = h * 0.54;
    const gx = splitX * 0.48;
    const gw = 62;
    const gh = 54;
    const yA = cy - 15;
    const yB = cy + 15;
    const wireL = Math.max(36, gx - gw / 2 - 46);
    const wireOutStart = gx + gw / 2 + (state.gate === 'NAND' || state.gate === 'NOR' || state.gate === 'XNOR' ? 11 : 0);
    const ledX = Math.min(splitX - 34, wireOutStart + 44);

    // Input wires
    const colA = state.A ? pal.success : pal.inkMuted;
    const colB = state.B ? pal.success : pal.inkMuted;
    const colY = Y ? pal.success : pal.inkMuted;

    ctx.strokeStyle = colA;
    ctx.lineWidth = state.A ? 2.4 : 1.5;
    ctx.beginPath();
    ctx.moveTo(wireL, yA);
    ctx.lineTo(gx - gw / 2 + (state.gate === 'AND' || state.gate === 'NAND' ? 0 : 8), yA);
    ctx.stroke();

    ctx.strokeStyle = colB;
    ctx.lineWidth = state.B ? 2.4 : 1.5;
    ctx.beginPath();
    ctx.moveTo(wireL, yB);
    ctx.lineTo(gx - gw / 2 + (state.gate === 'AND' || state.gate === 'NAND' ? 0 : 8), yB);
    ctx.stroke();

    // Input badges
    drawDot(ctx, wireL, yA, 10, state.A ? pal.success : pal.surface, colA, 1.6);
    drawDot(ctx, wireL, yB, 10, state.B ? pal.success : pal.surface, colB, 1.6);
    ctx.font = `700 10px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = state.A ? pal.surface : pal.ink;
    ctx.fillText(String(state.A), wireL, yA + 0.5);
    ctx.fillStyle = state.B ? pal.surface : pal.ink;
    ctx.fillText(String(state.B), wireL, yB + 0.5);

    ctx.fillStyle = pal.inkSecondary;
    ctx.textAlign = 'right';
    ctx.fillText('A', wireL - 14, yA + 0.5);
    ctx.fillText('B', wireL - 14, yB + 0.5);

    // Draw IEEE Logic Gate Body
    const leftX = gx - gw / 2;
    const rightX = gx + gw / 2;
    const topY = cy - gh / 2;
    const botY = cy + gh / 2;

    ctx.fillStyle = pal.surface;
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.1;
    ctx.beginPath();

    if (state.gate === 'AND' || state.gate === 'NAND') {
      const arcCx = rightX - gh / 2;
      ctx.moveTo(leftX, topY);
      ctx.lineTo(arcCx, topY);
      ctx.arc(arcCx, cy, gh / 2, -Math.PI / 2, Math.PI / 2);
      ctx.lineTo(leftX, botY);
      ctx.closePath();
    } else {
      // OR / NOR / XOR / XNOR curved shield
      ctx.moveTo(leftX, topY);
      ctx.quadraticCurveTo(leftX + 14, cy, leftX, botY);
      ctx.quadraticCurveTo(gx + 10, botY, rightX, cy);
      ctx.quadraticCurveTo(gx + 10, topY, leftX, topY);
      ctx.closePath();
    }
    ctx.fill();
    ctx.stroke();

    // Extra input arc for XOR / XNOR
    if (state.gate === 'XOR' || state.gate === 'XNOR') {
      ctx.beginPath();
      ctx.moveTo(leftX - 7, topY);
      ctx.quadraticCurveTo(leftX + 7, cy, leftX - 7, botY);
      ctx.stroke();
    }

    // Inversion bubble for NAND / NOR / XNOR
    if (state.gate === 'NAND' || state.gate === 'NOR' || state.gate === 'XNOR') {
      drawDot(ctx, rightX + 5.5, cy, 5, pal.surface, pal.ink, 2);
    }

    // Gate name inside symbol
    ctx.fillStyle = pal.ink;
    ctx.font = `700 10px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(state.gate, gx - 2, cy + 0.5);

    // Output wire & LED
    ctx.strokeStyle = colY;
    ctx.lineWidth = Y ? 2.6 : 1.5;
    ctx.beginPath();
    ctx.moveTo(wireOutStart, cy);
    ctx.lineTo(ledX - 13, cy);
    ctx.stroke();

    if (Y) {
      drawDot(ctx, ledX, cy, 18, withAlpha(pal.success, 0.2), null);
    }
    drawDot(ctx, ledX, cy, 12, Y ? pal.success : pal.surface, colY, 2);
    ctx.fillStyle = Y ? pal.surface : pal.ink;
    ctx.font = `700 11px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(Y), ledX, cy + 0.5);

    ctx.fillStyle = colY;
    ctx.font = `700 9.5px ${FONT_MONO}`;
    ctx.textBaseline = 'top';
    ctx.fillText(Y ? 'HIGH' : 'LOW', ledX, cy + 19);

    // RIGHT: Live Highlighted 4-Row Truth Table
    const tL = splitX + 16;
    const tR = w - 16;
    const tW = Math.max(115, tR - tL);
    const tTop = 52;
    const rowH = 34;

    // Header row
    ctx.fillStyle = withAlpha(pal.ink, pal.isDark ? 0.14 : 0.08);
    ctx.fillRect(tL, tTop, tW, 28);
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1;
    ctx.strokeRect(tL, tTop, tW, 28 + 4 * rowH);

    const colXs = [tL + tW * 0.2, tL + tW * 0.5, tL + tW * 0.8];
    ctx.fillStyle = pal.ink;
    ctx.font = `700 10.5px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('A', colXs[0], tTop + 14);
    ctx.fillText('B', colXs[1], tTop + 14);
    ctx.fillText('Y', colXs[2], tTop + 14);

    const combos = [
      [0, 0],
      [0, 1],
      [1, 0],
      [1, 1],
    ];

    combos.forEach(([ca, cb], idx) => {
      const ry = tTop + 28 + idx * rowH;
      const out = gInfo.fn(ca, cb);
      const isCur = ca === state.A && cb === state.B;

      if (isCur) {
        ctx.fillStyle = pal.ink;
        ctx.fillRect(tL + 1, ry + 1, tW - 2, rowH - 2);
      } else if (idx % 2 === 1) {
        ctx.fillStyle = withAlpha(pal.surface, 0.5);
        ctx.fillRect(tL + 1, ry, tW - 2, rowH);
      }

      ctx.strokeStyle = pal.border;
      ctx.beginPath();
      ctx.moveTo(tL, ry);
      ctx.lineTo(tR, ry);
      ctx.stroke();

      ctx.font = `${isCur ? '700' : '500'} 11.5px ${FONT_MONO}`;
      ctx.fillStyle = isCur ? pal.surface : pal.inkSecondary;
      ctx.fillText(String(ca), colXs[0], ry + rowH / 2 + 0.5);
      ctx.fillText(String(cb), colXs[1], ry + rowH / 2 + 0.5);
      ctx.fillStyle = isCur ? (out ? pal.success : pal.surface) : out ? pal.success : pal.inkMuted;
      ctx.fillText(String(out), colXs[2], ry + rowH / 2 + 0.5);
    });

    drawPillTag(ctx, 12, 8, `${state.gate} Gate · ${gInfo.expr}`, pal, 'left');
    drawPillTag(ctx, w - 12, 8, `Output Y = ${Y} (${Y ? 'HIGH' : 'LOW'})`, pal, 'right', colY);

    kpis.set('k1', state.gate, gInfo.expr);
    kpis.set('k2', `A = ${state.A}, B = ${state.B}`, 'Click toggles to test');
    kpis.set('k3', `Y = ${Y} (${Y ? 'HIGH' : 'LOW'})`, 'Active truth-table row', Y ? 'success' : undefined);
    kpis.set('k4', gInfo.note, 'Boolean Logic Rule');
  }

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 260);
    clearCanvas(ctx, w, h, pal);

    if (state.mode === 'zener') {
      drawZenerView(ctx, w, h, pal);
    } else {
      drawLogicView(ctx, w, h, pal);
    }
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults);
      modeSeg.setActive(state.mode);
      gateSeg.setActive(state.gate);
      sliders.Vin.setValue(state.Vin);
      sliders.Vz.setValue(state.Vz);
      sliders.Rs.setValue(state.Rs);
      sliders.RL.setValue(state.RL);
      syncModeUI();
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 23: chem-atomic — Bohr Energy Ladder & Hydrogen Spectral Series Lab
// ============================================================================
function initAtomicLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { Z: 1, n2: 3, n1: 2 };
  const state = { ...defaults };

  const SPECIES = {
    1: 'H (Z = 1)',
    2: 'He⁺ (Z = 2)',
    3: 'Li²⁺ (Z = 3)',
  };

  const SERIES_NAME = {
    1: 'Lyman',
    2: 'Balmer',
    3: 'Paschen',
    4: 'Brackett',
    5: 'Pfund',
    6: 'Humphreys',
  };

  const seg = buildSegmented(
    controlsEl,
    [
      { label: 'H (Z = 1)', value: 1 },
      { label: 'He⁺ (Z = 2)', value: 2 },
      { label: 'Li²⁺ (Z = 3)', value: 3 },
    ],
    state.Z,
    (v) => {
      state.Z = v;
      draw();
    }
  );

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'n2', label: 'Upper Level n₂', min: 2, max: 7, step: 1, value: state.n2, format: (v) => `n₂ = ${v}` },
      { key: 'n1', label: 'Lower Level n₁', min: 1, max: 6, step: 1, value: state.n1, format: (v) => `n₁ = ${v}` },
    ],
    (key, val) => {
      const iv = Math.round(val);
      if (key === 'n2') {
        state.n2 = Math.max(2, Math.min(7, iv));
        if (state.n1 >= state.n2) {
          state.n1 = state.n2 - 1;
          sliders.n1.setValue(state.n1);
        }
      } else {
        state.n1 = Math.max(1, Math.min(6, iv));
        if (state.n1 >= state.n2) {
          state.n2 = state.n1 + 1;
          sliders.n2.setValue(state.n2);
        }
      }
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'dE', label: 'Photon Energy ΔE' },
    { key: 'lambda', label: 'Wavelength λ' },
    { key: 'nu', label: 'Wavenumber ν̄' },
    { key: 'series', label: 'Spectral Series' },
  ]);

  function getRegion(lambdaNm) {
    if (lambdaNm < 10) return { label: 'Extreme UV / X-ray', short: 'EUV' };
    if (lambdaNm < 380) return { label: 'Ultraviolet (UV)', short: 'UV' };
    if (lambdaNm <= 750) return { label: 'Visible Spectrum', short: 'Visible' };
    return { label: 'Infrared (IR)', short: 'IR' };
  }

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 268);
    clearCanvas(ctx, w, h, pal);

    const { Z, n2, n1 } = state;
    const E1 = -13.6 * Z * Z;
    const En = (n) => E1 / (n * n);
    const Eupper = En(n2);
    const Elower = En(n1);
    const dE = Eupper - Elower; // positive eV
    const lambdaNm = 1239.84 / Math.max(dE, 1e-9);
    const nuBarM = 1.09678e7 * Z * Z * (1 / (n1 * n1) - 1 / (n2 * n2)); // m^-1
    const nuBarCm = nuBarM / 100; // cm^-1
    const series = SERIES_NAME[n1] || `n₁=${n1}`;
    const region = getRegion(lambdaNm);
    const maxLines = ((n2 - n1) * (n2 - n1 + 1)) / 2;

    // Split layout: Left 62% Quantized Bohr Energy Ladder, Right 38% Orbit + EM Spectrum Ruler
    const splitX = Math.max(220, Math.min(w - 150, w * 0.62));
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(splitX, 34);
    ctx.lineTo(splitX, h - 12);
    ctx.stroke();

    // LEFT: Bohr Energy Ladder (compressed power map so n=1..7 are all crisp & legible)
    const padL = 34;
    const ladR = splitX - 66;
    const topY = 44; // n = ∞ (0 eV)
    const botY = h - 24; // n = 1 (E1)
    const spanY = botY - topY;
    const mapLevelY = (n) => topY + spanY * Math.pow(1 / n, 1.08);

    // Ionization continuum line n = ∞ (0 eV)
    ctx.save();
    ctx.strokeStyle = pal.inkMuted;
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(padL, topY);
    ctx.lineTo(ladR, topY);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = pal.inkMuted;
    ctx.font = `600 9px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText('n=∞', padL - 5, topY);
    ctx.textAlign = 'left';
    ctx.fillText('0.00 eV', ladR + 6, topY);

    // Draw rungs n = 1..7
    for (let n = 1; n <= 7; n++) {
      const y = mapLevelY(n);
      const isSelected = n === n1 || n === n2;
      ctx.strokeStyle = isSelected ? pal.ink : pal.borderStrong;
      ctx.lineWidth = isSelected ? 2.4 : 1.2;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(ladR, y);
      ctx.stroke();

      ctx.fillStyle = isSelected ? pal.ink : pal.inkMuted;
      ctx.font = `${isSelected ? '700' : '500'} 9.5px ${FONT_MONO}`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(`n=${n}`, padL - 5, y);

      if (isSelected || n === 1 || n === 2 || n === 3 || n === 7) {
        ctx.textAlign = 'left';
        ctx.fillText(`${En(n).toFixed(2)} eV`, ladR + 6, y);
      }
    }

    // Downward transition arrow n2 -> n1
    const yFrom = mapLevelY(n2);
    const yTo = mapLevelY(n1);
    const arrowX = padL + (ladR - padL) * 0.44;
    const isVis = region.short === 'Visible';
    const transCol = isVis ? pal.success : pal.ink;

    ctx.strokeStyle = transCol;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(arrowX, yFrom + 2);
    ctx.lineTo(arrowX, yTo - 4);
    ctx.stroke();
    drawArrowHead(ctx, arrowX, yFrom, arrowX, yTo - 2, 7.5, transCol);
    drawDot(ctx, arrowX, yFrom, 4.2, pal.ink, pal.surface, 1.4);

    // Wavy emitted photon glyph branching right from midpoint of transition
    const midY = (yFrom + yTo) / 2;
    const waveLen = Math.min(54, Math.max(26, ladR - arrowX - 18));
    ctx.strokeStyle = transCol;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    const wSteps = 28;
    for (let i = 0; i <= wSteps; i++) {
      const f = i / wSteps;
      const wx = arrowX + 6 + f * waveLen;
      const wy = midY + Math.sin(f * Math.PI * 5) * 4;
      if (i === 0) ctx.moveTo(wx, wy);
      else ctx.lineTo(wx, wy);
    }
    ctx.stroke();
    drawArrowHead(ctx, arrowX + waveLen, midY, arrowX + 8 + waveLen, midY, 5.5, transCol);

    ctx.fillStyle = transCol;
    ctx.font = `700 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`hν = ${dE.toFixed(2)} eV`, arrowX + 10, midY - 6);

    // RIGHT TOP: Concentric Bohr Orbits Preview
    const rLeft = splitX + 14;
    const rRight = w - 14;
    const rW = Math.max(100, rRight - rLeft);
    const ocx = rLeft + rW / 2;
    const ocy = 108;
    const maxOrbitR = Math.min(rW * 0.42, 56);

    // Nucleus
    drawDot(ctx, ocx, ocy, 4.5, pal.ink, pal.surface, 1.2);
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `600 8.5px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(`+${Z}e`, ocx, ocy + 6);

    // Orbit rings (scaled visually by sqrt(n^2) = n so all n=1..7 fit cleanly)
    const rForN = (n) => 11 + ((n - 1) / 6) * (maxOrbitR - 11);
    for (let n = 1; n <= 7; n++) {
      const rn = rForN(n);
      const isActive = n === n1 || n === n2;
      ctx.save();
      ctx.strokeStyle = isActive ? pal.ink : withAlpha(pal.borderStrong, 0.7);
      ctx.lineWidth = isActive ? 1.8 : 0.9;
      if (n === n2) ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.arc(ocx, ocy, rn, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Electron jump arrow between n2 and n1 orbits along 35° ray
    const jumpAng = -0.62;
    const r2px = rForN(n2);
    const r1px = rForN(n1);
    const ex2 = ocx + r2px * Math.cos(jumpAng);
    const ey2 = ocy + r2px * Math.sin(jumpAng);
    const ex1 = ocx + r1px * Math.cos(jumpAng);
    const ey1 = ocy + r1px * Math.sin(jumpAng);
    ctx.strokeStyle = transCol;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(ex2, ey2);
    ctx.lineTo(ex1, ey1);
    ctx.stroke();
    drawArrowHead(ctx, ex2, ey2, ex1, ey1, 5.5, transCol);
    drawDot(ctx, ex2, ey2, 3.8, pal.ink, pal.surface, 1.2);
    drawDot(ctx, ex1, ey1, 3.5, transCol, pal.surface, 1.2);

    // RIGHT BOTTOM: Logarithmic EM Spectrum Ruler (10 nm to 10,000 nm)
    const barL = rLeft + 6;
    const barR = rRight - 6;
    const barW = Math.max(70, barR - barL);
    const barY = h - 54;
    const barH = 14;
    const logMin = Math.log10(10);
    const logMax = Math.log10(10000);
    const toSpecX = (nm) => {
      const clamped = Math.max(10, Math.min(10000, nm));
      return barL + ((Math.log10(clamped) - logMin) / (logMax - logMin)) * barW;
    };

    const visL = toSpecX(380);
    const visR = toSpecX(750);

    // Monochrome ruler backdrop + emphasized Visible window
    ctx.fillStyle = withAlpha(pal.ink, pal.isDark ? 0.14 : 0.08);
    ctx.fillRect(barL, barY, barW, barH);
    ctx.fillStyle = withAlpha(pal.success, pal.isDark ? 0.34 : 0.24);
    ctx.fillRect(visL, barY, Math.max(4, visR - visL), barH);
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1;
    ctx.strokeRect(barL, barY, barW, barH);

    // Marker needle for emitted wavelength
    const mx = toSpecX(lambdaNm);
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(mx, barY - 6);
    ctx.lineTo(mx, barY + barH + 5);
    ctx.stroke();
    drawDot(ctx, mx, barY - 6, 3.2, transCol);

    ctx.fillStyle = pal.inkMuted;
    ctx.font = `600 8.5px ${FONT_MONO}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('UV', barL, barY + barH + 7);
    ctx.textAlign = 'center';
    ctx.fillStyle = pal.success;
    ctx.fillText('VIS', (visL + visR) / 2, barY + barH + 7);
    ctx.fillStyle = pal.inkMuted;
    ctx.textAlign = 'right';
    ctx.fillText('IR', barR, barY + barH + 7);

    ctx.fillStyle = pal.inkSecondary;
    ctx.font = `600 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`λ = ${lambdaNm >= 1000 ? `${(lambdaNm / 1000).toFixed(2)} µm` : `${lambdaNm.toFixed(1)} nm`}`, (barL + barR) / 2, barY - 10);

    drawPillTag(ctx, 12, 8, `${SPECIES[Z]} · Transition n=${n2} → n=${n1}`, pal, 'left');
    drawPillTag(ctx, w - 12, 8, `${series} · ${region.short}`, pal, 'right', isVis ? pal.success : null);

    // KPIs
    kpis.set('dE', `${dE.toFixed(3)} eV`, `${Eupper.toFixed(2)} → ${Elower.toFixed(2)} eV`);
    kpis.set(
      'lambda',
      lambdaNm >= 10000 ? `${(lambdaNm / 1000).toFixed(2)} µm` : `${lambdaNm.toFixed(1)} nm`,
      region.label,
      isVis ? 'success' : undefined
    );
    kpis.set('nu', `${(nuBarCm / 1e4).toFixed(2)}×10⁴ cm⁻¹`, `${(nuBarM / 1e6).toFixed(2)}×10⁶ m⁻¹`);
    kpis.set('series', `${series} Series`, `Max ${maxLines} lines in cascade`);
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults);
      seg.setActive(state.Z);
      sliders.n2.setValue(state.n2);
      sliders.n1.setValue(state.n1);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 24: chem-electro — Nernst Cell Potential & Equilibrium K_c Lab
// ============================================================================
function initElectroLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { E0: 1.1, n: 2, logQ: 0.0, T: 298 };
  const state = { ...defaults, preset: 'daniell' };

  const R_GAS = 8.31446;
  const F_CONST = 96485;

  const snapEqBtn = createEl('button', 'clab-action-btn', 'Snap Q = K_c');
  snapEqBtn.type = 'button';

  const seg = buildSegmented(
    controlsEl,
    [
      { label: 'Daniell (1.10 V)', value: 'daniell' },
      { label: 'Low E° (0.25 V)', value: 'low' },
      { label: 'Non-Spont (E < 0)', value: 'rev' },
    ],
    state.preset,
    (v) => {
      state.preset = v;
      if (v === 'daniell') {
        Object.assign(state, { E0: 1.1, n: 2, logQ: 0.0, T: 298 });
      } else if (v === 'low') {
        Object.assign(state, { E0: 0.25, n: 2, logQ: 4.0, T: 298 });
      } else {
        Object.assign(state, { E0: 0.3, n: 2, logQ: 11.5, T: 298 });
      }
      sliders.E0.setValue(state.E0);
      sliders.n.setValue(state.n);
      sliders.logQ.setValue(state.logQ);
      sliders.T.setValue(state.T);
      draw();
    },
    [snapEqBtn]
  );

  snapEqBtn.addEventListener('click', () => {
    const slope = (2.303 * R_GAS * state.T) / (state.n * F_CONST);
    const logKc = state.E0 / slope;
    const clamped = Math.max(-8, Math.min(12, Math.round(logKc * 2) / 2));
    state.logQ = clamped;
    if (logKc > 12) {
      // Lower E0 slightly so equilibrium sits cleanly inside slider range [-8, 12]
      const targetE0 = Math.max(0.1, Math.min(2.0, Math.round(slope * 10 * 20) / 20));
      state.E0 = targetE0;
      state.logQ = Math.max(-8, Math.min(12, Math.round((state.E0 / slope) * 2) / 2));
      sliders.E0.setValue(state.E0);
    }
    sliders.logQ.setValue(state.logQ);
    draw();
  });

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'E0', label: 'Standard E°_cell', min: 0.1, max: 2.0, step: 0.05, value: state.E0, format: (v) => `${v.toFixed(2)} V` },
      { key: 'n', label: 'Electrons n', min: 1, max: 6, step: 1, value: state.n, format: (v) => `n = ${v}` },
      { key: 'logQ', label: 'Reaction log₁₀Q', min: -8, max: 12, step: 0.5, value: state.logQ, format: (v) => `${v >= 0 ? '+' : ''}${v.toFixed(1)}` },
      { key: 'T', label: 'Temperature T', min: 273, max: 373, step: 2, value: state.T, format: (v) => `${v} K` },
    ],
    (key, val) => {
      state[key] = val;
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'Ecell', label: 'Cell Potential E' },
    { key: 'dG', label: 'Gibbs ΔG' },
    { key: 'logKc', label: 'Equilibrium log₁₀K_c' },
    { key: 'slope', label: 'Nernst Slope' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 260);
    clearCanvas(ctx, w, h, pal);

    const { E0, n, logQ, T } = state;
    const slope = (2.303 * R_GAS * T) / (n * F_CONST); // V per decade
    const Ecell = E0 - slope * logQ;
    const logKc = E0 / Math.max(slope, 1e-9);
    const dGkJ = (-n * F_CONST * Ecell) / 1000;
    const dG0kJ = (-n * F_CONST * E0) / 1000;

    const isEq = Math.abs(Ecell) < 0.008;
    const isSpont = Ecell > 0.008;
    const statusCol = isEq ? pal.ink : isSpont ? pal.success : pal.danger;

    const padL = 52;
    const padR = 22;
    const padT = 34;
    const padB = 34;
    const plotW = Math.max(120, w - padL - padR);
    const plotH = h - padT - padB;

    // X-axis spans [-8, xMax] so both slider range [-8, 12] and log10(Kc) (up to 56) stay visible
    const xMin = -8;
    const xMax = Math.max(14, Math.min(56, Math.ceil(logKc * 1.15)));
    const eAtMin = E0 - slope * xMin;
    const eAtMax = E0 - slope * xMax;
    const yMax = Math.max(2.2, Math.ceil(Math.max(eAtMin, Ecell, E0) * 1.15 * 2) / 2);
    const yMin = Math.min(-0.8, Math.floor(Math.min(eAtMax, Ecell, -0.4) * 1.18 * 2) / 2);

    const toX = (x) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
    const toY = (y) => h - padB - ((y - yMin) / (yMax - yMin)) * plotH;

    const y0Px = toY(0);
    const x0Px = toX(0);

    // Shaded Spontaneous (E > 0) and Non-Spontaneous (E < 0) half-planes
    ctx.save();
    ctx.beginPath();
    ctx.rect(padL, padT, plotW, plotH);
    ctx.clip();

    ctx.fillStyle = withAlpha(pal.success, pal.isDark ? 0.08 : 0.06);
    ctx.fillRect(padL, padT, plotW, Math.max(0, y0Px - padT));

    ctx.fillStyle = withAlpha(pal.danger, pal.isDark ? 0.08 : 0.06);
    ctx.fillRect(padL, y0Px, plotW, Math.max(0, h - padB - y0Px));

    // Horizontal grid lines
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    const yStep = yMax - yMin > 3.5 ? 1.0 : 0.5;
    for (let yv = Math.ceil(yMin / yStep) * yStep; yv <= yMax; yv += yStep) {
      if (Math.abs(yv) < 1e-6) continue;
      const py = toY(yv);
      ctx.beginPath();
      ctx.moveTo(padL, py);
      ctx.lineTo(w - padR, py);
      ctx.stroke();
    }

    // Zero axes (E = 0 and logQ = 0)
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(padL, y0Px);
    ctx.lineTo(w - padR, y0Px);
    ctx.moveTo(x0Px, padT);
    ctx.lineTo(x0Px, h - padB);
    ctx.stroke();

    // Nernst straight line E = E0 - slope * logQ
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(toX(xMin), toY(eAtMin));
    ctx.lineTo(toX(xMax), toY(eAtMax));
    ctx.stroke();

    // Drop-lines for active operating point (logQ, Ecell)
    const opX = toX(logQ);
    const opY = toY(Ecell);
    ctx.save();
    ctx.strokeStyle = withAlpha(statusCol, 0.7);
    ctx.setLineDash([4, 3]);
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(opX, y0Px);
    ctx.lineTo(opX, opY);
    ctx.lineTo(x0Px, opY);
    ctx.stroke();
    ctx.restore();

    // Standard state dot (0, E0)
    drawDot(ctx, x0Px, toY(E0), 4, pal.surface, pal.ink, 1.8);

    // Equilibrium intercept (log10 Kc, 0) if inside domain
    if (logKc <= xMax) {
      const kcX = toX(logKc);
      drawDot(ctx, kcX, y0Px, 5, pal.surface, pal.ink, 2);
      ctx.fillStyle = pal.ink;
      ctx.font = `700 9.5px ${FONT_MONO}`;
      ctx.textAlign = kcX > w - padR - 58 ? 'right' : 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText(`log₁₀K_c=${logKc.toFixed(1)}`, kcX, y0Px - 8);
    }

    // Active operating point dot
    drawDot(ctx, opX, opY, 5.5, statusCol, pal.surface, 1.8);

    // Subtle zone labels
    ctx.font = `600 9px ${FONT_MONO}`;
    ctx.fillStyle = withAlpha(pal.success, 0.85);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('SPONTANEOUS (E > 0, ΔG < 0)', padL + 8, padT + 6);

    ctx.fillStyle = withAlpha(pal.danger, 0.85);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText('NON-SPONTANEOUS (E < 0, ΔG > 0)', w - padR - 8, h - padB - 5);

    ctx.restore();

    // Plot border
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(padL, padT, plotW, plotH);

    // Axis ticks & labels
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `500 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${yMax.toFixed(1)}V`, padL - 6, padT + 4);
    ctx.fillText('0V', padL - 6, y0Px);
    ctx.fillText(`${yMin.toFixed(1)}V`, padL - 6, h - padB - 2);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    const xTicks = [-8, 0, 12];
    if (xMax > 18) xTicks.push(Math.round(xMax));
    for (const xt of xTicks) {
      if (xt >= xMin && xt <= xMax) {
        ctx.fillText(String(xt), toX(xt), h - padB + 6);
      }
    }
    ctx.fillStyle = pal.inkSecondary;
    ctx.fillText('log₁₀ Q →', padL + plotW / 2, h - 14);

    // Header pills
    drawPillTag(ctx, 12, 8, `Slope = −${(slope * 1000).toFixed(1)} mV/dec · T = ${T} K`, pal, 'left');
    const rightTag =
      logKc > xMax
        ? `log₁₀K_c = ${logKc.toFixed(1)} →`
        : isEq
          ? 'AT EQUILIBRIUM (Q = K_c)'
          : isSpont
            ? 'SPONTANEOUS (Q < K_c)'
            : 'NON-SPONTANEOUS (Q > K_c)';
    drawPillTag(ctx, w - 12, 8, rightTag, pal, 'right', statusCol);

    // KPIs
    kpis.set(
      'Ecell',
      `${Ecell >= 0 ? '+' : ''}${Ecell.toFixed(3)} V`,
      isEq ? 'Equilibrium (E = 0)' : isSpont ? 'Spontaneous forward' : 'Non-spontaneous (reverse)',
      isEq ? undefined : isSpont ? 'success' : 'danger'
    );
    kpis.set('dG', `${dGkJ >= 0 ? '+' : ''}${dGkJ.toFixed(1)} kJ/mol`, `ΔG° = ${dG0kJ.toFixed(1)} kJ/mol`);
    kpis.set('logKc', logKc.toFixed(2), `K_c = 10^(${logKc.toFixed(1)})`);
    kpis.set('slope', `−${(slope * 1000).toFixed(1)} mV`, `2.303RT / (nF) · n=${n}`);
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults, { preset: 'daniell' });
      seg.setActive(state.preset);
      sliders.E0.setValue(state.E0);
      sliders.n.setValue(state.n);
      sliders.logQ.setValue(state.logQ);
      sliders.T.setValue(state.T);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 25: math-quadratic — Quadratic Parabola & Location of Roots Lab
// ============================================================================
function initQuadraticLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { a: 1.0, b: -4.0, c: 3.0, k: 0.0 };
  const state = { ...defaults, preset: 'gt', prevASign: 1 };

  const seg = buildSegmented(
    controlsEl,
    [
      { label: 'Both > k', value: 'gt' },
      { label: 'k Between', value: 'between' },
      { label: 'Both < k', value: 'lt' },
      { label: 'Complex (D<0)', value: 'complex' },
    ],
    state.preset,
    (v) => {
      state.preset = v;
      if (v === 'gt') {
        Object.assign(state, { a: 1.0, b: -4.0, c: 3.0, k: 0.0 });
      } else if (v === 'between') {
        Object.assign(state, { a: 1.0, b: -2.0, c: -3.0, k: 1.0 });
      } else if (v === 'lt') {
        Object.assign(state, { a: 1.0, b: 5.0, c: 4.0, k: 0.5 });
      } else {
        Object.assign(state, { a: 1.0, b: -2.0, c: 4.0, k: 1.0 });
      }
      state.prevASign = state.a >= 0 ? 1 : -1;
      sliders.a.setValue(state.a);
      sliders.b.setValue(state.b);
      sliders.c.setValue(state.c);
      sliders.k.setValue(state.k);
      draw();
    }
  );

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'a', label: 'Leading Coeff a (≠0)', min: -3, max: 3, step: 0.5, value: state.a, format: (v) => `${v >= 0 ? '+' : ''}${v.toFixed(1)}` },
      { key: 'b', label: 'Linear Coeff b', min: -8, max: 8, step: 0.5, value: state.b, format: (v) => `${v >= 0 ? '+' : ''}${v.toFixed(1)}` },
      { key: 'c', label: 'Constant c', min: -8, max: 8, step: 0.5, value: state.c, format: (v) => `${v >= 0 ? '+' : ''}${v.toFixed(1)}` },
      { key: 'k', label: 'Reference x = k', min: -4, max: 4, step: 0.25, value: state.k, format: (v) => v.toFixed(2) },
    ],
    (key, val) => {
      if (key === 'a') {
        if (Math.abs(val) < 0.25) {
          // Skip strictly across 0 so quadratic stays degree 2
          const snapped = state.prevASign > 0 ? -0.5 : 0.5;
          state.a = snapped;
          state.prevASign = snapped > 0 ? 1 : -1;
          sliders.a.setValue(snapped);
        } else {
          state.a = val;
          state.prevASign = val > 0 ? 1 : -1;
        }
      } else {
        state[key] = val;
      }
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'status', label: 'Location of Roots' },
    { key: 'roots', label: 'Roots α, β' },
    { key: 'vertex', label: 'Vertex (−b/2a, −D/4a)' },
    { key: 'cond', label: 'Discriminant & a·f(k)' },
  ]);

  function formatPoly(a, b, c) {
    const aStr = a === 1 ? 'x²' : a === -1 ? '−x²' : `${a.toFixed(1)}x²`;
    const bStr = b === 0 ? '' : b > 0 ? ` + ${b.toFixed(1)}x` : ` − ${Math.abs(b).toFixed(1)}x`;
    const cStr = c === 0 ? '' : c > 0 ? ` + ${c.toFixed(1)}` : ` − ${Math.abs(c).toFixed(1)}`;
    return `f(x) = ${aStr}${bStr}${cStr}`;
  }

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 260);
    clearCanvas(ctx, w, h, pal);

    const { a, b, c, k } = state;
    const f = (x) => a * x * x + b * x + c;
    const D = b * b - 4 * a * c;
    const xv = -b / (2 * a);
    const yv = -D / (4 * a);
    const fk = f(k);
    const afk = a * fk;

    let statusText;
    let statusShort;
    let statusTone;
    let rootsStr;
    let realRoots = [];

    if (D < -1e-9) {
      statusText = 'Complex roots (No real x-intercept)';
      statusShort = 'Complex roots';
      statusTone = 'danger';
      const imag = Math.sqrt(-D) / (2 * Math.abs(a));
      rootsStr = `${xv.toFixed(2)} ± ${imag.toFixed(2)}i`;
    } else {
      const sqrtD = Math.sqrt(Math.max(0, D));
      const r1 = (-b - sqrtD) / (2 * a);
      const r2 = (-b + sqrtD) / (2 * a);
      const alpha = Math.min(r1, r2);
      const beta = Math.max(r1, r2);
      realRoots = [alpha, beta];
      rootsStr = Math.abs(beta - alpha) < 1e-6 ? `α = β = ${alpha.toFixed(2)}` : `${alpha.toFixed(2)}, ${beta.toFixed(2)}`;

      if (Math.abs(fk) < 1e-6) {
        statusShort = Math.abs(beta - alpha) < 1e-6 ? 'Equal roots = k' : Math.abs(k - alpha) < 1e-6 ? 'k = α (Root)' : 'k = β (Root)';
        statusText = `f(k) = 0 · k coincides with a root`;
        statusTone = undefined;
      } else if (afk < 0) {
        statusShort = 'k lies between roots';
        statusText = 'α < k < β  (a·f(k) < 0)';
        statusTone = 'success';
      } else if (xv > k) {
        statusShort = 'Both > k';
        statusText = 'D ≥ 0, a·f(k) > 0, −b/2a > k';
        statusTone = 'success';
      } else {
        statusShort = 'Both < k';
        statusText = 'D ≥ 0, a·f(k) > 0, −b/2a < k';
        statusTone = 'success';
      }
    }

    const padL = 44;
    const padR = 18;
    const padT = 34;
    const padB = 30;
    const plotW = Math.max(120, w - padL - padR);
    const plotH = h - padT - padB;

    // Smart window keeping origin, k, vertex, and roots comfortably framed
    const keyXs = [-6, 6, k, Math.max(-10, Math.min(10, xv)), ...realRoots.filter((r) => Math.abs(r) <= 10)];
    const xSpanHalf = Math.max(6.5, Math.ceil(Math.max(...keyXs.map((v) => Math.abs(v))) + 1));
    const xMin = -xSpanHalf;
    const xMax = xSpanHalf;

    const ySpanHalf = Math.max(8, Math.min(28, Math.ceil(Math.max(Math.abs(yv), Math.abs(fk), Math.abs(c)) * 1.25)));
    const yMin = -ySpanHalf;
    const yMax = ySpanHalf;

    const toX = (x) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
    const toY = (y) => h - padB - ((y - yMin) / (yMax - yMin)) * plotH;

    const x0 = toX(0);
    const y0 = toY(0);

    ctx.save();
    ctx.beginPath();
    ctx.rect(padL, padT, plotW, plotH);
    ctx.clip();

    // Subtle coordinate grid
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    const gxStep = xSpanHalf > 8 ? 2 : 1;
    for (let gx = Math.ceil(xMin / gxStep) * gxStep; gx <= xMax; gx += gxStep) {
      const px = toX(gx);
      ctx.beginPath();
      ctx.moveTo(px, padT);
      ctx.lineTo(px, h - padB);
      ctx.stroke();
    }
    const gyStep = ySpanHalf > 14 ? 5 : ySpanHalf > 9 ? 4 : 2;
    for (let gy = Math.ceil(yMin / gyStep) * gyStep; gy <= yMax; gy += gyStep) {
      const py = toY(gy);
      ctx.beginPath();
      ctx.moveTo(padL, py);
      ctx.lineTo(w - padR, py);
      ctx.stroke();
    }

    // Main X & Y Axes
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(padL, y0);
    ctx.lineTo(w - padR, y0);
    ctx.moveTo(x0, padT);
    ctx.lineTo(x0, h - padB);
    ctx.stroke();

    // Axis of symmetry x = -b/2a (faint dotted)
    const vxPx = toX(xv);
    ctx.save();
    ctx.strokeStyle = withAlpha(pal.inkMuted, 0.5);
    ctx.setLineDash([2, 3]);
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(vxPx, padT);
    ctx.lineTo(vxPx, h - padB);
    ctx.stroke();
    ctx.restore();

    // Vertical reference line x = k
    const kxPx = toX(k);
    const kCol = D < 0 ? pal.danger : afk < 0 ? pal.success : pal.inkSecondary;
    ctx.save();
    ctx.strokeStyle = kCol;
    ctx.setLineDash([5, 3]);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(kxPx, padT);
    ctx.lineTo(kxPx, h - padB);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = kCol;
    ctx.font = `700 9.5px ${FONT_MONO}`;
    ctx.textAlign = kxPx > w - padR - 45 ? 'right' : 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(`x=k (${k.toFixed(2)})`, kxPx + (kxPx > w - padR - 45 ? -4 : 4), padT + 5);

    // Parabola curve f(x)
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    const samples = 220;
    let started = false;
    for (let i = 0; i <= samples; i++) {
      const x = xMin + (i / samples) * (xMax - xMin);
      const y = f(x);
      if (y < yMin - ySpanHalf || y > yMax + ySpanHalf) {
        started = false;
        continue;
      }
      const px = toX(x);
      const py = toY(y);
      if (!started) {
        ctx.moveTo(px, py);
        started = true;
      } else {
        ctx.lineTo(px, py);
      }
    }
    ctx.stroke();

    // Point (k, f(k)) on parabola
    const fkPy = toY(fk);
    if (fk >= yMin && fk <= yMax) {
      drawDot(ctx, kxPx, fkPy, 4.5, kCol, pal.surface, 1.5);
    }

    // Vertex dot V
    const vyPx = toY(yv);
    if (yv >= yMin && yv <= yMax && xv >= xMin && xv <= xMax) {
      drawDot(ctx, vxPx, vyPx, 4.5, pal.ink, pal.surface, 1.5);
      ctx.fillStyle = pal.inkSecondary;
      ctx.font = `600 9px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = a > 0 ? 'top' : 'bottom';
      ctx.fillText(`V(${xv.toFixed(1)}, ${yv.toFixed(1)})`, vxPx, a > 0 ? vyPx + 7 : vyPx - 7);
    }

    // Real roots α, β on x-axis
    if (realRoots.length === 2) {
      const [alpha, beta] = realRoots;
      const drawRoot = (val, lbl) => {
        if (val < xMin || val > xMax) return;
        const rx = toX(val);
        drawDot(ctx, rx, y0, 5, pal.success, pal.surface, 1.6);
        ctx.fillStyle = pal.success;
        ctx.font = `700 10px ${FONT_MONO}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(lbl, rx, y0 - 7);
      };
      if (Math.abs(beta - alpha) < 1e-6) {
        drawRoot(alpha, 'α=β');
      } else {
        drawRoot(alpha, 'α');
        drawRoot(beta, 'β');
      }
    }

    ctx.restore();

    // Border & ticks
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(padL, padT, plotW, plotH);

    ctx.fillStyle = pal.inkMuted;
    ctx.font = `500 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(yMax), padL - 6, padT + 4);
    ctx.fillText('0', padL - 6, y0);
    ctx.fillText(String(yMin), padL - 6, h - padB - 2);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(String(xMin), padL + 4, h - padB + 5);
    ctx.fillText('0', x0, h - padB + 5);
    ctx.fillText(String(xMax), w - padR - 4, h - padB + 5);

    // Header pills
    drawPillTag(ctx, 12, 8, formatPoly(a, b, c), pal, 'left');
    drawPillTag(
      ctx,
      w - 12,
      8,
      statusShort,
      pal,
      'right',
      statusTone === 'success' ? pal.success : statusTone === 'danger' ? pal.danger : null
    );

    // KPIs
    kpis.set('status', statusShort, statusText, statusTone);
    kpis.set('roots', rootsStr, D > 0 ? 'Real & Distinct' : D === 0 ? 'Real & Equal' : 'Complex Conjugates');
    kpis.set('vertex', `(${xv.toFixed(2)}, ${yv.toFixed(2)})`, a > 0 ? 'a > 0 · Opens Upward' : 'a < 0 · Opens Downward');
    kpis.set('cond', `D=${D.toFixed(1)} · af=${afk.toFixed(1)}`, `f(k) = ${fk.toFixed(2)}`);
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults, { preset: 'gt', prevASign: 1 });
      seg.setActive(state.preset);
      sliders.a.setValue(state.a);
      sliders.b.setValue(state.b);
      sliders.c.setValue(state.c);
      sliders.k.setValue(state.k);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 26: math-aod — Maxima, Minima, Tangent & Normal Analyzer
// ============================================================================
function initAodLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const PRESETS = {
    cubic: {
      label: 'x³ − 3x',
      f: (x) => x * x * x - 3 * x,
      df: (x) => 3 * x * x - 3,
      d2f: (x) => 6 * x,
      xRange: [-2.6, 2.6],
      yRange: [-4.5, 4.5],
      crits: [
        { x: -1, type: 'MAX' },
        { x: 1, type: 'MIN' },
        { x: 0, type: 'INF' },
      ],
      snapX: -1.0,
    },
    quartic: {
      label: 'x⁴ − 4x²',
      f: (x) => x * x * x * x - 4 * x * x,
      df: (x) => 4 * x * x * x - 8 * x,
      d2f: (x) => 12 * x * x - 8,
      xRange: [-2.6, 2.6],
      yRange: [-5.5, 5.5],
      crits: [
        { x: -Math.SQRT2, type: 'MIN' },
        { x: 0, type: 'MAX' },
        { x: Math.SQRT2, type: 'MIN' },
        { x: -Math.sqrt(2 / 3), type: 'INF' },
        { x: Math.sqrt(2 / 3), type: 'INF' },
      ],
      snapX: 1.4,
    },
    trig: {
      label: 'sin x + cos x',
      f: (x) => Math.sin(x) + Math.cos(x),
      df: (x) => Math.cos(x) - Math.sin(x),
      d2f: (x) => -Math.sin(x) - Math.cos(x),
      xRange: [-3.2, 3.2],
      yRange: [-2.4, 2.4],
      crits: [
        { x: Math.PI / 4, type: 'MAX' },
        { x: (-3 * Math.PI) / 4, type: 'MIN' },
        { x: -Math.PI / 4, type: 'INF' },
        { x: (3 * Math.PI) / 4, type: 'INF' },
      ],
      snapX: 0.8,
    },
    rational: {
      label: 'x / (x² + 1)',
      f: (x) => x / (x * x + 1),
      df: (x) => (1 - x * x) / Math.pow(x * x + 1, 2),
      d2f: (x) => (2 * x * (x * x - 3)) / Math.pow(x * x + 1, 3),
      xRange: [-3.4, 3.4],
      yRange: [-1.25, 1.25],
      crits: [
        { x: 1, type: 'MAX' },
        { x: -1, type: 'MIN' },
        { x: 0, type: 'INF' },
        { x: Math.sqrt(3), type: 'INF' },
        { x: -Math.sqrt(3), type: 'INF' },
      ],
      snapX: 1.0,
    },
  };

  const defaults = { preset: 'cubic', x0: 0.55 };
  const state = { ...defaults };

  const snapBtn = createEl('button', 'clab-action-btn', 'Snap to Extrema');
  snapBtn.type = 'button';

  const seg = buildSegmented(
    controlsEl,
    Object.entries(PRESETS).map(([k, p]) => ({ label: p.label, value: k })),
    state.preset,
    (v) => {
      state.preset = v;
      draw();
    },
    [snapBtn]
  );

  snapBtn.addEventListener('click', () => {
    const p = PRESETS[state.preset];
    state.x0 = p.snapX;
    sliders.x0.setValue(state.x0);
    draw();
  });

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'x0', label: 'Evaluation Point x₀', min: -2.5, max: 2.5, step: 0.05, value: state.x0, format: (v) => `x₀ = ${v.toFixed(2)}` },
    ],
    (key, val) => {
      state[key] = val;
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'fx', label: 'Value f(x₀)' },
    { key: 'dfx', label: "Slope f'(x₀)" },
    { key: 'd2fx', label: "Curvature f''(x₀)" },
    { key: 'tanNorm', label: 'Tangent & Normal' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 260);
    clearCanvas(ctx, w, h, pal);

    const p = PRESETS[state.preset];
    const x0 = state.x0;
    const y0Val = p.f(x0);
    const mT = p.df(x0);
    const curv = p.d2f(x0);

    const [xMin, xMax] = p.xRange;
    const [yMin, yMax] = p.yRange;

    const padL = 44;
    const padR = 18;
    const padT = 34;
    const padB = 30;
    const plotW = Math.max(120, w - padL - padR);
    const plotH = h - padT - padB;

    const toX = (x) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
    const toY = (y) => h - padB - ((y - yMin) / (yMax - yMin)) * plotH;

    const ox = toX(0);
    const oy = toY(0);

    ctx.save();
    ctx.beginPath();
    ctx.rect(padL, padT, plotW, plotH);
    ctx.clip();

    // Subtle grid
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    for (let gx = Math.ceil(xMin); gx <= Math.floor(xMax); gx++) {
      const px = toX(gx);
      ctx.beginPath();
      ctx.moveTo(px, padT);
      ctx.lineTo(px, h - padB);
      ctx.stroke();
    }
    const yStep = yMax > 3 ? 2 : yMax > 1.5 ? 1 : 0.5;
    for (let gy = Math.ceil(yMin / yStep) * yStep; gy <= yMax; gy += yStep) {
      const py = toY(gy);
      ctx.beginPath();
      ctx.moveTo(padL, py);
      ctx.lineTo(w - padR, py);
      ctx.stroke();
    }

    // Coordinate Axes
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(padL, oy);
    ctx.lineTo(w - padR, oy);
    ctx.moveTo(ox, padT);
    ctx.lineTo(ox, h - padB);
    ctx.stroke();

    // Plot f'(x) dashed curve
    const samples = 220;
    ctx.save();
    ctx.strokeStyle = withAlpha(pal.inkMuted, 0.72);
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    let dStarted = false;
    for (let i = 0; i <= samples; i++) {
      const x = xMin + (i / samples) * (xMax - xMin);
      const y = p.df(x);
      if (!Number.isFinite(y) || y < yMin * 2.5 || y > yMax * 2.5) {
        dStarted = false;
        continue;
      }
      const px = toX(x);
      const py = toY(y);
      if (!dStarted) {
        ctx.moveTo(px, py);
        dStarted = true;
      } else {
        ctx.lineTo(px, py);
      }
    }
    ctx.stroke();
    ctx.restore();

    // Plot f(x) solid curve
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    let fStarted = false;
    for (let i = 0; i <= samples; i++) {
      const x = xMin + (i / samples) * (xMax - xMin);
      const y = p.f(x);
      if (!Number.isFinite(y) || y < yMin * 2.5 || y > yMax * 2.5) {
        fStarted = false;
        continue;
      }
      const px = toX(x);
      const py = toY(y);
      if (!fStarted) {
        ctx.moveTo(px, py);
        fStarted = true;
      } else {
        ctx.lineTo(px, py);
      }
    }
    ctx.stroke();

    // Highlight critical points (MAX, MIN, INF)
    for (const c of p.crits) {
      if (c.x < xMin || c.x > xMax) continue;
      const cyVal = p.f(c.x);
      const cxPx = toX(c.x);
      const cyPx = toY(cyVal);
      if (c.type === 'MAX') {
        drawDot(ctx, cxPx, cyPx, 4.5, pal.success, pal.surface, 1.5);
        ctx.fillStyle = pal.success;
        ctx.font = `700 8.5px ${FONT_MONO}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText('MAX', cxPx, cyPx - 7);
      } else if (c.type === 'MIN') {
        drawDot(ctx, cxPx, cyPx, 4.5, pal.danger, pal.surface, 1.5);
        ctx.fillStyle = pal.danger;
        ctx.font = `700 8.5px ${FONT_MONO}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText('MIN', cxPx, cyPx + 7);
      } else {
        drawDot(ctx, cxPx, cyPx, 3.8, pal.surface, pal.inkSecondary, 1.6);
        ctx.fillStyle = pal.inkSecondary;
        ctx.font = `600 8px ${FONT_MONO}`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'bottom';
        ctx.fillText('INF', cxPx + 5, cyPx - 4);
      }
    }

    // Live Tangent Line at (x0, y0Val)
    const spanT = (xMax - xMin) * 0.42;
    const tX1 = x0 - spanT;
    const tY1 = y0Val + mT * (tX1 - x0);
    const tX2 = x0 + spanT;
    const tY2 = y0Val + mT * (tX2 - x0);
    ctx.strokeStyle = pal.success;
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(toX(tX1), toY(tY1));
    ctx.lineTo(toX(tX2), toY(tY2));
    ctx.stroke();

    // Live Normal Line at (x0, y0Val) — guards vertical normal when f'(x0) ≈ 0
    ctx.save();
    ctx.strokeStyle = pal.danger;
    ctx.setLineDash([4, 3]);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    if (Math.abs(mT) < 0.02) {
      ctx.moveTo(toX(x0), padT);
      ctx.lineTo(toX(x0), h - padB);
    } else {
      const mN = -1 / mT;
      const dxN = Math.min((xMax - xMin) * 0.35, Math.abs((yMax - yMin) / mN) * 0.55);
      const nX1 = x0 - dxN;
      const nY1 = y0Val + mN * (nX1 - x0);
      const nX2 = x0 + dxN;
      const nY2 = y0Val + mN * (nX2 - x0);
      ctx.moveTo(toX(nX1), toY(nY1));
      ctx.lineTo(toX(nX2), toY(nY2));
    }
    ctx.stroke();
    ctx.restore();

    // Vertical drop-line linking (x0, f(x0)) and (x0, f'(x0))
    const px0 = toX(x0);
    const py0 = toY(y0Val);
    const pyd0 = toY(mT);
    ctx.save();
    ctx.strokeStyle = withAlpha(pal.ink, 0.32);
    ctx.setLineDash([2, 2]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(px0, py0);
    ctx.lineTo(px0, Math.max(padT, Math.min(h - padB, pyd0)));
    ctx.stroke();
    ctx.restore();

    // Active dots on f(x) and f'(x)
    if (mT >= yMin && mT <= yMax) {
      drawDot(ctx, px0, pyd0, 3.6, pal.surface, pal.inkMuted, 1.6);
    }
    drawDot(ctx, px0, py0, 5.5, pal.ink, pal.surface, 1.8);

    ctx.restore();

    // Border & ticks
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(padL, padT, plotW, plotH);

    ctx.fillStyle = pal.inkMuted;
    ctx.font = `500 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(yMax.toFixed(1), padL - 6, padT + 4);
    ctx.fillText('0', padL - 6, oy);
    ctx.fillText(yMin.toFixed(1), padL - 6, h - padB - 2);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(xMin.toFixed(1), padL + 4, h - padB + 5);
    ctx.fillText('0', ox, h - padB + 5);
    ctx.fillText(xMax.toFixed(1), w - padR - 4, h - padB + 5);

    // Header pills
    drawPillTag(ctx, 12, 8, `f(x) = ${p.label}  ·  — f(x)   -- f′(x)`, pal, 'left');
    drawPillTag(ctx, w - 12, 8, `— Tangent   -- Normal`, pal, 'right');

    // Classifications
    const isStat = Math.abs(mT) < 0.08;
    const isInfl = Math.abs(curv) < 0.08;
    const monoText = isStat
      ? curv < -0.08
        ? 'Stationary · Local MAX'
        : curv > 0.08
          ? 'Stationary · Local MIN'
          : 'Stationary Inflection'
      : mT > 0
        ? 'Strictly Increasing (↑)'
        : 'Strictly Decreasing (↓)';
    const concText = isInfl ? 'Inflection Point (f″≈0)' : curv > 0 ? 'Concave Up (∪)' : 'Concave Down (∩)';
    const mNStr = Math.abs(mT) < 0.02 ? '∞ (Vertical)' : (-1 / mT).toFixed(2);

    kpis.set('fx', y0Val.toFixed(3), `Point (${x0.toFixed(2)}, ${y0Val.toFixed(2)})`);
    kpis.set('dfx', `${mT >= 0 ? '+' : ''}${mT.toFixed(2)}`, monoText, isStat ? 'success' : undefined);
    kpis.set('d2fx', `${curv >= 0 ? '+' : ''}${curv.toFixed(2)}`, concText);
    kpis.set('tanNorm', `m_T=${mT.toFixed(2)}`, `Normal m_N = ${mNStr}`);
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults);
      seg.setActive(state.preset);
      sliders.x0.setValue(state.x0);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 27: phy-experimental — Vernier Calipers & Screw Gauge Simulator
// ============================================================================
function initExperimentalLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { mode: 'vernier', size: 12.4, ze: 0.1 };
  const state = { ...defaults };

  const seg = buildSegmented(
    controlsEl,
    [
      { label: 'Vernier Calipers (LC 0.1 mm)', value: 'vernier' },
      { label: 'Screw Gauge (LC 0.01 mm)', value: 'screw' },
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
      {
        key: 'size',
        label: 'Object Size (True)',
        min: 0,
        max: 25,
        step: 0.01,
        value: state.size,
        format: (v) => `${v.toFixed(2)} mm`,
      },
      {
        key: 'ze',
        label: 'Zero Error',
        min: -0.5,
        max: 0.5,
        step: 0.01,
        value: state.ze,
        format: (v) => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)} mm`,
      },
    ],
    (key, val) => {
      state[key] = val;
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'msr', label: 'Main Scale (MSR)' },
    { key: 'vsr', label: 'Vernier / Circular' },
    { key: 'obs', label: 'Observed Reading' },
    { key: 'corr', label: 'Corrected (Obs − ZE)' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 264);
    clearCanvas(ctx, w, h, pal);

    const { mode, size, ze } = state;

    if (mode === 'vernier') {
      // Standard Vernier: 1 MSD = 1 mm, 10 VSD = 9 MSD -> LC = 0.1 mm
      const lc = 0.1;
      const obsRaw = size + ze;
      const obsQ = Math.round(obsRaw / lc) * lc;
      let msr = Math.floor(obsQ + 1e-9);
      let vsr = Math.round((obsQ - msr) / lc);
      if (vsr >= 10) {
        msr += 1;
        vsr = 0;
      } else if (vsr < 0) {
        msr -= 1;
        vsr += 10;
      }
      const obsRead = msr + vsr * lc;
      const corrected = obsRead - ze;

      // Top schematic: Jaws clamping object
      const jawTop = 34;
      const jawBaseY = 74;
      const jawBarH = 14;
      const fixedX = 36;
      const maxGapPx = Math.min(180, w * 0.34);
      const gapPx = (Math.max(0, Math.min(25, size)) / 25) * maxGapPx;
      const slideX = fixedX + gapPx;

      // Caliper beam
      ctx.fillStyle = pal.surface;
      ctx.strokeStyle = pal.borderStrong;
      ctx.lineWidth = 1.2;
      ctx.fillRect(fixedX - 8, jawTop, Math.max(200, w - fixedX - 18), jawBarH);
      ctx.strokeRect(fixedX - 8, jawTop, Math.max(200, w - fixedX - 18), jawBarH);

      // Fixed jaw
      ctx.fillStyle = withAlpha(pal.ink, 0.12);
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(fixedX - 14, jawTop);
      ctx.lineTo(fixedX, jawTop);
      ctx.lineTo(fixedX, jawBaseY);
      ctx.lineTo(fixedX - 10, jawBaseY - 8);
      ctx.lineTo(fixedX - 14, jawBaseY - 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Sliding jaw
      ctx.beginPath();
      ctx.moveTo(slideX, jawTop);
      ctx.lineTo(slideX + 14, jawTop);
      ctx.lineTo(slideX + 14, jawBaseY - 14);
      ctx.lineTo(slideX + 10, jawBaseY - 8);
      ctx.lineTo(slideX, jawBaseY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Clamped object between jaws
      if (gapPx > 2) {
        ctx.fillStyle = withAlpha(pal.ink, 0.22);
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 1.2;
        ctx.fillRect(fixedX + 1, jawTop + jawBarH + 5, gapPx - 2, 16);
        ctx.strokeRect(fixedX + 1, jawTop + jawBarH + 5, gapPx - 2, 16);
      }
      ctx.fillStyle = pal.inkSecondary;
      ctx.font = `600 9.5px ${FONT_MONO}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(`Object = ${size.toFixed(2)} mm`, slideX + 24, jawTop + jawBarH + 13);

      // Magnified Scale Inspection Window
      const boxX = 16;
      const boxY = 92;
      const boxW = w - 32;
      const boxH = h - boxY - 14;

      ctx.fillStyle = pal.surface;
      ctx.strokeStyle = pal.borderStrong;
      ctx.lineWidth = 1.3;
      ctx.fillRect(boxX, boxY, boxW, boxH);
      ctx.strokeRect(boxX, boxY, boxW, boxH);

      ctx.save();
      ctx.beginPath();
      ctx.rect(boxX + 1, boxY + 1, boxW - 2, boxH - 2);
      ctx.clip();

      // Scale coordinate mapping: 1 mm = pxPerMm, centered around obsRead + 4.5 mm
      const spanMm = 15;
      const pxPerMm = boxW / spanMm;
      const viewCenterMm = obsRead + 4.5;
      const mmToX = (mm) => boxX + boxW / 2 + (mm - viewCenterMm) * pxPerMm;

      const splitY = boxY + Math.round(boxH * 0.52);

      // Main scale bar (upper half of window)
      ctx.fillStyle = withAlpha(pal.surfaceSubtle, 0.7);
      ctx.fillRect(boxX, boxY, boxW, splitY - boxY);
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(boxX, splitY);
      ctx.lineTo(boxX + boxW, splitY);
      ctx.stroke();

      const mmStart = Math.floor(viewCenterMm - spanMm / 2) - 1;
      const mmEnd = Math.ceil(viewCenterMm + spanMm / 2) + 1;
      const coincMainMm = msr + vsr; // Exact main-scale mm tick matching VSR!

      for (let m = mmStart; m <= mmEnd; m++) {
        if (m < -2 || m > 35) continue;
        const x = mmToX(m);
        const isTen = m % 10 === 0;
        const isFive = m % 5 === 0;
        const tickH = isTen ? 26 : isFive ? 20 : 13;
        const isCoinc = m === coincMainMm;

        ctx.strokeStyle = isCoinc ? pal.success : pal.ink;
        ctx.lineWidth = isCoinc ? 2.4 : isTen ? 1.6 : 1.1;
        ctx.beginPath();
        ctx.moveTo(x, splitY);
        ctx.lineTo(x, splitY - tickH);
        ctx.stroke();

        if (isFive || isCoinc) {
          ctx.fillStyle = isCoinc ? pal.success : pal.inkSecondary;
          ctx.font = `${isCoinc ? '700' : '600'} 9.5px ${FONT_MONO}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          ctx.fillText(String(m), x, splitY - tickH - 3);
        }
      }

      // Vernier Scale slider block (lower half of window)
      const v0X = mmToX(obsRead);
      const v10X = mmToX(obsRead + 9.0);
      ctx.fillStyle = withAlpha(pal.ink, pal.isDark ? 0.14 : 0.06);
      ctx.strokeStyle = pal.borderStrong;
      ctx.lineWidth = 1.2;
      ctx.fillRect(v0X - 10, splitY + 1, v10X - v0X + 20, boxY + boxH - splitY - 12);
      ctx.strokeRect(v0X - 10, splitY + 1, v10X - v0X + 20, boxY + boxH - splitY - 12);

      // Vernier 10 divisions (each 0.9 mm)
      for (let k = 0; k <= 10; k++) {
        const vx = mmToX(obsRead + k * 0.9);
        const isCoinc = k === vsr;
        const isZero = k === 0;
        const tickH = k % 5 === 0 ? 22 : 14;

        ctx.strokeStyle = isCoinc ? pal.success : isZero ? pal.danger : pal.ink;
        ctx.lineWidth = isCoinc ? 2.5 : isZero ? 1.9 : 1.1;
        ctx.beginPath();
        ctx.moveTo(vx, splitY);
        ctx.lineTo(vx, splitY + tickH);
        ctx.stroke();

        if (k % 2 === 0 || isCoinc || k === 5) {
          ctx.fillStyle = isCoinc ? pal.success : isZero ? pal.danger : pal.inkSecondary;
          ctx.font = `${isCoinc || isZero ? '700' : '500'} 9px ${FONT_MONO}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'top';
          ctx.fillText(String(k), vx, splitY + tickH + 3);
        }
      }

      // Highlight laser line at coinciding division
      const coincX = mmToX(obsRead + vsr * 0.9);
      ctx.save();
      ctx.strokeStyle = pal.success;
      ctx.setLineDash([3, 2]);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(coincX, boxY + 6);
      ctx.lineTo(coincX, boxY + boxH - 6);
      ctx.stroke();
      ctx.restore();

      // Label MSR & Coinciding division inside zoom box
      ctx.fillStyle = pal.inkMuted;
      ctx.font = `600 9px ${FONT_MONO}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText('MAIN SCALE (mm)', boxX + 8, boxY + 5);
      ctx.textBaseline = 'bottom';
      ctx.fillText('VERNIER SCALE (10 VSD = 9 mm)', boxX + 8, boxY + boxH - 4);

      ctx.fillStyle = pal.success;
      ctx.font = `700 9.5px ${FONT_MONO}`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';
      ctx.fillText(`Coincides: VSR = ${vsr}  (MSD ${coincMainMm})`, boxX + boxW - 8, boxY + 5);

      ctx.restore();

      // Header pills
      drawPillTag(ctx, 12, 8, `Vernier Calipers · LC = 0.10 mm`, pal, 'left');
      drawPillTag(
        ctx,
        w - 12,
        8,
        ze === 0 ? 'No Zero Error' : `Zero Error: ${ze > 0 ? '+' : '−'}${Math.abs(ze).toFixed(2)} mm`,
        pal,
        'right',
        ze === 0 ? pal.success : pal.danger
      );

      // KPIs
      kpis.set('msr', `${msr.toFixed(1)} mm`, 'Main scale left of 0');
      kpis.set('vsr', `${(vsr * lc).toFixed(2)} mm`, `Coinciding div VSR = ${vsr}`);
      kpis.set('obs', `${obsRead.toFixed(2)} mm`, `MSR + VSR × 0.1 mm`);
      kpis.set(
        'corr',
        `${corrected.toFixed(2)} mm`,
        `Obs − (${ze >= 0 ? '+' : '−'}${Math.abs(ze).toFixed(2)})`,
        'success'
      );
    } else {
      // Screw Gauge: Pitch = 0.5 mm, 50 Circular Divisions -> LC = 0.01 mm
      const pitch = 0.5;
      const nDiv = 50;
      const lc = 0.01;
      const obsRaw = size + ze;
      const obsQ = Math.round(obsRaw / lc) * lc;
      let nPitch = Math.floor((obsQ + 1e-9) / pitch);
      let msr = nPitch * pitch;
      let csr = Math.round((obsQ - msr) / lc);
      if (csr >= nDiv) {
        msr += pitch;
        csr -= nDiv;
      } else if (csr < 0) {
        msr -= pitch;
        csr += nDiv;
      }
      const obsRead = msr + csr * lc;
      const corrected = obsRead - ze;

      // Left Schematic: Anvil + Spindle + Clamped Wire/Object
      const midY = Math.round(h * 0.54);
      const anvilX = 28;
      const maxSpindleGap = Math.min(72, w * 0.15);
      const gapPx = (Math.max(0, Math.min(25, size)) / 25) * maxSpindleGap;
      const spindleTipX = anvilX + 10 + gapPx;
      const sleeveStartX = Math.max(spindleTipX + 26, Math.round(w * 0.25));

      // U-frame arc
      ctx.strokeStyle = pal.borderStrong;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(anvilX, midY);
      ctx.lineTo(anvilX, midY + 52);
      ctx.quadraticCurveTo((anvilX + sleeveStartX) / 2, midY + 86, sleeveStartX, midY + 52);
      ctx.lineTo(sleeveStartX, midY);
      ctx.stroke();

      // Anvil
      ctx.fillStyle = pal.ink;
      ctx.fillRect(anvilX, midY - 7, 10, 14);
      // Spindle rod
      ctx.fillStyle = withAlpha(pal.ink, 0.22);
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 1.3;
      ctx.fillRect(spindleTipX, midY - 6, sleeveStartX - spindleTipX, 12);
      ctx.strokeRect(spindleTipX, midY - 6, sleeveStartX - spindleTipX, 12);

      // Object between anvil & spindle
      if (gapPx > 2) {
        ctx.fillStyle = withAlpha(pal.success, 0.24);
        ctx.strokeStyle = pal.success;
        ctx.lineWidth = 1.3;
        ctx.fillRect(anvilX + 11, midY - 12, gapPx - 2, 24);
        ctx.strokeRect(anvilX + 11, midY - 12, gapPx - 2, 24);
      }

      // Magnified Sleeve + Circular Thimble
      const sleeveW = Math.max(150, Math.round(w * 0.43));
      const sleeveH = 66;
      const thimbleW = Math.max(82, w - sleeveStartX - sleeveW - 22);
      const thimbleH = 112;

      // Sleeve body
      ctx.fillStyle = pal.surface;
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 1.5;
      ctx.fillRect(sleeveStartX, midY - sleeveH / 2, sleeveW, sleeveH);
      ctx.strokeRect(sleeveStartX, midY - sleeveH / 2, sleeveW, sleeveH);

      // Horizontal datum reference line
      ctx.strokeStyle = pal.danger;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(sleeveStartX + 4, midY);
      ctx.lineTo(sleeveStartX + sleeveW + 24, midY);
      ctx.stroke();

      // Sleeve pitch markings (zoom window showing ~10 mm span ending at thimble edge)
      const thimbleBevelX = sleeveStartX + sleeveW - 12;
      const spanMm = 9.0;
      const pxPerMm = (sleeveW - 22) / spanMm;
      const mmToX = (mm) => thimbleBevelX - (obsRead - mm) * pxPerMm;

      ctx.save();
      ctx.beginPath();
      ctx.rect(sleeveStartX + 2, midY - sleeveH / 2 + 2, sleeveW - 14, sleeveH - 4);
      ctx.clip();

      const mmMin = Math.floor(obsRead - spanMm - 1);
      const mmMax = Math.ceil(obsRead + 0.5);
      for (let halfIdx = mmMin * 2; halfIdx <= mmMax * 2; halfIdx++) {
        const mm = halfIdx * 0.5;
        if (mm < -1 || mm > 28) continue;
        const x = mmToX(mm);
        if (x < sleeveStartX || x > thimbleBevelX + 1) continue;
        const isWhole = halfIdx % 2 === 0;
        const isFive = isWhole && Math.round(mm) % 5 === 0;
        const isActiveMsr = Math.abs(mm - msr) < 1e-6;

        ctx.strokeStyle = isActiveMsr ? pal.success : pal.ink;
        ctx.lineWidth = isActiveMsr ? 2.2 : isFive ? 1.6 : 1.1;
        ctx.beginPath();
        if (isWhole) {
          ctx.moveTo(x, midY);
          ctx.lineTo(x, midY - (isFive ? 18 : 12));
        } else {
          ctx.moveTo(x, midY);
          ctx.lineTo(x, midY + 12);
        }
        ctx.stroke();

        if (isWhole && (isFive || isActiveMsr || Math.round(mm) % 2 === 0)) {
          ctx.fillStyle = isActiveMsr ? pal.success : pal.inkSecondary;
          ctx.font = `${isActiveMsr ? '700' : '500'} 8.5px ${FONT_MONO}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          ctx.fillText(String(Math.round(mm)), x, midY - (isFive ? 20 : 14));
        }
      }
      ctx.restore();

      // Rotating Beveled Circular Thimble
      const tLeft = thimbleBevelX;
      const bevelW = 24;
      ctx.fillStyle = pal.surface;
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(tLeft, midY - sleeveH / 2 - 2);
      ctx.lineTo(tLeft + bevelW, midY - thimbleH / 2);
      ctx.lineTo(tLeft + bevelW + thimbleW, midY - thimbleH / 2);
      ctx.lineTo(tLeft + bevelW + thimbleW, midY + thimbleH / 2);
      ctx.lineTo(tLeft + bevelW, midY + thimbleH / 2);
      ctx.lineTo(tLeft, midY + sleeveH / 2 + 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Subtle cylindrical shading bands on thimble
      ctx.fillStyle = withAlpha(pal.ink, pal.isDark ? 0.16 : 0.08);
      ctx.fillRect(tLeft + bevelW, midY - thimbleH / 2, thimbleW, 14);
      ctx.fillRect(tLeft + bevelW, midY + thimbleH / 2 - 14, thimbleW, 14);

      // Circular scale divisions around datum line (showing ±12 divisions around csr)
      const divSpacing = 6.2;
      for (let dOffset = -8; dOffset <= 8; dOffset++) {
        const divIdx = ((csr + dOffset) % nDiv + nDiv) % nDiv;
        // Higher numbers sit above datum as screw unwinds CCW
        const py = midY - dOffset * divSpacing;
        if (py < midY - thimbleH / 2 + 6 || py > midY + thimbleH / 2 - 6) continue;
        const isAligned = dOffset === 0;
        const isFive = divIdx % 5 === 0;
        const tickLen = isAligned ? 24 : isFive ? 19 : 11;

        ctx.strokeStyle = isAligned ? pal.success : pal.ink;
        ctx.lineWidth = isAligned ? 2.4 : isFive ? 1.4 : 1.0;
        ctx.beginPath();
        ctx.moveTo(tLeft + 2, py);
        ctx.lineTo(tLeft + 2 + tickLen, py);
        ctx.stroke();

        if (isFive || isAligned) {
          ctx.fillStyle = isAligned ? pal.success : pal.inkSecondary;
          ctx.font = `${isAligned ? '700' : '500'} 9px ${FONT_MONO}`;
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(String(divIdx).padStart(2, '0'), tLeft + 2 + tickLen + 4, py);
        }
      }

      // Datum alignment highlight marker
      drawDot(ctx, tLeft + 1, midY, 3.2, pal.success, pal.surface, 1.2);

      // Labels below sleeve & thimble
      ctx.fillStyle = pal.inkMuted;
      ctx.font = `600 9px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText('SLEEVE / PITCH SCALE (0.5 mm)', sleeveStartX + sleeveW / 2 - 6, midY + sleeveH / 2 + 12);
      ctx.fillText('CIRCULAR SCALE (50 div)', tLeft + bevelW + thimbleW / 2 - 6, midY + thimbleH / 2 + 8);

      drawPillTag(ctx, 12, 8, `Screw Gauge · Pitch 0.5 mm · LC = 0.01 mm`, pal, 'left');
      drawPillTag(
        ctx,
        w - 12,
        8,
        ze === 0 ? 'No Zero Error' : `Zero Error: ${ze > 0 ? '+' : '−'}${Math.abs(ze).toFixed(2)} mm`,
        pal,
        'right',
        ze === 0 ? pal.success : pal.danger
      );

      // KPIs
      kpis.set('msr', `${msr.toFixed(1)} mm`, 'Last visible pitch mark');
      kpis.set('vsr', `${(csr * lc).toFixed(2)} mm`, `Aligned div CSR = ${csr}`);
      kpis.set('obs', `${obsRead.toFixed(2)} mm`, `MSR + CSR × 0.01 mm`);
      kpis.set(
        'corr',
        `${corrected.toFixed(2)} mm`,
        `Obs − (${ze >= 0 ? '+' : '−'}${Math.abs(ze).toFixed(2)})`,
        'success'
      );
    }
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults);
      seg.setActive(state.mode);
      sliders.size.setValue(state.size);
      sliders.ze.setValue(state.ze);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 28: phy-nlm — Block Friction Regime & Force Curve Lab
// ============================================================================
function initNlmFrictionLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { m: 5.0, F: 22, mus: 0.5, muk: 0.36 };
  const state = { ...defaults };

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'm', label: 'Block Mass m', min: 1, max: 15, step: 0.5, value: state.m, format: (v) => `${v.toFixed(1)} kg` },
      { key: 'F', label: 'Applied Force F', min: 0, max: 100, step: 1, value: state.F, format: (v) => `${v.toFixed(0)} N` },
      { key: 'mus', label: 'Static μ_s', min: 0.2, max: 0.8, step: 0.02, value: state.mus, format: (v) => v.toFixed(2) },
      { key: 'muk', label: 'Kinetic μ_k', min: 0.1, max: 0.6, step: 0.02, value: state.muk, format: (v) => v.toFixed(2) },
    ],
    (key, val) => {
      state[key] = val;
      if (key === 'mus' && state.muk > state.mus) {
        state.muk = state.mus;
        sliders.muk.setValue(state.muk);
      } else if (key === 'muk' && state.muk > state.mus) {
        state.mus = state.muk;
        sliders.mus.setValue(state.mus);
      }
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'regime', label: 'Friction Regime' },
    { key: 'fric', label: 'Friction Force f' },
    { key: 'acc', label: 'Acceleration a' },
    { key: 'limits', label: 'Thresholds (f_max / f_k)' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 260);
    clearCanvas(ctx, w, h, pal);

    const g = 10;
    const { m, F, mus, muk } = state;
    const N = m * g;
    const fMax = mus * N;
    const fk = muk * N;

    let regime = 'Static Rest';
    let regimeTone = 'success';
    let fric = F;
    let acc = 0;

    if (Math.abs(F - fMax) <= 0.6 && fMax > 0) {
      regime = 'Limiting Friction';
      regimeTone = 'danger';
      fric = fMax;
      acc = 0;
    } else if (F > fMax + 0.6) {
      regime = 'Kinetic Sliding';
      regimeTone = 'danger';
      fric = fk;
      acc = (F - fk) / m;
    } else {
      regime = 'Static Rest';
      regimeTone = 'success';
      fric = F;
      acc = 0;
    }

    const splitX = Math.round(w * 0.45);

    // Subtle divider between FBD and Graph
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(splitX, 34);
    ctx.lineTo(splitX, h - 14);
    ctx.stroke();

    // ---------------- LEFT PANEL: Live Block FBD ----------------
    const groundY = Math.round(h * 0.67);
    const blockW = 54 + Math.min(20, m * 1.3);
    const blockH = 40 + Math.min(12, m * 0.7);
    const blkCx = Math.round(splitX * 0.5);
    const blkX = blkCx - blockW / 2;
    const blkY = groundY - blockH;

    // Ground & hatching
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(14, groundY);
    ctx.lineTo(splitX - 14, groundY);
    ctx.stroke();

    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1;
    for (let gx = 18; gx < splitX - 16; gx += 10) {
      ctx.beginPath();
      ctx.moveTo(gx, groundY);
      ctx.lineTo(gx - 6, groundY + 8);
      ctx.stroke();
    }

    // Motion streaks if sliding
    if (acc > 0.01) {
      ctx.strokeStyle = withAlpha(pal.danger, 0.45);
      ctx.lineWidth = 1.3;
      for (let i = 0; i < 3; i++) {
        const sy = blkY + 10 + i * 12;
        ctx.beginPath();
        ctx.moveTo(blkX - 10 - i * 4, sy);
        ctx.lineTo(blkX - 28 - i * 5, sy);
        ctx.stroke();
      }
    }

    // Block body
    ctx.fillStyle = pal.surface;
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 1.8;
    ctx.fillRect(blkX, blkY, blockW, blockH);
    ctx.strokeRect(blkX, blkY, blockW, blockH);

    ctx.fillStyle = pal.ink;
    ctx.font = `700 11px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${m.toFixed(1)} kg`, blkCx, blkY + blockH / 2);

    // Helper for FBD arrow
    const drawVec = (x1, y1, x2, y2, color, label, lxOff = 0, lyOff = 0, align = 'center') => {
      if (Math.hypot(x2 - x1, y2 - y1) < 3) return;
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      drawArrowHead(ctx, x1, y1, x2, y2, 7.5, color);
      if (label) {
        ctx.fillStyle = color;
        ctx.font = `700 9.5px ${FONT_MONO}`;
        ctx.textAlign = align;
        ctx.textBaseline = 'middle';
        ctx.fillText(label, x2 + lxOff, y2 + lyOff);
      }
    };

    const maxHorizLen = Math.max(32, splitX * 0.36 - blockW / 2 + 12);
    const maxVertLen = 46;
    const vertLen = 22 + (Math.min(N, 150) / 150) * (maxVertLen - 22);

    // Normal N (up) and Weight mg (down)
    drawVec(blkCx, blkY, blkCx, blkY - vertLen, pal.inkSecondary, `N=${N.toFixed(0)}N`, 0, -10, 'center');
    drawVec(blkCx, groundY, blkCx, groundY + vertLen * 0.9, pal.inkSecondary, `mg=${N.toFixed(0)}N`, 0, 11, 'center');

    // Applied Force F (right)
    const fScale = maxHorizLen / 100;
    const fLen = Math.min(maxHorizLen, Math.max(F > 0 ? 12 : 0, F * fScale));
    drawVec(
      blkX + blockW,
      blkY + blockH * 0.5,
      blkX + blockW + fLen,
      blkY + blockH * 0.5,
      pal.ink,
      `F=${F}N`,
      4,
      -10,
      'left'
    );

    // Friction Force f (left at contact surface)
    const fricLen = Math.min(maxHorizLen, Math.max(fric > 0 ? 12 : 0, fric * fScale));
    const fricColor = regime === 'Static Rest' ? pal.success : pal.danger;
    drawVec(
      blkX,
      groundY - 5,
      blkX - fricLen,
      groundY - 5,
      fricColor,
      `f=${fric.toFixed(1)}N`,
      -4,
      -11,
      'right'
    );

    // Acceleration indicator above block if sliding
    if (acc > 0.01) {
      ctx.fillStyle = pal.danger;
      ctx.font = `700 10px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText(`a = ${acc.toFixed(2)} m/s² →`, blkCx, Math.max(46, blkY - vertLen - 18));
    }

    // ---------------- RIGHT PANEL: f vs F Curve ----------------
    const gL = splitX + 42;
    const gR = w - 18;
    const gT = 40;
    const gB = h - 32;
    const gW = Math.max(100, gR - gL);
    const gH = Math.max(80, gB - gT);

    const maxF = 100;
    const maxY = Math.max(60, Math.ceil((fMax * 1.25) / 10) * 10);
    const toGX = (valF) => gL + (Math.min(maxF, Math.max(0, valF)) / maxF) * gW;
    const toGY = (valf) => gB - (Math.min(maxY, Math.max(0, valf)) / maxY) * gH;

    // Plot background & grid
    ctx.fillStyle = pal.surface;
    ctx.fillRect(gL, gT, gW, gH);

    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    for (let i = 1; i <= 4; i++) {
      const gx = gL + (i / 4) * gW;
      const gy = gT + (i / 4) * gH;
      ctx.beginPath();
      ctx.moveTo(gx, gT);
      ctx.lineTo(gx, gB);
      ctx.moveTo(gL, gy);
      ctx.lineTo(gR, gy);
      ctx.stroke();
    }

    // Threshold dashed guides (f_max and f_k)
    const yFmax = toGY(fMax);
    const yFk = toGY(fk);
    const xFmax = toGX(Math.min(fMax, maxF));

    ctx.save();
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = withAlpha(pal.inkMuted, 0.7);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(gL, yFmax);
    ctx.lineTo(xFmax, yFmax);
    ctx.moveTo(xFmax, yFmax);
    ctx.lineTo(xFmax, gB);
    ctx.moveTo(gL, yFk);
    ctx.lineTo(gR, yFk);
    ctx.stroke();
    ctx.restore();

    // Ramp-Drop-Plateau curve
    // 1) Static ramp (0,0) -> (min(fMax,100), min(fMax,100))
    const rampEnd = Math.min(fMax, maxF);
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.moveTo(toGX(0), toGY(0));
    ctx.lineTo(toGX(rampEnd), toGY(rampEnd));
    ctx.stroke();

    if (fMax < maxF) {
      // 2) Drop from f_max to f_k
      ctx.save();
      ctx.strokeStyle = pal.danger;
      ctx.setLineDash([3, 2]);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(xFmax, yFmax);
      ctx.lineTo(xFmax, yFk);
      ctx.stroke();
      ctx.restore();

      // 3) Kinetic plateau (fMax, fk) -> (100, fk)
      ctx.strokeStyle = pal.danger;
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.moveTo(xFmax, yFk);
      ctx.lineTo(toGX(maxF), yFk);
      ctx.stroke();

      // Peak & drop markers
      drawDot(ctx, xFmax, yFmax, 3.6, pal.ink, pal.surface, 1.3);
      drawDot(ctx, xFmax, yFk, 3.6, pal.surface, pal.danger, 1.6);
    }

    // Live operating point (F, fric)
    const opX = toGX(F);
    const opY = toGY(fric);
    ctx.save();
    ctx.strokeStyle = withAlpha(fricColor, 0.5);
    ctx.setLineDash([2, 2]);
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(opX, gB);
    ctx.lineTo(opX, opY);
    ctx.lineTo(gL, opY);
    ctx.stroke();
    ctx.restore();
    drawDot(ctx, opX, opY, 5.5, fricColor, pal.surface, 1.8);

    // Axes border & labels
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.3;
    ctx.strokeRect(gL, gT, gW, gH);

    ctx.fillStyle = pal.inkMuted;
    ctx.font = `500 9px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${maxY}`, gL - 5, gT + 4);
    ctx.fillText('0', gL - 5, gB);
    ctx.fillStyle = pal.inkSecondary;
    ctx.fillText(`f_s`, gL - 5, yFmax);
    if (Math.abs(yFk - yFmax) > 12) {
      ctx.fillStyle = pal.danger;
      ctx.fillText(`f_k`, gL - 5, yFk);
    }

    ctx.fillStyle = pal.inkMuted;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('0', gL, gB + 5);
    ctx.fillText('Applied Force F (N)', gL + gW / 2, gB + 15);
    ctx.fillText('100', gR - 4, gB + 5);

    ctx.fillStyle = pal.inkSecondary;
    ctx.font = `600 9px ${FONT_MONO}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('45° Static (f = F)', gL + 6, gT + 5);
    if (fMax < maxF - 12) {
      ctx.fillStyle = pal.danger;
      ctx.textAlign = 'right';
      ctx.fillText('Kinetic (f = μ_kN)', gR - 6, Math.max(gT + 18, yFk - 14));
    }

    // Top pills
    drawPillTag(ctx, 12, 8, `FBD · g = 10 m/s² · μ_s=${mus.toFixed(2)}, μ_k=${muk.toFixed(2)}`, pal, 'left');
    drawPillTag(ctx, w - 12, 8, regime.toUpperCase(), pal, 'right', regimeTone === 'success' ? pal.success : pal.danger);

    // KPIs
    kpis.set('regime', regime, F <= fMax ? 'No slipping (v = 0)' : 'Block accelerating', regimeTone);
    kpis.set('fric', `${fric.toFixed(1)} N`, regime === 'Static Rest' ? 'Self-adjusting f = F' : 'Kinetic f_k = μ_k N');
    kpis.set('acc', `${acc.toFixed(2)} m/s²`, `Net F − f = ${Math.max(0, F - fric).toFixed(1)} N`, acc > 0 ? 'danger' : 'success');
    kpis.set('limits', `${fMax.toFixed(1)} / ${fk.toFixed(1)} N`, `Normal N = ${N.toFixed(0)} N`);
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults);
      sliders.m.setValue(state.m);
      sliders.F.setValue(state.F);
      sliders.mus.setValue(state.mus);
      sliders.muk.setValue(state.muk);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 29: phy-com — 1D Elastic & Inelastic Collision Lab
// ============================================================================
function initComCollisionLab({ canvas, controlsEl, kpiEl, onRegister, session }) {
  const defaults = { m1: 4.0, m2: 2.0, u1: 10.0, u2: -2.0, e: 1.0 };
  const state = { ...defaults, t: 0, playing: true };

  const playBtn = createEl('button', 'clab-action-btn is-primary', 'Pause');
  playBtn.type = 'button';
  const replayBtn = createEl('button', 'clab-action-btn', 'Replay');
  replayBtn.type = 'button';

  playBtn.addEventListener('click', () => {
    state.playing = !state.playing;
    playBtn.textContent = state.playing ? 'Pause' : 'Play';
    playBtn.classList.toggle('is-primary', state.playing);
  });

  replayBtn.addEventListener('click', () => {
    state.t = 0;
    state.playing = true;
    playBtn.textContent = 'Pause';
    playBtn.classList.add('is-primary');
    draw();
  });

  const seg = buildSegmented(
    controlsEl,
    [
      { label: 'Elastic (e=1)', value: 1.0 },
      { label: 'Inelastic (e=0.5)', value: 0.5 },
      { label: 'Plastic (e=0)', value: 0.0 },
    ],
    state.e,
    (v) => {
      state.e = v;
      sliders.e.setValue(v);
      state.t = 0;
      draw();
    },
    [playBtn, replayBtn]
  );

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'm1', label: 'Mass m₁', min: 1, max: 10, step: 0.5, value: state.m1, format: (v) => `${v.toFixed(1)} kg` },
      { key: 'm2', label: 'Mass m₂', min: 1, max: 10, step: 0.5, value: state.m2, format: (v) => `${v.toFixed(1)} kg` },
      { key: 'u1', label: 'Initial u₁', min: 2, max: 15, step: 0.5, value: state.u1, format: (v) => `+${v.toFixed(1)} m/s` },
      {
        key: 'u2',
        label: 'Initial u₂',
        min: -10,
        max: 5,
        step: 0.5,
        value: state.u2,
        format: (v) => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)} m/s`,
      },
      { key: 'e', label: 'Restitution e', min: 0, max: 1, step: 0.05, value: state.e, format: (v) => v.toFixed(2) },
    ],
    (key, val) => {
      state[key] = val;
      if (key === 'e') {
        seg.setActive(Math.abs(val - 1) < 0.01 ? 1.0 : Math.abs(val - 0.5) < 0.01 ? 0.5 : Math.abs(val) < 0.01 ? 0.0 : -1);
      }
      state.t = 0;
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'vel', label: 'Post-Collision v₁ / v₂' },
    { key: 'vcm', label: 'COM Velocity v_cm' },
    { key: 'loss', label: 'KE Loss (ΔKE)' },
    { key: 'type', label: 'Impact Regime' },
  ]);

  function computePhysics() {
    const { m1, m2, u1, u2, e } = state;
    const M = m1 + m2;
    const P = m1 * u1 + m2 * u2;
    const vcm = P / M;
    const willCollide = u1 > u2 + 1e-6;
    const v1 = willCollide ? (m1 * u1 + m2 * u2 - m2 * e * (u1 - u2)) / M : u1;
    const v2 = willCollide ? (m1 * u1 + m2 * u2 + m1 * e * (u1 - u2)) / M : u2;
    const keInit = 0.5 * m1 * u1 * u1 + 0.5 * m2 * u2 * u2;
    const keFinal = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
    const keLoss = willCollide ? 0.5 * ((m1 * m2) / M) * (u1 - u2) * (u1 - u2) * (1 - e * e) : 0;
    return { M, P, vcm, willCollide, v1, v2, keInit, keFinal, keLoss };
  }

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 260);
    clearCanvas(ctx, w, h, pal);

    const { m1, m2, u1, u2, e } = state;
    const phys = computePhysics();
    const { vcm, willCollide, v1, v2, keInit, keFinal, keLoss } = phys;

    const trackY = Math.round(h * 0.58);
    const padX = 28;
    const trackW = Math.max(160, w - padX * 2);

    // Time model: collision happens at tCol = 1.6s, total loop = 3.6s
    const tCol = 1.6;
    const tTotal = 3.6;
    const t = state.t % tTotal;
    const post = willCollide && t >= tCol;

    // World coordinate scale (meters -> pixels)
    const maxSpeed = Math.max(Math.abs(u1), Math.abs(u2), Math.abs(v1), Math.abs(v2), 5);
    const worldSpan = Math.max(26, maxSpeed * 3.6);
    const pxPerM = trackW / worldSpan;
    const cx = w / 2;

    const bw1 = 30 + m1 * 2.4;
    const bh1 = 28 + m1 * 1.6;
    const bw2 = 30 + m2 * 2.4;
    const bh2 = 28 + m2 * 1.6;
    const hw1 = bw1 / 2 / pxPerM;
    const hw2 = bw2 / 2 / pxPerM;

    let x1m;
    let x2m;
    let curV1;
    let curV2;
    if (willCollide) {
      if (!post) {
        const dt = tCol - t;
        x1m = -hw1 - u1 * dt;
        x2m = hw2 - u2 * dt;
        curV1 = u1;
        curV2 = u2;
      } else {
        const dt = t - tCol;
        x1m = -hw1 + v1 * dt;
        x2m = hw2 + v2 * dt;
        curV1 = v1;
        curV2 = v2;
      }
    } else {
      x1m = -worldSpan * 0.22 + u1 * (t - tTotal * 0.35) * 0.4;
      x2m = worldSpan * 0.14 + u2 * (t - tTotal * 0.35) * 0.4;
      curV1 = u1;
      curV2 = u2;
    }

    const toPx = (xm) => cx + xm * pxPerM;
    const p1x = toPx(x1m);
    const p2x = toPx(x2m);
    const xComM = (m1 * x1m + m2 * x2m) / (m1 + m2);
    const pComX = toPx(xComM);

    // Frictionless track surface
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(padX, trackY);
    ctx.lineTo(w - padX, trackY);
    ctx.stroke();

    // Subtle track ruler ticks
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 10; i++) {
      const tx = padX + (i / 10) * trackW;
      ctx.beginPath();
      ctx.moveTo(tx, trackY);
      ctx.lineTo(tx, trackY + 6);
      ctx.stroke();
    }

    // Impact ring flash at collision instant
    if (willCollide && Math.abs(t - tCol) < 0.22) {
      const alpha = 1 - Math.abs(t - tCol) / 0.22;
      const rRing = 8 + (1 - alpha) * 26;
      ctx.save();
      ctx.strokeStyle = withAlpha(e > 0.98 ? pal.success : pal.danger, alpha * 0.85);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, trackY - Math.min(bh1, bh2) / 2, rRing, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Clip blocks cleanly to track viewport
    ctx.save();
    ctx.beginPath();
    ctx.rect(padX - 6, 32, trackW + 12, trackY - 24);
    ctx.clip();

    // Draw Block 1 (m1)
    ctx.fillStyle = pal.ink;
    ctx.strokeStyle = pal.surface;
    ctx.lineWidth = 1.4;
    ctx.fillRect(p1x - bw1 / 2, trackY - bh1, bw1, bh1);
    ctx.strokeRect(p1x - bw1 / 2, trackY - bh1, bw1, bh1);

    ctx.fillStyle = pal.surface;
    ctx.font = `700 10px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${m1.toFixed(1)}kg`, p1x, trackY - bh1 / 2);

    // Draw Block 2 (m2)
    ctx.fillStyle = pal.surface;
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 1.8;
    ctx.fillRect(p2x - bw2 / 2, trackY - bh2, bw2, bh2);
    ctx.strokeRect(p2x - bw2 / 2, trackY - bh2, bw2, bh2);

    ctx.fillStyle = pal.ink;
    ctx.fillText(`${m2.toFixed(1)}kg`, p2x, trackY - bh2 / 2);

    // Velocity vector arrows above each block
    const drawVelArrow = (bx, by, vel, color, tag) => {
      const len = Math.max(-64, Math.min(64, vel * 4.2));
      if (Math.abs(vel) > 0.08) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + len, by);
        ctx.stroke();
        drawArrowHead(ctx, bx, by, bx + len, by, 7, color);
      } else {
        drawDot(ctx, bx, by, 3, color, pal.surface, 1);
      }
      ctx.fillStyle = color;
      ctx.font = `700 9.5px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText(`${tag}=${vel >= 0 ? '+' : '−'}${Math.abs(vel).toFixed(1)}`, bx + len / 2, by - 5);
    };

    drawVelArrow(p1x, trackY - bh1 - 16, curV1, pal.ink, post ? 'v₁' : 'u₁');
    drawVelArrow(p2x, trackY - bh2 - 16, curV2, pal.inkSecondary, post ? 'v₂' : 'u₂');

    // COM diamond marker gliding smoothly at constant v_cm
    const comY = trackY + 12;
    ctx.save();
    ctx.fillStyle = pal.success;
    ctx.beginPath();
    ctx.moveTo(pComX, comY - 5);
    ctx.lineTo(pComX + 5, comY);
    ctx.lineTo(pComX, comY + 5);
    ctx.lineTo(pComX - 5, comY);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.restore(); // end track clip

    // COM velocity tag below track
    ctx.fillStyle = pal.success;
    ctx.font = `700 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(`◆ COM moves at constant v_cm = ${vcm >= 0 ? '+' : '−'}${Math.abs(vcm).toFixed(2)} m/s`, w / 2, trackY + 20);

    // Bottom KE Conservation / Loss Bar
    const barX = padX;
    const barY = h - 38;
    const barW = trackW;
    const barH = 14;

    ctx.fillStyle = pal.surface;
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.2;
    ctx.fillRect(barX, barY, barW, barH);

    const fracRemain = keInit > 1e-6 ? Math.max(0, Math.min(1, keFinal / keInit)) : 1;
    const remW = barW * fracRemain;

    ctx.fillStyle = withAlpha(pal.ink, pal.isDark ? 0.72 : 0.8);
    ctx.fillRect(barX, barY, remW, barH);

    if (barW - remW > 1) {
      ctx.fillStyle = withAlpha(pal.danger, 0.25);
      ctx.fillRect(barX + remW, barY, barW - remW, barH);
    }
    ctx.strokeRect(barX, barY, barW, barH);

    ctx.fillStyle = pal.inkSecondary;
    ctx.font = `600 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(`KE_i = ${keInit.toFixed(1)} J  →  KE_f = ${keFinal.toFixed(1)} J`, barX, barY + barH + 4);
    ctx.textAlign = 'right';
    ctx.fillStyle = keLoss > 0.05 ? pal.danger : pal.success;
    const pctLoss = keInit > 1e-6 ? (keLoss / keInit) * 100 : 0;
    ctx.fillText(`ΔKE_loss = ${keLoss.toFixed(1)} J (${pctLoss.toFixed(1)}%)`, barX + barW, barY + barH + 4);

    // Header pills
    const phaseStr = !willCollide ? 'NO COLLISION (u₁ ≤ u₂)' : post ? 'POST-COLLISION' : 'APPROACHING';
    drawPillTag(ctx, 12, 8, `e = ${e.toFixed(2)} · P = ${(m1 * u1 + m2 * u2).toFixed(1)} kg·m/s`, pal, 'left');
    drawPillTag(ctx, w - 12, 8, phaseStr, pal, 'right', post ? pal.success : pal.ink);

    // KPIs
    const fmtV = (val) => `${val >= 0 ? '+' : '−'}${Math.abs(val).toFixed(2)}`;
    const typeLabel = !willCollide
      ? 'No Impact'
      : e >= 0.99
        ? 'Elastic (e = 1)'
        : e <= 0.01
          ? 'Perfectly Inelastic'
          : 'Partially Inelastic';

    kpis.set('vel', `${fmtV(v1)} / ${fmtV(v2)} m/s`, willCollide ? 'Exact post-impact velocities' : 'u₁ ≤ u₂ (never catches up)');
    kpis.set('vcm', `${fmtV(vcm)} m/s`, 'Conserved (F_ext = 0)', 'success');
    kpis.set(
      'loss',
      `${keLoss.toFixed(1)} J`,
      `${pctLoss.toFixed(1)}% of ${keInit.toFixed(1)} J`,
      keLoss < 0.05 ? 'success' : 'danger'
    );
    kpis.set('type', typeLabel, e <= 0.01 && willCollide ? 'Blocks stick (v₁ = v₂ = v_cm)' : `v₂ − v₁ = e(u₁ − u₂)`);
  }

  let lastTs = null;
  function tick(ts) {
    if (activeSession !== session) return;
    if (lastTs != null && state.playing) {
      const dt = Math.min(Math.max((ts - lastTs) / 1000, 0), 0.05);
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
      seg.setActive(state.e);
      playBtn.textContent = 'Pause';
      playBtn.classList.add('is-primary');
      sliders.m1.setValue(state.m1);
      sliders.m2.setValue(state.m2);
      sliders.u1.setValue(state.u1);
      sliders.u2.setValue(state.u2);
      sliders.e.setValue(state.e);
      draw();
    },
  });

  draw();
  if (typeof requestAnimationFrame === 'function') {
    session.rafId = requestAnimationFrame(tick);
  }
}

// ============================================================================
// LAB 30: phy-solids-fluids — Torricelli Efflux Tank & Max Range Lab
// ============================================================================
function initTorricelliLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { H: 8.0, y: 2.0 };
  const state = { ...defaults };

  const seg = buildSegmented(
    controlsEl,
    [
      { label: 'Upper (y = H/4)', value: 'q1' },
      { label: 'Max Range (y = H/2)', value: 'mid' },
      { label: 'Lower (y = 3H/4)', value: 'q3' },
    ],
    'q1',
    (mode) => {
      const frac = mode === 'q1' ? 0.25 : mode === 'mid' ? 0.5 : 0.75;
      state.y = Math.round(state.H * frac * 10) / 10;
      sliders.y.setValue(state.y);
      draw();
    }
  );

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'H', label: 'Water Height H', min: 2.0, max: 10.0, step: 0.5, value: state.H, format: (v) => `${v.toFixed(1)} m` },
      { key: 'y', label: 'Hole Depth y', min: 0.5, max: 7.5, step: 0.1, value: state.y, format: (v) => `${v.toFixed(1)} m` },
    ],
    (key, val) => {
      state[key] = val;
      if (key === 'H') {
        const maxY = Math.max(0.5, Math.round((state.H - 0.5) * 10) / 10);
        sliders.y.input.max = String(maxY);
        if (state.y > maxY) {
          state.y = maxY;
          sliders.y.setValue(state.y);
        }
      }
      const ratio = state.y / state.H;
      seg.setActive(
        Math.abs(ratio - 0.25) < 0.03 ? 'q1' : Math.abs(ratio - 0.5) < 0.03 ? 'mid' : Math.abs(ratio - 0.75) < 0.03 ? 'q3' : ''
      );
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'v', label: 'Efflux Speed v' },
    { key: 'R', label: 'Range R = 2√(y(H−y))' },
    { key: 't', label: 'Fall Time t' },
    { key: 'comp', label: 'Complementary Hole' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 256);
    clearCanvas(ctx, w, h, pal);

    const g = 9.8;
    const H = state.H;
    const y = Math.min(H - 0.5, Math.max(0.5, state.y));
    const hBelow = H - y;
    const v = Math.sqrt(2 * g * y);
    const tFall = Math.sqrt((2 * hBelow) / g);
    const R = 2 * Math.sqrt(y * hBelow);
    const yComp = H - y;
    const isMax = Math.abs(y - H / 2) < 0.12;

    const groundY = h - 32;
    const topPad = 42;
    const tankLeft = 46;
    const tankW = Math.min(92, Math.max(66, w * 0.16));
    const tankRight = tankLeft + tankW;

    const maxScaleH = (groundY - topPad) / 10.5;
    const maxScaleX = (w - tankRight - 28) / 11.0;
    const scale = Math.min(maxScaleH, maxScaleX);

    const waterTopY = groundY - H * scale;
    const tankTopY = Math.min(waterTopY - 12, groundY - 10.2 * scale);
    const holeY = waterTopY + y * scale;
    const compY = waterTopY + yComp * scale;

    // Ground plane
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(16, groundY);
    ctx.lineTo(w - 16, groundY);
    ctx.stroke();

    // Water body inside tank
    const waterH = groundY - waterTopY;
    ctx.fillStyle = withAlpha(pal.ink, pal.isDark ? 0.18 : 0.1);
    ctx.fillRect(tankLeft + 2, waterTopY, tankW - 4, waterH);

    // Subtle horizontal water strata lines
    ctx.strokeStyle = withAlpha(pal.inkMuted, 0.25);
    ctx.lineWidth = 1;
    for (let wy = waterTopY + 12; wy < groundY - 4; wy += 14) {
      ctx.beginPath();
      ctx.moveTo(tankLeft + 6, wy);
      ctx.lineTo(tankRight - 6, wy);
      ctx.stroke();
    }

    // Water surface meniscus line
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(tankLeft + 2, waterTopY);
    ctx.lineTo(tankRight - 2, waterTopY);
    ctx.stroke();

    // Tank walls (open top)
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(tankLeft, tankTopY);
    ctx.lineTo(tankLeft, groundY);
    ctx.lineTo(tankRight, groundY);
    ctx.lineTo(tankRight, tankTopY);
    ctx.stroke();

    // Left height ruler bracket H
    ctx.strokeStyle = pal.inkSecondary;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(tankLeft - 14, waterTopY);
    ctx.lineTo(tankLeft - 14, groundY);
    ctx.moveTo(tankLeft - 18, waterTopY);
    ctx.lineTo(tankLeft - 10, waterTopY);
    ctx.moveTo(tankLeft - 18, groundY);
    ctx.lineTo(tankLeft - 10, groundY);
    ctx.stroke();
    ctx.fillStyle = pal.inkSecondary;
    ctx.font = `600 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(`H=${H.toFixed(1)}`, tankLeft - 20, (waterTopY + groundY) / 2);

    // Max range marker R_max = H on ground
    const rMaxX = tankRight + H * scale;
    ctx.save();
    ctx.strokeStyle = withAlpha(pal.inkMuted, 0.7);
    ctx.setLineDash([3, 3]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(rMaxX, groundY - 12);
    ctx.lineTo(rMaxX, groundY + 12);
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `600 8.5px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(`R_max=${H.toFixed(1)}m`, rMaxX, groundY + 14);

    // Complementary ghost parabolic stream from depth H - y
    const landX = tankRight + R * scale;
    if (Math.abs(y - yComp) > 0.14) {
      ctx.save();
      ctx.strokeStyle = withAlpha(pal.inkSecondary, 0.68);
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      const steps = 60;
      for (let i = 0; i <= steps; i++) {
        const s = i / steps;
        const px = tankRight + R * s * scale;
        const py = compY + (groundY - compY) * s * s;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();

      drawDot(ctx, tankRight, compY, 3.8, pal.surface, pal.inkSecondary, 1.6);
      ctx.fillStyle = pal.inkSecondary;
      ctx.font = `600 9px ${FONT_MONO}`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(`H−y`, tankRight - 7, compY);
    }

    // Main active parabolic efflux stream from depth y
    ctx.strokeStyle = isMax ? pal.success : pal.ink;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    const steps = 70;
    for (let i = 0; i <= steps; i++) {
      const s = i / steps;
      const px = tankRight + R * s * scale;
      const py = holeY + (groundY - holeY) * s * s;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Active hole + efflux velocity arrow
    drawDot(ctx, tankRight, holeY, 4.4, isMax ? pal.success : pal.ink, pal.surface, 1.5);
    const vArrowLen = Math.min(54, Math.max(20, v * 3.2));
    ctx.strokeStyle = isMax ? pal.success : pal.ink;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(tankRight + 4, holeY);
    ctx.lineTo(tankRight + 4 + vArrowLen, holeY);
    ctx.stroke();
    drawArrowHead(ctx, tankRight + 4, holeY, tankRight + 4 + vArrowLen, holeY, 6.5, isMax ? pal.success : pal.ink);

    ctx.fillStyle = isMax ? pal.success : pal.ink;
    ctx.font = `700 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`v=${v.toFixed(1)}m/s`, tankRight + 8, holeY - 5);

    // Depth y label inside tank
    ctx.strokeStyle = withAlpha(pal.ink, 0.5);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(tankRight - 10, waterTopY);
    ctx.lineTo(tankRight - 10, holeY);
    ctx.stroke();
    ctx.fillStyle = pal.ink;
    ctx.font = `600 9px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(`y=${y.toFixed(1)}`, tankRight - 14, (waterTopY + holeY) / 2);

    // Landing spot & Range dimension R
    drawDot(ctx, landX, groundY, 5, isMax ? pal.success : pal.ink, pal.surface, 1.7);
    ctx.strokeStyle = isMax ? pal.success : pal.ink;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(tankRight, groundY + 7);
    ctx.lineTo(landX, groundY + 7);
    ctx.stroke();
    ctx.fillStyle = isMax ? pal.success : pal.ink;
    ctx.font = `700 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(`R = ${R.toFixed(2)} m`, (tankRight + landX) / 2, groundY + 11);

    // Header pills
    drawPillTag(ctx, 12, 8, `— Hole y=${y.toFixed(1)}m   -- Comp. H−y=${yComp.toFixed(1)}m`, pal, 'left');
    drawPillTag(
      ctx,
      w - 12,
      8,
      isMax ? 'MAX RANGE (y = H/2)' : `R / R_max = ${((R / H) * 100).toFixed(0)}%`,
      pal,
      'right',
      isMax ? pal.success : pal.ink
    );

    // KPIs
    kpis.set('v', `${v.toFixed(2)} m/s`, `√(2gy) · g = 9.8 m/s²`);
    kpis.set('R', `${R.toFixed(2)} m`, `Max R_max = H = ${H.toFixed(1)} m`, isMax ? 'success' : undefined);
    kpis.set('t', `${tFall.toFixed(2)} s`, `Fall height H − y = ${hBelow.toFixed(1)} m`);
    kpis.set(
      'comp',
      `y′ = ${yComp.toFixed(1)} m`,
      isMax ? 'Coincides at y = H/2!' : `Same landing R = ${R.toFixed(2)} m`,
      isMax ? 'success' : undefined
    );
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults);
      sliders.H.setValue(state.H);
      sliders.y.input.max = String((state.H - 0.5).toFixed(1));
      sliders.y.setValue(state.y);
      seg.setActive('q1');
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 31: phy-emi — Motional EMF Sliding Rod & Faraday Flux Lab
// ============================================================================
function initEmiRodLab({ canvas, controlsEl, kpiEl, onRegister, session }) {
  const defaults = { B: 1.0, l: 0.8, v: 6.0, R: 4.0, bDir: 'in' };
  const state = { ...defaults, rodFrac: 0.25, playing: true };

  const playBtn = createEl('button', 'clab-action-btn is-primary', 'Pause');
  playBtn.type = 'button';
  const resetRodBtn = createEl('button', 'clab-action-btn', 'Reset Rod');
  resetRodBtn.type = 'button';

  playBtn.addEventListener('click', () => {
    state.playing = !state.playing;
    playBtn.textContent = state.playing ? 'Pause' : 'Play';
    playBtn.classList.toggle('is-primary', state.playing);
  });

  resetRodBtn.addEventListener('click', () => {
    state.rodFrac = 0.2;
    draw();
  });

  const seg = buildSegmented(
    controlsEl,
    [
      { label: 'B Into Page (⊗)', value: 'in' },
      { label: 'B Out of Page (⊙)', value: 'out' },
    ],
    state.bDir,
    (v) => {
      state.bDir = v;
      draw();
    },
    [playBtn, resetRodBtn]
  );

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'B', label: 'Magnetic Field B', min: 0.2, max: 2.0, step: 0.1, value: state.B, format: (v) => `${v.toFixed(1)} T` },
      { key: 'l', label: 'Rod Length l', min: 0.2, max: 1.5, step: 0.05, value: state.l, format: (v) => `${v.toFixed(2)} m` },
      { key: 'v', label: 'Rod Speed v', min: 1.0, max: 15.0, step: 0.5, value: state.v, format: (v) => `${v.toFixed(1)} m/s` },
      { key: 'R', label: 'Resistance R', min: 1.0, max: 20.0, step: 0.5, value: state.R, format: (v) => `${v.toFixed(1)} Ω` },
    ],
    (key, val) => {
      state[key] = val;
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'emf', label: 'Induced EMF ℰ' },
    { key: 'curr', label: 'Induced Current I' },
    { key: 'force', label: 'Braking Force F_m' },
    { key: 'power', label: 'Thermal Power P' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 260);
    clearCanvas(ctx, w, h, pal);

    const { B, l, v, R, bDir, rodFrac } = state;
    const emf = B * l * v;
    const I = emf / R;
    const Fm = (B * B * l * l * v) / R;
    const P = I * I * R;
    const isCCW = bDir === 'in'; // Expanding loop in ⊗ B => induced ⊙ => CCW current

    const railLeft = 56;
    const railRight = w - 28;
    const railW = Math.max(180, railRight - railLeft);
    const midY = Math.round(h * 0.54);
    const railGap = Math.round(52 + (l / 1.5) * 92);
    const topY = midY - Math.round(railGap / 2);
    const botY = midY + Math.round(railGap / 2);

    // Uniform Magnetic Field Symbols Grid (⊗ or ⊙)
    const fieldPad = 14;
    const cols = Math.max(6, Math.round(railW / 44));
    const rows = Math.max(3, Math.round((railGap + 36) / 36));
    const bAlpha = 0.22 + (B / 2.0) * 0.45;
    ctx.strokeStyle = withAlpha(pal.inkMuted, bAlpha);
    ctx.fillStyle = withAlpha(pal.inkMuted, bAlpha);
    ctx.lineWidth = 1.1;

    for (let r = 0; r < rows; r++) {
      const fy = topY - fieldPad + (r / Math.max(1, rows - 1)) * (railGap + fieldPad * 2);
      for (let c = 0; c < cols; c++) {
        const fx = railLeft + 18 + (c / Math.max(1, cols - 1)) * (railW - 36);
        ctx.beginPath();
        ctx.arc(fx, fy, 4.5, 0, Math.PI * 2);
        ctx.stroke();
        if (bDir === 'in') {
          ctx.beginPath();
          ctx.moveTo(fx - 2.8, fy - 2.8);
          ctx.lineTo(fx + 2.8, fy + 2.8);
          ctx.moveTo(fx + 2.8, fy - 2.8);
          ctx.lineTo(fx - 2.8, fy + 2.8);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(fx, fy, 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Active rod x position
    const rodX = railLeft + 34 + rodFrac * (railW - 92);
    const xMeters = ((rodX - railLeft) / railW) * 2.5;
    const fluxWb = B * l * xMeters;

    // Shaded active enclosed flux area Φ = B·l·x
    ctx.fillStyle = withAlpha(pal.success, pal.isDark ? 0.12 : 0.08);
    ctx.fillRect(railLeft, topY, rodX - railLeft, railGap);

    // Parallel rails (top & bottom)
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(railLeft, topY);
    ctx.lineTo(railRight, topY);
    ctx.moveTo(railLeft, botY);
    ctx.lineTo(railRight, botY);
    ctx.stroke();

    // Left vertical rail + zigzag resistor R
    const zigTop = midY - 22;
    const zigBot = midY + 22;
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(railLeft, topY);
    ctx.lineTo(railLeft, zigTop);
    const segs = 6;
    for (let i = 0; i < segs; i++) {
      const y1 = zigTop + ((i + 0.5) / segs) * (zigBot - zigTop);
      const xOff = i % 2 === 0 ? -7 : 7;
      ctx.lineTo(railLeft + xOff, y1);
    }
    ctx.lineTo(railLeft, zigBot);
    ctx.lineTo(railLeft, botY);
    ctx.stroke();

    // Subtle Joule glow behind resistor scaled with power P
    const heatAlpha = Math.min(0.42, (P / 40) * 0.36);
    if (heatAlpha > 0.02) {
      ctx.fillStyle = withAlpha(pal.danger, heatAlpha);
      ctx.beginPath();
      ctx.arc(railLeft, midY, 15, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = pal.ink;
    ctx.font = `700 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(`R=${R.toFixed(1)}Ω`, railLeft - 11, midY);

    // Sliding conducting rod
    ctx.fillStyle = pal.surface;
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.2;
    ctx.fillRect(rodX - 5, topY - 8, 10, railGap + 16);
    ctx.strokeRect(rodX - 5, topY - 8, 10, railGap + 16);

    // Rod induced polarity (+ / −)
    ctx.fillStyle = pal.success;
    ctx.font = `700 11px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(isCCW ? '+' : '−', rodX, topY - 10);
    ctx.textBaseline = 'top';
    ctx.fillText(isCCW ? '−' : '+', rodX, botY + 10);

    // Lenz current loop arrows on top rail, bottom rail, and rod
    const arrowCol = pal.success;
    const midLoopX = (railLeft + rodX) / 2;
    // Top rail current arrow
    if (rodX - railLeft > 42) {
      const dirTop = isCCW ? -1 : 1;
      ctx.strokeStyle = arrowCol;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(midLoopX - dirTop * 14, topY);
      ctx.lineTo(midLoopX + dirTop * 14, topY);
      ctx.stroke();
      drawArrowHead(ctx, midLoopX - dirTop * 14, topY, midLoopX + dirTop * 14, topY, 7, arrowCol);

      // Bottom rail current arrow
      const dirBot = -dirTop;
      ctx.beginPath();
      ctx.moveTo(midLoopX - dirBot * 14, botY);
      ctx.lineTo(midLoopX + dirBot * 14, botY);
      ctx.stroke();
      drawArrowHead(ctx, midLoopX - dirBot * 14, botY, midLoopX + dirBot * 14, botY, 7, arrowCol);
    }

    // Current arrow inside sliding rod
    const rodDir = isCCW ? -1 : 1;
    ctx.strokeStyle = arrowCol;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(rodX, midY - rodDir * 14);
    ctx.lineTo(rodX, midY + rodDir * 14);
    ctx.stroke();
    drawArrowHead(ctx, rodX, midY - rodDir * 14, rodX, midY + rodDir * 14, 7, arrowCol);

    // Velocity vector v → (rightward)
    const vLen = 22 + (v / 15) * 34;
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(rodX + 7, midY - 14);
    ctx.lineTo(rodX + 7 + vLen, midY - 14);
    ctx.stroke();
    drawArrowHead(ctx, rodX + 7, midY - 14, rodX + 7 + vLen, midY - 14, 7, pal.ink);
    ctx.fillStyle = pal.ink;
    ctx.font = `700 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`v=${v.toFixed(1)}`, rodX + 12, midY - 19);

    // Magnetic Braking Force vector ← F_m (leftward, always opposes v!)
    const fmLen = Math.min(58, Math.max(18, Math.sqrt(Fm) * 14));
    ctx.strokeStyle = pal.danger;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(rodX - 7, midY + 14);
    ctx.lineTo(rodX - 7 - fmLen, midY + 14);
    ctx.stroke();
    drawArrowHead(ctx, rodX - 7, midY + 14, rodX - 7 - fmLen, midY + 14, 7, pal.danger);
    ctx.fillStyle = pal.danger;
    ctx.font = `700 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'top';
    ctx.fillText(`F_m=${Fm.toFixed(2)}N`, rodX - 10, midY + 19);

    // Flux readout inside enclosed region
    ctx.fillStyle = pal.inkSecondary;
    ctx.font = `600 9px ${FONT_MONO}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(`Φ = ${fluxWb.toFixed(2)} Wb`, railLeft + 10, topY + 6);

    // Header pills
    drawPillTag(
      ctx,
      12,
      8,
      `B = ${B.toFixed(1)} T (${bDir === 'in' ? '⊗ In' : '⊙ Out'}) · dΦ/dt = ${emf.toFixed(2)} V`,
      pal,
      'left'
    );
    drawPillTag(ctx, w - 12, 8, `Lenz Loop: ${isCCW ? 'CCW ↺' : 'CW ↻'}`, pal, 'right', pal.success);

    // KPIs
    kpis.set('emf', `${emf.toFixed(2)} V`, `ℰ = Blv = dΦ/dt`, 'success');
    kpis.set('curr', `${I.toFixed(2)} A`, `${isCCW ? 'CCW (up in rod)' : 'CW (down in rod)'}`);
    kpis.set('force', `${Fm.toFixed(2)} N`, 'Opposes motion (Lenz)', 'danger');
    kpis.set('power', `${P.toFixed(2)} W`, `I²R = F_m · v`);
  }

  let lastTs = null;
  function tick(ts) {
    if (activeSession !== session) return;
    if (lastTs != null && state.playing) {
      const dt = Math.min(Math.max((ts - lastTs) / 1000, 0), 0.05);
      state.rodFrac += dt * (0.07 + state.v * 0.025);
      if (state.rodFrac > 0.92) state.rodFrac = 0.14;
    }
    lastTs = ts;
    draw();
    session.rafId = requestAnimationFrame(tick);
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults, { rodFrac: 0.25, playing: true });
      seg.setActive(state.bDir);
      playBtn.textContent = 'Pause';
      playBtn.classList.add('is-primary');
      sliders.B.setValue(state.B);
      sliders.l.setValue(state.l);
      sliders.v.setValue(state.v);
      sliders.R.setValue(state.R);
      draw();
    },
  });

  draw();
  if (typeof requestAnimationFrame === 'function') {
    session.rafId = requestAnimationFrame(tick);
  }
}

// ============================================================================
// LAB 32: chem-solutions — Raoult's Law & Non-Ideal Azeotrope Explorer
// ============================================================================
function initRaoultLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { mode: 'ideal', pA0: 420, pB0: 220, xA: 0.4 };
  const state = { ...defaults };

  const seg = buildSegmented(
    controlsEl,
    [
      { label: 'Ideal Solution', value: 'ideal' },
      { label: 'Pos. Dev (Ethanol+H₂O)', value: 'pos' },
      { label: 'Neg. Dev (HNO₃+H₂O)', value: 'neg' },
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
      { key: 'pA0', label: 'Pure Vapor P°_A', min: 100, max: 600, step: 10, value: state.pA0, format: (v) => `${v} mmHg` },
      { key: 'pB0', label: 'Pure Vapor P°_B', min: 100, max: 600, step: 10, value: state.pB0, format: (v) => `${v} mmHg` },
      { key: 'xA', label: 'Liquid Mole Frac x_A', min: 0, max: 1, step: 0.02, value: state.xA, format: (v) => v.toFixed(2) },
    ],
    (key, val) => {
      state[key] = val;
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'ptot', label: 'Total Pressure P_total' },
    { key: 'partial', label: 'Partial P_A / P_B' },
    { key: 'vapor', label: 'Vapor Frac y_A' },
    { key: 'azeo', label: 'Azeotrope & Mix' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 260);
    clearCanvas(ctx, w, h, pal);

    const { mode, pA0, pB0, xA } = state;
    const alpha = mode === 'pos' ? 1.35 : mode === 'neg' ? -1.35 : 0;

    const evalAt = (x) => {
      const xb = 1 - x;
      const pA_id = x * pA0;
      const pB_id = xb * pB0;
      const pT_id = pA_id + pB_id;
      const pA = pA_id * Math.exp(alpha * xb * xb);
      const pB = pB_id * Math.exp(alpha * x * x);
      const pT = pA + pB;
      return { pA_id, pB_id, pT_id, pA, pB, pT };
    };

    // Sample curve to find maxY and any interior azeotrope extremum
    const samples = 140;
    let maxP = Math.max(pA0, pB0);
    let azX = null;
    let azP = null;
    let prevPt = null;
    const pts = [];
    for (let i = 0; i <= samples; i++) {
      const x = i / samples;
      const res = evalAt(x);
      if (res.pT > maxP) maxP = res.pT;
      pts.push({ x, ...res });
      if (mode !== 'ideal' && i >= 2) {
        const pPrev = pts[i - 2].pT;
        const pMid = pts[i - 1].pT;
        const pCur = res.pT;
        if (mode === 'pos' && pMid > pPrev && pMid > pCur) {
          azX = pts[i - 1].x;
          azP = pMid;
        } else if (mode === 'neg' && pMid < pPrev && pMid < pCur) {
          azX = pts[i - 1].x;
          azP = pMid;
        }
      }
      prevPt = res;
    }
    void prevPt;

    const yMax = Math.max(600, Math.ceil((maxP * 1.12) / 100) * 100);

    // Split layout: left plot (~73%), right Liquid vs Vapor composition bar (~27%)
    const padL = 48;
    const padT = 36;
    const padB = 34;
    const barPanelW = Math.min(138, Math.max(96, Math.round(w * 0.24)));
    const padR = barPanelW + 18;
    const plotW = Math.max(140, w - padL - padR);
    const plotH = Math.max(100, h - padT - padB);

    const toX = (x) => padL + x * plotW;
    const toY = (p) => h - padB - (p / yMax) * plotH;

    // Plot box & grid
    ctx.fillStyle = pal.surface;
    ctx.fillRect(padL, padT, plotW, plotH);

    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    for (let i = 1; i <= 4; i++) {
      const gx = padL + (i / 4) * plotW;
      const gy = padT + (i / 4) * plotH;
      ctx.beginPath();
      ctx.moveTo(gx, padT);
      ctx.lineTo(gx, h - padB);
      ctx.moveTo(padL, gy);
      ctx.lineTo(padL + plotW, gy);
      ctx.stroke();
    }

    // Deviation shaded band between actual P_total and ideal P_total
    if (mode !== 'ideal') {
      ctx.save();
      ctx.fillStyle = withAlpha(mode === 'pos' ? pal.danger : pal.success, 0.11);
      ctx.beginPath();
      for (let i = 0; i <= samples; i++) {
        const px = toX(pts[i].x);
        const py = toY(pts[i].pT);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      for (let i = samples; i >= 0; i--) {
        ctx.lineTo(toX(pts[i].x), toY(pts[i].pT_id));
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Ideal dashed reference lines (P_A, P_B, P_total)
    ctx.save();
    ctx.setLineDash([4, 3]);
    ctx.strokeStyle = withAlpha(pal.inkMuted, 0.65);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(pB0));
    ctx.lineTo(toX(1), toY(pA0));
    ctx.moveTo(toX(0), toY(0));
    ctx.lineTo(toX(1), toY(pA0));
    ctx.moveTo(toX(0), toY(pB0));
    ctx.lineTo(toX(1), toY(0));
    ctx.stroke();
    ctx.restore();

    // Actual P_A and P_B curves
    const strokeSeries = (prop, color, width, dash = null) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      if (dash) ctx.setLineDash(dash);
      ctx.beginPath();
      for (let i = 0; i <= samples; i++) {
        const px = toX(pts[i].x);
        const py = toY(pts[i][prop]);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    };

    strokeSeries('pA', pal.inkSecondary, 1.6);
    strokeSeries('pB', withAlpha(pal.inkSecondary, 0.72), 1.6, [6, 3]);
    strokeSeries('pT', mode === 'pos' ? pal.danger : mode === 'neg' ? pal.success : pal.ink, 2.4);

    // Azeotrope peak/valley marker
    if (azX != null && azP != null) {
      const ax = toX(azX);
      const ay = toY(azP);
      const azCol = mode === 'pos' ? pal.danger : pal.success;
      drawDot(ctx, ax, ay, 4.5, azCol, pal.surface, 1.5);
      ctx.fillStyle = azCol;
      ctx.font = `700 8.5px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = mode === 'pos' ? 'bottom' : 'top';
      ctx.fillText(`Azeotrope (${azX.toFixed(2)})`, ax, mode === 'pos' ? ay - 6 : ay + 6);
    }

    // Active vertical cursor at x_A
    const cur = evalAt(xA);
    const yA = cur.pT > 1e-9 ? cur.pA / cur.pT : xA;
    const yB = 1 - yA;
    const cx = toX(xA);

    ctx.save();
    ctx.strokeStyle = withAlpha(pal.ink, 0.45);
    ctx.setLineDash([2, 2]);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx, padT);
    ctx.lineTo(cx, h - padB);
    ctx.stroke();
    ctx.restore();

    drawDot(ctx, cx, toY(cur.pA), 3.8, pal.inkSecondary, pal.surface, 1.2);
    drawDot(ctx, cx, toY(cur.pB), 3.8, pal.surface, pal.inkSecondary, 1.5);
    drawDot(ctx, cx, toY(cur.pT), 5.2, pal.ink, pal.surface, 1.7);

    // Plot border & axis labels
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.3;
    ctx.strokeRect(padL, padT, plotW, plotH);

    ctx.fillStyle = pal.inkMuted;
    ctx.font = `500 9px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${yMax}`, padL - 6, padT + 4);
    ctx.fillText(`${Math.round(yMax / 2)}`, padL - 6, padT + plotH / 2);
    ctx.fillText('0', padL - 6, h - padB);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('x_A=0', padL + 4, h - padB + 5);
    ctx.fillText('0.5', padL + plotW / 2, h - padB + 5);
    ctx.fillText('x_A=1', padL + plotW - 4, h - padB + 5);
    ctx.fillStyle = pal.inkSecondary;
    ctx.fillText('Mole Fraction x_A (x_B = 1 − x_A)', padL + plotW / 2, h - padB + 17);

    // Pure endpoint tags
    ctx.fillStyle = pal.inkSecondary;
    ctx.font = `600 8.5px ${FONT_MONO}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`P°_B`, padL + 4, toY(pB0) - 3);
    ctx.textAlign = 'right';
    ctx.fillText(`P°_A`, padL + plotW - 4, toY(pA0) - 3);

    // ---------------- RIGHT INSET: Liquid x_A vs Vapor y_A ----------------
    const rX = padL + plotW + 14;
    const rW = w - rX - 12;
    const rT = padT;
    const rH = plotH;

    ctx.fillStyle = pal.surface;
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1.1;
    ctx.fillRect(rX, rT, rW, rH);
    ctx.strokeRect(rX, rT, rW, rH);

    ctx.fillStyle = pal.inkSecondary;
    ctx.font = `700 9px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('PHASE COMP.', rX + rW / 2, rT + 7);

    const drawCompBar = (bx, label, fracA, accent) => {
      const bw = Math.min(26, Math.max(18, Math.floor((rW - 28) / 2)));
      const bTop = rT + 26;
      const bH = Math.max(60, rH - 56);
      const hA = bH * fracA;

      ctx.fillStyle = withAlpha(pal.inkMuted, 0.16);
      ctx.fillRect(bx, bTop, bw, bH);
      ctx.fillStyle = accent;
      ctx.fillRect(bx, bTop + bH - hA, bw, hA);
      ctx.strokeStyle = pal.borderStrong;
      ctx.lineWidth = 1.1;
      ctx.strokeRect(bx, bTop, bw, bH);

      ctx.fillStyle = pal.ink;
      ctx.font = `700 8.5px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(label, bx + bw / 2, bTop + bH + 5);
      ctx.fillStyle = pal.inkSecondary;
      ctx.fillText(`${(fracA * 100).toFixed(0)}%A`, bx + bw / 2, bTop + bH + 16);
    };

    const bw = Math.min(26, Math.max(18, Math.floor((rW - 28) / 2)));
    const gap = Math.max(8, Math.floor((rW - bw * 2) / 3));
    drawCompBar(rX + gap, 'Liq', xA, withAlpha(pal.ink, 0.8));
    drawCompBar(rX + gap * 2 + bw, 'Vap', yA, pal.success);

    // Header pills
    drawPillTag(ctx, 12, 8, `— P_total · — P_A · -- P_B · ┄ Ideal`, pal, 'left');
    const modeBadge = mode === 'ideal' ? 'IDEAL (ΔH=0)' : mode === 'pos' ? 'POSITIVE DEV (+ΔH)' : 'NEGATIVE DEV (−ΔH)';
    drawPillTag(ctx, w - 12, 8, modeBadge, pal, 'right', mode === 'pos' ? pal.danger : mode === 'neg' ? pal.success : pal.ink);

    // KPIs
    const azText =
      mode === 'ideal'
        ? 'No Azeotrope'
        : mode === 'pos'
          ? 'Min-Boiling Azeotrope'
          : 'Max-Boiling Azeotrope';
    const mixText = mode === 'ideal' ? 'ΔH_mix = 0, ΔV_mix = 0' : mode === 'pos' ? 'ΔH > 0, ΔV > 0 (A-B weak)' : 'ΔH < 0, ΔV < 0 (A-B strong)';

    kpis.set('ptot', `${cur.pT.toFixed(1)} mmHg`, `Ideal = ${cur.pT_id.toFixed(1)} mmHg`);
    kpis.set('partial', `${cur.pA.toFixed(0)} / ${cur.pB.toFixed(0)}`, `mmHg (P_A / P_B)`);
    kpis.set('vapor', `y_A = ${yA.toFixed(3)}`, `y_B = ${yB.toFixed(3)} · Liq x_A = ${xA.toFixed(2)}`, 'success');
    kpis.set('azeo', azText, mixText, mode === 'pos' ? 'danger' : mode === 'neg' ? 'success' : undefined);
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults);
      seg.setActive(state.mode);
      sliders.pA0.setValue(state.pA0);
      sliders.pB0.setValue(state.pB0);
      sliders.xA.setValue(state.xA);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 33: chem-bonding — Interactive VSEPR 3D Geometry & Lone-Pair Lab
// ============================================================================
function initVseprLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const VSEPR_TABLE = {
    '2-0': { sn: 2, hyb: 'sp', eGeom: 'Linear', shape: 'Linear', angle: '180°', polar: false, ex: 'BeCl₂, CO₂' },
    '3-0': { sn: 3, hyb: 'sp²', eGeom: 'Trigonal Planar', shape: 'Trigonal Planar', angle: '120°', polar: false, ex: 'BF₃, SO₃' },
    '2-1': { sn: 3, hyb: 'sp²', eGeom: 'Trigonal Planar', shape: 'Bent / V-Shape', angle: '<120° (~119°)', polar: true, ex: 'SO₂, SnCl₂' },
    '4-0': { sn: 4, hyb: 'sp³', eGeom: 'Tetrahedral', shape: 'Tetrahedral', angle: '109.5°', polar: false, ex: 'CH₄, CCl₄' },
    '3-1': { sn: 4, hyb: 'sp³', eGeom: 'Tetrahedral', shape: 'Trigonal Pyramidal', angle: '107°', polar: true, ex: 'NH₃, PCl₃' },
    '2-2': { sn: 4, hyb: 'sp³', eGeom: 'Tetrahedral', shape: 'Bent / V-Shape', angle: '104.5°', polar: true, ex: 'H₂O, OF₂' },
    '5-0': { sn: 5, hyb: 'sp³d', eGeom: 'Trig. Bipyramidal', shape: 'Trig. Bipyramidal', angle: '90°, 120°', polar: false, ex: 'PCl₅' },
    '4-1': { sn: 5, hyb: 'sp³d', eGeom: 'Trig. Bipyramidal', shape: 'Seesaw', angle: '<90°, <120°', polar: true, ex: 'SF₄' },
    '3-2': { sn: 5, hyb: 'sp³d', eGeom: 'Trig. Bipyramidal', shape: 'T-Shaped', angle: '<90° (~87.5°)', polar: true, ex: 'ClF₃, BrF₃' },
    '2-3': { sn: 5, hyb: 'sp³d', eGeom: 'Trig. Bipyramidal', shape: 'Linear', angle: '180°', polar: false, ex: 'XeF₂, I₃⁻' },
    '6-0': { sn: 6, hyb: 'sp³d²', eGeom: 'Octahedral', shape: 'Octahedral', angle: '90°', polar: false, ex: 'SF₆' },
    '5-1': { sn: 6, hyb: 'sp³d²', eGeom: 'Octahedral', shape: 'Square Pyramidal', angle: '<90° (~84.8°)', polar: true, ex: 'BrF₅, IF₅' },
    '4-2': { sn: 6, hyb: 'sp³d²', eGeom: 'Octahedral', shape: 'Square Planar', angle: '90°', polar: false, ex: 'XeF₄, ICl₄⁻' },
    '3-3': { sn: 6, hyb: 'sp³d²', eGeom: 'Octahedral', shape: 'T-Shaped (AB₃E₃)', angle: '<90°', polar: true, ex: 'Theoretical AB₃E₃' },
  };

  // Canonical 3D site directions (lone pairs assigned to minimal-repulsion sites first)
  function getSites(bp, lp) {
    const sn = bp + lp;
    let dirs = [];
    if (sn === 2) {
      dirs = [
        [-1, 0, 0],
        [1, 0, 0],
      ];
    } else if (sn === 3) {
      // Top site is first (so LP sits cleanly at top for Bent)
      dirs = [
        [0, 1, 0],
        [-Math.sqrt(3) / 2, -0.5, 0],
        [Math.sqrt(3) / 2, -0.5, 0],
      ];
    } else if (sn === 4) {
      // Top axial + 3 basal tripod (front-left, front-right, back)
      const s = 1 / Math.sqrt(3);
      const r = Math.sqrt(8 / 9);
      dirs = [
        [0, 1, 0],
        [r * Math.cos(Math.PI / 6), -1 / 3, r * Math.sin(Math.PI / 6)],
        [-r * Math.cos(Math.PI / 6), -1 / 3, r * Math.sin(Math.PI / 6)],
        [0, -1 / 3, -r],
      ];
      void s;
    } else if (sn === 5) {
      // Equatorial sites FIRST (per Bent's Rule / VSEPR: LPs always occupy equatorial!)
      dirs = [
        [1, 0, 0],
        [-0.5, 0, Math.sqrt(3) / 2],
        [-0.5, 0, -Math.sqrt(3) / 2],
        [0, 1, 0],
        [0, -1, 0],
      ];
    } else {
      // SN = 6 Octahedral: Bottom & Top trans sites first for LPs (so LP=2 => Square Planar!)
      dirs = [
        [0, -1, 0],
        [0, 1, 0],
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
      ];
    }
    return dirs.map((d, idx) => ({
      v: d,
      kind: idx < lp ? 'lp' : 'bp',
    }));
  }

  const defaults = { bp: 4, lp: 1, yaw: 24 };
  const state = { ...defaults };

  const seg = buildSegmented(
    controlsEl,
    [
      { label: 'CH₄ (4+0)', value: '4-0' },
      { label: 'NH₃ (3+1)', value: '3-1' },
      { label: 'H₂O (2+2)', value: '2-2' },
      { label: 'SF₄ (4+1)', value: '4-1' },
      { label: 'XeF₄ (4+2)', value: '4-2' },
    ],
    '4-1',
    (key) => {
      const [b, l] = key.split('-').map(Number);
      state.bp = b;
      state.lp = l;
      sliders.bp.setValue(b);
      sliders.lp.setValue(l);
      draw();
    }
  );

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'bp', label: 'Bond Pairs (BP)', min: 2, max: 6, step: 1, value: state.bp, format: (v) => `${v}` },
      { key: 'lp', label: 'Lone Pairs (LP)', min: 0, max: 3, step: 1, value: state.lp, format: (v) => `${v}` },
      { key: 'yaw', label: '3D View Yaw', min: -180, max: 180, step: 5, value: state.yaw, format: (v) => `${v}°` },
    ],
    (key, val) => {
      state[key] = val;
      if (state.bp + state.lp > 6) {
        if (key === 'bp') {
          state.lp = Math.max(0, 6 - state.bp);
          sliders.lp.setValue(state.lp);
        } else if (key === 'lp') {
          state.bp = Math.max(2, 6 - state.lp);
          sliders.bp.setValue(state.bp);
        }
      }
      seg.setActive(`${state.bp}-${state.lp}`);
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'shape', label: 'Molecular Shape' },
    { key: 'hyb', label: 'Hybridization' },
    { key: 'angle', label: 'Bond Angle' },
    { key: 'pol', label: 'Polarity & NCERT' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 260);
    clearCanvas(ctx, w, h, pal);

    const { bp, lp, yaw } = state;
    const key = `${bp}-${lp}`;
    const info = VSEPR_TABLE[key] || VSEPR_TABLE['4-0'];

    const panelW = Math.min(185, Math.max(136, Math.round(w * 0.34)));
    const cx = Math.round((w - panelW) * 0.5);
    const cy = Math.round(h * 0.54);
    const bondLen = Math.min(74, Math.max(54, Math.min(w - panelW, h) * 0.28));

    // 3D rotation matrix (yaw around Y, slight pitch around X for crisp depth perception)
    const yawRad = (yaw * Math.PI) / 180;
    const pitchRad = (16 * Math.PI) / 180;
    const cyaw = Math.cos(yawRad);
    const syaw = Math.sin(yawRad);
    const cp = Math.cos(pitchRad);
    const sp = Math.sin(pitchRad);

    const project = ([x, y, z]) => {
      const rx = x * cyaw + z * syaw;
      const rz1 = -x * syaw + z * cyaw;
      const ry = y * cp - rz1 * sp;
      const rz = y * sp + rz1 * cp;
      const persp = 1 / (1 - rz * 0.18);
      return {
        x: cx + rx * bondLen * persp,
        y: cy - ry * bondLen * persp,
        z: rz,
        scale: persp,
      };
    };

    const sites = getSites(bp, lp).map((s) => ({
      ...s,
      p: project(s.v),
    }));

    // Subtle reference sphere ring around molecule
    ctx.save();
    ctx.strokeStyle = withAlpha(pal.borderStrong, 0.55);
    ctx.setLineDash([3, 4]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, bondLen * 1.04, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Sort back-to-front by z (including central atom at z = 0)
    const renderItems = [
      ...sites.map((s) => ({ type: s.kind, p: s.p, z: s.p.z })),
      { type: 'center', p: { x: cx, y: cy, z: 0, scale: 1 }, z: 0 },
    ].sort((a, b) => a.z - b.z);

    const drawBond = (p) => {
      const dx = p.x - cx;
      const dy = p.y - cy;
      const dist = Math.hypot(dx, dy);
      if (dist < 2) return;
      const ux = dx / dist;
      const uy = dy / dist;
      const nx = -uy;
      const ny = ux;

      const xStart = cx + ux * 14;
      const yStart = cy + uy * 14;
      const xEnd = p.x - ux * 11;
      const yEnd = p.y - uy * 11;

      if (p.z > 0.2) {
        // Front bond: Solid tapered wedge!
        const halfW = 5.5;
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(xStart, yStart);
        ctx.lineTo(xEnd + nx * halfW, yEnd + ny * halfW);
        ctx.lineTo(xEnd - nx * halfW, yEnd - ny * halfW);
        ctx.closePath();
        ctx.fill();
      } else if (p.z < -0.2) {
        // Back bond: Dashed hashed wedge!
        const steps = 6;
        ctx.strokeStyle = pal.inkSecondary;
        ctx.lineWidth = 1.6;
        for (let i = 1; i <= steps; i++) {
          const frac = i / steps;
          const bx = xStart + (xEnd - xStart) * frac;
          const by = yStart + (yEnd - yStart) * frac;
          const hw = 1.4 + frac * 4.2;
          ctx.beginPath();
          ctx.moveTo(bx + nx * hw, by + ny * hw);
          ctx.lineTo(bx - nx * hw, by - ny * hw);
          ctx.stroke();
        }
      } else {
        // In-plane crisp bond
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(xStart, yStart);
        ctx.lineTo(xEnd, yEnd);
        ctx.stroke();
      }
    };

    const drawLonePairLobe = (p) => {
      const dx = p.x - cx;
      const dy = p.y - cy;
      const dist = Math.hypot(dx, dy);
      const ang = Math.atan2(dy, dx);
      const lobeLen = Math.max(42, dist * 0.88);
      const lobeW = 19 * p.scale;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ang);
      ctx.fillStyle = withAlpha(pal.ink, pal.isDark ? 0.18 : 0.1);
      ctx.strokeStyle = withAlpha(pal.inkSecondary, 0.72);
      ctx.setLineDash([3, 2]);
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(10, 0);
      ctx.bezierCurveTo(lobeLen * 0.45, -lobeW, lobeLen, -lobeW * 0.85, lobeLen, 0);
      ctx.bezierCurveTo(lobeLen, lobeW * 0.85, lobeLen * 0.45, lobeW, 10, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Pair of non-bonding electrons (••) inside lobe
      ctx.setLineDash([]);
      drawDot(ctx, lobeLen * 0.68, -4.2, 2.5, pal.ink, pal.surface, 0.9);
      drawDot(ctx, lobeLen * 0.68, 4.2, 2.5, pal.ink, pal.surface, 0.9);
      ctx.restore();
    };

    for (const item of renderItems) {
      if (item.type === 'center') {
        // Central Atom A
        drawDot(ctx, cx, cy, 15, pal.ink, pal.surface, 2.2);
        ctx.fillStyle = pal.surface;
        ctx.font = `700 11px ${FONT_MONO}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('A', cx, cy + 0.5);
      } else if (item.type === 'bp') {
        drawBond(item.p);
        const rAtom = Math.max(8, 11.2 * item.p.scale);
        drawDot(ctx, item.p.x, item.p.y, rAtom, pal.surface, pal.ink, 2.0);
        ctx.fillStyle = pal.ink;
        ctx.font = `700 9.5px ${FONT_MONO}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('B', item.p.x, item.p.y + 0.5);
      } else {
        drawLonePairLobe(item.p);
      }
    }

    // Legend under 3D molecule
    ctx.fillStyle = pal.inkMuted;
    ctx.font = `500 8.8px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText('▲ Front wedge  ·  ≡ Back dash  ·  (••) Lone pair', cx, h - 8);

    // ---------------- RIGHT SPEC CARD ----------------
    const rX = w - panelW - 8;
    const rY = 38;
    const rW = panelW;
    const rH = h - 50;

    ctx.fillStyle = pal.surface;
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1.2;
    ctx.fillRect(rX, rY, rW, rH);
    ctx.strokeRect(rX, rY, rW, rH);

    const rows = [
      ['FORMULA', `AB${bp}${lp > 0 ? `E${lp}` : ''}  (SN = ${info.sn})`],
      ['HYBRID.', info.hyb],
      ['e⁻ GEOM', info.eGeom],
      ['SHAPE', info.shape],
      ['ANGLE', info.angle],
      ['DIPOLE', info.polar ? 'Polar (μ ≠ 0)' : 'Non-Polar (μ = 0)'],
      ['NCERT', info.ex],
    ];

    let curY = rY + 12;
    const rowStep = Math.floor((rH - 18) / rows.length);
    for (const [lbl, val] of rows) {
      ctx.fillStyle = pal.inkMuted;
      ctx.font = `600 8.2px ${FONT_MONO}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(lbl, rX + 9, curY);

      ctx.fillStyle = lbl === 'SHAPE' ? pal.ink : lbl === 'DIPOLE' ? (info.polar ? pal.danger : pal.success) : pal.inkSecondary;
      ctx.font = `${lbl === 'SHAPE' || lbl === 'HYBRID.' ? '700' : '600'} 9.5px ${FONT_MONO}`;
      ctx.fillText(val, rX + 9, curY + 10);
      curY += rowStep;
    }

    // Header pills
    drawPillTag(ctx, 12, 8, `VSEPR · SN = ${bp} BP + ${lp} LP = ${info.sn}`, pal, 'left');
    drawPillTag(ctx, w - 12, 8, `${info.hyb} · ${info.shape}`, pal, 'right', pal.ink);

    // KPIs
    kpis.set('shape', info.shape, `e⁻ Geometry: ${info.eGeom}`);
    kpis.set('hyb', info.hyb, `Steric Number SN = ${info.sn}`);
    kpis.set('angle', info.angle, lp > 0 ? 'Compressed by LP repulsion' : 'Ideal symmetric angle');
    kpis.set('pol', info.polar ? 'Polar (μ ≠ 0)' : 'Non-Polar (μ = 0)', `Ex: ${info.ex}`, info.polar ? 'danger' : 'success');
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults);
      seg.setActive('4-1');
      sliders.bp.setValue(state.bp);
      sliders.lp.setValue(state.lp);
      sliders.yaw.setValue(state.yaw);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 34: math-matrices — 2x2 Matrix Transformation & Determinant Area Lab
// ============================================================================
function initMatricesLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const PRESETS = {
    identity: { a: 1, b: 0, c: 0, d: 1 },
    rot45: { a: 0.71, b: -0.71, c: 0.71, d: 0.71 },
    shear: { a: 1, b: 1.2, c: 0, d: 1 },
    singular: { a: 1.5, b: 1.0, c: 0.75, d: 0.5 },
    reflect: { a: 1, b: 0, c: 0, d: -1 },
  };

  const defaults = { preset: 'custom', a: 1.4, b: 0.6, c: 0.3, d: 1.2 };
  const state = { ...defaults };

  const seg = buildSegmented(
    controlsEl,
    [
      { label: 'Identity', value: 'identity' },
      { label: 'Rotation 45°', value: 'rot45' },
      { label: 'Shear', value: 'shear' },
      { label: 'Singular det=0', value: 'singular' },
      { label: 'Reflection det<0', value: 'reflect' },
    ],
    state.preset,
    (key) => {
      const p = PRESETS[key];
      if (!p) return;
      state.preset = key;
      state.a = p.a;
      state.b = p.b;
      state.c = p.c;
      state.d = p.d;
      sliders.a.setValue(p.a);
      sliders.b.setValue(p.b);
      sliders.c.setValue(p.c);
      sliders.d.setValue(p.d);
      draw();
    }
  );

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'a', label: 'a (Aî · x)', min: -2.5, max: 2.5, step: 0.05, value: state.a, format: (v) => v.toFixed(2) },
      { key: 'b', label: 'b (Aĵ · x)', min: -2.5, max: 2.5, step: 0.05, value: state.b, format: (v) => v.toFixed(2) },
      { key: 'c', label: 'c (Aî · y)', min: -2.5, max: 2.5, step: 0.05, value: state.c, format: (v) => v.toFixed(2) },
      { key: 'd', label: 'd (Aĵ · y)', min: -2.5, max: 2.5, step: 0.05, value: state.d, format: (v) => v.toFixed(2) },
    ],
    (key, val) => {
      state[key] = val;
      state.preset = 'custom';
      seg.setActive('custom');
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'det', label: 'Determinant det(A)' },
    { key: 'tr', label: 'Trace tr(A)' },
    { key: 'inv', label: 'Invertibility' },
    { key: 'orient', label: 'Area & Orientation' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 260);
    clearCanvas(ctx, w, h, pal);

    const { a, b, c, d } = state;
    const det = a * d - b * c;
    const tr = a + d;
    const absDet = Math.abs(det);
    const isSingular = absDet < 0.025;
    const isFlipped = det < -0.025;

    const padX = 16;
    const padT = 34;
    const padB = 14;
    const plotW = w - padX * 2;
    const plotH = h - padT - padB;
    const cx = padX + plotW / 2;
    const cy = padT + plotH / 2;
    const scale = Math.min(plotW / 9.2, plotH / 5.4);

    const toPx = (x, y) => [cx + x * scale, cy - y * scale];

    ctx.fillStyle = pal.surface;
    ctx.fillRect(padX, padT, plotW, plotH);

    ctx.save();
    ctx.beginPath();
    ctx.rect(padX, padT, plotW, plotH);
    ctx.clip();

    // Static background reference grid
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    for (let gx = -6; gx <= 6; gx++) {
      const [px] = toPx(gx, 0);
      ctx.beginPath();
      ctx.moveTo(px, padT);
      ctx.lineTo(px, padT + plotH);
      ctx.stroke();
    }
    for (let gy = -4; gy <= 4; gy++) {
      const [, py] = toPx(0, gy);
      ctx.beginPath();
      ctx.moveTo(padX, py);
      ctx.lineTo(padX + plotW, py);
      ctx.stroke();
    }

    // Transformed coordinate grid (u * Aî + v * Aĵ)
    ctx.strokeStyle = isSingular ? withAlpha(pal.danger, 0.42) : withAlpha(pal.inkMuted, 0.34);
    ctx.lineWidth = isSingular ? 1.5 : 1;
    const span = 5;
    for (let u = -span; u <= span; u++) {
      const [x1, y1] = toPx(u * a - span * b, u * c - span * d);
      const [x2, y2] = toPx(u * a + span * b, u * c + span * d);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
    for (let v = -span; v <= span; v++) {
      const [x1, y1] = toPx(-span * a + v * b, -span * c + v * d);
      const [x2, y2] = toPx(span * a + v * b, span * c + v * d);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    // Principal axes
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(padX, cy);
    ctx.lineTo(padX + plotW, cy);
    ctx.moveTo(cx, padT);
    ctx.lineTo(cx, padT + plotH);
    ctx.stroke();

    // Original unit square [0,1]x[0,1] dashed outline
    const [u0x, u0y] = toPx(0, 0);
    const [u1x, u1y] = toPx(1, 0);
    const [u2x, u2y] = toPx(1, 1);
    const [u3x, u3y] = toPx(0, 1);
    ctx.save();
    ctx.strokeStyle = withAlpha(pal.inkMuted, 0.8);
    ctx.setLineDash([4, 3]);
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(u0x, u0y);
    ctx.lineTo(u1x, u1y);
    ctx.lineTo(u2x, u2y);
    ctx.lineTo(u3x, u3y);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();

    // Transformed unit parallelogram
    const [p0x, p0y] = toPx(0, 0);
    const [p1x, p1y] = toPx(a, c);
    const [p2x, p2y] = toPx(a + b, c + d);
    const [p3x, p3y] = toPx(b, d);

    const paraCol = isSingular ? pal.danger : isFlipped ? pal.danger : pal.success;
    ctx.fillStyle = withAlpha(paraCol, 0.22);
    ctx.strokeStyle = paraCol;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(p0x, p0y);
    ctx.lineTo(p1x, p1y);
    ctx.lineTo(p2x, p2y);
    ctx.lineTo(p3x, p3y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Basis vectors Aî = (a, c) and Aĵ = (b, d)
    const drawBasis = (tx, ty, color, label) => {
      if (Math.hypot(tx - p0x, ty - p0y) > 4) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(p0x, p0y);
        ctx.lineTo(tx, ty);
        ctx.stroke();
        drawArrowHead(ctx, p0x, p0y, tx, ty, 7.5, color);
      } else {
        drawDot(ctx, tx, ty, 3.5, color, pal.surface, 1.2);
      }
      ctx.fillStyle = color;
      ctx.font = `700 9.5px ${FONT_MONO}`;
      ctx.textAlign = tx >= p0x ? 'left' : 'right';
      ctx.textBaseline = ty <= p0y ? 'bottom' : 'top';
      ctx.fillText(label, tx + (tx >= p0x ? 6 : -6), ty + (ty <= p0y ? -4 : 4));
    };

    drawBasis(p1x, p1y, pal.ink, `Aî(${a.toFixed(1)},${c.toFixed(1)})`);
    drawBasis(p3x, p3y, pal.inkSecondary, `Aĵ(${b.toFixed(1)},${d.toFixed(1)})`);

    // Area label inside parallelogram (or singular collapse banner)
    if (!isSingular) {
      const mx = (p0x + p2x) / 2;
      const my = (p0y + p2y) / 2;
      ctx.fillStyle = paraCol;
      ctx.font = `700 9.5px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`|det|=${absDet.toFixed(2)}`, mx, my);
    } else {
      ctx.fillStyle = pal.danger;
      ctx.font = `700 10px ${FONT_MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText('SINGULAR COLLAPSE (Area = 0 · Rank ≤ 1)', cx, padT + plotH - 8);
    }

    // Matrix bracket readout top-left inside plot
    const mX = padX + 12;
    const mY = padT + 10;
    ctx.fillStyle = withAlpha(pal.surface, 0.88);
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1;
    ctx.fillRect(mX, mY, 108, 42);
    ctx.strokeRect(mX, mY, 108, 42);

    ctx.fillStyle = pal.ink;
    ctx.font = `700 10px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(a.toFixed(2), mX + 52, mY + 13);
    ctx.fillText(b.toFixed(2), mX + 100, mY + 13);
    ctx.fillText(c.toFixed(2), mX + 52, mY + 29);
    ctx.fillText(d.toFixed(2), mX + 100, mY + 29);

    ctx.restore();

    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.3;
    ctx.strokeRect(padX, padT, plotW, plotH);

    // Header pills
    drawPillTag(ctx, 12, 8, `Unit Square Area 1 → Parallelogram |det(A)| = ${absDet.toFixed(2)}`, pal, 'left');
    drawPillTag(
      ctx,
      w - 12,
      8,
      isSingular ? 'SINGULAR (det = 0)' : isFlipped ? 'REFLECTED (det < 0)' : 'INVERTIBLE (det > 0)',
      pal,
      'right',
      paraCol
    );

    // KPIs
    const rank = !isSingular ? 2 : Math.hypot(a, b, c, d) < 1e-4 ? 0 : 1;
    kpis.set('det', `${det >= 0 ? '+' : '−'}${absDet.toFixed(2)}`, `ad − bc · Area scale ${absDet.toFixed(2)}×`, isSingular || isFlipped ? 'danger' : 'success');
    kpis.set('tr', `${tr >= 0 ? '+' : '−'}${Math.abs(tr).toFixed(2)}`, `a + d = λ₁ + λ₂`);
    kpis.set('inv', isSingular ? 'Singular (No A⁻¹)' : 'Invertible (∃ A⁻¹)', `Rank(A) = ${rank}`, isSingular ? 'danger' : 'success');
    kpis.set(
      'orient',
      isSingular ? 'Collapsed to Line/Pt' : isFlipped ? 'Orientation Reversed' : 'Orientation Preserved',
      isSingular ? 'Columns linearly dependent' : isFlipped ? 'det(A) < 0 flips handedness' : 'det(A) > 0 keeps CCW'
    );
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults);
      seg.setActive(state.preset);
      sliders.a.setValue(state.a);
      sliders.b.setValue(state.b);
      sliders.c.setValue(state.c);
      sliders.d.setValue(state.d);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 35: math-circles — Two Circles Common Tangents & Radical Axis Lab
// ============================================================================
function initCirclesLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { r1: 3.0, r2: 2.0, d: 6.5 };
  const state = { ...defaults };

  const seg = buildSegmented(
    controlsEl,
    [
      { label: 'Disjoint (4)', value: 'disjoint' },
      { label: 'Ext. Touch (3)', value: 'ext' },
      { label: 'Orthogonal (2)', value: 'ortho' },
      { label: 'Int. Touch (1)', value: 'int' },
      { label: 'Nested (0)', value: 'nested' },
    ],
    'disjoint',
    (mode) => {
      const { r1, r2 } = state;
      if (mode === 'disjoint') state.d = Math.min(12, Math.round((r1 + r2 + 1.5) * 10) / 10);
      else if (mode === 'ext') state.d = Math.min(12, Math.round((r1 + r2) * 10) / 10);
      else if (mode === 'ortho') state.d = Math.min(12, Math.round(Math.hypot(r1, r2) * 10) / 10);
      else if (mode === 'int') state.d = Math.max(0.2, Math.round(Math.abs(r1 - r2) * 10) / 10);
      else state.d = Math.max(0, Math.round(Math.abs(r1 - r2) * 0.45 * 10) / 10);
      sliders.d.setValue(state.d);
      draw();
    }
  );

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'r1', label: 'Radius r₁', min: 1.0, max: 5.0, step: 0.2, value: state.r1, format: (v) => v.toFixed(1) },
      { key: 'r2', label: 'Radius r₂', min: 1.0, max: 5.0, step: 0.2, value: state.r2, format: (v) => v.toFixed(1) },
      { key: 'd', label: 'Center Distance d', min: 0.0, max: 12.0, step: 0.1, value: state.d, format: (v) => v.toFixed(1) },
    ],
    (key, val) => {
      state[key] = val;
      seg.setActive('');
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'tangents', label: 'Common Tangents' },
    { key: 'pos', label: 'Relative Position' },
    { key: 'rad', label: 'Radical Axis (S₁−S₂=0)' },
    { key: 'ortho', label: 'Orthogonality Check' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 260);
    clearCanvas(ctx, w, h, pal);

    const { r1, r2, d } = state;
    const sumR = r1 + r2;
    const diffR = Math.abs(r1 - r2);
    const eps = 0.07;

    // Classify configuration
    let nDirect = 0;
    let nTrans = 0;
    let posLabel = 'Disjoint Exterior';
    if (d <= eps && diffR <= eps) {
      nDirect = Infinity;
      nTrans = 0;
      posLabel = 'Coincident Circles';
    } else if (d > sumR + eps) {
      nDirect = 2;
      nTrans = 2;
      posLabel = 'Disjoint Exterior';
    } else if (Math.abs(d - sumR) <= eps) {
      nDirect = 2;
      nTrans = 1;
      posLabel = 'Externally Touching';
    } else if (d > diffR + eps) {
      nDirect = 2;
      nTrans = 0;
      posLabel = 'Intersecting (2 pts)';
    } else if (Math.abs(d - diffR) <= eps && d > eps) {
      nDirect = 1;
      nTrans = 0;
      posLabel = 'Internally Touching';
    } else {
      nDirect = 0;
      nTrans = 0;
      posLabel = 'One Inside Other';
    }

    const totalT = Number.isFinite(nDirect) ? nDirect + nTrans : Infinity;
    const orthoTarget = Math.hypot(r1, r2);
    const isOrtho = Math.abs(d - orthoTarget) < 0.14;

    // World coords: C1 = (-d/2, 0), C2 = (+d/2, 0)
    const padX = 18;
    const padT = 36;
    const padB = 18;
    const plotW = w - padX * 2;
    const plotH = h - padT - padB;
    const spanX = Math.max(12, d + r1 + r2 + 3.2);
    const spanY = Math.max(8, Math.max(r1, r2) * 2.5 + 1.6);
    const scale = Math.min(plotW / spanX, plotH / spanY);
    const cx = padX + plotW / 2;
    const cy = padT + plotH / 2 + 4;

    const toPx = (wx, wy) => [cx + wx * scale, cy - wy * scale];

    ctx.fillStyle = pal.surface;
    ctx.fillRect(padX, padT, plotW, plotH);

    ctx.save();
    ctx.beginPath();
    ctx.rect(padX, padT, plotW, plotH);
    ctx.clip();

    const c1x = -d / 2;
    const c2x = d / 2;
    const [p1x, p1y] = toPx(c1x, 0);
    const [p2x, p2y] = toPx(c2x, 0);

    // Line of centers
    ctx.save();
    ctx.strokeStyle = pal.borderStrong;
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(padX, cy);
    ctx.lineTo(padX + plotW, cy);
    ctx.stroke();
    ctx.restore();

    // Radical Axis: x_R = (r1² - r2²) / (2d)
    const hasRadical = d > 0.08;
    const xRad = hasRadical ? (r1 * r1 - r2 * r2) / (2 * d) : null;
    if (hasRadical) {
      const [rx] = toPx(xRad, 0);
      ctx.save();
      ctx.strokeStyle = pal.danger;
      ctx.setLineDash([6, 4]);
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(rx, padT + 4);
      ctx.lineTo(rx, padT + plotH - 4);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = pal.danger;
      ctx.font = `700 8.8px ${FONT_MONO}`;
      ctx.textAlign = rx > cx ? 'right' : 'left';
      ctx.textBaseline = 'top';
      ctx.fillText('Radical Axis', rx + (rx > cx ? -5 : 5), padT + 6);
    }

    // Helper to draw an extended tangent line through two world points
    const drawTangentLine = (ax, ay, bx, by, color, dashed = false) => {
      const [x1, y1] = toPx(ax, ay);
      const [x2, y2] = toPx(bx, by);
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy);
      if (len < 1e-3) return;
      const ux = dx / len;
      const uy = dy / len;
      const ext = 36;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      if (dashed) ctx.setLineDash([5, 3]);
      ctx.beginPath();
      ctx.moveTo(x1 - ux * ext, y1 - uy * ext);
      ctx.lineTo(x2 + ux * ext, y2 + uy * ext);
      ctx.stroke();
      ctx.restore();
      drawDot(ctx, x1, y1, 2.8, color, pal.surface, 1);
      drawDot(ctx, x2, y2, 2.8, color, pal.surface, 1);
    };

    // Direct Common Tangents
    if (nDirect === 2 && d > diffR + 1e-4) {
      const cosA = Math.max(-1, Math.min(1, (r1 - r2) / d));
      const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
      for (const sgn of [1, -1]) {
        const nx = cosA;
        const ny = sgn * sinA;
        drawTangentLine(c1x + r1 * nx, r1 * ny, c2x + r2 * nx, r2 * ny, pal.ink, false);
      }
    } else if (nDirect === 1) {
      // Internally touching single vertical direct tangent
      const tx = r1 >= r2 ? c1x + r1 : c1x - r1;
      const [tpx] = toPx(tx, 0);
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(tpx, padT + 6);
      ctx.lineTo(tpx, padT + plotH - 6);
      ctx.stroke();
      drawDot(ctx, tpx, cy, 3.6, pal.ink, pal.surface, 1.2);
    }

    // Transverse Common Tangents
    if (nTrans === 2 && d > sumR + 1e-4) {
      const cosB = Math.max(-1, Math.min(1, (r1 + r2) / d));
      const sinB = Math.sqrt(Math.max(0, 1 - cosB * cosB));
      for (const sgn of [1, -1]) {
        const nx = cosB;
        const ny = sgn * sinB;
        drawTangentLine(c1x + r1 * nx, r1 * ny, c2x - r2 * nx, -r2 * ny, pal.success, true);
      }
    } else if (nTrans === 1) {
      // Externally touching single vertical transverse tangent (coincides with radical axis!)
      const tx = c1x + r1;
      const [tpx] = toPx(tx, 0);
      ctx.strokeStyle = pal.success;
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(tpx, padT + 6);
      ctx.lineTo(tpx, padT + plotH - 6);
      ctx.stroke();
      drawDot(ctx, tpx, cy, 4, pal.success, pal.surface, 1.3);
    }

    // Circles S1 and S2
    ctx.fillStyle = withAlpha(pal.ink, 0.05);
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.arc(p1x, p1y, r1 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = withAlpha(pal.inkSecondary, 0.06);
    ctx.strokeStyle = pal.inkSecondary;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.arc(p2x, p2y, r2 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // If orthogonal, draw right-angle radii to upper intersection point
    let interDeg = null;
    if (d > diffR + 0.01 && d < sumR - 0.01) {
      const cosTheta = Math.max(-1, Math.min(1, (r1 * r1 + r2 * r2 - d * d) / (2 * r1 * r2)));
      interDeg = (Math.acos(cosTheta) * 180) / Math.PI;
      if (isOrtho && xRad != null) {
        const yInt = Math.sqrt(Math.max(0, r1 * r1 - (xRad - c1x) * (xRad - c1x)));
        const [ix, iy] = toPx(xRad, yInt);
        ctx.strokeStyle = pal.success;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(p1x, p1y);
        ctx.lineTo(ix, iy);
        ctx.lineTo(p2x, p2y);
        ctx.stroke();
        drawDot(ctx, ix, iy, 4.2, pal.success, pal.surface, 1.4);
        ctx.fillStyle = pal.success;
        ctx.font = `700 9px ${FONT_MONO}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText('90°', ix, iy - 6);
      }
    }

    // Centers C1, C2
    drawDot(ctx, p1x, p1y, 3.6, pal.ink, pal.surface, 1.3);
    drawDot(ctx, p2x, p2y, 3.6, pal.inkSecondary, pal.surface, 1.3);
    ctx.fillStyle = pal.ink;
    ctx.font = `700 9.5px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('C₁', p1x, p1y + 6);
    ctx.fillStyle = pal.inkSecondary;
    ctx.fillText('C₂', p2x, p2y + 6);

    ctx.restore();

    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.3;
    ctx.strokeRect(padX, padT, plotW, plotH);

    // Header pills
    drawPillTag(ctx, 12, 8, `— Direct (${Number.isFinite(nDirect) ? nDirect : '∞'}) · -- Transv (${nTrans}) · -- Radical Axis`, pal, 'left');
    drawPillTag(
      ctx,
      w - 12,
      8,
      isOrtho ? 'ORTHOGONAL (90°)' : `${Number.isFinite(totalT) ? totalT : '∞'} COMMON TANGENTS`,
      pal,
      'right',
      isOrtho ? pal.success : pal.ink
    );

    // KPIs
    const d2 = d * d;
    const sumSq = r1 * r1 + r2 * r2;
    kpis.set(
      'tangents',
      Number.isFinite(totalT) ? `${totalT}` : '∞',
      Number.isFinite(nDirect) ? `${nDirect} Direct + ${nTrans} Transverse` : 'Identical circles'
    );
    kpis.set('pos', posLabel, `|r₁−r₂|=${diffR.toFixed(1)}, r₁+r₂=${sumR.toFixed(1)}`);
    kpis.set(
      'rad',
      hasRadical ? `x = ${xRad >= 0 ? '+' : '−'}${Math.abs(xRad).toFixed(2)}` : 'Undefined (d = 0)',
      hasRadical ? '⊥ to C₁C₂ (from midpoint)' : 'Concentric circles'
    );
    kpis.set(
      'ortho',
      isOrtho ? 'ORTHOGONAL (90°)' : interDeg != null ? `θ = ${interDeg.toFixed(1)}°` : 'Non-Intersecting',
      `d²=${d2.toFixed(1)} vs r₁²+r₂²=${sumSq.toFixed(1)}`,
      isOrtho ? 'success' : undefined
    );
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults);
      seg.setActive('disjoint');
      sliders.r1.setValue(state.r1);
      sliders.r2.setValue(state.r2);
      sliders.d.setValue(state.d);
      draw();
    },
  });
  draw();
}

// ============================================================================
// LAB 36: math-area — Area Between Two Curves Explorer
// ============================================================================
function initAreaCurvesLab({ canvas, controlsEl, kpiEl, onRegister }) {
  const defaults = { preset: 'parabolas', a: 1.5, m: 1.0 };
  const state = { ...defaults };

  const seg = buildSegmented(
    controlsEl,
    [
      { label: 'Two Parabolas', value: 'parabolas' },
      { label: 'Parabola & Line', value: 'paraline' },
      { label: 'Sin vs Cos [0,π]', value: 'sincos' },
      { label: 'Circle & Chord', value: 'circlechord' },
    ],
    state.preset,
    (v) => {
      state.preset = v;
      draw();
    }
  );

  const sliders = buildSliders(
    controlsEl,
    [
      { key: 'a', label: 'Parameter a / R', min: 0.5, max: 2.5, step: 0.1, value: state.a, format: (v) => v.toFixed(1) },
      { key: 'm', label: 'Slope m / Chord c', min: -2.0, max: 2.0, step: 0.1, value: state.m, format: (v) => v.toFixed(1) },
    ],
    (key, val) => {
      state[key] = val;
      draw();
    }
  );

  const kpis = buildKpiStrip(kpiEl, [
    { key: 'area', label: 'Exact JEE Area' },
    { key: 'formula', label: 'Analytical Formula' },
    { key: 'inter', label: 'Intersection Points' },
    { key: 'check', label: 'Simpson Verify' },
  ]);

  function draw() {
    const pal = getPalette();
    const { ctx, w, h } = setupCanvas(canvas, 260);
    clearCanvas(ctx, w, h, pal);

    const { preset, a, m } = state;

    // Define curves f1(x), f2(x), exact area, domain, viewport, and intersections
    let xMin = -1;
    let xMax = 6;
    let yMin = -1;
    let yMax = 6;
    let lo = 0;
    let hi = 1;
    let f1 = (x) => x;
    let f2 = (x) => x;
    let exactArea = 0;
    let formulaStr = '';
    let eqLabel = '';
    let interPts = [];
    let isCircleMode = false;
    let chordY = 0;

    if (preset === 'parabolas') {
      // y² = 4ax (upper branch y = 2√(ax)) and x² = 4ay (y = x²/(4a))
      lo = 0;
      hi = 4 * a;
      f1 = (x) => (x >= 0 ? 2 * Math.sqrt(a * x) : NaN);
      f2 = (x) => (x * x) / (4 * a);
      exactArea = (16 * a * a) / 3;
      formulaStr = '16a² / 3';
      eqLabel = `y²=${(4 * a).toFixed(1)}x & x²=${(4 * a).toFixed(1)}y`;
      interPts = [
        [0, 0],
        [4 * a, 4 * a],
      ];
      xMin = -0.6 * a;
      xMax = 4.9 * a;
      yMin = -0.6 * a;
      yMax = 4.9 * a;
    } else if (preset === 'paraline') {
      // y = x² and y = m x + a (c = a > 0 ensures 2 real roots always)
      const D = m * m + 4 * a;
      const sqD = Math.sqrt(D);
      lo = (m - sqD) / 2;
      hi = (m + sqD) / 2;
      f1 = (x) => m * x + a;
      f2 = (x) => x * x;
      exactArea = (D * sqD) / 6;
      formulaStr = '(m² + 4c)^(3/2) / 6';
      eqLabel = `y=x² & y=${m.toFixed(1)}x+${a.toFixed(1)}`;
      interPts = [
        [lo, lo * lo],
        [hi, hi * hi],
      ];
      const padSpan = Math.max(1.2, (hi - lo) * 0.25);
      xMin = lo - padSpan;
      xMax = hi + padSpan;
      const maxYVal = Math.max(lo * lo, hi * hi, a) * 1.18 + 0.6;
      yMin = -Math.max(0.8, maxYVal * 0.14);
      yMax = maxYVal;
    } else if (preset === 'sincos') {
      // y = a sin(x) and y = a cos(x) on [0, π]
      lo = 0;
      hi = Math.PI;
      f1 = (x) => a * Math.sin(x);
      f2 = (x) => a * Math.cos(x);
      exactArea = 2 * Math.SQRT2 * a;
      formulaStr = '2√2 · a';
      eqLabel = `y=${a.toFixed(1)}sin(x) & y=${a.toFixed(1)}cos(x)`;
      const xi = Math.PI / 4;
      interPts = [[xi, a * Math.SQRT1_2]];
      xMin = -0.35;
      xMax = Math.PI + 0.35;
      yMin = -a * 1.35;
      yMax = a * 1.35;
    } else {
      // Circle x² + y² = R² (R = a) and horizontal chord y = chordY
      isCircleMode = true;
      const R = a;
      chordY = R * Math.max(-0.78, Math.min(0.78, m / 2.5));
      const xHalf = Math.sqrt(Math.max(0, R * R - chordY * chordY));
      lo = -xHalf;
      hi = xHalf;
      f1 = (x) => (Math.abs(x) <= R ? Math.sqrt(Math.max(0, R * R - x * x)) : NaN);
      f2 = () => chordY;
      const phi = Math.acos(Math.max(-1, Math.min(1, chordY / R)));
      const theta = 2 * phi;
      exactArea = 0.5 * R * R * (theta - Math.sin(theta));
      formulaStr = '½R²(θ − sin θ)';
      eqLabel = `x²+y²=${(R * R).toFixed(2)} & y=${chordY.toFixed(2)}`;
      interPts = [
        [-xHalf, chordY],
        [xHalf, chordY],
      ];
      xMin = -R * 1.45;
      xMax = R * 1.45;
      yMin = -R * 1.35;
      yMax = R * 1.35;
    }

    // Numerical Simpson's Rule verification over [lo, hi]
    const nSimp = 100;
    const hSimp = (hi - lo) / nSimp;
    let simpSum = 0;
    for (let i = 0; i <= nSimp; i++) {
      const x = lo + i * hSimp;
      const diff = Math.abs(f1(x) - f2(x));
      if (!Number.isFinite(diff)) continue;
      const wt = i === 0 || i === nSimp ? 1 : i % 2 === 1 ? 4 : 2;
      simpSum += wt * diff;
    }
    const numArea = (hSimp / 3) * simpSum;

    const padL = 44;
    const padR = 18;
    const padT = 36;
    const padB = 28;
    const plotW = Math.max(140, w - padL - padR);
    const plotH = Math.max(100, h - padT - padB);

    // Keep isotropic aspect for circle so circle looks perfectly round!
    let toX;
    let toY;
    if (isCircleMode) {
      const isoScale = Math.min(plotW / (xMax - xMin), plotH / (yMax - yMin));
      const midX = padL + plotW / 2;
      const midY = padT + plotH / 2;
      toX = (x) => midX + x * isoScale;
      toY = (y) => midY - y * isoScale;
    } else {
      toX = (x) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
      toY = (y) => h - padB - ((y - yMin) / (yMax - yMin)) * plotH;
    }

    ctx.fillStyle = pal.surface;
    ctx.fillRect(padL, padT, plotW, plotH);

    ctx.save();
    ctx.beginPath();
    ctx.rect(padL, padT, plotW, plotH);
    ctx.clip();

    // Subtle grid & axes
    const ox = toX(0);
    const oy = toY(0);
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 1;
    for (let i = 1; i <= 5; i++) {
      const gx = padL + (i / 6) * plotW;
      const gy = padT + (i / 6) * plotH;
      ctx.beginPath();
      ctx.moveTo(gx, padT);
      ctx.lineTo(gx, h - padB);
      ctx.moveTo(padL, gy);
      ctx.lineTo(w - padR, gy);
      ctx.stroke();
    }

    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(padL, oy);
    ctx.lineTo(w - padR, oy);
    ctx.moveTo(ox, padT);
    ctx.lineTo(ox, h - padB);
    ctx.stroke();

    // Build exact enclosed polygon path for fill + 45° monochrome hatching!
    const shadeSteps = 120;
    const buildEnclosedPath = () => {
      ctx.beginPath();
      for (let i = 0; i <= shadeSteps; i++) {
        const x = lo + (i / shadeSteps) * (hi - lo);
        const y = f1(x);
        const px = toX(x);
        const py = toY(y);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      for (let i = shadeSteps; i >= 0; i--) {
        const x = lo + (i / shadeSteps) * (hi - lo);
        const y = f2(x);
        ctx.lineTo(toX(x), toY(y));
      }
      ctx.closePath();
    };

    ctx.save();
    buildEnclosedPath();
    ctx.fillStyle = withAlpha(pal.ink, pal.isDark ? 0.14 : 0.08);
    ctx.fill();
    ctx.clip();

    // 45° crisp monochrome hatching inside enclosed region
    ctx.strokeStyle = withAlpha(pal.ink, pal.isDark ? 0.28 : 0.22);
    ctx.lineWidth = 1;
    const stepH = 8;
    for (let d = -plotH; d < plotW + plotH; d += stepH) {
      ctx.beginPath();
      ctx.moveTo(padL + d, padT);
      ctx.lineTo(padL + d - plotH, padT + plotH);
      ctx.stroke();
    }
    ctx.restore();

    // Draw full Curve 1 and Curve 2
    if (isCircleMode) {
      const rPx = Math.abs(toX(a) - toX(0));
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(ox, oy, rPx, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = pal.inkSecondary;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(padL, toY(chordY));
      ctx.lineTo(w - padR, toY(chordY));
      ctx.stroke();
    } else {
      const plotCurve = (fn, color, width, dash = null) => {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        if (dash) ctx.setLineDash(dash);
        ctx.beginPath();
        let started = false;
        const n = 220;
        for (let i = 0; i <= n; i++) {
          const x = xMin + (i / n) * (xMax - xMin);
          const y = fn(x);
          if (!Number.isFinite(y) || y < yMin * 2.5 || y > yMax * 2.5) {
            started = false;
            continue;
          }
          const px = toX(x);
          const py = toY(y);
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

      plotCurve(f1, pal.ink, 2.2);
      plotCurve(f2, pal.inkSecondary, 2.0, [6, 3]);

      // Vertical boundary guides for [0, π] in sin/cos preset
      if (preset === 'sincos') {
        ctx.save();
        ctx.strokeStyle = withAlpha(pal.inkMuted, 0.7);
        ctx.setLineDash([3, 3]);
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(toX(0), padT);
        ctx.lineTo(toX(0), h - padB);
        ctx.moveTo(toX(Math.PI), padT);
        ctx.lineTo(toX(Math.PI), h - padB);
        ctx.stroke();
        ctx.restore();
      }
    }

    // Intersection markers & coordinate labels
    for (const [ix, iy] of interPts) {
      const px = toX(ix);
      const py = toY(iy);
      drawDot(ctx, px, py, 4.8, pal.success, pal.surface, 1.6);
      ctx.fillStyle = pal.success;
      ctx.font = `700 8.8px ${FONT_MONO}`;
      ctx.textAlign = px > padL + plotW * 0.72 ? 'right' : 'left';
      ctx.textBaseline = py < padT + 26 ? 'top' : 'bottom';
      const lbl = `(${ix.toFixed(2)}, ${iy.toFixed(2)})`;
      ctx.fillText(lbl, px + (px > padL + plotW * 0.72 ? -6 : 6), py + (py < padT + 26 ? 6 : -5));
    }

    ctx.restore();

    // Plot border & ticks
    ctx.strokeStyle = pal.borderStrong;
    ctx.lineWidth = 1.3;
    ctx.strokeRect(padL, padT, plotW, plotH);

    ctx.fillStyle = pal.inkMuted;
    ctx.font = `500 9px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(yMax.toFixed(1), padL - 5, padT + 4);
    ctx.fillText(yMin.toFixed(1), padL - 5, h - padB - 2);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(xMin.toFixed(1), padL + 6, h - padB + 5);
    ctx.fillText(preset === 'sincos' ? 'π/2' : 'x', padL + plotW / 2, h - padB + 5);
    ctx.fillText(preset === 'sincos' ? 'π' : xMax.toFixed(1), w - padR - 6, h - padB + 5);

    // Header pills
    drawPillTag(ctx, 12, 8, eqLabel, pal, 'left');
    drawPillTag(ctx, w - 12, 8, `Area = ${formulaStr} = ${exactArea.toFixed(3)}`, pal, 'right', pal.success);

    // KPIs
    const interSummary =
      interPts.length >= 2
        ? `(${interPts[0][0].toFixed(1)}, ${interPts[0][1].toFixed(1)}) & (${interPts[1][0].toFixed(1)}, ${interPts[1][1].toFixed(1)})`
        : `(π/4, ${interPts[0][1].toFixed(2)})`;

    kpis.set('area', `${exactArea.toFixed(3)} sq.u`, `Limits x ∈ [${lo.toFixed(2)}, ${hi.toFixed(2)}]`, 'success');
    kpis.set('formula', formulaStr, 'Standard JEE shortcut');
    kpis.set('inter', interSummary, `${interPts.length} crossing${interPts.length > 1 ? 's' : ''} marked`);
    kpis.set('check', `${numArea.toFixed(3)} sq.u`, `|Δ| = ${Math.abs(exactArea - numArea).toFixed(4)} (Simpson)`);
  }

  onRegister({
    redraw: draw,
    reset() {
      Object.assign(state, defaults);
      seg.setActive(state.preset);
      sliders.a.setValue(state.a);
      sliders.m.setValue(state.m);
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
  'phy-rotation': initRotationLab,
  'phy-current': initCurrentBridgeLab,
  'phy-magnetism': initMagnetismLab,
  'phy-semiconductors': initSemiconductorsLab,
  'chem-atomic': initAtomicLab,
  'chem-electro': initElectroLab,
  'math-quadratic': initQuadraticLab,
  'math-aod': initAodLab,
  'phy-experimental': initExperimentalLab,
  'phy-nlm': initNlmFrictionLab,
  'phy-com': initComCollisionLab,
  'phy-solids-fluids': initTorricelliLab,
  'phy-emi': initEmiRodLab,
  'chem-solutions': initRaoultLab,
  'chem-bonding': initVseprLab,
  'math-matrices': initMatricesLab,
  'math-circles': initCirclesLab,
  'math-area': initAreaCurvesLab,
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
