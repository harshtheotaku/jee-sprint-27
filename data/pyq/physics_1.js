import { buildMcq, buildNum, numericOptions, shiftForIndex, fmt } from './helpers.js';

function makeChapterHelper(chapterId) {
  let idx = 0;
  const out = [];
  const nextShift = (override) => {
    const s = override || shiftForIndex(idx);
    idx += 1;
    return s;
  };
  const mcq = (q) => {
    const s = nextShift(q.year ? { year: q.year, shift: q.shift } : null);
    out.push(buildMcq({
      id: `${chapterId}-q${idx}`,
      chapterId,
      subject: 'physics',
      year: s.year,
      shift: s.shift,
      diff: q.diff || 'Moderate',
      question: q.question,
      correct: q.correct,
      distractors: q.distractors,
      solution: q.solution
    }));
  };
  const num = (q) => {
    const s = nextShift(q.year ? { year: q.year, shift: q.shift } : null);
    out.push(buildNum({
      id: `${chapterId}-q${idx}`,
      chapterId,
      subject: 'physics',
      year: s.year,
      shift: s.shift,
      diff: q.diff || 'Moderate',
      question: q.question,
      answer: q.answer,
      solution: q.solution
    }));
  };
  return { out, mcq, num };
}

export const CHAPTER_PYQ_BUILDERS = {
  // =========================================================================
  // 1. UNITS, DIMENSIONS & ERRORS (phy-units)
  // =========================================================================
  'phy-units': () => {
    const { out, mcq, num } = makeChapterHelper('phy-units');

    // --- 20 Hand-crafted 2026/2025 Conceptual, Statement & Trap MCQs ---
    const conceptual = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'Statement I: A dimensionless physical quantity may still have a unit. Statement II: A unitless physical quantity must always be dimensionless.',
        correct: 'Both Statement I and Statement II are true',
        distractors: [
          'Statement I is true but Statement II is false',
          'Statement I is false but Statement II is true',
          'Both Statement I and Statement II are false'
        ],
        solution: 'Plane angle (radian) and solid angle (steradian) have units but are dimensionless ($[M^0L^0T^0]$). Conversely, any quantity with no unit (e.g., refractive index, relative density, strain) is purely a ratio of identical quantities and hence always dimensionless.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
        question: 'Which of the following pairs of physical quantities does NOT have the same dimensional formula?',
        correct: 'Impulse and Surface Tension',
        distractors: [
          'Work and Torque',
          'Angular Momentum and Planck\'s Constant',
          'Young\'s Modulus and Energy Density'
        ],
        solution: 'Impulse $= F\\Delta t \\Rightarrow [MLT^{-1}]$, whereas Surface Tension $= F/L \\Rightarrow [MT^{-2}]$. Work & Torque share $[ML^2T^{-2}]$, Angular Momentum & Planck\'s constant share $[ML^2T^{-1}]$, and Young\'s Modulus & Energy Density share $[ML^{-1}T^{-2}]$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
        question: 'The quantity $\\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}$ has the same dimensions as which of the following ratios?',
        correct: '$\\frac{E}{B}$ (Electric field to Magnetic field)',
        distractors: [
          '$\\frac{B}{E}$ (Magnetic field to Electric field)',
          '$\\sqrt{\\frac{\\mu_0}{\\varepsilon_0}}$ (Impedance of free space)',
          '$\\frac{L}{R}$ (Inductive time constant)'
        ],
        solution: 'Speed of light in vacuum is $c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = \\frac{E}{B}$, both having dimensions of velocity $[LT^{-1}]$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'In a Vernier calliper, if the zero of the Vernier scale lies to the LEFT of the zero of the main scale when the jaws are closed, the zero error is:',
        correct: 'Negative, and its magnitude must be added to the observed reading',
        distractors: [
          'Positive, and its magnitude must be subtracted from the observed reading',
          'Negative, and its magnitude must be subtracted from the observed reading',
          'Positive, and its magnitude must be added to the observed reading'
        ],
        solution: 'When the Vernier zero lies left of the main scale zero, the instrument shows a negative zero error ($e < 0$). True reading $= \\text{Observed reading} - e = \\text{Observed reading} + |e|$.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Hard',
        question: 'The dimensional formula of $\\frac{e^2}{2\\varepsilon_0 h c}$ (where $e$ is electronic charge, $\\varepsilon_0$ is permittivity of free space, $h$ is Planck\'s constant, and $c$ is speed of light) is:',
        correct: '$[M^0 L^0 T^0 A^0]$',
        distractors: [
          '$[M^0 L^1 T^{-1} A^0]$',
          '$[M^1 L^2 T^{-2} A^{-2}]$',
          '$[M^{-1} L^{-2} T^2 A^2]$'
        ],
        solution: 'The fine-structure constant $\\alpha = \\frac{e^2}{2\\varepsilon_0 h c} \\approx \\frac{1}{137}$ is a pure dimensionless constant: $[e^2/(\\varepsilon_0)] = [F\\cdot r^2] = [ML^3T^{-2}]$ and $[hc] = [ML^2T^{-1}][LT^{-1}] = [ML^3T^{-2}]$, so their ratio is $[M^0L^0T^0A^0]$.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
        question: 'Statement I: A dimensionally correct equation is always physically correct. Statement II: A physically correct equation must always be dimensionally consistent.',
        correct: 'Statement I is false but Statement II is true',
        distractors: [
          'Both Statement I and Statement II are true',
          'Statement I is true but Statement II is false',
          'Both Statement I and Statement II are false'
        ],
        solution: 'An equation like $s = ut + 2at^2$ is dimensionally correct but physically wrong because dimensionless constants cannot be checked by dimensional analysis. However, every physically valid equation must satisfy dimensional homogeneity.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
        question: 'Which of the following combinations of $R$ (resistance), $L$ (inductance), and $C$ (capacitance) does NOT have the dimensions of time?',
        correct: '$\\frac{R}{L}$',
        distractors: [
          '$RC$',
          '$\\frac{L}{R}$',
          '$\\sqrt{LC}$'
        ],
        solution: 'Time constants in circuits are $\\tau_1 = RC$, $\\tau_2 = L/R$, and $1/\\omega_0 = \\sqrt{LC}$, all having dimension $[T]$. Therefore $R/L$ has dimension $[T^{-1}]$ (frequency).'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'In a screw gauge, pitch is the linear distance moved by the spindle in one complete rotation of the circular scale. If the number of circular scale divisions is doubled while keeping the pitch unchanged, the least count:',
        correct: 'Becomes half',
        distractors: [
          'Becomes double',
          'Remains unchanged',
          'Becomes one-fourth'
        ],
        solution: 'Least count of a screw gauge is $\\text{LC} = \\frac{\\text{Pitch}}{N}$. Doubling $N$ at constant pitch halves the least count.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'The dimensions of $\\frac{1}{2}\\varepsilon_0 E^2$ and $\\frac{B^2}{2\\mu_0}$ are identical to that of:',
        correct: 'Pressure',
        distractors: [
          'Force',
          'Surface energy per unit area',
          'Intensity of wave'
        ],
        solution: 'Both $\\frac{1}{2}\\varepsilon_0 E^2$ and $\\frac{B^2}{2\\mu_0}$ represent electromagnetic energy density ($\\text{Energy}/\\text{Volume} = [ML^2T^{-2}]/[L^3] = [ML^{-1}T^{-2}]$), which equals the dimensions of Pressure.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
        question: 'Which of the following measurements is the MOST precise?',
        correct: '$5.00\\text{ mm}$',
        distractors: [
          '$5.00\\text{ cm}$',
          '$5.00\\text{ m}$',
          '$5.00\\text{ km}$'
        ],
        solution: 'Precision is determined by the smallest least count (resolution). $5.00\\text{ mm}$ has a resolution of $0.01\\text{ mm} = 10^{-5}\\text{ m}$, which is finer than $0.01\\text{ cm}$, $0.01\\text{ m}$, or $0.01\\text{ km}$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Hard',
        question: 'Using the universal gravitational constant $G$, Planck\'s constant $h$, and speed of light $c$, the combination representing Planck length $l_P$ is:',
        correct: '$\\sqrt{\\frac{h G}{c^3}}$',
        distractors: [
          '$\\sqrt{\\frac{h G}{c^5}}$',
          '$\\sqrt{\\frac{h c}{G}}$',
          '$\\sqrt{\\frac{G c^3}{h}}$'
        ],
        solution: 'Let $[l_P] = [h]^a [G]^b [c]^d = [ML^2T^{-1}]^a [M^{-1}L^3T^{-2}]^b [LT^{-1}]^d$. Equating powers: $a-b=0$, $2a+3b+d=1$, $-a-2b-d=0$. Adding the last two gives $a+b=1 \\Rightarrow a=b=1/2$, and $d = -3/2$. Thus $l_P = \\sqrt{hG/c^3}$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'The dimensional formula of magnetic permeability $\\mu_0$ multiplied by permittivity $\\varepsilon_0$ is:',
        correct: '$[M^0 L^{-2} T^2]$',
        distractors: [
          '$[M^0 L^2 T^{-2}]$',
          '$[M^0 L^{-1} T^1]$',
          '$[M^1 L^{-2} T^2 A^{-2}]$'
        ],
        solution: 'Since $c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}$, we have $\\mu_0\\varepsilon_0 = \\frac{1}{c^2} \\Rightarrow [\\mu_0\\varepsilon_0] = [L^{-2}T^2]$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'Random errors in a physical measurement can be minimized by:',
        correct: 'Taking a large number of observations and computing their arithmetic mean',
        distractors: [
          'Using a zero-error correction formula',
          'Recalibrating the instrument scale once',
          'Changing the observer only'
        ],
        solution: 'Random errors fluctuate unpredictably in sign and magnitude. Taking $N$ repeated readings reduces the random error in the mean by a factor of $1/\\sqrt{N}$ (or $1/N$ for worst-case estimate in school texts).'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
        question: 'The ratio of dimensions of thermal conductivity $K$ to electrical conductivity $\\sigma$ has the dimensional formula of:',
        correct: '$[M^2 L^4 T^{-6} A^{-2} K^{-1}]$',
        distractors: [
          '$[M^0 L^0 T^0 A^0 K^{-1}]$',
          '$[M^2 L^4 T^{-5} A^{-2} K^{-1}]$',
          '$[M^1 L^2 T^{-3} A^{-1} K^{-1}]$'
        ],
        solution: '$[K] = \\frac{[\\text{Power}]}{[L][\\Delta T]} = [MLT^{-3}K^{-1}]$. Electrical conductivity $[\\sigma] = [\\rho^{-1}] = [M^{-1}L^{-3}T^3A^2]$. Hence $[K/\\sigma] = [M^2 L^4 T^{-6} A^{-2} K^{-1}]$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'Which physical quantity has the same dimensional formula as $\\frac{1}{RC}$, where $R$ is resistance and $C$ is capacitance?',
        correct: 'Angular frequency $\\omega$',
        distractors: [
          'Electrical resistance $R$',
          'Self inductance $L$',
          'Magnetic flux $\\Phi$'
        ],
        solution: 'Since $RC$ is the capacitive time constant with dimension $[T]$, $\\frac{1}{RC}$ has dimension $[T^{-1}]$, identical to frequency and angular frequency $\\omega$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Hard',
        question: 'The dimensional formula of $\\sqrt{\\frac{\\mu_0}{\\varepsilon_0}}$ corresponds to which physical quantity?',
        correct: 'Electrical Resistance',
        distractors: [
          'Electrical Conductance',
          'Magnetic Field',
          'Inductance'
        ],
        solution: 'Characteristic impedance of free space $Z_0 = \\sqrt{\\frac{\\mu_0}{\\varepsilon_0}} \\approx 377\\text{ }\\Omega$, which has dimensions of resistance $[ML^2T^{-3}A^{-2}]$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'Which of the following is NOT a fundamental (base) quantity in the SI system?',
        correct: 'Electric Charge',
        distractors: [
          'Electric Current',
          'Luminous Intensity',
          'Amount of Substance'
        ],
        solution: 'The seven SI base quantities are length, mass, time, electric current (ampere), thermodynamic temperature (kelvin), amount of substance (mole), and luminous intensity (candela). Electric charge ($\\text{C} = \\text{A}\\cdot\\text{s}$) is a derived quantity.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
        question: 'The dimensional formula of Stefan-Boltzmann constant $\\sigma$ in $P = \\sigma A T^4$ is:',
        correct: '$[M^1 L^0 T^{-3} K^{-4}]$',
        distractors: [
          '$[M^1 L^2 T^{-3} K^{-4}]$',
          '$[M^1 L^{-2} T^{-3} K^{-4}]$',
          '$[M^1 L^0 T^{-2} K^{-4}]$'
        ],
        solution: 'From $\\sigma = \\frac{P}{A T^4}$, we get $[\\sigma] = \\frac{[ML^2T^{-3}]}{[L^2][K^4]} = [M^1 L^0 T^{-3} K^{-4}]$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
        question: 'If $x = a - b$, where $a = (10.0 \\pm 0.2)\\text{ cm}$ and $b = (6.0 \\pm 0.1)\\text{ cm}$, then the value of $x$ with its maximum absolute error is:',
        correct: '$(4.0 \\pm 0.3)\\text{ cm}$',
        distractors: [
          '$(4.0 \\pm 0.1)\\text{ cm}$',
          '$(4.0 \\pm 0.2)\\text{ cm}$',
          '$(16.0 \\pm 0.3)\\text{ cm}$'
        ],
        solution: 'For both addition and subtraction, absolute errors always add: $x = 10.0 - 6.0 = 4.0\\text{ cm}$ and $\\Delta x = \\Delta a + \\Delta b = 0.2 + 0.1 = 0.3\\text{ cm}$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'In a Vernier calliper, $1\\text{ MSD} = 1\\text{ mm}$ and $N$ divisions of the Vernier scale coincide with $(N-1)$ divisions of the main scale. Its least count is:',
        correct: '$\\frac{1}{N}\\text{ mm}$',
        distractors: [
          '$\\frac{1}{N-1}\\text{ mm}$',
          '$\\frac{N-1}{N}\\text{ mm}$',
          '$\\frac{1}{N+1}\\text{ mm}$'
        ],
        solution: '$N\\text{ VSD} = (N-1)\\text{ MSD} \\Rightarrow 1\\text{ VSD} = \\frac{N-1}{N}\\text{ MSD}$. Thus $\\text{LC} = 1\\text{ MSD} - 1\\text{ VSD} = \\frac{1}{N}\\text{ MSD} = \\frac{1}{N}\\text{ mm}$.'
      }
    ];
    conceptual.forEach(mcq);

    // --- Generator 1: Dimensional Formulas of Iconic Physical Constants & Quantities (12 MCQs) ---
    const dimQuantities = [
      { name: 'Universal Gravitational Constant $G$', formula: 'F = \\frac{Gm_1m_2}{r^2}', dim: '$[M^{-1} L^3 T^{-2}]$', d: ['$[M^1 L^3 T^{-2}]$', '$[M^{-1} L^2 T^{-2}]$', '$[M^{-1} L^3 T^{-1}]$'] },
      { name: 'Planck\'s Constant $h$', formula: 'E = h\\nu', dim: '$[M^1 L^2 T^{-1}]$', d: ['$[M^1 L^2 T^{-2}]$', '$[M^1 L^1 T^{-1}]$', '$[M^1 L^2 T^{-3}]$'] },
      { name: 'Permittivity of Free Space $\\varepsilon_0$', formula: 'F = \\frac{q_1 q_2}{4\\pi \\varepsilon_0 r^2}', dim: '$[M^{-1} L^{-3} T^4 A^2]$', d: ['$[M^1 L^3 T^{-4} A^{-2}]$', '$[M^{-1} L^{-2} T^4 A^2]$', '$[M^{-1} L^{-3} T^2 A^2]$'] },
      { name: 'Permeability of Free Space $\\mu_0$', formula: 'F/L = \\frac{\\mu_0 I_1 I_2}{2\\pi d}', dim: '$[M^1 L^1 T^{-2} A^{-2}]$', d: ['$[M^1 L^2 T^{-2} A^{-2}]$', '$[M^1 L^1 T^{-2} A^{-1}]$', '$[M^{-1} L^1 T^{-2} A^{-2}]$'] },
      { name: 'Coefficient of Viscosity $\\eta$', formula: 'F = 6\\pi \\eta r v', dim: '$[M^1 L^{-1} T^{-1}]$', d: ['$[M^1 L^{-1} T^{-2}]$', '$[M^1 L^1 T^{-1}]$', '$[M^1 L^{-2} T^{-1}]$'] },
      { name: 'Boltzmann Constant $k_B$', formula: 'E = \\frac{3}{2} k_B T', dim: '$[M^1 L^2 T^{-2} K^{-1}]$', d: ['$[M^1 L^2 T^{-3} K^{-1}]$', '$[M^1 L^1 T^{-2} K^{-1}]$', '$[M^1 L^2 T^{-2} K^{-2}]$'] },
      { name: 'Universal Gas Constant $R$', formula: 'PV = nRT', dim: '$[M^1 L^2 T^{-2} K^{-1} \\text{mol}^{-1}]$', d: ['$[M^1 L^2 T^{-2} K^{-1}]$', '$[M^1 L^3 T^{-2} K^{-1} \\text{mol}^{-1}]$', '$[M^1 L^2 T^{-3} K^{-1} \\text{mol}^{-1}]$'] },
      { name: 'Capacitance $C$', formula: 'C = \\frac{Q}{V} = \\frac{Q^2}{W}', dim: '$[M^{-1} L^{-2} T^4 A^2]$', d: ['$[M^{-1} L^{-2} T^3 A^2]$', '$[M^1 L^2 T^{-4} A^{-2}]$', '$[M^{-1} L^{-1} T^4 A^2]$'] },
      { name: 'Self-Inductance $L$', formula: 'U = \\frac{1}{2} L I^2', dim: '$[M^1 L^2 T^{-2} A^{-2}]$', d: ['$[M^1 L^2 T^{-3} A^{-2}]$', '$[M^1 L^2 T^{-2} A^{-1}]$', '$[M^1 L^1 T^{-2} A^{-2}]$'] },
      { name: 'Magnetic Field $B$', formula: 'F = I L B', dim: '$[M^1 L^0 T^{-2} A^{-1}]$', d: ['$[M^1 L^1 T^{-2} A^{-1}]$', '$[M^1 L^0 T^{-1} A^{-1}]$', '$[M^1 L^0 T^{-2} A^{-2}]$'] },
      { name: 'Magnetic Flux $\\Phi_B$', formula: '\\Phi_B = B A', dim: '$[M^1 L^2 T^{-2} A^{-1}]$', d: ['$[M^1 L^2 T^{-3} A^{-1}]$', '$[M^1 L^1 T^{-2} A^{-1}]$', '$[M^1 L^2 T^{-2} A^{-2}]$'] },
      { name: 'Electric Potential $V$', formula: 'V = \\frac{W}{Q}', dim: '$[M^1 L^2 T^{-3} A^{-1}]$', d: ['$[M^1 L^2 T^{-2} A^{-1}]$', '$[M^1 L^1 T^{-3} A^{-1}]$', '$[M^1 L^2 T^{-3} A^{-2}]$'] }
    ];
    dimQuantities.forEach((item) => {
      mcq({
        diff: 'Easy',
        question: `What is the dimensional formula of ${item.name}?`,
        correct: item.dim,
        distractors: item.d,
        solution: `Using the defining relation $${item.formula}$ and substituting base SI dimensions gives ${item.dim}.`
      });
    });

    // --- Generator 2: Percentage Error Propagation Z = A^a B^b / (C^c D^d) (10 Qs: 7 MCQ, 3 Num) ---
    const errPropCases = [
      { a: 2, b: 3, c: 1, d: 0.5, eA: 1, eB: 2, eC: 3, eD: 4, isNum: false },
      { a: 3, b: 2, c: 0.5, d: 1, eA: 1, eB: 1.5, eC: 4, eD: 2, isNum: false },
      { a: 2, b: 0.5, c: 3, d: 1, eA: 2, eB: 4, eC: 1, eD: 3, isNum: false },
      { a: 4, b: 1/3, c: 1, d: 1.5, eA: 1, eB: 3, eC: 2, eD: 2, isNum: false },
      { a: 2, b: 1, c: 2, d: 0.5, eA: 1.5, eB: 2, eC: 1, eD: 4, isNum: false },
      { a: 1, b: 2, c: 0.5, d: 3, eA: 3, eB: 2, eC: 6, eD: 1, isNum: false },
      { a: 3, b: 0.5, c: 2, d: 2, eA: 2, eB: 2, eC: 1.5, eD: 1, isNum: false },
      { a: 2, b: 3, c: 1, d: 1, eA: 2, eB: 1, eC: 3, eD: 4, isNum: true },
      { a: 3, b: 0.5, c: 1, d: 2, eA: 1, eB: 4, eC: 2, eD: 1.5, isNum: true },
      { a: 2, b: 2, c: 0.5, d: 3, eA: 1.5, eB: 2, eC: 4, eD: 1, isNum: true }
    ];
    const expStr = (p) => (p === 0.5 ? '1/2' : p === 1/3 ? '1/3' : p === 1.5 ? '3/2' : String(p));
    errPropCases.forEach((tc) => {
      const ans = tc.a * tc.eA + tc.b * tc.eB + tc.c * tc.eC + tc.d * tc.eD;
      const formula = `Z = \\frac{A^{${expStr(tc.a)}} B^{${expStr(tc.b)}}}{C^{${expStr(tc.c)}} D^{${expStr(tc.d)}}}`;
      const sol = `$\\frac{\\Delta Z}{Z}\\times 100\\% = ${expStr(tc.a)}(${tc.eA}\\%) + ${expStr(tc.b)}(${tc.eB}\\%) + ${expStr(tc.c)}(${tc.eC}\\%) + ${expStr(tc.d)}(${tc.eD}\\%) = ${fmt(ans)}\\%$.`;
      if (tc.isNum) {
        num({
          diff: 'Easy',
          question: `A physical quantity is given by $${formula}$. If the percentage errors in measuring $A, B, C,$ and $D$ are $${tc.eA}\\%, ${tc.eB}\\%, ${tc.eC}\\%,$ and $${tc.eD}\\%$ respectively, find the maximum percentage error in $Z$ (in $\\%$).`,
          answer: ans,
          solution: sol
        });
      } else {
        const opts = numericOptions(ans, '\\%', [0.75, 1.25, 0.5, 1.5]);
        mcq({
          diff: 'Easy',
          question: `A physical quantity is related to four observables as $${formula}$. The percentage errors in $A, B, C,$ and $D$ are $${tc.eA}\\%, ${tc.eB}\\%, ${tc.eC}\\%,$ and $${tc.eD}\\%$ respectively. The maximum percentage error in $Z$ is:`,
          correct: opts.correct,
          distractors: opts.distractors,
          solution: sol
        });
      }
    });

    // --- Generator 3: Applied Percentage Error in Lab Formulas (g, density, resistance, heat) (9 Qs: 6 MCQ, 3 Num) ---
    const labErrCases = [
      {
        desc: 'In a simple pendulum experiment, $T = 2\\pi\\sqrt{l/g}$. If the maximum percentage error in length $l$ is $2\\%$ and in time period $T$ is $1.5\\%$, find the maximum percentage error in $g$',
        ans: 2 + 2 * 1.5,
        sol: '$g = 4\\pi^2 l / T^2 \\Rightarrow \\frac{\\Delta g}{g} = \\frac{\\Delta l}{l} + 2\\frac{\\Delta T}{T} = 2\\% + 2(1.5\\%) = 5\\%$.',
        isNum: false
      },
      {
        desc: 'The percentage error in measuring the mass and radius of a solid sphere are $1.5\\%$ and $2\\%$ respectively. The maximum percentage error in its density is',
        ans: 1.5 + 3 * 2,
        sol: '$\\rho = \\frac{3m}{4\\pi r^3} \\Rightarrow \\frac{\\Delta \\rho}{\\rho} = \\frac{\\Delta m}{m} + 3\\frac{\\Delta r}{r} = 1.5\\% + 3(2\\%) = 7.5\\%$.',
        isNum: false
      },
      {
        desc: 'Heat dissipated in a resistor is $H = I^2 R t$. If errors in measuring $I, R,$ and $t$ are $2\\%, 1\\%,$ and $3\\%$ respectively, the maximum percentage error in $H$ is',
        ans: 2 * 2 + 1 + 3,
        sol: '$\\frac{\\Delta H}{H} = 2\\frac{\\Delta I}{I} + \\frac{\\Delta R}{R} + \\frac{\\Delta t}{t} = 2(2\\%) + 1\\% + 3\\% = 8\\%$.',
        isNum: false
      },
      {
        desc: 'The density of a cube is measured by measuring its mass and length of its side. If the maximum errors in mass and length are $3\\%$ and $2\\%$ respectively, the maximum percentage error in density is',
        ans: 3 + 3 * 2,
        sol: '$\\rho = m / L^3 \\Rightarrow \\frac{\\Delta\\rho}{\\rho} = \\frac{\\Delta m}{m} + 3\\frac{\\Delta L}{L} = 3\\% + 3(2\\%) = 9\\%$.',
        isNum: false
      },
      {
        desc: 'For a cylindrical wire, errors in measuring mass, radius, and length are $1\\%, 2\\%,$ and $1.5\\%$ respectively. Find the maximum percentage error in its density',
        ans: 1 + 2 * 2 + 1.5,
        sol: '$\\rho = \\frac{m}{\\pi r^2 l} \\Rightarrow \\frac{\\Delta\\rho}{\\rho} = 1\\% + 2(2\\%) + 1.5\\% = 6.5\\%$.',
        isNum: false
      },
      {
        desc: 'In an experiment to determine Young\'s modulus $Y = \\frac{4MgL}{\\pi d^2 \\Delta l}$, the errors in $M, L, d,$ and $\\Delta l$ are $1\\%, 1\\%, 1.5\\%,$ and $2\\%$ respectively (take $g$ exact). Find the maximum percentage error in $Y$',
        ans: 1 + 1 + 2 * 1.5 + 2,
        sol: '$\\frac{\\Delta Y}{Y} = \\frac{\\Delta M}{M} + \\frac{\\Delta L}{L} + 2\\frac{\\Delta d}{d} + \\frac{\\Delta(\\Delta l)}{\\Delta l} = 1 + 1 + 3 + 2 = 7\\%$.',
        isNum: false
      },
      {
        desc: 'If the error in measuring the radius of a sphere is $2.5\\%$, find the percentage error in computing its volume (in $\\%$)',
        ans: 7.5,
        sol: '$V = \\frac{4}{3}\\pi r^3 \\Rightarrow \\frac{\\Delta V}{V} = 3\\frac{\\Delta r}{r} = 3(2.5\\%) = 7.5\\%$.',
        isNum: true
      },
      {
        desc: 'A wire has resistance $R = V/I$ where $V = (100 \\pm 5)\\text{ V}$ and $I = (10 \\pm 0.2)\\text{ A}$. Find the total percentage error in $R$ (in $\\%$)',
        ans: 5 + 2,
        sol: '$\\frac{\\Delta V}{V} = \\frac{5}{100} = 5\\%$, $\\frac{\\Delta I}{I} = \\frac{0.2}{10} = 2\\%$. Hence $\\frac{\\Delta R}{R} = 5\\% + 2\\% = 7\\%$.',
        isNum: true
      },
      {
        desc: 'In measuring $g$ using a pendulum, length is measured with $1\\%$ error and time for $20$ oscillations with $2\\%$ error. Find the maximum percentage error in $g$ (in $\\%$)',
        ans: 1 + 2 * 2,
        sol: 'Relative error in $T = t/20$ equals relative error in $t$ ($2\\%$). Thus $\\frac{\\Delta g}{g} = \\frac{\\Delta l}{l} + 2\\frac{\\Delta T}{T} = 1\\% + 4\\% = 5\\%$.',
        isNum: true
      }
    ];
    labErrCases.forEach((tc) => {
      if (tc.isNum) {
        num({ diff: 'Easy', question: `${tc.desc}.`, answer: tc.ans, solution: tc.sol });
      } else {
        const opts = numericOptions(tc.ans, '\\%', [0.6, 1.4, 0.8, 1.2]);
        mcq({ diff: 'Easy', question: `${tc.desc}:`, correct: opts.correct, distractors: opts.distractors, solution: tc.sol });
      }
    });

    // --- Generator 4: Vernier Calliper Readings & Zero Error (9 Qs: 6 MCQ, 3 Num) ---
    const vernierCases = [
      { msd: 1, N: 10, msr: 24, vsd: 6, ze: 0, isNum: false },
      { msd: 1, N: 10, msr: 32, vsd: 4, ze: 0.2, isNum: false },
      { msd: 1, N: 10, msr: 18, vsd: 7, ze: -0.3, isNum: false },
      { msd: 1, N: 20, msr: 15, vsd: 12, ze: 0, isNum: false },
      { msd: 1, N: 20, msr: 41, vsd: 8, ze: 0.15, isNum: false },
      { msd: 0.5, N: 25, msr: 12.5, vsd: 15, ze: -0.1, isNum: false },
      { msd: 1, N: 10, msr: 27, vsd: 5, ze: 0.2, isNum: true },
      { msd: 1, N: 20, msr: 30, vsd: 14, ze: -0.1, isNum: true },
      { msd: 0.5, N: 10, msr: 16.5, vsd: 6, ze: 0.05, isNum: true }
    ];
    vernierCases.forEach((tc) => {
      const lc = tc.msd / tc.N;
      const obs = tc.msr + tc.vsd * lc;
      const trueVal = obs - tc.ze;
      const zeTxt = tc.ze === 0
        ? 'The instrument has no zero error.'
        : (tc.ze > 0 ? `The instrument has a positive zero error of $+${fmt(tc.ze, 2)}\\text{ mm}$.` : `The instrument has a negative zero error of $${fmt(tc.ze, 2)}\\text{ mm}$.`);
      const sol = `$\\text{LC} = \\frac{${tc.msd}}{${tc.N}} = ${fmt(lc, 3)}\\text{ mm}$. Observed reading $= ${tc.msr} + ${tc.vsd}\\times ${fmt(lc, 3)} = ${fmt(obs, 2)}\\text{ mm}$. True reading $= \\text{Observed} - (\\text{Zero error}) = ${fmt(obs, 2)} - (${fmt(tc.ze, 2)}) = ${fmt(trueVal, 2)}\\text{ mm}$.`;
      if (tc.isNum) {
        num({
          diff: 'Moderate',
          question: `In a Vernier calliper, $1\\text{ MSD} = ${tc.msd}\\text{ mm}$ and $${tc.N}$ Vernier divisions equal $${tc.N - 1}$ main scale divisions. While measuring a cylinder's diameter, the main scale reading is $${tc.msr}\\text{ mm}$ and the $${tc.vsd}$-th Vernier division coincides with a main scale mark. ${zeTxt} Find the corrected diameter (in $\\text{mm}$).`,
          answer: trueVal,
          solution: sol
        });
      } else {
        const d1 = tc.ze !== 0 ? obs + tc.ze : trueVal + lc;
        const d2 = trueVal + lc * 2;
        const d3 = trueVal - lc * 2;
        const d4 = trueVal + lc * 3;
        mcq({
          diff: 'Moderate',
          question: `A Vernier calliper has $1\\text{ MSD} = ${tc.msd}\\text{ mm}$ with $${tc.N}$ Vernier scale divisions coinciding with $${tc.N - 1}$ main scale divisions. A measurement gives MSR $= ${tc.msr}\\text{ mm}$ and VSD $= ${tc.vsd}$. ${zeTxt} The true reading is:`,
          correct: `$${fmt(trueVal, 2)}\\text{ mm}$`,
          distractors: [`$${fmt(d1, 2)}\\text{ mm}$`, `$${fmt(d2, 2)}\\text{ mm}$`, `$${fmt(d3, 2)}\\text{ mm}$`, `$${fmt(d4, 2)}\\text{ mm}$`],
          solution: sol
        });
      }
    });

    // --- Generator 5: Screw Gauge Pitch, LC & Readings (9 Qs: 6 MCQ, 3 Num) ---
    const screwCases = [
      { pitch: 1, N: 100, msr: 4, csd: 35, zeDiv: 0, isNum: false },
      { pitch: 0.5, N: 50, msr: 3.5, csd: 28, zeDiv: 4, isNum: false },
      { pitch: 0.5, N: 50, msr: 5.0, csd: 42, zeDiv: -3, isNum: false },
      { pitch: 1, N: 50, msr: 6, csd: 18, zeDiv: 2, isNum: false },
      { pitch: 0.5, N: 100, msr: 2.5, csd: 64, zeDiv: -4, isNum: false },
      { pitch: 1, N: 100, msr: 7, csd: 52, zeDiv: 5, isNum: false },
      { pitch: 0.5, N: 50, msr: 4.5, csd: 32, zeDiv: 2, isNum: true },
      { pitch: 1, N: 100, msr: 3, csd: 45, zeDiv: -5, isNum: true },
      { pitch: 1, N: 50, msr: 8, csd: 25, zeDiv: 0, isNum: true }
    ];
    screwCases.forEach((tc) => {
      const lc = tc.pitch / tc.N;
      const ze = tc.zeDiv * lc;
      const obs = tc.msr + tc.csd * lc;
      const trueVal = obs - ze;
      const zeTxt = tc.zeDiv === 0
        ? 'There is no zero error.'
        : (tc.zeDiv > 0 ? `When closed, the $${tc.zeDiv}$-th circular division coincides with the reference line (positive zero error).` : `When closed, the zero mark is $${-tc.zeDiv}$ divisions above the reference line (negative zero error).`);
      const sol = `$\\text{LC} = \\frac{${tc.pitch}}{${tc.N}} = ${fmt(lc, 3)}\\text{ mm}$. Zero error $= ${tc.zeDiv} \\times ${fmt(lc, 3)} = ${fmt(ze, 3)}\\text{ mm}$. Observed $= ${tc.msr} + ${tc.csd}\\times ${fmt(lc, 3)} = ${fmt(obs, 3)}\\text{ mm}$. True thickness $= ${fmt(obs, 3)} - (${fmt(ze, 3)}) = ${fmt(trueVal, 3)}\\text{ mm}$.`;
      if (tc.isNum) {
        num({
          diff: 'Moderate',
          question: `A screw gauge has pitch $${tc.pitch}\\text{ mm}$ and $${tc.N}$ divisions on its circular scale. ${zeTxt} While measuring a wire, the main scale reads $${tc.msr}\\text{ mm}$ and the $${tc.csd}$-th circular division aligns with the reference line. Find the true diameter (in $\\text{mm}$).`,
          answer: Number(fmt(trueVal, 2)),
          solution: sol
        });
      } else {
        const d1 = tc.zeDiv !== 0 ? obs + ze : trueVal + 0.05;
        const d2 = trueVal + 0.1;
        const d3 = trueVal - 0.1;
        const d4 = obs;
        const d5 = trueVal + 0.04;
        mcq({
          diff: 'Moderate',
          question: `A screw gauge of pitch $${tc.pitch}\\text{ mm}$ has $${tc.N}$ circular scale divisions. ${zeTxt} Measuring a metal sheet gives MSR $= ${tc.msr}\\text{ mm}$ and CSD $= ${tc.csd}$. What is the corrected thickness?`,
          correct: `$${fmt(trueVal, 3)}\\text{ mm}$`,
          distractors: [`$${fmt(d1, 3)}\\text{ mm}$`, `$${fmt(d2, 3)}\\text{ mm}$`, `$${fmt(d3, 3)}\\text{ mm}$`, `$${fmt(d4, 3)}\\text{ mm}$`, `$${fmt(d5, 3)}\\text{ mm}$`],
          solution: sol
        });
      }
    });

    // --- Generator 6: Dimensional Consistency in Equations (8 MCQs) ---
    const consistencyQs = [
      {
        q: 'The force $F$ acting on a particle is given by $F = a\\sqrt{x} + b t^2$, where $x$ is distance and $t$ is time. The dimensions of $a/b$ are:',
        c: '$[M^0 L^{-1/2} T^2]$',
        d: ['$[M^0 L^{1/2} T^{-2}]$', '$[M^0 L^{-1/2} T^{-2}]$', '$[M^1 L^{1/2} T^2]$'],
        s: '$[a] = [F]/[x^{1/2}] = [ML^{1/2}T^{-2}]$ and $[b] = [F]/[t^2] = [MLT^{-4}]$. Thus $[a/b] = [M^0 L^{-1/2} T^2]$.'
      },
      {
        q: 'In the van der Waals equation $\\left(P + \\frac{a}{V^2}\\right)(V - b) = RT$, the dimensional formula of $\\frac{a}{b}$ is identical to that of:',
        c: 'Energy (Work)',
        d: ['Pressure', 'Force', 'Momentum'],
        s: '$[a] = [P][V^2] = [ML^{-1}T^{-2}][L^6] = [ML^5T^{-2}]$ and $[b] = [V] = [L^3]$. Hence $[a/b] = [ML^2T^{-2}]$, which is Energy.'
      },
      {
        q: 'The velocity of a particle is given by $v = at + \\frac{b}{t + c}$, where $t$ is time. The dimensions of $a, b,$ and $c$ are respectively:',
        c: '$[LT^{-2}], [L], [T]$',
        d: ['$[LT^{-1}], [L], [T]$', '$[L], [LT], [T^2]$', '$[LT^{-2}], [LT], [T]$'],
        s: 'From dimensional homogeneity, $[c] = [t] = [T]$, $[a] = [v/t] = [LT^{-2}]$, and $[b] = [v][t] = [L]$.'
      },
      {
        q: 'In the wave equation $y = A \\sin(\\omega t - kx)$, the dimensions of $\\frac{\\omega}{k}$ are:',
        c: '$[M^0 L^1 T^{-1}]$',
        d: ['$[M^0 L^{-1} T^1]$', '$[M^0 L^0 T^0]$', '$[M^0 L^1 T^{-2}]$'],
        s: 'Since $\\omega t$ and $kx$ are dimensionless, $[\\omega] = [T^{-1}]$ and $[k] = [L^{-1}]$. Thus $[\\omega/k] = [LT^{-1}]$ (wave speed).'
      },
      {
        q: 'The pressure $P$ depends on distance $x$ as $P = \\frac{\\alpha}{\\beta} \\exp\\left(-\\frac{\\alpha x}{k_B \\theta}\\right)$, where $k_B$ is Boltzmann constant and $\\theta$ is temperature. The dimensions of $\\beta$ are:',
        c: '$[M^0 L^2 T^0]$',
        d: ['$[M^1 L^0 T^{-2}]$', '$[M^0 L^3 T^0]$', '$[M^1 L^2 T^{-2}]$'],
        s: 'Exponent is dimensionless $\\Rightarrow [\\alpha] = [k_B\\theta]/[x] = [ML^2T^{-2}]/[L] = [MLT^{-2}]$ (Force). Then $[\\beta] = [\\alpha]/[P] = [MLT^{-2}]/[ML^{-1}T^{-2}] = [L^2]$.'
      },
      {
        q: 'If the position of a particle is $x(t) = \\frac{v_0}{\\alpha}(1 - e^{-\\alpha t})$, where $v_0$ and $\\alpha$ are constants, the dimensions of $v_0$ and $\\alpha$ are:',
        c: '$[LT^{-1}]$ and $[T^{-1}]$',
        d: ['$[L]$ and $[T^{-1}]$', '$[LT^{-2}]$ and $[T]$', '$[LT^{-1}]$ and $[T]$'],
        s: 'Exponent $\\alpha t$ is dimensionless $\\Rightarrow [\\alpha] = [T^{-1}]$. Also $[v_0/\\alpha] = [L] \\Rightarrow [v_0] = [LT^{-1}]$.'
      },
      {
        q: 'The potential energy of a particle varies with distance $x$ as $U = \\frac{A\\sqrt{x}}{x + B}$. The dimensional formula of $A \\times B$ is:',
        c: '$[M^1 L^{7/2} T^{-2}]$',
        d: ['$[M^1 L^{5/2} T^{-2}]$', '$[M^1 L^{3/2} T^{-2}]$', '$[M^1 L^3 T^{-2}]$'],
        s: '$[B] = [x] = [L]$. From $[U] = [A][L^{1/2}]/[L] = [A][L^{-1/2}]$, we get $[A] = [ML^{5/2}T^{-2}]$. Hence $[AB] = [M^1 L^{7/2} T^{-2}]$.'
      },
      {
        q: 'In the relation $P = \\frac{a - t^2}{b x}$, where $P$ is power, $x$ is distance, and $t$ is time, the dimensions of $\\frac{a}{b}$ are:',
        c: '$[M^1 L^3 T^{-3}]$',
        d: ['$[M^1 L^2 T^{-3}]$', '$[M^1 L^3 T^{-5}]$', '$[M^{-1} L^{-3} T^3]$'],
        s: '$[a] = [t^2] = [T^2]$. Also $[b] = \\frac{[T^2]}{[P][x]} = \\frac{[T^2]}{[ML^2T^{-3}][L]} = [M^{-1}L^{-3}T^5]$. Hence $[a/b] = [M^1 L^3 T^{-3}]$.'
      }
    ];
    consistencyQs.forEach((item) => {
      mcq({ diff: 'Moderate', question: item.q, correct: item.c, distractors: item.d, solution: item.s });
    });

    // --- Generator 7: New Fundamental System of Units (9 MCQs) ---
    const newBaseQs = [
      { target: 'Mass', base: 'Force ($F$), Velocity ($V$), and Time ($T$)', c: '$[F V^{-1} T]$', d: ['$[F V T^{-1}]$', '$[F V^{-1} T^{-1}]$', '$[F V T]$'], s: '$F = ma = m V/T \\Rightarrow [m] = [F V^{-1} T]$.' },
      { target: 'Density', base: 'Force ($F$), Velocity ($V$), and Time ($T$)', c: '$[F V^{-4} T^{-2}]$', d: ['$[F V^{-3} T^{-2}]$', '$[F V^{-4} T^2]$', '$[F V^{-2} T^{-4}]$'], s: '$[M] = [FV^{-1}T]$ and $[L] = [VT]$. So $[\\rho] = [M/L^3] = [FV^{-1}T]/[V^3T^3] = [FV^{-4}T^{-2}]$.' },
      { target: 'Surface Tension', base: 'Energy ($E$), Velocity ($V$), and Time ($T$)', c: '$[E V^{-2} T^{-2}]$', d: ['$[E V^{-1} T^{-2}]$', '$[E V^{-2} T^{-1}]$', '$[E V^2 T^{-2}]$'], s: 'Surface tension $= \\text{Energy}/\\text{Area} = [E]/[L^2] = [E]/[VT]^2 = [E V^{-2} T^{-2}]$.' },
      { target: 'Coefficient of Viscosity', base: 'Force ($F$), Velocity ($V$), and Time ($T$)', c: '$[F V^{-2} T^{-1}]$', d: ['$[F V^{-1} T^{-2}]$', '$[F V^{-2} T]$', '$[F V^{-1} T^{-1}]$'], s: '$\\eta = \\frac{F}{A (dv/dy)} \\Rightarrow [\\eta] = [F]/([L^2][T^{-1}]) = [F]/[V^2 T^2 T^{-1}] = [F V^{-2} T^{-1}]$.' },
      { target: 'Mass', base: 'Energy ($E$), Velocity ($V$), and Time ($T$)', c: '$[E V^{-2} T^0]$', d: ['$[E V^{-1} T^{-1}]$', '$[E V^2 T^0]$', '$[E V^{-2} T^1]$'], s: 'From $E = \\frac{1}{2}mV^2$, we directly get $[m] = [E V^{-2} T^0]$.' },
      { target: 'Pressure', base: 'Force ($F$), Acceleration ($A$), and Time ($T$)', c: '$[F A^{-2} T^{-4}]$', d: ['$[F A^{-1} T^{-2}]$', '$[F A^{-2} T^{-2}]$', '$[F A^2 T^{-4}]$'], s: '$[L] = [A T^2] \\Rightarrow [\\text{Area}] = [A^2 T^4]$. Thus $[P] = [F/\\text{Area}] = [F A^{-2} T^{-4}]$.' },
      { target: 'Work', base: 'Momentum ($P$), Area ($A$), and Time ($T$)', c: '$[P A^{1/2} T^{-1}]$', d: ['$[P A T^{-1}]$', '$[P A^{1/2} T^{-2}]$', '$[P^2 A^{-1} T^0]$'], s: '$[L] = [A^{1/2}]$ and $[v] = [A^{1/2}T^{-1}]$. Since $W \\sim P v$, $[W] = [P A^{1/2} T^{-1}]$.' },
      { target: 'Force', base: 'Energy ($E$), Velocity ($V$), and Time ($T$)', c: '$[E V^{-1} T^{-1}]$', d: ['$[E V T^{-1}]$', '$[E V^{-2} T^{-1}]$', '$[E V^{-1} T]$'], s: '$F = \\frac{E}{L} = \\frac{E}{VT} \\Rightarrow [F] = [E V^{-1} T^{-1}]$.' },
      { target: 'Linear Momentum', base: 'Power ($P$), Time ($T$), and Length ($L$)', c: '$[P L^{-1} T^2]$', d: ['$[P L T^{-2}]$', '$[P L^{-1} T]$', '$[P L^{-2} T^2]$'], s: '$P = F v = (\\text{Momentum}/T)(L/T) \\Rightarrow [\\text{Momentum}] = [P L^{-1} T^2]$.' }
    ];
    newBaseQs.forEach((item) => {
      mcq({
        diff: 'Moderate',
        question: `If ${item.base} are chosen as the fundamental quantities, then the dimensional formula of ${item.target} is:`,
        correct: item.c,
        distractors: item.d,
        solution: item.s
      });
    });

    // --- Generator 8: Unit Conversion n1 u1 = n2 u2 (8 Qs: 5 MCQ, 3 Num) ---
    const unitConvCases = [
      { qty: 'Energy', val: 100, u1: 'J', M: 2, L: 2, T: 2, a: 1, b: 2, c: -2, isNum: false },
      { qty: 'Force', val: 20, u1: 'N', M: 2, L: 5, T: 2, a: 1, b: 1, c: -2, isNum: false },
      { qty: 'Power', val: 50, u1: 'W', M: 5, L: 2, T: 2, a: 1, b: 2, c: -3, isNum: false },
      { qty: 'Pressure', val: 40, u1: 'Pa', M: 2, L: 2, T: 2, a: 1, b: -1, c: -2, isNum: false },
      { qty: 'Energy', val: 64, u1: 'J', M: 4, L: 2, T: 4, a: 1, b: 2, c: -2, isNum: false },
      { qty: 'Force', val: 50, u1: 'N', M: 5, L: 2, T: 2, a: 1, b: 1, c: -2, isNum: true },
      { qty: 'Energy', val: 80, u1: 'J', M: 2, L: 2, T: 4, a: 1, b: 2, c: -2, isNum: true },
      { qty: 'Power', val: 100, u1: 'W', M: 2, L: 5, T: 5, a: 1, b: 2, c: -3, isNum: true }
    ];
    unitConvCases.forEach((tc) => {
      const n2 = tc.val * Math.pow(1 / tc.M, tc.a) * Math.pow(1 / tc.L, tc.b) * Math.pow(1 / tc.T, tc.c);
      const sol = `$n_2 = n_1 \\left(\\frac{1\\text{ kg}}{${tc.M}\\text{ kg}}\\right)^{${tc.a}} \\left(\\frac{1\\text{ m}}{${tc.L}\\text{ m}}\\right)^{${tc.b}} \\left(\\frac{1\\text{ s}}{${tc.T}\\text{ s}}\\right)^{${tc.c}} = ${tc.val} \\times \\frac{${Math.pow(tc.T, -tc.c)}}{${Math.pow(tc.M, tc.a)} \\times ${tc.b >= 0 ? Math.pow(tc.L, tc.b) : `1/${Math.pow(tc.L, -tc.b)}`}} = ${fmt(n2, 2)}$.`;
      if (tc.isNum) {
        num({
          diff: 'Moderate',
          question: `In a new system of units, the units of mass, length, and time are taken as $${tc.M}\\text{ kg}$, $${tc.L}\\text{ m}$, and $${tc.T}\\text{ s}$ respectively. Find the numerical value of $${tc.val}\\text{ ${tc.u1}}$ of ${tc.qty} in this new system.`,
          answer: n2,
          solution: sol
        });
      } else {
        const opts = numericOptions(n2, '\\text{units}', [0.5, 2, 4, 0.25]);
        mcq({
          diff: 'Moderate',
          question: `In a hypothetical system of units where the base units of mass, length, and time are $${tc.M}\\text{ kg}$, $${tc.L}\\text{ m}$, and $${tc.T}\\text{ s}$ respectively, a ${tc.qty} of $${tc.val}\\text{ ${tc.u1}}$ has the numerical value:`,
          correct: opts.correct,
          distractors: opts.distractors,
          solution: sol
        });
      }
    });

    // --- Generator 9: Significant Figures & Rounding (8 Qs: 5 MCQ, 3 Num) ---
    const sigFigQs = [
      { q: 'The number of significant figures in $0.004050$ is:', ans: 4, isNum: true, s: 'Leading zeros are not significant. Trailing zeros after a decimal point are significant. Thus $4, 0, 5, 0$ give $4$ significant figures.' },
      { q: 'The number of significant figures in $3.080 \\times 10^5$ is:', ans: 4, isNum: true, s: 'In scientific notation, the power of $10$ is ignored. All digits in $3.080$ (including trailing zero after decimal) are significant: $4$.' },
      { q: 'The number of significant figures in $200.050$ is:', ans: 6, isNum: true, s: 'Zeros trapped between non-zero digits and trailing zeros after the decimal point are all significant: $2,0,0,0,5,0 \\Rightarrow 6$.' },
      { q: 'The sum of the numbers $436.32$, $227.2$, and $0.301$ rounded to appropriate significant figures is:', c: '$663.8$', d: ['$663.821$', '$663.82$', '$664$'], isNum: false, s: 'In addition, retain the least number of decimal places ($1$ decimal place in $227.2$). $436.32 + 227.2 + 0.301 = 663.821 \\rightarrow 663.8$.' },
      { q: 'A rectangular plate has length $4.234\\text{ m}$ and breadth $1.005\\text{ m}$. Its area to the correct number of significant figures is:', c: '$4.255\\text{ m}^2$', d: ['$4.25517\\text{ m}^2$', '$4.25\\text{ m}^2$', '$4.3\\text{ m}^2$'], isNum: false, s: 'Both measurements have $4$ significant figures. $4.234 \\times 1.005 = 4.25517$, which rounds to $4$ sig figs as $4.255\\text{ m}^2$.' },
      { q: 'The mass of a box is $2.3\\text{ kg}$. Two gold pieces of masses $20.15\\text{ g}$ and $20.17\\text{ g}$ are added to it. The total mass of the box to correct significant figures is:', c: '$2.3\\text{ kg}$', d: ['$2.34032\\text{ kg}$', '$2.34\\text{ kg}$', '$2.340\\text{ kg}$'], isNum: false, s: 'Total mass $= 2.3 + 0.02015 + 0.02017 = 2.34032\\text{ kg}$. Rounding to $1$ decimal place (matching $2.3\\text{ kg}$) gives $2.3\\text{ kg}$.' },
      { q: 'When $9.99\\text{ m} - 0.0099\\text{ m}$ is evaluated with proper significant figures, the result is:', c: '$9.98\\text{ m}$', d: ['$9.9801\\text{ m}$', '$9.980\\text{ m}$', '$9.99\\text{ m}$'], isNum: false, s: '$9.99 - 0.0099 = 9.9801\\text{ m}$. Least number of decimal places is $2$ (from $9.99$), so the answer is $9.98\\text{ m}$.' },
      { q: 'The diameter of a wire is $0.0520\\text{ cm}$. The number of significant figures in this measurement is:', c: '$3$', d: ['$4$', '$5$', '$2$'], isNum: false, s: 'Leading zeros ($0.0$) are not significant, while the trailing zero after $2$ in the decimal part is significant. Hence $5, 2, 0 \\Rightarrow 3$.' }
    ];
    sigFigQs.forEach((tc) => {
      if (tc.isNum) {
        num({ diff: 'Easy', question: tc.q, answer: tc.ans, solution: tc.s });
      } else {
        mcq({ diff: 'Easy', question: tc.q, correct: tc.c, distractors: tc.d, solution: tc.s });
      }
    });

    // --- Generator 10: Equivalent Resistance & Mirror/Lens Error Propagation (8 Qs: 5 MCQ, 3 Num) ---
    const eqErrCases = [
      { R1: 6, d1: 0.3, R2: 3, d2: 0.15, mode: 'parallel', isNum: false },
      { R1: 4, d1: 0.2, R2: 4, d2: 0.2, mode: 'parallel', isNum: false },
      { R1: 10, d1: 0.5, R2: 10, d2: 0.5, mode: 'parallel', isNum: false },
      { R1: 12, d1: 0.6, R2: 4, d2: 0.2, mode: 'parallel', isNum: false },
      { R1: 6, d1: 0.3, R2: 12, d2: 0.6, mode: 'series', isNum: false },
      { R1: 8, d1: 0.4, R2: 8, d2: 0.4, mode: 'parallel', isNum: true },
      { R1: 20, d1: 0.5, R2: 30, d2: 0.5, mode: 'series', isNum: true },
      { R1: 3, d1: 0.15, R2: 6, d2: 0.3, mode: 'parallel', isNum: true }
    ];
    eqErrCases.forEach((tc) => {
      if (tc.mode === 'series') {
        const Rs = tc.R1 + tc.R2;
        const dRs = tc.d1 + tc.d2;
        const pct = (dRs / Rs) * 100;
        const sol = `$R_s = R_1 + R_2 = ${Rs}\\text{ }\\Omega$, $\\Delta R_s = \\Delta R_1 + \\Delta R_2 = ${fmt(dRs, 2)}\\text{ }\\Omega$. Percentage error $= \\frac{${fmt(dRs, 2)}}{${Rs}}\\times 100 = ${fmt(pct, 2)}\\%$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `Two resistors $R_1 = (${tc.R1} \\pm ${tc.d1})\\text{ }\\Omega$ and $R_2 = (${tc.R2} \\pm ${tc.d2})\\text{ }\\Omega$ are connected in series. Find the percentage error in their equivalent resistance (in $\\%$).`, answer: pct, solution: sol });
        } else {
          const opts = numericOptions(pct, '\\%', [0.5, 2, 1.5, 0.75]);
          mcq({ diff: 'Easy', question: `Two resistors $R_1 = (${tc.R1} \\pm ${tc.d1})\\text{ }\\Omega$ and $R_2 = (${tc.R2} \\pm ${tc.d2})\\text{ }\\Omega$ are connected in series. The percentage error in the equivalent resistance is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const Rp = (tc.R1 * tc.R2) / (tc.R1 + tc.R2);
        const dRp = Rp * Rp * (tc.d1 / (tc.R1 * tc.R1) + tc.d2 / (tc.R2 * tc.R2));
        const pct = (dRp / Rp) * 100;
        const sol = `$R_p = \\frac{${tc.R1}\\times ${tc.R2}}{${tc.R1}+${tc.R2}} = ${fmt(Rp, 2)}\\text{ }\\Omega$. Using $\\frac{\\Delta R_p}{R_p^2} = \\frac{\\Delta R_1}{R_1^2} + \\frac{\\Delta R_2}{R_2^2}$, we get $\\Delta R_p = ${fmt(dRp, 3)}\\text{ }\\Omega$, so percentage error $= \\frac{\\Delta R_p}{R_p}\\times 100 = ${fmt(pct, 2)}\\%$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `Two resistors $R_1 = (${tc.R1} \\pm ${tc.d1})\\text{ }\\Omega$ and $R_2 = (${tc.R2} \\pm ${tc.d2})\\text{ }\\Omega$ are connected in parallel. Find the maximum percentage error in the equivalent resistance (in $\\%$).`, answer: pct, solution: sol });
        } else {
          const opts = numericOptions(pct, '\\%', [0.5, 2, 1.5, 0.25]);
          mcq({ diff: 'Moderate', question: `Two resistors $R_1 = (${tc.R1} \\pm ${tc.d1})\\text{ }\\Omega$ and $R_2 = (${tc.R2} \\pm ${tc.d2})\\text{ }\\Omega$ are connected in parallel. The maximum percentage error in the equivalent resistance is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    return out;
  },

  // =========================================================================
  // 2. KINEMATICS (1D, 2D & RELATIVE) (phy-kinematics)
  // =========================================================================
  'phy-kinematics': () => {
    const { out, mcq, num } = makeChapterHelper('phy-kinematics');

    // --- 18 Hand-crafted 2026/2025 Conceptual, Statement & Trap MCQs ---
    const conceptual = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'Statement I: A particle can have zero instantaneous velocity and non-zero acceleration simultaneously. Statement II: A particle moving with constant speed always has zero acceleration.',
        correct: 'Statement I is true but Statement II is false',
        distractors: [
          'Both Statement I and Statement II are true',
          'Statement I is false but Statement II is true',
          'Both Statement I and Statement II are false'
        ],
        solution: 'At the highest point of vertical throw, $v = 0$ while $a = g \\neq 0$ (Statement I true). In uniform circular motion, speed is constant yet centripetal acceleration $v^2/R \\neq 0$ (Statement II false).'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
        question: 'For a ground-to-ground projectile launched at angle $\\theta$ with the horizontal, the angle between its velocity vector and acceleration vector at the highest point is:',
        correct: '$90^\\circ$',
        distractors: ['$0^\\circ$', '$180^\\circ$', '$\\theta$'],
        solution: 'At the highest point, vertical velocity $v_y = 0$, so velocity is purely horizontal ($u\\cos\\theta$) while acceleration $\\vec{g}$ is vertically downward. Hence the angle between them is $90^\\circ$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
        question: 'Two stones are projected simultaneously from the same point with different speeds and angles (ignoring air resistance). The path of one stone as seen from the other is a:',
        correct: 'Straight line with constant velocity',
        distractors: [
          'Parabola',
          'Circle',
          'Straight line with constant non-zero acceleration'
        ],
        solution: 'Both stones experience the same acceleration $\\vec{g}$, so their relative acceleration is $\\vec{a}_{12} = \\vec{g} - \\vec{g} = \\vec{0}$. Hence the relative velocity $\\vec{v}_{12}$ is constant and the relative trajectory is a straight line.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'A body starts from rest with uniform acceleration. The ratio of distances travelled by it in the 1st, 2nd, 3rd, and 4th seconds of its motion is:',
        correct: '$1 : 3 : 5 : 7$',
        distractors: ['$1 : 2 : 3 : 4$', '$1 : 4 : 9 : 16$', '$1 : 3 : 6 : 10$'],
        solution: 'By Galileo\'s law of odd numbers, $S_n = \\frac{a}{2}(2n - 1)$ for $u = 0$. Thus $S_1 : S_2 : S_3 : S_4 = 1 : 3 : 5 : 7$.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
        question: 'The area enclosed between the velocity-time ($v$-$t$) curve and the time axis represents:',
        correct: 'Displacement (signed area) and Distance (sum of magnitudes of areas)',
        distractors: [
          'Acceleration only',
          'Change in velocity',
          'Average speed'
        ],
        solution: 'Since $dx = v\\,dt$, the signed integral $\\int v\\,dt$ gives net displacement, whereas $\\int |v|\\,dt$ gives total distance travelled.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
        question: 'Two projectiles are thrown with the same initial speed $u$ at complementary angles $\\theta$ and $(90^\\circ - \\theta)$. If $T_1, T_2$ are their times of flight and $R$ is their common horizontal range, then $T_1 T_2$ equals:',
        correct: '$\\frac{2R}{g}$',
        distractors: ['$\\frac{R}{g}$', '$\\frac{4R}{g}$', '$\\frac{R}{2g}$'],
        solution: '$T_1 = \\frac{2u\\sin\\theta}{g}$ and $T_2 = \\frac{2u\\cos\\theta}{g}$. Multiplying gives $T_1 T_2 = \\frac{4u^2\\sin\\theta\\cos\\theta}{g^2} = \\frac{2}{g}\\left(\\frac{u^2\\sin 2\\theta}{g}\\right) = \\frac{2R}{g}$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
        question: 'For a projectile with complementary launch angles $\\theta$ and $(90^\\circ - \\theta)$ at the same speed, if the maximum heights are $H_1$ and $H_2$, the common horizontal range $R$ is:',
        correct: '$4\\sqrt{H_1 H_2}$',
        distractors: ['$2\\sqrt{H_1 H_2}$', '$\\sqrt{H_1 H_2}$', '$4(H_1 + H_2)$'],
        solution: '$H_1 = \\frac{u^2\\sin^2\\theta}{2g}$ and $H_2 = \\frac{u^2\\cos^2\\theta}{2g}$. Thus $\\sqrt{H_1 H_2} = \\frac{u^2\\sin\\theta\\cos\\theta}{2g} = \\frac{R}{4} \\Rightarrow R = 4\\sqrt{H_1 H_2}$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'A swimmer wants to cross a flowing river in the SHORTEST possible time. The swimmer should direct their velocity relative to water:',
        correct: 'Perpendicular to the river bank',
        distractors: [
          'Upstream at an angle $\\sin^{-1}(v_r/v_s)$ with the normal',
          'Downstream at $45^\\circ$ to the bank',
          'Upstream at $45^\\circ$ to the bank'
        ],
        solution: 'Time to cross a river of width $d$ is $t = \\frac{d}{v_s \\cos\\theta}$, where $\\theta$ is the angle with the normal to the bank. $t$ is minimum when $\\cos\\theta = 1$, i.e., $\\theta = 0^\\circ$ (perpendicular to the bank).'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'For a swimmer to cross a river along the SHORTEST path (zero drift), it is necessary that:',
        correct: 'Swimmer\'s speed in still water $v_s$ is greater than river speed $v_r$',
        distractors: [
          'River speed $v_r$ is greater than swimmer\'s speed $v_s$',
          '$v_s = v_r$',
          'Swimmer swims perpendicular to the bank'
        ],
        solution: 'For zero drift, $v_s \\sin\\theta = v_r \\Rightarrow \\sin\\theta = v_r/v_s < 1$, which is possible only when $v_s > v_r$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'A ball is projected upward at an angle of $60^\\circ$ to the horizontal with kinetic energy $K$. Its kinetic energy at the highest point of its trajectory is:',
        correct: '$\\frac{K}{4}$',
        distractors: ['$\\frac{K}{2}$', '$\\frac{3K}{4}$', '$0$'],
        solution: 'At the highest point, $v = u\\cos 60^\\circ = u/2$. Hence $K_{\\text{top}} = K\\cos^2 60^\\circ = K/4$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'Statement I: For a body moving along a straight line, if velocity and acceleration have opposite signs, the speed of the body decreases. Statement II: Negative acceleration always means retardation (slowing down).',
        correct: 'Statement I is true but Statement II is false',
        distractors: [
          'Both Statement I and Statement II are true',
          'Statement I is false but Statement II is true',
          'Both Statement I and Statement II are false'
        ],
        solution: 'Speed decreases when $\\vec{v}\\cdot\\vec{a} < 0$ (opposite signs). If both $v < 0$ and $a < 0$, the acceleration is negative yet the speed increases.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Hard',
        question: 'The maximum range of a projectile fired up an inclined plane of inclination $\\beta$ with initial speed $u$ is:',
        correct: '$\\frac{u^2}{g(1 + \\sin\\beta)}$',
        distractors: [
          '$\\frac{u^2}{g(1 - \\sin\\beta)}$',
          '$\\frac{u^2}{g\\cos\\beta}$',
          '$\\frac{u^2\\cos\\beta}{g}$'
        ],
        solution: 'Up an incline of angle $\\beta$, maximum range occurs at launch angle $\\alpha = \\frac{\\pi}{4} + \\frac{\\beta}{2}$ from horizontal, yielding $R_{\\max} = \\frac{u^2}{g(1 + \\sin\\beta)}$. (Down an incline, it is $\\frac{u^2}{g(1 - \\sin\\beta)}$.)'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'The ratio of maximum height to horizontal range of a projectile launched at $45^\\circ$ is:',
        correct: '$1 : 4$',
        distractors: ['$1 : 2$', '$1 : 1$', '$1 : 8$'],
        solution: 'Using the standard identity $\\frac{H}{R} = \\frac{\\tan\\theta}{4}$, for $\\theta = 45^\\circ$ we obtain $\\frac{H}{R} = \\frac{1}{4}$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
        question: 'Which of the following graphs is IMPOSSIBLE for a real 1D motion of a particle?',
        correct: 'A speed-time graph that goes below the time axis',
        distractors: [
          'A velocity-time graph that crosses the time axis',
          'A displacement-time graph with negative slope',
          'An acceleration-time graph with sudden step jumps'
        ],
        solution: 'Speed is the magnitude of velocity ($|\\vec{v}| \\ge 0$) and can never be negative. Velocity, displacement slope, and piecewise acceleration can all be negative.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'A projectile has the same speed at two instants $t_1$ and $t_2$ during its flight. The sum $t_1 + t_2$ is equal to:',
        correct: 'Total time of flight $T$',
        distractors: ['$T/2$', '$2T$', '$\\sqrt{T_1 T_2}$'],
        solution: 'Equal speeds occur at equal heights $y$. The quadratic $y = u_y t - \\frac{1}{2}gt^2$ has sum of roots $t_1 + t_2 = \\frac{2u_y}{g} = T$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Hard',
        question: 'For a particle moving along the $x$-axis such that its velocity depends on position as $v = \\alpha \\sqrt{x}$ (with $x = 0$ at $t = 0$), the acceleration of the particle is:',
        correct: 'Constant and equal to $\\frac{\\alpha^2}{2}$',
        distractors: [
          'Proportional to $x$',
          'Proportional to $\\sqrt{x}$',
          'Constant and equal to $\\alpha^2$'
        ],
        solution: '$a = v\\frac{dv}{dx} = (\\alpha\\sqrt{x})\\left(\\frac{\\alpha}{2\\sqrt{x}}\\right) = \\frac{\\alpha^2}{2}$, which is a constant.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
        question: 'A ball is dropped from a tower of height $H$. Simultaneously another ball is projected horizontally from the same point with speed $u$. Neglecting air resistance:',
        correct: 'Both balls reach the ground at the exact same instant',
        distractors: [
          'The dropped ball reaches earlier',
          'The horizontally projected ball reaches earlier',
          'The heavier ball reaches earlier'
        ],
        solution: 'Both have zero initial vertical velocity ($u_y = 0$) and identical vertical acceleration $g$, so both take $t = \\sqrt{2H/g}$ to hit the ground.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
        question: 'The magnitude of displacement of a particle over a time interval is always:',
        correct: 'Less than or equal to the distance travelled',
        distractors: [
          'Greater than or equal to the distance travelled',
          'Strictly equal to the distance travelled',
          'Strictly less than the distance travelled'
        ],
        solution: 'Displacement is the shortest straight-line separation between initial and final positions, so $|\\Delta\\vec{r}| \\le \\text{distance}$, with equality only for unidirectional straight-line motion.'
      }
    ];
    conceptual.forEach(mcq);

    // --- Generator 1: Average Speed (Equal Distances / Equal Times / Fractional Splits) (9 Qs: 6 MCQ, 3 Num) ---
    const avgSpeedCases = [
      { type: 'eqDist', v1: 40, v2: 60, isNum: false },
      { type: 'eqDist', v1: 30, v2: 60, isNum: false },
      { type: 'eqDist', v1: 20, v2: 30, isNum: false },
      { type: 'eqDist', v1: 45, v2: 90, isNum: false },
      { type: 'eqTime', v1: 30, v2: 50, isNum: false },
      { type: 'triDist', v1: 20, v2: 30, v3: 60, isNum: false },
      { type: 'eqDist', v1: 60, v2: 120, isNum: true },
      { type: 'eqDist', v1: 36, v2: 54, isNum: true },
      { type: 'triDist', v1: 10, v2: 20, v3: 60, isNum: true }
    ];
    avgSpeedCases.forEach((tc) => {
      if (tc.type === 'eqDist') {
        const ans = (2 * tc.v1 * tc.v2) / (tc.v1 + tc.v2);
        const sol = `$v_{\\text{avg}} = \\frac{2 v_1 v_2}{v_1 + v_2} = \\frac{2 \\times ${tc.v1} \\times ${tc.v2}}{${tc.v1} + ${tc.v2}} = ${fmt(ans, 2)}\\text{ km/h}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `A car travels the first half of a straight journey at $${tc.v1}\\text{ km/h}$ and the second half at $${tc.v2}\\text{ km/h}$. Find its average speed for the entire journey (in $\\text{km/h}$).`, answer: ans, solution: sol });
        } else {
          const opts = numericOptions(ans, 'km/h', [1.25, 0.75, 1.5, 0.5]);
          mcq({ diff: 'Easy', question: `A vehicle covers the first half of a total distance with speed $${tc.v1}\\text{ km/h}$ and the remaining half with speed $${tc.v2}\\text{ km/h}$. Its average speed is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else if (tc.type === 'eqTime') {
        const ans = (tc.v1 + tc.v2) / 2;
        const sol = `For equal time intervals, $v_{\\text{avg}} = \\frac{v_1 + v_2}{2} = \\frac{${tc.v1} + ${tc.v2}}{2} = ${fmt(ans, 2)}\\text{ m/s}$.`;
        const opts = numericOptions(ans, 'm/s', [0.75, 1.25, 0.9, 1.5]);
        mcq({ diff: 'Easy', question: `A particle moves along a straight line at $${tc.v1}\\text{ m/s}$ for half the total time and at $${tc.v2}\\text{ m/s}$ for the other half. Its average speed is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      } else {
        const ans = 3 / (1 / tc.v1 + 1 / tc.v2 + 1 / tc.v3);
        const sol = `$v_{\\text{avg}} = \\frac{3}{\\frac{1}{${tc.v1}} + \\frac{1}{${tc.v2}} + \\frac{1}{${tc.v3}}} = ${fmt(ans, 2)}\\text{ m/s}$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `A particle travels three equal consecutive segments of a straight path with speeds $${tc.v1}\\text{ m/s}$, $${tc.v2}\\text{ m/s}$, and $${tc.v3}\\text{ m/s}$. Find its average speed (in $\\text{m/s}$).`, answer: ans, solution: sol });
        } else {
          const opts = numericOptions(ans, 'm/s', [1.2, 0.8, 1.5, 0.6]);
          mcq({ diff: 'Moderate', question: `A body covers three equal parts of its straight-line path with speeds $${tc.v1}\\text{ m/s}$, $${tc.v2}\\text{ m/s}$, and $${tc.v3}\\text{ m/s}$. The average speed is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 2: Distance in nth Second (9 Qs: 6 MCQ, 3 Num) ---
    const nthCases = [
      { u: 10, a: 4, n: 5, isNum: false },
      { u: 5, a: 6, n: 4, isNum: false },
      { u: 0, a: 10, n: 6, isNum: false },
      { u: 20, a: 2, n: 7, isNum: false },
      { u: 12, a: 8, n: 3, isNum: false },
      { u: 30, a: -4, n: 5, isNum: false },
      { u: 8, a: 4, n: 6, isNum: true },
      { u: 0, a: 8, n: 5, isNum: true },
      { u: 15, a: 6, n: 4, isNum: true }
    ];
    nthCases.forEach((tc) => {
      const sn = tc.u + 0.5 * tc.a * (2 * tc.n - 1);
      const sol = `$S_n = u + \\frac{a}{2}(2n - 1) = ${tc.u} + \\frac{${tc.a}}{2}(2\\times ${tc.n} - 1) = ${tc.u} + ${0.5 * tc.a * (2 * tc.n - 1)} = ${fmt(sn)}\\text{ m}$.`;
      if (tc.isNum) {
        num({ diff: 'Easy', question: `A particle starts with initial velocity $u = ${tc.u}\\text{ m/s}$ and constant acceleration $a = ${tc.a}\\text{ m/s}^2$. Find the distance travelled during the $${tc.n}$-th second of its motion (in $\\text{m}$).`, answer: sn, solution: sol });
      } else {
        const opts = numericOptions(sn, 'm', [0.5, 1.5, 2, 0.75]);
        mcq({ diff: 'Easy', question: `A body moves along a straight line with initial velocity $${tc.u}\\text{ m/s}$ and uniform acceleration $${tc.a}\\text{ m/s}^2$. The displacement during the $${tc.n}$-th second is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 3: Stopping Distance & Reaction Time (9 Qs: 6 MCQ, 3 Num) ---
    const stopCases = [
      { u1: 20, s1: 16, u2: 40, mode: 'scale', isNum: false },
      { u1: 15, s1: 9, u2: 45, mode: 'scale', isNum: false },
      { u1: 10, s1: 5, u2: 30, mode: 'scale', isNum: false },
      { u1: 25, s1: 20, u2: 50, mode: 'scale', isNum: false },
      { u: 20, tr: 0.5, a: 5, mode: 'react', isNum: false },
      { u: 30, tr: 0.4, a: 6, mode: 'react', isNum: false },
      { u1: 12, s1: 8, u2: 36, mode: 'scale', isNum: true },
      { u: 20, tr: 0.2, a: 4, mode: 'react', isNum: true },
      { u: 16, tr: 0.5, a: 8, mode: 'react', isNum: true }
    ];
    stopCases.forEach((tc) => {
      if (tc.mode === 'scale') {
        const s2 = tc.s1 * Math.pow(tc.u2 / tc.u1, 2);
        const sol = `Stopping distance $s = \\frac{u^2}{2a} \\propto u^2$. Thus $s_2 = ${tc.s1}\\left(\\frac{${tc.u2}}{${tc.u1}}\\right)^2 = ${fmt(s2)}\\text{ m}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `A car moving at $${tc.u1}\\text{ m/s}$ stops in $${tc.s1}\\text{ m}$ after applying brakes. With the same retardation, find its stopping distance when moving at $${tc.u2}\\text{ m/s}$ (in $\\text{m}$).`, answer: s2, solution: sol });
        } else {
          const opts = numericOptions(s2, 'm', [0.5, 2, 0.25, 1.5]);
          mcq({ diff: 'Easy', question: `A car travelling at $${tc.u1}\\text{ m/s}$ is brought to rest in $${tc.s1}\\text{ m}$ by uniform braking. If the car moves at $${tc.u2}\\text{ m/s}$ with the same braking deceleration, its stopping distance is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const total = tc.u * tc.tr + (tc.u * tc.u) / (2 * tc.a);
        const sol = `$s = u t_r + \\frac{u^2}{2a} = ${tc.u}(${tc.tr}) + \\frac{${tc.u}^2}{2(${tc.a})} = ${fmt(tc.u * tc.tr)} + ${fmt((tc.u * tc.u) / (2 * tc.a))} = ${fmt(total)}\\text{ m}$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `A driver moving at $${tc.u}\\text{ m/s}$ has a reaction time of $${tc.tr}\\text{ s}$ and brakes produce a uniform deceleration of $${tc.a}\\text{ m/s}^2$. Find the total distance covered before stopping (in $\\text{m}$).`, answer: total, solution: sol });
        } else {
          const opts = numericOptions(total, 'm', [0.8, 1.2, 0.5, 1.5]);
          mcq({ diff: 'Moderate', question: `A car travels at $${tc.u}\\text{ m/s}$. The driver's reaction time is $${tc.tr}\\text{ s}$ and maximum braking deceleration is $${tc.a}\\text{ m/s}^2$. Total distance travelled before coming to rest is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 4: Calculus Kinematics x(t) & v(x) (9 Qs: 6 MCQ, 3 Num) ---
    const calcCases = [
      { a: 1, b: 6, c: 9, mode: 'vAtZeroA', isNum: false },
      { a: 2, b: 12, c: 5, mode: 'vAtZeroA', isNum: false },
      { a: 1, b: 9, c: 15, mode: 'vAtZeroA', isNum: false },
      { a: 2, b: 6, c: 4, mode: 'aAtT', t: 3, isNum: false },
      { a: 3, b: 4, c: 2, mode: 'aAtT', t: 2, isNum: false },
      { p: 16, q: 12, mode: 'vSq', isNum: false },
      { a: 1, b: 3, c: 10, mode: 'vAtZeroA', isNum: true },
      { p: 25, q: 18, mode: 'vSq', isNum: true },
      { a: 2, b: 8, c: 1, mode: 'aAtT', t: 4, isNum: true }
    ];
    calcCases.forEach((tc) => {
      if (tc.mode === 'vAtZeroA') {
        const t0 = tc.b / (3 * tc.a);
        const v0 = 3 * tc.a * t0 * t0 - 2 * tc.b * t0 + tc.c;
        const sol = `$v = \\frac{dx}{dt} = ${3 * tc.a}t^2 - ${2 * tc.b}t + ${tc.c}$ and $a = \\frac{dv}{dt} = ${6 * tc.a}t - ${2 * tc.b}$. Setting $a = 0 \\Rightarrow t = ${fmt(t0)}\\text{ s}$. Substituting gives $v = ${fmt(v0)}\\text{ m/s}$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `The position of a particle moving along the $x$-axis is $x(t) = ${tc.a}t^3 - ${tc.b}t^2 + ${tc.c}t$ (in SI units). Find its velocity (in $\\text{m/s}$) when its acceleration becomes zero.`, answer: v0, solution: sol });
        } else {
          const opts = numericOptions(v0, 'm/s', [0.5, 2, -1, 1.5]);
          mcq({ diff: 'Moderate', question: `A particle moves along the $x$-axis according to $x = ${tc.a}t^3 - ${tc.b}t^2 + ${tc.c}t$ (SI units). Its velocity at the instant its acceleration vanishes is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else if (tc.mode === 'aAtT') {
        const acc = 6 * tc.a * tc.t - 2 * tc.b;
        const sol = `$v = ${3 * tc.a}t^2 - ${2 * tc.b}t + ${tc.c}$, $a = \\frac{dv}{dt} = ${6 * tc.a}t - ${2 * tc.b}$. At $t = ${tc.t}\\text{ s}$, $a = ${fmt(acc)}\\text{ m/s}^2$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `The displacement of a particle is $x(t) = ${tc.a}t^3 - ${tc.b}t^2 + ${tc.c}t$ (in meters). Find its acceleration at $t = ${tc.t}\\text{ s}$ (in $\\text{m/s}^2$).`, answer: acc, solution: sol });
        } else {
          const opts = numericOptions(acc, 'm/s^2', [0.5, 1.5, 2, 0.75]);
          mcq({ diff: 'Easy', question: `A particle's position varies as $x(t) = ${tc.a}t^3 - ${tc.b}t^2 + ${tc.c}t$ (SI units). Its acceleration at $t = ${tc.t}\\text{ s}$ is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const acc = tc.q / 2;
        const sol = `Comparing $v^2 = ${tc.p} + ${tc.q}x$ with $v^2 = u^2 + 2ax$ gives $2a = ${tc.q} \\Rightarrow a = ${fmt(acc)}\\text{ m/s}^2$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `The velocity $v$ (in $\\text{m/s}$) of a particle varies with position $x$ (in $\\text{m}$) as $v = \\sqrt{${tc.p} + ${tc.q}x}$. Find its constant acceleration (in $\\text{m/s}^2$).`, answer: acc, solution: sol });
        } else {
          const opts = numericOptions(acc, 'm/s^2', [2, 0.5, 1.5, 3]);
          mcq({ diff: 'Easy', question: `A particle moves along a straight line such that $v = \\sqrt{${tc.p} + ${tc.q}x}$ (in SI units). Its acceleration is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 5: v-t Graph Area (Trapezoid / Two-phase motion) (9 Qs: 6 MCQ, 3 Num) ---
    const vtCases = [
      { a1: 2, t1: 5, t2: 10, t3: 5, isNum: false },
      { a1: 4, t1: 4, t2: 6, t3: 4, isNum: false },
      { a1: 3, t1: 6, t2: 8, t3: 3, isNum: false },
      { a1: 5, t1: 4, t2: 10, t3: 6, isNum: false },
      { a1: 2, t1: 8, t2: 12, t3: 4, isNum: false },
      { a1: 6, t1: 5, t2: 5, t3: 5, isNum: false },
      { a1: 4, t1: 5, t2: 10, t3: 5, isNum: true },
      { a1: 3, t1: 4, t2: 8, t3: 4, isNum: true },
      { a1: 2, t1: 10, t2: 15, t3: 5, isNum: true }
    ];
    vtCases.forEach((tc) => {
      const vmax = tc.a1 * tc.t1;
      const dist = 0.5 * vmax * (tc.t1 + 2 * tc.t2 + tc.t3);
      const sol = `Maximum velocity $v_{\\max} = a_1 t_1 = ${tc.a1}\\times ${tc.t1} = ${vmax}\\text{ m/s}$. Total distance equals area of the $v$-$t$ trapezium: $S = \\frac{1}{2}v_{\\max}(t_1 + 2t_2 + t_3) = \\frac{1}{2}(${vmax})(${tc.t1 + 2 * tc.t2 + tc.t3}) = ${fmt(dist)}\\text{ m}$.`;
      if (tc.isNum) {
        num({ diff: 'Easy', question: `A train starts from rest, accelerates uniformly at $${tc.a1}\\text{ m/s}^2$ for $${tc.t1}\\text{ s}$, runs at constant speed for $${tc.t2}\\text{ s}$, and finally retards uniformly to rest in $${tc.t3}\\text{ s}$. Find the total distance travelled (in $\\text{m}$).`, answer: dist, solution: sol });
      } else {
        const opts = numericOptions(dist, 'm', [0.5, 1.5, 0.75, 1.25]);
        mcq({ diff: 'Easy', question: `A car starts from rest, accelerates at $${tc.a1}\\text{ m/s}^2$ for $${tc.t1}\\text{ s}$, moves with uniform velocity for $${tc.t2}\\text{ s}$, and then decelerates uniformly to rest in $${tc.t3}\\text{ s}$. The total distance covered is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 6: Ground-to-Ground Projectile (H, R, T, R = kH) (10 Qs: 7 MCQ, 3 Num) ---
    const projCases = [
      { u: 20, deg: 30, ask: 'H', isNum: false },
      { u: 40, deg: 30, ask: 'T', isNum: false },
      { u: 20, deg: 45, ask: 'R', isNum: false },
      { u: 30, deg: 45, ask: 'R', isNum: false },
      { u: 50, deg: 37, ask: 'R', isNum: false },
      { u: 50, deg: 53, ask: 'H', isNum: false },
      { u: 40, deg: 45, ask: 'H', isNum: false },
      { u: 50, deg: 37, ask: 'H', isNum: true },
      { u: 40, deg: 30, ask: 'H', isNum: true },
      { u: 25, deg: 53, ask: 'R', isNum: true }
    ];
    const trigExact = {
      30: { s: 0.5, c: Math.sqrt(3) / 2, st: '1/2', ct: '\\sqrt{3}/2' },
      45: { s: Math.SQRT1_2, c: Math.SQRT1_2, st: '1/\\sqrt{2}', ct: '1/\\sqrt{2}' },
      37: { s: 0.6, c: 0.8, st: '3/5', ct: '4/5' },
      53: { s: 0.8, c: 0.6, st: '4/5', ct: '3/5' }
    };
    projCases.forEach((tc) => {
      const tr = trigExact[tc.deg];
      const g = 10;
      const uy = tc.u * tr.s;
      const ux = tc.u * tr.c;
      const H = (uy * uy) / (2 * g);
      const T = (2 * uy) / g;
      const R = (2 * ux * uy) / g;
      const val = tc.ask === 'H' ? H : tc.ask === 'T' ? T : R;
      const unit = tc.ask === 'T' ? 's' : 'm';
      const label = tc.ask === 'H' ? 'maximum height' : tc.ask === 'T' ? 'time of flight' : 'horizontal range';
      const sol = `$u_y = ${tc.u}\\sin ${tc.deg}^\\circ = ${fmt(uy)}\\text{ m/s}$, $u_x = ${tc.u}\\cos ${tc.deg}^\\circ = ${fmt(ux)}\\text{ m/s}$. ` +
        (tc.ask === 'H' ? `$H = \\frac{u_y^2}{2g} = \\frac{${fmt(uy)}^2}{20} = ${fmt(H)}\\text{ m}$.`
          : tc.ask === 'T' ? `$T = \\frac{2u_y}{g} = \\frac{2(${fmt(uy)})}{10} = ${fmt(T)}\\text{ s}$.`
          : `$R = \\frac{2u_x u_y}{g} = \\frac{2(${fmt(ux)})(${fmt(uy)})}{10} = ${fmt(R)}\\text{ m}$.`);
      if (tc.isNum) {
        num({ diff: 'Easy', question: `A projectile is launched from horizontal ground with speed $u = ${tc.u}\\text{ m/s}$ at an angle $${tc.deg}^\\circ$ above the horizontal. Taking $g = 10\\text{ m/s}^2$, find its ${label} (in $\\text{${unit}}$).`, answer: val, solution: sol });
      } else {
        const opts = numericOptions(val, unit, [0.5, 2, 1.5, 0.25]);
        mcq({ diff: 'Easy', question: `A ball is projected from ground at speed $${tc.u}\\text{ m/s}$ making an angle $${tc.deg}^\\circ$ with the horizontal ($g = 10\\text{ m/s}^2$). Its ${label} is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 7: Trajectory Equation y = ax - bx^2 (9 Qs: 6 MCQ, 3 Num) ---
    const trajCases = [
      { a: 1, b: 0.05, ask: 'R', isNum: false },
      { a: 2, b: 0.1, ask: 'H', isNum: false },
      { a: 1.5, b: 0.05, ask: 'R', isNum: false },
      { a: 4, b: 0.2, ask: 'H', isNum: false },
      { a: 1, b: 0.025, ask: 'H', isNum: false },
      { a: 3, b: 0.15, ask: 'R', isNum: false },
      { a: 2, b: 0.05, ask: 'R', isNum: true },
      { a: 2, b: 0.05, ask: 'H', isNum: true },
      { a: 4, b: 0.1, ask: 'H', isNum: true }
    ];
    trajCases.forEach((tc) => {
      const R = tc.a / tc.b;
      const H = (tc.a * tc.a) / (4 * tc.b);
      const val = tc.ask === 'R' ? R : H;
      const label = tc.ask === 'R' ? 'horizontal range' : 'maximum height';
      const sol = tc.ask === 'R'
        ? `Setting $y = 0$ gives $x(${tc.a} - ${tc.b}x) = 0 \\Rightarrow R = \\frac{${tc.a}}{${tc.b}} = ${fmt(R)}\\text{ m}$.`
        : `Maximum height occurs at $x = R/2 = \\frac{a}{2b}$, giving $H = \\frac{a^2}{4b} = \\frac{${tc.a}^2}{4(${tc.b})} = ${fmt(H)}\\text{ m}$.`;
      if (tc.isNum) {
        num({ diff: 'Moderate', question: `The trajectory of a projectile in a vertical plane is given by $y = ${tc.a}x - ${tc.b}x^2$, where $x$ and $y$ are in meters. Find its ${label} (in $\\text{m}$).`, answer: val, solution: sol });
      } else {
        const opts = numericOptions(val, 'm', [0.5, 2, 0.25, 4]);
        mcq({ diff: 'Moderate', question: `The equation of path of a projectile is $y = ${tc.a}x - ${tc.b}x^2$ (with $x, y$ in meters). Its ${label} is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 8: Horizontal Projection from a Cliff / Tower (9 Qs: 7 MCQ, 2 Num) ---
    const cliffCases = [
      { H: 20, u: 15, ask: 'R', isNum: false },
      { H: 45, u: 20, ask: 'R', isNum: false },
      { H: 80, u: 30, ask: 'R', isNum: false },
      { H: 20, u: 15, ask: 'v', isNum: false },
      { H: 45, u: 40, ask: 'v', isNum: false },
      { H: 80, u: 30, ask: 'v', isNum: false },
      { H: 125, u: 12, ask: 'R', isNum: false },
      { H: 80, u: 25, ask: 'R', isNum: true },
      { H: 20, u: 15, ask: 't', isNum: true }
    ];
    cliffCases.forEach((tc) => {
      const g = 10;
      const t = Math.sqrt((2 * tc.H) / g);
      const R = tc.u * t;
      const v = Math.sqrt(tc.u * tc.u + 2 * g * tc.H);
      const val = tc.ask === 'R' ? R : tc.ask === 'v' ? v : t;
      const unit = tc.ask === 'R' ? 'm' : tc.ask === 'v' ? 'm/s' : 's';
      const label = tc.ask === 'R' ? 'horizontal distance from the base of the cliff where it hits the ground' : tc.ask === 'v' ? 'speed just before hitting the ground' : 'time taken to reach the ground';
      const sol = `$t = \\sqrt{\\frac{2H}{g}} = \\sqrt{\\frac{2\\times ${tc.H}}{10}} = ${fmt(t)}\\text{ s}$. ` +
        (tc.ask === 'R' ? `$R = u t = ${tc.u}\\times ${fmt(t)} = ${fmt(R)}\\text{ m}$.`
          : tc.ask === 'v' ? `$v_y = gt = ${fmt(g * t)}\\text{ m/s}$, so $v = \\sqrt{u^2 + v_y^2} = \\sqrt{${tc.u}^2 + ${fmt(g * t)}^2} = ${fmt(v)}\\text{ m/s}$.`
          : `Hence $t = ${fmt(t)}\\text{ s}$.`);
      if (tc.isNum) {
        num({ diff: 'Easy', question: `A stone is projected horizontally with speed $${tc.u}\\text{ m/s}$ from the top of a tower of height $${tc.H}\\text{ m}$ ($g = 10\\text{ m/s}^2$). Find the ${label} (in $\\text{${unit}}$).`, answer: val, solution: sol });
      } else {
        const opts = numericOptions(val, unit, [0.5, 1.5, 2, 0.75]);
        mcq({ diff: 'Easy', question: `A body is thrown horizontally at $${tc.u}\\text{ m/s}$ from the top of a $${tc.H}\\text{ m}$ high cliff ($g = 10\\text{ m/s}^2$). Its ${label} is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 9: River-Boat Crossing (Shortest Time, Drift & Shortest Path) (9 Qs: 7 MCQ, 2 Num) ---
    const riverCases = [
      { d: 120, vs: 5, vr: 3, ask: 'tShort', isNum: false },
      { d: 120, vs: 5, vr: 3, ask: 'drift', isNum: false },
      { d: 120, vs: 5, vr: 3, ask: 'tZero', isNum: false },
      { d: 240, vs: 10, vr: 6, ask: 'tZero', isNum: false },
      { d: 200, vs: 4, vr: 3, ask: 'drift', isNum: false },
      { d: 300, vs: 13, vr: 5, ask: 'tZero', isNum: false },
      { d: 400, vs: 8, vr: 5, ask: 'tShort', isNum: false },
      { d: 160, vs: 5, vr: 3, ask: 'tZero', isNum: true },
      { d: 150, vs: 6, vr: 4, ask: 'drift', isNum: true }
    ];
    riverCases.forEach((tc) => {
      const tShort = tc.d / tc.vs;
      const drift = tc.vr * tShort;
      const vPerp = Math.sqrt(tc.vs * tc.vs - tc.vr * tc.vr);
      const tZero = tc.d / vPerp;
      const val = tc.ask === 'tShort' ? tShort : tc.ask === 'drift' ? drift : tZero;
      const unit = tc.ask === 'drift' ? 'm' : 's';
      const prompt = tc.ask === 'tShort'
        ? 'the minimum time required to cross the river'
        : tc.ask === 'drift'
          ? 'the downstream drift if the boat crosses in minimum time'
          : 'the time taken to cross along the shortest path (zero drift)';
      const sol = tc.ask === 'tShort'
        ? `$t_{\\min} = \\frac{d}{v_s} = \\frac{${tc.d}}{${tc.vs}} = ${fmt(tShort)}\\text{ s}$.`
        : tc.ask === 'drift'
          ? `$t_{\\min} = \\frac{${tc.d}}{${tc.vs}} = ${fmt(tShort)}\\text{ s}$, so drift $x = v_r t_{\\min} = ${tc.vr}\\times ${fmt(tShort)} = ${fmt(drift)}\\text{ m}$.`
          : `For zero drift, net perpendicular speed $v_\\perp = \\sqrt{v_s^2 - v_r^2} = \\sqrt{${tc.vs}^2 - ${tc.vr}^2} = ${fmt(vPerp)}\\text{ m/s}$, so $t = \\frac{${tc.d}}{${fmt(vPerp)}} = ${fmt(tZero)}\\text{ s}$.`;
      if (tc.isNum) {
        num({ diff: 'Moderate', question: `A river of width $${tc.d}\\text{ m}$ flows at $${tc.vr}\\text{ m/s}$. A boat can move at $${tc.vs}\\text{ m/s}$ in still water. Find ${prompt} (in $\\text{${unit}}$).`, answer: val, solution: sol });
      } else {
        const opts = numericOptions(val, unit, [0.5, 1.5, 1.25, 0.75]);
        mcq({ diff: 'Moderate', question: `A swimmer capable of swimming at $${tc.vs}\\text{ m/s}$ in still water crosses a $${tc.d}\\text{ m}$ wide river flowing at $${tc.vr}\\text{ m/s}$. What is ${prompt}?`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 10: Rain-Man & Relative Catch-Up / Separation (9 Qs: 7 MCQ, 2 Num) ---
    const relCases = [
      { mode: 'rain', vr: 4, vm: 3, isNum: false },
      { mode: 'rain', vr: 12, vm: 5, isNum: false },
      { mode: 'rain', vr: 8, vm: 6, isNum: false },
      { mode: 'rain', vr: 24, vm: 7, isNum: false },
      { mode: 'catch', uA: 20, aB: 4, isNum: false },
      { mode: 'catch', uA: 15, aB: 3, isNum: false },
      { mode: 'drop', dt: 1, t: 3, isNum: false },
      { mode: 'rain', vr: 15, vm: 8, isNum: true },
      { mode: 'catch', uA: 18, aB: 6, isNum: true }
    ];
    relCases.forEach((tc) => {
      if (tc.mode === 'rain') {
        const vrel = Math.sqrt(tc.vr * tc.vr + tc.vm * tc.vm);
        const sol = `$\\vec{v}_{rm} = \\vec{v}_r - \\vec{v}_m \\Rightarrow |\\vec{v}_{rm}| = \\sqrt{v_r^2 + v_m^2} = \\sqrt{${tc.vr}^2 + ${tc.vm}^2} = ${fmt(vrel)}\\text{ m/s}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `Rain is falling vertically downward with speed $${tc.vr}\\text{ m/s}$. A cyclist rides horizontally at $${tc.vm}\\text{ m/s}$. Find the speed of rain relative to the cyclist (in $\\text{m/s}$).`, answer: vrel, solution: sol });
        } else {
          const opts = numericOptions(vrel, 'm/s', [0.5, 1.4, 0.8, 1.2]);
          mcq({ diff: 'Easy', question: `Rain falls vertically at $${tc.vr}\\text{ m/s}$ while a person runs horizontally at $${tc.vm}\\text{ m/s}$. The speed of the raindrops relative to the person is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else if (tc.mode === 'catch') {
        const t = (2 * tc.uA) / tc.aB;
        const sol = `They meet when $u_A t = \\frac{1}{2} a_B t^2 \\Rightarrow t = \\frac{2u_A}{a_B} = \\frac{2\\times ${tc.uA}}{${tc.aB}} = ${fmt(t)}\\text{ s}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `Car A passes stationary Car B at constant speed $${tc.uA}\\text{ m/s}$. At the exact same instant, Car B starts from rest with uniform acceleration $${tc.aB}\\text{ m/s}^2$ in the same direction. After how many seconds does Car B overtake Car A?`, answer: t, solution: sol });
        } else {
          const opts = numericOptions(t, 's', [0.5, 2, 1.5, 0.25]);
          mcq({ diff: 'Easy', question: `A cyclist passes a stationary car at constant speed $${tc.uA}\\text{ m/s}$. Instantly, the car starts from rest with constant acceleration $${tc.aB}\\text{ m/s}^2$ in pursuit. The time taken by the car to catch up is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const g = 10;
        const sep = 0.5 * g * (tc.t * tc.t - (tc.t - tc.dt) * (tc.t - tc.dt));
        const sol = `At $t = ${tc.t}\\text{ s}$, first stone falls $s_1 = \\frac{1}{2}(10)(${tc.t})^2 = ${0.5 * g * tc.t * tc.t}\\text{ m}$ and second falls $s_2 = \\frac{1}{2}(10)(${tc.t - tc.dt})^2 = ${0.5 * g * (tc.t - tc.dt) * (tc.t - tc.dt)}\\text{ m}$. Separation $= ${fmt(sep)}\\text{ m}$.`;
        const opts = numericOptions(sep, 'm', [0.5, 1.5, 2, 0.8]);
        mcq({ diff: 'Easy', question: `Two stones are dropped from a high bridge $${tc.dt}\\text{ s}$ apart ($g = 10\\text{ m/s}^2$). What is their vertical separation $${tc.t}\\text{ s}$ after the first stone is released?`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    return out;
  },

  // =========================================================================
  // 3. LAWS OF MOTION & FRICTION (phy-nlm)
  // =========================================================================
  'phy-nlm': () => {
    const { out, mcq, num } = makeChapterHelper('phy-nlm');

    // --- 18 Hand-crafted 2026/2025 Conceptual, Statement & Trap MCQs ---
    const conceptual = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'Statement I: Action and reaction forces in Newton\'s third law always act on two different bodies. Statement II: Because they are equal and opposite, action and reaction forces cancel each other out on a single body.',
        correct: 'Statement I is true but Statement II is false',
        distractors: [
          'Both Statement I and Statement II are true',
          'Statement I is false but Statement II is true',
          'Both Statement I and Statement II are false'
        ],
        solution: 'Action and reaction forces act on two distinct interacting bodies, so they can never cancel each other on any single body.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
        question: 'A block of mass $m$ rests on a rough horizontal floor with coefficient of static friction $\\mu$. The minimum force required to just slide the block (applied at the optimal upward angle) is:',
        correct: '$\\frac{\\mu m g}{\\sqrt{1 + \\mu^2}}$',
        distractors: ['$\\mu m g$', '$\\frac{\\mu m g}{1 + \\mu^2}$', '$m g \\sqrt{1 + \\mu^2}$'],
        solution: 'Pulling at angle $\\theta$ gives $F(\\cos\\theta + \\mu\\sin\\theta) = \\mu mg$. Maximizing $\\cos\\theta + \\mu\\sin\\theta = \\sqrt{1+\\mu^2}$ yields $F_{\\min} = \\frac{\\mu mg}{\\sqrt{1+\\mu^2}}$ at $\\tan\\theta = \\mu$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
        question: 'A block of mass $m$ is placed on a rough inclined plane whose angle of inclination $\\theta$ is gradually increased. The angle of repose $\\theta_r$ at which the block just begins to slide satisfies:',
        correct: '$\\tan\\theta_r = \\mu_s$',
        distractors: ['$\\sin\\theta_r = \\mu_s$', '$\\cos\\theta_r = \\mu_s$', '$\\cot\\theta_r = \\mu_s$'],
        solution: 'At the threshold of sliding, $mg\\sin\\theta_r = f_{\\max} = \\mu_s mg\\cos\\theta_r \\Rightarrow \\tan\\theta_r = \\mu_s$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'Statement I: Static friction is a self-adjusting force whose magnitude is always equal to $\\mu_s N$. Statement II: Kinetic friction is approximately independent of the relative speed between two dry solid surfaces.',
        correct: 'Statement I is false but Statement II is true',
        distractors: [
          'Both Statement I and Statement II are true',
          'Statement I is true but Statement II is false',
          'Both Statement I and Statement II are false'
        ],
        solution: 'Static friction adjusts from $0$ up to a maximum of $\\mu_s N$ ($f_s \\le \\mu_s N$), so it is NOT always equal to $\\mu_s N$. Kinetic friction $f_k = \\mu_k N$ is nearly independent of sliding speed.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
        question: 'A heavy block hangs from a ceiling via a light spring, and a second identical block hangs below the first via a light inextensible string. Immediately after the lower string is cut, the upward acceleration of the upper block is:',
        correct: '$g$',
        distractors: ['$0$', '$2g$', '$g/2$'],
        solution: 'Before cutting, spring tension $kx = 2mg$ and string tension $T = mg$. Immediately after cutting the string, $T \\to 0$ instantaneously while spring force remains $2mg$. For the upper block: $a = \\frac{2mg - mg}{m} = g$ upward.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
        question: 'A heavy block hangs from a ceiling via a light inextensible string, and an identical block hangs below it via a light spring. Immediately after the upper string is cut, the downward acceleration of the upper block is:',
        correct: '$2g$',
        distractors: ['$g$', '$0$', '$g/2$'],
        solution: 'Before cutting, spring tension is $mg$. Immediately after cutting the upper string, $T_{\\text{upper}} = 0$ while spring still pulls the upper block downward with $mg$. Net downward force on upper block $= mg + mg = 2mg \\Rightarrow a = 2g$ downward (while lower block has $a = 0$).'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'A pseudo force must be introduced when applying Newton\'s second law in:',
        correct: 'An accelerating (non-inertial) frame of reference',
        distractors: [
          'An inertial frame moving at constant high velocity',
          'A frame at rest on Earth ignoring rotation',
          'Any frame where friction is present'
        ],
        solution: 'Pseudo force $\\vec{F}_p = -m\\vec{a}_0$ is required solely in non-inertial frames having acceleration $\\vec{a}_0$ relative to an inertial frame.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'A car rounds a frictionless banked circular track of radius $R$ and banking angle $\\theta$. The safe speed $v$ requiring zero lateral friction is:',
        correct: '$\\sqrt{R g \\tan\\theta}$',
        distractors: ['$\\sqrt{R g \\sin\\theta}$', '$\\sqrt{R g \\cot\\theta}$', '$\\sqrt{R g \\cos\\theta}$'],
        solution: 'Resolving normal force: $N\\sin\\theta = mv^2/R$ and $N\\cos\\theta = mg \\Rightarrow \\tan\\theta = \\frac{v^2}{Rg} \\Rightarrow v = \\sqrt{Rg\\tan\\theta}$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'For a car moving on a rough banked circular road of radius $R$, banking angle $\\theta$, and friction coefficient $\\mu$, the maximum safe speed without skidding outward is:',
        correct: '$\\sqrt{R g \\frac{\\tan\\theta + \\mu}{1 - \\mu \\tan\\theta}}$',
        distractors: [
          '$\\sqrt{R g \\frac{\\tan\\theta - \\mu}{1 + \\mu \\tan\\theta}}$',
          '$\\sqrt{R g (\\tan\\theta + \\mu)}$',
          '$\\sqrt{R g \\frac{1 + \\mu \\tan\\theta}{\\tan\\theta - \\mu}}$'
        ],
        solution: 'At maximum speed, friction acts down the incline: $N\\sin\\theta + \\mu N\\cos\\theta = mv^2/R$ and $N\\cos\\theta - \\mu N\\sin\\theta = mg$. Dividing gives $v_{\\max} = \\sqrt{Rg\\frac{\\tan\\theta + \\mu}{1 - \\mu\\tan\\theta}}$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'A person stands on a weighing machine inside an elevator whose cable snaps, causing free fall. The reading of the weighing machine is:',
        correct: 'Zero',
        distractors: [
          'Equal to the person\'s true weight $mg$',
          'Twice the true weight $2mg$',
          'Half the true weight $mg/2$'
        ],
        solution: 'Apparent weight $N = m(g - a)$. During free fall $a = g$, hence $N = 0$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'A block of mass $m$ is pressed against a vertical rough wall (coefficient of static friction $\\mu$) by a horizontal force $F$. The minimum value of $F$ needed to prevent the block from slipping down is:',
        correct: '$\\frac{m g}{\\mu}$',
        distractors: ['$\\mu m g$', '$m g$', '$\\frac{m g}{\\sqrt{1 + \\mu^2}}$'],
        solution: 'Normal force from wall is $N = F$. To hold the weight $mg$, maximum static friction $\\mu N \\ge mg \\Rightarrow F_{\\min} = mg/\\mu$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Easy',
        question: 'The area under a Force-Time ($F$-$t$) graph gives the:',
        correct: 'Impulse (change in linear momentum)',
        distractors: ['Work done', 'Average power', 'Change in kinetic energy'],
        solution: 'By Newton\'s second law, $\\vec{J} = \\int \\vec{F}\\,dt = \\Delta\\vec{p}$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'A block of mass $m$ is placed on a smooth wedge of inclination $\\theta$. What horizontal acceleration $a$ must be given to the wedge so that the block remains stationary relative to the wedge?',
        correct: '$g \\tan\\theta$',
        distractors: ['$g \\sin\\theta$', '$g \\cot\\theta$', '$g \\cos\\theta$'],
        solution: 'In the wedge frame, balancing forces along the incline gives $m a \\cos\\theta = m g \\sin\\theta \\Rightarrow a = g\\tan\\theta$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'Why does a cricketer pull their hands backward while catching a fast-moving cricket ball?',
        correct: 'To increase the time of impact and thereby reduce the average force on the hands',
        distractors: [
          'To decrease the total change in momentum of the ball',
          'To increase the impulse delivered to the ball',
          'To reduce the kinetic energy before contact'
        ],
        solution: 'Total impulse $\\Delta p = F_{\\text{avg}} \\Delta t$ is fixed. Increasing $\\Delta t$ lowers $F_{\\text{avg}} = \\Delta p / \\Delta t$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'A heavy uniform rope of mass $M$ and length $L$ rests on a frictionless table and is pulled at one end by a horizontal force $F$. The tension in the rope at a distance $x$ from the pulled end is:',
        correct: '$F\\left(1 - \\frac{x}{L}\\right)$',
        distractors: ['$F\\frac{x}{L}$', '$F$', '$\\frac{F}{2}$'],
        solution: 'Acceleration of the rope is $a = F/M$. The trailing mass of length $(L - x)$ is $M(1 - x/L)$, so $T(x) = M(1 - x/L)a = F(1 - x/L)$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'A pendulum bob hangs from the ceiling of a car accelerating horizontally at $a$. The string makes a steady angle $\\theta$ with the vertical given by:',
        correct: '$\\theta = \\tan^{-1}\\left(\\frac{a}{g}\\right)$ backward',
        distractors: [
          '$\\theta = \\tan^{-1}\\left(\\frac{g}{a}\\right)$ backward',
          '$\\theta = \\sin^{-1}\\left(\\frac{a}{g}\\right)$ forward',
          '$\\theta = \\tan^{-1}\\left(\\frac{a}{g}\\right)$ forward'
        ],
        solution: 'Pseudo force $ma$ acts backward, while weight $mg$ acts downward. Equilibrium gives $T\\sin\\theta = ma$ and $T\\cos\\theta = mg \\Rightarrow \\tan\\theta = a/g$ backward.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
        question: 'The contact force exerted by a rough horizontal surface on a block of mass $m$ (coefficient of static friction $\\mu$) at rest under a horizontal pushing force can take any magnitude $R$ in the range:',
        correct: '$m g \\le R \\le m g \\sqrt{1 + \\mu^2}$',
        distractors: [
          '$0 \\le R \\le \\mu m g$',
          '$\\mu m g \\le R \\le m g$',
          '$m g \\le R \\le m g (1 + \\mu)$'
        ],
        solution: 'Contact force $R = \\sqrt{N^2 + f^2}$ where $N = mg$ and $0 \\le f \\le \\mu mg$. Thus $mg \\le R \\le mg\\sqrt{1+\\mu^2}$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'Which law of motion defines force qualitatively (inertia) and quantitatively ($F = dp/dt$) respectively?',
        correct: 'First law qualitatively and Second law quantitatively',
        distractors: [
          'Second law qualitatively and Third law quantitatively',
          'Third law qualitatively and First law quantitatively',
          'First law qualitatively and Third law quantitatively'
        ],
        solution: 'Newton\'s First Law introduces inertia and gives the qualitative definition of force; the Second Law provides the quantitative measure $\\vec{F} = d\\vec{p}/dt$.'
      }
    ];
    conceptual.forEach(mcq);

    // --- Generator 1: Atwood Machine (a, T, Force on Pulley) (9 Qs: 6 MCQ, 3 Num) ---
    const atwoodCases = [
      { m1: 2, m2: 3, ask: 'a', isNum: false },
      { m1: 3, m2: 7, ask: 'a', isNum: false },
      { m1: 4, m2: 6, ask: 'T', isNum: false },
      { m1: 2, m2: 6, ask: 'T', isNum: false },
      { m1: 5, m2: 15, ask: 'a', isNum: false },
      { m1: 3, m2: 6, ask: '2T', isNum: false },
      { m1: 1, m2: 3, ask: 'a', isNum: true },
      { m1: 4, m2: 12, ask: 'T', isNum: true },
      { m1: 2, m2: 8, ask: '2T', isNum: true }
    ];
    atwoodCases.forEach((tc) => {
      const g = 10;
      const a = ((tc.m2 - tc.m1) / (tc.m1 + tc.m2)) * g;
      const T = ((2 * tc.m1 * tc.m2) / (tc.m1 + tc.m2)) * g;
      const val = tc.ask === 'a' ? a : tc.ask === 'T' ? T : 2 * T;
      const unit = tc.ask === 'a' ? 'm/s^2' : 'N';
      const label = tc.ask === 'a' ? 'magnitude of acceleration of the blocks' : tc.ask === 'T' ? 'tension in the string' : 'net downward thrust on the pulley axle';
      const sol = `$a = \\frac{m_2 - m_1}{m_1 + m_2}g = \\frac{${tc.m2} - ${tc.m1}}{${tc.m1 + tc.m2}}(10) = ${fmt(a)}\\text{ m/s}^2$, $T = \\frac{2m_1 m_2}{m_1 + m_2}g = \\frac{2(${tc.m1})(${tc.m2})}{${tc.m1 + tc.m2}}(10) = ${fmt(T)}\\text{ N}$` + (tc.ask === '2T' ? `, and pulley thrust $= 2T = ${fmt(2 * T)}\\text{ N}$.` : '.');
      if (tc.isNum) {
        num({ diff: 'Easy', question: `Two blocks of masses $${tc.m1}\\text{ kg}$ and $${tc.m2}\\text{ kg}$ are connected by a light inextensible string passing over a smooth massless pulley ($g = 10\\text{ m/s}^2$). Find the ${label} (in $\\text{${unit}}$).`, answer: val, solution: sol });
      } else {
        const opts = numericOptions(val, unit, [0.5, 1.5, 2, 0.75]);
        mcq({ diff: 'Easy', question: `In an ideal Atwood machine, masses $${tc.m1}\\text{ kg}$ and $${tc.m2}\\text{ kg}$ hang from a light string over a frictionless pulley ($g = 10\\text{ m/s}^2$). The ${label} is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 2: Connected Blocks on Smooth Horizontal Table (9 Qs: 6 MCQ, 3 Num) ---
    const connCases = [
      { m1: 2, m2: 3, m3: 5, F: 40, ask: 'T2', isNum: false },
      { m1: 1, m2: 2, m3: 3, F: 24, ask: 'T1', isNum: false },
      { m1: 4, m2: 6, m3: 0, F: 50, ask: 'contact', isNum: false },
      { m1: 3, m2: 5, m3: 2, F: 30, ask: 'T2', isNum: false },
      { m1: 2, m2: 4, m3: 6, F: 36, ask: 'T1', isNum: false },
      { m1: 5, m2: 3, m3: 0, F: 40, ask: 'contact', isNum: false },
      { m1: 2, m2: 3, m3: 5, F: 60, ask: 'T1', isNum: true },
      { m1: 4, m2: 2, m3: 0, F: 36, ask: 'contact', isNum: true },
      { m1: 1, m2: 3, m3: 4, F: 32, ask: 'T2', isNum: true }
    ];
    connCases.forEach((tc) => {
      const M = tc.m1 + tc.m2 + tc.m3;
      const a = tc.F / M;
      if (tc.ask === 'contact') {
        const N = tc.m2 * a;
        const sol = `Common acceleration $a = \\frac{F}{m_1 + m_2} = \\frac{${tc.F}}{${M}} = ${fmt(a)}\\text{ m/s}^2$. Contact force pushing $m_2$ is $N = m_2 a = ${tc.m2}\\times ${fmt(a)} = ${fmt(N)}\\text{ N}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `Two blocks of masses $m_1 = ${tc.m1}\\text{ kg}$ and $m_2 = ${tc.m2}\\text{ kg}$ are in contact on a smooth horizontal floor. A horizontal force $F = ${tc.F}\\text{ N}$ pushes $m_1$ toward $m_2$. Find the normal contact force between the blocks (in $\\text{N}$).`, answer: N, solution: sol });
        } else {
          const opts = numericOptions(N, 'N', [0.5, 1.5, 2, 0.75]);
          mcq({ diff: 'Easy', question: `Blocks of masses $m_1 = ${tc.m1}\\text{ kg}$ and $m_2 = ${tc.m2}\\text{ kg}$ touch on a frictionless surface. A horizontal force of $${tc.F}\\text{ N}$ is applied on $m_1$ pushing it into $m_2$. The contact force between them is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const T = tc.ask === 'T1' ? tc.m1 * a : (tc.m1 + tc.m2) * a;
        const stringDesc = tc.ask === 'T1' ? 'between $m_1$ and $m_2$' : 'between $m_2$ and $m_3$';
        const pulledMass = tc.ask === 'T1' ? tc.m1 : (tc.m1 + tc.m2);
        const sol = `$a = \\frac{${tc.F}}{${tc.m1}+${tc.m2}+${tc.m3}} = ${fmt(a)}\\text{ m/s}^2$. Tension ${stringDesc} pulls mass $${pulledMass}\\text{ kg}$, so $T = ${pulledMass}\\times ${fmt(a)} = ${fmt(T)}\\text{ N}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `Three blocks $m_1 = ${tc.m1}\\text{ kg}$, $m_2 = ${tc.m2}\\text{ kg}$, and $m_3 = ${tc.m3}\\text{ kg}$ are linked in a line by light strings on a smooth horizontal table and pulled from $m_3$ with $F = ${tc.F}\\text{ N}$. Find the tension in the string ${stringDesc} (in $\\text{N}$).`, answer: T, solution: sol });
        } else {
          const opts = numericOptions(T, 'N', [0.5, 1.5, 2, 0.75]);
          mcq({ diff: 'Easy', question: `Three blocks $m_1 = ${tc.m1}\\text{ kg}$, $m_2 = ${tc.m2}\\text{ kg}$, and $m_3 = ${tc.m3}\\text{ kg}$ connected by light strings lie on a frictionless horizontal surface. A force $F = ${tc.F}\\text{ N}$ pulls $m_3$. The tension in the string ${stringDesc} is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 3: Impulse & Force-Time Graph / Wall Rebound (9 Qs: 6 MCQ, 3 Num) ---
    const impCases = [
      { mode: 'tri', Fmax: 40, T: 0.4, m: 2, isNum: false },
      { mode: 'tri', Fmax: 60, T: 0.5, m: 3, isNum: false },
      { mode: 'tri', Fmax: 100, T: 0.2, m: 2, isNum: false },
      { mode: 'wall', m: 0.5, v: 20, dt: 0.05, isNum: false },
      { mode: 'wall', m: 0.2, v: 15, dt: 0.02, isNum: false },
      { mode: 'wall', m: 0.4, v: 25, dt: 0.1, isNum: false },
      { mode: 'tri', Fmax: 80, T: 0.5, m: 4, isNum: true },
      { mode: 'wall', m: 0.5, v: 12, dt: 0.04, isNum: true },
      { mode: 'wall', m: 0.3, v: 10, dt: 0.03, isNum: true }
    ];
    impCases.forEach((tc) => {
      if (tc.mode === 'tri') {
        const J = 0.5 * tc.Fmax * tc.T;
        const v = J / tc.m;
        const sol = `Impulse $J = \\text{Area of triangle} = \\frac{1}{2} F_{\\max} T = \\frac{1}{2}(${tc.Fmax})(${tc.T}) = ${fmt(J)}\\text{ N}\\cdot\\text{s}$. Final velocity $v = J/m = ${fmt(J)}/${tc.m} = ${fmt(v)}\\text{ m/s}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `A $${tc.m}\\text{ kg}$ block initially at rest experiences a triangular force pulse of peak force $${tc.Fmax}\\text{ N}$ lasting $${tc.T}\\text{ s}$. Find its final speed (in $\\text{m/s}$).`, answer: v, solution: sol });
        } else {
          const opts = numericOptions(v, 'm/s', [0.5, 2, 1.5, 0.25]);
          mcq({ diff: 'Easy', question: `A triangular force-time pulse with peak force $${tc.Fmax}\\text{ N}$ and total duration $${tc.T}\\text{ s}$ acts on a $${tc.m}\\text{ kg}$ body initially at rest. The speed gained by the body is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const Favg = (2 * tc.m * tc.v) / tc.dt;
        const sol = `Change in momentum $|\\Delta p| = 2mv = 2(${tc.m})(${tc.v}) = ${fmt(2 * tc.m * tc.v)}\\text{ kg}\\cdot\\text{m/s}$. Average force $F_{\\text{avg}} = \\frac{\\Delta p}{\\Delta t} = \\frac{${fmt(2 * tc.m * tc.v)}}{${tc.dt}} = ${fmt(Favg)}\\text{ N}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `A ball of mass $${tc.m}\\text{ kg}$ strikes a rigid wall normally at $${tc.v}\\text{ m/s}$ and rebounds with the same speed. If contact lasts $${tc.dt}\\text{ s}$, find the average force exerted by the wall (in $\\text{N}$).`, answer: Favg, solution: sol });
        } else {
          const opts = numericOptions(Favg, 'N', [0.5, 2, 1.5, 0.25]);
          mcq({ diff: 'Easy', question: `A $${tc.m}\\text{ kg}$ ball hits a vertical wall perpendicularly at $${tc.v}\\text{ m/s}$ and rebounds elastically with the same speed in $${tc.dt}\\text{ s}$. The average force on the wall is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 4: Rocket Thrust & Initial Acceleration (9 Qs: 6 MCQ, 3 Num) ---
    const rocketCases = [
      { m: 500, u: 1000, r: 10, ask: 'a', isNum: false },
      { m: 1000, u: 2000, r: 15, ask: 'a', isNum: false },
      { m: 600, u: 1200, r: 8, ask: 'a', isNum: false },
      { m: 2000, u: 1500, r: 20, ask: 'a', isNum: false },
      { m: 1000, u: 500, aReq: 10, ask: 'r', isNum: false },
      { m: 800, u: 400, aReq: 15, ask: 'r', isNum: false },
      { m: 400, u: 800, r: 10, ask: 'a', isNum: true },
      { m: 1200, u: 600, aReq: 10, ask: 'r', isNum: true },
      { m: 500, u: 1500, r: 5, ask: 'a', isNum: true }
    ];
    rocketCases.forEach((tc) => {
      const g = 10;
      if (tc.ask === 'a') {
        const a = (tc.u * tc.r) / tc.m - g;
        const sol = `Thrust $F = u\\frac{dm}{dt} = ${tc.u}\\times ${tc.r} = ${tc.u * tc.r}\\text{ N}$. Upward acceleration $a = \\frac{F}{m} - g = \\frac{${tc.u * tc.r}}{${tc.m}} - 10 = ${fmt(a)}\\text{ m/s}^2$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `A rocket of initial mass $${tc.m}\\text{ kg}$ ejects exhaust gases vertically downward at relative speed $${tc.u}\\text{ m/s}$ and rate $${tc.r}\\text{ kg/s}$. Taking $g = 10\\text{ m/s}^2$, find its initial upward acceleration (in $\\text{m/s}^2$).`, answer: a, solution: sol });
        } else {
          const opts = numericOptions(a, 'm/s^2', [0.5, 1.5, 2, 0.8]);
          mcq({ diff: 'Moderate', question: `A $${tc.m}\\text{ kg}$ rocket burns fuel at $${tc.r}\\text{ kg/s}$ with exhaust speed $${tc.u}\\text{ m/s}$ relative to the rocket ($g = 10\\text{ m/s}^2$). Its initial upward acceleration is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const r = (tc.m * (g + tc.aReq)) / tc.u;
        const sol = `$u\\frac{dm}{dt} = m(g + a) \\Rightarrow \\frac{dm}{dt} = \\frac{${tc.m}(10 + ${tc.aReq})}{${tc.u}} = ${fmt(r)}\\text{ kg/s}$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `A rocket of mass $${tc.m}\\text{ kg}$ is to be launched vertically with an initial upward acceleration of $${tc.aReq}\\text{ m/s}^2$. If exhaust gas exits at $${tc.u}\\text{ m/s}$ relative to the rocket ($g = 10\\text{ m/s}^2$), find the required fuel burn rate (in $\\text{kg/s}$).`, answer: r, solution: sol });
        } else {
          const opts = numericOptions(r, 'kg/s', [0.5, 2, 1.5, 0.75]);
          mcq({ diff: 'Moderate', question: `A $${tc.m}\\text{ kg}$ rocket needs an initial upward acceleration of $${tc.aReq}\\text{ m/s}^2$ ($g = 10\\text{ m/s}^2$). For exhaust speed $${tc.u}\\text{ m/s}$, the required fuel consumption rate is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 5: Lift / Elevator Apparent Weight (9 Qs: 7 MCQ, 2 Num) ---
    const liftCases = [
      { m: 60, a: 2, dir: 'up', isNum: false },
      { m: 50, a: 4, dir: 'down', isNum: false },
      { m: 80, a: 2.5, dir: 'up', isNum: false },
      { m: 70, a: 3, dir: 'down', isNum: false },
      { m: 40, a: 5, dir: 'up', isNum: false },
      { m: 65, a: 2, dir: 'down', isNum: false },
      { m: 55, a: 0, dir: 'const', isNum: false },
      { m: 60, a: 5, dir: 'up', isNum: true },
      { m: 75, a: 2, dir: 'down', isNum: true }
    ];
    liftCases.forEach((tc) => {
      const g = 10;
      const N = tc.dir === 'up' ? tc.m * (g + tc.a) : tc.dir === 'down' ? tc.m * (g - tc.a) : tc.m * g;
      const motionTxt = tc.dir === 'up'
        ? `accelerating upward at $${tc.a}\\text{ m/s}^2$`
        : tc.dir === 'down'
          ? `accelerating downward at $${tc.a}\\text{ m/s}^2$`
          : 'moving upward at a constant velocity of $5\\text{ m/s}$';
      const sol = tc.dir === 'up'
        ? `$N = m(g + a) = ${tc.m}(10 + ${tc.a}) = ${fmt(N)}\\text{ N}$.`
        : tc.dir === 'down'
          ? `$N = m(g - a) = ${tc.m}(10 - ${tc.a}) = ${fmt(N)}\\text{ N}$.`
          : `Constant velocity implies $a = 0$, so $N = mg = ${tc.m}\\times 10 = ${fmt(N)}\\text{ N}$.`;
      if (tc.isNum) {
        num({ diff: 'Easy', question: `A person of mass $${tc.m}\\text{ kg}$ stands on a weighing scale in an elevator ${motionTxt} ($g = 10\\text{ m/s}^2$). Find the apparent weight (normal reaction) in $\\text{N}$.`, answer: N, solution: sol });
      } else {
        const opts = numericOptions(N, 'N', [0.75, 1.25, 0.5, 1.5]);
        mcq({ diff: 'Easy', question: `A $${tc.m}\\text{ kg}$ person stands inside a lift ${motionTxt} ($g = 10\\text{ m/s}^2$). The normal reaction exerted by the lift floor is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 6: Horizontal Rough Surface Friction (Static vs Kinetic Trap!) (9 Qs: 6 MCQ, 3 Num) ---
    const hFricCases = [
      { m: 5, mu: 0.4, F: 15, ask: 'f', isNum: false },
      { m: 4, mu: 0.5, F: 30, ask: 'a', isNum: false },
      { m: 10, mu: 0.3, F: 50, ask: 'a', isNum: false },
      { m: 6, mu: 0.5, F: 24, ask: 'f', isNum: false },
      { m: 8, mu: 0.25, F: 36, ask: 'a', isNum: false },
      { m: 5, mu: 0.6, F: 20, ask: 'f', isNum: false },
      { m: 5, mu: 0.2, F: 25, ask: 'a', isNum: true },
      { m: 10, mu: 0.4, F: 28, ask: 'f', isNum: true },
      { m: 4, mu: 0.25, F: 26, ask: 'a', isNum: true }
    ];
    hFricCases.forEach((tc) => {
      const g = 10;
      const fmax = tc.mu * tc.m * g;
      if (tc.ask === 'f') {
        const f = Math.min(tc.F, fmax);
        const sol = `Limiting friction $f_{\\max} = \\mu mg = ${tc.mu}(${tc.m})(10) = ${fmt(fmax)}\\text{ N}$. Since applied force $F = ${tc.F}\\text{ N} < f_{\\max}$, the block stays at rest and static friction $f = F = ${fmt(f)}\\text{ N}$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `A $${tc.m}\\text{ kg}$ block rests on a rough horizontal floor ($\\mu_s = ${tc.mu}$, $g = 10\\text{ m/s}^2$). A horizontal force of $${tc.F}\\text{ N}$ is applied to it. Find the frictional force acting on the block (in $\\text{N}$).`, answer: f, solution: sol });
        } else {
          mcq({
            diff: 'Moderate',
            question: `A block of mass $${tc.m}\\text{ kg}$ sits on a rough horizontal floor ($\\mu = ${tc.mu}$, $g = 10\\text{ m/s}^2$). If pulled horizontally with $${tc.F}\\text{ N}$, the friction force on the block is:`,
            correct: `$${fmt(f)}\\text{ N}$`,
            distractors: [`$${fmt(fmax)}\\text{ N}$`, `$${fmt(fmax - tc.F)}\\text{ N}$`, `$0\\text{ N}$`],
            solution: sol
          });
        }
      } else {
        const a = (tc.F - fmax) / tc.m;
        const sol = `Kinetic friction $f_k = \\mu mg = ${fmt(fmax)}\\text{ N}$. Since $F = ${tc.F}\\text{ N} > f_k$, acceleration $a = \\frac{F - f_k}{m} = \\frac{${tc.F} - ${fmt(fmax)}}{${tc.m}} = ${fmt(a)}\\text{ m/s}^2$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `A horizontal force of $${tc.F}\\text{ N}$ pulls a $${tc.m}\\text{ kg}$ block along a rough horizontal floor ($\\mu = ${tc.mu}$, $g = 10\\text{ m/s}^2$). Find its acceleration (in $\\text{m/s}^2$).`, answer: a, solution: sol });
        } else {
          const opts = numericOptions(a, 'm/s^2', [0.5, 1.5, 2, 0.75]);
          mcq({ diff: 'Easy', question: `A $${tc.m}\\text{ kg}$ block is pulled across a rough horizontal floor ($\\mu = ${tc.mu}$, $g = 10\\text{ m/s}^2$) by a $${tc.F}\\text{ N}$ horizontal force. Its acceleration is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 7: Rough Inclined Plane (9 Qs: 6 MCQ, 3 Num) ---
    const incCases = [
      { m: 5, deg: 37, mu: 0.25, ask: 'aDown', isNum: false },
      { m: 10, deg: 53, mu: 0.5, ask: 'aDown', isNum: false },
      { m: 4, deg: 37, mu: 0.5, ask: 'aDown', isNum: false },
      { m: 5, deg: 37, mu: 0.25, ask: 'Fup', isNum: false },
      { m: 10, deg: 53, mu: 0.5, ask: 'Fup', isNum: false },
      { m: 5, deg: 53, mu: 0.25, ask: 'aDown', isNum: false },
      { m: 10, deg: 37, mu: 0.25, ask: 'aDown', isNum: true },
      { m: 5, deg: 37, mu: 0.5, ask: 'Fup', isNum: true },
      { m: 4, deg: 53, mu: 0.5, ask: 'aDown', isNum: true }
    ];
    const trig345 = { 37: { s: 0.6, c: 0.8 }, 53: { s: 0.8, c: 0.6 } };
    incCases.forEach((tc) => {
      const g = 10;
      const tr = trig345[tc.deg];
      if (tc.ask === 'aDown') {
        const a = g * (tr.s - tc.mu * tr.c);
        const sol = `$a = g(\\sin ${tc.deg}^\\circ - \\mu\\cos ${tc.deg}^\\circ) = 10(${tr.s} - ${tc.mu}\\times ${tr.c}) = ${fmt(a)}\\text{ m/s}^2$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `A $${tc.m}\\text{ kg}$ block slides down a rough plane inclined at $${tc.deg}^\\circ$ to the horizontal ($\\mu = ${tc.mu}$, $g = 10\\text{ m/s}^2$). Find its downward acceleration (in $\\text{m/s}^2$).`, answer: a, solution: sol });
        } else {
          const opts = numericOptions(a, 'm/s^2', [0.5, 1.5, 2, 0.75]);
          mcq({ diff: 'Moderate', question: `A block of mass $${tc.m}\\text{ kg}$ is released from rest on a rough incline of angle $${tc.deg}^\\circ$ ($\\mu = ${tc.mu}$, $g = 10\\text{ m/s}^2$). Its acceleration down the plane is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const Fup = tc.m * g * (tr.s + tc.mu * tr.c);
        const sol = `To move up at constant speed, $F = mg(\\sin ${tc.deg}^\\circ + \\mu\\cos ${tc.deg}^\\circ) = ${tc.m}(10)(${tr.s} + ${tc.mu}\\times ${tr.c}) = ${fmt(Fup)}\\text{ N}$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `Find the force parallel to a $${tc.deg}^\\circ$ rough incline ($\\mu = ${tc.mu}$, $g = 10\\text{ m/s}^2$) required to push a $${tc.m}\\text{ kg}$ block up the plane at constant velocity (in $\\text{N}$).`, answer: Fup, solution: sol });
        } else {
          const opts = numericOptions(Fup, 'N', [0.5, 1.5, 0.75, 1.25]);
          mcq({ diff: 'Moderate', question: `A $${tc.m}\\text{ kg}$ block is pushed up a $${tc.deg}^\\circ$ rough incline ($\\mu = ${tc.mu}$, $g = 10\\text{ m/s}^2$) at uniform velocity by a force parallel to the incline. The required force is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 8: Block-on-Block Maximum Force Without Slipping (9 Qs: 6 MCQ, 3 Num) ---
    const bobCases = [
      { m1: 2, m2: 4, mu: 0.3, on: 'lower', isNum: false },
      { m1: 3, m2: 5, mu: 0.4, on: 'lower', isNum: false },
      { m1: 2, m2: 6, mu: 0.5, on: 'lower', isNum: false },
      { m1: 2, m2: 4, mu: 0.4, on: 'upper', isNum: false },
      { m1: 3, m2: 6, mu: 0.5, on: 'upper', isNum: false },
      { m1: 4, m2: 4, mu: 0.3, on: 'upper', isNum: false },
      { m1: 4, m2: 6, mu: 0.25, on: 'lower', isNum: true },
      { m1: 2, m2: 2, mu: 0.4, on: 'upper', isNum: true },
      { m1: 5, m2: 5, mu: 0.2, on: 'lower', isNum: true }
    ];
    bobCases.forEach((tc) => {
      const g = 10;
      const Fmax = tc.on === 'lower'
        ? tc.mu * (tc.m1 + tc.m2) * g
        : tc.mu * tc.m1 * g * (1 + tc.m1 / tc.m2);
      const sol = tc.on === 'lower'
        ? `Max acceleration of upper block $m_1$ via friction is $a_{\\max} = \\mu g = ${fmt(tc.mu * g)}\\text{ m/s}^2$. Hence $F_{\\max} = (m_1 + m_2)a_{\\max} = (${tc.m1}+${tc.m2})(${fmt(tc.mu * g)}) = ${fmt(Fmax)}\\text{ N}$.`
        : `Max friction driving lower block $m_2$ is $f_{\\max} = \\mu m_1 g$, giving $a_{\\max} = \\frac{\\mu m_1 g}{m_2}$. Hence $F_{\\max} = (m_1 + m_2)a_{\\max} = \\mu m_1 g\\left(1 + \\frac{m_1}{m_2}\\right) = ${fmt(Fmax)}\\text{ N}$.`;
      const target = tc.on === 'lower' ? `lower block ($m_2 = ${tc.m2}\\text{ kg}$)` : `upper block ($m_1 = ${tc.m1}\\text{ kg}$)`;
      if (tc.isNum) {
        num({ diff: 'Hard', question: `A block $m_1 = ${tc.m1}\\text{ kg}$ rests on top of a block $m_2 = ${tc.m2}\\text{ kg}$ on a smooth horizontal floor. Coefficient of static friction between the blocks is $\\mu = ${tc.mu}$ ($g = 10\\text{ m/s}^2$). Find the maximum horizontal force applied to the ${target} so both blocks move together without slipping (in $\\text{N}$).`, answer: Fmax, solution: sol });
      } else {
        const opts = numericOptions(Fmax, 'N', [0.5, 1.5, 2, 0.75]);
        mcq({ diff: 'Hard', question: `Block $m_1 = ${tc.m1}\\text{ kg}$ is placed over $m_2 = ${tc.m2}\\text{ kg}$ on a frictionless table, with $\\mu = ${tc.mu}$ between the blocks ($g = 10\\text{ m/s}^2$). The maximum horizontal force applied on the ${target} so that they move together is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 9: Circular Curve Friction & Ideal Banking (9 Qs: 7 MCQ, 2 Num) ---
    const bankCases = [
      { mode: 'flat', R: 40, mu: 0.4, isNum: false },
      { mode: 'flat', R: 50, mu: 0.5, isNum: false },
      { mode: 'flat', R: 90, mu: 0.4, isNum: false },
      { mode: 'flat', R: 160, mu: 0.4, isNum: false },
      { mode: 'bank', R: 40, tanT: 0.9, isNum: false },
      { mode: 'bank', R: 100, tanT: 0.25, isNum: false },
      { mode: 'bank', R: 80, tanT: 0.45, isNum: false },
      { mode: 'flat', R: 25, mu: 0.4, isNum: true },
      { mode: 'bank', R: 120, tanT: 0.3, isNum: true }
    ];
    bankCases.forEach((tc) => {
      const g = 10;
      if (tc.mode === 'flat') {
        const v = Math.sqrt(tc.mu * tc.R * g);
        const sol = `$v_{\\max} = \\sqrt{\\mu R g} = \\sqrt{${tc.mu} \\times ${tc.R} \\times 10} = \\sqrt{${fmt(tc.mu * tc.R * g)}} = ${fmt(v)}\\text{ m/s}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `A car negotiates an unbanked circular turn of radius $${tc.R}\\text{ m}$ with tire-road static friction coefficient $\\mu = ${tc.mu}$ ($g = 10\\text{ m/s}^2$). Find the maximum safe speed (in $\\text{m/s}$).`, answer: v, solution: sol });
        } else {
          const opts = numericOptions(v, 'm/s', [0.5, 1.5, 2, 0.75]);
          mcq({ diff: 'Easy', question: `The maximum safe speed of a vehicle on a flat circular road of radius $${tc.R}\\text{ m}$ with $\\mu_s = ${tc.mu}$ ($g = 10\\text{ m/s}^2$) is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const v = Math.sqrt(tc.R * g * tc.tanT);
        const sol = `For zero friction on a banked turn, $v = \\sqrt{R g \\tan\\theta} = \\sqrt{${tc.R}\\times 10 \\times ${tc.tanT}} = ${fmt(v)}\\text{ m/s}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `A frictionless circular track of radius $${tc.R}\\text{ m}$ is banked at angle $\\theta$ with $\\tan\\theta = ${tc.tanT}$ ($g = 10\\text{ m/s}^2$). Find the design speed requiring no lateral friction (in $\\text{m/s}$).`, answer: v, solution: sol });
        } else {
          const opts = numericOptions(v, 'm/s', [0.5, 1.5, 2, 0.75]);
          mcq({ diff: 'Easy', question: `A curved road of radius $${tc.R}\\text{ m}$ is banked such that $\\tan\\theta = ${tc.tanT}$ ($g = 10\\text{ m/s}^2$). The optimum speed for zero wear on tires is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 10: Horizontal Table-Pulley System & Spring-Cut Acceleration (9 Qs: 6 MCQ, 3 Num) ---
    const tblCases = [
      { mode: 'table', M: 6, m: 4, mu: 0, ask: 'a', isNum: false },
      { mode: 'table', M: 8, m: 2, mu: 0, ask: 'T', isNum: false },
      { mode: 'table', M: 5, m: 5, mu: 0.2, ask: 'a', isNum: false },
      { mode: 'table', M: 6, m: 4, mu: 0.25, ask: 'a', isNum: false },
      { mode: 'table', M: 4, m: 6, mu: 0.5, ask: 'a', isNum: false },
      { mode: 'cut', m1: 2, m2: 4, isNum: false },
      { mode: 'table', M: 3, m: 2, mu: 0, ask: 'T', isNum: true },
      { mode: 'table', M: 8, m: 2, mu: 0.1, ask: 'a', isNum: true },
      { mode: 'cut', m1: 2, m2: 6, isNum: true }
    ];
    tblCases.forEach((tc) => {
      const g = 10;
      if (tc.mode === 'table') {
        const a = ((tc.m - tc.mu * tc.M) * g) / (tc.M + tc.m);
        const T = tc.m * (g - a);
        const val = tc.ask === 'a' ? a : T;
        const unit = tc.ask === 'a' ? 'm/s^2' : 'N';
        const fricTxt = tc.mu === 0 ? 'a smooth horizontal table' : `a rough horizontal table ($\\mu = ${tc.mu}$)`;
        const sol = `$a = \\frac{(m - \\mu M)g}{M + m} = \\frac{(${tc.m} - ${tc.mu}\\times ${tc.M})10}{${tc.M + tc.m}} = ${fmt(a)}\\text{ m/s}^2$` + (tc.ask === 'T' ? `, and $T = m(g - a) = ${tc.m}(10 - ${fmt(a)}) = ${fmt(T)}\\text{ N}$.` : '.');
        const label = tc.ask === 'a' ? 'acceleration of the system' : 'tension in the string';
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `A block of mass $M = ${tc.M}\\text{ kg}$ on ${fricTxt} is connected via a light string over a frictionless edge pulley to a hanging mass $m = ${tc.m}\\text{ kg}$ ($g = 10\\text{ m/s}^2$). Find the ${label} (in $\\text{${unit}}$).`, answer: val, solution: sol });
        } else {
          const opts = numericOptions(val, unit, [0.5, 1.5, 2, 0.75]);
          mcq({ diff: 'Moderate', question: `Mass $M = ${tc.M}\\text{ kg}$ on ${fricTxt} is tied by a light string over a smooth pulley to a hanging mass $m = ${tc.m}\\text{ kg}$ ($g = 10\\text{ m/s}^2$). The ${label} is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const aUp = (tc.m2 / tc.m1) * g;
        const sol = `Before cutting the lower string, spring tension is $(m_1 + m_2)g = ${tc.m1 + tc.m2}g$. Immediately after cutting the string, the spring still pulls upward with $(m_1+m_2)g$ while $m_1$ has weight $m_1 g$, so $a_1 = \\frac{(m_1+m_2)g - m_1 g}{m_1} = \\frac{m_2}{m_1}g = ${fmt(aUp)}\\text{ m/s}^2$.`;
        if (tc.isNum) {
          num({ diff: 'Hard', question: `Block $m_1 = ${tc.m1}\\text{ kg}$ hangs from a ceiling by a light spring, and $m_2 = ${tc.m2}\\text{ kg}$ hangs below $m_1$ by a light string ($g = 10\\text{ m/s}^2$). Immediately after the string between them is cut, find the upward acceleration of $m_1$ (in $\\text{m/s}^2$).`, answer: aUp, solution: sol });
        } else {
          const opts = numericOptions(aUp, 'm/s^2', [0.5, 1.5, 2, 0.25]);
          mcq({ diff: 'Hard', question: `Mass $m_1 = ${tc.m1}\\text{ kg}$ is suspended from a ceiling by a spring, and $m_2 = ${tc.m2}\\text{ kg}$ hangs below $m_1$ via a string ($g = 10\\text{ m/s}^2$). Instantly after cutting the lower string, the upward acceleration of $m_1$ is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    return out;
  },

  // =========================================================================
  // 4. WORK, ENERGY, POWER & CIRCULAR MOTION (phy-wep)
  // =========================================================================
  'phy-wep': () => {
    const { out, mcq, num } = makeChapterHelper('phy-wep');

    // --- 18 Hand-crafted 2026/2025 Conceptual, Statement & Trap MCQs ---
    const conceptual = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
        question: 'Statement I: Work done by static friction on a body is always zero. Statement II: Work done by a conservative force around any closed path is always zero.',
        correct: 'Statement I is false but Statement II is true',
        distractors: [
          'Both Statement I and Statement II are true',
          'Statement I is true but Statement II is false',
          'Both Statement I and Statement II are false'
        ],
        solution: 'Static friction can do positive or negative work on individual bodies (e.g., an upper block accelerated by static friction in the ground frame), though the net work by an action-reaction static friction pair is zero. Conservative force work over a closed loop is identically zero.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'A particle moves in a uniform circular path of radius $R$ with speed $v$. The work done by the centripetal force in completing one quarter of the circle is:',
        correct: 'Zero',
        distractors: ['$\\frac{\\pi m v^2}{2}$', '$m v^2$', '$\\frac{m v^2}{2}$'],
        solution: 'Centripetal force is always perpendicular to the instantaneous displacement $d\\vec{r}$, so $dW = \\vec{F}_c \\cdot d\\vec{r} = 0$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
        question: 'A bob of mass $m$ tied to a light string of length $L$ is whirled in a vertical circle. To just complete the full vertical circle, the minimum speeds at the lowest and highest points must be respectively:',
        correct: '$\\sqrt{5gL}$ and $\\sqrt{gL}$',
        distractors: [
          '$\\sqrt{4gL}$ and $0$',
          '$\\sqrt{3gL}$ and $\\sqrt{gL}$',
          '$\\sqrt{5gL}$ and $0$'
        ],
        solution: 'At the top, $T_{\\text{top}} = 0 \\Rightarrow v_{\\text{top}} = \\sqrt{gL}$. By energy conservation, $v_{\\text{bot}}^2 = v_{\\text{top}}^2 + 4gL = 5gL \\Rightarrow v_{\\text{bot}} = \\sqrt{5gL}$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'If the string in a vertical circle is replaced by a LIGHT RIGID ROD of length $L$, the minimum speed at the lowest point required to just complete the vertical circle is:',
        correct: '$\\sqrt{4gL}$',
        distractors: ['$\\sqrt{5gL}$', '$\\sqrt{2gL}$', '$\\sqrt{3gL}$'],
        solution: 'A rigid rod can provide outward support at the top, so $v_{\\text{top}} = 0$ suffices. Energy conservation gives $\\frac{1}{2}mv_{\\text{bot}}^2 = mg(2L) \\Rightarrow v_{\\text{bot}} = \\sqrt{4gL}$.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
        question: 'For a particle in a vertical circular motion tied to a string, regardless of its speed (provided it completes the circle), the difference between tension at the lowest point $T_B$ and highest point $T_T$ is always:',
        correct: '$6mg$',
        distractors: ['$2mg$', '$4mg$', '$5mg$'],
        solution: '$T_B = \\frac{mv_B^2}{L} + mg$ and $T_T = \\frac{mv_T^2}{L} - mg$. Using $v_B^2 - v_T^2 = 4gL$, we get $T_B - T_T = \\frac{m(4gL)}{L} + 2mg = 6mg$.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'At a position of STABLE equilibrium for a 1D conservative system with potential energy $U(x)$, which conditions must hold?',
        correct: '$\\frac{dU}{dx} = 0$ and $\\frac{d^2U}{dx^2} > 0$',
        distractors: [
          '$\\frac{dU}{dx} = 0$ and $\\frac{d^2U}{dx^2} < 0$',
          '$\\frac{dU}{dx} = 0$ and $\\frac{d^2U}{dx^2} = 0$',
          '$\\frac{dU}{dx} > 0$ and $\\frac{d^2U}{dx^2} > 0$'
        ],
        solution: 'Equilibrium requires zero net force ($F = -dU/dx = 0$), and stability requires a local minimum of $U(x)$, i.e., $d^2U/dx^2 > 0$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
        question: 'A machine delivers constant mechanical power $P$ to a body of mass $m$ starting from rest on a frictionless track. The displacement $x$ of the body varies with time $t$ as:',
        correct: '$x \\propto t^{3/2}$',
        distractors: ['$x \\propto t^{1/2}$', '$x \\propto t^2$', '$x \\propto t$'],
        solution: '$\\frac{1}{2}mv^2 = Pt \\Rightarrow v = \\sqrt{\\frac{2P}{m}} t^{1/2}$. Integrating gives $x = \\frac{2}{3}\\sqrt{\\frac{2P}{m}} t^{3/2} \\propto t^{3/2}$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'Two springs of force constants $k_1$ and $k_2$ ($k_1 > k_2$) are stretched by the SAME FORCE $F$. The ratio of elastic potential energy stored $U_1 : U_2$ is:',
        correct: '$k_2 : k_1$',
        distractors: ['$k_1 : k_2$', '$k_2^2 : k_1^2$', '$1 : 1$'],
        solution: 'For the same force $F$, $U = \\frac{F^2}{2k} \\propto \\frac{1}{k}$. Thus $U_1 / U_2 = k_2 / k_1$ (the softer spring stores more energy!).'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'Two springs of stiffness $k_1$ and $k_2$ ($k_1 > k_2$) are stretched by the SAME EXTENSION $x$. Which spring stores more elastic potential energy?',
        correct: 'The stiffer spring ($k_1$), in the ratio $k_1 : k_2$',
        distractors: [
          'The softer spring ($k_2$), in the ratio $k_2 : k_1$',
          'Both store equal potential energy',
          'Depends on the mass attached'
        ],
        solution: 'For equal extension $x$, $U = \\frac{1}{2}kx^2 \\propto k$, so the stiffer spring stores more energy in the ratio $k_1 : k_2$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'Two bodies of masses $m$ and $4m$ have equal kinetic energies. The ratio of the magnitudes of their linear momenta $p_1 : p_2$ is:',
        correct: '$1 : 2$',
        distractors: ['$1 : 4$', '$2 : 1$', '$4 : 1$'],
        solution: 'Since $p = \\sqrt{2mK}$, for equal $K$ we have $p_1/p_2 = \\sqrt{m/(4m)} = 1/2$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'The work-energy theorem ($W_{\\text{all}} = \\Delta K$) is valid:',
        correct: 'In both inertial and non-inertial frames (provided work done by pseudo forces is included in non-inertial frames)',
        distractors: [
          'Only when all forces are conservative',
          'Only in inertial frames',
          'Only for constant forces'
        ],
        solution: 'The work-energy theorem holds universally for conservative, non-conservative, external, internal, and (in non-inertial frames) pseudo forces.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'A particle slides down from the top of a smooth fixed hemisphere of radius $R$ starting from rest. The angle $\\theta$ with the vertical at which it leaves contact with the hemisphere satisfies:',
        correct: '$\\cos\\theta = \\frac{2}{3}$',
        distractors: ['$\\cos\\theta = \\frac{1}{3}$', '$\\cos\\theta = \\frac{1}{2}$', '$\\sin\\theta = \\frac{2}{3}$'],
        solution: 'At loss of contact ($N=0$), $mg\\cos\\theta = mv^2/R$ and $v^2 = 2gR(1 - \\cos\\theta)$. Substituting gives $\\cos\\theta = 2(1 - \\cos\\theta) \\Rightarrow \\cos\\theta = 2/3$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'Which of the following force fields $\\vec{F}$ is CONSERVATIVE?',
        correct: '$\\vec{F} = (2xy)\\hat{i} + (x^2 + 3y^2)\\hat{j}$',
        distractors: [
          '$\\vec{F} = y\\hat{i} - x\\hat{j}$',
          '$\\vec{F} = (x^2y)\\hat{i} + (xy^2)\\hat{j}$',
          '$\\vec{F} = (2x + y)\\hat{i} + (2x)\\hat{j}$'
        ],
        solution: 'A 2D force is conservative iff $\\frac{\\partial F_x}{\\partial y} = \\frac{\\partial F_y}{\\partial x}$. For $(2xy)\\hat{i} + (x^2+3y^2)\\hat{j}$, both partial derivatives equal $2x$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'The total work done by all internal forces of a rigid body during any displacement is:',
        correct: 'Always zero',
        distractors: [
          'Always positive',
          'Equal to the change in rotational kinetic energy',
          'Equal to the negative of potential energy'
        ],
        solution: 'In a rigid body, the distance between every pair of particles remains fixed, so the net work done by internal action-reaction pairs is identically zero.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'A particle moves in a circle with speed increasing at a constant rate $a_t$. The angle $\\phi$ between its net acceleration vector and velocity vector is:',
        correct: 'Acute ($0 < \\phi < 90^\\circ$) and increases with time',
        distractors: [
          'Always $90^\\circ$',
          'Always $0^\\circ$',
          'Obtuse ($90^\\circ < \\phi < 180^\\circ$)'
        ],
        solution: '$\\tan\\phi = a_c / a_t = v^2 / (R a_t)$. Since $a_t > 0$ and $a_c > 0$, $\\phi$ is acute; as $v$ increases, $a_c$ increases so $\\phi$ approaches $90^\\circ$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Easy',
        question: 'For a conical pendulum of length $L$ making a constant angle $\\theta$ with the vertical, the time period $T$ is:',
        correct: '$2\\pi\\sqrt{\\frac{L\\cos\\theta}{g}}$',
        distractors: [
          '$2\\pi\\sqrt{\\frac{L}{g}}$',
          '$2\\pi\\sqrt{\\frac{L\\sin\\theta}{g}}$',
          '$2\\pi\\sqrt{\\frac{L}{g\\cos\\theta}}$'
        ],
        solution: 'Balancing forces gives $T_s\\cos\\theta = mg$ and $T_s\\sin\\theta = m\\omega^2 (L\\sin\\theta) \\Rightarrow \\omega = \\sqrt{g/(L\\cos\\theta)} \\Rightarrow T = 2\\pi\\sqrt{L\\cos\\theta/g}$.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
        question: 'If the kinetic energy of a body is increased by $300\\%$, its linear momentum increases by:',
        correct: '$100\\%$',
        distractors: ['$150\\%$', '$200\\%$', '$300\\%$'],
        solution: '$K_2 = K_1 + 3K_1 = 4K_1$. Since $p \\propto \\sqrt{K}$, $p_2 = 2p_1$, which is a $100\\%$ increase.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
        question: 'For a conservative force $F(x)$ acting along the $x$-axis, the negative slope of the potential energy curve $U(x)$ vs $x$ gives:',
        correct: 'The force $F(x)$ acting on the particle',
        distractors: [
          'The kinetic energy of the particle',
          'The instantaneous power',
          'The work done per unit time'
        ],
        solution: 'By definition of potential energy for a conservative force, $F(x) = -\\frac{dU}{dx}$.'
      }
    ];
    conceptual.forEach(mcq);

    // --- Generator 1: Work Done by Vector & Variable Force F(x) (9 Qs: 6 MCQ, 3 Num) ---
    const workCases = [
      { mode: 'vec', F: [3, 4, -2], r1: [1, 2, 0], r2: [4, 5, 3], isNum: false },
      { mode: 'vec', F: [5, -3, 2], r1: [0, 1, 2], r2: [3, 5, 4], isNum: false },
      { mode: 'vec', F: [2, 6, -4], r1: [2, -1, 1], r2: [5, 2, 3], isNum: false },
      { mode: 'var', a: 3, b: 2, c: 1, x1: 0, x2: 2, isNum: false },
      { mode: 'var', a: 6, b: 4, c: 5, x1: 0, x2: 2, isNum: false },
      { mode: 'var', a: 3, b: 6, c: 2, x1: 1, x2: 3, isNum: false },
      { mode: 'vec', F: [4, -2, 5], r1: [1, 1, 1], r2: [4, 3, 5], isNum: true },
      { mode: 'var', a: 3, b: 4, c: 2, x1: 0, x2: 3, isNum: true },
      { mode: 'var', a: 6, b: 2, c: 4, x1: 1, x2: 2, isNum: true }
    ];
    workCases.forEach((tc) => {
      if (tc.mode === 'vec') {
        const dr = [tc.r2[0] - tc.r1[0], tc.r2[1] - tc.r1[1], tc.r2[2] - tc.r1[2]];
        const W = tc.F[0] * dr[0] + tc.F[1] * dr[1] + tc.F[2] * dr[2];
        const fStr = `${tc.F[0]}\\hat{i} ${tc.F[1] >= 0 ? '+' : '-'} ${Math.abs(tc.F[1])}\\hat{j} ${tc.F[2] >= 0 ? '+' : '-'} ${Math.abs(tc.F[2])}\\hat{k}`;
        const sol = `$\\Delta\\vec{r} = (${dr[0]}, ${dr[1]}, ${dr[2]})\\text{ m}$. $W = \\vec{F}\\cdot\\Delta\\vec{r} = (${tc.F[0]})(${dr[0]}) + (${tc.F[1]})(${dr[1]}) + (${tc.F[2]})(${dr[2]}) = ${fmt(W)}\\text{ J}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `A constant force $\\vec{F} = (${fStr})\\text{ N}$ displaces a particle from $(${tc.r1.join(', ')})\\text{ m}$ to $(${tc.r2.join(', ')})\\text{ m}$. Find the work done by the force (in $\\text{J}$).`, answer: W, solution: sol });
        } else {
          const opts = numericOptions(W, 'J', [0.5, 1.5, 2, -1]);
          mcq({ diff: 'Easy', question: `A particle is displaced from $(${tc.r1.join(', ')})\\text{ m}$ to $(${tc.r2.join(', ')})\\text{ m}$ under a constant force $\\vec{F} = (${fStr})\\text{ N}$. The work done is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const antideriv = (x) => (tc.a / 3) * x * x * x + (tc.b / 2) * x * x + tc.c * x;
        const W = antideriv(tc.x2) - antideriv(tc.x1);
        const sol = `$W = \\int_{${tc.x1}}^{${tc.x2}} (${tc.a}x^2 + ${tc.b}x + ${tc.c})\\,dx = \\left[${fmt(tc.a / 3)}x^3 + ${fmt(tc.b / 2)}x^2 + ${tc.c}x\\right]_{${tc.x1}}^{${tc.x2}} = ${fmt(W)}\\text{ J}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `A variable force $F(x) = (${tc.a}x^2 + ${tc.b}x + ${tc.c})\\text{ N}$ moves a particle along the $x$-axis from $x = ${tc.x1}\\text{ m}$ to $x = ${tc.x2}\\text{ m}$. Find the work done (in $\\text{J}$).`, answer: W, solution: sol });
        } else {
          const opts = numericOptions(W, 'J', [0.5, 1.5, 2, 0.75]);
          mcq({ diff: 'Easy', question: `A force $F = (${tc.a}x^2 + ${tc.b}x + ${tc.c})\\text{ N}$ acts along the $x$-axis on a particle moving from $x = ${tc.x1}\\text{ m}$ to $x = ${tc.x2}\\text{ m}$. The work done is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 2: Work-Energy Theorem (Bullet, Rough Track, Air Resistance) (9 Qs: 6 MCQ, 3 Num) ---
    const wetCases = [
      { mode: 'drop', m: 2, H: 20, v: 16, isNum: false },
      { mode: 'drop', m: 1, H: 45, v: 20, isNum: false },
      { mode: 'drop', m: 0.5, H: 40, v: 20, isNum: false },
      { mode: 'bullet', m: 0.02, u: 200, v: 100, d: 0.1, isNum: false },
      { mode: 'bullet', m: 0.05, u: 100, v: 0, d: 0.25, isNum: false },
      { mode: 'slide', m: 2, H: 5, v: 8, isNum: false },
      { mode: 'drop', m: 2, H: 10, v: 10, isNum: true },
      { mode: 'bullet', m: 0.04, u: 150, v: 50, d: 0.2, isNum: true },
      { mode: 'slide', m: 4, H: 10, v: 10, isNum: true }
    ];
    wetCases.forEach((tc) => {
      const g = 10;
      if (tc.mode === 'drop' || tc.mode === 'slide') {
        const Wres = 0.5 * tc.m * tc.v * tc.v - tc.m * g * tc.H;
        const mag = Math.abs(Wres);
        const sol = `By work-energy theorem, $W_g + W_{\\text{res}} = \\Delta K \\Rightarrow m g H + W_{\\text{res}} = \\frac{1}{2}mv^2 \\Rightarrow W_{\\text{res}} = ${fmt(0.5 * tc.m * tc.v * tc.v)} - ${fmt(tc.m * g * tc.H)} = ${fmt(Wres)}\\text{ J}$. Magnitude $= ${fmt(mag)}\\text{ J}$.`;
        const ctx = tc.mode === 'drop'
          ? `A $${tc.m}\\text{ kg}$ body dropped from rest from height $${tc.H}\\text{ m}$ hits the ground at $${tc.v}\\text{ m/s}$ ($g = 10\\text{ m/s}^2$).`
          : `A $${tc.m}\\text{ kg}$ block slides down a rough curved track of vertical height $${tc.H}\\text{ m}$ from rest and reaches the bottom at $${tc.v}\\text{ m/s}$ ($g = 10\\text{ m/s}^2$).`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `${ctx} Find the magnitude of work done against resistive/frictional forces (in $\\text{J}$).`, answer: mag, solution: sol });
        } else {
          const opts = numericOptions(Wres, 'J', [0.5, 1.5, -1, 2]);
          mcq({ diff: 'Moderate', question: `${ctx} The work done by the resistive/frictional force is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const F = (0.5 * tc.m * (tc.u * tc.u - tc.v * tc.v)) / tc.d;
        const sol = `$F\\cdot d = \\frac{1}{2}m(u^2 - v^2) \\Rightarrow F = \\frac{0.5(${tc.m})(${tc.u}^2 - ${tc.v}^2)}{${tc.d}} = ${fmt(F)}\\text{ N}$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `A bullet of mass $${tc.m * 1000}\\text{ g}$ enters a wooden plank of thickness $${tc.d * 100}\\text{ cm}$ at $${tc.u}\\text{ m/s}$ and emerges at $${tc.v}\\text{ m/s}$. Find the average resistive force offered by the plank (in $\\text{N}$).`, answer: F, solution: sol });
        } else {
          const opts = numericOptions(F, 'N', [0.5, 2, 1.5, 0.25]);
          mcq({ diff: 'Moderate', question: `A $${tc.m * 1000}\\text{ g}$ bullet moving at $${tc.u}\\text{ m/s}$ penetrates $${tc.d * 100}\\text{ cm}$ through a wooden block and leaves at $${tc.v}\\text{ m/s}$. The average resistive force is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 3: Maximum Spring Compression (Horizontal & Rough & Vertical) (9 Qs: 6 MCQ, 3 Num) ---
    const sprCases = [
      { mode: 'smooth', m: 2, v: 10, k: 200, isNum: false },
      { mode: 'smooth', m: 4, v: 6, k: 400, isNum: false },
      { mode: 'smooth', m: 1, v: 8, k: 64, isNum: false },
      { mode: 'smooth', m: 5, v: 4, k: 500, isNum: false },
      { mode: 'vert', m: 2, h: 0.4, k: 200, isNum: false },
      { mode: 'vert', m: 1, h: 0.3, k: 200, isNum: false },
      { mode: 'smooth', m: 2, v: 6, k: 800, isNum: true },
      { mode: 'smooth', m: 8, v: 5, k: 200, isNum: true },
      { mode: 'vert', m: 2, h: 0.6, k: 400, isNum: true }
    ];
    sprCases.forEach((tc) => {
      const g = 10;
      if (tc.mode === 'smooth') {
        const x = tc.v * Math.sqrt(tc.m / tc.k);
        const sol = `$\\frac{1}{2}mv^2 = \\frac{1}{2}kx^2 \\Rightarrow x = v\\sqrt{\\frac{m}{k}} = ${tc.v}\\sqrt{\\frac{${tc.m}}{${tc.k}}} = ${fmt(x, 2)}\\text{ m}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `A $${tc.m}\\text{ kg}$ block sliding at $${tc.v}\\text{ m/s}$ on a smooth horizontal floor hits a fixed massless spring of stiffness $k = ${tc.k}\\text{ N/m}$. Find the maximum compression of the spring (in $\\text{m}$).`, answer: x, solution: sol });
        } else {
          const opts = numericOptions(x, 'm', [0.5, 2, 1.5, 0.25]);
          mcq({ diff: 'Easy', question: `A $${tc.m}\\text{ kg}$ mass moving at $${tc.v}\\text{ m/s}$ collides head-on with a horizontal spring of spring constant $${tc.k}\\text{ N/m}$ on a frictionless surface. The maximum compression produced is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        // mg(h + x) = 0.5 k x^2 => 0.5 k x^2 - mg x - mgh = 0
        const A = 0.5 * tc.k;
        const B = -tc.m * g;
        const C = -tc.m * g * tc.h;
        const x = (-B + Math.sqrt(B * B - 4 * A * C)) / (2 * A);
        const sol = `By energy conservation, $mg(h + x) = \\frac{1}{2}kx^2 \\Rightarrow ${A}x^2 - ${tc.m * g}x - ${fmt(tc.m * g * tc.h)} = 0$. Solving the positive root gives $x = ${fmt(x, 2)}\\text{ m}$.`;
        if (tc.isNum) {
          num({ diff: 'Hard', question: `A $${tc.m}\\text{ kg}$ block is dropped from a height of $${tc.h}\\text{ m}$ onto the top of a vertical massless spring of stiffness $k = ${tc.k}\\text{ N/m}$ ($g = 10\\text{ m/s}^2$). Find the maximum compression of the spring (in $\\text{m}$).`, answer: x, solution: sol });
        } else {
          const opts = numericOptions(x, 'm', [0.5, 2, 1.5, 0.75]);
          mcq({ diff: 'Hard', question: `A block of mass $${tc.m}\\text{ kg}$ is released from height $${tc.h}\\text{ m}$ directly above an uncompressed vertical spring ($k = ${tc.k}\\text{ N/m}$, $g = 10\\text{ m/s}^2$). The maximum compression of the spring is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 4: Potential Energy U(x) Equilibrium & Force (9 Qs: 6 MCQ, 3 Num) ---
    const uEqCases = [
      { mode: 'poly', a: 2, b: 12, isNum: false },
      { mode: 'poly', a: 3, b: 24, isNum: false },
      { mode: 'poly', a: 5, b: 30, isNum: false },
      { mode: 'inv', A: 16, B: 8, isNum: false },
      { mode: 'inv', A: 36, B: 12, isNum: false },
      { mode: 'inv', A: 50, B: 20, isNum: false },
      { mode: 'poly', a: 4, b: 40, isNum: true },
      { mode: 'inv', A: 100, B: 25, isNum: true },
      { mode: 'inv', A: 24, B: 6, isNum: true }
    ];
    uEqCases.forEach((tc) => {
      if (tc.mode === 'poly') {
        const xeq = tc.b / (2 * tc.a);
        const sol = `Equilibrium occurs where $F = -\\frac{dU}{dx} = 0 \\Rightarrow ${2 * tc.a}x - ${tc.b} = 0 \\Rightarrow x = ${fmt(xeq)}\\text{ m}$. Since $U''(x) = ${2 * tc.a} > 0$, it is stable.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `The potential energy of a particle moving along the $x$-axis is $U(x) = ${tc.a}x^2 - ${tc.b}x + 10$ (in $\\text{J}$). Find its stable equilibrium position $x$ (in $\\text{m}$).`, answer: xeq, solution: sol });
        } else {
          const opts = numericOptions(xeq, 'm', [0.5, 2, 1.5, -1]);
          mcq({ diff: 'Easy', question: `A particle has potential energy $U(x) = ${tc.a}x^2 - ${tc.b}x + 15\\text{ J}$. The position of stable equilibrium is at $x =$`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        // U(r) = A/r^2 - B/r => dU/dr = -2A/r^3 + B/r^2 = 0 => r = 2A/B
        const req = (2 * tc.A) / tc.B;
        const sol = `$\\frac{dU}{dr} = -\\frac{2A}{r^3} + \\frac{B}{r^2} = 0 \\Rightarrow r = \\frac{2A}{B} = \\frac{2(${tc.A})}{${tc.B}} = ${fmt(req)}\\text{ m}$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `The potential energy of a two-particle system varies with separation $r$ as $U(r) = \\frac{${tc.A}}{r^2} - \\frac{${tc.B}}{r}$ (in SI units). Find the equilibrium separation $r$ (in $\\text{m}$).`, answer: req, solution: sol });
        } else {
          const opts = numericOptions(req, 'm', [0.5, 2, 0.25, 1.5]);
          mcq({ diff: 'Moderate', question: `The potential energy between two atoms is given by $U(r) = \\frac{${tc.A}}{r^2} - \\frac{${tc.B}}{r}$. The equilibrium separation $r_0$ is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 5: Vertical Circular Motion (Speeds & Tensions) (9 Qs: 6 MCQ, 3 Num) ---
    const vcCases = [
      { m: 2, L: 2, vB: 10, ask: 'TB', isNum: false },
      { m: 1, L: 1, vB: 8, ask: 'TT', isNum: false },
      { m: 2, L: 2.5, vB: 15, ask: 'TT', isNum: false },
      { m: 1, L: 5, ask: 'vmin', isNum: false },
      { m: 2, L: 0.8, ask: 'vmin', isNum: false },
      { m: 3, L: 1, vB: 10, ask: 'TB', isNum: false },
      { m: 1, L: 2, vB: 10, ask: 'TB', isNum: true },
      { m: 2, L: 1, vB: 10, ask: 'TT', isNum: true },
      { m: 1, L: 1.8, ask: 'vmin', isNum: true }
    ];
    vcCases.forEach((tc) => {
      const g = 10;
      if (tc.ask === 'vmin') {
        const vmin = Math.sqrt(5 * g * tc.L);
        const sol = `$v_{\\min} = \\sqrt{5gL} = \\sqrt{5\\times 10\\times ${tc.L}} = ${fmt(vmin)}\\text{ m/s}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `A stone of mass $${tc.m}\\text{ kg}$ is tied to a light string of length $${tc.L}\\text{ m}$ ($g = 10\\text{ m/s}^2$). Find the minimum speed at the lowest point so it just completes a vertical circle (in $\\text{m/s}$).`, answer: vmin, solution: sol });
        } else {
          const opts = numericOptions(vmin, 'm/s', [0.5, 1.5, 2, 0.8]);
          mcq({ diff: 'Easy', question: `A mass tied to a $${tc.L}\\text{ m}$ light string is whirled in a vertical circle ($g = 10\\text{ m/s}^2$). The minimum speed at the bottom to complete the loop is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else if (tc.ask === 'TB') {
        const TB = (tc.m * tc.vB * tc.vB) / tc.L + tc.m * g;
        const sol = `$T_B = \\frac{mv_B^2}{L} + mg = \\frac{${tc.m}(${tc.vB})^2}{${tc.L}} + ${tc.m}(10) = ${fmt(TB)}\\text{ N}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `A $${tc.m}\\text{ kg}$ bob on a $${tc.L}\\text{ m}$ string passes the lowest point of a vertical circle at $${tc.vB}\\text{ m/s}$ ($g = 10\\text{ m/s}^2$). Find the string tension at the lowest point (in $\\text{N}$).`, answer: TB, solution: sol });
        } else {
          const opts = numericOptions(TB, 'N', [0.5, 1.5, 0.75, 1.25]);
          mcq({ diff: 'Easy', question: `A $${tc.m}\\text{ kg}$ stone attached to a $${tc.L}\\text{ m}$ string has speed $${tc.vB}\\text{ m/s}$ at the bottom of a vertical circle ($g = 10\\text{ m/s}^2$). Tension in the string at the bottom is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const vT2 = tc.vB * tc.vB - 4 * g * tc.L;
        const TT = (tc.m * vT2) / tc.L - tc.m * g;
        const sol = `By energy conservation, $v_T^2 = v_B^2 - 4gL = ${tc.vB}^2 - 4(10)(${tc.L}) = ${fmt(vT2)}\\text{ m}^2/\\text{s}^2$. At the top, $T_T = \\frac{mv_T^2}{L} - mg = \\frac{${tc.m}(${fmt(vT2)})}{${tc.L}} - ${tc.m * g} = ${fmt(TT)}\\text{ N}$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `A $${tc.m}\\text{ kg}$ bob on a $${tc.L}\\text{ m}$ string passes the lowest point of a vertical circle with speed $${tc.vB}\\text{ m/s}$ ($g = 10\\text{ m/s}^2$). Find the tension in the string at the highest point (in $\\text{N}$).`, answer: TT, solution: sol });
        } else {
          const opts = numericOptions(TT, 'N', [0.5, 1.5, 2, 0.75]);
          mcq({ diff: 'Moderate', question: `A $${tc.m}\\text{ kg}$ bob tied to a $${tc.L}\\text{ m}$ string has speed $${tc.vB}\\text{ m/s}$ at the bottom of a vertical circle ($g = 10\\text{ m/s}^2$). The tension at the highest point is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 6: Instantaneous Power & Pump / Crane Average Power (9 Qs: 6 MCQ, 3 Num) ---
    const powCases = [
      { mode: 'dot', F: [6, 4, -2], v: [2, 3, 4], isNum: false },
      { mode: 'dot', F: [10, -5, 3], v: [4, 2, 5], isNum: false },
      { mode: 'pump', m: 600, h: 15, t: 60, isNum: false },
      { mode: 'pump', m: 1200, h: 20, t: 60, isNum: false },
      { mode: 'pumpv', r: 10, h: 10, v: 10, isNum: false },
      { mode: 'pumpv', r: 5, h: 15, v: 10, isNum: false },
      { mode: 'dot', F: [8, 3, -5], v: [5, 4, 2], isNum: true },
      { mode: 'pump', m: 900, h: 10, t: 30, isNum: true },
      { mode: 'pumpv', r: 4, h: 20, v: 10, isNum: true }
    ];
    powCases.forEach((tc) => {
      const g = 10;
      if (tc.mode === 'dot') {
        const P = tc.F[0] * tc.v[0] + tc.F[1] * tc.v[1] + tc.F[2] * tc.v[2];
        const fStr = `${tc.F[0]}\\hat{i} ${tc.F[1] >= 0 ? '+' : '-'} ${Math.abs(tc.F[1])}\\hat{j} ${tc.F[2] >= 0 ? '+' : '-'} ${Math.abs(tc.F[2])}\\hat{k}`;
        const vStr = `${tc.v[0]}\\hat{i} + ${tc.v[1]}\\hat{j} + ${tc.v[2]}\\hat{k}`;
        const sol = `$P = \\vec{F}\\cdot\\vec{v} = (${tc.F[0]})(${tc.v[0]}) + (${tc.F[1]})(${tc.v[1]}) + (${tc.F[2]})(${tc.v[2]}) = ${fmt(P)}\\text{ W}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `A force $\\vec{F} = (${fStr})\\text{ N}$ acts on a particle moving with velocity $\\vec{v} = (${vStr})\\text{ m/s}$. Find the instantaneous power delivered (in $\\text{W}$).`, answer: P, solution: sol });
        } else {
          const opts = numericOptions(P, 'W', [0.5, 1.5, 2, 0.75]);
          mcq({ diff: 'Easy', question: `The instantaneous power delivered by force $\\vec{F} = (${fStr})\\text{ N}$ to a body moving at $\\vec{v} = (${vStr})\\text{ m/s}$ is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else if (tc.mode === 'pump') {
        const P = (tc.m * g * tc.h) / tc.t;
        const sol = `$P = \\frac{mgh}{t} = \\frac{${tc.m}\\times 10\\times ${tc.h}}{${tc.t}} = ${fmt(P)}\\text{ W}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `A crane lifts $${tc.m}\\text{ kg}$ of load vertically through $${tc.h}\\text{ m}$ in $${tc.t}\\text{ s}$ at constant speed ($g = 10\\text{ m/s}^2$). Find the power developed (in $\\text{W}$).`, answer: P, solution: sol });
        } else {
          const opts = numericOptions(P, 'W', [0.5, 2, 1.5, 0.25]);
          mcq({ diff: 'Easy', question: `A motor raises $${tc.m}\\text{ kg}$ of water through a vertical height of $${tc.h}\\text{ m}$ in $${tc.t}\\text{ s}$ ($g = 10\\text{ m/s}^2$). Its useful power output is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const P = tc.r * (g * tc.h + 0.5 * tc.v * tc.v);
        const sol = `$P = \\frac{dm}{dt}\\left(gh + \\frac{1}{2}v^2\\right) = ${tc.r}\\left(10\\times ${tc.h} + \\frac{1}{2}(${tc.v})^2\\right) = ${fmt(P)}\\text{ W}$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `A pump lifts water at $${tc.r}\\text{ kg/s}$ from a depth of $${tc.h}\\text{ m}$ and ejects it at $${tc.v}\\text{ m/s}$ ($g = 10\\text{ m/s}^2$). Find the minimum power of the pump (in $\\text{W}$).`, answer: P, solution: sol });
        } else {
          const opts = numericOptions(P, 'W', [0.5, 1.5, 2, 0.75]);
          mcq({ diff: 'Moderate', question: `An engine pumps water at $${tc.r}\\text{ kg/s}$ from a $${tc.h}\\text{ m}$ deep well and discharges it with velocity $${tc.v}\\text{ m/s}$ ($g = 10\\text{ m/s}^2$). The power of the pump is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 7: Constant Power Motion (v, a, x) (9 Qs: 6 MCQ, 3 Num) ---
    const cpCases = [
      { m: 2, P: 16, t: 4, ask: 'v', isNum: false },
      { m: 4, P: 50, t: 9, ask: 'v', isNum: false },
      { m: 1, P: 18, t: 4, ask: 'v', isNum: false },
      { m: 2, P: 36, t: 4, ask: 'a', isNum: false },
      { m: 1, P: 50, t: 4, ask: 'a', isNum: false },
      { m: 2, P: 9, t: 4, ask: 'x', isNum: false },
      { m: 2, P: 25, t: 4, ask: 'v', isNum: true },
      { m: 2, P: 81, t: 9, ask: 'a', isNum: true },
      { m: 2, P: 36, t: 9, ask: 'x', isNum: true }
    ];
    cpCases.forEach((tc) => {
      const v = Math.sqrt((2 * tc.P * tc.t) / tc.m);
      const a = tc.P / (tc.m * v);
      const x = (2 / 3) * v * tc.t;
      const val = tc.ask === 'v' ? v : tc.ask === 'a' ? a : x;
      const unit = tc.ask === 'v' ? 'm/s' : tc.ask === 'a' ? 'm/s^2' : 'm';
      const label = tc.ask === 'v' ? 'speed' : tc.ask === 'a' ? 'acceleration' : 'distance travelled';
      const sol = `$\\frac{1}{2}mv^2 = Pt \\Rightarrow v = \\sqrt{\\frac{2Pt}{m}} = \\sqrt{\\frac{2(${tc.P})(${tc.t})}{${tc.m}}} = ${fmt(v)}\\text{ m/s}$. ` +
        (tc.ask === 'a' ? `Acceleration $a = \\frac{P}{mv} = \\frac{${tc.P}}{${tc.m}\\times ${fmt(v)}} = ${fmt(a)}\\text{ m/s}^2$.`
          : tc.ask === 'x' ? `Distance $x = \\frac{2}{3}vt = \\frac{2}{3}(${fmt(v)})(${tc.t}) = ${fmt(x)}\\text{ m}$.`
          : '');
      if (tc.isNum) {
        num({ diff: 'Moderate', question: `A particle of mass $${tc.m}\\text{ kg}$ starts from rest under a source delivering constant power $P = ${tc.P}\\text{ W}$. Find its ${label} at $t = ${tc.t}\\text{ s}$ (in $\\text{${unit}}$).`, answer: val, solution: sol });
      } else {
        const opts = numericOptions(val, unit, [0.5, 1.5, 2, 0.75]);
        mcq({ diff: 'Moderate', question: `A body of mass $${tc.m}\\text{ kg}$ accelerates from rest on a frictionless surface under constant power $${tc.P}\\text{ W}$. Its ${label} at $t = ${tc.t}\\text{ s}$ is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 8: Conical Pendulum (Tension, Speed, Radius) (9 Qs: 7 MCQ, 2 Num) ---
    const conCases = [
      { m: 2, L: 2.5, deg: 37, ask: 'T', isNum: false },
      { m: 3, L: 1.5, deg: 53, ask: 'T', isNum: false },
      { m: 1, L: 1, deg: 60, ask: 'T', isNum: false },
      { m: 1, L: 1.6, deg: 37, ask: 'v', isNum: false },
      { m: 2, L: 2.5, deg: 53, ask: 'v', isNum: false },
      { m: 4, L: 2, deg: 60, ask: 'T', isNum: false },
      { m: 1, L: 1.25, deg: 37, ask: 'w', isNum: false },
      { m: 3, L: 2, deg: 37, ask: 'T', isNum: true },
      { m: 2, L: 1.25, deg: 53, ask: 'w', isNum: true }
    ];
    const trigCon = { 37: { s: 0.6, c: 0.8, t: 0.75 }, 53: { s: 0.8, c: 0.6, t: 4 / 3 }, 60: { s: Math.sqrt(3) / 2, c: 0.5, t: Math.sqrt(3) } };
    conCases.forEach((tc) => {
      const g = 10;
      const tr = trigCon[tc.deg];
      const T = (tc.m * g) / tr.c;
      const v = Math.sqrt(g * tc.L * tr.s * tr.t);
      const w = Math.sqrt(g / (tc.L * tr.c));
      const val = tc.ask === 'T' ? T : tc.ask === 'v' ? v : w;
      const unit = tc.ask === 'T' ? 'N' : tc.ask === 'v' ? 'm/s' : 'rad/s';
      const label = tc.ask === 'T' ? 'tension in the string' : tc.ask === 'v' ? 'linear speed of the bob' : 'angular speed of the bob';
      const sol = tc.ask === 'T'
        ? `$T\\cos ${tc.deg}^\\circ = mg \\Rightarrow T = \\frac{${tc.m}\\times 10}{${tr.c}} = ${fmt(T)}\\text{ N}$.`
        : tc.ask === 'v'
          ? `Radius $r = L\\sin ${tc.deg}^\\circ = ${fmt(tc.L * tr.s)}\\text{ m}$. $v = \\sqrt{r g \\tan ${tc.deg}^\\circ} = ${fmt(v, 2)}\\text{ m/s}$.`
          : `$\\omega = \\sqrt{\\frac{g}{L\\cos ${tc.deg}^\\circ}} = \\sqrt{\\frac{10}{${fmt(tc.L * tr.c, 2)}}} = ${fmt(w, 2)}\\text{ rad/s}$.`;
      if (tc.isNum) {
        num({ diff: 'Moderate', question: `A conical pendulum bob of mass $${tc.m}\\text{ kg}$ on a string of length $${tc.L}\\text{ m}$ revolves in a horizontal circle with the string making $${tc.deg}^\\circ$ to the vertical ($g = 10\\text{ m/s}^2$). Find the ${label} (in $\\text{${unit}}$).`, answer: Number(fmt(val, 2)), solution: sol });
      } else {
        const opts = numericOptions(val, unit, [0.5, 1.5, 2, 0.75]);
        mcq({ diff: 'Moderate', question: `A $${tc.m}\\text{ kg}$ bob attached to a $${tc.L}\\text{ m}$ string rotates as a conical pendulum at angle $${tc.deg}^\\circ$ to the vertical ($g = 10\\text{ m/s}^2$). Its ${label} is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 9: Non-Uniform Circular Motion Net Acceleration (9 Qs: 7 MCQ, 2 Num) ---
    const nucmCases = [
      { R: 4, v: 4, at: 3, isNum: false },
      { R: 5, v: 10, at: 15, isNum: false },
      { R: 2, v: 4, at: 6, isNum: false },
      { R: 10, v: 10, at: 0, isNum: false },
      { R: 3, v: 6, at: 5, isNum: false },
      { R: 8, v: 8, at: 6, isNum: false },
      { R: 4, v: 6, at: 12, isNum: false },
      { R: 5, v: 5, at: 12, isNum: true },
      { R: 4, v: 8, at: 15, isNum: true }
    ];
    nucmCases.forEach((tc) => {
      const ac = (tc.v * tc.v) / tc.R;
      const anet = Math.sqrt(ac * ac + tc.at * tc.at);
      const sol = `$a_c = \\frac{v^2}{R} = \\frac{${tc.v}^2}{${tc.R}} = ${fmt(ac)}\\text{ m/s}^2$, $a_t = ${tc.at}\\text{ m/s}^2$. Net acceleration $a = \\sqrt{a_c^2 + a_t^2} = \\sqrt{${fmt(ac)}^2 + ${tc.at}^2} = ${fmt(anet)}\\text{ m/s}^2$.`;
      if (tc.isNum) {
        num({ diff: 'Easy', question: `A particle moves along a circle of radius $${tc.R}\\text{ m}$. At an instant its speed is $${tc.v}\\text{ m/s}$ and its speed is increasing at $${tc.at}\\text{ m/s}^2$. Find the magnitude of its net acceleration (in $\\text{m/s}^2$).`, answer: anet, solution: sol });
      } else {
        const opts = numericOptions(anet, 'm/s^2', [0.5, 1.5, 2, 0.75]);
        mcq({ diff: 'Easy', question: `A car travels on a circular track of radius $${tc.R}\\text{ m}$ at speed $${tc.v}\\text{ m/s}$ while accelerating tangentially at $${tc.at}\\text{ m/s}^2$. The magnitude of its total acceleration is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 10: Hanging Chain Work & K-p Percentage Relation (9 Qs: 6 MCQ, 3 Num) ---
    const chainKpCases = [
      { mode: 'chain', M: 4, L: 2, n: 2, isNum: false },
      { mode: 'chain', M: 6, L: 3, n: 3, isNum: false },
      { mode: 'chain', M: 8, L: 4, n: 4, isNum: false },
      { mode: 'chain', M: 9, L: 3, n: 3, isNum: false },
      { mode: 'kp', pctP: 20, isNum: false },
      { mode: 'kp', pctP: 50, isNum: false },
      { mode: 'chain', M: 8, L: 2, n: 2, isNum: true },
      { mode: 'kp', pctP: 10, isNum: true },
      { mode: 'kp', pctP: 100, isNum: true }
    ];
    chainKpCases.forEach((tc) => {
      const g = 10;
      if (tc.mode === 'chain') {
        const W = (tc.M * g * tc.L) / (2 * tc.n * tc.n);
        const sol = `Hanging mass $m = M/n = ${fmt(tc.M / tc.n)}\\text{ kg}$, and its COM lies at depth $L/(2n) = ${fmt(tc.L / (2 * tc.n))}\\text{ m}$. Work required $W = \\frac{MgL}{2n^2} = \\frac{${tc.M}\\times 10\\times ${tc.L}}{2(${tc.n})^2} = ${fmt(W)}\\text{ J}$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `A uniform chain of mass $${tc.M}\\text{ kg}$ and length $${tc.L}\\text{ m}$ lies on a smooth table with $1/${tc.n}$ of its length hanging over the edge ($g = 10\\text{ m/s}^2$). Find the work required to slowly pull the hanging part back onto the table (in $\\text{J}$).`, answer: W, solution: sol });
        } else {
          const opts = numericOptions(W, 'J', [0.5, 2, 1.5, 4]);
          mcq({ diff: 'Moderate', question: `A uniform chain of mass $${tc.M}\\text{ kg}$ and length $${tc.L}\\text{ m}$ rests on a frictionless table with $1/${tc.n}$ of its length hanging vertically ($g = 10\\text{ m/s}^2$). The work done in pulling the hanging part onto the table is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const pctK = (Math.pow(1 + tc.pctP / 100, 2) - 1) * 100;
        const sol = `$K = \\frac{p^2}{2m} \\Rightarrow \\frac{K_2}{K_1} = \\left(1 + \\frac{${tc.pctP}}{100}\\right)^2 = ${fmt(Math.pow(1 + tc.pctP / 100, 2), 4)}$. Percentage increase $= ${fmt(pctK, 2)}\\%$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `If the linear momentum of a body is increased by $${tc.pctP}\\%$, find the percentage increase in its kinetic energy (in $\\%$).`, answer: pctK, solution: sol });
        } else {
          const opts = numericOptions(pctK, '\\%', [0.5, 1.5, 2, 0.75]);
          mcq({ diff: 'Easy', question: `When the linear momentum of a particle increases by $${tc.pctP}\\%$, its kinetic energy increases by:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    return out;
  },

  // =========================================================================
  // 5. CENTRE OF MASS & COLLISIONS (phy-com)
  // =========================================================================
  'phy-com': () => {
    const { out, mcq, num } = makeChapterHelper('phy-com');

    // --- 18 Hand-crafted 2026/2025 Conceptual, Statement & Trap MCQs ---
    const conceptual = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'Statement I: The centre of mass of a solid body always lies inside the material of the body. Statement II: Internal forces cannot change the velocity of the centre of mass of a system.',
        correct: 'Statement I is false but Statement II is true',
        distractors: [
          'Both Statement I and Statement II are true',
          'Statement I is true but Statement II is false',
          'Both Statement I and Statement II are false'
        ],
        solution: 'For a hollow ring, boomerang, or L-shaped rod, the COM lies outside the material (Statement I false). By Newton\'s third law, internal forces sum to zero, so $M\\vec{a}_{\\text{cm}} = \\vec{F}_{\\text{ext}}$ (Statement II true).'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
        question: 'A projectile fired from the ground explodes in mid-air into several fragments under purely internal chemical forces. Before any fragment hits the ground, the centre of mass of all fragments continues to move along:',
        correct: 'The same original parabolic trajectory',
        distractors: [
          'A straight horizontal line',
          'A vertical line downward',
          'A shifted parabola with smaller range'
        ],
        solution: 'Explosion forces are strictly internal. The only external force remains gravity $M\\vec{g}$, so the COM continues on the identical original parabola.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'Two identical billiard balls undergo a 1D head-on elastic collision. After the collision:',
        correct: 'They simply exchange their velocities',
        distractors: [
          'Both move together with half the initial speed',
          'Both come to rest',
          'One stops and the other moves with double its speed'
        ],
        solution: 'In 1D elastic collision with $m_1 = m_2$, conservation of momentum and kinetic energy yield $v_1 = u_2$ and $v_2 = u_1$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'A ball of mass $m$ collides obliquely and elastically with an identical ball of mass $m$ initially at rest (glancing collision). The angle between their velocity vectors after collision is:',
        correct: '$90^\\circ$',
        distractors: ['$45^\\circ$', '$60^\\circ$', '$120^\\circ$'],
        solution: 'Momentum conservation gives $\\vec{u} = \\vec{v}_1 + \\vec{v}_2$, and KE conservation gives $u^2 = v_1^2 + v_2^2$. Comparing with $u^2 = v_1^2 + v_2^2 + 2\\vec{v}_1\\cdot\\vec{v}_2$ yields $\\vec{v}_1\\cdot\\vec{v}_2 = 0 \\Rightarrow 90^\\circ$.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
        question: 'A stationary bomb explodes into two fragments of masses $m_1$ and $m_2$. The ratio of their kinetic energies $K_1 : K_2$ is:',
        correct: '$m_2 : m_1$',
        distractors: ['$m_1 : m_2$', '$\\sqrt{m_2} : \\sqrt{m_1}$', '$m_2^2 : m_1^2$'],
        solution: 'Since initial momentum is zero, $|p_1| = |p_2| = p$. As $K = p^2/(2m)$, we have $K_1 / K_2 = m_2 / m_1$ (the lighter fragment gets more KE!).'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
        question: 'In a head-on elastic collision between a moving particle of mass $m_1$ and a stationary target of mass $m_2$, the fraction of kinetic energy transferred to $m_2$ is MAXIMUM when:',
        correct: '$m_1 = m_2$',
        distractors: ['$m_1 \\gg m_2$', '$m_1 \\ll m_2$', '$m_2 = 2m_1$'],
        solution: 'Fractional KE transferred is $f = \\frac{4 m_1 m_2}{(m_1 + m_2)^2} = \\frac{4}{( \\sqrt{m_1/m_2} + \\sqrt{m_2/m_1} )^2}$, which reaches its maximum value of $1$ ($100\\%$) when $m_1 = m_2$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'The centre of mass of a uniform semicircular wire of radius $R$ lies on the axis of symmetry at a distance from the centre equal to:',
        correct: '$\\frac{2R}{\\pi}$',
        distractors: ['$\\frac{4R}{3\\pi}$', '$\\frac{R}{2}$', '$\\frac{R}{\\pi}$'],
        solution: 'Standard COM positions: semicircular wire $= \\frac{2R}{\\pi}$, semicircular disc $= \\frac{4R}{3\\pi}$, hollow hemisphere $= \\frac{R}{2}$, solid hemisphere $= \\frac{3R}{8}$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'The centre of mass of a uniform solid hemisphere of radius $R$ lies on its symmetry axis at a distance from the flat circular base equal to:',
        correct: '$\\frac{3R}{8}$',
        distractors: ['$\\frac{R}{2}$', '$\\frac{4R}{3\\pi}$', '$\\frac{R}{4}$'],
        solution: 'For a uniform solid hemisphere, $y_{\\text{cm}} = \\frac{3R}{8}$ above the centre of the flat base (while for a hollow hemispherical shell it is $R/2$).'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'For a perfectly inelastic collision between two moving bodies, the coefficient of restitution $e$ is:',
        correct: '$e = 0$',
        distractors: ['$e = 1$', '$0 < e < 1$', '$e > 1$'],
        solution: 'In a perfectly inelastic collision, the two bodies stick together after impact, so velocity of separation is zero $\\Rightarrow e = 0$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
        question: 'Statement I: Linear momentum of an isolated system is conserved in both elastic and inelastic collisions. Statement II: During an elastic collision, the total kinetic energy remains constant at every instant during contact.',
        correct: 'Statement I is true but Statement II is false',
        distractors: [
          'Both Statement I and Statement II are true',
          'Statement I is false but Statement II is true',
          'Both Statement I and Statement II are false'
        ],
        solution: 'Momentum is conserved throughout any isolated collision. However, during contact in an elastic collision, part of the KE temporarily converts into elastic deformation potential energy; KE is equal before and after collision, NOT constant at every instant during contact.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'Two particles of masses $m_1$ and $m_2$, initially at rest, move towards each other solely under their mutual gravitational attraction. At the instant their speeds are $v_1$ and $v_2$, the speed of their centre of mass is:',
        correct: 'Zero',
        distractors: [
          '$\\frac{m_1 v_1 + m_2 v_2}{m_1 + m_2}$',
          '$\\frac{v_1 + v_2}{2}$',
          '$v_1 - v_2$'
        ],
        solution: 'Mutual gravitational attraction is an internal force. Since $\\vec{F}_{\\text{ext}} = 0$ and the system starts from rest, $\\vec{v}_{\\text{cm}} = 0$ at all times.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'A uniform solid cone of height $H$ has its centre of mass on its symmetry axis at a distance from the vertex equal to:',
        correct: '$\\frac{3H}{4}$',
        distractors: ['$\\frac{H}{4}$', '$\\frac{2H}{3}$', '$\\frac{H}{3}$'],
        solution: 'The COM of a uniform solid cone is at $H/4$ from the base, which is $H - H/4 = 3H/4$ from the vertex.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'A light elastic ball strikes a heavy massive wall moving towards it with speed $u$. If the ball approaches the wall with speed $v$, its rebound speed after a 1D elastic collision is:',
        correct: '$v + 2u$',
        distractors: ['$v + u$', '$v - 2u$', '$2v + u$'],
        solution: 'Velocity of approach $= v + u$. For $e = 1$, velocity of separation $v\' - u = v + u \\Rightarrow v\' = v + 2u$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
        question: 'In a head-on inelastic collision of coefficient of restitution $e$ between masses $m_1$ and $m_2$ moving with velocities $u_1$ and $u_2$, the loss in kinetic energy is:',
        correct: '$\\frac{1}{2}\\frac{m_1 m_2}{m_1 + m_2}(u_1 - u_2)^2 (1 - e^2)$',
        distractors: [
          '$\\frac{1}{2}\\frac{m_1 m_2}{m_1 + m_2}(u_1 - u_2)^2 (1 - e)$',
          '$\\frac{1}{2}(m_1 + m_2)(u_1 - u_2)^2 (1 - e^2)$',
          '$\\frac{1}{2}\\frac{m_1 m_2}{m_1 + m_2}(u_1 + u_2)^2 (1 - e^2)$'
        ],
        solution: 'Using reduced mass $\\mu = \\frac{m_1 m_2}{m_1 + m_2}$, $\\Delta K_{\\text{loss}} = \\frac{1}{2}\\mu(u_1 - u_2)^2(1 - e^2)$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'A ball is dropped vertically from height $H$ onto a fixed horizontal floor with coefficient of restitution $e$. The total distance travelled by the ball before coming to rest is:',
        correct: '$H\\left(\\frac{1 + e^2}{1 - e^2}\\right)$',
        distractors: [
          '$H\\left(\\frac{1 + e}{1 - e}\\right)$',
          '$H\\left(\\frac{1}{1 - e^2}\\right)$',
          '$H\\left(\\frac{2e^2}{1 - e^2}\\right)$'
        ],
        solution: '$D = H + 2(e^2 H + e^4 H + \\dots) = H + \\frac{2e^2 H}{1 - e^2} = H\\frac{1 + e^2}{1 - e^2}$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'A person walks from one end to the other end of a stationary boat of length $L$ floating on frictionless still water. As the person moves forward:',
        correct: 'The boat shifts backward so that the COM of the (person + boat) system remains fixed in space',
        distractors: [
          'The boat remains completely stationary',
          'The boat moves forward in the same direction as the person',
          'The COM of the system shifts forward by $L/2$'
        ],
        solution: 'With no horizontal external force from water, $x_{\\text{cm}}$ stays unchanged; hence the boat recoils backward by $\\Delta x = \\frac{m L}{M + m}$.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Hard',
        question: 'A uniform circular disc of radius $R$ has a circular hole of radius $R/2$ punched out such that the hole\'s edge touches the centre and rim of the original disc. The centre of mass of the remaining disc shifts away from the hole by:',
        correct: '$\\frac{R}{6}$',
        distractors: ['$\\frac{R}{4}$', '$\\frac{R}{8}$', '$\\frac{R}{3}$'],
        solution: 'Area ratio $A_{\\text{hole}}/A_{\\text{disc}} = 1/4$, hole centre at $d = R/2$. Shift $= \\frac{A_2 d}{A_1 - A_2} = \\frac{(1/4)(R/2)}{1 - 1/4} = \\frac{R/8}{3/4} = \\frac{R}{6}$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'Which of the following is true for the centre of mass of a two-particle system of masses $m_1$ and $m_2$?',
        correct: 'It divides the line segment joining them inversely in the ratio of their masses (closer to the heavier mass)',
        distractors: [
          'It lies closer to the lighter mass',
          'It always lies at the midpoint',
          'It lies outside the segment joining them'
        ],
        solution: '$m_1 r_1 = m_2 r_2 \\Rightarrow r_1 / r_2 = m_2 / m_1$, so the COM is closer to the heavier mass.'
      }
    ];
    conceptual.forEach(mcq);

    // --- Generator 1: Discrete 2-Body & 3-Body COM Coordinates (9 Qs: 6 MCQ, 3 Num) ---
    const comCoordCases = [
      { m: [2, 3], x: [0, 10], ask: 'x', isNum: false },
      { m: [1, 4], x: [2, 12], ask: 'x', isNum: false },
      { m: [2, 3, 5], x: [1, 4, 7], ask: 'x', isNum: false },
      { m: [1, 2, 3], x: [0, 3, 6], ask: 'x', isNum: false },
      { m: [4, 6], x: [-2, 8], ask: 'x', isNum: false },
      { m: [2, 2, 4], x: [0, 4, 8], ask: 'x', isNum: false },
      { m: [3, 5], x: [2, 10], ask: 'x', isNum: true },
      { m: [1, 2, 5], x: [0, 4, 8], ask: 'x', isNum: true },
      { m: [2, 3, 5], x: [2, 6, 8], ask: 'x', isNum: true }
    ];
    comCoordCases.forEach((tc) => {
      const M = tc.m.reduce((a, b) => a + b, 0);
      const numSum = tc.m.reduce((acc, mi, i) => acc + mi * tc.x[i], 0);
      const xcm = numSum / M;
      const pairs = tc.m.map((mi, i) => `$${mi}\\text{ kg}$ at $x = ${tc.x[i]}\\text{ m}$`).join(', ');
      const sol = `$x_{\\text{cm}} = \\frac{\\sum m_i x_i}{\\sum m_i} = \\frac{${tc.m.map((mi, i) => `${mi}(${tc.x[i]})`).join(' + ')}}{${M}} = \\frac{${numSum}}{${M}} = ${fmt(xcm, 2)}\\text{ m}$.`;
      if (tc.isNum) {
        num({ diff: 'Easy', question: `Particles of masses ${pairs} lie along the $x$-axis. Find the $x$-coordinate of their centre of mass (in $\\text{m}$).`, answer: xcm, solution: sol });
      } else {
        const opts = numericOptions(xcm, 'm', [0.5, 1.5, 1.25, 0.75]);
        mcq({ diff: 'Easy', question: `Point masses ${pairs} are placed along the $x$-axis. The position of their centre of mass is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 2: Cavity COM Shift in Uniform Disc (9 Qs: 6 MCQ, 3 Num) ---
    const cavCases = [
      { R: 12, r: 6, d: 6, isNum: false },
      { R: 18, r: 6, d: 8, isNum: false },
      { R: 20, r: 10, d: 9, isNum: false },
      { R: 15, r: 5, d: 8, isNum: false },
      { R: 24, r: 8, d: 12, isNum: false },
      { R: 30, r: 10, d: 16, isNum: false },
      { R: 12, r: 4, d: 8, isNum: true },
      { R: 24, r: 12, d: 12, isNum: true },
      { R: 20, r: 10, d: 6, isNum: true }
    ];
    cavCases.forEach((tc) => {
      const shift = (tc.r * tc.r * tc.d) / (tc.R * tc.R - tc.r * tc.r);
      const sol = `Using negative mass method: $x_{\\text{cm}} = \\frac{A_{\\text{hole}} d}{A_{\\text{disc}} - A_{\\text{hole}}} = \\frac{r^2 d}{R^2 - r^2} = \\frac{${tc.r}^2 (${tc.d})}{${tc.R}^2 - ${tc.r}^2} = \\frac{${tc.r * tc.r * tc.d}}{${tc.R * tc.R - tc.r * tc.r}} = ${fmt(shift, 2)}\\text{ cm}$ away from the hole.`;
      if (tc.isNum) {
        num({ diff: 'Moderate', question: `From a uniform circular disc of radius $${tc.R}\\text{ cm}$, a smaller circular hole of radius $${tc.r}\\text{ cm}$ is cut out with its centre at distance $${tc.d}\\text{ cm}$ from the disc's centre. Find the shift of the centre of mass of the remaining disc (in $\\text{cm}$).`, answer: Number(fmt(shift, 2)), solution: sol });
      } else {
        const opts = numericOptions(shift, 'cm', [0.5, 2, 1.5, 0.75]);
        mcq({ diff: 'Moderate', question: `A circular hole of radius $${tc.r}\\text{ cm}$ is punched out of a uniform circular disc of radius $${tc.R}\\text{ cm}$ with its centre $${tc.d}\\text{ cm}$ away from the disc centre. The centre of mass of the remaining portion shifts by:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 3: Recoil Velocity & Man-Boat Shift (9 Qs: 6 MCQ, 3 Num) ---
    const recoilCases = [
      { mode: 'gun', M: 5, m: 0.05, v: 400, isNum: false },
      { mode: 'gun', M: 4, m: 0.02, v: 600, isNum: false },
      { mode: 'gun', M: 10, m: 0.1, v: 500, isNum: false },
      { mode: 'boat', m: 60, M: 180, L: 4, isNum: false },
      { mode: 'boat', m: 50, M: 150, L: 8, isNum: false },
      { mode: 'boat', m: 80, M: 120, L: 5, isNum: false },
      { mode: 'gun', M: 8, m: 0.04, v: 400, isNum: true },
      { mode: 'boat', m: 60, M: 140, L: 10, isNum: true },
      { mode: 'boat', m: 40, M: 160, L: 5, isNum: true }
    ];
    recoilCases.forEach((tc) => {
      if (tc.mode === 'gun') {
        const V = (tc.m * tc.v) / tc.M;
        const sol = `By momentum conservation, $M V = m v \\Rightarrow V = \\frac{${tc.m}\\times ${tc.v}}{${tc.M}} = ${fmt(V, 2)}\\text{ m/s}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `A rifle of mass $${tc.M}\\text{ kg}$ fires a bullet of mass $${tc.m * 1000}\\text{ g}$ with muzzle velocity $${tc.v}\\text{ m/s}$. Find the recoil speed of the rifle (in $\\text{m/s}$).`, answer: V, solution: sol });
        } else {
          const opts = numericOptions(V, 'm/s', [0.5, 2, 1.5, 0.25]);
          mcq({ diff: 'Easy', question: `A $${tc.M}\\text{ kg}$ gun fires a $${tc.m * 1000}\\text{ g}$ bullet at $${tc.v}\\text{ m/s}$. The recoil velocity of the gun is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const dx = (tc.m * tc.L) / (tc.M + tc.m);
        const sol = `Since $x_{\\text{cm}}$ is unchanged, $\\Delta x = \\frac{m L}{M + m} = \\frac{${tc.m}\\times ${tc.L}}{${tc.M} + ${tc.m}} = ${fmt(dx, 2)}\\text{ m}$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `A person of mass $${tc.m}\\text{ kg}$ stands at one end of a stationary boat of mass $${tc.M}\\text{ kg}$ and length $${tc.L}\\text{ m}$ on still water. When the person walks to the other end, find the backward displacement of the boat (in $\\text{m}$).`, answer: dx, solution: sol });
        } else {
          const opts = numericOptions(dx, 'm', [0.5, 2, 1.5, 0.75]);
          mcq({ diff: 'Moderate', question: `A $${tc.m}\\text{ kg}$ man walks from one end to the opposite end of a $${tc.M}\\text{ kg}$, $${tc.L}\\text{ m}$ long boat floating on frictionless water. The boat shifts backward by:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 4: 1D Head-on Elastic Collision Final Velocities (9 Qs: 6 MCQ, 3 Num) ---
    const elCases = [
      { m1: 2, u1: 10, m2: 3, u2: 0, ask: 'v2', isNum: false },
      { m1: 4, u1: 10, m2: 1, u2: 0, ask: 'v2', isNum: false },
      { m1: 3, u1: 12, m2: 1, u2: 0, ask: 'v1', isNum: false },
      { m1: 2, u1: 15, m2: 4, u2: 0, ask: 'v2', isNum: false },
      { m1: 1, u1: 10, m2: 4, u2: 0, ask: 'v1', isNum: false },
      { m1: 2, u1: 8, m2: 2, u2: -4, ask: 'v2', isNum: false },
      { m1: 3, u1: 10, m2: 2, u2: 0, ask: 'v2', isNum: true },
      { m1: 5, u1: 12, m2: 1, u2: 0, ask: 'v1', isNum: true },
      { m1: 2, u1: 9, m2: 1, u2: 0, ask: 'v2', isNum: true }
    ];
    elCases.forEach((tc) => {
      const v1 = ((tc.m1 - tc.m2) * tc.u1 + 2 * tc.m2 * tc.u2) / (tc.m1 + tc.m2);
      const v2 = ((tc.m2 - tc.m1) * tc.u2 + 2 * tc.m1 * tc.u1) / (tc.m1 + tc.m2);
      const val = tc.ask === 'v1' ? v1 : v2;
      const target = tc.ask === 'v1' ? `first body ($m_1 = ${tc.m1}\\text{ kg}$)` : `second body ($m_2 = ${tc.m2}\\text{ kg}$)`;
      const sol = tc.ask === 'v1'
        ? `$v_1 = \\frac{(m_1 - m_2)u_1 + 2m_2 u_2}{m_1 + m_2} = \\frac{(${tc.m1 - tc.m2})(${tc.u1}) + 2(${tc.m2})(${tc.u2})}{${tc.m1 + tc.m2}} = ${fmt(v1)}\\text{ m/s}$.`
        : `$v_2 = \\frac{(m_2 - m_1)u_2 + 2m_1 u_1}{m_1 + m_2} = \\frac{(${tc.m2 - tc.m1})(${tc.u2}) + 2(${tc.m1})(${tc.u1})}{${tc.m1 + tc.m2}} = ${fmt(v2)}\\text{ m/s}$.`;
      const u2Txt = tc.u2 === 0 ? 'at rest' : `moving at $${tc.u2}\\text{ m/s}$`;
      if (tc.isNum) {
        num({ diff: 'Moderate', question: `A sphere of mass $m_1 = ${tc.m1}\\text{ kg}$ moving at $${tc.u1}\\text{ m/s}$ collides head-on elastically with a sphere $m_2 = ${tc.m2}\\text{ kg}$ initially ${u2Txt}. Find the final velocity of the ${target} (in $\\text{m/s}$).`, answer: val, solution: sol });
      } else {
        const opts = numericOptions(val, 'm/s', [0.5, 1.5, -1, 0.75]);
        mcq({ diff: 'Moderate', question: `A body $m_1 = ${tc.m1}\\text{ kg}$ travelling at $${tc.u1}\\text{ m/s}$ undergoes a 1D elastic collision with $m_2 = ${tc.m2}\\text{ kg}$ initially ${u2Txt}. The velocity of the ${target} after collision is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 5: Fractional KE Transfer in 1D Elastic Collision (9 Qs: 7 MCQ, 2 Num) ---
    const keTrCases = [
      { m1: 1, m2: 3, isNum: false },
      { m1: 1, m2: 1, isNum: false },
      { m1: 2, m2: 6, isNum: false },
      { m1: 1, m2: 4, isNum: false },
      { m1: 2, m2: 3, isNum: false },
      { m1: 1, m2: 9, isNum: false },
      { m1: 3, m2: 7, isNum: false },
      { m1: 1, m2: 3, isNum: true },
      { m1: 2, m2: 8, isNum: true }
    ];
    keTrCases.forEach((tc) => {
      const pct = ((4 * tc.m1 * tc.m2) / Math.pow(tc.m1 + tc.m2, 2)) * 100;
      const sol = `Fraction of KE transferred to stationary target is $f = \\frac{4 m_1 m_2}{(m_1 + m_2)^2} = \\frac{4(${tc.m1})(${tc.m2})}{(${tc.m1 + tc.m2})^2} = ${fmt(pct / 100, 4)} = ${fmt(pct, 2)}\\%$.`;
      if (tc.isNum) {
        num({ diff: 'Moderate', question: `A particle of mass $${tc.m1}\\text{ kg}$ collides head-on elastically with a stationary particle of mass $${tc.m2}\\text{ kg}$. Find the percentage of kinetic energy transferred to the stationary particle (in $\\%$).`, answer: pct, solution: sol });
      } else {
        const opts = numericOptions(pct, '\\%', [0.5, 0.75, 1.25, 0.25]);
        mcq({ diff: 'Moderate', question: `A neutron-like projectile of mass $${tc.m1}\\text{ u}$ makes a head-on elastic collision with a stationary nucleus of mass $${tc.m2}\\text{ u}$. The percentage of kinetic energy transferred to the target is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 6: Perfectly Inelastic Collision KE Loss (9 Qs: 6 MCQ, 3 Num) ---
    const inelCases = [
      { m1: 2, u1: 10, m2: 3, u2: 0, isNum: false },
      { m1: 4, u1: 6, m2: 2, u2: 0, isNum: false },
      { m1: 3, u1: 8, m2: 5, u2: 0, isNum: false },
      { m1: 2, u1: 10, m2: 2, u2: -6, isNum: false },
      { m1: 6, u1: 5, m2: 4, u2: 0, isNum: false },
      { m1: 1, u1: 12, m2: 3, u2: 0, isNum: false },
      { m1: 4, u1: 10, m2: 6, u2: 0, isNum: true },
      { m1: 3, u1: 10, m2: 3, u2: -2, isNum: true },
      { m1: 2, u1: 15, m2: 3, u2: 0, isNum: true }
    ];
    inelCases.forEach((tc) => {
      const loss = 0.5 * ((tc.m1 * tc.m2) / (tc.m1 + tc.m2)) * Math.pow(tc.u1 - tc.u2, 2);
      const sol = `$\\Delta K_{\\text{loss}} = \\frac{1}{2}\\frac{m_1 m_2}{m_1 + m_2}(u_1 - u_2)^2 = \\frac{1}{2}\\frac{${tc.m1}\\times ${tc.m2}}{${tc.m1 + tc.m2}}(${tc.u1} - (${tc.u2}))^2 = ${fmt(loss)}\\text{ J}$.`;
      const u2Txt = tc.u2 === 0 ? 'at rest' : `moving with velocity $${tc.u2}\\text{ m/s}$ along the same line`;
      if (tc.isNum) {
        num({ diff: 'Easy', question: `A $${tc.m1}\\text{ kg}$ block moving at $${tc.u1}\\text{ m/s}$ collides and sticks to a $${tc.m2}\\text{ kg}$ block initially ${u2Txt}. Find the loss in kinetic energy (in $\\text{J}$).`, answer: loss, solution: sol });
      } else {
        const opts = numericOptions(loss, 'J', [0.5, 1.5, 2, 0.75]);
        mcq({ diff: 'Easy', question: `A body of mass $${tc.m1}\\text{ kg}$ moving at $${tc.u1}\\text{ m/s}$ collides perfectly inelastically with a $${tc.m2}\\text{ kg}$ body initially ${u2Txt}. The loss in kinetic energy is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 7: General Restitution e Collision (KE Loss & Final Speed) (9 Qs: 6 MCQ, 3 Num) ---
    const restCases = [
      { m1: 2, u1: 10, m2: 2, u2: 0, e: 0.5, ask: 'loss', isNum: false },
      { m1: 4, u1: 10, m2: 4, u2: 0, e: 0.5, ask: 'v2', isNum: false },
      { m1: 3, u1: 8, m2: 1, u2: 0, e: 0.5, ask: 'loss', isNum: false },
      { m1: 2, u1: 12, m2: 4, u2: 0, e: 0.5, ask: 'v2', isNum: false },
      { m1: 5, u1: 10, m2: 5, u2: 0, e: 0.6, ask: 'loss', isNum: false },
      { m1: 2, u1: 10, m2: 3, u2: 0, e: 0.5, ask: 'v2', isNum: false },
      { m1: 4, u1: 10, m2: 4, u2: 0, e: 0.5, ask: 'loss', isNum: true },
      { m1: 3, u1: 12, m2: 3, u2: 0, e: 0.5, ask: 'v2', isNum: true },
      { m1: 2, u1: 10, m2: 2, u2: 0, e: 0.6, ask: 'loss', isNum: true }
    ];
    restCases.forEach((tc) => {
      const loss = 0.5 * ((tc.m1 * tc.m2) / (tc.m1 + tc.m2)) * Math.pow(tc.u1 - tc.u2, 2) * (1 - tc.e * tc.e);
      const v2 = (tc.m1 * (1 + tc.e) * tc.u1 + (tc.m2 - tc.e * tc.m1) * tc.u2) / (tc.m1 + tc.m2);
      const val = tc.ask === 'loss' ? loss : v2;
      const unit = tc.ask === 'loss' ? 'J' : 'm/s';
      const label = tc.ask === 'loss' ? 'kinetic energy lost during the collision' : 'velocity of the second ball immediately after impact';
      const sol = tc.ask === 'loss'
        ? `$\\Delta K = \\frac{1}{2}\\frac{m_1 m_2}{m_1 + m_2}(u_1 - u_2)^2(1 - e^2) = \\frac{1}{2}\\frac{${tc.m1}\\times ${tc.m2}}{${tc.m1 + tc.m2}}(${tc.u1})^2(1 - ${tc.e}^2) = ${fmt(loss)}\\text{ J}$.`
        : `$v_2 = \\frac{m_1(1 + e)u_1}{m_1 + m_2} = \\frac{${tc.m1}(1 + ${tc.e})(${tc.u1})}{${tc.m1 + tc.m2}} = ${fmt(v2)}\\text{ m/s}$.`;
      if (tc.isNum) {
        num({ diff: 'Moderate', question: `A $${tc.m1}\\text{ kg}$ ball moving at $${tc.u1}\\text{ m/s}$ collides head-on with a stationary $${tc.m2}\\text{ kg}$ ball with coefficient of restitution $e = ${tc.e}$. Find the ${label} (in $\\text{${unit}}$).`, answer: val, solution: sol });
      } else {
        const opts = numericOptions(val, unit, [0.5, 1.5, 2, 0.75]);
        mcq({ diff: 'Moderate', question: `A $${tc.m1}\\text{ kg}$ sphere travelling at $${tc.u1}\\text{ m/s}$ strikes a stationary $${tc.m2}\\text{ kg}$ sphere head-on ($e = ${tc.e}$). The ${label} is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 8: Bouncing Ball Height, Total Distance & Total Time (9 Qs: 6 MCQ, 3 Num) ---
    const bounceCases = [
      { H: 16, e: 0.5, ask: 'h2', isNum: false },
      { H: 25, e: 0.6, ask: 'h1', isNum: false },
      { H: 15, e: 0.5, ask: 'D', isNum: false },
      { H: 16, e: 0.6, ask: 'D', isNum: false },
      { H: 20, e: 0.5, ask: 'T', isNum: false },
      { H: 45, e: 0.5, ask: 'T', isNum: false },
      { H: 32, e: 0.5, ask: 'h2', isNum: true },
      { H: 12, e: 0.5, ask: 'D', isNum: true },
      { H: 80, e: 0.5, ask: 'T', isNum: true }
    ];
    bounceCases.forEach((tc) => {
      const g = 10;
      const h1 = tc.e * tc.e * tc.H;
      const h2 = Math.pow(tc.e, 4) * tc.H;
      const D = tc.H * ((1 + tc.e * tc.e) / (1 - tc.e * tc.e));
      const T = Math.sqrt((2 * tc.H) / g) * ((1 + tc.e) / (1 - tc.e));
      const val = tc.ask === 'h1' ? h1 : tc.ask === 'h2' ? h2 : tc.ask === 'D' ? D : T;
      const unit = tc.ask === 'T' ? 's' : 'm';
      const label = tc.ask === 'h1' ? 'maximum height after the first bounce' : tc.ask === 'h2' ? 'maximum height after the second bounce' : tc.ask === 'D' ? 'total distance travelled before coming to rest' : 'total time taken before coming to rest';
      const sol = tc.ask === 'h1'
        ? `$h_1 = e^2 H = (${tc.e})^2(${tc.H}) = ${fmt(h1)}\\text{ m}$.`
        : tc.ask === 'h2'
          ? `$h_2 = e^4 H = (${tc.e})^4(${tc.H}) = ${fmt(h2)}\\text{ m}$.`
          : tc.ask === 'D'
            ? `$D = H\\frac{1 + e^2}{1 - e^2} = ${tc.H}\\frac{1 + ${tc.e * tc.e}}{1 - ${tc.e * tc.e}} = ${fmt(D, 2)}\\text{ m}$.`
            : `$T = \\sqrt{\\frac{2H}{g}}\\frac{1 + e}{1 - e} = \\sqrt{\\frac{2(${tc.H})}{10}}\\frac{1 + ${tc.e}}{1 - ${tc.e}} = ${fmt(T, 2)}\\text{ s}$.`;
      if (tc.isNum) {
        num({ diff: 'Moderate', question: `A ball is dropped from rest from height $H = ${tc.H}\\text{ m}$ onto a horizontal floor with coefficient of restitution $e = ${tc.e}$ ($g = 10\\text{ m/s}^2$). Find the ${label} (in $\\text{${unit}}$).`, answer: Number(fmt(val, 2)), solution: sol });
      } else {
        const opts = numericOptions(val, unit, [0.5, 1.5, 2, 0.75]);
        mcq({ diff: 'Moderate', question: `A rubber ball dropped from height $${tc.H}\\text{ m}$ bounces repeatedly on a hard floor with $e = ${tc.e}$ ($g = 10\\text{ m/s}^2$). Its ${label} is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 9: Ballistic Pendulum (9 Qs: 6 MCQ, 3 Num) ---
    const bpCases = [
      { m: 0.02, M: 0.98, h: 0.2, isNum: false },
      { m: 0.01, M: 0.99, h: 0.45, isNum: false },
      { m: 0.05, M: 0.95, h: 0.8, isNum: false },
      { m: 0.02, M: 1.98, h: 0.2, isNum: false },
      { m: 0.04, M: 1.96, h: 0.45, isNum: false },
      { m: 0.05, M: 2.45, h: 0.2, isNum: false },
      { m: 0.02, M: 0.98, h: 0.8, isNum: true },
      { m: 0.01, M: 1.99, h: 0.2, isNum: true },
      { m: 0.05, M: 0.95, h: 0.45, isNum: true }
    ];
    bpCases.forEach((tc) => {
      const g = 10;
      const V = Math.sqrt(2 * g * tc.h);
      const u = ((tc.M + tc.m) / tc.m) * V;
      const sol = `Combined velocity after embedding is $V = \\sqrt{2gh} = \\sqrt{2(10)(${tc.h})} = ${fmt(V)}\\text{ m/s}$. Momentum conservation gives $u = \\frac{M + m}{m}V = \\frac{${fmt(tc.M + tc.m)}}{${tc.m}}(${fmt(V)}) = ${fmt(u)}\\text{ m/s}$.`;
      if (tc.isNum) {
        num({ diff: 'Moderate', question: `A bullet of mass $${tc.m * 1000}\\text{ g}$ embeds itself horizontally into a suspended wooden block of mass $${tc.M}\\text{ kg}$, causing the block to rise vertically by $${tc.h * 100}\\text{ cm}$ ($g = 10\\text{ m/s}^2$). Find the initial speed of the bullet (in $\\text{m/s}$).`, answer: u, solution: sol });
      } else {
        const opts = numericOptions(u, 'm/s', [0.5, 2, 1.5, 0.25]);
        mcq({ diff: 'Moderate', question: `A $${tc.m * 1000}\\text{ g}$ bullet strikes and gets embedded in a $${tc.M}\\text{ kg}$ ballistic pendulum block, which swings up to a vertical height of $${tc.h * 100}\\text{ cm}$ ($g = 10\\text{ m/s}^2$). The speed of the bullet before impact was:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 10: Two-Block Spring Collision Max Compression & COM Acceleration (9 Qs: 6 MCQ, 3 Num) ---
    const sprComCases = [
      { mode: 'spr', m1: 2, m2: 2, v0: 10, k: 100, isNum: false },
      { mode: 'spr', m1: 3, m2: 6, v0: 6, k: 200, isNum: false },
      { mode: 'spr', m1: 4, m2: 4, v0: 8, k: 200, isNum: false },
      { mode: 'spr', m1: 2, m2: 6, v0: 8, k: 300, isNum: false },
      { mode: 'atw', m1: 2, m2: 6, isNum: false },
      { mode: 'atw', m1: 3, m2: 7, isNum: false },
      { mode: 'spr', m1: 2, m2: 2, v0: 6, k: 100, isNum: true },
      { mode: 'atw', m1: 1, m2: 3, isNum: true },
      { mode: 'atw', m1: 2, m2: 8, isNum: true }
    ];
    sprComCases.forEach((tc) => {
      const g = 10;
      if (tc.mode === 'spr') {
        const mu = (tc.m1 * tc.m2) / (tc.m1 + tc.m2);
        const xmax = tc.v0 * Math.sqrt(mu / tc.k);
        const sol = `Reduced mass $\\mu = \\frac{m_1 m_2}{m_1 + m_2} = ${fmt(mu)}\\text{ kg}$. At max compression, $\\frac{1}{2}\\mu v_0^2 = \\frac{1}{2}k x_{\\max}^2 \\Rightarrow x_{\\max} = ${tc.v0}\\sqrt{\\frac{${fmt(mu)}}{${tc.k}}} = ${fmt(xmax, 2)}\\text{ m}$.`;
        if (tc.isNum) {
          num({ diff: 'Hard', question: `A $${tc.m1}\\text{ kg}$ block moving at $${tc.v0}\\text{ m/s}$ on a smooth floor strikes a stationary $${tc.m2}\\text{ kg}$ block attached to a light horizontal spring of stiffness $k = ${tc.k}\\text{ N/m}$. Find the maximum compression of the spring (in $\\text{m}$).`, answer: Number(fmt(xmax, 2)), solution: sol });
        } else {
          const opts = numericOptions(xmax, 'm', [0.5, 2, 1.5, 0.75]);
          mcq({ diff: 'Hard', question: `Block $m_1 = ${tc.m1}\\text{ kg}$ travelling at $${tc.v0}\\text{ m/s}$ on a frictionless surface hits a spring ($k = ${tc.k}\\text{ N/m}$) attached to a free resting block $m_2 = ${tc.m2}\\text{ kg}$. Maximum compression in the spring is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const acm = Math.pow((tc.m2 - tc.m1) / (tc.m1 + tc.m2), 2) * g;
        const sol = `For an Atwood machine, $a_{\\text{cm}} = \\left(\\frac{m_2 - m_1}{m_1 + m_2}\\right)^2 g = \\left(\\frac{${tc.m2 - tc.m1}}{${tc.m1 + tc.m2}}\\right)^2 (10) = ${fmt(acm, 2)}\\text{ m/s}^2$ downward.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `Two masses $${tc.m1}\\text{ kg}$ and $${tc.m2}\\text{ kg}$ hang from a light string over a frictionless massless pulley ($g = 10\\text{ m/s}^2$). Find the downward acceleration of their centre of mass (in $\\text{m/s}^2$).`, answer: acm, solution: sol });
        } else {
          const opts = numericOptions(acm, 'm/s^2', [0.5, 2, 1.5, 0.4]);
          mcq({ diff: 'Moderate', question: `In an ideal Atwood machine with masses $${tc.m1}\\text{ kg}$ and $${tc.m2}\\text{ kg}$ ($g = 10\\text{ m/s}^2$), the acceleration of the centre of mass of the two-block system is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    return out;
  },

  // =========================================================================
  // 6. ROTATIONAL MOTION (phy-rotation)
  // =========================================================================
  'phy-rotation': () => {
    const { out, mcq, num } = makeChapterHelper('phy-rotation');

    // --- 18 Hand-crafted 2026/2025 Conceptual, Statement & Trap MCQs ---
    const conceptual = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'Statement I: The perpendicular axis theorem ($I_z = I_x + I_y$) is valid ONLY for two-dimensional planar laminae. Statement II: The parallel axis theorem ($I = I_{\\text{cm}} + Md^2$) is valid for rigid bodies of any shape, provided $I_{\\text{cm}}$ passes through the centre of mass.',
        correct: 'Both Statement I and Statement II are true',
        distractors: [
          'Statement I is true but Statement II is false',
          'Statement I is false but Statement II is true',
          'Both Statement I and Statement II are false'
        ],
        solution: 'Perpendicular axis theorem requires $z_i = 0$ for all mass elements (planar bodies only), whereas parallel axis theorem holds for 1D, 2D, and 3D rigid bodies whenever the reference axis passes through the COM.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
        question: 'A solid sphere, a hollow sphere, a uniform circular disc, and a thin ring — all of equal mass and radius — are released from rest from the top of an inclined plane and roll without slipping. Which one reaches the bottom FIRST?',
        correct: 'Solid sphere',
        distractors: ['Uniform circular disc', 'Hollow sphere', 'Thin ring'],
        solution: 'Acceleration down incline is $a = \\frac{g\\sin\\theta}{1 + k^2/R^2}$. Comparing $k^2/R^2$: Solid sphere ($2/5 = 0.4$) < Disc ($1/2 = 0.5$) < Hollow sphere ($2/3 \\approx 0.67$) < Ring ($1$). Smallest $k^2/R^2$ gives largest acceleration, so the solid sphere wins!'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'For a wheel of radius $R$ executing pure rolling on a stationary horizontal floor with centre-of-mass speed $v$, the instantaneous speeds of its topmost point and bottommost point of contact are respectively:',
        correct: '$2v$ and $0$',
        distractors: ['$v$ and $0$', '$2v$ and $v$', '$\\sqrt{2}v$ and $0$'],
        solution: 'In pure rolling ($v = \\omega R$), at the top $v_{\\text{top}} = v + \\omega R = 2v$, and at the bottom contact point $v_{\\text{bot}} = v - \\omega R = 0$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'A uniform circular cylinder rolls without slipping down a rough inclined plane. The static friction force acting on the cylinder is directed:',
        correct: 'Up the inclined plane, and does zero work',
        distractors: [
          'Down the inclined plane, and does positive work',
          'Up the inclined plane, and does negative work',
          'Zero because the cylinder is rolling smoothly'
        ],
        solution: 'Gravity pulls the COM down the incline; to produce clockwise angular acceleration without slipping, static friction must act UP the incline. Since the contact point has zero instantaneous velocity, static friction does zero work.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'A figure skater spinning on smooth ice pulls her outstretched arms close to her body. As a result:',
        correct: 'Her angular velocity and rotational kinetic energy both increase',
        distractors: [
          'Her angular velocity increases while kinetic energy remains constant',
          'Her angular momentum increases',
          'Her moment of inertia increases and angular velocity decreases'
        ],
        solution: 'With zero external torque, $L = I\\omega$ is conserved. Pulling arms in lowers $I$, so $\\omega = L/I$ increases and $K = \\frac{L^2}{2I}$ increases (internal muscular work supplies the extra KE).'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
        question: 'If the polar ice caps of Earth melt and water spreads toward the equator without any external torque on Earth, the duration of a day will:',
        correct: 'Increase',
        distractors: ['Decrease', 'Remain unchanged', 'First decrease then increase'],
        solution: 'Mass moves farther from the rotation axis (toward the equator), increasing Earth\'s moment of inertia $I$. By $I\\omega = \\text{const}$, $\\omega$ decreases, so the day length $T = 2\\pi/\\omega$ increases.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
        question: 'A uniform thin rod of mass $M$ and length $L$ is hinged smoothly at one end and released from a horizontal position. Its initial angular acceleration immediately upon release is:',
        correct: '$\\frac{3g}{2L}$',
        distractors: ['$\\frac{g}{L}$', '$\\frac{3g}{L}$', '$\\frac{g}{2L}$'],
        solution: 'Torque about hinge $\\tau = Mg(L/2)$ and $I = \\frac{ML^2}{3}$. Thus $\\alpha = \\frac{\\tau}{I} = \\frac{MgL/2}{ML^2/3} = \\frac{3g}{2L}$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'When the hinged rod of length $L$ released from the horizontal position swings down to the vertical position, the linear speed of its free lower tip is:',
        correct: '$\\sqrt{3gL}$',
        distractors: ['$\\sqrt{2gL}$', '$\\sqrt{gL}$', '$\\sqrt{\\frac{3gL}{2}}$'],
        solution: 'Energy conservation: $Mg(L/2) = \\frac{1}{2}\\left(\\frac{ML^2}{3}\\right)\\omega^2 \\Rightarrow \\omega = \\sqrt{\\frac{3g}{L}}$. Tip speed $v = \\omega L = \\sqrt{3gL}$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'The moment of inertia of a solid sphere of mass $M$ and radius $R$ about a tangent to its surface is:',
        correct: '$\\frac{7}{5}MR^2$',
        distractors: ['$\\frac{2}{5}MR^2$', '$\\frac{5}{3}MR^2$', '$\\frac{3}{2}MR^2$'],
        solution: 'By parallel axis theorem, $I_{\\text{tan}} = I_{\\text{cm}} + MR^2 = \\frac{2}{5}MR^2 + MR^2 = \\frac{7}{5}MR^2$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
        question: 'The moment of inertia of a thin circular ring of mass $M$ and radius $R$ about a tangent lying IN THE PLANE of the ring is:',
        correct: '$\\frac{3}{2}MR^2$',
        distractors: ['$2MR^2$', '$\\frac{5}{4}MR^2$', '$\\frac{1}{2}MR^2$'],
        solution: 'About a diameter, $I_d = \\frac{1}{2}MR^2$. Shifting parallel to an in-plane tangent by $R$ gives $I = \\frac{1}{2}MR^2 + MR^2 = \\frac{3}{2}MR^2$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'The moment of inertia of a uniform circular disc of mass $M$ and radius $R$ about a tangent lying IN THE PLANE of the disc is:',
        correct: '$\\frac{5}{4}MR^2$',
        distractors: ['$\\frac{3}{2}MR^2$', '$\\frac{1}{4}MR^2$', '$\\frac{3}{4}MR^2$'],
        solution: 'About a diameter of a disc, $I_d = \\frac{1}{4}MR^2$. By parallel axis theorem, $I = \\frac{1}{4}MR^2 + MR^2 = \\frac{5}{4}MR^2$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'A uniform circular wheel rolls without slipping on a level road. The ratio of rotational kinetic energy to total kinetic energy of a solid sphere in pure rolling is:',
        correct: '$\\frac{2}{7}$',
        distractors: ['$\\frac{5}{7}$', '$\\frac{2}{5}$', '$\\frac{1}{3}$'],
        solution: 'For a solid sphere $k^2/R^2 = 2/5$. Rotational fraction $= \\frac{k^2/R^2}{1 + k^2/R^2} = \\frac{2/5}{7/5} = \\frac{2}{7}$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'A particle moves with constant velocity $\\vec{v}$ along a straight line NOT passing through the origin $O$. Its angular momentum about the origin $O$:',
        correct: 'Remains constant in both magnitude and direction',
        distractors: [
          'Is identically zero',
          'Increases linearly with time',
          'Changes direction continuously'
        ],
        solution: '$L = m v r_\\perp$, where $r_\\perp$ is the constant perpendicular distance of the line of motion from $O$, and $\\vec{r}\\times\\vec{p}$ points in a fixed direction.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
        question: 'A body rolls without slipping down an incline of angle $\\theta$. The minimum coefficient of static friction $\\mu_{\\min}$ needed to prevent slipping is:',
        correct: '$\\frac{\\tan\\theta}{1 + R^2/k^2}$',
        distractors: [
          '$\\frac{\\tan\\theta}{1 + k^2/R^2}$',
          '$\\tan\\theta$',
          '$\\frac{\\sin\\theta}{1 + R^2/k^2}$'
        ],
        solution: 'Required friction $f = \\frac{mg\\sin\\theta}{1 + R^2/k^2} \\le \\mu mg\\cos\\theta \\Rightarrow \\mu_{\\min} = \\frac{\\tan\\theta}{1 + R^2/k^2}$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'A hollow cylinder and a solid cylinder of the same mass and radius are given the same angular impulse about their symmetry axes. Which one acquires a greater angular kinetic energy?',
        correct: 'Solid cylinder (twice as much as hollow cylinder)',
        distractors: [
          'Hollow cylinder (twice as much as solid cylinder)',
          'Both acquire the same kinetic energy',
          'Solid cylinder (four times as much)'
        ],
        solution: 'Equal angular impulse gives equal angular momentum $L$. Since $K = \\frac{L^2}{2I}$ and $I_{\\text{solid}} = \\frac{1}{2}MR^2 = \\frac{1}{2}I_{\\text{hollow}}$, we get $K_{\\text{solid}} = 2 K_{\\text{hollow}}$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Hard',
        question: 'A uniform disc of radius $R$ rolls without slipping on a horizontal surface with speed $v$. The speed of a point on the rim located at the same horizontal level as the centre (front/back edge) is:',
        correct: '$\\sqrt{2}v$',
        distractors: ['$v$', '$2v$', '$\\frac{v}{\\sqrt{2}}$'],
        solution: 'At the front/back rim point, translational velocity $v$ (horizontal) and tangential velocity $\\omega R = v$ (vertical) are perpendicular, giving resultant speed $\\sqrt{v^2 + v^2} = \\sqrt{2}v$.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
        question: 'If a rigid body is in complete mechanical equilibrium, then:',
        correct: '$\\sum \\vec{F}_{\\text{ext}} = \\vec{0}$ and $\\sum \\vec{\\tau}_{\\text{ext}} = \\vec{0}$ about any point',
        distractors: [
          'Only $\\sum \\vec{F}_{\\text{ext}} = \\vec{0}$ is required',
          'Only $\\sum \\vec{\\tau}_{\\text{ext}} = \\vec{0}$ about COM is required',
          'The body must necessarily be at rest'
        ],
        solution: 'Complete mechanical equilibrium (both translational and rotational) requires zero net external force and zero net external torque (note: a body moving with constant $v$ and constant $\\omega$ is also in dynamic equilibrium).'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'The rotational analogue of mass (inertia) in linear motion is:',
        correct: 'Moment of inertia',
        distractors: ['Torque', 'Angular momentum', 'Radius of gyration'],
        solution: 'Moment of inertia $I = \\sum m_i r_i^2$ quantifies rotational inertia, playing the exact role of mass $m$ in $\\tau = I\\alpha$ and $K = \\frac{1}{2}I\\omega^2$.'
      }
    ];
    conceptual.forEach(mcq);

    // --- Generator 1: MOI of Standard Bodies (Parallel & Perpendicular Axis) (10 Qs: 7 MCQ, 3 Num) ---
    const moiCases = [
      { name: 'uniform circular disc about its symmetry axis', coef: 0.5, M: 4, R: 2, isNum: false },
      { name: 'thin circular ring about a diameter', coef: 0.5, M: 6, R: 2, isNum: false },
      { name: 'solid sphere about a diameter', coef: 0.4, M: 5, R: 2, isNum: false },
      { name: 'solid sphere about a tangent', coef: 1.4, M: 5, R: 1, isNum: false },
      { name: 'hollow spherical shell about a tangent', coef: 5 / 3, M: 3, R: 2, isNum: false },
      { name: 'uniform disc about an in-plane tangent', coef: 1.25, M: 4, R: 2, isNum: false },
      { name: 'thin uniform rod of length $L$ about one end perpendicular to its length', coef: 1 / 3, M: 6, R: 3, isRod: true, isNum: false },
      { name: 'solid cylinder about its geometric axis', coef: 0.5, M: 8, R: 2, isNum: true },
      { name: 'uniform rod of length $L$ about its centre perpendicular to its length', coef: 1 / 12, M: 12, R: 2, isRod: true, isNum: true },
      { name: 'thin circular ring about a tangent perpendicular to its plane', coef: 2, M: 3, R: 2, isNum: true }
    ];
    moiCases.forEach((tc) => {
      const I = tc.coef * tc.M * tc.R * tc.R;
      const dimTxt = tc.isRod ? `length $${tc.R}\\text{ m}$` : `radius $${tc.R}\\text{ m}$`;
      const sym = tc.isRod ? 'L' : 'R';
      const sol = `$I = (${fmt(tc.coef, 3)}) M ${sym}^2 = (${fmt(tc.coef, 3)})(${tc.M})(${tc.R})^2 = ${fmt(I, 2)}\\text{ kg}\\cdot\\text{m}^2$.`;
      if (tc.isNum) {
        num({ diff: 'Easy', question: `Find the moment of inertia of a ${tc.name}, having mass $${tc.M}\\text{ kg}$ and ${dimTxt} (in $\\text{kg}\\cdot\\text{m}^2$).`, answer: I, solution: sol });
      } else {
        const opts = numericOptions(I, 'kg\\cdot m^2', [0.5, 2, 1.5, 0.75]);
        mcq({ diff: 'Easy', question: `The moment of inertia of a ${tc.name} of mass $${tc.M}\\text{ kg}$ and ${dimTxt} is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 2: Radius of Gyration & Ratios (9 Qs: 7 MCQ, 2 Num) ---
    const rogCases = [
      { body: 'solid sphere about a diameter', R: 10, c: 0.4, isNum: false },
      { body: 'uniform disc about its central perpendicular axis', R: 8, c: 0.5, isNum: false },
      { body: 'uniform rod of length $12\\text{ m}$ about its centre', R: 12, c: 1 / 12, isRod: true, isNum: false },
      { body: 'thin circular ring about a tangent perpendicular to its plane', R: 5, c: 2, isNum: false },
      { body: 'uniform disc about a tangent perpendicular to its plane', R: 6, c: 1.5, isNum: false },
      { body: 'uniform circular disc about a diameter', R: 10, c: 0.25, isNum: false },
      { body: 'hollow cylinder about its geometric axis', R: 7, c: 1, isNum: false },
      { body: 'uniform circular disc about a diameter', R: 12, c: 0.25, isNum: true },
      { body: 'uniform rod of length $6\\text{ m}$ about one end', R: 6, c: 1 / 3, isRod: true, isNum: true }
    ];
    rogCases.forEach((tc) => {
      const K = Math.sqrt(tc.c) * tc.R;
      const spec = tc.isRod ? tc.body : `${tc.body} (radius $R = ${tc.R}\\text{ m}$)`;
      const sol = `$I = M K^2 \\Rightarrow K = \\sqrt{${fmt(tc.c, 3)}} \\times ${tc.R} = ${fmt(K, 2)}\\text{ m}$.`;
      if (tc.isNum) {
        num({ diff: 'Easy', question: `Find the radius of gyration of a ${spec} (in $\\text{m}$, rounded to 2 decimal places if needed).`, answer: Number(fmt(K, 2)), solution: sol });
      } else {
        const opts = numericOptions(K, 'm', [0.5, 1.5, 2, 0.75]);
        mcq({ diff: 'Easy', question: `The radius of gyration of a ${spec} is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 3: Torque τ = Iα & Pulley-Block Rotation (9 Qs: 6 MCQ, 3 Num) ---
    const torqCases = [
      { mode: 'wheel', I: 4, tau: 12, t: 5, ask: 'w', isNum: false },
      { mode: 'wheel', I: 2, tau: 10, t: 4, ask: 'K', isNum: false },
      { mode: 'wheel', I: 5, tau: 20, t: 3, ask: 'w', isNum: false },
      { mode: 'pulley', M: 4, m: 2, isNum: false },
      { mode: 'pulley', M: 6, m: 3, isNum: false },
      { mode: 'pulley', M: 2, m: 4, isNum: false },
      { mode: 'wheel', I: 4, tau: 16, t: 5, ask: 'w', isNum: true },
      { mode: 'pulley', M: 8, m: 6, isNum: true },
      { mode: 'wheel', I: 2, tau: 6, t: 4, ask: 'K', isNum: true }
    ];
    torqCases.forEach((tc) => {
      const g = 10;
      if (tc.mode === 'wheel') {
        const alpha = tc.tau / tc.I;
        const w = alpha * tc.t;
        const K = 0.5 * tc.I * w * w;
        const val = tc.ask === 'w' ? w : K;
        const unit = tc.ask === 'w' ? 'rad/s' : 'J';
        const label = tc.ask === 'w' ? 'angular velocity' : 'rotational kinetic energy';
        const sol = `$\\alpha = \\frac{\\tau}{I} = \\frac{${tc.tau}}{${tc.I}} = ${fmt(alpha)}\\text{ rad/s}^2$, so $\\omega = \\alpha t = ${fmt(w)}\\text{ rad/s}$` + (tc.ask === 'K' ? ` and $K = \\frac{1}{2}I\\omega^2 = \\frac{1}{2}(${tc.I})(${fmt(w)})^2 = ${fmt(K)}\\text{ J}$.` : '.');
        if (tc.isNum) {
          num({ diff: 'Easy', question: `A flywheel of moment of inertia $${tc.I}\\text{ kg}\\cdot\\text{m}^2$ starts from rest under a constant torque of $${tc.tau}\\text{ N}\\cdot\\text{m}$. Find its ${label} after $${tc.t}\\text{ s}$ (in $\\text{${unit}}$).`, answer: val, solution: sol });
        } else {
          const opts = numericOptions(val, unit, [0.5, 2, 1.5, 0.75]);
          mcq({ diff: 'Easy', question: `A constant torque of $${tc.tau}\\text{ N}\\cdot\\text{m}$ acts on a stationary wheel of MOI $${tc.I}\\text{ kg}\\cdot\\text{m}^2$ for $${tc.t}\\text{ s}$. Its resulting ${label} is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        // Disc pulley mass M, hanging block mass m: a = mg / (m + M/2)
        const a = (tc.m * g) / (tc.m + tc.M / 2);
        const sol = `For a uniform disc pulley ($I = \\frac{1}{2}MR^2$), $a = \\frac{mg}{m + M/2} = \\frac{${tc.m}\\times 10}{${tc.m} + ${tc.M / 2}} = ${fmt(a, 2)}\\text{ m/s}^2$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `A light string wrapped around a uniform disc pulley of mass $M = ${tc.M}\\text{ kg}$ carries a hanging block of mass $m = ${tc.m}\\text{ kg}$ ($g = 10\\text{ m/s}^2$). Find the downward acceleration of the block (in $\\text{m/s}^2$).`, answer: Number(fmt(a, 2)), solution: sol });
        } else {
          const opts = numericOptions(a, 'm/s^2', [0.5, 1.5, 2, 0.75]);
          mcq({ diff: 'Moderate', question: `A block of mass $${tc.m}\\text{ kg}$ hangs from a cord wound around a uniform disc pulley of mass $${tc.M}\\text{ kg}$ free to rotate about its fixed axle ($g = 10\\text{ m/s}^2$). The downward acceleration of the block is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 4: Angular Momentum Conservation I1 w1 = I2 w2 (9 Qs: 6 MCQ, 3 Num) ---
    const amcCases = [
      { I1: 4, w1: 15, I2: 6, ask: 'w', isNum: false },
      { I1: 2, w1: 20, I2: 5, ask: 'w', isNum: false },
      { I1: 3, w1: 12, I2: 9, ask: 'w', isNum: false },
      { I1: 4, w1: 10, I2: 8, ask: 'loss', isNum: false },
      { I1: 2, w1: 12, I2: 6, ask: 'loss', isNum: false },
      { I1: 6, w1: 10, I2: 10, ask: 'loss', isNum: false },
      { I1: 5, w1: 18, I2: 9, ask: 'w', isNum: true },
      { I1: 4, w1: 12, I2: 6, ask: 'loss', isNum: true },
      { I1: 3, w1: 20, I2: 5, ask: 'w', isNum: true }
    ];
    amcCases.forEach((tc) => {
      const wf = (tc.I1 * tc.w1) / tc.I2;
      const Ki = 0.5 * tc.I1 * tc.w1 * tc.w1;
      const Kf = 0.5 * tc.I2 * wf * wf;
      const loss = Ki - Kf;
      const val = tc.ask === 'w' ? wf : loss;
      const unit = tc.ask === 'w' ? 'rad/s' : 'J';
      const label = tc.ask === 'w' ? 'final common angular velocity' : 'loss in rotational kinetic energy';
      const sol = `By conservation of angular momentum, $\\omega_f = \\frac{I_1 \\omega_1}{I_2} = \\frac{${tc.I1}\\times ${tc.w1}}{${tc.I2}} = ${fmt(wf)}\\text{ rad/s}$` + (tc.ask === 'loss' ? `. $\\Delta K = \\frac{1}{2}I_1\\omega_1^2 - \\frac{1}{2}I_2\\omega_f^2 = ${fmt(Ki)} - ${fmt(Kf)} = ${fmt(loss)}\\text{ J}$.` : '.');
      if (tc.isNum) {
        num({ diff: 'Moderate', question: `A rotating disc of MOI $I_1 = ${tc.I1}\\text{ kg}\\cdot\\text{m}^2$ spins at $${tc.w1}\\text{ rad/s}$. A stationary coaxial disc is gently dropped onto it, raising the total MOI to $I_2 = ${tc.I2}\\text{ kg}\\cdot\\text{m}^2$. Find the ${label} (in $\\text{${unit}}$).`, answer: val, solution: sol });
      } else {
        const opts = numericOptions(val, unit, [0.5, 1.5, 2, 0.75]);
        mcq({ diff: 'Moderate', question: `A turntable ($I_1 = ${tc.I1}\\text{ kg}\\cdot\\text{m}^2$) rotates freely at $${tc.w1}\\text{ rad/s}$. A coaxial ring is dropped gently onto it so the combined MOI becomes $${tc.I2}\\text{ kg}\\cdot\\text{m}^2$. The ${label} is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 5: Pure Rolling Down Incline (a, f, mu_min) (9 Qs: 6 MCQ, 3 Num) ---
    const rollIncCases = [
      { body: 'solid sphere', c: 0.4, deg: 30, ask: 'a', isNum: false },
      { body: 'uniform disc', c: 0.5, deg: 30, ask: 'a', isNum: false },
      { body: 'thin ring', c: 1, deg: 30, ask: 'a', isNum: false },
      { body: 'hollow sphere', c: 2 / 3, deg: 30, ask: 'a', isNum: false },
      { body: 'uniform disc', c: 0.5, deg: 45, ask: 'mu', isNum: false },
      { body: 'solid sphere', c: 0.4, deg: 45, ask: 'mu', isNum: false },
      { body: 'thin ring', c: 1, deg: 37, ask: 'a', isNum: true },
      { body: 'uniform disc', c: 0.5, deg: 37, ask: 'a', isNum: true },
      { body: 'thin ring', c: 1, deg: 45, ask: 'mu', isNum: true }
    ];
    const trigR = { 30: { s: 0.5, t: 1 / Math.sqrt(3) }, 37: { s: 0.6, t: 0.75 }, 45: { s: Math.SQRT1_2, t: 1 } };
    rollIncCases.forEach((tc) => {
      const g = 10;
      const tr = trigR[tc.deg];
      if (tc.ask === 'a') {
        const a = (g * tr.s) / (1 + tc.c);
        const sol = `For a ${tc.body}, $k^2/R^2 = ${fmt(tc.c, 2)}$. Pure rolling acceleration $a = \\frac{g\\sin ${tc.deg}^\\circ}{1 + k^2/R^2} = \\frac{10(${tr.s})}{1 + ${fmt(tc.c, 2)}} = ${fmt(a, 2)}\\text{ m/s}^2$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `A ${tc.body} rolls without slipping down an inclined plane making $${tc.deg}^\\circ$ with the horizontal ($g = 10\\text{ m/s}^2$). Find its linear acceleration down the incline (in $\\text{m/s}^2$).`, answer: Number(fmt(a, 2)), solution: sol });
        } else {
          const opts = numericOptions(a, 'm/s^2', [0.5, 1.5, 2, 0.75]);
          mcq({ diff: 'Moderate', question: `A ${tc.body} executes pure rolling down a $${tc.deg}^\\circ$ incline ($g = 10\\text{ m/s}^2$). Its centre-of-mass acceleration is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const mu = tr.t / (1 + 1 / tc.c);
        const sol = `$\\mu_{\\min} = \\frac{\\tan ${tc.deg}^\\circ}{1 + R^2/k^2} = \\frac{${fmt(tr.t, 2)}}{1 + ${fmt(1 / tc.c, 2)}} = ${fmt(mu, 2)}$.`;
        if (tc.isNum) {
          num({ diff: 'Hard', question: `Find the minimum coefficient of static friction required for a ${tc.body} to roll without slipping down a $${tc.deg}^\\circ$ inclined plane.`, answer: Number(fmt(mu, 2)), solution: sol });
        } else {
          const opts = numericOptions(mu, '', [0.5, 2, 1.5, 0.75]);
          mcq({ diff: 'Hard', question: `The minimum coefficient of static friction needed for pure rolling of a ${tc.body} down a $${tc.deg}^\\circ$ incline is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 6: Rolling Kinetic Energy (Total, Rotational, Fraction) (9 Qs: 7 MCQ, 2 Num) ---
    const rkeCases = [
      { body: 'solid sphere', c: 0.4, m: 5, v: 4, isNum: false },
      { body: 'uniform disc', c: 0.5, m: 4, v: 6, isNum: false },
      { body: 'thin ring', c: 1, m: 3, v: 4, isNum: false },
      { body: 'hollow sphere', c: 2 / 3, m: 6, v: 3, isNum: false },
      { body: 'solid cylinder', c: 0.5, m: 8, v: 5, isNum: false },
      { body: 'solid sphere', c: 0.4, m: 10, v: 2, isNum: false },
      { body: 'thin hollow cylinder', c: 1, m: 5, v: 6, isNum: false },
      { body: 'uniform disc', c: 0.5, m: 4, v: 4, isNum: true },
      { body: 'solid sphere', c: 0.4, m: 5, v: 2, isNum: true }
    ];
    rkeCases.forEach((tc) => {
      const Ktot = 0.5 * tc.m * tc.v * tc.v * (1 + tc.c);
      const sol = `$K_{\\text{total}} = \\frac{1}{2}mv^2\\left(1 + \\frac{k^2}{R^2}\\right) = \\frac{1}{2}(${tc.m})(${tc.v})^2(1 + ${fmt(tc.c, 2)}) = ${fmt(Ktot)}\\text{ J}$.`;
      if (tc.isNum) {
        num({ diff: 'Easy', question: `A ${tc.body} of mass $${tc.m}\\text{ kg}$ rolls without slipping on a flat road with centre-of-mass speed $${tc.v}\\text{ m/s}$. Find its total kinetic energy (in $\\text{J}$).`, answer: Ktot, solution: sol });
      } else {
        const opts = numericOptions(Ktot, 'J', [0.5, 1.5, 2, 0.75]);
        mcq({ diff: 'Easy', question: `A ${tc.body} of mass $${tc.m}\\text{ kg}$ rolls without slipping at $${tc.v}\\text{ m/s}$. Its total kinetic energy is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 7: Speed at Bottom & Rolling Up Incline Max Height (9 Qs: 6 MCQ, 3 Num) ---
    const rollHCases = [
      { body: 'uniform disc', c: 0.5, h: 3, ask: 'v', isNum: false },
      { body: 'solid sphere', c: 0.4, h: 7, ask: 'v', isNum: false },
      { body: 'thin ring', c: 1, h: 5, ask: 'v', isNum: false },
      { body: 'uniform disc', c: 0.5, v: 4, ask: 'h', isNum: false },
      { body: 'solid sphere', c: 0.4, v: 10, ask: 'h', isNum: false },
      { body: 'thin ring', c: 1, v: 6, ask: 'h', isNum: false },
      { body: 'thin ring', c: 1, h: 3.6, ask: 'v', isNum: true },
      { body: 'uniform disc', c: 0.5, v: 6, ask: 'h', isNum: true },
      { body: 'solid sphere', c: 0.4, h: 1.75, ask: 'v', isNum: true }
    ];
    rollHCases.forEach((tc) => {
      const g = 10;
      if (tc.ask === 'v') {
        const v = Math.sqrt((2 * g * tc.h) / (1 + tc.c));
        const sol = `$mgh = \\frac{1}{2}mv^2(1 + k^2/R^2) \\Rightarrow v = \\sqrt{\\frac{2gh}{1 + ${fmt(tc.c, 2)}}} = \\sqrt{\\frac{2(10)(${tc.h})}{${fmt(1 + tc.c, 2)}}} = ${fmt(v, 2)}\\text{ m/s}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `A ${tc.body} starts from rest at vertical height $${tc.h}\\text{ m}$ and rolls without slipping to the bottom of a ramp ($g = 10\\text{ m/s}^2$). Find its speed at the bottom (in $\\text{m/s}$).`, answer: Number(fmt(v, 2)), solution: sol });
        } else {
          const opts = numericOptions(v, 'm/s', [0.5, 1.5, 2, 0.75]);
          mcq({ diff: 'Easy', question: `Released from rest at height $${tc.h}\\text{ m}$, a ${tc.body} rolls smoothly to the foot of an incline ($g = 10\\text{ m/s}^2$). Its centre-of-mass speed at the bottom is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const h = (tc.v * tc.v * (1 + tc.c)) / (2 * g);
        const sol = `$h = \\frac{v^2(1 + k^2/R^2)}{2g} = \\frac{${tc.v}^2(1 + ${fmt(tc.c, 2)})}{20} = ${fmt(h, 2)}\\text{ m}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `A ${tc.body} rolling without slipping at $${tc.v}\\text{ m/s}$ rolls up a rough inclined plane ($g = 10\\text{ m/s}^2$). Find the maximum vertical height it climbs (in $\\text{m}$).`, answer: Number(fmt(h, 2)), solution: sol });
        } else {
          const opts = numericOptions(h, 'm', [0.5, 1.5, 2, 0.75]);
          mcq({ diff: 'Easy', question: `A ${tc.body} moving with pure rolling speed $${tc.v}\\text{ m/s}$ ascends an incline ($g = 10\\text{ m/s}^2$). The maximum vertical height reached is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 8: Hinged Rod Falling & Bullet-Rod Collision (9 Qs: 6 MCQ, 3 Num) ---
    const rodCases = [
      { mode: 'fall', L: 3, ask: 'vtip', isNum: false },
      { mode: 'fall', L: 1.2, ask: 'w', isNum: false },
      { mode: 'fall', L: 0.75, ask: 'alpha', isNum: false },
      { mode: 'hit', M: 3, L: 2, m: 1, v: 8, isNum: false },
      { mode: 'hit', M: 6, L: 1, m: 1, v: 9, isNum: false },
      { mode: 'hit', M: 3, L: 1, m: 2, v: 6, isNum: false },
      { mode: 'fall', L: 1.2, ask: 'vtip', isNum: true },
      { mode: 'fall', L: 1.5, ask: 'alpha', isNum: true },
      { mode: 'hit', M: 3, L: 1, m: 1, v: 10, isNum: true }
    ];
    rodCases.forEach((tc) => {
      const g = 10;
      if (tc.mode === 'fall') {
        const alpha = (1.5 * g) / tc.L;
        const w = Math.sqrt((3 * g) / tc.L);
        const vtip = Math.sqrt(3 * g * tc.L);
        const val = tc.ask === 'alpha' ? alpha : tc.ask === 'w' ? w : vtip;
        const unit = tc.ask === 'alpha' ? 'rad/s^2' : tc.ask === 'w' ? 'rad/s' : 'm/s';
        const label = tc.ask === 'alpha' ? 'initial angular acceleration upon release' : tc.ask === 'w' ? 'angular speed when it reaches the vertical position' : 'linear speed of its free tip when vertical';
        const sol = tc.ask === 'alpha'
          ? `$\\alpha = \\frac{3g}{2L} = \\frac{15}{${tc.L}} = ${fmt(alpha)}\\text{ rad/s}^2$.`
          : tc.ask === 'w'
            ? `$\\omega = \\sqrt{\\frac{3g}{L}} = \\sqrt{\\frac{30}{${tc.L}}} = ${fmt(w)}\\text{ rad/s}$.`
            : `$v_{\\text{tip}} = \\sqrt{3gL} = \\sqrt{30(${tc.L})} = ${fmt(vtip)}\\text{ m/s}$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `A uniform thin rod of length $${tc.L}\\text{ m}$ hinged smoothly at one end is released from rest in the horizontal position ($g = 10\\text{ m/s}^2$). Find the ${label} (in $\\text{${unit}}$).`, answer: val, solution: sol });
        } else {
          const opts = numericOptions(val, unit, [0.5, 1.5, 2, 0.75]);
          mcq({ diff: 'Moderate', question: `A uniform rod of length $${tc.L}\\text{ m}$ pivoted at one end is released from horizontal ($g = 10\\text{ m/s}^2$). Its ${label} is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        // Bullet mass m hits bottom tip of hanging rod (M, L) and sticks: m v L = (ML^2/3 + m L^2) w => w = m v / ((M/3 + m) L)
        const w = (tc.m * tc.v) / ((tc.M / 3 + tc.m) * tc.L);
        const sol = `Conserving angular momentum about the pivot: $m v L = \\left(\\frac{ML^2}{3} + mL^2\\right)\\omega \\Rightarrow \\omega = \\frac{${tc.m}\\times ${tc.v}}{(${fmt(tc.M / 3)} + ${tc.m})(${tc.L})} = ${fmt(w, 2)}\\text{ rad/s}$.`;
        if (tc.isNum) {
          num({ diff: 'Hard', question: `A uniform rod of mass $${tc.M}\\text{ kg}$ and length $${tc.L}\\text{ m}$ hangs vertically from a smooth top pivot. A clay ball of mass $${tc.m}\\text{ kg}$ moving horizontally at $${tc.v}\\text{ m/s}$ strikes and sticks to the bottom tip. Find the angular velocity of the system just after impact (in $\\text{rad/s}$).`, answer: Number(fmt(w, 2)), solution: sol });
        } else {
          const opts = numericOptions(w, 'rad/s', [0.5, 1.5, 2, 0.75]);
          mcq({ diff: 'Hard', question: `A $${tc.m}\\text{ kg}$ putty ball moving horizontally at $${tc.v}\\text{ m/s}$ hits and sticks to the lower end of a pivoted vertical rod ($M = ${tc.M}\\text{ kg}$, $L = ${tc.L}\\text{ m}$). The resulting angular speed is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 9: Vector Torque τ = r x F & Angular Momentum L = r x p (9 Qs: 6 MCQ, 3 Num) ---
    const vecRotCases = [
      { r: [2, 3, 0], F: [0, 0, 5], mode: 'tau', isNum: false },
      { r: [3, 4, 0], F: [4, -3, 0], mode: 'tau', isNum: false },
      { r: [1, 2, 2], F: [2, 1, -1], mode: 'tau', isNum: false },
      { r: [4, 0, 0], v: [0, 3, 4], m: 2, mode: 'L', isNum: false },
      { r: [0, 3, 0], v: [4, 0, 0], m: 5, mode: 'L', isNum: false },
      { r: [2, 2, 0], F: [3, -3, 0], mode: 'tau', isNum: false },
      { r: [3, 0, 0], F: [2, 4, 0], mode: 'tau', isNum: true },
      { r: [0, 5, 0], v: [3, 4, 0], m: 2, mode: 'L', isNum: true },
      { r: [2, 1, 0], F: [1, 5, 0], mode: 'tau', isNum: true }
    ];
    const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const vecStr = (v) => `${v[0]}\\hat{i} ${v[1] >= 0 ? '+' : '-'} ${Math.abs(v[1])}\\hat{j} ${v[2] >= 0 ? '+' : '-'} ${Math.abs(v[2])}\\hat{k}`;
    vecRotCases.forEach((tc) => {
      if (tc.mode === 'tau') {
        const t = cross(tc.r, tc.F);
        const mag = Math.sqrt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]);
        const sol = `$\\vec{\\tau} = \\vec{r}\\times\\vec{F} = (${vecStr(t)})\\text{ N}\\cdot\\text{m}$. Magnitude $= \\sqrt{${t[0]}^2 + ${t[1]}^2 + ${t[2]}^2} = ${fmt(mag, 2)}\\text{ N}\\cdot\\text{m}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `A force $\\vec{F} = (${vecStr(tc.F)})\\text{ N}$ acts at position $\\vec{r} = (${vecStr(tc.r)})\\text{ m}$. Find the magnitude of the torque about the origin (in $\\text{N}\\cdot\\text{m}$).`, answer: Number(fmt(mag, 2)), solution: sol });
        } else {
          const opts = numericOptions(mag, 'N\\cdot m', [0.5, 1.5, 2, 0.75]);
          mcq({ diff: 'Easy', question: `The magnitude of torque about the origin due to force $\\vec{F} = (${vecStr(tc.F)})\\text{ N}$ applied at $\\vec{r} = (${vecStr(tc.r)})\\text{ m}$ is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const p = [tc.m * tc.v[0], tc.m * tc.v[1], tc.m * tc.v[2]];
        const L = cross(tc.r, p);
        const mag = Math.sqrt(L[0] * L[0] + L[1] * L[1] + L[2] * L[2]);
        const sol = `$\\vec{p} = m\\vec{v} = (${vecStr(p)})\\text{ kg}\\cdot\\text{m/s}$. $\\vec{L} = \\vec{r}\\times\\vec{p} = (${vecStr(L)})$, so $|\\vec{L}| = ${fmt(mag, 2)}\\text{ kg}\\cdot\\text{m}^2/\\text{s}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `A particle of mass $${tc.m}\\text{ kg}$ located at $\\vec{r} = (${vecStr(tc.r)})\\text{ m}$ moves with velocity $\\vec{v} = (${vecStr(tc.v)})\\text{ m/s}$. Find the magnitude of its angular momentum about the origin (in $\\text{kg}\\cdot\\text{m}^2/\\text{s}$).`, answer: Number(fmt(mag, 2)), solution: sol });
        } else {
          const opts = numericOptions(mag, 'kg\\cdot m^2/s', [0.5, 1.5, 2, 0.75]);
          mcq({ diff: 'Easy', question: `A $${tc.m}\\text{ kg}$ particle at $\\vec{r} = (${vecStr(tc.r)})\\text{ m}$ has velocity $\\vec{v} = (${vecStr(tc.v)})\\text{ m/s}$. The magnitude of its angular momentum about the origin is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 10: Composite Systems MOI (Annular Disc, 4-Mass Square, 3-Rod Triangle) (9 Qs: 6 MCQ, 3 Num) ---
    const compMoiCases = [
      { mode: 'annular', M: 4, R1: 1, R2: 3, isNum: false },
      { mode: 'annular', M: 6, R1: 2, R2: 4, isNum: false },
      { mode: 'sq4', m: 2, a: 2, isNum: false },
      { mode: 'sq4', m: 3, a: 4, isNum: false },
      { mode: 'tri3', M: 2, L: 2, isNum: false },
      { mode: 'tri3', M: 6, L: 1, isNum: false },
      { mode: 'annular', M: 2, R1: 2, R2: 3, isNum: true },
      { mode: 'sq4', m: 1, a: 2, isNum: true },
      { mode: 'tri3', M: 4, L: 3, isNum: true }
    ];
    compMoiCases.forEach((tc) => {
      if (tc.mode === 'annular') {
        const I = 0.5 * tc.M * (tc.R1 * tc.R1 + tc.R2 * tc.R2);
        const sol = `For a uniform annular disc of mass $M$, $I = \\frac{1}{2}M(R_1^2 + R_2^2) = \\frac{1}{2}(${tc.M})(${tc.R1}^2 + ${tc.R2}^2) = ${fmt(I)}\\text{ kg}\\cdot\\text{m}^2$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `Find the moment of inertia of a uniform annular disc of mass $${tc.M}\\text{ kg}$, inner radius $${tc.R1}\\text{ m}$, and outer radius $${tc.R2}\\text{ m}$ about its central symmetry axis (in $\\text{kg}\\cdot\\text{m}^2$).`, answer: I, solution: sol });
        } else {
          const opts = numericOptions(I, 'kg\\cdot m^2', [0.5, 1.5, 2, 0.75]);
          mcq({ diff: 'Moderate', question: `A uniform flat annular disc of mass $${tc.M}\\text{ kg}$ has inner radius $${tc.R1}\\text{ m}$ and outer radius $${tc.R2}\\text{ m}$. Its MOI about its central perpendicular axis is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else if (tc.mode === 'sq4') {
        // 4 equal masses m at corners of square of side a, axis perpendicular through centre: r^2 = a^2/2 => I = 4 * m * (a^2/2) = 2 m a^2
        const I = 2 * tc.m * tc.a * tc.a;
        const sol = `Distance of each corner from square centre is $r = a/\\sqrt{2}$. Total $I = 4 m r^2 = 4 m (a^2/2) = 2 m a^2 = 2(${tc.m})(${tc.a})^2 = ${fmt(I)}\\text{ kg}\\cdot\\text{m}^2$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `Four point masses each of $${tc.m}\\text{ kg}$ are fixed at the corners of a light rigid square frame of side $${tc.a}\\text{ m}$. Find the MOI of the system about an axis through the centre perpendicular to the square (in $\\text{kg}\\cdot\\text{m}^2$).`, answer: I, solution: sol });
        } else {
          const opts = numericOptions(I, 'kg\\cdot m^2', [0.5, 2, 1.5, 0.25]);
          mcq({ diff: 'Easy', question: `Four identical particles of mass $${tc.m}\\text{ kg}$ sit at the vertices of a square of side $${tc.a}\\text{ m}$. The MOI about an axis perpendicular to the square passing through its centre is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        // 3 identical rods of mass M, length L forming equilateral triangle, axis perpendicular through centroid:
        // Each rod: I_rod = ML^2/12 + M (L/(2 sqrt(3)))^2 = ML^2/12 + ML^2/12 = ML^2/6. Total for 3 rods = 3 * ML^2/6 = ML^2/2.
        const I = 0.5 * tc.M * tc.L * tc.L;
        const sol = `For each rod, distance from centroid to midpoint is $d = \\frac{L}{2\\sqrt{3}}$, so $I_{\\text{rod}} = \\frac{ML^2}{12} + M\\frac{L^2}{12} = \\frac{ML^2}{6}$. For three rods, $I = 3\\times\\frac{ML^2}{6} = \\frac{1}{2}ML^2 = \\frac{1}{2}(${tc.M})(${tc.L})^2 = ${fmt(I)}\\text{ kg}\\cdot\\text{m}^2$.`;
        if (tc.isNum) {
          num({ diff: 'Hard', question: `Three identical thin rods, each of mass $${tc.M}\\text{ kg}$ and length $${tc.L}\\text{ m}$, are joined to form an equilateral triangle. Find the MOI of the triangle about an axis passing through its centroid perpendicular to its plane (in $\\text{kg}\\cdot\\text{m}^2$).`, answer: I, solution: sol });
        } else {
          const opts = numericOptions(I, 'kg\\cdot m^2', [0.5, 2, 1.5, 0.25]);
          mcq({ diff: 'Hard', question: `Three uniform rods each of mass $${tc.M}\\text{ kg}$ and length $${tc.L}\\text{ m}$ form an equilateral triangular frame. Its MOI about an axis perpendicular to its plane through the centroid is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    return out;
  },

  // =========================================================================
  // 7. GRAVITATION (phy-gravitation)
  // =========================================================================
  'phy-gravitation': () => {
    const { out, mcq, num } = makeChapterHelper('phy-gravitation');

    // --- 18 Hand-crafted 2026/2025 Conceptual, Statement & Trap MCQs ---
    const conceptual = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'Statement I: The gravitational field inside a uniform hollow spherical shell is identically zero everywhere. Statement II: The gravitational potential inside a uniform hollow spherical shell is also zero everywhere.',
        correct: 'Statement I is true but Statement II is false',
        distractors: [
          'Both Statement I and Statement II are true',
          'Statement I is false but Statement II is true',
          'Both Statement I and Statement II are false'
        ],
        solution: 'Inside a uniform spherical shell of mass $M$ and radius $R$, the gravitational field $E = 0$, so potential $V$ is constant throughout the interior and equals its surface value $V = -\\frac{GM}{R} \\neq 0$.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'Kepler\'s Second Law (the line joining a planet to the Sun sweeps out equal areas in equal intervals of time) is a direct consequence of the conservation of:',
        correct: 'Angular momentum',
        distractors: ['Linear momentum', 'Kinetic energy', 'Potential energy'],
        solution: 'Areal velocity $\\frac{dA}{dt} = \\frac{L}{2m}$. Because gravitational force is central ($\\vec{\\tau} = 0$), angular momentum $L$ is conserved, making $\\frac{dA}{dt}$ constant.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
        question: 'For a uniform solid sphere of mass $M$ and radius $R$, the gravitational potential at its centre compared to the potential at its surface ($V_s = -GM/R$) is:',
        correct: '$\\frac{3}{2} V_s$ (i.e., $-\\frac{3GM}{2R}$)',
        distractors: ['$V_s$', '$0$', '$2 V_s$'],
        solution: 'Inside a uniform solid sphere, $V(r) = -\\frac{GM}{2R^3}(3R^2 - r^2)$. At the centre $r = 0$, $V(0) = -\\frac{3GM}{2R} = \\frac{3}{2}V_s$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'The escape velocity $v_e$ of a body projected from Earth\'s surface:',
        correct: 'Is independent of both the mass of the body and the angle of projection',
        distractors: [
          'Depends inversely on the mass of the body',
          'Is minimum for vertical projection and maximum for horizontal projection',
          'Increases with the angle of projection'
        ],
        solution: '$v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR}$. By conservation of energy, it depends only on the planet\'s mass and radius (not on projectile mass or launch angle, ignoring air drag).'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
        question: 'If the Earth suddenly stopped rotating about its own axis, the effective value of acceleration due to gravity $g$ would:',
        correct: 'Increase at the equator and remain unchanged at the poles',
        distractors: [
          'Increase equally everywhere on Earth',
          'Decrease at the equator and remain unchanged at the poles',
          'Increase at the poles and remain unchanged at the equator'
        ],
        solution: '$g\' = g - \\omega^2 R \\cos^2\\lambda$. At the poles $\\lambda = 90^\\circ \\Rightarrow \\cos\\lambda = 0$ (no change), while at the equator $\\lambda = 0^\\circ$, setting $\\omega \\to 0$ increases $g\'$ by $\\omega^2 R$.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
        question: 'A satellite orbits Earth in a circular orbit of radius $r$. If $K, U,$ and $E$ denote its kinetic energy, gravitational potential energy, and total mechanical energy respectively, then:',
        correct: '$E = -K = \\frac{U}{2}$',
        distractors: ['$E = K = -\\frac{U}{2}$', '$E = -2K = U$', '$E = -\\frac{K}{2} = U$'],
        solution: 'For a circular orbit: $K = +\\frac{GMm}{2r}$, $U = -\\frac{GMm}{r}$, and $E = K + U = -\\frac{GMm}{2r}$. Thus $E = -K = U/2$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'A geostationary satellite must revolve:',
        correct: 'In the equatorial plane from West to East with a time period of $24\\text{ hours}$',
        distractors: [
          'In a polar orbit from North to South with a time period of $24\\text{ hours}$',
          'In the equatorial plane from East to West with a time period of $24\\text{ hours}$',
          'In any inclined plane with a time period of $12\\text{ hours}$'
        ],
        solution: 'To appear stationary over a fixed point on Earth, a satellite must match Earth\'s rotation sense (West to East), period ($24\\text{ h}$), and lie in the equatorial plane at altitude $\\approx 36000\\text{ km}$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'If a small body is dropped into a smooth straight tunnel dug along a diameter of the Earth (assumed uniform sphere of radius $R$), its subsequent motion is:',
        correct: 'Simple harmonic motion with time period $T = 2\\pi\\sqrt{\\frac{R}{g}}$',
        distractors: [
          'Uniform acceleration to the centre where it stops permanently',
          'Simple harmonic motion with time period $T = 2\\pi\\sqrt{\\frac{2R}{g}}$',
          'Oscillatory but not simple harmonic'
        ],
        solution: 'Inside a uniform Earth, $g(r) = \\frac{g}{R}r$, giving restoring force $F = -\\frac{mg}{R}x$. This is SHM with $\\omega = \\sqrt{g/R} \\Rightarrow T = 2\\pi\\sqrt{R/g} \\approx 84.6\\text{ min}$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'A satellite orbiting very close to Earth\'s surface has orbital speed $v_o$. By what percentage must its speed be increased so that it escapes Earth\'s gravitational pull?',
        correct: '$41.4\\%$',
        distractors: ['$100\\%$', '$50\\%$', '$25\\%$'],
        solution: '$v_e = \\sqrt{2} v_o \\approx 1.414 v_o$. Fractional increase $= \\frac{v_e - v_o}{v_o}\\times 100 = (\\sqrt{2} - 1)\\times 100 \\approx 41.4\\%$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
        question: 'When a satellite moves from a lower circular orbit to a higher circular orbit around Earth:',
        correct: 'Its kinetic energy decreases, potential energy increases, and total energy increases',
        distractors: [
          'Its kinetic energy increases and potential energy decreases',
          'Both kinetic energy and total energy decrease',
          'Its orbital speed increases while time period decreases'
        ],
        solution: 'As $r$ increases: $K = \\frac{GMm}{2r}$ decreases; $U = -\\frac{GMm}{r}$ becomes less negative (increases); $E = -\\frac{GMm}{2r}$ becomes less negative (increases).'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Easy',
        question: 'An astronaut inside an artificial satellite orbiting Earth experiences weightlessness primarily because:',
        correct: 'Both the satellite and the astronaut are in continuous free fall towards Earth with the same centripetal acceleration',
        distractors: [
          'Earth\'s gravitational force is zero at orbital altitude',
          'Air resistance balances gravity inside the cabin',
          'Gravitational pulls of Moon and Earth cancel out'
        ],
        solution: 'Gravity at LEO is still $\\sim 88\\%$ of surface $g$. Weightlessness arises because both astronaut and cabin accelerate at $g_{\\text{orbit}}$ together, making normal contact force $N = 0$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'Statement I: Gravitational force between two point masses does not depend on the intervening medium. Statement II: If Earth\'s radius shrank by $1\\%$ while its mass remained constant, surface $g$ would increase by $2\\%$.',
        correct: 'Both Statement I and Statement II are true',
        distractors: [
          'Statement I is true but Statement II is false',
          'Statement I is false but Statement II is true',
          'Both Statement I and Statement II are false'
        ],
        solution: 'Gravity has no medium screening effect (unlike electrostatics). Also $g = GM/R^2 \\Rightarrow \\frac{\\Delta g}{g} = -2\\frac{\\Delta R}{R} = -2(-1\\%) = +2\\%$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'For a planet orbiting the Sun in an elliptical orbit with perihelion distance $r_1$ and aphelion distance $r_2$, the ratio of its speeds $v_1 : v_2$ at perihelion and aphelion is:',
        correct: '$r_2 : r_1$',
        distractors: ['$r_1 : r_2$', '$\\sqrt{r_2} : \\sqrt{r_1}$', '$r_2^2 : r_1^2$'],
        solution: 'By conservation of angular momentum at perihelion and aphelion (where $\\vec{v} \\perp \\vec{r}$), $m v_1 r_1 = m v_2 r_2 \\Rightarrow v_1/v_2 = r_2/r_1$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
        question: 'For a small height $h \\ll R$ above Earth\'s surface and a depth $d$ below the surface, the acceleration due to gravity has the same value when:',
        correct: '$d = 2h$',
        distractors: ['$d = h$', '$d = h/2$', '$d = 4h$'],
        solution: '$g_h \\approx g(1 - 2h/R)$ and $g_d = g(1 - d/R)$. Equating them gives $d = 2h$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Easy',
        question: 'The variation of gravitational field magnitude $E(r)$ with distance $r$ from the centre of a uniform solid sphere of radius $R$ is:',
        correct: 'Directly proportional to $r$ for $r < R$, and inversely proportional to $r^2$ for $r > R$',
        distractors: [
          'Zero for $r < R$, and inversely proportional to $r^2$ for $r > R$',
          'Constant for $r < R$, and inversely proportional to $r$ for $r > R$',
          'Inversely proportional to $r$ for $r < R$, and $r^2$ for $r > R$'
        ],
        solution: 'Inside a uniform solid sphere ($r < R$), $E = \\frac{GM}{R^3}r \\propto r$. Outside ($r > R$), $E = \\frac{GM}{r^2} \\propto 1/r^2$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'Two planets have the SAME average density $\\rho$, and their radii are $R_1$ and $R_2$. The ratio of their escape velocities $v_{e1} : v_{e2}$ is:',
        correct: '$R_1 : R_2$',
        distractors: ['$\\sqrt{R_1} : \\sqrt{R_2}$', '$R_1^2 : R_2^2$', '$R_2 : R_1$'],
        solution: '$v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{\\frac{8\\pi G\\rho}{3}} R \\propto R\\sqrt{\\rho}$. At equal density, $v_{e1}/v_{e2} = R_1/R_2$.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Hard',
        question: 'A satellite is in an elliptical orbit of semi-major axis $a$ around a planet of mass $M$. Its total mechanical energy is:',
        correct: '$-\\frac{GMm}{2a}$',
        distractors: ['$-\\frac{GMm}{a}$', '$-\\frac{GMm}{2r_{\\min}}$', '$-\\frac{GMm}{r_{\\max}}$'],
        solution: 'For any bound Keplerian elliptical orbit, total energy depends solely on the semi-major axis $a$: $E = -\\frac{GMm}{2a}$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
        question: 'A comet approaches the Sun along a hyperbolic trajectory. Its total mechanical energy $E$ is:',
        correct: 'Strictly positive ($E > 0$)',
        distractors: ['Strictly negative ($E < 0$)', 'Exactly zero ($E = 0$)', 'Alternating between positive and negative'],
        solution: 'Orbit geometry vs total energy: $E < 0$ (ellipse/circle, bound), $E = 0$ (parabola, escape threshold), $E > 0$ (hyperbola, unbound).'
      }
    ];
    conceptual.forEach(mcq);

    // --- Generator 1: Exact Variation of g with Altitude h (9 Qs: 6 MCQ, 3 Num) ---
    const altCases = [
      { hFrac: 1, g0: 10, isNum: false },
      { hFrac: 2, g0: 9, isNum: false },
      { hFrac: 0.5, g0: 9, isNum: false },
      { hFrac: 3, g0: 16, isNum: false },
      { hFrac: 1, g0: 9.8, isNum: false },
      { hFrac: 4, g0: 10, isNum: false },
      { hFrac: 1, g0: 10, isNum: true },
      { hFrac: 2, g0: 9, isNum: true },
      { hFrac: 0.5, g0: 9, isNum: true }
    ];
    altCases.forEach((tc) => {
      const gh = tc.g0 / Math.pow(1 + tc.hFrac, 2);
      const hTxt = tc.hFrac === 0.5 ? '$R/2$' : tc.hFrac === 1 ? '$R$' : `$${tc.hFrac}R$`;
      const sol = `$g_h = g_0 \\left(\\frac{R}{R + h}\\right)^2 = \\frac{${tc.g0}}{(1 + ${tc.hFrac})^2} = \\frac{${tc.g0}}{${fmt(Math.pow(1 + tc.hFrac, 2), 2)}} = ${fmt(gh, 2)}\\text{ m/s}^2$.`;
      if (tc.isNum) {
        num({ diff: 'Easy', question: `If the acceleration due to gravity on Earth's surface is $${tc.g0}\\text{ m/s}^2$ (radius $R$), find its exact value at an altitude $h =$ ${hTxt} above the surface (in $\\text{m/s}^2$).`, answer: Number(fmt(gh, 2)), solution: sol });
      } else {
        const opts = numericOptions(gh, 'm/s^2', [0.5, 2, 1.5, 0.25]);
        mcq({ diff: 'Easy', question: `Given surface gravity $g_0 = ${tc.g0}\\text{ m/s}^2$ on a planet of radius $R$, the acceleration due to gravity at height $h =$ ${hTxt} above the surface is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 2: Depth Variation of g & Matching Height-Depth (9 Qs: 6 MCQ, 3 Num) ---
    const depCases = [
      { mode: 'depth', dFrac: 0.25, g0: 10, isNum: false },
      { mode: 'depth', dFrac: 0.5, g0: 9.8, isNum: false },
      { mode: 'depth', dFrac: 0.4, g0: 10, isNum: false },
      { mode: 'depth', dFrac: 0.75, g0: 10, isNum: false },
      { mode: 'match', hKm: 32, isNum: false },
      { mode: 'match', hKm: 50, isNum: false },
      { mode: 'depth', dFrac: 0.2, g0: 10, isNum: true },
      { mode: 'depth', dFrac: 0.6, g0: 10, isNum: true },
      { mode: 'match', hKm: 40, isNum: true }
    ];
    depCases.forEach((tc) => {
      if (tc.mode === 'depth') {
        const gd = tc.g0 * (1 - tc.dFrac);
        const sol = `$g_d = g_0\\left(1 - \\frac{d}{R}\\right) = ${tc.g0}(1 - ${tc.dFrac}) = ${fmt(gd, 2)}\\text{ m/s}^2$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `Taking Earth as a uniform sphere of radius $R$ with surface gravity $${tc.g0}\\text{ m/s}^2$, find the value of $g$ at a depth $d = ${tc.dFrac}R$ below the surface (in $\\text{m/s}^2$).`, answer: gd, solution: sol });
        } else {
          const opts = numericOptions(gd, 'm/s^2', [0.5, 1.25, 0.75, 1.5]);
          mcq({ diff: 'Easy', question: `At a depth $d = ${tc.dFrac}R$ below Earth's surface ($g_0 = ${tc.g0}\\text{ m/s}^2$), the acceleration due to gravity is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const dKm = 2 * tc.hKm;
        const sol = `For small altitudes ($h \\ll R$), $g_h = g_d \\Rightarrow 1 - \\frac{2h}{R} = 1 - \\frac{d}{R} \\Rightarrow d = 2h = 2(${tc.hKm}) = ${dKm}\\text{ km}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `At what depth (in $\\text{km}$) below Earth's surface ($R = 6400\\text{ km}$) is the value of $g$ equal to its value at an altitude of $${tc.hKm}\\text{ km}$ above the surface?`, answer: dKm, solution: sol });
        } else {
          const opts = numericOptions(dKm, 'km', [0.5, 2, 1.5, 0.25]);
          mcq({ diff: 'Easy', question: `The value of $g$ at a height of $${tc.hKm}\\text{ km}$ above Earth's surface ($R = 6400\\text{ km}$) equals its value at a depth below the surface of:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 3: Escape Velocity Scaling & Speed at Infinity (9 Qs: 6 MCQ, 3 Num) ---
    const escCases = [
      { mode: 'scale', mRatio: 2, rRatio: 2, ve0: 11.2, isNum: false },
      { mode: 'scale', mRatio: 8, rRatio: 2, ve0: 11.2, isNum: false },
      { mode: 'scale', mRatio: 4, rRatio: 1, ve0: 11.2, isNum: false },
      { mode: 'scale', mRatio: 2, rRatio: 0.5, ve0: 11.2, isNum: false },
      { mode: 'inf', ve: 10, v: 26, isNum: false },
      { mode: 'inf', ve: 12, v: 20, isNum: false },
      { mode: 'scale', mRatio: 9, rRatio: 1, ve0: 11, isNum: true },
      { mode: 'inf', ve: 6, v: 10, isNum: true },
      { mode: 'inf', ve: 8, v: 17, isNum: true }
    ];
    escCases.forEach((tc) => {
      if (tc.mode === 'scale') {
        const ve = tc.ve0 * Math.sqrt(tc.mRatio / tc.rRatio);
        const sol = `$v_e = \\sqrt{\\frac{2GM}{R}} \\Rightarrow v_e' = v_{e0}\\sqrt{\\frac{M'/M}{R'/R}} = ${tc.ve0}\\sqrt{\\frac{${tc.mRatio}}{${tc.rRatio}}} = ${fmt(ve, 2)}\\text{ km/s}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `A planet has mass $${tc.mRatio}$ times Earth's mass and radius $${tc.rRatio}$ times Earth's radius. Taking Earth's escape velocity as $${tc.ve0}\\text{ km/s}$, find the escape velocity on this planet (in $\\text{km/s}$).`, answer: ve, solution: sol });
        } else {
          const opts = numericOptions(ve, 'km/s', [0.5, 2, 1.5, 0.75]);
          mcq({ diff: 'Easy', question: `If a planet has mass $${tc.mRatio}M_E$ and radius $${tc.rRatio}R_E$ (Earth's escape speed $= ${tc.ve0}\\text{ km/s}$), its escape velocity is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const vinf = Math.sqrt(tc.v * tc.v - tc.ve * tc.ve);
        const sol = `By energy conservation, $\\frac{1}{2}mv^2 - \\frac{1}{2}mv_e^2 = \\frac{1}{2}mv_\\infty^2 \\Rightarrow v_\\infty = \\sqrt{v^2 - v_e^2} = \\sqrt{${tc.v}^2 - ${tc.ve}^2} = ${fmt(vinf)}\\text{ km/s}$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `On a planet with escape velocity $${tc.ve}\\text{ km/s}$, a rocket is launched vertically from the surface with speed $${tc.v}\\text{ km/s}$. Find its speed in interstellar space far away from the planet (in $\\text{km/s}$).`, answer: vinf, solution: sol });
        } else {
          const opts = numericOptions(vinf, 'km/s', [0.5, 1.25, 0.75, 1.5]);
          mcq({ diff: 'Moderate', question: `A body is projected from a planet (escape speed $${tc.ve}\\text{ km/s}$) with initial speed $${tc.v}\\text{ km/s}$. Its residual speed at infinity is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 4: Orbital Velocity & Circular Orbit Scaling (9 Qs: 7 MCQ, 2 Num) ---
    const orbCases = [
      { v0: 8, rFactor: 4, isNum: false },
      { v0: 9, rFactor: 9, isNum: false },
      { v0: 12, rFactor: 4, isNum: false },
      { v0: 16, rFactor: 16, isNum: false },
      { v0: 6, rFactor: 0.25, isNum: false },
      { v0: 10, rFactor: 4, isNum: false },
      { v0: 15, rFactor: 9, isNum: false },
      { v0: 8, rFactor: 16, isNum: true },
      { v0: 12, rFactor: 9, isNum: true }
    ];
    orbCases.forEach((tc) => {
      const v = tc.v0 / Math.sqrt(tc.rFactor);
      const sol = `$v_o = \\sqrt{\\frac{GM}{r}} \\propto \\frac{1}{\\sqrt{r}}$. Therefore $v' = \\frac{${tc.v0}}{\\sqrt{${tc.rFactor}}} = ${fmt(v, 2)}\\text{ km/s}$.`;
      if (tc.isNum) {
        num({ diff: 'Easy', question: `A satellite close to a planet's surface (orbital radius $R$) has orbital speed $${tc.v0}\\text{ km/s}$. Find the orbital speed of another satellite in a circular orbit of radius $${tc.rFactor}R$ (in $\\text{km/s}$).`, answer: v, solution: sol });
      } else {
        const opts = numericOptions(v, 'km/s', [0.5, 2, 1.5, 0.25]);
        mcq({ diff: 'Easy', question: `A low-orbit satellite of radius $R$ revolves at $${tc.v0}\\text{ km/s}$. Another satellite orbiting the same planet at radius $${tc.rFactor}R$ moves with orbital speed:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 5: Kepler's 3rd Law T^2 ∝ r^3 (9 Qs: 6 MCQ, 3 Num) ---
    const kepCases = [
      { T1: 2, rRatio: 4, unit: 'hours', isNum: false },
      { T1: 3, rRatio: 4, unit: 'hours', isNum: false },
      { T1: 1, rRatio: 9, unit: 'years', isNum: false },
      { T1: 5, rRatio: 4, unit: 'hours', isNum: false },
      { T1: 64, rRatio: 0.25, unit: 'days', isNum: false },
      { T1: 27, rRatio: 1 / 9, unit: 'days', isNum: false },
      { T1: 4, rRatio: 4, unit: 'hours', isNum: true },
      { T1: 2, rRatio: 9, unit: 'years', isNum: true },
      { T1: 80, rRatio: 0.25, unit: 'days', isNum: true }
    ];
    kepCases.forEach((tc) => {
      const T2 = tc.T1 * Math.pow(tc.rRatio, 1.5);
      const rTxt = tc.rRatio === 0.25 ? '$1/4$' : tc.rRatio < 0.2 ? '$1/9$' : `$${tc.rRatio}$`;
      const sol = `By Kepler's third law, $T_2 = T_1 \\left(\\frac{r_2}{r_1}\\right)^{3/2} = ${tc.T1} \\times (${fmt(tc.rRatio, 3)})^{3/2} = ${fmt(T2, 2)}\\text{ ${tc.unit}}$.`;
      if (tc.isNum) {
        num({ diff: 'Easy', question: `A satellite in a circular orbit of radius $r$ has time period $${tc.T1}\\text{ ${tc.unit}}$. Find the time period (in $\\text{${tc.unit}}$) of another satellite around the same planet at orbital radius ${rTxt}$r$.`, answer: Number(fmt(T2, 2)), solution: sol });
      } else {
        const opts = numericOptions(T2, tc.unit, [0.5, 2, 1.5, 0.25]);
        mcq({ diff: 'Easy', question: `A planet/satellite orbiting at radius $r$ has period $${tc.T1}\\text{ ${tc.unit}}$. If the orbital radius becomes ${rTxt}$r$, the new time period is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 6: Satellite KE, PE, Total & Binding Energy (9 Qs: 7 MCQ, 2 Num) ---
    const satECases = [
      { K: 200, ask: 'U', isNum: false },
      { K: 350, ask: 'E', isNum: false },
      { K: 420, ask: 'BE', isNum: false },
      { U: -600, ask: 'K', isNum: false },
      { U: -800, ask: 'E', isNum: false },
      { U: -500, ask: 'BE', isNum: false },
      { E: -150, ask: 'U', isNum: false },
      { U: -900, ask: 'K', isNum: true },
      { K: 250, ask: 'BE', isNum: true }
    ];
    satECases.forEach((tc) => {
      const K = tc.K !== undefined ? tc.K : tc.U !== undefined ? -tc.U / 2 : -tc.E;
      const U = -2 * K;
      const E = -K;
      const BE = K;
      const givenTxt = tc.K !== undefined
        ? `kinetic energy $K = ${tc.K}\\text{ MJ}$`
        : tc.U !== undefined
          ? `gravitational potential energy $U = ${tc.U}\\text{ MJ}$`
          : `total mechanical energy $E = ${tc.E}\\text{ MJ}$`;
      const val = tc.ask === 'K' ? K : tc.ask === 'U' ? U : tc.ask === 'E' ? E : BE;
      const askTxt = tc.ask === 'K' ? 'kinetic energy' : tc.ask === 'U' ? 'potential energy' : tc.ask === 'E' ? 'total mechanical energy' : 'binding energy';
      const sol = `For a circular orbit: $K = -E = -U/2 = \\text{BE}$. Given ${givenTxt}, we obtain $K = ${K}\\text{ MJ}$, $U = ${U}\\text{ MJ}$, $E = ${E}\\text{ MJ}$, and $\\text{BE} = ${BE}\\text{ MJ}$.`;
      if (tc.isNum) {
        num({ diff: 'Easy', question: `A satellite in a circular orbit around Earth has ${givenTxt}. Find its ${askTxt} (in $\\text{MJ}$).`, answer: val, solution: sol });
      } else {
        const opts = numericOptions(val, 'MJ', [-1, 0.5, 2, -0.5]);
        mcq({ diff: 'Easy', question: `A satellite revolving in a circular orbit possesses ${givenTxt}. Its ${askTxt} is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 7: Work Done Lifting Mass & Shifting Orbit r1 -> r2 (9 Qs: 6 MCQ, 3 Num) ---
    const workGravCases = [
      { mode: 'lift', hFrac: 1, m: 100, isNum: false },
      { mode: 'lift', hFrac: 2, m: 90, isNum: false },
      { mode: 'lift', hFrac: 3, m: 80, isNum: false },
      { mode: 'orbit', r1: 2, r2: 4, isNum: false },
      { mode: 'orbit', r1: 2, r2: 6, isNum: false },
      { mode: 'orbit', r1: 3, r2: 6, isNum: false },
      { mode: 'lift', hFrac: 1, m: 200, isNum: true },
      { mode: 'lift', hFrac: 3, m: 120, isNum: true },
      { mode: 'orbit', r1: 2, r2: 4, isNum: true }
    ];
    workGravCases.forEach((tc) => {
      if (tc.mode === 'lift') {
        // Work in units of mgR? Better: give R = 6400 km, g = 10 -> or express W / (g R) = m * hFrac/(1 + hFrac) or give gR = 64 MJ/kg!
        // Let's use gR = 64 MJ/kg (R=6400 km, g=10 m/s^2 => gR = 6.4e7 J/kg = 64 MJ/kg). Exact and realistic!
        const W_MJ = tc.m * 64 * (tc.hFrac / (1 + tc.hFrac));
        const hTxt = tc.hFrac === 1 ? '$R$' : `$${tc.hFrac}R$`;
        const sol = `$\\Delta U = \\frac{m g h}{1 + h/R} = m g R \\left(\\frac{h/R}{1 + h/R}\\right)$. With $gR = 10\\times 6.4\\times 10^6 = 64\\text{ MJ/kg}$, $W = ${tc.m}\\times 64 \\times \\frac{${tc.hFrac}}{${1 + tc.hFrac}} = ${fmt(W_MJ)}\\text{ MJ}$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `Find the work required to raise a $${tc.m}\\text{ kg}$ payload from Earth's surface to an altitude $h =$ ${hTxt} (take $g = 10\\text{ m/s}^2$, $R = 6400\\text{ km}$, answer in $\\text{MJ}$).`, answer: W_MJ, solution: sol });
        } else {
          const opts = numericOptions(W_MJ, 'MJ', [0.5, 2, 1.5, 0.75]);
          mcq({ diff: 'Moderate', question: `The work done in lifting a $${tc.m}\\text{ kg}$ body from Earth's surface to height $h =$ ${hTxt} ($g = 10\\text{ m/s}^2$, $R = 6400\\text{ km}$) is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        // Shift satellite of mass m = 100 kg from r1 R to r2 R: W = (GMm/2)(1/r1 - 1/r2) = 0.5 m g R (1/r1 - 1/r2)
        const m = 100;
        const W_MJ = 0.5 * m * 64 * (1 / tc.r1 - 1 / tc.r2);
        const sol = `$W = E_2 - E_1 = \\frac{GMm}{2}\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right) = \\frac{mgR}{2}\\left(\\frac{1}{${tc.r1}} - \\frac{1}{${tc.r2}}\\right) = \\frac{100\\times 64}{2}\\left(\\frac{${tc.r2 - tc.r1}}{${tc.r1 * tc.r2}}\\right) = ${fmt(W_MJ, 2)}\\text{ MJ}$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `Find the minimum energy required to shift a $100\\text{ kg}$ satellite from a circular orbit of radius $${tc.r1}R$ to radius $${tc.r2}R$ around Earth ($g = 10\\text{ m/s}^2$, $R = 6400\\text{ km}$, answer in $\\text{MJ}$).`, answer: Number(fmt(W_MJ, 2)), solution: sol });
        } else {
          const opts = numericOptions(W_MJ, 'MJ', [0.5, 2, 1.5, 0.25]);
          mcq({ diff: 'Moderate', question: `The minimum work needed to transfer a $100\\text{ kg}$ satellite from a circular orbit of radius $${tc.r1}R$ to $${tc.r2}R$ ($g = 10\\text{ m/s}^2$, $R = 6400\\text{ km}$) is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 8: Null Point (Zero Gravitational Field) Between Two Masses (9 Qs: 6 MCQ, 3 Num) ---
    const nullCases = [
      { m1: 1, m2: 4, d: 15, isNum: false },
      { m1: 1, m2: 9, d: 20, isNum: false },
      { m1: 4, m2: 9, d: 25, isNum: false },
      { m1: 1, m2: 16, d: 30, isNum: false },
      { m1: 4, m2: 25, d: 28, isNum: false },
      { m1: 9, m2: 16, d: 35, isNum: false },
      { m1: 1, m2: 4, d: 18, isNum: true },
      { m1: 1, m2: 9, d: 40, isNum: true },
      { m1: 4, m2: 9, d: 50, isNum: true }
    ];
    nullCases.forEach((tc) => {
      const x = (tc.d * Math.sqrt(tc.m1)) / (Math.sqrt(tc.m1) + Math.sqrt(tc.m2));
      const sol = `At the null point at distance $x$ from $m_1$, $\\frac{G m_1}{x^2} = \\frac{G m_2}{(d - x)^2} \\Rightarrow x = \\frac{\\sqrt{m_1}}{\\sqrt{m_1} + \\sqrt{m_2}} d = \\frac{${Math.sqrt(tc.m1)}}{${Math.sqrt(tc.m1) + Math.sqrt(tc.m2)}} \\times ${tc.d} = ${fmt(x)}\\text{ m}$.`;
      if (tc.isNum) {
        num({ diff: 'Easy', question: `Two point masses $m_1 = ${tc.m1}\\text{ kg}$ and $m_2 = ${tc.m2}\\text{ kg}$ are separated by $${tc.d}\\text{ m}$. Find the distance from $m_1$ along the line joining them where the net gravitational field is zero (in $\\text{m}$).`, answer: x, solution: sol });
      } else {
        const opts = numericOptions(x, 'm', [0.5, 1.5, 2, 0.75]);
        mcq({ diff: 'Easy', question: `Two masses $${tc.m1}\\text{ kg}$ and $${tc.m2}\\text{ kg}$ are $${tc.d}\\text{ m}$ apart. The point of zero gravitational field between them lies at a distance from the $${tc.m1}\\text{ kg}$ mass equal to:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 9: Binary Star System (Radii, Speed Ratio, KE Ratio) (9 Qs: 7 MCQ, 2 Num) ---
    const binCases = [
      { m1: 2, m2: 6, d: 16, ask: 'r1', isNum: false },
      { m1: 1, m2: 4, d: 20, ask: 'r1', isNum: false },
      { m1: 3, m2: 5, d: 24, ask: 'r2', isNum: false },
      { m1: 2, m2: 8, d: 30, ask: 'vRatio', isNum: false },
      { m1: 1, m2: 3, d: 12, ask: 'kRatio', isNum: false },
      { m1: 2, m2: 6, d: 20, ask: 'kRatio', isNum: false },
      { m1: 3, m2: 9, d: 16, ask: 'r2', isNum: false },
      { m1: 2, m2: 3, d: 25, ask: 'r1', isNum: true },
      { m1: 1, m2: 5, d: 18, ask: 'vRatio', isNum: true }
    ];
    binCases.forEach((tc) => {
      const r1 = (tc.m2 / (tc.m1 + tc.m2)) * tc.d;
      const r2 = (tc.m1 / (tc.m1 + tc.m2)) * tc.d;
      const ratio = tc.m2 / tc.m1;
      if (tc.ask === 'r1' || tc.ask === 'r2') {
        const val = tc.ask === 'r1' ? r1 : r2;
        const star = tc.ask === 'r1' ? `lighter star ($m_1 = ${tc.m1}M$)` : `heavier star ($m_2 = ${tc.m2}M$)`;
        const sol = `Both stars orbit their common COM: $r_1 = \\frac{m_2}{m_1 + m_2}d = ${fmt(r1)}\\text{ AU}$ and $r_2 = \\frac{m_1}{m_1 + m_2}d = ${fmt(r2)}\\text{ AU}$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `A binary star consists of two stars of masses $${tc.m1}M$ and $${tc.m2}M$ separated by distance $d = ${tc.d}\\text{ AU}$ orbiting their common centre of mass. Find the orbital radius of the ${star} (in $\\text{AU}$).`, answer: val, solution: sol });
        } else {
          const opts = numericOptions(val, 'AU', [0.5, 1.5, 2, 0.75]);
          mcq({ diff: 'Moderate', question: `Two stars of masses $${tc.m1}M$ and $${tc.m2}M$ separated by $${tc.d}\\text{ AU}$ revolve in circular orbits around their COM. The radius of orbit of the ${star} is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const label = tc.ask === 'vRatio' ? 'ratio of orbital speeds $v_1 / v_2$' : 'ratio of kinetic energies $K_1 / K_2$';
        const sol = `Since both stars share the same angular velocity $\\omega$, $v_1/v_2 = r_1/r_2 = m_2/m_1 = ${fmt(ratio)}$ and $K_1/K_2 = \\frac{m_1 v_1^2}{m_2 v_2^2} = \\frac{m_2}{m_1} = ${fmt(ratio)}$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `In a binary star system of masses $m_1 = ${tc.m1}M$ and $m_2 = ${tc.m2}M$, find the ${label}.`, answer: ratio, solution: sol });
        } else {
          const opts = numericOptions(ratio, '', [0.5, 2, 0.25, 1.5]);
          mcq({ diff: 'Moderate', question: `Two stars of masses $m_1 = ${tc.m1}M$ and $m_2 = ${tc.m2}M$ form a circular binary star system. The ${label} is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 10: Maximum Height of Vertically Launched Projectile from Surface (9 Qs: 6 MCQ, 3 Num) ---
    const maxHGravCases = [
      { k: 0.5, isNum: false }, // v = k ve => h = R / (1/k^2 - 1) = k^2 R / (1 - k^2)
      { k: 0.6, isNum: false },
      { k: 0.8, isNum: false },
      { num: 1, den: 2, R: 6400, isNum: false },
      { num: 3, den: 5, R: 6400, isNum: false },
      { num: 4, den: 5, R: 6400, isNum: false },
      { num: 1, den: 3, R: 6400, isNum: true },
      { num: 1, den: 2, R: 6000, isNum: true },
      { num: 3, den: 5, R: 6400, isNum: true }
    ];
    maxHGravCases.forEach((tc, i) => {
      if (i < 3) {
        const hOverR = (tc.k * tc.k) / (1 - tc.k * tc.k);
        const sol = `By energy conservation, $\\frac{1}{2}mv^2 - \\frac{GMm}{R} = -\\frac{GMm}{R + h}$. Substituting $v = k v_e$ ($v_e^2 = 2GM/R$) gives $h = \\frac{k^2}{1 - k^2}R = \\frac{${tc.k * tc.k}}{${fmt(1 - tc.k * tc.k, 2)}}R = ${fmt(hOverR, 2)}R$.`;
        const opts = numericOptions(hOverR, 'R', [0.5, 2, 1.5, 0.75]);
        mcq({
          diff: 'Moderate',
          question: `A rocket is fired vertically upward from Earth's surface (radius $R$) with speed $v = ${tc.k} v_e$, where $v_e$ is the escape velocity. Neglecting air resistance, the maximum height reached above the surface is:`,
          correct: opts.correct,
          distractors: opts.distractors,
          solution: sol
        });
      } else {
        const k = tc.num / tc.den;
        const h = ((k * k) / (1 - k * k)) * tc.R;
        const sol = `$h = \\frac{k^2}{1 - k^2}R = \\frac{(${tc.num}/${tc.den})^2}{1 - (${tc.num}/${tc.den})^2} \\times ${tc.R} = \\frac{${tc.num * tc.num}}{${tc.den * tc.den - tc.num * tc.num}} \\times ${tc.R} = ${fmt(h, 2)}\\text{ km}$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `A projectile is launched vertically upward from a planet of radius $${tc.R}\\text{ km}$ with speed $\\frac{${tc.num}}{${tc.den}} v_e$. Find the maximum height reached above the surface (in $\\text{km}$).`, answer: Number(fmt(h, 2)), solution: sol });
        } else {
          const opts = numericOptions(h, 'km', [0.5, 2, 1.5, 0.75]);
          mcq({ diff: 'Moderate', question: `A body is projected vertically from a planet of radius $${tc.R}\\text{ km}$ at speed $\\frac{${tc.num}}{${tc.den}} v_e$. The maximum altitude attained is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    return out;
  },

  // =========================================================================
  // 8. PROPERTIES OF SOLIDS & FLUIDS (phy-solids-fluids)
  // =========================================================================
  'phy-solids-fluids': () => {
    const { out, mcq, num } = makeChapterHelper('phy-solids-fluids');

    // --- 18 Hand-crafted 2026/2025 Conceptual, Statement & Trap MCQs ---
    const conceptual = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'Statement I: Steel is more elastic than rubber. Statement II: For the same deforming stress, steel develops a much smaller strain than rubber.',
        correct: 'Both Statement I and Statement II are true, and Statement II correctly explains Statement I',
        distractors: [
          'Statement I is false but Statement II is true',
          'Statement I is true but Statement II is false',
          'Both Statement I and Statement II are false'
        ],
        solution: 'Elasticity is measured by Young\'s modulus $Y = \\text{stress}/\\text{strain}$. Since steel has a far smaller strain for the same stress, $Y_{\\text{steel}} \\gg Y_{\\text{rubber}}$, making steel much more elastic.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'A uniform metallic wire of length $L$ and radius $r$ is cut into two equal halves. The breaking stress of each half compared to the original wire is:',
        correct: 'Unchanged',
        distractors: ['Halved', 'Doubled', 'One-fourth'],
        solution: 'Breaking stress is an intensive material property independent of wire length or cross-sectional area (whereas breaking force $\\propto A$).'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
        question: 'The theoretical range of Poisson\'s ratio $\\sigma$ for an isotropic homogeneous elastic solid is:',
        correct: '$-1 \\le \\sigma \\le 0.5$',
        distractors: ['$0 \\le \\sigma \\le 1$', '$-0.5 \\le \\sigma \\le 1$', '$0 \\le \\sigma \\le 0.25$'],
        solution: 'From $Y = 3B(1 - 2\\sigma) = 2G(1 + \\sigma)$ with $Y, B, G > 0$, we obtain $-1 < \\sigma < 0.5$ (in practice, most common engineering materials have $0 < \\sigma < 0.5$).'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'With an increase in temperature, the coefficient of viscosity $\\eta$ of:',
        correct: 'Liquids decreases, whereas that of gases increases',
        distractors: [
          'Both liquids and gases decreases',
          'Both liquids and gases increases',
          'Liquids increases, whereas that of gases decreases'
        ],
        solution: 'In liquids, heating weakens intermolecular cohesive forces so $\\eta$ decreases. In gases, heating increases molecular thermal speeds and momentum exchange between layers, so $\\eta$ increases ($\\eta \\propto \\sqrt{T}$).'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
        question: 'Water rises to a height of $10\\text{ cm}$ in a clean glass capillary tube. If the tube is broken so that its length above the water surface is only $6\\text{ cm}$, then water will:',
        correct: 'Rise up to the top ($6\\text{ cm}$) and adjust its meniscus to a larger radius of curvature without overflowing',
        distractors: [
          'Overflow continuously like a fountain',
          'Stop at $5\\text{ cm}$ below the top',
          'Fall back to the level of the reservoir'
        ],
        solution: 'Energy conservation forbids spontaneous overflow. Instead, $h R_m = \\frac{2T}{\\rho g} = \\text{const}$, so the meniscus flattens (radius of curvature $R_m$ increases) until equilibrium at $6\\text{ cm}$.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'The excess pressure inside a soap bubble of radius $R$ and surface tension $T$ is twice that inside a liquid drop of the same radius and surface tension because:',
        correct: 'A soap bubble has two free liquid-air surfaces (inner and outer), while a liquid drop has only one',
        distractors: [
          'Soap solution has twice the density of water',
          'Air inside a soap bubble is at twice atmospheric pressure',
          'The angle of contact is $180^\\circ$'
        ],
        solution: 'Each spherical free surface contributes $\\Delta P = 2T/R$. A liquid drop has $1$ free surface ($2T/R$), whereas a soap bubble has $2$ free surfaces ($4T/R$).'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
        question: 'When a liquid wets a solid capillary tube (adhesive force $>$ cohesive force), the angle of contact $\\theta$ and the meniscus shape are respectively:',
        correct: 'Acute ($\\theta < 90^\\circ$) and concave upward',
        distractors: [
          'Obtuse ($\\theta > 90^\\circ$) and convex upward',
          'Acute ($\\theta < 90^\\circ$) and convex upward',
          '$\\theta = 90^\\circ$ and flat'
        ],
        solution: 'Strong adhesion pulls the liquid up along the wall, forming a concave meniscus with acute angle of contact $\\theta < 90^\\circ$ (producing capillary rise).'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'A piece of ice floats in a beaker filled to the brim with pure water. When the ice melts completely (at constant temperature), the water level in the beaker:',
        correct: 'Remains exactly the same',
        distractors: ['Rises and overflows', 'Drops noticeably', 'First rises then drops'],
        solution: 'Floating ice displaces a volume of water equal to its own weight, which equals the exact volume of water formed when the ice melts.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'Two soap bubbles of radii $r_1$ and $r_2$ ($r_1 < r_2$) are connected via a narrow tube with a valve. When the valve is opened:',
        correct: 'Air flows from the smaller bubble to the larger bubble, so the smaller shrinks and the larger grows',
        distractors: [
          'Air flows from the larger bubble to the smaller until both have equal radii',
          'No air flows between them',
          'Both bubbles collapse immediately'
        ],
        solution: 'Since $\\Delta P = 4T/r$, the smaller bubble ($r_1 < r_2$) has HIGHER internal pressure and drives air into the larger bubble.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'Bernoulli\'s equation ($P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{constant}$) is a statement of conservation of energy per unit volume for a fluid that is:',
        correct: 'Steady, incompressible, non-viscous, and irrotational',
        distractors: [
          'Turbulent and compressible',
          'Viscous and steady',
          'Compressible and rotational'
        ],
        solution: 'Bernoulli\'s theorem strictly assumes ideal fluid flow: steady (streamline), incompressible ($\\rho = \\text{const}$), non-viscous ($\\eta = 0$), and irrotational.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'A hole is punched at depth $h$ below the free surface in the vertical wall of a large water tank of total depth $H$ resting on the ground. The horizontal range of the emerging water jet is MAXIMUM when:',
        correct: '$h = \\frac{H}{2}$, giving $R_{\\max} = H$',
        distractors: [
          '$h = \\frac{H}{4}$, giving $R_{\\max} = \\frac{H}{2}$',
          '$h = \\frac{3H}{4}$, giving $R_{\\max} = H$',
          '$h = H$, giving $R_{\\max} = 2H$'
        ],
        solution: 'Efflux speed $v = \\sqrt{2gh}$, fall time $t = \\sqrt{2(H-h)/g}$, so $R = vt = 2\\sqrt{h(H-h)}$, maximized at $h = H/2$ with $R_{\\max} = H$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Easy',
        question: 'For a wire stretched within its elastic limit by a force $F$ producing elongation $\\Delta l$, the fraction of work done by the stretching force that is stored as elastic potential energy is:',
        correct: '$\\frac{1}{2}$ (when the force is applied suddenly as a constant load $F$) and $1$ (when increased gradually from $0$ to $F$)',
        distractors: [
          'Always $\\frac{1}{4}$',
          'Always $0$',
          'Always $2$'
        ],
        solution: 'Gradual loading does work $\\frac{1}{2}F\\Delta l$, which is $100\\%$ stored as elastic energy; a suddenly applied constant weight $Mg$ does work $Mg\\Delta l_{\\text{eq}}$ to reach equilibrium, storing half ($\\frac{1}{2}Mg\\Delta l$) as elastic energy and dissipating half as heat.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'The Bulk modulus of an ideally incompressible fluid is:',
        correct: 'Infinite ($\\infty$)',
        distractors: ['Zero', '$1\\text{ Pa}$', 'Equal to atmospheric pressure'],
        solution: '$B = -\\frac{\\Delta P}{\\Delta V / V}$. For an incompressible fluid, $\\Delta V = 0 \\Rightarrow B \\to \\infty$ (and compressibility $K = 1/B = 0$).'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
        question: 'Adding detergent (surfactant) to water improves its cleaning ability because it:',
        correct: 'Decreases the surface tension of water and lowers the angle of contact',
        distractors: [
          'Increases the surface tension of water',
          'Increases the viscosity of water',
          'Raises the angle of contact above $90^\\circ$'
        ],
        solution: 'Detergents reduce surface tension and contact angle, allowing water to wet fabric pores and lift oily dirt easily.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'The terminal velocity $v_T$ of a small spherical raindrop falling through viscous air depends on its radius $r$ as:',
        correct: '$v_T \\propto r^2$',
        distractors: ['$v_T \\propto r$', '$v_T \\propto r^3$', '$v_T \\propto 1/r$'],
        solution: 'Balancing weight, buoyancy, and Stokes drag gives $v_T = \\frac{2 r^2 (\\rho - \\sigma) g}{9\\eta} \\propto r^2$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'When a large spherical liquid drop of radius $R$ is sprayed into $N$ identical tiny droplets at constant temperature, the surface energy:',
        correct: 'Increases, so temperature drops slightly if the process is adiabatic',
        distractors: [
          'Decreases, releasing heat',
          'Remains completely unchanged',
          'Becomes zero'
        ],
        solution: 'Total surface area increases by a factor $N^{1/3} > 1$, increasing surface energy by $4\\pi R^2 T(N^{1/3} - 1) > 0$. In an isolated (adiabatic) breakup, this energy comes from internal thermal energy, slightly cooling the droplets.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'The shear modulus (modulus of rigidity $\\eta$) of an ideal liquid at rest is:',
        correct: 'Zero',
        distractors: ['Infinite', 'Equal to its Bulk modulus', 'Equal to atmospheric pressure'],
        solution: 'A liquid at rest cannot sustain any tangential (shear) stress; it flows continuously under the slightest shear force, so its modulus of rigidity is zero.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
        question: 'A uniform bar of length $L$, cross-sectional area $A$, Young\'s modulus $Y$, and mass $M$ hangs vertically from a ceiling under its own weight. Its elongation due to its own weight is:',
        correct: '$\\frac{M g L}{2 A Y}$',
        distractors: ['$\\frac{M g L}{A Y}$', '$\\frac{M g L}{4 A Y}$', '$\\frac{2 M g L}{A Y}$'],
        solution: 'Tension varies linearly from $0$ at bottom to $Mg$ at top, so average tension is $Mg/2$, giving $\\Delta L = \\frac{(Mg/2)L}{AY} = \\frac{MgL}{2AY}$.'
      }
    ];
    conceptual.forEach(mcq);

    // --- Generator 1: Young's Modulus Elongation ΔL = FL/(AY) (9 Qs: 6 MCQ, 3 Num) ---
    const ymCases = [
      { F: 1000, L: 2, A_mm2: 2, Y_GPa: 200, isNum: false },
      { F: 2000, L: 4, A_mm2: 4, Y_GPa: 100, isNum: false },
      { F: 4000, L: 2, A_mm2: 5, Y_GPa: 200, isNum: false },
      { F: 1500, L: 3, A_mm2: 3, Y_GPa: 150, isNum: false },
      { F: 3000, L: 2, A_mm2: 2, Y_GPa: 150, isNum: false },
      { F: 5000, L: 4, A_mm2: 5, Y_GPa: 200, isNum: false },
      { F: 2000, L: 3, A_mm2: 2, Y_GPa: 150, isNum: true },
      { F: 4000, L: 5, A_mm2: 4, Y_GPa: 200, isNum: true },
      { F: 1000, L: 4, A_mm2: 1, Y_GPa: 200, isNum: true }
    ];
    ymCases.forEach((tc) => {
      // ΔL (in mm) = (F * L) / (A_mm2 * 1e-6 * Y_GPa * 1e9) * 1e3 = (F * L) / (A_mm2 * Y_GPa)
      const dL_mm = (tc.F * tc.L) / (tc.A_mm2 * tc.Y_GPa);
      const sol = `$\\Delta L = \\frac{FL}{AY} = \\frac{${tc.F}\\times ${tc.L}}{(${tc.A_mm2}\\times 10^{-6})(${tc.Y_GPa}\\times 10^9)} = ${fmt(dL_mm, 2)}\\times 10^{-3}\\text{ m} = ${fmt(dL_mm, 2)}\\text{ mm}$.`;
      if (tc.isNum) {
        num({ diff: 'Easy', question: `A steel wire of length $${tc.L}\\text{ m}$, cross-sectional area $${tc.A_mm2}\\text{ mm}^2$, and Young's modulus $${tc.Y_GPa}\\text{ GPa}$ is stretched by a tensile force of $${tc.F}\\text{ N}$. Find its elongation (in $\\text{mm}$).`, answer: dL_mm, solution: sol });
      } else {
        const opts = numericOptions(dL_mm, 'mm', [0.5, 2, 1.5, 0.25]);
        mcq({ diff: 'Easy', question: `A wire of length $${tc.L}\\text{ m}$, area $${tc.A_mm2}\\text{ mm}^2$, and $Y = ${tc.Y_GPa}\\text{ GPa}$ carries a load of $${tc.F}\\text{ N}$. Its extension is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 2: Elastic Energy Density & Stored Energy (9 Qs: 6 MCQ, 3 Num) ---
    const elEnCases = [
      { mode: 'wire', F: 200, dL_mm: 4, isNum: false },
      { mode: 'wire', F: 500, dL_mm: 6, isNum: false },
      { mode: 'wire', F: 400, dL_mm: 5, isNum: false },
      { mode: 'dens', sig_MPa: 20, Y_GPa: 200, isNum: false },
      { mode: 'dens', sig_MPa: 40, Y_GPa: 100, isNum: false },
      { mode: 'dens', sig_MPa: 60, Y_GPa: 200, isNum: false },
      { mode: 'wire', F: 600, dL_mm: 5, isNum: true },
      { mode: 'dens', sig_MPa: 20, Y_GPa: 100, isNum: true },
      { mode: 'dens', sig_MPa: 30, Y_GPa: 150, isNum: true }
    ];
    elEnCases.forEach((tc) => {
      if (tc.mode === 'wire') {
        const U = 0.5 * tc.F * (tc.dL_mm * 1e-3);
        const sol = `$U = \\frac{1}{2} F \\Delta L = \\frac{1}{2}(${tc.F})(${tc.dL_mm}\\times 10^{-3}) = ${fmt(U, 2)}\\text{ J}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `A metallic wire elongates by $${tc.dL_mm}\\text{ mm}$ when stretched gradually by a force of $${tc.F}\\text{ N}$. Find the elastic potential energy stored in the wire (in $\\text{J}$).`, answer: U, solution: sol });
        } else {
          const opts = numericOptions(U, 'J', [0.5, 2, 1.5, 0.25]);
          mcq({ diff: 'Easy', question: `When a stretching force of $${tc.F}\\text{ N}$ produces an extension of $${tc.dL_mm}\\text{ mm}$ in a wire, the elastic energy stored in it is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        // u (in J/m^3) = sigma^2 / (2Y) = (sig_MPa^2 * 1e12) / (2 * Y_GPa * 1e9) = (sig_MPa^2 * 500) / Y_GPa
        const u = (tc.sig_MPa * tc.sig_MPa * 500) / tc.Y_GPa;
        const sol = `$u = \\frac{\\sigma^2}{2Y} = \\frac{(${tc.sig_MPa}\\times 10^6)^2}{2(${tc.Y_GPa}\\times 10^9)} = ${fmt(u)}\\text{ J/m}^3$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `A steel rod ($Y = ${tc.Y_GPa}\\text{ GPa}$) is subjected to a longitudinal tensile stress of $${tc.sig_MPa}\\text{ MPa}$. Find the elastic potential energy stored per unit volume (in $\\text{J/m}^3$).`, answer: u, solution: sol });
        } else {
          const opts = numericOptions(u, 'J/m^3', [0.5, 2, 1.5, 0.25]);
          mcq({ diff: 'Moderate', question: `A wire of Young's modulus $${tc.Y_GPa}\\text{ GPa}$ experiences a stress of $${tc.sig_MPa}\\text{ MPa}$. The elastic energy density stored in the wire is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 3: Bulk Modulus & Thermal Stress (9 Qs: 6 MCQ, 3 Num) ---
    const blkThCases = [
      { mode: 'bulk', dP_MPa: 10, B_GPa: 2, isNum: false },
      { mode: 'bulk', dP_MPa: 20, B_GPa: 5, isNum: false },
      { mode: 'bulk', dP_MPa: 15, B_GPa: 3, isNum: false },
      { mode: 'therm', Y_GPa: 200, alpha_e5: 1.2, dT: 50, isNum: false },
      { mode: 'therm', Y_GPa: 100, alpha_e5: 2.0, dT: 40, isNum: false },
      { mode: 'therm', Y_GPa: 150, alpha_e5: 1.0, dT: 60, isNum: false },
      { mode: 'bulk', dP_MPa: 30, B_GPa: 6, isNum: true },
      { mode: 'therm', Y_GPa: 200, alpha_e5: 1.5, dT: 40, isNum: true },
      { mode: 'therm', Y_GPa: 100, alpha_e5: 1.2, dT: 50, isNum: true }
    ];
    blkThCases.forEach((tc) => {
      if (tc.mode === 'bulk') {
        // % decrease in volume = (dP/B)*100 = (dP_MPa * 1e6 / (B_GPa * 1e9)) * 100 = (dP_MPa / B_GPa) * 0.1
        const pct = (tc.dP_MPa / tc.B_GPa) * 0.1;
        const sol = `$\\frac{\\Delta V}{V}\\times 100\\% = \\frac{\\Delta P}{B}\\times 100\\% = \\frac{${tc.dP_MPa}\\times 10^6}{${tc.B_GPa}\\times 10^9}\\times 100\\% = ${fmt(pct, 2)}\\%$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `A liquid of Bulk modulus $${tc.B_GPa}\\text{ GPa}$ is subjected to an excess pressure of $${tc.dP_MPa}\\text{ MPa}$. Find the percentage decrease in its volume (in $\\%$).`, answer: pct, solution: sol });
        } else {
          const opts = numericOptions(pct, '\\%', [0.5, 2, 1.5, 0.25]);
          mcq({ diff: 'Easy', question: `When pressure on a fluid ($B = ${tc.B_GPa}\\text{ GPa}$) increases by $${tc.dP_MPa}\\text{ MPa}$, the percentage decrease in its volume is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        // sigma (in MPa) = Y * alpha * dT = (Y_GPa * 1e9) * (alpha_e5 * 1e-5) * dT / 1e6 = Y_GPa * alpha_e5 * dT * 1e-2
        const sig_MPa = tc.Y_GPa * tc.alpha_e5 * tc.dT * 0.01;
        const sol = `Thermal stress $\\sigma = Y\\alpha\\Delta T = (${tc.Y_GPa}\\times 10^9)(${tc.alpha_e5}\\times 10^{-5})(${tc.dT}) = ${fmt(sig_MPa)}\\text{ MPa}$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `A metal rod ($Y = ${tc.Y_GPa}\\text{ GPa}$, $\\alpha = ${tc.alpha_e5}\\times 10^{-5}\\text{ K}^{-1}$) is rigidly clamped at both ends and heated by $${tc.dT}\\text{ K}$. Find the compressive thermal stress developed (in $\\text{MPa}$).`, answer: sig_MPa, solution: sol });
        } else {
          const opts = numericOptions(sig_MPa, 'MPa', [0.5, 2, 1.5, 0.25]);
          mcq({ diff: 'Moderate', question: `A bar with $Y = ${tc.Y_GPa}\\text{ GPa}$ and $\\alpha = ${tc.alpha_e5}\\times 10^{-5}\\text{ K}^{-1}$ is prevented from expanding while its temperature increases by $${tc.dT}\\text{ K}$. The thermal stress induced is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 4: Hydraulic Lift & U-Tube Immiscible Liquids (9 Qs: 6 MCQ, 3 Num) ---
    const hydCases = [
      { mode: 'lift', F1: 50, A1: 5, A2: 200, isNum: false },
      { mode: 'lift', F1: 40, A1: 4, A2: 120, isNum: false },
      { mode: 'lift', F1: 100, A1: 10, A2: 500, isNum: false },
      { mode: 'utube', rho1: 1000, h1: 12, rho2: 800, isNum: false },
      { mode: 'utube', rho1: 1000, h1: 16, h2: 20, askRho: true, isNum: false },
      { mode: 'utube', rho1: 1000, h1: 18, rho2: 900, isNum: false },
      { mode: 'lift', F1: 60, A1: 5, A2: 250, isNum: true },
      { mode: 'utube', rho1: 1000, h1: 15, rho2: 750, isNum: true },
      { mode: 'utube', rho1: 1000, h1: 14, h2: 17.5, askRho: true, isNum: true }
    ];
    hydCases.forEach((tc) => {
      if (tc.mode === 'lift') {
        const F2 = (tc.F1 * tc.A2) / tc.A1;
        const sol = `By Pascal's law, $\\frac{F_1}{A_1} = \\frac{F_2}{A_2} \\Rightarrow F_2 = ${tc.F1}\\times\\frac{${tc.A2}}{${tc.A1}} = ${fmt(F2)}\\text{ N}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `In a hydraulic lift, the smaller piston of area $${tc.A1}\\text{ cm}^2$ is pushed with a force of $${tc.F1}\\text{ N}$. Find the load lifted by the larger piston of area $${tc.A2}\\text{ cm}^2$ (in $\\text{N}$).`, answer: F2, solution: sol });
        } else {
          const opts = numericOptions(F2, 'N', [0.5, 2, 1.5, 0.25]);
          mcq({ diff: 'Easy', question: `A hydraulic press has pistons of areas $${tc.A1}\\text{ cm}^2$ and $${tc.A2}\\text{ cm}^2$. Applying $${tc.F1}\\text{ N}$ on the smaller piston lifts a force on the larger piston of:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else if (tc.askRho) {
        const rho2 = (tc.rho1 * tc.h1) / tc.h2;
        const sol = `$\\rho_1 h_1 = \\rho_2 h_2 \\Rightarrow \\rho_2 = \\frac{${tc.rho1}\\times ${tc.h1}}{${tc.h2}} = ${fmt(rho2)}\\text{ kg/m}^3$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `In a U-tube, a $${tc.h1}\\text{ cm}$ water column ($\\rho = 1000\\text{ kg/m}^3$) balances a $${tc.h2}\\text{ cm}$ column of an immiscible oil above the common interface. Find the density of the oil (in $\\text{kg/m}^3$).`, answer: rho2, solution: sol });
        } else {
          const opts = numericOptions(rho2, 'kg/m^3', [0.5, 1.25, 0.75, 1.5]);
          mcq({ diff: 'Easy', question: `A $${tc.h1}\\text{ cm}$ column of water ($1000\\text{ kg/m}^3$) balances a $${tc.h2}\\text{ cm}$ column of oil in a U-tube. The density of the oil is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const h2 = (tc.rho1 * tc.h1) / tc.rho2;
        const sol = `$\\rho_1 h_1 = \\rho_2 h_2 \\Rightarrow h_2 = \\frac{${tc.rho1}\\times ${tc.h1}}{${tc.rho2}} = ${fmt(h2)}\\text{ cm}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `In a U-tube, a $${tc.h1}\\text{ cm}$ column of water ($1000\\text{ kg/m}^3$) balances a column of oil of density $${tc.rho2}\\text{ kg/m}^3$. Find the height of the oil column (in $\\text{cm}$).`, answer: h2, solution: sol });
        } else {
          const opts = numericOptions(h2, 'cm', [0.5, 1.5, 0.8, 1.25]);
          mcq({ diff: 'Easy', question: `A $${tc.h1}\\text{ cm}$ water column ($1000\\text{ kg/m}^3$) in one limb of a U-tube balances oil of density $${tc.rho2}\\text{ kg/m}^3$ in the other limb. The height of the oil column is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 5: Buoyancy, Submerged Fraction & Apparent Weight (9 Qs: 6 MCQ, 3 Num) ---
    const buoyCases = [
      { mode: 'sub', rhoB: 800, rhoL: 1000, isNum: false },
      { mode: 'sub', rhoB: 900, rhoL: 1200, isNum: false },
      { mode: 'sub', rhoB: 600, rhoL: 1000, isNum: false },
      { mode: 'app', Wair: 50, rhoB: 2500, rhoL: 1000, isNum: false },
      { mode: 'app', Wair: 80, rhoB: 4000, rhoL: 1000, isNum: false },
      { mode: 'app', Wair: 60, rhoB: 3000, rhoL: 1000, isNum: false },
      { mode: 'sub', rhoB: 750, rhoL: 1000, isNum: true },
      { mode: 'app', Wair: 100, rhoB: 5000, rhoL: 1000, isNum: true },
      { mode: 'app', Wair: 40, rhoB: 2000, rhoL: 1000, isNum: true }
    ];
    buoyCases.forEach((tc) => {
      if (tc.mode === 'sub') {
        const pct = (tc.rhoB / tc.rhoL) * 100;
        const sol = `Floating equilibrium: $V_{\\text{sub}} \\rho_L g = V \\rho_B g \\Rightarrow \\frac{V_{\\text{sub}}}{V} = \\frac{${tc.rhoB}}{${tc.rhoL}} = ${fmt(pct)}\\%$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `A solid block of density $${tc.rhoB}\\text{ kg/m}^3$ floats in a liquid of density $${tc.rhoL}\\text{ kg/m}^3$. Find the percentage of the block's volume submerged inside the liquid (in $\\%$).`, answer: pct, solution: sol });
        } else {
          const opts = numericOptions(pct, '\\%', [0.5, 0.25, 1.25, 0.75]);
          mcq({ diff: 'Easy', question: `A block of density $${tc.rhoB}\\text{ kg/m}^3$ floats peacefully in a liquid of density $${tc.rhoL}\\text{ kg/m}^3$. The percentage of its volume immersed in the liquid is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const Wapp = tc.Wair * (1 - tc.rhoL / tc.rhoB);
        const sol = `$W_{\\text{app}} = W_{\\text{air}}\\left(1 - \\frac{\\rho_L}{\\rho_B}\\right) = ${tc.Wair}\\left(1 - \\frac{${tc.rhoL}}{${tc.rhoB}}\\right) = ${fmt(Wapp)}\\text{ N}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `A metal block of density $${tc.rhoB}\\text{ kg/m}^3$ weighs $${tc.Wair}\\text{ N}$ in air. Find its apparent weight when completely immersed in water ($\\rho = ${tc.rhoL}\\text{ kg/m}^3$) (in $\\text{N}$).`, answer: Wapp, solution: sol });
        } else {
          const opts = numericOptions(Wapp, 'N', [0.5, 1.25, 0.75, 1.5]);
          mcq({ diff: 'Easy', question: `A solid of density $${tc.rhoB}\\text{ kg/m}^3$ weighs $${tc.Wair}\\text{ N}$ in air. Its apparent weight when fully submerged in water ($1000\\text{ kg/m}^3$) is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 6: Continuity & Bernoulli Pressure Drop (9 Qs: 6 MCQ, 3 Num) ---
    const bernCases = [
      { v1: 2, A1: 4, A2: 1, rho: 1000, ask: 'dP', isNum: false },
      { v1: 2, A1: 3, A2: 1, rho: 1000, ask: 'dP', isNum: false },
      { v1: 3, A1: 2, A2: 1, rho: 1000, ask: 'v2', isNum: false },
      { v1: 4, A1: 5, A2: 2, rho: 1000, ask: 'v2', isNum: false },
      { v1: 1, A1: 5, A2: 1, rho: 1000, ask: 'dP', isNum: false },
      { v1: 2, A1: 2, A2: 1, rho: 1000, ask: 'dP', isNum: false },
      { v1: 2, A1: 4, A2: 2, rho: 1000, ask: 'dP', isNum: true },
      { v1: 5, A1: 6, A2: 2, rho: 1000, ask: 'v2', isNum: true },
      { v1: 2, A1: 3, A2: 1, rho: 800, ask: 'dP', isNum: true }
    ];
    bernCases.forEach((tc) => {
      const v2 = (tc.A1 * tc.v1) / tc.A2;
      const dP_kPa = (0.5 * tc.rho * (v2 * v2 - tc.v1 * tc.v1)) / 1000;
      if (tc.ask === 'v2') {
        const sol = `By continuity, $A_1 v_1 = A_2 v_2 \\Rightarrow v_2 = \\frac{${tc.A1}\\times ${tc.v1}}{${tc.A2}} = ${fmt(v2)}\\text{ m/s}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `Water flows steadily through a horizontal pipe whose cross-section narrows from $${tc.A1}\\text{ cm}^2$ to $${tc.A2}\\text{ cm}^2$. If the speed in the wider section is $${tc.v1}\\text{ m/s}$, find the speed in the narrower section (in $\\text{m/s}$).`, answer: v2, solution: sol });
        } else {
          const opts = numericOptions(v2, 'm/s', [0.5, 2, 1.5, 0.25]);
          mcq({ diff: 'Easy', question: `An incompressible liquid enters a pipe of area $${tc.A1}\\text{ cm}^2$ at $${tc.v1}\\text{ m/s}$ and exits a constriction of area $${tc.A2}\\text{ cm}^2$. The exit speed is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const sol = `$v_2 = \\frac{A_1}{A_2}v_1 = ${fmt(v2)}\\text{ m/s}$. By Bernoulli's equation, $\\Delta P = \\frac{1}{2}\\rho(v_2^2 - v_1^2) = \\frac{1}{2}(${tc.rho})(${fmt(v2)}^2 - ${tc.v1}^2) = ${fmt(dP_kPa)}\\text{ kPa}$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `A fluid of density $${tc.rho}\\text{ kg/m}^3$ flows steadily through a horizontal Venturimeter whose cross-section narrows from $${tc.A1}\\text{ cm}^2$ to $${tc.A2}\\text{ cm}^2$. If the flow speed in the wide section is $${tc.v1}\\text{ m/s}$, find the pressure drop between the wide and narrow sections (in $\\text{kPa}$).`, answer: dP_kPa, solution: sol });
        } else {
          const opts = numericOptions(dP_kPa, 'kPa', [0.5, 2, 1.5, 0.25]);
          mcq({ diff: 'Moderate', question: `A liquid ($\\rho = ${tc.rho}\\text{ kg/m}^3$) flows horizontally from a pipe of area $${tc.A1}\\text{ cm}^2$ (speed $${tc.v1}\\text{ m/s}$) into a constriction of area $${tc.A2}\\text{ cm}^2$. The pressure drop is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 7: Torricelli's Efflux Speed & Horizontal Range (9 Qs: 6 MCQ, 3 Num) ---
    const torCases = [
      { H: 10, h: 5, ask: 'v', isNum: false },
      { H: 20, h: 1.8, ask: 'v', isNum: false },
      { H: 10, h: 2, ask: 'R', isNum: false },
      { H: 20, h: 5, ask: 'R', isNum: false },
      { H: 25, h: 9, ask: 'R', isNum: false },
      { H: 12.5, h: 3.2, ask: 'v', isNum: false },
      { H: 15, h: 5, ask: 'v', isNum: true },
      { H: 10, h: 5, ask: 'R', isNum: true },
      { H: 18, h: 2, ask: 'R', isNum: true }
    ];
    torCases.forEach((tc) => {
      const g = 10;
      const v = Math.sqrt(2 * g * tc.h);
      const R = 2 * Math.sqrt(tc.h * (tc.H - tc.h));
      const val = tc.ask === 'v' ? v : R;
      const unit = tc.ask === 'v' ? 'm/s' : 'm';
      const label = tc.ask === 'v' ? 'speed of efflux of water from the orifice' : 'horizontal distance from the base where the water jet hits the ground';
      const sol = tc.ask === 'v'
        ? `By Torricelli's law, $v = \\sqrt{2gh} = \\sqrt{2(10)(${tc.h})} = ${fmt(v, 2)}\\text{ m/s}$.`
        : `$R = 2\\sqrt{h(H - h)} = 2\\sqrt{${tc.h}(${tc.H} - ${tc.h})} = 2\\sqrt{${fmt(tc.h * (tc.H - tc.h))}} = ${fmt(R, 2)}\\text{ m}$.`;
      if (tc.isNum) {
        num({ diff: 'Easy', question: `A large open water tank resting on horizontal ground is filled to depth $H = ${tc.H}\\text{ m}$. A small orifice is made at depth $h = ${tc.h}\\text{ m}$ below the water surface ($g = 10\\text{ m/s}^2$). Find the ${label} (in $\\text{${unit}}$).`, answer: Number(fmt(val, 2)), solution: sol });
      } else {
        const opts = numericOptions(val, unit, [0.5, 1.5, 2, 0.75]);
        mcq({ diff: 'Easy', question: `A large tank filled with water up to height $${tc.H}\\text{ m}$ has a small hole punched at depth $${tc.h}\\text{ m}$ below the free surface ($g = 10\\text{ m/s}^2$). The ${label} is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 8: Stokes' Terminal Velocity Scaling & Coalescing Drops (9 Qs: 6 MCQ, 3 Num) ---
    const stokesCases = [
      { mode: 'rad', v1: 5, rRatio: 2, isNum: false },
      { mode: 'rad', v1: 3, rRatio: 3, isNum: false },
      { mode: 'rad', v1: 16, rRatio: 0.5, isNum: false },
      { mode: 'coal', v1: 4, n: 8, isNum: false },
      { mode: 'coal', v1: 5, n: 27, isNum: false },
      { mode: 'coal', v1: 2, n: 64, isNum: false },
      { mode: 'rad', v1: 4, rRatio: 3, isNum: true },
      { mode: 'coal', v1: 6, n: 8, isNum: true },
      { mode: 'coal', v1: 3, n: 27, isNum: true }
    ];
    stokesCases.forEach((tc) => {
      if (tc.mode === 'rad') {
        const v2 = tc.v1 * tc.rRatio * tc.rRatio;
        const rTxt = tc.rRatio === 0.5 ? 'half' : `$${tc.rRatio}$ times`;
        const sol = `Terminal velocity $v_T \\propto r^2$. Thus $v_2 = ${tc.v1} \\times (${tc.rRatio})^2 = ${fmt(v2)}\\text{ cm/s}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `A small spherical steel ball falls through glycerine with terminal velocity $${tc.v1}\\text{ cm/s}$. Find the terminal velocity of another steel ball of ${rTxt} the radius in the same glycerine (in $\\text{cm/s}$).`, answer: v2, solution: sol });
        } else {
          const opts = numericOptions(v2, 'cm/s', [0.5, 2, 1.5, 0.25]);
          mcq({ diff: 'Easy', question: `A sphere falls in a viscous liquid at terminal velocity $${tc.v1}\\text{ cm/s}$. Another sphere of the same material with ${rTxt} the radius has terminal velocity:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const cbrtN = Math.round(Math.cbrt(tc.n));
        const v2 = tc.v1 * cbrtN * cbrtN;
        const sol = `Volume conservation gives $R = n^{1/3} r = ${cbrtN} r$. Since $v_T \\propto r^2$, $v' = n^{2/3} v_1 = ${cbrtN}^2 (${tc.v1}) = ${fmt(v2)}\\text{ cm/s}$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `$${tc.n}$ identical tiny spherical raindrops, each falling through air with terminal velocity $${tc.v1}\\text{ cm/s}$, coalesce to form a single large spherical drop. Find the terminal velocity of the big drop (in $\\text{cm/s}$).`, answer: v2, solution: sol });
        } else {
          const opts = numericOptions(v2, 'cm/s', [0.5, 2, 1.5, 0.25]);
          mcq({ diff: 'Moderate', question: `If $${tc.n}$ identical droplets each moving at terminal velocity $${tc.v1}\\text{ cm/s}$ merge into one large drop, the new terminal velocity is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      }
    });

    // --- Generator 9: Excess Pressure in Drop / Soap Bubble & Combined Bubbles (9 Qs: 7 MCQ, 2 Num) ---
    const surfPCases = [
      { mode: 'drop', T: 0.07, R_mm: 1, isNum: false },
      { mode: 'soap', T: 0.03, R_mm: 2, isNum: false },
      { mode: 'soap', T: 0.025, R_mm: 5, isNum: false },
      { mode: 'drop', T: 0.06, R_mm: 2, isNum: false },
      { mode: 'iso', r1: 3, r2: 4, isNum: false },
      { mode: 'iso', r1: 6, r2: 8, isNum: false },
      { mode: 'common', r1: 3, r2: 6, isNum: false },
      { mode: 'soap', T: 0.04, R_mm: 2, isNum: true },
      { mode: 'iso', r1: 5, r2: 12, isNum: true }
    ];
    surfPCases.forEach((tc) => {
      if (tc.mode === 'drop' || tc.mode === 'soap') {
        const mult = tc.mode === 'soap' ? 4 : 2;
        const dP = (mult * tc.T) / (tc.R_mm * 1e-3);
        const obj = tc.mode === 'soap' ? 'soap bubble' : 'liquid drop';
        const sol = `For a ${obj}, $\\Delta P = \\frac{${mult}T}{R} = \\frac{${mult}(${tc.T})}{${tc.R_mm}\\times 10^{-3}} = ${fmt(dP)}\\text{ Pa}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `Find the excess pressure inside a ${obj} of radius $${tc.R_mm}\\text{ mm}$ and surface tension $${tc.T}\\text{ N/m}$ (in $\\text{Pa}$).`, answer: dP, solution: sol });
        } else {
          const opts = numericOptions(dP, 'Pa', [0.5, 2, 1.5, 0.25]);
          mcq({ diff: 'Easy', question: `The excess pressure inside a ${obj} of radius $${tc.R_mm}\\text{ mm}$ with surface tension $T = ${tc.T}\\text{ N/m}$ is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else if (tc.mode === 'iso') {
        const R = Math.sqrt(tc.r1 * tc.r1 + tc.r2 * tc.r2);
        const sol = `For isothermal coalescing in vacuum, $P_1 V_1 + P_2 V_2 = P V \\Rightarrow r_1^2 + r_2^2 = R^2 \\Rightarrow R = \\sqrt{${tc.r1}^2 + ${tc.r2}^2} = ${fmt(R)}\\text{ cm}$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `Two soap bubbles of radii $${tc.r1}\\text{ cm}$ and $${tc.r2}\\text{ cm}$ coalesce isothermally in vacuum to form a single soap bubble. Find the radius of the resulting bubble (in $\\text{cm}$).`, answer: R, solution: sol });
        } else {
          const opts = numericOptions(R, 'cm', [0.5, 1.4, 0.8, 1.2]);
          mcq({ diff: 'Moderate', question: `Two soap bubbles of radii $${tc.r1}\\text{ cm}$ and $${tc.r2}\\text{ cm}$ merge isothermally in vacuum. The radius of the single bubble formed is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const Rc = (tc.r1 * tc.r2) / Math.abs(tc.r2 - tc.r1);
        const sol = `Across the common interface, $\\frac{4T}{R_c} = \\frac{4T}{r_1} - \\frac{4T}{r_2} \\Rightarrow R_c = \\frac{r_1 r_2}{r_2 - r_1} = \\frac{${tc.r1}\\times ${tc.r2}}{${tc.r2 - tc.r1}} = ${fmt(Rc)}\\text{ cm}$.`;
        const opts = numericOptions(Rc, 'cm', [0.5, 2, 1.5, 0.75]);
        mcq({ diff: 'Hard', question: `Two soap bubbles of radii $${tc.r1}\\text{ cm}$ and $${tc.r2}\\text{ cm}$ stick together sharing a common curved film. The radius of curvature of the common interface is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
      }
    });

    // --- Generator 10: Capillary Rise & Work to Blow / Split Drops (9 Qs: 6 MCQ, 3 Num) ---
    const capCases = [
      { mode: 'scale', h1: 6, rFactor: 0.5, isNum: false },
      { mode: 'scale', h1: 12, rFactor: 2, isNum: false },
      { mode: 'tilt', h: 6, deg: 60, isNum: false },
      { mode: 'tilt', h: 8, deg: 37, isNum: false },
      { mode: 'calc', T: 0.075, r_mm: 0.5, rho: 1000, isNum: false },
      { mode: 'split', n: 8, isNum: false },
      { mode: 'scale', h1: 8, rFactor: 0.5, isNum: true },
      { mode: 'tilt', h: 5, deg: 60, isNum: true },
      { mode: 'calc', T: 0.05, r_mm: 0.25, rho: 1000, isNum: true }
    ];
    capCases.forEach((tc) => {
      const g = 10;
      if (tc.mode === 'scale') {
        const h2 = tc.h1 / tc.rFactor;
        const rTxt = tc.rFactor === 0.5 ? 'halved' : 'doubled';
        const sol = `Since capillary height $h = \\frac{2T\\cos\\theta}{\\rho g r} \\propto \\frac{1}{r}$, when radius is ${rTxt}, $h_2 = \\frac{${tc.h1}}{${tc.rFactor}} = ${fmt(h2)}\\text{ cm}$.`;
        if (tc.isNum) {
          num({ diff: 'Easy', question: `Water rises to a height of $${tc.h1}\\text{ cm}$ in a vertical glass capillary tube. If another tube of the same glass has its radius ${rTxt}, find the new height of water rise (in $\\text{cm}$).`, answer: h2, solution: sol });
        } else {
          const opts = numericOptions(h2, 'cm', [0.5, 2, 1.5, 0.25]);
          mcq({ diff: 'Easy', question: `In a capillary tube, water rises by $${tc.h1}\\text{ cm}$. If the radius of the capillary is ${rTxt}, water will rise to a height of:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else if (tc.mode === 'tilt') {
        const cosA = tc.deg === 60 ? 0.5 : 0.8;
        const l = tc.h / cosA;
        const sol = `Vertical height $h$ remains unchanged, so length of liquid column along tilted tube is $l = \\frac{h}{\\cos ${tc.deg}^\\circ} = \\frac{${tc.h}}{${cosA}} = ${fmt(l)}\\text{ cm}$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `Water rises to a vertical height of $${tc.h}\\text{ cm}$ in a vertical capillary tube. If the tube is tilted at $${tc.deg}^\\circ$ to the vertical, find the length of the water column inside the tube (in $\\text{cm}$).`, answer: l, solution: sol });
        } else {
          const opts = numericOptions(l, 'cm', [0.5, 1.5, 2, 0.75]);
          mcq({ diff: 'Moderate', question: `A capillary tube in which water rises vertically by $${tc.h}\\text{ cm}$ is inclined at $${tc.deg}^\\circ$ with the vertical. The length of water column in the tube becomes:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else if (tc.mode === 'calc') {
        // h (in cm) = (2 T / (rho g r)) * 100
        const h_cm = ((2 * tc.T) / (tc.rho * g * (tc.r_mm * 1e-3))) * 100;
        const sol = `$h = \\frac{2T}{\\rho g r} = \\frac{2(${tc.T})}{${tc.rho}\\times 10\\times ${tc.r_mm}\\times 10^{-3}} = ${fmt(h_cm / 100, 3)}\\text{ m} = ${fmt(h_cm, 2)}\\text{ cm}$.`;
        if (tc.isNum) {
          num({ diff: 'Moderate', question: `Water ($T = ${tc.T}\\text{ N/m}$, $\\rho = ${tc.rho}\\text{ kg/m}^3$, contact angle $0^\\circ$) rises in a vertical glass capillary of radius $${tc.r_mm}\\text{ mm}$ ($g = 10\\text{ m/s}^2$). Find the capillary rise (in $\\text{cm}$).`, answer: h_cm, solution: sol });
        } else {
          const opts = numericOptions(h_cm, 'cm', [0.5, 2, 1.5, 0.25]);
          mcq({ diff: 'Moderate', question: `For water ($T = ${tc.T}\\text{ N/m}$, $\\theta = 0^\\circ$, $\\rho = ${tc.rho}\\text{ kg/m}^3$, $g = 10\\text{ m/s}^2$) in a capillary of radius $${tc.r_mm}\\text{ mm}$, the height of rise is:`, correct: opts.correct, distractors: opts.distractors, solution: sol });
        }
      } else {
        const factor = Math.round(Math.cbrt(tc.n)) - 1;
        const sol = `Splitting one drop of radius $R$ into $n = ${tc.n}$ droplets gives $r = R/n^{1/3} = R/2$. Increase in area $= 4\\pi R^2(n^{1/3} - 1) = ${factor}(4\\pi R^2)$, so work $= ${factor}\\times (4\\pi R^2 T) = 4\\pi R^2 T$.`;
        mcq({
          diff: 'Moderate',
          question: `A liquid drop of radius $R$ and surface tension $T$ is split into $${tc.n}$ identical smaller droplets. The work done against surface tension is:`,
          correct: `$4\\pi R^2 T$`,
          distractors: [`$8\\pi R^2 T$`, `$2\\pi R^2 T$`, `$12\\pi R^2 T$`],
          solution: sol
        });
      }
    });

    return out;
  }
};
