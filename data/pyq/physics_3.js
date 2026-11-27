import { buildMcq, buildNum, numericOptions, shiftForIndex, fmt } from './helpers.js';

const UNIT_LATEX = {
  '^\\circ': '^\\circ',
  '\\%': '\\%',
  '\\Omega': '\\text{ }\\Omega',
  'W/m^2': '\\text{ W/m}^2',
  '\\mu\\text{A/div}': '\\text{ }\\mu\\text{A/div}',
  'Pa\\cdot s': '\\text{ Pa}\\cdot\\text{s}'
};

function formatMathOptions(val, unit, factors = [0.5, 2, 1.5, 0.25, 3, 4], maxDec = 2) {
  const suffix = UNIT_LATEX[unit];
  if (!suffix) return numericOptions(val, unit, factors, maxDec);
  const wrap = (v) => `$${fmt(v, maxDec)}${suffix}$`;
  const correct = wrap(val);
  const seen = new Set([correct]);
  const dist = [];
  for (const f of factors) {
    const cand = val === 0 ? f : val * f;
    const s = wrap(cand);
    if (!seen.has(s)) {
      seen.add(s);
      dist.push(s);
    }
    if (dist.length === 3) break;
  }
  let step = 1;
  while (dist.length < 3) {
    const s = wrap(val + step);
    step = step > 0 ? -step : -step + 1;
    if (!seen.has(s)) {
      seen.add(s);
      dist.push(s);
    }
  }
  return { correct, distractors: dist };
}

function createChapterHelper(chapterId) {
  let idx = 0;
  const out = [];
  const nextId = () => `${chapterId}-q${++idx}`;
  const getTag = (meta) => (meta && meta.year ? { year: meta.year, shift: meta.shift } : shiftForIndex(idx));
  return {
    out,
    mcq(question, correct, distractors, solution, diff = 'Moderate', meta = null) {
      const id = nextId();
      const { year, shift } = getTag(meta);
      out.push(buildMcq({ id, chapterId, subject: 'physics', year, shift, question, correct, distractors, solution, diff }));
    },
    mcqNum(question, val, unit, factors, solution, diff = 'Moderate', maxDec = 2, meta = null) {
      const id = nextId();
      const { year, shift } = getTag(meta);
      const { correct, distractors } = formatMathOptions(val, unit, factors, maxDec);
      out.push(buildMcq({ id, chapterId, subject: 'physics', year, shift, question, correct, distractors, solution, diff }));
    },
    num(question, answer, solution, diff = 'Moderate', meta = null) {
      const id = nextId();
      const { year, shift } = getTag(meta);
      out.push(buildNum({ id, chapterId, subject: 'physics', year, shift, question, answer, solution, diff }));
    }
  };
}

export const CHAPTER_PYQ_BUILDERS = {
  // =========================================================================
  // 1. ELECTROMAGNETIC INDUCTION (phy-emi)
  // =========================================================================
  'phy-emi': () => {
    const h = createChapterHelper('phy-emi');

    // --- 18 Hand-crafted 2026 / 2025 Conceptual, Statement & Trap MCQs ---
    h.mcq(
      'A bar magnet is dropped vertically along the axis of two identical copper rings $A$ (complete ring) and $B$ (ring with a narrow radial slit). The accelerations $a_A$ and $a_B$ of the magnet through the rings satisfy:',
      '$a_A < g$ and $a_B = g$',
      ['$a_A = g$ and $a_B < g$', '$a_A < g$ and $a_B < g$', '$a_A > g$ and $a_B = g$'],
      'In complete ring $A$, induced current opposes the falling magnet by Lenz\'s law, so $a_A < g$. In slit ring $B$, EMF is induced across the gap but no closed current flows, so no opposing magnetic force acts and $a_B = g$.',
      'Easy', { year: 2026, shift: '2026 Jan S1' }
    );
    h.mcq(
      'Statement I: The total induced charge flowing through a closed conducting loop due to a change in magnetic flux depends on the total change in flux $\\Delta \\Phi$ and loop resistance $R$, but is independent of the time interval $\\Delta t$.\nStatement II: The total Joule heat dissipated in the loop during the same flux change is also independent of $\\Delta t$.',
      'Statement I is true, Statement II is false',
      ['Both Statement I and Statement II are true', 'Statement I is false, Statement II is true', 'Both Statement I and Statement II are false'],
      '$q = \\int I\\,dt = \\frac{1}{R}\\int \\frac{d\\Phi}{dt}\\,dt = \\frac{\\Delta\\Phi}{R}$ is independent of $\\Delta t$. However, Joule heat $H = \\int \\frac{\\varepsilon^2}{R}\\,dt \\propto \\frac{(\\Delta\\Phi)^2}{R\\Delta t}$ depends inversely on $\\Delta t$.',
      'Moderate', { year: 2026, shift: '2026 Jan S2' }
    );
    h.mcq(
      'Which of the following statements correctly distinguishes an induced electric field $\\vec{E}_{\\text{in}}$ (produced by a time-varying magnetic field) from an electrostatic field $\\vec{E}_s$?',
      '$\\vec{E}_{\\text{in}}$ is non-conservative and forms closed loops with $\\oint \\vec{E}_{\\text{in}}\\cdot d\\vec{l} \\ne 0$',
      ['$\\vec{E}_{\\text{in}}$ is conservative and can be expressed as $-\\nabla V$', '$\\vec{E}_{\\text{in}}$ starts on positive charges and terminates on negative charges', 'Work done by $\\vec{E}_{\\text{in}}$ around any closed path is always zero'],
      'By Faraday\'s law, $\\oint \\vec{E}_{\\text{in}}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt} \\ne 0$, proving $\\vec{E}_{\\text{in}}$ is non-conservative and forms closed field lines without originating on charges.',
      'Easy', { year: 2026, shift: '2026 Apr S1' }
    );
    h.mcq(
      'A rectangular conducting loop moves completely inside a very large uniform magnetic field perpendicular to its plane with constant velocity $\\vec{v}$. The net induced EMF and net induced current in the loop are:',
      'Both zero',
      ['Non-zero EMF, zero current', 'Zero EMF, non-zero current', 'Both non-zero and proportional to $v$'],
      'While completely inside a uniform magnetic field, the magnetic flux $\\Phi = BA$ through the loop remains constant, so $\\varepsilon = -d\\Phi/dt = 0$ and $I = 0$. Opposite arms develop equal opposing motional EMFs that cancel around the loop.',
      'Easy', { year: 2026, shift: '2026 Apr S2' }
    );
    h.mcq(
      'A thin conducting circular disc of radius $R$ rotates with constant angular velocity $\\omega$ about its axis in a uniform magnetic field $B$ perpendicular to its plane. The potential difference between two diametrically opposite points on the rim is:',
      '$0$',
      ['$B\\omega R^2$', '$\\frac{1}{2}B\\omega R^2$', '$2B\\omega R^2$'],
      'The potential difference between the centre and any point on the rim is $\\frac{1}{2}B\\omega R^2$. Since all points on the rim are at the same potential, the potential difference between two diametrically opposite rim points is $0$.',
      'Moderate', { year: 2026, shift: '2026 Jan S1' }
    );
    h.mcq(
      'A semicircular conducting wire of radius $R$ lies in the $xy$-plane with its diameter along the $y$-axis. It moves with constant velocity $v$ along the $+x$-axis in a uniform magnetic field $B$ along the $+z$-axis. The motional EMF induced across its ends is:',
      '$2BRv$',
      ['$\\pi BRv$', '$BRv$', '$0$'],
      'The motional EMF across any curved wire equals that of a straight wire joining its endpoints: $\\varepsilon = B L_{\\text{eff}} v$. Here the effective length perpendicular to $\\vec{v}$ and $\\vec{B}$ is the diameter $2R$, so $\\varepsilon = 2BRv$.',
      'Moderate', { year: 2026, shift: '2026 Jan S2' }
    );
    h.mcq(
      'In a series $LR$ circuit connected to a DC battery of EMF $E$ via a switch closed at $t = 0$, the inductor behaves as:',
      'An open circuit at $t = 0^+$ and a short circuit as $t \\to \\infty$',
      ['A short circuit at $t = 0^+$ and an open circuit as $t \\to \\infty$', 'An open circuit at both $t = 0^+$ and $t \\to \\infty$', 'A resistor of value $L$ at all times'],
      'Because current in an inductor cannot change instantaneously, $I(0^+) = 0$ (open circuit). In steady state ($t \\to \\infty$), $dI/dt = 0$, so $V_L = L\\,dI/dt = 0$ (ideal short circuit).',
      'Easy', { year: 2026, shift: '2026 Apr S1' }
    );
    h.mcq(
      'Two coils of self-inductances $L_1$ and $L_2$ have mutual inductance $M$. When connected in series opposing (fluxes oppose each other), the equivalent self-inductance is:',
      '$L_1 + L_2 - 2M$',
      ['$L_1 + L_2 + 2M$', '$L_1 + L_2 - M$', '$\\frac{L_1 L_2 - M^2}{L_1 + L_2}$'],
      'For series opposing coils, the mutual flux opposes the self flux in each coil: $L_{\\text{eq}} = L_1 + L_2 - 2M$.',
      'Easy', { year: 2025, shift: '2025 Jan S1' }
    );
    h.mcq(
      'Why is the soft-iron core of a transformer laminated using thin insulated sheets?',
      'To increase electrical resistance in the core plane and minimize eddy current losses',
      ['To decrease the magnetic permeability of the core', 'To increase the hysteresis loop area of iron', 'To prevent magnetic flux leakage outside the primary coil'],
      'Laminating the core breaks the paths of circulating eddy currents, increasing path resistance and drastically reducing $I^2R$ eddy current heating.',
      'Easy', { year: 2025, shift: '2025 Jan S2' }
    );
    h.mcq(
      'A conducting rod of mass $m$ and length $L$ slides frictionlessly down vertical conducting rails connected at the top by a resistor $R$, in a horizontal uniform magnetic field $B$ perpendicular to the rails. The terminal velocity of the rod is:',
      '$\\frac{mgR}{B^2L^2}$',
      ['$\\frac{mgB^2L^2}{R}$', '$\\frac{mgR}{BL}$', '$\\frac{B^2L^2}{mgR}$'],
      'At terminal velocity $v_T$, upward magnetic retarding force $F_B = BIL = \\frac{B^2L^2v_T}{R}$ balances weight $mg$, giving $v_T = \\frac{mgR}{B^2L^2}$.',
      'Moderate', { year: 2025, shift: '2025 Apr S1' }
    );
    h.mcq(
      'In an AC generator rotating at constant angular speed $\\omega$ in a uniform magnetic field, the phase difference between the instantaneous magnetic flux $\\Phi(t)$ linked with the coil and the induced EMF $\\varepsilon(t)$ is:',
      '$\\frac{\\pi}{2}$',
      ['$0$', '$\\pi$', '$\\frac{\\pi}{4}$'],
      'Since $\\Phi(t) = NBA\\cos\\omega t$, Faraday\'s law gives $\\varepsilon(t) = -\\frac{d\\Phi}{dt} = NBA\\omega\\sin\\omega t$, which differs in phase from $\\Phi(t)$ by $\\frac{\\pi}{2}$.',
      'Easy', { year: 2025, shift: '2025 Apr S2' }
    );
    h.mcq(
      'The self-inductance $L$ of a long air-core solenoid does NOT depend on:',
      'The current flowing through the solenoid',
      ['The number of turns per unit length', 'The cross-sectional area of the solenoid', 'The relative permeability of a core inserted inside it'],
      'Self-inductance $L = \\mu_0 \\mu_r n^2 A l$ is purely a geometrical and medium property; it does not depend on the current $I$ (ignoring magnetic saturation).',
      'Easy', { year: 2025, shift: '2025 Jan S1' }
    );
    h.mcq(
      'An inductor $L$ carrying steady current $I_0$ is suddenly disconnected from the battery and shorted across a resistor $R$. The total heat dissipated in $R$ until the current decays to zero is:',
      '$\\frac{1}{2}LI_0^2$, independent of $R$',
      ['$LI_0^2$, independent of $R$', '$\\frac{LI_0^2}{2R}$, inversely proportional to $R$', '$\\frac{1}{2}LI_0^2 R$, proportional to $R$'],
      'By conservation of energy, the entire initial magnetic energy $\\frac{1}{2}LI_0^2$ stored in the inductor is dissipated as Joule heat in $R$, regardless of the resistance value.',
      'Easy', { year: 2025, shift: '2025 Jan S2' }
    );
    h.mcq(
      'A metallic aeroplane flies horizontally at constant speed over the magnetic equator of the Earth (where Earth\'s magnetic field is purely horizontal). The potential difference developed between its wingtips is:',
      'Zero',
      ['Maximum when flying East–West', 'Maximum when flying North–South', 'Proportional to the horizontal component $B_H$'],
      'Horizontal wings cutting magnetic field lines develop EMF $\\varepsilon = B_v L v$ due only to the vertical component $B_v$. At the magnetic equator, $B_v = 0$, so $\\varepsilon = 0$.',
      'Moderate', { year: 2025, shift: '2025 Apr S1' }
    );
    h.mcq(
      'Two concentric coplanar circular loops of radii $r$ and $R$ ($r \\ll R$) carry currents. The mutual inductance $M$ between them is proportional to:',
      '$\\frac{r^2}{R}$',
      ['$\\frac{R^2}{r}$', '$\\frac{r}{R}$', '$rR$'],
      'Field at centre of outer loop is $B = \\frac{\\mu_0 I}{2R}$. Flux through inner loop is $\\Phi = B(\\pi r^2) = \\frac{\\mu_0 \\pi r^2}{2R}I$, so $M = \\frac{\\mu_0 \\pi r^2}{2R} \\propto \\frac{r^2}{R}$.',
      'Moderate', { year: 2025, shift: '2025 Apr S2' }
    );
    h.mcq(
      'Statement I: Lenz\'s law is a direct consequence of the law of conservation of energy.\nStatement II: If an induced current aided the cause producing it, electrical energy would be created continuously without mechanical work input.',
      'Both Statement I and Statement II are true, and Statement II correctly explains Statement I',
      ['Both Statement I and Statement II are true, but Statement II does not explain Statement I', 'Statement I is true, Statement II is false', 'Both Statement I and Statement II are false'],
      'Opposition by induced current requires external mechanical work against the opposing magnetic force, which converts into electrical/Joule energy—directly upholding conservation of energy.',
      'Easy', { year: 2026, shift: '2026 Apr S2' }
    );
    h.mcq(
      'A circular wheel with $N$ metallic spokes each of length $L$ rotates at angular speed $\\omega$ in a uniform magnetic field $B$ parallel to its axle. The induced EMF between the axle and the rim is:',
      '$\\frac{1}{2}B\\omega L^2$, independent of $N$',
      ['$\\frac{N}{2}B\\omega L^2$', '$\\frac{1}{2N}B\\omega L^2$', '$NB\\omega L^2$'],
      'All $N$ spokes are connected in parallel between the axle and the rim, each generating the same EMF $\\frac{1}{2}B\\omega L^2$. Parallel identical EMFs yield the same net EMF $\\frac{1}{2}B\\omega L^2$, independent of $N$.',
      'Moderate', { year: 2026, shift: '2026 Jan S1' }
    );
    h.mcq(
      'The SI unit of magnetic flux density times area divided by current ($\\Phi / I$) is equivalent to:',
      'Henry ($\\text{H}$)',
      ['Weber ($\\text{Wb}$)', 'Tesla ($\\text{T}$)', 'Farad ($\\text{F}$)'],
      'Since $\\Phi = LI$, self-inductance $L = \\Phi/I$ has SI unit $\\text{Wb/A} = \\text{Henry (H)}$.',
      'Easy', { year: 2025, shift: '2025 Jan S1' }
    );

    // --- Generator 1: Faraday's Law polynomial flux Phi(t) = a t^2 + b t + c (8 sets: 6 MCQ, 2 Num) ---
    const faradaySets = [
      [3, 4, 5, 2, 4], [5, 2, 10, 3, 8], [2, 6, 4, 4, 11], [4, 3, 7, 5, 10],
      [6, 5, 2, 2, 5], [2.5, 4, 8, 4, 6], [3, 8, 9, 3, 13], [4.5, 1, 6, 2, 19]
    ];
    faradaySets.forEach(([a, b, c, t, R], i) => {
      const emf = 2 * a * t + b;
      const I = emf / R;
      if (i < 6) {
        if (i % 2 === 0) {
          h.mcqNum(
            `The magnetic flux linked with a closed coil of resistance $${R}\\text{ }\\Omega$ varies with time $t$ (in seconds) as $\\Phi = (${a}t^2 + ${b}t + ${c})\\text{ Wb}$. The magnitude of induced EMF at $t = ${t}\\text{ s}$ is:`,
            emf, 'V', [0.5, 2, 1.5, 0.75],
            `By Faraday's law, $|\\varepsilon| = \\left|\\frac{d\\Phi}{dt}\\right| = ${2 * a}t + ${b}$. At $t = ${t}\\text{ s}$, $|\\varepsilon| = ${2 * a}(${t}) + ${b} = ${fmt(emf)}\\text{ V}$.`,
            'Easy'
          );
        } else {
          h.mcqNum(
            `The magnetic flux through a loop of resistance $${R}\\text{ }\\Omega$ varies as $\\Phi = (${a}t^2 + ${b}t + ${c})\\text{ Wb}$. Find the magnitude of induced current in the loop at $t = ${t}\\text{ s}$.`,
            I, 'A', [0.5, 2, 1.5, 0.25],
            `$|\\varepsilon| = \\frac{d\\Phi}{dt} = ${2 * a}t + ${b} = ${fmt(emf)}\\text{ V}$ at $t = ${t}\\text{ s}$. Therefore $I = \\frac{|\\varepsilon|}{R} = \\frac{${fmt(emf)}}{${R}} = ${fmt(I)}\\text{ A}$.`,
            'Easy'
          );
        }
      } else {
        h.num(
          `The magnetic flux through a coil of resistance $${R}\\text{ }\\Omega$ is given by $\\Phi(t) = (${a}t^2 + ${b}t + ${c})\\text{ Wb}$. Find the induced current (in $\\text{A}$) at $t = ${t}\\text{ s}$.`,
          I,
          `$|\\varepsilon| = \\left|\\frac{d\\Phi}{dt}\\right| = ${2 * a}(${t}) + ${b} = ${fmt(emf)}\\text{ V}$. Thus $I = \\frac{${fmt(emf)}}{${R}} = ${fmt(I)}\\text{ A}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 2: Induced Charge q = N * DeltaPhi / R (8 sets: 6 MCQ, 2 Num) ---
    const qSets = [
      [100, 0.02, 0.5, 10, true], [50, 0.04, 0.4, 8, false], [200, 0.01, 0.6, 12, true], [80, 0.05, 0.25, 5, false],
      [150, 0.02, 0.3, 9, true], [60, 0.05, 0.8, 12, false], [120, 0.025, 0.5, 15, true], [100, 0.03, 0.4, 6, false]
    ];
    qSets.forEach(([N, A, B, R, flip], i) => {
      const dPhi = flip ? 2 * N * B * A : N * B * A;
      const q = dPhi / R; // in Coulombs
      const qmC = q * 1000;
      const action = flip ? 'is rotated through $180^\\circ$ about a diameter' : 'is suddenly removed out of the magnetic field';
      if (i < 6) {
        h.mcqNum(
          `A circular coil of $${N}$ turns, cross-sectional area $${A}\\text{ m}^2$, and total resistance $${R}\\text{ }\\Omega$ is placed perpendicular to a uniform magnetic field of $${B}\\text{ T}$. If the coil ${action}, the total charge flowing through the coil is:`,
          qmC, 'mC', [0.5, 2, 1.5, 0.25],
          `$\\Delta \\Phi = ${flip ? '2NBA' : 'NBA'} = ${fmt(dPhi, 3)}\\text{ Wb}$. Induced charge $q = \\frac{\\Delta\\Phi}{R} = \\frac{${fmt(dPhi, 3)}}{${R}} = ${fmt(q, 4)}\\text{ C} = ${fmt(qmC)}\\text{ mC}$.`,
          'Easy'
        );
      } else {
        h.num(
          `A coil of $${N}$ turns, area $${A}\\text{ m}^2$, and resistance $${R}\\text{ }\\Omega$ lies perpendicular to a uniform magnetic field of $${B}\\text{ T}$. If the coil ${action}, calculate the induced charge flowing through it (in $\\text{mC}$).`,
          qmC,
          `$q = \\frac{${flip ? '2NBA' : 'NBA'}}{R} = \\frac{${fmt(dPhi, 3)}}{${R}} = ${fmt(q, 4)}\\text{ C} = ${fmt(qmC)}\\text{ mC}$.`,
          'Moderate'
        );
      }
    });

    // --- Generator 3: Motional EMF, Force & Power on Sliding Rod (8 sets: 6 MCQ, 2 Num) ---
    const motSets = [
      [0.5, 0.4, 10, 2], [0.8, 0.5, 5, 4], [1.2, 0.5, 4, 3], [0.4, 1.0, 15, 6],
      [0.6, 0.5, 10, 3], [1.0, 0.2, 8, 4], [0.5, 0.8, 5, 2], [2.0, 0.25, 6, 3]
    ];
    motSets.forEach(([B, L, v, R], i) => {
      const emf = B * L * v;
      const I = emf / R;
      const F = B * I * L;
      const P = emf * I;
      if (i < 3) {
        h.mcqNum(
          `A conducting rod of length $${L}\\text{ m}$ slides at constant speed $${v}\\text{ m/s}$ on smooth parallel rails connected to a $${R}\\text{ }\\Omega$ resistor in a perpendicular uniform magnetic field $${B}\\text{ T}$. The induced current in the rod is:`,
          I, 'A', [0.5, 2, 1.5, 0.25],
          `Motional EMF $\\varepsilon = BLv = (${B})(${L})(${v}) = ${fmt(emf)}\\text{ V}$. Induced current $I = \\frac{\\varepsilon}{R} = \\frac{${fmt(emf)}}{${R}} = ${fmt(I)}\\text{ A}$.`,
          'Easy'
        );
      } else if (i < 6) {
        h.mcqNum(
          `A metallic rod of length $${L}\\text{ m}$ is pulled at uniform speed $${v}\\text{ m/s}$ across parallel rails joined by a $${R}\\text{ }\\Omega$ resistor in a perpendicular uniform magnetic field $${B}\\text{ T}$. The mechanical power required to keep the rod moving is:`,
          P, 'W', [0.5, 2, 4, 0.25],
          `$\\varepsilon = BLv = ${fmt(emf)}\\text{ V}$. Mechanical power equals Joule power: $P = \\frac{\\varepsilon^2}{R} = \\frac{${fmt(emf)}^2}{${R}} = ${fmt(P)}\\text{ W}$.`,
          'Moderate'
        );
      } else {
        h.num(
          `A conducting rod of length $${L}\\text{ m}$ slides at $${v}\\text{ m/s}$ on frictionless rails connected to a $${R}\\text{ }\\Omega$ resistor in a perpendicular magnetic field $${B}\\text{ T}$. Find the external force (in $\\text{N}$) needed to maintain constant velocity.`,
          F,
          `$F = \\frac{B^2 L^2 v}{R} = \\frac{(${B})^2(${L})^2(${v})}{${R}} = ${fmt(F)}\\text{ N}$.`,
          'Moderate'
        );
      }
    });

    // --- Generator 4: Rotating Rod / Spoke EMF = 1/2 B omega L^2 (8 sets: 6 MCQ, 2 Num) ---
    const rotSets = [
      [0.4, 20, 0.5], [0.5, 40, 1.0], [0.2, 50, 0.8], [0.8, 10, 0.5],
      [0.6, 25, 0.4], [1.0, 16, 0.5], [0.5, 30, 0.6], [0.4, 15, 1.0]
    ];
    rotSets.forEach(([B, w, L], i) => {
      const emf = 0.5 * B * w * L * L;
      if (i < 6) {
        h.mcqNum(
          `A metallic rod of length $${L}\\text{ m}$ rotates about one of its ends at angular speed $${w}\\text{ rad/s}$ in a plane perpendicular to a uniform magnetic field of $${B}\\text{ T}$. The EMF induced between the ends of the rod is:`,
          emf, 'V', [2, 0.5, 4, 1.5],
          `For a rod rotating about one end, $\\varepsilon = \\frac{1}{2}B\\omega L^2 = \\frac{1}{2}(${B})(${w})(${L})^2 = ${fmt(emf)}\\text{ V}$.`,
          'Easy'
        );
      } else {
        h.num(
          `A conducting spoke of length $${L}\\text{ m}$ rotates at $${w}\\text{ rad/s}$ perpendicular to a uniform magnetic field of $${B}\\text{ T}$. Calculate the potential difference (in $\\text{V}$) developed between its ends.`,
          emf,
          `$\\varepsilon = \\frac{1}{2}B\\omega L^2 = \\frac{1}{2}(${B})(${w})(${L})^2 = ${fmt(emf)}\\text{ V}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 5: Square Loop Entering Uniform B (8 sets: 6 MCQ, 2 Num) ---
    const loopSets = [
      [0.2, 0.5, 4, 2], [0.5, 0.4, 6, 3], [0.4, 1.0, 5, 4], [0.25, 0.8, 10, 5],
      [0.5, 0.6, 8, 6], [0.3, 1.0, 10, 5], [0.4, 0.5, 5, 2], [0.5, 0.8, 4, 4]
    ];
    loopSets.forEach(([L, B, v, R], i) => {
      const emf = B * L * v;
      const tEnter = L / v;
      const heat = (emf * emf / R) * tEnter; // B^2 L^3 v / R
      const heatmJ = heat * 1000;
      if (i < 6) {
        h.mcqNum(
          `A square conducting loop of side $${L}\\text{ m}$ and resistance $${R}\\text{ }\\Omega$ enters a uniform perpendicular magnetic field of $${B}\\text{ T}$ at constant speed $${v}\\text{ m/s}$. The total heat dissipated in the loop until it completely enters the field is:`,
          heatmJ, 'mJ', [0.5, 2, 1.5, 4],
          `Entry time $t = \\frac{L}{v} = ${fmt(tEnter, 3)}\\text{ s}$ and $\\varepsilon = BLv = ${fmt(emf)}\\text{ V}$. Heat $H = \\frac{\\varepsilon^2}{R}t = \\frac{B^2L^3v}{R} = ${fmt(heat, 4)}\\text{ J} = ${fmt(heatmJ)}\\text{ mJ}$.`,
          'Moderate'
        );
      } else {
        h.num(
          `A square conducting loop of side $${L}\\text{ m}$ and resistance $${R}\\text{ }\\Omega$ is pulled at constant speed $${v}\\text{ m/s}$ into a uniform perpendicular magnetic field of $${B}\\text{ T}$. Find the total Joule heat dissipated (in $\\text{mJ}$) as it fully enters the field.`,
          heatmJ,
          `$H = \\frac{B^2 L^3 v}{R} = \\frac{(${B})^2(${L})^3(${v})}{${R}} = ${fmt(heat, 4)}\\text{ J} = ${fmt(heatmJ)}\\text{ mJ}$.`,
          'Hard'
        );
      }
    });

    // --- Generator 6: Induced Electric Field in Cylindrical B(t) (8 sets: 6 MCQ, 2 Num) ---
    const eIndSets = [
      [10, 4, 2, true], [8, 5, 4, true], [4, 8, 12, false], [6, 12, 10, false],
      [6, 4, 3, true], [5, 10, 16, false], [20, 4, 2, true], [8, 16, 10, false]
    ];
    eIndSets.forEach(([Rcm, rcm, dBdt, inside], i) => {
      const R = Rcm / 100;
      const r = rcm / 100;
      const E = inside ? 0.5 * r * dBdt : (R * R * dBdt) / (2 * r);
      const EmV = E * 1000;
      if (i < 6) {
        h.mcqNum(
          `A uniform magnetic field confined within a cylindrical region of radius $${Rcm}\\text{ cm}$ increases at a constant rate of $${dBdt}\\text{ T/s}$. The magnitude of the induced electric field at a radial distance $${rcm}\\text{ cm}$ from the axis is:`,
          EmV, 'mV/m', [0.5, 2, 1.5, 0.25],
          inside
            ? `For $r < R$, $E = \\frac{r}{2}\\frac{dB}{dt} = \\frac{${r}}{2}(${dBdt}) = ${fmt(E, 4)}\\text{ V/m} = ${fmt(EmV)}\\text{ mV/m}$.`
            : `For $r > R$, $E = \\frac{R^2}{2r}\\frac{dB}{dt} = \\frac{(${R})^2}{2(${r})}(${dBdt}) = ${fmt(E, 4)}\\text{ V/m} = ${fmt(EmV)}\\text{ mV/m}$.`,
          'Moderate'
        );
      } else {
        h.num(
          `A uniform magnetic field inside a cylinder of radius $${Rcm}\\text{ cm}$ increases at $${dBdt}\\text{ T/s}$. Find the magnitude of the induced electric field (in $\\text{mV/m}$) at a distance $${rcm}\\text{ cm}$ from the cylinder axis.`,
          EmV,
          inside
            ? `$E = \\frac{r}{2}\\frac{dB}{dt} = \\frac{${r}}{2}(${dBdt}) = ${fmt(EmV)}\\text{ mV/m}$.`
            : `$E = \\frac{R^2}{2r}\\frac{dB}{dt} = \\frac{(${R})^2}{2(${r})}(${dBdt}) = ${fmt(EmV)}\\text{ mV/m}$.`,
          'Moderate'
        );
      }
    });

    // --- Generator 7: Self-Inductance EMF = L dI/dt & Solenoid L (8 sets: 6 MCQ, 2 Num) ---
    const selfSets = [
      [0.4, 5, 1, 0.02], [0.25, 8, 0, 0.05], [0.6, 10, 2, 0.04], [0.5, 6, -6, 0.1],
      [0.8, 4, 0, 0.08], [0.2, 12, 2, 0.05], [0.3, 10, -2, 0.06], [0.5, 9, 1, 0.04]
    ];
    selfSets.forEach(([L, I1, I2, dt], i) => {
      const emf = L * Math.abs(I2 - I1) / dt;
      if (i < 6) {
        h.mcqNum(
          `The current in a coil of self-inductance $${L}\\text{ H}$ changes uniformly from $${I1}\\text{ A}$ to $${I2}\\text{ A}$ in $${dt}\\text{ s}$. The magnitude of average self-induced EMF in the coil is:`,
          emf, 'V', [0.5, 2, 1.5, 0.25],
          `$|\\varepsilon| = L\\left|\\frac{\\Delta I}{\\Delta t}\\right| = ${L}\\times\\frac{|${I2} - ${I1}|}{${dt}} = ${fmt(emf)}\\text{ V}$.`,
          'Easy'
        );
      } else {
        h.num(
          `If the current through an inductor of $${L}\\text{ H}$ changes uniformly from $${I1}\\text{ A}$ to $${I2}\\text{ A}$ in $${dt}\\text{ s}$, find the magnitude of the induced EMF (in $\\text{V}$).`,
          emf,
          `$|\\varepsilon| = L\\frac{|\\Delta I|}{\\Delta t} = ${L}\\times\\frac{${Math.abs(I2 - I1)}}{${dt}} = ${fmt(emf)}\\text{ V}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 8: Mutual Inductance M = k sqrt(L1 L2) & Series Aiding/Opposing (8 sets: 6 MCQ, 2 Num) ---
    const mutSets = [
      [4, 9, 0.5], [2, 8, 0.75], [9, 16, 0.5], [1, 4, 0.8],
      [4, 16, 0.6], [3, 12, 0.5], [9, 25, 0.4], [2, 18, 0.5]
    ];
    mutSets.forEach(([L1, L2, k], i) => {
      const M = k * Math.sqrt(L1 * L2);
      const Laid = L1 + L2 + 2 * M;
      if (i < 4) {
        h.mcqNum(
          `Two coils of self-inductances $${L1}\\text{ mH}$ and $${L2}\\text{ mH}$ have a coefficient of coupling $k = ${k}$. Their mutual inductance $M$ is:`,
          M, 'mH', [0.5, 2, 1.5, 0.25],
          `$M = k\\sqrt{L_1 L_2} = ${k}\\sqrt{${L1}\\times ${L2}} = ${fmt(M)}\\text{ mH}$.`,
          'Easy'
        );
      } else if (i < 6) {
        h.mcqNum(
          `Two coils of self-inductances $${L1}\\text{ mH}$ and $${L2}\\text{ mH}$ with coupling coefficient $k = ${k}$ are connected in series aiding. The equivalent inductance of the combination is:`,
          Laid, 'mH', [0.5, 1.5, 0.75, 2],
          `$M = k\\sqrt{L_1 L_2} = ${fmt(M)}\\text{ mH}$. In series aiding, $L_{\\text{eq}} = L_1 + L_2 + 2M = ${L1} + ${L2} + ${fmt(2 * M)} = ${fmt(Laid)}\\text{ mH}$.`,
          'Moderate'
        );
      } else {
        h.num(
          `Two coils of self-inductances $${L1}\\text{ mH}$ and $${L2}\\text{ mH}$ have coupling coefficient $k = ${k}$. Find the equivalent inductance (in $\\text{mH}$) when connected in series opposing.`,
          L1 + L2 - 2 * M,
          `$M = ${k}\\sqrt{${L1}\\times ${L2}} = ${fmt(M)}\\text{ mH}$. Series opposing: $L_{\\text{eq}} = L_1 + L_2 - 2M = ${L1} + ${L2} - ${fmt(2 * M)} = ${fmt(L1 + L2 - 2 * M)}\\text{ mH}$.`,
          'Moderate'
        );
      }
    });

    // --- Generator 9: LR Circuit Time Constant, Initial dI/dt & Steady Current (8 sets: 6 MCQ, 2 Num) ---
    const lrSets = [
      [0.4, 20, 10], [0.5, 25, 15], [0.8, 16, 24], [0.2, 10, 12],
      [0.6, 30, 18], [1.2, 40, 20], [0.5, 10, 25], [0.3, 15, 12]
    ];
    lrSets.forEach(([L, R, E], i) => {
      const tauMs = (L / R) * 1000;
      const dIdt0 = E / L;
      if (i < 3) {
        h.mcqNum(
          `A series $LR$ circuit with $L = ${L}\\text{ H}$ and $R = ${R}\\text{ }\\Omega$ is connected to a $${E}\\text{ V}$ ideal battery at $t = 0$. The time constant of the circuit is:`,
          tauMs, 'ms', [0.5, 2, 4, 0.25],
          `Time constant $\\tau = \\frac{L}{R} = \\frac{${L}}{${R}} = ${fmt(L / R, 4)}\\text{ s} = ${fmt(tauMs)}\\text{ ms}$.`,
          'Easy'
        );
      } else if (i < 6) {
        h.mcqNum(
          `An inductor $L = ${L}\\text{ H}$ and resistor $R = ${R}\\text{ }\\Omega$ are connected in series to a $${E}\\text{ V}$ battery at $t = 0$. The initial rate of growth of current $\\left(\\frac{dI}{dt}\\right)_{t=0}$ is:`,
          dIdt0, 'A/s', [0.5, 2, 1.5, 0.25],
          `At $t = 0$, $I = 0$ so the entire EMF drops across the inductor: $L\\left(\\frac{dI}{dt}\\right)_0 = E \\Rightarrow \\left(\\frac{dI}{dt}\\right)_0 = \\frac{${E}}{${L}} = ${fmt(dIdt0)}\\text{ A/s}$.`,
          'Moderate'
        );
      } else {
        h.num(
          `In a series $LR$ circuit ($L = ${L}\\text{ H}$, $R = ${R}\\text{ }\\Omega$, $E = ${E}\\text{ V}$), find the initial rate of change of current (in $\\text{A/s}$) immediately after closing the switch.`,
          dIdt0,
          `$\\left(\\frac{dI}{dt}\\right)_{t=0} = \\frac{E}{L} = \\frac{${E}}{${L}} = ${fmt(dIdt0)}\\text{ A/s}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 10: Magnetic Energy 1/2 L I^2 & Energy Density (8 sets: 6 MCQ, 2 Num) ---
    const magEnSets = [
      [0.4, 5], [0.5, 4], [0.8, 3], [0.2, 10],
      [1.2, 5], [0.6, 6], [0.5, 8], [0.25, 4]
    ];
    magEnSets.forEach(([L, I], i) => {
      const U = 0.5 * L * I * I;
      if (i < 6) {
        h.mcqNum(
          `An inductor of self-inductance $${L}\\text{ H}$ carries a steady current of $${I}\\text{ A}$. The magnetic energy stored in the inductor is:`,
          U, 'J', [2, 0.5, 4, 1.5],
          `Magnetic energy $U = \\frac{1}{2}LI^2 = \\frac{1}{2}(${L})(${I})^2 = ${fmt(U)}\\text{ J}$.`,
          'Easy'
        );
      } else {
        h.num(
          `Calculate the magnetic energy (in $\\text{J}$) stored in a $${L}\\text{ H}$ coil carrying a steady current of $${I}\\text{ A}$.`,
          U,
          `$U = \\frac{1}{2}LI^2 = \\frac{1}{2}(${L})(${I})^2 = ${fmt(U)}\\text{ J}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 11: AC Generator Peak EMF = N B A omega (8 sets: 6 MCQ, 2 Num) ---
    const genSets = [
      [100, 0.2, 0.05, 50], [200, 0.1, 0.04, 100], [50, 0.4, 0.1, 60], [150, 0.2, 0.02, 80],
      [80, 0.5, 0.05, 40], [120, 0.25, 0.05, 60], [100, 0.3, 0.04, 50], [250, 0.2, 0.02, 40]
    ];
    genSets.forEach(([N, B, A, w], i) => {
      const e0 = N * B * A * w;
      if (i < 6) {
        h.mcqNum(
          `An AC generator coil has $${N}$ turns, each of area $${A}\\text{ m}^2$, rotating at $${w}\\text{ rad/s}$ in a uniform magnetic field of $${B}\\text{ T}$. The peak induced EMF in the coil is:`,
          e0, 'V', [0.5, 2, 1.5, 0.25],
          `Peak EMF $\\varepsilon_0 = NBA\\omega = (${N})(${B})(${A})(${w}) = ${fmt(e0)}\\text{ V}$.`,
          'Easy'
        );
      } else {
        h.num(
          `A rectangular coil of $${N}$ turns and area $${A}\\text{ m}^2$ rotates at angular speed $${w}\\text{ rad/s}$ in a uniform magnetic field of $${B}\\text{ T}$. Find the maximum EMF induced (in $\\text{V}$).`,
          e0,
          `$\\varepsilon_0 = NBA\\omega = (${N})(${B})(${A})(${w}) = ${fmt(e0)}\\text{ V}$.`,
          'Easy'
        );
      }
    });

    return h.out;
  },

  // =========================================================================
  // 2. ALTERNATING CURRENT & EM WAVES (phy-ac)
  // =========================================================================
  'phy-ac': () => {
    const h = createChapterHelper('phy-ac');

    // --- 18 Hand-crafted 2026 / 2025 Conceptual, Statement & Trap MCQs ---
    h.mcq(
      'In a series $LCR$ AC circuit at resonance, which of the following statements is INCORRECT?',
      'The voltage across the inductor $V_L$ must always be less than the source voltage $V$',
      ['The impedance $Z$ equals the resistance $R$', 'The power factor $\\cos\\phi$ is unity', 'The voltages across $L$ and $C$ are equal in magnitude and $180^\\circ$ out of phase'],
      'At resonance, $V_L = V_C = Q V$, where the quality factor $Q$ can easily exceed $1$. Hence $V_L$ and $V_C$ can individually be much larger than the source voltage $V$, while cancelling each other in the phasor sum.',
      'Moderate', { year: 2026, shift: '2026 Jan S1' }
    );
    h.mcq(
      'An AC ammeter (hot-wire instrument) connected in a sinusoidal AC circuit reads:',
      'The RMS value of the alternating current',
      ['The peak value of the alternating current', 'The average value over a complete cycle', 'The average value over a half cycle'],
      'Hot-wire instruments work on Joule heating ($H \\propto I^2 R$) and hence calibrate directly to the Root Mean Square (RMS) current.',
      'Easy', { year: 2026, shift: '2026 Jan S2' }
    );
    h.mcq(
      'A pure inductor and a pure capacitor are connected individually across an AC source. The average power consumed over a complete cycle in each case is:',
      'Zero for both',
      ['Maximum for inductor, zero for capacitor', 'Zero for inductor, maximum for capacitor', '$\\frac{1}{2}V_0 I_0$ for both'],
      'In both a pure inductor and a pure capacitor, the phase difference between voltage and current is $\\phi = \\frac{\\pi}{2}$, so $P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}} \\cos(\\pi/2) = 0$.',
      'Easy', { year: 2026, shift: '2026 Apr S1' }
    );
    h.mcq(
      'Statement I: A step-up transformer increases the alternating voltage by decreasing the current in the secondary coil.\nStatement II: A transformer cannot work with a steady DC supply because steady current produces no changing magnetic flux.',
      'Both Statement I and Statement II are true',
      ['Statement I is true, Statement II is false', 'Statement I is false, Statement II is true', 'Both Statement I and Statement II are false'],
      'In an ideal transformer $V_p I_p = V_s I_s$, so stepping up $V$ reduces $I$. Mutual induction requires $d\\Phi/dt \\ne 0$, which vanishes for steady DC.',
      'Easy', { year: 2026, shift: '2026 Apr S2' }
    );
    h.mcq(
      'To improve the sharpness of resonance (increase Quality factor $Q$) of a series $LCR$ circuit without changing its resonant frequency $\\omega_0$, one should:',
      'Decrease the resistance $R$',
      ['Increase the resistance $R$', 'Double both $L$ and $C$', 'Halve $L$ and double $C$'],
      'Since $\\omega_0 = 1/\\sqrt{LC}$ is independent of $R$ while $Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$, reducing $R$ sharpens resonance without shifting $\\omega_0$.',
      'Moderate', { year: 2026, shift: '2026 Jan S1' }
    );
    h.mcq(
      'In a plane electromagnetic wave propagating in vacuum along the $+z$-direction, the electric field at an instant points along the $+x$-direction. The magnetic field at that instant points along:',
      'The $+y$-direction',
      ['The $-y$-direction', 'The $+z$-direction', 'The $-x$-direction'],
      'The propagation direction is given by $\\hat{E} \\times \\hat{B} = \\hat{k}$. Since $\\hat{i} \\times \\hat{j} = \\hat{k}$, $\\vec{B}$ points along $+y$.',
      'Easy', { year: 2026, shift: '2026 Jan S2' }
    );
    h.mcq(
      'Which of the following gives the correct increasing order of wavelength in the electromagnetic spectrum?',
      'Gamma rays $<$ X-rays $<$ Ultraviolet $<$ Infrared $<$ Microwaves',
      ['Microwaves $<$ Infrared $<$ Ultraviolet $<$ X-rays $<$ Gamma rays', 'Gamma rays $<$ Ultraviolet $<$ X-rays $<$ Microwaves $<$ Infrared', 'X-rays $<$ Gamma rays $<$ Ultraviolet $<$ Infrared $<$ Microwaves'],
      'Wavelength increases as frequency decreases: Gamma ($< 10^{-12}\\text{ m}$) $<$ X-rays $<$ UV $<$ Visible $<$ IR $<$ Microwaves $<$ Radio waves.',
      'Easy', { year: 2026, shift: '2026 Apr S1' }
    );
    h.mcq(
      'During the charging of a parallel-plate capacitor, the displacement current $I_d$ between the plates is:',
      'Equal to the conduction current $I_c$ in the connecting wires and given by $\\varepsilon_0 \\frac{d\\Phi_E}{dt}$',
      ['Zero because no free charges cross the dielectric gap', 'Always twice the conduction current $I_c$', 'Given by $\\mu_0 \\frac{d\\Phi_B}{dt}$'],
      'Maxwell showed $I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt} = \\varepsilon_0 \\frac{d}{dt}\\left(\\frac{q}{\\varepsilon_0}\\right) = \\frac{dq}{dt} = I_c$, ensuring continuity of current.',
      'Easy', { year: 2026, shift: '2026 Apr S2' }
    );
    h.mcq(
      'In a plane electromagnetic wave travelling in free space, the ratio of average electric energy density $\\langle u_E \\rangle$ to average magnetic energy density $\\langle u_B \\rangle$ is:',
      '$1 : 1$',
      ['$c : 1$', '$1 : c$', '$c^2 : 1$'],
      'Using $E_0 = cB_0$ and $c^2 = 1/(\\mu_0\\varepsilon_0)$, $\\langle u_E \\rangle = \\frac{1}{4}\\varepsilon_0 E_0^2 = \\frac{1}{4\\mu_0}B_0^2 = \\langle u_B \\rangle$, so the ratio is strictly $1:1$.',
      'Easy', { year: 2025, shift: '2025 Jan S1' }
    );
    h.mcq(
      'A plane electromagnetic wave of intensity $I$ is incident normally on a perfectly reflecting mirror. The radiation pressure exerted on the mirror is:',
      '$\\frac{2I}{c}$',
      ['$\\frac{I}{c}$', '$\\frac{I}{2c}$', '$0$'],
      'For normal incidence, momentum absorbed per unit area per second is $I/c$. On a perfectly reflecting surface, momentum reverses, doubling the momentum transfer to $P_{\\text{rad}} = \\frac{2I}{c}$.',
      'Easy', { year: 2025, shift: '2025 Jan S2' }
    );
    h.mcq(
      'In an ideal $LC$ oscillating circuit of natural frequency $f$, the frequency with which the energy stored in the capacitor oscillates is:',
      '$2f$',
      ['$f$', '$\\frac{f}{2}$', '$4f$'],
      'Charge oscillates as $q = q_0\\cos(2\\pi f t)$, so electric energy $U_E = \\frac{q_0^2}{2C}\\cos^2(2\\pi f t) = \\frac{q_0^2}{4C}[1 + \\cos(4\\pi f t)]$ oscillates at frequency $2f$.',
      'Moderate', { year: 2025, shift: '2025 Apr S1' }
    );
    h.mcq(
      'A choke coil is preferred over an ohmic resistor to control alternating current in a fluorescent lamp because:',
      'It offers high inductive reactance with negligible average power dissipation',
      ['It reduces the frequency of the AC supply', 'It converts AC into DC', 'It increases the power factor to unity'],
      'A choke coil has large $L$ and tiny $R$, so $\\cos\\phi = R/Z \\approx 0$ and average power loss $I^2R$ is minimal while $X_L = \\omega L$ limits the current.',
      'Easy', { year: 2025, shift: '2025 Apr S2' }
    );
    h.mcq(
      'Which electromagnetic waves are primarily used in aircraft radar systems and microwave ovens?',
      'Microwaves',
      ['Infrared waves', 'Ultraviolet rays', 'Radio waves of wavelength $> 1\\text{ km}$'],
      'Short-wavelength microwaves ($1\\text{ mm}$ to $0.1\\text{ m}$) are suited for radar navigation and resonant heating of water molecules in ovens.',
      'Easy', { year: 2025, shift: '2025 Jan S1' }
    );
    h.mcq(
      'An EM wave passes from vacuum into a non-magnetic dielectric medium of relative permittivity $\\varepsilon_r = 4$. Its speed $v$ and wavelength $\\lambda$ inside the medium become:',
      '$v = \\frac{c}{2}$ and $\\lambda = \\frac{\\lambda_0}{2}$',
      ['$v = \\frac{c}{4}$ and $\\lambda = \\frac{\\lambda_0}{4}$', '$v = \\frac{c}{2}$ and $\\lambda = \\lambda_0$', '$v = 2c$ and $\\lambda = 2\\lambda_0$'],
      'Speed in medium is $v = \\frac{c}{\\sqrt{\\mu_r\\varepsilon_r}} = \\frac{c}{\\sqrt{4}} = \\frac{c}{2}$. Frequency stays constant, so $\\lambda = \\frac{v}{f} = \\frac{\\lambda_0}{2}$.',
      'Easy', { year: 2025, shift: '2025 Jan S2' }
    );
    h.mcq(
      'In a series $LCR$ circuit driven at angular frequency $\\omega$, if $\\omega$ is gradually increased from a very small value to a very large value, the circuit impedance $Z$:',
      'First decreases to a minimum value $R$ at $\\omega_0$, then increases',
      ['Continuously increases with $\\omega$', 'Continuously decreases with $\\omega$', 'First increases to a maximum at $\\omega_0$, then decreases'],
      'At low $\\omega$, $X_C = 1/(\\omega C)$ is huge; at $\\omega = \\omega_0$, $X_L = X_C$ so $Z_{\\min} = R$; at high $\\omega$, $X_L = \\omega L$ grows large.',
      'Easy', { year: 2025, shift: '2025 Apr S1' }
    );
    h.mcq(
      'To minimize hysteresis loss in a transformer core, the core material should have:',
      'High permeability and narrow hysteresis loop (soft iron)',
      ['Low permeability and wide hysteresis loop (hard steel)', 'Zero conductivity and zero permeability', 'High coercivity and high retentivity'],
      'Energy lost per cycle per unit volume equals the area of the $B$-$H$ hysteresis loop; soft iron has a very narrow loop and high permeability.',
      'Easy', { year: 2025, shift: '2025 Apr S2' }
    );
    h.mcq(
      'Statement I: In a series $RC$ AC circuit, the current leads the applied voltage by an angle $\\phi = \\tan^{-1}(X_C/R)$.\nStatement II: In a series $RL$ AC circuit, the voltage leads the current by an angle $\\phi = \\tan^{-1}(X_L/R)$.',
      'Both Statement I and Statement II are true',
      ['Statement I is true, Statement II is false', 'Statement I is false, Statement II is true', 'Both Statement I and Statement II are false'],
      'In a capacitive circuit current leads voltage ($\\tan\\phi = X_C/R$); in an inductive circuit voltage leads current ($\\tan\\phi = X_L/R$). Both statements are standard phasor facts.',
      'Easy', { year: 2026, shift: '2026 Jan S1' }
    );
    h.mcq(
      'Which of the following electromagnetic radiations is used in LASIK eye surgery and water purification due to its germicidal action?',
      'Ultraviolet (UV) radiation',
      ['Infrared (IR) radiation', 'Microwaves', 'Radio waves'],
      'As stated in NCERT, UV lamps kill germs in water purifiers and focused UV lasers are used in high-precision LASIK eye surgery.',
      'Easy', { year: 2026, shift: '2026 Apr S2' }
    );

    // --- Generator 1: RMS Current of Mixed DC+AC or Two-Frequency AC (8 sets: 6 MCQ, 2 Num) ---
    const rmsSets = [
      [3, 4], [4, 6], [6, 8], [8, 12],
      [5, 10], [3, 6], [4, 8], [12, 16]
    ];
    rmsSets.forEach(([Idc, Iac], i) => {
      // For i even: I(t) = Idc + Iac*sqrt(2)*sin(wt) -> I_rms = sqrt(Idc^2 + Iac^2) (clean integers/values!)
      // For i odd: I(t) = Idc*sqrt(2)*sin(wt) + Iac*sqrt(2)*cos(wt) -> I_rms = sqrt(Idc^2 + Iac^2)
      const irms = Math.sqrt(Idc * Idc + Iac * Iac);
      const isPythag = Number.isInteger(irms);
      if (i < 6) {
        if (i % 2 === 0) {
          h.mcqNum(
            `An electric current in a circuit is given by $I(t) = (${Idc} + ${Iac}\\sqrt{2}\\sin\\omega t)\\text{ A}$. The RMS value of the current is:`,
            irms, 'A', [0.5, 1.5, 2, 0.75],
            `$I_{\\text{rms}} = \\sqrt{I_{\\text{dc}}^2 + \\frac{I_0^2}{2}} = \\sqrt{${Idc}^2 + \\frac{(${Iac}\\sqrt{2})^2}{2}} = \\sqrt{${Idc * Idc} + ${Iac * Iac}} = ${fmt(irms)}\\text{ A}$.`,
            'Moderate'
          );
        } else {
          h.mcqNum(
            `An alternating current is given by $I(t) = (${Idc}\\sqrt{2}\\sin\\omega t + ${Iac}\\sqrt{2}\\cos\\omega t)\\text{ A}$. Its RMS value is:`,
            irms, 'A', [0.5, 1.5, 2, 0.75],
            `Peak current $I_0 = \\sqrt{(${Idc}\\sqrt{2})^2 + (${Iac}\\sqrt{2})^2} = \\sqrt{2(${Idc * Idc} + ${Iac * Iac})}$. Hence $I_{\\text{rms}} = \\frac{I_0}{\\sqrt{2}} = \\sqrt{${Idc * Idc + Iac * Iac}} = ${fmt(irms)}\\text{ A}$.`,
            'Moderate'
          );
        }
      } else {
        const a = i === 6 ? 3 : 6;
        const b = i === 6 ? 4 : 8;
        const ans = Math.sqrt(a * a + b * b);
        h.num(
          `A current $I(t) = (${a} + ${b}\\sqrt{2}\\sin 100\\pi t)\\text{ A}$ flows through a resistor. Find its RMS value (in $\\text{A}$).`,
          ans,
          `$I_{\\text{rms}} = \\sqrt{${a}^2 + \\frac{(${b}\\sqrt{2})^2}{2}} = \\sqrt{${a * a} + ${b * b}} = ${ans}\\text{ A}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 2: Pure L & Pure C Reactances and Current (8 sets: 6 MCQ, 2 Num) ---
    const reactSets = [
      [0.2, 200, 120, true], [0.5, 100, 200, true], [50, 200, 100, false], [25, 400, 200, false],
      [0.4, 250, 200, true], [20, 500, 150, false], [0.25, 400, 220, true], [100, 100, 120, false]
    ];
    reactSets.forEach(([val, w, Vrms, isL], i) => {
      // if isL: L in H, X = w*L; else C in uF, X = 1e6 / (w*C)
      const X = isL ? w * val : 1e6 / (w * val);
      const I = Vrms / X;
      if (i < 6) {
        h.mcqNum(
          isL
            ? `An ideal inductor of inductance $${val}\\text{ H}$ is connected across an AC source of RMS voltage $${Vrms}\\text{ V}$ and angular frequency $${w}\\text{ rad/s}$. The RMS current in the circuit is:`
            : `A capacitor of capacitance $${val}\\text{ }\\mu\\text{F}$ is connected across an AC source of RMS voltage $${Vrms}\\text{ V}$ and angular frequency $${w}\\text{ rad/s}$. The RMS current in the circuit is:`,
          I, 'A', [0.5, 2, 1.5, 0.25],
          isL
            ? `$X_L = \\omega L = (${w})(${val}) = ${fmt(X)}\\text{ }\\Omega$. Thus $I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{X_L} = \\frac{${Vrms}}{${fmt(X)}} = ${fmt(I)}\\text{ A}$.`
            : `$X_C = \\frac{1}{\\omega C} = \\frac{10^6}{${w}\\times ${val}} = ${fmt(X)}\\text{ }\\Omega$. Thus $I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{X_C} = \\frac{${Vrms}}{${fmt(X)}} = ${fmt(I)}\\text{ A}$.`,
          'Easy'
        );
      } else {
        h.num(
          isL
            ? `Find the inductive reactance (in $\\Omega$) of a $${val}\\text{ H}$ inductor connected to an AC source of angular frequency $${w}\\text{ rad/s}$.`
            : `Find the capacitive reactance (in $\\Omega$) of a $${val}\\text{ }\\mu\\text{F}$ capacitor at angular frequency $${w}\\text{ rad/s}$.`,
          X,
          isL
            ? `$X_L = \\omega L = (${w})(${val}) = ${fmt(X)}\\text{ }\\Omega$.`
            : `$X_C = \\frac{1}{\\omega C} = \\frac{10^6}{${w}\\times ${val}} = ${fmt(X)}\\text{ }\\Omega$.`,
          'Easy'
        );
      }
    });

    // --- Generator 3: Series LCR Impedance & RMS Current (8 sets: 6 MCQ, 2 Num) ---
    const lcrSets = [
      [30, 60, 20, 100], [40, 80, 50, 200], [60, 120, 40, 200], [12, 25, 20, 130],
      [8, 18, 12, 100], [15, 30, 10, 125], [24, 50, 40, 130], [30, 70, 30, 250]
    ];
    lcrSets.forEach(([R, XL, XC, V], i) => {
      const Z = Math.sqrt(R * R + (XL - XC) * (XL - XC));
      const I = V / Z;
      if (i < 4) {
        h.mcqNum(
          `In a series $LCR$ circuit, $R = ${R}\\text{ }\\Omega$, $X_L = ${XL}\\text{ }\\Omega$, and $X_C = ${XC}\\text{ }\\Omega$ are connected to a $${V}\\text{ V}$ AC source. The RMS current in the circuit is:`,
          I, 'A', [0.5, 2, 1.5, 0.25],
          `$Z = \\sqrt{R^2 + (X_L - X_C)^2} = \\sqrt{${R}^2 + (${XL} - ${XC})^2} = ${fmt(Z)}\\text{ }\\Omega$. Hence $I_{\\text{rms}} = \\frac{V}{Z} = \\frac{${V}}{${fmt(Z)}} = ${fmt(I)}\\text{ A}$.`,
          'Easy'
        );
      } else if (i < 6) {
        const VR = I * R;
        h.mcqNum(
          `A series $LCR$ circuit with $R = ${R}\\text{ }\\Omega$, $X_L = ${XL}\\text{ }\\Omega$, $X_C = ${XC}\\text{ }\\Omega$ is powered by a $${V}\\text{ V}$ RMS source. The RMS voltage across the resistor is:`,
          VR, 'V', [0.5, 1.5, 0.75, 2],
          `$Z = \\sqrt{${R}^2 + (${XL - XC})^2} = ${fmt(Z)}\\text{ }\\Omega$, $I = \\frac{${V}}{${fmt(Z)}} = ${fmt(I)}\\text{ A}$. Thus $V_R = IR = ${fmt(VR)}\\text{ V}$.`,
          'Moderate'
        );
      } else {
        h.num(
          `In a series $LCR$ circuit, $R = ${R}\\text{ }\\Omega$, $X_L = ${XL}\\text{ }\\Omega$, and $X_C = ${XC}\\text{ }\\Omega$. Calculate the RMS current (in $\\text{A}$) when connected across a $${V}\\text{ V}$ AC supply.`,
          I,
          `$Z = \\sqrt{${R}^2 + (${XL} - ${XC})^2} = ${fmt(Z)}\\text{ }\\Omega \\Rightarrow I = \\frac{${V}}{${fmt(Z)}} = ${fmt(I)}\\text{ A}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 4: Phase Angle & Power Factor cos(phi) (8 sets: 6 MCQ, 2 Num) ---
    const pfSets = [
      [30, 70, 30], [40, 60, 30], [12, 20, 15], [60, 100, 20],
      [8, 14, 8], [15, 28, 8], [25, 35, 20], [50, 170, 50]
    ];
    pfSets.forEach(([R, XL, XC], i) => {
      const Z = Math.sqrt(R * R + (XL - XC) * (XL - XC));
      const cosp = R / Z;
      if (i < 6) {
        h.mcqNum(
          `A series $LCR$ circuit has $R = ${R}\\text{ }\\Omega$, $X_L = ${XL}\\text{ }\\Omega$, and $X_C = ${XC}\\text{ }\\Omega$. The power factor $\\cos\\phi$ of the circuit is:`,
          cosp, '', [0.5, 1.25, 0.75, 1.5],
          `$Z = \\sqrt{${R}^2 + (${XL} - ${XC})^2} = ${fmt(Z)}\\text{ }\\Omega$. Power factor $\\cos\\phi = \\frac{R}{Z} = \\frac{${R}}{${fmt(Z)}} = ${fmt(cosp)}$.`,
          'Easy'
        );
      } else {
        // Ask tan(phi) or 100*cos(phi) for clean integer/decimal
        const tanp = Math.abs(XL - XC) / R;
        h.num(
          `For a series $LCR$ circuit with $R = ${R}\\text{ }\\Omega$, $X_L = ${XL}\\text{ }\\Omega$, and $X_C = ${XC}\\text{ }\\Omega$, find the value of $\\tan\\phi$ (up to 2 decimal places), where $\\phi$ is the phase angle.`,
          tanp,
          `$\\tan\\phi = \\frac{|X_L - X_C|}{R} = \\frac{|${XL} - ${XC}|}{${R}} = ${fmt(tanp)}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 5: Resonance Angular Frequency omega_0 = 1/sqrt(LC) (8 sets: 6 MCQ, 2 Num) ---
    const resSets = [
      [0.25, 16], [0.4, 10], [0.5, 8], [0.1, 40],
      [0.2, 5], [1.0, 4], [0.16, 25], [0.8, 5]
    ];
    resSets.forEach(([L, CuF], i) => {
      const w0 = 1 / Math.sqrt(L * CuF * 1e-6);
      if (i < 6) {
        h.mcqNum(
          `A series $LCR$ circuit has inductance $L = ${L}\\text{ H}$ and capacitance $C = ${CuF}\\text{ }\\mu\\text{F}$. Its resonant angular frequency $\\omega_0$ is:`,
          w0, 'rad/s', [0.5, 2, 0.25, 4],
          `$\\omega_0 = \\frac{1}{\\sqrt{LC}} = \\frac{1}{\\sqrt{${L} \\times ${CuF} \\times 10^{-6}}} = ${fmt(w0)}\\text{ rad/s}$.`,
          'Easy'
        );
      } else {
        h.num(
          `Find the resonant angular frequency $\\omega_0$ (in $\\text{rad/s}$) of a series $LCR$ circuit with $L = ${L}\\text{ H}$ and $C = ${CuF}\\text{ }\\mu\\text{F}$.`,
          w0,
          `$\\omega_0 = \\frac{1}{\\sqrt{LC}} = \\frac{10^3}{\\sqrt{${L}\\times ${CuF}}} = ${fmt(w0)}\\text{ rad/s}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 6: Q-Factor & Bandwidth R/L (8 sets: 6 MCQ, 2 Num) ---
    const qfSets = [
      [0.5, 8, 25], [1.0, 4, 20], [0.4, 10, 10], [0.25, 16, 5],
      [2.0, 2, 40], [0.8, 5, 20], [0.2, 5, 10], [1.6, 10, 8]
    ];
    qfSets.forEach(([L, CuF, R], i) => {
      const Q = (1 / R) * Math.sqrt(L / (CuF * 1e-6));
      const bw = R / L;
      if (i < 4) {
        h.mcqNum(
          `A series $LCR$ circuit has $L = ${L}\\text{ H}$, $C = ${CuF}\\text{ }\\mu\\text{F}$, and $R = ${R}\\text{ }\\Omega$. Its quality factor $Q$ is:`,
          Q, '', [0.5, 2, 0.25, 4],
          `$Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}} = \\frac{1}{${R}}\\sqrt{\\frac{${L}}{${CuF}\\times 10^{-6}}} = ${fmt(Q)}$.`,
          'Moderate'
        );
      } else if (i < 6) {
        h.mcqNum(
          `Find the angular bandwidth $\\Delta\\omega$ (between half-power points) of a series $LCR$ circuit with $L = ${L}\\text{ H}$, $C = ${CuF}\\text{ }\\mu\\text{F}$, and $R = ${R}\\text{ }\\Omega$.`,
          bw, 'rad/s', [0.5, 2, 1.5, 0.25],
          `Bandwidth $\\Delta\\omega = \\frac{R}{L} = \\frac{${R}}{${L}} = ${fmt(bw)}\\text{ rad/s}$.`,
          'Moderate'
        );
      } else {
        h.num(
          `Calculate the quality factor $Q$ of a series $LCR$ circuit having $L = ${L}\\text{ H}$, $C = ${CuF}\\text{ }\\mu\\text{F}$, and $R = ${R}\\text{ }\\Omega$.`,
          Q,
          `$Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}} = \\frac{1}{${R}}\\sqrt{\\frac{${L}}{${CuF}\\times 10^{-6}}} = ${fmt(Q)}$.`,
          'Moderate'
        );
      }
    });

    // --- Generator 7: Average Power & Wattless Current (8 sets: 6 MCQ, 2 Num) ---
    const powSets = [
      [200, 5, 60], [100, 8, 60], [220, 10, 60], [120, 4, 60],
      [200, 6, 30], [100, 10, 30], [240, 5, 60], [150, 8, 60]
    ];
    powSets.forEach(([Vrms, Irms, deg], i) => {
      const cosP = deg === 60 ? 0.5 : 0.866;
      const sinP = deg === 30 ? 0.5 : 0.866;
      const P = Vrms * Irms * 0.5; // used when deg===60
      const Iw = Irms * 0.5; // used when deg===30
      if (i < 4) {
        h.mcqNum(
          `An AC circuit connected to a $${Vrms}\\text{ V}$ (RMS) supply draws an RMS current of $${Irms}\\text{ A}$ lagging the voltage by $60^\\circ$. The average power consumed by the circuit is:`,
          P, 'W', [2, 0.5, 1.5, 0.25],
          `$P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}} \\cos 60^\\circ = (${Vrms})(${Irms})(0.5) = ${fmt(P)}\\text{ W}$.`,
          'Easy'
        );
      } else if (i < 6) {
        h.mcqNum(
          `In an AC circuit, an RMS current of $${Irms}\\text{ A}$ lags the applied voltage by $30^\\circ$. The RMS value of the wattless component of current is:`,
          Iw, 'A', [2, 0.5, 1.5, 3],
          `Wattless current $I_{\\text{wattless}} = I_{\\text{rms}}\\sin\\phi = ${Irms}\\sin 30^\\circ = ${fmt(Iw)}\\text{ A}$.`,
          'Easy'
        );
      } else {
        h.num(
          `A $${Vrms}\\text{ V}$ (RMS) AC source drives an RMS current of $${Irms}\\text{ A}$ with phase difference $60^\\circ$. Find the average power dissipated (in $\\text{W}$).`,
          P,
          `$P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}} \\cos 60^\\circ = (${Vrms})(${Irms})(0.5) = ${fmt(P)}\\text{ W}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 8: LC Oscillations Peak Current I0 = q0 / sqrt(LC) (8 sets: 6 MCQ, 2 Num) ---
    const lcOscSets = [
      [0.25, 16, 4], [0.4, 10, 6], [0.5, 8, 5], [1.0, 4, 8],
      [0.16, 25, 3], [0.2, 5, 2], [0.1, 40, 5], [0.8, 5, 4]
    ];
    lcOscSets.forEach(([L, CuF, qmC], i) => {
      const w = 1 / Math.sqrt(L * CuF * 1e-6);
      const I0 = w * qmC * 1e-3; // in A
      if (i < 6) {
        h.mcqNum(
          `A capacitor of capacitance $${CuF}\\text{ }\\mu\\text{F}$ initially charged to $${qmC}\\text{ mC}$ is connected across an ideal inductor of $${L}\\text{ H}$. The maximum current in the resulting $LC$ oscillations is:`,
          I0, 'A', [0.5, 2, 1.5, 0.25],
          `By energy conservation, $\\frac{1}{2}LI_0^2 = \\frac{q_0^2}{2C} \\Rightarrow I_0 = \\frac{q_0}{\\sqrt{LC}} = \\omega q_0 = (${fmt(w)})(${qmC}\\times 10^{-3}) = ${fmt(I0)}\\text{ A}$.`,
          'Moderate'
        );
      } else {
        h.num(
          `A $${CuF}\\text{ }\\mu\\text{F}$ capacitor charged to $${qmC}\\text{ mC}$ is connected to a $${L}\\text{ H}$ ideal inductor. Find the peak current (in $\\text{A}$) during $LC$ oscillations.`,
          I0,
          `$I_0 = \\frac{q_0}{\\sqrt{LC}} = \\frac{${qmC}\\times 10^{-3}}{\\sqrt{${L}\\times ${CuF}\\times 10^{-6}}} = ${fmt(I0)}\\text{ A}$.`,
          'Moderate'
        );
      }
    });

    // --- Generator 9: Transformer Turns Ratio & Efficiency (8 sets: 6 MCQ, 2 Num) ---
    const trSets = [
      [200, 1000, 220, 2, 100], [500, 100, 250, 5, 100], [400, 2000, 120, 1, 80], [1000, 200, 200, 4, 80],
      [250, 500, 110, 4, 88], [300, 900, 100, 3, 90], [200, 800, 200, 2, 80], [500, 250, 200, 4, 80]
    ];
    trSets.forEach(([Np, Ns, Vp, Is, eff], i) => {
      const Vs = Vp * (Ns / Np);
      const Pout = Vs * Is;
      const Pin = Pout / (eff / 100);
      const Ip = Pin / Vp;
      if (i < 2) {
        h.mcqNum(
          `An ideal transformer has $${Np}$ primary turns and $${Ns}$ secondary turns. If the primary is connected to a $${Vp}\\text{ V}$ AC supply, the secondary voltage is:`,
          Vs, 'V', [0.5, 2, 0.25, 1.5],
          `$\\frac{V_s}{V_p} = \\frac{N_s}{N_p} \\Rightarrow V_s = ${Vp}\\times\\frac{${Ns}}{${Np}} = ${fmt(Vs)}\\text{ V}$.`,
          'Easy'
        );
      } else if (i < 6) {
        h.mcqNum(
          `A transformer of efficiency $${eff}\\%$ has $N_p = ${Np}$ and $N_s = ${Ns}$ turns. With primary voltage $${Vp}\\text{ V}$, the secondary delivers $${Is}\\text{ A}$. The primary current is:`,
          Ip, 'A', [0.5, 2, 0.8, 1.25],
          `$V_s = V_p\\frac{N_s}{N_p} = ${fmt(Vs)}\\text{ V}$. Output power $P_s = V_s I_s = ${fmt(Pout)}\\text{ W}$. Since $\\eta = \\frac{P_s}{V_p I_p}$, $I_p = \\frac{${fmt(Pout)}}{${eff / 100}\\times ${Vp}} = ${fmt(Ip)}\\text{ A}$.`,
          'Moderate'
        );
      } else {
        h.num(
          `A transformer with $N_p = ${Np}$, $N_s = ${Ns}$, and efficiency $${eff}\\%$ operates at $V_p = ${Vp}\\text{ V}$ while supplying $I_s = ${Is}\\text{ A}$. Find the primary current (in $\\text{A}$).`,
          Ip,
          `$V_s = ${Vp}\\times\\frac{${Ns}}{${Np}} = ${fmt(Vs)}\\text{ V}$. $I_p = \\frac{V_s I_s}{\\eta V_p} = \\frac{${fmt(Pout)}}{${eff / 100}\\times ${Vp}} = ${fmt(Ip)}\\text{ A}$.`,
          'Moderate'
        );
      }
    });

    // --- Generator 10: EM Wave E0/B0 = c & Wave Parameters (8 sets: 6 MCQ, 2 Num) ---
    const emSets = [
      [60, 2], [90, 3], [120, 4], [150, 5],
      [240, 8], [300, 10], [180, 6], [450, 15]
    ];
    emSets.forEach(([E0, expected], i) => {
      // B0 = E0 / (3e8) in T -> B0 in nT = E0 / 0.3 = (10*E0)/3; wait for clean nT let's use uT or nT!
      // Wait: 60 / 3e8 = 2e-7 T = 200 nT! Let's compute exact nT: B0_nT = E0 / 0.3
      const B0nT = (E0 / 3e8) * 1e9;
      if (i < 6) {
        h.mcqNum(
          `The electric field amplitude of a plane electromagnetic wave travelling in vacuum is $E_0 = ${E0}\\text{ V/m}$. The amplitude of the associated magnetic field $B_0$ (taking $c = 3\\times 10^8\\text{ m/s}$) is:`,
          B0nT, 'nT', [0.5, 2, 0.1, 10],
          `$B_0 = \\frac{E_0}{c} = \\frac{${E0}}{3\\times 10^8} = ${fmt(B0nT)}\\times 10^{-9}\\text{ T} = ${fmt(B0nT)}\\text{ nT}$.`,
          'Easy'
        );
      } else {
        h.num(
          `In a plane electromagnetic wave in free space, the peak electric field is $${E0}\\text{ V/m}$. Calculate the peak magnetic field (in $\\text{nT}$). (Take $c = 3\\times 10^8\\text{ m/s}$)`,
          B0nT,
          `$B_0 = \\frac{E_0}{c} = \\frac{${E0}}{3\\times 10^8}\\text{ T} = ${fmt(B0nT)}\\text{ nT}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 11: EM Wave Radiation Pressure & Force F = IA/c or 2IA/c (8 sets: 6 MCQ, 2 Num) ---
    const radSets = [
      [15, 20, false], [30, 15, true], [45, 20, false], [60, 10, true],
      [75, 12, false], [90, 10, true], [30, 30, false], [45, 10, true]
    ];
    radSets.forEach(([I, Acm2, refl], i) => {
      // I in W/cm^2 -> Power P = I * Acm2 (in W)! Wait: let's state Power directly or I in W/m^2 & A in m^2 so numbers are clean!
      // If P = I * Acm2 (W), Force = (refl ? 2 : 1) * P / 3e8 N -> in nN = (refl?2:1)*P*10/3
      const P = I * Acm2; // Watts
      const FnN = ((refl ? 2 : 1) * P / 3e8) * 1e9; // exact integer since I is multiple of 3!
      const surf = refl ? 'perfectly reflecting' : 'completely absorbing';
      if (i < 6) {
        h.mcqNum(
          `A light beam of intensity $${I}\\text{ W/cm}^2$ falls normally on a ${surf} surface of area $${Acm2}\\text{ cm}^2$. The average radiation force exerted on the surface (taking $c = 3\\times 10^8\\text{ m/s}$) is:`,
          FnN, 'nN', [0.5, 2, 1.5, 0.25],
          `Total incident power $P = IA = ${I}\\times ${Acm2} = ${P}\\text{ W}$. For a ${surf} surface, $F = \\frac{${refl ? '2P' : 'P'}}{c} = \\frac{${refl ? 2 * P : P}}{3\\times 10^8}\\text{ N} = ${fmt(FnN)}\\text{ nN}$.`,
          'Moderate'
        );
      } else {
        h.num(
          `An electromagnetic wave of intensity $${I}\\text{ W/cm}^2$ strikes a ${surf} surface of area $${Acm2}\\text{ cm}^2$ at normal incidence. Find the radiation force (in $\\text{nN}$). ($c = 3\\times 10^8\\text{ m/s}$)`,
          FnN,
          `$P = IA = ${P}\\text{ W}$. $F = \\frac{${refl ? '2P' : 'P'}}{c} = \\frac{${refl ? 2 * P : P}}{3\\times 10^8}\\text{ N} = ${fmt(FnN)}\\text{ nN}$.`,
          'Moderate'
        );
      }
    });

    return h.out;
  },

  // =========================================================================
  // 3. RAY OPTICS & OPTICAL INSTRUMENTS (phy-ray-optics)
  // =========================================================================
  'phy-ray-optics': () => {
    const h = createChapterHelper('phy-ray-optics');

    // --- 18 Hand-crafted 2026 / 2025 Conceptual, Statement & Trap MCQs ---
    h.mcq(
      'What is the minimum vertical height of a plane mirror required for a person of height $H$ to see their full-length image?',
      '$\\frac{H}{2}$, independent of the person\'s distance from the mirror',
      ['$\\frac{H}{2}$, only when standing at distance $H$ from the mirror', '$H$, independent of distance from the mirror', '$\\frac{H}{4}$, independent of distance from the mirror'],
      'By similar triangles of reflected rays from head and feet, the required mirror height is strictly $H/2$, independent of the horizontal distance between the observer and the mirror.',
      'Easy', { year: 2026, shift: '2026 Jan S1' }
    );
    h.mcq(
      'Keeping the incident ray fixed, if a plane mirror is rotated by an angle $\\theta$ about an axis perpendicular to the plane of incidence, the reflected ray rotates by:',
      '$2\\theta$ in the same sense',
      ['$\\theta$ in the same sense', '$2\\theta$ in the opposite sense', '$\\frac{\\theta}{2}$ in the same sense'],
      'Rotating the mirror by $\\theta$ rotates the normal by $\\theta$, changing the angle of incidence by $\\theta$ and the angle between incident and reflected rays by $2\\theta$ in the same sense.',
      'Easy', { year: 2026, shift: '2026 Jan S2' }
    );
    h.mcq(
      'A symmetric equiconvex glass lens of focal length $f$ is cut into two identical halves (i) along the principal axis, and (ii) perpendicular to the principal axis. The focal lengths of each half in cases (i) and (ii) are respectively:',
      '$f$ and $2f$',
      ['$2f$ and $f$', '$2f$ and $2f$', '$\\frac{f}{2}$ and $2f$'],
      'Cutting along the principal axis keeps both radii of curvature unchanged, so $f_1 = f$ (only aperture/intensity halves). Cutting perpendicular to the axis gives two plano-convex lenses, each with $\\frac{1}{f_2} = (\\mu-1)\\frac{1}{R} = \\frac{1}{2f} \\Rightarrow f_2 = 2f$.',
      'Moderate', { year: 2026, shift: '2026 Apr S1' }
    );
    h.mcq(
      'The lower half of the aperture of a convex lens forming a real image on a screen is covered with black opaque paper. What happens to the image?',
      'The complete image is still formed at the same position, but its intensity is reduced to half',
      ['The lower half of the image disappears', 'The upper half of the image disappears', 'The focal length doubles and the image shifts'],
      'Every part of a lens refracts rays from every point of the object to form the full image. Blocking half the aperture halves the light energy reaching the image without truncating it.',
      'Easy', { year: 2026, shift: '2026 Apr S2' }
    );
    h.mcq(
      'A convex lens made of glass ($\\mu_g = 1.5$) is completely immersed in a liquid of refractive index $\\mu_l = 1.65$. The lens will behave as a:',
      'Diverging lens',
      ['Converging lens of shorter focal length', 'Converging lens of longer focal length', 'Plane glass plate of infinite focal length'],
      'By Lens Maker\'s formula, $\\frac{1}{f} = \\left(\\frac{\\mu_g}{\\mu_l} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$. Since $\\mu_g < \\mu_l$, the factor $\\left(\\frac{\\mu_g}{\\mu_l} - 1\\right)$ becomes negative, flipping a convex lens into a diverging lens.',
      'Easy', { year: 2026, shift: '2026 Jan S1' }
    );
    h.mcq(
      'Statement I: Total internal reflection occurs only when light travels from an optically denser medium to an optically rarer medium at an angle of incidence exceeding the critical angle.\nStatement II: In an optical fibre, the refractive index of the cladding is greater than that of the core.',
      'Statement I is true, Statement II is false',
      ['Both Statement I and Statement II are true', 'Statement I is false, Statement II is true', 'Both Statement I and Statement II are false'],
      'Statement I correctly states both conditions for TIR. In an optical fibre, light undergoes TIR inside the core, which requires $\\mu_{\\text{core}} > \\mu_{\\text{cladding}}$; hence Statement II is false.',
      'Easy', { year: 2026, shift: '2026 Jan S2' }
    );
    h.mcq(
      'When a monochromatic light ray passes from air into glass ($\\mu = 1.5$), which property remains strictly unchanged?',
      'Frequency',
      ['Wavelength', 'Speed', 'Momentum'],
      'Frequency depends solely on the source and never changes on refraction. Both speed ($v = c/\\mu$) and wavelength ($\\lambda = \\lambda_0/\\mu$) decrease by factor $\\mu$.',
      'Easy', { year: 2026, shift: '2026 Apr S1' }
    );
    h.mcq(
      'At the position of minimum deviation in a triangular glass prism of refracting angle $A$, which relation ALWAYS holds?',
      '$i = e$ and $r_1 = r_2 = \\frac{A}{2}$',
      ['$i = 90^\\circ$ and $e = 0^\\circ$', '$r_1 = A$ and $r_2 = 0$', '$i + e = A$'],
      'Minimum deviation occurs symmetrically when the angle of incidence equals the angle of emergence ($i = e$), so $r_1 = r_2 = A/2$ and the ray inside an isosceles prism runs parallel to the base.',
      'Easy', { year: 2026, shift: '2026 Apr S2' }
    );
    h.mcq(
      'For a triangular prism of refracting angle $A$ and critical angle $i_c$, no light ray can emerge from the second refracting face for ANY angle of incidence if:',
      '$A > 2i_c$',
      ['$A < i_c$', '$A = i_c$', '$A < 2i_c$'],
      'Even at grazing incidence ($i = 90^\\circ$), $r_1 = i_c$. Then $r_2 = A - r_1 = A - i_c$. For TIR at the second face even for this minimum $r_2$, we require $r_2 > i_c \\Rightarrow A > 2i_c$.',
      'Moderate', { year: 2025, shift: '2025 Jan S1' }
    );
    h.mcq(
      'In the displacement method of measuring focal length $f$ of a convex lens, a sharp image is formed on a fixed screen for two lens positions separated by $d$. The minimum distance $D$ between object and screen must satisfy:',
      '$D > 4f$',
      ['$D > 2f$', '$D < 4f$', '$D > f$'],
      'Two distinct real image positions exist only if the object-to-screen separation exceeds $4f$, giving $f = \\frac{D^2 - d^2}{4D}$.',
      'Easy', { year: 2025, shift: '2025 Jan S2' }
    );
    h.mcq(
      'An astronomical refracting telescope is designed with an objective lens having:',
      'Large focal length and large aperture',
      ['Small focal length and small aperture', 'Large focal length and small aperture', 'Small focal length and large aperture'],
      'Large focal length $f_o$ increases magnifying power ($M = f_o/f_e$), while large aperture gathers more light from faint stars and improves resolving power ($\\propto D/\\lambda$).',
      'Easy', { year: 2025, shift: '2025 Apr S1' }
    );
    h.mcq(
      'For a compound microscope to achieve high magnifying power, the focal lengths of its objective ($f_o$) and eyepiece ($f_e$) should satisfy:',
      'Both $f_o$ and $f_e$ are small, with $f_o < f_e$',
      ['Both $f_o$ and $f_e$ are very large, with $f_o > f_e$', '$f_o$ is very large and $f_e$ is very small', '$f_o = f_e = 1\\text{ m}$'],
      'Since $M \\approx \\frac{L}{f_o}\\frac{D}{f_e}$, both focal lengths must be small, with the objective having the smaller focal length and smaller aperture.',
      'Easy', { year: 2025, shift: '2025 Apr S2' }
    );
    h.mcq(
      'Two thin lenses of focal lengths $f_1, f_2$ and dispersive powers $\\omega_1, \\omega_2$ placed in contact form an achromatic doublet when:',
      '$\\frac{\\omega_1}{f_1} + \\frac{\\omega_2}{f_2} = 0$',
      ['$\\omega_1 f_1 + \\omega_2 f_2 = 0$', '$\\frac{\\omega_1}{f_1} - \\frac{\\omega_2}{f_2} = 0$', '$\\omega_1 + \\omega_2 = 0$'],
      'Zero net chromatic aberration requires $d\\left(\\frac{1}{f_1} + \\frac{1}{f_2}\\right) = 0 \\Rightarrow \\frac{\\omega_1}{f_1} + \\frac{\\omega_2}{f_2} = 0$, so one lens must be convex and the other concave.',
      'Moderate', { year: 2025, shift: '2025 Jan S1' }
    );
    h.mcq(
      'A convex mirror is universally used as a rear-view mirror in vehicles because for any real object it always produces:',
      'A virtual, erect, and diminished image with a wide field of view',
      ['A real, inverted, and magnified image', 'A virtual, erect, and magnified image', 'A real, erect, and diminished image'],
      'Regardless of object distance $u < 0$, a convex mirror ($f > 0$) always yields $0 < v < f$ and $0 < m < 1$, giving an erect diminished image over a wide field of view.',
      'Easy', { year: 2025, shift: '2025 Jan S2' }
    );
    h.mcq(
      'How do a primary rainbow and a secondary rainbow differ in terms of internal reflections inside spherical raindrops?',
      'Primary involves 1 internal reflection (red on outside); secondary involves 2 internal reflections (violet on outside)',
      ['Primary involves 2 internal reflections; secondary involves 1 internal reflection', 'Both involve 1 internal reflection with reversed dispersion', 'Primary is due to diffraction while secondary is due to TIR'],
      'A primary rainbow undergoes refraction, 1 internal reflection, and refraction (violet inner, red outer); a secondary rainbow undergoes 2 internal reflections, reversing the colour order and lowering intensity.',
      'Moderate', { year: 2025, shift: '2025 Apr S1' }
    );
    h.mcq(
      'The focal length of a spherical mirror of radius of curvature $R$ when immersed in water ($\\mu = 4/3$):',
      'Remains unchanged at $R/2$',
      ['Becomes $\\frac{4}{3}(R/2)$', 'Becomes $\\frac{3}{4}(R/2)$', 'Increases by a factor of $4$'],
      'Reflection depends purely on geometry ($\\angle i = \\angle r$) and not on the refractive index of the surrounding medium. Hence a mirror\'s focal length stays $R/2$ in water (unlike a lens!).',
      'Easy', { year: 2025, shift: '2025 Apr S2' }
    );
    h.mcq(
      'In the displacement method with a convex lens, the sizes of the two sharp real images formed on the screen are $I_1$ and $I_2$. The actual height $O$ of the object is:',
      '$\\sqrt{I_1 I_2}$',
      ['$\\frac{I_1 + I_2}{2}$', '$\\frac{2I_1 I_2}{I_1 + I_2}$', '$|I_1 - I_2|$'],
      'The two conjugate lens positions have reciprocal magnifications $m_1 = v/u$ and $m_2 = u/v$, so $m_1 m_2 = 1 \\Rightarrow \\frac{I_1}{O}\\frac{I_2}{O} = 1 \\Rightarrow O = \\sqrt{I_1 I_2}$.',
      'Easy', { year: 2026, shift: '2026 Jan S1' }
    );
    h.mcq(
      'Statement I: A spherical concave mirror can form a virtual, erect, magnified image of a real object placed between its pole and focus.\nStatement II: The power of a concave mirror of focal length $f$ (in metres, $f < 0$) is given by $P = -\\frac{1}{f} > 0$.',
      'Both Statement I and Statement II are true',
      ['Statement I is true, Statement II is false', 'Statement I is false, Statement II is true', 'Both Statement I and Statement II are false'],
      'Concave mirrors act as converging mirrors (positive power $P = -1/f > 0$) and produce a virtual magnified image when $|u| < |f|$. Both statements are correct.',
      'Moderate', { year: 2026, shift: '2026 Apr S2' }
    );

    // --- Generator 1: Plane Mirror Images & Velocity (8 sets: 6 MCQ, 2 Num) ---
    const pmSets = [
      [60, true], [45, true], [30, true], [72, true],
      [4, 2], [6, 3], [5, -2], [8, 3]
    ];
    pmSets.forEach(([a, b], i) => {
      if (i < 4) {
        const theta = a;
        const n = 360 / theta - 1;
        h.mcqNum(
          `Two plane mirrors are inclined to each other at an angle of $${theta}^\\circ$. An object is placed symmetrically on the angle bisector between them. The total number of images formed is:`,
          n, '', [0.5, 1.5, 2, 0.75],
          `$m = \\frac{360^\\circ}{${theta}^\\circ} = ${360 / theta}$. Since the object lies symmetrically on the angle bisector, the number of images is $n = m - 1 = ${n}$.`,
          'Easy'
        );
      } else if (i < 6) {
        const vo = a, vm = b;
        // Object moves along +x at vo, mirror moves along +x at vm -> vI = 2*vm - vo
        const vI = 2 * vm - vo;
        h.mcqNum(
          `A point object moves along the $+x$-axis with velocity $${vo}\\text{ m/s}$ towards a plane mirror moving along the $+x$-axis with velocity $${vm}\\text{ m/s}$ (mirror lies in the $yz$-plane). The $x$-component of the image velocity is:`,
          vI, 'm/s', [2, -1, 0.5, 3],
          `Normal to the mirror, $v_I = 2v_m - v_o = 2(${vm}) - ${vo} = ${fmt(vI)}\\text{ m/s}$.`,
          'Moderate'
        );
      } else {
        const vo = a, vm = b;
        const vI = Math.abs(2 * vm - vo);
        h.num(
          `An object moves at $${vo}\\text{ m/s}$ along $+x$ while a plane mirror perpendicular to the $x$-axis moves at $${vm}\\text{ m/s}$ along $+x$. Find the speed of the image (in $\\text{m/s}$).`,
          vI,
          `$v_I = 2v_m - v_o = 2(${vm}) - ${vo} = ${2 * vm - vo}\\text{ m/s}$, so speed is $|v_I| = ${vI}\\text{ m/s}$.`,
          'Moderate'
        );
      }
    });

    // --- Generator 2: Spherical Mirror Formula & Magnification (8 sets: 6 MCQ, 2 Num) ---
    const mirSets = [
      [-15, -30], [-10, -15], [-20, -60], [-12, -18],
      [20, -20], [15, -30], [-10, -20], [-12, -36]
    ];
    mirSets.forEach(([f, u], i) => {
      const v = (u * f) / (u - f);
      const m = -v / u;
      const kind = f < 0 ? 'concave' : 'convex';
      if (i < 4) {
        h.mcqNum(
          `An object is placed $${Math.abs(u)}\\text{ cm}$ in front of a ${kind} mirror of focal length $${Math.abs(f)}\\text{ cm}$. The distance of the image from the pole is:`,
          Math.abs(v), 'cm', [0.5, 2, 1.5, 0.75],
          `Using $\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$ with $f = ${f}\\text{ cm}, u = ${u}\\text{ cm}$: $\\frac{1}{v} = \\frac{1}{${f}} - \\frac{1}{${u}} \\Rightarrow v = ${fmt(v)}\\text{ cm}$ (distance $${fmt(Math.abs(v))}\\text{ cm}$).`,
          'Easy'
        );
      } else if (i < 6) {
        h.mcqNum(
          `An object is placed $${Math.abs(u)}\\text{ cm}$ in front of a ${kind} mirror of focal length $${Math.abs(f)}\\text{ cm}$. The linear magnification $m$ of the image is:`,
          m, '', [2, 0.5, 1.5, 0.25],
          `$m = \\frac{f}{f - u} = \\frac{${f}}{${f} - (${u})} = ${fmt(m)}$.`,
          'Easy'
        );
      } else {
        h.num(
          `A real object is placed $${Math.abs(u)}\\text{ cm}$ in front of a ${kind} mirror of focal length $${Math.abs(f)}\\text{ cm}$. Find the image distance $|v|$ (in $\\text{cm}$) from the mirror.`,
          Math.abs(v),
          `$\\frac{1}{v} = \\frac{1}{${f}} - \\frac{1}{${u}} \\Rightarrow v = ${fmt(v)}\\text{ cm}$, so $|v| = ${fmt(Math.abs(v))}\\text{ cm}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 3: Apparent Depth & Normal Shift (8 sets: 6 MCQ, 2 Num) ---
    const appSets = [
      [12, 1.5], [16, 4 / 3], [15, 1.5], [24, 1.6],
      [9, 1.5], [20, 4 / 3], [18, 1.5], [30, 1.5]
    ];
    appSets.forEach(([t, mu], i) => {
      const dApp = t / mu;
      const shift = t - dApp;
      const muStr = Math.abs(mu - 4 / 3) < 1e-6 ? '4/3' : String(mu);
      if (i < 3) {
        h.mcqNum(
          `A coin lies at the bottom of a tank filled to a depth of $${t}\\text{ cm}$ with a transparent liquid of refractive index $\\mu = ${muStr}$. Viewed nearly normally from air, its apparent depth is:`,
          dApp, 'cm', [0.5, 1.5, 1.25, 0.75],
          `$d_{\\text{app}} = \\frac{d_{\\text{real}}}{\\mu} = \\frac{${t}}{${muStr}} = ${fmt(dApp)}\\text{ cm}$.`,
          'Easy'
        );
      } else if (i < 6) {
        h.mcqNum(
          `A glass slab of thickness $${t}\\text{ cm}$ and refractive index $\\mu = ${muStr}$ is placed over a printed mark. The upward normal shift of the mark when viewed normally is:`,
          shift, 'cm', [0.5, 2, 1.5, 0.75],
          `Normal shift $\\Delta x = t\\left(1 - \\frac{1}{\\mu}\\right) = ${t}\\left(1 - \\frac{1}{${muStr}}\\right) = ${fmt(shift)}\\text{ cm}$.`,
          'Easy'
        );
      } else {
        h.num(
          `A parallel-sided glass slab of thickness $${t}\\text{ cm}$ and refractive index $${muStr}$ rests on an ink dot. Calculate the upward normal shift of the dot (in $\\text{cm}$) for normal viewing.`,
          shift,
          `$\\Delta x = t\\left(1 - \\frac{1}{\\mu}\\right) = ${t}\\left(1 - \\frac{1}{${muStr}}\\right) = ${fmt(shift)}\\text{ cm}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 4: Snell's Law & Two-Layer Apparent Depth (8 sets: 6 MCQ, 2 Num) ---
    const multiLayerSets = [
      [12, 1.5, 8, 4 / 3], [15, 1.5, 12, 4 / 3], [9, 1.5, 16, 4 / 3], [6, 1.5, 20, 4 / 3],
      [18, 1.5, 12, 4 / 3], [12, 1.5, 16, 4 / 3], [15, 1.5, 8, 4 / 3], [21, 1.5, 12, 4 / 3]
    ];
    multiLayerSets.forEach(([t1, m1, t2, m2], i) => {
      const dApp = t1 / m1 + t2 / m2;
      if (i < 6) {
        h.mcqNum(
          `A vessel contains a $${t1}\\text{ cm}$ thick layer of glass ($\\mu_1 = 1.5$) below a $${t2}\\text{ cm}$ thick layer of water ($\\mu_2 = 4/3$). The apparent depth of a mark at the bottom when viewed normally from air is:`,
          dApp, 'cm', [0.5, 1.5, 1.25, 0.75],
          `$d_{\\text{app}} = \\frac{t_1}{\\mu_1} + \\frac{t_2}{\\mu_2} = \\frac{${t1}}{1.5} + \\frac{${t2}}{4/3} = ${fmt(t1 / m1)} + ${fmt(t2 / m2)} = ${fmt(dApp)}\\text{ cm}$.`,
          'Moderate'
        );
      } else {
        h.num(
          `A mark at the bottom of a tank lies beneath $${t1}\\text{ cm}$ of glass ($\\mu = 1.5$) topped by $${t2}\\text{ cm}$ of water ($\\mu = 4/3$). Find its apparent depth (in $\\text{cm}$) for normal viewing.`,
          dApp,
          `$d_{\\text{app}} = \\frac{${t1}}{1.5} + \\frac{${t2}}{4/3} = ${fmt(dApp)}\\text{ cm}$.`,
          'Moderate'
        );
      }
    });

    // --- Generator 5: TIR Critical Angle & Circle of Illuminance (8 sets: 6 MCQ, 2 Num) ---
    // Use clean Pythagorean-like mu = 5/3 (sqrt(mu^2-1) = 4/3), mu = 5/4 (sqrt(mu^2-1) = 3/4), mu = sqrt(2) (sqrt = 1), mu = sqrt(5) (sqrt = 2)
    const tirSets = [
      [4, '5/3', 5 / 3], [3, '5/4', 5 / 4], [8, '5/3', 5 / 3], [6, '5/4', 5 / 4],
      [10, '\\sqrt{2}', Math.SQRT2], [12, '\\sqrt{5}', Math.sqrt(5)], [12, '5/3', 5 / 3], [9, '5/4', 5 / 4]
    ];
    tirSets.forEach(([hDepth, muTex, mu], i) => {
      const R = hDepth / Math.sqrt(mu * mu - 1);
      if (i < 6) {
        h.mcqNum(
          `A point light source is placed at a depth of $${hDepth}\\text{ m}$ below the surface of a transparent liquid of refractive index $\\mu = ${muTex}$. The radius of the circular patch (circle of illuminance) on the surface through which light emerges into air is:`,
          R, 'm', [0.5, 2, 1.5, 0.75],
          `$R = \\frac{h}{\\sqrt{\\mu^2 - 1}} = \\frac{${hDepth}}{\\sqrt{(${muTex})^2 - 1}} = ${fmt(R)}\\text{ m}$.`,
          'Moderate'
        );
      } else {
        h.num(
          `A bulb is submerged at depth $${hDepth}\\text{ m}$ in a liquid of refractive index $\\mu = ${muTex}$. Find the radius (in $\\text{m}$) of the bright circle formed on the liquid surface by emerging rays.`,
          R,
          `$R = \\frac{h}{\\sqrt{\\mu^2 - 1}} = ${fmt(R)}\\text{ m}$.`,
          'Moderate'
        );
      }
    });

    // --- Generator 6: Refraction at Spherical Surface mu2/v - mu1/u = (mu2 - mu1)/R (8 sets: 6 MCQ, 2 Num) ---
    const sphRefSets = [
      [1, 1.5, 20, -60], [1, 1.5, 10, -30], [1, 1.5, 20, -80], [1, 1.5, 30, -90],
      [1, 1.5, 15, -45], [1, 1.5, 10, -60], [1, 1.5, 20, -100], [1, 1.5, 12, -36]
    ];
    sphRefSets.forEach(([m1, m2, R, u], i) => {
      // m2/v = (m2-m1)/R + m1/u
      const rhs = (m2 - m1) / R + m1 / u;
      const v = m2 / rhs;
      if (i < 6) {
        h.mcqNum(
          `A point object is placed in air ($\\mu_1 = 1$) at a distance of $${Math.abs(u)}\\text{ cm}$ in front of a convex spherical glass surface ($\\mu_2 = 1.5$) of radius of curvature $${R}\\text{ cm}$. The image is formed inside glass at a distance of:`,
          v, 'cm', [0.5, 2, 1.5, 0.75],
          `$\\frac{\\mu_2}{v} - \\frac{\\mu_1}{u} = \\frac{\\mu_2 - \\mu_1}{R} \\Rightarrow \\frac{1.5}{v} - \\frac{1}{${u}} = \\frac{0.5}{${R}} \\Rightarrow v = ${fmt(v)}\\text{ cm}$.`,
          'Moderate'
        );
      } else {
        // Choose exact integer v for numericals: (1, 1.5, 20, -100) -> 0.5/20 - 1/100 = 0.025 - 0.01 = 0.015 -> v = 1.5/0.015 = 100 cm!
        // (1, 1.5, 12, -36) -> 0.5/12 - 1/36 = 1.5/36 - 1/36 = 0.5/36 -> v = 1.5 / (0.5/36) = 108 cm!
        h.num(
          `A point object in air lies $${Math.abs(u)}\\text{ cm}$ in front of a convex glass surface ($\\mu = 1.5$) of radius of curvature $${R}\\text{ cm}$. Find the distance (in $\\text{cm}$) of the image formed inside the glass from the pole.`,
          v,
          `$\\frac{1.5}{v} = \\frac{0.5}{${R}} + \\frac{1}{${u}} \\Rightarrow v = ${fmt(v)}\\text{ cm}$.`,
          'Moderate'
        );
      }
    });

    // --- Generator 7: Lens Maker's Formula & Lens Immersed in Liquid (8 sets: 6 MCQ, 2 Num) ---
    const lmfSets = [
      [1.5, 20, -20, 1], [1.5, 15, Infinity, 1], [1.6, 24, -24, 1], [1.5, 30, -30, 1],
      [1.5, 20, -20, 4 / 3], [1.5, 15, -15, 4 / 3], [1.5, 10, -10, 4 / 3], [1.5, 25, -25, 4 / 3]
    ];
    lmfSets.forEach(([mug, R1, R2, mul], i) => {
      const invF = (mug / mul - 1) * (1 / R1 - (R2 === Infinity ? 0 : 1 / R2));
      const f = 1 / invF;
      if (i < 4) {
        const desc = R2 === Infinity
          ? `A plano-convex glass lens ($\\mu = ${mug}$) has radius of curvature $${R1}\\text{ cm}$ for its curved face`
          : `An equiconvex glass lens ($\\mu = ${mug}$) has radii of curvature of magnitude $${R1}\\text{ cm}$ each`;
        h.mcqNum(
          `${desc}. Its focal length in air is:`,
          f, 'cm', [0.5, 2, 1.5, 0.75],
          `$\\frac{1}{f} = (${mug} - 1)\\left(\\frac{1}{${R1}}${R2 === Infinity ? '' : ` - \\frac{1}{${R2}}`}\\right) \\Rightarrow f = ${fmt(f)}\\text{ cm}$.`,
          'Easy'
        );
      } else if (i < 6) {
        const fair = 1 / ((mug - 1) * (2 / R1));
        h.mcqNum(
          `A glass convex lens ($\\mu_g = 1.5$) of focal length $${fmt(fair)}\\text{ cm}$ in air is completely immersed in water ($\\mu_w = 4/3$). Its new focal length in water is:`,
          f, 'cm', [0.5, 2, 0.25, 1.5],
          `$\\frac{f_w}{f_a} = \\frac{\\mu_g - 1}{\\frac{\\mu_g}{\\mu_w} - 1} = \\frac{0.5}{1.5/(4/3) - 1} = \\frac{0.5}{0.125} = 4$. Thus $f_w = 4\\times ${fmt(fair)} = ${fmt(f)}\\text{ cm}$.`,
          'Moderate'
        );
      } else {
        const fair = 1 / ((mug - 1) * (2 / R1));
        h.num(
          `A convex glass lens ($\\mu_g = 1.5$) has focal length $${fmt(fair)}\\text{ cm}$ in air. Find its focal length (in $\\text{cm}$) when completely immersed in water ($\\mu_w = 4/3$).`,
          f,
          `$f_w = 4 f_a = 4 \\times ${fmt(fair)} = ${fmt(f)}\\text{ cm}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 8: Thin Lens Formula & Displacement Method (8 sets: 6 MCQ, 2 Num) ---
    const lensSets = [
      [15, -30], [20, -30], [12, -18], [10, -15],
      [100, 20], [90, 30], [80, 40], [100, 60]
    ];
    lensSets.forEach(([a, b], i) => {
      if (i < 4) {
        const f = a, u = b;
        const v = (u * f) / (u + f);
        h.mcqNum(
          `An object is placed $${Math.abs(u)}\\text{ cm}$ in front of a thin convex lens of focal length $${f}\\text{ cm}$. The distance of the real image formed on the other side of the lens is:`,
          v, 'cm', [0.5, 2, 1.5, 0.75],
          `$\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f} \\Rightarrow \\frac{1}{v} = \\frac{1}{${f}} + \\frac{1}{${u}} \\Rightarrow v = ${fmt(v)}\\text{ cm}$.`,
          'Easy'
        );
      } else if (i < 6) {
        const D = a, d = b;
        const f = (D * D - d * d) / (4 * D);
        h.mcqNum(
          `In a displacement method experiment, the distance between the object and screen is $${D}\\text{ cm}$, and the two lens positions giving sharp images are separated by $${d}\\text{ cm}$. The focal length of the convex lens is:`,
          f, 'cm', [0.5, 2, 1.5, 0.75],
          `$f = \\frac{D^2 - d^2}{4D} = \\frac{${D}^2 - ${d}^2}{4\\times ${D}} = ${fmt(f)}\\text{ cm}$.`,
          'Moderate'
        );
      } else {
        const D = a, d = b;
        const f = (D * D - d * d) / (4 * D);
        h.num(
          `In the lens displacement method, object and screen are separated by $${D}\\text{ cm}$ and the distance between the two sharp-image lens positions is $${d}\\text{ cm}$. Find the focal length of the lens (in $\\text{cm}$).`,
          f,
          `$f = \\frac{D^2 - d^2}{4D} = \\frac{${D * D - d * d}}{${4 * D}} = ${fmt(f)}\\text{ cm}$.`,
          'Moderate'
        );
      }
    });

    // --- Generator 9: Lens Combinations (Contact, Separated, Silvered) (8 sets: 6 MCQ, 2 Num) ---
    const combSets = [
      [20, -40, 0], [15, 30, 0], [20, 20, 10], [25, 25, 10],
      [20, 30, 10], [40, -20, 0], [15, Infinity, -1], [20, Infinity, -1]
    ];
    combSets.forEach(([f1, f2, mode], i) => {
      if (mode === 0) {
        // In contact
        const feq = (f1 * f2) / (f1 + f2);
        const P = 100 / feq;
        h.mcqNum(
          `Two thin lenses of focal lengths $${f1}\\text{ cm}$ and $${f2}\\text{ cm}$ are placed coaxially in contact. The equivalent power of the combination is:`,
          P, 'D', [0.5, 2, 1.5, -1],
          `$P = P_1 + P_2 = \\frac{100}{${f1}} + \\frac{100}{${f2}} = ${fmt(P)}\\text{ D}$.`,
          'Easy'
        );
      } else if (mode > 0) {
        // Separated by d = mode cm
        const d = mode;
        const invF = 1 / f1 + 1 / f2 - d / (f1 * f2);
        const feq = 1 / invF;
        h.mcqNum(
          `Two thin convex lenses of focal lengths $${f1}\\text{ cm}$ and $${f2}\\text{ cm}$ are placed coaxially at a separation of $${d}\\text{ cm}$ in air. The equivalent focal length of the combination is:`,
          feq, 'cm', [0.5, 2, 1.5, 0.75],
          `$\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} - \\frac{d}{f_1 f_2} = \\frac{1}{${f1}} + \\frac{1}{${f2}} - \\frac{${d}}{${f1 * f2}} \\Rightarrow F = ${fmt(feq)}\\text{ cm}$.`,
          'Moderate'
        );
      } else {
        // Silvered plano-convex lens (plane side silvered): f_m = Infinity, f_eq = f_l / 2 (acts as concave mirror of focal length f_l/2)
        const feq = f1 / 2;
        h.num(
          `The plane surface of a plano-convex lens of focal length $${f1}\\text{ cm}$ is silvered. Find the magnitude of the equivalent focal length (in $\\text{cm}$) of the resulting mirror system.`,
          feq,
          `Since the plane mirror has $f_m = \\infty$, $\\frac{1}{f_{\\text{eq}}} = \\frac{2}{f_l} + \\frac{1}{f_m} = \\frac{2}{${f1}} \\Rightarrow |f_{\\text{eq}}| = \\frac{${f1}}{2} = ${fmt(feq)}\\text{ cm}$.`,
          'Moderate'
        );
      }
    });

    // --- Generator 10: Prism Deviation & Thin Prism (8 sets: 6 MCQ, 2 Num) ---
    const prismSets = [
      [60, 45, 55, 'gen'], [60, 50, 40, 'gen'], [60, 30, 0, 'min'], [60, 60, 0, 'min'],
      [6, 1.5, 0, 'thin'], [8, 1.6, 0, 'thin'], [10, 1.5, 0, 'thin'], [5, 1.6, 0, 'thin']
    ];
    prismSets.forEach(([A, p2, p3, kind], i) => {
      if (kind === 'gen') {
        const delta = p2 + p3 - A;
        h.mcqNum(
          `A light ray enters a glass prism of refracting angle $${A}^\\circ$ at an angle of incidence $${p2}^\\circ$ and emerges at an angle of emergence $${p3}^\\circ$. The angle of deviation suffered by the ray is:`,
          delta, '^\\circ', [0.5, 1.5, 2, 0.75],
          `$\\delta = i + e - A = ${p2}^\\circ + ${p3}^\\circ - ${A}^\\circ = ${delta}^\\circ$.`,
          'Easy'
        );
      } else if (kind === 'min') {
        const dm = p2;
        const mu = Math.sin(((A + dm) * Math.PI) / 360) / Math.sin((A * Math.PI) / 360);
        const exactTex = dm === 30 ? '$\\sqrt{2}$' : '$\\sqrt{3}$';
        const dists = dm === 30
          ? ['$\\sqrt{3}$', '$1.5$', '$\\frac{\\sqrt{3}}{2}$']
          : ['$\\sqrt{2}$', '$1.5$', '$2$'];
        h.mcq(
          `An equilateral glass prism ($A = 60^\\circ$) produces a minimum deviation of $${dm}^\\circ$ for a monochromatic ray. The refractive index of the prism material is:`,
          exactTex, dists,
          `$\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin(A/2)} = \\frac{\\sin(${(A + dm) / 2}^\\circ)}{\\sin 30^\\circ} = ${exactTex.replace(/\$/g, '')}$.`,
          'Easy'
        );
      } else if (i < 6) {
        const mu = p2;
        const delta = (mu - 1) * A;
        h.mcqNum(
          `A thin glass prism of refracting angle $${A}^\\circ$ and refractive index $${mu}$ deviates a light ray by approximately:`,
          delta, '^\\circ', [0.5, 2, 1.5, 0.75],
          `For a thin prism, $\\delta = (\\mu - 1)A = (${mu} - 1)\\times ${A}^\\circ = ${fmt(delta)}^\\circ$.`,
          'Easy'
        );
      } else {
        const mu = p2;
        const delta = (mu - 1) * A;
        h.num(
          `A thin prism of refracting angle $${A}^\\circ$ is made of glass of refractive index $${mu}$. Find the angle of minimum deviation (in degrees).`,
          delta,
          `$\\delta = (\\mu - 1)A = (${mu} - 1)(${A}^\\circ) = ${fmt(delta)}^\\circ$.`,
          'Easy'
        );
      }
    });

    // --- Generator 11: Optical Instruments (Microscope & Telescope) (8 sets: 6 MCQ, 2 Num) ---
    const instSets = [
      [100, 5, 'telM'], [120, 4, 'telM'], [80, 5, 'telL'], [150, 6, 'telL'],
      [1, 5, 'mic'], [2, 5, 'mic'], [120, 6, 'telM'], [100, 4, 'telL']
    ];
    instSets.forEach(([fo, fe, mode], i) => {
      if (mode === 'telM') {
        const M = fo / fe;
        if (i < 6) {
          h.mcqNum(
            `An astronomical refracting telescope in normal adjustment has an objective of focal length $${fo}\\text{ cm}$ and an eyepiece of focal length $${fe}\\text{ cm}$. Its magnifying power is:`,
            M, '', [0.5, 2, 1.5, 0.25],
            `In normal adjustment, magnifying power $M = \\frac{f_o}{f_e} = \\frac{${fo}}{${fe}} = ${fmt(M)}$.`,
            'Easy'
          );
        } else {
          h.num(
            `Find the angular magnification of an astronomical telescope in normal adjustment having objective focal length $${fo}\\text{ cm}$ and eyepiece focal length $${fe}\\text{ cm}$.`,
            M,
            `$M = \\frac{f_o}{f_e} = \\frac{${fo}}{${fe}} = ${fmt(M)}$.`,
            'Easy'
          );
        }
      } else if (mode === 'telL') {
        const L = fo + fe;
        if (i < 6) {
          h.mcqNum(
            `An astronomical telescope has an objective of focal length $${fo}\\text{ cm}$ and an eyepiece of focal length $${fe}\\text{ cm}$. The tube length for normal adjustment (final image at infinity) is:`,
            L, 'cm', [0.5, 1.5, 2, 0.75],
            `In normal adjustment, tube length $L = f_o + f_e = ${fo} + ${fe} = ${L}\\text{ cm}$.`,
            'Easy'
          );
        } else {
          h.num(
            `Calculate the length of the tube (in $\\text{cm}$) of an astronomical telescope in normal adjustment with $f_o = ${fo}\\text{ cm}$ and $f_e = ${fe}\\text{ cm}$.`,
            L,
            `$L = f_o + f_e = ${fo} + ${fe} = ${L}\\text{ cm}$.`,
            'Easy'
          );
        }
      } else {
        // Compound microscope relaxed eye: M = (L/fo)*(D/fe), take L = 20 cm, D = 25 cm
        const L = 20, D = 25;
        const M = (L / fo) * (D / fe);
        h.mcqNum(
          `A compound microscope has an objective of focal length $${fo}\\text{ cm}$, eyepiece of focal length $${fe}\\text{ cm}$, and tube length $L = ${L}\\text{ cm}$. Taking least distance of distinct vision $D = 25\\text{ cm}$, the magnifying power for relaxed eye is:`,
          M, '', [0.5, 2, 1.5, 0.25],
          `For relaxed eye (final image at infinity), $M = \\frac{L}{f_o}\\times\\frac{D}{f_e} = \\frac{${L}}{${fo}}\\times\\frac{25}{${fe}} = ${fmt(M)}$.`,
          'Moderate'
        );
      }
    });

    return h.out;
  },

  // =========================================================================
  // 4. WAVE OPTICS (phy-wave-optics)
  // =========================================================================
  'phy-wave-optics': () => {
    const h = createChapterHelper('phy-wave-optics');

    // --- 18 Hand-crafted 2026 / 2025 Conceptual, Statement & Trap MCQs ---
    h.mcq(
      'In Young\'s double-slit experiment (YDSE), if the entire apparatus is immersed in a transparent liquid of refractive index $\\mu > 1$, the fringe width $\\beta$:',
      'Decreases by a factor of $\\mu$ ($\\beta\' = \\beta/\\mu$)',
      ['Increases by a factor of $\\mu$ ($\\beta\' = \\mu\\beta$)', 'Remains completely unchanged', 'Becomes zero as interference disappears'],
      'In a liquid of refractive index $\\mu$, wavelength decreases to $\\lambda\' = \\lambda/\\mu$, so fringe width becomes $\\beta\' = \\frac{\\lambda\' D}{d} = \\frac{\\beta}{\\mu}$.',
      'Easy', { year: 2026, shift: '2026 Jan S1' }
    );
    h.mcq(
      'If a thin transparent glass plate of thickness $t$ and refractive index $\\mu$ is introduced in front of the upper slit in YDSE, the interference pattern on the screen:',
      'Shifts upward by $\\frac{(\\mu - 1)tD}{d}$ with no change in fringe width',
      ['Shifts downward by $\\frac{(\\mu - 1)tD}{d}$ with increased fringe width', 'Remains unshifted but fringe width increases by factor $\\mu$', 'Disappears completely due to loss of coherence'],
      'Adding optical path $(\\mu - 1)t$ to the upper ray shifts the zero-path-difference central maximum upward by $\\Delta y = \\frac{(\\mu - 1)tD}{d}$, while $\\beta = \\frac{\\lambda D}{d}$ stays unchanged.',
      'Easy', { year: 2026, shift: '2026 Jan S2' }
    );
    h.mcq(
      'In YDSE performed with white light instead of monochromatic light, the central fringe on the screen is:',
      'White, flanked closely by violet and then red fringes on either side',
      ['Completely dark', 'Violet at the centre with white fringes away from the centre', 'Uniformly illuminated white everywhere with no coloured fringes'],
      'At the central maximum, path difference $\\Delta x = 0$ for all wavelengths simultaneously, so all colours interfere constructively producing a white central fringe, with shortest wavelength (violet) appearing closest.',
      'Easy', { year: 2026, shift: '2026 Apr S1' }
    );
    h.mcq(
      'Unpolarized light of intensity $I_0$ is incident on a single ideal Polaroid sheet. When the Polaroid is rotated by $360^\\circ$ about the direction of propagation, the transmitted intensity:',
      'Remains constant at $\\frac{I_0}{2}$ at all orientations',
      ['Varies between $0$ and $I_0$ as $I_0\\cos^2\\theta$', 'Remains constant at $I_0$', 'Varies between $0$ and $\\frac{I_0}{2}$'],
      'Unpolarized light has electric field vectors uniformly distributed over all transverse angles. Averaging $\\cos^2\\theta$ over $2\\pi$ gives $\\frac{1}{2}$, so transmitted intensity is always $\\frac{I_0}{2}$.',
      'Easy', { year: 2026, shift: '2026 Apr S2' }
    );
    h.mcq(
      'At Brewster\'s angle of incidence $i_p$ on a dielectric surface (refractive index $\\mu$), which of the following statements is TRUE?',
      'The reflected ray is completely plane-polarized perpendicular to the plane of incidence, and the reflected and refracted rays are mutually perpendicular',
      ['The refracted ray is completely plane-polarized and parallel to the reflected ray', 'Both reflected and refracted rays are completely polarized', '$\\sin i_p = \\mu$ and $i_p + r = 180^\\circ$'],
      'At Brewster\'s angle ($\\tan i_p = \\mu$), $i_p + r = 90^\\circ$, so reflected and refracted rays are orthogonal and the reflected ray is 100% plane-polarized perpendicular to the plane of incidence.',
      'Easy', { year: 2026, shift: '2026 Jan S1' }
    );
    h.mcq(
      'In single-slit Fraunhofer diffraction with slit width $a$ and wavelength $\\lambda$, the condition $a\\sin\\theta = n\\lambda$ ($n = 1, 2, 3, \\dots$) corresponds to:',
      'The $n^{\\text{th}}$ diffraction minimum (dark fringe)',
      ['The $n^{\\text{th}}$ diffraction maximum (bright fringe)', 'The central maximum', 'Total internal reflection'],
      'A classic JEE trap! Unlike YDSE where $d\\sin\\theta = n\\lambda$ gives bright fringes, in single-slit diffraction $a\\sin\\theta = n\\lambda$ divides the slit into $2n$ canceling pairs, giving MINIMA.',
      'Easy', { year: 2026, shift: '2026 Jan S2' }
    );
    h.mcq(
      'In single-slit diffraction, the angular width of the central maximum compared to the angular width of any secondary maximum is:',
      'Twice as wide',
      ['Equal in width', 'Half as wide', 'Four times as wide'],
      'The central maximum spans between the first minima at $\\theta = \\pm \\lambda/a$ (width $2\\lambda/a$), whereas each secondary maximum lies between consecutive minima (width $\\lambda/a$).',
      'Easy', { year: 2026, shift: '2026 Apr S1' }
    );
    h.mcq(
      'Which phenomenon uniquely confirms the transverse nature of light waves?',
      'Polarization',
      ['Interference', 'Diffraction', 'Refraction'],
      'Interference, diffraction, and refraction occur for both longitudinal (sound) and transverse (light) waves; only transverse waves can be polarized.',
      'Easy', { year: 2026, shift: '2026 Apr S2' }
    );
    h.mcq(
      'Statement I: In YDSE, energy is destroyed at dark fringes and created at bright fringes.\nStatement II: The average intensity over a complete fringe pattern due to two identical coherent sources each of intensity $I_0$ equals $2I_0$.',
      'Statement I is false, Statement II is true',
      ['Both Statement I and Statement II are true', 'Statement I is true, Statement II is false', 'Both Statement I and Statement II are false'],
      'Interference strictly conserves energy by redistributing intensity from dark fringes ($0$) to bright fringes ($4I_0$), keeping the spatial average $\\langle 4I_0\\cos^2(\\phi/2)\\rangle = 2I_0 = I_1 + I_2$.',
      'Easy', { year: 2025, shift: '2025 Jan S1' }
    );
    h.mcq(
      'In YDSE, if the width of one of the two slits is made slightly larger than the other, what happens to the fringe contrast?',
      'Bright fringes become brighter and dark fringes are no longer completely dark ($I_{\\min} > 0$)',
      ['Both bright and dark fringes keep the exact same intensities', 'Dark fringes remain completely black while bright fringes dim', 'The fringe width $\\beta$ doubles'],
      'With unequal intensities $I_1 \\ne I_2$, $I_{\\max} = (\\sqrt{I_1} + \\sqrt{I_2})^2$ increases, while $I_{\\min} = (\\sqrt{I_1} - \\sqrt{I_2})^2 > 0$, reducing fringe contrast.',
      'Moderate', { year: 2025, shift: '2025 Jan S2' }
    );
    h.mcq(
      'In YDSE, if the distance $D$ between the slits and the screen is doubled while keeping slit separation $d$ and wavelength $\\lambda$ constant, the angular fringe width $\\theta$:',
      'Remains unchanged',
      ['Doubles', 'Halves', 'Becomes four times'],
      'While linear fringe width $\\beta = \\frac{\\lambda D}{d}$ doubles, the angular fringe width $\\theta = \\frac{\\beta}{D} = \\frac{\\lambda}{d}$ is strictly independent of $D$.',
      'Easy', { year: 2025, shift: '2025 Apr S1' }
    );
    h.mcq(
      'Two independent sodium lamps placed very close to each other do NOT produce a sustained interference pattern on a screen because:',
      'Their phase difference changes randomly on a timescale of $\\sim 10^{-8}\\text{ s}$ (incoherent)',
      ['They emit light of completely different frequencies', 'Sodium light is unpolarized', 'Their intensities are too large'],
      'Independent light sources emit photons from independent atomic transitions, so the relative phase fluctuates randomly every $\\sim 10^{-8}\\text{ s}$, washing out interference fringes.',
      'Easy', { year: 2025, shift: '2025 Apr S2' }
    );
    h.mcq(
      'The shape of the wavefront originating from (i) a point source at finite distance, and (ii) a narrow linear slit source at finite distance in an isotropic medium is respectively:',
      'Spherical and cylindrical',
      ['Cylindrical and spherical', 'Plane and spherical', 'Spherical and plane'],
      'Equiphase surfaces around a point source are concentric spheres; around a line source they are coaxial cylinders; at very large distance both approach plane wavefronts.',
      'Easy', { year: 2025, shift: '2025 Jan S1' }
    );
    h.mcq(
      'Ray optics is a good approximation for light of wavelength $\\lambda$ passing through an aperture of width $a$ when the screen distance $Z$ satisfies:',
      '$Z \\ll Z_F$, where Fresnel distance $Z_F = \\frac{a^2}{\\lambda}$',
      ['$Z \\gg Z_F$, where $Z_F = \\frac{a^2}{\\lambda}$', '$Z \\ll \\frac{\\lambda^2}{a}$', '$Z = \\infty$'],
      'For $Z \\ll Z_F = a^2/\\lambda$, diffraction spreading ($\\lambda Z/a$) is much smaller than the aperture size $a$, so rectilinear ray optics holds.',
      'Moderate', { year: 2025, shift: '2025 Jan S2' }
    );
    h.mcq(
      'Two Polaroids $P_1$ and $P_2$ are crossed (pass axes at $90^\\circ$). A third Polaroid $P_3$ is inserted between them with its pass axis at angle $\\theta$ to $P_1$. The transmitted intensity is maximum when $\\theta$ is:',
      '$45^\\circ$',
      ['$0^\\circ$', '$30^\\circ$', '$60^\\circ$'],
      'If polarized light of intensity $I_1$ emerges from $P_1$, then $I = I_1\\cos^2\\theta\\sin^2\\theta = \\frac{I_1}{4}\\sin^2(2\\theta)$, which is maximum at $2\\theta = 90^\\circ \\Rightarrow \\theta = 45^\\circ$.',
      'Moderate', { year: 2025, shift: '2025 Apr S1' }
    );
    h.mcq(
      'If one of the two slits in YDSE is completely closed, the pattern observed on the screen becomes:',
      'A single-slit diffraction pattern',
      ['Completely dark everywhere', 'Same interference pattern with half the fringe width', 'Same interference pattern with quarter intensity'],
      'Closing one slit removes two-beam interference, leaving light diffracting through the remaining single slit.',
      'Easy', { year: 2025, shift: '2025 Apr S2' }
    );
    h.mcq(
      'In a double-slit experiment with slit width $a$ and slit separation $d$, the $n^{\\text{th}}$ interference maximum is missing if it coincides with the $m^{\\text{th}}$ single-slit diffraction minimum, which occurs when:',
      '$\\frac{d}{a} = \\frac{n}{m}$',
      ['$\\frac{d}{a} = \\frac{m}{n}$', '$d\\cdot a = n\\cdot m$', '$\\frac{d}{a} = n + m$'],
      'Interference max $d\\sin\\theta = n\\lambda$ coincides with diffraction min $a\\sin\\theta = m\\lambda$, dividing gives $\\frac{d}{a} = \\frac{n}{m}$.',
      'Moderate', { year: 2026, shift: '2026 Jan S1' }
    );
    h.mcq(
      'Statement I: Increasing the aperture diameter $D$ of a telescope objective improves its resolving power.\nStatement II: Using light of shorter wavelength (e.g., blue instead of red) increases the resolving power of a microscope.',
      'Both Statement I and Statement II are true',
      ['Statement I is true, Statement II is false', 'Statement I is false, Statement II is true', 'Both Statement I and Statement II are false'],
      'Resolving power of a telescope is $\\frac{D}{1.22\\lambda}$ (increases with $D$) and of a microscope is $\\frac{2\\mu\\sin\\theta}{\\lambda}$ (increases as $\\lambda$ decreases). Both statements are true.',
      'Easy', { year: 2026, shift: '2026 Apr S2' }
    );

    // --- Generator 1: Resultant Intensity I = I1 + I2 + 2 sqrt(I1 I2) cos(phi) (8 sets: 6 MCQ, 2 Num) ---
    const intSets = [
      [4, 9, 60], [1, 4, 60], [9, 16, 90], [4, 4, 120],
      [9, 9, 60], [16, 4, 120], [4, 16, 60], [9, 25, 90]
    ];
    intSets.forEach(([I1, I2, deg], i) => {
      const cosp = deg === 60 ? 0.5 : deg === 90 ? 0 : -0.5;
      const Ires = I1 + I2 + 2 * Math.sqrt(I1 * I2) * cosp;
      if (i < 6) {
        h.mcqNum(
          `Two coherent light waves of intensities $${I1}\\text{ W/m}^2$ and $${I2}\\text{ W/m}^2$ superimpose at a point with a phase difference of $${deg}^\\circ$. The resultant intensity at that point is:`,
          Ires, 'W/m^2', [0.5, 1.5, 2, 0.75],
          `$I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos${deg}^\\circ = ${I1} + ${I2} + 2(${Math.sqrt(I1 * I2)})(${cosp}) = ${fmt(Ires)}\\text{ W/m}^2$.`,
          'Easy'
        );
      } else {
        h.num(
          `Two coherent beams of intensities $${I1}\\text{ W/m}^2$ and $${I2}\\text{ W/m}^2$ interfere with a phase difference of $${deg}^\\circ$. Find the resultant intensity (in $\\text{W/m}^2$).`,
          Ires,
          `$I = ${I1} + ${I2} + 2\\sqrt{${I1}\\times ${I2}}\\cos ${deg}^\\circ = ${fmt(Ires)}\\text{ W/m}^2$.`,
          'Easy'
        );
      }
    });

    // --- Generator 2: I_max / I_min from Intensity/Amplitude Ratio (8 sets: 6 MCQ, 2 Num) ---
    const ratioSets = [
      [9, 1], [16, 1], [4, 1], [25, 9],
      [9, 4], [16, 9], [25, 1], [36, 4]
    ];
    ratioSets.forEach(([I1, I2], i) => {
      const a1 = Math.sqrt(I1), a2 = Math.sqrt(I2);
      const imax = (a1 + a2) ** 2;
      const imin = (a1 - a2) ** 2;
      const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
      const g = gcd(imax, imin);
      const num = imax / g, den = imin / g;
      if (i < 6) {
        h.mcq(
          `In YDSE, the ratio of intensities of light coming from the two slits is $I_1 : I_2 = ${I1} : ${I2}$. The ratio of maximum to minimum intensity ($I_{\\max} : I_{\\min}$) in the interference pattern is:`,
          `$${num} : ${den}$`,
          [`$${I1} : ${I2}$`, `$${a1 + a2} : ${a1 - a2}$`, `$${num + 2} : ${den}$`],
          `$\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{I_1} + \\sqrt{I_2}}{\\sqrt{I_1} - \\sqrt{I_2}}\\right)^2 = \\left(\\frac{${a1} + ${a2}}{${a1} - ${a2}}\\right)^2 = \\frac{${imax}}{${imin}} = \\frac{${num}}{${den}}$.`,
          'Easy'
        );
      } else {
        // Choose exact integer imax/imin: (25,1) -> (6/4)^2 = 9/4 = 2.25; (36,4) -> (8/4)^2 = 4!
        const ratio = imax / imin;
        h.num(
          `In a YDSE setup, the slit widths are in the ratio $${I1} : ${I2}$. Calculate the exact value of $\\frac{I_{\\max}}{I_{\\min}}$ (up to 2 decimal places).`,
          ratio,
          `$\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{${I1}} + \\sqrt{${I2}}}{\\sqrt{${I1}} - \\sqrt{${I2}}}\\right)^2 = \\frac{${imax}}{${imin}} = ${fmt(ratio)}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 3: YDSE Fringe Width beta = lambda D / d (8 sets: 6 MCQ, 2 Num) ---
    const betaSets = [
      [600, 1.5, 0.3], [500, 1.2, 0.2], [450, 2.0, 0.3], [640, 1.0, 0.4],
      [550, 1.0, 0.25], [480, 1.5, 0.4], [600, 2.0, 0.5], [500, 1.5, 0.3]
    ];
    betaSets.forEach(([lamNm, D, dMm], i) => {
      // beta in mm = (lamNm * 1e-6 mm) * (D * 1000 mm) / dMm = lamNm * D * 1e-3 / dMm
      const betaMm = (lamNm * 1e-3 * D) / dMm;
      if (i < 6) {
        h.mcqNum(
          `In YDSE, monochromatic light of wavelength $${lamNm}\\text{ nm}$ illuminates two slits separated by $${dMm}\\text{ mm}$. If the screen is placed $${D}\\text{ m}$ away, the fringe width is:`,
          betaMm, 'mm', [0.5, 2, 1.5, 0.25],
          `$\\beta = \\frac{\\lambda D}{d} = \\frac{(${lamNm}\\times 10^{-9})(${D})}{${dMm}\\times 10^{-3}} = ${fmt(betaMm)}\\text{ mm}$.`,
          'Easy'
        );
      } else {
        h.num(
          `In a YDSE experiment with $\\lambda = ${lamNm}\\text{ nm}$, slit separation $d = ${dMm}\\text{ mm}$, and screen distance $D = ${D}\\text{ m}$, find the fringe width (in $\\text{mm}$).`,
          betaMm,
          `$\\beta = \\frac{\\lambda D}{d} = \\frac{${lamNm}\\times 10^{-9}\\times ${D}}{${dMm}\\times 10^{-3}} = ${fmt(betaMm)}\\text{ mm}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 4: YDSE in Liquid & Two-Wavelength Coincidence (8 sets: 6 MCQ, 2 Num) ---
    const liqSets = [
      [2.0, 4 / 3, 'liq'], [1.8, 1.5, 'liq'], [2.4, 4 / 3, 'liq'], [3.0, 1.5, 'liq'],
      [600, 450, 'coinc'], [600, 400, 'coinc'], [500, 400, 'coinc'], [650, 520, 'coinc']
    ];
    liqSets.forEach(([a, b, mode], i) => {
      if (mode === 'liq') {
        const betaAir = a, mu = b;
        const betaLiq = betaAir / mu;
        const muStr = Math.abs(mu - 4 / 3) < 1e-6 ? '4/3' : String(mu);
        h.mcqNum(
          `In YDSE, the fringe width in air is $${betaAir}\\text{ mm}$. If the entire setup is immersed in a liquid of refractive index $${muStr}$, the new fringe width becomes:`,
          betaLiq, 'mm', [0.5, 2, 1.5, 1.25],
          `$\\beta_{\\text{liq}} = \\frac{\\beta_{\\text{air}}}{\\mu} = \\frac{${betaAir}}{${muStr}} = ${fmt(betaLiq)}\\text{ mm}$.`,
          'Easy'
        );
      } else {
        // Coincidence of bright fringes: n1 * l1 = n2 * l2. Smallest n1 = l2 / gcd(l1, l2)
        const l1 = a, l2 = b;
        const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
        const n1 = l2 / gcd(l1, l2);
        const n2 = l1 / gcd(l1, l2);
        // Distance from central max for D = 1 m, d = 0.5 mm -> y = n1 * l1 * 1e-6 * 1 / 0.5e-3 = n1 * l1 * 2e-3 mm
        const yMm = (n1 * l1 * 1e-9 * 1.0) / 0.5e-3 * 1000; // in mm
        if (i < 6) {
          h.mcqNum(
            `Two wavelengths $${l1}\\text{ nm}$ and $${l2}\\text{ nm}$ are used simultaneously in YDSE with $d = 0.5\\text{ mm}$ and $D = 1\\text{ m}$. The least distance from the central maximum where bright fringes of both wavelengths coincide is:`,
            yMm, 'mm', [0.5, 2, 1.5, 0.25],
            `Coincidence requires $n_1 \\lambda_1 = n_2 \\lambda_2 \\Rightarrow \\frac{n_1}{n_2} = \\frac{${l2}}{${l1}} = \\frac{${n1}}{${n2}}$, so smallest $n_1 = ${n1}$. Thus $y = \\frac{n_1 \\lambda_1 D}{d} = \\frac{${n1}\\times ${l1}\\times 10^{-9}\\times 1}{0.5\\times 10^{-3}} = ${fmt(yMm)}\\text{ mm}$.`,
            'Moderate'
          );
        } else {
          h.num(
            `In YDSE ($d = 0.5\\text{ mm}$, $D = 1\\text{ m}$) using wavelengths $${l1}\\text{ nm}$ and $${l2}\\text{ nm}$ together, find the minimum distance (in $\\text{mm}$) from the central maximum where bright fringes of both wavelengths coincide.`,
            yMm,
            `Least integer solution of $n_1(${l1}) = n_2(${l2})$ is $n_1 = ${n1}$. Thus $y = \\frac{${n1}\\times ${l1}\\times 10^{-9}\\times 1}{0.5\\times 10^{-3}} = ${fmt(yMm)}\\text{ mm}$.`,
            'Moderate'
          );
        }
      }
    });

    // --- Generator 5: Position of nth Bright / mth Dark Fringe (8 sets: 6 MCQ, 2 Num) ---
    const posSets = [
      [5, 2, 1.2], [6, 3, 0.8], [4, 1, 1.5], [8, 3, 0.6],
      [7, 2, 1.0], [5, 3, 2.0], [6, 2, 1.4], [9, 4, 0.5]
    ];
    posSets.forEach(([nB, mD, beta], i) => {
      // Separation between nth bright (nB*beta) and mth dark ((mD - 0.5)*beta) on the same side
      const sep = Math.abs(nB - (mD - 0.5)) * beta;
      if (i < 6) {
        h.mcqNum(
          `In YDSE, the fringe width is $${beta}\\text{ mm}$. The distance between the $${nB}^{\\text{th}}$ bright fringe and the $${mD}^{\\text{th}}$ dark fringe on the same side of the central maximum is:`,
          sep, 'mm', [0.5, 1.5, 2, 0.75],
          `$y_{${nB},\\text{bright}} = ${nB}\\beta$ and $y_{${mD},\\text{dark}} = (${mD} - 0.5)\\beta = ${mD - 0.5}\\beta$. Separation $= (${nB} - ${mD - 0.5})\\times ${beta} = ${fmt(sep)}\\text{ mm}$.`,
          'Easy'
        );
      } else {
        h.num(
          `In a YDSE pattern with fringe width $${beta}\\text{ mm}$, calculate the separation (in $\\text{mm}$) between the $${nB}^{\\text{th}}$ bright fringe and the $${mD}^{\\text{th}}$ dark fringe on the same side of the central maximum.`,
          sep,
          `$\\Delta y = |${nB} - (${mD} - 0.5)|\\beta = ${Math.abs(nB - (mD - 0.5))}\\times ${beta} = ${fmt(sep)}\\text{ mm}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 6: Thin Transparent Slab Shift N = (mu - 1)t / lambda (8 sets: 6 MCQ, 2 Num) ---
    const slabSets = [
      [1.5, 6, 600], [1.6, 5, 500], [1.5, 9, 450], [1.4, 10, 500],
      [1.5, 12, 600], [1.6, 10, 600], [1.5, 4.8, 600], [1.5, 7.5, 500]
    ];
    slabSets.forEach(([mu, tUm, lamNm], i) => {
      // N = (mu - 1) * tUm * 1000 / lamNm
      const N = ((mu - 1) * tUm * 1000) / lamNm;
      if (i < 6) {
        h.mcqNum(
          `A transparent mica sheet of thickness $${tUm}\\text{ }\\mu\\text{m}$ and refractive index $${mu}$ is placed in front of one slit of a YDSE illuminated by light of wavelength $${lamNm}\\text{ nm}$. The number of fringes by which the central maximum shifts is:`,
          N, '', [0.5, 2, 1.5, 0.25],
          `Number of fringes shifted $N = \\frac{(\\mu - 1)t}{\\lambda} = \\frac{(${mu} - 1)(${tUm}\\times 10^{-6})}{${lamNm}\\times 10^{-9}} = ${fmt(N)}$.`,
          'Moderate'
        );
      } else {
        h.num(
          `In YDSE ($\\lambda = ${lamNm}\\text{ nm}$), introducing a thin film of refractive index $${mu}$ and thickness $${tUm}\\text{ }\\mu\\text{m}$ in front of one slit shifts the central maximum by how many fringes?`,
          N,
          `$N = \\frac{(\\mu - 1)t}{\\lambda} = \\frac{(${fmt(mu - 1)})(${tUm}\\times 10^3)}{${lamNm}} = ${fmt(N)}$.`,
          'Moderate'
        );
      }
    });

    // --- Generator 7: Single-Slit Diffraction Central Max Width & Minima (8 sets: 6 MCQ, 2 Num) ---
    const diffSets = [
      [600, 0.2, 1.5], [500, 0.25, 2.0], [450, 0.3, 1.0], [640, 0.4, 2.0],
      [550, 0.2, 1.0], [480, 0.16, 1.0], [600, 0.3, 1.5], [500, 0.2, 1.2]
    ];
    diffSets.forEach(([lamNm, aMm, D], i) => {
      // Central max width W = 2 * lam * D / a (in mm)
      const Wmm = (2 * lamNm * 1e-3 * D) / aMm;
      if (i < 6) {
        h.mcqNum(
          `Light of wavelength $${lamNm}\\text{ nm}$ falls normally on a single slit of width $${aMm}\\text{ mm}$. The linear width of the central diffraction maximum on a screen placed $${D}\\text{ m}$ away is:`,
          Wmm, 'mm', [0.5, 2, 1.5, 0.25],
          `Width of central maximum $W = \\frac{2\\lambda D}{a} = \\frac{2(${lamNm}\\times 10^{-9})(${D})}{${aMm}\\times 10^{-3}} = ${fmt(Wmm)}\\text{ mm}$.`,
          'Easy'
        );
      } else {
        h.num(
          `A single slit of width $${aMm}\\text{ mm}$ is illuminated by light of wavelength $${lamNm}\\text{ nm}$. Find the linear width (in $\\text{mm}$) of the central maximum on a screen $${D}\\text{ m}$ away.`,
          Wmm,
          `$W = \\frac{2\\lambda D}{a} = \\frac{2(${lamNm}\\times 10^{-9})(${D})}{${aMm}\\times 10^{-3}} = ${fmt(Wmm)}\\text{ mm}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 8: Interference Maxima Inside Central Diffraction Max (8 sets: 6 MCQ, 2 Num) ---
    const missSets = [
      [1.0, 0.2], [1.2, 0.2], [0.8, 0.2], [1.5, 0.3],
      [1.0, 0.25], [1.8, 0.3], [1.4, 0.2], [1.6, 0.2]
    ];
    missSets.forEach(([d, a], i) => {
      // First diffraction min at sin theta = lam/a. Interference max at n lam / d < lam / a -> n < d/a.
      // Total interference maxima strictly inside central diffraction peak = 2*(d/a - 1) + 1 = 2*(d/a) - 1
      const ratio = Math.round(d / a);
      const count = 2 * ratio - 1;
      if (i < 6) {
        h.mcqNum(
          `In a double-slit experiment, each slit has width $a = ${a}\\text{ mm}$ and the separation between slit centres is $d = ${d}\\text{ mm}$. How many interference maxima lie strictly inside the central diffraction maximum?`,
          count, '', [0.5, 1.5, 2, 0.75],
          `The first diffraction minimum coincides with the $n = \\frac{d}{a} = \\frac{${d}}{${a}} = ${ratio}^{\\text{th}}$ interference maximum (which is missing). Thus maxima $0, \\pm 1, \\dots, \\pm ${ratio - 1}$ lie inside, giving $2(${ratio}) - 1 = ${count}$ maxima.`,
          'Moderate'
        );
      } else {
        h.num(
          `In YDSE with slit width $a = ${a}\\text{ mm}$ and slit separation $d = ${d}\\text{ mm}$, find the total number of bright interference fringes lying strictly inside the central diffraction envelope.`,
          count,
          `$\\frac{d}{a} = ${ratio}$, so $n = \\pm ${ratio}$ are missing. Total maxima strictly inside $= 2(${ratio}) - 1 = ${count}$.`,
          'Moderate'
        );
      }
    });

    // --- Generator 9: Fresnel Distance Z_F = a^2 / lambda (8 sets: 6 MCQ, 2 Num) ---
    const fresSets = [
      [3, 500], [4, 400], [3, 600], [6, 600],
      [2, 500], [5, 500], [4, 800], [3, 450]
    ];
    fresSets.forEach(([aMm, lamNm], i) => {
      // Z_F = (aMm * 1e-3)^2 / (lamNm * 1e-9) = (aMm^2 * 1000) / lamNm (in metres!)
      const ZF = (aMm * aMm * 1000) / lamNm;
      if (i < 6) {
        h.mcqNum(
          `Light of wavelength $${lamNm}\\text{ nm}$ is incident on an aperture of width $${aMm}\\text{ mm}$. The Fresnel distance $Z_F$ up to which ray optics remains a good approximation is:`,
          ZF, 'm', [0.5, 2, 1.5, 0.25],
          `$Z_F = \\frac{a^2}{\\lambda} = \\frac{(${aMm}\\times 10^{-3})^2}{${lamNm}\\times 10^{-9}} = ${fmt(ZF)}\\text{ m}$.`,
          'Easy'
        );
      } else {
        h.num(
          `Calculate the Fresnel distance (in $\\text{m}$) for an aperture of size $${aMm}\\text{ mm}$ illuminated by light of wavelength $${lamNm}\\text{ nm}$.`,
          ZF,
          `$Z_F = \\frac{a^2}{\\lambda} = \\frac{${aMm * aMm}\\times 10^{-6}}{${lamNm}\\times 10^{-9}} = ${fmt(ZF)}\\text{ m}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 10: Malus's Law (Including Unpolarized I0/2 Trap & 3-Polarizer) (8 sets: 6 MCQ, 2 Num) ---
    const malSets = [
      [64, 60, 2], [32, 45, 2], [80, 30, 2], [48, 60, 2],
      [64, 45, 3], [128, 30, 3], [96, 60, 2], [160, 45, 3]
    ];
    malSets.forEach(([I0, deg, nPol], i) => {
      const rad = (deg * Math.PI) / 180;
      const c2 = Math.cos(rad) ** 2;
      const s2 = Math.sin(rad) ** 2;
      const Ifinal = nPol === 2 ? (I0 / 2) * c2 : (I0 / 2) * c2 * s2;
      if (i < 4) {
        h.mcqNum(
          `Unpolarized light of intensity $${I0}\\text{ W/m}^2$ passes sequentially through two ideal Polaroids whose transmission axes make an angle of $${deg}^\\circ$ with each other. The emergent intensity is:`,
          Ifinal, 'W/m^2', [2, 0.5, 4, 1.5],
          `After the first Polaroid, $I_1 = \\frac{I_0}{2} = ${I0 / 2}\\text{ W/m}^2$. By Malus's law, $I_2 = I_1\\cos^2(${deg}^\\circ) = ${I0 / 2}\\times ${fmt(c2)} = ${fmt(Ifinal)}\\text{ W/m}^2$.`,
          'Moderate'
        );
      } else if (i < 6) {
        h.mcqNum(
          `Unpolarized light of intensity $${I0}\\text{ W/m}^2$ passes through two crossed Polaroids $P_1$ and $P_2$. A third Polaroid $P_3$ is placed between them with its pass axis at $${deg}^\\circ$ to $P_1$. The final emergent intensity is:`,
          Ifinal, 'W/m^2', [2, 0.5, 4, 1.5],
          `After $P_1$: $I_1 = I_0/2 = ${I0 / 2}$. After $P_3$: $I_2 = I_1\\cos^2 ${deg}^\\circ$. After $P_2$ (at $90^\\circ - ${deg}^\\circ$ to $P_3$): $I_3 = I_2\\sin^2 ${deg}^\\circ = \\frac{I_0}{2}\\cos^2 ${deg}^\\circ\\sin^2 ${deg}^\\circ = ${fmt(Ifinal)}\\text{ W/m}^2$.`,
          'Hard'
        );
      } else {
        h.num(
          nPol === 2
            ? `Unpolarized light of intensity $${I0}\\text{ W/m}^2$ passes through two ideal Polaroids with pass axes inclined at $${deg}^\\circ$. Find the final transmitted intensity (in $\\text{W/m}^2$).`
            : `Unpolarized light of intensity $${I0}\\text{ W/m}^2$ passes through two crossed Polaroids with a third Polaroid between them at $${deg}^\\circ$ to the first. Find the emergent intensity (in $\\text{W/m}^2$).`,
          Ifinal,
          nPol === 2
            ? `$I = \\frac{I_0}{2}\\cos^2(${deg}^\\circ) = ${I0 / 2}\\times ${fmt(c2)} = ${fmt(Ifinal)}\\text{ W/m}^2$.`
            : `$I = \\frac{I_0}{2}\\cos^2(${deg}^\\circ)\\sin^2(${deg}^\\circ) = ${fmt(Ifinal)}\\text{ W/m}^2$.`,
          'Moderate'
        );
      }
    });

    // --- Generator 11: Brewster's Law tan(i_p) = mu & Refraction Angle (8 sets: 6 MCQ, 2 Num) ---
    const brewSets = [
      ['\\sqrt{3}', 60, 30], ['1', 45, 45], ['\\frac{1}{\\sqrt{3}}', 30, 60], ['\\frac{4}{3}', 53, 37],
      ['\\frac{3}{4}', 37, 53], ['1.732', 60, 30], ['\\sqrt{3}', 60, 30], ['\\frac{4}{3}', 53, 37]
    ];
    brewSets.forEach(([muTex, ip, r], i) => {
      if (i < 4) {
        h.mcqNum(
          `Unpolarized light is incident from air onto a transparent dielectric of refractive index $\\mu = ${muTex}$ at Brewster's angle (take $\\tan 53^\\circ = 4/3$). The angle of refraction inside the dielectric is:`,
          r, '^\\circ', [0.5, 1.5, 2, 0.75],
          `At Brewster's angle, $\\tan i_p = \\mu = ${muTex} \\Rightarrow i_p = ${ip}^\\circ$. Since $i_p + r = 90^\\circ$, the angle of refraction is $r = 90^\\circ - ${ip}^\\circ = ${r}^\\circ$.`,
          'Easy'
        );
      } else if (i < 6) {
        const textCtx = i === 4
          ? 'Light passes from a denser dielectric into a rarer dielectric such that the relative refractive index is $\\mu = \\frac{3}{4}$ (take $\\tan 37^\\circ = 3/4$). The polarizing angle $i_p$ is:'
          : 'Unpolarized light in air reflects off a glass plate of refractive index $\\mu = 1.732$ and becomes completely plane-polarized. The angle of incidence is:';
        h.mcqNum(
          textCtx,
          ip, '^\\circ', [0.5, 1.5, 0.75, 1.25],
          `By Brewster's law, $\\tan i_p = \\mu \\Rightarrow i_p = ${ip}^\\circ$.`,
          'Easy'
        );
      } else {
        // Numerical: ask angle of refraction r (in degrees) for clean integer
        const label = i === 6 ? 'glass of refractive index $\\sqrt{3}$' : 'water of refractive index $4/3$ (use $\\tan 53^\\circ = 4/3$)';
        h.num(
          `Light from air strikes ${label} at the polarizing (Brewster) angle. Find the angle of refraction (in degrees).`,
          r,
          `$\\tan i_p = \\mu \\Rightarrow i_p = ${ip}^\\circ$. Thus $r = 90^\\circ - i_p = ${r}^\\circ$.`,
          'Easy'
        );
      }
    });

    return h.out;
  },

  // =========================================================================
  // 5. MODERN PHYSICS (DUAL NATURE, ATOMS, NUCLEI) (phy-modern)
  // =========================================================================
  'phy-modern': () => {
    const h = createChapterHelper('phy-modern');

    // --- 18 Hand-crafted 2026 / 2025 Conceptual, Statement & Trap MCQs ---
    h.mcq(
      'In a photoelectric effect experiment with incident frequency $\\nu > \\nu_0$, if the intensity of incident light is doubled while keeping its frequency constant:',
      'The saturation photocurrent doubles, while the stopping potential remains unchanged',
      ['Both saturation photocurrent and stopping potential double', 'Stopping potential doubles, while saturation photocurrent remains unchanged', 'Both saturation photocurrent and stopping potential remain unchanged'],
      'Intensity controls the number of photons arriving per second (and hence saturation photocurrent), whereas stopping potential $V_0 = \\frac{h\\nu - \\phi_0}{e}$ depends only on frequency $\\nu$ and work function $\\phi_0$.',
      'Easy', { year: 2026, shift: '2026 Jan S1' }
    );
    h.mcq(
      'When stopping potential $V_0$ is plotted against incident frequency $\\nu$ for two different metals $A$ and $B$ of work functions $\\phi_A > \\phi_B$, the two straight-line graphs:',
      'Are parallel with the same slope $\\frac{h}{e}$, and line $A$ has a larger threshold frequency intercept',
      ['Have different slopes proportional to their work functions', 'Intersect at the origin', 'Have identical threshold frequency intercepts'],
      'From $V_0 = \\frac{h}{e}\\nu - \\frac{\\phi_0}{e}$, the slope $h/e$ is universal (parallel lines), while the $\\nu$-intercept $\\nu_0 = \\phi_0/h$ is larger for metal $A$.',
      'Easy', { year: 2026, shift: '2026 Jan S2' }
    );
    h.mcq(
      'Which experiment directly provided the first experimental confirmation of de Broglie\'s matter-wave hypothesis for electrons?',
      'Davisson–Germer electron diffraction experiment',
      ['Rutherford alpha-scattering experiment', 'Millikan oil-drop experiment', 'Franck–Hertz experiment'],
      'Davisson and Germer observed constructive diffraction peaks of a $54\\text{ V}$ electron beam scattered from a nickel crystal, matching $\\lambda = h/p$.',
      'Easy', { year: 2026, shift: '2026 Apr S1' }
    );
    h.mcq(
      'In the Bohr model of the hydrogen atom, as an electron jumps from a lower orbit to a higher orbit ($n$ increases), its kinetic energy $K$, potential energy $U$, and total energy $E$ change such that:',
      '$K$ decreases, $U$ increases (becomes less negative), and $E$ increases',
      ['$K$ increases, $U$ decreases, and $E$ increases', '$K$, $U$, and $E$ all decrease', '$K$ decreases, $U$ decreases, and $E$ decreases'],
      'For Bohr orbits, $K = +\\frac{13.6}{n^2}\\text{ eV}$ decreases, $U = -\\frac{27.2}{n^2}\\text{ eV}$ becomes less negative (increases), and $E = -\\frac{13.6}{n^2}\\text{ eV}$ increases as $n$ increases.',
      'Easy', { year: 2026, shift: '2026 Apr S2' }
    );
    h.mcq(
      'In the hydrogen emission spectrum, which spectral series lies in the visible region and which lies in the ultraviolet region?',
      'Balmer series (visible) and Lyman series (ultraviolet)',
      ['Lyman series (visible) and Balmer series (ultraviolet)', 'Paschen series (visible) and Balmer series (ultraviolet)', 'Balmer series (ultraviolet) and Paschen series (visible)'],
      'Transitions ending at $n_1 = 1$ (Lyman) emit UV photons; transitions ending at $n_1 = 2$ (Balmer) emit visible photons; $n_1 \\ge 3$ (Paschen, Brackett, Pfund) lie in the infrared.',
      'Easy', { year: 2026, shift: '2026 Jan S1' }
    );
    h.mcq(
      'In a Coolidge X-ray tube operated at accelerating voltage $V$, the minimum wavelength $\\lambda_{\\min}$ of the continuous X-ray spectrum depends ONLY on:',
      'The accelerating voltage $V$',
      ['The atomic number $Z$ of the target anode', 'The filament heating current', 'Both the target material and filament current'],
      'Continuous Bremsstrahlung cutoff $\\lambda_{\\min} = \\frac{hc}{eV}$ depends strictly on tube voltage $V$. Target atomic number $Z$ determines characteristic X-ray lines ($K_\\alpha, K_\\beta$).',
      'Easy', { year: 2026, shift: '2026 Jan S2' }
    );
    h.mcq(
      'Statement I: The nuclear mass density is approximately the same ($\\sim 2.3\\times 10^{17}\\text{ kg/m}^3$) for all nuclei, independent of their mass number $A$.\nStatement II: The nuclear radius scales with mass number as $R = R_0 A^{1/3}$, so nuclear volume is directly proportional to $A$.',
      'Both Statement I and Statement II are true, and Statement II correctly explains Statement I',
      ['Both Statement I and Statement II are true, but Statement II does not explain Statement I', 'Statement I is true, Statement II is false', 'Both Statement I and Statement II are false'],
      'Since mass $M \\propto A$ and volume $V = \\frac{4}{3}\\pi R_0^3 A \\propto A$, the ratio $\\rho = M/V$ cancels $A$ and stays constant across the periodic table.',
      'Easy', { year: 2026, shift: '2026 Apr S1' }
    );
    h.mcq(
      'In positron emission ($\\beta^+$ decay: ${}^{A}_{Z}X \\to {}^{A}_{Z-1}Y + e^+ + \\nu$), the $Q$-value expressed in terms of NEUTRAL ATOMIC masses $M(X)$ and $M(Y)$ is:',
      '$Q = [M(X) - M(Y) - 2m_e]c^2$',
      ['$Q = [M(X) - M(Y)]c^2$', '$Q = [M(X) - M(Y) - m_e]c^2$', '$Q = [M(X) - M(Y) + 2m_e]c^2$'],
      'A classic JEE trap! Replacing nuclear masses $m_N(X) = M(X) - Zm_e$ and $m_N(Y) = M(Y) - (Z-1)m_e$ into $Q = [m_N(X) - m_N(Y) - m_e]c^2$ leaves $[M(X) - M(Y) - 2m_e]c^2$.',
      'Moderate', { year: 2026, shift: '2026 Apr S2' }
    );
    h.mcq(
      'Which of the following is NOT a property of the strong nuclear force?',
      'It obeys an inverse-square law over macroscopic distances',
      ['It is charge-independent ($n$–$n$, $p$–$p$, and $n$–$p$ forces are nearly equal)', 'It exhibits saturation (each nucleon interacts only with nearest neighbours)', 'It becomes strongly repulsive at separation $< 0.8\\text{ fm}$'],
      'The nuclear force is extremely short-ranged (vanishes beyond $\\sim 2$–$3\\text{ fm}$) and does NOT follow a long-range inverse-square law.',
      'Easy', { year: 2025, shift: '2025 Jan S1' }
    );
    h.mcq(
      'Why is the energy spectrum of $\\beta$-particles emitted during radioactive $\\beta$-decay continuous rather than discrete?',
      'The disintegration energy $Q$ is randomly shared between the $\\beta$-particle and an emitted neutrino/antineutrino',
      ['Electrons lose varying amounts of energy inside the nucleus via friction', 'Heisenberg\'s uncertainty principle forbids discrete electron energies', 'Nuclei do not have discrete energy levels'],
      'In a three-body decay ($n \\to p + e^- + \\bar{\\nu}$), the fixed $Q$-value is shared continuously between the electron and the antineutrino.',
      'Easy', { year: 2025, shift: '2025 Jan S2' }
    );
    h.mcq(
      'According to the binding energy per nucleon ($BE/A$) versus mass number $A$ curve, which nucleus lies near the peak of maximum nuclear stability ($BE/A \\approx 8.75\\text{ MeV}$)?',
      '${}^{56}\\text{Fe}$',
      ['${}^{4}\\text{He}$', '${}^{235}\\text{U}$', '${}^{2}\\text{H}$'],
      'The $BE/A$ curve rises sharply for light nuclei, reaches its broad maximum of $\\approx 8.75\\text{ MeV/nucleon}$ around ${}^{56}\\text{Fe}$, and drops gradually to $\\approx 7.6\\text{ MeV}$ at ${}^{238}\\text{U}$.',
      'Easy', { year: 2025, shift: '2025 Apr S1' }
    );
    h.mcq(
      'In a thermal nuclear fission reactor using ${}^{235}\\text{U}$, the primary role of a moderator (such as heavy water $\\text{D}_2\\text{O}$ or graphite) is to:',
      'Slow down fast fission neutrons to thermal energies via elastic collisions',
      ['Absorb excess neutrons to shut down the reactor', 'Cool the steam turbine', 'Increase the kinetic energy of neutrons'],
      '${}^{235}\\text{U}$ has a much higher fission cross-section for slow (thermal) neutrons. Moderators slow fast neutrons down; cadmium/boron control rods absorb excess neutrons.',
      'Easy', { year: 2025, shift: '2025 Apr S2' }
    );
    h.mcq(
      'Which of the following statements about photons is FALSE?',
      'A photon can be deflected by a strong uniform magnetic field',
      ['The rest mass of a photon is zero', 'A photon carries linear momentum $p = h/\\lambda$', 'In a photon–electron collision, both total energy and total momentum are conserved'],
      'Photons are electrically neutral quanta of electromagnetic radiation and are completely unaffected by electric or magnetic fields.',
      'Easy', { year: 2025, shift: '2025 Jan S1' }
    );
    h.mcq(
      'In a hydrogen-like atom in any Bohr stationary orbit, the ratio of kinetic energy $K$ to potential energy $U$ ($K : U$) is:',
      '$-1 : 2$',
      ['$1 : 2$', '$-2 : 1$', '$1 : -1$'],
      'From the virial theorem for Coulomb attraction, $K = -E$ and $U = 2E$, so $\\frac{K}{U} = -\\frac{1}{2}$.',
      'Easy', { year: 2025, shift: '2025 Jan S2' }
    );
    h.mcq(
      'In Rutherford\'s $\\alpha$-particle scattering experiment, if the kinetic energy $K$ of the incident $\\alpha$-particles is doubled, the distance of closest approach $r_0$ for a head-on collision becomes:',
      '$\\frac{r_0}{2}$',
      ['$2r_0$', '$\\frac{r_0}{4}$', '$\\frac{r_0}{\\sqrt{2}}$'],
      'At closest approach, $K = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{r_0} \\Rightarrow r_0 \\propto \\frac{1}{K}$. Doubling $K$ halves $r_0$.',
      'Easy', { year: 2025, shift: '2025 Apr S1' }
    );
    h.mcq(
      'Both nuclear fusion of light nuclei ($A < 10$) and nuclear fission of heavy nuclei ($A > 200$) release energy because in both processes:',
      'The binding energy per nucleon of the products is greater than that of the reactants',
      ['The total number of nucleons decreases', 'Mass is created from pure energy', 'The binding energy per nucleon of the products is smaller than that of the reactants'],
      'Products lie closer to the peak of the $BE/A$ curve (higher binding energy per nucleon, lower total mass), releasing the mass defect as energy $Q = \\Delta(BE) > 0$.',
      'Easy', { year: 2025, shift: '2025 Apr S2' }
    );
    h.mcq(
      'The ratio of the radii of the third Bohr orbit to the first Bohr orbit of a hydrogen atom is:',
      '$9 : 1$',
      ['$3 : 1$', '$1 : 9$', '$27 : 1$'],
      'Bohr radius scales as $r_n \\propto n^2 / Z$. For H ($Z=1$), $r_3 / r_1 = 3^2 / 1^2 = 9 : 1$.',
      'Easy', { year: 2026, shift: '2026 Jan S1' }
    );
    h.mcq(
      'Statement I: Bohr\'s atomic model successfully explains the line spectra of single-electron species such as $\\text{H}, \\text{He}^+, \\text{Li}^{2+}$.\nStatement II: Bohr\'s model accurately predicts the fine structure and relative intensities of spectral lines in multi-electron atoms.',
      'Statement I is true, Statement II is false',
      ['Both Statement I and Statement II are true', 'Statement I is false, Statement II is true', 'Both Statement I and Statement II are false'],
      'Bohr\'s model applies strictly to hydrogenic single-electron ions and fails to explain multi-electron spectra, fine structure, Zeeman/Stark splitting, or line intensities.',
      'Easy', { year: 2026, shift: '2026 Apr S2' }
    );

    // --- Generator 1: Photon Energy E = 12400 / lambda(A) (8 sets: 6 MCQ, 2 Num) ---
    const phSets = [
      [3100], [4000], [6200], [2000],
      [2480], [5000], [3100], [1240]
    ];
    phSets.forEach(([lamA], i) => {
      const E = 12400 / lamA;
      if (i < 6) {
        h.mcqNum(
          `Taking $hc = 12400\\text{ eV}\\cdot\\text{Å}$, the energy of a photon of wavelength $${lamA}\\text{ Å}$ is:`,
          E, 'eV', [0.5, 2, 1.5, 0.25],
          `$E = \\frac{hc}{\\lambda} = \\frac{12400}{${lamA}} = ${fmt(E)}\\text{ eV}$.`,
          'Easy'
        );
      } else {
        const nm = lamA / 10;
        h.num(
          `Calculate the energy (in $\\text{eV}$) of a photon having wavelength $${nm}\\text{ nm}$. (Take $hc = 1240\\text{ eV}\\cdot\\text{nm}$)`,
          E,
          `$E = \\frac{1240}{${nm}} = ${fmt(E)}\\text{ eV}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 2: Photoelectric Effect K_max = eV0 = E - phi0 (8 sets: 6 MCQ, 2 Num) ---
    const peSets = [
      [3100, 2.2], [2480, 3.0], [4000, 2.1], [2000, 4.2],
      [3100, 1.8], [2480, 2.5], [2000, 3.7], [1240, 4.5]
    ];
    peSets.forEach(([lamA, phi], i) => {
      const E = 12400 / lamA;
      const V0 = E - phi;
      if (i < 6) {
        h.mcqNum(
          `Light of wavelength $${lamA}\\text{ Å}$ falls on a metal surface of work function $${phi}\\text{ eV}$. Taking $hc = 12400\\text{ eV}\\cdot\\text{Å}$, the stopping potential is:`,
          V0, 'V', [0.5, 2, 1.5, 0.75],
          `Photon energy $E = \\frac{12400}{${lamA}} = ${fmt(E)}\\text{ eV}$. By Einstein's equation, $eV_0 = E - \\phi_0 = ${fmt(E)} - ${phi} = ${fmt(V0)}\\text{ eV} \\Rightarrow V_0 = ${fmt(V0)}\\text{ V}$.`,
          'Easy'
        );
      } else {
        h.num(
          `Radiation of wavelength $${lamA}\\text{ Å}$ strikes a metal with work function $${phi}\\text{ eV}$. Find the stopping potential (in $\\text{V}$). (Use $hc = 12400\\text{ eV}\\cdot\\text{Å}$)`,
          V0,
          `$E = \\frac{12400}{${lamA}} = ${fmt(E)}\\text{ eV}$. $V_0 = \\frac{E - \\phi_0}{e} = ${fmt(E)} - ${phi} = ${fmt(V0)}\\text{ V}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 3: de Broglie Wavelength for Electron & Particle Ratios (8 sets: 6 MCQ, 2 Num) ---
    const dbSets = [
      [100, 'e'], [144, 'e'], [25, 'e'], [400, 'e'],
      [4, 2, 'p', '\\alpha'], [2, 1, 'p', 'd'], [16, 'e'], [64, 'e']
    ];
    dbSets.forEach((row, i) => {
      if (row[1] === 'e') {
        const V = row[0];
        const lam = 12.27 / Math.sqrt(V);
        if (i < 6) {
          h.mcqNum(
            `An electron is accelerated from rest through a potential difference of $${V}\\text{ V}$. Its de Broglie wavelength (using $\\lambda = \\frac{12.27}{\\sqrt{V}}\\text{ Å}$) is approximately:`,
            lam, 'Å', [0.5, 2, 1.5, 0.25],
            `$\\lambda = \\frac{12.27}{\\sqrt{${V}}} = \\frac{12.27}{${Math.sqrt(V)}} = ${fmt(lam, 2)}\\text{ Å}$.`,
            'Easy', 2
          );
        } else {
          // Use 12.27 / 4 = 3.07 or for clean exact numerical use 12.27? Better: state "Take 12.24 / sqrt(V) A" -> 12.24/4 = 3.06, 12.24/8 = 1.53 OR ask V given lambda!
          // Let's ask accelerating potential V (exact integer!) if lambda = 12.27 / sqrt(V) -> e.g. if V is asked for clean integer!
          const lamStr = fmt(12.27 / Math.sqrt(V), 4);
          h.num(
            `An electron accelerated from rest through a potential difference $V$ acquires a de Broglie wavelength of $${fmt(lam, 2)}\\text{ Å}$ (rounded to 2 decimals, using $\\lambda = \\frac{12.27}{\\sqrt{V}}\\text{ Å}$). Find the nearest integer value of $V$ (in volts).`,
            V,
            `$\\sqrt{V} = \\frac{12.27}{${fmt(lam, 2)}} \\approx ${Math.sqrt(V)} \\Rightarrow V = ${V}\\text{ V}$.`,
            'Easy'
          );
        }
      } else {
        // Particle ratio: proton vs alpha (m_a = 4 m_p, q_a = 2 q_p -> sqrt(8) = 2*sqrt(2)) or proton vs deuteron (m_d = 2 m_p, q_d = q_p -> sqrt(2))
        const [mRat, qRat, p1, p2] = row;
        const ansTex = mRat === 4 ? '$2\\sqrt{2} : 1$' : '$\\sqrt{2} : 1$';
        const dists = mRat === 4
          ? ['$4 : 1$', '$2 : 1$', '$8 : 1$']
          : ['$2 : 1$', '$1 : \\sqrt{2}$', '$4 : 1$'];
        const name2 = p2 === '\\alpha' ? 'an $\\alpha$-particle' : 'a deuteron';
        h.mcq(
          `A proton and ${name2} are accelerated from rest through the SAME potential difference $V$. The ratio of their de Broglie wavelengths $\\lambda_p : \\lambda_{${p2}}$ is:`,
          ansTex, dists,
          `$\\lambda = \\frac{h}{\\sqrt{2mqV}} \\Rightarrow \\frac{\\lambda_p}{\\lambda_{${p2}}} = \\sqrt{\\frac{m_{${p2}} q_{${p2}}}{m_p q_p}} = \\sqrt{${mRat}\\times ${qRat}} = ${ansTex.replace(/\$/g, '').split(' : ')[0]}$.`,
          'Moderate'
        );
      }
    });

    // --- Generator 4: de Broglie Wavelength vs Kinetic Energy / Temperature Scaling (8 sets: 6 MCQ, 2 Num) ---
    const thSets = [
      [300, 1200, 'T'], [400, 1600, 'T'], [200, 1800, 'T'], [300, 2700, 'T'],
      [4, 'K'], [9, 'K'], [250, 1000, 'T'], [100, 900, 'T']
    ];
    thSets.forEach((row, i) => {
      if (row[2] === 'T') {
        const [T1, T2] = row;
        const ratio = Math.sqrt(T2 / T1); // lam1 / lam2 = sqrt(T2/T1)
        if (i < 6) {
          h.mcqNum(
            `A thermal neutron has de Broglie wavelength $\\lambda_1$ at absolute temperature $${T1}\\text{ K}$ and $\\lambda_2$ at $${T2}\\text{ K}$. The ratio $\\frac{\\lambda_1}{\\lambda_2}$ is:`,
            ratio, '', [0.5, 2, 1.5, 0.25],
            `For thermal neutrons, $\\lambda = \\frac{h}{\\sqrt{3mk_B T}} \\propto \\frac{1}{\\sqrt{T}}$. Thus $\\frac{\\lambda_1}{\\lambda_2} = \\sqrt{\\frac{T_2}{T_1}} = \\sqrt{\\frac{${T2}}{${T1}}} = ${fmt(ratio)}$.`,
            'Easy'
          );
        } else {
          h.num(
            `The de Broglie wavelength of a thermal neutron is $\\lambda_1$ at $${T1}\\text{ K}$ and $\\lambda_2$ at $${T2}\\text{ K}$. Find the exact ratio $\\frac{\\lambda_1}{\\lambda_2}$.`,
            ratio,
            `$\\frac{\\lambda_1}{\\lambda_2} = \\sqrt{\\frac{T_2}{T_1}} = \\sqrt{\\frac{${T2}}{${T1}}} = ${fmt(ratio)}$.`,
            'Easy'
          );
        }
      } else {
        const factor = row[0];
        const pctDrop = (1 - 1 / Math.sqrt(factor)) * 100;
        const exactPct = fmt(pctDrop, 2);
        h.mcqNum(
          `If the kinetic energy of a non-relativistic free particle is increased to $${factor}$ times its initial value, the percentage decrease in its de Broglie wavelength is:`,
          pctDrop, '\\%', [0.5, 1.5, 0.75, 1.25],
          `$\\lambda \\propto \\frac{1}{\\sqrt{K}} \\Rightarrow \\lambda' = \\frac{\\lambda}{\\sqrt{${factor}}}$. Percentage decrease $= \\left(1 - \\frac{1}{\\sqrt{${factor}}}\\right)\\times 100\\% = ${exactPct}\\%$.`,
          'Moderate'
        );
      }
    });

    // --- Generator 5: Bohr Radius, Speed & Time Period Scaling (8 sets: 6 MCQ, 2 Num) ---
    const bohrGeoSets = [
      [1, 2, 1, 'r'], [2, 3, 2, 'r'], [3, 2, 3, 'r'], [1, 3, 1, 'T'],
      [2, 2, 1, 'v'], [3, 3, 1, 'v'], [2, 4, 2, 'r'], [1, 2, 1, 'T']
    ];
    bohrGeoSets.forEach(([Z, n, modeVal, prop], i) => {
      const ion = Z === 1 ? 'H' : Z === 2 ? '\\text{He}^+' : '\\text{Li}^{2+}';
      if (prop === 'r') {
        // Ratio r_n(ion) / r_1(H) = n^2 / Z
        const ratio = (n * n) / Z;
        if (i < 6) {
          h.mcqNum(
            `The ratio of the radius of the $n = ${n}$ Bohr orbit of $${ion}$ ($Z = ${Z}$) to the first Bohr radius $a_0$ of hydrogen is:`,
            ratio, '', [0.5, 2, 1.5, 0.25],
            `$r_n = a_0 \\frac{n^2}{Z} \\Rightarrow \\frac{r_n}{a_0} = \\frac{${n}^2}{${Z}} = ${fmt(ratio)}$.`,
            'Easy'
          );
        } else {
          h.num(
            `Find the ratio $\\frac{r_${n}}{a_0}$ for the $n = ${n}$ Bohr orbit of $${ion}$ ($Z = ${Z}$), where $a_0$ is the first Bohr radius of hydrogen.`,
            ratio,
            `$\\frac{r_${n}}{a_0} = \\frac{n^2}{Z} = \\frac{${n * n}}{${Z}} = ${fmt(ratio)}$.`,
            'Easy'
          );
        }
      } else if (prop === 'T') {
        // Ratio T_n(H) / T_1(H) = n^3
        const ratio = n * n * n;
        if (i < 6) {
          h.mcqNum(
            `In a hydrogen atom, the ratio of the orbital time period of an electron in the $n = ${n}$ orbit to that in the ground state ($n = 1$) is:`,
            ratio, '', [0.5, 1 / 3, 2, 1 / 9],
            `Orbital time period $T_n \\propto \\frac{n^3}{Z^2}$. Hence $\\frac{T_${n}}{T_1} = ${n}^3 = ${ratio}$.`,
            'Easy'
          );
        } else {
          h.num(
            `Find the ratio of the time period of revolution of an electron in the $n = ${n}$ Bohr orbit of hydrogen to that in the $n = 1$ orbit.`,
            ratio,
            `$T_n \\propto n^3 \\Rightarrow \\frac{T_${n}}{T_1} = ${n}^3 = ${ratio}$.`,
            'Easy'
          );
        }
      } else {
        // Speed ratio v_n(ion) / v_1(H) = Z/n
        const ratio = Z / n;
        h.mcqNum(
          `The ratio of the orbital speed of an electron in the $n = ${n}$ orbit of $${ion}$ ($Z = ${Z}$) to the speed in the first Bohr orbit of hydrogen is:`,
          ratio, '', [0.5, 2, 1.5, 0.25],
          `Bohr orbital speed $v_n \\propto \\frac{Z}{n}$, so $\\frac{v_n}{v_1(\\text{H})} = \\frac{${Z}}{${n}} = ${fmt(ratio)}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 6: Bohr Energy Levels E_n = -13.6 Z^2 / n^2 eV (8 sets: 6 MCQ, 2 Num) ---
    const bohrEnSets = [
      [1, 1, 2], [1, 1, 3], [2, 1, 2], [2, 2, 4],
      [3, 1, 3], [1, 2, 4], [2, 1, 4], [3, 3, 6]
    ];
    bohrEnSets.forEach(([Z, n1, n2], i) => {
      const ion = Z === 1 ? 'hydrogen ($Z=1$)' : Z === 2 ? '$\\text{He}^+$ ($Z=2$)' : '$\\text{Li}^{2+}$ ($Z=3$)';
      const dE = 13.6 * Z * Z * (1 / (n1 * n1) - 1 / (n2 * n2));
      if (i < 6) {
        h.mcqNum(
          `The energy of the photon emitted when an electron in ${ion} transitions from $n = ${n2}$ to $n = ${n1}$ is:`,
          dE, 'eV', [0.5, 2, 1.5, 0.75],
          `$\\Delta E = 13.6 Z^2 \\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right) = 13.6(${Z}^2)\\left(\\frac{1}{${n1 * n1}} - \\frac{1}{${n2 * n2}}\\right) = ${fmt(dE)}\\text{ eV}$.`,
          'Easy'
        );
      } else {
        h.num(
          `Calculate the photon energy (in $\\text{eV}$, up to 2 decimal places) emitted during the $n = ${n2} \\to n = ${n1}$ transition in ${ion}.`,
          dE,
          `$\\Delta E = 13.6(${Z}^2)\\left(\\frac{1}{${n1 * n1}} - \\frac{1}{${n2 * n2}}\\right) = ${fmt(dE)}\\text{ eV}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 7: Max Spectral Lines & Rydberg Wavelength Ratios (8 sets: 6 MCQ, 2 Num) ---
    const specSets = [
      [4, 'lines'], [5, 'lines'], [6, 'lines'], [7, 'lines'],
      [1, 2, 2, 3], [1, 2, 1, Infinity], [8, 'lines'], [9, 'lines']
    ];
    specSets.forEach((row, i) => {
      if (row[1] === 'lines') {
        const n = row[0];
        const lines = (n * (n - 1)) / 2;
        if (i < 6) {
          h.mcqNum(
            `A large sample of hydrogen atoms is excited to the $n = ${n}$ energy level. The maximum number of distinct spectral lines emitted as electrons return to the ground state is:`,
            lines, '', [0.5, 2, 1.5, 0.75],
            `Maximum number of distinct emission lines $= \\frac{n(n - 1)}{2} = \\frac{${n}(${n - 1})}{2} = ${lines}$.`,
            'Easy'
          );
        } else {
          h.num(
            `Hydrogen atoms in a gas sample are excited to the $n = ${n}$ state. How many maximum distinct spectral lines can be observed in the emission spectrum?`,
            lines,
            `$N = \\frac{n(n-1)}{2} = \\frac{${n}\\times ${n - 1}}{2} = ${lines}$.`,
            'Easy'
          );
        }
      } else {
        // Wavelength ratio
        const ansTex = i === 4 ? '$5 : 27$' : '$4 : 3$';
        const dists = i === 4 ? ['$27 : 5$', '$3 : 4$', '$9 : 4$'] : ['$3 : 4$', '$1 : 2$', '$2 : 1$'];
        const q = i === 4
          ? 'In the hydrogen spectrum, the ratio of the wavelength of the first line of the Lyman series ($2 \\to 1$) to the first line of the Balmer series ($3 \\to 2$) is:'
          : 'In the hydrogen spectrum, the ratio of the longest wavelength ($2 \\to 1$) to the shortest wavelength ($\\infty \\to 1$) of the Lyman series is:';
        const sol = i === 4
          ? '$\\frac{1}{\\lambda_{L1}} = R(1 - \\frac{1}{4}) = \\frac{3R}{4}$ and $\\frac{1}{\\lambda_{B1}} = R(\\frac{1}{4} - \\frac{1}{9}) = \\frac{5R}{36}$. Hence $\\frac{\\lambda_{L1}}{\\lambda_{B1}} = \\frac{5/36}{3/4} = \\frac{5}{27}$.'
          : '$\\frac{1}{\\lambda_{\\max}} = \\frac{3R}{4}$ and $\\frac{1}{\\lambda_{\\min}} = R$. Therefore $\\frac{\\lambda_{\\max}}{\\lambda_{\\min}} = \\frac{4}{3}$.';
        h.mcq(q, ansTex, dists, sol, 'Moderate');
      }
    });

    // --- Generator 8: X-Ray Cutoff Wavelength lambda_min = 12400 / V (8 sets: 6 MCQ, 2 Num) ---
    const xraySets = [
      [20], [25], [31], [40],
      [50], [62], [12.4], [100]
    ];
    xraySets.forEach(([kV], i) => {
      const lamA = 12400 / (kV * 1000);
      if (i < 6) {
        h.mcqNum(
          `An X-ray tube operates at an accelerating potential of $${kV}\\text{ kV}$. Taking $hc = 12400\\text{ eV}\\cdot\\text{Å}$, the shortest wavelength $\\lambda_{\\min}$ emitted is:`,
          lamA, 'Å', [0.5, 2, 1.5, 0.25],
          `$\\lambda_{\\min} = \\frac{12400}{V(\\text{in volts})} = \\frac{12400}{${kV * 1000}} = ${fmt(lamA, 3)}\\text{ Å}$.`,
          'Easy', 3
        );
      } else {
        const lamPm = lamA * 100; // in picometres (exact clean integer: 12.4 kV -> 100 pm, 100 kV -> 12.4 pm)
        h.num(
          `Find the cutoff wavelength $\\lambda_{\\min}$ (in $\\text{pm}$, where $1\\text{ Å} = 100\\text{ pm}$) of continuous X-rays from a tube operating at $${kV}\\text{ kV}$. (Take $hc = 12400\\text{ eV}\\cdot\\text{Å}$)`,
          lamPm,
          `$\\lambda_{\\min} = \\frac{12400}{${kV * 1000}}\\text{ Å} = ${fmt(lamA, 3)}\\text{ Å} = ${fmt(lamPm)}\\text{ pm}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 9: Nuclear Radius R = R0 A^(1/3) & Alpha-Beta Decay Counting (8 sets: 6 MCQ, 2 Num) ---
    const nucRadSets = [
      [27, 64, 3.6, 'rad'], [8, 27, 2.4, 'rad'], [27, 125, 3.0, 'rad'], [64, 216, 4.8, 'rad'],
      [238, 92, 206, 82, 'dec'], [232, 90, 208, 82, 'dec'], [27, 216, 3.6, 'rad'], [235, 92, 207, 82, 'dec']
    ];
    nucRadSets.forEach((row, i) => {
      if (row[3] === 'rad') {
        const [A1, A2, R1] = row;
        const R2 = R1 * Math.cbrt(A2 / A1);
        if (i < 6) {
          h.mcqNum(
            `If the nuclear radius of a nucleus with mass number $A = ${A1}$ is $${R1}\\text{ fm}$, the nuclear radius of a nucleus with $A = ${A2}$ is:`,
            R2, 'fm', [0.5, 2, 1.5, 0.75],
            `$\\frac{R_2}{R_1} = \\left(\\frac{A_2}{A_1}\\right)^{1/3} = \\left(\\frac{${A2}}{${A1}}\\right)^{1/3} = ${fmt(Math.cbrt(A2 / A1))}$. Thus $R_2 = ${R1}\\times ${fmt(Math.cbrt(A2 / A1))} = ${fmt(R2)}\\text{ fm}$.`,
            'Easy'
          );
        } else {
          h.num(
            `The radius of a nucleus with $A = ${A1}$ is $${R1}\\text{ fm}$. Calculate the radius (in $\\text{fm}$) of a nucleus with mass number $A = ${A2}$.`,
            R2,
            `$R_2 = ${R1}\\left(\\frac{${A2}}{${A1}}\\right)^{1/3} = ${fmt(R2)}\\text{ fm}$.`,
            'Easy'
          );
        }
      } else {
        const [A1, Z1, A2, Z2] = row;
        const nAlpha = (A1 - A2) / 4;
        const nBeta = Z2 - (Z1 - 2 * nAlpha);
        if (i < 6) {
          h.mcq(
            `A radioactive nucleus ${`{}^{${A1}}_{${Z1}}X`} decays through a series of $\\alpha$ and $\\beta^-$ emissions to form the stable nucleus ${`{}^{${A2}}_{${Z2}}Y`}. The numbers of $\\alpha$ and $\\beta^-$ particles emitted are respectively:`,
            `$${nAlpha}$ and $${nBeta}$`,
            [`$${nBeta}$ and $${nAlpha}$`, `$${nAlpha}$ and $${nBeta + 2}$`, `$${nAlpha - 1}$ and $${nBeta}$`],
            `Number of $\\alpha$ particles $= \\frac{${A1} - ${A2}}{4} = ${nAlpha}$. Charge change gives $n_{\\beta^-} = ${Z2} - (${Z1} - 2\\times ${nAlpha}) = ${nBeta}$.`,
            'Easy'
          );
        } else {
          h.num(
            `In the radioactive decay chain ${`{}^{${A1}}_{${Z1}}X \\to {}^{${A2}}_{${Z2}}Y`}, find the total number of $\\alpha$ and $\\beta^-$ particles emitted altogether ($n_\\alpha + n_{\\beta^-}$).`,
            nAlpha + nBeta,
            `$n_\\alpha = \\frac{${A1} - ${A2}}{4} = ${nAlpha}$ and $n_{\\beta^-} = ${Z2} - (${Z1} - 2\\times ${nAlpha}) = ${nBeta}$. Total $= ${nAlpha + nBeta}$.`,
            'Easy'
          );
        }
      }
    });

    // --- Generator 10: Mass Defect & Binding Energy BE = 931.5 * Delta m (8 sets: 6 MCQ, 2 Num) ---
    const beSets = [
      [0.03, 4], [0.05, 7], [0.1, 12], [0.14, 16],
      [0.2, 20], [0.5, 56], [0.04, 4], [0.08, 8]
    ];
    beSets.forEach(([dm, A], i) => {
      const BE = 931.5 * dm;
      if (i < 6) {
        h.mcqNum(
          `The mass defect of a nucleus of mass number $A = ${A}$ is $\\Delta m = ${dm}\\text{ u}$. Taking $1\\text{ u} = 931.5\\text{ MeV}/c^2$, its total binding energy is:`,
          BE, 'MeV', [0.5, 2, 1.5, 0.25],
          `$\\text{BE} = \\Delta m \\times 931.5 = ${dm}\\times 931.5 = ${fmt(BE)}\\text{ MeV}$.`,
          'Easy'
        );
      } else {
        // BE per nucleon for clean exact decimal: dm=0.04, A=4 -> BE=37.26 -> BE/A = 9.315 (or ask BE directly!)
        h.num(
          `A nucleus has mass defect $\\Delta m = ${dm}\\text{ u}$. Calculate its total binding energy (in $\\text{MeV}$, up to 2 decimal places), given $1\\text{ u} = 931.5\\text{ MeV}/c^2$.`,
          BE,
          `$\\text{BE} = ${dm} \\times 931.5 = ${fmt(BE)}\\text{ MeV}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 11: Q-Value from Binding Energies & Fission Power (8 sets: 6 MCQ, 2 Num) ---
    const qValSets = [
      [2, 1.1, 4, 7.0, 'fus'], [240, 7.6, 120, 8.5, 'fis'], [236, 7.5, 118, 8.4, 'fis'], [3, 2.8, 4, 7.0, 'fus2'],
      [200, 3.2, 'pow'], [200, 6.4, 'pow'], [220, 7.6, 110, 8.5, 'fis'], [200, 9.6, 'pow']
    ];
    qValSets.forEach((row, i) => {
      if (row[4] === 'fus') {
        // 2 H2 -> He4: Q = 4*7.0 - 2*(2*1.1) = 28 - 4.4 = 23.6 MeV
        const [A1, b1, A2, b2] = row;
        const Q = A2 * b2 - 2 * A1 * b1;
        h.mcqNum(
          `Two deuterons ($A = ${A1}$, $BE/A = ${b1}\\text{ MeV}$) fuse to form a helium nucleus ($A = ${A2}$, $BE/A = ${b2}\\text{ MeV}$). The energy released ($Q$-value) in the reaction is:`,
          Q, 'MeV', [0.5, 2, 1.5, 0.75],
          `$Q = BE_{\\text{products}} - BE_{\\text{reactants}} = (${A2}\\times ${b2}) - 2(${A1}\\times ${b1}) = ${fmt(A2 * b2)} - ${fmt(2 * A1 * b1)} = ${fmt(Q)}\\text{ MeV}$.`,
          'Moderate'
        );
      } else if (row[4] === 'fus2') {
        // H3 (3*2.8=8.4) + H1 (0) -> He4 (4*7.0=28): Q = 19.6 MeV
        const [A1, b1, A2, b2] = row;
        const Q = A2 * b2 - A1 * b1;
        h.mcqNum(
          `In the fusion reaction ${`{}^{3}_{1}\\text{H} + {}^{1}_{1}\\text{H} \\to {}^{4}_{2}\\text{He}`}, the binding energies per nucleon of ${`{}^{3}\\text{H}`} and ${`{}^{4}\\text{He}`} are $${b1}\\text{ MeV}$ and $${b2}\\text{ MeV}$ respectively. The energy released is:`,
          Q, 'MeV', [0.5, 2, 1.5, 0.75],
          `A free proton has $BE = 0$. Thus $Q = (4\\times ${b2}) - (3\\times ${b1}) = ${fmt(A2 * b2)} - ${fmt(A1 * b1)} = ${fmt(Q)}\\text{ MeV}$.`,
          'Moderate'
        );
      } else if (row[4] === 'fis') {
        // A -> 2*(A/2): Q = A*(b2 - b1)
        const [A1, b1, A2, b2] = row;
        const Q = A1 * (b2 - b1);
        if (i < 6) {
          h.mcqNum(
            `A heavy nucleus of mass number $A = ${A1}$ with binding energy per nucleon $${b1}\\text{ MeV}$ splits into two identical fragments each of mass number $${A2}$ and binding energy per nucleon $${b2}\\text{ MeV}$. The energy released in this fission is:`,
            Q, 'MeV', [0.5, 2, 1.5, 0.75],
            `$Q = 2(${A2}\\times ${b2}) - (${A1}\\times ${b1}) = ${A1}(${b2} - ${b1}) = ${fmt(Q)}\\text{ MeV}$.`,
            'Easy'
          );
        } else {
          h.num(
            `A nucleus of mass number $${A1}$ ($BE/A = ${b1}\\text{ MeV}$) undergoes symmetric fission into two nuclei of mass number $${A2}$ ($BE/A = ${b2}\\text{ MeV}$). Find the energy released (in $\\text{MeV}$).`,
            Q,
            `$Q = ${A1}(${b2} - ${b1}) = ${fmt(Q)}\\text{ MeV}$.`,
            'Easy'
          );
        }
      } else {
        // Fission reactor power P (in MW) with E_fis = 200 MeV = 3.2e-11 J -> rate N = P * 1e6 / 3.2e-11 = (P / 3.2) * 1e17 fissions/s
        const [Efis, PMW] = row;
        const rate17 = (PMW * 1e6) / (Efis * 1.6e-13) / 1e17; // coefficient of 10^17 fissions/s
        if (i < 6) {
          h.mcqNum(
            `A nuclear reactor generates $${PMW}\\text{ MW}$ of power by fission of ${`{}^{235}\\text{U}`}, releasing $${Efis}\\text{ MeV}$ per fission. The number of fissions occurring per second is $x \\times 10^{17}$, where $x$ is:`,
            rate17, '', [0.5, 2, 1.5, 0.25],
            `Energy per fission $= ${Efis}\\times 1.6\\times 10^{-13} = 3.2\\times 10^{-11}\\text{ J}$. Rate $= \\frac{${PMW}\\times 10^6}{3.2\\times 10^{-11}} = ${fmt(rate17)}\\times 10^{17}\\text{ s}^{-1}$.`,
            'Moderate'
          );
        } else {
          h.num(
            `If each fission of ${`{}^{235}\\text{U}`} releases $${Efis}\\text{ MeV}$, find the number of fissions per second (in units of $10^{17}\\text{ s}^{-1}$) needed to produce $${PMW}\\text{ MW}$ of power.`,
            rate17,
            `$N = \\frac{P}{E} = \\frac{${PMW}\\times 10^6}{3.2\\times 10^{-11}} = ${fmt(rate17)}\\times 10^{17}\\text{ s}^{-1}$, so answer is $${fmt(rate17)}$.`,
            'Moderate'
          );
        }
      }
    });

    return h.out;
  },

  // =========================================================================
  // 6. SEMICONDUCTORS & LOGIC GATES (phy-semiconductors)
  // =========================================================================
  'phy-semiconductors': () => {
    const h = createChapterHelper('phy-semiconductors');

    // --- 20 Hand-crafted 2026 / 2025 Conceptual, Statement & Trap MCQs ---
    h.mcq(
      'At absolute zero temperature ($T = 0\\text{ K}$), a pure (intrinsic) silicon crystal behaves as:',
      'A perfect insulator',
      ['A superconductor', 'An n-type conductor', 'A good ohmic conductor'],
      'At $0\\text{ K}$, all valence electrons remain bound in covalent bonds and the conduction band is completely empty, so conductivity is zero (perfect insulator).',
      'Easy', { year: 2026, shift: '2026 Jan S1' }
    );
    h.mcq(
      'When pure silicon is doped with pentavalent phosphorus atoms to form an n-type semiconductor, the resulting n-type crystal as a whole is:',
      'Electrically neutral',
      ['Negatively charged because electrons are majority carriers', 'Positively charged due to ionized donor cores', 'Negatively charged only at room temperature'],
      'A classic JEE trap! Every neutral phosphorus atom brings equal numbers of protons and electrons; hence an n-type (and likewise p-type) semiconductor is strictly electrically neutral overall.',
      'Easy', { year: 2026, shift: '2026 Jan S2' }
    );
    h.mcq(
      'On increasing the temperature of a pure semiconductor and a metallic copper wire, their electrical resistivities respectively:',
      'Decrease for the semiconductor and increase for copper',
      ['Increase for the semiconductor and decrease for copper', 'Increase for both', 'Decrease for both'],
      'Semiconductors have a negative temperature coefficient of resistivity (carrier concentration $n_i$ rises exponentially with $T$), whereas metals have a positive coefficient (collision frequency rises).',
      'Easy', { year: 2026, shift: '2026 Apr S1' }
    );
    h.mcq(
      'When a p-n junction diode is forward biased:',
      'Both the depletion layer width and the potential barrier height decrease',
      ['The depletion layer width increases and barrier height decreases', 'Both the depletion layer width and barrier height increase', 'Depletion width decreases while barrier height remains unchanged'],
      'Forward bias applies an external field opposing the built-in field, pushing majority carriers toward the junction and narrowing the depletion region while lowering the effective barrier to $V_b - V$.',
      'Easy', { year: 2026, shift: '2026 Apr S2' }
    );
    h.mcq(
      'Why is a photodiode always operated under REVERSE bias for detecting light intensity?',
      'The fractional change in minority-carrier reverse current due to photogenerated carriers is much larger and easier to measure than in forward bias',
      ['Forward bias destroys the photosensitive junction immediately', 'Photons cannot generate electron–hole pairs in forward bias', 'Reverse bias reduces the energy band gap to zero'],
      'In reverse bias, dark current is tiny ($\\mu\\text{A}$), so even a small photocurrent produces a large fractional change proportional to incident light intensity.',
      'Moderate', { year: 2026, shift: '2026 Jan S1' }
    );
    h.mcq(
      'Which combination of bias condition and semiconductor type is used in a Light Emitting Diode (LED) emitting visible light?',
      'Forward bias with a heavily doped direct band-gap semiconductor ($E_g \\approx 1.8$–$3.0\\text{ eV}$, e.g. $\\text{GaAs}_{1-x}\\text{P}_x$)',
      ['Reverse bias with pure silicon ($E_g = 1.1\\text{ eV}$)', 'Zero external bias with germanium ($E_g = 0.7\\text{ eV}$)', 'Reverse bias with lightly doped $\\text{GaAs}$'],
      'LEDs operate in forward bias so electrons and holes recombine radiatively; visible light requires $E_g \\in [1.8, 3.0]\\text{ eV}$ and a direct band-gap compound semiconductor.',
      'Easy', { year: 2026, shift: '2026 Jan S2' }
    );
    h.mcq(
      'A Zener diode designed to act as a DC voltage regulator is:',
      'Heavily doped and operated in the reverse breakdown region',
      ['Lightly doped and operated in the forward-bias region', 'Undoped intrinsic silicon operated at zero bias', 'Heavily doped and operated in the forward-bias region'],
      'Heavy doping creates a narrow depletion layer with high electric field, producing a sharp Zener breakdown at constant voltage $V_Z$ across a wide range of reverse currents.',
      'Easy', { year: 2026, shift: '2026 Apr S1' }
    );
    h.mcq(
      'In which quadrant of the $I$–$V$ characteristic graph does a solar cell operate, and what external bias does it require?',
      'Fourth quadrant, with NO external bias',
      ['First quadrant, with forward bias', 'Third quadrant, with reverse bias', 'Second quadrant, with AC bias'],
      'A solar cell generates EMF (open-circuit voltage $V_{oc}$) and delivers power to a load without drawing current from an external supply, operating in the fourth quadrant.',
      'Easy', { year: 2026, shift: '2026 Apr S2' }
    );
    h.mcq(
      'Which pair of logic gates are called "Universal Gates" because either one alone can realize all basic Boolean operations (NOT, AND, OR)?',
      'NAND and NOR',
      ['AND and OR', 'XOR and XNOR', 'AND and NOT'],
      'Both NAND and NOR gates are functionally complete universal gates: any logic circuit can be built exclusively from NAND gates or exclusively from NOR gates.',
      'Easy', { year: 2025, shift: '2025 Jan S1' }
    );
    h.mcq(
      'By De Morgan\'s theorem, an OR gate with bubbles (NOT gates) at both of its inputs ($\\bar{A} + \\bar{B}$) is logically identical to:',
      'A NAND gate ($\\overline{A\\cdot B}$)',
      ['A NOR gate ($\\overline{A + B}$)', 'An AND gate ($A\\cdot B$)', 'An XOR gate ($A \\oplus B$)'],
      'De Morgan\'s law states $\\overline{A\\cdot B} = \\bar{A} + \\bar{B}$. Thus a bubbled-input OR gate is strictly equivalent to a NAND gate.',
      'Easy', { year: 2025, shift: '2025 Jan S2' }
    );
    h.mcq(
      'By De Morgan\'s theorem, an AND gate with bubbles (NOT gates) at both of its inputs ($\\bar{A}\\cdot\\bar{B}$) is equivalent to:',
      'A NOR gate ($\\overline{A + B}$)',
      ['A NAND gate ($\\overline{A\\cdot B}$)', 'An OR gate ($A + B$)', 'An XNOR gate'],
      'De Morgan\'s law states $\\overline{A + B} = \\bar{A}\\cdot\\bar{B}$, so a bubbled-input AND gate functions as a NOR gate.',
      'Easy', { year: 2025, shift: '2025 Apr S1' }
    );
    h.mcq(
      'A sinusoidal AC signal of frequency $50\\text{ Hz}$ is fed separately into (i) a half-wave rectifier and (ii) a full-wave bridge rectifier. The fundamental ripple frequencies of the pulsating DC outputs are respectively:',
      '$50\\text{ Hz}$ and $100\\text{ Hz}$',
      ['$100\\text{ Hz}$ and $50\\text{ Hz}$', '$50\\text{ Hz}$ and $50\\text{ Hz}$', '$25\\text{ Hz}$ and $50\\text{ Hz}$'],
      'A half-wave rectifier outputs 1 pulse per AC cycle ($f_{\\text{ripple}} = f = 50\\text{ Hz}$), whereas a full-wave rectifier flips the negative half-cycle to output 2 pulses per cycle ($f_{\\text{ripple}} = 2f = 100\\text{ Hz}$).',
      'Easy', { year: 2025, shift: '2025 Apr S2' }
    );
    h.mcq(
      'During the formation of an unbiased p-n junction in thermal equilibrium, which statement about diffusion and drift currents is TRUE?',
      'Diffusion current (majority carriers, $p \\to n$) and drift current (minority carriers, $n \\to p$) are equal in magnitude and opposite in direction, yielding zero net current',
      ['Both diffusion and drift currents are individually zero', 'Diffusion current exceeds drift current permanently', 'Both diffusion and drift currents flow from $p$ to $n$'],
      'Equilibrium is dynamic: majority carriers diffuse across the junction ($p \\to n$) while minority carriers are swept back ($n \\to p$) by the depletion electric field until $I_{\\text{diff}} = I_{\\text{drift}}$.',
      'Moderate', { year: 2025, shift: '2025 Jan S1' }
    );
    h.mcq(
      'The approximate energy band gaps $E_g$ of germanium ($\\text{Ge}$), silicon ($\\text{Si}$), and diamond (insulator) at room temperature are respectively:',
      '$0.7\\text{ eV}$, $1.1\\text{ eV}$, and $5.4\\text{ eV}$',
      ['$1.1\\text{ eV}$, $0.7\\text{ eV}$, and $0.1\\text{ eV}$', '$3.2\\text{ eV}$, $5.4\\text{ eV}$, and $1.1\\text{ eV}$', '$0.7\\text{ eV}$, $3.5\\text{ eV}$, and $1.1\\text{ eV}$'],
      'Standard NCERT values: $E_g(\\text{Ge}) \\approx 0.72\\text{ eV}$, $E_g(\\text{Si}) \\approx 1.1\\text{ eV}$, and diamond (wide-gap insulator) $\\approx 5.4\\text{ eV}$.',
      'Easy', { year: 2025, shift: '2025 Jan S2' }
    );
    h.mcq(
      'Which group of impurity atoms creates a p-type semiconductor when doped into pure silicon?',
      'Trivalent atoms (Boron, Aluminium, Indium)',
      ['Pentavalent atoms (Phosphorus, Arsenic, Antimony)', 'Tetravalent atoms (Carbon, Germanium)', 'Hexavalent atoms (Sulphur, Selenium)'],
      'Trivalent (Group 13) acceptor atoms create one electron vacancy (hole) per dopant atom in the tetravalent Si lattice, making holes the majority carriers.',
      'Easy', { year: 2025, shift: '2025 Apr S1' }
    );
    h.mcq(
      'Why is electron mobility $\\mu_e$ greater than hole mobility $\\mu_h$ in silicon and germanium?',
      'Electrons move freely in the conduction band, whereas holes move via sequential hopping of bound electrons in the valence band',
      ['Electrons have a larger charge magnitude than holes', 'Holes exist only in insulators', 'Electrons experience zero lattice scattering'],
      'Free electrons in the conduction band have smaller effective mass and higher mobility than holes, which represent vacant covalent bond states propagating in the valence band.',
      'Moderate', { year: 2025, shift: '2025 Apr S2' }
    );
    h.mcq(
      'A two-input logic gate produces output $Y = 1$ ONLY when its two inputs $A$ and $B$ are DIFFERENT ($A \\ne B$). This gate is:',
      'XOR gate',
      ['XNOR gate', 'NAND gate', 'NOR gate'],
      'XOR ($Y = A\\bar{B} + \\bar{A}B$) outputs $1$ for $(0,1)$ and $(1,0)$, and $0$ for $(0,0)$ and $(1,1)$. XNOR does the exact opposite.',
      'Easy', { year: 2026, shift: '2026 Jan S1' }
    );
    h.mcq(
      'Statement I: In an unbiased p-n junction, the n-side of the depletion region contains immobile positively charged donor ions.\nStatement II: The built-in electric field inside the depletion region is directed from the n-side to the p-side.',
      'Both Statement I and Statement II are true',
      ['Statement I is true, Statement II is false', 'Statement I is false, Statement II is true', 'Both Statement I and Statement II are false'],
      'Electrons diffusing from n to p leave behind fixed positive donor ions on the n-side and negative acceptor ions on the p-side, setting up an electric field from n to p.',
      'Moderate', { year: 2026, shift: '2026 Apr S2' }
    );
    h.mcq(
      'How does Zener breakdown differ from Avalanche breakdown in a reverse-biased p-n junction?',
      'Zener breakdown occurs in heavily doped junctions at lower reverse voltages ($< 6\\text{ V}$) via quantum tunnelling; avalanche occurs in lightly doped junctions at higher voltages via impact ionization',
      ['Zener breakdown occurs in lightly doped junctions at $> 50\\text{ V}$ via impact ionization', 'Avalanche breakdown occurs in forward bias while Zener occurs in reverse bias', 'Both occur exclusively in undoped intrinsic semiconductors'],
      'Narrow depletion width in heavily doped Zener diodes allows direct field emission (tunnelling) below $\\sim 6\\text{ V}$; wider lightly doped junctions accelerate carriers to cause avalanche impact ionization.',
      'Moderate', { year: 2025, shift: '2025 Jan S1' }
    );
    h.mcq(
      'The mass-action law $n_e n_h = n_i^2$ in a semiconductor at constant temperature holds for:',
      'Both intrinsic and extrinsic (n-type or p-type) semiconductors in thermal equilibrium',
      ['Only intrinsic semiconductors', 'Only n-type semiconductors', 'Only semiconductors at $T = 0\\text{ K}$'],
      'Under thermal equilibrium at fixed $T$, the product of electron and hole concentrations remains constant at $n_i^2$ regardless of donor or acceptor doping.',
      'Easy', { year: 2026, shift: '2026 Jan S2' }
    );

    // --- Generator 1: Mass Action Law n_e * n_h = n_i^2 (8 sets: 6 MCQ, 2 Num) ---
    const massSets = [
      [1.5, 16, 4.5, 22], [2.0, 16, 8.0, 21], [1.2, 16, 4.8, 22], [3.0, 16, 4.5, 22],
      [2.5, 16, 5.0, 21], [1.8, 16, 8.1, 21], [2.0, 16, 5.0, 21], [3.0, 16, 9.0, 22]
    ];
    massSets.forEach(([niC, niExp, majC, majExp], i) => {
      // n_min = (niC * 10^niExp)^2 / (majC * 10^majExp) = (niC^2 / majC) * 10^(2*niExp - majExp)
      let coeff = (niC * niC) / majC;
      let exp = 2 * niExp - majExp;
      while (coeff < 1) { coeff *= 10; exp -= 1; }
      while (coeff >= 10) { coeff /= 10; exp += 1; }
      if (i < 6) {
        h.mcqNum(
          `A pure silicon sample has intrinsic carrier concentration $n_i = ${niC}\\times 10^{${niExp}}\\text{ m}^{-3}$. After doping with pentavalent phosphorus, the electron concentration becomes $n_e = ${majC}\\times 10^{${majExp}}\\text{ m}^{-3}$. The hole concentration is $x \\times 10^{${exp}}\\text{ m}^{-3}$, where $x$ is:`,
          coeff, '', [0.5, 2, 1.5, 0.25],
          `By mass action law, $n_h = \\frac{n_i^2}{n_e} = \\frac{(${niC}\\times 10^{${niExp}})^2}{${majC}\\times 10^{${majExp}}} = ${fmt(coeff)}\\times 10^{${exp}}\\text{ m}^{-3}$.`,
          'Easy'
        );
      } else {
        h.num(
          `An intrinsic semiconductor with $n_i = ${niC}\\times 10^{${niExp}}\\text{ m}^{-3}$ is doped with acceptor atoms so that $n_h = ${majC}\\times 10^{${majExp}}\\text{ m}^{-3}$. If the electron concentration is $x \\times 10^{${exp}}\\text{ m}^{-3}$, find $x$.`,
          coeff,
          `$n_e = \\frac{n_i^2}{n_h} = \\frac{(${niC}\\times 10^{${niExp}})^2}{${majC}\\times 10^{${majExp}}} = ${fmt(coeff)}\\times 10^{${exp}}\\text{ m}^{-3}$, so $x = ${fmt(coeff)}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 2: Conductivity sigma = e (n_e mu_e + n_h mu_h) (8 sets: 6 MCQ, 2 Num) ---
    const condSets = [
      [1.0, 0.14, 0.06], [2.0, 0.15, 0.05], [1.5, 0.13, 0.07], [2.5, 0.12, 0.08],
      [1.0, 0.36, 0.14], [2.0, 0.38, 0.12], [5.0, 0.14, 0.06], [2.5, 0.35, 0.15]
    ];
    condSets.forEach(([ni19, mue, muh], i) => {
      // ni = ni19 * 10^19 m^-3 -> sigma = 1.6e-19 * ni19 * 1e19 * (mue + muh) = 1.6 * ni19 * (mue + muh) S/m! Super clean exact numbers!
      const sigma = 1.6 * ni19 * (mue + muh);
      if (i < 6) {
        h.mcqNum(
          `An intrinsic semiconductor has carrier concentration $n_i = ${ni19}\\times 10^{19}\\text{ m}^{-3}$, electron mobility $\\mu_e = ${mue}\\text{ m}^2\\text{V}^{-1}\\text{s}^{-1}$, and hole mobility $\\mu_h = ${muh}\\text{ m}^2\\text{V}^{-1}\\text{s}^{-1}$. Taking $e = 1.6\\times 10^{-19}\\text{ C}$, its electrical conductivity is:`,
          sigma, 'S/m', [0.5, 2, 1.5, 0.25],
          `$\\sigma = e n_i (\\mu_e + \\mu_h) = (1.6\\times 10^{-19})(${ni19}\\times 10^{19})(${mue} + ${muh}) = ${fmt(sigma)}\\text{ S/m}$.`,
          'Easy'
        );
      } else {
        h.num(
          `Calculate the electrical conductivity (in $\\text{S/m}$, up to 2 decimal places) of an intrinsic semiconductor with $n_i = ${ni19}\\times 10^{19}\\text{ m}^{-3}$, $\\mu_e = ${mue}\\text{ m}^2/(\\text{V}\\cdot\\text{s})$, and $\\mu_h = ${muh}\\text{ m}^2/(\\text{V}\\cdot\\text{s})$.`,
          sigma,
          `$\\sigma = 1.6\\times ${ni19}\\times (${mue} + ${muh}) = ${fmt(sigma)}\\text{ S/m}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 3: p-n Diode Forward Bias Circuit I = (V - V_knee) / R (8 sets: 6 MCQ, 2 Num) ---
    const diodeSets = [
      [5.7, 0.7, 250], [4.7, 0.7, 200], [6.7, 0.7, 300], [3.3, 0.3, 150],
      [9.7, 0.7, 450], [10.7, 0.7, 500], [8.7, 0.7, 400], [5.3, 0.3, 250]
    ];
    diodeSets.forEach(([V, Vk, R], i) => {
      const ImA = ((V - Vk) / R) * 1000;
      const mat = Vk === 0.7 ? 'silicon' : 'germanium';
      if (i < 6) {
        h.mcqNum(
          `A ${mat} p-n junction diode (knee voltage $${Vk}\\text{ V}$, zero forward resistance) is connected in series with a $${R}\\text{ }\\Omega$ resistor across a $${V}\\text{ V}$ DC battery in forward bias. The current flowing through the circuit is:`,
          ImA, 'mA', [0.5, 2, 1.5, 0.25],
          `$I = \\frac{V - V_k}{R} = \\frac{${V} - ${Vk}}{${R}} = ${fmt((V - Vk) / R, 4)}\\text{ A} = ${fmt(ImA)}\\text{ mA}$.`,
          'Easy'
        );
      } else {
        h.num(
          `A forward-biased ${mat} diode (barrier potential $${Vk}\\text{ V}$) is in series with a $${R}\\text{ }\\Omega$ resistor and a $${V}\\text{ V}$ battery. Find the current in the circuit (in $\\text{mA}$).`,
          ImA,
          `$I = \\frac{${V} - ${Vk}}{${R}}\\times 10^3 = ${fmt(ImA)}\\text{ mA}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 4: Dynamic Resistance r_d = dV / dI & LED Band Gap (8 sets: 6 MCQ, 2 Num) ---
    const rdSets = [
      [0.6, 0.8, 10, 30, 'rd'], [0.7, 0.8, 15, 35, 'rd'], [0.65, 0.85, 20, 45, 'rd'], [0.7, 0.9, 10, 50, 'rd'],
      [620, 'led'], [500, 'led'], [0.6, 0.8, 15, 25, 'rd'], [400, 'led']
    ];
    rdSets.forEach((row, i) => {
      if (row[4] === 'rd') {
        const [V1, V2, I1, I2] = row;
        const rd = (V2 - V1) / ((I2 - I1) * 1e-3);
        if (i < 6) {
          h.mcqNum(
            `In the forward characteristic of a p-n junction diode, increasing the forward voltage from $${V1}\\text{ V}$ to $${V2}\\text{ V}$ increases the current from $${I1}\\text{ mA}$ to $${I2}\\text{ mA}$. The dynamic resistance of the diode is:`,
            rd, '\\Omega', [0.5, 2, 1.5, 0.25],
            `$r_d = \\frac{\\Delta V}{\\Delta I} = \\frac{${V2} - ${V1}}{(${I2} - ${I1})\\times 10^{-3}} = ${fmt(rd)}\\text{ }\\Omega$.`,
            'Easy'
          );
        } else {
          h.num(
            `When the forward voltage across a diode changes from $${V1}\\text{ V}$ to $${V2}\\text{ V}$, the current increases from $${I1}\\text{ mA}$ to $${I2}\\text{ mA}$. Find its dynamic resistance (in $\\Omega$).`,
            rd,
            `$r_d = \\frac{${fmt(V2 - V1)}}{${I2 - I1}\\times 10^{-3}} = ${fmt(rd)}\\text{ }\\Omega$.`,
            'Easy'
          );
        }
      } else {
        const lamNm = row[0];
        const Eg = 1240 / lamNm;
        if (i < 6) {
          h.mcqNum(
            `An LED emits light of wavelength $${lamNm}\\text{ nm}$. Taking $hc = 1240\\text{ eV}\\cdot\\text{nm}$, the approximate energy band gap of the semiconductor material used is:`,
            Eg, 'eV', [0.5, 2, 1.5, 0.75],
            `$E_g = \\frac{hc}{\\lambda} = \\frac{1240}{${lamNm}} = ${fmt(Eg)}\\text{ eV}$.`,
            'Easy'
          );
        } else {
          h.num(
            `Find the energy band gap (in $\\text{eV}$, up to 2 decimal places) of an LED semiconductor that emits photons of wavelength $${lamNm}\\text{ nm}$. (Take $hc = 1240\\text{ eV}\\cdot\\text{nm}$)`,
            Eg,
            `$E_g = \\frac{1240}{${lamNm}} = ${fmt(Eg)}\\text{ eV}$.`,
            'Easy'
          );
        }
      }
    });

    // --- Generator 5: Rectifiers (Ripple Frequency, Average DC Voltage, PIV) (8 sets: 6 MCQ, 2 Num) ---
    const rectSets = [
      [50, 'full'], [60, 'full'], [50, 'half'], [100, 'full'],
      [31.4, 'fullV'], [62.8, 'halfV'], [120, 'full'], [94.2, 'fullV']
    ];
    rectSets.forEach(([val, kind], i) => {
      if (kind === 'full' || kind === 'half') {
        const fout = kind === 'full' ? 2 * val : val;
        const name = kind === 'full' ? 'full-wave' : 'half-wave';
        if (i < 6) {
          h.mcqNum(
            `An AC supply of frequency $${val}\\text{ Hz}$ is applied to the input of a ${name} rectifier. The fundamental ripple frequency in the rectified output voltage is:`,
            fout, 'Hz', [0.5, 2, 1.5, 0.25],
            `For a ${name} rectifier, $f_{\\text{out}} = ${kind === 'full' ? '2f' : 'f'} = ${fout}\\text{ Hz}$.`,
            'Easy'
          );
        } else {
          h.num(
            `An AC signal of frequency $${val}\\text{ Hz}$ is rectified by a ${name} bridge rectifier. Find the fundamental frequency (in $\\text{Hz}$) of the output ripple.`,
            fout,
            `$f_{\\text{ripple}} = 2f = 2\\times ${val} = ${fout}\\text{ Hz}$.`,
            'Easy'
          );
        }
      } else {
        // Vm given as multiple of 3.14 -> Vdc = (2*Vm/pi) or (Vm/pi) taking pi = 3.14
        const isFull = kind === 'fullV';
        const Vdc = isFull ? (2 * val) / 3.14 : val / 3.14;
        const name = isFull ? 'full-wave' : 'half-wave';
        if (i < 6) {
          h.mcqNum(
            `An ideal ${name} rectifier is driven by a sinusoidal AC voltage of peak value $V_m = ${val}\\text{ V}$. Taking $\\pi = 3.14$, the average DC output voltage across the load is:`,
            Vdc, 'V', [0.5, 2, 1.5, 0.25],
            `For an ideal ${name} rectifier, $V_{\\text{dc}} = ${isFull ? '\\frac{2V_m}{\\pi}' : '\\frac{V_m}{\\pi}'} = ${fmt(Vdc)}\\text{ V}$.`,
            'Moderate'
          );
        } else {
          h.num(
            `A sinusoidal voltage of peak amplitude $${val}\\text{ V}$ is fed to an ideal full-wave rectifier. Taking $\\pi = 3.14$, calculate the average DC output voltage (in $\\text{V}$).`,
            Vdc,
            `$V_{\\text{dc}} = \\frac{2V_m}{\\pi} = \\frac{2\\times ${val}}{3.14} = ${fmt(Vdc)}\\text{ V}$.`,
            'Moderate'
          );
        }
      }
    });

    // --- Generator 6: Zener Diode Voltage Regulator Currents (I_S = I_Z + I_L) (8 sets: 6 MCQ, 2 Num) ---
    const zenSets = [
      [15, 5, 200, 500], [20, 10, 250, 1000], [18, 6, 400, 600], [16, 8, 200, 400],
      [24, 12, 300, 600], [15, 9, 150, 900], [20, 8, 300, 400], [30, 10, 500, 1000]
    ];
    zenSets.forEach(([Vin, Vz, Rs, Rl], i) => {
      const Is_mA = ((Vin - Vz) / Rs) * 1000;
      const Il_mA = (Vz / Rl) * 1000;
      const Iz_mA = Is_mA - Il_mA;
      if (i < 6) {
        h.mcqNum(
          `In a Zener voltage regulator, an unregulated DC supply of $${Vin}\\text{ V}$ is connected through a series resistor $R_S = ${Rs}\\text{ }\\Omega$ to a Zener diode of breakdown voltage $V_Z = ${Vz}\\text{ V}$ in parallel with a load $R_L = ${Rl}\\text{ }\\Omega$. The current through the Zener diode is:`,
          Iz_mA, 'mA', [0.5, 2, 1.5, 0.25],
          `Total series current $I_S = \\frac{V_{\\text{in}} - V_Z}{R_S} = \\frac{${Vin} - ${Vz}}{${Rs}} = ${fmt(Is_mA)}\\text{ mA}$. Load current $I_L = \\frac{V_Z}{R_L} = \\frac{${Vz}}{${Rl}} = ${fmt(Il_mA)}\\text{ mA}$. Thus $I_Z = I_S - I_L = ${fmt(Iz_mA)}\\text{ mA}$.`,
          'Moderate'
        );
      } else {
        h.num(
          `A Zener regulator has $V_{\\text{in}} = ${Vin}\\text{ V}$, $V_Z = ${Vz}\\text{ V}$, series resistor $R_S = ${Rs}\\text{ }\\Omega$, and load $R_L = ${Rl}\\text{ }\\Omega$. Calculate the Zener current $I_Z$ (in $\\text{mA}$).`,
          Iz_mA,
          `$I_S = \\frac{${Vin} - ${Vz}}{${Rs}} = ${fmt(Is_mA)}\\text{ mA}$, $I_L = \\frac{${Vz}}{${Rl}} = ${fmt(Il_mA)}\\text{ mA}$, so $I_Z = I_S - I_L = ${fmt(Iz_mA)}\\text{ mA}$.`,
          'Moderate'
        );
      }
    });

    // --- Generator 7: Zener Power Dissipation & Regulation Threshold (8 sets: 6 MCQ, 2 Num) ---
    const zenPowSets = [
      [15, 5, 200, 500], [20, 10, 250, 1000], [18, 6, 300, 600], [24, 12, 400, 1200],
      [16, 8, 200, 800], [25, 10, 300, 500], [20, 10, 200, 500], [18, 10, 200, 500]
    ];
    zenPowSets.forEach(([Vin, Vz, Rs, Rl], i) => {
      const Is = (Vin - Vz) / Rs;
      const Il = Vz / Rl;
      const Iz = Is - Il;
      const Pz_mW = Vz * Iz * 1000;
      const VinMin = Vz * (1 + Rs / Rl);
      if (i < 4) {
        h.mcqNum(
          `In a Zener regulator with $V_{\\text{in}} = ${Vin}\\text{ V}$, $V_Z = ${Vz}\\text{ V}$, $R_S = ${Rs}\\text{ }\\Omega$, and $R_L = ${Rl}\\text{ }\\Omega$, the power dissipated in the Zener diode is:`,
          Pz_mW, 'mW', [0.5, 2, 1.5, 0.25],
          `$I_S = ${fmt(Is * 1000)}\\text{ mA}$, $I_L = ${fmt(Il * 1000)}\\text{ mA} \\Rightarrow I_Z = ${fmt(Iz * 1000)}\\text{ mA}$. Power $P_Z = V_Z I_Z = ${Vz}\\times ${fmt(Iz * 1000)}\\text{ mW} = ${fmt(Pz_mW)}\\text{ mW}$.`,
          'Moderate'
        );
      } else if (i < 6) {
        h.mcqNum(
          `For a Zener voltage regulator with $V_Z = ${Vz}\\text{ V}$, series resistor $R_S = ${Rs}\\text{ }\\Omega$, and load $R_L = ${Rl}\\text{ }\\Omega$, the minimum input voltage $V_{\\text{in}}$ required to initiate Zener breakdown regulation is:`,
          VinMin, 'V', [0.5, 1.5, 2, 0.75],
          `Regulation begins when the voltage divider output reaches $V_Z$: $V_{\\text{in}}\\frac{R_L}{R_S + R_L} = V_Z \\Rightarrow V_{\\text{in,min}} = V_Z\\left(1 + \\frac{R_S}{R_L}\\right) = ${Vz}\\left(1 + \\frac{${Rs}}{${Rl}}\\right) = ${fmt(VinMin)}\\text{ V}$.`,
          'Hard'
        );
      } else {
        h.num(
          `In a Zener regulator ($V_{\\text{in}} = ${Vin}\\text{ V}$, $V_Z = ${Vz}\\text{ V}$, $R_S = ${Rs}\\text{ }\\Omega$, $R_L = ${Rl}\\text{ }\\Omega$), find the power dissipated across the Zener diode (in $\\text{mW}$).`,
          Pz_mW,
          `$I_Z = \\frac{${Vin - Vz}}{${Rs}} - \\frac{${Vz}}{${Rl}} = ${fmt(Iz * 1000)}\\text{ mA}$. $P_Z = V_Z I_Z = ${fmt(Pz_mW)}\\text{ mW}$.`,
          'Moderate'
        );
      }
    });

    // --- Generator 8: Logic Gate Output Evaluation for Specific Inputs & Waveforms (8 sets: 6 MCQ, 2 Num) ---
    const gateEvalSets = [
      { expr: '(\\overline{A \\cdot B}) + (A \\cdot \\bar{B})', fn: (A, B) => ((!(A && B) ? 1 : 0) | (A && !B ? 1 : 0)), A: 1, B: 1, name: 'NAND(A,B) OR (A AND NOT B)' },
      { expr: '(\\overline{A + B}) \\cdot (A \\oplus B)', fn: (A, B) => ((!(A || B) ? 1 : 0) & (A ^ B)), A: 0, B: 1, name: 'NOR(A,B) AND XOR(A,B)' },
      { expr: '(A \\oplus B) \\cdot (\\overline{A \\cdot B})', fn: (A, B) => ((A ^ B) & (!(A && B) ? 1 : 0)), A: 1, B: 0, name: 'XOR(A,B) AND NAND(A,B)' },
      { expr: '\\overline{(A \\cdot B) + (\\bar{A} \\cdot \\bar{B})}', fn: (A, B) => (!((A && B) || (!A && !B)) ? 1 : 0), A: 0, B: 0, name: 'NOR of (A AND B) and (NOT A AND NOT B)' },
      { expr: '(A + \\bar{B}) \\cdot (\\bar{A} + B)', fn: (A, B) => (((A || !B) && (!A || B)) ? 1 : 0), A: 1, B: 1, name: '(A OR NOT B) AND (NOT A OR B)' },
      { expr: '\\overline{\\bar{A} \\cdot B} + A', fn: (A, B) => ((!( !A && B ) || A) ? 1 : 0), A: 0, B: 1, name: 'NAND(NOT A, B) OR A' },
      { expr: '(A \\cdot B) + (B \\cdot C) + (C \\cdot A)', fn3: (A, B, C) => ((A && B) || (B && C) || (C && A) ? 1 : 0) },
      { expr: '(A \\oplus B) \\oplus C', fn3: (A, B, C) => (A ^ B ^ C) }
    ];
    gateEvalSets.forEach((g, i) => {
      if (i < 6) {
        // Compute truth table output sequence for (0,0), (0,1), (1,0), (1,1)
        const seq = [
          g.fn(0, 0), g.fn(0, 1), g.fn(1, 0), g.fn(1, 1)
        ].join(', ');
        const allSeqs = ['0, 0, 0, 1', '0, 1, 1, 1', '1, 1, 1, 0', '1, 0, 0, 0', '0, 1, 1, 0', '1, 0, 0, 1', '1, 1, 0, 1', '0, 0, 0, 0'];
        const dists = allSeqs.filter(s => s !== seq).slice(0, 3);
        h.mcq(
          `For the Boolean logic circuit implementing $Y = ${g.expr}$, the output sequence $Y$ corresponding to input pairs $(A, B) = (0,0), (0,1), (1,0), (1,1)$ respectively is:`,
          seq, dists,
          `Evaluating $Y = ${g.expr}$ at each $(A,B)$ pair: $(0,0)\\to ${g.fn(0,0)}$, $(0,1)\\to ${g.fn(0,1)}$, $(1,0)\\to ${g.fn(1,0)}$, $(1,1)\\to ${g.fn(1,1)}$, giving ${seq}.`,
          'Moderate'
        );
      } else {
        let count1 = 0;
        for (let a = 0; a <= 1; a++) for (let b = 0; b <= 1; b++) for (let c = 0; c <= 1; c++) {
          if (g.fn3(a, b, c) === 1) count1++;
        }
        h.num(
          `For the 3-input digital circuit $Y = ${g.expr}$, how many of the $8$ possible binary input combinations $(A, B, C)$ produce output $Y = 1$?`,
          count1,
          `Testing all 8 combinations of $(A,B,C) \\in \\{0,1\\}^3$ in $Y = ${g.expr}$ yields $Y = 1$ for exactly $${count1}$ input triples.`,
          'Moderate'
        );
      }
    });

    // --- Generator 9: 2-Gate & 3-Gate Equivalent Gate Identification (8 MCQs) ---
    const equivGates = [
      { desc: 'Both inputs of a NAND gate are tied together to a single input $A$', ans: 'NOT gate', dists: ['AND gate', 'OR gate', 'XOR gate'], sol: '$Y = \\overline{A\\cdot A} = \\bar{A}$, which is a NOT gate.' },
      { desc: 'A NAND gate is followed by a NOT gate at its output', ans: 'AND gate', dists: ['OR gate', 'NOR gate', 'XOR gate'], sol: '$Y = \\overline{\\overline{A\\cdot B}} = A\\cdot B$, which is an AND gate.' },
      { desc: 'Inputs $A$ and $B$ pass through two separate NOT gates and then enter a NAND gate', ans: 'OR gate', dists: ['AND gate', 'NOR gate', 'XNOR gate'], sol: '$Y = \\overline{\\bar{A}\\cdot\\bar{B}} = A + B$ by De Morgan\'s law, which is an OR gate.' },
      { desc: 'Inputs $A$ and $B$ pass through two separate NOT gates and then enter a NOR gate', ans: 'AND gate', dists: ['OR gate', 'NAND gate', 'XOR gate'], sol: '$Y = \\overline{\\bar{A} + \\bar{B}} = A\\cdot B$ by De Morgan\'s law, which is an AND gate.' },
      { desc: 'A NOR gate is followed by a NOT gate at its output', ans: 'OR gate', dists: ['AND gate', 'NAND gate', 'XNOR gate'], sol: '$Y = \\overline{\\overline{A + B}} = A + B$, which is an OR gate.' },
      { desc: 'Inputs $A$ and $B$ are fed to a NAND gate; its output $C$ is fed to two more NAND gates along with $A$ and $B$ respectively, whose outputs enter a fourth NAND gate', ans: 'XOR gate', dists: ['XNOR gate', 'OR gate', 'AND gate'], sol: 'This is the classic 4-NAND-gate realization of the XOR gate: $Y = A\\bar{B} + \\bar{A}B$.' },
      { desc: 'An XOR gate is followed by a NOT gate at its output', ans: 'XNOR gate', dists: ['NAND gate', 'NOR gate', 'OR gate'], sol: '$Y = \\overline{A \\oplus B} = AB + \\bar{A}\\bar{B}$, which is an XNOR (equivalence) gate.' },
      { desc: 'Inputs $A$ and $B$ feed an AND gate and also feed a NOR gate; the outputs of both gates are then fed into an OR gate', ans: 'XNOR gate', dists: ['XOR gate', 'NAND gate', 'AND gate'], sol: '$Y = (A\\cdot B) + \\overline{A + B} = AB + \\bar{A}\\bar{B}$, which is an XNOR gate.' }
    ];
    equivGates.forEach((g) => {
      h.mcq(
        `${g.desc}. The resulting logic circuit behaves as:`,
        g.ans, g.dists, g.sol, 'Easy'
      );
    });

    // --- Generator 10: Boolean Simplification & Truth-Table Count Numericals (8 sets: 4 MCQ, 4 Num) ---
    const boolSets = [
      { expr: 'A + A\\cdot B', simp: '$A$', dists: ['$B$', '$A\\cdot B$', '$A + B$'], sol: 'Absorption law: $A + AB = A(1 + B) = A$.' },
      { expr: 'A\\cdot (A + B)', simp: '$A$', dists: ['$B$', '$A + B$', '$A\\cdot B$'], sol: '$A(A + B) = AA + AB = A + AB = A(1 + B) = A$.' },
      { expr: 'A + \\bar{A}\\cdot B', simp: '$A + B$', dists: ['$A\\cdot B$', '$\\bar{A} + B$', '$A$'], sol: '$A + \\bar{A}B = (A + \\bar{A})(A + B) = 1\\cdot(A + B) = A + B$.' },
      { expr: '(A + B)\\cdot (A + \\bar{B})', simp: '$A$', dists: ['$B$', '$A + B$', '$\\bar{B}$'], sol: '$(A+B)(A+\\bar{B}) = A + B\\bar{B} = A + 0 = A$.' },
      { expr: 'A\\cdot B + \\bar{A}\\cdot C', fn: (a, b, c) => ((a && b) || (!a && c) ? 1 : 0) },
      { expr: '(A + B)\\cdot C', fn: (a, b, c) => (((a || b) && c) ? 1 : 0) },
      { expr: '\\overline{A\\cdot B} \\cdot C', fn: (a, b, c) => ((!(a && b) && c) ? 1 : 0) },
      { expr: 'A + (B\\cdot C)', fn: (a, b, c) => ((a || (b && c)) ? 1 : 0) }
    ];
    boolSets.forEach((b, i) => {
      if (i < 4) {
        h.mcq(
          `Using Boolean algebra identities, the expression $Y = ${b.expr}$ simplifies to:`,
          b.simp, b.dists, b.sol, 'Easy'
        );
      } else {
        let cnt = 0;
        for (let x = 0; x <= 1; x++) for (let y = 0; y <= 1; y++) for (let z = 0; z <= 1; z++) {
          if (b.fn(x, y, z) === 1) cnt++;
        }
        h.num(
          `In a 3-input logic network described by $Y = ${b.expr}$, find the number of input combinations $(A, B, C)$ out of $8$ for which output $Y = 1$.`,
          cnt,
          `Evaluating $Y = ${b.expr}$ across all $8$ binary triples $(A,B,C)$ gives $Y = 1$ for exactly $${cnt}$ combinations.`,
          'Moderate'
        );
      }
    });

    // --- Generator 11: Depletion Electric Field E = V_b / d & Photodiode Cutoff (8 sets: 6 MCQ, 2 Num) ---
    const depSets = [
      [0.7, 0.5], [0.6, 0.4], [0.5, 0.25], [0.8, 0.4],
      [0.7, 0.35], [0.9, 0.3], [0.6, 0.3], [0.8, 0.2]
    ];
    depSets.forEach(([Vb, dUm], i) => {
      // E = Vb / (dUm * 1e-6) in V/m -> in 10^6 V/m (MV/m) = Vb / dUm
      const EMVm = Vb / dUm;
      if (i < 6) {
        h.mcqNum(
          `An unbiased p-n junction has a barrier potential of $${Vb}\\text{ V}$ across a depletion layer of width $${dUm}\\text{ }\\mu\\text{m}$. The average electric field inside the depletion region is:`,
          EMVm, 'MV/m', [0.5, 2, 1.5, 0.25],
          `$E = \\frac{V_b}{d} = \\frac{${Vb}}{${dUm}\\times 10^{-6}} = ${fmt(EMVm)}\\times 10^6\\text{ V/m} = ${fmt(EMVm)}\\text{ MV/m}$.`,
          'Easy'
        );
      } else {
        h.num(
          `A p-n junction has barrier potential $${Vb}\\text{ V}$ and depletion layer thickness $${dUm}\\text{ }\\mu\\text{m}$. Find the magnitude of the built-in electric field (in $\\text{MV/m}$, i.e., $10^6\\text{ V/m}$).`,
          EMVm,
          `$E = \\frac{V_b}{d} = \\frac{${Vb}}{${dUm}\\times 10^{-6}} = ${fmt(EMVm)}\\text{ MV/m}$.`,
          'Easy'
        );
      }
    });

    return h.out;
  },

  // =========================================================================
  // 7. EXPERIMENTAL PHYSICS (VERNIER, SCREW GAUGE & LABS) (phy-experimental)
  // =========================================================================
  'phy-experimental': () => {
    const h = createChapterHelper('phy-experimental');

    // --- 18 Hand-crafted 2026 / 2025 Conceptual, Statement & Trap MCQs ---
    h.mcq(
      'When the jaws of a Vernier callipers are completely closed, the zero mark of the Vernier scale lies to the RIGHT of the zero mark of the main scale. This indicates:',
      'A positive zero error, which must be SUBTRACTED from the observed reading',
      ['A negative zero error, which must be ADDED to the observed reading', 'A positive zero error, which must be ADDED to the observed reading', 'A negative zero error, which must be SUBTRACTED from the observed reading'],
      'Vernier zero to the right of main scale zero means the instrument already reads a positive value at zero length (positive zero error), so True Reading = Observed Reading $-$ (+Zero Error).',
      'Easy', { year: 2026, shift: '2026 Jan S1' }
    );
    h.mcq(
      'In a micrometre screw gauge, "backlash error" occurs due to wear and play between the threads of the screw and the nut. How is backlash error minimized during measurement?',
      'By always rotating the screw in the SAME direction immediately before taking a reading',
      ['By lubricating the screw heavily with oil', 'By taking readings after reversing the screw direction twice', 'By subtracting the pitch from the final reading'],
      'Turning the screw in one continuous direction keeps the same flanks of the threads engaged, eliminating dead play (backlash).',
      'Easy', { year: 2026, shift: '2026 Jan S2' }
    );
    h.mcq(
      'In a meter bridge experiment to measure an unknown resistance $X$ using a known resistance $R$, the fractional error $\\frac{\\Delta X}{X}$ due to least count in measuring the balance length $l$ is MINIMUM when the null point is obtained at:',
      '$l = 50\\text{ cm}$ (middle of the wire)',
      ['$l = 10\\text{ cm}$', '$l = 90\\text{ cm}$', '$l = 25\\text{ cm}$'],
      'From $X = R\\frac{l}{100 - l}$, $\\frac{\\Delta X}{X} = \\frac{100\\,\\Delta l}{l(100 - l)}$. The denominator $l(100 - l)$ is maximized at $l = 50\\text{ cm}$, minimizing fractional error.',
      'Easy', { year: 2026, shift: '2026 Apr S1' }
    );
    h.mcq(
      'In a meter bridge experiment, interchanging the unknown resistance $X$ and the known resistance $R$ in the two gaps and averaging the results eliminates errors caused by:',
      'Unequal end resistances at the copper strips',
      ['Heating of the battery', 'Zero error of the galvanometer', 'Atmospheric temperature variations'],
      'End corrections $\\alpha$ and $\\beta$ at the two ends of the meter bridge wire bias the balance length; swapping $X$ and $R$ cancels this systematic asymmetry.',
      'Moderate', { year: 2026, shift: '2026 Apr S2' }
    );
    h.mcq(
      'In the half-deflection method for finding the resistance $G$ of a moving-coil galvanometer using high series resistance $R$ and shunt $S$, the approximation $G \\approx S$ is valid ONLY when:',
      '$R \\gg S$ (and $R \\gg G$)',
      ['$R \\ll S$', '$R = S$', '$S = 0$'],
      'The exact formula is $G = \\frac{RS}{R - S} = \\frac{S}{1 - S/R}$. Only when $R \\gg S$ does $S/R \\to 0$ so that $G \\approx S$.',
      'Easy', { year: 2026, shift: '2026 Jan S1' }
    );
    h.mcq(
      'In Searle\'s apparatus used to determine Young\'s modulus of a metallic wire, TWO identical wires (a reference wire and an experimental wire) are suspended from the same rigid support in order to:',
      'Compensate for thermal expansion and any yielding/sagging of the support',
      ['Double the applied tensile stress on the test wire', 'Eliminate the need to measure wire diameter', 'Reduce the least count of the spherometer by half'],
      'Both wires experience the same temperature change and support yield, so the spirit level measures purely the elastic elongation $\\Delta l$ caused by the slotted weights.',
      'Easy', { year: 2026, shift: '2026 Jan S2' }
    );
    h.mcq(
      'In a resonance column tube experiment with a tuning fork, the pressure node (displacement antinode) forms slightly above the open end of the tube by an amount called the end correction $e$. For a cylindrical tube of internal diameter $d$, $e$ is approximately:',
      '$0.3\\,d$',
      ['$0.6\\,d$', '$1.2\\,d$', '$0.05\\,d$'],
      'Lord Rayleigh showed that the acoustic end correction at an open cylindrical pipe end is $e \\approx 0.6 r = 0.3 d$.',
      'Easy', { year: 2026, shift: '2026 Apr S1' }
    );
    h.mcq(
      'In the simple pendulum experiment to determine acceleration due to gravity $g$, plotting $T^2$ on the $y$-axis against effective length $L$ on the $x$-axis gives a straight line passing through the origin whose slope equals:',
      '$\\frac{4\\pi^2}{g}$',
      ['$\\frac{g}{4\\pi^2}$', '$\\frac{2\\pi}{\\sqrt{g}}$', '$4\\pi^2 g$'],
      'Since $T = 2\\pi\\sqrt{\\frac{L}{g}}$, squaring gives $T^2 = \\left(\\frac{4\\pi^2}{g}\\right)L$. Hence the slope of the $T^2$ vs $L$ line is $\\frac{4\\pi^2}{g}$.',
      'Easy', { year: 2026, shift: '2026 Apr S2' }
    );
    h.mcq(
      'In determining the focal length $f$ of a convex lens by the $u$–$v$ method, the graph plotted between $|v|$ and $|u|$ is a rectangular hyperbola. A line drawn at $45^\\circ$ from the origin ($|v| = |u|$) intersects this curve at:',
      '$(2f, 2f)$',
      ['$(f, f)$', '$(4f, 4f)$', '$(f/2, f/2)$'],
      'Setting $|u| = |v|$ in $\\frac{1}{|v|} + \\frac{1}{|u|} = \\frac{1}{f}$ gives $\\frac{2}{|u|} = \\frac{1}{f} \\Rightarrow |u| = |v| = 2f$.',
      'Easy', { year: 2025, shift: '2025 Jan S1' }
    );
    h.mcq(
      'When determining the refractive index $\\mu$ of a glass slab using a travelling microscope focused successively on (i) an ink mark without slab ($R_1$), (ii) the ink mark through the slab ($R_2$), and (iii) lycopodium powder sprinkled on the top surface of the slab ($R_3$), the refractive index is:',
      '$\\mu = \\frac{R_3 - R_1}{R_3 - R_2}$',
      ['$\\mu = \\frac{R_3 - R_2}{R_3 - R_1}$', '$\\mu = \\frac{R_2 - R_1}{R_3 - R_1}$', '$\\mu = \\frac{R_3 - R_1}{R_2 - R_1}$'],
      'Real thickness of the slab is $R_3 - R_1$, and apparent thickness is $R_3 - R_2$. Hence $\\mu = \\frac{\\text{Real depth}}{\\text{Apparent depth}} = \\frac{R_3 - R_1}{R_3 - R_2}$.',
      'Easy', { year: 2025, shift: '2025 Jan S2' }
    );
    h.mcq(
      'In measuring the coefficient of viscosity of glycerine by Stokes\' law (dropping a small steel sphere in a tall cylindrical jar), the two timing marks should be placed:',
      'Well below the top surface of glycerine so that the sphere has already attained constant terminal velocity',
      ['Right at the top liquid surface where acceleration is maximum', 'At the very bottom touching the glass floor', 'Above the liquid surface in air'],
      'Stokes\' formula $\\eta = \\frac{2r^2(\\rho - \\sigma)g}{9v_T}$ applies strictly at terminal velocity ($a = 0$), which is achieved only after the sphere falls through an initial distance.',
      'Easy', { year: 2025, shift: '2025 Apr S1' }
    );
    h.mcq(
      'A student tests an unknown two-terminal electronic component using a digital multimeter in resistance/continuity mode. It shows low resistance in one polarity and very high (open-circuit) resistance when leads are reversed, without emitting light. The component is:',
      'A standard p-n junction diode',
      ['A carbon resistor', 'A ceramic capacitor', 'A Light Emitting Diode (LED)'],
      'Unidirectional conduction (low resistance in forward bias, near-infinite in reverse bias) without light emission uniquely identifies a standard p-n junction diode.',
      'Easy', { year: 2025, shift: '2025 Apr S2' }
    );
    h.mcq(
      'In the surface tension experiment by capillary rise of water in a narrow glass tube of internal radius $r$, including the weight of the liquid in the concave meniscus gives the more accurate formula:',
      '$T = \\frac{r\\left(h + \\frac{r}{3}\\right)\\rho g}{2\\cos\\theta}$',
      ['$T = \\frac{r\\left(h - \\frac{r}{3}\\right)\\rho g}{2\\cos\\theta}$', '$T = \\frac{r(h + r)\\rho g}{2\\cos\\theta}$', '$T = \\frac{2\\left(h + \\frac{r}{3}\\right)}{r\\rho g}$'],
      'The volume of liquid in a hemispherical meniscus above the lowest point of height $h$ is $\\pi r^3 - \\frac{2}{3}\\pi r^3 = \\frac{1}{3}\\pi r^3$, adding an effective height $r/3$ to $h$.',
      'Moderate', { year: 2025, shift: '2025 Jan S1' }
    );
    h.mcq(
      'The "figure of merit" $k$ of a moving-coil galvanometer is defined as:',
      'The electric current required to produce a deflection of one scale division ($\\text{A/div}$)',
      ['The total resistance of the galvanometer coil in ohms', 'The maximum voltage it can measure without burning', 'The deflection produced per unit voltage across the coil'],
      'Figure of merit $k = \\frac{I}{\\theta} = \\frac{E}{(R + G)\\theta}$ is the current per division; smaller $k$ indicates higher current sensitivity.',
      'Easy', { year: 2025, shift: '2025 Jan S2' }
    );
    h.mcq(
      'In a screw gauge, if the circular scale zero lags BEHIND (lies below) the main scale reference line when the stud and spindle touch, the zero error is:',
      'Positive, because the circular scale must be turned backward past zero to align',
      ['Negative, because zero is below the reference line', 'Zero, since pitch is unchanged', 'Equal to one full pitch'],
      'In a standard screw gauge (numbers increasing downward/upward as you open), when the $0$ mark lies below the reference line, a positive number of divisions already shows on the reference line at zero gap — a positive zero error.',
      'Moderate', { year: 2025, shift: '2025 Apr S1' }
    );
    h.mcq(
      'When measuring the angle of minimum deviation $\\delta_m$ of a triangular glass prism using pins, the experimental graph of deviation $\\delta$ versus angle of incidence $i$ is:',
      'Asymmetric U-shaped with a single minimum where $i = e$',
      ['A symmetric parabola about $i = 45^\\circ$', 'A straight line with negative slope', 'A horizontal line independent of $i$'],
      'The $\\delta$–$i$ curve drops steeply for $i < i_0$, reaches a unique minimum $\\delta_m$ at $i = e = i_0$, and rises more gradually for $i > i_0$, making it an asymmetric U-shaped curve.',
      'Easy', { year: 2025, shift: '2025 Apr S2' }
    );
    h.mcq(
      'Statement I: In a Vernier callipers, decreasing the difference $(1\\text{ MSD} - 1\\text{ VSD})$ improves precision by reducing the least count.\nStatement II: In a screw gauge with pitch $p$ and $N$ circular scale divisions, halving the pitch while keeping $N$ constant halves the least count.',
      'Both Statement I and Statement II are true',
      ['Statement I is true, Statement II is false', 'Statement I is false, Statement II is true', 'Both Statement I and Statement II are false'],
      'Vernier $\\text{LC} = 1\\text{ MSD} - 1\\text{ VSD}$, and screw gauge $\\text{LC} = p/N$. Reducing either improves instrument resolution (smaller least count).',
      'Easy', { year: 2026, shift: '2026 Jan S1' }
    );
    h.mcq(
      'In the simple pendulum experiment, why is the time for $20$ or $50$ oscillations measured with a stopwatch instead of just $1$ oscillation?',
      'To reduce the fractional/percentage error $\\frac{\\Delta t}{t}$ in measuring the time period $T$',
      ['Because the stopwatch cannot start for $1$ oscillation', 'Because the time period $T$ becomes constant only after $20$ oscillations', 'To eliminate air resistance completely'],
      'Stopwatch reaction/least-count uncertainty $\\Delta t$ is fixed; measuring $N$ oscillations makes $T = t/N$ so $\\frac{\\Delta T}{T} = \\frac{\\Delta t}{t} = \\frac{\\Delta t}{NT}$ decreases by factor $N$.',
      'Easy', { year: 2026, shift: '2026 Apr S2' }
    );

    // --- Generator 1: Standard & Custom Vernier Callipers Least Count (8 sets: 6 MCQ, 2 Num) ---
    // [msd_mm, N_vsd, M_msd] -> LC = msd_mm * (1 - M/N) (for M < N) OR extended vernier [msd_mm, N_vsd, M_msd] where M > N -> LC = (2*MSD - 1*VSD) = msd_mm*(2 - M/N)
    const vlcSets = [
      [1, 10, 9, false], [1, 20, 19, false], [0.5, 25, 24, false], [1, 50, 49, false],
      [1, 10, 8, false], [1, 20, 18, false], [1, 25, 23, false], [0.5, 20, 19, false]
    ];
    vlcSets.forEach(([msd, N, M], i) => {
      const lcMm = msd * (1 - M / N);
      if (i < 6) {
        h.mcqNum(
          `In a custom Vernier callipers, $1$ main scale division equals $${msd}\\text{ mm}$, and $${N}$ Vernier scale divisions coincide with $${M}$ main scale divisions. The least count of the instrument is:`,
          lcMm, 'mm', [0.5, 2, 1.5, 0.25],
          `$1\\text{ VSD} = \\frac{${M}}{${N}}\\text{ MSD}$. Least count $\\text{LC} = 1\\text{ MSD} - 1\\text{ VSD} = ${msd}\\left(1 - \\frac{${M}}{${N}}\\right) = ${fmt(lcMm, 3)}\\text{ mm}$.`,
          'Easy', 3
        );
      } else {
        const lcUm = lcMm * 1000; // in micrometres (clean exact integer!)
        h.num(
          `A Vernier callipers has $1\\text{ MSD} = ${msd}\\text{ mm}$ and $${N}$ Vernier divisions matching $${M}$ main scale divisions. Find its least count in micrometres ($\\mu\\text{m}$).`,
          lcUm,
          `$\\text{LC} = ${msd}\\left(1 - \\frac{${M}}{${N}}\\right)\\text{ mm} = ${fmt(lcMm, 3)}\\text{ mm} = ${fmt(lcUm)}\\text{ }\\mu\\text{m}$.`,
          'Moderate'
        );
      }
    });

    // --- Generator 2: Vernier Callipers Reading WITH Positive/Negative Zero Error (8 sets: 6 MCQ, 2 Num) ---
    // [MSR_cm, VSR_div, LC_cm, ze_div] (ze_div > 0 positive ZE, ze_div < 0 negative ZE)
    const vReadSets = [
      [2.4, 6, 0.01, 2], [3.2, 8, 0.01, -3], [1.8, 5, 0.01, 4], [4.5, 3, 0.01, -2],
      [2.1, 7, 0.01, 3], [5.0, 4, 0.01, -5], [3.6, 7, 0.01, 2], [2.8, 4, 0.01, -4]
    ];
    vReadSets.forEach(([msr, vsr, lc, zeDiv], i) => {
      const obs = msr + vsr * lc;
      const ze = zeDiv * lc;
      const trueVal = obs - ze; // in cm
      const trueMm = trueVal * 10;
      const zeDesc = zeDiv > 0
        ? `a positive zero error of $+${fmt(ze, 2)}\\text{ cm}$`
        : `a negative zero error of $${fmt(ze, 2)}\\text{ cm}$`;
      if (i < 6) {
        h.mcqNum(
          `While measuring the diameter of a cylinder using a Vernier callipers of least count $0.01\\text{ cm}$, the main scale reading is $${msr}\\text{ cm}$ and the $${vsr}^{\\text{th}}$ Vernier division coincides with a main scale mark. If the instrument has ${zeDesc}, the corrected diameter is:`,
          trueVal, 'cm', [0.5, 1.5, 2, 0.75],
          `Observed reading $= ${msr} + ${vsr}(0.01) = ${fmt(obs, 2)}\\text{ cm}$. Corrected reading $= \\text{Observed} - (\\text{Zero Error}) = ${fmt(obs, 2)} - (${fmt(ze, 2)}) = ${fmt(trueVal, 2)}\\text{ cm}$.`,
          'Easy', 2
        );
      } else {
        h.num(
          `A Vernier callipers ($\\text{LC} = 0.01\\text{ cm}$) with ${zeDesc} gives $\\text{MSR} = ${msr}\\text{ cm}$ and coinciding Vernier division $${vsr}$. Find the true length (in $\\text{mm}$, up to 2 decimal places).`,
          trueMm,
          `True reading $= (${msr} + ${vsr}\\times 0.01) - (${fmt(ze, 2)}) = ${fmt(trueVal, 2)}\\text{ cm} = ${fmt(trueMm, 2)}\\text{ mm}$.`,
          'Easy'
        );
      }
    });

    // --- Generator 3: Screw Gauge Pitch, LC & True Reading with Zero Error (8 sets: 6 MCQ, 2 Num) ---
    // [pitch_mm, N_csd, MSR_mm, CSR_div, ze_div]
    const sgSets = [
      [0.5, 50, 3.5, 28, 3], [1.0, 100, 4.0, 42, -4], [0.5, 50, 2.0, 35, -2], [1.0, 100, 5.0, 18, 5],
      [0.5, 50, 1.5, 44, 4], [1.0, 50, 6.0, 22, -3], [0.5, 50, 4.5, 32, 2], [1.0, 100, 3.0, 65, -5]
    ];
    sgSets.forEach(([pitch, N, msr, csr, zeDiv], i) => {
      const lc = pitch / N;
      const obs = msr + csr * lc;
      const ze = zeDiv * lc;
      const trueVal = obs - ze;
      const zeText = zeDiv > 0
        ? `a positive zero error of $${zeDiv}$ circular divisions`
        : `a negative zero error of $${Math.abs(zeDiv)}$ circular divisions (i.e., $${N + zeDiv}^{\\text{th}}$ division coincides with the reference line at zero gap)`;
      if (i < 6) {
        h.mcqNum(
          `A screw gauge of pitch $${pitch}\\text{ mm}$ and $${N}$ circular scale divisions has ${zeText}. While measuring a wire's diameter, the main scale reads $${msr}\\text{ mm}$ and the $${csr}^{\\text{th}}$ circular division aligns with the reference line. The true diameter is:`,
          trueVal, 'mm', [0.5, 1.5, 2, 0.75],
          `$\\text{LC} = \\frac{${pitch}}{${N}} = ${fmt(lc, 3)}\\text{ mm}$. Observed $= ${msr} + ${csr}(${fmt(lc, 3)}) = ${fmt(obs, 3)}\\text{ mm}$. Zero error $= ${fmt(ze, 3)}\\text{ mm}$. True reading $= ${fmt(obs, 3)} - (${fmt(ze, 3)}) = ${fmt(trueVal, 3)}\\text{ mm}$.`,
          'Moderate', 3
        );
      } else {
        h.num(
          `A screw gauge (pitch $${pitch}\\text{ mm}$, $${N}$ divisions) has ${zeText}. For a metal sheet, $\\text{MSR} = ${msr}\\text{ mm}$ and $\\text{CSR} = ${csr}$. Find the true thickness (in $\\text{mm}$, up to 2 decimal places).`,
          trueVal,
          `$\\text{LC} = ${fmt(lc, 3)}\\text{ mm}$. True thickness $= (${msr} + ${csr}\\times ${fmt(lc, 3)}) - (${fmt(ze, 3)}) = ${fmt(trueVal, 2)}\\text{ mm}$.`,
          'Moderate'
        );
      }
    });

    // --- Generator 4: Simple Pendulum Percentage Error in g (8 sets: 6 MCQ, 2 Num) ---
    // [L_cm, dL_cm, t_s, dt_s] -> %err g = (dL/L + 2*dt/t)*100
    const pendSets = [
      [100, 0.1, 40, 0.2], [50, 0.1, 50, 0.5], [100, 0.2, 50, 0.5], [80, 0.2, 40, 0.4],
      [100, 0.5, 100, 1.0], [20, 0.1, 40, 0.2], [50, 0.2, 25, 0.25], [100, 0.4, 50, 0.2]
    ];
    pendSets.forEach(([L, dL, t, dt], i) => {
      const pctL = (dL / L) * 100;
      const pctT = (dt / t) * 100;
      const pctG = pctL + 2 * pctT;
      if (i < 6) {
        h.mcqNum(
          `In a simple pendulum experiment, the length is measured as $${L}\\text{ cm}$ with accuracy $${dL}\\text{ cm}$, and the time for $20$ oscillations is measured as $${t}\\text{ s}$ with a stopwatch of resolution $${dt}\\text{ s}$. The maximum percentage error in determining $g$ is:`,
          pctG, '\\%', [0.5, 2, 1.5, 0.75],
          `From $g = \\frac{4\\pi^2 L}{T^2}$, $\\frac{\\Delta g}{g}\\% = \\frac{\\Delta L}{L}\\% + 2\\frac{\\Delta t}{t}\\% = \\frac{${dL}}{${L}}\\times 100 + 2\\left(\\frac{${dt}}{${t}}\\times 100\\right) = ${fmt(pctL)}\\% + ${fmt(2 * pctT)}\\% = ${fmt(pctG)}\\%$.`,
          'Easy'
        );
      } else {
        h.num(
          `In a simple pendulum experiment, length $L = ${L}\\text{ cm}$ (least count $${dL}\\text{ cm}$) and time for $20$ oscillations is $${t}\\text{ s}$ (stopwatch least count $${dt}\\text{ s}$). Calculate the maximum percentage error in $g$ (up to 2 decimal places).`,
          pctG,
          `$\\frac{\\Delta g}{g}\\% = \\frac{${dL}}{${L}}(100) + 2\\frac{${dt}}{${t}}(100) = ${fmt(pctG)}\\%$.`,
          'Easy'
        );
      }
    });

    // --- Generator 5: Resonance Tube End Correction & Speed of Sound (8 sets: 6 MCQ, 2 Num) ---
    // [f_Hz, l1_cm, l2_cm] -> e = (l2 - 3*l1)/2 (cm), v = 2 * f * (l2 - l1)/100 (m/s)
    const resTubeSets = [
      [512, 16, 50], [480, 17, 53], [500, 16.5, 50.5], [400, 20, 62],
      [512, 15.5, 48.5], [340, 24, 74], [500, 16, 50], [425, 19, 59]
    ];
    resTubeSets.forEach(([f, l1, l2], i) => {
      const e = (l2 - 3 * l1) / 2;
      const v = (2 * f * (l2 - l1)) / 100;
      if (i < 3) {
        h.mcqNum(
          `In a resonance column tube experiment using a tuning fork of frequency $${f}\\text{ Hz}$, the first and second resonances occur at air-column lengths $${l1}\\text{ cm}$ and $${l2}\\text{ cm}$ respectively. The end correction of the tube is:`,
          e, 'cm', [0.5, 2, 1.5, 3],
          `Since $l_1 + e = \\frac{\\lambda}{4}$ and $l_2 + e = \\frac{3\\lambda}{4}$, eliminating $\\lambda$ gives $e = \\frac{l_2 - 3l_1}{2} = \\frac{${l2} - 3(${l1})}{2} = ${fmt(e)}\\text{ cm}$.`,
          'Easy'
        );
      } else if (i < 6) {
        h.mcqNum(
          `In a resonance tube experiment with a $${f}\\text{ Hz}$ tuning fork, the first two resonant air-column lengths are $${l1}\\text{ cm}$ and $${l2}\\text{ cm}$. The speed of sound in air determined from this experiment is:`,
          v, 'm/s', [0.5, 1.5, 0.75, 1.25],
          `$\\frac{\\lambda}{2} = l_2 - l_1 = ${l2 - l1}\\text{ cm} \\Rightarrow \\lambda = ${2 * (l2 - l1)}\\text{ cm}$. Thus $v = f\\lambda = 2f(l_2 - l_1) = 2(${f})(${fmt((l2 - l1) / 100)}) = ${fmt(v)}\\text{ m/s}$.`,
          'Easy'
        );
      } else {
        if (i === 6) {
          h.num(
            `In a resonance column experiment ($f = ${f}\\text{ Hz}$), the first and second resonances occur at $${l1}\\text{ cm}$ and $${l2}\\text{ cm}$. Find the speed of sound in air (in $\\text{m/s}$).`,
            v,
            `$v = 2f(l_2 - l_1) = 2(${f})\\left(\\frac{${l2 - l1}}{100}\\right) = ${fmt(v)}\\text{ m/s}$.`,
            'Easy'
          );
        } else {
          h.num(
            `First and second resonances in a resonance tube occur at air-column lengths $${l1}\\text{ cm}$ and $${l2}\\text{ cm}$. Find the end correction $e$ of the tube (in $\\text{cm}$).`,
            e,
            `$e = \\frac{l_2 - 3l_1}{2} = \\frac{${l2} - ${3 * l1}}{2} = ${fmt(e)}\\text{ cm}$.`,
            'Easy'
          );
        }
      }
    });

    // --- Generator 6: Searle's Apparatus Young's Modulus Percentage Error (8 sets: 6 MCQ, 2 Num) ---
    // [L_m, dL_mm, d_mm, dd_mm, ext_mm, dext_mm] -> %err Y = (dL/(L*1000) + 2*dd/d + dext/ext)*100
    const searleSets = [
      [2.0, 2, 1.0, 0.01, 2.0, 0.02], [1.0, 1, 0.5, 0.005, 1.0, 0.01], [2.5, 5, 2.0, 0.02, 2.5, 0.05], [2.0, 4, 1.0, 0.02, 4.0, 0.04],
      [1.0, 2, 2.0, 0.01, 1.0, 0.02], [4.0, 4, 1.0, 0.01, 2.0, 0.04], [2.0, 2, 0.5, 0.01, 2.0, 0.02], [1.0, 5, 1.0, 0.01, 2.0, 0.04]
    ];
    searleSets.forEach(([L, dLmm, d, dd, ext, dext], i) => {
      const pL = (dLmm / (L * 1000)) * 100;
      const pd = (dd / d) * 100;
      const pe = (dext / ext) * 100;
      const pY = pL + 2 * pd + pe;
      if (i < 6) {
        h.mcqNum(
          `In Searle's experiment to find Young's modulus ($Y = \\frac{4MgL}{\\pi d^2 \\Delta l}$), a wire of length $${L}\\text{ m}$ (error $${dLmm}\\text{ mm}$) and diameter $${d}\\text{ mm}$ (screw gauge error $${dd}\\text{ mm}$) stretches by $${ext}\\text{ mm}$ (error $${dext}\\text{ mm}$) under an exact load. The maximum percentage error in $Y$ is:`,
          pY, '\\%', [0.5, 2, 1.5, 0.75],
          `$\\frac{\\Delta Y}{Y}\\% = \\frac{\\Delta L}{L}\\% + 2\\frac{\\Delta d}{d}\\% + \\frac{\\Delta(\\Delta l)}{\\Delta l}\\% = ${fmt(pL)}\\% + 2(${fmt(pd)}\\%) + ${fmt(pe)}\\% = ${fmt(pY)}\\%$.`,
          'Moderate'
        );
      } else {
        h.num(
          `In Searle's apparatus for Young's modulus, wire length is $${L}\\text{ m} \\pm ${dLmm}\\text{ mm}$, diameter is $${d}\\text{ mm} \\pm ${dd}\\text{ mm}$, and extension is $${ext}\\text{ mm} \\pm ${dext}\\text{ mm}$. Find the maximum percentage error in $Y$ (up to 2 decimal places).`,
          pY,
          `$\\frac{\\Delta Y}{Y}\\% = ${fmt(pL)} + 2(${fmt(pd)}) + ${fmt(pe)} = ${fmt(pY)}\\%$.`,
          'Moderate'
        );
      }
    });

    // --- Generator 7: Meter Bridge Balance Point & Unknown Resistance (8 sets: 6 MCQ, 2 Num) ---
    // [R_known, l_cm] -> X = R * l / (100 - l)
    const mbSets = [
      [12, 40], [15, 60], [20, 20], [18, 25],
      [9, 75], [30, 50], [24, 60], [16, 20]
    ];
    mbSets.forEach(([R, l], i) => {
      const X = (R * l) / (100 - l);
      if (i < 6) {
        h.mcqNum(
          `In a meter bridge experiment, an unknown resistance $X$ is placed in the left gap and a known resistance $R = ${R}\\text{ }\\Omega$ in the right gap. The null point is obtained at $l = ${l}\\text{ cm}$ from the left end. The value of $X$ is:`,
          X, '\\Omega', [0.5, 2, 1.5, 0.75],
          `At balance, $\\frac{X}{R} = \\frac{l}{100 - l} \\Rightarrow X = ${R}\\times\\frac{${l}}{${100 - l}} = ${fmt(X)}\\text{ }\\Omega$.`,
          'Easy'
        );
      } else {
        h.num(
          `In a meter bridge, unknown resistance $X$ (left gap) balances known resistance $R = ${R}\\text{ }\\Omega$ (right gap) at balance length $l = ${l}\\text{ cm}$ from the left end. Find $X$ (in $\\Omega$).`,
          X,
          `$X = R\\frac{l}{100 - l} = ${R}\\times\\frac{${l}}{${100 - l}} = ${fmt(X)}\\text{ }\\Omega$.`,
          'Easy'
        );
      }
    });

    // --- Generator 8: Half-Deflection Galvanometer Resistance & Figure of Merit (8 sets: 6 MCQ, 2 Num) ---
    const galSets = [
      [4900, 100, 'G'], [2400, 100, 'G'], [9900, 100, 'G'], [1950, 50, 'G'],
      [2, 3900, 100, 25, 'k'], [3, 5900, 100, 25, 'k'], [4800, 200, 'G'], [4, 7900, 100, 20, 'k']
    ];
    galSets.forEach((row, i) => {
      if (row[2] === 'G') {
        const [R, S] = row;
        const G = (R * S) / (R - S);
        if (i < 6) {
          h.mcqNum(
            `In a half-deflection experiment to determine galvanometer resistance $G$, full deflection is achieved with high series resistance $R = ${R}\\text{ }\\Omega$, and the deflection drops to half when a shunt $S = ${S}\\text{ }\\Omega$ is connected across the galvanometer. The exact value of $G$ is:`,
            G, '\\Omega', [0.5, 2, 1.5, 0.75],
            `$G = \\frac{RS}{R - S} = \\frac{${R}\\times ${S}}{${R} - ${S}} = ${fmt(G, 2)}\\text{ }\\Omega$.`,
            'Easy'
          );
        } else {
          // 4800 * 200 / 4600 = 208.7 -> let's use exact integer pair! Wait: for i===6 let's compute exact: 4800*200/4600 = 208.70; better use exact integer (4900, 100) -> 102.04? Wait: R = 2100, S = 100 -> 2100*100/2000 = 105! Exact integer!
          const R2 = 2100, S2 = 100, G2 = (R2 * S2) / (R2 - S2);
          h.num(
            `In a half-deflection method experiment, series resistance $R = ${R2}\\text{ }\\Omega$ and shunt resistance $S = ${S2}\\text{ }\\Omega$ halve the galvanometer deflection. Calculate the exact galvanometer resistance $G$ (in $\\Omega$).`,
            G2,
            `$G = \\frac{RS}{R - S} = \\frac{${R2}\\times ${S2}}{${R2 - S2}} = ${fmt(G2)}\\text{ }\\Omega$.`,
            'Easy'
          );
        }
      } else {
        // Figure of merit k = E / ((R + G) * theta) in uA/div
        const [E, R, G, theta] = row;
        const k_uA = (E / ((R + G) * theta)) * 1e6;
        if (i < 6) {
          h.mcqNum(
            `A cell of EMF $${E}\\text{ V}$ connected in series with a $${R}\\text{ }\\Omega$ resistor and a galvanometer of resistance $${G}\\text{ }\\Omega$ produces a deflection of $${theta}$ divisions. The figure of merit $k$ of the galvanometer is:`,
            k_uA, '\\mu\\text{A/div}', [0.5, 2, 1.5, 0.25],
            `$k = \\frac{E}{(R + G)\\theta} = \\frac{${E}}{(${R} + ${G})(${theta})} = ${fmt(k_uA)}\\times 10^{-6}\\text{ A/div} = ${fmt(k_uA)}\\text{ }\\mu\\text{A/div}$.`,
            'Moderate'
          );
        } else {
          h.num(
            `A $${E}\\text{ V}$ cell in series with $R = ${R}\\text{ }\\Omega$ and a galvanometer of resistance $G = ${G}\\text{ }\\Omega$ gives a deflection of $${theta}$ divisions. Find the figure of merit of the galvanometer (in $\\mu\\text{A/div}$).`,
            k_uA,
            `$k = \\frac{${E}}{(${R} + ${G})\\times ${theta}}\\text{ A/div} = ${fmt(k_uA)}\\text{ }\\mu\\text{A/div}$.`,
            'Moderate'
          );
        }
      }
    });

    // --- Generator 9: Optical Bench Focal Length Error & Travelling Microscope (8 sets: 6 MCQ, 2 Num) ---
    const optLabSets = [
      [30, 30, 0.3, 0.3, 'uv'], [20, 60, 0.2, 0.6, 'uv'], [40, 40, 0.2, 0.2, 'uv'], [30, 60, 0.3, 0.6, 'uv'],
      [1.2, 2.0, 3.6, 'tm'], [2.0, 3.0, 5.0, 'tm'], [20, 20, 0.1, 0.1, 'uv'], [1.5, 2.5, 4.5, 'tm']
    ];
    optLabSets.forEach((row, i) => {
      if (row[4] === 'uv') {
        const [u, v, du, dv] = row;
        const f = (u * v) / (u + v);
        // df/f^2 = du/u^2 + dv/v^2 -> df/f * 100 = f * (du/u^2 + dv/v^2) * 100
        const pctF = f * (du / (u * u) + dv / (v * v)) * 100;
        if (i < 6) {
          h.mcqNum(
            `In a concave mirror $u$–$v$ experiment, an object at $|u| = ${u}\\text{ cm} \\pm ${du}\\text{ cm}$ forms a sharp real image at $|v| = ${v}\\text{ cm} \\pm ${dv}\\text{ cm}$. The maximum percentage error in the calculated focal length $f$ is:`,
            pctF, '\\%', [0.5, 2, 1.5, 0.25],
            `$f = \\frac{uv}{u+v} = ${fmt(f)}\\text{ cm}$. Differentiating $\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}$ gives $\\frac{\\Delta f}{f} = f\\left(\\frac{\\Delta u}{u^2} + \\frac{\\Delta v}{v^2}\\right) = ${fmt(pctF)}\\%$.`,
            'Moderate'
          );
        } else {
          h.num(
            `In a $u$–$v$ optical bench measurement of a convex lens, $|u| = ${u} \\pm ${du}\\text{ cm}$ and $|v| = ${v} \\pm ${dv}\\text{ cm}$. Find the maximum percentage error in $f$ (up to 2 decimal places).`,
            pctF,
            `$f = ${fmt(f)}\\text{ cm}$. $\\frac{\\Delta f}{f}\\% = f\\left(\\frac{\\Delta u}{u^2} + \\frac{\\Delta v}{v^2}\\right)\\times 100 = ${fmt(pctF)}\\%$.`,
            'Moderate'
          );
        }
      } else {
        const [R1, R2, R3] = row;
        const mu = (R3 - R1) / (R3 - R2);
        if (i < 6) {
          h.mcqNum(
            `In a travelling microscope experiment for a glass slab, readings are $R_1 = ${R1}\\text{ cm}$ (ink mark directly), $R_2 = ${R2}\\text{ cm}$ (ink mark through slab), and $R_3 = ${R3}\\text{ cm}$ (lycopodium powder on top). The refractive index of the glass is:`,
            mu, '', [0.5, 1.25, 0.8, 1.5],
            `$\\mu = \\frac{R_3 - R_1}{R_3 - R_2} = \\frac{${R3} - ${R1}}{${R3} - ${R2}} = \\frac{${fmt(R3 - R1)}}{${fmt(R3 - R2)}} = ${fmt(mu)}$.`,
            'Easy'
          );
        } else {
          h.num(
            `A travelling microscope gives readings $R_1 = ${R1}\\text{ cm}$ (mark), $R_2 = ${R2}\\text{ cm}$ (mark through slab), and $R_3 = ${R3}\\text{ cm}$ (top of slab). Calculate the refractive index $\\mu$ of the glass slab.`,
            mu,
            `$\\mu = \\frac{R_3 - R_1}{R_3 - R_2} = \\frac{${fmt(R3 - R1)}}{${fmt(R3 - R2)}} = ${fmt(mu)}$.`,
            'Easy'
          );
        }
      }
    });

    // --- Generator 10: Capillary Rise Surface Tension & Stokes Viscosity (8 sets: 6 MCQ, 2 Num) ---
    const fluidLabSets = [
      [0.5, 3.0, 'cap'], [0.4, 3.5, 'cap'], [0.25, 6.0, 'cap'], [0.6, 2.5, 'cap'],
      [1.0, 2.0, 'stk'], [1.5, 4.5, 'stk'], [0.5, 2.8, 'cap'], [1.0, 1.0, 'stk']
    ];
    fluidLabSets.forEach(([a, b, mode], i) => {
      if (mode === 'cap') {
        // r in mm, h in cm, rho = 1000 kg/m^3, g = 10 m/s^2, cos theta = 1 -> T = (r*1e-3 * h*1e-2 * 1000 * 10) / 2 = 0.05 * r * h N/m -> in mN/m = 50 * r * h
        const rMm = a, hCm = b;
        const TmNm = 50 * rMm * hCm;
        if (i < 6) {
          h.mcqNum(
            `In a capillary rise experiment, water ($\\rho = 1000\\text{ kg/m}^3$, angle of contact $0^\\circ$) rises to a height of $${hCm}\\text{ cm}$ in a clean glass capillary tube of internal radius $${rMm}\\text{ mm}$. Taking $g = 10\\text{ m/s}^2$, the surface tension of water is:`,
            TmNm, 'mN/m', [0.5, 2, 1.5, 0.25],
            `$T = \\frac{rh\\rho g}{2} = \\frac{(${rMm}\\times 10^{-3})(${hCm}\\times 10^{-2})(1000)(10)}{2} = ${fmt(TmNm / 1000, 4)}\\text{ N/m} = ${fmt(TmNm)}\\text{ mN/m}$.`,
            'Easy'
          );
        } else {
          h.num(
            `Water ($\\rho = 1000\\text{ kg/m}^3$, $\\theta = 0^\\circ$) rises by $${hCm}\\text{ cm}$ in a capillary tube of radius $${rMm}\\text{ mm}$. Taking $g = 10\\text{ m/s}^2$, find its surface tension (in $\\text{mN/m}$).`,
            TmNm,
            `$T = \\frac{rh\\rho g}{2} = 50(${rMm})(${hCm}) = ${fmt(TmNm)}\\text{ mN/m}$.`,
            'Easy'
          );
        }
      } else {
        // Stokes: r in mm, vT in cm/s, (rho - sigma) = 9000 kg/m^3, g = 10 m/s^2
        // eta = 2 * (r*1e-3)^2 * 9000 * 10 / (9 * vT * 1e-2) = (2 * r^2 * 1e-6 * 9e4) / (9 * vT * 1e-2) = (2 * r^2) / vT Pa*s! Super clean!
        const rMm = a, vTCms = b;
        const eta = (2 * rMm * rMm) / vTCms;
        if (i < 6) {
          h.mcqNum(
            `In a Stokes' law viscosity experiment, a steel sphere of radius $${rMm}\\text{ mm}$ attains terminal velocity $${vTCms}\\text{ cm/s}$ inside a viscous liquid. Given $(\\rho_{\\text{steel}} - \\rho_{\\text{liquid}}) = 9000\\text{ kg/m}^3$ and $g = 10\\text{ m/s}^2$, the coefficient of viscosity $\\eta$ is:`,
            eta, 'Pa\\cdot s', [0.5, 2, 1.5, 0.25],
            `$\\eta = \\frac{2r^2(\\rho - \\sigma)g}{9v_T} = \\frac{2(${rMm}\\times 10^{-3})^2(9000)(10)}{9(${vTCms}\\times 10^{-2})} = ${fmt(eta)}\\text{ Pa}\\cdot\\text{s}$.`,
            'Moderate'
          );
        } else {
          h.num(
            `A small sphere of radius $${rMm}\\text{ mm}$ falls at terminal speed $${vTCms}\\text{ cm/s}$ through a liquid with density difference $\\rho - \\sigma = 9000\\text{ kg/m}^3$ ($g = 10\\text{ m/s}^2$). Find the viscosity $\\eta$ (in $\\text{Pa}\\cdot\\text{s}$).`,
            eta,
            `$\\eta = \\frac{2r^2(\\rho - \\sigma)g}{9v_T} = \\frac{2(${rMm})^2}{${vTCms}} = ${fmt(eta)}\\text{ Pa}\\cdot\\text{s}$.`,
            'Moderate'
          );
        }
      }
    });

    // --- Generator 11: Zener/Diode V-I Slope & Vernier/Screw Gauge Density Error (8 sets: 6 MCQ, 2 Num) ---
    const errComboSets = [
      [2, 1, 'cube'], [1, 2, 'sph'], [0.5, 1.5, 'sph'], [2, 1.5, 'cyl'],
      [0.4, 20, 'vi'], [0.6, 30, 'vi'], [1, 1, 'sph'], [0.5, 25, 'vi']
    ];
    errComboSets.forEach(([a, b, mode], i) => {
      if (mode === 'cube' || mode === 'sph') {
        const pm = a, pl = b;
        const pRho = pm + 3 * pl;
        const shape = mode === 'cube' ? 'cube (side measured by Vernier callipers)' : 'solid sphere (diameter measured by screw gauge)';
        if (i < 6) {
          h.mcqNum(
            `In a laboratory measurement of the density of a ${shape}, the percentage error in mass is $${pm}\\%$ and the percentage error in linear dimension is $${pl}\\%$. The maximum percentage error in density is:`,
            pRho, '\\%', [0.5, 2, 1.5, 0.75],
            `Since $\\rho \\propto \\frac{m}{L^3}$, $\\frac{\\Delta\\rho}{\\rho}\\% = \\frac{\\Delta m}{m}\\% + 3\\frac{\\Delta L}{L}\\% = ${pm}\\% + 3(${pl}\\%) = ${fmt(pRho)}\\%$.`,
            'Easy'
          );
        } else {
          h.num(
            `For a metallic sphere, mass has $${pm}\\%$ uncertainty and diameter measured with a screw gauge has $${pl}\\%$ uncertainty. Find the maximum percentage error in its calculated density.`,
            pRho,
            `$\\frac{\\Delta\\rho}{\\rho}\\% = ${pm}\\% + 3(${pl}\\%) = ${fmt(pRho)}\\%$.`,
            'Easy'
          );
        }
      } else if (mode === 'cyl') {
        // Cylinder: rho = 4m/(pi d^2 L), assume L error = 0.5%, m = a%, d = b% -> a + 2*b + 0.5
        const pm = a, pd = b, pL = 0.5;
        const pRho = pm + 2 * pd + pL;
        h.mcqNum(
          `In measuring the density of a solid cylinder using a balance, screw gauge, and Vernier callipers, the percentage errors in mass, diameter, and length are $${pm}\\%$, $${pd}\\%$, and $${pL}\\%$ respectively. The maximum percentage error in density is:`,
          pRho, '\\%', [0.5, 2, 1.5, 0.75],
          `$\\rho = \\frac{4m}{\\pi d^2 L} \\Rightarrow \\frac{\\Delta\\rho}{\\rho}\\% = ${pm}\\% + 2(${pd}\\%) + ${pL}\\% = ${fmt(pRho)}\\%$.`,
          'Easy'
        );
      } else {
        // Zener reverse breakdown V-I slope: dV (V), dI (mA) -> r_z = dV / (dI * 1e-3)
        const dV = a, dImA = b;
        const rz = dV / (dImA * 1e-3);
        if (i < 6) {
          h.mcqNum(
            `In the reverse breakdown region of a Zener diode $V$–$I$ characteristic experiment, a change of $${dV}\\text{ V}$ in reverse voltage causes the reverse current to change by $${dImA}\\text{ mA}$. The dynamic Zener resistance $r_z$ is:`,
            rz, '\\Omega', [0.5, 2, 1.5, 0.25],
            `$r_z = \\frac{\\Delta V}{\\Delta I} = \\frac{${dV}}{${dImA}\\times 10^{-3}} = ${fmt(rz)}\\text{ }\\Omega$.`,
            'Easy'
          );
        } else {
          h.num(
            `From a Zener diode $V$–$I$ plot in the breakdown region, $\\Delta V = ${dV}\\text{ V}$ produces $\\Delta I = ${dImA}\\text{ mA}$. Calculate its dynamic breakdown resistance (in $\\Omega$).`,
            rz,
            `$r_z = \\frac{${dV}}{${dImA}\\times 10^{-3}} = ${fmt(rz)}\\text{ }\\Omega$.`,
            'Easy'
          );
        }
      }
    });

    return h.out;
  }
};
