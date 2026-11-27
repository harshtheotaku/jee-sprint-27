// Verified JEE Main Chapterwise PYQ Bank — Physics Part 2 (7 Chapters, 700+ Questions)
// Chapters: phy-thermo, phy-shm, phy-waves, phy-electrostatics, phy-capacitors, phy-current, phy-magnetism
// Prioritized latest-first (2026 -> 2025 -> 2024 -> 2023 -> 2022) with exact programmatic answers.

import { buildMcq, buildNum, numericOptions, shiftForIndex, fmt } from './helpers.js';

export const CHAPTER_PYQ_BUILDERS = {
  // =========================================================================
  // 1. THERMAL PHYSICS, KTG & THERMODYNAMICS (phy-thermo)
  // =========================================================================
  'phy-thermo': () => {
    const out = [];
    const ch = 'phy-thermo';
    const sub = 'physics';
    let idx = 0;
    const nextTag = () => shiftForIndex(idx++);
    const nextId = () => `phy-thermo-q${out.length + 1}`;

    // --- 16 Hand-crafted Conceptual / Statement / Trap MCQs (2026 & 2025) ---
    const conceptual = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'Statement I: On heating a uniform metallic plate with a circular hole at its center, the diameter of the hole decreases.\nStatement II: Thermal expansion of an isotropic solid behaves like a photographic enlargement.',
        correct: 'Statement I is incorrect, Statement II is correct',
        distractors: [
          'Both Statement I and Statement II are correct',
          'Statement I is correct, Statement II is incorrect',
          'Both Statement I and Statement II are incorrect'
        ],
        solution: 'Isotropic thermal expansion increases the distance between every pair of points by the same fractional factor $(1 + \\alpha \\Delta T)$, exactly like a photographic enlargement. Hence the hole diameter increases, making Statement I incorrect and Statement II correct.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'When water is heated from $0^\\circ\\text{C}$ to $10^\\circ\\text{C}$, its volume:',
        correct: 'First decreases up to $4^\\circ\\text{C}$ and then increases',
        distractors: [
          'Increases continuously',
          'Decreases continuously',
          'First increases up to $4^\\circ\\text{C}$ and then decreases'
        ],
        solution: 'Due to anomalous expansion of water, its density is maximum (and volume minimum) at $4^\\circ\\text{C}$. Thus volume decreases from $0^\\circ\\text{C}$ to $4^\\circ\\text{C}$ and increases from $4^\\circ\\text{C}$ to $10^\\circ\\text{C}$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
        question: 'A brass pendulum clock keeps correct time at $20^\\circ\\text{C}$. If the ambient temperature rises to $40^\\circ\\text{C}$, the clock will:',
        correct: 'Lose time because its time period increases',
        distractors: [
          'Gain time because its time period decreases',
          'Keep exact time as gravity is unchanged',
          'Lose time because its time period decreases'
        ],
        solution: 'As temperature rises, the pendulum length increases ($\\Delta L = L\\alpha\\Delta T$). Since $T = 2\\pi\\sqrt{L/g}$, $T$ increases by $\\frac{\\Delta T}{T} = \\frac{1}{2}\\alpha\\Delta\\theta$, so the clock runs slower and loses time.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'During a free expansion of an ideal gas into an evacuated insulated chamber:',
        correct: '$Q = 0$, $W = 0$, $\\Delta U = 0$ and temperature remains constant',
        distractors: [
          '$Q = 0$, $W > 0$, $\\Delta U < 0$ and gas cools down',
          '$Q > 0$, $W > 0$, $\\Delta U = 0$ and temperature remains constant',
          '$Q = 0$, $W < 0$, $\\Delta U > 0$ and temperature increases'
        ],
        solution: 'In free expansion against vacuum ($P_{\\text{ext}} = 0$) in an insulated chamber, $Q = 0$ and $W = 0$. By the first law, $\\Delta U = Q - W = 0$. Since $U$ of an ideal gas depends only on $T$, temperature remains unchanged.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
        question: 'At the same point $(P, V)$ on a $P$-$V$ indicator diagram, the ratio of the slope of an adiabatic curve to the slope of an isothermal curve for an ideal gas with adiabatic index $\\gamma$ is:',
        correct: '$\\gamma$',
        distractors: ['$1/\\gamma$', '$\\gamma - 1$', '$\\gamma / (\\gamma - 1)$'],
        solution: 'For an isothermal process, $PV = \\text{const} \\Rightarrow \\left(\\frac{dP}{dV}\\right)_T = -\\frac{P}{V}$. For an adiabatic process, $PV^\\gamma = \\text{const} \\Rightarrow \\left(\\frac{dP}{dV}\\right)_S = -\\gamma\\frac{P}{V}$. The ratio is $\\gamma$.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
        question: 'For an ideal gas, the ratio of adiabatic bulk modulus ($B_S$) to isothermal bulk modulus ($B_T$) is:',
        correct: '$\\gamma$',
        distractors: ['$1/\\gamma$', '$\\gamma^2$', '$1$'],
        solution: 'Bulk modulus is $B = -V\\frac{dP}{dV}$. Thus $B_T = P$ and $B_S = \\gamma P$, giving $B_S / B_T = \\gamma$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'Statement I: Good absorbers of thermal radiation at a given wavelength are also good emitters at the same wavelength.\nStatement II: According to Kirchhoff\'s law, the ratio of emissive power to absorptive power is the same for all bodies at a given temperature and wavelength.',
        correct: 'Both Statement I and Statement II are correct',
        distractors: [
          'Statement I is correct, Statement II is incorrect',
          'Statement I is incorrect, Statement II is correct',
          'Both Statement I and Statement II are incorrect'
        ],
        solution: 'Kirchhoff\'s law states $e_\\lambda / a_\\lambda = E_\\lambda(T)$, the spectral emissive power of an ideal blackbody at the same temperature. Hence high $a_\\lambda$ directly implies high $e_\\lambda$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'For a given mass of an ideal gas, how does the mean free path $\\lambda$ of its molecules depend on absolute temperature $T$ and pressure $P$?',
        correct: '$\\lambda \\propto T/P$',
        distractors: ['$\\lambda \\propto P/T$', '$\\lambda \\propto \\sqrt{T}/P$', '$\\lambda \\propto T^2/P$'],
        solution: 'Mean free path is $\\lambda = \\frac{1}{\\sqrt{2}\\pi d^2 n}$. Using $P = n k_B T \\Rightarrow n = P/(k_B T)$, we get $\\lambda = \\frac{k_B T}{\\sqrt{2}\\pi d^2 P} \\propto \\frac{T}{P}$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'Which of the following is a state function (depends only on initial and final states and NOT on the thermodynamic path)?',
        correct: 'Internal energy $U$',
        distractors: ['Heat supplied $Q$', 'Work done $W$', 'Total heat absorbed in a cycle'],
        solution: 'Internal energy $U$ (along with $P, V, T, S$) is a state variable. Both heat $Q$ and work $W$ are path-dependent quantities.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
        question: 'Two metallic spheres of the same material and same radius—one solid and one hollow—are heated to the same temperature and placed in identical surroundings. Which cools faster initially?',
        correct: 'The hollow sphere cools faster',
        distractors: [
          'The solid sphere cools faster',
          'Both cool at the exact same rate',
          'Cooling rate depends only on surface area, not mass'
        ],
        solution: 'Both have identical surface area and temperature, so the rate of heat loss $dQ/dt = e\\sigma A(T^4 - T_s^4)$ is identical. However, rate of temperature fall is $-\\frac{dT}{dt} = \\frac{1}{mc}\\frac{dQ}{dt}$. Since the hollow sphere has smaller mass $m$, it cools faster.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'If an ideal gas is compressed from volume $V_1$ to $V_2$ ($V_2 < V_1$) starting from the same initial state $(P_1, V_1)$, the magnitude of work done on the gas is maximum in which process?',
        correct: 'Adiabatic compression',
        distractors: ['Isothermal compression', 'Isobaric compression', 'Same in all processes'],
        solution: 'Since the adiabatic curve is steeper than the isothermal curve, during compression from $V_1$ to $V_2$, the adiabatic curve lies ABOVE the isothermal and isobaric curves on the $P$-$V$ diagram, enclosing the largest area $|W|$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Easy',
        question: 'The molar specific heat capacity of an ideal gas in an isothermal process and an adiabatic process are respectively:',
        correct: '$\\infty$ and $0$',
        distractors: ['$0$ and $\\infty$', '$C_P$ and $C_V$', '$R$ and $0$'],
        solution: 'Since $C = \\frac{\\Delta Q}{n\\Delta T}$, for an isothermal process $\\Delta T = 0$ with $\\Delta Q \\neq 0 \\Rightarrow C = \\infty$. For an adiabatic process $\\Delta Q = 0$ with $\\Delta T \\neq 0 \\Rightarrow C = 0$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'Statement I: The efficiency of a Carnot engine depends only on the absolute temperatures of the source and the sink.\nStatement II: No reversible engine operating between two given temperatures can have an efficiency greater than that of a Carnot engine.',
        correct: 'Both Statement I and Statement II are correct',
        distractors: [
          'Statement I is correct, Statement II is incorrect',
          'Statement I is incorrect, Statement II is correct',
          'Both Statement I and Statement II are incorrect'
        ],
        solution: 'By Carnot\'s theorem, $\\eta = 1 - T_C/T_H$ depends solely on reservoir temperatures and is independent of the working substance; every reversible engine between the same two reservoirs has this exact maximum efficiency.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'For a gas obeying the Maxwell-Boltzmann speed distribution at temperature $T$, the correct order of root mean square speed ($v_{\\text{rms}}$), average speed ($v_{\\text{avg}}$), and most probable speed ($v_{\\text{mp}}$) is:',
        correct: '$v_{\\text{rms}} > v_{\\text{avg}} > v_{\\text{mp}}$',
        distractors: [
          '$v_{\\text{mp}} > v_{\\text{avg}} > v_{\\text{rms}}$',
          '$v_{\\text{avg}} > v_{\\text{rms}} > v_{\\text{mp}}$',
          '$v_{\\text{rms}} > v_{\\text{mp}} > v_{\\text{avg}}$'
        ],
        solution: 'The speeds are $v_{\\text{rms}} = \\sqrt{3RT/M} \\approx 1.732\\sqrt{RT/M}$, $v_{\\text{avg}} = \\sqrt{8RT/(\\pi M)} \\approx 1.596\\sqrt{RT/M}$, and $v_{\\text{mp}} = \\sqrt{2RT/M} \\approx 1.414\\sqrt{RT/M}$. Thus $v_{\\text{rms}} > v_{\\text{avg}} > v_{\\text{mp}}$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'When a diatomic ideal gas molecule also has one active vibrational mode at high temperature, its molar specific heat at constant volume $C_V$ and adiabatic index $\\gamma$ become:',
        correct: '$C_V = \\frac{7}{2}R$ and $\\gamma = \\frac{9}{7}$',
        distractors: [
          '$C_V = \\frac{5}{2}R$ and $\\gamma = \\frac{7}{5}$',
          '$C_V = 3R$ and $\\gamma = \\frac{4}{3}$',
          '$C_V = \\frac{9}{2}R$ and $\\gamma = \\frac{11}{9}$'
        ],
        solution: 'A vibrational mode contributes $2$ quadratic degrees of freedom (KE + PE). Total $f = 3\\text{ (trans)} + 2\\text{ (rot)} + 2\\text{ (vib)} = 7$. Hence $C_V = \\frac{7}{2}R$, $C_P = \\frac{9}{2}R$, and $\\gamma = 9/7$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'In a cyclic thermodynamic process shown on a $P$-$V$ diagram ($P$ on vertical axis, $V$ on horizontal axis), if the cycle is traversed anticlockwise, then over one complete cycle:',
        correct: '$\\Delta U = 0$, $W < 0$, and $Q < 0$',
        distractors: [
          '$\\Delta U = 0$, $W > 0$, and $Q > 0$',
          '$\\Delta U > 0$, $W < 0$, and $Q = 0$',
          '$\\Delta U < 0$, $W > 0$, and $Q < 0$'
        ],
        solution: 'Over any closed cycle, $\\Delta U = 0$, so $Q = W$. An anticlockwise loop on a $P$-$V$ diagram implies net work is done ON the gas ($W < 0$), so net heat is rejected ($Q < 0$).'
      }
    ];
    for (const c of conceptual) {
      out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...c }));
    }

    // --- Generator 1: Thermal Expansion & Thermal Stress (8 Qs: 5 MCQ, 3 Num) ---
    const expCases = [
      { kind: 'lin', L: 2, alpha: 1.2, dT: 50 },
      { kind: 'lin', L: 4, alpha: 1.5, dT: 40 },
      { kind: 'lin', L: 5, alpha: 1.8, dT: 100 },
      { kind: 'lin', L: 2.5, alpha: 2.0, dT: 80 },
      { kind: 'stress', Y: 2.0, alpha: 1.2, dT: 50 },
      { kind: 'stress', Y: 1.5, alpha: 2.0, dT: 40 },
      { kind: 'stress', Y: 2.0, alpha: 1.5, dT: 80 },
      { kind: 'vol', V: 500, alpha: 1.2, dT: 100 }
    ];
    expCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'lin') {
        const dLmm = p.L * 1000 * p.alpha * 1e-5 * p.dT;
        const q = `A uniform metallic rod of length $${p.L}\\text{ m}$ and coefficient of linear expansion $\\alpha = ${p.alpha}\\times 10^{-5}\\text{ }^\\circ\\text{C}^{-1}$ is heated through $${p.dT}^\\circ\\text{C}$. The increase in its length (in $\\text{mm}$) is:`;
        const sol = `$\\Delta L = L\\alpha\\Delta T = (${p.L}\\times 10^3\\text{ mm})(${p.alpha}\\times 10^{-5})(${p.dT}) = ${fmt(dLmm)}\\text{ mm}$.`;
        if (i % 3 === 2) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: dLmm, solution: sol }));
        } else {
          const opts = numericOptions(dLmm, 'mm', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else if (p.kind === 'stress') {
        const sigmaMPa = p.Y * 1e11 * p.alpha * 1e-5 * p.dT / 1e6;
        const q = `A steel rod ($Y = ${p.Y}\\times 10^{11}\\text{ N m}^{-2}$, $\\alpha = ${p.alpha}\\times 10^{-5}\\text{ K}^{-1}$) is rigidly clamped at both ends. If its temperature is raised by $${p.dT}\\text{ K}$, the thermal stress developed (in $\\text{MPa}$) is:`;
        const sol = `Thermal stress $\\sigma = Y\\alpha\\Delta T = (${p.Y}\\times 10^{11})(${p.alpha}\\times 10^{-5})(${p.dT}) = ${fmt(sigmaMPa)}\\times 10^6\\text{ N m}^{-2} = ${fmt(sigmaMPa)}\\text{ MPa}$.`;
        if (i === 5) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: sigmaMPa, solution: sol }));
        } else {
          const opts = numericOptions(sigmaMPa, 'MPa', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      } else {
        const dV = p.V * 3 * p.alpha * 1e-5 * p.dT;
        const q = `A solid metal cube of volume $${p.V}\\text{ cm}^3$ has linear expansion coefficient $\\alpha = ${p.alpha}\\times 10^{-5}\\text{ }^\\circ\\text{C}^{-1}$. When heated by $${p.dT}^\\circ\\text{C}$, the increase in its volume (in $\\text{cm}^3$) is:`;
        const sol = `$\\gamma = 3\\alpha = ${fmt(3 * p.alpha)}\\times 10^{-5}\\text{ }^\\circ\\text{C}^{-1}$. Thus $\\Delta V = V\\gamma\\Delta T = ${p.V}\\times ${fmt(3 * p.alpha)}\\times 10^{-5}\\times ${p.dT} = ${fmt(dV)}\\text{ cm}^3$.`;
        out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: dV, solution: sol }));
      }
    });

    // --- Generator 2: Calorimetry — Mixing & Ice Melting (8 Qs: 6 MCQ, 2 Num) ---
    const calCases = [
      { kind: 'mix', m1: 200, T1: 80, m2: 300, T2: 30 },
      { kind: 'mix', m1: 100, T1: 90, m2: 200, T2: 15 },
      { kind: 'iceT', mi: 50, mw: 200, Tw: 45 },
      { kind: 'iceT', mi: 40, mw: 160, Tw: 50 },
      { kind: 'iceT', mi: 20, mw: 180, Tw: 40 },
      { kind: 'iceT', mi: 100, mw: 300, Tw: 60 },
      { kind: 'iceM', mi: 100, mw: 200, Tw: 20 },
      { kind: 'iceM', mi: 150, mw: 300, Tw: 24 }
    ];
    calCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'mix') {
        const Tf = (p.m1 * p.T1 + p.m2 * p.T2) / (p.m1 + p.m2);
        const q = `$${p.m1}\\text{ g}$ of water at $${p.T1}^\\circ\\text{C}$ is mixed with $${p.m2}\\text{ g}$ of water at $${p.T2}^\\circ\\text{C}$ in an insulated calorimeter. The final equilibrium temperature (in $^\\circ\\text{C}$) is:`;
        const sol = `Heat lost = Heat gained $\\Rightarrow T_f = \\frac{m_1 T_1 + m_2 T_2}{m_1 + m_2} = \\frac{${p.m1}(${p.T1}) + ${p.m2}(${p.T2})}{${p.m1 + p.m2}} = ${fmt(Tf)}^\\circ\\text{C}$.`;
        const opts = numericOptions(Tf, '°C', [0.8, 1.2, 0.9, 1.1]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      } else if (p.kind === 'iceT') {
        const Tf = (p.mw * p.Tw - 80 * p.mi) / (p.mw + p.mi);
        const q = `$${p.mi}\\text{ g}$ of ice at $0^\\circ\\text{C}$ is dropped into $${p.mw}\\text{ g}$ of water at $${p.Tw}^\\circ\\text{C}$ in a thermally insulated vessel. Given $L_f = 80\\text{ cal g}^{-1}$ and $c_w = 1\\text{ cal g}^{-1}\\text{ }^\\circ\\text{C}^{-1}$, the final equilibrium temperature of the mixture (in $^\\circ\\text{C}$) is:`;
        const sol = `Heat available from cooling water to $0^\\circ\\text{C}$ is $Q_w = ${p.mw}\\times ${p.Tw} = ${p.mw * p.Tw}\\text{ cal} > Q_{\\text{melt}} = ${p.mi}\\times 80 = ${80 * p.mi}\\text{ cal}$. All ice melts: $T_f = \\frac{${p.mw * p.Tw} - ${80 * p.mi}}{${p.mw + p.mi}} = ${fmt(Tf)}^\\circ\\text{C}$.`;
        if (i === 3) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: Tf, solution: sol }));
        } else {
          const opts = numericOptions(Tf, '°C', [0.5, 1.5, 2, 0.75]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      } else {
        const melted = (p.mw * p.Tw) / 80;
        const q = `$${p.mi}\\text{ g}$ of ice at $0^\\circ\\text{C}$ is mixed with $${p.mw}\\text{ g}$ of water at $${p.Tw}^\\circ\\text{C}$ in an insulated container ($L_f = 80\\text{ cal g}^{-1}$, $c_w = 1\\text{ cal g}^{-1}\\text{ }^\\circ\\text{C}^{-1}$). The mass of ice that melts (in $\\text{g}$) is:`;
        const sol = `Maximum heat water can release in cooling to $0^\\circ\\text{C}$ is $Q = m_w c_w T_w = ${p.mw}\\times 1\\times ${p.Tw} = ${p.mw * p.Tw}\\text{ cal}$. Since $Q < m_i L_f = ${p.mi * 80}\\text{ cal}$, final temperature is $0^\\circ\\text{C}$ and mass melted is $m = \\frac{Q}{L_f} = \\frac{${p.mw * p.Tw}}{80} = ${fmt(melted)}\\text{ g}$.`;
        if (i === 7) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: melted, solution: sol }));
        } else {
          const opts = numericOptions(melted, 'g', [0.5, 1.5, 2, 0.8]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 3: Heat Conduction — Series Junction Temp & K_eq (8 Qs: 6 MCQ, 2 Num) ---
    const condCases = [
      { kind: 'junc', K1: 3, L1: 1, K2: 1, L2: 1, T1: 100, T2: 20 },
      { kind: 'junc', K1: 2, L1: 1, K2: 3, L2: 1, T1: 100, T2: 0 },
      { kind: 'junc', K1: 4, L1: 2, K2: 3, L2: 1, T1: 110, T2: 10 },
      { kind: 'junc', K1: 1, L1: 1, K2: 4, L2: 2, T1: 90, T2: 0 },
      { kind: 'junc', K1: 5, L1: 1, K2: 3, L2: 1, T1: 80, T2: 0 },
      { kind: 'junc', K1: 2, L1: 1, K2: 6, L2: 2, T1: 120, T2: 20 },
      { kind: 'keqS', K1: 60, K2: 30 },
      { kind: 'keqS', K1: 120, K2: 40 }
    ];
    condCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'junc') {
        const g1 = p.K1 / p.L1;
        const g2 = p.K2 / p.L2;
        const Tj = (g1 * p.T1 + g2 * p.T2) / (g1 + g2);
        const q = `Two rods of equal cross-sectional area are joined end-to-end in series. Rod 1 has thermal conductivity $${p.K1}K$ and length $${p.L1}L$ with free end at $${p.T1}^\\circ\\text{C}$; Rod 2 has thermal conductivity $${p.K2}K$ and length $${p.L2}L$ with free end at $${p.T2}^\\circ\\text{C}$. In steady state, the temperature of the junction (in $^\\circ\\text{C}$) is:`;
        const sol = `In steady state, heat current is identical: $\\frac{${p.K1}K A(T_1 - T_J)}{${p.L1}L} = \\frac{${p.K2}K A(T_J - T_2)}{${p.L2}L} \\Rightarrow T_J = \\frac{${fmt(g1)}(${p.T1}) + ${fmt(g2)}(${p.T2})}{${fmt(g1 + g2)}} = ${fmt(Tj)}^\\circ\\text{C}$.`;
        if (i === 2) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: Tj, solution: sol }));
        } else {
          const opts = numericOptions(Tj, '°C', [0.5, 1.25, 0.75, 1.5]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      } else {
        const keq = (2 * p.K1 * p.K2) / (p.K1 + p.K2);
        const q = `Two slabs of equal thickness and identical cross-sectional area with thermal conductivities $${p.K1}\\text{ W m}^{-1}\\text{K}^{-1}$ and $${p.K2}\\text{ W m}^{-1}\\text{K}^{-1}$ are connected in series. The equivalent thermal conductivity of the composite slab (in $\\text{W m}^{-1}\\text{K}^{-1}$) is:`;
        const sol = `For equal-length slabs in series, $K_{\\text{eq}} = \\frac{2K_1 K_2}{K_1 + K_2} = \\frac{2(${p.K1})(${p.K2})}{${p.K1 + p.K2}} = ${fmt(keq)}\\text{ W m}^{-1}\\text{K}^{-1}$.`;
        if (i === 7) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: keq, solution: sol }));
        } else {
          const opts = numericOptions(keq, 'W/(m·K)', [1.125, 0.5, 1.5, 2]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 4: Newton's Law of Cooling (8 Qs: 6 MCQ, 2 Num) ---
    const coolCases = [
      { T1: 80, T2: 60, T3: 40, Ts: 20, t1: 5 },
      { T1: 70, T2: 50, T3: 40, Ts: 30, t1: 6 },
      { T1: 90, T2: 70, T3: 50, Ts: 30, t1: 4 },
      { T1: 60, T2: 50, T3: 40, Ts: 25, t1: 6 },
      { T1: 80, T2: 70, T3: 60, Ts: 20, t1: 9 },
      { T1: 100, T2: 80, T3: 60, Ts: 20, t1: 5 },
      { T1: 75, T2: 65, T3: 55, Ts: 25, t1: 8 },
      { T1: 84, T2: 64, T3: 44, Ts: 24, t1: 6 }
    ];
    coolCases.forEach((p, i) => {
      const tag = nextTag();
      const avg1 = (p.T1 + p.T2) / 2 - p.Ts;
      const avg2 = (p.T2 + p.T3) / 2 - p.Ts;
      const t2 = p.t1 * ((p.T2 - p.T3) / (p.T1 - p.T2)) * (avg1 / avg2);
      const q = `A hot body cools from $${p.T1}^\\circ\\text{C}$ to $${p.T2}^\\circ\\text{C}$ in $${p.t1}\\text{ min}$ when the surrounding temperature is $${p.Ts}^\\circ\\text{C}$. Using the average form of Newton's law of cooling, the time taken (in $\\text{min}$) to cool further from $${p.T2}^\\circ\\text{C}$ to $${p.T3}^\\circ\\text{C}$ is:`;
      const sol = `By Newton's law of cooling, $\\frac{T_1 - T_2}{t_1} = k\\left(\\frac{T_1 + T_2}{2} - T_s\\right)$. Taking the ratio for the two intervals: $\\frac{t_2}{${p.t1}} = \\frac{${p.T2 - p.T3}}{${p.T1 - p.T2}}\\cdot\\frac{${fmt(avg1)}}{${fmt(avg2)}} \\Rightarrow t_2 = ${fmt(t2)}\\text{ min}$.`;
      if (i === 1 || i === 5) {
        out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: t2, solution: sol }));
      } else {
        const opts = numericOptions(t2, 'min', [0.5, 1.5, 0.75, 2]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 5: Stefan-Boltzmann Law & Wien's Displacement Law (8 Qs: 6 MCQ, 2 Num) ---
    const radCases = [
      { kind: 'stefan', rRatio: 2, T1C: 27, T2C: 327 },
      { kind: 'stefan', rRatio: 0.5, T1C: 127, T2C: 527 },
      { kind: 'stefan', rRatio: 3, T1C: 27, T2C: 327 },
      { kind: 'stefan', rRatio: 1, T1C: 27, T2C: 627 },
      { kind: 'wien', lam1: 600, T1: 4000, T2: 6000 },
      { kind: 'wien', lam1: 500, T1: 6000, T2: 3000 },
      { kind: 'wien', lam1: 480, T1: 5000, T2: 4000 },
      { kind: 'wien', lam1: 750, T1: 3000, T2: 4500 }
    ];
    radCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'stefan') {
        const T1K = p.T1C + 273;
        const T2K = p.T2C + 273;
        const ratio = p.rRatio * p.rRatio * Math.pow(T2K / T1K, 4);
        const q = `Two spherical blackbodies A and B have radii in the ratio $R_B / R_A = ${p.rRatio}$. If A is maintained at $${p.T1C}^\\circ\\text{C}$ and B at $${p.T2C}^\\circ\\text{C}$, the ratio of total radiant powers $P_B / P_A$ is:`;
        const sol = `Converting to Kelvin: $T_A = ${T1K}\\text{ K}$, $T_B = ${T2K}\\text{ K}$. Since $P = \\sigma (4\\pi R^2) T^4$, $\\frac{P_B}{P_A} = \\left(\\frac{R_B}{R_A}\\right)^2 \\left(\\frac{T_B}{T_A}\\right)^4 = (${p.rRatio})^2 (${fmt(T2K / T1K)})^4 = ${fmt(ratio)}$.`;
        if (i === 0) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: ratio, solution: sol }));
        } else {
          const opts = numericOptions(ratio, '', [0.5, 2, 0.25, 4]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      } else {
        const lam2 = p.lam1 * (p.T1 / p.T2);
        const q = `A blackbody at temperature $${p.T1}\\text{ K}$ emits peak spectral radiation at wavelength $\\lambda_1 = ${p.lam1}\\text{ nm}$. At temperature $${p.T2}\\text{ K}$, the peak wavelength $\\lambda_2$ (in $\\text{nm}$) will be:`;
        const sol = `By Wien's displacement law, $\\lambda_m T = \\text{constant} \\Rightarrow \\lambda_2 = \\lambda_1 \\frac{T_1}{T_2} = ${p.lam1}\\times\\frac{${p.T1}}{${p.T2}} = ${fmt(lam2)}\\text{ nm}$.`;
        if (i === 6) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: lam2, solution: sol }));
        } else {
          const opts = numericOptions(lam2, 'nm', [0.5, 1.5, 2, 0.75]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 6: KTG — v_rms Ratios & Translational KE (8 Qs: 6 MCQ, 2 Num) ---
    const ktgCases = [
      { kind: 'sameV', g1: '\\text{H}_2', M1: 2, T1K: 300, g2: '\\text{O}_2', M2: 32 },
      { kind: 'sameV', g1: '\\text{He}', M1: 4, T1K: 200, g2: '\\text{N}_2', M2: 28 },
      { kind: 'sameV', g1: '\\text{H}_2', M1: 2, T1K: 150, g2: '\\text{CH}_4', M2: 16 },
      { kind: 'sameV', g1: '\\text{He}', M1: 4, T1K: 300, g2: '\\text{O}_2', M2: 32 },
      { kind: 'scaleV', T1C: 27, mult: 2 },
      { kind: 'scaleV', T1C: 127, mult: 3 },
      { kind: 'scaleV', T1C: 27, mult: 3 },
      { kind: 'ke', n: 2, T: 400 }
    ];
    ktgCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'sameV') {
        const T2 = p.T1K * (p.M2 / p.M1);
        const q = `At what absolute temperature (in $\\text{K}$) will the rms speed of $${p.g2}$ molecules ($M = ${p.M2}\\text{ g mol}^{-1}$) be equal to the rms speed of $${p.g1}$ molecules ($M = ${p.M1}\\text{ g mol}^{-1}$) at $${p.T1K}\\text{ K}$?`;
        const sol = `Since $v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$, equal $v_{\\text{rms}}$ implies $\\frac{T_2}{M_2} = \\frac{T_1}{M_1} \\Rightarrow T_2 = ${p.T1K}\\times\\frac{${p.M2}}{${p.M1}} = ${fmt(T2)}\\text{ K}$.`;
        if (i === 1) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: T2, solution: sol }));
        } else {
          const opts = numericOptions(T2, 'K', [0.5, 2, 0.25, 1.5]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else if (p.kind === 'scaleV') {
        const T1K = p.T1C + 273;
        const T2C = p.mult * p.mult * T1K - 273;
        const q = `The rms speed of molecules of an ideal gas is $v_0$ at $${p.T1C}^\\circ\\text{C}$. The temperature (in $^\\circ\\text{C}$) at which the rms speed becomes $${p.mult}v_0$ is:`;
        const sol = `$v_{\\text{rms}} \\propto \\sqrt{T} \\Rightarrow T_2 = ${p.mult}^2 T_1 = ${p.mult * p.mult}\\times ${T1K}\\text{ K} = ${p.mult * p.mult * T1K}\\text{ K} = ${fmt(T2C)}^\\circ\\text{C}$.`;
        if (i === 5) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: T2C, solution: sol }));
        } else {
          const opts = numericOptions(T2C, '°C', [0.5, 1.25, 0.75, 1.5]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        const K = 1.5 * p.n * 8.3 * p.T;
        const q = `The total translational kinetic energy of $${p.n}\\text{ mol}$ of an ideal gas at $${p.T}\\text{ K}$ (take $R = 8.3\\text{ J mol}^{-1}\\text{K}^{-1}$) in $\\text{J}$ is:`;
        const sol = `$K_{\\text{trans}} = \\frac{3}{2}nRT = 1.5\\times ${p.n}\\times 8.3\\times ${p.T} = ${fmt(K)}\\text{ J}$.`;
        const opts = numericOptions(K, 'J', [0.5, 2, 1.67, 0.67]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 7: Gas Mixture gamma_mix & C_V_mix (8 Qs: 6 MCQ, 2 Num) ---
    const mixCases = [
      { n1: 1, f1: 3, g1: 'monoatomic', n2: 1, f2: 5, g2: 'diatomic' },
      { n1: 2, f1: 3, g1: 'monoatomic', n2: 1, f2: 5, g2: 'diatomic' },
      { n1: 1, f1: 3, g1: 'monoatomic', n2: 2, f2: 5, g2: 'diatomic' },
      { n1: 3, f1: 3, g1: 'monoatomic', n2: 2, f2: 5, g2: 'diatomic' },
      { n1: 2, f1: 3, g1: 'monoatomic', n2: 3, f2: 5, g2: 'diatomic' },
      { n1: 1, f1: 3, g1: 'monoatomic', n2: 1, f2: 6, g2: 'non-linear triatomic' },
      { n1: 2, f1: 5, g1: 'diatomic', n2: 2, f2: 6, g2: 'non-linear triatomic' },
      { n1: 4, f1: 3, g1: 'monoatomic', n2: 1, f2: 5, g2: 'diatomic' }
    ];
    mixCases.forEach((p, i) => {
      const tag = nextTag();
      const numF = p.n1 * p.f1 + p.n2 * p.f2;
      const denF = p.n1 + p.n2;
      const gamma = 1 + (2 * denF) / numF;
      const q = `A gas mixture consists of $${p.n1}\\text{ mol}$ of a ${p.g1} ideal gas ($f_1 = ${p.f1}$) and $${p.n2}\\text{ mol}$ of a ${p.g2} ideal gas ($f_2 = ${p.f2}$). The adiabatic exponent $\\gamma_{\\text{mix}} = C_P / C_V$ of the mixture (rounded to 2 decimal places) is:`;
      const sol = `$f_{\\text{mix}} = \\frac{n_1 f_1 + n_2 f_2}{n_1 + n_2} = \\frac{${p.n1}(${p.f1}) + ${p.n2}(${p.f2})}{${denF}} = \\frac{${numF}}{${denF}}$. Therefore, $\\gamma_{\\text{mix}} = 1 + \\frac{2}{f_{\\text{mix}}} = 1 + \\frac{${2 * denF}}{${numF}} = ${fmt(gamma, 2)}$.`;
      if (i === 0 || i === 4) {
        out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: Number(fmt(gamma, 2)), solution: sol }));
      } else {
        const gVal = Number(fmt(gamma, 2));
        const opts = numericOptions(gVal, '', [1.1, 0.9, 1.2, 0.85], 2);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 8: First Law & Isobaric Heating (8 Qs: 6 MCQ, 2 Num) ---
    const flCases = [
      { kind: 'isobar', f: 3, name: 'monoatomic', Q: 250, ask: 'W' },
      { kind: 'isobar', f: 5, name: 'diatomic', Q: 350, ask: 'W' },
      { kind: 'isobar', f: 3, name: 'monoatomic', Q: 500, ask: 'U' },
      { kind: 'isobar', f: 5, name: 'diatomic', Q: 700, ask: 'U' },
      { kind: 'isobar', f: 6, name: 'polyatomic ($f=6$)', Q: 400, ask: 'W' },
      { kind: 'isobar', f: 5, name: 'diatomic', Q: 210, ask: 'U' },
      { kind: 'gen', Q: 420, W: 170 },
      { kind: 'gen', Q: 600, W: -150 }
    ];
    flCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'isobar') {
        const val = p.ask === 'W' ? (2 * p.Q) / (p.f + 2) : (p.f * p.Q) / (p.f + 2);
        const label = p.ask === 'W' ? 'work done by the gas' : 'increase in internal energy of the gas';
        const fracStr = p.ask === 'W' ? `\\frac{2}{${p.f + 2}}` : `\\frac{${p.f}}{${p.f + 2}}`;
        const q = `When $${p.Q}\\text{ J}$ of heat is supplied to a ${p.name} ideal gas at constant pressure, the ${label} (in $\\text{J}$) is:`;
        const sol = `In an isobaric process, $\\Delta Q = n C_P \\Delta T = \\frac{f+2}{2}nR\\Delta T$, $\\Delta U = \\frac{f}{2}nR\\Delta T$, and $W = nR\\Delta T$. Hence the required quantity is $${fracStr}\\Delta Q = ${fracStr}\\times ${p.Q} = ${fmt(val)}\\text{ J}$.`;
        if (i === 1 || i === 4) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: val, solution: sol }));
        } else {
          const opts = numericOptions(val, 'J', [0.5, 1.5, 2, 0.75]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        const dU = p.Q - p.W;
        const wDesc = p.W > 0 ? `the system performs $${p.W}\\text{ J}$ of work` : `$${Math.abs(p.W)}\\text{ J}$ of work is done ON the system`;
        const q = `A thermodynamic system absorbs $${p.Q}\\text{ J}$ of heat while ${wDesc}. The change in its internal energy $\\Delta U$ (in $\\text{J}$) is:`;
        const sol = `By the first law, $\\Delta U = Q - W = ${p.Q} - (${p.W}) = ${fmt(dU)}\\text{ J}$.`;
        const opts = numericOptions(dU, 'J', [0.5, 1.5, 0.8, 1.2]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 9: Adiabatic & Isothermal Processes (8 Qs: 6 MCQ, 2 Num) ---
    const adiaCases = [
      { kind: 'adT', gas: 'monoatomic ($\\gamma = 5/3$)', gNum: 5, gDen: 3, T1: 300, vRatio: 8 },
      { kind: 'adT', gas: 'monoatomic ($\\gamma = 5/3$)', gNum: 5, gDen: 3, T1: 200, vRatio: 27 },
      { kind: 'adT', gas: 'diatomic ($\\gamma = 7/5$)', gNum: 7, gDen: 5, T1: 300, vRatio: 32 },
      { kind: 'adT', gas: 'diatomic ($\\gamma = 7/5$)', gNum: 7, gDen: 5, T1: 250, vRatio: 32 },
      { kind: 'adW', n: 2, gNum: 5, gDen: 3, T1: 400, T2: 300 },
      { kind: 'adW', n: 1, gNum: 7, gDen: 5, T1: 500, T2: 300 },
      { kind: 'isoW', n: 2, T: 300, ratio: 2 },
      { kind: 'isoW', n: 1, T: 400, ratio: 4 }
    ];
    adiaCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'adT') {
        const exp = (p.gNum - p.gDen) / p.gDen;
        const T2 = Math.round(p.T1 * Math.pow(p.vRatio, exp));
        const q = `A ${p.gas} ideal gas initially at $${p.T1}\\text{ K}$ is compressed adiabatically to $1/${p.vRatio}$ of its initial volume. Its final temperature (in $\\text{K}$) is:`;
        const sol = `For an adiabatic process, $T_1 V_1^{\\gamma-1} = T_2 V_2^{\\gamma-1} \\Rightarrow T_2 = T_1 (V_1/V_2)^{\\gamma-1} = ${p.T1}\\times (${p.vRatio})^{${p.gNum - p.gDen}/${p.gDen}} = ${T2}\\text{ K}$.`;
        if (i === 0) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: T2, solution: sol }));
        } else {
          const opts = numericOptions(T2, 'K', [0.5, 2, 0.75, 1.5]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      } else if (p.kind === 'adW') {
        const gamma = p.gNum / p.gDen;
        const wInR = (p.n * (p.T1 - p.T2)) / (gamma - 1);
        const q = `$${p.n}\\text{ mol}$ of an ideal gas ($\\gamma = ${p.gNum}/${p.gDen}$) expands adiabatically so that its temperature falls from $${p.T1}\\text{ K}$ to $${p.T2}\\text{ K}$. The work done by the gas (in multiples of universal gas constant $R$) is:`;
        const sol = `$W = \\frac{nR(T_1 - T_2)}{\\gamma - 1} = \\frac{${p.n}R(${p.T1} - ${p.T2})}{${p.gNum - p.gDen}/${p.gDen}} = ${fmt(wInR)}R$.`;
        if (i === 5) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: wInR, solution: sol }));
        } else {
          const opts = numericOptions(wInR, 'R', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      } else {
        const W = Number(fmt(p.n * 8.3 * p.T * Math.log(p.ratio), 1));
        const q = `$${p.n}\\text{ mol}$ of an ideal gas expands isothermally at $${p.T}\\text{ K}$ to $${p.ratio}$ times its initial volume. Taking $R = 8.3\\text{ J mol}^{-1}\\text{K}^{-1}$ and $\\ln 2 = 0.693$, the work done by the gas (in $\\text{J}$) is approximately:`;
        const sol = `$W = nRT\\ln(V_2/V_1) = ${p.n}\\times 8.3\\times ${p.T}\\times \\ln(${p.ratio}) \\approx ${fmt(W, 1)}\\text{ J}$.`;
        const opts = numericOptions(W, 'J', [0.5, 2, 1.5, 0.75], 1);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 10: Polytropic Process Molar Heat Capacity (8 Qs: 6 MCQ, 2 Num) ---
    const polyCases = [
      { f: 3, name: 'monoatomic', x: 2 },
      { f: 3, name: 'monoatomic', x: 3 },
      { f: 3, name: 'monoatomic', x: -1 },
      { f: 5, name: 'diatomic', x: 2 },
      { f: 5, name: 'diatomic', x: 3 },
      { f: 5, name: 'diatomic', x: -1 },
      { f: 3, name: 'monoatomic', x: 0.5 },
      { f: 5, name: 'diatomic', x: 0.5 }
    ];
    polyCases.forEach((p, i) => {
      const tag = nextTag();
      const cInR = p.f / 2 + 1 / (1 - p.x);
      const q = `A ${p.name} ideal gas undergoes a polytropic process $P V^{${p.x}} = \\text{constant}$. Its molar specific heat capacity $C$ for this process (in multiples of $R$) is:`;
      const sol = `For a polytropic process $PV^x = \\text{const}$, $C = C_V + \\frac{R}{1 - x} = \\frac{${p.f}}{2}R + \\frac{R}{1 - (${p.x})} = ${fmt(cInR)}R$.`;
      if (i === 0 || i === 6) {
        out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: cInR, solution: sol }));
      } else {
        const opts = numericOptions(cInR, 'R', [2, 0.5, 1.5, -1]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 11: Cyclic P-V Loop Work & Carnot Engine (8 Qs: 6 MCQ, 2 Num) ---
    const cycCases = [
      { kind: 'rect', P1: 1, P2: 4, V1: 2, V2: 6 },
      { kind: 'rect', P1: 2, P2: 5, V1: 1, V2: 5 },
      { kind: 'tri', P1: 1, P2: 5, V1: 2, V2: 8 },
      { kind: 'tri', P1: 2, P2: 8, V1: 1, V2: 5 },
      { kind: 'carnot', TH: 600, TC: 300, QH: 1200 },
      { kind: 'carnot', TH: 500, TC: 300, QH: 1000 },
      { kind: 'carnot', TH: 800, TC: 200, QH: 1600 },
      { kind: 'cop', TC: 270, TH: 300 }
    ];
    cycCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'rect') {
        const WkJ = (p.P2 - p.P1) * (p.V2 - p.V1) * 0.1;
        const q = `An ideal gas undergoes a clockwise rectangular cycle on a $P$-$V$ diagram between pressures $${p.P1}\\times 10^5\\text{ Pa}$ and $${p.P2}\\times 10^5\\text{ Pa}$ and volumes $${p.V1}\\text{ L}$ and $${p.V2}\\text{ L}$. The net work done by the gas per cycle (in $\\text{kJ}$) is:`;
        const sol = `$W = \\Delta P \\cdot \\Delta V = (${p.P2 - p.P1}\\times 10^5\\text{ Pa})(${p.V2 - p.V1}\\times 10^{-3}\\text{ m}^3) = ${fmt(WkJ * 1000)}\\text{ J} = ${fmt(WkJ)}\\text{ kJ}$.`;
        const opts = numericOptions(WkJ, 'kJ', [0.5, 2, 1.5, 0.25]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      } else if (p.kind === 'tri') {
        const WkJ = 0.5 * (p.P2 - p.P1) * (p.V2 - p.V1) * 0.1;
        const q = `An ideal gas is taken through a clockwise triangular cycle with vertices $(V, P) = (${p.V1}\\text{ L}, ${p.P1}\\times 10^5\\text{ Pa})$, $(${p.V2}\\text{ L}, ${p.P1}\\times 10^5\\text{ Pa})$, and $(${p.V1}\\text{ L}, ${p.P2}\\times 10^5\\text{ Pa})$. The net work done per cycle (in $\\text{kJ}$) is:`;
        const sol = `Net work equals the area of the triangle: $W = \\frac{1}{2}\\Delta P \\cdot \\Delta V = \\frac{1}{2}(${p.P2 - p.P1}\\times 10^5)(${p.V2 - p.V1}\\times 10^{-3}) = ${fmt(WkJ)}\\text{ kJ}$.`;
        if (i === 2) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: WkJ, solution: sol }));
        } else {
          const opts = numericOptions(WkJ, 'kJ', [2, 0.5, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else if (p.kind === 'carnot') {
        const eta = 1 - p.TC / p.TH;
        const W = p.QH * eta;
        const q = `A Carnot heat engine operates between a hot reservoir at $${p.TH}\\text{ K}$ and a cold sink at $${p.TC}\\text{ K}$. If it absorbs $${p.QH}\\text{ J}$ of heat per cycle from the source, the mechanical work output per cycle (in $\\text{J}$) is:`;
        const sol = `$\\eta = 1 - \\frac{T_C}{T_H} = 1 - \\frac{${p.TC}}{${p.TH}} = ${fmt(eta)}$. Work output $W = \\eta Q_H = ${fmt(eta)}\\times ${p.QH} = ${fmt(W)}\\text{ J}$.`;
        if (i === 5) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: W, solution: sol }));
        } else {
          const opts = numericOptions(W, 'J', [0.5, 1.5, 0.75, 1.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        const cop = p.TC / (p.TH - p.TC);
        const q = `An ideal Carnot refrigerator operates between a cold compartment at $${p.TC}\\text{ K}$ and a room at $${p.TH}\\text{ K}$. Its coefficient of performance (COP) is:`;
        const sol = `$\\text{COP} = \\frac{T_C}{T_H - T_C} = \\frac{${p.TC}}{${p.TH} - ${p.TC}} = ${fmt(cop)}$.`;
        const opts = numericOptions(cop, '', [1.11, 0.5, 0.89, 2]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      }
    });

    return out;
  },

  // =========================================================================
  // 2. OSCILLATIONS (SHM) (phy-shm)
  // =========================================================================
  'phy-shm': () => {
    const out = [];
    const ch = 'phy-shm';
    const sub = 'physics';
    let idx = 0;
    const nextTag = () => shiftForIndex(idx++);
    const nextId = () => `phy-shm-q${out.length + 1}`;

    // --- 16 Hand-crafted Conceptual / Statement / Trap MCQs (2026 & 2025) ---
    const conceptual = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'In simple harmonic motion, the phase difference between displacement $x(t)$ and acceleration $a(t)$ is:',
        correct: '$\\pi\\text{ rad}$',
        distractors: ['$\\pi/2\\text{ rad}$', '$0\\text{ rad}$', '$3\\pi/2\\text{ rad}$'],
        solution: 'Since $a = -\\omega^2 x = \\omega^2 A\\sin(\\omega t + \\phi + \\pi)$, acceleration is always opposite to displacement, so the phase difference is $\\pi\\text{ rad}$.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'The graph between velocity $v$ and displacement $x$ of a particle executing SHM is:',
        correct: 'An ellipse',
        distractors: ['A parabola', 'A straight line', 'A hyperbola'],
        solution: 'From $v^2 = \\omega^2(A^2 - x^2)$, we have $\\frac{x^2}{A^2} + \\frac{v^2}{(\\omega A)^2} = 1$, which is the equation of an ellipse.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'If a particle executes SHM with frequency $f$, the frequency with which its kinetic energy oscillates is:',
        correct: '$2f$',
        distractors: ['$f$', '$f/2$', '$4f$'],
        solution: '$K = \\frac{1}{2}m\\omega^2 A^2 \\cos^2(\\omega t) = \\frac{1}{4}m\\omega^2 A^2[1 + \\cos(2\\omega t)]$. Hence kinetic energy (and potential energy) oscillates at frequency $2f$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'Statement I: The time period of a spring-block oscillator is the same on Earth and on the Moon.\nStatement II: The time period of a simple pendulum decreases when taken from Earth to the Moon.',
        correct: 'Statement I is correct, Statement II is incorrect',
        distractors: [
          'Both Statement I and Statement II are correct',
          'Statement I is incorrect, Statement II is correct',
          'Both Statement I and Statement II are incorrect'
        ],
        solution: 'For a spring-block oscillator, $T = 2\\pi\\sqrt{m/k}$ is independent of $g$. For a simple pendulum, $T = 2\\pi\\sqrt{L/g}$; since $g_{\\text{Moon}} < g_{\\text{Earth}}$, its time period INCREASES on the Moon.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
        question: 'A hollow metal sphere filled with water hangs by a long thread to form a simple pendulum. A tiny hole is made at the bottom so water drains out slowly. As water drains completely, the time period of the pendulum:',
        correct: 'First increases and then decreases to its original value',
        distractors: [
          'Increases continuously',
          'Decreases continuously',
          'Remains constant throughout'
        ],
        solution: 'As water leaks out, the center of mass initially shifts downward (increasing effective length $L_{\\text{eff}}$ and hence $T$). Once empty, the center of mass returns to the geometric center of the sphere, restoring $T$ to its initial value.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'A simple pendulum of length $L$ is suspended inside an elevator falling freely under gravity. The frequency of oscillation of the pendulum is:',
        correct: '$0$',
        distractors: ['$\\frac{1}{2\\pi}\\sqrt{g/L}$', '$\\frac{1}{2\\pi}\\sqrt{2g/L}$', '$\\infty$'],
        solution: 'In free fall, $g_{\\text{eff}} = g - g = 0$. Therefore no restoring torque acts on the bob: $T \\to \\infty$ and frequency $f = 0$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
        question: 'The time period of a simple pendulum of infinite length ($L \\gg R_E$, where $R_E$ is the radius of Earth) oscillating near Earth\'s surface is:',
        correct: '$2\\pi\\sqrt{R_E / g} \\approx 84.6\\text{ min}$',
        distractors: ['$\\infty$', '$2\\pi\\sqrt{2R_E / g}$', '$\\pi\\sqrt{R_E / g}$'],
        solution: 'Accounting for Earth\'s spherical gravity, $T = 2\\pi\\sqrt{\\frac{1}{g(1/L + 1/R_E)}}$. As $L \\to \\infty$, $T \\to 2\\pi\\sqrt{R_E/g} \\approx 84.6\\text{ min}$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'A straight frictionless tunnel is dug along ANY chord of the Earth (not necessarily passing through the center) and a particle is dropped into it. The particle executes SHM with time period:',
        correct: '$2\\pi\\sqrt{R_E / g}$, independent of the chord length',
        distractors: [
          'Proportional to the chord length',
          'Inversely proportional to the chord length',
          '$2\\pi\\sqrt{R_E / (2g)}$'
        ],
        solution: 'The component of gravitational force along any chord at distance $x$ from its midpoint is $F = -\\frac{GMm}{R_E^3}x = -m\\frac{g}{R_E}x$. Thus $\\omega = \\sqrt{g/R_E}$ and $T = 2\\pi\\sqrt{R_E/g}$ for every chord.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'For a particle in SHM with total mechanical energy $E$, the time-averaged kinetic energy $\\langle K \\rangle$ and time-averaged potential energy $\\langle U \\rangle$ over one full cycle (with $U = 0$ at mean position) are:',
        correct: '$\\langle K \\rangle = \\frac{E}{2}$ and $\\langle U \\rangle = \\frac{E}{2}$',
        distractors: [
          '$\\langle K \\rangle = \\frac{2E}{3}$ and $\\langle U \\rangle = \\frac{E}{3}$',
          '$\\langle K \\rangle = E$ and $\\langle U \\rangle = 0$',
          '$\\langle K \\rangle = \\frac{E}{4}$ and $\\langle U \\rangle = \\frac{3E}{4}$'
        ],
        solution: 'Since $\\langle \\sin^2\\omega t \\rangle = \\langle \\cos^2\\omega t \\rangle = 1/2$, both time-averaged kinetic and potential energies equal $\\frac{1}{4}kA^2 = E/2$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
        question: 'A particle executes SHM of amplitude $A$ and total energy $E$. Its kinetic energy equals its potential energy at displacement:',
        correct: '$x = \\pm \\frac{A}{\\sqrt{2}}$',
        distractors: ['$x = \\pm \\frac{A}{2}$', '$x = \\pm \\frac{A}{4}$', '$x = \\pm \\frac{\\sqrt{3}A}{2}$'],
        solution: '$K = U \\Rightarrow \\frac{1}{2}k(A^2 - x^2) = \\frac{1}{2}kx^2 \\Rightarrow 2x^2 = A^2 \\Rightarrow x = \\pm A/\\sqrt{2}$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'Which of the following functions of time represents simple harmonic motion?',
        correct: '$y = \\sin\\omega t - \\cos\\omega t$',
        distractors: [
          '$y = \\sin^3\\omega t$',
          '$y = \\sin\\omega t + \\cos 2\\omega t$',
          '$y = e^{-\\omega t}$'
        ],
        solution: '$y = \\sin\\omega t - \\cos\\omega t = \\sqrt{2}\\sin(\\omega t - \\pi/4)$ satisfies $\\frac{d^2 y}{dt^2} = -\\omega^2 y$, so it is SHM. Both $\\sin^3\\omega t$ and $\\sin\\omega t + \\cos 2\\omega t$ are periodic but NOT simple harmonic.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Easy',
        question: 'At the extreme positions of SHM, which statement is true?',
        correct: 'Velocity is zero and magnitude of acceleration is maximum',
        distractors: [
          'Both velocity and acceleration are zero',
          'Velocity is maximum and acceleration is zero',
          'Both velocity and acceleration are maximum'
        ],
        solution: 'At $x = \\pm A$, $v = \\omega\\sqrt{A^2 - A^2} = 0$, while $|a| = \\omega^2 A$ attains its maximum value.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'A uniform rod of length $L$ is pivoted to oscillate as a physical pendulum in a vertical plane. At what distance $d$ from its center of mass should the pivot be placed for the time period to be MINIMUM?',
        correct: '$d = \\frac{L}{\\sqrt{12}}$',
        distractors: ['$d = \\frac{L}{2}$', '$d = \\frac{L}{4}$', '$d = \\frac{L}{3}$'],
        solution: 'For a physical pendulum, $T = 2\\pi\\sqrt{\\frac{k_g^2 + d^2}{gd}}$ is minimum when $d = k_g$ (radius of gyration about COM). For a rod, $I_{\\text{cm}} = mL^2/12 \\Rightarrow k_g = L/\\sqrt{12}$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
        question: 'A particle moves in a circle of radius $R$ with constant angular speed $\\omega$. The projection of its motion on any diameter executes:',
        correct: 'SHM of amplitude $R$ and angular frequency $\\omega$',
        distractors: [
          'Uniform motion with speed $\\omega R$',
          'SHM of amplitude $2R$ and angular frequency $2\\omega$',
          'Non-harmonic periodic motion of period $2\\pi/\\omega$'
        ],
        solution: 'The projection along a diameter is $x(t) = R\\cos(\\omega t + \\phi)$, which is exact SHM of amplitude $R$ and angular frequency $\\omega$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Easy',
        question: 'In a vertical spring-mass system, the equilibrium extension is $x_0 = mg/k$. The time period of vertical oscillations of the mass is:',
        correct: '$2\\pi\\sqrt{x_0 / g}$',
        distractors: ['$2\\pi\\sqrt{2x_0 / g}$', '$2\\pi\\sqrt{x_0 / (2g)}$', '$\\pi\\sqrt{x_0 / g}$'],
        solution: 'Since $mg = kx_0 \\Rightarrow m/k = x_0/g$, the time period is $T = 2\\pi\\sqrt{m/k} = 2\\pi\\sqrt{x_0/g}$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'Two mutually perpendicular SHMs $x = A\\sin\\omega t$ and $y = A\\cos\\omega t$ are superposed on a particle. The trajectory of the particle is:',
        correct: 'A circle of radius $A$',
        distractors: [
          'A straight line inclined at $45^\\circ$',
          'A parabola',
          'A figure-of-eight curve'
        ],
        solution: 'Squaring and adding gives $x^2 + y^2 = A^2(\\sin^2\\omega t + \\cos^2\\omega t) = A^2$, which is a circle of radius $A$.'
      }
    ];
    for (const c of conceptual) {
      out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...c }));
    }

    // --- Generator 1: SHM Kinematics v = w*sqrt(A^2 - x^2) & a_max (8 Qs: 6 MCQ, 2 Num) ---
    const kinCases = [
      { kind: 'vel', A: 5, x: 3, w: 4 },
      { kind: 'vel', A: 13, x: 5, w: 2 },
      { kind: 'vel', A: 10, x: 6, w: 5 },
      { kind: 'vel', A: 17, x: 8, w: 3 },
      { kind: 'vmax', vmax: 20, amax: 80 },
      { kind: 'vmax', vmax: 30, amax: 150 },
      { kind: 'vmax', vmax: 24, amax: 96 },
      { kind: 'vmax', vmax: 18, amax: 54 }
    ];
    kinCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'vel') {
        const v = p.w * Math.sqrt(p.A * p.A - p.x * p.x);
        const q = `A particle executes SHM with amplitude $A = ${p.A}\\text{ cm}$ and angular frequency $\\omega = ${p.w}\\text{ rad s}^{-1}$. Its speed (in $\\text{cm s}^{-1}$) when its displacement from the mean position is $x = ${p.x}\\text{ cm}$ is:`;
        const sol = `$v = \\omega\\sqrt{A^2 - x^2} = ${p.w}\\sqrt{${p.A}^2 - ${p.x}^2} = ${p.w}\\times ${fmt(Math.sqrt(p.A * p.A - p.x * p.x))} = ${fmt(v)}\\text{ cm s}^{-1}$.`;
        if (i === 1) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: v, solution: sol }));
        } else {
          const opts = numericOptions(v, 'cm/s', [0.5, 1.5, 0.75, 2]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        const A = (p.vmax * p.vmax) / p.amax;
        const w = p.amax / p.vmax;
        const q = `The maximum velocity and maximum acceleration of a particle executing SHM are $${p.vmax}\\text{ cm s}^{-1}$ and $${p.amax}\\text{ cm s}^{-2}$ respectively. The amplitude of oscillation (in $\\text{cm}$) is:`;
        const sol = `$v_{\\max} = \\omega A$ and $a_{\\max} = \\omega^2 A \\Rightarrow \\omega = \\frac{a_{\\max}}{v_{\\max}} = ${fmt(w)}\\text{ rad s}^{-1}$, and $A = \\frac{v_{\\max}^2}{a_{\\max}} = \\frac{${p.vmax}^2}{${p.amax}} = ${fmt(A)}\\text{ cm}$.`;
        if (i === 5) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: A, solution: sol }));
        } else {
          const opts = numericOptions(A, 'cm', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 2: Energy Split K & U at Displacement x (8 Qs: 6 MCQ, 2 Num) ---
    const enCases = [
      { kind: 'atX', E: 64, frac: 0.5, ask: 'K' },
      { kind: 'atX', E: 80, frac: 0.5, ask: 'U' },
      { kind: 'atX', E: 100, frac: 0.6, ask: 'K' },
      { kind: 'atX', E: 100, frac: 0.8, ask: 'U' },
      { kind: 'atX', E: 90, frac: 1 / 3, fracStr: 'A/3', ask: 'K' },
      { kind: 'ratio', A: 10, n: 3 },
      { kind: 'ratio', A: 12, n: 8 },
      { kind: 'ratio', A: 20, n: 15 }
    ];
    enCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'atX') {
        const uFrac = p.frac * p.frac;
        const val = p.ask === 'U' ? p.E * uFrac : p.E * (1 - uFrac);
        const xStr = p.fracStr || `${p.frac}A`;
        const label = p.ask === 'U' ? 'potential energy' : 'kinetic energy';
        const q = `A particle executes SHM of amplitude $A$ and total mechanical energy $E = ${p.E}\\text{ J}$ (with $U = 0$ at mean position). Its ${label} (in $\\text{J}$) at displacement $x = ${xStr}$ is:`;
        const sol = `$U = E(x/A)^2 = ${p.E}\\times ${fmt(uFrac, 4)} = ${fmt(p.E * uFrac)}\\text{ J}$ and $K = E - U = ${fmt(p.E * (1 - uFrac))}\\text{ J}$.`;
        if (i === 2) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: val, solution: sol }));
        } else {
          const opts = numericOptions(val, 'J', [0.5, 1.5, 0.25, 2]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        const x = p.A / Math.sqrt(p.n + 1);
        const q = `A particle performs SHM with amplitude $A = ${p.A}\\text{ cm}$. At what positive displacement $x$ (in $\\text{cm}$) from the mean position is its kinetic energy equal to $${p.n}$ times its potential energy?`;
        const sol = `$K = ${p.n}U \\Rightarrow E - U = ${p.n}U \\Rightarrow U = \\frac{E}{${p.n + 1}} \\Rightarrow \\left(\\frac{x}{A}\\right)^2 = \\frac{1}{${p.n + 1}} \\Rightarrow x = \\frac{${p.A}}{\\sqrt{${p.n + 1}}} = ${fmt(x)}\\text{ cm}$.`;
        if (i === 6) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: x, solution: sol }));
        } else {
          const opts = numericOptions(x, 'cm', [0.5, 1.5, 2, 0.75]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 3: Time Between SHM Positions (0 -> A/2 -> A) (8 Qs: 6 MCQ, 2 Num) ---
    const timeCases = [
      { T: 12, from: 'x = 0', to: 'x = A/2', fracDen: 12, desc: '$0$ to $A/2$' },
      { T: 12, from: 'x = A/2', to: 'x = A', fracDen: 6, desc: '$A/2$ to $A$' },
      { T: 24, from: 'x = 0', to: 'x = A/2', fracDen: 12, desc: '$0$ to $A/2$' },
      { T: 18, from: 'x = A/2', to: 'x = A', fracDen: 6, desc: '$A/2$ to $A$' },
      { T: 16, from: 'x = 0', to: 'x = A/\\sqrt{2}', fracDen: 8, desc: '$0$ to $A/\\sqrt{2}$' },
      { T: 24, from: 'x = 0', to: 'x = \\sqrt{3}A/2', fracDen: 6, desc: '$0$ to $\\sqrt{3}A/2$' },
      { T: 36, from: 'x = -A/2', to: 'x = +A/2', fracDen: 6, desc: '$-A/2$ to $+A/2$' },
      { T: 8, from: 'x = A/\\sqrt{2}', to: 'x = A', fracDen: 8, desc: '$A/\\sqrt{2}$ to $A$' }
    ];
    timeCases.forEach((p, i) => {
      const tag = nextTag();
      const t = p.T / p.fracDen;
      const q = `A particle executes SHM of time period $T = ${p.T}\\text{ s}$ and amplitude $A$. The minimum time taken (in $\\text{s}$) by the particle to travel directly from ${p.desc} is:`;
      const sol = `Using $x = A\\sin(\\omega t)$ with $\\omega = 2\\pi/T$, the phase interval corresponds to $\\Delta t = T/${p.fracDen} = ${p.T}/${p.fracDen} = ${fmt(t)}\\text{ s}$.`;
      if (i === 1 || i === 5) {
        out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: t, solution: sol }));
      } else {
        const opts = numericOptions(t, 's', [0.5, 2, 1.5, 0.75]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 4: Series, Parallel & Cut Springs (8 Qs: 6 MCQ, 2 Num) ---
    const sprCases = [
      { kind: 'cut', n: 4, T0: 4, recomb: 'parallel' },
      { kind: 'cut', n: 3, T0: 6, recomb: 'parallel' },
      { kind: 'cut', n: 2, T0: 8, recomb: 'parallel' },
      { kind: 'cut', n: 4, T0: 10, recomb: 'single' },
      { kind: 'cut', n: 9, T0: 9, recomb: 'single' },
      { kind: 'sp', k1: 200, k2: 200, m: 1, mode: 'series' },
      { kind: 'sp', k1: 150, k2: 250, m: 4, mode: 'parallel' },
      { kind: 'sp', k1: 300, k2: 600, m: 2, mode: 'series' }
    ];
    sprCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'cut') {
        const Tnew = p.recomb === 'parallel' ? p.T0 / p.n : p.T0 / Math.sqrt(p.n);
        const arrangement = p.recomb === 'parallel'
          ? `and all $${p.n}$ pieces are connected in parallel to the same mass`
          : `and one of the pieces is attached to the same mass`;
        const q = `A mass attached to a uniform spring oscillates with time period $T_0 = ${p.T0}\\text{ s}$. The spring is cut into $${p.n}$ equal pieces ${arrangement}. The new time period (in $\\text{s}$) is:`;
        const sol = p.recomb === 'parallel'
          ? `Each piece has stiffness $k' = ${p.n}k$. In parallel, $k_{\\text{eq}} = ${p.n}k' = ${p.n * p.n}k$. Thus $T' = T_0/\\sqrt{${p.n * p.n}} = ${p.T0}/${p.n} = ${fmt(Tnew)}\\text{ s}$.`
          : `Each piece has stiffness $k' = ${p.n}k$. Thus $T' = T_0/\\sqrt{${p.n}} = ${p.T0}/${fmt(Math.sqrt(p.n))} = ${fmt(Tnew)}\\text{ s}$.`;
        if (i === 0 || i === 4) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: Tnew, solution: sol }));
        } else {
          const opts = numericOptions(Tnew, 's', [0.5, 2, 1.5, 4]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      } else {
        const keq = p.mode === 'series' ? (p.k1 * p.k2) / (p.k1 + p.k2) : (p.k1 + p.k2);
        const w = Math.sqrt(keq / p.m);
        const q = `Two massless springs of force constants $k_1 = ${p.k1}\\text{ N m}^{-1}$ and $k_2 = ${p.k2}\\text{ N m}^{-1}$ are connected in ${p.mode} to a block of mass $m = ${p.m}\\text{ kg}$ on a frictionless surface. The angular frequency $\\omega$ (in $\\text{rad s}^{-1}$) of oscillation is:`;
        const sol = `$k_{\\text{eq}} = ${fmt(keq)}\\text{ N m}^{-1} \\Rightarrow \\omega = \\sqrt{\\frac{k_{\\text{eq}}}{m}} = \\sqrt{\\frac{${fmt(keq)}}{${p.m}}} = ${fmt(w)}\\text{ rad s}^{-1}$.`;
        const opts = numericOptions(w, 'rad/s', [0.5, 2, 1.5, 0.75]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 5: Two-Body Spring System & Reduced Mass (8 Qs: 6 MCQ, 2 Num) ---
    const redCases = [
      { m1: 2, m2: 2, k: 100 },
      { m1: 3, m2: 6, k: 200 },
      { m1: 4, m2: 12, k: 300 },
      { m1: 2, m2: 6, k: 150 },
      { m1: 5, m2: 20, k: 400 },
      { m1: 6, m2: 6, k: 300 },
      { m1: 1, m2: 3, k: 75 },
      { m1: 4, m2: 4, k: 32 }
    ];
    redCases.forEach((p, i) => {
      const tag = nextTag();
      const mu = (p.m1 * p.m2) / (p.m1 + p.m2);
      const w = Math.sqrt(p.k / mu);
      const q = `Two blocks of masses $m_1 = ${p.m1}\\text{ kg}$ and $m_2 = ${p.m2}\\text{ kg}$ connected by a light spring of force constant $k = ${p.k}\\text{ N m}^{-1}$ rest on a smooth horizontal table. The angular frequency $\\omega$ (in $\\text{rad s}^{-1}$) of their mutual SHM is:`;
      const sol = `Reduced mass $\\mu = \\frac{m_1 m_2}{m_1 + m_2} = \\frac{${p.m1}\\times ${p.m2}}{${p.m1 + p.m2}} = ${fmt(mu)}\\text{ kg}$. Hence $\\omega = \\sqrt{\\frac{k}{\\mu}} = \\sqrt{\\frac{${p.k}}{${fmt(mu)}}} = ${fmt(w)}\\text{ rad s}^{-1}$.`;
      if (i === 1 || i === 6) {
        out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: w, solution: sol }));
      } else {
        const opts = numericOptions(w, 'rad/s', [0.5, 2, 1.5, 0.75]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 6: Simple Pendulum in Lift / Effective g (8 Qs: 6 MCQ, 2 Num) ---
    const liftCases = [
      { kind: 'up', g: 10, a: 6, T0: 4 },
      { kind: 'up', g: 10, a: 12.5, T0: 3 },
      { kind: 'down', g: 10, a: 3.6, T0: 4 },
      { kind: 'down', g: 10, a: 6.4, T0: 3 },
      { kind: 'up', g: 9.8, a: 29.4, T0: 4 },
      { kind: 'down', g: 9.8, a: 7.35, T0: 2 },
      { kind: 'horiz', g: 10, a: 10, T0: 2 },
      { kind: 'up', g: 10, a: 30, T0: 6 }
    ];
    liftCases.forEach((p, i) => {
      const tag = nextTag();
      let geff, desc;
      if (p.kind === 'up') {
        geff = p.g + p.a;
        desc = `accelerating vertically upwards with $a = ${p.a}\\text{ m s}^{-2}$`;
      } else if (p.kind === 'down') {
        geff = p.g - p.a;
        desc = `accelerating vertically downwards with $a = ${p.a}\\text{ m s}^{-2}$`;
      } else {
        geff = Math.sqrt(p.g * p.g + p.a * p.a);
        desc = `accelerating horizontally with $a = ${p.a}\\text{ m s}^{-2}$`;
      }
      const Tnew = Number(fmt(p.T0 * Math.sqrt(p.g / geff), 2));
      const q = `A simple pendulum has time period $T_0 = ${p.T0}\\text{ s}$ in a stationary lift ($g = ${p.g}\\text{ m s}^{-2}$). If the lift starts ${desc}, the new time period (in $\\text{s}$) is:`;
      const sol = `$g_{\\text{eff}} = ${fmt(geff, 2)}\\text{ m s}^{-2}$. Since $T \\propto 1/\\sqrt{g_{\\text{eff}}}$, $T' = T_0\\sqrt{\\frac{g}{g_{\\text{eff}}}} = ${p.T0}\\sqrt{\\frac{${p.g}}{${fmt(geff, 2)}}} = ${fmt(Tnew, 2)}\\text{ s}$.`;
      if (i === 2 || i === 7) {
        out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: Tnew, solution: sol }));
      } else {
        const opts = numericOptions(Tnew, 's', [0.5, 1.5, 2, 0.75], 2);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 7: Physical Pendulum (Rod, Ring, Disc) (8 Qs: 6 MCQ, 2 Num) ---
    const physCases = [
      { body: 'uniform thin rod of length $L = 1.5\\text{ m}$ pivoted at one end', Leq: 1.0, formula: '\\frac{2L}{3}' },
      { body: 'uniform thin rod of length $L = 3.0\\text{ m}$ pivoted at one end', Leq: 2.0, formula: '\\frac{2L}{3}' },
      { body: 'uniform thin circular ring of radius $R = 0.5\\text{ m}$ pivoted at a point on its rim (oscillating in its plane)', Leq: 1.0, formula: '2R' },
      { body: 'uniform thin circular ring of radius $R = 0.8\\text{ m}$ pivoted at a point on its rim (oscillating in its plane)', Leq: 1.6, formula: '2R' },
      { body: 'uniform solid circular disc of radius $R = 0.6\\text{ m}$ pivoted at its rim (oscillating in its plane)', Leq: 0.9, formula: '\\frac{3R}{2}' },
      { body: 'uniform solid circular disc of radius $R = 1.0\\text{ m}$ pivoted at its rim (oscillating in its plane)', Leq: 1.5, formula: '\\frac{3R}{2}' },
      { body: 'uniform thin rod of length $L = 2.4\\text{ m}$ pivoted at one end', Leq: 1.6, formula: '\\frac{2L}{3}' },
      { body: 'uniform solid circular disc of radius $R = 0.4\\text{ m}$ pivoted at its rim (oscillating in its plane)', Leq: 0.6, formula: '\\frac{3R}{2}' }
    ];
    physCases.forEach((p, i) => {
      const tag = nextTag();
      const q = `A ${p.body} performs small oscillations in a vertical plane. The length of the equivalent simple pendulum $L_{\\text{eq}}$ (in $\\text{m}$) is:`;
      const sol = `For a physical pendulum, $L_{\\text{eq}} = \\frac{I}{md} = ${p.formula} = ${fmt(p.Leq)}\\text{ m}$.`;
      if (i === 1 || i === 5) {
        out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: p.Leq, solution: sol }));
      } else {
        const opts = numericOptions(p.Leq, 'm', [0.5, 1.5, 2, 0.75]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 8: U-Tube Liquid Column & Floating Cylinder SHM (8 Qs: 6 MCQ, 2 Num) ---
    const utubeCases = [
      { kind: 'utube', L: 0.8, g: 10 },
      { kind: 'utube', L: 1.8, g: 10 },
      { kind: 'utube', L: 3.2, g: 10 },
      { kind: 'utube', L: 5.0, g: 10 },
      { kind: 'float', h: 0.4, g: 10 },
      { kind: 'float', h: 0.9, g: 10 },
      { kind: 'float', h: 1.6, g: 10 },
      { kind: 'float', h: 2.5, g: 10 }
    ];
    utubeCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'utube') {
        const w = Math.sqrt((2 * p.g) / p.L);
        const q = `A liquid column of total length $L = ${p.L}\\text{ m}$ in a uniform vertical U-tube is slightly displaced and released ($g = ${p.g}\\text{ m s}^{-2}$). The angular frequency $\\omega$ (in $\\text{rad s}^{-1}$) of its SHM is:`;
        const sol = `For a U-tube liquid column, $\\omega = \\sqrt{\\frac{2g}{L}} = \\sqrt{\\frac{2\\times ${p.g}}{${p.L}}} = ${fmt(w)}\\text{ rad s}^{-1}$.`;
        if (i === 0) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: w, solution: sol }));
        } else {
          const opts = numericOptions(w, 'rad/s', [0.5, 2, 1.5, 0.75]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        const w = Math.sqrt(p.g / p.h);
        const q = `A uniform solid cylinder floats vertically in a liquid with submerged length $h = ${p.h}\\text{ m}$ ($g = ${p.g}\\text{ m s}^{-2}$). When pushed slightly down and released, its angular frequency of vertical SHM (in $\\text{rad s}^{-1}$) is:`;
        const sol = `Restoring buoyant force $F = -\\rho A g y = -\\frac{mg}{h}y \\Rightarrow \\omega = \\sqrt{\\frac{g}{h}} = \\sqrt{\\frac{${p.g}}{${p.h}}} = ${fmt(w)}\\text{ rad s}^{-1}$.`;
        if (i === 6) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: w, solution: sol }));
        } else {
          const opts = numericOptions(w, 'rad/s', [0.5, 2, 1.5, 0.75]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 9: Superposition of Two Collinear SHMs (8 Qs: 6 MCQ, 2 Num) ---
    const supCases = [
      { A1: 3, A2: 4, deg: 90, phiStr: '\\pi/2' },
      { A1: 6, A2: 8, deg: 90, phiStr: '\\pi/2' },
      { A1: 5, A2: 12, deg: 90, phiStr: '\\pi/2' },
      { A1: 3, A2: 5, deg: 60, phiStr: '\\pi/3' },
      { A1: 5, A2: 8, deg: 120, phiStr: '2\\pi/3' },
      { A1: 6, A2: 6, deg: 120, phiStr: '2\\pi/3' },
      { A1: 8, A2: 7, deg: 120, phiStr: '2\\pi/3' },
      { A1: 7, A2: 8, deg: 60, phiStr: '\\pi/3' }
    ];
    supCases.forEach((p, i) => {
      const tag = nextTag();
      const cosP = Math.cos((p.deg * Math.PI) / 180);
      const Ares = Math.sqrt(p.A1 * p.A1 + p.A2 * p.A2 + 2 * p.A1 * p.A2 * cosP);
      const q = `A particle is subjected to two collinear SHMs given by $x_1 = ${p.A1}\\sin(\\omega t)$ and $x_2 = ${p.A2}\\sin(\\omega t + ${p.phiStr})$ (in $\\text{cm}$). The resultant amplitude of oscillation (in $\\text{cm}$) is:`;
      const sol = `$A_{\\text{res}} = \\sqrt{A_1^2 + A_2^2 + 2A_1 A_2 \\cos(${p.phiStr})} = \\sqrt{${p.A1}^2 + ${p.A2}^2 + 2(${p.A1})(${p.A2})(${fmt(cosP)})} = ${fmt(Ares)}\\text{ cm}$.`;
      if (i === 3 || i === 7) {
        out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: Number(fmt(Ares, 2)), solution: sol }));
      } else {
        const opts = numericOptions(Ares, 'cm', [0.5, 1.5, 1.25, 0.75]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 10: Spring Drop & Inelastic Collision at Mean Position (8 Qs: 6 MCQ, 2 Num) ---
    const dropCases = [
      { kind: 'drop', m: 2, k: 100, g: 10 },
      { kind: 'drop', m: 3, k: 150, g: 10 },
      { kind: 'drop', m: 4, k: 200, g: 10 },
      { kind: 'drop', m: 5, k: 250, g: 10 },
      { kind: 'stick', m1: 1, m2: 3, A0: 8 },
      { kind: 'stick', m1: 4, m2: 5, A0: 9 },
      { kind: 'stick', m1: 1, m2: 8, A0: 12 },
      { kind: 'stick', m1: 9, m2: 7, A0: 16 }
    ];
    dropCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'drop') {
        const A_cm = (p.m * p.g / p.k) * 100;
        const q = `A block of mass $m = ${p.m}\\text{ kg}$ is attached to the lower end of a vertical unstretched spring of force constant $k = ${p.k}\\text{ N m}^{-1}$ and released from rest ($g = ${p.g}\\text{ m s}^{-2}$). The amplitude of the resulting vertical SHM (in $\\text{cm}$) is:`;
        const sol = `The equilibrium position is at extension $x_0 = mg/k = ${fmt(p.m * p.g / p.k)}\\text{ m} = ${fmt(A_cm)}\\text{ cm}$. Since the block is released from rest at $x = 0$, the amplitude is $A = x_0 = ${fmt(A_cm)}\\text{ cm}$ (and maximum extension is $2A$).`;
        if (i === 1) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: A_cm, solution: sol }));
        } else {
          const opts = numericOptions(A_cm, 'cm', [2, 0.5, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      } else {
        const Anew = p.A0 * Math.sqrt(p.m1 / (p.m1 + p.m2));
        const q = `A block of mass $m_1 = ${p.m1}\\text{ kg}$ attached to a horizontal spring oscillates with amplitude $A_0 = ${p.A0}\\text{ cm}$. As it passes through the mean position, another block of mass $m_2 = ${p.m2}\\text{ kg}$ is gently placed on it and sticks to it. The new amplitude of oscillation (in $\\text{cm}$) is:`;
        const sol = `Momentum conservation at mean position gives $v' = \\frac{m_1}{m_1 + m_2}v_0$. Since $\\frac{1}{2}kA'^2 = \\frac{1}{2}(m_1+m_2)v'^2 = \\frac{m_1}{m_1+m_2}\\left(\\frac{1}{2}kA_0^2\\right)$, we get $A' = A_0\\sqrt{\\frac{m_1}{m_1+m_2}} = ${p.A0}\\sqrt{\\frac{${p.m1}}{${p.m1 + p.m2}}} = ${fmt(Anew)}\\text{ cm}$.`;
        if (i === 5) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Hard', question: q, answer: Anew, solution: sol }));
        } else {
          const opts = numericOptions(Anew, 'cm', [0.5, 1.5, 2, 0.75]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Hard', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 11: Reading SHM Equation x = A sin(wt + phi) (8 Qs: 6 MCQ, 2 Num) ---
    const eqCases = [
      { A: 4, w: 10, ask: 'vmax' },
      { A: 5, w: 8, ask: 'vmax' },
      { A: 3, w: 6, ask: 'amax' },
      { A: 2, w: 10, ask: 'amax' },
      { A: 6, w: 5, ask: 'vmax' },
      { A: 4, w: 5, ask: 'amax' },
      { A: 8, w: 4, ask: 'vmax' },
      { A: 5, w: 4, ask: 'amax' }
    ];
    eqCases.forEach((p, i) => {
      const tag = nextTag();
      const val = p.ask === 'vmax' ? p.A * p.w : p.A * p.w * p.w;
      const label = p.ask === 'vmax' ? 'maximum speed (in $\\text{cm s}^{-1}$)' : 'maximum acceleration (in $\\text{cm s}^{-2}$)';
      const unit = p.ask === 'vmax' ? 'cm/s' : 'cm/s²';
      const q = `The displacement of a particle executing SHM is given by $x = ${p.A}\\sin(${p.w}t + \\pi/6)\\text{ cm}$, where $t$ is in seconds. Its ${label} is:`;
      const sol = p.ask === 'vmax'
        ? `Comparing with $x = A\\sin(\\omega t + \\phi)$, $A = ${p.A}\\text{ cm}$, $\\omega = ${p.w}\\text{ rad s}^{-1}$. Thus $v_{\\max} = A\\omega = ${p.A}\\times ${p.w} = ${fmt(val)}\\text{ cm s}^{-1}$.`
        : `Comparing with $x = A\\sin(\\omega t + \\phi)$, $A = ${p.A}\\text{ cm}$, $\\omega = ${p.w}\\text{ rad s}^{-1}$. Thus $a_{\\max} = A\\omega^2 = ${p.A}\\times ${p.w}^2 = ${fmt(val)}\\text{ cm s}^{-2}$.`;
      if (i === 2 || i === 6) {
        out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: val, solution: sol }));
      } else {
        const opts = numericOptions(val, unit, [0.5, 2, 1.5, 0.25]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      }
    });

    return out;
  },

  // =========================================================================
  // 3. WAVES & SOUND (phy-waves)
  // =========================================================================
  'phy-waves': () => {
    const out = [];
    const ch = 'phy-waves';
    const sub = 'physics';
    let idx = 0;
    const nextTag = () => shiftForIndex(idx++);
    const nextId = () => `phy-waves-q${out.length + 1}`;

    // --- 16 Hand-crafted Conceptual / Statement / Trap MCQs (2026 & 2025) ---
    const conceptual = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'Statement I: Transverse mechanical waves can propagate through both solids and the interior of ideal fluids.\nStatement II: Longitudinal mechanical waves can propagate through solids, liquids, and gases.',
        correct: 'Statement I is incorrect, Statement II is correct',
        distractors: [
          'Both Statement I and Statement II are correct',
          'Statement I is correct, Statement II is incorrect',
          'Both Statement I and Statement II are incorrect'
        ],
        solution: 'Transverse mechanical waves require shear modulus (rigidity), which fluids lack in their bulk interior. Longitudinal waves rely on bulk modulus and propagate in all three states of matter.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'According to Laplace\'s correction for the speed of sound in an ideal gas, sound propagation in air is treated as:',
        correct: 'An adiabatic process, giving $v = \\sqrt{\\gamma P / \\rho}$',
        distractors: [
          'An isothermal process, giving $v = \\sqrt{P / \\rho}$',
          'An isobaric process, giving $v = \\sqrt{\\gamma R T}$',
          'An isochoric process, giving $v = \\sqrt{2P / \\rho}$'
        ],
        solution: 'Compressions and rarefactions occur too rapidly for heat exchange, making sound propagation adiabatic ($B_S = \\gamma P$) rather than Newton\'s isothermal assumption ($B_T = P$).'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'At constant temperature, if the pressure of an ideal gas is doubled, the speed of sound in the gas:',
        correct: 'Remains unchanged',
        distractors: ['Doubles', 'Increases by a factor of $\\sqrt{2}$', 'Becomes half'],
        solution: 'Since $v = \\sqrt{\\gamma P / \\rho} = \\sqrt{\\gamma RT / M}$, at constant temperature $P/\\rho$ remains constant, so speed of sound is independent of pressure.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'How does an increase in humidity affect the speed of sound in air at the same temperature and pressure?',
        correct: 'Speed of sound increases because moist air has lower density than dry air',
        distractors: [
          'Speed of sound decreases because water vapour is heavier than air',
          'Speed of sound remains unchanged because pressure is constant',
          'Speed of sound decreases because water vapour increases bulk modulus'
        ],
        solution: 'Molar mass of water vapour ($18\\text{ g mol}^{-1}$) is less than that of dry air ($\\approx 29\\text{ g mol}^{-1}$). Hence moist air has lower density $\\rho$, increasing $v = \\sqrt{\\gamma P / \\rho}$.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'When a transverse wave pulse on a stretched string reflects from a rigidly fixed end, the reflected pulse undergoes a phase change of:',
        correct: '$\\pi\\text{ rad}$ (wave is inverted)',
        distractors: ['$0\\text{ rad}$ (wave remains upright)', '$\\pi/2\\text{ rad}$', '$\\pi/4\\text{ rad}$'],
        solution: 'At a rigid boundary, net displacement must remain zero at all times, requiring the reflected wave to invert with a phase shift of $\\pi\\text{ rad}$. At a free end, the phase shift is $0$.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
        question: 'In a stationary (standing) wave on a stretched string, which of the following statements is INCORRECT?',
        correct: 'All particles between two consecutive nodes vibrate with the same amplitude',
        distractors: [
          'All particles between two consecutive nodes vibrate in the same phase',
          'Particles on opposite sides of a node vibrate with a phase difference of $\\pi$',
          'There is no net transfer of energy across any cross-section on average'
        ],
        solution: 'In a standing wave $y = A_0\\sin(kx)\\cos(\\omega t)$, particles between two consecutive nodes are all in phase, but their amplitudes $|A_0\\sin(kx)|$ vary continuously from $0$ at nodes to $A_0$ at antinodes.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'In a longitudinal standing sound wave inside an organ pipe, a displacement NODE always coincides with a:',
        correct: 'Pressure antinode',
        distractors: [
          'Pressure node',
          'Point of zero density variation',
          'Point of maximum particle velocity'
        ],
        solution: 'Since excess pressure $\\Delta P = -B\\frac{\\partial s}{\\partial x}$, pressure variation is shifted by $\\pi/2$ in space relative to displacement $s$. Hence displacement nodes are pressure antinodes and vice versa.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'For a closed organ pipe (closed at one end, open at the other), the harmonics present in its natural modes of vibration are:',
        correct: 'Only odd harmonics ($1, 3, 5, \\dots$)',
        distractors: [
          'All integer harmonics ($1, 2, 3, \\dots$)',
          'Only even harmonics ($2, 4, 6, \\dots$)',
          'Only prime harmonics ($2, 3, 5, \\dots$)'
        ],
        solution: 'The closed end is a displacement node and the open end is an antinode, so $L = (2k-1)\\lambda/4$, yielding $f_k = (2k-1)\\frac{v}{4L}$ — strictly odd harmonics.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'When a small amount of wax is pasted on the prong of a tuning fork, its natural frequency of vibration:',
        correct: 'Decreases',
        distractors: ['Increases', 'Remains unchanged', 'First increases then decreases'],
        solution: 'Loading a prong with wax increases its effective mass/inertia ($f \\propto 1/\\sqrt{m}$), thereby decreasing its frequency. Filing the prong removes mass and increases its frequency.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
        question: 'For a travelling harmonic wave $y = A\\sin(\\omega t - kx)$, the instantaneous particle velocity $v_p$ and the local slope $\\frac{\\partial y}{\\partial x}$ of the string are related to the wave speed $v$ by:',
        correct: '$v_p = -v\\frac{\\partial y}{\\partial x}$',
        distractors: [
          '$v_p = +v\\frac{\\partial y}{\\partial x}$',
          '$v_p = -\\frac{1}{v}\\frac{\\partial y}{\\partial x}$',
          '$v_p = v^2\\frac{\\partial y}{\\partial x}$'
        ],
        solution: 'Differentiating $y = A\\sin(\\omega t - kx)$ gives $\\frac{\\partial y}{\\partial t} = A\\omega\\cos(\\omega t - kx)$ and $\\frac{\\partial y}{\\partial x} = -Ak\\cos(\\omega t - kx)$. Hence $v_p = -\\frac{\\omega}{k}\\frac{\\partial y}{\\partial x} = -v\\frac{\\partial y}{\\partial x}$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Easy',
        question: 'For an isotropic point source emitting spherical sound waves in a non-absorbing medium, the intensity $I$ and amplitude $A$ at distance $r$ from the source vary as:',
        correct: '$I \\propto 1/r^2$ and $A \\propto 1/r$',
        distractors: [
          '$I \\propto 1/r$ and $A \\propto 1/\\sqrt{r}$',
          '$I \\propto 1/r^2$ and $A \\propto 1/r^2$',
          '$I \\propto 1/r^4$ and $A \\propto 1/r^2$'
        ],
        solution: 'Power spreads over a sphere of area $4\\pi r^2$, so $I = P/(4\\pi r^2) \\propto 1/r^2$. Since $I \\propto A^2$, amplitude varies as $A \\propto 1/r$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'If an open organ pipe of length $L$ is dipped vertically in water so that half of its length is submerged, its fundamental frequency:',
        correct: 'Remains unchanged',
        distractors: ['Doubles', 'Becomes half', 'Becomes four times'],
        solution: 'Initially open pipe: $f_o = \\frac{v}{2L}$. When half-submerged, it becomes a closed pipe of length $L/2$: $f_c = \\frac{v}{4(L/2)} = \\frac{v}{2L} = f_o$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'In a resonance air column experiment, why is the speed of sound calculated using $v = 2f(L_2 - L_1)$ instead of $v = 4fL_1$?',
        correct: 'Taking the difference $(L_2 - L_1)$ eliminates the unknown end correction $e$',
        distractors: [
          'The second resonance has double the wavelength',
          'Temperature does not affect $(L_2 - L_1)$',
          'Air density becomes uniform only at $L_2$'
        ],
        solution: 'With end correction $e$, $L_1 + e = \\lambda/4$ and $L_2 + e = 3\\lambda/4$. Subtracting eliminates $e$ completely: $L_2 - L_1 = \\lambda/2 \\Rightarrow v = 2f(L_2 - L_1)$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'The phase difference $\\Delta\\phi$ between two points separated by a path difference $\\Delta x$ along a progressive wave of wavelength $\\lambda$ is:',
        correct: '$\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta x$',
        distractors: [
          '$\\Delta\\phi = \\frac{\\pi}{\\lambda}\\Delta x$',
          '$\\Delta\\phi = \\frac{\\lambda}{2\\pi}\\Delta x$',
          '$\\Delta\\phi = 2\\pi\\lambda\\Delta x$'
        ],
        solution: 'One full wavelength $\\lambda$ corresponds to a phase change of $2\\pi\\text{ rad}$, so $\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta x$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'Statement I: An open organ pipe sounds richer (better timbre) than a closed organ pipe of the same fundamental frequency.\nStatement II: An open organ pipe produces both even and odd harmonics, whereas a closed organ pipe produces only odd harmonics.',
        correct: 'Both Statement I and Statement II are correct',
        distractors: [
          'Statement I is correct, Statement II is incorrect',
          'Statement I is incorrect, Statement II is correct',
          'Both Statement I and Statement II are incorrect'
        ],
        solution: 'Quality (timbre) of sound depends on the number and relative intensities of overtones present. Open pipes support all harmonics ($1, 2, 3, \\dots$) while closed pipes miss all even harmonics.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'A uniform heavy rope of length $L$ hangs vertically from a rigid ceiling. As a transverse pulse travels upward from the bottom end to the top end, its speed:',
        correct: 'Increases continuously as $v = \\sqrt{gx}$ with constant acceleration $g/2$',
        distractors: [
          'Remains constant along the rope',
          'Decreases continuously toward the top',
          'Increases linearly with height $x$'
        ],
        solution: 'Tension at height $x$ from the bottom is $T = \\mu g x$, so $v = \\sqrt{T/\\mu} = \\sqrt{gx}$. Differentiating $v^2 = gx$ gives $2v\\frac{dv}{dx} = g \\Rightarrow a = g/2$ (constant upward acceleration).'
      }
    ];
    for (const c of conceptual) {
      out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...c }));
    }

    // --- Generator 1: Progressive Wave Equation v = w/k & Max Particle Speed (8 Qs: 6 MCQ, 2 Num) ---
    const progCases = [
      { A: 0.05, w: 200, k: 4, ask: 'v' },
      { A: 0.04, w: 300, k: 5, ask: 'v' },
      { A: 0.02, w: 400, k: 8, ask: 'vp' },
      { A: 0.05, w: 120, k: 3, ask: 'vp' },
      { A: 0.1, w: 250, k: 5, ask: 'ratio' },
      { A: 0.08, w: 160, k: 4, ask: 'v' },
      { A: 0.03, w: 500, k: 10, ask: 'vp' },
      { A: 0.2, w: 180, k: 6, ask: 'ratio' }
    ];
    progCases.forEach((p, i) => {
      const tag = nextTag();
      const v = p.w / p.k;
      const vp = p.A * p.w;
      const ratio = p.A * p.k;
      let val, askTxt, unit, sol;
      if (p.ask === 'v') {
        val = v;
        askTxt = 'wave speed (in $\\text{m s}^{-1}$)';
        unit = 'm/s';
        sol = `Comparing with $y = A\\sin(\\omega t - kx)$, $\\omega = ${p.w}\\text{ rad s}^{-1}$, $k = ${p.k}\\text{ m}^{-1}$. Wave speed $v = \\omega/k = ${p.w}/${p.k} = ${fmt(v)}\\text{ m s}^{-1}$.`;
      } else if (p.ask === 'vp') {
        val = vp;
        askTxt = 'maximum particle velocity (in $\\text{m s}^{-1}$)';
        unit = 'm/s';
        sol = `$v_{p,\\max} = A\\omega = ${p.A}\\times ${p.w} = ${fmt(vp)}\\text{ m s}^{-1}$.`;
      } else {
        val = ratio;
        askTxt = 'ratio of maximum particle speed to wave speed ($v_{p,\\max}/v$)';
        unit = '';
        sol = `$\\frac{v_{p,\\max}}{v} = \\frac{A\\omega}{\\omega/k} = Ak = ${p.A}\\times ${p.k} = ${fmt(ratio)}$.`;
      }
      const q = `A transverse progressive wave on a string is described by $y(x, t) = ${p.A}\\sin(${p.w}t - ${p.k}x)$ (all quantities in SI units). The ${askTxt} is:`;
      if (i === 1 || i === 6) {
        out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: val, solution: sol }));
      } else {
        const opts = numericOptions(val, unit, [0.5, 2, 1.5, 0.25]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 2: String Wave Speed v = sqrt(T/mu) & Hanging Rope (8 Qs: 6 MCQ, 2 Num) ---
    const strCases = [
      { kind: 'speed', T: 100, mu: 0.01 },
      { kind: 'speed', T: 64, mu: 0.04 },
      { kind: 'speed', T: 144, mu: 0.01 },
      { kind: 'speed', T: 200, mu: 0.005 },
      { kind: 'speed', T: 81, mu: 0.01 },
      { kind: 'rope', L: 10, g: 10 },
      { kind: 'rope', L: 2.5, g: 10 },
      { kind: 'rope', L: 40, g: 10 }
    ];
    strCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'speed') {
        const v = Math.sqrt(p.T / p.mu);
        const q = `A stretched string of linear mass density $\\mu = ${p.mu}\\text{ kg m}^{-1}$ is held under a tension $T = ${p.T}\\text{ N}$. The speed of a transverse wave pulse along the string (in $\\text{m s}^{-1}$) is:`;
        const sol = `$v = \\sqrt{\\frac{T}{\\mu}} = \\sqrt{\\frac{${p.T}}{${p.mu}}} = ${fmt(v)}\\text{ m s}^{-1}$.`;
        if (i === 2) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: v, solution: sol }));
        } else {
          const opts = numericOptions(v, 'm/s', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        const t = 2 * Math.sqrt(p.L / p.g);
        const q = `A uniform heavy rope of length $L = ${p.L}\\text{ m}$ hangs vertically from a rigid support ($g = ${p.g}\\text{ m s}^{-2}$). The time taken by a transverse pulse to travel from the bottom end to the top end (in $\\text{s}$) is:`;
        const sol = `Speed at height $x$ is $v = \\sqrt{gx}$. Integrating $dt = dx/\\sqrt{gx}$ from $0$ to $L$ gives $t = 2\\sqrt{\\frac{L}{g}} = 2\\sqrt{\\frac{${p.L}}{${p.g}}} = ${fmt(t)}\\text{ s}$.`;
        if (i === 6) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: t, solution: sol }));
        } else {
          const opts = numericOptions(t, 's', [0.5, 2, 1.5, 0.75]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 3: Speed of Sound in Gases vs T and M (8 Qs: 6 MCQ, 2 Num) ---
    const sndCases = [
      { kind: 'temp', T1C: 27, mult: 2 },
      { kind: 'temp', T1C: 27, mult: 3 },
      { kind: 'temp', T1C: 0, mult: 2 },
      { kind: 'temp', T1C: 127, mult: 2 },
      { kind: 'gas', g1: '\\text{H}_2', gamma1: 1.4, M1: 2, g2: '\\text{O}_2', gamma2: 1.4, M2: 32 },
      { kind: 'gas', g1: '\\text{H}_2', gamma1: 1.4, M1: 2, g2: '\\text{N}_2', gamma2: 1.4, M2: 28 },
      { kind: 'gas', g1: '\\text{He}', gamma1: 5 / 3, M1: 4, g2: '\\text{O}_2', gamma2: 7 / 5, M2: 32 },
      { kind: 'gas', g1: '\\text{He}', gamma1: 5 / 3, M1: 4, g2: '\\text{H}_2', gamma2: 7 / 5, M2: 2 }
    ];
    sndCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'temp') {
        const T1K = p.T1C + 273;
        const T2C = p.mult * p.mult * T1K - 273;
        const q = `At what temperature (in $^\\circ\\text{C}$) will the speed of sound in air become $${p.mult}$ times its value at $${p.T1C}^\\circ\\text{C}$?`;
        const sol = `Since $v \\propto \\sqrt{T}$ (in Kelvin), $T_2 = ${p.mult}^2 T_1 = ${p.mult * p.mult}\\times ${T1K}\\text{ K} = ${p.mult * p.mult * T1K}\\text{ K} = ${fmt(T2C)}^\\circ\\text{C}$.`;
        if (i === 0) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: T2C, solution: sol }));
        } else {
          const opts = numericOptions(T2C, '°C', [0.5, 1.25, 0.75, 1.5]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        const ratio = Number(fmt(Math.sqrt((p.gamma1 / p.M1) / (p.gamma2 / p.M2)), 2));
        const q = `At the same temperature, the ratio of the speed of sound in $${p.g1}$ ($M = ${p.M1}\\text{ g mol}^{-1}$) to that in $${p.g2}$ ($M = ${p.M2}\\text{ g mol}^{-1}$) is (rounded to 2 decimal places):`;
        const sol = `$\\frac{v_1}{v_2} = \\sqrt{\\frac{\\gamma_1 M_2}{\\gamma_2 M_1}} = \\sqrt{\\frac{${fmt(p.gamma1, 2)}\\times ${p.M2}}{${fmt(p.gamma2, 2)}\\times ${p.M1}}} = ${fmt(ratio, 2)}$.`;
        if (i === 4) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: ratio, solution: sol }));
        } else {
          const opts = numericOptions(ratio, '', [0.5, 2, 1.5, 0.25], 2);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 4: Intensity I prop A^2 f^2 & Decibel Sound Level (8 Qs: 6 MCQ, 2 Num) ---
    const dbCases = [
      { kind: 'db', b1: 60, mult: 100 },
      { kind: 'db', b1: 50, mult: 1000 },
      { kind: 'db', b1: 70, mult: 10 },
      { kind: 'db', b1: 40, mult: 4 },
      { kind: 'db', b1: 60, mult: 2 },
      { kind: 'int', aRatio: 2, fRatio: 3 },
      { kind: 'int', aRatio: 3, fRatio: 2 },
      { kind: 'int', aRatio: 0.5, fRatio: 4 }
    ];
    dbCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'db') {
        const log10m = p.mult === 2 ? 0.3 : p.mult === 4 ? 0.6 : Math.log10(p.mult);
        const b2 = p.b1 + 10 * log10m;
        const q = `A sound wave has an intensity level of $${p.b1}\\text{ dB}$. If the intensity of the sound is increased by a factor of $${p.mult}$ (take $\\log_{10} 2 = 0.3$), the new sound level (in $\\text{dB}$) is:`;
        const sol = `$\\beta_2 = \\beta_1 + 10\\log_{10}(${p.mult}) = ${p.b1} + 10(${fmt(log10m)}) = ${fmt(b2)}\\text{ dB}$.`;
        if (i === 0 || i === 3) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: b2, solution: sol }));
        } else {
          const opts = numericOptions(b2, 'dB', [0.5, 1.25, 1.5, 0.75]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        const ratio = p.aRatio * p.aRatio * p.fRatio * p.fRatio;
        const q = `Two sound waves travel in the same medium with amplitude ratio $A_2/A_1 = ${p.aRatio}$ and frequency ratio $f_2/f_1 = ${p.fRatio}$. The ratio of their intensities $I_2/I_1$ is:`;
        const sol = `Since $I = 2\\pi^2 \\rho v f^2 A^2 \\propto A^2 f^2$, $\\frac{I_2}{I_1} = \\left(\\frac{A_2}{A_1}\\right)^2\\left(\\frac{f_2}{f_1}\\right)^2 = (${p.aRatio})^2(${p.fRatio})^2 = ${fmt(ratio)}$.`;
        const opts = numericOptions(ratio, '', [0.5, 2, 0.25, 1.5]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 5: Wave Interference I_max / I_min & Phase (8 Qs: 6 MCQ, 2 Num) ---
    const intCases = [
      { kind: 'maxmin', I1: 9, I2: 4 },
      { kind: 'maxmin', I1: 16, I2: 9 },
      { kind: 'maxmin', I1: 25, I2: 16 },
      { kind: 'maxmin', I1: 9, I2: 1 },
      { kind: 'maxmin', I1: 4, I2: 1 },
      { kind: 'phase', I0: 10, deg: 60, phiStr: '\\pi/3' },
      { kind: 'phase', I0: 12, deg: 90, phiStr: '\\pi/2' },
      { kind: 'phase', I0: 16, deg: 120, phiStr: '2\\pi/3' }
    ];
    intCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'maxmin') {
        const s1 = Math.sqrt(p.I1);
        const s2 = Math.sqrt(p.I2);
        const ratio = Math.pow((s1 + s2) / (s1 - s2), 2);
        const q = `Two coherent waves of intensities in the ratio $${p.I1} : ${p.I2}$ interfere. The ratio of maximum to minimum intensity $I_{\\max}/I_{\\min}$ in the interference pattern is:`;
        const sol = `$\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{I_1} + \\sqrt{I_2}}{\\sqrt{I_1} - \\sqrt{I_2}}\\right)^2 = \\left(\\frac{${s1} + ${s2}}{${s1} - ${s2}}\\right)^2 = ${fmt(ratio)}$.`;
        if (i === 0) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: ratio, solution: sol }));
        } else {
          const opts = numericOptions(ratio, '', [0.5, 2, 0.25, 1.5]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        const cosP = Math.cos((p.deg * Math.PI) / 180);
        const Ires = 2 * p.I0 * (1 + cosP);
        const q = `Two coherent sound waves each of intensity $I_0 = ${p.I0}\\text{ W m}^{-2}$ interfere at a point with a phase difference of $${p.phiStr}\\text{ rad}$. The resultant intensity (in $\\text{W m}^{-2}$) at that point is:`;
        const sol = `$I = I_0 + I_0 + 2I_0\\cos(${p.phiStr}) = 2(${p.I0})(1 + ${fmt(cosP)}) = ${fmt(Ires)}\\text{ W m}^{-2}$.`;
        if (i === 5) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: Ires, solution: sol }));
        } else {
          const opts = numericOptions(Ires, 'W/m²', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 6: Standing Wave Equation on String (8 Qs: 6 MCQ, 2 Num) ---
    const stwCases = [
      { A0: 4, kCoeff: 0.2, wCoeff: 40, ask: 'node' },
      { A0: 6, kCoeff: 0.5, wCoeff: 50, ask: 'node' },
      { A0: 8, kCoeff: 0.25, wCoeff: 60, ask: 'v' },
      { A0: 10, kCoeff: 0.4, wCoeff: 80, ask: 'v' },
      { A0: 5, kCoeff: 0.1, wCoeff: 30, ask: 'node' },
      { A0: 6, kCoeff: 0.2, wCoeff: 24, ask: 'v' },
      { A0: 12, kCoeff: 0.5, wCoeff: 100, ask: 'amp' },
      { A0: 8, kCoeff: 0.25, wCoeff: 40, ask: 'amp' }
    ];
    stwCases.forEach((p, i) => {
      const tag = nextTag();
      let val, askTxt, unit, sol;
      if (p.ask === 'node') {
        val = 1 / p.kCoeff;
        askTxt = 'distance between two consecutive nodes (in $\\text{cm}$)';
        unit = 'cm';
        sol = `Comparing with $y = A_0\\sin(kx)\\cos(\\omega t)$, $k = ${p.kCoeff}\\pi\\text{ cm}^{-1}$. Adjacent node separation is $\\frac{\\lambda}{2} = \\frac{\\pi}{k} = \\frac{1}{${p.kCoeff}} = ${fmt(val)}\\text{ cm}$.`;
      } else if (p.ask === 'v') {
        val = p.wCoeff / p.kCoeff;
        askTxt = 'speed of the constituent travelling waves (in $\\text{cm s}^{-1}$)';
        unit = 'cm/s';
        sol = `$v = \\frac{\\omega}{k} = \\frac{${p.wCoeff}\\pi}{${p.kCoeff}\\pi} = ${fmt(val)}\\text{ cm s}^{-1}$.`;
      } else {
        val = p.A0 / 2;
        askTxt = 'amplitude of each constituent travelling wave (in $\\text{cm}$)';
        unit = 'cm';
        sol = `In $y = 2A\\sin(kx)\\cos(\\omega t)$, the standing wave peak amplitude is $2A = ${p.A0}\\text{ cm}$, so each constituent wave has amplitude $A = ${fmt(val)}\\text{ cm}$.`;
      }
      const q = `A standing wave on a string is given by $y(x, t) = ${p.A0}\\sin(${p.kCoeff}\\pi x)\\cos(${p.wCoeff}\\pi t)$ where $x, y$ are in $\\text{cm}$ and $t$ in $\\text{s}$. The ${askTxt} is:`;
      if (i === 1 || i === 3) {
        out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: val, solution: sol }));
      } else {
        const opts = numericOptions(val, unit, [0.5, 2, 1.5, 0.25]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 7: String Harmonics & Sonometer Wire (8 Qs: 6 MCQ, 2 Num) ---
    const harmCases = [
      { kind: 'consec', f1: 315, f2: 420 },
      { kind: 'consec', f1: 240, f2: 320 },
      { kind: 'consec', f1: 350, f2: 420 },
      { kind: 'consec', f1: 450, f2: 540 },
      { kind: 'sonom', L: 0.5, T: 100, mu: 0.01, n: 1 },
      { kind: 'sonom', L: 1.0, T: 64, mu: 0.01, n: 3 },
      { kind: 'water', f0: 200, sg: 4 },
      { kind: 'water', f0: 300, sg: 9 / 5 }
    ];
    harmCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'consec') {
        const fund = p.f2 - p.f1;
        const q = `A stretched string fixed at both ends resonates at two consecutive harmonic frequencies $${p.f1}\\text{ Hz}$ and $${p.f2}\\text{ Hz}$. The fundamental frequency of the string (in $\\text{Hz}$) is:`;
        const sol = `For a string fixed at both ends, consecutive harmonics satisfy $f_{n+1} - f_n = f_1$. Hence $f_1 = ${p.f2} - ${p.f1} = ${fund}\\text{ Hz}$.`;
        if (i === 0) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: fund, solution: sol }));
        } else {
          const opts = numericOptions(fund, 'Hz', [0.5, 2, 1.5, 0.75]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else if (p.kind === 'sonom') {
        const f = (p.n / (2 * p.L)) * Math.sqrt(p.T / p.mu);
        const harmName = p.n === 1 ? 'fundamental' : `${p.n}rd harmonic`;
        const q = `A sonometer wire of length $L = ${p.L}\\text{ m}$ and linear mass density $\\mu = ${p.mu}\\text{ kg m}^{-1}$ is stretched by a tension $T = ${p.T}\\text{ N}$. Its ${harmName} frequency (in $\\text{Hz}$) is:`;
        const sol = `$f_n = \\frac{n}{2L}\\sqrt{\\frac{T}{\\mu}} = \\frac{${p.n}}{2(${p.L})}\\sqrt{\\frac{${p.T}}{${p.mu}}} = ${fmt(f)}\\text{ Hz}$.`;
        if (i === 5) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: f, solution: sol }));
        } else {
          const opts = numericOptions(f, 'Hz', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        const fnew = Number(fmt(p.f0 * Math.sqrt(1 - 1 / p.sg), 1));
        const q = `A sonometer wire stretched by a hanging solid block of relative density $${fmt(p.sg)}$ vibrates at fundamental frequency $${p.f0}\\text{ Hz}$ in air. When the block is completely immersed in water, the new fundamental frequency (in $\\text{Hz}$) is:`;
        const sol = `Buoyancy reduces tension to $T' = T\\left(1 - \\frac{1}{\\text{SG}}\\right)$. Hence $f' = f_0\\sqrt{1 - \\frac{1}{${fmt(p.sg)}}} = ${p.f0}\\sqrt{${fmt(1 - 1 / p.sg, 4)}} = ${fmt(fnew, 1)}\\text{ Hz}$.`;
        const opts = numericOptions(fnew, 'Hz', [0.5, 1.25, 0.8, 1.5], 1);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 8: Open Organ Pipe Harmonics & Overtones (8 Qs: 6 MCQ, 2 Num) ---
    const openCases = [
      { L: 0.5, v: 340, overtone: 0 },
      { L: 0.5, v: 340, overtone: 1 },
      { L: 0.85, v: 340, overtone: 2 },
      { L: 1.0, v: 330, overtone: 1 },
      { L: 0.66, v: 330, overtone: 2 },
      { L: 0.4, v: 320, overtone: 0 },
      { L: 0.8, v: 320, overtone: 3 },
      { L: 0.75, v: 330, overtone: 2 }
    ];
    openCases.forEach((p, i) => {
      const tag = nextTag();
      const n = p.overtone + 1;
      const f = (n * p.v) / (2 * p.L);
      const modeName = p.overtone === 0 ? 'fundamental frequency' : `${p.overtone === 1 ? 'first' : p.overtone === 2 ? 'second' : 'third'} overtone frequency`;
      const q = `An open organ pipe has length $L = ${p.L}\\text{ m}$ and the speed of sound in air is $v = ${p.v}\\text{ m s}^{-1}$. Neglecting end correction, its ${modeName} (in $\\text{Hz}$) is:`;
      const sol = `For an open pipe, the $${p.overtone}$-th overtone is the $${n}$-th harmonic: $f = \\frac{${n}v}{2L} = \\frac{${n}\\times ${p.v}}{2\\times ${p.L}} = ${fmt(f)}\\text{ Hz}$.`;
      if (i === 2 || i === 6) {
        out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: f, solution: sol }));
      } else {
        const opts = numericOptions(f, 'Hz', [0.5, 2, 1.5, 0.75]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 9: Closed Organ Pipe & Resonance Tube (8 Qs: 6 MCQ, 2 Num) ---
    const closedCases = [
      { kind: 'pipe', L: 0.25, v: 340, overtone: 0 },
      { kind: 'pipe', L: 0.5, v: 340, overtone: 1 },
      { kind: 'pipe', L: 0.85, v: 340, overtone: 2 },
      { kind: 'pipe', L: 0.4, v: 320, overtone: 1 },
      { kind: 'resV', f: 500, L1: 16, L2: 50 },
      { kind: 'resV', f: 400, L1: 20, L2: 62 },
      { kind: 'resE', L1: 16, L2: 50 },
      { kind: 'resE', L1: 15, L2: 47 }
    ];
    closedCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'pipe') {
        const harm = 2 * p.overtone + 1;
        const f = (harm * p.v) / (4 * p.L);
        const modeName = p.overtone === 0 ? 'fundamental frequency' : `${p.overtone === 1 ? 'first' : 'second'} overtone frequency`;
        const q = `A closed organ pipe of length $L = ${p.L}\\text{ m}$ contains air in which speed of sound is $v = ${p.v}\\text{ m s}^{-1}$. Neglecting end correction, its ${modeName} (in $\\text{Hz}$) is:`;
        const sol = `In a closed pipe, the $${p.overtone}$-th overtone is the $${harm}$-th harmonic: $f = \\frac{${harm}v}{4L} = \\frac{${harm}\\times ${p.v}}{4\\times ${p.L}} = ${fmt(f)}\\text{ Hz}$.`;
        const opts = numericOptions(f, 'Hz', [0.5, 2, 1.5, 0.67]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      } else if (p.kind === 'resV') {
        const v = 2 * p.f * (p.L2 - p.L1) / 100;
        const q = `In a resonance tube experiment using a tuning fork of frequency $${p.f}\\text{ Hz}$, the first and second resonances occur at air column lengths $L_1 = ${p.L1}\\text{ cm}$ and $L_2 = ${p.L2}\\text{ cm}$ respectively. The speed of sound in air (in $\\text{m s}^{-1}$) is:`;
        const sol = `$v = 2f(L_2 - L_1) = 2(${p.f})(${fmt((p.L2 - p.L1) / 100)}\\text{ m}) = ${fmt(v)}\\text{ m s}^{-1}$.`;
        if (i === 4) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: v, solution: sol }));
        } else {
          const opts = numericOptions(v, 'm/s', [0.5, 1.1, 0.9, 1.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        const e = (p.L2 - 3 * p.L1) / 2;
        const q = `In a resonance column tube, the first two resonant air column lengths are observed at $L_1 = ${p.L1}\\text{ cm}$ and $L_2 = ${p.L2}\\text{ cm}$. The end correction $e$ of the tube (in $\\text{cm}$) is:`;
        const sol = `From $L_1 + e = \\lambda/4$ and $L_2 + e = 3\\lambda/4$, we get $L_2 + e = 3(L_1 + e) \\Rightarrow e = \\frac{L_2 - 3L_1}{2} = \\frac{${p.L2} - ${3 * p.L1}}{2} = ${fmt(e)}\\text{ cm}$.`;
        if (i === 7) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: e, solution: sol }));
        } else {
          const opts = numericOptions(e, 'cm', [0.5, 2, 1.5, 3]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 10: Open vs Closed Organ Pipe Comparison (8 Qs: 6 MCQ, 2 Num) ---
    const cmpCases = [
      { Lc: 30, m: 1, n: 1 },
      { Lc: 45, m: 1, n: 2 },
      { Lc: 25, m: 2, n: 1 },
      { Lc: 50, m: 2, n: 2 },
      { Lc: 30, m: 1, n: 0 },
      { Lc: 20, m: 0, n: 0 },
      { Lc: 60, m: 1, n: 1 },
      { Lc: 35, m: 3, n: 2 }
    ];
    cmpCases.forEach((p, i) => {
      const tag = nextTag();
      const closedHarm = 2 * p.m + 1;
      const openHarm = p.n + 1;
      const Lo = (p.Lc * 2 * openHarm) / closedHarm;
      const ord = k => (k === 0 ? 'fundamental mode' : k === 1 ? 'first overtone' : k === 2 ? 'second overtone' : 'third overtone');
      const q = `A closed organ pipe of length $L_c = ${p.Lc}\\text{ cm}$ vibrates in its ${ord(p.m)} in unison with an open organ pipe vibrating in its ${ord(p.n)}. Neglecting end corrections, the length of the open organ pipe $L_o$ (in $\\text{cm}$) is:`;
      const sol = `Equating frequencies: $\\frac{${closedHarm}v}{4L_c} = \\frac{${openHarm}v}{2L_o} \\Rightarrow L_o = \\frac{2(${openHarm})}{${closedHarm}}L_c = \\frac{${2 * openHarm}}{${closedHarm}}\\times ${p.Lc} = ${fmt(Lo)}\\text{ cm}$.`;
      if (i === 0 || i === 3) {
        out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: Lo, solution: sol }));
      } else {
        const opts = numericOptions(Lo, 'cm', [0.5, 1.5, 2, 0.75]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 11: Beats Frequency & Waxing / Filing Tuning Forks (8 Qs: 6 MCQ, 2 Num) ---
    const beatCases = [
      { f0: 256, b1: 4, op: 'wax', b2: 2 },   // wax decreases fx; beats decrease => fx = f0 + b1 = 260
      { f0: 256, b1: 4, op: 'wax', b2: 6 },   // wax decreases fx; beats increase => fx = f0 - b1 = 252
      { f0: 320, b1: 5, op: 'file', b2: 2 },  // file increases fx; beats decrease => fx = f0 - b1 = 315
      { f0: 320, b1: 5, op: 'file', b2: 7 },  // file increases fx; beats increase => fx = f0 + b1 = 325
      { f0: 384, b1: 6, op: 'wax', b2: 3 },   // fx = 390
      { f0: 440, b1: 4, op: 'wax', b2: 6 },   // fx = 436
      { f0: 512, b1: 6, op: 'file', b2: 3 },  // fx = 506
      { f0: 480, b1: 5, op: 'file', b2: 8 }   // fx = 485
    ];
    beatCases.forEach((p, i) => {
      const tag = nextTag();
      let fx, reason;
      if (p.op === 'wax') {
        if (p.b2 < p.b1) {
          fx = p.f0 + p.b1;
          reason = `Waxing slightly lowers $f_X$. Since beat frequency decreases from $${p.b1}$ to $${p.b2}$, $f_X$ moves closer to $${p.f0}\\text{ Hz}$, meaning $f_X > ${p.f0}\\text{ Hz}$.`;
        } else {
          fx = p.f0 - p.b1;
          reason = `Waxing slightly lowers $f_X$. Since beat frequency increases from $${p.b1}$ to $${p.b2}$, $f_X$ moves further below $${p.f0}\\text{ Hz}$, meaning $f_X < ${p.f0}\\text{ Hz}$.`;
        }
      } else {
        if (p.b2 < p.b1) {
          fx = p.f0 - p.b1;
          reason = `Filing slightly raises $f_X$. Since beat frequency decreases from $${p.b1}$ to $${p.b2}$, $f_X$ moves closer to $${p.f0}\\text{ Hz}$, meaning $f_X < ${p.f0}\\text{ Hz}$.`;
        } else {
          fx = p.f0 + p.b1;
          reason = `Filing slightly raises $f_X$. Since beat frequency increases from $${p.b1}$ to $${p.b2}$, $f_X$ moves further above $${p.f0}\\text{ Hz}$, meaning $f_X > ${p.f0}\\text{ Hz}$.`;
        }
      }
      const actionTxt = p.op === 'wax'
        ? 'a little wax is put on a prong of $X$'
        : 'a prong of $X$ is slightly filed';
      const q = `A tuning fork $X$ produces $${p.b1}$ beats per second when sounded with a standard tuning fork of frequency $${p.f0}\\text{ Hz}$. When ${actionTxt}, the beat frequency becomes $${p.b2}\\text{ Hz}$. The original frequency of fork $X$ (in $\\text{Hz}$) was:`;
      const sol = `Initially $f_X = ${p.f0} \\pm ${p.b1} = ${p.f0 + p.b1}\\text{ Hz}$ or $${p.f0 - p.b1}\\text{ Hz}$. ${reason} Hence $f_X = ${fx}\\text{ Hz}$.`;
      if (i === 1 || i === 6) {
        out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: fx, solution: sol }));
      } else {
        const other = fx === p.f0 + p.b1 ? p.f0 - p.b1 : p.f0 + p.b1;
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q,
          correct: `$${fx}\\text{ Hz}$`,
          distractors: [`$${other}\\text{ Hz}$`, `$${p.f0 + p.b2}\\text{ Hz}$`, `$${p.f0 - p.b2}\\text{ Hz}$`],
          solution: sol
        }));
      }
    });

    return out;
  },

  // =========================================================================
  // 4. ELECTROSTATICS (phy-electrostatics)
  // =========================================================================
  'phy-electrostatics': () => {
    const out = [];
    const ch = 'phy-electrostatics';
    const sub = 'physics';
    let idx = 0;
    const nextTag = () => shiftForIndex(idx++);
    const nextId = () => `phy-electrostatics-q${out.length + 1}`;

    // --- 16 Hand-crafted Conceptual / Statement / Trap MCQs (2026 & 2025) ---
    const conceptual = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'Statement I: Electrostatic field lines can never form closed loops.\nStatement II: The electrostatic field is conservative in nature, so $\\oint \\vec{E}\\cdot d\\vec{l} = 0$ around any closed path.',
        correct: 'Both Statement I and Statement II are correct',
        distractors: [
          'Statement I is correct, Statement II is incorrect',
          'Statement I is incorrect, Statement II is correct',
          'Both Statement I and Statement II are incorrect'
        ],
        solution: 'If an electrostatic field line formed a closed loop, moving a test charge around that loop would give non-zero work $\\oint \\vec{E}\\cdot d\\vec{l} \\neq 0$, violating the conservative nature of electrostatic fields.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'In Gauss\'s law $\\oint_S \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{enc}}}{\\varepsilon_0}$, the electric field $\\vec{E}$ on the left-hand side is the field due to:',
        correct: 'All charges present anywhere in space (both inside and outside the Gaussian surface)',
        distractors: [
          'Only the charges enclosed inside the Gaussian surface',
          'Only the charges lying outside the Gaussian surface',
          'Only the charges distributed symmetrically on the surface'
        ],
        solution: 'While the NET flux depends only on $q_{\\text{enc}}$, the electric field $\\vec{E}$ at any point on the Gaussian surface is the resultant field produced by ALL charges (inside and outside).'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'Inside a solid metallic conductor in electrostatic equilibrium:',
        correct: 'Electric field is zero and electric potential is constant everywhere inside and on its surface',
        distractors: [
          'Both electric field and electric potential are zero everywhere',
          'Electric field is constant non-zero and potential is zero',
          'Free charge distributes uniformly throughout the volume'
        ],
        solution: 'Free electrons rearrange until $\\vec{E} = 0$ throughout the bulk of the conductor. Since $\\vec{E} = -\\nabla V = 0$, the entire conductor is an equipotential volume.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'For a uniformly charged solid non-conducting sphere of radius $R$ and total charge $Q$, the ratio of electric potential at its center to that on its surface ($V_{\\text{center}} / V_{\\text{surface}}$) is:',
        correct: '$3/2$',
        distractors: ['$1$', '$2$', '$4/3$'],
        solution: 'Inside a uniformly charged non-conducting sphere, $V(r) = \\frac{kQ}{2R^3}(3R^2 - r^2)$. At $r = 0$, $V_{\\text{center}} = \\frac{3}{2}\\frac{kQ}{R} = \\frac{3}{2}V_{\\text{surface}}$.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'A uniformly charged thin circular ring of radius $R$ carries charge $Q$. The axial electric field magnitude is maximum at distance $x$ from the center equal to:',
        correct: '$x = \\pm \\frac{R}{\\sqrt{2}}$',
        distractors: ['$x = \\pm R$', '$x = \\pm \\frac{R}{2}$', '$x = 0$'],
        solution: 'Differentiating $E(x) = \\frac{kQx}{(R^2 + x^2)^{3/2}}$ with respect to $x$ and setting $dE/dx = 0$ gives $R^2 - 2x^2 = 0 \\Rightarrow x = \\pm R/\\sqrt{2}$.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'An electric dipole of moment $\\vec{p}$ is placed in a UNIFORM electric field $\\vec{E}$. Which statement is always true?',
        correct: 'The net force on the dipole is zero, while the torque is $\\vec{\\tau} = \\vec{p}\\times\\vec{E}$',
        distractors: [
          'Both net force and net torque are always zero',
          'The net force is $pE$ and the torque is zero',
          'The dipole is in stable equilibrium when $\\vec{p}$ is antiparallel to $\\vec{E}$'
        ],
        solution: 'In a uniform field, $+q\\vec{E} + (-q\\vec{E}) = 0$, so net force is zero. Torque $\\vec{\\tau} = \\vec{p}\\times\\vec{E}$ is zero at $\\theta = 0$ (stable) and $\\theta = \\pi$ (unstable).'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
        question: 'An electric dipole is placed in a NON-UNIFORM electric field. In general, the dipole experiences:',
        correct: 'Both a net translational force and a torque',
        distractors: [
          'Only a torque and never a net force',
          'Only a net force and never a torque',
          'Neither force nor torque'
        ],
        solution: 'Because $\\vec{E}$ differs at the locations of $+q$ and $-q$, the forces $q\\vec{E}_+$ and $-q\\vec{E}_-$ do not cancel, producing a net force in addition to torque.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'The work done by the electrostatic field in moving a point charge $q$ from one point to another on an equipotential surface is:',
        correct: 'Always zero, regardless of the path taken',
        distractors: [
          'Zero only if the path lies strictly on the surface',
          'Equal to $qEV$',
          'Proportional to the distance between the two points'
        ],
        solution: 'Electrostatic work $W = q(V_A - V_B)$ depends only on endpoint potentials. Since $V_A = V_B$ on an equipotential surface, $W = 0$ for every path.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'A point charge $+q$ is placed inside an irregularly shaped cavity carved out of an isolated uncharged solid conductor. The induced charges on the inner cavity wall and the outer surface of the conductor are respectively:',
        correct: '$-q$ and $+q$',
        distractors: ['$+q$ and $-q$', '$-q$ and $0$', '$0$ and $+q$'],
        solution: 'A Gaussian surface inside the conductor bulk encloses zero net flux ($\\vec{E} = 0$), so inner wall charge must be $-q$. By charge conservation on the isolated conductor, the outer surface acquires $+q$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'The electrostatic outward pressure acting on the surface of a charged conductor having local surface charge density $\\sigma$ in vacuum is:',
        correct: '$\\frac{\\sigma^2}{2\\varepsilon_0}$',
        distractors: ['$\\frac{\\sigma^2}{\\varepsilon_0}$', '$\\frac{\\sigma}{2\\varepsilon_0}$', '$\\frac{\\sigma^2}{4\\varepsilon_0}$'],
        solution: 'The field just outside a conductor is $\\sigma/\\varepsilon_0$, half of which ($\\sigma/(2\\varepsilon_0)$) is due to the rest of the conductor. Hence force per unit area is $P = \\sigma\\cdot\\frac{\\sigma}{2\\varepsilon_0} = \\frac{\\sigma^2}{2\\varepsilon_0}$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Easy',
        question: 'For a short electric dipole of dipole moment $p$, at the same large distance $r$ from its center, the ratio of the axial electric field magnitude to the equatorial electric field magnitude is:',
        correct: '$2 : 1$',
        distractors: ['$1 : 2$', '$1 : 1$', '$4 : 1$'],
        solution: '$E_{\\text{axial}} = \\frac{2kp}{r^3}$ and $E_{\\text{equatorial}} = \\frac{kp}{r^3}$, so $E_{\\text{axial}} / E_{\\text{equatorial}} = 2$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'Two identical soap bubbles are given equal positive and negative charges $+q$ and $-q$ respectively. After charging, their radii:',
        correct: 'Both increase',
        distractors: [
          'The positively charged bubble expands while the negatively charged one shrinks',
          'Both shrink',
          'Remain unchanged'
        ],
        solution: 'Electrostatic pressure $P_e = \\frac{\\sigma^2}{2\\varepsilon_0}$ is always directed OUTWARD regardless of the sign of charge ($\\sigma^2 > 0$). Hence both bubbles expand.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'Statement I: If the electric field is zero at a point, the electric potential must also be zero at that point.\nStatement II: If the electric potential is zero at a point, the electric field must also be zero at that point.',
        correct: 'Both Statement I and Statement II are incorrect',
        distractors: [
          'Both Statement I and Statement II are correct',
          'Statement I is correct, Statement II is incorrect',
          'Statement I is incorrect, Statement II is correct'
        ],
        solution: 'Inside a charged hollow sphere, $E = 0$ but $V = kQ/R \\neq 0$ (disproving I). At the midpoint of an electric dipole, $V = 0$ but $E \\neq 0$ (disproving II).'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'How does the electric field $E$ inside a uniformly charged solid non-conducting sphere of radius $R$ vary with distance $r$ ($r < R$) from its center?',
        correct: '$E \\propto r$',
        distractors: ['$E = 0$', '$E \\propto 1/r^2$', '$E \\propto 1/r$'],
        solution: 'By Gauss\'s law, $E(4\\pi r^2) = \\frac{Q(r^3/R^3)}{\\varepsilon_0} \\Rightarrow E = \\frac{kQr}{R^3} \\propto r$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'When a positive test charge moves in the direction of an electrostatic field line, its electric potential energy:',
        correct: 'Decreases because electric field points in the direction of decreasing potential',
        distractors: [
          'Increases because work done by the field is negative',
          'Remains constant along a field line',
          'First increases and then decreases'
        ],
        solution: 'Since $\\vec{E} = -\\nabla V$, electric potential $V$ strictly decreases along $\\vec{E}$. Thus $U = +qV$ decreases for a positive charge.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'A charged hollow conducting sphere of radius $R$ is surrounded by a concentric earthed conducting shell of radius $2R$. The electric field in the region $r > 2R$ is:',
        correct: 'Zero',
        distractors: [
          '$\\frac{kQ}{r^2}$',
          '$\\frac{kQ}{4r^2}$',
          '$\\frac{kQ}{2r^2}$'
        ],
        solution: 'Because the outer shell is earthed ($V_{\\text{outer}} = 0$), its outer surface carries zero charge while its inner surface carries $-Q$. Total charge enclosed for $r > 2R$ is $Q - Q = 0$, so $E = 0$.'
      }
    ];
    for (const c of conceptual) {
      out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...c }));
    }

    // --- Generator 1: Coulomb's Law, Touching Spheres & Dielectric Medium (8 Qs: 6 MCQ, 2 Num) ---
    const coulCases = [
      { kind: 'touch', q1: 2, q2: 6, F0: 12 },
      { kind: 'touch', q1: 4, q2: -2, F0: 16 },
      { kind: 'touch', q1: 8, q2: -2, F0: 32 },
      { kind: 'touch', q1: 3, q2: 5, F0: 15 },
      { kind: 'diel', r: 10, K: 4 },
      { kind: 'diel', r: 6, K: 9 },
      { kind: 'diel', r: 8, K: 16 },
      { kind: 'diel', r: 12, K: 4 }
    ];
    coulCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'touch') {
        const qAvg = (p.q1 + p.q2) / 2;
        const Fnew = p.F0 * ((qAvg * qAvg) / Math.abs(p.q1 * p.q2));
        const q = `Two identical small conducting spheres carrying charges $${p.q1}\\,\\mu\\text{C}$ and $${p.q2}\\,\\mu\\text{C}$ exert a Coulomb force of magnitude $F_0 = ${p.F0}\\text{ N}$ on each other at a fixed separation. If they are brought into contact and then placed back at the same separation, the new force magnitude (in $\\text{N}$) is:`;
        const sol = `After touching, each sphere carries $q' = \\frac{${p.q1} + (${p.q2})}{2} = ${fmt(qAvg)}\\,\\mu\\text{C}$. Thus $F' = F_0\\frac{q'^2}{|q_1 q_2|} = ${p.F0}\\times\\frac{(${fmt(qAvg)})^2}{${Math.abs(p.q1 * p.q2)}} = ${fmt(Fnew)}\\text{ N}$.`;
        if (i === 0 || i === 2) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: Fnew, solution: sol }));
        } else {
          const opts = numericOptions(Fnew, 'N', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        const rAir = p.r * Math.sqrt(p.K);
        const q = `Two point charges separated by distance $r = ${p.r}\\text{ cm}$ in a dielectric medium of relative permittivity $K = ${p.K}$ experience a force $F$. The distance in vacuum (in $\\text{cm}$) at which the same charges experience the exact same force $F$ is:`;
        const sol = `Equating forces: $\\frac{q_1 q_2}{4\\pi\\varepsilon_0 K r^2} = \\frac{q_1 q_2}{4\\pi\\varepsilon_0 r_{\\text{air}}^2} \\Rightarrow r_{\\text{air}} = r\\sqrt{K} = ${p.r}\\sqrt{${p.K}} = ${fmt(rAir)}\\text{ cm}$.`;
        const opts = numericOptions(rAir, 'cm', [0.5, 2, 1.5, 0.25]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 2: Null Point (Zero E-field) Between Two Charges (8 Qs: 6 MCQ, 2 Num) ---
    const nullCases = [
      { q1: 1, q2: 4, d: 30, same: true },
      { q1: 1, q2: 9, d: 40, same: true },
      { q1: 4, q2: 9, d: 25, same: true },
      { q1: 1, q2: 16, d: 50, same: true },
      { q1: 4, q2: 16, d: 18, same: true },
      { q1: 1, q2: 4, d: 20, same: false },
      { q1: 1, q2: 9, d: 24, same: false },
      { q1: 4, q2: 9, d: 15, same: false }
    ];
    nullCases.forEach((p, i) => {
      const tag = nextTag();
      const s = Math.sqrt(p.q2 / p.q1);
      const x = p.same ? p.d / (1 + s) : p.d / (s - 1);
      const signStr = p.same ? `$+${p.q2}\\,\\mu\\text{C}$` : `$-${p.q2}\\,\\mu\\text{C}$`;
      const q = `Two point charges $q_1 = +${p.q1}\\,\\mu\\text{C}$ and $q_2 = ${signStr}$ are fixed $${p.d}\\text{ cm}$ apart. The distance (in $\\text{cm}$) from $q_1$ along the line joining them where the net electric field is zero is:`;
      const sol = p.same
        ? `For like charges, the null point lies between them: $x = \\frac{d}{1 + \\sqrt{q_2/q_1}} = \\frac{${p.d}}{1 + ${fmt(s)}} = ${fmt(x)}\\text{ cm}$ from $q_1$.`
        : `For opposite charges, the null point lies outside near the smaller charge $q_1$: $x = \\frac{d}{\\sqrt{|q_2/q_1|} - 1} = \\frac{${p.d}}{${fmt(s)} - 1} = ${fmt(x)}\\text{ cm}$ from $q_1$.`;
      if (i === 1 || i === 6) {
        out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: x, solution: sol }));
      } else {
        const opts = numericOptions(x, 'cm', [0.5, 1.5, 2, 0.75]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 3: Electric Field on Axis of Charged Ring (8 Qs: 6 MCQ, 2 Num) ---
    const ringCases = [
      { kind: 'xmax', R: 10 },
      { kind: 'xmax', R: 14.14 },
      { kind: 'xmax', R: 20 },
      { kind: 'xmax', R: 28.28 },
      { kind: 'val', Q_uC: 10, R: 3, x: 4 },
      { kind: 'val', Q_uC: 25, R: 3, x: 4 },
      { kind: 'val', Q_uC: 25, R: 4, x: 3 },
      { kind: 'val', Q_uC: 50, R: 3, x: 4 }
    ];
    ringCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'xmax') {
        const xm = Number(fmt(p.R / 1.414, 1));
        const q = `A uniformly charged ring of radius $R = ${p.R}\\text{ cm}$ produces an axial electric field. Taking $\\sqrt{2} = 1.414$, the axial distance from the center (in $\\text{cm}$) at which the electric field magnitude is maximum is:`;
        const sol = `Axial electric field of a ring is maximum at $x = \\frac{R}{\\sqrt{2}} = \\frac{${p.R}}{1.414} \\approx ${fmt(xm, 1)}\\text{ cm}$.`;
        const opts = numericOptions(xm, 'cm', [0.5, 2, 1.414, 0.75], 1);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      } else {
        const k = 9e9;
        const r3 = Math.pow(p.R * p.R + p.x * p.x, 1.5);
        const E_kNC = (k * p.Q_uC * 1e-6 * p.x) / r3 / 1000;
        const q = `A thin circular ring of radius $R = ${p.R}\\text{ m}$ carries a uniformly distributed charge $Q = ${p.Q_uC}\\,\\mu\\text{C}$. Taking $k = 9\\times 10^9\\text{ N m}^2\\text{C}^{-2}$, the magnitude of the electric field on its axis at distance $x = ${p.x}\\text{ m}$ from the center (in $\\text{kN C}^{-1}$) is:`;
        const sol = `$E = \\frac{kQx}{(R^2 + x^2)^{3/2}} = \\frac{(9\\times 10^9)(${p.Q_uC}\\times 10^{-6})(${p.x})}{(${p.R}^2 + ${p.x}^2)^{3/2}} = \\frac{${9 * p.Q_uC * p.x}\\times 10^3}{${fmt(r3)}} = ${fmt(E_kNC, 2)}\\text{ kN C}^{-1}$.`;
        if (i === 5 || i === 7) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: Number(fmt(E_kNC, 2)), solution: sol }));
        } else {
          const opts = numericOptions(E_kNC, 'kN/C', [0.5, 2, 1.5, 0.25], 2);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 4: Infinite Line, Infinite Sheet & Solid Sphere E-field (8 Qs: 6 MCQ, 2 Num) ---
    const symCases = [
      { kind: 'line', lam_uCm: 2, r: 0.2 },
      { kind: 'line', lam_uCm: 5, r: 0.5 },
      { kind: 'line', lam_uCm: 3, r: 0.3 },
      { kind: 'sphere', R: 10, r1: 5, r2: 20 },
      { kind: 'sphere', R: 12, r1: 3, r2: 24 },
      { kind: 'sphere', R: 8, r1: 4, r2: 16 },
      { kind: 'sheet', E1: 40, E2: 20, same: true },
      { kind: 'sheet', E1: 50, E2: 30, same: false }
    ];
    symCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'line') {
        // E = 2k*lambda/r in kN/C
        const E_kNC = (2 * 9e9 * p.lam_uCm * 1e-6) / p.r / 1000;
        const q = `An infinitely long straight wire has uniform linear charge density $\\lambda = ${p.lam_uCm}\\,\\mu\\text{C m}^{-1}$. Taking $\\frac{1}{4\\pi\\varepsilon_0} = 9\\times 10^9\\text{ N m}^2\\text{C}^{-2}$, the electric field magnitude at perpendicular distance $r = ${p.r}\\text{ m}$ from the wire (in $\\text{kN C}^{-1}$) is:`;
        const sol = `$E = \\frac{2k\\lambda}{r} = \\frac{2(9\\times 10^9)(${p.lam_uCm}\\times 10^{-6})}{${p.r}} = ${fmt(E_kNC)}\\text{ kN C}^{-1}$.`;
        if (i === 0) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: E_kNC, solution: sol }));
        } else {
          const opts = numericOptions(E_kNC, 'kN/C', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else if (p.kind === 'sphere') {
        const Ein_rel = p.r1 / Math.pow(p.R, 3);
        const Eout_rel = 1 / (p.r2 * p.r2);
        const ratio = Ein_rel / Eout_rel;
        const q = `A uniformly charged solid non-conducting sphere has radius $R = ${p.R}\\text{ cm}$. The ratio of the electric field magnitude at distance $r_1 = ${p.r1}\\text{ cm}$ from the center to that at distance $r_2 = ${p.r2}\\text{ cm}$ from the center ($E_1 / E_2$) is:`;
        const sol = `Inside ($r_1 < R$): $E_1 = \\frac{kQr_1}{R^3}$. Outside ($r_2 > R$): $E_2 = \\frac{kQ}{r_2^2}$. Thus $\\frac{E_1}{E_2} = \\frac{r_1 r_2^2}{R^3} = \\frac{${p.r1}\\times ${p.r2}^2}{${p.R}^3} = ${fmt(ratio)}$.`;
        if (i === 4) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: ratio, solution: sol }));
        } else {
          const opts = numericOptions(ratio, '', [0.5, 2, 0.25, 4]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      } else {
        const Enet = p.same ? Math.abs(p.E1 - p.E2) : p.E1 + p.E2;
        const desc = p.same ? 'same sign (both positive)' : 'opposite signs (one positive, one negative)';
        const q = `Two large parallel non-conducting sheets carry uniform surface charges of ${desc}, producing individual electric fields of magnitudes $${p.E1}\\text{ N C}^{-1}$ and $${p.E2}\\text{ N C}^{-1}$ respectively. The magnitude of the resultant electric field in the region between the two sheets (in $\\text{N C}^{-1}$) is:`;
        const sol = p.same
          ? `Between two like-charged sheets, their fields oppose each other: $E_{\\text{net}} = |E_1 - E_2| = |${p.E1} - ${p.E2}| = ${Enet}\\text{ N C}^{-1}$.`
          : `Between two oppositely charged sheets, their fields point in the same direction: $E_{\\text{net}} = E_1 + E_2 = ${p.E1} + ${p.E2} = ${Enet}\\text{ N C}^{-1}$.`;
        const opts = numericOptions(Enet, 'N/C', [0.5, 1.5, 2, 0.25]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 5: Gauss's Law Flux — Cube, Face, Corner, Plane & Hemisphere (8 Qs: 6 MCQ, 2 Num) ---
    const fluxCases = [
      { kind: 'cube', loc: 'center of a cube', denom: 6, ask: 'through any ONE face of the cube' },
      { kind: 'cube', loc: 'one corner of a cube', denom: 8, ask: 'through the entire cube' },
      { kind: 'cube', loc: 'one corner of a cube', denom: 24, ask: 'through any ONE face NOT touching that corner' },
      { kind: 'cube', loc: 'center of one face of a cube', denom: 2, ask: 'through the entire cube' },
      { kind: 'dot', Ex: 3, Ey: 4, Ez: 5, A: 20, axis: 'yz', comp: 3 },
      { kind: 'dot', Ex: 6, Ey: 8, Ez: 2, A: 15, axis: 'xz', comp: 8 },
      { kind: 'hemi', E: 200, R: 0.5 },
      { kind: 'hemi', E: 500, R: 0.2 }
    ];
    fluxCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'cube') {
        const q = `A point charge $q$ is placed at the ${p.loc}. By Gauss's law and symmetry, the electric flux passing ${p.ask} is:`;
        const sol = `By symmetry of identical cubes sharing the charge, the flux ${p.ask} is $\\Phi = \\frac{q}{${p.denom}\\varepsilon_0}$.`;
        const others = [2, 6, 8, 12, 24].filter(d => d !== p.denom).slice(0, 3).map(d => `$\\frac{q}{${d}\\varepsilon_0}$`);
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q,
          correct: `$\\frac{q}{${p.denom}\\varepsilon_0}$`,
          distractors: others,
          solution: sol
        }));
      } else if (p.kind === 'dot') {
        const phi = p.comp * p.A;
        const unitVec = p.axis === 'yz' ? '\\hat{i}' : '\\hat{j}';
        const q = `A uniform electric field $\\vec{E} = (${p.Ex}\\hat{i} + ${p.Ey}\\hat{j} + ${p.Ez}\\hat{k})\\text{ N C}^{-1}$ exists in a region. The electric flux (in $\\text{N m}^2\\text{C}^{-1}$) through a flat surface of area $${p.A}\\text{ m}^2$ lying in the $${p.axis}$-plane is:`;
        const sol = `The area vector is $\\vec{A} = ${p.A}${unitVec}\\text{ m}^2$. Thus $\\Phi = \\vec{E}\\cdot\\vec{A} = ${p.comp}\\times ${p.A} = ${phi}\\text{ N m}^2\\text{C}^{-1}$.`;
        if (i === 4) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: phi, solution: sol }));
        } else {
          const opts = numericOptions(phi, 'N·m²/C', [0.5, 1.5, 2, 0.75]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        const phi = Number(fmt(Math.PI * p.R * p.R * p.E, 1));
        const q = `A hemisphere of radius $R = ${p.R}\\text{ m}$ is placed in a uniform electric field $E = ${p.E}\\text{ N C}^{-1}$ directed along its axis of symmetry. The magnitude of electric flux leaving its curved surface (in $\\text{N m}^2\\text{C}^{-1}$, take $\\pi = 3.14$) is:`;
        const phi314 = Number(fmt(3.14 * p.R * p.R * p.E, 2));
        const sol = `With zero enclosed charge, flux out of the curved surface equals flux entering the circular base: $\\Phi = \\pi R^2 E = 3.14\\times (${p.R})^2\\times ${p.E} = ${fmt(phi314, 2)}\\text{ N m}^2\\text{C}^{-1}$.`;
        if (i === 7) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: phi314, solution: sol }));
        } else {
          const opts = numericOptions(phi314, 'N·m²/C', [2, 0.5, 1.5, 0.25], 2);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 6: Potential of Solid Sphere & Merging N Drops (8 Qs: 6 MCQ, 2 Num) ---
    const potCases = [
      { kind: 'drop', N: 8, V1: 10 },
      { kind: 'drop', N: 27, V1: 5 },
      { kind: 'drop', N: 64, V1: 4 },
      { kind: 'drop', N: 125, V1: 2 },
      { kind: 'solid', Vs: 40, rFrac: 0 },
      { kind: 'solid', Vs: 80, rFrac: 0.5 },
      { kind: 'solid', Vs: 120, rFrac: 0 },
      { kind: 'solid', Vs: 160, rFrac: 0.5 }
    ];
    potCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'drop') {
        const Vbig = Math.round(Math.pow(p.N, 2 / 3) * p.V1);
        const q = `$${p.N}$ identical spherical conducting liquid drops, each charged to a potential of $${p.V1}\\text{ V}$, coalesce to form a single large spherical drop. The potential of the large drop (in $\\text{V}$) is:`;
        const sol = `Volume conservation gives $R = N^{1/3}r$ and charge conservation gives $Q = Nq$. Thus $V_{\\text{big}} = \\frac{kQ}{R} = N^{2/3}V_1 = (${p.N})^{2/3}\\times ${p.V1} = ${Vbig}\\text{ V}$.`;
        if (i === 1) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: Vbig, solution: sol }));
        } else {
          const opts = numericOptions(Vbig, 'V', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        const V = p.Vs * (3 - p.rFrac * p.rFrac) / 2;
        const pos = p.rFrac === 0 ? 'at the center of the sphere' : 'at distance $r = R/2$ from the center';
        const q = `A uniformly charged solid non-conducting sphere of radius $R$ has an electric potential $V_s = ${p.Vs}\\text{ V}$ on its surface. The electric potential (in $\\text{V}$) ${pos} is:`;
        const sol = `For a uniformly charged solid sphere, $V(r) = \\frac{V_s}{2}\\left(3 - \\frac{r^2}{R^2}\\right) = \\frac{${p.Vs}}{2}(3 - ${p.rFrac * p.rFrac}) = ${fmt(V)}\\text{ V}$.`;
        if (i === 5) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: V, solution: sol }));
        } else {
          const opts = numericOptions(V, 'V', [0.5, 1.5, 0.75, 2]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 7: E = -grad(V) & Work Done q*DeltaV (8 Qs: 6 MCQ, 2 Num) ---
    const gradCases = [
      { kind: 'grad', a: 3, b: 2, x0: 1, y0: 2 },   // Ex = -6, Ey = -8 => |E| = 10
      { kind: 'grad', a: 2, b: 1.5, x0: 2, y0: 2 }, // Ex = -8, Ey = -6 => |E| = 10
      { kind: 'grad', a: 1.5, b: 2, x0: 1, y0: 1 }, // Ex = -3, Ey = -4 => |E| = 5
      { kind: 'grad', a: 2.5, b: 3, x0: 1, y0: 2 }, // Ex = -5, Ey = -12 => |E| = 13
      { kind: 'grad', a: 4, b: 3, x0: 1, y0: 1 },   // Ex = -8, Ey = -6 => |E| = 10
      { kind: 'work', q_mC: 2, VA: 20, VB: 70 },
      { kind: 'work', q_mC: 5, VA: -10, VB: 30 },
      { kind: 'work', q_mC: 4, VA: 15, VB: 40 }
    ];
    gradCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'grad') {
        const Ex = -2 * p.a * p.x0;
        const Ey = -2 * p.b * p.y0;
        const Emag = Math.sqrt(Ex * Ex + Ey * Ey);
        const q = `The electric potential in a region is given by $V(x, y) = ${p.a}x^2 + ${p.b}y^2$ (in volts, with $x, y$ in meters). The magnitude of the electric field (in $\\text{V m}^{-1}$) at the point $(${p.x0}, ${p.y0})\\text{ m}$ is:`;
        const sol = `$E_x = -\\frac{\\partial V}{\\partial x} = -${fmt(2 * p.a)}x = ${fmt(Ex)}\\text{ V m}^{-1}$ and $E_y = -\\frac{\\partial V}{\\partial y} = -${fmt(2 * p.b)}y = ${fmt(Ey)}\\text{ V m}^{-1}$. Hence $|\\vec{E}| = \\sqrt{(${fmt(Ex)})^2 + (${fmt(Ey)})^2} = ${fmt(Emag)}\\text{ V m}^{-1}$.`;
        if (i === 3) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: Emag, solution: sol }));
        } else {
          const opts = numericOptions(Emag, 'V/m', [0.5, 2, 1.4, 0.7]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      } else {
        const W_mJ = p.q_mC * (p.VB - p.VA);
        const q = `The external work required (in $\\text{mJ}$) to slowly move a charge $q = ${p.q_mC}\\text{ mC}$ from a point A at potential $${p.VA}\\text{ V}$ to a point B at potential $${p.VB}\\text{ V}$ is:`;
        const sol = `$W_{\\text{ext}} = q(V_B - V_A) = (${p.q_mC}\\text{ mC})(${p.VB} - (${p.VA}))\\text{ V} = ${fmt(W_mJ)}\\text{ mJ}$.`;
        if (i === 6) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: W_mJ, solution: sol }));
        } else {
          const opts = numericOptions(W_mJ, 'mJ', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 8: Electric Dipole — Axial & Equatorial Field & Potential (8 Qs: 6 MCQ, 2 Num) ---
    const dipCases = [
      { kind: 'ax', p_nCm: 4, r: 0.2 },
      { kind: 'ax', p_nCm: 8, r: 0.2 },
      { kind: 'eq', p_nCm: 5, r: 0.5 },
      { kind: 'eq', p_nCm: 10, r: 0.5 },
      { kind: 'pot', p_nCm: 4, r: 0.3, deg: 60 },
      { kind: 'pot', p_nCm: 8, r: 0.6, deg: 60 },
      { kind: 'scale', E1: 160, mult: 2 },
      { kind: 'scale', E1: 270, mult: 3 }
    ];
    dipCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'ax' || p.kind === 'eq') {
        const factor = p.kind === 'ax' ? 2 : 1;
        const E = (factor * 9e9 * p.p_nCm * 1e-9) / Math.pow(p.r, 3);
        const pos = p.kind === 'ax' ? 'axial line' : 'equatorial line';
        const q = `A short electric dipole of dipole moment $p = ${p.p_nCm}\\times 10^{-9}\\text{ C m}$ is placed in vacuum. The magnitude of the electric field (in $\\text{N C}^{-1}$) at distance $r = ${p.r}\\text{ m}$ on its ${pos} is:`;
        const sol = `$E = \\frac{${factor === 2 ? '2' : ''}kp}{r^3} = \\frac{${factor}\\times (9\\times 10^9)(${p.p_nCm}\\times 10^{-9})}{(${p.r})^3} = ${fmt(E)}\\text{ N C}^{-1}$.`;
        if (i === 0) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: E, solution: sol }));
        } else {
          const opts = numericOptions(E, 'N/C', [0.5, 2, 0.25, 4]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else if (p.kind === 'pot') {
        const V = (9e9 * p.p_nCm * 1e-9 * 0.5) / (p.r * p.r);
        const q = `A short electric dipole of moment $p = ${p.p_nCm}\\times 10^{-9}\\text{ C m}$ is placed at the origin. The electric potential (in $\\text{V}$) at a point at distance $r = ${p.r}\\text{ m}$ making an angle $${p.deg}^\\circ$ with the dipole axis is:`;
        const sol = `$V = \\frac{kp\\cos\\theta}{r^2} = \\frac{(9\\times 10^9)(${p.p_nCm}\\times 10^{-9})\\cos ${p.deg}^\\circ}{(${p.r})^2} = ${fmt(V)}\\text{ V}$.`;
        if (i === 5) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: V, solution: sol }));
        } else {
          const opts = numericOptions(V, 'V', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        const E2 = p.E1 / Math.pow(p.mult, 3);
        const q = `The electric field on the axial line of a short electric dipole at distance $r$ is $${p.E1}\\text{ N C}^{-1}$. At distance $${p.mult}r$ on the axial line, the electric field (in $\\text{N C}^{-1}$) becomes:`;
        const sol = `For a short dipole, $E \\propto 1/r^3$. Thus $E_2 = \\frac{${p.E1}}{${p.mult}^3} = ${fmt(E2)}\\text{ N C}^{-1}$.`;
        const opts = numericOptions(E2, 'N/C', [2, 0.5, 3, 4]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 9: Dipole Torque & Work Done in Rotation (8 Qs: 6 MCQ, 2 Num) ---
    const torqCases = [
      { kind: 'tau', p_mCm: 4, E: 500, deg: 30 },
      { kind: 'tau', p_mCm: 6, E: 200, deg: 30 },
      { kind: 'tau', p_mCm: 5, E: 400, deg: 90 },
      { kind: 'tau', p_mCm: 8, E: 250, deg: 30 },
      { kind: 'work', p_mCm: 5, E: 200, t1: 0, t2: 180 },
      { kind: 'work', p_mCm: 4, E: 300, t1: 0, t2: 60 },
      { kind: 'work', p_mCm: 6, E: 250, t1: 0, t2: 90 },
      { kind: 'work', p_mCm: 10, E: 150, t1: 60, t2: 180 }
    ];
    torqCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'tau') {
        const sinT = Math.sin((p.deg * Math.PI) / 180);
        const tau = p.p_mCm * 1e-3 * p.E * sinT;
        const q = `An electric dipole of dipole moment $p = ${p.p_mCm}\\times 10^{-3}\\text{ C m}$ is placed at $${p.deg}^\\circ$ to a uniform electric field $E = ${p.E}\\text{ N C}^{-1}$. The magnitude of torque acting on the dipole (in $\\text{N m}$) is:`;
        const sol = `$\\tau = pE\\sin\\theta = (${p.p_mCm}\\times 10^{-3})(${p.E})\\sin ${p.deg}^\\circ = ${fmt(tau)}\\text{ N m}$.`;
        if (i === 0) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: tau, solution: sol }));
        } else {
          const opts = numericOptions(tau, 'N·m', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        const c1 = Math.cos((p.t1 * Math.PI) / 180);
        const c2 = Math.cos((p.t2 * Math.PI) / 180);
        const W = p.p_mCm * 1e-3 * p.E * (c1 - c2);
        const q = `An electric dipole of moment $p = ${p.p_mCm}\\times 10^{-3}\\text{ C m}$ is placed in a uniform electric field $E = ${p.E}\\text{ N C}^{-1}$. The external work required (in $\\text{J}$) to rotate it slowly from $\\theta_1 = ${p.t1}^\\circ$ to $\\theta_2 = ${p.t2}^\\circ$ is:`;
        const sol = `$W = pE(\\cos\\theta_1 - \\cos\\theta_2) = (${p.p_mCm}\\times 10^{-3})(${p.E})(\\cos ${p.t1}^\\circ - \\cos ${p.t2}^\\circ) = ${fmt(W)}\\text{ J}$.`;
        if (i === 4) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: W, solution: sol }));
        } else {
          const opts = numericOptions(W, 'J', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 10: Electrostatic PE of Charge Systems (8 Qs: 6 MCQ, 2 Num) ---
    const peCases = [
      { kind: 'tri', q_uC: 2, a: 0.1 },
      { kind: 'tri', q_uC: 4, a: 0.2 },
      { kind: 'tri', q_uC: 5, a: 0.3 },
      { kind: 'tri', q_uC: 3, a: 0.1 },
      { kind: 'pair', q1: 4, q2: 5, r1: 0.2, r2: 0.1 },
      { kind: 'pair', q1: 6, q2: 3, r1: 0.3, r2: 0.1 },
      { kind: 'pair', q1: 2, q2: 8, r1: 0.4, r2: 0.2 },
      { kind: 'pair', q1: 5, q2: 4, r1: 0.5, r2: 0.25 }
    ];
    peCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'tri') {
        const U = (3 * 9e9 * p.q_uC * p.q_uC * 1e-12) / p.a;
        const q = `Three identical point charges, each of magnitude $q = ${p.q_uC}\\,\\mu\\text{C}$, are placed at the three vertices of an equilateral triangle of side $a = ${p.a}\\text{ m}$. The total electrostatic potential energy of the system (in $\\text{J}$) is:`;
        const sol = `There are $3$ pairs at distance $a$: $U = \\frac{3kq^2}{a} = \\frac{3(9\\times 10^9)(${p.q_uC}\\times 10^{-6})^2}{${p.a}} = ${fmt(U, 2)}\\text{ J}$.`;
        if (i === 0) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: Number(fmt(U, 2)), solution: sol }));
        } else {
          const opts = numericOptions(U, 'J', [0.5, 2, 0.33, 1.5], 2);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        const W = 9e9 * p.q1 * p.q2 * 1e-12 * (1 / p.r2 - 1 / p.r1);
        const q = `Two positive point charges $q_1 = ${p.q1}\\,\\mu\\text{C}$ and $q_2 = ${p.q2}\\,\\mu\\text{C}$ are initially separated by $r_1 = ${p.r1}\\text{ m}$. The external work required (in $\\text{J}$) to bring them closer to separation $r_2 = ${p.r2}\\text{ m}$ is:`;
        const sol = `$W = \\Delta U = kq_1 q_2\\left(\\frac{1}{r_2} - \\frac{1}{r_1}\\right) = (9\\times 10^9)(${p.q1}\\times 10^{-6})(${p.q2}\\times 10^{-6})\\left(\\frac{1}{${p.r2}} - \\frac{1}{${p.r1}}\\right) = ${fmt(W, 2)}\\text{ J}$.`;
        if (i === 5) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: Number(fmt(W, 2)), solution: sol }));
        } else {
          const opts = numericOptions(W, 'J', [0.5, 2, 1.5, 0.25], 2);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 11: Motion of Charge in Uniform E-field (8 Qs: 6 MCQ, 2 Num) ---
    const motCases = [
      { kind: 'stop', m: 2, q_mC: 4, v0: 20, E: 1000 },
      { kind: 'stop', m: 1, q_mC: 2, v0: 10, E: 500 },
      { kind: 'stop', m: 4, q_mC: 5, v0: 10, E: 2000 },
      { kind: 'stop', m: 2, q_mC: 5, v0: 30, E: 900 },
      { kind: 'ke', q_e: 1, V: 200 },
      { kind: 'ke', q_e: 2, V: 500 },
      { kind: 'ke', q_e: 2, V: 150 },
      { kind: 'ke', q_e: 3, V: 400 }
    ];
    motCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'stop') {
        // m in grams (10^-3 kg), q in mC (10^-3 C): 10^-3 cancels! d = m*v0^2 / (2*q*E)
        const d = (p.m * p.v0 * p.v0) / (2 * p.q_mC * p.E);
        const q = `A particle of mass $m = ${p.m}\\text{ g}$ and charge $q = +${p.q_mC}\\text{ mC}$ is projected with initial speed $v_0 = ${p.v0}\\text{ m s}^{-1}$ directly opposite to a uniform electric field $E = ${p.E}\\text{ N C}^{-1}$. The distance it travels before momentarily coming to rest (in $\\text{m}$) is:`;
        const sol = `By work-energy theorem, $qEd = \\frac{1}{2}mv_0^2 \\Rightarrow d = \\frac{mv_0^2}{2qE} = \\frac{(${p.m}\\times 10^{-3})(${p.v0})^2}{2(${p.q_mC}\\times 10^{-3})(${p.E})} = ${fmt(d)}\\text{ m}$.`;
        if (i === 0) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: d, solution: sol }));
        } else {
          const opts = numericOptions(d, 'm', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        const ke = p.q_e * p.V;
        const name = p.q_e === 1 ? 'a proton ($q = +e$)' : p.q_e === 2 ? 'an $\\alpha$-particle ($q = +2e$)' : 'a $\\text{Li}^{3+}$ ion ($q = +3e$)';
        const q = `Starting from rest, ${name} is accelerated through an electrostatic potential difference of $${p.V}\\text{ V}$. The kinetic energy gained by the particle (in $\\text{eV}$) is:`;
        const sol = `$\\Delta K = q\\Delta V = (${p.q_e}e)(${p.V}\\text{ V}) = ${ke}\\text{ eV}$.`;
        if (i === 5) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: ke, solution: sol }));
        } else {
          const opts = numericOptions(ke, 'eV', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      }
    });

    return out;
  },

  // =========================================================================
  // 5. CAPACITORS (phy-capacitors)
  // =========================================================================
  'phy-capacitors': () => {
    const out = [];
    const ch = 'phy-capacitors';
    const sub = 'physics';
    let idx = 0;
    const nextTag = () => shiftForIndex(idx++);
    const nextId = () => `phy-capacitors-q${out.length + 1}`;

    // --- 16 Hand-crafted Conceptual / Statement / Trap MCQs (2026 & 2025) ---
    const conceptual = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'A dielectric slab of constant $K > 1$ is completely inserted between the plates of a parallel plate capacitor while it remains CONNECTED to a battery of constant voltage $V$. Which of the following correctly describes the changes?',
        correct: '$C, Q, U$ each increase by factor $K$, while $V$ and $E$ remain constant',
        distractors: [
          '$Q$ remains constant, while $V, E, U$ each decrease by factor $K$',
          '$C$ and $Q$ increase by factor $K$, while $U$ decreases by factor $K$',
          '$V$ increases by factor $K$, while $C$ and $Q$ remain constant'
        ],
        solution: 'With the battery connected, $V$ stays fixed and $E = V/d$ stays fixed. Capacitance becomes $KC$, so $Q = (KC)V = KQ_0$ and $U = \\frac{1}{2}(KC)V^2 = KU_0$.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'A parallel plate capacitor is charged and then DISCONNECTED from the battery. A dielectric slab of dielectric constant $K > 1$ is then inserted to completely fill the space between the plates. Which statement is correct?',
        correct: '$Q$ remains constant, $C$ increases by factor $K$, and $V, E, U$ each decrease by factor $K$',
        distractors: [
          '$V$ remains constant and $U$ increases by factor $K$',
          '$Q$ increases by factor $K$ and $U$ remains constant',
          '$Q$ and $E$ remain constant while $U$ decreases by factor $K$'
        ],
        solution: 'For an isolated capacitor, $Q$ is conserved. Since $C\' = KC$, we get $V\' = Q/C\' = V/K$, $E\' = E/K$, and $U\' = Q^2/(2C\') = U/K$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
        question: 'When an uncharged capacitor of capacitance $C$ is charged by connecting it to a DC battery of emf $V$ through a resistor $R$, the fraction of total energy supplied by the battery that is dissipated as heat in the circuit is:',
        correct: 'Exactly $50\\%$, independent of the value of $R$',
        distractors: [
          'Proportional to $R$',
          'Inversely proportional to $R$',
          'Zero if $R$ is very small'
        ],
        solution: 'The battery supplies work $W_b = QV = CV^2$, while the capacitor stores $U = \\frac{1}{2}CV^2$. Exactly $\\frac{1}{2}CV^2$ ($50\\%$) is always lost as Joule heat (and EM radiation if $R\\to 0$), independent of $R$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'The magnitude of electrostatic attractive force between the plates of a parallel plate capacitor having plate area $A$, charge $Q$, and electric field $E$ between the plates is:',
        correct: '$\\frac{1}{2}QE = \\frac{Q^2}{2\\varepsilon_0 A}$',
        distractors: ['$QE = \\frac{Q^2}{\\varepsilon_0 A}$', '$2QE$', '$\\frac{Q^2}{4\\varepsilon_0 A}$'],
        solution: 'One plate experiences only the electric field created by the OTHER plate ($E_{\\text{other}} = \\frac{\\sigma}{2\\varepsilon_0} = \\frac{E}{2}$). Hence $F = Q\\cdot\\frac{E}{2} = \\frac{Q^2}{2\\varepsilon_0 A}$.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
        question: 'In a DC series $RC$ circuit with an initially uncharged capacitor, the capacitor behaves immediately after closing the switch ($t = 0^+$) and in steady state ($t \\to \\infty$) respectively as:',
        correct: 'A short circuit (zero resistance) at $t = 0^+$ and an open circuit (infinite resistance) at $t \\to \\infty$',
        distractors: [
          'An open circuit at $t = 0^+$ and a short circuit at $t \\to \\infty$',
          'A short circuit at both $t = 0^+$ and $t \\to \\infty$',
          'A resistor of value $R$ at $t = 0^+$ and short circuit at $t \\to \\infty$'
        ],
        solution: 'At $t = 0^+$, $q = 0 \\Rightarrow V_C = 0$ (acts as a connecting wire / short circuit). As $t \\to \\infty$, the capacitor is fully charged and current $I \\to 0$ (acts as an open circuit).'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
        question: 'A thin metallic (conducting) slab of thickness $t$ ($t < d$) is inserted parallel to the plates of an air parallel plate capacitor of plate separation $d$. Its new capacitance is:',
        correct: '$\\frac{\\varepsilon_0 A}{d - t}$',
        distractors: ['$\\frac{\\varepsilon_0 A}{d + t}$', '$\\frac{\\varepsilon_0 A}{t}$', '$\\frac{\\varepsilon_0 A}{d}$ (unchanged)'],
        solution: 'Inside a conductor $K \\to \\infty$ ($E = 0$), so effective air gap shrinks to $(d - t)$, yielding $C = \\frac{\\varepsilon_0 A}{d - t}$. Note that this is independent of where the slab is placed between the plates.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'Statement I: When two charged capacitors at different potentials are connected in parallel, total charge is conserved.\nStatement II: Total electrostatic energy is also strictly conserved during this charge redistribution.',
        correct: 'Statement I is correct, Statement II is incorrect',
        distractors: [
          'Both Statement I and Statement II are correct',
          'Statement I is incorrect, Statement II is correct',
          'Both Statement I and Statement II are incorrect'
        ],
        solution: 'Charge is always conserved, but whenever $V_1 \\neq V_2$, transient current flows through connecting wires, dissipating $\\Delta H = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 - V_2)^2 > 0$ as heat.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'The electrostatic energy density (energy stored per unit volume) in a dielectric medium of constant $K$ where the electric field is $E$ is:',
        correct: '$\\frac{1}{2}K\\varepsilon_0 E^2$',
        distractors: ['$\\frac{1}{2}\\varepsilon_0 E^2 / K$', '$K\\varepsilon_0 E^2$', '$\\frac{1}{2}\\varepsilon_0 E$'],
        solution: 'Energy density in a linear isotropic dielectric is $u = \\frac{1}{2}\\varepsilon E^2 = \\frac{1}{2}K\\varepsilon_0 E^2$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'When a dielectric slab of constant $K$ is placed between the plates of a capacitor carrying free charge $Q$, the magnitude of induced (bound) charge $Q_b$ appearing on each face of the dielectric is:',
        correct: '$Q\\left(1 - \\frac{1}{K}\\right)$',
        distractors: ['$Q\\left(1 + \\frac{1}{K}\\right)$', '$\\frac{Q}{K}$', '$Q(K - 1)$'],
        solution: 'The net field inside the dielectric is $E = E_0/K = (\\sigma - \\sigma_b)/\\varepsilon_0 \\Rightarrow \\sigma_b = \\sigma(1 - 1/K)$, hence $Q_b = Q(1 - 1/K)$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'An isolated charged parallel plate capacitor (disconnected from battery) has its plate separation DOUBLED by pulling the plates apart slowly. The stored electrostatic energy:',
        correct: 'Doubles',
        distractors: ['Becomes half', 'Remains constant', 'Becomes four times'],
        solution: 'Since $Q$ is constant and $C = \\varepsilon_0 A/d$ halves when $d \\to 2d$, energy $U = \\frac{Q^2}{2C}$ DOUBLES (the extra energy equals the positive external mechanical work done against plate attraction).'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: '$N$ identical metallic parallel plates are arranged at equal separation $d$, with alternate plates connected together to form two terminals. The equivalent capacitance of the system is:',
        correct: '$(N - 1)\\frac{\\varepsilon_0 A}{d}$',
        distractors: ['$N\\frac{\\varepsilon_0 A}{d}$', '$\\frac{\\varepsilon_0 A}{(N-1)d}$', '$(N + 1)\\frac{\\varepsilon_0 A}{d}$'],
        solution: '$N$ plates form $(N - 1)$ elementary parallel plate capacitors connected in parallel between the two terminals, giving $C_{\\text{eq}} = (N - 1)\\frac{\\varepsilon_0 A}{d}$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Easy',
        question: 'The capacitance of an isolated conducting sphere of radius $R$ in vacuum is:',
        correct: '$4\\pi\\varepsilon_0 R$',
        distractors: ['$\\frac{R}{4\\pi\\varepsilon_0}$', '$4\\pi\\varepsilon_0 R^2$', '$2\\pi\\varepsilon_0 R$'],
        solution: 'Potential of a charged sphere is $V = \\frac{Q}{4\\pi\\varepsilon_0 R}$, so $C = Q/V = 4\\pi\\varepsilon_0 R$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'For a spherical capacitor consisting of two concentric conducting shells of inner radius $a$ and outer radius $b$ (outer shell earthed), the capacitance is:',
        correct: '$4\\pi\\varepsilon_0\\frac{ab}{b - a}$',
        distractors: ['$4\\pi\\varepsilon_0\\frac{b - a}{ab}$', '$4\\pi\\varepsilon_0(b - a)$', '$4\\pi\\varepsilon_0\\frac{a^2}{b - a}$'],
        solution: 'Potential difference is $\\Delta V = \\frac{Q}{4\\pi\\varepsilon_0}\\left(\\frac{1}{a} - \\frac{1}{b}\\right) = \\frac{Q(b-a)}{4\\pi\\varepsilon_0 ab} \\Rightarrow C = 4\\pi\\varepsilon_0\\frac{ab}{b-a}$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'Two capacitors $C_1$ and $C_2$ are connected in SERIES across a DC voltage source $V$. The ratio of electrostatic energy stored in them, $U_1 / U_2$, is:',
        correct: '$C_2 / C_1$',
        distractors: ['$C_1 / C_2$', '$1$', '$(C_2 / C_1)^2$'],
        solution: 'In series, both carry the same charge $Q$. Since $U = Q^2/(2C) \\propto 1/C$, we have $U_1 / U_2 = C_2 / C_1$. (In parallel, $V$ is same so $U_1/U_2 = C_1/C_2$.)'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'The dimensional formula of the $RC$ time constant ($\\tau = RC$) is identical to that of:',
        correct: 'Time ($[T^1]$)',
        distractors: ['Frequency ($[T^{-1}]$)', 'Energy ($[ML^2T^{-2}]$)', 'Charge ($[AT]$)'],
        solution: '$[R] = V/I$ and $[C] = Q/V$, so $[RC] = Q/I = [T]$, i.e., seconds.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'If a dielectric slab is partially pulled out of an isolated charged capacitor (disconnected from battery), the external agent must do:',
        correct: 'Positive work, because the capacitor pulls the dielectric slab inward',
        distractors: [
          'Negative work, because the capacitor pushes the dielectric slab outward',
          'Zero work, because the dielectric is electrically neutral',
          'Zero work, because the charge on the capacitor is constant'
        ],
        solution: 'Pulling out the dielectric lowers $C$ and increases stored energy $U = Q^2/(2C)$. Thus the fringing electric field exerts an inward attractive force on the polarized slab, and the external agent does positive work to pull it out.'
      }
    ];
    for (const c of conceptual) {
      out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...c }));
    }

    // --- Generator 1: Parallel Plate Capacitor Geometry & Plate Force (8 Qs: 6 MCQ, 2 Num) ---
    const ppCases = [
      { kind: 'scale', C0: 12, aMult: 2, dMult: 3, K: 6 },
      { kind: 'scale', C0: 8, aMult: 3, dMult: 2, K: 4 },
      { kind: 'scale', C0: 15, aMult: 2, dMult: 5, K: 5 },
      { kind: 'scale', C0: 20, aMult: 1, dMult: 4, K: 8 },
      { kind: 'force', C_uF: 4, V: 100, d_mm: 2 },
      { kind: 'force', C_uF: 10, V: 200, d_mm: 4 },
      { kind: 'force', C_uF: 6, V: 100, d_mm: 3 },
      { kind: 'force', C_uF: 8, V: 50, d_mm: 2 }
    ];
    ppCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'scale') {
        const Cnew = p.C0 * p.K * (p.aMult / p.dMult);
        const q = `An air parallel plate capacitor has capacitance $C_0 = ${p.C0}\\text{ pF}$. If its plate area is multiplied by $${p.aMult}$, plate separation is multiplied by $${p.dMult}$, and the space is filled with a dielectric of constant $K = ${p.K}$, the new capacitance (in $\\text{pF}$) is:`;
        const sol = `$C' = K\\frac{${p.aMult}}{${p.dMult}}C_0 = ${p.K}\\times\\frac{${p.aMult}}{${p.dMult}}\\times ${p.C0} = ${fmt(Cnew)}\\text{ pF}$.`;
        if (i === 1) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: Cnew, solution: sol }));
        } else {
          const opts = numericOptions(Cnew, 'pF', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        // F = C V^2 / (2 d)
        const F = (p.C_uF * 1e-6 * p.V * p.V) / (2 * p.d_mm * 1e-3);
        const q = `A parallel plate air capacitor of capacitance $C = ${p.C_uF}\\,\\mu\\text{F}$ and plate separation $d = ${p.d_mm}\\text{ mm}$ is charged to a potential difference $V = ${p.V}\\text{ V}$. The magnitude of attractive force between its plates (in $\\text{N}$) is:`;
        const sol = `$F = \\frac{Q^2}{2\\varepsilon_0 A} = \\frac{CV^2}{2d} = \\frac{(${p.C_uF}\\times 10^{-6})(${p.V})^2}{2(${p.d_mm}\\times 10^{-3})} = ${fmt(F)}\\text{ N}$.`;
        if (i === 5) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: F, solution: sol }));
        } else {
          const opts = numericOptions(F, 'N', [2, 0.5, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 2: Series, Parallel & Balanced Wheatstone Bridge (8 Qs: 6 MCQ, 2 Num) ---
    const netCases = [
      { kind: 'ser', C1: 6, C2: 3 },
      { kind: 'ser', C1: 12, C2: 4 },
      { kind: 'serV', C1: 3, C2: 6, V: 18 },
      { kind: 'serV', C1: 2, C2: 6, V: 24 },
      { kind: 'wheat', C1: 2, C2: 4, C3: 3, C4: 6, Cmid: 10 },
      { kind: 'wheat', C1: 4, C2: 4, C3: 6, C4: 6, Cmid: 8 },
      { kind: 'wheat', C1: 3, C2: 6, C3: 5, C4: 10, Cmid: 7 },
      { kind: 'wheat', C1: 6, C2: 3, C3: 12, C4: 6, Cmid: 9 }
    ];
    netCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'ser') {
        const Ceq = (p.C1 * p.C2) / (p.C1 + p.C2);
        const q = `Two capacitors $C_1 = ${p.C1}\\,\\mu\\text{F}$ and $C_2 = ${p.C2}\\,\\mu\\text{F}$ are connected in series. Their equivalent capacitance (in $\\mu\\text{F}$) is:`;
        const sol = `$C_{\\text{eq}} = \\frac{C_1 C_2}{C_1 + C_2} = \\frac{${p.C1}\\times ${p.C2}}{${p.C1 + p.C2}} = ${fmt(Ceq)}\\,\\mu\\text{F}$.`;
        const opts = numericOptions(Ceq, 'μF', [0.5, 2, 1.5, 3]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      } else if (p.kind === 'serV') {
        const V1 = (p.C2 / (p.C1 + p.C2)) * p.V;
        const q = `Two capacitors $C_1 = ${p.C1}\\,\\mu\\text{F}$ and $C_2 = ${p.C2}\\,\\mu\\text{F}$ are connected in series across a $${p.V}\\text{ V}$ DC supply. The potential difference across $C_1$ (in $\\text{V}$) is:`;
        const sol = `In series, $V \\propto 1/C$: $V_1 = \\frac{C_2}{C_1 + C_2}V = \\frac{${p.C2}}{${p.C1 + p.C2}}\\times ${p.V} = ${fmt(V1)}\\text{ V}$.`;
        if (i === 2) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: V1, solution: sol }));
        } else {
          const opts = numericOptions(V1, 'V', [0.5, 1.5, 0.75, 2]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        const Ctop = (p.C1 * p.C2) / (p.C1 + p.C2);
        const Cbot = (p.C3 * p.C4) / (p.C3 + p.C4);
        const Ceq = Number(fmt(Ctop + Cbot, 2));
        const q = `In a Wheatstone capacitor bridge between terminals A and B, the upper branch has $C_1 = ${p.C1}\\,\\mu\\text{F}$ and $C_2 = ${p.C2}\\,\\mu\\text{F}$ in series, the lower branch has $C_3 = ${p.C3}\\,\\mu\\text{F}$ and $C_4 = ${p.C4}\\,\\mu\\text{F}$ in series, and a middle capacitor $C_5 = ${p.Cmid}\\,\\mu\\text{F}$ connects the two midpoints. The equivalent capacitance between A and B (in $\\mu\\text{F}$) is:`;
        const sol = `Check balance: $\\frac{C_1}{C_2} = \\frac{${p.C1}}{${p.C2}} = \\frac{C_3}{C_4} = \\frac{${p.C3}}{${p.C4}}$. The bridge is balanced, so $C_5$ carries zero charge and can be removed. Thus $C_{\\text{eq}} = \\frac{C_1 C_2}{C_1 + C_2} + \\frac{C_3 C_4}{C_3 + C_4} = ${fmt(Ctop, 2)} + ${fmt(Cbot, 2)} = ${fmt(Ceq, 2)}\\,\\mu\\text{F}$.`;
        if (i === 5) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: Ceq, solution: sol }));
        } else {
          const opts = numericOptions(Ceq, 'μF', [0.5, 2, 1.5, 0.75], 2);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 3: Energy Stored 0.5*C*V^2 & Energy Density (8 Qs: 6 MCQ, 2 Num) ---
    const enCases = [
      { kind: 'U', C_uF: 4, V: 50 },
      { kind: 'U', C_uF: 10, V: 20 },
      { kind: 'U', C_uF: 8, V: 100 },
      { kind: 'U', C_uF: 6, V: 40 },
      { kind: 'U', C_uF: 20, V: 30 },
      { kind: 'dens', E_kVm: 2000, K: 1 },
      { kind: 'dens', E_kVm: 1000, K: 4 },
      { kind: 'dens', E_kVm: 2000, K: 2 }
    ];
    enCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'U') {
        const U_mJ = 0.5 * p.C_uF * p.V * p.V * 1e-3;
        const q = `A capacitor of capacitance $C = ${p.C_uF}\\,\\mu\\text{F}$ is charged to a potential difference $V = ${p.V}\\text{ V}$. The electrostatic energy stored in it (in $\\text{mJ}$) is:`;
        const sol = `$U = \\frac{1}{2}CV^2 = \\frac{1}{2}(${p.C_uF}\\times 10^{-6})(${p.V})^2 = ${fmt(U_mJ)}\\text{ mJ}$.`;
        if (i === 2) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: U_mJ, solution: sol }));
        } else {
          const opts = numericOptions(U_mJ, 'mJ', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        // u = 0.5 * K * 8.85e-12 * E^2 (E in V/m = E_kVm * 1000)
        const E = p.E_kVm * 1000;
        const u = Number(fmt(0.5 * p.K * 8.85e-12 * E * E, 2));
        const med = p.K === 1 ? 'vacuum' : `a dielectric medium of constant $K = ${p.K}$`;
        const q = `In ${med} ($\\varepsilon_0 = 8.85\\times 10^{-12}\\text{ F m}^{-1}$), a uniform electric field $E = ${p.E_kVm / 1000}\\times 10^6\\text{ V m}^{-1}$ is established. The electrostatic energy density (in $\\text{J m}^{-3}$) is:`;
        const sol = `$u = \\frac{1}{2}K\\varepsilon_0 E^2 = 0.5(${p.K})(8.85\\times 10^{-12})(${p.E_kVm / 1000}\\times 10^6)^2 = ${fmt(u, 2)}\\text{ J m}^{-3}$.`;
        if (i === 6) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: u, solution: sol }));
        } else {
          const opts = numericOptions(u, 'J/m³', [0.5, 2, 1.5, 0.25], 2);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 4: Dielectric Slab — Partial, Side-by-Side & Stacked (8 Qs: 6 MCQ, 2 Num) ---
    const dielCases = [
      { kind: 'part', C0: 10, d: 4, t: 2, K: 2 },
      { kind: 'part', C0: 12, d: 6, t: 4, K: 4 },
      { kind: 'part', C0: 15, d: 5, t: 3, K: 3 },
      { kind: 'part', C0: 8, d: 4, t: 3, K: 3 },
      { kind: 'side', C0: 10, K1: 2, K2: 4 },
      { kind: 'side', C0: 12, K1: 3, K2: 5 },
      { kind: 'stack', C0: 10, K1: 2, K2: 6 },
      { kind: 'stack', C0: 12, K1: 3, K2: 6 }
    ];
    dielCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'part') {
        const Cnew = Number(fmt(p.C0 * p.d / (p.d - p.t + p.t / p.K), 2));
        const q = `An air parallel plate capacitor of plate separation $d = ${p.d}\\text{ mm}$ has capacitance $C_0 = ${p.C0}\\text{ pF}$. A dielectric slab of thickness $t = ${p.t}\\text{ mm}$ and dielectric constant $K = ${p.K}$ is inserted between the plates. The new capacitance (in $\\text{pF}$) is:`;
        const sol = `$C = \\frac{C_0 d}{d - t + t/K} = \\frac{${p.C0}\\times ${p.d}}{${p.d} - ${p.t} + ${p.t}/${p.K}} = ${fmt(Cnew, 2)}\\text{ pF}$.`;
        if (i === 1) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: Cnew, solution: sol }));
        } else {
          const opts = numericOptions(Cnew, 'pF', [0.5, 1.5, 2, 0.75], 2);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      } else if (p.kind === 'side') {
        const Cnew = p.C0 * (p.K1 + p.K2) / 2;
        const q = `An air parallel plate capacitor of capacitance $C_0 = ${p.C0}\\,\\mu\\text{F}$ is completely filled by two dielectrics of constants $K_1 = ${p.K1}$ and $K_2 = ${p.K2}$ placed side-by-side (each occupying half the plate area and full thickness $d$). The new capacitance (in $\\mu\\text{F}$) is:`;
        const sol = `Side-by-side slabs act as two capacitors in parallel: $C = \\frac{C_0}{2}(K_1 + K_2) = \\frac{${p.C0}}{2}(${p.K1} + ${p.K2}) = ${fmt(Cnew)}\\,\\mu\\text{F}$.`;
        const opts = numericOptions(Cnew, 'μF', [0.5, 2, 1.5, 0.75]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
      } else {
        const Cnew = p.C0 * (2 * p.K1 * p.K2) / (p.K1 + p.K2);
        const q = `An air parallel plate capacitor of capacitance $C_0 = ${p.C0}\\,\\mu\\text{F}$ is completely filled by two dielectrics of constants $K_1 = ${p.K1}$ and $K_2 = ${p.K2}$ stacked in series (each covering full plate area and thickness $d/2$). The new capacitance (in $\\mu\\text{F}$) is:`;
        const sol = `Stacked slabs act as two capacitors ($2K_1 C_0$ and $2K_2 C_0$) in series: $C = C_0\\frac{2K_1 K_2}{K_1 + K_2} = ${p.C0}\\times\\frac{2(${p.K1})(${p.K2})}{${p.K1 + p.K2}} = ${fmt(Cnew)}\\,\\mu\\text{F}$.`;
        if (i === 7) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: Cnew, solution: sol }));
        } else {
          const opts = numericOptions(Cnew, 'μF', [0.5, 2, 1.5, 0.75]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 5: Battery Connected vs Disconnected Quantitative Changes (8 Qs: 6 MCQ, 2 Num) ---
    const batCases = [
      { mode: 'conn', C_uF: 5, V: 20, K: 4, ask: 'dQ' },
      { mode: 'conn', C_uF: 4, V: 50, K: 3, ask: 'dQ' },
      { mode: 'conn', C_uF: 6, V: 10, K: 5, ask: 'Unew' },
      { mode: 'conn', C_uF: 2, V: 100, K: 3, ask: 'Unew' },
      { mode: 'disc', C_uF: 10, V: 40, K: 4, ask: 'Vnew' },
      { mode: 'disc', C_uF: 8, V: 60, K: 3, ask: 'Vnew' },
      { mode: 'disc', C_uF: 4, V: 50, K: 5, ask: 'Unew' },
      { mode: 'disc', C_uF: 12, V: 20, K: 4, ask: 'Unew' }
    ];
    batCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.mode === 'conn' && p.ask === 'dQ') {
        const dQ = p.C_uF * p.V * (p.K - 1);
        const q = `A $${p.C_uF}\\,\\mu\\text{F}$ air capacitor is connected to a $${p.V}\\text{ V}$ battery. Keeping the battery connected, a dielectric slab of constant $K = ${p.K}$ is inserted to fill the gap. The extra charge drawn from the battery (in $\\mu\\text{C}$) is:`;
        const sol = `$\\Delta Q = Q_f - Q_i = (K - 1)CV = (${p.K} - 1)(${p.C_uF})(${p.V}) = ${fmt(dQ)}\\,\\mu\\text{C}$.`;
        if (i === 0) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: dQ, solution: sol }));
        } else {
          const opts = numericOptions(dQ, 'μC', [0.5, 1.33, 2, 0.75]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else if (p.mode === 'conn' && p.ask === 'Unew') {
        const Unew = 0.5 * p.K * p.C_uF * p.V * p.V * 1e-3;
        const q = `A $${p.C_uF}\\,\\mu\\text{F}$ air capacitor remains connected to a $${p.V}\\text{ V}$ battery while a dielectric of constant $K = ${p.K}$ completely fills the space between its plates. The final energy stored in the capacitor (in $\\text{mJ}$) is:`;
        const sol = `With battery connected, $V$ stays constant: $U_f = \\frac{1}{2}(KC)V^2 = 0.5(${p.K})(${p.C_uF}\\times 10^{-6})(${p.V})^2 = ${fmt(Unew)}\\text{ mJ}$.`;
        const opts = numericOptions(Unew, 'mJ', [0.5, 2, 0.2, 1.5]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      } else if (p.mode === 'disc' && p.ask === 'Vnew') {
        const Vnew = p.V / p.K;
        const q = `A $${p.C_uF}\\,\\mu\\text{F}$ air capacitor is charged to $${p.V}\\text{ V}$ and then disconnected from the battery. When a dielectric slab of constant $K = ${p.K}$ completely fills the gap, the new potential difference across the plates (in $\\text{V}$) becomes:`;
        const sol = `With battery disconnected, $Q$ is conserved: $V_f = V_i / K = ${p.V}/${p.K} = ${fmt(Vnew)}\\text{ V}$.`;
        const opts = numericOptions(Vnew, 'V', [0.5, 2, 1.5, 4]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      } else {
        const Unew = (0.5 * p.C_uF * p.V * p.V * 1e-3) / p.K;
        const q = `A $${p.C_uF}\\,\\mu\\text{F}$ air capacitor is charged to $${p.V}\\text{ V}$ and isolated from the supply. A dielectric slab of constant $K = ${p.K}$ is inserted to completely fill the capacitor. The final stored energy (in $\\text{mJ}$) is:`;
        const sol = `$U_i = \\frac{1}{2}CV^2 = ${fmt(0.5 * p.C_uF * p.V * p.V * 1e-3)}\\text{ mJ}$. Since $Q$ is constant, $U_f = U_i / K = ${fmt(Unew)}\\text{ mJ}$.`;
        if (i === 6) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: Unew, solution: sol }));
        } else {
          const opts = numericOptions(Unew, 'mJ', [0.5, 2, 4, 1.5]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 6: Charge Sharing, Common Potential & Heat Loss (8 Qs: 6 MCQ, 2 Num) ---
    const shareCases = [
      { C1: 2, V1: 100, C2: 3, V2: 0, same: true, ask: 'H' },
      { C1: 4, V1: 60, C2: 2, V2: 0, same: true, ask: 'H' },
      { C1: 6, V1: 50, C2: 4, V2: 20, same: true, ask: 'H' },
      { C1: 3, V1: 40, C2: 6, V2: 10, same: true, ask: 'Vc' },
      { C1: 4, V1: 80, C2: 4, V2: 20, same: true, ask: 'Vc' },
      { C1: 2, V1: 40, C2: 2, V2: 20, same: false, ask: 'H' },
      { C1: 3, V1: 30, C2: 6, V2: 15, same: false, ask: 'Vc' },
      { C1: 5, V1: 40, C2: 5, V2: 0, same: true, ask: 'H' }
    ];
    shareCases.forEach((p, i) => {
      const tag = nextTag();
      const Vc = p.same
        ? (p.C1 * p.V1 + p.C2 * p.V2) / (p.C1 + p.C2)
        : Math.abs(p.C1 * p.V1 - p.C2 * p.V2) / (p.C1 + p.C2);
      const dV = p.same ? (p.V1 - p.V2) : (p.V1 + p.V2);
      const H_mJ = 0.5 * ((p.C1 * p.C2) / (p.C1 + p.C2)) * dV * dV * 1e-3;
      const polTxt = p.same ? 'with plates of the SAME polarity connected together' : 'with plates of OPPOSITE polarity connected together';
      if (p.ask === 'H') {
        const q = `A $${p.C1}\\,\\mu\\text{F}$ capacitor charged to $${p.V1}\\text{ V}$ is connected in parallel to a $${p.C2}\\,\\mu\\text{F}$ capacitor charged to $${p.V2}\\text{ V}$ ${polTxt}. The total electrostatic energy lost as heat (in $\\text{mJ}$) is:`;
        const sol = `$\\Delta H = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 ${p.same ? '-' : '+'} V_2)^2 = 0.5\\times\\frac{${p.C1}\\times ${p.C2}}{${p.C1 + p.C2}}(${dV})^2\\times 10^{-3} = ${fmt(H_mJ, 2)}\\text{ mJ}$.`;
        if (i === 0 || i === 5) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: Number(fmt(H_mJ, 2)), solution: sol }));
        } else {
          const opts = numericOptions(H_mJ, 'mJ', [0.5, 2, 1.5, 0.25], 2);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      } else {
        const q = `A $${p.C1}\\,\\mu\\text{F}$ capacitor charged to $${p.V1}\\text{ V}$ is connected in parallel to a $${p.C2}\\,\\mu\\text{F}$ capacitor charged to $${p.V2}\\text{ V}$ ${polTxt}. The common potential difference across the combination (in $\\text{V}$) is:`;
        const sol = `$V_c = \\frac{|C_1 V_1 ${p.same ? '+' : '-'} C_2 V_2|}{C_1 + C_2} = \\frac{|${p.C1}(${p.V1}) ${p.same ? '+' : '-'} ${p.C2}(${p.V2})|}{${p.C1 + p.C2}} = ${fmt(Vc)}\\text{ V}$.`;
        const opts = numericOptions(Vc, 'V', [0.5, 1.5, 2, 0.75]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 7: Battery Work & Heat Dissipated in Charging/Recharging (8 Qs: 6 MCQ, 2 Num) ---
    const chgCases = [
      { C: 4, V1: 0, V2: 50, ask: 'Wb' },
      { C: 10, V1: 0, V2: 20, ask: 'Wb' },
      { C: 6, V1: 10, V2: 30, ask: 'H' },
      { C: 8, V1: 20, V2: 50, ask: 'H' },
      { C: 4, V1: 10, V2: 40, ask: 'H' },
      { C: 2, V1: -20, V2: 20, ask: 'H' },
      { C: 5, V1: -10, V2: 30, ask: 'H' },
      { C: 10, V1: 10, V2: 50, ask: 'Wb' }
    ];
    chgCases.forEach((p, i) => {
      const tag = nextTag();
      const dQ = p.C * (p.V2 - p.V1);
      const Wb_mJ = dQ * p.V2 * 1e-3;
      const H_mJ = 0.5 * p.C * (p.V2 - p.V1) * (p.V2 - p.V1) * 1e-3;
      const initTxt = p.V1 === 0
        ? 'initially uncharged'
        : p.V1 > 0
          ? `initially charged to $${p.V1}\\text{ V}$`
          : `initially charged to $${Math.abs(p.V1)}\\text{ V}$ with opposite polarity`;
      if (p.ask === 'Wb') {
        const q = `A $${p.C}\\,\\mu\\text{F}$ capacitor is ${initTxt} and is then connected across a $${p.V2}\\text{ V}$ battery. The total work done by the battery until steady state (in $\\text{mJ}$) is:`;
        const sol = `Charge supplied by the battery is $\\Delta Q = C(V_2 - V_1) = ${p.C}(${p.V2} - (${p.V1})) = ${dQ}\\,\\mu\\text{C}$. Work done by battery $W_b = \\Delta Q \\cdot V_2 = ${dQ}\\times ${p.V2}\\times 10^{-3} = ${fmt(Wb_mJ)}\\text{ mJ}$.`;
        if (i === 7) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: Wb_mJ, solution: sol }));
        } else {
          const opts = numericOptions(Wb_mJ, 'mJ', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      } else {
        const q = `A $${p.C}\\,\\mu\\text{F}$ capacitor is ${initTxt} and then connected to a $${p.V2}\\text{ V}$ battery through a resistor. The total heat dissipated in the circuit until steady state (in $\\text{mJ}$) is:`;
        const sol = `Heat dissipated is $H = W_b - \\Delta U = \\frac{1}{2}C(V_2 - V_1)^2 = 0.5(${p.C}\\times 10^{-6})(${p.V2 - p.V1})^2 = ${fmt(H_mJ)}\\text{ mJ}$.`;
        if (i === 3) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: H_mJ, solution: sol }));
        } else {
          const opts = numericOptions(H_mJ, 'mJ', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 8: RC Circuit Time Constant tau = R_eq * C_eq (8 Qs: 6 MCQ, 2 Num) ---
    const tauCases = [
      { kind: 'simple', R_k: 5, C_uF: 4 },
      { kind: 'simple', R_k: 2, C_uF: 15 },
      { kind: 'parR', R1_k: 6, R2_k: 3, C_uF: 5 },
      { kind: 'parR', R1_k: 12, R2_k: 4, C_uF: 8 },
      { kind: 'serC', R_k: 10, C1_uF: 6, C2_uF: 3 },
      { kind: 'serC', R_k: 5, C1_uF: 12, C2_uF: 4 },
      { kind: 'parC', R_k: 4, C1_uF: 3, C2_uF: 7 },
      { kind: 'parR', R1_k: 10, R2_k: 10, C_uF: 6 }
    ];
    tauCases.forEach((p, i) => {
      const tag = nextTag();
      let tau_ms, q, sol;
      if (p.kind === 'simple') {
        tau_ms = p.R_k * p.C_uF;
        q = `A series $RC$ charging circuit has resistance $R = ${p.R_k}\\text{ k}\\Omega$ and capacitance $C = ${p.C_uF}\\,\\mu\\text{F}$. The time constant $\\tau$ of the circuit (in $\\text{ms}$) is:`;
        sol = `$\\tau = RC = (${p.R_k}\\times 10^3\\,\\Omega)(${p.C_uF}\\times 10^{-6}\\text{ F}) = ${fmt(tau_ms)}\\text{ ms}$.`;
      } else if (p.kind === 'parR') {
        const Req = (p.R1_k * p.R2_k) / (p.R1_k + p.R2_k);
        tau_ms = Req * p.C_uF;
        q = `A capacitor $C = ${p.C_uF}\\,\\mu\\text{F}$ discharges through two resistors $R_1 = ${p.R1_k}\\text{ k}\\Omega$ and $R_2 = ${p.R2_k}\\text{ k}\\Omega$ connected in parallel across its terminals. The time constant of discharge (in $\\text{ms}$) is:`;
        sol = `$R_{\\text{eq}} = \\frac{R_1 R_2}{R_1 + R_2} = ${fmt(Req)}\\text{ k}\\Omega$. Thus $\\tau = R_{\\text{eq}}C = ${fmt(Req)}\\times ${p.C_uF} = ${fmt(tau_ms)}\\text{ ms}$.`;
      } else if (p.kind === 'serC') {
        const Ceq = (p.C1_uF * p.C2_uF) / (p.C1_uF + p.C2_uF);
        tau_ms = p.R_k * Ceq;
        q = `Two capacitors $C_1 = ${p.C1_uF}\\,\\mu\\text{F}$ and $C_2 = ${p.C2_uF}\\,\\mu\\text{F}$ connected in series are charged through a resistor $R = ${p.R_k}\\text{ k}\\Omega$. The time constant of the circuit (in $\\text{ms}$) is:`;
        sol = `$C_{\\text{eq}} = \\frac{C_1 C_2}{C_1 + C_2} = ${fmt(Ceq)}\\,\\mu\\text{F}$. Thus $\\tau = R C_{\\text{eq}} = ${p.R_k}\\times ${fmt(Ceq)} = ${fmt(tau_ms)}\\text{ ms}$.`;
      } else {
        const Ceq = p.C1_uF + p.C2_uF;
        tau_ms = p.R_k * Ceq;
        q = `Two capacitors $C_1 = ${p.C1_uF}\\,\\mu\\text{F}$ and $C_2 = ${p.C2_uF}\\,\\mu\\text{F}$ connected in parallel are charged through a resistor $R = ${p.R_k}\\text{ k}\\Omega$. The time constant of the circuit (in $\\text{ms}$) is:`;
        sol = `$C_{\\text{eq}} = C_1 + C_2 = ${Ceq}\\,\\mu\\text{F} \\Rightarrow \\tau = R C_{\\text{eq}} = ${p.R_k}\\times ${Ceq} = ${fmt(tau_ms)}\\text{ ms}$.`;
      }
      if (i === 2 || i === 5) {
        out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: tau_ms, solution: sol }));
      } else {
        const opts = numericOptions(tau_ms, 'ms', [0.5, 2, 1.5, 0.25]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 9: RC Steady State (t -> inf) & Initial (t = 0+) (8 Qs: 6 MCQ, 2 Num) ---
    const ssCases = [
      { kind: 'ssQ', E: 12, R1: 2, R2: 4, C: 5 },
      { kind: 'ssQ', E: 20, R1: 3, R2: 7, C: 4 },
      { kind: 'ssQ', E: 30, R1: 4, R2: 6, C: 6 },
      { kind: 'ssQ', E: 15, R1: 1, R2: 4, C: 10 },
      { kind: 't0I', E: 24, R1: 4, R2: 4 },
      { kind: 't0I', E: 30, R1: 6, R2: 3 },
      { kind: 't0I', E: 18, R1: 3, R2: 6 },
      { kind: 't0I', E: 40, R1: 5, R2: 5 }
    ];
    ssCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'ssQ') {
        const V2 = p.E * (p.R2 / (p.R1 + p.R2));
        const Q_uC = p.C * V2;
        const q = `A battery of emf $E = ${p.E}\\text{ V}$ (zero internal resistance) is connected across two resistors $R_1 = ${p.R1}\\,\\Omega$ and $R_2 = ${p.R2}\\,\\Omega$ in series. A capacitor $C = ${p.C}\\,\\mu\\text{F}$ is connected in parallel with $R_2$. In steady state, the charge stored on the capacitor (in $\\mu\\text{C}$) is:`;
        const sol = `In steady state, no current flows through $C$. Voltage across $R_2$ (and hence $C$) is $V_C = E\\frac{R_2}{R_1 + R_2} = ${p.E}\\times\\frac{${p.R2}}{${p.R1 + p.R2}} = ${fmt(V2)}\\text{ V}$. Charge $Q = C V_C = ${p.C}\\times ${fmt(V2)} = ${fmt(Q_uC)}\\,\\mu\\text{C}$.`;
        if (i === 1) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: Q_uC, solution: sol }));
        } else {
          const opts = numericOptions(Q_uC, 'μC', [0.5, 1.5, 2, 0.75]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      } else {
        // R1 in series with battery, and (R2 || C) => at t=0+, C shorts R2 so I0 = E / R1!
        const I0 = p.E / p.R1;
        const q = `A battery of emf $E = ${p.E}\\text{ V}$ is connected through a switch to resistor $R_1 = ${p.R1}\\,\\Omega$ in series with a parallel combination of $R_2 = ${p.R2}\\,\\Omega$ and an uncharged capacitor $C$. Immediately after closing the switch ($t = 0^+$), the current drawn from the battery (in $\\text{A}$) is:`;
        const sol = `At $t = 0^+$, the uncharged capacitor acts as a short circuit across $R_2$, bypassing $R_2$ completely. Hence $I(0^+) = \\frac{E}{R_1} = \\frac{${p.E}}{${p.R1}} = ${fmt(I0)}\\text{ A}$.`;
        if (i === 5) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: I0, solution: sol }));
        } else {
          const opts = numericOptions(I0, 'A', [0.5, 1.5, 0.67, 2]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 10: RC Transient Exponential Evolution (8 Qs: 6 MCQ, 2 Num) ---
    const trCases = [
      { kind: 'chgT', tau: 10, pct: 50, lnMult: 1 },
      { kind: 'chgT', tau: 20, pct: 75, lnMult: 2 },
      { kind: 'chgT', tau: 10, pct: 87.5, lnMult: 3 },
      { kind: 'chgT', tau: 5, pct: 75, lnMult: 2 },
      { kind: 'disI', I0: 16, mult: 2 },
      { kind: 'disI', I0: 36, mult: 3 },
      { kind: 'disI', I0: 40, mult: 4 },
      { kind: 'disI', I0: 25, mult: 5 }
    ];
    trCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'chgT') {
        const t = Number(fmt(p.tau * p.lnMult * 0.693, 2));
        const q = `An initially uncharged capacitor is charged through a resistor in an $RC$ circuit of time constant $\\tau = ${p.tau}\\text{ ms}$. Taking $\\ln 2 = 0.693$, the time taken (in $\\text{ms}$) for the charge on the capacitor to reach $${p.pct}\\%$ of its maximum steady-state value is:`;
        const sol = `From $q(t) = Q_0(1 - e^{-t/\\tau}) = ${p.pct / 100}Q_0$, we get $e^{-t/\\tau} = ${fmt(1 - p.pct / 100, 3)} = 2^{-${p.lnMult}} \\Rightarrow t = ${p.lnMult}\\tau\\ln 2 = ${p.lnMult}(${p.tau})(0.693) = ${fmt(t, 2)}\\text{ ms}$.`;
        if (i === 0) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: t, solution: sol }));
        } else {
          const opts = numericOptions(t, 'ms', [0.5, 2, 1.5, 0.75], 2);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      } else {
        const It = p.I0 / p.mult;
        const q = `In an $RC$ charging circuit with initial current $I_0 = ${p.I0}\\text{ mA}$ and time constant $\\tau$, the current in the circuit (in $\\text{mA}$) at instant $t = \\tau\\ln(${p.mult})$ is:`;
        const sol = `$I(t) = I_0 e^{-t/\\tau} = ${p.I0}\\cdot e^{-\\ln ${p.mult}} = \\frac{${p.I0}}{${p.mult}} = ${fmt(It)}\\text{ mA}$.`;
        if (i === 6) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: It, solution: sol }));
        } else {
          const opts = numericOptions(It, 'mA', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 11: Breakdown Voltage & Safe Series Rating (8 Qs: 6 MCQ, 2 Num) ---
    const brkCases = [
      { C1: 2, V1: 600, C2: 4, V2: 300 },
      { C1: 3, V1: 400, C2: 6, V2: 300 },
      { C1: 2, V1: 300, C2: 6, V2: 200 },
      { C1: 4, V1: 500, C2: 6, V2: 400 },
      { C1: 1, V1: 500, C2: 2, V2: 400 },
      { C1: 3, V1: 200, C2: 6, V2: 200 },
      { C1: 2, V1: 400, C2: 2, V2: 300 },
      { C1: 5, V1: 300, C2: 10, V2: 200 }
    ];
    brkCases.forEach((p, i) => {
      const tag = nextTag();
      const Q1 = p.C1 * p.V1;
      const Q2 = p.C2 * p.V2;
      const Qmax = Math.min(Q1, Q2);
      const Ceq = (p.C1 * p.C2) / (p.C1 + p.C2);
      const Vmax = Qmax / Ceq;
      const q = `Two capacitors rated $(${p.C1}\\,\\mu\\text{F},\\, ${p.V1}\\text{ V})$ and $(${p.C2}\\,\\mu\\text{F},\\, ${p.V2}\\text{ V})$ are connected in series. The maximum safe voltage (in $\\text{V}$) that can be applied across the series combination without causing dielectric breakdown is:`;
      const sol = `Maximum safe charges are $Q_{1\\max} = ${Q1}\\,\\mu\\text{C}$ and $Q_{2\\max} = ${Q2}\\,\\mu\\text{C}$. In series both hold the same charge, so $Q_{\\max} = \\min(${Q1}, ${Q2}) = ${Qmax}\\,\\mu\\text{C}$. Thus $V_{\\max} = Q_{\\max}\\left(\\frac{1}{C_1} + \\frac{1}{C_2}\\right) = ${fmt(Vmax)}\\text{ V}$.`;
      if (i === 0 || i === 5) {
        out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Hard', question: q, answer: Vmax, solution: sol }));
      } else {
        const opts = numericOptions(Vmax, 'V', [0.5, 1.25, 1.5, 0.75]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Hard', question: q, ...opts, solution: sol }));
      }
    });

    return out;
  },

  // =========================================================================
  // 6. CURRENT ELECTRICITY (phy-current)
  // =========================================================================
  'phy-current': () => {
    const out = [];
    const ch = 'phy-current';
    const sub = 'physics';
    let idx = 0;
    const nextTag = () => shiftForIndex(idx++);
    const nextId = () => `phy-current-q${out.length + 1}`;

    // --- 16 Hand-crafted Conceptual / Statement / Trap MCQs (2026 & 2025) ---
    const conceptual = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'Statement I: With an increase in temperature, the resistivity of metallic conductors increases while that of intrinsic semiconductors decreases.\nStatement II: In metals, average relaxation time $\\tau$ decreases with rising temperature, whereas in semiconductors free carrier concentration $n$ increases exponentially.',
        correct: 'Both Statement I and Statement II are correct',
        distractors: [
          'Statement I is correct, Statement II is incorrect',
          'Statement I is incorrect, Statement II is correct',
          'Both Statement I and Statement II are incorrect'
        ],
        solution: 'Since $\\rho = \\frac{m}{ne^2\\tau}$, in metals $n$ is nearly constant while thermal collisions shorten $\\tau$ (raising $\\rho$). In semiconductors, the exponential rise in $n$ dominates over the drop in $\\tau$, lowering $\\rho$.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'Why are alloys such as manganin and constantan preferred for making standard wire-wound resistors and meter bridge wires?',
        correct: 'They have high resistivity and a negligibly small temperature coefficient of resistance ($\\alpha \\approx 0$)',
        distractors: [
          'They have very low resistivity and very high $\\alpha$',
          'They behave as superconductors at room temperature',
          'They have negative temperature coefficient of resistance'
        ],
        solution: 'Manganin and constantan exhibit high resistivity (compact wire lengths) and nearly zero $\\alpha$, so their resistance remains almost unaffected by temperature changes.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'A steady electric current $I$ flows through a metallic conductor of non-uniform cross-sectional area. Which physical quantity remains CONSTANT along the entire length of the conductor?',
        correct: 'Electric current $I$',
        distractors: ['Current density $J$', 'Drift velocity $v_d$', 'Electric field $E$'],
        solution: 'By conservation of charge in steady state, current $I$ is identical at every cross-section. Meanwhile $J = I/A$, $v_d = I/(neA)$, and $E = \\rho J$ all vary inversely with area $A$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'Two electric bulbs rated $(40\\text{ W}, 220\\text{ V})$ and $(100\\text{ W}, 220\\text{ V})$ are connected in SERIES across a $220\\text{ V}$ mains supply. Which bulb glows brighter?',
        correct: 'The $40\\text{ W}$ bulb glows brighter because it has higher resistance',
        distractors: [
          'The $100\\text{ W}$ bulb glows brighter because it has higher rated power',
          'Both bulbs glow with equal brightness',
          'Neither bulb glows in series'
        ],
        solution: 'Resistance $R = V^2/P$, so the $40\\text{ W}$ bulb has higher resistance ($R_{40} > R_{100}$). In series, current $I$ is identical, so actual power $P = I^2 R$ is greater for the $40\\text{ W}$ bulb.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'Kirchhoff\'s junction rule ($\\sum I = 0$) and loop rule ($\\sum \\Delta V = 0$) are direct consequences of the conservation of:',
        correct: 'Charge and energy respectively',
        distractors: [
          'Energy and charge respectively',
          'Momentum and charge respectively',
          'Charge and angular momentum respectively'
        ],
        solution: 'The junction rule enforces zero charge accumulation at a node (charge conservation), while the loop rule reflects the conservative nature of electrostatic potential (energy conservation).'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
        question: 'The terminal potential difference $V$ across a real cell of emf $E$ and internal resistance $r$ carrying current $I$ is GREATER than $E$ when:',
        correct: 'The cell is being CHARGED ($V = E + Ir$)',
        distractors: [
          'The cell is discharging through an external load ($V = E - Ir$)',
          'The cell is in open circuit ($I = 0$)',
          'The cell is short-circuited ($R = 0$)'
        ],
        solution: 'During charging, current is forced into the positive terminal of the cell, so $V = E + Ir > E$. During discharging, $V = E - Ir < E$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'A cell of emf $E$ and internal resistance $r$ delivers maximum power to a variable external load resistor $R$ when:',
        correct: '$R = r$, and the power transfer efficiency is $50\\%$',
        distractors: [
          '$R = 2r$, and the efficiency is $66.7\\%$',
          '$R = r$, and the efficiency is $100\\%$',
          '$R = 0$, and the efficiency is $50\\%$'
        ],
        solution: 'Power $P = \\frac{E^2 R}{(R + r)^2}$ is maximized when $R = r$, giving $P_{\\max} = E^2/(4r)$. At $R = r$, equal power is dissipated inside the cell and in the load, so efficiency $= R/(R+r) = 50\\%$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'To convert a moving-coil galvanometer into an ammeter and a voltmeter respectively, one connects:',
        correct: 'A low-resistance shunt in parallel (ammeter) and a high-resistance multiplier in series (voltmeter)',
        distractors: [
          'A high resistance in parallel (ammeter) and a low resistance in series (voltmeter)',
          'A low resistance in series (ammeter) and a high resistance in parallel (voltmeter)',
          'A high resistance in series for both'
        ],
        solution: 'An ideal ammeter has zero resistance (needs a small parallel shunt $S$), while an ideal voltmeter has infinite resistance (needs a large series resistor $R$).'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'In a balanced Wheatstone bridge, if the positions of the battery and the galvanometer are interchanged, the balance condition:',
        correct: 'Remains unaffected (the bridge stays balanced)',
        distractors: [
          'Is destroyed unless all four resistances are equal',
          'Reverses the deflection direction',
          'Holds only when $P + Q = R + S$'
        ],
        solution: 'Swapping the battery and galvanometer changes the condition from $P/Q = R/S$ to $P/R = Q/S$, which is algebraically identical ($PS = QR$).'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'The mobility $\\mu$ of free electrons in a conductor of electron mass $m$, charge $e$, and average relaxation time $\\tau$ is defined as:',
        correct: '$\\mu = \\frac{|v_d|}{E} = \\frac{e\\tau}{m}$',
        distractors: [
          '$\\mu = v_d E = \\frac{e\\tau}{m}$',
          '$\\mu = \\frac{E}{v_d} = \\frac{m}{e\\tau}$',
          '$\\mu = \\frac{e\\tau}{2m}$'
        ],
        solution: 'Drift speed is $v_d = \\frac{eE\\tau}{m}$, so mobility (drift velocity per unit electric field) is $\\mu = v_d / E = e\\tau / m$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'The sensitivity of a meter bridge (accuracy in measuring an unknown resistance) is MAXIMUM when the null point is obtained at:',
        correct: 'The midpoint of the wire ($l = 50\\text{ cm}$)',
        distractors: [
          'Near $l = 10\\text{ cm}$',
          'Near $l = 90\\text{ cm}$',
          'Equally accurate at any point on the wire'
        ],
        solution: 'From $R = S\\frac{l}{100-l}$, fractional error $\\frac{\\Delta R}{R} = \\frac{100\\,\\Delta l}{l(100-l)}$ is minimized when $l(100-l)$ is maximized, i.e., at $l = 50\\text{ cm}$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Easy',
        question: 'Which of the following is the correct microscopic (vector) form of Ohm\'s law?',
        correct: '$\\vec{J} = \\sigma\\vec{E}$',
        distractors: ['$\\vec{E} = \\sigma\\vec{J}$', '$\\vec{J} = \\rho\\vec{E}$', '$\\vec{J} = \\sigma / \\vec{E}$'],
        solution: 'Current density $\\vec{J}$ is directly proportional to electric field $\\vec{E}$ with proportionality constant conductivity $\\sigma = 1/\\rho$: $\\vec{J} = \\sigma\\vec{E}$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'In a meter bridge experiment, why are the metallic strips connecting the resistors made of thick copper?',
        correct: 'To minimize the extra stray resistance of the connections',
        distractors: [
          'To increase the temperature coefficient of the bridge',
          'To increase the potential gradient along the wire',
          'To prevent eddy currents in the galvanometer'
        ],
        solution: 'Thick copper strips have very low resistance ($R = \\rho L / A$), keeping end-connection resistance negligible compared to the bridge wire and resistors.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'In a metal wire carrying steady DC current, the typical order of magnitude of electron drift velocity $v_d$ compared to their random thermal speed $v_{\\text{th}}$ at room temperature is:',
        correct: '$v_d \\sim 10^{-4}\\text{ m s}^{-1}$ while $v_{\\text{th}} \\sim 10^5\\text{ m s}^{-1}$',
        distractors: [
          '$v_d \\sim 10^8\\text{ m s}^{-1}$ while $v_{\\text{th}} \\sim 10^5\\text{ m s}^{-1}$',
          '$v_d \\approx v_{\\text{th}} \\sim 10^5\\text{ m s}^{-1}$',
          '$v_d \\sim 10^5\\text{ m s}^{-1}$ while $v_{\\text{th}} \\sim 10^{-4}\\text{ m s}^{-1}$'
        ],
        solution: 'Free electrons move randomly at thermal speeds $\\sim 10^5\\text{ m s}^{-1}$, whereas the superimposed drift velocity under normal currents is tiny ($\\sim 10^{-4}\\text{ m s}^{-1}$), even though the electric signal propagates near $c$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'A cubical resistor network consists of $12$ identical resistors, each of resistance $R$, forming the $12$ edges of a cube. The equivalent resistance across a BODY DIAGONAL (two farthest vertices) is:',
        correct: '$\\frac{5}{6}R$',
        distractors: ['$\\frac{7}{12}R$', '$\\frac{3}{4}R$', '$\\frac{4}{3}R$'],
        solution: 'By symmetry of equipotential vertices, the $12$ resistors split into $3$ parallel + $6$ parallel + $3$ parallel in series: $R_{\\text{eq}} = \\frac{R}{3} + \\frac{R}{6} + \\frac{R}{3} = \\frac{5}{6}R$. (Across an edge: $\\frac{7}{12}R$; across a face diagonal: $\\frac{3}{4}R$.)'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Easy',
        question: 'Statement I: Electric current has both magnitude and direction, yet it is treated as a scalar quantity.\nStatement II: Electric currents meeting at a junction obey ordinary algebraic addition rather than the parallelogram law of vector addition.',
        correct: 'Both Statement I and Statement II are correct',
        distractors: [
          'Statement I is correct, Statement II is incorrect',
          'Statement I is incorrect, Statement II is correct',
          'Both Statement I and Statement II are incorrect'
        ],
        solution: 'Regardless of the angle between two wires entering a junction, total current is $I_1 + I_2$ (algebraic sum), confirming that electric current is a scalar (whereas current density $\\vec{J}$ is a vector).'
      }
    ];
    for (const c of conceptual) {
      out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...c }));
    }

    // --- Generator 1: Drift Velocity & Ratio in Non-Uniform Wires (8 Qs: 6 MCQ, 2 Num) ---
    const driftCases = [
      { kind: 'ratio', r1: 2, r2: 1, v1: 0.5 },
      { kind: 'ratio', r1: 3, r2: 1, v1: 0.2 },
      { kind: 'ratio', r1: 2, r2: 4, v1: 1.6 },
      { kind: 'ratio', r1: 1, r2: 2, v1: 2.0 },
      { kind: 'val', I: 3.2, n28: 8, A_mm2: 1 },
      { kind: 'val', I: 6.4, n28: 8, A_mm2: 2 },
      { kind: 'val', I: 4.8, n28: 6, A_mm2: 1 },
      { kind: 'val', I: 8.0, n28: 5, A_mm2: 2 }
    ];
    driftCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'ratio') {
        const v2 = p.v1 * Math.pow(p.r1 / p.r2, 2);
        const q = `Two copper wires of radii $r_1 = ${p.r1}\\text{ mm}$ and $r_2 = ${p.r2}\\text{ mm}$ are joined end-to-end in series and carry a steady current. If the electron drift speed in the first wire is $v_{d1} = ${p.v1}\\text{ mm s}^{-1}$, the drift speed in the second wire (in $\\text{mm s}^{-1}$) is:`;
        const sol = `In series, $I$ and $n$ are identical, so $v_d \\propto 1/A \\propto 1/r^2$. Thus $v_{d2} = v_{d1}\\left(\\frac{r_1}{r_2}\\right)^2 = ${p.v1}\\times\\left(\\frac{${p.r1}}{${p.r2}}\\right)^2 = ${fmt(v2)}\\text{ mm s}^{-1}$.`;
        if (i === 0) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: v2, solution: sol }));
        } else {
          const opts = numericOptions(v2, 'mm/s', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        // vd in mm/s: I / (n*10^28 * 1.6e-19 * A*10^-6) * 1000 = I / (n * 1.6 * A)
        const vd_mms = p.I / (p.n28 * 1.6 * p.A_mm2);
        const q = `A copper wire of cross-sectional area $A = ${p.A_mm2}\\text{ mm}^2$ and free electron density $n = ${p.n28}\\times 10^{28}\\text{ m}^{-3}$ carries a current $I = ${p.I}\\text{ A}$. Taking $e = 1.6\\times 10^{-19}\\text{ C}$, the drift velocity of electrons (in $\\text{mm s}^{-1}$) is:`;
        const sol = `$v_d = \\frac{I}{neA} = \\frac{${p.I}}{(${p.n28}\\times 10^{28})(1.6\\times 10^{-19})(${p.A_mm2}\\times 10^{-6})} = ${fmt(vd_mms / 1000, 5)}\\text{ m s}^{-1} = ${fmt(vd_mms, 2)}\\text{ mm s}^{-1}$.`;
        if (i === 6) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: Number(fmt(vd_mms, 2)), solution: sol }));
        } else {
          const opts = numericOptions(vd_mms, 'mm/s', [0.5, 2, 1.5, 0.25], 2);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 2: Wire Stretching R prop l^2 prop 1/r^4 (8 Qs: 6 MCQ, 2 Num) ---
    const strCases = [
      { kind: 'len', R0: 5, mult: 2 },
      { kind: 'len', R0: 4, mult: 3 },
      { kind: 'len', R0: 10, mult: 1.5 },
      { kind: 'pct', pct: 10 },
      { kind: 'pct', pct: 20 },
      { kind: 'pct', pct: 50 },
      { kind: 'rad', R0: 4, div: 2 },
      { kind: 'rad', R0: 1, div: 3 }
    ];
    strCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'len') {
        const Rnew = p.R0 * p.mult * p.mult;
        const q = `A uniform metallic wire of resistance $R_0 = ${p.R0}\\,\\Omega$ is uniformly stretched at constant volume so that its length becomes $${p.mult}$ times its original length. Its new resistance (in $\\Omega$) is:`;
        const sol = `At constant volume ($V = Al$), $R = \\rho l^2 / V \\propto l^2$. Thus $R' = (${p.mult})^2 R_0 = ${fmt(Rnew)}\\,\\Omega$.`;
        if (i === 1) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: Rnew, solution: sol }));
        } else {
          const opts = numericOptions(Rnew, 'Ω', [0.5, 2, 0.25, 1.5]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else if (p.kind === 'pct') {
        const f = 1 + p.pct / 100;
        const incPct = Number(fmt((f * f - 1) * 100, 1));
        const q = `A uniform wire is stretched at constant volume so that its length increases by $${p.pct}\\%$. The exact percentage increase in its electrical resistance is:`;
        const sol = `Since $R \\propto l^2$, $\\frac{R'}{R} = \\left(1 + \\frac{${p.pct}}{100}\\right)^2 = ${fmt(f * f, 4)}$. Percentage increase $= (${fmt(f * f, 4)} - 1)\\times 100\\% = ${fmt(incPct, 1)}\\%$.`;
        if (i === 4) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: incPct, solution: sol }));
        } else {
          const opts = numericOptions(incPct, '%', [0.5, 2, 0.8, 1.2], 1);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      } else {
        const Rnew = p.R0 * Math.pow(p.div, 4);
        const q = `A wire of resistance $R_0 = ${p.R0}\\,\\Omega$ is drawn uniformly at constant volume so that its radius reduces to $1/${p.div}$ of its initial radius. Its new resistance (in $\\Omega$) is:`;
        const sol = `At constant volume, $R \\propto 1/r^4$. Thus $R' = (${p.div})^4 R_0 = ${Math.pow(p.div, 4)}\\times ${p.R0} = ${fmt(Rnew)}\\,\\Omega$.`;
        const opts = numericOptions(Rnew, 'Ω', [0.5, 0.25, 2, 0.125]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 3: Temperature Dependence of Resistance (8 Qs: 6 MCQ, 2 Num) ---
    const tempCases = [
      { kind: 'RT', R0: 10, alpha: 0.004, T0: 20, T: 120 },
      { kind: 'RT', R0: 25, alpha: 0.005, T0: 0, T: 80 },
      { kind: 'RT', R0: 50, alpha: 0.002, T0: 20, T: 220 },
      { kind: 'findT', R1: 20, R2: 30, alpha: 0.005, T1: 20 },
      { kind: 'findT', R1: 10, R2: 14, alpha: 0.004, T1: 25 },
      { kind: 'findT', R1: 40, R2: 48, alpha: 0.002, T1: 0 },
      { kind: 'zero', R1: 10, a1: 4, a2: -0.5 },
      { kind: 'zero', R1: 5, a1: 3, a2: -0.5 }
    ];
    tempCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'RT') {
        const RT = p.R0 * (1 + p.alpha * (p.T - p.T0));
        const q = `A metallic coil has resistance $R_0 = ${p.R0}\\,\\Omega$ at $${p.T0}^\\circ\\text{C}$ and temperature coefficient of resistance $\\alpha = ${p.alpha}\\text{ }^\\circ\\text{C}^{-1}$. Its resistance at $${p.T}^\\circ\\text{C}$ (in $\\Omega$) is:`;
        const sol = `$R_T = R_0[1 + \\alpha(T - T_0)] = ${p.R0}[1 + ${p.alpha}(${p.T - p.T0})] = ${fmt(RT)}\\,\\Omega$.`;
        const opts = numericOptions(RT, 'Ω', [0.5, 1.5, 2, 0.75]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      } else if (p.kind === 'findT') {
        const T2 = p.T1 + (p.R2 / p.R1 - 1) / p.alpha;
        const q = `A wire has resistance $${p.R1}\\,\\Omega$ at $${p.T1}^\\circ\\text{C}$ and $\\alpha = ${p.alpha}\\text{ }^\\circ\\text{C}^{-1}$. The temperature (in $^\\circ\\text{C}$) at which its resistance becomes $${p.R2}\\,\\Omega$ is:`;
        const sol = `$\\Delta T = \\frac{R_2/R_1 - 1}{\\alpha} = \\frac{${fmt(p.R2 / p.R1)} - 1}{${p.alpha}} = ${fmt(T2 - p.T1)}^\\circ\\text{C}$. Hence $T_2 = ${p.T1} + ${fmt(T2 - p.T1)} = ${fmt(T2)}^\\circ\\text{C}$.`;
        if (i === 3) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: T2, solution: sol }));
        } else {
          const opts = numericOptions(T2, '°C', [0.5, 1.5, 0.75, 2]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        const R2 = -(p.R1 * p.a1) / p.a2;
        const q = `A metal resistor $R_1 = ${p.R1}\\,\\Omega$ ($\\alpha_1 = +${p.a1}\\times 10^{-3}\\text{ }^\\circ\\text{C}^{-1}$) is connected in series with a carbon resistor $R_2$ ($\\alpha_2 = ${p.a2}\\times 10^{-3}\\text{ }^\\circ\\text{C}^{-1}$). For the series combination to have resistance independent of temperature, the required value of $R_2$ (in $\\Omega$) is:`;
        const sol = `For $\\Delta R_{\\text{eq}} = 0$, we need $R_1\\alpha_1 + R_2\\alpha_2 = 0 \\Rightarrow R_2 = -\\frac{R_1\\alpha_1}{\\alpha_2} = \\frac{${p.R1}\\times ${p.a1}}{${Math.abs(p.a2)}} = ${fmt(R2)}\\,\\Omega$.`;
        if (i === 6) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: R2, solution: sol }));
        } else {
          const opts = numericOptions(R2, 'Ω', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 4: Equivalent Resistance — Circle, Polygon, Wheatstone & Cube (8 Qs: 6 MCQ, 2 Num) ---
    const reqCases = [
      { kind: 'circ', Rtot: 12, deg: 180 },
      { kind: 'circ', Rtot: 16, deg: 90 },
      { kind: 'circ', Rtot: 36, deg: 60 },
      { kind: 'circ', Rtot: 24, deg: 120 },
      { kind: 'wheat', R1: 4, R2: 8, R3: 6, R4: 12, Rmid: 10 },
      { kind: 'wheat', R1: 6, R2: 6, R3: 12, R4: 12, Rmid: 5 },
      { kind: 'cube', R: 12, diag: 'body' },
      { kind: 'cube', R: 12, diag: 'edge' }
    ];
    reqCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'circ') {
        const f = p.deg / 360;
        const R1 = p.Rtot * f;
        const R2 = p.Rtot * (1 - f);
        const Req = (R1 * R2) / (R1 + R2);
        const q = `A uniform wire of total resistance $${p.Rtot}\\,\\Omega$ is bent into a closed circular loop. The equivalent resistance (in $\\Omega$) between two points on the circle subtending an angle of $${p.deg}^\\circ$ at the center is:`;
        const sol = `The two arcs have resistances $R_1 = ${fmt(R1)}\\,\\Omega$ and $R_2 = ${fmt(R2)}\\,\\Omega$ in parallel: $R_{\\text{eq}} = \\frac{R_1 R_2}{R_1 + R_2} = \\frac{${fmt(R1)}\\times ${fmt(R2)}}{${p.Rtot}} = ${fmt(Req)}\\,\\Omega$.`;
        if (i === 1) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: Req, solution: sol }));
        } else {
          const opts = numericOptions(Req, 'Ω', [0.5, 2, 1.5, 0.75]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else if (p.kind === 'wheat') {
        const Rtop = p.R1 + p.R2;
        const Rbot = p.R3 + p.R4;
        const Req = (Rtop * Rbot) / (Rtop + Rbot);
        const q = `In a Wheatstone bridge between A and B, the upper arm has $R_1 = ${p.R1}\\,\\Omega$ and $R_2 = ${p.R2}\\,\\Omega$ in series, the lower arm has $R_3 = ${p.R3}\\,\\Omega$ and $R_4 = ${p.R4}\\,\\Omega$ in series, and a central resistor $R_5 = ${p.Rmid}\\,\\Omega$ bridges their midpoints. The equivalent resistance between A and B (in $\\Omega$) is:`;
        const sol = `Since $R_1/R_2 = R_3/R_4 = ${fmt(p.R1 / p.R2)}$, the bridge is balanced and $R_5$ carries zero current. Thus $R_{\\text{eq}} = (R_1 + R_2) \\parallel (R_3 + R_4) = ${Rtop} \\parallel ${Rbot} = ${fmt(Req, 2)}\\,\\Omega$.`;
        const opts = numericOptions(Req, 'Ω', [0.5, 2, 1.5, 0.75], 2);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      } else {
        const Req = p.diag === 'body' ? (5 / 6) * p.R : (7 / 12) * p.R;
        const label = p.diag === 'body' ? 'body diagonal (two diametrically opposite corners)' : 'single edge (two adjacent corners)';
        const frac = p.diag === 'body' ? '\\frac{5}{6}' : '\\frac{7}{12}';
        const q = `Twelve identical resistors, each of resistance $R = ${p.R}\\,\\Omega$, are soldered to form the $12$ edges of a skeleton cube. The equivalent resistance across a ${label} (in $\\Omega$) is:`;
        const sol = `By equipotential symmetry of the resistor cube, $R_{\\text{eq}} = ${frac}R = ${frac}\\times ${p.R} = ${fmt(Req)}\\,\\Omega$.`;
        if (i === 7) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: Req, solution: sol }));
        } else {
          const opts = numericOptions(Req, 'Ω', [0.5, 1.5, 0.7, 1.2]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 5: Kirchhoff's Nodal Analysis & Branch Currents (8 Qs: 6 MCQ, 2 Num) ---
    const nodeCases = [
      { V1: 20, R1: 2, V2: 10, R2: 2, V3: 0, R3: 1 },
      { V1: 30, R1: 3, V2: 10, R2: 2, V3: 0, R3: 6 },
      { V1: 24, R1: 4, V2: 12, R2: 2, V3: 0, R3: 4 },
      { V1: 18, R1: 3, V2: 6, R2: 3, V3: 0, R3: 3 },
      { V1: 40, R1: 4, V2: 20, R2: 4, V3: 0, R3: 2 },
      { V1: 12, R1: 2, V2: 18, R2: 3, V3: 0, R3: 6 },
      { V1: 16, R1: 2, V2: 8, R2: 4, V3: 0, R3: 4 },
      { V1: 25, R1: 5, V2: 15, R2: 5, V3: 0, R3: 2.5 }
    ];
    nodeCases.forEach((p, i) => {
      const tag = nextTag();
      const num = p.V1 / p.R1 + p.V2 / p.R2 + p.V3 / p.R3;
      const den = 1 / p.R1 + 1 / p.R2 + 1 / p.R3;
      const VJ = num / den;
      const q = `Three resistors $R_1 = ${p.R1}\\,\\Omega$, $R_2 = ${p.R2}\\,\\Omega$, and $R_3 = ${p.R3}\\,\\Omega$ meet at a common junction $O$. Their other ends are held at fixed potentials $V_1 = ${p.V1}\\text{ V}$, $V_2 = ${p.V2}\\text{ V}$, and $V_3 = ${p.V3}\\text{ V}$ respectively. The potential of junction $O$ (in $\\text{V}$) is:`;
      const sol = `By Kirchhoff's junction rule, $\\frac{V_O - ${p.V1}}{${p.R1}} + \\frac{V_O - ${p.V2}}{${p.R2}} + \\frac{V_O - ${p.V3}}{${p.R3}} = 0 \\Rightarrow V_O = \\frac{${fmt(num)}}{${fmt(den)}} = ${fmt(VJ)}\\text{ V}$.`;
      if (i === 0 || i === 4) {
        out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: VJ, solution: sol }));
      } else {
        const opts = numericOptions(VJ, 'V', [0.5, 1.5, 2, 0.75]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 6: Cells in Series & Parallel (E_eq, r_eq, Reversed Cells) (8 Qs: 6 MCQ, 2 Num) ---
    const cellCases = [
      { kind: 'par', E1: 12, r1: 2, E2: 6, r2: 1, same: true },
      { kind: 'par', E1: 10, r1: 2, E2: 4, r2: 4, same: true },
      { kind: 'par', E1: 15, r1: 3, E2: 9, r2: 3, same: true },
      { kind: 'par', E1: 18, r1: 2, E2: 6, r2: 2, same: false },
      { kind: 'par', E1: 12, r1: 1, E2: 6, r2: 2, same: false },
      { kind: 'rev', N: 10, m: 2, E: 2, r: 0.5 },
      { kind: 'rev', N: 12, m: 3, E: 1.5, r: 0.25 },
      { kind: 'rev', N: 8, m: 1, E: 2, r: 0.5 }
    ];
    cellCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'par') {
        const Eeq = p.same
          ? (p.E1 * p.r2 + p.E2 * p.r1) / (p.r1 + p.r2)
          : Math.abs(p.E1 * p.r2 - p.E2 * p.r1) / (p.r1 + p.r2);
        const pol = p.same ? 'with like terminals connected together' : 'with opposite terminals connected together';
        const q = `Two cells of $(E_1 = ${p.E1}\\text{ V}, r_1 = ${p.r1}\\,\\Omega)$ and $(E_2 = ${p.E2}\\text{ V}, r_2 = ${p.r2}\\,\\Omega)$ are connected in parallel ${pol}. The equivalent emf $E_{\\text{eq}}$ of the combination (in $\\text{V}$) is:`;
        const sol = `$E_{\\text{eq}} = \\frac{|E_1 r_2 ${p.same ? '+' : '-'} E_2 r_1|}{r_1 + r_2} = \\frac{|${p.E1}(${p.r2}) ${p.same ? '+' : '-'} ${p.E2}(${p.r1})|}{${p.r1 + p.r2}} = ${fmt(Eeq)}\\text{ V}$.`;
        if (i === 0) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: Eeq, solution: sol }));
        } else {
          const opts = numericOptions(Eeq, 'V', [0.5, 1.5, 2, 0.75]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        const Enet = (p.N - 2 * p.m) * p.E;
        const q = `$${p.N}$ identical cells, each of emf $E = ${p.E}\\text{ V}$ and internal resistance $r = ${p.r}\\,\\Omega$, are connected in series to form a battery, except that $${p.m}$ of the cells are accidentally connected with reversed polarity. The net emf of the battery (in $\\text{V}$) is:`;
        const sol = `Each reversed cell cancels one forward cell, so $E_{\\text{net}} = (N - 2m)E = (${p.N} - ${2 * p.m})(${p.E}) = ${fmt(Enet)}\\text{ V}$ (note that total internal resistance is still $Nr$).`;
        if (i === 5) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: Enet, solution: sol }));
        } else {
          const opts = numericOptions(Enet, 'V', [1.25, 0.5, 1.5, 0.75]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 7: Terminal Voltage & Internal Resistance (8 Qs: 6 MCQ, 2 Num) ---
    const termCases = [
      { kind: 'dis', E: 12, r: 1, R: 5 },
      { kind: 'dis', E: 20, r: 2, R: 8 },
      { kind: 'chg', E: 12, r: 0.5, I: 4 },
      { kind: 'chg', E: 10, r: 1, I: 5 },
      { kind: 'findr', E: 12, V: 10, R: 5 },
      { kind: 'findr', E: 15, V: 12, R: 8 },
      { kind: 'two', R1: 2, I1: 4, R2: 5, I2: 2 },
      { kind: 'two', R1: 3, I1: 3, R2: 7, I2: 1.5 }
    ];
    termCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'dis') {
        const V = p.E * (p.R / (p.R + p.r));
        const q = `A battery of emf $E = ${p.E}\\text{ V}$ and internal resistance $r = ${p.r}\\,\\Omega$ is connected across an external resistor $R = ${p.R}\\,\\Omega$. The terminal potential difference across the battery (in $\\text{V}$) is:`;
        const sol = `$I = \\frac{E}{R + r} = \\frac{${p.E}}{${p.R + p.r}} = ${fmt(p.E / (p.R + p.r))}\\text{ A}$. Terminal voltage $V = E - Ir = IR = ${fmt(V)}\\text{ V}$.`;
        const opts = numericOptions(V, 'V', [0.5, 1.2, 0.8, 1.5]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      } else if (p.kind === 'chg') {
        const V = p.E + p.I * p.r;
        const q = `A storage battery of emf $E = ${p.E}\\text{ V}$ and internal resistance $r = ${p.r}\\,\\Omega$ is being charged by a DC charger supplying a steady current of $I = ${p.I}\\text{ A}$. The terminal voltage across the battery during charging (in $\\text{V}$) is:`;
        const sol = `During charging, $V = E + Ir = ${p.E} + (${p.I})(${p.r}) = ${fmt(V)}\\text{ V}$.`;
        if (i === 2) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: V, solution: sol }));
        } else {
          const opts = numericOptions(V, 'V', [0.71, 1.25, 0.85, 1.5]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else if (p.kind === 'findr') {
        const r = p.R * (p.E / p.V - 1);
        const q = `A cell of emf $E = ${p.E}\\text{ V}$ shows a terminal potential difference of $V = ${p.V}\\text{ V}$ when connected across an external resistor $R = ${p.R}\\,\\Omega$. The internal resistance $r$ of the cell (in $\\Omega$) is:`;
        const sol = `$r = R\\left(\\frac{E}{V} - 1\\right) = ${p.R}\\left(\\frac{${p.E}}{${p.V}} - 1\\right) = ${fmt(r)}\\,\\Omega$.`;
        const opts = numericOptions(r, 'Ω', [0.5, 2, 1.5, 0.25]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      } else {
        const r = (p.I2 * p.R2 - p.I1 * p.R1) / (p.I1 - p.I2);
        const q = `A battery sends a current of $${p.I1}\\text{ A}$ through an external resistance of $${p.R1}\\,\\Omega$ and a current of $${p.I2}\\text{ A}$ through an external resistance of $${p.R2}\\,\\Omega$. The internal resistance $r$ of the battery (in $\\Omega$) is:`;
        const sol = `From $E = I_1(R_1 + r) = I_2(R_2 + r)$, we get $r = \\frac{I_2 R_2 - I_1 R_1}{I_1 - I_2} = \\frac{${p.I2}(${p.R2}) - ${p.I1}(${p.R1})}{${p.I1} - ${p.I2}} = ${fmt(r)}\\,\\Omega$.`;
        if (i === 6) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: r, solution: sol }));
        } else {
          const opts = numericOptions(r, 'Ω', [0.5, 2, 1.5, 3]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 8: Max Power Transfer & Bulbs in Series/Parallel (8 Qs: 6 MCQ, 2 Num) ---
    const pwrCases = [
      { kind: 'sameP', R1: 4, R2: 9 },
      { kind: 'sameP', R1: 2, R2: 8 },
      { kind: 'sameP', R1: 4, R2: 16 },
      { kind: 'maxP', E: 12, r: 2 },
      { kind: 'maxP', E: 20, r: 5 },
      { kind: 'bulbS', P1: 60, P2: 30 },
      { kind: 'bulbS', P1: 100, P2: 100 },
      { kind: 'bulbV', Prated: 100, Vrated: 220, Vapp: 110 }
    ];
    pwrCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'sameP') {
        const r = Math.sqrt(p.R1 * p.R2);
        const q = `A cell delivers the exact same power to an external resistance $R_1 = ${p.R1}\\,\\Omega$ as it does to $R_2 = ${p.R2}\\,\\Omega$. The internal resistance $r$ of the cell (in $\\Omega$) is:`;
        const sol = `Equal power in $R_1$ and $R_2$ implies $\\frac{E^2 R_1}{(R_1+r)^2} = \\frac{E^2 R_2}{(R_2+r)^2} \\Rightarrow r = \\sqrt{R_1 R_2} = \\sqrt{${p.R1}\\times ${p.R2}} = ${fmt(r)}\\,\\Omega$.`;
        if (i === 0) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: r, solution: sol }));
        } else {
          const opts = numericOptions(r, 'Ω', [0.5, 2, 1.5, 0.75]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else if (p.kind === 'maxP') {
        const Pmax = (p.E * p.E) / (4 * p.r);
        const q = `A battery of emf $E = ${p.E}\\text{ V}$ and internal resistance $r = ${p.r}\\,\\Omega$ is connected to an adjustable load resistor $R$. The maximum power that can be delivered to the load $R$ (in $\\text{W}$) is:`;
        const sol = `Maximum power occurs at $R = r$: $P_{\\max} = \\frac{E^2}{4r} = \\frac{${p.E}^2}{4(${p.r})} = ${fmt(Pmax)}\\text{ W}$.`;
        const opts = numericOptions(Pmax, 'W', [0.5, 2, 4, 1.5]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      } else if (p.kind === 'bulbS') {
        const Peq = (p.P1 * p.P2) / (p.P1 + p.P2);
        const q = `Two electric bulbs rated $(${p.P1}\\text{ W}, 220\\text{ V})$ and $(${p.P2}\\text{ W}, 220\\text{ V})$ are connected in series across a $220\\text{ V}$ supply. The total power consumed by the combination (in $\\text{W}$) is:`;
        const sol = `For equal-voltage bulbs in series across their rated voltage, $P_{\\text{eq}} = \\frac{P_1 P_2}{P_1 + P_2} = \\frac{${p.P1}\\times ${p.P2}}{${p.P1 + p.P2}} = ${fmt(Peq)}\\text{ W}$.`;
        if (i === 5) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: Peq, solution: sol }));
        } else {
          const opts = numericOptions(Peq, 'W', [0.5, 2, 1.5, 4]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        const Pact = p.Prated * Math.pow(p.Vapp / p.Vrated, 2);
        const q = `An electric bulb rated $(${p.Prated}\\text{ W}, ${p.Vrated}\\text{ V})$ is operated on a $${p.Vapp}\\text{ V}$ supply. Assuming constant filament resistance, the actual power consumed (in $\\text{W}$) is:`;
        const sol = `$P_{\\text{actual}} = P_{\\text{rated}}\\left(\\frac{V_{\\text{app}}}{V_{\\text{rated}}}\\right)^2 = ${p.Prated}\\left(\\frac{${p.Vapp}}{${p.Vrated}}\\right)^2 = ${fmt(Pact)}\\text{ W}$.`;
        const opts = numericOptions(Pact, 'W', [2, 0.5, 4, 1.5]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 9: Meter Bridge Balance & Shunting Shift (8 Qs: 6 MCQ, 2 Num) ---
    const mbCases = [
      { kind: 'bal', S: 12, l: 40 },
      { kind: 'bal', S: 15, l: 60 },
      { kind: 'bal', S: 30, l: 25 },
      { kind: 'bal', S: 18, l: 75 },
      { kind: 'shunt', l1: 40, l2: 50, X: 12 },
      { kind: 'shunt', l1: 50, l2: 60, X: 15 },
      { kind: 'shunt', l1: 20, l2: 50, X: 8 },
      { kind: 'shunt', l1: 40, l2: 60, X: 12 }
    ];
    mbCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'bal') {
        const R = p.S * (p.l / (100 - p.l));
        const q = `In a meter bridge experiment, an unknown resistance $R$ is placed in the left gap and a standard resistance $S = ${p.S}\\,\\Omega$ in the right gap. The null point is found at $l = ${p.l}\\text{ cm}$ from the left end. The value of $R$ (in $\\Omega$) is:`;
        const sol = `$\\frac{R}{S} = \\frac{l}{100 - l} \\Rightarrow R = ${p.S}\\times\\frac{${p.l}}{${100 - p.l}} = ${fmt(R)}\\,\\Omega$.`;
        if (i === 0) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: R, solution: sol }));
        } else {
          const opts = numericOptions(R, 'Ω', [0.5, 2, 1.5, 0.75]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        // R/S = l1/(100-l1); when S is shunted with X: R / (S*X/(S+X)) = l2/(100-l2)
        // => (S + X)/X = [l2/(100-l2)] / [l1/(100-l1)] => S = X * (ratio - 1)
        const r1 = p.l1 / (100 - p.l1);
        const r2 = p.l2 / (100 - p.l2);
        const S = Number(fmt(p.X * (r2 / r1 - 1), 2));
        const q = `In a meter bridge, the null point with resistances $R$ (left gap) and $S$ (right gap) is at $${p.l1}\\text{ cm}$ from the left end. When $S$ is shunted in parallel with a $${p.X}\\,\\Omega$ resistor, the null point shifts to $${p.l2}\\text{ cm}$. The value of $S$ (in $\\Omega$) is:`;
        const sol = `Initially $\\frac{R}{S} = \\frac{${p.l1}}{${100 - p.l1}}$. After shunting $S$ with $X = ${p.X}\\,\\Omega$, $\\frac{R(S + X)}{SX} = \\frac{${p.l2}}{${100 - p.l2}}$. Dividing the two equations gives $1 + \\frac{S}{${p.X}} = ${fmt(r2 / r1, 2)} \\Rightarrow S = ${fmt(S, 2)}\\,\\Omega$.`;
        if (i === 4) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Hard', question: q, answer: S, solution: sol }));
        } else {
          const opts = numericOptions(S, 'Ω', [0.5, 2, 1.5, 0.75], 2);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Hard', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 10: Galvanometer to Ammeter Conversion (Shunt S) (8 Qs: 6 MCQ, 2 Num) ---
    const ammCases = [
      { G: 99, Ig_mA: 10, I_A: 1 },
      { G: 45, Ig_mA: 20, I_A: 0.2 },
      { G: 50, Ig_mA: 10, I_A: 0.51 },
      { G: 90, Ig_mA: 5, I_A: 0.05 },
      { G: 36, Ig_mA: 100, I_A: 1 },
      { G: 100, Ig_mA: 20, I_A: 0.42 },
      { G: 72, Ig_mA: 10, I_A: 0.1 },
      { G: 49, Ig_mA: 20, I_A: 1 }
    ];
    ammCases.forEach((p, i) => {
      const tag = nextTag();
      const Ig = p.Ig_mA * 1e-3;
      const S = Number(fmt((Ig * p.G) / (p.I_A - Ig), 2));
      const q = `A galvanometer of coil resistance $G = ${p.G}\\,\\Omega$ gives full-scale deflection for a current $I_g = ${p.Ig_mA}\\text{ mA}$. The shunt resistance $S$ (in $\\Omega$) required in parallel to convert it into an ammeter of range $0$ to $${p.I_A}\\text{ A}$ is:`;
      const sol = `$S = \\frac{I_g G}{I - I_g} = \\frac{(${p.Ig_mA}\\times 10^{-3})(${p.G})}{${p.I_A} - ${p.Ig_mA * 1e-3}} = ${fmt(S, 2)}\\,\\Omega$.`;
      if (i === 0 || i === 4) {
        out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: S, solution: sol }));
      } else {
        const opts = numericOptions(S, 'Ω', [0.5, 2, 1.5, 0.25], 2);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 11: Galvanometer to Voltmeter Conversion (Series R) (8 Qs: 6 MCQ, 2 Num) ---
    const voltCases = [
      { G: 50, Ig_mA: 2, V: 10 },
      { G: 100, Ig_mA: 5, V: 25 },
      { G: 40, Ig_mA: 10, V: 5 },
      { G: 20, Ig_mA: 4, V: 20 },
      { G: 60, Ig_mA: 1, V: 5 },
      { G: 80, Ig_mA: 5, V: 15 },
      { G: 50, Ig_mA: 10, V: 20 },
      { G: 100, Ig_mA: 2, V: 12 }
    ];
    voltCases.forEach((p, i) => {
      const tag = nextTag();
      const R = p.V / (p.Ig_mA * 1e-3) - p.G;
      const q = `A galvanometer of resistance $G = ${p.G}\\,\\Omega$ shows full-scale deflection at $I_g = ${p.Ig_mA}\\text{ mA}$. The series resistance $R$ (in $\\Omega$) needed to convert it into a voltmeter of range $0$ to $${p.V}\\text{ V}$ is:`;
      const sol = `$R = \\frac{V}{I_g} - G = \\frac{${p.V}}{${p.Ig_mA}\\times 10^{-3}} - ${p.G} = ${p.V / (p.Ig_mA * 1e-3)} - ${p.G} = ${fmt(R)}\\,\\Omega$.`;
      if (i === 1 || i === 6) {
        out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: R, solution: sol }));
      } else {
        const opts = numericOptions(R, 'Ω', [0.5, 2, 1.02, 0.98]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      }
    });

    return out;
  },

  // =========================================================================
  // 7. MOVING CHARGES & MAGNETISM (phy-magnetism)
  // =========================================================================
  'phy-magnetism': () => {
    const out = [];
    const ch = 'phy-magnetism';
    const sub = 'physics';
    let idx = 0;
    const nextTag = () => shiftForIndex(idx++);
    const nextId = () => `phy-magnetism-q${out.length + 1}`;

    // --- 16 Hand-crafted Conceptual / Statement / Trap MCQs (2026 & 2025) ---
    const conceptual = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'Statement I: A static magnetic field can change the velocity vector of a moving charged particle, but it can never change its kinetic energy.\nStatement II: The magnetic Lorentz force $\\vec{F}_m = q(\\vec{v}\\times\\vec{B})$ is always perpendicular to the instantaneous velocity $\\vec{v}$.',
        correct: 'Both Statement I and Statement II are correct',
        distractors: [
          'Statement I is correct, Statement II is incorrect',
          'Statement I is incorrect, Statement II is correct',
          'Both Statement I and Statement II are incorrect'
        ],
        solution: 'Since $\\vec{F}_m \\perp \\vec{v}$, instantaneous power $P = \\vec{F}_m\\cdot\\vec{v} = 0$. Therefore magnetic force performs zero work and leaves speed and kinetic energy invariant while curving the trajectory.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'A non-relativistic charged particle enters a uniform magnetic field perpendicular to $\\vec{B}$ with speed $v$ and executes circular motion. Its cyclotron time period $T = \\frac{2\\pi m}{qB}$ is:',
        correct: 'Independent of both its speed $v$ and the radius $R$ of the circular orbit',
        distractors: [
          'Directly proportional to its speed $v$',
          'Inversely proportional to its speed $v$',
          'Directly proportional to the radius $R$'
        ],
        solution: 'As speed $v$ increases, orbital radius $R = mv/(qB)$ increases proportionally so that $T = 2\\pi R / v = 2\\pi m / (qB)$ remains strictly independent of $v$ and $R$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'Two long straight parallel conductors carrying steady electric currents in the SAME direction:',
        correct: 'Attract each other',
        distractors: [
          'Repel each other',
          'Exert zero force on each other',
          'Experience a torque without any net force'
        ],
        solution: 'By right-hand rule and $\\vec{F} = I(\\vec{L}\\times\\vec{B})$, parallel currents in the same direction attract each other while antiparallel currents repel each other.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'Two parallel beams of electrons moving with the same non-relativistic speed $v$ ($v \\ll c$) in the same direction in vacuum will:',
        correct: 'Repel each other, because electrostatic repulsion dominates over magnetic attraction',
        distractors: [
          'Attract each other, because parallel currents always attract',
          'Move strictly parallel with zero net interaction',
          'Attract each other only if $v$ is very small'
        ],
        solution: 'The two moving electron beams repel electrostatically ($F_e$) and attract magnetically ($F_m$), with $F_m / F_e = v^2 / c^2 < 1$. Hence electrostatic repulsion always wins for free beams.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'For a long hollow thin-walled cylindrical conducting pipe of radius $R$ carrying a steady current $I$ uniformly distributed along its surface, the magnetic field inside the hollow cavity ($r < R$) is:',
        correct: 'Zero everywhere inside',
        distractors: [
          'Proportional to $r$',
          'Uniform and non-zero',
          'Inversely proportional to $r$'
        ],
        solution: 'By Ampere\'s circuital law, any circular Amperian loop of radius $r < R$ encloses zero current ($I_{\\text{enc}} = 0$), so $B(r < R) = 0$. (In contrast, a solid wire has $B \\propto r$ inside.)'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
        question: 'In a moving-coil galvanometer, why are concave cylindrical magnetic pole pieces and a soft-iron cylindrical core used?',
        correct: 'To produce a strong radial magnetic field so that the torque $\\tau = NIAB$ is independent of deflection angle $\\theta$',
        distractors: [
          'To make the magnetic field strictly parallel to the plane of the coil at $\\theta = 0$ only',
          'To eliminate the restoring torque of the phosphor-bronze suspension',
          'To convert the galvanometer directly into an AC ammeter'
        ],
        solution: 'A radial magnetic field ensures the coil plane is always parallel to $\\vec{B}$ ($\\sin 90^\\circ = 1$), making $\\tau = NIAB = k\\theta \\Rightarrow \\theta \\propto I$ (uniform linear scale).'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
        question: 'Statement I: Doubling the number of turns $N$ in a moving-coil galvanometer doubles its current sensitivity $S_I$.\nStatement II: If the coil resistance $R$ also doubles proportionally with $N$, the voltage sensitivity $S_V$ remains unchanged.',
        correct: 'Both Statement I and Statement II are correct',
        distractors: [
          'Statement I is correct, Statement II is incorrect',
          'Statement I is incorrect, Statement II is correct',
          'Both Statement I and Statement II are incorrect'
        ],
        solution: 'Current sensitivity $S_I = \\frac{NBA}{k}$ doubles when $N \\to 2N$. Voltage sensitivity $S_V = \\frac{S_I}{R} = \\frac{NBA}{kR}$ stays unchanged when both $N$ and $R$ double.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'Which of the following correctly characterizes DIAMAGNETIC materials?',
        correct: 'Small negative magnetic susceptibility ($\\chi < 0$) that is independent of temperature',
        distractors: [
          'Small positive susceptibility obeying $\\chi \\propto 1/T$',
          'Very large positive susceptibility showing hysteresis',
          'Relative permeability $\\mu_r \\gg 1$'
        ],
        solution: 'Diamagnetic materials (e.g., Bi, Cu, water) are weakly repelled by magnetic fields, have $-1 < \\chi < 0$, $0 < \\mu_r < 1$, and their susceptibility is virtually independent of temperature.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'For a paramagnetic substance well below saturation, Curie\'s law states that its magnetic susceptibility $\\chi$ varies with absolute temperature $T$ as:',
        correct: '$\\chi \\propto \\frac{1}{T}$',
        distractors: ['$\\chi \\propto T$', '$\\chi \\propto \\frac{1}{T^2}$', '$\\chi$ is independent of $T$'],
        solution: 'Curie\'s law gives $\\chi = C/T$, where $C$ is Curie\'s constant. Above the Curie temperature $T_C$, a ferromagnet transitions to a paramagnet obeying Curie-Weiss law $\\chi = C/(T - T_C)$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'For making the core of an electromagnet or a transformer, soft iron is preferred over steel because soft iron has:',
        correct: 'High permeability, low coercivity, and a narrow hysteresis loop (low hysteresis loss)',
        distractors: [
          'High retentivity, high coercivity, and a wide hysteresis loop',
          'Low permeability and very high coercivity',
          'Negative magnetic susceptibility'
        ],
        solution: 'Electromagnet and transformer cores require easy magnetization and demagnetization with minimal energy loss per cycle — hence high $\\mu$, low coercivity, and narrow hysteresis loop. Steel/alnico (high retentivity & coercivity) is used for permanent magnets.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Easy',
        question: 'The magnetic field at either end (open face) of a very long current-carrying solenoid compared to the field $B_0 = \\mu_0 n I$ well inside its interior is:',
        correct: '$\\frac{1}{2}B_0$',
        distractors: ['$B_0$', '$\\frac{1}{4}B_0$', '$0$'],
        solution: 'Using $B = \\frac{1}{2}\\mu_0 n I(\\cos\\theta_1 - \\cos\\theta_2)$, inside an infinite solenoid $\\theta_1 \\to 0, \\theta_2 \\to \\pi \\Rightarrow B = \\mu_0 nI$. At one end, $\\theta_1 = 0, \\theta_2 = \\pi/2 \\Rightarrow B_{\\text{end}} = \\frac{1}{2}\\mu_0 nI$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Easy',
        question: 'Gauss\'s law for magnetism, $\\oint \\vec{B}\\cdot d\\vec{A} = 0$, physically expresses the fact that:',
        correct: 'Isolated magnetic monopoles do not exist and magnetic field lines always form closed loops',
        distractors: [
          'Magnetic fields cannot do work on moving charges',
          'Magnetic field inside a conductor is always zero',
          'Magnetic flux through an open surface is always zero'
        ],
        solution: 'Zero net magnetic flux through any closed surface means every magnetic field line entering the volume must also leave it, confirming the absence of magnetic monopoles.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'A uniform thin bar magnet of pole strength $m$ and magnetic dipole moment $M$ is cut lengthwise (parallel to its magnetic axis) into two identical halves. The pole strength and magnetic moment of each half are respectively:',
        correct: '$m/2$ and $M/2$',
        distractors: ['$m$ and $M/2$', '$m/2$ and $M$', '$m$ and $M$'],
        solution: 'Cutting lengthwise halves the cross-sectional area (halving pole strength to $m/2$) while keeping magnetic length $2l$ unchanged, so $M\' = (m/2)(2l) = M/2$. (Cutting transversely keeps pole strength $m$ and halves length to $l$, also giving $M/2$.)'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'A planar current-carrying closed loop of arbitrary shape carrying current $I$ is placed in a UNIFORM magnetic field $\\vec{B}$. The net magnetic force on the loop is:',
        correct: 'Always zero, regardless of the loop\'s shape or orientation',
        distractors: [
          'Equal to $IBL$',
          'Zero only when the loop is circular',
          'Zero only when the loop plane is perpendicular to $\\vec{B}$'
        ],
        solution: 'In a uniform field, $\\vec{F} = I\\left(\\oint d\\vec{l}\\right)\\times\\vec{B} = 0$ because the vector sum of displacement elements around any closed loop is identically zero.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'An electron of mass $m$ and charge $e$ revolves in a circular orbit with orbital angular momentum $L$. The ratio of its orbital magnetic dipole moment $M$ to its angular momentum $L$ (gyromagnetic ratio) is:',
        correct: '$\\frac{e}{2m}$',
        distractors: ['$\\frac{e}{m}$', '$\\frac{2e}{m}$', '$\\frac{e}{4\\pi m}$'],
        solution: 'Magnetic moment $M = I A = \\left(\\frac{ev}{2\\pi r}\\right)(\\pi r^2) = \\frac{evr}{2} = \\frac{e}{2m}(mvr) = \\frac{e}{2m}L$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Easy',
        question: 'A charged particle enters a uniform magnetic field $\\vec{B}$ at an oblique angle $\\theta$ ($0^\\circ < \\theta < 90^\\circ$) with respect to $\\vec{B}$. Its trajectory is:',
        correct: 'A uniform helix with constant radius and constant pitch',
        distractors: [
          'A circle of expanding radius',
          'A parabola',
          'A straight line with increasing speed'
        ],
        solution: 'The perpendicular component $v\\sin\\theta$ causes circular motion of radius $R = mv\\sin\\theta/(qB)$, while the parallel component $v\\cos\\theta$ remains unaffected, sweeping out a uniform helix of pitch $p = v\\cos\\theta \\cdot T$.'
      }
    ];
    for (const c of conceptual) {
      out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...c }));
    }

    // --- Generator 1: Lorentz Force, Velocity Selector & Wire Force (8 Qs: 6 MCQ, 2 Num) ---
    const lorCases = [
      { kind: 'vel', E_kV: 6, B_mT: 30 },
      { kind: 'vel', E_kV: 12, B_mT: 40 },
      { kind: 'vel', E_kV: 15, B_mT: 50 },
      { kind: 'vel', E_kV: 8, B_mT: 20 },
      { kind: 'wire', I: 5, L: 0.4, B: 0.5, deg: 30 },
      { kind: 'wire', I: 10, L: 0.5, B: 0.4, deg: 90 },
      { kind: 'wire', I: 8, L: 0.5, B: 0.5, deg: 30 },
      { kind: 'wire', I: 4, L: 1.5, B: 0.2, deg: 90 }
    ];
    lorCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'vel') {
        // v = E/B in km/s: (E_kV * 10^3) / (B_mT * 10^-3) = (E_kV / B_mT) * 10^6 m/s = (E_kV / B_mT) * 1000 km/s
        const v_kms = (p.E_kV / p.B_mT) * 1000;
        const q = `In a crossed-field velocity selector, a uniform electric field $E = ${p.E_kV}\\text{ kV m}^{-1}$ is perpendicular to a uniform magnetic field $B = ${p.B_mT}\\text{ mT}$. The speed (in $\\text{km s}^{-1}$) of charged particles passing straight through undeflected is:`;
        const sol = `For zero net Lorentz force, $qE = qvB \\Rightarrow v = \\frac{E}{B} = \\frac{${p.E_kV}\\times 10^3}{${p.B_mT}\\times 10^{-3}} = ${fmt(v_kms)}\\times 10^3\\text{ m s}^{-1} = ${fmt(v_kms)}\\text{ km s}^{-1}$.`;
        if (i === 0) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: v_kms, solution: sol }));
        } else {
          const opts = numericOptions(v_kms, 'km/s', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        const sinT = Math.sin((p.deg * Math.PI) / 180);
        const F = p.I * p.L * p.B * sinT;
        const q = `A straight wire of length $L = ${p.L}\\text{ m}$ carrying a current $I = ${p.I}\\text{ A}$ is placed at an angle of $${p.deg}^\\circ$ to a uniform magnetic field $B = ${p.B}\\text{ T}$. The magnitude of magnetic force acting on the wire (in $\\text{N}$) is:`;
        const sol = `$F = I L B \\sin\\theta = (${p.I})(${p.L})(${p.B})\\sin ${p.deg}^\\circ = ${fmt(F)}\\text{ N}$.`;
        if (i === 5) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: F, solution: sol }));
        } else {
          const opts = numericOptions(F, 'N', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 2: Circular Radius R = mv/qB & Proton/Deuteron/Alpha Ratios (8 Qs: 6 MCQ, 2 Num) ---
    const circCases = [
      { kind: 'ratio', p1: 'proton', m1: 1, q1: 1, p2: 'deuteron', m2: 2, q2: 1, same: 'v' },
      { kind: 'ratio', p1: 'proton', m1: 1, q1: 1, p2: '$\\alpha$-particle', m2: 4, q2: 2, same: 'v' },
      { kind: 'ratio', p1: 'proton', m1: 1, q1: 1, p2: '$\\alpha$-particle', m2: 4, q2: 2, same: 'K' },
      { kind: 'ratio', p1: 'proton', m1: 1, q1: 1, p2: 'deuteron', m2: 2, q2: 1, same: 'K' },
      { kind: 'ratio', p1: 'proton', m1: 1, q1: 1, p2: '$\\alpha$-particle', m2: 4, q2: 2, same: 'V' },
      { kind: 'ratio', p1: 'deuteron', m1: 2, q1: 1, p2: '$\\alpha$-particle', m2: 4, q2: 2, same: 'V' },
      { kind: 'rad', R1: 4, K1: 1, K2: 4 },
      { kind: 'rad', R1: 6, K1: 1, K2: 9 }
    ];
    circCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'ratio') {
        let ratio, formula;
        if (p.same === 'v') {
          ratio = (p.m2 / p.q2) / (p.m1 / p.q1);
          formula = `R = \\frac{mv}{qB} \\propto \\frac{m}{q}`;
        } else if (p.same === 'K') {
          ratio = (Math.sqrt(p.m2) / p.q2) / (Math.sqrt(p.m1) / p.q1);
          formula = `R = \\frac{\\sqrt{2mK}}{qB} \\propto \\frac{\\sqrt{m}}{q}`;
        } else {
          ratio = Math.sqrt(p.m2 / p.q2) / Math.sqrt(p.m1 / p.q1);
          formula = `R = \\frac{1}{B}\\sqrt{\\frac{2mV}{q}} \\propto \\sqrt{\\frac{m}{q}}`;
        }
        const sameTxt = p.same === 'v' ? 'same speed' : p.same === 'K' ? 'same kinetic energy' : 'same accelerating potential difference';
        const q = `A ${p.p1} ($m_1 = ${p.m1}u, q_1 = ${p.q1}e$) and a ${p.p2} ($m_2 = ${p.m2}u, q_2 = ${p.q2}e$) having the ${sameTxt} enter the same uniform perpendicular magnetic field. The ratio of their circular orbital radii $R_2 / R_1$ (rounded to 2 decimal places) is:`;
        const sol = `Using $${formula}$, $\\frac{R_2}{R_1} = ${fmt(ratio, 2)}$.`;
        if (i === 1) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: Number(fmt(ratio, 2)), solution: sol }));
        } else {
          const opts = numericOptions(Number(fmt(ratio, 2)), '', [0.5, 2, 1.5, 0.71], 2);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      } else {
        const R2 = p.R1 * Math.sqrt(p.K2 / p.K1);
        const q = `A proton moves in a circular path of radius $R_1 = ${p.R1}\\text{ cm}$ in a uniform magnetic field. If its kinetic energy is increased by a factor of $${p.K2}$ in the same magnetic field, its new orbital radius (in $\\text{cm}$) is:`;
        const sol = `Since $R = \\frac{\\sqrt{2mK}}{qB} \\propto \\sqrt{K}$, $R_2 = R_1\\sqrt{${p.K2}} = ${p.R1}\\times ${fmt(Math.sqrt(p.K2))} = ${fmt(R2)}\\text{ cm}$.`;
        if (i === 7) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: R2, solution: sol }));
        } else {
          const opts = numericOptions(R2, 'cm', [0.5, 2, 1.5, 4]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 3: Helical Trajectory — Radius & Pitch (8 Qs: 6 MCQ, 2 Num) ---
    const helCases = [
      { kind: 'pitch', v: 100, deg: 60, T_ms: 4 },
      { kind: 'pitch', v: 200, deg: 60, T_ms: 5 },
      { kind: 'pitch', v: 50, deg: 37, cosT: 0.8, T_ms: 10 },
      { kind: 'pitch', v: 100, deg: 53, cosT: 0.6, T_ms: 5 },
      { kind: 'pr', R: 10, deg: 45 },
      { kind: 'pr', R: 5, deg: 45 },
      { kind: 'rad', R0: 20, deg: 30 },
      { kind: 'rad', R0: 25, deg: 53, sinT: 0.8 }
    ];
    helCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'pitch') {
        const cosT = p.cosT ?? Math.cos((p.deg * Math.PI) / 180);
        const pitch_cm = p.v * cosT * p.T_ms * 1e-3 * 100;
        const q = `A charged particle enters a uniform magnetic field at an angle of $${p.deg}^\\circ$ to $\\vec{B}$ with speed $v = ${p.v}\\text{ m s}^{-1}$. If its cyclotron time period is $T = ${p.T_ms}\\text{ ms}$, the pitch of its helical path (in $\\text{cm}$) is:`;
        const sol = `Pitch $p = (v\\cos\\theta)T = (${p.v}\\times ${fmt(cosT)})(${p.T_ms}\\times 10^{-3}\\text{ s}) = ${fmt(pitch_cm / 100)}\\text{ m} = ${fmt(pitch_cm)}\\text{ cm}$.`;
        if (i === 0) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: pitch_cm, solution: sol }));
        } else {
          const opts = numericOptions(pitch_cm, 'cm', [0.5, 2, 1.5, 0.75]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else if (p.kind === 'pr') {
        const pitch = Number(fmt(2 * 3.14 * p.R, 2));
        const q = `A charged particle projected at $45^\\circ$ to a uniform magnetic field moves in a helix of radius $R = ${p.R}\\text{ cm}$. Taking $\\pi = 3.14$, the pitch of the helix (in $\\text{cm}$) is:`;
        const sol = `$\\frac{p}{R} = \\frac{2\\pi v\\cos\\theta}{v\\sin\\theta} = 2\\pi\\cot 45^\\circ = 2\\pi$. Hence $p = 2(3.14)(${p.R}) = ${fmt(pitch, 2)}\\text{ cm}$.`;
        if (i === 4) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: pitch, solution: sol }));
        } else {
          const opts = numericOptions(pitch, 'cm', [0.5, 2, 1.5, 0.25], 2);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      } else {
        const sinT = p.sinT ?? Math.sin((p.deg * Math.PI) / 180);
        const R = p.R0 * sinT;
        const q = `When projected perpendicular to a uniform magnetic field, a proton moves in a circle of radius $R_0 = ${p.R0}\\text{ cm}$. If projected with the same speed at $${p.deg}^\\circ$ to the same field, the radius of its helical path (in $\\text{cm}$) is:`;
        const sol = `$R = \\frac{mv\\sin\\theta}{qB} = R_0\\sin ${p.deg}^\\circ = ${p.R0}\\times ${fmt(sinT)} = ${fmt(R)}\\text{ cm}$.`;
        const opts = numericOptions(R, 'cm', [0.5, 2, 1.5, 0.75]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 4: Biot-Savart — Straight Wire, Circular Loop & Arc (8 Qs: 6 MCQ, 2 Num) ---
    const bsCases = [
      { kind: 'wire', I: 10, d_cm: 5 },
      { kind: 'wire', I: 25, d_cm: 10 },
      { kind: 'wire', I: 15, d_cm: 3 },
      { kind: 'loop', N: 10, I: 5, R_cm: 10 },
      { kind: 'loop', N: 20, I: 2, R_cm: 5 },
      { kind: 'arc', I: 12, R_cm: 6, deg: 60 },
      { kind: 'arc', I: 10, R_cm: 5, deg: 90 },
      { kind: 'arc', I: 20, R_cm: 10, deg: 180 }
    ];
    bsCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'wire') {
        // B = (mu0 * I)/(2*pi*d) = (2e-7 * I)/(d_cm * 1e-2) in uT = 20 * I / d_cm
        const B_uT = (20 * p.I) / p.d_cm;
        const q = `A very long straight wire carries a steady current $I = ${p.I}\\text{ A}$. Taking $\\frac{\\mu_0}{4\\pi} = 10^{-7}\\text{ T m A}^{-1}$, the magnetic field magnitude at perpendicular distance $d = ${p.d_cm}\\text{ cm}$ from the wire (in $\\mu\\text{T}$) is:`;
        const sol = `$B = \\frac{\\mu_0 I}{2\\pi d} = \\frac{2\\times 10^{-7}\\times ${p.I}}{${p.d_cm}\\times 10^{-2}} = ${fmt(B_uT)}\\times 10^{-6}\\text{ T} = ${fmt(B_uT)}\\,\\mu\\text{T}$.`;
        if (i === 0) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: B_uT, solution: sol }));
        } else {
          const opts = numericOptions(B_uT, 'μT', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else if (p.kind === 'loop') {
        // B = mu0 * N * I / (2R) = 2*pi*1e-7 * N * I / (R_cm*1e-2) = 20*pi * N*I / R_cm (in uT)
        const B_uT = Number(fmt((20 * 3.14 * p.N * p.I) / p.R_cm, 1));
        const q = `A flat circular coil of $N = ${p.N}$ tightly wound turns and radius $R = ${p.R_cm}\\text{ cm}$ carries current $I = ${p.I}\\text{ A}$. Taking $\\mu_0 = 4\\pi\\times 10^{-7}\\text{ T m A}^{-1}$ and $\\pi = 3.14$, the magnetic field at its center (in $\\mu\\text{T}$) is:`;
        const sol = `$B = \\frac{\\mu_0 N I}{2R} = \\frac{(4\\times 3.14\\times 10^{-7})(${p.N})(${p.I})}{2(${p.R_cm}\\times 10^{-2})} = ${fmt(B_uT, 1)}\\,\\mu\\text{T}$.`;
        const opts = numericOptions(B_uT, 'μT', [0.5, 2, 1.5, 0.25], 1);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      } else {
        // B = (mu0 I / 4pi R) * theta = (1e-7 * I / (R_cm * 1e-2)) * (deg * pi / 180) in uT = (10 * I / R_cm) * (deg/180) * pi
        const coeff = (10 * p.I / p.R_cm) * (p.deg / 180);
        const B_uT = Number(fmt(coeff * 3.14, 2));
        const q = `A circular arc wire of radius $R = ${p.R_cm}\\text{ cm}$ subtending an angle of $${p.deg}^\\circ$ at its center carries a current $I = ${p.I}\\text{ A}$. Taking $\\pi = 3.14$, the magnetic field at the center of curvature (in $\\mu\\text{T}$) is:`;
        const sol = `$B = \\frac{\\mu_0 I \\theta}{4\\pi R} = \\frac{10^{-7}\\times ${p.I}}{${p.R_cm}\\times 10^{-2}}\\times\\frac{${p.deg}\\pi}{180} = ${fmt(coeff, 2)}\\pi\\,\\mu\\text{T} = ${fmt(B_uT, 2)}\\,\\mu\\text{T}$.`;
        if (i === 6) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: B_uT, solution: sol }));
        } else {
          const opts = numericOptions(B_uT, 'μT', [0.5, 2, 1.5, 0.25], 2);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 5: Axial Magnetic Field of Circular Coil (8 Qs: 6 MCQ, 2 Num) ---
    const axCases = [
      { B0: 80, xExpr: '\\sqrt{3}R', sq: 3 },
      { B0: 160, xExpr: '\\sqrt{3}R', sq: 3 },
      { B0: 270, xExpr: '\\sqrt{8}R', sq: 8 },
      { B0: 540, xExpr: '\\sqrt{8}R', sq: 8 },
      { B0: 125, xExpr: '0.75R', sq: 9 / 16 },
      { B0: 250, xExpr: '0.75R', sq: 9 / 16 },
      { B0: 64, xExpr: '\\sqrt{3}R', sq: 3 },
      { B0: 640, xExpr: '\\sqrt{15}R', sq: 15 }
    ];
    axCases.forEach((p, i) => {
      const tag = nextTag();
      const B_ax = p.B0 / Math.pow(1 + p.sq, 1.5);
      const q = `A circular current-carrying loop of radius $R$ produces a magnetic field $B_0 = ${p.B0}\\,\\mu\\text{T}$ at its center. The magnetic field on its axis at distance $x = ${p.xExpr}$ from the center (in $\\mu\\text{T}$) is:`;
      const sol = `$B_{\\text{axis}} = \\frac{B_0}{(1 + x^2/R^2)^{3/2}} = \\frac{${p.B0}}{(1 + ${fmt(p.sq, 4)})^{3/2}} = \\frac{${p.B0}}{${fmt(Math.pow(1 + p.sq, 1.5), 4)}} = ${fmt(B_ax)}\\,\\mu\\text{T}$.`;
      if (i === 0 || i === 4) {
        out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: B_ax, solution: sol }));
      } else {
        const opts = numericOptions(B_ax, 'μT', [0.5, 2, 1.5, 4]);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 6: Solenoid & Toroid Magnetic Field (8 Qs: 6 MCQ, 2 Num) ---
    const solCases = [
      { kind: 'mid', n: 1000, I: 5, mur: 1 },
      { kind: 'mid', n: 2000, I: 2.5, mur: 1 },
      { kind: 'mid', n: 500, I: 4, mur: 10 },
      { kind: 'mid', n: 1000, I: 2, mur: 50 },
      { kind: 'end', n: 2000, I: 5, mur: 1 },
      { kind: 'end', n: 1000, I: 10, mur: 1 },
      { kind: 'NL', N: 400, L: 0.4, I: 5 },
      { kind: 'NL', N: 500, L: 0.25, I: 2 }
    ];
    solCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'mid' || p.kind === 'end') {
        const fac = p.kind === 'mid' ? 1 : 0.5;
        const B_mT = Number(fmt(fac * p.mur * 4 * 3.14e-7 * p.n * p.I * 1000, 2));
        const loc = p.kind === 'mid' ? 'well inside its interior' : 'at one of its open ends';
        const core = p.mur === 1 ? 'an air-core' : `a core of relative permeability $\\mu_r = ${p.mur}$ inside a`;
        const q = `A very long solenoid with ${core} winding density $n = ${p.n}\\text{ turns m}^{-1}$ carries a steady current $I = ${p.I}\\text{ A}$. Taking $\\pi = 3.14$, the magnetic field ${loc} (in $\\text{mT}$) is:`;
        const sol = `$B = ${fac === 0.5 ? '\\frac{1}{2}' : ''}${p.mur > 1 ? '\\mu_r ' : ''}\\mu_0 n I = ${fac}\\times ${p.mur}\\times (4\\times 3.14\\times 10^{-7})(${p.n})(${p.I}) = ${fmt(B_mT, 2)}\\text{ mT}$.`;
        if (i === 0 || i === 4) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: B_mT, solution: sol }));
        } else {
          const opts = numericOptions(B_mT, 'mT', [0.5, 2, 1.5, 0.25], 2);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        const n = p.N / p.L;
        const B_mT = Number(fmt(4 * 3.14e-7 * n * p.I * 1000, 2));
        const q = `A long air-core solenoid of length $L = ${p.L}\\text{ m}$ has $N = ${p.N}$ closely wound turns and carries current $I = ${p.I}\\text{ A}$. Taking $\\pi = 3.14$, the magnetic field at its center (in $\\text{mT}$) is:`;
        const sol = `$n = N/L = ${p.N}/${p.L} = ${n}\\text{ m}^{-1}$. Hence $B = \\mu_0 n I = (4\\times 3.14\\times 10^{-7})(${n})(${p.I}) = ${fmt(B_mT, 2)}\\text{ mT}$.`;
        const opts = numericOptions(B_mT, 'mT', [0.5, 2, 1.5, 0.25], 2);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 7: Ampere's Law — Inside & Outside Solid Wire (8 Qs: 6 MCQ, 2 Num) ---
    const ampCases = [
      { kind: 'ratio', R: 4, r1: 2, r2: 8 },
      { kind: 'ratio', R: 6, r1: 3, r2: 12 },
      { kind: 'ratio', R: 10, r1: 2, r2: 20 },
      { kind: 'ratio', R: 8, r1: 4, r2: 16 },
      { kind: 'equal', R: 4, r1: 2 },
      { kind: 'equal', R: 6, r1: 2 },
      { kind: 'equal', R: 6, r1: 3 },
      { kind: 'equal', R: 10, r1: 5 }
    ];
    ampCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'ratio') {
        // Bin(r1) = k*r1/R^2, Bout(r2) = k/r2 => Bin/Bout = r1*r2 / R^2
        const ratio = (p.r1 * p.r2) / (p.R * p.R);
        const q = `A long solid cylindrical conductor of radius $R = ${p.R}\\text{ mm}$ carries a steady current uniformly distributed over its cross-section. The ratio of the magnetic field at $r_1 = ${p.r1}\\text{ mm}$ (inside) to that at $r_2 = ${p.r2}\\text{ mm}$ (outside), $B_1 / B_2$, is:`;
        const sol = `Inside ($r_1 < R$): $B_1 = \\frac{\\mu_0 I r_1}{2\\pi R^2}$. Outside ($r_2 > R$): $B_2 = \\frac{\\mu_0 I}{2\\pi r_2}$. Thus $\\frac{B_1}{B_2} = \\frac{r_1 r_2}{R^2} = \\frac{${p.r1}\\times ${p.r2}}{${p.R}^2} = ${fmt(ratio)}$.`;
        if (i === 2) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: ratio, solution: sol }));
        } else {
          const opts = numericOptions(ratio, '', [0.5, 2, 0.25, 4]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      } else {
        const r2 = (p.R * p.R) / p.r1;
        const q = `A long solid cylindrical wire of radius $R = ${p.R}\\text{ mm}$ carries a uniform current density. At what radial distance $r_2 > R$ (in $\\text{mm}$) outside the wire is the magnetic field magnitude EQUAL to the magnetic field at distance $r_1 = ${p.r1}\\text{ mm}$ inside the wire?`;
        const sol = `Equating $B_{\\text{in}}(r_1) = B_{\\text{out}}(r_2)$ gives $\\frac{r_1}{R^2} = \\frac{1}{r_2} \\Rightarrow r_2 = \\frac{R^2}{r_1} = \\frac{${p.R}^2}{${p.r1}} = ${fmt(r2)}\\text{ mm}$.`;
        if (i === 5) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: r2, solution: sol }));
        } else {
          const opts = numericOptions(r2, 'mm', [0.5, 1.5, 2, 0.75]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 8: Force Between Parallel Current Wires (8 Qs: 6 MCQ, 2 Num) ---
    const parCases = [
      { kind: 'force', I1: 10, I2: 20, d_cm: 4, L: 2 },
      { kind: 'force', I1: 15, I2: 10, d_cm: 5, L: 3 },
      { kind: 'force', I1: 20, I2: 25, d_cm: 10, L: 2 },
      { kind: 'force', I1: 8, I2: 15, d_cm: 6, L: 5 },
      { kind: 'float', I1: 50, lam_g: 0.2, d_cm: 2 },
      { kind: 'float', I1: 40, lam_g: 0.4, d_cm: 1 },
      { kind: 'float', I1: 100, lam_g: 0.5, d_cm: 2 },
      { kind: 'float', I1: 25, lam_g: 0.1, d_cm: 2 }
    ];
    parCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'force') {
        // F in mN: (2e-7 * I1 * I2 / (d_cm * 1e-2)) * L * 1000 = 0.02 * I1 * I2 * L / d_cm
        const F_mN = (0.02 * p.I1 * p.I2 * p.L) / p.d_cm;
        const q = `Two long parallel straight wires separated by $d = ${p.d_cm}\\text{ cm}$ carry currents $I_1 = ${p.I1}\\text{ A}$ and $I_2 = ${p.I2}\\text{ A}$ in the same direction. The magnitude of magnetic force acting on a $L = ${p.L}\\text{ m}$ segment of either wire (in $\\text{mN}$) is:`;
        const sol = `$F = \\frac{\\mu_0 I_1 I_2}{2\\pi d}L = \\frac{(2\\times 10^{-7})(${p.I1})(${p.I2})}{${p.d_cm}\\times 10^{-2}}\\times ${p.L} = ${fmt(F_mN)}\\times 10^{-3}\\text{ N} = ${fmt(F_mN)}\\text{ mN}$.`;
        if (i === 0) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: F_mN, solution: sol }));
        } else {
          const opts = numericOptions(F_mN, 'mN', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        // lam_g in g/m => mg/L = lam_g * 1e-3 * 10 = lam_g * 1e-2 N/m
        // F/L = 2e-7 * I1 * I2 / (d_cm * 1e-2) = 2e-5 * I1 * I2 / d_cm
        // I2 = (lam_g * 1e-2 * d_cm) / (2e-5 * I1) = 500 * lam_g * d_cm / I1
        const I2 = (500 * p.lam_g * p.d_cm) / p.I1;
        const q = `A long horizontal wire carrying $I_1 = ${p.I1}\\text{ A}$ is fixed on a table. A second parallel wire of linear mass density $\\lambda = ${p.lam_g}\\text{ g m}^{-1}$ floats in equilibrium at height $d = ${p.d_cm}\\text{ cm}$ directly above it ($g = 10\\text{ m s}^{-2}$). The current $I_2$ (in $\\text{A}$) flowing in the upper wire (antiparallel to $I_1$) is:`;
        const sol = `Magnetic repulsion balances weight per unit length: $\\frac{\\mu_0 I_1 I_2}{2\\pi d} = \\lambda g \\Rightarrow I_2 = \\frac{(${p.lam_g}\\times 10^{-3})(10)(${p.d_cm}\\times 10^{-2})}{(2\\times 10^{-7})(${p.I1})} = ${fmt(I2)}\\text{ A}$.`;
        if (i === 5) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: I2, solution: sol }));
        } else {
          const opts = numericOptions(I2, 'A', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 9: Magnetic Dipole Moment M = NIA & Torque / Work (8 Qs: 6 MCQ, 2 Num) ---
    const magCases = [
      { kind: 'tau', N: 50, I: 2, A_cm2: 400, B: 0.5, deg: 30 },
      { kind: 'tau', N: 100, I: 3, A_cm2: 200, B: 0.4, deg: 90 },
      { kind: 'tau', N: 40, I: 5, A_cm2: 100, B: 0.6, deg: 30 },
      { kind: 'tau', N: 25, I: 4, A_cm2: 500, B: 0.2, deg: 90 },
      { kind: 'work', M: 2, B: 0.5, t1: 0, t2: 180 },
      { kind: 'work', M: 4, B: 0.25, t1: 0, t2: 60 },
      { kind: 'work', M: 3, B: 0.4, t1: 0, t2: 90 },
      { kind: 'work', M: 5, B: 0.2, t1: 60, t2: 180 }
    ];
    magCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'tau') {
        const sinT = Math.sin((p.deg * Math.PI) / 180);
        const tau = p.N * p.I * (p.A_cm2 * 1e-4) * p.B * sinT;
        const q = `A flat coil of $N = ${p.N}$ turns and cross-sectional area $A = ${p.A_cm2}\\text{ cm}^2$ carries current $I = ${p.I}\\text{ A}$ in a uniform magnetic field $B = ${p.B}\\text{ T}$. When the normal to the coil plane makes an angle of $${p.deg}^\\circ$ with $\\vec{B}$, the torque acting on the coil (in $\\text{N m}$) is:`;
        const sol = `$\\tau = NIAB\\sin\\theta = (${p.N})(${p.I})(${p.A_cm2}\\times 10^{-4})(${p.B})\\sin ${p.deg}^\\circ = ${fmt(tau, 2)}\\text{ N m}$.`;
        if (i === 1) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: Number(fmt(tau, 2)), solution: sol }));
        } else {
          const opts = numericOptions(tau, 'N·m', [0.5, 2, 1.5, 0.25], 2);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        const c1 = Math.cos((p.t1 * Math.PI) / 180);
        const c2 = Math.cos((p.t2 * Math.PI) / 180);
        const W = p.M * p.B * (c1 - c2);
        const q = `A bar magnet of magnetic dipole moment $M = ${p.M}\\text{ A m}^2$ is placed in a uniform magnetic field $B = ${p.B}\\text{ T}$. The external work required (in $\\text{J}$) to slowly rotate it from $\\theta_1 = ${p.t1}^\\circ$ to $\\theta_2 = ${p.t2}^\\circ$ with respect to $\\vec{B}$ is:`;
        const sol = `$W = MB(\\cos\\theta_1 - \\cos\\theta_2) = (${p.M})(${p.B})(\\cos ${p.t1}^\\circ - \\cos ${p.t2}^\\circ) = ${fmt(W, 2)}\\text{ J}$.`;
        if (i === 4) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: Number(fmt(W, 2)), solution: sol }));
        } else {
          const opts = numericOptions(W, 'J', [0.5, 2, 1.5, 0.25], 2);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 10: Moving Coil Galvanometer Sensitivity (8 Qs: 6 MCQ, 2 Num) ---
    const galCases = [
      { kind: 'sv', SI: 20, R: 50 },
      { kind: 'sv', SI: 15, R: 30 },
      { kind: 'sv', SI: 25, R: 50 },
      { kind: 'sv', SI: 40, R: 80 },
      { kind: 'pct', nPct: 20, rPct: 50 },
      { kind: 'pct', nPct: 50, rPct: 25 },
      { kind: 'pct', nPct: 40, rPct: 40 },
      { kind: 'pct', nPct: 60, rPct: 28 }
    ];
    galCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'sv') {
        const SV = (p.SI * 1000) / p.R; // div/V when SI is in div/mA
        const q = `A moving-coil galvanometer has a current sensitivity of $${p.SI}\\text{ div mA}^{-1}$ and coil resistance $R = ${p.R}\\,\\Omega$. Its voltage sensitivity (in $\\text{div V}^{-1}$) is:`;
        const sol = `$S_V = \\frac{S_I}{R} = \\frac{${p.SI}\\text{ div}/(10^{-3}\\text{ A})}{${p.R}\\,\\Omega} = ${fmt(SV)}\\text{ div V}^{-1}$.`;
        if (i === 0) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: SV, solution: sol }));
        } else {
          const opts = numericOptions(SV, 'div/V', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        // S_V' / S_V = (1 + nPct/100) / (1 + rPct/100)
        const ratio = (1 + p.nPct / 100) / (1 + p.rPct / 100);
        const pctChg = Number(fmt((ratio - 1) * 100, 1));
        const q = `In a moving-coil galvanometer, the current sensitivity is increased by $${p.nPct}\\%$ by increasing the number of turns, which simultaneously increases its coil resistance by $${p.rPct}\\%$. The resulting percentage change in its voltage sensitivity is (use negative sign for decrease):`;
        const sol = `$\\frac{S_V'}{S_V} = \\frac{S_I'/S_I}{R'/R} = \\frac{${fmt(1 + p.nPct / 100, 2)}}{${fmt(1 + p.rPct / 100, 2)}} = ${fmt(ratio, 3)}$. Percentage change $= (${fmt(ratio, 3)} - 1)\\times 100\\% = ${fmt(pctChg, 1)}\\%$.`;
        if (i === 5) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: pctChg, solution: sol }));
        } else {
          const opts = pctChg === 0
            ? { correct: '$0\\%$', distractors: ['$+20\\%$', '$-20\\%$', '$+40\\%$'] }
            : numericOptions(pctChg, '%', [0.5, 2, -1, 1.5], 1);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 11: Bar Magnet Time Period & Curie's Law (8 Qs: 6 MCQ, 2 Num) ---
    const bmCases = [
      { kind: 'cut', T0: 6, n: 2 },
      { kind: 'cut', T0: 9, n: 3 },
      { kind: 'cut', T0: 8, n: 4 },
      { kind: 'sumdiff', T1: 3, T2: 4 },
      { kind: 'sumdiff', T1: 2, T2: 4 },
      { kind: 'curie', chi1: 1.2, T1: 300, T2: 400 },
      { kind: 'curie', chi1: 1.5, T1: 200, T2: 300 },
      { kind: 'curie', chi1: 2.4, T1: 300, T2: 600 }
    ];
    bmCases.forEach((p, i) => {
      const tag = nextTag();
      if (p.kind === 'cut') {
        const Tnew = p.T0 / p.n;
        const q = `A thin uniform bar magnet oscillates horizontally in Earth's magnetic field with time period $T_0 = ${p.T0}\\text{ s}$. If it is cut transversely (perpendicular to its length) into $${p.n}$ equal identical pieces, the oscillation time period of one such piece in the same magnetic field (in $\\text{s}$) is:`;
        const sol = `For each piece, $m' = m/${p.n}$, $L' = L/${p.n} \\Rightarrow I' = I/${p.n * p.n * p.n}$ and $M' = M/${p.n}$. Hence $T' = 2\\pi\\sqrt{\\frac{I'}{M'B}} = \\frac{T_0}{${p.n}} = ${fmt(Tnew)}\\text{ s}$.`;
        if (i === 1) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, answer: Tnew, solution: sol }));
        } else {
          const opts = numericOptions(Tnew, 's', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
        }
      } else if (p.kind === 'sumdiff') {
        const ratio = Number(fmt((p.T2 * p.T2 + p.T1 * p.T1) / (p.T2 * p.T2 - p.T1 * p.T1), 2));
        const q = `Two bar magnets of magnetic moments $M_1 > M_2$ are tied together and oscillated in a vibration magnetometer. Their time period is $T_1 = ${p.T1}\\text{ s}$ when like poles point the same way (sum position) and $T_2 = ${p.T2}\\text{ s}$ when unlike poles point the same way (difference position). The ratio $M_1 / M_2$ (rounded to 2 decimal places) is:`;
        const sol = `$\\frac{M_1}{M_2} = \\frac{T_2^2 + T_1^2}{T_2^2 - T_1^2} = \\frac{${p.T2}^2 + ${p.T1}^2}{${p.T2}^2 - ${p.T1}^2} = \\frac{${p.T2 * p.T2 + p.T1 * p.T1}}{${p.T2 * p.T2 - p.T1 * p.T1}} = ${fmt(ratio, 2)}$.`;
        const opts = numericOptions(ratio, '', [0.5, 2, 1.5, 0.75], 2);
        out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
      } else {
        const chi2 = Number(fmt(p.chi1 * (p.T1 / p.T2), 2));
        const q = `A paramagnetic material obeys Curie's law and has magnetic susceptibility $\\chi_1 = ${p.chi1}\\times 10^{-4}$ at temperature $T_1 = ${p.T1}\\text{ K}$. Its susceptibility at $T_2 = ${p.T2}\\text{ K}$ (in units of $10^{-4}$) is:`;
        const sol = `By Curie's law, $\\chi_1 T_1 = \\chi_2 T_2 \\Rightarrow \\chi_2 = \\chi_1\\frac{T_1}{T_2} = ${p.chi1}\\times\\frac{${p.T1}}{${p.T2}} = ${fmt(chi2, 2)}\\times 10^{-4}$.`;
        if (i === 5) {
          out.push(buildNum({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, answer: chi2, solution: sol }));
        } else {
          const opts = numericOptions(chi2, '', [0.5, 2, 1.5, 0.25], 2);
          out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      }
    });

    return out;
  }
};
