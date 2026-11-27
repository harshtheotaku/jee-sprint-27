import { buildMcq, buildNum, numericOptions, shiftForIndex, fmt } from './helpers.js';

function pctOptions(val, factors = [0.5, 1.5, 0.75, 1.25, 2, 0.25], maxDec = 2) {
  const wrap = v => `$${fmt(v, maxDec)}\\%$`;
  const correct = wrap(val);
  const seen = new Set([correct]);
  const distractors = [];
  for (const f of factors) {
    const s = wrap(val * f);
    if (!seen.has(s)) {
      seen.add(s);
      distractors.push(s);
    }
    if (distractors.length === 3) break;
  }
  let step = 5;
  while (distractors.length < 3) {
    const s = wrap(val + step);
    step += 5;
    if (!seen.has(s)) {
      seen.add(s);
      distractors.push(s);
    }
  }
  return { correct, distractors };
}

const LATEST_SHIFTS = [
  { year: 2026, shift: '2026 Jan S1' },
  { year: 2026, shift: '2026 Jan S2' },
  { year: 2026, shift: '2026 Apr S1' },
  { year: 2026, shift: '2026 Apr S2' },
  { year: 2025, shift: '2025 Jan S1' },
  { year: 2025, shift: '2025 Jan S2' },
  { year: 2025, shift: '2025 Apr S1' },
  { year: 2025, shift: '2025 Apr S2' }
];

function pushHandcrafted(out, chapterId, items) {
  items.forEach((item, i) => {
    const tag = LATEST_SHIFTS[i % LATEST_SHIFTS.length];
    out.push(
      buildMcq({
        id: `${chapterId}-hc-${i + 1}`,
        chapterId,
        subject: 'chemistry',
        year: tag.year,
        shift: tag.shift,
        diff: item.diff || 'Moderate',
        question: item.q,
        correct: item.a,
        distractors: item.d,
        solution: item.s
      })
    );
  });
}

export const CHAPTER_PYQ_BUILDERS = {
  // =========================================================================
  // 1. MOLE CONCEPT & STOICHIOMETRY (chem-mole)
  // =========================================================================
  'chem-mole': () => {
    const out = [];
    const cid = 'chem-mole';
    let idx = 0;
    const nextTag = () => shiftForIndex(idx++);

    // --- 18 Hand-crafted 2026/2025 Conceptual / NCERT / Statement / Trap MCQs ---
    pushHandcrafted(out, cid, [
      {
        diff: 'Easy',
        q: 'Which of the following concentration terms is dependent on temperature?',
        a: 'Molarity ($M$)',
        d: ['Molality ($m$)', 'Mole fraction ($\\chi$)', 'Mass percentage ($\\%\\text{ w/w}$)'],
        s: 'Molarity is defined as $M = \\frac{\\text{moles of solute}}{\\text{volume of solution in L}}$. Since volume changes with temperature, molarity is temperature-dependent, whereas molality, mole fraction, and $\\%\\text{ w/w}$ involve only mass and are temperature-independent.'
      },
      {
        diff: 'Moderate',
        q: 'Statement I: Both molarity and molality of pure water at $4^\\circ\\text{C}$ are equal to $55.56$.\nStatement II: At $4^\\circ\\text{C}$, the density of pure water is $1.0\\text{ g mL}^{-1}$.',
        a: 'Both Statement I and Statement II are true, and Statement II correctly explains Statement I.',
        d: [
          'Both Statement I and Statement II are true, but Statement II does not explain Statement I.',
          'Statement I is true, but Statement II is false.',
          'Statement I is false, but Statement II is true.'
        ],
        s: 'At $4^\\circ\\text{C}$, $d(\\text{H}_2\\text{O}) = 1\\text{ g mL}^{-1}$, so $1\\text{ L}$ of water has mass $1000\\text{ g} = 1\\text{ kg}$. Moles $= \\frac{1000}{18} = 55.56\\text{ mol}$, giving both $M = 55.56\\text{ M}$ and $m = 55.56\\text{ m}$.'
      },
      {
        diff: 'Moderate',
        q: 'Which pair of compounds illustrates the Law of Multiple Proportions?',
        a: '$\\text{CO}$ and $\\text{CO}_2$',
        d: ['$\\text{H}_2\\text{O}$ and $\\text{D}_2\\text{O}$', '$\\text{NaCl}$ and $\\text{NaBr}$', '$\\text{MgO}$ and $\\text{Mg(OH)}_2$'],
        s: 'The Law of Multiple Proportions applies when the same two elements combine to form more than one compound. In $\\text{CO}$ and $\\text{CO}_2$, oxygen masses combining with $12\\text{ g}$ carbon are $16\\text{ g}$ and $32\\text{ g}$ (simple ratio $1:2$). Isotopes ($\\text{H}_2\\text{O}/\\text{D}_2\\text{O}$) do not illustrate this law.'
      },
      {
        diff: 'Easy',
        q: 'The number of significant figures in $0.00450$ and $4.50 \\times 10^3$ are respectively:',
        a: '$3$ and $3$',
        d: ['$5$ and $3$', '$2$ and $3$', '$3$ and $4$'],
        s: 'Leading zeros are never significant, whereas trailing zeros after a decimal point are significant. Thus $0.00450$ has $3$ significant figures ($4, 5, 0$) and $4.50 \\times 10^3$ also has $3$ significant figures.'
      },
      {
        diff: 'Moderate',
        q: 'The equivalent weight of $\\text{KMnO}_4$ (molar mass $M$) in acidic, faintly alkaline/neutral, and strongly alkaline media are respectively:',
        a: '$M/5,\\; M/3,\\; M/1$',
        d: ['$M/5,\\; M/1,\\; M/3$', '$M/3,\\; M/5,\\; M/1$', '$M/7,\\; M/3,\\; M/1$'],
        s: 'In acidic medium $\\text{MnO}_4^- \\to \\text{Mn}^{2+}$ ($n=5$); in neutral/faintly alkaline medium $\\text{MnO}_4^- \\to \\text{MnO}_2$ ($n=3$); in strongly alkaline medium $\\text{MnO}_4^- \\to \\text{MnO}_4^{2-}$ ($n=1$). Hence $E = M/5, M/3, M/1$.'
      },
      {
        diff: 'Hard',
        q: 'In the disproportionation reaction $\\text{P}_4 + 3\\text{OH}^- + 3\\text{H}_2\\text{O} \\to \\text{PH}_3 + 3\\text{H}_2\\text{PO}_2^-$, the equivalent weight of $\\text{P}_4$ (molar mass $M$) is:',
        a: '$M/3$',
        d: ['$M/4$', '$M/12$', '$M/6$'],
        s: 'For $1\\text{ mol}$ of $\\text{P}_4$: $1\\text{ P}$ is reduced ($0 \\to -3$, gain of $3e^-$) and $3\\text{ P}$ atoms are oxidized ($0 \\to +1$, loss of $3e^-$). Total electrons transferred per mole of $\\text{P}_4$ is $n = 3$, so $E = M/3$.'
      },
      {
        diff: 'Easy',
        q: 'Which of the following sets of compounds have the exact same empirical formula?',
        a: 'Formaldehyde ($\\text{HCHO}$), acetic acid ($\\text{CH}_3\\text{COOH}$), and glucose ($\\text{C}_6\\text{H}_{12}\\text{O}_6$)',
        d: [
          'Methane ($\\text{CH}_4$), ethane ($\\text{C}_2\\text{H}_6$), and propane ($\\text{C}_3\\text{H}_8$)',
          'Benzene ($\\text{C}_6\\text{H}_6$), ethene ($\\text{C}_2\\text{H}_4$), and ethyne ($\\text{C}_2\\text{H}_2$)',
          'Sucrose ($\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}$), glucose ($\\text{C}_6\\text{H}_{12}\\text{O}_6$), and fructose ($\\text{C}_6\\text{H}_{12}\\text{O}_6$)'
        ],
        s: 'All three — $\\text{HCHO}$ ($\\text{CH}_2\\text{O}$), $\\text{CH}_3\\text{COOH}$ ($\\text{C}_2\\text{H}_4\\text{O}_2$), and $\\text{C}_6\\text{H}_{12}\\text{O}_6$ — reduce to the empirical formula $\\text{CH}_2\\text{O}$.'
      },
      {
        diff: 'Easy',
        q: 'Statement I: $1\\text{ mol}$ of $\\text{O}_2(g)$ and $1\\text{ mol}$ of $\\text{O}_3(g)$ contain the same number of molecules.\nStatement II: $1\\text{ mol}$ of $\\text{O}_2(g)$ and $1\\text{ mol}$ of $\\text{O}_3(g)$ contain the same number of oxygen atoms.',
        a: 'Statement I is true, but Statement II is false.',
        d: [
          'Both Statement I and Statement II are true.',
          'Statement I is false, but Statement II is true.',
          'Both Statement I and Statement II are false.'
        ],
        s: '$1\\text{ mol}$ of any substance contains $N_A$ molecules (Statement I is true). However, $1\\text{ mol}$ $\\text{O}_2$ has $2N_A$ atoms whereas $1\\text{ mol}$ $\\text{O}_3$ has $3N_A$ atoms (Statement II is false).'
      },
      {
        diff: 'Moderate',
        q: 'For the reaction $2\\text{A} + 3\\text{B} \\to 4\\text{C}$, $5\\text{ mol}$ of $\\text{A}$ and $6\\text{ mol}$ of $\\text{B}$ are mixed. Which statement is correct?',
        a: '$\\text{B}$ is the limiting reagent and $8\\text{ mol}$ of $\\text{C}$ are formed.',
        d: [
          '$\\text{A}$ is the limiting reagent and $10\\text{ mol}$ of $\\text{C}$ are formed.',
          '$\\text{B}$ is the limiting reagent and $6\\text{ mol}$ of $\\text{C}$ are formed.',
          'Neither is limiting; $11\\text{ mol}$ of $\\text{C}$ are formed.'
        ],
        s: 'Compare mole/coefficient ratios: $\\frac{n_A}{2} = \\frac{5}{2} = 2.5$ and $\\frac{n_B}{3} = \\frac{6}{3} = 2.0$. Since $2.0 < 2.5$, $\\text{B}$ is the limiting reagent, producing $\\frac{4}{3} \\times 6 = 8\\text{ mol}$ of $\\text{C}$.'
      },
      {
        diff: 'Moderate',
        q: 'For a $1\\text{ M}$ aqueous solution of a solute (molar mass $M_s$) with solution density $d = 1.0\\text{ g mL}^{-1}$, which relation between molarity ($M$) and molality ($m$) is always true?',
        a: '$m > M$',
        d: ['$m < M$', '$m = M$', '$m = M / d$'],
        s: 'In $1\\text{ L}$ of solution of mass $1000\\text{ g}$, solute mass is $M_s > 0$, so solvent mass is $(1000 - M_s)\\text{ g} < 1000\\text{ g}$. Thus $m = \\frac{1000}{1000 - M_s} > 1 = M$.'
      },
      {
        diff: 'Moderate',
        q: 'An oleum sample is labelled as "$109\\%$". This labelling signifies that $100\\text{ g}$ of the oleum sample:',
        a: 'reacts with $9\\text{ g}$ of $\\text{H}_2\\text{O}$ to yield $109\\text{ g}$ of pure $\\text{H}_2\\text{SO}_4$.',
        d: [
          'contains $9\\text{ g}$ of free $\\text{SO}_3$ and $91\\text{ g}$ of $\\text{H}_2\\text{SO}_4$.',
          'contains $109\\text{ g}$ of $\\text{SO}_3$ dissolved in $100\\text{ g}$ of water.',
          'releases $9\\text{ g}$ of $\\text{SO}_2$ gas on dilution with water.'
        ],
        s: 'Oleum is a mixture of $\\text{H}_2\\text{SO}_4$ and free $\\text{SO}_3$. On adding water, $\\text{SO}_3 + \\text{H}_2\\text{O} \\to \\text{H}_2\\text{SO}_4$. A "$109\\%$" label means $100\\text{ g}$ oleum combines with $9\\text{ g}$ $\\text{H}_2\\text{O}$ to give $109\\text{ g}$ $\\text{H}_2\\text{SO}_4$ (containing $\\frac{80}{18}\\times 9 = 40\\text{ g}$ free $\\text{SO}_3$).'
      },
      {
        diff: 'Easy',
        q: 'Under standard JEE STP convention ($22.4\\text{ L mol}^{-1}$), a "$11.2\\text{ V}$" aqueous solution of $\\text{H}_2\\text{O}_2$ corresponds to:',
        a: '$1\\text{ M}$, $2\\text{ N}$, and $3.4\\%\\text{ (w/v)}$',
        d: [
          '$2\\text{ M}$, $1\\text{ N}$, and $6.8\\%\\text{ (w/v)}$',
          '$1\\text{ M}$, $1\\text{ N}$, and $1.7\\%\\text{ (w/v)}$',
          '$0.5\\text{ M}$, $1\\text{ N}$, and $3.4\\%\\text{ (w/v)}$'
        ],
        s: 'From $2\\text{H}_2\\text{O}_2 \\to 2\\text{H}_2\\text{O} + \\text{O}_2$, $M = \\frac{V}{11.2} = 1\\text{ M}$. Since $n$-factor of $\\text{H}_2\\text{O}_2$ is $2$, $N = 2M = 2\\text{ N}$. Mass in $100\\text{ mL}$ is $0.1 \\times 34 = 3.4\\text{ g}$, i.e., $3.4\\%\\text{ (w/v)}$.'
      },
      {
        diff: 'Hard',
        q: 'When ferrous oxalate ($\\text{FeC}_2\\text{O}_4$, molar mass $M$) is completely oxidized by acidic $\\text{KMnO}_4$ to $\\text{Fe}^{3+}$ and $\\text{CO}_2$, its equivalent weight is:',
        a: '$M/3$',
        d: ['$M/1$', '$M/2$', '$M/4$'],
        s: 'Both $\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$ ($1e^-$) and $\\text{C}_2\\text{O}_4^{2-} \\to 2\\text{CO}_2$ ($2e^-$) are oxidized simultaneously. Total electrons lost per mole of $\\text{FeC}_2\\text{O}_4$ is $n = 1 + 2 = 3$, hence $E = M/3$.'
      },
      {
        diff: 'Easy',
        q: 'The basicities (acid-base $n$-factors) of $\\text{H}_3\\text{PO}_2$, $\\text{H}_3\\text{PO}_3$, and $\\text{H}_3\\text{PO}_4$ are respectively:',
        a: '$1,\\; 2,\\; 3$',
        d: ['$3,\\; 3,\\; 3$', '$2,\\; 2,\\; 3$', '$1,\\; 3,\\; 3$'],
        s: 'Only hydrogen atoms bonded to oxygen ($\\text{P-OH}$) are ionizable; $\\text{P-H}$ hydrogens are non-ionizable. $\\text{H}_3\\text{PO}_2$ has $1\\text{ P-OH}$, $\\text{H}_3\\text{PO}_3$ has $2\\text{ P-OH}$, and $\\text{H}_3\\text{PO}_4$ has $3\\text{ P-OH}$.'
      },
      {
        diff: 'Moderate',
        q: 'Which of the following contains the largest number of atoms?',
        a: '$1\\text{ g}$ of $\\text{H}_2(g)$',
        d: ['$1\\text{ g}$ of $\\text{He}(g)$', '$1\\text{ g}$ of $\\text{CH}_4(g)$', '$1\\text{ g}$ of $\\text{O}_2(g)$'],
        s: 'Atoms in $1\\text{ g}$: $\\text{H}_2 = \\frac{1}{2}\\times 2 N_A = N_A$; $\\text{He} = \\frac{1}{4}N_A$; $\\text{CH}_4 = \\frac{1}{16}\\times 5 N_A = 0.3125 N_A$; $\\text{O}_2 = \\frac{1}{32}\\times 2 N_A = 0.0625 N_A$. Clearly $1\\text{ g}$ of $\\text{H}_2$ has the most atoms.'
      },
      {
        diff: 'Easy',
        q: 'The mass percentage of nitrogen in urea ($\\text{NH}_2\\text{CONH}_2$, molar mass $60\\text{ g mol}^{-1}$) is:',
        a: '$46.67\\%$',
        d: ['$23.33\\%$', '$28.00\\%$', '$53.33\\%$'],
        s: 'Urea contains $2\\text{ N}$ atoms ($28\\text{ g}$) per $60\\text{ g}$ mole. $\\%\\text{ N} = \\frac{28}{60}\\times 100 = 46.67\\%$.'
      },
      {
        diff: 'Moderate',
        q: 'A gaseous mixture of $\\text{O}_2$ and $\\text{CH}_4$ has a vapour density of $12$. The mole percentage of $\\text{CH}_4$ in the mixture is:',
        a: '$50\\%$',
        d: ['$25\\%$', '$60\\%$', '$75\\%$'],
        s: 'Average molar mass $M_{\\text{avg}} = 2 \\times \\text{VD} = 24\\text{ g mol}^{-1}$. Let mole fraction of $\\text{CH}_4$ ($M=16$) be $x$: $16x + 32(1-x) = 24 \\implies 16x = 8 \\implies x = 0.5$ ($50\\%$).'
      },
      {
        diff: 'Moderate',
        q: 'Statement I: Principle of Atom Conservation (POAC) can be applied to calculate product mass without writing a completely balanced chemical equation.\nStatement II: POAC follows directly from the Law of Conservation of Mass during chemical reactions.',
        a: 'Both Statement I and Statement II are true, and Statement II explains Statement I.',
        d: [
          'Both Statement I and Statement II are true, but Statement II does not explain Statement I.',
          'Statement I is true, but Statement II is false.',
          'Statement I is false, but Statement II is true.'
        ],
        s: 'Atoms of each element are neither created nor destroyed in a chemical reaction, so conserving moles of a specific atom between reactant and product gives exact stoichiometric relations without balancing the full equation.'
      }
    ]);

    // --- Generator 1: Moles, Molecules & Total Atoms (9 cases, 3 num) ---
    const atomCases = [
      { f: '\\text{CH}_4', M: 16, w: 32, atoms: 5, num: false },
      { f: '\\text{NH}_3', M: 17, w: 51, atoms: 4, num: true },
      { f: '\\text{CO}_2', M: 44, w: 88, atoms: 3, num: false },
      { f: '\\text{H}_2\\text{O}', M: 18, w: 90, atoms: 3, num: false },
      { f: '\\text{SO}_3', M: 80, w: 40, atoms: 4, num: true },
      { f: '\\text{C}_2\\text{H}_6', M: 30, w: 15, atoms: 8, num: false },
      { f: '\\text{H}_2\\text{SO}_4', M: 98, w: 49, atoms: 7, num: false },
      { f: '\\text{CaCO}_3', M: 100, w: 250, atoms: 5, num: true },
      { f: '\\text{C}_6\\text{H}_{12}\\text{O}_6', M: 180, w: 90, atoms: 24, num: false }
    ];
    atomCases.forEach((c, i) => {
      const tag = nextTag();
      const moles = c.w / c.M;
      const totAtomMoles = moles * c.atoms;
      const q = c.num
        ? `Calculate the total number of moles of atoms present in $${c.w}\\text{ g}$ of $${c.f}$ (molar mass $= ${c.M}\\text{ g mol}^{-1}$).`
        : `The total number of moles of atoms present in $${c.w}\\text{ g}$ of $${c.f}$ (molar mass $= ${c.M}\\text{ g mol}^{-1}$) is:`;
      const sol = `Moles of $${c.f} = \\frac{${c.w}}{${c.M}} = ${fmt(moles)}\\text{ mol}$. Each molecule has $${c.atoms}$ atoms, so total moles of atoms $= ${fmt(moles)} \\times ${c.atoms} = ${fmt(totAtomMoles)}\\text{ mol}$.`;
      if (c.num) {
        out.push(buildNum({ id: `${cid}-g1-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: totAtomMoles, solution: sol }));
      } else {
        const opts = numericOptions(totAtomMoles, 'mol', [0.5, 2, 1.5, 0.25]);
        out.push(buildMcq({ id: `${cid}-g1-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 2: Empirical & Molecular Formula (9 cases, 2 num) ---
    const efCases = [
      { c: 40, h: 6.67, o: 53.33, ef: '\\text{CH}_2\\text{O}', efM: 30, n: 6, mf: '\\text{C}_6\\text{H}_{12}\\text{O}_6', totAtoms: 24, num: false },
      { c: 40, h: 6.67, o: 53.33, ef: '\\text{CH}_2\\text{O}', efM: 30, n: 2, mf: '\\text{C}_2\\text{H}_4\\text{O}_2', totAtoms: 8, num: true },
      { c: 85.71, h: 14.29, o: 0, ef: '\\text{CH}_2', efM: 14, n: 4, mf: '\\text{C}_4\\text{H}_8', totAtoms: 12, num: false },
      { c: 85.71, h: 14.29, o: 0, ef: '\\text{CH}_2', efM: 14, n: 3, mf: '\\text{C}_3\\text{H}_6', totAtoms: 9, num: false },
      { c: 92.31, h: 7.69, o: 0, ef: '\\text{CH}', efM: 13, n: 6, mf: '\\text{C}_6\\text{H}_6', totAtoms: 12, num: false },
      { c: 92.31, h: 7.69, o: 0, ef: '\\text{CH}', efM: 13, n: 2, mf: '\\text{C}_2\\text{H}_2', totAtoms: 4, num: false },
      { c: 54.55, h: 9.09, o: 36.36, ef: '\\text{C}_2\\text{H}_4\\text{O}', efM: 44, n: 2, mf: '\\text{C}_4\\text{H}_8\\text{O}_2', totAtoms: 14, num: true },
      { c: 52.17, h: 13.04, o: 34.78, ef: '\\text{C}_2\\text{H}_6\\text{O}', efM: 46, n: 1, mf: '\\text{C}_2\\text{H}_6\\text{O}', totAtoms: 9, num: false },
      { c: 80, h: 20, o: 0, ef: '\\text{CH}_3', efM: 15, n: 2, mf: '\\text{C}_2\\text{H}_6', totAtoms: 8, num: false }
    ];
    efCases.forEach((c, i) => {
      const tag = nextTag();
      const M = c.efM * c.n;
      const compStr = c.o > 0
        ? `$${c.c}\\%\\text{ C}$, $${c.h}\\%\\text{ H}$, and $${c.o}\\%\\text{ O}$`
        : `$${c.c}\\%\\text{ C}$ and $${c.h}\\%\\text{ H}$`;
      if (c.num) {
        const q = `An organic compound contains ${compStr} by mass. If its molar mass is $${M}\\text{ g mol}^{-1}$, find the total number of atoms present in one molecule of the compound.`;
        const sol = `Dividing percentages by atomic masses ($12, 1, 16$) gives empirical formula $${c.ef}$ with empirical mass $${c.efM}\\text{ g mol}^{-1}$. Multiplier $n = \\frac{${M}}{${c.efM}} = ${c.n}$, so molecular formula is $${c.mf}$, which has $${c.totAtoms}$ atoms per molecule.`;
        out.push(buildNum({ id: `${cid}-g2-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: c.totAtoms, solution: sol }));
      } else {
        const q = `An organic compound contains ${compStr} by mass and has a molar mass of $${M}\\text{ g mol}^{-1}$. Its molecular formula is:`;
        const pool = ['\\text{C}_6\\text{H}_{12}\\text{O}_6', '\\text{C}_4\\text{H}_8', '\\text{C}_3\\text{H}_6', '\\text{C}_6\\text{H}_6', '\\text{C}_2\\text{H}_2', '\\text{C}_2\\text{H}_6\\text{O}', '\\text{C}_2\\text{H}_6', '\\text{C}_3\\text{H}_8\\text{O}', '\\text{C}_4\\text{H}_{10}'];
        const distractors = pool.filter(x => x !== c.mf).slice(0, 3).map(x => `$${x}$`);
        const sol = `Mole ratio gives empirical formula $${c.ef}$ (empirical mass $= ${c.efM}$). Since $n = \\frac{${M}}{${c.efM}} = ${c.n}$, molecular formula $= (${c.ef})_{${c.n}} = ${c.mf}$.`;
        out.push(buildMcq({ id: `${cid}-g2-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, correct: `$${c.mf}$`, distractors, solution: sol }));
      }
    });

    // --- Generator 3: Limiting Reagent & % Yield (9 cases, 3 num) ---
    const lrCases = [
      { rxn: '\\text{N}_2 + 3\\text{H}_2 \\to 2\\text{NH}_3', r1: '\\text{N}_2', m1: 56, M1: 28, c1: 1, r2: '\\text{H}_2', m2: 18, M2: 2, c2: 3, p: '\\text{NH}_3', Mp: 17, cp: 2, yld: 100, num: false },
      { rxn: '\\text{N}_2 + 3\\text{H}_2 \\to 2\\text{NH}_3', r1: '\\text{N}_2', m1: 84, M1: 28, c1: 1, r2: '\\text{H}_2', m2: 12, M2: 2, c2: 3, p: '\\text{NH}_3', Mp: 17, cp: 2, yld: 75, num: true },
      { rxn: '\\text{CH}_4 + 2\\text{O}_2 \\to \\text{CO}_2 + 2\\text{H}_2\\text{O}', r1: '\\text{CH}_4', m1: 32, M1: 16, c1: 1, r2: '\\text{O}_2', m2: 96, M2: 32, c2: 2, p: '\\text{CO}_2', Mp: 44, cp: 1, yld: 100, num: false },
      { rxn: '\\text{CH}_4 + 2\\text{O}_2 \\to \\text{CO}_2 + 2\\text{H}_2\\text{O}', r1: '\\text{CH}_4', m1: 48, M1: 16, c1: 1, r2: '\\text{O}_2', m2: 128, M2: 32, c2: 2, p: '\\text{H}_2\\text{O}', Mp: 18, cp: 2, yld: 80, num: true },
      { rxn: '2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}', r1: '\\text{H}_2', m1: 10, M1: 2, c1: 2, r2: '\\text{O}_2', m2: 64, M2: 32, c2: 1, p: '\\text{H}_2\\text{O}', Mp: 18, cp: 2, yld: 100, num: false },
      { rxn: '\\text{CaCO}_3 + 2\\text{HCl} \\to \\text{CaCl}_2 + \\text{H}_2\\text{O} + \\text{CO}_2', r1: '\\text{CaCO}_3', m1: 50, M1: 100, c1: 1, r2: '\\text{HCl}', m2: 73, M2: 36.5, c2: 2, p: '\\text{CO}_2', Mp: 44, cp: 1, yld: 90, num: false },
      { rxn: '2\\text{Al} + 3\\text{Cl}_2 \\to 2\\text{AlCl}_3', r1: '\\text{Al}', m1: 54, M1: 27, c1: 2, r2: '\\text{Cl}_2', m2: 142, M2: 71, c2: 3, p: '\\text{AlCl}_3', Mp: 133.5, cp: 2, yld: 75, num: false },
      { rxn: '2\\text{SO}_2 + \\text{O}_2 \\to 2\\text{SO}_3', r1: '\\text{SO}_2', m1: 128, M1: 64, c1: 2, r2: '\\text{O}_2', m2: 48, M2: 32, c2: 1, p: '\\text{SO}_3', Mp: 80, cp: 2, yld: 80, num: true },
      { rxn: '\\text{C} + \\text{O}_2 \\to \\text{CO}_2', r1: '\\text{C}', m1: 36, M1: 12, c1: 1, r2: '\\text{O}_2', m2: 64, M2: 32, c2: 1, p: '\\text{CO}_2', Mp: 44, cp: 1, yld: 50, num: false }
    ];
    lrCases.forEach((c, i) => {
      const tag = nextTag();
      const n1 = c.m1 / c.M1;
      const n2 = c.m2 / c.M2;
      const ext = Math.min(n1 / c.c1, n2 / c.c2);
      const limName = n1 / c.c1 <= n2 / c.c2 ? c.r1 : c.r2;
      const prodMass = ext * c.cp * c.Mp * (c.yld / 100);
      const yldStr = c.yld === 100 ? '' : ` Assuming a $${c.yld}\\%$ reaction yield,`;
      const q = c.num
        ? `For the reaction $${c.rxn}$, $${c.m1}\\text{ g}$ of $${c.r1}$ is reacted with $${c.m2}\\text{ g}$ of $${c.r2}$.${yldStr} calculate the mass (in $\\text{g}$) of $${c.p}$ formed.`
        : `When $${c.m1}\\text{ g}$ of $${c.r1}$ reacts with $${c.m2}\\text{ g}$ of $${c.r2}$ according to $${c.rxn}$,${yldStr} the mass of $${c.p}$ produced is:`;
      const sol = `Moles: $n(${c.r1}) = \\frac{${c.m1}}{${c.M1}} = ${fmt(n1)}$, $n(${c.r2}) = \\frac{${c.m2}}{${c.M2}} = ${fmt(n2)}$. Limiting reagent is $${limName}$ (extent $= ${fmt(ext)}\\text{ mol}$). Theoretical mass of $${c.p} = ${fmt(ext)} \\times ${c.cp} \\times ${c.Mp} = ${fmt(ext * c.cp * c.Mp)}\\text{ g}$. At $${c.yld}\\%$ yield, actual mass $= ${fmt(prodMass)}\\text{ g}$.`;
      if (c.num) {
        out.push(buildNum({ id: `${cid}-g3-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: prodMass, solution: sol }));
      } else {
        const opts = numericOptions(prodMass, 'g', [0.5, 2, 1.5, 0.75]);
        out.push(buildMcq({ id: `${cid}-g3-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 4: Molarity & Molality from Mass/Volume (9 cases, 2 num) ---
    const concCases = [
      { kind: 'M', solute: '\\text{NaOH}', M: 40, w: 20, V: 250, num: false },
      { kind: 'M', solute: '\\text{H}_2\\text{SO}_4', M: 98, w: 49, V: 500, num: false },
      { kind: 'M', solute: '\\text{Na}_2\\text{CO}_3', M: 106, w: 26.5, V: 500, num: true },
      { kind: 'M', solute: '\\text{C}_6\\text{H}_{12}\\text{O}_6', M: 180, w: 36, V: 400, num: false },
      { kind: 'M', solute: '\\text{KOH}', M: 56, w: 28, V: 200, num: false },
      { kind: 'm', solute: '\\text{NH}_2\\text{CONH}_2', M: 60, w: 15, W: 250, num: false },
      { kind: 'm', solute: '\\text{NaOH}', M: 40, w: 12, W: 500, num: true },
      { kind: 'm', solute: '\\text{KCl}', M: 74.5, w: 14.9, W: 400, num: false },
      { kind: 'm', solute: '\\text{C}_6\\text{H}_{12}\\text{O}_6', M: 180, w: 45, W: 200, num: false }
    ];
    concCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.kind === 'M') {
        const val = (c.w / c.M) / (c.V / 1000);
        const q = c.num
          ? `Calculate the molarity (in $\\text{M}$) of a solution prepared by dissolving $${c.w}\\text{ g}$ of $${c.solute}$ (molar mass $= ${c.M}\\text{ g mol}^{-1}$) in water to make $${c.V}\\text{ mL}$ of solution.`
          : `The molarity of a solution containing $${c.w}\\text{ g}$ of $${c.solute}$ (molar mass $= ${c.M}\\text{ g mol}^{-1}$) in $${c.V}\\text{ mL}$ of solution is:`;
        const sol = `$M = \\frac{w / M_s}{V(\\text{L})} = \\frac{${c.w} / ${c.M}}{${c.V / 1000}} = ${fmt(val)}\\text{ M}$.`;
        if (c.num) {
          out.push(buildNum({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: val, solution: sol }));
        } else {
          const opts = numericOptions(val, 'M', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        const val = (c.w / c.M) / (c.W / 1000);
        const q = c.num
          ? `Calculate the molality (in $\\text{mol kg}^{-1}$) of a solution obtained by dissolving $${c.w}\\text{ g}$ of $${c.solute}$ (molar mass $= ${c.M}\\text{ g mol}^{-1}$) in $${c.W}\\text{ g}$ of water.`
          : `A solution is prepared by dissolving $${c.w}\\text{ g}$ of $${c.solute}$ (molar mass $= ${c.M}\\text{ g mol}^{-1}$) in $${c.W}\\text{ g}$ of water. Its molality is:`;
        const sol = `$m = \\frac{w / M_s}{W_{\\text{solvent}}(\\text{kg})} = \\frac{${c.w} / ${c.M}}{${c.W / 1000}} = ${fmt(val)}\\text{ m}$.`;
        if (c.num) {
          out.push(buildNum({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: val, solution: sol }));
        } else {
          const opts = numericOptions(val, 'm', [0.5, 2, 1.5, 0.25]);
          out.push(buildMcq({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      }
    });

    // --- Generator 5: Molarity-to-Molality Density Conversion (9 cases, 3 num) ---
    // Pick (M, Ms, d) so denom = 1000*d - M*Ms divides 1000*M cleanly!
    const m2mCases = [
      { solute: '\\text{NaOH}', Ms: 40, M: 3, d: 1.12, num: false },    // denom = 1000 -> m = 3
      { solute: '\\text{NaCl}', Ms: 58.5, M: 2, d: 1.117, num: true },  // denom = 1000 -> m = 2
      { solute: '\\text{H}_2\\text{SO}_4', Ms: 98, M: 5, d: 1.29, num: false }, // denom = 800 -> m = 6.25
      { solute: '\\text{NaOH}', Ms: 40, M: 4, d: 1.16, num: false },    // denom = 1000 -> m = 4
      { solute: '\\text{C}_6\\text{H}_{12}\\text{O}_6', Ms: 180, M: 2, d: 1.16, num: true }, // denom = 800 -> m = 2.5
      { solute: '\\text{NH}_2\\text{CONH}_2', Ms: 60, M: 3, d: 1.18, num: false }, // denom = 1000 -> m = 3
      { solute: '\\text{KOH}', Ms: 56, M: 5, d: 1.28, num: false },     // denom = 1000 -> m = 5
      { solute: '\\text{HCl}', Ms: 36.5, M: 4, d: 1.146, num: true },   // denom = 1000 -> m = 4
      { solute: '\\text{Na}_2\\text{CO}_3', Ms: 106, M: 2, d: 1.212, num: false } // denom = 1000 -> m = 2
    ];
    // Give varied exact values by adjusting d slightly so m != M in most cases!
    const m2mCasesVaried = [
      { solute: '\\text{NaOH}', Ms: 40, M: 3, d: 0.92, num: false },     // denom = 800 -> m = 3.75
      { solute: '\\text{NaCl}', Ms: 58.5, M: 2, d: 0.917, num: true },   // denom = 800 -> m = 2.5
      { solute: '\\text{H}_2\\text{SO}_4', Ms: 98, M: 5, d: 1.29, num: false }, // denom = 800 -> m = 6.25
      { solute: '\\text{NaOH}', Ms: 40, M: 4, d: 1.16, num: false },     // denom = 1000 -> m = 4
      { solute: '\\text{C}_6\\text{H}_{12}\\text{O}_6', Ms: 180, M: 2, d: 1.16, num: true }, // denom = 800 -> m = 2.5
      { solute: '\\text{NH}_2\\text{CONH}_2', Ms: 60, M: 3, d: 1.18, num: false }, // denom = 1000 -> m = 3
      { solute: '\\text{KOH}', Ms: 56, M: 4, d: 1.024, num: false },     // denom = 800 -> m = 5
      { solute: '\\text{H}_2\\text{SO}_4', Ms: 98, M: 4, d: 1.192, num: true }, // denom = 800 -> m = 5
      { solute: '\\text{Na}_2\\text{CO}_3', Ms: 106, M: 3, d: 1.068, num: false } // denom = 750 -> m = 4
    ];
    void m2mCases;
    m2mCasesVaried.forEach((c, i) => {
      const tag = nextTag();
      const denom = 1000 * c.d - c.M * c.Ms;
      const mVal = (1000 * c.M) / denom;
      const q = c.num
        ? `The density of a $${c.M}\\text{ M}$ aqueous solution of $${c.solute}$ (molar mass $= ${c.Ms}\\text{ g mol}^{-1}$) is $${c.d}\\text{ g mL}^{-1}$. Calculate the molality (in $\\text{mol kg}^{-1}$) of the solution.`
        : `A $${c.M}\\text{ M}$ aqueous solution of $${c.solute}$ (molar mass $= ${c.Ms}\\text{ g mol}^{-1}$) has a density of $${c.d}\\text{ g mL}^{-1}$. Its molality is:`;
      const sol = `Using $m = \\frac{1000 M}{1000 d - M \\cdot M_s} = \\frac{1000 \\times ${c.M}}{1000(${c.d}) - ${c.M}(${c.Ms})} = \\frac{${1000 * c.M}}{${fmt(denom)}} = ${fmt(mVal)}\\text{ m}$.`;
      if (c.num) {
        out.push(buildNum({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: mVal, solution: sol }));
      } else {
        const opts = numericOptions(mVal, 'm', [0.8, 1.2, 0.5, 1.5]);
        out.push(buildMcq({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 6: Dilution & Mixing of Solutions (9 cases, 2 num) ---
    const mixCases = [
      { type: 'mix', s: '\\text{HCl}', M1: 2, V1: 200, M2: 4, V2: 300, num: false },
      { type: 'mix', s: '\\text{NaOH}', M1: 1.5, V1: 400, M2: 3.5, V2: 100, num: true },
      { type: 'mix', s: '\\text{HNO}_3', M1: 0.5, V1: 300, M2: 2.5, V2: 200, num: false },
      { type: 'mix', s: '\\text{H}_2\\text{SO}_4', M1: 1, V1: 250, M2: 3, V2: 750, num: false },
      { type: 'dil', s: '\\text{HCl}', M1: 5, V1: 100, M2: 0.5, num: false },
      { type: 'dil', s: '\\text{H}_2\\text{SO}_4', M1: 4, V1: 150, M2: 1.2, num: true },
      { type: 'dil', s: '\\text{NaOH}', M1: 3, V1: 200, M2: 0.6, num: false },
      { type: 'neut', M1: 0.5, V1: 300, M2: 0.25, V2: 200, num: false }, // HCl + NaOH excess H+
      { type: 'neut', M1: 0.8, V1: 250, M2: 0.4, V2: 250, num: false }
    ];
    mixCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.type === 'mix') {
        const Mf = (c.M1 * c.V1 + c.M2 * c.V2) / (c.V1 + c.V2);
        const q = c.num
          ? `$${c.V1}\\text{ mL}$ of $${c.M1}\\text{ M}$ $${c.s}$ is mixed with $${c.V2}\\text{ mL}$ of $${c.M2}\\text{ M}$ $${c.s}$. Calculate the resulting molarity (in $\\text{M}$) of the mixture.`
          : `When $${c.V1}\\text{ mL}$ of $${c.M1}\\text{ M}$ $${c.s}$ is mixed with $${c.V2}\\text{ mL}$ of $${c.M2}\\text{ M}$ $${c.s}$, the final molarity of the solution is:`;
        const sol = `$M_f = \\frac{M_1 V_1 + M_2 V_2}{V_1 + V_2} = \\frac{${c.M1}(${c.V1}) + ${c.M2}(${c.V2})}{${c.V1 + c.V2}} = \\frac{${fmt(c.M1 * c.V1 + c.M2 * c.V2)}}{${c.V1 + c.V2}} = ${fmt(Mf)}\\text{ M}$.`;
        if (c.num) {
          out.push(buildNum({ id: `${cid}-g6-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: Mf, solution: sol }));
        } else {
          const opts = numericOptions(Mf, 'M', [0.5, 1.5, 2, 0.75]);
          out.push(buildMcq({ id: `${cid}-g6-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else if (c.type === 'dil') {
        const V2 = (c.M1 * c.V1) / c.M2;
        const Vadd = V2 - c.V1;
        const q = c.num
          ? `What volume of water (in $\\text{mL}$) must be added to $${c.V1}\\text{ mL}$ of $${c.M1}\\text{ M}$ $${c.s}$ to dilute it to $${c.M2}\\text{ M}$?`
          : `The volume of water to be added to $${c.V1}\\text{ mL}$ of $${c.M1}\\text{ M}$ $${c.s}$ to obtain a $${c.M2}\\text{ M}$ solution is:`;
        const sol = `By dilution law $M_1 V_1 = M_2 V_2 \\implies V_2 = \\frac{${c.M1}\\times ${c.V1}}{${c.M2}} = ${fmt(V2)}\\text{ mL}$. Volume of water added $= V_2 - V_1 = ${fmt(V2)} - ${c.V1} = ${fmt(Vadd)}\\text{ mL}$.`;
        if (c.num) {
          out.push(buildNum({ id: `${cid}-g6-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: Vadd, solution: sol }));
        } else {
          const opts = numericOptions(Vadd, 'mL', [1.25, 0.5, 1.5, 2]);
          out.push(buildMcq({ id: `${cid}-g6-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...opts, solution: sol }));
        }
      } else {
        const excess = (c.M1 * c.V1 - c.M2 * c.V2) / (c.V1 + c.V2);
        const q = `$${c.V1}\\text{ mL}$ of $${c.M1}\\text{ M}$ $\\text{HCl}$ is mixed with $${c.V2}\\text{ mL}$ of $${c.M2}\\text{ M}$ $\\text{NaOH}$. The molarity of $\\text{H}^+$ ions in the resulting solution is:`;
        const sol = `Millimoles of $\\text{H}^+ = ${c.M1}\\times ${c.V1} = ${fmt(c.M1 * c.V1)}$, millimoles of $\\text{OH}^- = ${c.M2}\\times ${c.V2} = ${fmt(c.M2 * c.V2)}$. Excess $\\text{H}^+ = ${fmt(c.M1 * c.V1 - c.M2 * c.V2)}\\text{ mmol}$ in $${c.V1 + c.V2}\\text{ mL}$, so $[\\text{H}^+] = ${fmt(excess)}\\text{ M}$.`;
        const opts = numericOptions(excess, 'M', [0.5, 2, 1.5, 2.5]);
        out.push(buildMcq({ id: `${cid}-g6-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, ...opts, solution: sol }));
      }
    });

    // --- Generator 7: Volume Strength of H2O2 (9 cases, 2 num) ---
    const h2o2Cases = [
      { ask: 'M', V: 22.4, num: false },
      { ask: 'M', V: 33.6, num: true },
      { ask: 'M', V: 5.6, num: false },
      { ask: 'N', V: 28, num: false },
      { ask: 'N', V: 16.8, num: false },
      { ask: 'V_from_M', M: 2.5, num: true },
      { ask: 'V_from_M', M: 1.5, num: false },
      { ask: 'pct', V: 22.4, num: false },
      { ask: 'pct', V: 56, num: false }
    ];
    h2o2Cases.forEach((c, i) => {
      const tag = nextTag();
      if (c.ask === 'M') {
        const M = c.V / 11.2;
        const q = c.num
          ? `Calculate the molarity (in $\\text{M}$) of a "$${c.V}\\text{ V}$" aqueous solution of $\\text{H}_2\\text{O}_2$ (at STP, $22.4\\text{ L mol}^{-1}$).`
          : `The molarity of a "$${c.V}\\text{ V}$" $\\text{H}_2\\text{O}_2$ solution (assuming $22.4\\text{ L mol}^{-1}$ at STP) is:`;
        const sol = `For $\\text{H}_2\\text{O}_2$, $M = \\frac{\\text{Volume strength}}{11.2} = \\frac{${c.V}}{11.2} = ${fmt(M)}\\text{ M}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g7-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: M, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g7-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(M, 'M', [0.5, 2, 1.5, 3]), solution: sol }));
      } else if (c.ask === 'N') {
        const N = c.V / 5.6;
        const q = `The normality of a "$${c.V}\\text{ V}$" $\\text{H}_2\\text{O}_2$ solution is:`;
        const sol = `Using $N = \\frac{\\text{Volume strength}}{5.6} = \\frac{${c.V}}{5.6} = ${fmt(N)}\\text{ N}$.`;
        out.push(buildMcq({ id: `${cid}-g7-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(N, 'N', [0.5, 2, 1.5, 0.25]), solution: sol }));
      } else if (c.ask === 'V_from_M') {
        const V = c.M * 11.2;
        const q = c.num
          ? `Calculate the volume strength (in $\\text{V}$) of a $${c.M}\\text{ M}$ aqueous $\\text{H}_2\\text{O}_2$ solution (using $22.4\\text{ L mol}^{-1}$ at STP).`
          : `The volume strength of a $${c.M}\\text{ M}$ aqueous $\\text{H}_2\\text{O}_2$ solution is:`;
        const sol = `$\\text{Volume strength} = 11.2 \\times M = 11.2 \\times ${c.M} = ${fmt(V)}\\text{ V}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g7-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: V, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g7-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(V, 'V', [0.5, 2, 1.5, 0.25]), solution: sol }));
      } else {
        const pct = (c.V / 11.2) * 3.4;
        const q = `The percentage strength ($\\%\\text{ w/v}$) of a "$${c.V}\\text{ V}$" aqueous $\\text{H}_2\\text{O}_2$ solution is:`;
        const sol = `$M = \\frac{${c.V}}{11.2} = ${fmt(c.V / 11.2)}\\text{ M}$. Mass in $100\\text{ mL} = \\frac{M \\times 34}{10} = 3.4 M = ${fmt(pct)}\\%\\text{ w/v}$.`;
        out.push(buildMcq({ id: `${cid}-g7-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, ...pctOptions(pct, [0.5, 2, 1.5, 0.25]), solution: sol }));
      }
    });

    // --- Generator 8: Oleum Labeling (% Free SO3) (9 cases, 2 num) ---
    const oleumX = [
      { x: 4.5, ask: 'so3', num: false },
      { x: 9, ask: 'so3', num: true },
      { x: 13.5, ask: 'so3', num: false },
      { x: 18, ask: 'so3', num: false },
      { x: 2.25, ask: 'so3', num: false },
      { x: 6.75, ask: 'so3', num: false },
      { x: 11.25, ask: 'label', num: true },
      { x: 15.75, ask: 'label', num: false },
      { x: 20.25, ask: 'h2so4', num: false }
    ];
    oleumX.forEach((c, i) => {
      const tag = nextTag();
      const label = 100 + c.x;
      const freeSO3 = (80 / 18) * c.x;
      const h2so4 = 100 - freeSO3;
      if (c.ask === 'so3') {
        const q = c.num
          ? `An oleum sample is labelled as "$${fmt(label)}\\%$". Calculate the percentage of free $\\text{SO}_3$ by mass in the sample.`
          : `The percentage of free $\\text{SO}_3$ by mass in an oleum sample labelled "$${fmt(label)}\\%$" is:`;
        const sol = `$${fmt(c.x)}\\text{ g}$ of $\\text{H}_2\\text{O}$ reacts with $\\frac{80}{18}\\times ${fmt(c.x)} = ${fmt(freeSO3)}\\text{ g}$ of free $\\text{SO}_3$ per $100\\text{ g}$ oleum. Thus free $\\text{SO}_3 = ${fmt(freeSO3)}\\%$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g8-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: freeSO3, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g8-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, ...pctOptions(freeSO3, [0.5, 1.5, 0.75, 1.25]), solution: sol }));
      } else if (c.ask === 'label') {
        const q = c.num
          ? `An oleum sample contains $${fmt(freeSO3)}\\%$ free $\\text{SO}_3$ by mass. Find its percentage labelling (e.g., $109$ for $109\\%$).`
          : `The percentage labelling of an oleum sample containing $${fmt(freeSO3)}\\%$ free $\\text{SO}_3$ by mass is:`;
        const sol = `Water required for $${fmt(freeSO3)}\\text{ g}$ free $\\text{SO}_3 = \\frac{18}{80}\\times ${fmt(freeSO3)} = ${fmt(c.x)}\\text{ g}$. Hence oleum label $= 100 + ${fmt(c.x)} = ${fmt(label)}\\%$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g8-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: label, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g8-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, correct: `$${fmt(label)}\\%$`, distractors: [`$${fmt(100 + c.x / 2)}\\%$`, `$${fmt(100 + c.x * 1.5)}\\%$`, `$${fmt(100 + freeSO3 / 10)}\\%$`], solution: sol }));
      } else {
        const q = `An oleum sample is labelled as "$${fmt(label)}\\%$". The mass percentage of $\\text{H}_2\\text{SO}_4$ originally present in the sample is:`;
        const sol = `Free $\\text{SO}_3 = \\frac{80}{18}\\times ${fmt(c.x)} = ${fmt(freeSO3)}\\%$. Therefore, original $\\text{H}_2\\text{SO}_4 = 100 - ${fmt(freeSO3)} = ${fmt(h2so4)}\\%$.`;
        out.push(buildMcq({ id: `${cid}-g8-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, ...pctOptions(h2so4, [2, 3, 4, 5]), solution: sol }));
      }
    });

    // --- Generator 9: Average Atomic Mass & Isotope Abundance (8 cases, 2 num) ---
    const isoCases = [
      { el: 'B', a1: 10, a2: 11, p1: 20, ask: 'avg', num: false },
      { el: 'Cl', a1: 35, a2: 37, p1: 75, ask: 'avg', num: false },
      { el: 'Cu', a1: 63, a2: 65, p1: 70, ask: 'avg', num: true },
      { el: 'Ne', a1: 20, a2: 22, p1: 90, ask: 'avg', num: false },
      { el: 'Br', a1: 79, a2: 81, p1: 50, ask: 'avg', num: false },
      { el: 'Ga', a1: 69, a2: 71, p1: 60, ask: 'pct2', num: true },
      { el: 'Ag', a1: 107, a2: 109, p1: 55, ask: 'pct2', num: false },
      { el: 'Li', a1: 6, a2: 7, p1: 10, ask: 'pct2', num: false }
    ];
    isoCases.forEach((c, i) => {
      const tag = nextTag();
      const p2 = 100 - c.p1;
      const avg = (c.a1 * c.p1 + c.a2 * p2) / 100;
      if (c.ask === 'avg') {
        const q = c.num
          ? `Element $\\text{${c.el}}$ has two isotopes $^{${c.a1}}\\text{${c.el}}$ ($${c.p1}\\%$) and $^{${c.a2}}\\text{${c.el}}$ ($${p2}\\%$). Calculate its average atomic mass (in $\\text{u}$).`
          : `Naturally occurring $\\text{${c.el}}$ consists of $${c.p1}\\%$ $^{${c.a1}}\\text{${c.el}}$ and $${p2}\\%$ $^{${c.a2}}\\text{${c.el}}$. Its average atomic mass is:`;
        const sol = `$A_{\\text{avg}} = \\frac{${c.a1}(${c.p1}) + ${c.a2}(${p2})}{100} = ${fmt(avg)}\\text{ u}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g9-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: avg, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g9-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${fmt(avg)}\\text{ u}$`, distractors: [`$${fmt(avg + 0.4)}\\text{ u}$`, `$${fmt(avg - 0.4)}\\text{ u}$`, `$${fmt(avg + 0.8)}\\text{ u}$`], solution: sol }));
      } else {
        const q = c.num
          ? `Element $\\text{${c.el}}$ has two isotopes $^{${c.a1}}\\text{${c.el}}$ and $^{${c.a2}}\\text{${c.el}}$ with an average atomic mass of $${fmt(avg)}\\text{ u}$. Calculate the percentage abundance of the heavier isotope $^{${c.a2}}\\text{${c.el}}$.`
          : `If element $\\text{${c.el}}$ has isotopes $^{${c.a1}}\\text{${c.el}}$ and $^{${c.a2}}\\text{${c.el}}$ with average atomic mass $${fmt(avg)}\\text{ u}$, the percentage abundance of $^{${c.a2}}\\text{${c.el}}$ is:`;
        const sol = `Let abundance of $^{${c.a2}}\\text{${c.el}}$ be $x\\%$: $\\frac{${c.a2}x + ${c.a1}(100-x)}{100} = ${fmt(avg)} \\implies ${c.a2 - c.a1}x = ${fmt((avg - c.a1) * 100)} \\implies x = ${p2}\\%$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g9-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: p2, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g9-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...pctOptions(p2, [0.5, 1.5, 0.75, 1.25]), solution: sol }));
      }
    });

    // --- Generator 10: POAC & Equivalent Titration Stoichiometry (8 cases, 2 num) ---
    const eqCases = [
      { ox: '\\text{KMnO}_4', nOx: 5, red: '\\text{FeSO}_4', nRed: 1, mRed: 2.5, num: false },
      { ox: '\\text{KMnO}_4', nOx: 5, red: '\\text{H}_2\\text{C}_2\\text{O}_4', nRed: 2, mRed: 2.5, num: true },
      { ox: '\\text{K}_2\\text{Cr}_2\\text{O}_7', nOx: 6, red: '\\text{FeSO}_4', nRed: 1, mRed: 3, num: false },
      { ox: '\\text{K}_2\\text{Cr}_2\\text{O}_7', nOx: 6, red: '\\text{FeC}_2\\text{O}_4', nRed: 3, mRed: 4, num: false },
      { ox: '\\text{KMnO}_4', nOx: 5, red: '\\text{FeC}_2\\text{O}_4', nRed: 3, mRed: 5, num: true },
      { ox: '\\text{K}_2\\text{Cr}_2\\text{O}_7', nOx: 6, red: '\\text{H}_2\\text{C}_2\\text{O}_4', nRed: 2, mRed: 6, num: false },
      { ox: '\\text{KMnO}_4', nOx: 5, red: '\\text{Fe}_2(\\text{C}_2\\text{O}_4)_3', nRed: 6, mRed: 2.5, num: false },
      { ox: '\\text{K}_2\\text{Cr}_2\\text{O}_7', nOx: 6, red: '\\text{Sn}^{2+}', nRed: 2, mRed: 9, num: false }
    ];
    eqCases.forEach((c, i) => {
      const tag = nextTag();
      const molesOx = (c.mRed * c.nRed) / c.nOx;
      const q = c.num
        ? `Calculate the number of moles of $${c.ox}$ required to completely oxidize $${c.mRed}\\text{ mol}$ of $${c.red}$ in acidic medium.`
        : `The number of moles of $${c.ox}$ required to completely oxidize $${c.mRed}\\text{ mol}$ of $${c.red}$ in acidic medium is:`;
      const sol = `Equating gram-equivalents: $n(\\text{ox}) \\times n_{\\text{ox}} = n(\\text{red}) \\times n_{\\text{red}} \\implies n(${c.ox}) \\times ${c.nOx} = ${c.mRed} \\times ${c.nRed} \\implies n(${c.ox}) = ${fmt(molesOx)}\\text{ mol}$.`;
      if (c.num) out.push(buildNum({ id: `${cid}-g10-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: molesOx, solution: sol }));
      else out.push(buildMcq({ id: `${cid}-g10-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, ...numericOptions(molesOx, 'mol', [0.5, 2, 1.5, 3]), solution: sol }));
    });

    return out;
  },

  // =========================================================================
  // 2. ATOMIC STRUCTURE (chem-atomic)
  // =========================================================================
  'chem-atomic': () => {
    const out = [];
    const cid = 'chem-atomic';
    let idx = 0;
    const nextTag = () => shiftForIndex(idx++);

    // --- 18 Hand-crafted 2026/2025 Conceptual / NCERT / Statement / Trap MCQs ---
    pushHandcrafted(out, cid, [
      {
        diff: 'Easy',
        q: 'The anomalous ground-state electronic configurations of $\\text{Cr}$ ($Z=24$, $[\\text{Ar}]3d^5 4s^1$) and $\\text{Cu}$ ($Z=29$, $[\\text{Ar}]3d^{10} 4s^1$) are primarily stabilized by:',
        a: 'Symmetrical electron distribution and high exchange energy of half-filled / fully-filled $3d$ subshells',
        d: [
          'Higher nuclear charge in $\\text{Cr}$ and $\\text{Cu}$ compared to $\\text{Mn}$ and $\\text{Zn}$',
          'Violation of Pauli exclusion principle in $4s$ orbitals',
          'Stronger shielding of $4s$ electrons by $3p$ orbitals'
        ],
        s: 'Half-filled ($3d^5$) and completely filled ($3d^{10}$) subshells maximize symmetrical distribution and the number of parallel-spin exchanges ($\\frac{n(n-1)}{2}$), lowering total energy.'
      },
      {
        diff: 'Hard',
        q: 'Which statement regarding the nodal surfaces of the $3d_{z^2}$ orbital is correct?',
        a: 'It has $0$ radial nodes, $0$ nodal planes, and $2$ conical angular nodal surfaces.',
        d: [
          'It has $1$ radial node and $2$ planar nodal surfaces.',
          'It has $0$ radial nodes and $2$ perpendicular nodal planes.',
          'It has $2$ radial nodes and $0$ angular nodes.'
        ],
        s: 'For $3d_{z^2}$, $n=3, l=2$: radial nodes $= n-l-1 = 0$, angular nodes $= l = 2$. Unlike the other four $d$-orbitals which have $2$ nodal planes, $3d_{z^2}$ has $2$ nodal cones ($3\\cos^2\\theta - 1 = 0$) and $0$ nodal planes.'
      },
      {
        diff: 'Moderate',
        q: 'For the $3s$ orbital of a hydrogen atom, the plot of radial probability distribution function $4\\pi r^2 R^2(r)$ versus $r$ exhibits:',
        a: '$3$ maxima and $2$ radial nodes',
        d: ['$2$ maxima and $2$ radial nodes', '$3$ maxima and $3$ radial nodes', '$1$ maximum and $2$ radial nodes'],
        s: 'An $ns$ orbital has $n - l - 1 = n - 1$ radial nodes and $n - l = n$ maxima in $4\\pi r^2 R^2(r)$. Thus $3s$ has $2$ radial nodes and $3$ maxima (with the outermost maximum being highest).'
      },
      {
        diff: 'Moderate',
        q: 'Statement I: According to the $(n+l)$ rule, the $4s$ orbital is filled before the $3d$ orbital in neutral potassium ($Z=19$).\nStatement II: During ionization of $3d$-block transition metals, electrons are removed first from the $4s$ orbital rather than $3d$.',
        a: 'Both Statement I and Statement II are true.',
        d: [
          'Statement I is true, but Statement II is false.',
          'Statement I is false, but Statement II is true.',
          'Both Statement I and Statement II are false.'
        ],
        s: 'For neutral K, $4s$ ($n+l=4$) lies lower than $3d$ ($n+l=5$). Once $3d$ electrons are populated, $3d$ penetrates closer to the nucleus and drops below $4s$ in energy, so ionization removes $4s$ electrons first.'
      },
      {
        diff: 'Easy',
        q: 'The rule that no two electrons in the same atom can have an identical set of all four quantum numbers $(n, l, m_l, m_s)$ is:',
        a: 'Pauli Exclusion Principle',
        d: ['Hund\'s Rule of Maximum Multiplicity', 'Aufbau Principle', 'Heisenberg Uncertainty Principle'],
        s: 'Pauli Exclusion Principle restricts each orbital (defined by $n, l, m_l$) to at most two electrons having opposite spins ($m_s = +\\frac{1}{2}$ and $-\\frac{1}{2}$).'
      },
      {
        diff: 'Moderate',
        q: 'Statement I: In the photoelectric effect, increasing the intensity of incident radiation above the threshold frequency increases the maximum kinetic energy of emitted photoelectrons.\nStatement II: Increasing the intensity increases the number of photoelectrons emitted per second.',
        a: 'Statement I is false, but Statement II is true.',
        d: [
          'Both Statement I and Statement II are true.',
          'Statement I is true, but Statement II is false.',
          'Both Statement I and Statement II are false.'
        ],
        s: '$K_{\\max} = h\\nu - \\phi_0$ depends only on frequency $\\nu$, NOT intensity (Statement I is false). Higher intensity means more photons per second, hence higher photocurrent (Statement II is true).'
      },
      {
        diff: 'Easy',
        q: 'Which of the following phenomena CANNOT be explained by Bohr\'s atomic model?',
        a: 'Splitting of spectral lines in a magnetic field (Zeeman effect) and multi-electron spectra',
        d: [
          'Line spectrum of $\\text{He}^+$ ion',
          'Quantized angular momentum $L = nh/(2\\pi)$ in H-atom',
          'Ionization energy of ground-state hydrogen atom'
        ],
        s: 'Bohr\'s model works only for one-electron species ($\\text{H}, \\text{He}^+, \\text{Li}^{2+}$) and fails to explain multi-electron spectra, fine structure, Zeeman effect, and Stark effect.'
      },
      {
        diff: 'Easy',
        q: 'The Balmer series of the hydrogen emission spectrum lies in which region of the electromagnetic spectrum?',
        a: 'Visible region',
        d: ['Ultraviolet region', 'Infrared region', 'Microwave region'],
        s: 'In the hydrogen spectrum: Lyman ($n_1=1$) is UV, Balmer ($n_1=2$) is Visible, and Paschen ($n_1=3$), Brackett ($n_1=4$), Pfund ($n_1=5$) are Infrared.'
      },
      {
        diff: 'Moderate',
        q: 'Which pair of ions has the exact same spin-only magnetic moment ($\\mu = \\sqrt{35}\\text{ BM}$)?',
        a: '$\\text{Mn}^{2+}$ and $\\text{Fe}^{3+}$',
        d: ['$\\text{Fe}^{2+}$ and $\\text{Mn}^{2+}$', '$\\text{Cr}^{3+}$ and $\\text{Fe}^{2+}$', '$\\text{Ni}^{2+}$ and $\\text{Cu}^{2+}$'],
        s: 'Both $\\text{Mn}^{2+}$ and $\\text{Fe}^{3+}$ have the $[\\text{Ar}]3d^5$ configuration with $n = 5$ unpaired electrons, giving $\\mu = \\sqrt{5(5+2)} = \\sqrt{35} \\approx 5.92\\text{ BM}$.'
      },
      {
        diff: 'Moderate',
        q: 'In a hydrogen atom, the degeneracy (number of orbitals having the exact same energy) of the $n = 4$ energy level is:',
        a: '$16$',
        d: ['$4$', '$8$', '$32$'],
        s: 'In one-electron species like H, orbital energy depends solely on $n$ ($4s = 4p = 4d = 4f$). Total degenerate orbitals $= n^2 = 4^2 = 16$ (holding up to $2n^2 = 32$ electrons).'
      },
      {
        diff: 'Easy',
        q: 'The orbital angular momentum of an electron in any $s$-orbital ($1s, 2s, 3s, \\dots$) is:',
        a: 'Zero',
        d: ['$\\frac{h}{2\\pi}$', '$\\sqrt{2}\\frac{h}{2\\pi}$', '$\\frac{nh}{2\\pi}$'],
        s: 'Orbital angular momentum $L = \\sqrt{l(l+1)}\\hbar$. For any $s$-orbital, $l = 0$, so $L = 0$ regardless of the principal quantum number $n$.'
      },
      {
        diff: 'Moderate',
        q: 'Statement I: The wavefunction $\\psi$ of an electron can be positive, negative, or zero.\nStatement II: The probability density $|\\psi|^2$ at any point is always non-negative.',
        a: 'Both Statement I and Statement II are true.',
        d: [
          'Statement I is true, but Statement II is false.',
          'Statement I is false, but Statement II is true.',
          'Both Statement I and Statement II are false.'
        ],
        s: 'Wavefunction $\\psi$ is an amplitude and carries algebraic sign ($+$ or $-$ lobes), whereas probability density $|\\psi|^2 \\ge 0$ everywhere.'
      },
      {
        diff: 'Easy',
        q: 'Which two $d$-orbitals have their lobes directed directly along the Cartesian coordinate axes?',
        a: '$d_{x^2-y^2}$ and $d_{z^2}$',
        d: ['$d_{xy}$ and $d_{yz}$', '$d_{xz}$ and $d_{z^2}$', '$d_{xy}$ and $d_{x^2-y^2}$'],
        s: 'The $e_g$ set ($d_{x^2-y^2}$ and $d_{z^2}$) has electron density along the $x, y, z$ axes, while the $t_{2g}$ set ($d_{xy}, d_{yz}, d_{xz}$) lies in between the axes at $45^\\circ$.'
      },
      {
        diff: 'Moderate',
        q: 'The splitting of atomic spectral lines in the presence of an external electric field is known as the:',
        a: 'Stark effect',
        d: ['Zeeman effect', 'Compton effect', 'Raman effect'],
        s: 'Stark effect is spectral line splitting in an electric field, whereas Zeeman effect is splitting in a magnetic field.'
      },
      {
        diff: 'Moderate',
        q: 'According to Heisenberg\'s uncertainty principle, an electron cannot reside inside an atomic nucleus of diameter $\\sim 10^{-15}\\text{ m}$ because:',
        a: 'its minimum uncertainty in velocity would exceed the speed of light $c$.',
        d: [
          'protons repel electrons electrostatically inside the nucleus.',
          'its de Broglie wavelength would become zero.',
          'the Pauli principle forbids electrons from sharing space with neutrons.'
        ],
        s: 'Taking $\\Delta x \\approx 10^{-15}\\text{ m}$, $\\Delta v \\ge \\frac{h}{4\\pi m_e \\Delta x} \\approx 5.8 \\times 10^{10}\\text{ m s}^{-1} \\gg c = 3\\times 10^8\\text{ m s}^{-1}$, which is physically impossible.'
      },
      {
        diff: 'Easy',
        q: 'For a hydrogen-like atom in the $n$-th Bohr orbit, the ratio of kinetic energy ($KE$) to potential energy ($PE$) is:',
        a: '$-1 : 2$',
        d: ['$1 : 2$', '$-2 : 1$', '$1 : -1$'],
        s: 'In Bohr\'s model, $KE = -E_n$ and $PE = 2E_n$, so $\\frac{KE}{PE} = \\frac{-E_n}{2E_n} = -\\frac{1}{2}$.'
      },
      {
        diff: 'Moderate',
        q: 'The maximum number of electrons in an atom that can simultaneously have $n = 4$ and $m_s = +\\frac{1}{2}$ is:',
        a: '$16$',
        d: ['$32$', '$8$', '$4$'],
        s: 'The $n=4$ shell contains $n^2 = 16$ orbitals. Each orbital holds at most one electron with $m_s = +\\frac{1}{2}$, giving a maximum of $16$ such electrons.'
      },
      {
        diff: 'Moderate',
        q: 'According to Bohr\'s quantization condition and de Broglie\'s hypothesis, the circumference of the $n$-th Bohr orbit equals:',
        a: '$n$ times the de Broglie wavelength of the orbiting electron ($2\\pi r_n = n\\lambda$)',
        d: [
          '$n^2$ times the de Broglie wavelength ($2\\pi r_n = n^2\\lambda$)',
          '$\\lambda / n$',
          '$2n\\lambda$'
        ],
        s: 'From $mvr_n = \\frac{nh}{2\\pi}$ and $\\lambda = \\frac{h}{mv}$, we directly get $2\\pi r_n = n\\lambda$, representing a standing electron wave around the orbit.'
      }
    ]);

    // --- Generator 1: Photon Energy & Number of Photons (9 cases, 2 num) ---
    // Use hc = 1240 eV nm for super clean numbers!
    const photCases = [
      { ask: 'E', lam: 310, num: false },
      { ask: 'E', lam: 400, num: true },
      { ask: 'E', lam: 620, num: false },
      { ask: 'E', lam: 248, num: false },
      { ask: 'E', lam: 124, num: false },
      { ask: 'lam', E: 2.5, num: true },
      { ask: 'lam', E: 4.0, num: false },
      { ask: 'N', P: 25, lam: 600, exp: 19, val: 7.55, num: false }, // N = P*lam/(hc) -> exact check below
      { ask: 'N', P: 100, lam: 400, exp: 20, val: 2.01, num: false }
    ];
    photCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.ask === 'E') {
        const E = 1240 / c.lam;
        const q = c.num
          ? `Taking $hc = 1240\\text{ eV}\\cdot\\text{nm}$, calculate the energy (in $\\text{eV}$) of a photon of wavelength $${c.lam}\\text{ nm}$.`
          : `Taking $hc = 1240\\text{ eV}\\cdot\\text{nm}$, the energy of a photon of wavelength $${c.lam}\\text{ nm}$ is:`;
        const sol = `$E = \\frac{hc}{\\lambda} = \\frac{1240}{${c.lam}} = ${fmt(E)}\\text{ eV}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g1-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: E, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g1-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(E, 'eV', [0.5, 2, 1.5, 0.25]), solution: sol }));
      } else if (c.ask === 'lam') {
        const lam = 1240 / c.E;
        const q = c.num
          ? `Taking $hc = 1240\\text{ eV}\\cdot\\text{nm}$, find the wavelength (in $\\text{nm}$) of a photon having energy $${c.E}\\text{ eV}$.`
          : `The wavelength of a photon carrying $${c.E}\\text{ eV}$ of energy ($hc = 1240\\text{ eV}\\cdot\\text{nm}$) is:`;
        const sol = `$\\lambda = \\frac{hc}{E} = \\frac{1240}{${c.E}} = ${fmt(lam)}\\text{ nm}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g1-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: lam, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g1-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(lam, 'nm', [0.5, 2, 1.5, 0.25]), solution: sol }));
      } else {
        // Exact N = P * lam(m) / (6.626e-34 * 3e8)
        const h = 6.626e-34;
        const cl = 3e8;
        const N = (c.P * (c.lam * 1e-9)) / (h * cl);
        const coeff = N / Math.pow(10, c.exp);
        const q = `A $${c.P}\\text{ W}$ monochromatic light source emits photons of wavelength $${c.lam}\\text{ nm}$. The number of photons emitted per second is approximately:`;
        const sol = `$N = \\frac{P\\lambda}{hc} = \\frac{${c.P} \\times ${c.lam}\\times 10^{-9}}{6.626\\times 10^{-34}\\times 3\\times 10^8} \\approx ${fmt(coeff, 2)} \\times 10^{${c.exp}}\\text{ s}^{-1}$.`;
        out.push(buildMcq({
          id: `${cid}-g1-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q,
          correct: `$${fmt(coeff, 2)} \\times 10^{${c.exp}}$`,
          distractors: [`$${fmt(coeff * 2, 2)} \\times 10^{${c.exp}}$`, `$${fmt(coeff / 2, 2)} \\times 10^{${c.exp}}$`, `$${fmt(coeff, 2)} \\times 10^{${c.exp - 1}}$`],
          solution: sol
        }));
      }
    });

    // --- Generator 2: Photoelectric Effect (9 cases, 3 num) ---
    const peCases = [
      { lam: 248, phi: 2.0, ask: 'K', num: false },
      { lam: 310, phi: 2.2, ask: 'K', num: true },
      { lam: 200, phi: 4.2, ask: 'Vs', num: false },
      { lam: 400, phi: 2.1, ask: 'Vs', num: true },
      { lam: 155, phi: 3.5, ask: 'K', num: false },
      { lam: 250, phi: 2.46, ask: 'Vs', num: false },
      { lam: 300, phi: 2.13, ask: 'K', num: false },
      { lam: 0, phi: 3.1, ask: 'lam0', num: true },
      { lam: 0, phi: 2.48, ask: 'lam0', num: false }
    ];
    peCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.ask === 'lam0') {
        const lam0 = 1240 / c.phi;
        const q = c.num
          ? `The work function of a metal is $${c.phi}\\text{ eV}$. Taking $hc = 1240\\text{ eV}\\cdot\\text{nm}$, calculate its threshold wavelength (in $\\text{nm}$).`
          : `For a metal with work function $${c.phi}\\text{ eV}$ ($hc = 1240\\text{ eV}\\cdot\\text{nm}$), the threshold wavelength is:`;
        const sol = `$\\lambda_0 = \\frac{hc}{\\phi_0} = \\frac{1240}{${c.phi}} = ${fmt(lam0)}\\text{ nm}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g2-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: lam0, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g2-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(lam0, 'nm', [0.5, 2, 1.5, 0.25]), solution: sol }));
      } else {
        const E = 1240 / c.lam;
        const K = E - c.phi;
        const unit = c.ask === 'K' ? 'eV' : 'V';
        const label = c.ask === 'K' ? 'maximum kinetic energy (in $\\text{eV}$)' : 'stopping potential (in $\\text{V}$)';
        const q = c.num
          ? `Light of wavelength $${c.lam}\\text{ nm}$ strikes a metal of work function $${c.phi}\\text{ eV}$. Taking $hc = 1240\\text{ eV}\\cdot\\text{nm}$, find the ${label} of emitted photoelectrons.`
          : `When radiation of wavelength $${c.lam}\\text{ nm}$ is incident on a metal surface of work function $${c.phi}\\text{ eV}$ ($hc = 1240\\text{ eV}\\cdot\\text{nm}$), the ${label} is:`;
        const sol = `$E = \\frac{1240}{${c.lam}} = ${fmt(E)}\\text{ eV}$. By Einstein\'s equation, $K_{\\max} = E - \\phi_0 = ${fmt(E)} - ${c.phi} = ${fmt(K)}\\text{ eV}$ (stopping potential $V_s = ${fmt(K)}\\text{ V}$).`;
        if (c.num) out.push(buildNum({ id: `${cid}-g2-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: K, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g2-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, ...numericOptions(K, unit, [0.5, 2, 1.5, 1.25]), solution: sol }));
      }
    });

    // --- Generator 3: Bohr Orbit Radius & Velocity Ratios (9 cases, 2 num) ---
    const bohrRVCases = [
      { kind: 'r', sp: '\\text{He}^+', Z: 2, n: 2, num: false },
      { kind: 'r', sp: '\\text{Li}^{2+}', Z: 3, n: 3, num: false },
      { kind: 'r', sp: '\\text{Be}^{3+}', Z: 4, n: 2, num: true },
      { kind: 'r', sp: '\\text{H}', Z: 1, n: 3, num: false },
      { kind: 'r_ratio', sp1: '\\text{He}^+', Z1: 2, n1: 2, sp2: '\\text{Li}^{2+}', Z2: 3, n2: 3, num: false },
      { kind: 'r_ratio', sp1: '\\text{H}', Z1: 1, n1: 2, sp2: '\\text{Be}^{3+}', Z2: 4, n2: 4, num: true },
      { kind: 'v_ratio', sp1: '\\text{He}^+', Z1: 2, n1: 1, sp2: '\\text{H}', Z2: 1, n2: 2, num: false },
      { kind: 'v_ratio', sp1: '\\text{Li}^{2+}', Z1: 3, n1: 2, sp2: '\\text{He}^+', Z2: 2, n2: 3, num: false },
      { kind: 'v_ratio', sp1: '\\text{Be}^{3+}', Z1: 4, n1: 2, sp2: '\\text{H}', Z2: 1, n2: 1, num: false }
    ];
    bohrRVCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.kind === 'r') {
        const mult = (c.n * c.n) / c.Z;
        const rVal = 0.529 * mult;
        if (c.num) {
          const q = `If the first Bohr radius of the hydrogen atom is $a_0$, then the radius of the $n = ${c.n}$ orbit of $${c.sp}$ is $x\\,a_0$. Find the value of $x$.`;
          const sol = `$r_n = a_0 \\frac{n^2}{Z} = a_0 \\frac{${c.n}^2}{${c.Z}} = ${fmt(mult)}\\,a_0 \\implies x = ${fmt(mult)}$.`;
          out.push(buildNum({ id: `${cid}-g3-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: mult, solution: sol }));
        } else {
          const q = `The radius of the $n = ${c.n}$ Bohr orbit of $${c.sp}$ (taking $a_0 = 0.529\\text{ \\AA}$) is:`;
          const sol = `$r_n = 0.529 \\times \\frac{n^2}{Z} = 0.529 \\times \\frac{${c.n * c.n}}{${c.Z}} = ${fmt(rVal, 3)}\\text{ \\AA}$.`;
          out.push(buildMcq({ id: `${cid}-g3-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${fmt(rVal, 3)}\\text{ \\AA}$`, distractors: [`$${fmt(rVal * 2, 3)}\\text{ \\AA}$`, `$${fmt(rVal / 2, 3)}\\text{ \\AA}$`, `$${fmt(rVal * 1.5, 3)}\\text{ \\AA}$`], solution: sol }));
        }
      } else if (c.kind === 'r_ratio') {
        const ratio = ((c.n1 * c.n1) / c.Z1) / ((c.n2 * c.n2) / c.Z2);
        const q = c.num
          ? `Calculate the ratio of the radius of the $n = ${c.n1}$ orbit of $${c.sp1}$ to the radius of the $n = ${c.n2}$ orbit of $${c.sp2}$.`
          : `The ratio of the radius of the $n = ${c.n1}$ orbit of $${c.sp1}$ to that of the $n = ${c.n2}$ orbit of $${c.sp2}$ is:`;
        const sol = `$\\frac{r_1}{r_2} = \\frac{n_1^2 / Z_1}{n_2^2 / Z_2} = \\frac{${c.n1}^2 / ${c.Z1}}{${c.n2}^2 / ${c.Z2}} = ${fmt(ratio, 2)}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g3-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: ratio, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g3-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(ratio, '', [1.5, 0.5, 2, 0.75]), solution: sol }));
      } else {
        const ratio = (c.Z1 / c.n1) / (c.Z2 / c.n2);
        const q = `The ratio of the velocity of an electron in the $n = ${c.n1}$ orbit of $${c.sp1}$ to that in the $n = ${c.n2}$ orbit of $${c.sp2}$ is:`;
        const sol = `Since $v_n \\propto \\frac{Z}{n}$, $\\frac{v_1}{v_2} = \\frac{Z_1 / n_1}{Z_2 / n_2} = \\frac{${c.Z1} / ${c.n1}}{${c.Z2} / ${c.n2}} = ${fmt(ratio, 2)}$.`;
        out.push(buildMcq({ id: `${cid}-g3-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(ratio, '', [0.5, 2, 1.5, 0.25]), solution: sol }));
      }
    });

    // --- Generator 4: Bohr Energy, IE & Excitation Energy (9 cases, 3 num) ---
    const bohrECases = [
      { ask: 'IE', sp: '\\text{He}^+', Z: 2, n: 1, num: false },
      { ask: 'IE', sp: '\\text{Li}^{2+}', Z: 3, n: 1, num: true },
      { ask: 'IE', sp: '\\text{He}^+', Z: 2, n: 2, num: false },
      { ask: 'IE', sp: '\\text{Be}^{3+}', Z: 4, n: 2, num: true },
      { ask: 'En', sp: '\\text{H}', Z: 1, n: 2, num: false },
      { ask: 'En', sp: '\\text{Li}^{2+}', Z: 3, n: 3, num: false },
      { ask: 'ex', sp: '\\text{H}', Z: 1, n1: 1, n2: 2, num: false },
      { ask: 'ex', sp: '\\text{He}^+', Z: 2, n1: 1, n2: 2, num: true },
      { ask: 'ex', sp: '\\text{H}', Z: 1, n1: 1, n2: 3, num: false }
    ];
    bohrECases.forEach((c, i) => {
      const tag = nextTag();
      if (c.ask === 'IE') {
        const val = 13.6 * (c.Z * c.Z) / (c.n * c.n);
        const stateStr = c.n === 1 ? 'ground state' : `$n = ${c.n}$ excited state`;
        const q = c.num
          ? `Calculate the ionization energy (in $\\text{eV}$) of $${c.sp}$ ion from its ${stateStr}.`
          : `The energy required to ionize a $${c.sp}$ ion from its ${stateStr} is:`;
        const sol = `$\\text{IE} = 13.6 \\times \\frac{Z^2}{n^2} = 13.6 \\times \\frac{${c.Z}^2}{${c.n}^2} = ${fmt(val, 2)}\\text{ eV}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: val, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(val, 'eV', [0.5, 2, 0.25, 1.5]), solution: sol }));
      } else if (c.ask === 'En') {
        const val = -13.6 * (c.Z * c.Z) / (c.n * c.n);
        const q = `The total energy of an electron in the $n = ${c.n}$ Bohr orbit of $${c.sp}$ is:`;
        const sol = `$E_n = -13.6 \\times \\frac{Z^2}{n^2} = -13.6 \\times \\frac{${c.Z}^2}{${c.n}^2} = ${fmt(val, 2)}\\text{ eV}$.`;
        out.push(buildMcq({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${fmt(val, 2)}\\text{ eV}$`, distractors: [`$${fmt(-val, 2)}\\text{ eV}$`, `$${fmt(val * 2, 2)}\\text{ eV}$`, `$${fmt(val / 2, 2)}\\text{ eV}$`], solution: sol }));
      } else {
        const dE = 13.6 * c.Z * c.Z * (1 / (c.n1 * c.n1) - 1 / (c.n2 * c.n2));
        const q = c.num
          ? `Calculate the excitation energy (in $\\text{eV}$) required to excite an electron in $${c.sp}$ from $n = ${c.n1}$ to $n = ${c.n2}$.`
          : `The energy absorbed when an electron in $${c.sp}$ transitions from $n = ${c.n1}$ to $n = ${c.n2}$ is:`;
        const sol = `$\\Delta E = 13.6 Z^2 \\left(\\frac{1}{${c.n1}^2} - \\frac{1}{${c.n2}^2}\\right) = 13.6(${c.Z * c.Z})\\left(1 - \\frac{1}{${c.n2 * c.n2}}\\right) = ${fmt(dE, 2)}\\text{ eV}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: dE, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, ...numericOptions(dE, 'eV', [0.5, 1.5, 2, 0.75]), solution: sol }));
      }
    });

    // --- Generator 5: Rydberg Spectral Lines & Max Lines (9 cases, 3 num) ---
    const rydCases = [
      { kind: 'max', n2: 4, n1: 1, num: false },
      { kind: 'max', n2: 5, n1: 1, num: true },
      { kind: 'max', n2: 6, n1: 2, num: true },
      { kind: 'max', n2: 7, n1: 2, num: false },
      { kind: 'max', n2: 6, n1: 1, num: false },
      { kind: 'vis', n2: 5, num: false },
      { kind: 'vis', n2: 6, num: true },
      { kind: 'ratio', label: 'first line of Lyman series to first line of Balmer series', f1: 1 - 1 / 4, f2: 1 / 4 - 1 / 9 },
      { kind: 'ratio', label: 'series limit of Lyman series to series limit of Balmer series', f1: 1, f2: 1 / 4 }
    ];
    rydCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.kind === 'max') {
        const lines = ((c.n2 - c.n1) * (c.n2 - c.n1 + 1)) / 2;
        const q = c.num
          ? `Calculate the maximum number of emission spectral lines obtained when electrons in a sample of hydrogen atoms de-excite from $n = ${c.n2}$ to $n = ${c.n1}$.`
          : `The maximum number of emission lines produced when excited hydrogen atoms transition from $n = ${c.n2}$ down to $n = ${c.n1}$ is:`;
        const sol = `$N_{\\max} = \\frac{(n_2 - n_1)(n_2 - n_1 + 1)}{2} = \\frac{${c.n2 - c.n1} \\times ${c.n2 - c.n1 + 1}}{2} = ${lines}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: lines, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${lines}$`, distractors: [`$${lines - 1}$`, `$${lines + 2}$`, `$${c.n2 - c.n1}$`], solution: sol }));
      } else if (c.kind === 'vis') {
        const visLines = c.n2 - 2;
        const q = c.num
          ? `A sample of hydrogen atoms in the $n = ${c.n2}$ state returns to the ground state. How many spectral lines fall in the visible (Balmer) region?`
          : `When electrons in a hydrogen sample return from $n = ${c.n2}$ to the ground state, the number of lines observed in the visible (Balmer) region is:`;
        const sol = `Visible Balmer lines end at $n_1 = 2$ from $n = 3, \\dots, ${c.n2}$. Number of visible lines $= ${c.n2} - 2 = ${visLines}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: visLines, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${visLines}$`, distractors: [`$${visLines + 1}$`, `$${visLines + 2}$`, `$${visLines - 1}$`], solution: sol }));
      } else {
        const ratio = c.f1 / c.f2;
        const q = `In the hydrogen spectrum, the ratio of the wavenumber ($\\bar{\\nu}$) of the ${c.label} is:`;
        const sol = `$\\frac{\\bar{\\nu}_1}{\\bar{\\nu}_2} = \\frac{${fmt(c.f1, 4)}}{${fmt(c.f2, 4)}} = ${fmt(ratio, 2)}$.`;
        out.push(buildMcq({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, ...numericOptions(ratio, '', [0.5, 2, 0.25, 1.5]), solution: sol }));
      }
    });

    // --- Generator 6: de Broglie Wavelength & Waves in nth Orbit (9 cases, 2 num) ---
    const dbCases = [
      { kind: 'waves', n: 3, sp: '\\text{H}', num: false },
      { kind: 'waves', n: 4, sp: '\\text{He}^+', num: true },
      { kind: 'waves', n: 5, sp: '\\text{Li}^{2+}', num: false },
      { kind: 'V_elec', V: 150, num: false },     // sqrt(150/150) = 1 A
      { kind: 'V_elec', V: 37.5, num: true },     // sqrt(150/37.5) = 2 A
      { kind: 'V_elec', V: 600, num: false },     // sqrt(150/600) = 0.5 A
      { kind: 'ratio_V', V1: 100, V2: 400, num: false },
      { kind: 'ratio_V', V1: 25, V2: 225, num: false },
      { kind: 'ratio_m', p1: 'an $\\alpha$-particle ($m=4\\text{ u}, q=2e$)', p2: 'a proton ($m=1\\text{ u}, q=e$)', val: 0.35, exact: '\\frac{1}{2\\sqrt{2}}' }
    ];
    dbCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.kind === 'waves') {
        const q = c.num
          ? `Find the number of complete de Broglie electron waves formed in the $n = ${c.n}$ Bohr orbit of $${c.sp}$.`
          : `The number of complete de Broglie waves made by an electron in one revolution around the $n = ${c.n}$ Bohr orbit of $${c.sp}$ is:`;
        const sol = `From $2\\pi r_n = n\\lambda$, the number of complete de Broglie waves in the $n$-th orbit is simply $n = ${c.n}$ (independent of $Z$).`;
        if (c.num) out.push(buildNum({ id: `${cid}-g6-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: c.n, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g6-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${c.n}$`, distractors: [`$${c.n * c.n}$`, `$${2 * c.n}$`, `$${c.n - 1}$`], solution: sol }));
      } else if (c.kind === 'V_elec') {
        const lam = Math.sqrt(150 / c.V);
        const q = c.num
          ? `Using $\\lambda \\approx \\sqrt{\\frac{150}{V}}\\text{ \\AA}$, calculate the de Broglie wavelength (in $\\text{\\AA}$) of an electron accelerated from rest through a potential difference of $${c.V}\\text{ V}$.`
          : `The de Broglie wavelength of an electron accelerated from rest through a potential difference of $${c.V}\\text{ V}$ (using $\\lambda = \\sqrt{150/V}\\text{ \\AA}$) is:`;
        const sol = `$\\lambda = \\sqrt{\\frac{150}{${c.V}}} = ${fmt(lam, 2)}\\text{ \\AA}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g6-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: lam, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g6-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${fmt(lam, 2)}\\text{ \\AA}$`, distractors: [`$${fmt(lam * 2, 2)}\\text{ \\AA}$`, `$${fmt(lam / 2, 2)}\\text{ \\AA}$`, `$${fmt(lam * 4, 2)}\\text{ \\AA}$`], solution: sol }));
      } else if (c.kind === 'ratio_V') {
        const ratio = Math.sqrt(c.V2 / c.V1);
        const q = `Two electrons are accelerated from rest through potential differences of $${c.V1}\\text{ V}$ and $${c.V2}\\text{ V}$ respectively. The ratio of their de Broglie wavelengths $\\lambda_1 / \\lambda_2$ is:`;
        const sol = `Since $\\lambda \\propto \\frac{1}{\\sqrt{V}}$, $\\frac{\\lambda_1}{\\lambda_2} = \\sqrt{\\frac{V_2}{V_1}} = \\sqrt{\\frac{${c.V2}}{${c.V1}}} = ${fmt(ratio)}$.`;
        out.push(buildMcq({ id: `${cid}-g6-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(ratio, '', [0.5, 2, 0.25, 4]), solution: sol }));
      } else {
        const q = `If ${c.p1} and ${c.p2} are accelerated from rest through the same potential difference $V$, the ratio $\\lambda_\\alpha / \\lambda_p$ is:`;
        const sol = `$\\lambda = \\frac{h}{\\sqrt{2mqV}} \\implies \\frac{\\lambda_\\alpha}{\\lambda_p} = \\sqrt{\\frac{m_p q_p}{m_\\alpha q_\\alpha}} = \\sqrt{\\frac{1 \\times 1}{4 \\times 2}} = \\frac{1}{2\\sqrt{2}}$.`;
        out.push(buildMcq({ id: `${cid}-g6-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, correct: `$${c.exact}$`, distractors: ['$\\frac{1}{4}$', '$\\frac{1}{\\sqrt{2}}$', '$2\\sqrt{2}$'], solution: sol }));
      }
    });

    // --- Generator 7: Heisenberg Uncertainty Principle (8 cases, 2 num) ---
    const heisCases = [
      { kind: 'dx_eq_dp', desc: 'equal uncertainties in position and momentum ($\\Delta x = \\Delta p$)', ans: '\\frac{1}{2m}\\sqrt{\\frac{h}{\\pi}}', d: ['\\frac{1}{m}\\sqrt{\\frac{h}{\\pi}}', '\\frac{1}{4m}\\sqrt{\\frac{h}{\\pi}}', '\\sqrt{\\frac{h}{4\\pi m}}'] },
      { kind: 'dx_eq_2dp', desc: 'uncertainty in position twice the uncertainty in momentum ($\\Delta x = 2\\Delta p$)', ans: '\\frac{1}{2m}\\sqrt{\\frac{h}{2\\pi}}', d: ['\\frac{1}{m}\\sqrt{\\frac{h}{2\\pi}}', '\\frac{1}{2m}\\sqrt{\\frac{h}{\\pi}}', '\\frac{1}{4m}\\sqrt{\\frac{h}{\\pi}}'] },
      { kind: 'scale', k: 2, num: true },
      { kind: 'scale', k: 4, num: false },
      { kind: 'scale', k: 5, num: true },
      { kind: 'scale', k: 3, num: false },
      { kind: 'mass_ratio', mRatio: 1836, p1: 'a proton', p2: 'an electron' },
      { kind: 'mass_ratio', mRatio: 4, p1: 'an $\\alpha$-particle', p2: 'a proton' }
    ];
    heisCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.kind === 'dx_eq_dp' || c.kind === 'dx_eq_2dp') {
        const q = `If a particle of mass $m$ has ${c.desc}, its minimum uncertainty in velocity $\\Delta v$ is:`;
        const sol = `From $\\Delta x \\cdot \\Delta p \\ge \\frac{h}{4\\pi}$: substituting the given relation gives $\\Delta p_{\\min}$, and dividing by $m$ gives $\\Delta v_{\\min} = ${c.ans}$.`;
        out.push(buildMcq({ id: `${cid}-g7-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, correct: `$${c.ans}$`, distractors: c.d.map(x => `$${x}$`), solution: sol }));
      } else if (c.kind === 'scale') {
        const q = c.num
          ? `The uncertainty in the position of a moving electron is reduced by a factor of $${c.k}$. By what factor does the minimum uncertainty in its velocity increase?`
          : `If the uncertainty in measuring the position of a microscopic particle is made $\\frac{1}{${c.k}}$ of its initial value, the minimum uncertainty in its velocity becomes:`;
        const sol = `Since $\\Delta x \\cdot \\Delta v_{\\min} = \\frac{h}{4\\pi m} = \\text{constant}$, dividing $\\Delta x$ by $${c.k}$ multiplies $\\Delta v_{\\min}$ by $${c.k}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g7-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: c.k, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g7-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${c.k}$ times`, distractors: [`$${c.k * c.k}$ times`, `$\\frac{1}{${c.k}}$ times`, `$${2 * c.k}$ times`], solution: sol }));
      } else {
        const q = `If ${c.p1} and ${c.p2} (mass ratio $${c.mRatio}:1$) have the exact same uncertainty in position $\\Delta x$, the ratio of minimum uncertainty in velocity $\\Delta v_2 / \\Delta v_1$ is:`;
        const sol = `$\\Delta v_{\\min} = \\frac{h}{4\\pi m \\Delta x} \\propto \\frac{1}{m}$. Hence $\\frac{\\Delta v_2}{\\Delta v_1} = \\frac{m_1}{m_2} = ${c.mRatio}$.`;
        out.push(buildMcq({ id: `${cid}-g7-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, ...numericOptions(c.mRatio, '', [0.5, 2, 0.25, 4]), solution: sol }));
      }
    });

    // --- Generator 8: Quantum Numbers — Valid Sets & Electron Counts (9 cases, 2 num) ---
    const qnCases = [
      { kind: 'valid', stem: 'Which of the following sets of quantum numbers $(n, l, m_l, m_s)$ is permissible for an electron in the $n = 3$ shell?', good: '(3, 2, -2, +\\frac{1}{2})', bad: ['(3, 3, -1, +\\frac{1}{2})', '(2, 2, 0, -\\frac{1}{2})', '(3, 1, +2, +\\frac{1}{2})'] },
      { kind: 'valid', stem: 'Identify the permissible set of quantum numbers $(n, l, m_l, m_s)$ for an electron in the $n = 4$ shell:', good: '(4, 3, -3, -\\frac{1}{2})', bad: ['(4, 4, 0, +\\frac{1}{2})', '(3, 2, +3, -\\frac{1}{2})', '(2, 0, -1, +\\frac{1}{2})'] },
      { kind: 'invalid', stem: 'Which of the following sets of quantum numbers $(n, l, m_l, m_s)$ is NOT possible for an electron in a $3d$ subshell?', badOne: '(3, 2, -3, +\\frac{1}{2})', goods: ['(3, 2, -2, -\\frac{1}{2})', '(4, 0, 0, +\\frac{1}{2})', '(5, 3, +2, -\\frac{1}{2})'] },
      { kind: 'invalid', stem: 'Identify the INVALID set of quantum numbers $(n, l, m_l, m_s)$ among the following:', badOne: '(2, 2, +1, -\\frac{1}{2})', goods: ['(2, 1, -1, +\\frac{1}{2})', '(3, 0, 0, -\\frac{1}{2})', '(4, 2, 0, +\\frac{1}{2})'] },
      { kind: 'count_nl', n: 3, l: 2, ans: 10, num: false },
      { kind: 'count_nl', n: 4, l: 3, ans: 14, num: true },
      { kind: 'count_nl', n: 4, l: 1, ans: 6, num: false },
      { kind: 'count_nml', n: 3, ml: 0, ans: 6, num: true },  // 3s(0), 3p(0), 3d(0) -> 3 orbitals * 2 = 6
      { kind: 'count_nml', n: 4, ml: -1, ans: 6, num: false } // 4p(-1), 4d(-1), 4f(-1) -> 3 orbitals * 2 = 6
    ];
    qnCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.kind === 'valid') {
        const q = c.stem;
        const sol = `Rules: $n \\ge 1$, $0 \\le l \\le n-1$, $-l \\le m_l \\le +l$, $m_s = \\pm\\frac{1}{2}$. Only $${c.good}$ satisfies all four conditions.`;
        out.push(buildMcq({ id: `${cid}-g8-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${c.good}$`, distractors: c.bad.map(x => `$${x}$`), solution: sol }));
      } else if (c.kind === 'invalid') {
        const q = c.stem;
        const sol = `Checking $0 \\le l \\le n-1$ and $|m_l| \\le l$, the set $${c.badOne}$ violates the allowed bounds.`;
        out.push(buildMcq({ id: `${cid}-g8-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${c.badOne}$`, distractors: c.goods.map(x => `$${x}$`), solution: sol }));
      } else if (c.kind === 'count_nl') {
        const q = c.num
          ? `Find the maximum number of electrons in an atom having quantum numbers $n = ${c.n}$ and $l = ${c.l}$.`
          : `The maximum number of electrons in an atom with $n = ${c.n}$ and $l = ${c.l}$ is:`;
        const sol = `A subshell with azimuthal quantum number $l = ${c.l}$ has $2l + 1 = ${2 * c.l + 1}$ orbitals, holding at most $2(2l+1) = ${c.ans}$ electrons.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g8-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: c.ans, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g8-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${c.ans}$`, distractors: [`$${c.ans / 2}$`, `$${2 * c.n * c.n}$`, `$${c.ans + 4}$`], solution: sol }));
      } else {
        const q = c.num
          ? `Find the maximum number of electrons in an atom that can have $n = ${c.n}$ and $m_l = ${c.ml}$.`
          : `The maximum number of electrons in an atom having $n = ${c.n}$ and $m_l = ${c.ml}$ is:`;
        const minL = Math.abs(c.ml);
        const orbCount = c.n - minL;
        const sol = `For $m_l = ${c.ml}$, we need $l \\ge ${minL}$ up to $n-1 = ${c.n - 1}$, giving $${orbCount}$ subshells (each contributing $1$ orbital with $m_l = ${c.ml}$). Max electrons $= 2 \\times ${orbCount} = ${c.ans}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g8-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: c.ans, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g8-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, correct: `$${c.ans}$`, distractors: [`$${orbCount}$`, `$${c.ans + 2}$`, `$${c.ans + 4}$`], solution: sol }));
      }
    });

    // --- Generator 9: Radial, Angular & Total Nodes (9 cases, 2 num) ---
    const nodeCases = [
      { orb: '3s', n: 3, l: 0, ask: 'rad', num: false },
      { orb: '4p', n: 4, l: 1, ask: 'rad', num: true },
      { orb: '5d', n: 5, l: 2, ask: 'rad', num: false },
      { orb: '4f', n: 4, l: 3, ask: 'pair', num: false },
      { orb: '3p', n: 3, l: 1, ask: 'pair', num: false },
      { orb: '4d', n: 4, l: 2, ask: 'pair', num: false },
      { orb: '5p', n: 5, l: 1, ask: 'tot', num: true },
      { orb: '6s', n: 6, l: 0, ask: 'rad', num: false },
      { orb: '5f', n: 5, l: 3, ask: 'pair', num: false }
    ];
    nodeCases.forEach((c, i) => {
      const tag = nextTag();
      const rad = c.n - c.l - 1;
      const ang = c.l;
      const tot = c.n - 1;
      if (c.ask === 'rad') {
        const q = c.num
          ? `Find the number of radial (spherical) nodes in a $${c.orb}$ orbital.`
          : `The number of radial nodes present in a $${c.orb}$ orbital is:`;
        const sol = `For $${c.orb}$, $n = ${c.n}, l = ${c.l}$. Radial nodes $= n - l - 1 = ${c.n} - ${c.l} - 1 = ${rad}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g9-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: rad, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g9-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${rad}$`, distractors: [`$${rad + 1}$`, `$${rad + 2}$`, `$${Math.max(0, rad - 1) === rad ? rad + 3 : Math.max(0, rad - 1)}$`], solution: sol }));
      } else if (c.ask === 'tot') {
        const q = `Calculate the total number of nodes (radial + angular) in a $${c.orb}$ orbital.`;
        const sol = `Total nodes $= n - 1 = ${c.n} - 1 = ${tot}$ (specifically $${rad}$ radial and $${ang}$ angular).`;
        out.push(buildNum({ id: `${cid}-g9-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: tot, solution: sol }));
      } else {
        const q = `The numbers of radial nodes and angular nodes in a $${c.orb}$ orbital are respectively:`;
        const sol = `For $${c.orb}$ ($n=${c.n}, l=${c.l}$): radial nodes $= n-l-1 = ${rad}$ and angular nodes $= l = ${ang}$.`;
        out.push(buildMcq({
          id: `${cid}-g9-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q,
          correct: `$${rad}$ and $${ang}$`,
          distractors: [`$${rad + 1}$ and $${ang}$`, `$${rad}$ and $${ang + 1}$`, `$${ang}$ and $${rad}$`, `$${rad + 2}$ and $${Math.max(0, ang - 1)}$`],
          solution: sol
        }));
      }
    });

    // --- Generator 10: Orbital Angular Momentum & Spin-Only Magnetic Moment (8 cases, 1 num) ---
    const magCases = [
      { kind: 'L', orb: '3p', l: 1 },
      { kind: 'L', orb: '4d', l: 2 },
      { kind: 'L', orb: '4f', l: 3 },
      { kind: 'mu', ion: '\\text{Ti}^{3+}', Z: 22, cfg: '3d^1', u: 1, num: false },
      { kind: 'mu', ion: '\\text{Cr}^{3+}', Z: 24, cfg: '3d^3', u: 3, num: false },
      { kind: 'mu', ion: '\\text{Fe}^{2+}', Z: 26, cfg: '3d^6', u: 4, num: false },
      { kind: 'mu', ion: '\\text{Ni}^{2+}', Z: 28, cfg: '3d^8', u: 2, num: false },
      { kind: 'mu', ion: '\\text{Mn}^{2+}', Z: 25, cfg: '3d^5', u: 5, num: true }
    ];
    magCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.kind === 'L') {
        const val = c.l * (c.l + 1);
        const q = `The orbital angular momentum of an electron in a $${c.orb}$ orbital is:`;
        const sol = `$L = \\sqrt{l(l+1)}\\,\\hbar$. For $${c.orb}$, $l = ${c.l}$, so $L = \\sqrt{${c.l}(${c.l + 1})}\\,\\hbar = \\sqrt{${val}}\\,\\hbar$.`;
        out.push(buildMcq({
          id: `${cid}-g10-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q,
          correct: `$\\sqrt{${val}}\\,\\hbar$`,
          distractors: [`$${c.l}\\,\\hbar$`, `$\\sqrt{${c.l}}\\,\\hbar$`, `$\\sqrt{${val + 4}}\\,\\hbar$`],
          solution: sol
        }));
      } else {
        const mu = Math.sqrt(c.u * (c.u + 2));
        if (c.num) {
          const q = `Calculate the spin-only magnetic moment (in $\\text{BM}$, rounded to $2$ decimal places) of $${c.ion}$ ($Z = ${c.Z}$).`;
          const sol = `$${c.ion}$ has configuration $[\\text{Ar}]${c.cfg}$ with $n = ${c.u}$ unpaired electrons. $\\mu = \\sqrt{n(n+2)} = \\sqrt{${c.u}(${c.u + 2})} = \\sqrt{${c.u * (c.u + 2)}} = ${fmt(mu, 2)}\\text{ BM}$.`;
          out.push(buildNum({ id: `${cid}-g10-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: mu, solution: sol }));
        } else {
          const q = `The spin-only magnetic moment of $${c.ion}$ ($Z = ${c.Z}$) is:`;
          const sol = `$${c.ion}$ has $[\\text{Ar}]${c.cfg}$ with $n = ${c.u}$ unpaired electrons, so $\\mu = \\sqrt{${c.u}(${c.u + 2})} = ${fmt(mu, 2)}\\text{ BM}$.`;
          const others = [1, 2, 3, 4, 5].filter(x => x !== c.u).slice(0, 3).map(x => `$${fmt(Math.sqrt(x * (x + 2)), 2)}\\text{ BM}$`);
          out.push(buildMcq({ id: `${cid}-g10-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${fmt(mu, 2)}\\text{ BM}$`, distractors: others, solution: sol }));
        }
      }
    });

    return out;
  },

  // =========================================================================
  // 3. CHEMICAL THERMODYNAMICS & THERMOCHEMISTRY (chem-thermo)
  // =========================================================================
  'chem-thermo': () => {
    const out = [];
    const cid = 'chem-thermo';
    let idx = 0;
    const nextTag = () => shiftForIndex(idx++);

    // --- 18 Hand-crafted 2026/2025 Conceptual / NCERT / Statement / Trap MCQs ---
    pushHandcrafted(out, cid, [
      {
        diff: 'Easy',
        q: 'Which of the following sets consists exclusively of intensive properties?',
        a: 'Density, molar heat capacity, standard electrode potential ($E^\\circ$), and refractive index',
        d: [
          'Enthalpy, entropy, Gibbs energy, and internal energy',
          'Heat capacity, volume, mass, and temperature',
          'Molar volume, pressure, Gibbs energy, and boiling point'
        ],
        s: 'Intensive properties are independent of system size/amount of matter. Density, molar heat capacity ($C_m$), $E^\\circ$, and refractive index are all intensive, whereas $H, S, G, U, C, V, m$ are extensive.'
      },
      {
        diff: 'Easy',
        q: 'Which of the following quantities are state functions?',
        a: '$q + w$, $q_P$, and $q_V$',
        d: ['$q$, $w$, and $q/T$', '$w_{\\text{rev}}$, $q_{\\text{rev}}$, and $U$', '$q$, $H$, and $S$'],
        s: 'Individually $q$ and $w$ are path functions. However, $q + w = \\Delta U$, heat at constant pressure $q_P = \\Delta H$, and heat at constant volume $q_V = \\Delta U$ are all state functions.'
      },
      {
        diff: 'Easy',
        q: 'According to the IUPAC sign convention followed in Chemistry, the First Law of Thermodynamics is written as $\\Delta U = q + w$, where:',
        a: '$q > 0$ when heat is absorbed by the system and $w > 0$ when work is done ON the system.',
        d: [
          '$q > 0$ when heat is released by the system and $w > 0$ when work is done BY the system.',
          '$q > 0$ when heat is absorbed by the system and $w > 0$ when work is done BY the system.',
          '$q < 0$ when heat is absorbed by the system and $w > 0$ when work is done ON the system.'
        ],
        s: 'In IUPAC Chemistry convention, any energy entering the system (heat absorbed $q > 0$, compression work done ON the system $w > 0$) is positive, so $\\Delta U = q + w$.'
      },
      {
        diff: 'Moderate',
        q: 'Statement I: For an ideal gas undergoing isothermal expansion between the same initial and final states, $|w_{\\text{rev}}| > |w_{\\text{irrev}}|$.\nStatement II: For an ideal gas undergoing isothermal compression between the same initial and final states, $|w_{\\text{rev}}| < |w_{\\text{irrev}}|$.',
        a: 'Both Statement I and Statement II are true.',
        d: [
          'Statement I is true, but Statement II is false.',
          'Statement I is false, but Statement II is true.',
          'Both Statement I and Statement II are false.'
        ],
        s: 'In expansion, reversible path extracts the maximum magnitude of work ($|w_{\\text{rev}}| > |w_{\\text{irrev}}|$). In compression, reversible path requires the minimum magnitude of work ($|w_{\\text{rev}}| < |w_{\\text{irrev}}|$).'
      },
      {
        diff: 'Moderate',
        q: 'During the isothermal free expansion of an ideal gas into vacuum ($P_{\\text{ext}} = 0$), which set of thermodynamic changes holds true?',
        a: '$w = 0,\\; q = 0,\\; \\Delta U = 0,\\; \\Delta H = 0,\\; \\Delta S_{\\text{sys}} > 0$',
        d: [
          '$w = 0,\\; q = 0,\\; \\Delta U = 0,\\; \\Delta H = 0,\\; \\Delta S_{\\text{sys}} = 0$',
          '$w < 0,\\; q > 0,\\; \\Delta U = 0,\\; \\Delta H = 0,\\; \\Delta S_{\\text{sys}} > 0$',
          '$w = 0,\\; q > 0,\\; \\Delta U > 0,\\; \\Delta H > 0,\\; \\Delta S_{\\text{sys}} > 0$'
        ],
        s: 'Against vacuum $P_{\\text{ext}} = 0 \\implies w = 0$. For isothermal ideal gas $\\Delta U = 0 \\implies q = 0$ and $\\Delta H = 0$. Since volume increases spontaneously, $\\Delta S_{\\text{sys}} = nR\\ln(V_2/V_1) > 0$.'
      },
      {
        diff: 'Hard',
        q: 'An ideal gas expands adiabatically from the same initial state $(P_1, V_1, T_1)$ to the same final pressure $P_2$ via (i) a reversible path and (ii) a single-step irreversible path. The final temperatures obey:',
        a: '$T_{f,\\text{irrev}} > T_{f,\\text{rev}}$',
        d: ['$T_{f,\\text{irrev}} < T_{f,\\text{rev}}$', '$T_{f,\\text{irrev}} = T_{f,\\text{rev}}$', '$T_{f,\\text{irrev}} = T_1$'],
        s: 'In adiabatic expansion ($q = 0$), $\\Delta U = nC_V(T_f - T_1) = w < 0$. Reversible expansion does MORE work ($|w_{\\text{rev}}| > |w_{\\text{irrev}}|$), so internal energy drops more and $T_{f,\\text{rev}} < T_{f,\\text{irrev}}$.'
      },
      {
        diff: 'Easy',
        q: 'By IUPAC convention, the standard enthalpy of formation ($\\Delta_f H^\\circ$) at $298\\text{ K}$ is taken as ZERO for which set of substances?',
        a: '$\\text{C(graphite)},\\; \\text{S}_8(\\text{rhombic}),\\; \\text{Br}_2(l),\\; \\text{O}_2(g)$',
        d: [
          '$\\text{C(diamond)},\\; \\text{S}_8(\\text{monoclinic}),\\; \\text{Br}_2(g),\\; \\text{O}_3(g)$',
          '$\\text{C(graphite)},\\; \\text{P}_4(\\text{red}),\\; \\text{I}_2(g),\\; \\text{H}_2(g)$',
          '$\\text{C(graphite)},\\; \\text{H}_2\\text{O}(l),\\; \\text{N}_2(g),\\; \\text{Cl}_2(g)$'
        ],
        s: '$\\Delta_f H^\\circ = 0$ only for elements in their most stable reference state at $298\\text{ K}$ and $1\\text{ bar}$: $\\text{C(graphite)}$, $\\text{S}_8(\\text{rhombic})$, $\\text{P}_4(\\text{white})$, $\\text{Br}_2(l)$, $\\text{I}_2(s)$, $\\text{O}_2(g)$.'
      },
      {
        diff: 'Hard',
        q: 'The enthalpy of neutralization of $\\text{HF}(aq)$ with $\\text{NaOH}(aq)$ is approximately $-68.6\\text{ kJ mol}^{-1}$, which is MORE exothermic than that of $\\text{HCl}$ with $\\text{NaOH}$ ($-57.1\\text{ kJ mol}^{-1}$) primarily because:',
        a: 'the tiny $\\text{F}^-$ ion has an exceptionally large exothermic enthalpy of hydration.',
        d: [
          '$\\text{HF}$ is a stronger acid than $\\text{HCl}$ in aqueous solution.',
          'the $\\text{H-F}$ bond dissociation energy is smaller than the $\\text{H-Cl}$ bond energy.',
          '$\\text{NaF}$ precipitates out as an insoluble solid releasing lattice energy.'
        ],
        s: 'Although $\\text{HF}$ is a weak acid, the very small $\\text{F}^-$ ion undergoes intense exothermic hydration, making overall neutralization of $\\text{HF}$ more exothermic than $-57.1\\text{ kJ mol}^{-1}$.'
      },
      {
        diff: 'Easy',
        q: 'A chemical reaction has $\\Delta H > 0$ and $\\Delta S > 0$. This reaction is spontaneous:',
        a: 'only at high temperatures (when $T > \\Delta H / \\Delta S$).',
        d: [
          'only at low temperatures (when $T < \\Delta H / \\Delta S$).',
          'at all temperatures.',
          'at no temperature.'
        ],
        s: 'From $\\Delta G = \\Delta H - T\\Delta S < 0$: when both $\\Delta H > 0$ and $\\Delta S > 0$, the $-T\\Delta S$ term dominates only at high $T > \\Delta H / \\Delta S$.'
      },
      {
        diff: 'Easy',
        q: 'For which of the following reactions is $\\Delta H = \\Delta U$?',
        a: '$\\text{H}_2(g) + \\text{I}_2(g) \\to 2\\text{HI}(g)$',
        d: [
          '$\\text{N}_2(g) + 3\\text{H}_2(g) \\to 2\\text{NH}_3(g)$',
          '$\\text{PCl}_5(g) \\to \\text{PCl}_3(g) + \\text{Cl}_2(g)$',
          '$\\text{CaCO}_3(s) \\to \\text{CaO}(s) + \\text{CO}_2(g)$'
        ],
        s: '$\\Delta H = \\Delta U + \\Delta n_g RT$. For $\\text{H}_2(g) + \\text{I}_2(g) \\to 2\\text{HI}(g)$, $\\Delta n_g = 2 - (1 + 1) = 0$, hence $\\Delta H = \\Delta U$.'
      },
      {
        diff: 'Moderate',
        q: 'Statement I: The entropy of a perfectly crystalline pure substance approaches zero as temperature approaches $0\\text{ K}$.\nStatement II: Carbon monoxide ($\\text{CO}$) crystal shows slight residual entropy at $0\\text{ K}$ due to head-to-tail dipolar disorder.',
        a: 'Both Statement I and Statement II are true.',
        d: [
          'Statement I is true, but Statement II is false.',
          'Statement I is false, but Statement II is true.',
          'Both Statement I and Statement II are false.'
        ],
        s: 'Statement I is the Third Law of Thermodynamics. Because $\\text{CO}$ has a very small dipole moment, orientations $\\text{CO}$ and $\\text{OC}$ freeze randomly in the lattice, giving residual entropy $S_0 \\approx R\\ln 2$.'
      },
      {
        diff: 'Moderate',
        q: 'The variation of enthalpy of reaction with temperature at constant pressure is governed by Kirchhoff\'s equation:',
        a: '$\\Delta_r H(T_2) - \\Delta_r H(T_1) = \\Delta_r C_P (T_2 - T_1)$',
        d: [
          '$\\Delta_r H(T_2) - \\Delta_r H(T_1) = \\Delta_r C_V (T_2 - T_1)$',
          '$\\Delta_r H(T_2) - \\Delta_r H(T_1) = \\Delta n_g R (T_2 - T_1)$',
          '$\\Delta_r H(T_2) / \\Delta_r H(T_1) = T_2 / T_1$'
        ],
        s: 'Since $\\left(\\frac{\\partial \\Delta_r H}{\\partial T}\\right)_P = \\Delta_r C_P$, integrating for constant $\\Delta_r C_P$ gives $\\Delta_r H(T_2) - \\Delta_r H(T_1) = \\Delta_r C_P (T_2 - T_1)$.'
      },
      {
        diff: 'Moderate',
        q: 'The criterion for spontaneity of a process at constant temperature and constant pressure is:',
        a: '$(\\Delta G)_{T,P} < 0$',
        d: ['$\\Delta S_{\\text{sys}} > 0$', '$\\Delta H < 0$', '$(\\Delta G)_{T,P} > 0$'],
        s: 'At constant $T$ and $P$, $\\Delta S_{\\text{total}} = \\Delta S_{\\text{sys}} - \\frac{\\Delta H_{\\text{sys}}}{T} = -\\frac{\\Delta G}{T} > 0 \\iff \\Delta G_{T,P} < 0$.'
      },
      {
        diff: 'Moderate',
        q: 'Statement I: The dissolution of $\\text{NH}_4\\text{NO}_3(s)$ in water is endothermic yet spontaneous at room temperature.\nStatement II: The dissolution process is accompanied by a large increase in entropy ($\\Delta S > 0$) such that $T\\Delta S > \\Delta H$.',
        a: 'Both Statement I and Statement II are true, and Statement II explains Statement I.',
        d: [
          'Both Statement I and Statement II are true, but Statement II does not explain Statement I.',
          'Statement I is true, but Statement II is false.',
          'Statement I is false, but Statement II is true.'
        ],
        s: 'Breaking the crystal lattice into mobile aqueous ions greatly increases randomness ($\\Delta S > 0$). Even though $\\Delta H > 0$, $T\\Delta S > \\Delta H$ makes $\\Delta G < 0$.'
      },
      {
        diff: 'Easy',
        q: 'For $1\\text{ mol}$ of an ideal gas, Mayer\'s relation between molar heat capacities $C_{P,m}$ and $C_{V,m}$ is:',
        a: '$C_{P,m} - C_{V,m} = R$',
        d: ['$C_{P,m} + C_{V,m} = R$', '$C_{V,m} - C_{P,m} = R$', '$C_{P,m} / C_{V,m} = R$'],
        s: 'Since $H = U + PV = U + RT$ for $1\\text{ mol}$ ideal gas, differentiating w.r.t. $T$ gives $C_{P,m} = C_{V,m} + R$, i.e., $C_{P,m} - C_{V,m} = R$.'
      },
      {
        diff: 'Moderate',
        q: 'In the Born-Haber cycle for the formation of $\\text{NaCl}(s)$ from $\\text{Na}(s)$ and $\\frac{1}{2}\\text{Cl}_2(g)$, which two steps are EXOTHERMIC?',
        a: 'Electron gain enthalpy of $\\text{Cl}(g)$ and lattice formation enthalpy of $\\text{NaCl}(s)$',
        d: [
          'Sublimation of $\\text{Na}(s)$ and ionization of $\\text{Na}(g)$',
          'Bond dissociation of $\\text{Cl}_2(g)$ and electron gain of $\\text{Cl}(g)$',
          'Ionization of $\\text{Na}(g)$ and lattice formation of $\\text{NaCl}(s)$'
        ],
        s: 'Sublimation ($+$), ionization ($+$), and $\\frac{1}{2}\\text{Cl-Cl}$ bond dissociation ($+$) are endothermic; electron gain of $\\text{Cl}(g)$ ($-$) and lattice formation from gaseous ions ($-$) are exothermic.'
      },
      {
        diff: 'Moderate',
        q: 'In methane ($\\text{CH}_4$), the enthalpy of atomization is $1664\\text{ kJ mol}^{-1}$. Which statement is true?',
        a: 'The mean $\\text{C-H}$ bond enthalpy is $416\\text{ kJ mol}^{-1}$, though the four successive bond dissociation enthalpies are NOT identical.',
        d: [
          'All four successive $\\text{C-H}$ bond dissociation enthalpies are strictly equal to $416\\text{ kJ mol}^{-1}$.',
          'The enthalpy of formation of $\\text{CH}_4$ is $-1664\\text{ kJ mol}^{-1}$.',
          'Breaking the first $\\text{C-H}$ bond requires $1664\\text{ kJ mol}^{-1}$.'
        ],
        s: 'After breaking each $\\text{C-H}$ bond, the remaining radical ($\\text{CH}_3, \\text{CH}_2, \\text{CH}$) has a different electronic environment, so stepwise BDEs differ; their average is $1664/4 = 416\\text{ kJ mol}^{-1}$.'
      },
      {
        diff: 'Hard',
        q: 'According to Trouton\'s rule, $\\Delta_{\\text{vap}}S^\\circ \\approx 88\\text{ J K}^{-1}\\text{ mol}^{-1}$ for normal non-associated liquids. For liquid water, $\\Delta_{\\text{vap}}S^\\circ \\approx 109\\text{ J K}^{-1}\\text{ mol}^{-1}$ is significantly higher because:',
        a: 'extensive intermolecular hydrogen bonding makes liquid water much more ordered than normal liquids.',
        d: [
          'water vapour consists of dimers $(\\text{H}_2\\text{O})_2$ at $373\\text{ K}$.',
          'water has a very high molar mass.',
          'vaporization of water is an exothermic process.'
        ],
        s: 'Strong H-bonding lowers the entropy of liquid water ($S_{\\text{liq}}$), thereby increasing $\\Delta_{\\text{vap}}S = S_{\\text{gas}} - S_{\\text{liq}}$ well above $88\\text{ J K}^{-1}\\text{ mol}^{-1}$.'
      }
    ]);

    // --- Generator 1: First Law of Thermodynamics (ΔU = q + w) (9 cases, 2 num) ---
    const flCases = [
      { q: 600, qText: 'absorbs $600\\text{ J}$ of heat', w: -250, wText: 'does $250\\text{ J}$ of work on the surroundings', num: false },
      { q: 450, qText: 'absorbs $450\\text{ J}$ of heat', w: 150, wText: 'has $150\\text{ J}$ of work done on it', num: true },
      { q: -320, qText: 'releases $320\\text{ J}$ of heat', w: 500, wText: 'has $500\\text{ J}$ of work done on it', num: false },
      { q: -400, qText: 'releases $400\\text{ J}$ of heat', w: -180, wText: 'does $180\\text{ J}$ of expansion work', num: false },
      { q: 820, qText: 'absorbs $820\\text{ J}$ of heat', w: -320, wText: 'does $320\\text{ J}$ of work', num: true },
      { q: 0, qText: 'undergoes an adiabatic compression ($q = 0$)', w: 350, wText: 'with $350\\text{ J}$ of work done on it', num: false },
      { q: 250, qText: 'absorbs $250\\text{ J}$ of heat', w: -450, wText: 'does $450\\text{ J}$ of work', num: false },
      { q: -150, qText: 'releases $150\\text{ J}$ of heat', w: 420, wText: 'undergoes compression with $420\\text{ J}$ work done on it', num: false },
      { q: 900, qText: 'absorbs $900\\text{ J}$ of heat', w: -600, wText: 'performs $600\\text{ J}$ of work', num: false }
    ];
    flCases.forEach((c, i) => {
      const tag = nextTag();
      const dU = c.q + c.w;
      const q = c.num
        ? `A thermodynamic system ${c.qText} and ${c.wText}. Calculate the change in internal energy $\\Delta U$ (in $\\text{J}$) of the system.`
        : `A system ${c.qText} and ${c.wText}. The change in internal energy ($\\Delta U$) of the system is:`;
      const sol = `By IUPAC First Law, $\\Delta U = q + w = (${c.q}) + (${c.w}) = ${dU}\\text{ J}$.`;
      if (c.num) out.push(buildNum({ id: `${cid}-g1-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: dU, solution: sol }));
      else {
        const d1 = c.q - c.w;
        const d2 = -dU;
        const d3 = dU + 100;
        const d4 = dU - 100;
        const d5 = dU + 200;
        out.push(buildMcq({ id: `${cid}-g1-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${dU >= 0 ? '+' : ''}${dU}\\text{ J}$`, distractors: [d1, d2, d3, d4, d5].map(v => `$${v >= 0 ? '+' : ''}${v}\\text{ J}$`), solution: sol }));
      }
    });

    // --- Generator 2: Reversible Isothermal Work (w = -2.303 nRT log(V2/V1)) (9 cases, 3 num) ---
    // Use R = 8.3 J/mol K or 2 cal/mol K explicitly so arithmetic is exact!
    const revCases = [
      { n: 2, T: 300, ratio: 10, logR: 1, R: 8.3, unit: 'kJ', div: 1000, kind: 'V', num: false },
      { n: 1, T: 300, ratio: 10, logR: 1, R: 2, unit: 'cal', div: 1, kind: 'V', num: true },
      { n: 3, T: 300, ratio: 10, logR: 1, R: 8.3, unit: 'kJ', div: 1000, kind: 'P', num: false },
      { n: 2, T: 400, ratio: 10, logR: 1, R: 8.3, unit: 'kJ', div: 1000, kind: 'V', num: false },
      { n: 1, T: 300, ratio: 100, logR: 2, R: 8.3, unit: 'kJ', div: 1000, kind: 'V', num: true },
      { n: 2, T: 300, ratio: 2, logR: 0.301, R: 8.3, unit: 'kJ', div: 1000, kind: 'V', num: false },
      { n: 5, T: 300, ratio: 10, logR: 1, R: 8.3, unit: 'kJ', div: 1000, kind: 'P', num: false },
      { n: 2, T: 300, ratio: 100, logR: 2, R: 2, unit: 'kcal', div: 1000, kind: 'V', num: true },
      { n: 4, T: 250, ratio: 10, logR: 1, R: 8.3, unit: 'kJ', div: 1000, kind: 'V', num: false }
    ];
    revCases.forEach((c, i) => {
      const tag = nextTag();
      const wMag = (2.303 * c.n * c.R * c.T * c.logR) / c.div;
      const wVal = -wMag;
      const rUnit = c.R === 2 ? '2\\text{ cal K}^{-1}\\text{mol}^{-1}' : '8.3\\text{ J K}^{-1}\\text{mol}^{-1}';
      const stepDesc = c.kind === 'V'
        ? `expands reversibly and isothermally from $1\\text{ L}$ to $${c.ratio}\\text{ L}$`
        : `expands reversibly and isothermally from $${c.ratio}\\text{ atm}$ to $1\\text{ atm}$`;
      const logHint = c.ratio === 2 ? ' (Use $\\log 2 = 0.301$)' : '';
      const q = c.num
        ? `$${c.n}\\text{ mol}$ of an ideal gas at $${c.T}\\text{ K}$ ${stepDesc}. Taking $R = ${rUnit}$, calculate the magnitude of work done (in $\\text{${c.unit}}$) by the gas.${logHint}`
        : `$${c.n}\\text{ mol}$ of an ideal gas at $${c.T}\\text{ K}$ ${stepDesc}. Taking $R = ${rUnit}$, the work done ($w$) is:${logHint}`;
      const sol = `$w = -2.303\\,nRT\\log(${c.ratio}) = -2.303(${c.n})(${c.R})(${c.T})(${c.logR}) = ${fmt(wVal, 2)}\\text{ ${c.unit}}$ (magnitude $= ${fmt(wMag, 2)}\\text{ ${c.unit}}$).`;
      if (c.num) out.push(buildNum({ id: `${cid}-g2-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: wMag, solution: sol }));
      else out.push(buildMcq({ id: `${cid}-g2-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, correct: `$${fmt(wVal, 2)}\\text{ ${c.unit}}$`, distractors: [`$${fmt(wMag, 2)}\\text{ ${c.unit}}$`, `$${fmt(wVal / 2, 2)}\\text{ ${c.unit}}$`, `$${fmt(wVal * 2, 2)}\\text{ ${c.unit}}$`], solution: sol }));
    });

    // --- Generator 3: Irreversible Expansion Work (w = -P_ext ΔV) (9 cases, 2 num) ---
    // Use 1 L bar = 100 J for super clean exact arithmetic!
    const irrevCases = [
      { P: 2, V1: 2, V2: 7, num: false },
      { P: 3, V1: 1, V2: 6, num: true },
      { P: 5, V1: 2, V2: 10, num: false },
      { P: 4, V1: 10, V2: 4, num: false }, // compression -> positive work!
      { P: 2.5, V1: 2, V2: 10, num: true },
      { P: 1.5, V1: 4, V2: 12, num: false },
      { P: 6, V1: 8, V2: 3, num: false },  // compression
      { P: 2, V1: 3, V2: 15, num: false },
      { P: 3.5, V1: 2, V2: 6, num: false }
    ];
    irrevCases.forEach((c, i) => {
      const tag = nextTag();
      const wJ = -c.P * (c.V2 - c.V1) * 100;
      const proc = c.V2 > c.V1 ? 'expands' : 'is compressed';
      const q = c.num
        ? `An ideal gas ${proc} irreversibly from $${c.V1}\\text{ L}$ to $${c.V2}\\text{ L}$ against a constant external pressure of $${c.P}\\text{ bar}$. Taking $1\\text{ L}\\cdot\\text{bar} = 100\\text{ J}$, calculate the work done $w$ (in $\\text{J}$).`
        : `An ideal gas ${proc} from $${c.V1}\\text{ L}$ to $${c.V2}\\text{ L}$ against a constant external pressure of $${c.P}\\text{ bar}$. Taking $1\\text{ L}\\cdot\\text{bar} = 100\\text{ J}$, the work $w$ is:`;
      const sol = `$w = -P_{\\text{ext}}(V_2 - V_1) = -${c.P}(${c.V2} - ${c.V1})\\text{ L}\\cdot\\text{bar} = ${fmt(-c.P * (c.V2 - c.V1))}\\text{ L}\\cdot\\text{bar} = ${fmt(wJ)}\\text{ J}$.`;
      if (c.num) out.push(buildNum({ id: `${cid}-g3-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: wJ, solution: sol }));
      else out.push(buildMcq({ id: `${cid}-g3-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${fmt(wJ)}\\text{ J}$`, distractors: [`$${fmt(-wJ)}\\text{ J}$`, `$${fmt(wJ / 2)}\\text{ J}$`, `$${fmt(wJ * 2)}\\text{ J}$`], solution: sol }));
    });

    // --- Generator 4: ΔH = ΔU + Δn_g RT (kJ vs J Trap!) (9 cases, 3 num) ---
    // Use R = 8.3 J/mol K, T = 300 K => RT = 2490 J = 2.49 kJ; T = 400 K => RT = 3.32 kJ; T = 500 K => RT = 4.15 kJ
    const dhdUCases = [
      { rxn: '\\text{N}_2(g) + 3\\text{H}_2(g) \\to 2\\text{NH}_3(g)', dng: -2, dU: -87.02, T: 300, num: false },
      { rxn: '2\\text{SO}_2(g) + \\text{O}_2(g) \\to 2\\text{SO}_3(g)', dng: -1, dU: -195.51, T: 300, num: true },
      { rxn: '\\text{PCl}_5(g) \\to \\text{PCl}_3(g) + \\text{Cl}_2(g)', dng: 1, dU: 84.51, T: 300, num: false },
      { rxn: '\\text{CH}_4(g) + 2\\text{O}_2(g) \\to \\text{CO}_2(g) + 2\\text{H}_2\\text{O}(l)', dng: -2, dU: -885.02, T: 300, num: false },
      { rxn: '\\text{C}_6\\text{H}_6(l) + \\frac{15}{2}\\text{O}_2(g) \\to 6\\text{CO}_2(g) + 3\\text{H}_2\\text{O}(l)', dng: -1.5, dU: -3264.26, T: 300, num: false },
      { rxn: '2\\text{NH}_3(g) \\to \\text{N}_2(g) + 3\\text{H}_2(g)', dng: 2, dU: 85.36, T: 400, num: true },
      { rxn: '\\text{CaCO}_3(s) \\to \\text{CaO}(s) + \\text{CO}_2(g)', dng: 1, dU: 175.85, T: 500, num: false },
      { rxn: '2\\text{CO}(g) + \\text{O}_2(g) \\to 2\\text{CO}_2(g)', dng: -1, dU: -562.68, T: 400, num: false },
      { rxn: '\\text{C}_2\\text{H}_4(g) + 3\\text{O}_2(g) \\to 2\\text{CO}_2(g) + 2\\text{H}_2\\text{O}(l)', dng: -2, dU: -1405.02, T: 300, num: true }
    ];
    dhdUCases.forEach((c, i) => {
      const tag = nextTag();
      const corr = (c.dng * 8.3 * c.T) / 1000;
      const dH = c.dU + corr;
      const wrongSign = c.dU - corr;
      const q = c.num
        ? `For the reaction $${c.rxn}$ at $${c.T}\\text{ K}$, $\\Delta U = ${c.dU}\\text{ kJ mol}^{-1}$. Taking $R = 8.3\\text{ J K}^{-1}\\text{mol}^{-1}$, calculate $\\Delta H$ (in $\\text{kJ mol}^{-1}$).`
        : `At $${c.T}\\text{ K}$, $\\Delta U = ${c.dU}\\text{ kJ mol}^{-1}$ for $${c.rxn}$. Taking $R = 8.3\\text{ J K}^{-1}\\text{mol}^{-1}$, $\\Delta H$ is:`;
      const sol = `$\\Delta n_g = ${c.dng}$. Using $\\Delta H = \\Delta U + \\Delta n_g RT = ${c.dU} + \\frac{(${c.dng})(8.3)(${c.T})}{1000} = ${c.dU} + (${fmt(corr, 2)}) = ${fmt(dH, 2)}\\text{ kJ mol}^{-1}$.`;
      if (c.num) out.push(buildNum({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: dH, solution: sol }));
      else out.push(buildMcq({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, correct: `$${fmt(dH, 2)}\\text{ kJ/mol}$`, distractors: [`$${fmt(wrongSign, 2)}\\text{ kJ/mol}$`, `$${fmt(c.dU, 2)}\\text{ kJ/mol}$`, `$${fmt(dH + 5, 2)}\\text{ kJ/mol}$`], solution: sol }));
    });

    // --- Generator 5: Hess's Law from ΔfH° (9 cases, 2 num) ---
    const hessCases = [
      { rxn: '\\text{CH}_4(g) + 2\\text{O}_2(g) \\to \\text{CO}_2(g) + 2\\text{H}_2\\text{O}(l)', data: '$\\Delta_f H^\\circ(\\text{CH}_4) = -75$, $\\Delta_f H^\\circ(\\text{CO}_2) = -393$, $\\Delta_f H^\\circ(\\text{H}_2\\text{O}) = -286$', pSum: -393 + 2 * (-286), rSum: -75, num: false },
      { rxn: '\\text{CaCO}_3(s) \\to \\text{CaO}(s) + \\text{CO}_2(g)', data: '$\\Delta_f H^\\circ(\\text{CaCO}_3) = -1207$, $\\Delta_f H^\\circ(\\text{CaO}) = -635$, $\\Delta_f H^\\circ(\\text{CO}_2) = -394$', pSum: -635 + (-394), rSum: -1207, num: true },
      { rxn: '2\\text{Al}(s) + \\text{Fe}_2\\text{O}_3(s) \\to \\text{Al}_2\\text{O}_3(s) + 2\\text{Fe}(s)', data: '$\\Delta_f H^\\circ(\\text{Fe}_2\\text{O}_3) = -824$, $\\Delta_f H^\\circ(\\text{Al}_2\\text{O}_3) = -1676$', pSum: -1676, rSum: -824, num: false },
      { rxn: '\\text{CO}(g) + \\text{H}_2\\text{O}(g) \\to \\text{CO}_2(g) + \\text{H}_2(g)', data: '$\\Delta_f H^\\circ(\\text{CO}) = -110$, $\\Delta_f H^\\circ(\\text{H}_2\\text{O},g) = -242$, $\\Delta_f H^\\circ(\\text{CO}_2) = -393$', pSum: -393, rSum: -110 + (-242), num: false },
      { rxn: '\\text{C}_2\\text{H}_4(g) + \\text{H}_2(g) \\to \\text{C}_2\\text{H}_6(g)', data: '$\\Delta_f H^\\circ(\\text{C}_2\\text{H}_4) = +52$, $\\Delta_f H^\\circ(\\text{C}_2\\text{H}_6) = -85$', pSum: -85, rSum: 52, num: true },
      { rxn: '\\text{C}_2\\text{H}_5\\text{OH}(l) + 3\\text{O}_2(g) \\to 2\\text{CO}_2(g) + 3\\text{H}_2\\text{O}(l)', data: '$\\Delta_f H^\\circ(\\text{C}_2\\text{H}_5\\text{OH}) = -278$, $\\Delta_f H^\\circ(\\text{CO}_2) = -393$, $\\Delta_f H^\\circ(\\text{H}_2\\text{O}) = -286$', pSum: 2 * (-393) + 3 * (-286), rSum: -278, num: false },
      { rxn: '4\\text{NH}_3(g) + 5\\text{O}_2(g) \\to 4\\text{NO}(g) + 6\\text{H}_2\\text{O}(g)', data: '$\\Delta_f H^\\circ(\\text{NH}_3) = -46$, $\\Delta_f H^\\circ(\\text{NO}) = +90$, $\\Delta_f H^\\circ(\\text{H}_2\\text{O},g) = -242$', pSum: 4 * 90 + 6 * (-242), rSum: 4 * (-46), num: false },
      { rxn: '\\text{SO}_2(g) + \\frac{1}{2}\\text{O}_2(g) \\to \\text{SO}_3(g)', data: '$\\Delta_f H^\\circ(\\text{SO}_2) = -297$, $\\Delta_f H^\\circ(\\text{SO}_3) = -396$', pSum: -396, rSum: -297, num: false },
      { rxn: '\\text{C}_2\\text{H}_2(g) + 2\\text{H}_2(g) \\to \\text{C}_2\\text{H}_6(g)', data: '$\\Delta_f H^\\circ(\\text{C}_2\\text{H}_2) = +227$, $\\Delta_f H^\\circ(\\text{C}_2\\text{H}_6) = -85$', pSum: -85, rSum: 227, num: false }
    ];
    hessCases.forEach((c, i) => {
      const tag = nextTag();
      const dHr = c.pSum - c.rSum;
      const q = c.num
        ? `Given ${c.data} (all in $\\text{kJ mol}^{-1}$), calculate $\\Delta_r H^\\circ$ (in $\\text{kJ mol}^{-1}$) for $${c.rxn}$.`
        : `Using ${c.data} (in $\\text{kJ mol}^{-1}$), the standard enthalpy change $\\Delta_r H^\\circ$ for $${c.rxn}$ is:`;
      const sol = `$\\Delta_r H^\\circ = \\sum \\Delta_f H^\\circ(\\text{products}) - \\sum \\Delta_f H^\\circ(\\text{reactants}) = (${c.pSum}) - (${c.rSum}) = ${dHr}\\text{ kJ mol}^{-1}$.`;
      if (c.num) out.push(buildNum({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: dHr, solution: sol }));
      else out.push(buildMcq({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${dHr}\\text{ kJ/mol}$`, distractors: [`$${-dHr}\\text{ kJ/mol}$`, `$${c.pSum + c.rSum}\\text{ kJ/mol}$`, `$${dHr + 100}\\text{ kJ/mol}$`], solution: sol }));
    });

    // --- Generator 6: Enthalpy from Bond Energies (9 cases, 2 num) ---
    const beCases = [
      { rxn: '\\text{H}_2(g) + \\text{Cl}_2(g) \\to 2\\text{HCl}(g)', data: '$\\text{H-H} = 436,\\; \\text{Cl-Cl} = 242,\\; \\text{H-Cl} = 431$', rBE: 436 + 242, pBE: 2 * 431, num: false },
      { rxn: '\\text{H}_2(g) + \\text{Br}_2(g) \\to 2\\text{HBr}(g)', data: '$\\text{H-H} = 436,\\; \\text{Br-Br} = 192,\\; \\text{H-Br} = 366$', rBE: 436 + 192, pBE: 2 * 366, num: true },
      { rxn: '\\text{N}_2(g) + 3\\text{H}_2(g) \\to 2\\text{NH}_3(g)', data: '$\\text{N}\\equiv\\text{N} = 945,\\; \\text{H-H} = 436,\\; \\text{N-H} = 391$', rBE: 945 + 3 * 436, pBE: 6 * 391, num: false },
      { rxn: '\\text{C}_2\\text{H}_4(g) + \\text{H}_2(g) \\to \\text{C}_2\\text{H}_6(g)', data: '$\\text{C=C} = 614,\\; \\text{C-C} = 348,\\; \\text{H-H} = 436,\\; \\text{C-H} = 413$', rBE: 614 + 436, pBE: 348 + 2 * 413, num: true },
      { rxn: '\\text{CH}_4(g) + \\text{Cl}_2(g) \\to \\text{CH}_3\\text{Cl}(g) + \\text{HCl}(g)', data: '$\\text{C-H} = 413,\\; \\text{Cl-Cl} = 242,\\; \\text{C-Cl} = 328,\\; \\text{H-Cl} = 431$', rBE: 413 + 242, pBE: 328 + 431, num: false },
      { rxn: '\\text{H}_2(g) + \\frac{1}{2}\\text{O}_2(g) \\to \\text{H}_2\\text{O}(g)', data: '$\\text{H-H} = 436,\\; \\text{O=O} = 498,\\; \\text{O-H} = 463$', rBE: 436 + 249, pBE: 2 * 463, num: false },
      { rxn: '\\text{C}_2\\text{H}_2(g) + 2\\text{H}_2(g) \\to \\text{C}_2\\text{H}_6(g)', data: '$\\text{C}\\equiv\\text{C} = 839,\\; \\text{C-C} = 348,\\; \\text{H-H} = 436,\\; \\text{C-H} = 413$', rBE: 839 + 2 * 436, pBE: 348 + 4 * 413, num: false },
      { rxn: '\\text{C}_2\\text{H}_4(g) + \\text{HCl}(g) \\to \\text{C}_2\\text{H}_5\\text{Cl}(g)', data: '$\\text{C=C} = 614,\\; \\text{H-Cl} = 431,\\; \\text{C-C} = 348,\\; \\text{C-H} = 413,\\; \\text{C-Cl} = 328$', rBE: 614 + 431, pBE: 348 + 413 + 328, num: false },
      { rxn: '\\text{F}_2(g) + \\text{H}_2(g) \\to 2\\text{HF}(g)', data: '$\\text{F-F} = 158,\\; \\text{H-H} = 436,\\; \\text{H-F} = 568$', rBE: 158 + 436, pBE: 2 * 568, num: false }
    ];
    beCases.forEach((c, i) => {
      const tag = nextTag();
      const dHr = c.rBE - c.pBE;
      const q = c.num
        ? `Using mean bond enthalpies ${c.data} (in $\\text{kJ mol}^{-1}$), calculate $\\Delta_r H$ (in $\\text{kJ mol}^{-1}$) for $${c.rxn}$.`
        : `Given bond enthalpies ${c.data} (in $\\text{kJ mol}^{-1}$), $\\Delta_r H$ for $${c.rxn}$ is:`;
      const sol = `$\\Delta_r H = \\sum \\text{BE}(\\text{bonds broken}) - \\sum \\text{BE}(\\text{bonds formed}) = ${c.rBE} - ${c.pBE} = ${dHr}\\text{ kJ mol}^{-1}$.`;
      if (c.num) out.push(buildNum({ id: `${cid}-g6-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: dHr, solution: sol }));
      else out.push(buildMcq({ id: `${cid}-g6-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, correct: `$${dHr}\\text{ kJ/mol}$`, distractors: [`$${-dHr}\\text{ kJ/mol}$`, `$${dHr - 80}\\text{ kJ/mol}$`, `$${dHr + 80}\\text{ kJ/mol}$`], solution: sol }));
    });

    // --- Generator 7: Enthalpy of Neutralization & Weak Acid Ionization (8 cases, 2 num) ---
    const neutCases = [
      { kind: 'mix', Va: 200, Ma: 0.5, ba: 1, Vb: 300, Mb: 0.5, bb: 1, acid: '\\text{HCl}', base: '\\text{NaOH}', num: false },
      { kind: 'mix', Va: 500, Ma: 0.2, ba: 2, Vb: 400, Mb: 0.5, bb: 1, acid: '\\text{H}_2\\text{SO}_4', base: '\\text{NaOH}', num: true },
      { kind: 'mix', Va: 250, Ma: 0.4, ba: 1, Vb: 250, Mb: 0.8, bb: 1, acid: '\\text{HNO}_3', base: '\\text{KOH}', num: false },
      { kind: 'mix', Va: 100, Ma: 1.0, ba: 2, Vb: 500, Mb: 0.5, bb: 1, acid: '\\text{H}_2\\text{SO}_4', base: '\\text{NaOH}', num: false },
      { kind: 'ion', acid: '\\text{CH}_3\\text{COOH}', dHn: -55.2, num: false },
      { kind: 'ion', acid: '\\text{HCN}', dHn: -12.1, num: true },
      { kind: 'ion', acid: '\\text{HCOOH}', dHn: -56.0, num: false },
      { kind: 'ion', acid: '\\text{NH}_4\\text{OH}', dHn: -51.5, num: false }
    ];
    neutCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.kind === 'mix') {
        const eqA = (c.Va / 1000) * c.Ma * c.ba;
        const eqB = (c.Vb / 1000) * c.Mb * c.bb;
        const eqWater = Math.min(eqA, eqB);
        const heat = eqWater * 57.1;
        const q = c.num
          ? `$${c.Va}\\text{ mL}$ of $${c.Ma}\\text{ M}$ $${c.acid}$ is mixed with $${c.Vb}\\text{ mL}$ of $${c.Mb}\\text{ M}$ $${c.base}$. Taking $\\Delta H_{\\text{neut}} = -57.1\\text{ kJ eq}^{-1}$, calculate the heat released (in $\\text{kJ}$).`
          : `When $${c.Va}\\text{ mL}$ of $${c.Ma}\\text{ M}$ $${c.acid}$ is mixed with $${c.Vb}\\text{ mL}$ of $${c.Mb}\\text{ M}$ $${c.base}$ ($\\Delta H_{\\text{neut}} = -57.1\\text{ kJ eq}^{-1}$), the heat evolved is:`;
        const sol = `Equivalents: $\\text{H}^+ = ${fmt(eqA)}$, $\\text{OH}^- = ${fmt(eqB)}$. Moles of $\\text{H}_2\\text{O}$ formed $= \\min(${fmt(eqA)}, ${fmt(eqB)}) = ${fmt(eqWater)}$. Heat evolved $= ${fmt(eqWater)} \\times 57.1 = ${fmt(heat, 2)}\\text{ kJ}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g7-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: heat, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g7-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, ...numericOptions(heat, 'kJ', [0.5, 2, 1.5, 0.75]), solution: sol }));
      } else {
        const dHion = c.dHn - (-57.1);
        const q = c.num
          ? `The enthalpy of neutralization of $${c.acid}$ with a strong base/acid is $${c.dHn}\\text{ kJ mol}^{-1}$. Taking strong acid–strong base neutralization as $-57.1\\text{ kJ mol}^{-1}$, find the enthalpy of ionization (in $\\text{kJ mol}^{-1}$) of $${c.acid}$.`
          : `If the enthalpy of neutralization of $${c.acid}$ is $${c.dHn}\\text{ kJ mol}^{-1}$ (vs $-57.1\\text{ kJ mol}^{-1}$ for strong acid–strong base), the enthalpy of ionization of $${c.acid}$ is:`;
        const sol = `$\\Delta H_{\\text{neut}} = -57.1 + \\Delta H_{\\text{ion}} \\implies \\Delta H_{\\text{ion}} = (${c.dHn}) - (-57.1) = +${fmt(dHion, 1)}\\text{ kJ mol}^{-1}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g7-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: dHion, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g7-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$+${fmt(dHion, 1)}\\text{ kJ/mol}$`, distractors: [`$-${fmt(dHion, 1)}\\text{ kJ/mol}$`, `$+${fmt(dHion * 2, 1)}\\text{ kJ/mol}$`, `$+${fmt(57.1 + Math.abs(c.dHn), 1)}\\text{ kJ/mol}$`], solution: sol }));
      }
    });

    // --- Generator 8: Entropy Change ΔS (Phase Transition & Ideal Gas) (9 cases, 2 num) ---
    const entCases = [
      { kind: 'phase', proc: 'vaporization of water', dH: 40.7, T: 373, num: false },
      { kind: 'phase', proc: 'fusion of ice', dH: 6.006, T: 273, num: true },
      { kind: 'phase', proc: 'vaporization of benzene', dH: 30.8, T: 350, num: false },
      { kind: 'phase', proc: 'vaporization of ethanol', dH: 38.5, T: 350, num: false },
      { kind: 'phase', proc: 'fusion of a solid', dH: 9.0, T: 300, num: true },
      { kind: 'gas', n: 2, ratio: 10, logR: 1, R: 8.3, num: false },
      { kind: 'gas', n: 1, ratio: 100, logR: 2, R: 8.3, num: false },
      { kind: 'gas', n: 3, ratio: 10, logR: 1, R: 8.3, num: false },
      { kind: 'gas', n: 5, ratio: 2, logR: 0.301, R: 8.3, num: false }
    ];
    entCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.kind === 'phase') {
        const dS = (c.dH * 1000) / c.T;
        const q = c.num
          ? `The enthalpy of ${c.proc} at $${c.T}\\text{ K}$ is $${c.dH}\\text{ kJ mol}^{-1}$. Calculate the entropy change $\\Delta S$ (in $\\text{J K}^{-1}\\text{mol}^{-1}$).`
          : `For the ${c.proc} at $${c.T}\\text{ K}$, $\\Delta H = ${c.dH}\\text{ kJ mol}^{-1}$. The molar entropy change $\\Delta S$ is:`;
        const sol = `$\\Delta S = \\frac{\\Delta H}{T} = \\frac{${c.dH}\\times 1000}{${c.T}} = ${fmt(dS, 2)}\\text{ J K}^{-1}\\text{mol}^{-1}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g8-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: dS, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g8-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(dS, 'J/K/mol', [0.5, 2, 1.5, 0.75]), solution: sol }));
      } else {
        const dS = 2.303 * c.n * c.R * c.logR;
        const hint = c.ratio === 2 ? ' (Use $\\log 2 = 0.301$)' : '';
        const q = `$${c.n}\\text{ mol}$ of an ideal gas expands isothermally from $1\\text{ L}$ to $${c.ratio}\\text{ L}$. Taking $R = 8.3\\text{ J K}^{-1}\\text{mol}^{-1}$, the entropy change $\\Delta S$ of the gas is:${hint}`;
        const sol = `$\\Delta S = 2.303\\,nR\\log\\left(\\frac{V_2}{V_1}\\right) = 2.303(${c.n})(8.3)(${c.logR}) = ${fmt(dS, 2)}\\text{ J K}^{-1}$.`;
        out.push(buildMcq({ id: `${cid}-g8-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, ...numericOptions(dS, 'J/K', [0.5, 2, 1.5, 0.75]), solution: sol }));
      }
    });

    // --- Generator 9: Gibbs ΔG = ΔH - TΔS & Equilibrium Temp (9 cases, 2 num) ---
    const gibbsCases = [
      { ask: 'dG', dH: 40, dS: 100, T: 300, num: false },
      { ask: 'dG', dH: -50, dS: -100, T: 400, num: true },
      { ask: 'dG', dH: 60, dS: 150, T: 500, num: false },
      { ask: 'dG', dH: -80, dS: 50, T: 300, num: false },
      { ask: 'Teq', dH: 30, dS: 60, num: false },
      { ask: 'Teq', dH: 45, dS: 90, num: true },
      { ask: 'Teq', dH: 80, dS: 200, num: false },
      { ask: 'Teq', dH: 35.5, dS: 83.5, num: false },
      { ask: 'Teq', dH: 120, dS: 150, num: false }
    ];
    gibbsCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.ask === 'dG') {
        const dG = c.dH - (c.T * c.dS) / 1000;
        const q = c.num
          ? `For a reaction at $${c.T}\\text{ K}$, $\\Delta H = ${c.dH}\\text{ kJ mol}^{-1}$ and $\\Delta S = ${c.dS}\\text{ J K}^{-1}\\text{mol}^{-1}$. Calculate $\\Delta G$ (in $\\text{kJ mol}^{-1}$).`
          : `At $${c.T}\\text{ K}$, a reaction has $\\Delta H = ${c.dH}\\text{ kJ mol}^{-1}$ and $\\Delta S = ${c.dS}\\text{ J K}^{-1}\\text{mol}^{-1}$. Its $\\Delta G$ is:`;
        const sol = `$\\Delta G = \\Delta H - T\\Delta S = ${c.dH} - ${c.T}\\left(\\frac{${c.dS}}{1000}\\right) = ${c.dH} - (${fmt((c.T * c.dS) / 1000)}) = ${fmt(dG)}\\text{ kJ mol}^{-1}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g9-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: dG, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g9-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${fmt(dG)}\\text{ kJ/mol}$`, distractors: [`$${fmt(c.dH + (c.T * c.dS) / 1000)}\\text{ kJ/mol}$`, `$${fmt(-dG)}\\text{ kJ/mol}$`, `$${fmt(dG + 20)}\\text{ kJ/mol}$`], solution: sol }));
      } else {
        const Teq = (c.dH * 1000) / c.dS;
        const q = c.num
          ? `For an endothermic reaction, $\\Delta H = +${c.dH}\\text{ kJ mol}^{-1}$ and $\\Delta S = +${c.dS}\\text{ J K}^{-1}\\text{mol}^{-1}$. Calculate the temperature (in $\\text{K}$) at which the reaction is at equilibrium (assuming $\\Delta H, \\Delta S$ constant).`
          : `A reaction has $\\Delta H = +${c.dH}\\text{ kJ mol}^{-1}$ and $\\Delta S = +${c.dS}\\text{ J K}^{-1}\\text{mol}^{-1}$. The reaction becomes spontaneous above the temperature:`;
        const sol = `At equilibrium, $\\Delta G = 0 \\implies T_{\\text{eq}} = \\frac{\\Delta H}{\\Delta S} = \\frac{${c.dH}\\times 1000}{${c.dS}} = ${fmt(Teq, 1)}\\text{ K}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g9-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: Teq, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g9-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(Teq, 'K', [0.5, 2, 1.5, 0.75]), solution: sol }));
      }
    });

    // --- Generator 10: ΔG° = -2.303 RT log K (8 cases, 2 num) ---
    // State 2.303 RT = 5.7 kJ/mol at 298 K (or 5.74 kJ/mol) explicitly for exact arithmetic!
    const dgKCases = [
      { ask: 'dG', p: 2, num: false },
      { ask: 'dG', p: 4, num: true },
      { ask: 'dG', p: 6, num: false },
      { ask: 'dG', p: -3, num: false },
      { ask: 'dG', p: 10, num: false },
      { ask: 'K', dG: -17.1, p: 3, num: false },
      { ask: 'K', dG: -28.5, p: 5, num: true },
      { ask: 'K', dG: -11.4, p: 2, num: false }
    ];
    dgKCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.ask === 'dG') {
        const dG = -5.7 * c.p;
        const q = c.num
          ? `The equilibrium constant of a reaction at $298\\text{ K}$ is $K = 10^{${c.p}}$. Taking $2.303\\,RT = 5.7\\text{ kJ mol}^{-1}$, calculate $\\Delta G^\\circ$ (in $\\text{kJ mol}^{-1}$).`
          : `If the equilibrium constant of a reaction at $298\\text{ K}$ is $K = 10^{${c.p}}$ (taking $2.303\\,RT = 5.7\\text{ kJ mol}^{-1}$), then $\\Delta G^\\circ$ is:`;
        const sol = `$\\Delta G^\\circ = -2.303\\,RT\\log K = -(5.7)(${c.p}) = ${fmt(dG, 1)}\\text{ kJ mol}^{-1}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g10-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: dG, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g10-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${fmt(dG, 1)}\\text{ kJ/mol}$`, distractors: [`$${fmt(-dG, 1)}\\text{ kJ/mol}$`, `$${fmt(dG * 2, 1)}\\text{ kJ/mol}$`, `$${fmt(dG / 2, 1)}\\text{ kJ/mol}$`], solution: sol }));
      } else {
        if (c.num) {
          const q = `At $298\\text{ K}$, $\\Delta G^\\circ = ${c.dG}\\text{ kJ mol}^{-1}$ for a reversible reaction. Taking $2.303\\,RT = 5.7\\text{ kJ mol}^{-1}$, calculate the value of $\\log_{10} K$.`;
          const sol = `$\\log_{10} K = \\frac{-\\Delta G^\\circ}{2.303\\,RT} = \\frac{${-c.dG}}{5.7} = ${c.p}$.`;
          out.push(buildNum({ id: `${cid}-g10-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: c.p, solution: sol }));
        } else {
          const q = `For a reaction at $298\\text{ K}$, $\\Delta G^\\circ = ${c.dG}\\text{ kJ mol}^{-1}$. Taking $2.303\\,RT = 5.7\\text{ kJ mol}^{-1}$, the equilibrium constant $K$ is:`;
          const sol = `$\\log_{10} K = \\frac{-\\Delta G^\\circ}{5.7} = ${c.p} \\implies K = 10^{${c.p}}$.`;
          out.push(buildMcq({ id: `${cid}-g10-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$10^{${c.p}}$`, distractors: [`$10^{-${c.p}}$`, `$10^{${c.p + 1}}$`, `$10^{${c.p * 2}}$`], solution: sol }));
        }
      }
    });

    return out;
  },

  // =========================================================================
  // 4. CHEMICAL & IONIC EQUILIBRIUM (chem-equilibrium)
  // =========================================================================
  'chem-equilibrium': () => {
    const out = [];
    const cid = 'chem-equilibrium';
    let idx = 0;
    const nextTag = () => shiftForIndex(idx++);

    // --- 18 Hand-crafted 2026/2025 Conceptual / NCERT / Statement / Trap MCQs ---
    pushHandcrafted(out, cid, [
      {
        diff: 'Moderate',
        q: 'For the gaseous equilibrium $\\text{PCl}_5(g) \\rightleftharpoons \\text{PCl}_3(g) + \\text{Cl}_2(g)$, addition of an inert gas (Ar) at constant volume and at constant pressure respectively causes the equilibrium to:',
        a: 'remain unchanged at constant volume; shift forward at constant pressure.',
        d: [
          'shift forward at constant volume; remain unchanged at constant pressure.',
          'shift backward at constant volume; shift forward at constant pressure.',
          'remain unchanged under both constant volume and constant pressure.'
        ],
        s: 'At constant $V$, partial pressures/concentrations of reacting gases do not change (no shift). At constant $P$, total volume increases, lowering partial pressures so the reaction shifts toward MORE gaseous moles (forward, $\\Delta n_g = +1$).'
      },
      {
        diff: 'Easy',
        q: 'The numerical value of the equilibrium constant $K$ for a given chemical reaction changes ONLY when which parameter is altered?',
        a: 'Temperature',
        d: ['Pressure', 'Concentration of reactants', 'Addition of a catalyst'],
        s: 'By the van\'t Hoff equation, $K$ is exclusively a function of temperature (and stoichiometry). Pressure, concentration, and catalyst do not change $K$.'
      },
      {
        diff: 'Easy',
        q: 'Statement I: A catalyst speeds up the attainment of chemical equilibrium.\nStatement II: A catalyst increases the rate constant of the forward reaction more than that of the reverse reaction.',
        a: 'Statement I is true, but Statement II is false.',
        d: [
          'Both Statement I and Statement II are true.',
          'Statement I is false, but Statement II is true.',
          'Both Statement I and Statement II are false.'
        ],
        s: 'A catalyst lowers activation energy of both forward and reverse paths equally, increasing $k_f$ and $k_b$ by the exact same factor so $K = k_f/k_b$ stays unchanged.'
      },
      {
        diff: 'Easy',
        q: 'If the reaction quotient $Q_c$ is greater than the equilibrium constant $K_c$ ($Q_c > K_c$), the reaction will spontaneously proceed:',
        a: 'in the backward (reverse) direction until $Q_c = K_c$.',
        d: [
          'in the forward direction until $Q_c = K_c$.',
          'at zero net rate because it is already at equilibrium.',
          'in the forward direction with increasing $K_c$.'
        ],
        s: '$Q_c > K_c$ implies excess products relative to equilibrium, so $\\Delta G = RT\\ln(Q_c/K_c) > 0$ and the system shifts backward.'
      },
      {
        diff: 'Easy',
        q: 'For the heterogeneous equilibrium $\\text{CaCO}_3(s) \\rightleftharpoons \\text{CaO}(s) + \\text{CO}_2(g)$, the expression for $K_p$ is:',
        a: '$K_p = P_{\\text{CO}_2}$',
        d: [
          '$K_p = \\frac{P_{\\text{CaO}} \\cdot P_{\\text{CO}_2}}{P_{\\text{CaCO}_3}}$',
          '$K_p = P_{\\text{CO}_2}^2$',
          '$K_p = \\frac{1}{P_{\\text{CO}_2}}$'
        ],
        s: 'Pure solids and pure liquids have constant active mass (activity $= 1$) and are omitted from $K_p$ and $K_c$. Hence $K_p = P_{\\text{CO}_2}$.'
      },
      {
        diff: 'Hard',
        q: 'The $\\text{pH}$ of a $10^{-8}\\text{ M}$ aqueous solution of $\\text{HCl}$ at $25^\\circ\\text{C}$ is:',
        a: 'between $6.9$ and $7.0$ (approximately $6.98$)',
        d: ['strictly $8.0$', 'strictly $7.0$', 'between $7.0$ and $7.1$'],
        s: 'An acidic solution cannot have $\\text{pH} > 7$! Including water autoionization, $[\\text{H}^+] = 10^{-8} + x$ where $(10^{-8}+x)x = 10^{-14} \\implies [\\text{H}^+] \\approx 1.05\\times 10^{-7}\\text{ M} \\implies \\text{pH} \\approx 6.98$.'
      },
      {
        diff: 'Moderate',
        q: 'At $90^\\circ\\text{C}$, the ionic product of water is $K_w = 10^{-12}$. Pure water at $90^\\circ\\text{C}$ has:',
        a: '$\\text{pH} = 6$ and is strictly neutral.',
        d: [
          '$\\text{pH} = 6$ and is acidic.',
          '$\\text{pH} = 7$ and is neutral.',
          '$\\text{pH} = 8$ and is basic.'
        ],
        s: 'In pure water, $[\\text{H}^+] = [\\text{OH}^-] = \\sqrt{K_w} = 10^{-6}\\text{ M}$, so $\\text{pH} = \\text{pOH} = 6$. Since $[\\text{H}^+] = [\\text{OH}^-]$, it is strictly neutral!'
      },
      {
        diff: 'Easy',
        q: 'The conjugate base and conjugate acid of the amphiprotic ion $\\text{HSO}_4^-$ are respectively:',
        a: '$\\text{SO}_4^{2-}$ and $\\text{H}_2\\text{SO}_4$',
        d: [
          '$\\text{H}_2\\text{SO}_4$ and $\\text{SO}_4^{2-}$',
          '$\\text{SO}_3^{2-}$ and $\\text{H}_2\\text{SO}_3$',
          '$\\text{H}_2\\text{SO}_4$ and $\\text{H}_3\\text{SO}_4^+$'
        ],
        s: 'Losing $\\text{H}^+$ gives conjugate base $\\text{SO}_4^{2-}$; gaining $\\text{H}^+$ gives conjugate acid $\\text{H}_2\\text{SO}_4$.'
      },
      {
        diff: 'Easy',
        q: 'Which of the following species acts as a Lewis acid?',
        a: '$\\text{BF}_3$',
        d: ['$\\text{NH}_3$', '$\\text{H}_2\\text{O}$', '$\\text{CN}^-$'],
        s: '$\\text{BF}_3$ has an electron-deficient boron atom (incomplete octet, $6e^-$) with a vacant $2p$ orbital, enabling it to accept a lone pair (Lewis acid). $\\text{NH}_3, \\text{H}_2\\text{O}, \\text{CN}^-$ are Lewis bases.'
      },
      {
        diff: 'Moderate',
        q: 'The buffer capacity of an acidic buffer ($\\text{HA} + \\text{NaA}$) is MAXIMUM when:',
        a: '$[\\text{A}^-] = [\\text{HA}]$, i.e., $\\text{pH} = \\text{p}K_a$',
        d: [
          '$[\\text{A}^-] = 10[\\text{HA}]$, i.e., $\\text{pH} = \\text{p}K_a + 1$',
          '$[\\text{HA}] = 10[\\text{A}^-]$, i.e., $\\text{pH} = \\text{p}K_a - 1$',
          '$\\text{pH} = 7.0$ regardless of $\\text{p}K_a$'
        ],
        s: 'Buffer capacity peaks when conjugate base and acid are equimolar ($[\\text{Salt}]/[\\text{Acid}] = 1$), giving $\\text{pH} = \\text{p}K_a$. The useful buffer range is $\\text{p}K_a \\pm 1$.'
      },
      {
        diff: 'Easy',
        q: 'Which of the following aqueous salt solutions has $\\text{pH} > 7$ at $25^\\circ\\text{C}$?',
        a: '$\\text{CH}_3\\text{COONa}$',
        d: ['$\\text{NH}_4\\text{Cl}$', '$\\text{NaCl}$', '$\\text{AlCl}_3$'],
        s: '$\\text{CH}_3\\text{COONa}$ is a salt of weak acid ($\\text{CH}_3\\text{COOH}$) and strong base ($\\text{NaOH}$); anionic hydrolysis produces $\\text{OH}^-$, making $\\text{pH} > 7$. $\\text{NH}_4\\text{Cl}$ and $\\text{AlCl}_3$ are acidic.'
      },
      {
        diff: 'Moderate',
        q: 'Statement I: The molar solubility of $\\text{AgCl}$ in $0.1\\text{ M NaCl}$ is much lower than in pure water.\nStatement II: The solubility product $K_{sp}$ of $\\text{AgCl}$ decreases upon adding $\\text{NaCl}$ at constant temperature.',
        a: 'Statement I is true, but Statement II is false.',
        d: [
          'Both Statement I and Statement II are true.',
          'Statement I is false, but Statement II is true.',
          'Both Statement I and Statement II are false.'
        ],
        s: 'Common ion $\\text{Cl}^-$ suppresses $\\text{AgCl}$ dissolution (Statement I true), but $K_{sp}$ is an equilibrium constant that depends ONLY on temperature (Statement II false).'
      },
      {
        diff: 'Easy',
        q: 'Precipitation of a sparingly soluble salt from an aqueous solution occurs when the ionic product ($Q_{sp}$) and solubility product ($K_{sp}$) satisfy:',
        a: '$Q_{sp} > K_{sp}$',
        d: ['$Q_{sp} < K_{sp}$', '$Q_{sp} = K_{sp}$', '$Q_{sp} = 0$'],
        s: 'When $Q_{sp} > K_{sp}$, the solution is supersaturated and solid precipitates until ionic product drops back to $K_{sp}$.'
      },
      {
        diff: 'Moderate',
        q: 'According to Ostwald\'s dilution law for a weak monoprotic acid ($\\alpha \\ll 1$), upon diluting the solution $4$ times at constant temperature, the degree of ionization $\\alpha$:',
        a: 'doubles (increases by a factor of $2$).',
        d: [
          'increases by a factor of $4$.',
          'becomes half of its initial value.',
          'remains unchanged.'
        ],
        s: 'Since $\\alpha = \\sqrt{K_a / c}$, replacing $c$ by $c/4$ gives $\\alpha\' = \\sqrt{4 K_a / c} = 2\\alpha$.'
      },
      {
        diff: 'Easy',
        q: 'For any conjugate acid-base pair in aqueous solution at $25^\\circ\\text{C}$, the relation between $K_a$ of the acid and $K_b$ of its conjugate base is:',
        a: '$K_a \\cdot K_b = K_w = 10^{-14}$',
        d: ['$K_a / K_b = K_w$', '$K_a + K_b = K_w$', '$\\text{p}K_a - \\text{p}K_b = 14$'],
        s: 'Adding $\\text{HA} \\rightleftharpoons \\text{H}^+ + \\text{A}^-$ ($K_a$) and $\\text{A}^- + \\text{H}_2\\text{O} \\rightleftharpoons \\text{HA} + \\text{OH}^-$ ($K_b$) gives $\\text{H}_2\\text{O} \\rightleftharpoons \\text{H}^+ + \\text{OH}^-$ ($K_w$), so $K_a K_b = K_w$.'
      },
      {
        diff: 'Moderate',
        q: 'In qualitative salt analysis, $\\text{HCl}$ is added before passing $\\text{H}_2\\text{S}$ gas to precipitate Group II cations ($\\text{Cu}^{2+}, \\text{Pb}^{2+}$) without precipitating Group IV cations ($\\text{Zn}^{2+}, \\text{Ni}^{2+}$) because:',
        a: '$\\text{H}^+$ from $\\text{HCl}$ suppresses ionization of $\\text{H}_2\\text{S}$ via common ion effect, keeping $[\\text{S}^{2-}]$ low enough to exceed only the very low $K_{sp}$ of Group II sulphides.',
        d: [
          '$\\text{HCl}$ increases $[\\text{S}^{2-}]$ to precipitate Group II sulphides faster.',
          'Group IV cations form insoluble chlorides with $\\text{HCl}$.',
          '$\\text{H}_2\\text{S}$ does not dissolve in basic medium.'
        ],
        s: 'Common ion $\\text{H}^+$ shifts $\\text{H}_2\\text{S} \\rightleftharpoons 2\\text{H}^+ + \\text{S}^{2-}$ backward, lowering $[\\text{S}^{2-}]$ so only Group II sulphides (very small $K_{sp}$) satisfy $Q_{sp} > K_{sp}$.'
      },
      {
        diff: 'Moderate',
        q: 'For the thermal dissociation $\\text{PCl}_5(g) \\rightleftharpoons \\text{PCl}_3(g) + \\text{Cl}_2(g)$, if $D$ is the theoretical vapour density (before dissociation) and $d$ is the observed equilibrium vapour density, the degree of dissociation $\\alpha$ is:',
        a: '$\\alpha = \\frac{D - d}{d}$',
        d: ['$\\alpha = \\frac{D - d}{2d}$', '$\\alpha = \\frac{d - D}{D}$', '$\\alpha = \\frac{D}{d}$'],
        s: 'For $1\\text{ mol} \\to (1 + (n-1)\\alpha)\\text{ mol}$, $\\frac{D}{d} = 1 + (n-1)\\alpha$. Here $n = 2$, so $\\alpha = \\frac{D - d}{d}$.'
      },
      {
        diff: 'Moderate',
        q: 'For triprotic phosphoric acid ($\\text{H}_3\\text{PO}_4$), the stepwise dissociation constants obey $K_{a1} \\gg K_{a2} \\gg K_{a3}$ primarily because:',
        a: 'it becomes progressively harder to remove a positively charged $\\text{H}^+$ ion from species bearing increasing negative charge ($\\text{H}_2\\text{PO}_4^-$, $\\text{HPO}_4^{2-}$).',
        d: [
          'the $\\text{P-O}$ bonds become weaker after each deprotonation.',
          'water cannot solvate $\\text{PO}_4^{3-}$ ions.',
          '$\\text{H}_3\\text{PO}_4$ is a strong acid in all three steps.'
        ],
        s: 'Electrostatic attraction between $\\text{H}^+$ and the increasingly negative anion ($\\text{H}_2\\text{PO}_4^- \\to \\text{HPO}_4^{2-} \\to \\text{PO}_4^{3-}$) sharply lowers successive $K_a$ values.'
      }
    ]);

    // --- Generator 1: Kp = Kc (RT)^Δng (9 cases, 2 num) ---
    const kpCases = [
      { rxn: '\\text{PCl}_5(g) \\rightleftharpoons \\text{PCl}_3(g) + \\text{Cl}_2(g)', dng: 1, Kc: 0.5, T: 500, R: 0.08, num: false }, // RT=40 -> Kp=20
      { rxn: '\\text{N}_2\\text{O}_4(g) \\rightleftharpoons 2\\text{NO}_2(g)', dng: 1, Kc: 0.25, T: 400, R: 0.08, num: true },        // RT=32 -> Kp=8
      { rxn: '\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)', dng: -2, Kc: 1600, T: 500, R: 0.08, num: false }, // RT=40 -> Kp=1
      { rxn: '2\\text{SO}_2(g) + \\text{O}_2(g) \\rightleftharpoons 2\\text{SO}_3(g)', dng: -1, Kc: 80, T: 500, R: 0.08, num: true },  // RT=40 -> Kp=2
      { rxn: '2\\text{NH}_3(g) \\rightleftharpoons \\text{N}_2(g) + 3\\text{H}_2(g)', dng: 2, Kc: 0.01, T: 500, R: 0.08, num: false },  // RT=40 -> Kp=16
      { rxn: '\\text{CO}(g) + \\text{Cl}_2(g) \\rightleftharpoons \\text{COCl}_2(g)', dng: -1, Kc: 120, T: 300, R: 0.08, num: false }, // RT=24 -> Kp=5
      { rxn: '\\text{H}_2(g) + \\text{I}_2(g) \\rightleftharpoons 2\\text{HI}(g)', dng: 0, Kc: 49, T: 600, R: 0.08, num: false },       // Kp=49
      { rxn: '\\text{CaCO}_3(s) \\rightleftharpoons \\text{CaO}(s) + \\text{CO}_2(g)', dng: 1, Kc: 0.1, T: 1000, R: 0.08, num: false }, // RT=80 -> Kp=8
      { rxn: '2\\text{NO}(g) + \\text{O}_2(g) \\rightleftharpoons 2\\text{NO}_2(g)', dng: -1, Kc: 64, T: 400, R: 0.08, num: false }      // RT=32 -> Kp=2
    ];
    kpCases.forEach((c, i) => {
      const tag = nextTag();
      const RT = c.R * c.T;
      const Kp = c.Kc * Math.pow(RT, c.dng);
      const q = c.num
        ? `For the equilibrium $${c.rxn}$ at $${c.T}\\text{ K}$, $K_c = ${c.Kc}$. Taking $R = 0.08\\text{ L}\\cdot\\text{atm K}^{-1}\\text{mol}^{-1}$, calculate the numerical value of $K_p$.`
        : `At $${c.T}\\text{ K}$, $K_c = ${c.Kc}$ for $${c.rxn}$. Taking $R = 0.08\\text{ L}\\cdot\\text{atm K}^{-1}\\text{mol}^{-1}$, the value of $K_p$ is:`;
      const sol = `$\\Delta n_g = ${c.dng}$ and $RT = 0.08 \\times ${c.T} = ${fmt(RT)}$. Thus $K_p = K_c (RT)^{\\Delta n_g} = ${c.Kc} \\times (${fmt(RT)})^{${c.dng}} = ${fmt(Kp, 2)}$.`;
      if (c.num) out.push(buildNum({ id: `${cid}-g1-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: Kp, solution: sol }));
      else out.push(buildMcq({ id: `${cid}-g1-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(Kp, '', [0.5, 2, 0.25, 4]), solution: sol }));
    });

    // --- Generator 2: Reaction Manipulation for K (9 cases, 2 num) ---
    const manipCases = [
      { kind: 'rev_half', K: 16, ans: 0.25, desc: 'reversed and divided by $2$', num: false },
      { kind: 'rev_half', K: 25, ans: 0.2, desc: 'reversed and divided by $2$', num: true },
      { kind: 'mult', K: 4, n: 2, ans: 16, desc: 'multiplied by $2$', num: false },
      { kind: 'mult', K: 3, n: 3, ans: 27, desc: 'multiplied by $3$', num: false },
      { kind: 'half', K: 64, ans: 8, desc: 'divided by $2$', num: true },
      { kind: 'add', K1: 4, K2: 5, ans: 20, num: false },
      { kind: 'add', K1: 10, K2: 2.5, ans: 25, num: false },
      { kind: 'sub', K1: 36, K2: 4, ans: 9, num: false },
      { kind: 'rev_sq', K: 0.5, ans: 4, desc: 'reversed and multiplied by $2$', num: false }
    ];
    manipCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.kind === 'add') {
        const q = `If $A \\rightleftharpoons B$ has $K_1 = ${c.K1}$ and $B \\rightleftharpoons C$ has $K_2 = ${c.K2}$, the equilibrium constant for $A \\rightleftharpoons C$ is:`;
        const sol = `Adding reactions multiplies equilibrium constants: $K = K_1 \\cdot K_2 = ${c.K1} \\times ${c.K2} = ${c.ans}$.`;
        out.push(buildMcq({ id: `${cid}-g2-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(c.ans, '', [0.5, 2, 0.25, 1.5]), solution: sol }));
      } else if (c.kind === 'sub') {
        const q = `Given $A \\rightleftharpoons C$ ($K_1 = ${c.K1}$) and $B \\rightleftharpoons C$ ($K_2 = ${c.K2}$), the equilibrium constant for $A \\rightleftharpoons B$ is:`;
        const sol = `Subtracting the second equation from the first divides their constants: $K = \\frac{K_1}{K_2} = \\frac{${c.K1}}{${c.K2}} = ${c.ans}$.`;
        out.push(buildMcq({ id: `${cid}-g2-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(c.ans, '', [0.5, 2, 4, 0.25]), solution: sol }));
      } else {
        const q = c.num
          ? `A reversible reaction has equilibrium constant $K = ${c.K}$. Calculate the new equilibrium constant $K'$ if the chemical equation is ${c.desc}.`
          : `If a reaction has equilibrium constant $K = ${c.K}$, the equilibrium constant $K'$ when the equation is ${c.desc} is:`;
        const sol = `Reversing inverts $K$ ($K^{-1}$) and scaling by $n$ raises $K$ to the $n$-th power. Here $K' = ${c.ans}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g2-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: c.ans, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g2-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(c.ans, '', [0.5, 2, 0.25, 4]), solution: sol }));
      }
    });

    // --- Generator 3: Degree of Dissociation α & Vapour Density / Kp (9 cases, 3 num) ---
    const alphaCases = [
      { kind: 'vd', sp: '\\text{PCl}_5', D: 104.25, d: 69.5, num: false }, // alpha = 0.5
      { kind: 'vd', sp: '\\text{N}_2\\text{O}_4', D: 46, d: 36.8, num: true }, // alpha = 0.25
      { kind: 'vd', sp: '\\text{PCl}_5', D: 104, d: 65, num: false },     // alpha = 0.6
      { kind: 'vd', sp: '\\text{N}_2\\text{O}_4', D: 46, d: 28.75, num: false }, // alpha = 0.6
      { kind: 'kp_a', sp: '\\text{PCl}_5(g) \\rightleftharpoons \\text{PCl}_3(g) + \\text{Cl}_2(g)', a: 0.5, P: 3, num: true }, // Kp = a^2 P / (1-a^2) = 0.25*3/0.75 = 1
      { kind: 'kp_a', sp: '\\text{PCl}_5(g) \\rightleftharpoons \\text{PCl}_3(g) + \\text{Cl}_2(g)', a: 0.5, P: 6, num: false }, // Kp = 2
      { kind: 'kp_a', sp: '\\text{N}_2\\text{O}_4(g) \\rightleftharpoons 2\\text{NO}_2(g)', a: 0.5, P: 1.5, num: false }, // Kp = 4a^2 P / (1-a^2) = 1*1.5/0.75 = 2
      { kind: 'kp_a', sp: '\\text{N}_2\\text{O}_4(g) \\rightleftharpoons 2\\text{NO}_2(g)', a: 0.2, P: 6, num: true },  // Kp = 4*0.04*6/0.96 = 1
      { kind: 'hi', a: 0.2, num: false } // 2HI <-> H2 + I2: Kc = a^2 / (4(1-a)^2) = 0.04 / 2.56 = 1/64
    ];
    alphaCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.kind === 'vd') {
        const a = (c.D - c.d) / c.d;
        const pct = a * 100;
        const q = c.num
          ? `At a certain temperature, the vapour density of dissociating $${c.sp}$ ($1\\text{ mol} \\to 2\\text{ mol}$) is $${c.d}$ against its theoretical vapour density of $${c.D}$. Calculate the percentage dissociation of $${c.sp}$.`
          : `If the observed equilibrium vapour density of $${c.sp}$ ($1\\text{ mol} \\to 2\\text{ mol}$) is $${c.d}$ and theoretical vapour density is $${c.D}$, the percentage dissociation is:`;
        const sol = `$\\alpha = \\frac{D - d}{d} = \\frac{${c.D} - ${c.d}}{${c.d}} = ${fmt(a, 2)} = ${fmt(pct, 1)}\\%$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g3-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: pct, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g3-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, ...pctOptions(pct, [0.5, 1.5, 0.75, 1.25]), solution: sol }));
      } else if (c.kind === 'kp_a') {
        const isN2O4 = c.sp.includes('N_2O_4');
        const Kp = isN2O4 ? (4 * c.a * c.a * c.P) / (1 - c.a * c.a) : (c.a * c.a * c.P) / (1 - c.a * c.a);
        const formula = isN2O4 ? '\\frac{4\\alpha^2 P}{1 - \\alpha^2}' : '\\frac{\\alpha^2 P}{1 - \\alpha^2}';
        const q = c.num
          ? `For $${c.sp}$, the degree of dissociation at total equilibrium pressure $P = ${c.P}\\text{ atm}$ is $\\alpha = ${c.a}$. Calculate $K_p$ (in $\\text{atm}$).`
          : `At total pressure $P = ${c.P}\\text{ atm}$, $${c.sp}$ is $${c.a * 100}\\%$ dissociated. The value of $K_p$ is:`;
        const sol = `Using $K_p = ${formula} = ${fmt(Kp, 2)}\\text{ atm}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g3-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: Kp, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g3-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, ...numericOptions(Kp, 'atm', [0.5, 2, 1.5, 0.25]), solution: sol }));
      } else {
        const Kc = (c.a * c.a) / (4 * (1 - c.a) * (1 - c.a));
        const q = `For $2\\text{HI}(g) \\rightleftharpoons \\text{H}_2(g) + \\text{I}_2(g)$, if $\\text{HI}$ is $${c.a * 100}\\%$ dissociated at equilibrium, the equilibrium constant $K_c$ is:`;
        const sol = `Starting with $1\\text{ mol HI}$: at equilibrium $n_{\\text{HI}} = 1 - \\alpha = 0.8$, $n_{\\text{H}_2} = n_{\\text{I}_2} = \\frac{\\alpha}{2} = 0.1$. $K_c = \\frac{(0.1)(0.1)}{(0.8)^2} = \\frac{1}{64} = ${fmt(Kc, 4)}$.`;
        out.push(buildMcq({ id: `${cid}-g3-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, correct: '$\\frac{1}{64}$', distractors: ['$\\frac{1}{16}$', '$\\frac{1}{32}$', '$\\frac{1}{4}$'], solution: sol }));
      }
    });

    // --- Generator 4: pH of Strong Acid, Strong Base & Mixtures (9 cases, 2 num) ---
    const sphCases = [
      { kind: 'sa', f: '\\text{HCl}', M: 0.001, b: 1, num: false },
      { kind: 'sa', f: '\\text{H}_2\\text{SO}_4', M: 0.005, b: 2, num: true },  // [H+] = 0.01 -> pH = 2
      { kind: 'sa', f: '\\text{HNO}_3', M: 0.0001, b: 1, num: false },
      { kind: 'sb', f: '\\text{NaOH}', M: 0.01, b: 1, num: false },           // pOH = 2 -> pH = 12
      { kind: 'sb', f: '\\text{Ba(OH)}_2', M: 0.0005, b: 2, num: true },      // [OH-] = 0.001 -> pH = 11
      { kind: 'sb', f: '\\text{KOH}', M: 0.0001, b: 1, num: false },          // pH = 10
      { kind: 'sa2', f: '\\text{HCl}', M: 0.002, b: 1, pH: 2.7, num: false }, // 3 - 0.3 = 2.7
      { kind: 'mix', Va: 100, Ma: 0.2, Vb: 100, Mb: 0.18, pH: 2, num: false }, // excess H+ = 2 mmol / 200 mL = 0.01 M -> pH=2
      { kind: 'mix', Va: 200, Ma: 0.1, Vb: 300, Mb: 0.1, pH: 12.3, num: false } // excess OH- = 10/500 = 0.02 M -> pOH = 1.7 -> pH=12.3
    ];
    sphCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.kind === 'sa' || c.kind === 'sa2') {
        const H = c.M * c.b;
        const pH = c.kind === 'sa2' ? 2.7 : -Math.log10(H);
        const hint = c.kind === 'sa2' ? ' (Use $\\log 2 = 0.30$)' : '';
        const q = c.num
          ? `Calculate the $\\text{pH}$ of a $${c.M}\\text{ M}$ aqueous solution of $${c.f}$ at $25^\\circ\\text{C}$.`
          : `The $\\text{pH}$ of a $${c.M}\\text{ M}$ aqueous solution of $${c.f}$ at $25^\\circ\\text{C}$ is:${hint}`;
        const sol = `$[\\text{H}^+] = ${c.b} \\times ${c.M} = ${H}\\text{ M}$, so $\\text{pH} = -\\log_{10}[\\text{H}^+] = ${fmt(pH, 2)}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: pH, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${fmt(pH, 2)}$`, distractors: [`$${fmt(14 - pH, 2)}$`, `$${fmt(pH + 1, 2)}$`, `$${fmt(pH - 0.5, 2)}$`], solution: sol }));
      } else if (c.kind === 'sb') {
        const OH = c.M * c.b;
        const pOH = -Math.log10(OH);
        const pH = 14 - pOH;
        const q = c.num
          ? `Calculate the $\\text{pH}$ of a $${c.M}\\text{ M}$ aqueous solution of $${c.f}$ at $25^\\circ\\text{C}$.`
          : `The $\\text{pH}$ of a $${c.M}\\text{ M}$ aqueous solution of $${c.f}$ at $25^\\circ\\text{C}$ is:`;
        const sol = `$[\\text{OH}^-] = ${c.b} \\times ${c.M} = ${OH}\\text{ M} \\implies \\text{pOH} = ${fmt(pOH)}$, so $\\text{pH} = 14 - ${fmt(pOH)} = ${fmt(pH)}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: pH, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${fmt(pH)}$`, distractors: [`$${fmt(pOH)}$`, `$${fmt(pH - 1)}$`, `$${fmt(pH + 1)}$`], solution: sol }));
      } else {
        const q = `$${c.Va}\\text{ mL}$ of $${c.Ma}\\text{ M HCl}$ is mixed with $${c.Vb}\\text{ mL}$ of $${c.Mb}\\text{ M NaOH}$ at $25^\\circ\\text{C}$. The $\\text{pH}$ of the resulting mixture is: (Use $\\log 2 = 0.30$)`;
        const diff = c.Va * c.Ma - c.Vb * c.Mb;
        const sol = diff > 0
          ? `Excess $\\text{H}^+ = ${fmt(diff)}\\text{ mmol}$ in $${c.Va + c.Vb}\\text{ mL} \\implies [\\text{H}^+] = ${fmt(diff / (c.Va + c.Vb))}\\text{ M} \\implies \\text{pH} = ${c.pH}$.`
          : `Excess $\\text{OH}^- = ${fmt(-diff)}\\text{ mmol}$ in $${c.Va + c.Vb}\\text{ mL} \\implies [\\text{OH}^-] = ${fmt(-diff / (c.Va + c.Vb))}\\text{ M} \\implies \\text{pOH} = ${fmt(14 - c.pH)} \\implies \\text{pH} = ${c.pH}$.`;
        out.push(buildMcq({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, correct: `$${c.pH}$`, distractors: [`$${fmt(14 - c.pH)}$`, `$${fmt(c.pH - 1)}$`, `$7$`], solution: sol }));
      }
    });

    // --- Generator 5: Weak Acid/Base [H+] = sqrt(Ka c) & Ostwald α (9 cases, 3 num) ---
    const waCases = [
      { kind: 'pH', KaExp: -5, cExp: -1, num: false }, // [H+] = 10^-3 -> pH = 3
      { kind: 'pH', KaExp: -6, cExp: -2, num: true },  // [H+] = 10^-4 -> pH = 4
      { kind: 'pH', KaExp: -7, cExp: -1, num: false }, // [H+] = 10^-4 -> pH = 4
      { kind: 'pH', KaExp: -8, cExp: -2, num: false }, // [H+] = 10^-5 -> pH = 5
      { kind: 'pH_b', KbExp: -5, cExp: -1, num: true }, // [OH-] = 10^-3 -> pOH = 3 -> pH = 11
      { kind: 'pH_b', KbExp: -6, cExp: -2, num: false }, // pOH = 4 -> pH = 10
      { kind: 'alpha', KaExp: -5, cExp: -1, num: false }, // alpha = 10^-2 = 1%
      { kind: 'alpha', KaExp: -6, cExp: -2, num: true },  // alpha = 10^-2 = 1%
      { kind: 'alpha', KaExp: -4, cExp: 0, num: false }   // alpha = 10^-2 = 1% -> vary with 4e-6 / 0.01 -> 2%
    ];
    waCases[7] = { kind: 'alpha_c', coeff: 4, KaExp: -6, c: 0.01, num: true }; // sqrt(4e-4) = 0.02 = 2%
    waCases[8] = { kind: 'alpha_c', coeff: 9, KaExp: -6, c: 0.01, num: false }; // 3%
    waCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.kind === 'pH') {
        const pH = -(c.KaExp + c.cExp) / 2;
        const q = c.num
          ? `Calculate the $\\text{pH}$ of a $10^{${c.cExp}}\\text{ M}$ aqueous solution of a weak monobasic acid $\\text{HA}$ having $K_a = 10^{${c.KaExp}}$ at $25^\\circ\\text{C}$.`
          : `The $\\text{pH}$ of a $10^{${c.cExp}}\\text{ M}$ solution of a weak monoprotic acid ($K_a = 10^{${c.KaExp}}$) is:`;
        const sol = `$[\\text{H}^+] = \\sqrt{K_a c} = \\sqrt{10^{${c.KaExp}} \\times 10^{${c.cExp}}} = 10^{-${pH}}\\text{ M} \\implies \\text{pH} = ${pH}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: pH, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${pH}$`, distractors: [`$${pH + 1}$`, `$${pH - 1}$`, `$${pH * 2}$`], solution: sol }));
      } else if (c.kind === 'pH_b') {
        const pOH = -(c.KbExp + c.cExp) / 2;
        const pH = 14 - pOH;
        const q = c.num
          ? `Calculate the $\\text{pH}$ of a $10^{${c.cExp}}\\text{ M}$ aqueous solution of a weak monoacidic base $\\text{BOH}$ with $K_b = 10^{${c.KbExp}}$ at $25^\\circ\\text{C}$.`
          : `The $\\text{pH}$ of a $10^{${c.cExp}}\\text{ M}$ solution of a weak base ($K_b = 10^{${c.KbExp}}$) at $25^\\circ\\text{C}$ is:`;
        const sol = `$[\\text{OH}^-] = \\sqrt{K_b c} = 10^{-${pOH}}\\text{ M} \\implies \\text{pOH} = ${pOH} \\implies \\text{pH} = 14 - ${pOH} = ${pH}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: pH, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${pH}$`, distractors: [`$${pOH}$`, `$${pH - 1}$`, `$${pH + 1}$`], solution: sol }));
      } else if (c.kind === 'alpha') {
        const pct = Math.sqrt(Math.pow(10, c.KaExp - c.cExp)) * 100;
        const q = `A $10^{${c.cExp}}\\text{ M}$ solution of a weak acid has $K_a = 10^{${c.KaExp}}$. Its percentage ionization ($\\alpha \\times 100$) is:`;
        const sol = `$\\alpha = \\sqrt{\\frac{K_a}{c}} = \\sqrt{\\frac{10^{${c.KaExp}}}{10^{${c.cExp}}}} = ${fmt(pct / 100, 3)} = ${fmt(pct)}\\%$.`;
        out.push(buildMcq({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...pctOptions(pct, [0.5, 2, 10, 0.1]), solution: sol }));
      } else {
        const alpha = Math.sqrt((c.coeff * Math.pow(10, c.KaExp)) / c.c);
        const pct = alpha * 100;
        const q = c.num
          ? `A $${c.c}\\text{ M}$ solution of a weak acid $\\text{HA}$ has $K_a = ${c.coeff} \\times 10^{${c.KaExp}}$. Calculate its percentage degree of ionization.`
          : `The percentage degree of ionization of a $${c.c}\\text{ M}$ solution of a weak acid with $K_a = ${c.coeff} \\times 10^{${c.KaExp}}$ is:`;
        const sol = `$\\alpha = \\sqrt{\\frac{K_a}{c}} = \\sqrt{\\frac{${c.coeff}\\times 10^{${c.KaExp}}}{${c.c}}} = ${fmt(alpha, 3)} = ${fmt(pct)}\\%$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: pct, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...pctOptions(pct, [0.5, 2, 3, 0.33]), solution: sol }));
      }
    });

    // --- Generator 6: Salt Hydrolysis pH (WA+SB, SA+WB, WA+WB) (9 cases, 2 num) ---
    const saltCases = [
      { kind: 'wasb', salt: '\\text{CH}_3\\text{COONa}', pKa: 4.8, cExp: -1, num: false }, // 7 + 0.5*(4.8 - 1) = 8.9
      { kind: 'wasb', salt: '\\text{NaCN}', pKa: 9.2, cExp: -2, num: true },              // 7 + 0.5*(9.2 - 2) = 10.6
      { kind: 'wasb', salt: '\\text{HCOONa}', pKa: 3.8, cExp: -1, num: false },           // 7 + 0.5*(2.8) = 8.4
      { kind: 'sawb', salt: '\\text{NH}_4\\text{Cl}', pKb: 4.8, cExp: -1, num: false },   // 7 - 0.5*(3.8) = 5.1
      { kind: 'sawb', salt: '\\text{C}_6\\text{H}_5\\text{NH}_3\\text{Cl}', pKb: 9.4, cExp: -2, num: true }, // 7 - 0.5*(7.4) = 3.3
      { kind: 'sawb', salt: '\\text{CH}_3\\text{NH}_3\\text{Cl}', pKb: 3.4, cExp: -1, num: false }, // 7 - 0.5*(2.4) = 5.8
      { kind: 'wawb', salt: '\\text{CH}_3\\text{COONH}_4', pKa: 4.76, pKb: 4.76, num: false },      // 7.0
      { kind: 'wawb', salt: '\\text{NH}_4\\text{CN}', pKa: 9.2, pKb: 4.8, num: false },             // 9.2
      { kind: 'wawb', salt: '\\text{HCOONH}_4', pKa: 3.8, pKb: 4.8, num: false }                    // 6.5
    ];
    saltCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.kind === 'wasb') {
        const pH = 7 + 0.5 * (c.pKa + c.cExp);
        const q = c.num
          ? `Calculate the $\\text{pH}$ of a $10^{${c.cExp}}\\text{ M}$ aqueous solution of $${c.salt}$ at $25^\\circ\\text{C}$ ($\\text{p}K_a = ${c.pKa}$).`
          : `The $\\text{pH}$ of a $10^{${c.cExp}}\\text{ M}$ aqueous solution of $${c.salt}$ ($\\text{p}K_a = ${c.pKa}$) at $25^\\circ\\text{C}$ is:`;
        const sol = `For a WA+SB salt, $\\text{pH} = 7 + \\frac{1}{2}(\\text{p}K_a + \\log c) = 7 + \\frac{1}{2}(${c.pKa} + (${c.cExp})) = ${fmt(pH, 2)}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g6-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: pH, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g6-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, correct: `$${fmt(pH, 2)}$`, distractors: [`$${fmt(14 - pH, 2)}$`, `$${fmt(pH + 1, 2)}$`, `$${fmt(pH - 1, 2)}$`], solution: sol }));
      } else if (c.kind === 'sawb') {
        const pH = 7 - 0.5 * (c.pKb + c.cExp);
        const q = c.num
          ? `Calculate the $\\text{pH}$ of a $10^{${c.cExp}}\\text{ M}$ aqueous solution of $${c.salt}$ at $25^\\circ\\text{C}$ ($\\text{p}K_b = ${c.pKb}$).`
          : `The $\\text{pH}$ of a $10^{${c.cExp}}\\text{ M}$ solution of $${c.salt}$ ($\\text{p}K_b = ${c.pKb}$) at $25^\\circ\\text{C}$ is:`;
        const sol = `For a SA+WB salt, $\\text{pH} = 7 - \\frac{1}{2}(\\text{p}K_b + \\log c) = 7 - \\frac{1}{2}(${c.pKb} + (${c.cExp})) = ${fmt(pH, 2)}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g6-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: pH, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g6-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, correct: `$${fmt(pH, 2)}$`, distractors: [`$${fmt(14 - pH, 2)}$`, `$${fmt(pH + 1, 2)}$`, `$${fmt(pH - 1, 2)}$`], solution: sol }));
      } else {
        const pH = 7 + 0.5 * (c.pKa - c.pKb);
        const q = `The $\\text{pH}$ of a $0.1\\text{ M}$ aqueous solution of the weak acid–weak base salt $${c.salt}$ ($\\text{p}K_a = ${c.pKa}$, $\\text{p}K_b = ${c.pKb}$) at $25^\\circ\\text{C}$ is:`;
        const sol = `For a WA+WB salt, $\\text{pH} = 7 + \\frac{1}{2}(\\text{p}K_a - \\text{p}K_b) = 7 + \\frac{1}{2}(${c.pKa} - ${c.pKb}) = ${fmt(pH, 2)}$ (independent of concentration).`;
        out.push(buildMcq({ id: `${cid}-g6-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${fmt(pH, 2)}$`, distractors: [`$${fmt(7 - 0.5 * (c.pKa - c.pKb) === pH ? 8.2 : 7 - 0.5 * (c.pKa - c.pKb), 2)}$`, `$${fmt(pH + 1.5, 2)}$`, `$${fmt(pH - 1.5, 2)}$`], solution: sol }));
      }
    });

    // --- Generator 7: Henderson-Hasselbalch Buffer pH (9 cases, 3 num) ---
    const bufCases = [
      { kind: 'acid', pK: 4.76, salt: 0.2, acid: 0.2, logR: 0, num: false },
      { kind: 'acid', pK: 4.76, salt: 0.5, acid: 0.05, logR: 1, num: true },
      { kind: 'acid', pK: 4.76, salt: 0.02, acid: 0.2, logR: -1, num: false },
      { kind: 'acid', pK: 4.7, salt: 0.4, acid: 0.2, logR: 0.3, hint: ' (Use $\\log 2 = 0.30$)', num: true },
      { kind: 'acid', pK: 3.8, salt: 0.1, acid: 0.2, logR: -0.3, hint: ' (Use $\\log 2 = 0.30$)', num: false },
      { kind: 'base', pK: 4.75, salt: 0.1, base: 0.1, logR: 0, num: false },
      { kind: 'base', pK: 4.75, salt: 1.0, base: 0.1, logR: 1, num: true },
      { kind: 'base', pK: 4.7, salt: 0.2, base: 0.4, logR: -0.3, hint: ' (Use $\\log 2 = 0.30$)', num: false },
      { kind: 'acid', pK: 7.2, salt: 0.4, acid: 0.1, logR: 0.6, hint: ' (Use $\\log 2 = 0.30$)', num: false }
    ];
    bufCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.kind === 'acid') {
        const pH = c.pK + c.logR;
        const q = c.num
          ? `An acidic buffer contains $${c.acid}\\text{ M}$ weak acid ($\\text{p}K_a = ${c.pK}$) and $${c.salt}\\text{ M}$ of its sodium salt. Calculate the $\\text{pH}$ of the buffer.${c.hint || ''}`
          : `The $\\text{pH}$ of a buffer solution containing $${c.acid}\\text{ M}$ weak acid ($\\text{p}K_a = ${c.pK}$) and $${c.salt}\\text{ M}$ of its conjugate base salt is:${c.hint || ''}`;
        const sol = `By Henderson-Hasselbalch equation, $\\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{Salt}]}{[\\text{Acid}]} = ${c.pK} + \\log\\left(\\frac{${c.salt}}{${c.acid}}\\right) = ${c.pK} + (${c.logR}) = ${fmt(pH, 2)}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g7-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: pH, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g7-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${fmt(pH, 2)}$`, distractors: [`$${fmt(c.pK - c.logR === pH ? pH + 1 : c.pK - c.logR, 2)}$`, `$${fmt(14 - pH, 2)}$`, `$${fmt(pH + 0.5, 2)}$`], solution: sol }));
      } else {
        const pOH = c.pK + c.logR;
        const pH = 14 - pOH;
        const q = c.num
          ? `A basic buffer at $25^\\circ\\text{C}$ contains $${c.base}\\text{ M}$ $\\text{NH}_4\\text{OH}$ ($\\text{p}K_b = ${c.pK}$) and $${c.salt}\\text{ M}$ $\\text{NH}_4\\text{Cl}$. Calculate its $\\text{pH}$.${c.hint || ''}`
          : `The $\\text{pH}$ of a basic buffer containing $${c.base}\\text{ M}$ $\\text{NH}_4\\text{OH}$ ($\\text{p}K_b = ${c.pK}$) and $${c.salt}\\text{ M}$ $\\text{NH}_4\\text{Cl}$ at $25^\\circ\\text{C}$ is:${c.hint || ''}`;
        const sol = `$\\text{pOH} = \\text{p}K_b + \\log\\frac{[\\text{Salt}]}{[\\text{Base}]} = ${c.pK} + (${c.logR}) = ${fmt(pOH, 2)}$, so $\\text{pH} = 14 - ${fmt(pOH, 2)} = ${fmt(pH, 2)}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g7-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: pH, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g7-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, correct: `$${fmt(pH, 2)}$`, distractors: [`$${fmt(pOH, 2)}$`, `$${fmt(pH - 1, 2)}$`, `$${fmt(pH + 1, 2)}$`], solution: sol }));
      }
    });

    // --- Generator 8: Solubility Product Ksp & Solubility s (9 cases, 3 num) ---
    const kspCases = [
      { salt: '\\text{AgCl}', type: 'AB', mult: 1, pow: 2, sExp: -5, kCoeff: 1, kExp: -10, num: false },
      { salt: '\\text{BaSO}_4', type: 'AB', mult: 1, pow: 2, sCoeff: 2, sExp: -5, kCoeff: 4, kExp: -10, num: true },
      { salt: '\\text{CaF}_2', type: 'AB_2', mult: 4, pow: 3, sExp: -4, kCoeff: 4, kExp: -12, num: false },
      { salt: '\\text{PbI}_2', type: 'AB_2', mult: 4, pow: 3, sCoeff: 2, sExp: -3, kCoeff: 3.2, kExp: -8, num: false },
      { salt: '\\text{Ag}_2\\text{CrO}_4', type: 'A_2B', mult: 4, pow: 3, sExp: -4, kCoeff: 4, kExp: -12, num: true },
      { salt: '\\text{Al(OH)}_3', type: 'AB_3', mult: 27, pow: 4, sExp: -8, kCoeff: 2.7, kExp: -31, num: false },
      { salt: '\\text{Fe(OH)}_3', type: 'AB_3', mult: 27, pow: 4, sExp: -9, kCoeff: 2.7, kExp: -35, num: false },
      { salt: '\\text{Ca}_3(\\text{PO}_4)_2', type: 'A_3B_2', mult: 108, pow: 5, sExp: -6, kCoeff: 1.08, kExp: -28, num: false },
      { salt: '\\text{Zr}_3(\\text{PO}_4)_4', type: 'A_3B_4', mult: 6912, pow: 7, sym: true, num: true }
    ];
    kspCases[8] = { salt: '\\text{Mg(OH)}_2', type: 'AB_2', mult: 4, pow: 3, sCoeff: 3, sExp: -4, kCoeff: 1.08, kExp: -10, num: true };
    kspCases.forEach((c, i) => {
      const tag = nextTag();
      const sCoeff = c.sCoeff || 1;
      const sStr = sCoeff === 1 ? `10^{${c.sExp}}` : `${sCoeff} \\times 10^{${c.sExp}}`;
      const kStr = c.kCoeff === 1 ? `10^{${c.kExp}}` : `${c.kCoeff} \\times 10^{${c.kExp}}`;
      if (c.num) {
        const askCoeff = c.sCoeff ? sCoeff : 1;
        const q = `The solubility product $K_{sp}$ of $${c.salt}$ ($${c.type}$ type) at $298\\text{ K}$ is $${kStr}$. If its molar solubility in pure water is $x \\times 10^{${c.sExp}}\\text{ mol L}^{-1}$, find the value of $x$.`;
        const sol = `For $${c.type}$ salt, $K_{sp} = ${c.mult === 1 ? '' : c.mult}s^{${c.pow}} = ${kStr} \\implies s = ${sStr}\\text{ mol L}^{-1} \\implies x = ${askCoeff}$.`;
        out.push(buildNum({ id: `${cid}-g8-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: askCoeff, solution: sol }));
      } else {
        const q = `If the molar solubility of $${c.salt}$ ($${c.type}$ type) in pure water is $${sStr}\\text{ mol L}^{-1}$, its solubility product $K_{sp}$ is:`;
        const sol = `For $${c.type}$ electrolyte, $K_{sp} = ${c.mult === 1 ? '' : c.mult}s^{${c.pow}} = ${c.mult}(${sStr})^{${c.pow}} = ${kStr}$.`;
        out.push(buildMcq({
          id: `${cid}-g8-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q,
          correct: `$${kStr}$`,
          distractors: [`$${c.kCoeff} \\times 10^{${c.kExp + 1}}$`, `$${fmt(c.kCoeff * 2)} \\times 10^{${c.kExp}}$`, `$10^{${c.kExp - 1}}$`],
          solution: sol
        }));
      }
    });

    // --- Generator 9: Common Ion Effect on Solubility (8 cases, 2 num) ---
    const ciCases = [
      { salt: '\\text{AgCl}', Ksp: '1.8 \\times 10^{-10}', kVal: 1.8e-10, ion: '\\text{NaCl}', c: 0.1, pow: 1, sExp: -9, num: false },
      { salt: '\\text{AgBr}', Ksp: '5.0 \\times 10^{-13}', kVal: 5.0e-13, ion: '\\text{KBr}', c: 0.05, pow: 1, sExp: -11, num: true },
      { salt: '\\text{BaSO}_4', Ksp: '1.2 \\times 10^{-10}', kVal: 1.2e-10, ion: '\\text{Na}_2\\text{SO}_4', c: 0.02, pow: 1, sExp: -9, num: false },
      { salt: '\\text{CaF}_2', Ksp: '4.0 \\times 10^{-11}', kVal: 4.0e-11, ion: '\\text{NaF}', c: 0.1, pow: 2, sExp: -9, num: true },
      { salt: '\\text{PbI}_2', Ksp: '8.0 \\times 10^{-9}', kVal: 8.0e-9, ion: '\\text{KI}', c: 0.2, pow: 2, sExp: -7, num: false },
      { salt: '\\text{Ag}_2\\text{CrO}_4', Ksp: '2.4 \\times 10^{-12}', kVal: 2.4e-12, ion: '\\text{AgNO}_3', c: 0.1, pow: 2, sExp: -10, num: false },
      { salt: '\\text{Mg(OH)}_2', Ksp: '1.8 \\times 10^{-11}', kVal: 1.8e-11, ion: '\\text{NaOH}', c: 0.01, pow: 2, sExp: -7, num: false },
      { salt: '\\text{SrSO}_4', Ksp: '3.2 \\times 10^{-7}', kVal: 3.2e-7, ion: '\\text{Na}_2\\text{SO}_4', c: 0.04, pow: 1, sExp: -6, num: false }
    ];
    ciCases.forEach((c, i) => {
      const tag = nextTag();
      const s = c.kVal / Math.pow(c.c, c.pow);
      const sCoeff = s / Math.pow(10, c.sExp);
      if (c.num) {
        const q = `The $K_{sp}$ of $${c.salt}$ is $${c.Ksp}$. If its molar solubility in $${c.c}\\text{ M}$ $${c.ion}$ solution is $x \\times 10^{${c.sExp}}\\text{ mol L}^{-1}$, find the value of $x$.`;
        const sol = `Neglecting common ion from the sparingly soluble salt, $K_{sp} = s \\cdot (${c.c})^{${c.pow}} \\implies s = \\frac{${c.Ksp}}{(${c.c})^{${c.pow}}} = ${fmt(sCoeff, 2)} \\times 10^{${c.sExp}}\\text{ mol L}^{-1} \\implies x = ${fmt(sCoeff, 2)}$.`;
        out.push(buildNum({ id: `${cid}-g9-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: sCoeff, solution: sol }));
      } else {
        const q = `The molar solubility of $${c.salt}$ ($K_{sp} = ${c.Ksp}$) in a $${c.c}\\text{ M}$ aqueous solution of $${c.ion}$ is:`;
        const sol = `$s = \\frac{K_{sp}}{(${c.c})^{${c.pow}}} = \\frac{${c.Ksp}}{${fmt(Math.pow(c.c, c.pow), 4)}} = ${fmt(sCoeff, 2)} \\times 10^{${c.sExp}}\\text{ mol L}^{-1}$.`;
        out.push(buildMcq({
          id: `${cid}-g9-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q,
          correct: `$${fmt(sCoeff, 2)} \\times 10^{${c.sExp}}\\text{ M}$`,
          distractors: [`$${fmt(sCoeff, 2)} \\times 10^{${c.sExp - 1}}\\text{ M}$`, `$${fmt(sCoeff * 2, 2)} \\times 10^{${c.sExp}}\\text{ M}$`, `$${fmt(sCoeff, 2)} \\times 10^{${c.sExp + 1}}\\text{ M}$`],
          solution: sol
        }));
      }
    });

    // --- Generator 10: Conjugate Ka*Kb = Kw & Hydrolysis Constant Kh (8 cases, MCQs) ---
    const khCases = [
      { ask: 'Kb', sp: '\\text{CH}_3\\text{COOH}', conj: '\\text{CH}_3\\text{COO}^-', Ka: '2.0 \\times 10^{-5}', val: '5.0 \\times 10^{-10}', d: ['2.0 \\times 10^{-9}', '5.0 \\times 10^{-9}', '2.0 \\times 10^{-19}'] },
      { ask: 'Kb', sp: '\\text{HCN}', conj: '\\text{CN}^-', Ka: '5.0 \\times 10^{-10}', val: '2.0 \\times 10^{-5}', d: ['5.0 \\times 10^{-4}', '2.0 \\times 10^{-4}', '5.0 \\times 10^{-24}'] },
      { ask: 'Kb', sp: '\\text{HF}', conj: '\\text{F}^-', Ka: '4.0 \\times 10^{-4}', val: '2.5 \\times 10^{-11}', d: ['4.0 \\times 10^{-10}', '2.5 \\times 10^{-10}', '4.0 \\times 10^{-18}'] },
      { ask: 'Ka', sp: '\\text{NH}_3', conj: '\\text{NH}_4^+', Kb: '2.0 \\times 10^{-5}', val: '5.0 \\times 10^{-10}', d: ['2.0 \\times 10^{-9}', '5.0 \\times 10^{-9}', '1.0 \\times 10^{-9}'] },
      { ask: 'Kh', salt: '\\text{NaA}', Ka: '1.0 \\times 10^{-5}', val: '1.0 \\times 10^{-9}', d: ['1.0 \\times 10^{-5}', '1.0 \\times 10^{-19}', '1.0 \\times 10^{-7}'] },
      { ask: 'Kh_wawb', Ka: '2.0 \\times 10^{-5}', Kb: '5.0 \\times 10^{-5}', val: '1.0 \\times 10^{-5}', d: ['1.0 \\times 10^{-9}', '1.0 \\times 10^{-4}', '2.5 \\times 10^{-14}'] },
      { ask: 'h', salt: '0.1\\text{ M NaA}', Ka: '1.0 \\times 10^{-5}', val: '10^{-4}', d: ['10^{-5}', '10^{-3}', '10^{-8}'] },
      { ask: 'h', salt: '0.01\\text{ M NH}_4\\text{Cl}', Kb: '1.0 \\times 10^{-6}', val: '10^{-3}', d: ['10^{-4}', '10^{-6}', '10^{-2}'] }
    ];
    khCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.ask === 'Kb') {
        const q = `At $25^\\circ\\text{C}$, the dissociation constant $K_a$ of $${c.sp}$ is $${c.Ka}$. The base dissociation constant $K_b$ of its conjugate base $${c.conj}$ is:`;
        const sol = `$K_b = \\frac{K_w}{K_a} = \\frac{10^{-14}}{${c.Ka}} = ${c.val}$.`;
        out.push(buildMcq({ id: `${cid}-g10-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${c.val}$`, distractors: c.d.map(x => `$${x}$`), solution: sol }));
      } else if (c.ask === 'Ka') {
        const q = `If $K_b$ of $${c.sp}$ at $25^\\circ\\text{C}$ is $${c.Kb}$, the acid dissociation constant $K_a$ of $${c.conj}$ is:`;
        const sol = `$K_a = \\frac{K_w}{K_b} = \\frac{10^{-14}}{${c.Kb}} = ${c.val}$.`;
        out.push(buildMcq({ id: `${cid}-g10-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${c.val}$`, distractors: c.d.map(x => `$${x}$`), solution: sol }));
      } else if (c.ask === 'Kh') {
        const q = `For a salt $${c.salt}$ of a weak acid ($K_a = ${c.Ka}$) and a strong base at $25^\\circ\\text{C}$, the hydrolysis constant $K_h$ is:`;
        const sol = `$K_h = \\frac{K_w}{K_a} = \\frac{10^{-14}}{${c.Ka}} = ${c.val}$.`;
        out.push(buildMcq({ id: `${cid}-g10-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${c.val}$`, distractors: c.d.map(x => `$${x}$`), solution: sol }));
      } else if (c.ask === 'Kh_wawb') {
        const q = `For a salt of a weak acid ($K_a = ${c.Ka}$) and a weak base ($K_b = ${c.Kb}$) at $25^\\circ\\text{C}$, the hydrolysis constant $K_h$ is:`;
        const sol = `$K_h = \\frac{K_w}{K_a K_b} = \\frac{10^{-14}}{(${c.Ka})(${c.Kb})} = ${c.val}$.`;
        out.push(buildMcq({ id: `${cid}-g10-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, correct: `$${c.val}$`, distractors: c.d.map(x => `$${x}$`), solution: sol }));
      } else {
        const kStr = c.Ka ? `K_a = ${c.Ka}` : `K_b = ${c.Kb}`;
        const q = `Calculate the degree of hydrolysis ($h$) of a $${c.salt}$ solution at $25^\\circ\\text{C}$ given $${kStr}$:`;
        const sol = `$K_h = \\frac{K_w}{K} \\implies h = \\sqrt{\\frac{K_h}{c}} = ${c.val}$.`;
        out.push(buildMcq({ id: `${cid}-g10-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, correct: `$${c.val}$`, distractors: c.d.map(x => `$${x}$`), solution: sol }));
      }
    });

    return out;
  },

  // =========================================================================
  // 5. SOLUTIONS & COLLIGATIVE PROPERTIES (chem-solutions)
  // =========================================================================
  'chem-solutions': () => {
    const out = [];
    const cid = 'chem-solutions';
    let idx = 0;
    const nextTag = () => shiftForIndex(idx++);

    // --- 18 Hand-crafted 2026/2025 Conceptual / NCERT / Statement / Trap MCQs ---
    pushHandcrafted(out, cid, [
      {
        diff: 'Easy',
        q: 'According to Henry\'s law ($p = K_H x$), at a given temperature and partial pressure, a gas with a HIGHER value of Henry\'s law constant ($K_H$) has:',
        a: 'lower solubility in the liquid.',
        d: [
          'higher solubility in the liquid.',
          'higher critical temperature.',
          'stronger chemical reaction with the solvent.'
        ],
        s: 'Since $x = p / K_H$, solubility ($x$) is inversely proportional to $K_H$. Furthermore, $K_H$ increases with temperature, explaining why aquatic species are more comfortable in cold water.'
      },
      {
        diff: 'Easy',
        q: 'To prevent the painful condition known as "bends" (decompression sickness), scuba divers\' breathing tanks are filled with air diluted with:',
        a: 'Helium ($\\text{He}$, about $11.7\\%$)',
        d: ['Argon ($\\text{Ar}$)', 'Carbon dioxide ($\\text{CO}_2$)', 'Hydrogen ($\\text{H}_2$)'],
        s: 'Helium has a very high $K_H$ (extremely low solubility in blood even under high underwater pressure), preventing $\\text{N}_2$ bubble formation during ascent.'
      },
      {
        diff: 'Easy',
        q: 'Which of the following liquid pairs forms a nearly IDEAL solution ($\\Delta H_{\\text{mix}} = 0$, $\\Delta V_{\\text{mix}} = 0$)?',
        a: 'Benzene and toluene',
        d: ['Ethanol and acetone', 'Chloroform and acetone', 'Nitric acid and water'],
        s: 'Benzene and toluene have nearly identical intermolecular forces (A–A, B–B $\\approx$ A–B), obeying Raoult\'s law across all compositions.'
      },
      {
        diff: 'Moderate',
        q: 'Which of the following mixtures exhibits POSITIVE deviation from Raoult\'s law and forms a MINIMUM-boiling azeotrope?',
        a: 'Ethanol and acetone (or ethanol and water)',
        d: [
          'Chloroform and acetone',
          'Nitric acid ($68\\%$) and water',
          'Phenol and aniline'
        ],
        s: 'Adding acetone breaks intermolecular H-bonds between ethanol molecules, making A–B interactions weaker than A–A. Thus vapour pressure is higher than predicted ($\\Delta H_{\\text{mix}} > 0$, $\\Delta V_{\\text{mix}} > 0$) and a minimum-boiling azeotrope forms.'
      },
      {
        diff: 'Moderate',
        q: 'A mixture of chloroform ($\\text{CHCl}_3$) and acetone ($\\text{CH}_3\\text{COCH}_3$) shows NEGATIVE deviation from Raoult\'s law because:',
        a: 'new intermolecular hydrogen bonds form between the $\\text{C-H}$ of $\\text{CHCl}_3$ and the carbonyl oxygen of acetone.',
        d: [
          'chloroform breaks pre-existing hydrogen bonds in pure acetone.',
          'both liquids are completely immiscible.',
          '$\\Delta H_{\\text{mix}} > 0$ and $\\Delta V_{\\text{mix}} > 0$.'
        ],
        s: 'The three electron-withdrawing Cl atoms polarize the $\\text{C-H}$ bond in $\\text{CHCl}_3$, enabling H-bonding with acetone\'s $\\text{C=O}$ oxygen. Stronger A–B attraction reduces escaping tendency ($\\Delta H_{\\text{mix}} < 0$, $\\Delta V_{\\text{mix}} < 0$).'
      },
      {
        diff: 'Moderate',
        q: 'Statement I: An azeotropic mixture boils at a constant temperature with identical composition in liquid and vapour phases.\nStatement II: Components of an azeotrope can be easily separated into pure liquids by simple fractional distillation.',
        a: 'Statement I is true, but Statement II is false.',
        d: [
          'Both Statement I and Statement II are true.',
          'Statement I is false, but Statement II is true.',
          'Both Statement I and Statement II are false.'
        ],
        s: 'Because liquid and vapour compositions are identical ($x_i = y_i$) at the azeotropic point, fractional distillation cannot separate the components further.'
      },
      {
        diff: 'Easy',
        q: 'Which of the following is NOT a colligative property?',
        a: 'Vapour pressure of a solution',
        d: [
          'Relative lowering of vapour pressure',
          'Depression in freezing point',
          'Osmotic pressure'
        ],
        s: 'Vapour pressure depends on the nature of the pure solvent ($P^\\circ$); only the RELATIVE lowering of vapour pressure ($\\Delta P / P^\\circ = i\\chi_2$) is a colligative property.'
      },
      {
        diff: 'Easy',
        q: 'Why is the osmotic pressure method preferred over boiling point elevation or freezing point depression for determining the molar mass of proteins and polymers?',
        a: 'Osmotic pressure is measured at room temperature (preventing thermal denaturation) and gives accurately measurable values even for very dilute solutions.',
        d: [
          'Polymers do not alter the freezing point of any solvent.',
          'Osmotic pressure is independent of temperature.',
          'Proteins completely dissociate into ions in aqueous solution.'
        ],
        s: 'For high molar mass biomolecules, molarity is tiny so $\\Delta T_b$ and $\\Delta T_f$ are too small to measure reliably, and heating denatures proteins. Osmotic pressure $\\pi = CRT$ stays measurable at room temperature.'
      },
      {
        diff: 'Easy',
        q: 'Desalination of seawater by reverse osmosis (RO) requires applying a pressure on the seawater side that is:',
        a: 'greater than the osmotic pressure ($P > \\pi$) of seawater.',
        d: [
          'less than the osmotic pressure ($P < \\pi$).',
          'equal to the vapour pressure of pure water.',
          'applied on the pure water side.'
        ],
        s: 'When external pressure $P > \\pi$ is applied on the concentrated solution side, solvent (pure water) flows out through the semipermeable membrane (e.g., cellulose acetate) to the pure water side.'
      },
      {
        diff: 'Easy',
        q: 'Human red blood cells (isotonic with $0.9\\%\\text{ w/v NaCl}$ saline) when placed in a $2.0\\%\\text{ w/v NaCl}$ (hypertonic) solution will:',
        a: 'shrink (undergo plasmolysis/crenation) due to exosmosis of water.',
        d: [
          'swell and burst due to endosmosis of water.',
          'remain completely unchanged in volume.',
          'dissolve to form an ideal solution.'
        ],
        s: 'Water flows out of the cells from lower solute concentration ($0.9\\%$) to higher solute concentration ($2.0\\%$), causing the cells to shrink.'
      },
      {
        diff: 'Moderate',
        q: 'When benzoic acid ($\\text{C}_6\\text{H}_5\\text{COOH}$, $M = 122\\text{ g mol}^{-1}$) is dissolved in benzene, its molar mass determined by freezing point depression is close to $244\\text{ g mol}^{-1}$ because:',
        a: 'it undergoes dimerization via hydrogen bonding in benzene, giving van\'t Hoff factor $i \\approx 0.5$.',
        d: [
          'it undergoes complete ionization into benzoate and $\\text{H}^+$ ions ($i = 2$).',
          'benzene reacts chemically with benzoic acid.',
          'benzoic acid forms a trimer in benzene ($i = 0.33$).'
        ],
        s: 'In non-polar benzene, two benzoic acid molecules associate into a H-bonded cyclic dimer ($n = 2$), halving the particle count ($i \\approx 0.5$) and doubling observed molar mass ($M_{\\text{obs}} = M / i \\approx 244$).'
      },
      {
        diff: 'Moderate',
        q: 'Assuming $100\\%$ dissociation of electrolytes, which of the following $0.1\\text{ M}$ aqueous solutions has the LOWEST freezing point?',
        a: '$0.1\\text{ M Al}_2(\\text{SO}_4)_3$',
        d: ['$0.1\\text{ M BaCl}_2$', '$0.1\\text{ M NaCl}$', '$0.1\\text{ M glucose}$'],
        s: 'Freezing point depression $\\Delta T_f = i K_f m$ is largest for the highest $i$: $\\text{Al}_2(\\text{SO}_4)_3$ ($i=5$) $> \\text{BaCl}_2$ ($i=3$) $> \\text{NaCl}$ ($i=2$) $> \\text{glucose}$ ($i=1$). Largest $\\Delta T_f$ means LOWEST freezing point.'
      },
      {
        diff: 'Moderate',
        q: 'Statement I: When a dilute aqueous solution of NaCl freezes, pure ice separates out first.\nStatement II: Adding a non-volatile solute lowers the vapour pressure of the liquid solvent without changing the vapour pressure of the pure solid solvent.',
        a: 'Both Statement I and Statement II are true, and Statement II explains why freezing point decreases.',
        d: [
          'Statement I is true, but Statement II is false.',
          'Statement I is false, but Statement II is true.',
          'Both Statement I and Statement II are false.'
        ],
        s: 'Pure solvent solidifies first; because the solution\'s vapour pressure curve lies below pure liquid solvent, it intersects the solid solvent curve at a lower temperature ($T_f < T_f^\\circ$).'
      },
      {
        diff: 'Easy',
        q: 'The molal freezing point depression constant ($K_f$) of a solvent depends ONLY on:',
        a: 'the nature of the solvent ($K_f = \\frac{R M_1 (T_f^\\circ)^2}{1000\\,\\Delta_{\\text{fus}}H}$).',
        d: [
          'the nature and molar mass of the solute.',
          'the molality of the solution.',
          'the van\'t Hoff factor of the solute.'
        ],
        s: '$K_f$ (and $K_b$) are characteristic constants solely of the solvent, independent of the solute.'
      },
      {
        diff: 'Easy',
        q: 'For an ideal binary liquid mixture of volatile components $A$ and $B$ with $P_A^\\circ > P_B^\\circ$, the mole fraction of the more volatile component $A$ in the vapour phase ($y_A$) and liquid phase ($x_A$) always satisfies (for $0 < x_A < 1$):',
        a: '$y_A > x_A$',
        d: ['$y_A < x_A$', '$y_A = x_A$', '$y_A + x_A = 1$'],
        s: 'By Konowaloff\'s rule, the vapour phase is always richer in the more volatile component: since $P_A^\\circ > P_{\\text{total}}$, $y_A = x_A \\frac{P_A^\\circ}{P_{\\text{total}}} > x_A$.'
      },
      {
        diff: 'Moderate',
        q: 'Dissolution of most gases in liquid solvents is accompanied by:',
        a: '$\\Delta H < 0$ and $\\Delta S < 0$, so solubility decreases on increasing temperature.',
        d: [
          '$\\Delta H > 0$ and $\\Delta S > 0$, so solubility increases on increasing temperature.',
          '$\\Delta H < 0$ and $\\Delta S > 0$, so solubility is independent of temperature.',
          '$\\Delta H = 0$ and $\\Delta S < 0$.'
        ],
        s: 'Gas molecules lose translational freedom on dissolving ($\\Delta S < 0$) and release condensation-like heat ($\\Delta H < 0$). By Le Chatelier\'s principle, heating shifts dissolution backward (lower solubility).'
      },
      {
        diff: 'Easy',
        q: 'For any ideal solution formed by mixing two miscible liquids $A$ and $B$, which thermodynamic relations are ALWAYS valid?',
        a: '$\\Delta H_{\\text{mix}} = 0,\\; \\Delta V_{\\text{mix}} = 0,\\; \\Delta S_{\\text{mix}} > 0,\\; \\Delta G_{\\text{mix}} < 0$',
        d: [
          '$\\Delta H_{\\text{mix}} = 0,\\; \\Delta V_{\\text{mix}} = 0,\\; \\Delta S_{\\text{mix}} = 0,\\; \\Delta G_{\\text{mix}} = 0$',
          '$\\Delta H_{\\text{mix}} < 0,\\; \\Delta V_{\\text{mix}} = 0,\\; \\Delta S_{\\text{mix}} > 0,\\; \\Delta G_{\\text{mix}} < 0$',
          '$\\Delta H_{\\text{mix}} = 0,\\; \\Delta V_{\\text{mix}} > 0,\\; \\Delta S_{\\text{mix}} < 0,\\; \\Delta G_{\\text{mix}} < 0$'
        ],
        s: 'Mixing is always spontaneous and increases disorder ($\\Delta S_{\\text{mix}} = -R\\sum n_i\\ln x_i > 0$, $\\Delta G_{\\text{mix}} < 0$), even when $\\Delta H_{\\text{mix}} = 0$ and $\\Delta V_{\\text{mix}} = 0$.'
      },
      {
        diff: 'Easy',
        q: 'The units of ebullioscopic constant $K_b$ (or cryoscopic constant $K_f$) are:',
        a: '$\\text{K kg mol}^{-1}$',
        d: ['$\\text{K mol kg}^{-1}$', '$\\text{K L mol}^{-1}$', '$\\text{mol kg}^{-1}\\text{ K}^{-1}$'],
        s: 'From $\\Delta T_b = K_b \\cdot m$, $K_b = \\frac{\\Delta T_b}{m}$ has units $\\frac{\\text{K}}{\\text{mol kg}^{-1}} = \\text{K kg mol}^{-1}$.'
      }
    ]);

    // --- Generator 1: Henry's Law (p = KH x) (9 cases, 2 num) ---
    const henCases = [
      { gas: '\\text{N}_2', KH: 50000, p: 1, num: false },
      { gas: '\\text{O}_2', KH: 25000, p: 0.5, num: false },
      { gas: '\\text{CO}_2', KH: 2000, p: 4, num: false },
      { gas: '\\text{CH}_4', KH: 40000, p: 2, num: false },
      { gas: '\\text{CO}_2', KH: 1000, p: 2.5, num: false },
      { gas: '\\text{N}_2', KH: 55500, p: 1, askMmol: true, num: true },   // x = 1/55500, n = x*55.5 mol = 1e-3 mol = 1 mmol!
      { gas: '\\text{O}_2', KH: 27750, p: 1.5, askMmol: true, num: true }, // x = 1.5/27750, n = 3 mmol!
      { gas: '\\text{CO}_2', KH: 1110, p: 2, askMmol: true, num: false },  // n = 100 mmol!
      { gas: '\\text{Ar}', KH: 37000, p: 2, askMmol: true, num: false }    // n = 3 mmol!
    ];
    henCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.askMmol) {
        const mmol = (c.p / c.KH) * 55.5 * 1000;
        const q = c.num
          ? `The Henry\'s law constant for $${c.gas}$ in water is $K_H = ${c.KH}\\text{ bar}$. How many millimoles of $${c.gas}$ dissolve in $1\\text{ L}$ of water ($55.5\\text{ mol}$) when partial pressure of $${c.gas}$ is $${c.p}\\text{ bar}$?`
          : `If $K_H$ for $${c.gas}$ in water is $${c.KH}\\text{ bar}$, the number of millimoles of $${c.gas}$ dissolved in $1\\text{ L}$ ($55.5\\text{ mol}$) of water at $p = ${c.p}\\text{ bar}$ is:`;
        const sol = `$x = \\frac{p}{K_H} = \\frac{${c.p}}{${c.KH}}$. Since $n_{\\text{gas}} \\ll 55.5$, $n_{\\text{gas}} \\approx x \\times 55.5\\text{ mol} = ${fmt(mmol, 2)}\\text{ mmol}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g1-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: mmol, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g1-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, ...numericOptions(mmol, 'mmol', [0.5, 2, 1.5, 0.25]), solution: sol }));
      } else {
        const x = c.p / c.KH;
        const exp = Math.floor(Math.log10(x));
        const coeff = x / Math.pow(10, exp);
        const q = `At $298\\text{ K}$, $K_H$ for $${c.gas}$ in water is $${c.KH}\\text{ bar}$. The mole fraction of $${c.gas}$ in water at a partial pressure of $${c.p}\\text{ bar}$ is:`;
        const sol = `By Henry\'s law, $x = \\frac{p}{K_H} = \\frac{${c.p}}{${c.KH}} = ${fmt(coeff, 2)} \\times 10^{${exp}}$.`;
        out.push(buildMcq({
          id: `${cid}-g1-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q,
          correct: `$${fmt(coeff, 2)} \\times 10^{${exp}}$`,
          distractors: [`$${fmt(coeff * 2, 2)} \\times 10^{${exp}}$`, `$${fmt(coeff, 2)} \\times 10^{${exp - 1}}$`, `$${fmt(coeff, 2)} \\times 10^{${exp + 1}}$`],
          solution: sol
        }));
      }
    });

    // --- Generator 2: Raoult's Law Total Vapour Pressure (9 cases, 3 num) ---
    const raoultCases = [
      { PA: 200, PB: 400, xA: 0.4, num: false },
      { PA: 150, PB: 350, xA: 0.5, num: true },
      { PA: 500, PB: 200, xA: 0.6, num: false },
      { PA: 600, PB: 300, xA: 0.25, num: true },
      { PA: 120, PB: 280, xA: 0.75, num: false },
      { PA: 450, PB: 250, xA: 0.2, num: false },
      { PA: 320, PB: 120, xA: 0.5, num: false },
      { kind: 'lin', a: 120, b: 180, ask: 'PA', num: true },   // P = 120 + 180 xA -> PB°=120, PA°=300
      { kind: 'lin', a: 250, b: -100, ask: 'PA', num: false }  // P = 250 - 100 xA -> PB°=250, PA°=150
    ];
    raoultCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.kind === 'lin') {
        const PA = c.a + c.b;
        const sign = c.b >= 0 ? `+ ${c.b}` : `- ${-c.b}`;
        const q = c.num
          ? `The total vapour pressure of an ideal binary liquid solution of $A$ and $B$ is given by $P_{\\text{total}} = (${c.a} ${sign}\\,x_A)\\text{ mmHg}$. Find the vapour pressure $P_A^\\circ$ (in $\\text{mmHg}$) of pure liquid $A$.`
          : `For an ideal binary solution of $A$ and $B$, $P_{\\text{total}} = (${c.a} ${sign}\\,x_A)\\text{ mmHg}$. The vapour pressure of pure $A$ ($P_A^\\circ$) is:`;
        const sol = `Setting $x_A = 1$ gives pure $A$: $P_A^\\circ = ${c.a} + (${c.b}) = ${PA}\\text{ mmHg}$ (and $x_A = 0$ gives $P_B^\\circ = ${c.a}\\text{ mmHg}$).`;
        if (c.num) out.push(buildNum({ id: `${cid}-g2-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: PA, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g2-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(PA, 'mmHg', [0.5, 2, 1.5, 0.75]), solution: sol }));
      } else {
        const Ptot = c.PA * c.xA + c.PB * (1 - c.xA);
        const q = c.num
          ? `At a fixed temperature, pure liquids $A$ and $B$ have vapour pressures $P_A^\\circ = ${c.PA}\\text{ mmHg}$ and $P_B^\\circ = ${c.PB}\\text{ mmHg}$. Calculate the total vapour pressure (in $\\text{mmHg}$) of an ideal solution with $x_A = ${c.xA}$.`
          : `For an ideal mixture of $A$ ($P_A^\\circ = ${c.PA}\\text{ mmHg}$) and $B$ ($P_B^\\circ = ${c.PB}\\text{ mmHg}$) containing mole fraction $x_A = ${c.xA}$, the total vapour pressure is:`;
        const sol = `$P_{\\text{total}} = P_A^\\circ x_A + P_B^\\circ(1 - x_A) = ${c.PA}(${c.xA}) + ${c.PB}(${fmt(1 - c.xA, 2)}) = ${fmt(Ptot)}\\text{ mmHg}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g2-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: Ptot, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g2-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(Ptot, 'mmHg', [0.8, 1.2, 0.5, 1.5]), solution: sol }));
      }
    });

    // --- Generator 3: Vapour Phase Mole Fraction yA (9 cases, 2 num) ---
    const yACases = [
      { PA: 300, PB: 100, xA: 0.5, num: false },  // Ptot=200 -> yA=150/200=0.75
      { PA: 400, PB: 200, xA: 0.5, num: false },  // Ptot=300 -> yA=200/300 -> wait 0.67; pick exact!
      { PA: 600, PB: 200, xA: 0.5, num: true },   // Ptot=400 -> yA=300/400=0.75
      { PA: 400, PB: 100, xA: 0.2, num: false },  // Ptot=160 -> yA=80/160=0.50
      { PA: 500, PB: 200, xA: 0.4, num: false },  // Ptot=320 -> yA=200/320=0.625
      { PA: 300, PB: 600, xA: 0.5, num: false },  // Ptot=450 -> wait 150/450; let's pick exact 0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8!
      { PA: 200, PB: 600, xA: 0.5, num: true },   // Ptot=400 -> yA=100/400=0.25
      { PA: 450, PB: 150, xA: 0.25, num: false }, // Ptot=225 -> yA=112.5/225=0.5
      { PA: 800, PB: 200, xA: 0.5, num: false }   // Ptot=500 -> yA=400/500=0.8
    ];
    yACases[1] = { PA: 400, PB: 100, xA: 0.5, num: false }; // Ptot=250 -> yA=200/250=0.8
    yACases[5] = { PA: 100, PB: 400, xA: 0.5, num: false }; // Ptot=250 -> yA=50/250=0.2
    yACases.forEach((c, i) => {
      const tag = nextTag();
      const pA = c.PA * c.xA;
      const Ptot = pA + c.PB * (1 - c.xA);
      const yA = pA / Ptot;
      const q = c.num
        ? `An ideal solution of $A$ ($P_A^\\circ = ${c.PA}\\text{ mmHg}$) and $B$ ($P_B^\\circ = ${c.PB}\\text{ mmHg}$) has liquid mole fraction $x_A = ${c.xA}$. Calculate the mole fraction of $A$ in the vapour phase ($y_A$).`
        : `For an ideal liquid mixture with $P_A^\\circ = ${c.PA}\\text{ mmHg}$, $P_B^\\circ = ${c.PB}\\text{ mmHg}$, and $x_A = ${c.xA}$, the mole fraction of $A$ in the vapour phase ($y_A$) is:`;
      const sol = `$p_A = P_A^\\circ x_A = ${fmt(pA)}$, $P_{\\text{total}} = ${fmt(Ptot)}\\text{ mmHg}$. By Dalton\'s law, $y_A = \\frac{p_A}{P_{\\text{total}}} = \\frac{${fmt(pA)}}{${fmt(Ptot)}} = ${fmt(yA, 3)}$.`;
      if (c.num) out.push(buildNum({ id: `${cid}-g3-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: yA, solution: sol }));
      else {
        const opts = [fmt(1 - yA, 3), fmt(c.xA, 3), fmt(yA / 2, 3), fmt(Math.min(0.95, yA + 0.15), 3), fmt(Math.max(0.05, yA - 0.15), 3), fmt(Math.min(0.9, yA + 0.3), 3)].map(v => `$${v}$`);
        out.push(buildMcq({ id: `${cid}-g3-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, correct: `$${fmt(yA, 3)}$`, distractors: opts, solution: sol }));
      }
    });

    // --- Generator 4: Relative Lowering of Vapour Pressure (ΔP/P° = x2) (9 cases, 2 num) ---
    const rlvpCases = [
      { P0: 200, n2: 0.5, n1: 9.5, ask: 'Ps', num: false },
      { P0: 400, n2: 1, n1: 9, ask: 'Ps', num: true },
      { P0: 500, n2: 2, n1: 18, ask: 'dP', num: false },
      { P0: 300, n2: 0.5, n1: 4.5, ask: 'Ps', num: false },
      { P0: 250, n2: 1, n1: 4, ask: 'dP', num: true },
      { P0: 600, n2: 1.5, n1: 8.5, ask: 'Ps', num: false },
      { ask: 'M2', P0: 200, Ps: 196, w2: 12, n1: 10, M2: 60, num: false }, // dP/P0 = 0.02 = n2/10 (dilute approx) -> use exact dP/Ps = n2/n1!
      { ask: 'M2', P0: 100, Ps: 96, w2: 36, n1: 5, M2: 180, num: false }, // dP/P0 = 4/100 = 0.04; wait exact: (P0-Ps)/Ps = n2/n1
      { ask: 'M2', P0: 400, Ps: 392, w2: 18, n1: 5, M2: 180, num: false }
    ];
    rlvpCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.ask === 'M2') {
        // Exact Raoult formula: (P0 - Ps)/Ps = n2 / n1 -> n2 = n1*(P0-Ps)/Ps, wait let's pick exact (P0-Ps)/Ps so M2 is exact integer!
        const n2exact = (c.n1 * (c.P0 - c.Ps)) / c.Ps;
        const M2exact = c.w2 / n2exact;
        const q = `Dissolving $${c.w2}\\text{ g}$ of a non-volatile non-electrolyte in $${c.n1}\\text{ mol}$ of solvent lowers its vapour pressure from $${c.P0}\\text{ mmHg}$ to $${c.Ps}\\text{ mmHg}$. Using $\\frac{P^\\circ - P_s}{P_s} = \\frac{n_2}{n_1}$, the molar mass of the solute is:`;
        const sol = `$\\frac{${c.P0} - ${c.Ps}}{${c.Ps}} = \\frac{w_2 / M_2}{${c.n1}} \\implies n_2 = ${fmt(n2exact, 4)}\\text{ mol} \\implies M_2 = \\frac{${c.w2}}{${fmt(n2exact, 4)}} = ${fmt(M2exact, 1)}\\text{ g mol}^{-1}$.`;
        out.push(buildMcq({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, ...numericOptions(M2exact, 'g/mol', [0.5, 2, 1.5, 0.75], 1), solution: sol }));
      } else {
        const x2 = c.n2 / (c.n1 + c.n2);
        const dP = c.P0 * x2;
        const Ps = c.P0 - dP;
        const val = c.ask === 'Ps' ? Ps : dP;
        const askTxt = c.ask === 'Ps' ? 'vapour pressure of the solution' : 'lowering in vapour pressure ($\\Delta P$)';
        const q = c.num
          ? `$${c.n2}\\text{ mol}$ of a non-volatile non-electrolyte is dissolved in $${c.n1}\\text{ mol}$ of a solvent having vapour pressure $P^\\circ = ${c.P0}\\text{ mmHg}$. Calculate the ${askTxt} (in $\\text{mmHg}$).`
          : `When $${c.n2}\\text{ mol}$ of a non-volatile non-electrolyte is added to $${c.n1}\\text{ mol}$ of solvent ($P^\\circ = ${c.P0}\\text{ mmHg}$), the ${askTxt} is:`;
        const sol = `$\\chi_2 = \\frac{${c.n2}}{${c.n1 + c.n2}} = ${fmt(x2, 3)}$. $\\Delta P = P^\\circ \\chi_2 = ${fmt(dP)}\\text{ mmHg}$ and $P_s = P^\\circ - \\Delta P = ${fmt(Ps)}\\text{ mmHg}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: val, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(val, 'mmHg', [0.5, 1.2, 0.8, 1.5]), solution: sol }));
      }
    });

    // --- Generator 5: Boiling Point Elevation (ΔTb = i Kb m) (9 cases, 3 num) ---
    const tbCases = [
      { sol: 'urea ($M=60$)', M: 60, i: 1, w: 12, W: 200, Kb: 0.52, ask: 'dTb', num: false },
      { sol: 'glucose ($M=180$)', M: 180, i: 1, w: 36, W: 500, Kb: 0.52, ask: 'dTb', num: true },
      { sol: '$\\text{NaCl}$ ($M=58.5, i=2$)', M: 58.5, i: 2, w: 11.7, W: 400, Kb: 0.52, ask: 'dTb', num: false },
      { sol: '$\\text{BaCl}_2$ ($M=208, i=3$)', M: 208, i: 3, w: 20.8, W: 250, Kb: 0.52, ask: 'dTb', num: true },
      { sol: '$\\text{K}_2\\text{SO}_4$ ($M=174, i=3$)', M: 174, i: 3, w: 17.4, W: 500, Kb: 0.52, ask: 'dTb', num: false },
      { sol: 'sucrose ($M=342$)', M: 342, i: 1, w: 34.2, W: 200, Kb: 0.52, ask: 'Tb', num: false },
      { sol: 'a non-electrolyte', M: 120, i: 1, w: 6, W: 100, Kb: 2.5, solv: 'benzene', ask: 'M', num: true },
      { sol: 'a non-electrolyte', M: 150, i: 1, w: 15, W: 250, Kb: 0.52, solv: 'water', ask: 'M', num: false },
      { sol: 'a non-electrolyte', M: 80, i: 1, w: 8, W: 200, Kb: 2.5, solv: 'benzene', ask: 'M', num: false }
    ];
    tbCases.forEach((c, i) => {
      const tag = nextTag();
      const m = (c.w / c.M) / (c.W / 1000);
      const dTb = c.i * c.Kb * m;
      if (c.ask === 'M') {
        const q = c.num
          ? `Dissolving $${c.w}\\text{ g}$ of a non-volatile non-electrolyte in $${c.W}\\text{ g}$ of ${c.solv} ($K_b = ${c.Kb}\\text{ K kg mol}^{-1}$) elevates its boiling point by $${fmt(dTb, 3)}\\text{ K}$. Calculate the molar mass (in $\\text{g mol}^{-1}$) of the solute.`
          : `A solution of $${c.w}\\text{ g}$ of a non-electrolyte in $${c.W}\\text{ g}$ of ${c.solv} ($K_b = ${c.Kb}\\text{ K kg mol}^{-1}$) shows $\\Delta T_b = ${fmt(dTb, 3)}\\text{ K}$. The molar mass of the solute is:`;
        const sol = `$M_2 = \\frac{1000\\,K_b w_2}{\\Delta T_b W_1} = \\frac{1000(${c.Kb})(${c.w})}{(${fmt(dTb, 3)})(${c.W})} = ${c.M}\\text{ g mol}^{-1}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: c.M, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, ...numericOptions(c.M, 'g/mol', [0.5, 2, 1.5, 0.75]), solution: sol }));
      } else if (c.ask === 'Tb') {
        const Tb = 100 + dTb;
        const q = `The boiling point of an aqueous solution containing $${c.w}\\text{ g}$ of ${c.sol} in $${c.W}\\text{ g}$ of water ($K_b = 0.52\\text{ K kg mol}^{-1}$) is:`;
        const sol = `$m = \\frac{${c.w}/${c.M}}{${c.W / 1000}} = ${fmt(m)}\\text{ m}$. $\\Delta T_b = 0.52 \\times ${fmt(m)} = ${fmt(dTb, 2)}^\\circ\\text{C}$, so $T_b = 100 + ${fmt(dTb, 2)} = ${fmt(Tb, 2)}^\\circ\\text{C}$.`;
        out.push(buildMcq({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${fmt(Tb, 2)}^\\circ\\text{C}$`, distractors: [`$${fmt(100 + dTb * 2, 2)}^\\circ\\text{C}$`, `$${fmt(100 - dTb, 2)}^\\circ\\text{C}$`, `$${fmt(100 + dTb / 2, 2)}^\\circ\\text{C}$`], solution: sol }));
      } else {
        const q = c.num
          ? `Calculate the elevation in boiling point $\\Delta T_b$ (in $\\text{K}$) when $${c.w}\\text{ g}$ of ${c.sol} is dissolved in $${c.W}\\text{ g}$ of water ($K_b = ${c.Kb}\\text{ K kg mol}^{-1}$).`
          : `The elevation in boiling point when $${c.w}\\text{ g}$ of ${c.sol} is dissolved in $${c.W}\\text{ g}$ of water ($K_b = ${c.Kb}\\text{ K kg mol}^{-1}$) is:`;
        const sol = `$m = \\frac{${c.w}/${c.M}}{${c.W / 1000}} = ${fmt(m)}\\text{ m}$. $\\Delta T_b = i K_b m = ${c.i} \\times ${c.Kb} \\times ${fmt(m)} = ${fmt(dTb, 2)}\\text{ K}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: dTb, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(dTb, 'K', [0.5, 2, 1.5, 0.33]), solution: sol }));
      }
    });

    // --- Generator 6: Freezing Point Depression & Antifreeze Mass (9 cases, 3 num) ---
    const tfCases = [
      { kind: 'dTf', sol: 'urea ($M=60$)', M: 60, i: 1, w: 15, W: 500, Kf: 1.86, num: false },
      { kind: 'dTf', sol: 'ethylene glycol ($M=62$)', M: 62, i: 1, w: 62, W: 500, Kf: 1.86, num: true },
      { kind: 'dTf', sol: '$\\text{NaCl}$ ($M=58.5, i=2$)', M: 58.5, i: 2, w: 11.7, W: 400, Kf: 1.86, num: false },
      { kind: 'dTf', sol: '$\\text{CaCl}_2$ ($M=111, i=3$)', M: 111, i: 3, w: 11.1, W: 200, Kf: 1.86, num: false },
      { kind: 'Tf', sol: 'glucose ($M=180$)', M: 180, i: 1, w: 45, W: 250, Kf: 1.86, num: false },
      { kind: 'anti', sol: 'ethylene glycol ($M=62$)', M: 62, W: 1000, dTf: 3.72, Kf: 1.86, num: true },
      { kind: 'anti', sol: 'ethylene glycol ($M=62$)', M: 62, W: 500, dTf: 5.58, Kf: 1.86, num: false },
      { kind: 'anti', sol: 'glycerol ($M=92$)', M: 92, W: 500, dTf: 1.86, Kf: 1.86, num: true },
      { kind: 'dTf', sol: 'naphthalene ($M=128$)', M: 128, i: 1, w: 12.8, W: 200, Kf: 5.12, solv: 'benzene', num: false }
    ];
    tfCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.kind === 'anti') {
        const m = c.dTf / c.Kf;
        const w = m * (c.W / 1000) * c.M;
        const q = c.num
          ? `Calculate the mass (in $\\text{g}$) of ${c.sol} that must be added to $${c.W}\\text{ g}$ of water ($K_f = 1.86\\text{ K kg mol}^{-1}$) to lower its freezing point to $-${c.dTf}^\\circ\\text{C}$.`
          : `The mass of ${c.sol} required to lower the freezing point of $${c.W}\\text{ g}$ of water ($K_f = 1.86\\text{ K kg mol}^{-1}$) to $-${c.dTf}^\\circ\\text{C}$ is:`;
        const sol = `$m = \\frac{\\Delta T_f}{K_f} = \\frac{${c.dTf}}{1.86} = ${fmt(m)}\\text{ m}$. Mass $w = m \\times W(\\text{kg}) \\times M = ${fmt(m)} \\times ${c.W / 1000} \\times ${c.M} = ${fmt(w)}\\text{ g}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g6-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: w, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g6-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, ...numericOptions(w, 'g', [0.5, 2, 1.5, 0.75]), solution: sol }));
      } else {
        const m = (c.w / c.M) / (c.W / 1000);
        const dTf = c.i * c.Kf * m;
        const solvName = c.solv || 'water';
        if (c.kind === 'Tf') {
          const Tf = -dTf;
          const q = `The freezing point of a solution containing $${c.w}\\text{ g}$ of ${c.sol} in $${c.W}\\text{ g}$ of water ($K_f = 1.86\\text{ K kg mol}^{-1}$) is:`;
          const sol = `$m = ${fmt(m)}\\text{ m}$, $\\Delta T_f = 1.86 \\times ${fmt(m)} = ${fmt(dTf, 2)}^\\circ\\text{C} \\implies T_f = -${fmt(dTf, 2)}^\\circ\\text{C}$.`;
          out.push(buildMcq({ id: `${cid}-g6-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${fmt(Tf, 2)}^\\circ\\text{C}$`, distractors: [`$${fmt(-Tf, 2)}^\\circ\\text{C}$`, `$${fmt(Tf * 2, 2)}^\\circ\\text{C}$`, `$${fmt(Tf / 2, 2)}^\\circ\\text{C}$`], solution: sol }));
        } else {
          const q = c.num
            ? `Calculate the depression in freezing point $\\Delta T_f$ (in $\\text{K}$) for a solution of $${c.w}\\text{ g}$ of ${c.sol} in $${c.W}\\text{ g}$ of ${solvName} ($K_f = ${c.Kf}\\text{ K kg mol}^{-1}$).`
            : `The depression in freezing point ($\\Delta T_f$) when $${c.w}\\text{ g}$ of ${c.sol} is dissolved in $${c.W}\\text{ g}$ of ${solvName} ($K_f = ${c.Kf}\\text{ K kg mol}^{-1}$) is:`;
          const sol = `$m = \\frac{${c.w}/${c.M}}{${c.W / 1000}} = ${fmt(m)}\\text{ m}$. $\\Delta T_f = i K_f m = ${c.i} \\times ${c.Kf} \\times ${fmt(m)} = ${fmt(dTf, 2)}\\text{ K}$.`;
          if (c.num) out.push(buildNum({ id: `${cid}-g6-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: dTf, solution: sol }));
          else out.push(buildMcq({ id: `${cid}-g6-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(dTf, 'K', [0.5, 2, 1.5, 0.33]), solution: sol }));
        }
      }
    });

    // --- Generator 7: Osmotic Pressure (π = iCRT) & Polymer Molar Mass (9 cases, 2 num) ---
    // Use R = 0.082 L atm / K mol at 300 K -> RT = 24.6 L atm/mol
    const osmCases = [
      { kind: 'pi', sol: 'urea', i: 1, C: 0.1, T: 300, num: false },
      { kind: 'pi', sol: 'glucose', i: 1, C: 0.25, T: 300, num: true },
      { kind: 'pi', sol: '$\\text{NaCl}$ ($i=2$)', i: 2, C: 0.1, T: 300, num: false },
      { kind: 'pi', sol: '$\\text{BaCl}_2$ ($i=3$)', i: 3, C: 0.05, T: 300, num: false },
      { kind: 'pi', sol: '$\\text{K}_4[\\text{Fe(CN)}_6]$ ($i=5$)', i: 5, C: 0.02, T: 300, num: false },
      { kind: 'M', w: 10, V: 0.5, pi: 0.492, T: 300, num: true },   // M = 10*24.6/(0.492*0.5) = 1000
      { kind: 'M', w: 20, V: 1.0, pi: 0.246, T: 300, num: false },  // M = 2000
      { kind: 'M', w: 15, V: 0.5, pi: 0.123, T: 300, num: false },  // M = 6000
      { kind: 'M', w: 12.6, V: 0.2, pi: 2.583, T: 300, num: false } // M = 12.6*24.6/(2.583*0.2) = 600
    ];
    osmCases.forEach((c, i) => {
      const tag = nextTag();
      const RT = 0.082 * c.T;
      if (c.kind === 'pi') {
        const pi = c.i * c.C * RT;
        const q = c.num
          ? `Calculate the osmotic pressure (in $\\text{atm}$) of a $${c.C}\\text{ M}$ aqueous solution of ${c.sol} at $${c.T}\\text{ K}$. (Take $R = 0.082\\text{ L}\\cdot\\text{atm K}^{-1}\\text{mol}^{-1}$)`
          : `The osmotic pressure of a $${c.C}\\text{ M}$ aqueous solution of ${c.sol} at $${c.T}\\text{ K}$ ($R = 0.082\\text{ L}\\cdot\\text{atm K}^{-1}\\text{mol}^{-1}$) is:`;
        const sol = `$\\pi = i C R T = ${c.i} \\times ${c.C} \\times 0.082 \\times ${c.T} = ${fmt(pi, 2)}\\text{ atm}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g7-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: pi, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g7-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(pi, 'atm', [0.5, 2, 1.5, 0.25]), solution: sol }));
      } else {
        const M = (c.w * RT) / (c.pi * c.V);
        const q = c.num
          ? `A $${c.V}\\text{ L}$ solution containing $${c.w}\\text{ g}$ of a polymer exerts an osmotic pressure of $${c.pi}\\text{ atm}$ at $${c.T}\\text{ K}$. Taking $R = 0.082\\text{ L}\\cdot\\text{atm K}^{-1}\\text{mol}^{-1}$, calculate the molar mass (in $\\text{g mol}^{-1}$) of the polymer.`
          : `$${c.w}\\text{ g}$ of a non-electrolyte macromolecule in $${c.V}\\text{ L}$ of solution produces an osmotic pressure of $${c.pi}\\text{ atm}$ at $${c.T}\\text{ K}$ ($R = 0.082\\text{ L}\\cdot\\text{atm K}^{-1}\\text{mol}^{-1}$). Its molar mass is:`;
        const sol = `$M = \\frac{w R T}{\\pi V} = \\frac{${c.w} \\times 0.082 \\times ${c.T}}{${c.pi} \\times ${c.V}} = ${fmt(M)}\\text{ g mol}^{-1}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g7-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: M, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g7-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, ...numericOptions(M, 'g/mol', [0.5, 2, 1.5, 0.25]), solution: sol }));
      }
    });

    // --- Generator 8: Isotonic Solutions (i1 C1 = i2 C2) (8 cases, 2 num) ---
    const isoSolCases = [
      { w1: 5, M1: 342, s1: 'cane sugar ($M=342$)', i1: 1, w2: 1, i2: 1, num: false },     // M2 = 68.4
      { w1: 3, M1: 60, s1: 'urea ($M=60$)', i1: 1, w2: 9, i2: 1, num: true },               // M2 = 180
      { w1: 1.5, M1: 60, s1: 'urea ($M=60$)', i1: 1, w2: 5.25, i2: 1, num: false },         // M2 = 210
      { w1: 6, M1: 180, s1: 'glucose ($M=180$)', i1: 1, w2: 2, i2: 1, num: false },         // M2 = 60
      { w1: 4.5, M1: 180, s1: 'glucose ($M=180$)', i1: 1, w2: 3, i2: 1, num: true },        // M2 = 120
      { w1: 1.8, M1: 180, s1: 'glucose ($M=180$)', i1: 1, w2: 1.5, i2: 1, num: false },     // M2 = 150
      { w1: 3, M1: 60, s1: 'urea ($M=60$)', i1: 1, w2: 15, i2: 1, num: false },             // M2 = 300
      { w1: 5.85, M1: 58.5, s1: '$\\text{NaCl}$ ($M=58.5, i=2$)', i1: 2, w2: 12, i2: 1, num: false } // 2*(5.85/58.5) = 0.2 -> M2 = 12/0.2 = 60
    ];
    isoSolCases.forEach((c, i) => {
      const tag = nextTag();
      const M2 = (c.i2 * c.w2 * c.M1) / (c.i1 * c.w1);
      const q = c.num
        ? `A $${c.w2}\\%\\text{ (w/v)}$ aqueous solution of an unknown non-electrolyte is isotonic with a $${c.w1}\\%\\text{ (w/v)}$ solution of ${c.s1} at the same temperature. Calculate the molar mass (in $\\text{g mol}^{-1}$) of the unknown solute.`
        : `At the same temperature, a $${c.w2}\\%\\text{ (w/v)}$ solution of a non-electrolyte $X$ is isotonic with a $${c.w1}\\%\\text{ (w/v)}$ solution of ${c.s1}. The molar mass of $X$ is:`;
      const sol = `For isotonic solutions, $i_1 \\frac{w_1}{M_1} = i_2 \\frac{w_2}{M_2} \\implies M_2 = \\frac{${c.i2} \\times ${c.w2} \\times ${c.M1}}{${c.i1} \\times ${c.w1}} = ${fmt(M2, 1)}\\text{ g mol}^{-1}$.`;
      if (c.num) out.push(buildNum({ id: `${cid}-g8-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: M2, solution: sol }));
      else out.push(buildMcq({ id: `${cid}-g8-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(M2, 'g/mol', [0.5, 2, 1.5, 0.75], 1), solution: sol }));
    });

    // --- Generator 9: van't Hoff Factor for Dissociation (i = 1 + (n-1)α) (9 cases, 2 num) ---
    const vhDissCases = [
      { salt: '\\text{K}_4[\\text{Fe(CN)}_6]', n: 5, a: 0.5, ask: 'i', num: false },
      { salt: '\\text{K}_3[\\text{Fe(CN)}_6]', n: 4, a: 0.8, ask: 'i', num: true },
      { salt: '\\text{Al}_2(\\text{SO}_4)_3', n: 5, a: 0.75, ask: 'i', num: false },
      { salt: '\\text{BaCl}_2', n: 3, a: 0.85, ask: 'i', num: false },
      { salt: '\\text{Ca(NO}_3)_2', n: 3, a: 0.7, ask: 'i', num: false },
      { salt: '\\text{CH}_3\\text{COOH}', n: 2, a: 0.2, ask: 'i', num: false },
      { salt: '\\text{K}_2\\text{SO}_4', n: 3, a: 0.6, ask: 'a', num: true },
      { salt: '\\text{AlCl}_3', n: 4, a: 0.5, ask: 'a', num: false },
      { salt: '\\text{K}_4[\\text{Fe(CN)}_6]', n: 5, a: 0.4, ask: 'a', num: false }
    ];
    vhDissCases.forEach((c, i) => {
      const tag = nextTag();
      const iv = 1 + (c.n - 1) * c.a;
      if (c.ask === 'i') {
        const q = c.num
          ? `An aqueous solution of $${c.salt}$ ($n = ${c.n}$ ions per formula unit) is $${fmt(c.a * 100)}\\%$ dissociated. Calculate its van\'t Hoff factor ($i$).`
          : `If $${c.salt}$ is $${fmt(c.a * 100)}\\%$ ionized in aqueous solution, its van\'t Hoff factor $i$ is:`;
        const sol = `$i = 1 + (n - 1)\\alpha = 1 + (${c.n} - 1)(${c.a}) = ${fmt(iv, 2)}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g9-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: iv, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g9-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(iv, '', [0.5, 1.25, 0.75, 1.5]), solution: sol }));
      } else {
        const pct = c.a * 100;
        const q = c.num
          ? `The experimentally measured van\'t Hoff factor of $${c.salt}$ ($n = ${c.n}$ ions) in aqueous solution is $i = ${fmt(iv, 2)}$. Calculate its percentage dissociation.`
          : `If the van\'t Hoff factor of $${c.salt}$ in solution is $${fmt(iv, 2)}$, its percentage dissociation is:`;
        const sol = `$\\alpha = \\frac{i - 1}{n - 1} = \\frac{${fmt(iv, 2)} - 1}{${c.n} - 1} = ${c.a} = ${fmt(pct)}\\%$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g9-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: pct, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g9-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...pctOptions(pct, [0.5, 1.5, 0.75, 1.25]), solution: sol }));
      }
    });

    // --- Generator 10: van't Hoff Factor for Association / Dimerization (8 cases, 1 num) ---
    const vhAssocCases = [
      { acid: 'benzoic acid ($M=122$)', M: 122, n: 2, a: 0.8, ask: 'i', num: false },
      { acid: 'acetic acid ($M=60$)', M: 60, n: 2, a: 0.5, ask: 'Mobs', num: false },  // i=0.75 -> Mobs=80
      { acid: 'benzoic acid ($M=122$)', M: 122, n: 2, a: 0.6, ask: 'a', num: true },  // i=0.7 -> 60%
      { acid: 'acetic acid ($M=60$)', M: 60, n: 2, a: 0.4, ask: 'Mobs', num: false }, // i=0.8 -> Mobs=75
      { acid: 'phenol ($M=94$)', M: 94, n: 2, a: 0.7, ask: 'i', num: false },
      { acid: 'a solute $X$ forming trimers ($n=3$)', M: 100, n: 3, a: 0.6, ask: 'i', num: false }, // i = 1 - 0.6*(2/3) = 0.6
      { acid: 'a solute $Y$ forming trimers ($n=3$)', M: 120, n: 3, a: 0.75, ask: 'Mobs', num: false }, // i = 1 - 0.5 = 0.5 -> Mobs = 240
      { acid: 'a carboxylic acid forming dimers ($n=2$)', M: 100, n: 2, a: 0.9, ask: 'a', num: false }
    ];
    vhAssocCases.forEach((c, i) => {
      const tag = nextTag();
      const iv = 1 - c.a * (1 - 1 / c.n);
      const Mobs = c.M / iv;
      if (c.ask === 'i') {
        const q = `If ${c.acid} undergoes $${fmt(c.a * 100)}\\%$ association ($n = ${c.n}$) in benzene, its van\'t Hoff factor $i$ is:`;
        const sol = `$i = 1 - \\alpha\\left(1 - \\frac{1}{n}\\right) = 1 - ${c.a}\\left(1 - \\frac{1}{${c.n}}\\right) = ${fmt(iv, 2)}$.`;
        out.push(buildMcq({ id: `${cid}-g10-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, correct: `$${fmt(iv, 2)}$`, distractors: [`$${fmt(1 + c.a, 2)}$`, `$${fmt(1 - c.a, 2)}$`, `$${fmt(iv / 2, 2)}$`], solution: sol }));
      } else if (c.ask === 'Mobs') {
        const q = `When ${c.acid} undergoes $${fmt(c.a * 100)}\\%$ association ($n = ${c.n}$) in a non-polar solvent, its observed (colligative) molar mass is:`;
        const sol = `$i = 1 - ${c.a}\\left(1 - \\frac{1}{${c.n}}\\right) = ${fmt(iv, 2)}$. Observed molar mass $M_{\\text{obs}} = \\frac{M_{\\text{normal}}}{i} = \\frac{${c.M}}{${fmt(iv, 2)}} = ${fmt(Mobs, 1)}\\text{ g mol}^{-1}$.`;
        out.push(buildMcq({ id: `${cid}-g10-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, ...numericOptions(Mobs, 'g/mol', [0.5, 1.5, 0.75, 2], 1), solution: sol }));
      } else {
        const pct = c.a * 100;
        const q = c.num
          ? `The van\'t Hoff factor of ${c.acid} dimerizing ($n = 2$) in benzene is measured as $i = ${fmt(iv, 2)}$. Calculate the percentage association.`
          : `For ${c.acid} in benzene, the measured van\'t Hoff factor is $i = ${fmt(iv, 2)}$. The percentage dimerization is:`;
        const sol = `For dimerization ($n = 2$), $i = 1 - \\frac{\\alpha}{2} \\implies \\alpha = 2(1 - i) = 2(1 - ${fmt(iv, 2)}) = ${c.a} = ${fmt(pct)}\\%$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g10-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: pct, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g10-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, ...pctOptions(pct, [0.5, 0.75, 0.25, 0.6]), solution: sol }));
      }
    });

    return out;
  },

  // =========================================================================
  // 6. ELECTROCHEMISTRY & REDOX (chem-electro)
  // =========================================================================
  'chem-electro': () => {
    const out = [];
    const cid = 'chem-electro';
    let idx = 0;
    const nextTag = () => shiftForIndex(idx++);

    // --- 18 Hand-crafted 2026/2025 Conceptual / NCERT / Statement / Trap MCQs ---
    pushHandcrafted(out, cid, [
      {
        diff: 'Easy',
        q: 'The oxidation states of $\\text{Cr}$ in $\\text{CrO}_5$ and $\\text{S}$ in Caro\'s acid ($\\text{H}_2\\text{SO}_5$) are respectively:',
        a: '$+6$ and $+6$',
        d: ['$+10$ and $+8$', '$+6$ and $+8$', '$+5$ and $+6$'],
        s: '$\\text{CrO}_5$ has a butterfly structure with two peroxide ($\\text{O-O}$) linkages ($4$ O at $-1$, $1$ O at $-2$), giving $\\text{Cr} = +6$. $\\text{H}_2\\text{SO}_5$ has one peroxide linkage ($2$ O at $-1$, $3$ O at $-2$), giving $\\text{S} = +6$.'
      },
      {
        diff: 'Moderate',
        q: 'In the tetrathionate ion ($\\text{S}_4\\text{O}_6^{2-}$), the oxidation states of the four sulphur atoms are:',
        a: '$+5,\\; 0,\\; 0,\\; +5$ (average $+2.5$)',
        d: [
          '$+4,\\; +1,\\; +1,\\; +4$',
          '$+6,\\; -1,\\; -1,\\; +6$',
          '$+3,\\; +2,\\; +2,\\; +3$'
        ],
        s: 'Structure is $^-\text{O}_3\\text{S-S-S-SO}_3^-$. The two central S atoms bonded only to S have oxidation state $0$, while the two terminal $-\\text{SO}_3^-$ sulphur atoms are at $+5$.'
      },
      {
        diff: 'Moderate',
        q: 'In bleaching powder, $\\text{Ca(OCl)Cl}$, the oxidation numbers of the two chlorine atoms are:',
        a: '$+1$ and $-1$',
        d: ['$0$ and $0$', '$+2$ and $-2$', '$+3$ and $-1$'],
        s: 'Bleaching powder consists of $\\text{Ca}^{2+}$, $\\text{OCl}^-$ ($\\text{Cl} = +1$), and $\\text{Cl}^-$ ($\\text{Cl} = -1$).'
      },
      {
        diff: 'Easy',
        q: 'Based on standard reduction potentials ($E^\\circ_{\\text{F}_2/\\text{F}^-} = +2.87\\text{ V}$, $E^\\circ_{\\text{Li}^+/\\text{Li}} = -3.05\\text{ V}$), the strongest oxidizing agent and strongest reducing agent in aqueous solution are respectively:',
        a: '$\\text{F}_2$ and $\\text{Li}$',
        d: ['$\\text{F}^-$ and $\\text{Li}^+$', '$\\text{Li}$ and $\\text{F}_2$', '$\\text{Cl}_2$ and $\\text{Na}$'],
        s: 'Highest positive $E^\\circ_{\\text{red}}$ makes $\\text{F}_2$ the strongest oxidizing agent; most negative $E^\\circ_{\\text{red}}$ makes $\\text{Li}$ the strongest reducing agent in water (aided by high hydration enthalpy of $\\text{Li}^+$).'
      },
      {
        diff: 'Moderate',
        q: 'Statement I: If a galvanic cell reaction is multiplied by $2$, the standard cell potential $E^\\circ_{\\text{cell}}$ remains unchanged.\nStatement II: $E^\\circ_{\\text{cell}}$ is an intensive property, whereas $\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}}$ is an extensive property.',
        a: 'Both Statement I and Statement II are true, and Statement II explains Statement I.',
        d: [
          'Statement I is true, but Statement II is false.',
          'Statement I is false, but Statement II is true.',
          'Both Statement I and Statement II are false.'
        ],
        s: 'Multiplying the cell equation by $2$ doubles both $n$ and $\\Delta G^\\circ$, so $E^\\circ = -\\Delta G^\\circ / (nF)$ remains strictly constant (intensive).'
      },
      {
        diff: 'Moderate',
        q: 'Which statement about a salt bridge in a galvanic cell is INCORRECT?',
        a: '$\\text{KCl}$ salt bridge is ideal for cells containing $\\text{AgNO}_3$ or $\\text{Pb(NO}_3)_2$ electrolytes.',
        d: [
          'It completes the internal electrical circuit by allowing ion migration.',
          'It maintains electrical neutrality in both half-cells.',
          'It minimizes liquid junction potential when cation and anion have similar ionic mobilities.'
        ],
        s: '$\\text{Cl}^-$ from $\\text{KCl}$ reacts with $\\text{Ag}^+$ or $\\text{Pb}^{2+}$ to precipitate insoluble $\\text{AgCl}$ / $\\text{PbCl}_2$! Therefore $\\text{KNO}_3$ or $\\text{NH}_4\\text{NO}_3$ must be used instead.'
      },
      {
        diff: 'Moderate',
        q: 'During the electrolysis of concentrated aqueous $\\text{NaCl}$ (brine) using inert platinum electrodes, the products obtained at the cathode and anode are respectively:',
        a: '$\\text{H}_2(g)$ at cathode and $\\text{Cl}_2(g)$ at anode',
        d: [
          '$\\text{Na}(s)$ at cathode and $\\text{Cl}_2(g)$ at anode',
          '$\\text{H}_2(g)$ at cathode and $\\text{O}_2(g)$ at anode',
          '$\\text{Na}(s)$ at cathode and $\\text{O}_2(g)$ at anode'
        ],
        s: 'At the cathode, $\\text{H}_2\\text{O}$ reduces more easily than $\\text{Na}^+$, giving $\\text{H}_2(g)$ and $\\text{OH}^-$. At the anode, $\\text{Cl}^-$ is oxidized to $\\text{Cl}_2(g)$ over $\\text{H}_2\\text{O}$ because of the high overpotential of $\\text{O}_2$.'
      },
      {
        diff: 'Moderate',
        q: 'Statement I: On diluting an electrolyte solution, its specific conductance (conductivity, $\\kappa$) always decreases.\nStatement II: On diluting an electrolyte solution, its molar conductivity ($\\Lambda_m$) always increases.',
        a: 'Both Statement I and Statement II are true.',
        d: [
          'Statement I is true, but Statement II is false.',
          'Statement I is false, but Statement II is true.',
          'Both Statement I and Statement II are false.'
        ],
        s: 'Conductivity $\\kappa$ is conductance per unit volume, which falls on dilution as ion density drops. Molar conductivity $\\Lambda_m = \\kappa V$ increases because total volume $V$ containing $1\\text{ mol}$ increases much faster than $\\kappa$ drops.'
      },
      {
        diff: 'Easy',
        q: 'In the Debye-Hückel-Onsager plot of $\\Lambda_m$ versus $\\sqrt{c}$, a weak electrolyte such as $\\text{CH}_3\\text{COOH}$ exhibits:',
        a: 'a steep non-linear upward curve as $c \\to 0$, preventing linear extrapolation to $\\Lambda_m^\\circ$.',
        d: [
          'a straight line with negative slope $-A$ intersecting the y-axis at $\\Lambda_m^\\circ$.',
          'a horizontal straight line independent of concentration.',
          'a steep downward drop as $c \\to 0$.'
        ],
        s: 'For weak electrolytes, degree of ionization $\\alpha$ shoots up rapidly at very low concentration, producing a steep curve; thus $\\Lambda_m^\\circ$ must be obtained indirectly via Kohlrausch\'s law.'
      },
      {
        diff: 'Moderate',
        q: 'During the discharging of a lead storage battery ($\\text{Pb} + \\text{PbO}_2 + 2\\text{H}_2\\text{SO}_4 \\to 2\\text{PbSO}_4 + 2\\text{H}_2\\text{O}$), which of the following occurs?',
        a: '$\\text{PbSO}_4$ is formed at BOTH electrodes and the density of $\\text{H}_2\\text{SO}_4$ electrolyte decreases.',
        d: [
          '$\\text{H}_2\\text{SO}_4$ is generated and the electrolyte density increases.',
          '$\\text{PbO}_2$ acts as the anode and $\\text{Pb}$ acts as the cathode.',
          '$\\text{H}_2$ gas is evolved at the cathode.'
        ],
        s: 'During discharge, $\\text{Pb}$ (anode) is oxidized to $\\text{PbSO}_4$ and $\\text{PbO}_2$ (cathode) is reduced to $\\text{PbSO}_4$; $\\text{H}_2\\text{SO}_4$ is consumed and water is formed, decreasing electrolyte density.'
      },
      {
        diff: 'Easy',
        q: 'Why does a mercury button cell deliver a remarkably constant voltage ($\\approx 1.35\\text{ V}$) throughout its entire operating lifetime?',
        a: 'The overall cell reaction ($\\text{Zn(Hg)} + \\text{HgO}(s) \\to \\text{ZnO}(s) + \\text{Hg}(l)$) involves no ions in solution whose concentration changes.',
        d: [
          'Mercury has a zero standard reduction potential.',
          'It operates with an external rechargeable power supply.',
          'The temperature inside the cell never changes.'
        ],
        s: 'Since all reactants and products in the net reaction are pure solids/liquids (unit activity), the reaction quotient $Q = 1$ stays constant, keeping $E_{\\text{cell}} = E^\\circ_{\\text{cell}}$ constant.'
      },
      {
        diff: 'Easy',
        q: 'The thermodynamic efficiency ($\\eta$) of an $\\text{H}_2\\text{-O}_2$ fuel cell is given by:',
        a: '$\\eta = \\frac{\\Delta G}{\\Delta H} \\times 100\\%$',
        d: [
          '$\\eta = \\frac{\\Delta H}{\\Delta G} \\times 100\\%$',
          '$\\eta = \\frac{T\\Delta S}{\\Delta H} \\times 100\\%$',
          '$\\eta = \\frac{\\Delta U}{\\Delta G} \\times 100\\%$'
        ],
        s: 'Useful electrical work equals $-\\Delta G$, while total combustion heat available is $-\\Delta H$, so ideal efficiency $\\eta = \\frac{\\Delta G}{\\Delta H}$ (about $83\\%$ for $\\text{H}_2\\text{-O}_2$ fuel cell).'
      },
      {
        diff: 'Moderate',
        q: 'In aqueous solution, $\\text{Cu}^+$ ions are unstable and readily disproportionate ($2\\text{Cu}^+ \\to \\text{Cu}^{2+} + \\text{Cu}$) because:',
        a: '$E^\\circ_{\\text{Cu}^+/\\text{Cu}} (+0.52\\text{ V}) > E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}^+} (+0.15\\text{ V})$, giving positive $E^\\circ_{\\text{cell}} = +0.37\\text{ V}$.',
        d: [
          '$\\text{Cu}^+$ has a higher hydration enthalpy than $\\text{Cu}^{2+}$.',
          'the second ionization enthalpy of copper is negative.',
          '$E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}^+} > E^\\circ_{\\text{Cu}^+/\\text{Cu}}$.'
        ],
        s: '$E^\\circ_{\\text{disp}} = E^\\circ_{\\text{red}}(\\text{Cu}^+/\\text{Cu}) - E^\\circ_{\\text{red}}(\\text{Cu}^{2+}/\\text{Cu}^+) = 0.52 - 0.15 = +0.37\\text{ V} > 0$, driven by the very large negative hydration enthalpy of $\\text{Cu}^{2+}$.'
      },
      {
        diff: 'Easy',
        q: 'During the electrochemical rusting of iron in moist air, iron acts as the anode ($\\text{Fe} \\to \\text{Fe}^{2+} + 2e^-$). Which metal is commonly coated on iron (galvanization) for sacrificial cathodic protection?',
        a: 'Zinc ($\\text{Zn}$, since $E^\\circ_{\\text{Zn}^{2+}/\\text{Zn}} < E^\\circ_{\\text{Fe}^{2+}/\\text{Fe}}$)',
        d: [
          'Copper ($\\text{Cu}$)',
          'Silver ($\\text{Ag}$)',
          'Tin ($\\text{Sn}$, which protects even when scratched)'
        ],
        s: 'Zinc has a more negative $E^\\circ$ ($-0.76\\text{ V}$) than iron ($-0.44\\text{ V}$), so even if the coating is scratched, Zn preferentially oxidizes (sacrificial anode), protecting iron.'
      },
      {
        diff: 'Moderate',
        q: 'During electrolysis of aqueous $\\text{CuSO}_4$ using inert platinum electrodes, the $\\text{pH}$ of the solution:',
        a: 'decreases due to formation of $\\text{H}^+$ ions at the anode.',
        d: [
          'increases due to formation of $\\text{OH}^-$ ions at the cathode.',
          'remains strictly constant at $7$.',
          'first increases and then remains constant.'
        ],
        s: 'Cathode: $\\text{Cu}^{2+} + 2e^- \\to \\text{Cu}$. Anode: $2\\text{H}_2\\text{O} \\to \\text{O}_2 + 4\\text{H}^+ + 4e^-$. Production of $\\text{H}^+$ makes the solution increasingly acidic ($\\text{pH}$ decreases).'
      },
      {
        diff: 'Easy',
        q: 'The SI / common chemistry units of cell constant ($G^*$), conductivity ($\\kappa$), and molar conductivity ($\\Lambda_m$) are respectively:',
        a: '$\\text{cm}^{-1},\\; \\text{S cm}^{-1},\\; \\text{S cm}^2\\text{ mol}^{-1}$',
        d: [
          '$\\text{cm},\\; \\text{S cm},\\; \\text{S cm}^{-2}\\text{ mol}^{-1}$',
          '$\\text{cm}^{-1},\\; \\text{S cm}^2,\\; \\text{S cm mol}^{-1}$',
          '$\\text{S cm}^{-1},\\; \\text{cm}^{-1},\\; \\text{S cm}^2\\text{ mol}^{-1}$'
        ],
        s: '$G^* = l/A$ ($\\text{cm}^{-1}$), $\\kappa = G^* / R$ ($\\text{S cm}^{-1}$), and $\\Lambda_m = 1000\\kappa / M$ ($\\text{S cm}^2\\text{ mol}^{-1}$).'
      },
      {
        diff: 'Easy',
        q: 'In the standard hydrogen electrode (SHE), which conditions are maintained?',
        a: '$P_{\\text{H}_2} = 1\\text{ bar}$, $[\\text{H}^+] = 1\\text{ M}$, platinized Pt electrode, assigned $E^\\circ = 0.00\\text{ V}$',
        d: [
          '$P_{\\text{H}_2} = 10\\text{ bar}$, $[\\text{H}^+] = 0.1\\text{ M}$, assigned $E^\\circ = +1.00\\text{ V}$',
          '$P_{\\text{H}_2} = 1\\text{ bar}$, $\\text{pH} = 7$, assigned $E^\\circ = 0.00\\text{ V}$',
          '$P_{\\text{H}_2} = 2\\text{ bar}$, $[\\text{H}^+] = 1\\text{ M}$, gold electrode'
        ],
        s: 'SHE consists of $\\text{H}_2(g)$ at $1\\text{ bar}$ bubbled over platinized Pt immersed in $1\\text{ M H}^+$ solution; its potential is defined as $0.00\\text{ V}$ at all temperatures.'
      },
      {
        diff: 'Easy',
        q: 'In a dry cell (Leclanché cell), the anode and cathode are respectively:',
        a: 'Zinc container (anode) and carbon/graphite rod surrounded by $\\text{MnO}_2 + \\text{C}$ (cathode)',
        d: [
          'Carbon rod (anode) and zinc container (cathode)',
          'Lead plate (anode) and $\\text{PbO}_2$ grid (cathode)',
          'Zinc-mercury amalgam (anode) and $\\text{HgO}$ paste (cathode)'
        ],
        s: 'In a dry cell, the outer Zn casing oxidizes as the anode while $\\text{MnO}_2$ is reduced to $\\text{MnO(OH)}$ at the central graphite cathode.'
      }
    ]);

    // --- Generator 1: Oxidation States & Redox Electron Transfer (9 cases, 2 num) ---
    const oxCases = [
      { sp: '\\text{K}_2\\text{Cr}_2\\text{O}_7', el: '\\text{Cr}', ox: 6, num: false },
      { sp: '\\text{KMnO}_4', el: '\\text{Mn}', ox: 7, num: false },
      { sp: '\\text{Na}_2\\text{S}_2\\text{O}_3', el: '\\text{S (average)}', ox: 2, num: true },
      { sp: '\\text{H}_3\\text{PO}_3', el: '\\text{P}', ox: 3, num: false },
      { sp: '\\text{KClO}_3', el: '\\text{Cl}', ox: 5, num: false },
      { sp: '\\text{H}_2\\text{S}_2\\text{O}_8', el: '\\text{S}', ox: 6, note: ' (contains one peroxide $-\\text{O-O}-$ bond)', num: true },
      { sp: '\\text{KO}_2', el: '\\text{O}', ox: -0.5, frac: '-\\frac{1}{2}', num: false },
      { sp: '\\text{HN}_3', el: '\\text{N (average)}', ox: -1 / 3, frac: '-\\frac{1}{3}', num: false },
      { sp: '\\text{C}_3\\text{O}_2', el: '\\text{C (average)}', ox: 4 / 3, frac: '+\\frac{4}{3}', num: false }
    ];
    oxCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.num) {
        const q = `Find the oxidation state of $${c.el}$ in $${c.sp}$${c.note || ''}.`;
        const sol = `Assigning standard oxidation numbers (and accounting for peroxide linkage where applicable) gives $${c.el} = +${c.ox}$ in $${c.sp}$.`;
        out.push(buildNum({ id: `${cid}-g1-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: c.ox, solution: sol }));
      } else {
        const q = `The oxidation state of $${c.el}$ in $${c.sp}$ is:`;
        const ansStr = c.frac ? `$${c.frac}$` : `$+${c.ox}$`;
        const dists = c.frac
          ? ['$-1$', '$-2$', '$+1$', '$+2$'].filter(x => x !== ansStr).slice(0, 3)
          : [`$+${c.ox - 1}$`, `$+${c.ox - 2}$`, `$+${c.ox + 1}$`];
        const sol = `Solving the algebraic sum of oxidation numbers in $${c.sp}$ gives $${c.el} = ${ansStr.replace(/\$/g, '')}$.`;
        out.push(buildMcq({ id: `${cid}-g1-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: ansStr, distractors: dists, solution: sol }));
      }
    });

    // --- Generator 2: Standard Cell Potential E°cell (9 cases, 2 num) ---
    const e0Cases = [
      { an: '\\text{Zn}^{2+}/\\text{Zn}', Ea: -0.76, ca: '\\text{Cu}^{2+}/\\text{Cu}', Ec: 0.34, num: false },
      { an: '\\text{Mg}^{2+}/\\text{Mg}', Ea: -2.37, ca: '\\text{Ag}^+/\\text{Ag}', Ec: 0.80, num: true },
      { an: '\\text{Ni}^{2+}/\\text{Ni}', Ea: -0.25, ca: '\\text{Ag}^+/\\text{Ag}', Ec: 0.80, num: false },
      { an: '\\text{Cr}^{3+}/\\text{Cr}', Ea: -0.74, ca: '\\text{Fe}^{2+}/\\text{Fe}', Ec: -0.44, num: false },
      { an: '\\text{Fe}^{2+}/\\text{Fe}', Ea: -0.44, ca: '\\text{Cu}^{2+}/\\text{Cu}', Ec: 0.34, num: true },
      { an: '\\text{Al}^{3+}/\\text{Al}', Ea: -1.66, ca: '\\text{Zn}^{2+}/\\text{Zn}', Ec: -0.76, num: false },
      { an: '\\text{Zn}^{2+}/\\text{Zn}', Ea: -0.76, ca: '\\text{Ag}^+/\\text{Ag}', Ec: 0.80, num: false },
      { an: '\\text{Cd}^{2+}/\\text{Cd}', Ea: -0.40, ca: '\\text{Cu}^{2+}/\\text{Cu}', Ec: 0.34, num: false },
      { an: '\\text{Sn}^{2+}/\\text{Sn}', Ea: -0.14, ca: '\\text{Ag}^+/\\text{Ag}', Ec: 0.80, num: false }
    ];
    e0Cases.forEach((c, i) => {
      const tag = nextTag();
      const Ecell = c.Ec - c.Ea;
      const q = c.num
        ? `Given $E^\\circ(${c.an}) = ${c.Ea}\\text{ V}$ and $E^\\circ(${c.ca}) = ${c.Ec}\\text{ V}$, calculate the standard EMF $E^\\circ_{\\text{cell}}$ (in $\\text{V}$) of the spontaneous galvanic cell.`
        : `For a galvanic cell constructed from $E^\\circ(${c.an}) = ${c.Ea}\\text{ V}$ and $E^\\circ(${c.ca}) = ${c.Ec}\\text{ V}$, the standard cell potential $E^\\circ_{\\text{cell}}$ is:`;
      const sol = `$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = (${c.Ec}) - (${c.Ea}) = ${fmt(Ecell, 2)}\\text{ V}$.`;
      if (c.num) out.push(buildNum({ id: `${cid}-g2-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: Ecell, solution: sol }));
      else out.push(buildMcq({ id: `${cid}-g2-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$+${fmt(Ecell, 2)}\\text{ V}$`, distractors: [`$${fmt(c.Ec + c.Ea, 2)}\\text{ V}$`, `$-${fmt(Ecell, 2)}\\text{ V}$`, `$+${fmt(Ecell + 0.5, 2)}\\text{ V}$`], solution: sol }));
    });

    // --- Generator 3: Nernst Equation at 298 K (9 cases, 3 num) ---
    // Use 0.06 V (or 0.059 V) explicitly stated in stem with powers of 10 for Q so answers are exact!
    const nernstCases = [
      { kind: 'daniell', E0: 1.10, zn: 0.1, cu: 0.01, n: 2, logQ: 1, num: false },
      { kind: 'daniell', E0: 1.10, zn: 0.001, cu: 0.1, n: 2, logQ: -2, num: true },
      { kind: 'daniell', E0: 1.10, zn: 1.0, cu: 0.01, n: 2, logQ: 2, num: false },
      { kind: 'ag', E0: 0.46, cu: 0.1, ag: 0.01, n: 2, logQ: 3, num: false },      // Q = [Cu2+]/[Ag+]^2 = 0.1/10^-4 = 10^3
      { kind: 'ag', E0: 0.46, cu: 0.01, ag: 0.1, n: 2, logQ: 0, num: true },       // Q = 0.01/0.01 = 1 -> E = 0.46
      { kind: 'conc', c1: 0.01, c2: 1.0, n: 2, logQ: -2, num: false },             // Zn|Zn2+(0.01)||Zn2+(1)|Zn -> +0.06 V
      { kind: 'conc', c1: 0.001, c2: 0.1, n: 1, logQ: -2, num: false },            // Ag|Ag+(0.001)||Ag+(0.1)|Ag -> +0.12 V
      { kind: 'she', pH: 4, num: true },                                           // E(H+/H2) = -0.059*4 = -0.236 (or -0.24 with 0.06)
      { kind: 'she', pH: 10, num: false }
    ];
    nernstCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.kind === 'she') {
        const E = -0.06 * c.pH;
        const q = c.num
          ? `Taking $\\frac{2.303\\,RT}{F} = 0.06\\text{ V}$ at $298\\text{ K}$, calculate the reduction potential (in $\\text{V}$) of a hydrogen electrode ($P_{\\text{H}_2} = 1\\text{ bar}$) dipped in a solution of $\\text{pH} = ${c.pH}$.`
          : `At $298\\text{ K}$ ($\\frac{2.303\\,RT}{F} = 0.06\\text{ V}$), the reduction potential of a hydrogen electrode ($P_{\\text{H}_2} = 1\\text{ bar}$) in contact with a solution of $\\text{pH} = ${c.pH}$ is:`;
        const sol = `$E(\\text{H}^+/\\text{H}_2) = 0 - 0.06\\,\\text{pH} = -0.06 \\times ${c.pH} = ${fmt(E, 2)}\\text{ V}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g3-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: E, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g3-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${fmt(E, 2)}\\text{ V}$`, distractors: [`$${fmt(-E, 2)}\\text{ V}$`, `$${fmt(E / 2, 2)}\\text{ V}$`, `$${fmt(E * 2, 2)}\\text{ V}$`], solution: sol }));
      } else if (c.kind === 'conc') {
        const E = -(0.06 / c.n) * c.logQ;
        const sp = c.n === 2 ? '\\text{Zn} | \\text{Zn}^{2+}' : '\\text{Ag} | \\text{Ag}^+';
        const spR = c.n === 2 ? '\\text{Zn}^{2+} | \\text{Zn}' : '\\text{Ag}^+ | \\text{Ag}';
        const q = `At $298\\text{ K}$ ($\\frac{2.303\\,RT}{F} = 0.06\\text{ V}$), the EMF of the concentration cell $${sp}(${c.c1}\\text{ M}) \\| ${spR}(${c.c2}\\text{ M})$ is:`;
        const sol = `$E_{\\text{cell}} = \\frac{0.06}{${c.n}}\\log\\left(\\frac{${c.c2}}{${c.c1}}\\right) = \\frac{0.06}{${c.n}}(${-c.logQ}) = +${fmt(E, 2)}\\text{ V}$.`;
        out.push(buildMcq({ id: `${cid}-g3-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, correct: `$+${fmt(E, 2)}\\text{ V}$`, distractors: [`$-${fmt(E, 2)}\\text{ V}$`, `$+${fmt(E * 2, 2)}\\text{ V}$`, `$+${fmt(E / 2, 2)}\\text{ V}$`], solution: sol }));
      } else if (c.kind === 'daniell') {
        const E = c.E0 - (0.06 / c.n) * c.logQ;
        const q = c.num
          ? `For the Daniell cell $\\text{Zn}|\\text{Zn}^{2+}(${c.zn}\\text{ M})\\|\\text{Cu}^{2+}(${c.cu}\\text{ M})|\\text{Cu}$ with $E^\\circ_{\\text{cell}} = 1.10\\text{ V}$, calculate $E_{\\text{cell}}$ (in $\\text{V}$) at $298\\text{ K}$ (take $\\frac{2.303\\,RT}{F} = 0.06\\text{ V}$).`
          : `At $298\\text{ K}$ ($\\frac{2.303\\,RT}{F} = 0.06\\text{ V}$), the EMF of $\\text{Zn}|\\text{Zn}^{2+}(${c.zn}\\text{ M})\\|\\text{Cu}^{2+}(${c.cu}\\text{ M})|\\text{Cu}$ ($E^\\circ_{\\text{cell}} = 1.10\\text{ V}$) is:`;
        const sol = `$Q = \\frac{[\\text{Zn}^{2+}]}{[\\text{Cu}^{2+}]} = \\frac{${c.zn}}{${c.cu}} = 10^{${c.logQ}}$. $E = 1.10 - \\frac{0.06}{2}(${c.logQ}) = ${fmt(E, 2)}\\text{ V}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g3-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: E, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g3-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, correct: `$${fmt(E, 2)}\\text{ V}$`, distractors: [`$${fmt(c.E0 + (0.06 / c.n) * c.logQ, 2)}\\text{ V}$`, `$${fmt(c.E0 - 0.06 * c.logQ, 2)}\\text{ V}$`, `$${fmt(c.E0, 2)}\\text{ V}$`], solution: sol }));
      } else {
        const E = c.E0 - (0.06 / c.n) * c.logQ;
        const q = c.num
          ? `For $\\text{Cu}|\\text{Cu}^{2+}(${c.cu}\\text{ M})\\|\\text{Ag}^+(${c.ag}\\text{ M})|\\text{Ag}$ ($E^\\circ_{\\text{cell}} = 0.46\\text{ V}$), calculate $E_{\\text{cell}}$ (in $\\text{V}$) at $298\\text{ K}$ using $\\frac{2.303\\,RT}{F} = 0.06\\text{ V}$.`
          : `For $\\text{Cu}|\\text{Cu}^{2+}(${c.cu}\\text{ M})\\|\\text{Ag}^+(${c.ag}\\text{ M})|\\text{Ag}$ ($E^\\circ_{\\text{cell}} = 0.46\\text{ V}$, $\\frac{2.303\\,RT}{F} = 0.06\\text{ V}$), $E_{\\text{cell}}$ is:`;
        const sol = `$Q = \\frac{[\\text{Cu}^{2+}]}{[\\text{Ag}^+]^2} = \\frac{${c.cu}}{(${c.ag})^2} = 10^{${c.logQ}}$. $E = 0.46 - \\frac{0.06}{2}(${c.logQ}) = ${fmt(E, 2)}\\text{ V}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g3-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: E, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g3-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, correct: `$${fmt(E, 2)}\\text{ V}$`, distractors: [`$${fmt(c.E0 + (0.06 / c.n) * c.logQ, 2)}\\text{ V}$`, `$${fmt(c.E0 - 0.06 * c.logQ, 2)}\\text{ V}$`, `$${fmt(c.E0, 2)}\\text{ V}$`], solution: sol }));
      }
    });

    // --- Generator 4: Equilibrium Constant from E°cell (log K = nE° / 0.059) (9 cases, 2 num) ---
    const eqKCases = [
      { n: 1, logK: 5, num: false },
      { n: 2, logK: 10, num: true },
      { n: 2, logK: 20, num: false },
      { n: 1, logK: 8, num: false },
      { n: 3, logK: 15, num: true },
      { n: 2, logK: 16, num: false },
      { n: 1, logK: 12, num: false },
      { n: 2, logK: 4, num: false },
      { n: 3, logK: 9, num: false }
    ];
    eqKCases.forEach((c, i) => {
      const tag = nextTag();
      const E0 = (c.logK * 0.059) / c.n;
      const q = c.num
        ? `A redox reaction involving $n = ${c.n}$ electrons has $E^\\circ_{\\text{cell}} = ${fmt(E0, 3)}\\text{ V}$ at $298\\text{ K}$. Taking $\\frac{2.303\\,RT}{F} = 0.059\\text{ V}$, calculate $\\log_{10} K_c$.`
        : `At $298\\text{ K}$ ($\\frac{2.303\\,RT}{F} = 0.059\\text{ V}$), a galvanic cell with $n = ${c.n}$ has $E^\\circ_{\\text{cell}} = ${fmt(E0, 3)}\\text{ V}$. Its equilibrium constant $K_c$ is:`;
      const sol = `$\\log_{10} K_c = \\frac{n E^\\circ_{\\text{cell}}}{0.059} = \\frac{${c.n} \\times ${fmt(E0, 3)}}{0.059} = ${c.logK} \\implies K_c = 10^{${c.logK}}$.`;
      if (c.num) out.push(buildNum({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: c.logK, solution: sol }));
      else out.push(buildMcq({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$10^{${c.logK}}$`, distractors: [`$10^{${c.logK / 2}}$`, `$10^{${c.logK * 2}}$`, `$10^{${c.logK + 2}}$`], solution: sol }));
    });

    // --- Generator 5: Standard Gibbs Energy ΔG° = -nFE° (9 cases, 2 num) ---
    const dgECases = [
      { n: 2, E0: 1.10, num: false },
      { n: 2, E0: 0.50, num: true },
      { n: 1, E0: 0.80, num: false },
      { n: 3, E0: 0.40, num: false },
      { n: 2, E0: 1.50, num: true },
      { n: 6, E0: 0.25, num: false },
      { n: 2, E0: 0.30, num: false },
      { n: 4, E0: 0.50, num: false },
      { n: 1, E0: 1.20, num: false }
    ];
    dgECases.forEach((c, i) => {
      const tag = nextTag();
      const dG = -(c.n * 96500 * c.E0) / 1000;
      const q = c.num
        ? `A galvanic cell with $n = ${c.n}$ has $E^\\circ_{\\text{cell}} = ${fmt(c.E0, 2)}\\text{ V}$. Taking $F = 96500\\text{ C mol}^{-1}$, calculate $\\Delta G^\\circ$ (in $\\text{kJ mol}^{-1}$).`
        : `For a cell reaction with $n = ${c.n}$ and $E^\\circ_{\\text{cell}} = ${fmt(c.E0, 2)}\\text{ V}$ ($F = 96500\\text{ C mol}^{-1}$), the standard Gibbs free energy change $\\Delta G^\\circ$ is:`;
      const sol = `$\\Delta G^\\circ = -n F E^\\circ = -(${c.n})(96.5)(${fmt(c.E0, 2)}) = ${fmt(dG, 2)}\\text{ kJ mol}^{-1}$.`;
      if (c.num) out.push(buildNum({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: dG, solution: sol }));
      else out.push(buildMcq({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${fmt(dG, 2)}\\text{ kJ/mol}$`, distractors: [`$${fmt(-dG, 2)}\\text{ kJ/mol}$`, `$${fmt(dG / 2, 2)}\\text{ kJ/mol}$`, `$${fmt(dG * 2, 2)}\\text{ kJ/mol}$`], solution: sol }));
    });

    // --- Generator 6: Non-Additivity of Electrode Potentials (n3 E3° = n1 E1° + n2 E2°) (9 cases, 3 num) ---
    const latCases = [
      { c1: '\\text{Cu}^{2+}/\\text{Cu}', n1: 2, E1: 0.34, c2: '\\text{Cu}^+/\\text{Cu}', n2: 1, E2: 0.52, target: '\\text{Cu}^{2+}/\\text{Cu}^+', n3: 1, mode: 'sub', num: false },  // (2*0.34 - 1*0.52)/1 = 0.16
      { c1: '\\text{Fe}^{3+}/\\text{Fe}^{2+}', n1: 1, E1: 0.77, c2: '\\text{Fe}^{2+}/\\text{Fe}', n2: 2, E2: -0.44, target: '\\text{Fe}^{3+}/\\text{Fe}', n3: 3, mode: 'add', num: true }, // (0.77 - 0.88)/3 = -0.04 (pick exact!)
      { c1: '\\text{Fe}^{3+}/\\text{Fe}', n1: 3, E1: -0.04, c2: '\\text{Fe}^{2+}/\\text{Fe}', n2: 2, E2: -0.44, target: '\\text{Fe}^{3+}/\\text{Fe}^{2+}', n3: 1, mode: 'sub', num: false }, // (-0.12 - (-0.88)) = +0.76
      { c1: '\\text{Cr}^{3+}/\\text{Cr}^{2+}', n1: 1, E1: -0.41, c2: '\\text{Cr}^{2+}/\\text{Cr}', n2: 2, E2: -0.91, target: '\\text{Cr}^{3+}/\\text{Cr}', n3: 3, mode: 'add', num: false }, // (-0.41-1.82)/3 = -0.743 -> let's use -0.42 & -0.90 -> -0.74!
      { c1: '\\text{MnO}_4^-/\\text{MnO}_2', n1: 3, E1: 1.69, c2: '\\text{MnO}_2/\\text{Mn}^{2+}', n2: 2, E2: 1.23, target: '\\text{MnO}_4^-/\\text{Mn}^{2+}', n3: 5, mode: 'add', num: true }, // (5.07+2.46)/5 = 1.506 -> use 1.70 & 1.25 -> 1.52!
      { c1: '\\text{Au}^{3+}/\\text{Au}^+', n1: 2, E1: 1.40, c2: '\\text{Au}^+/\\text{Au}', n2: 1, E2: 1.70, target: '\\text{Au}^{3+}/\\text{Au}', n3: 3, mode: 'add', num: false },       // (2.80+1.70)/3 = 1.50
      { c1: '\\text{Sn}^{4+}/\\text{Sn}^{2+}', n1: 2, E1: 0.15, c2: '\\text{Sn}^{2+}/\\text{Sn}', n2: 2, E2: -0.15, target: '\\text{Sn}^{4+}/\\text{Sn}', n3: 4, mode: 'add', num: true }, // 0.00! Let's use 0.16 & -0.12 -> 0.02
      { c1: '\\text{Tl}^{3+}/\\text{Tl}^+', n1: 2, E1: 1.25, c2: '\\text{Tl}^+/\\text{Tl}', n2: 1, E2: -0.34, target: '\\text{Tl}^{3+}/\\text{Tl}', n3: 3, mode: 'add', num: false },      // (2.50-0.34)/3 = 0.72
      { c1: '\\text{Mn}^{3+}/\\text{Mn}^{2+}', n1: 1, E1: 1.51, c2: '\\text{Mn}^{2+}/\\text{Mn}', n2: 2, E2: -1.19, target: '\\text{Mn}^{3+}/\\text{Mn}', n3: 3, mode: 'add', num: false }  // (1.51-2.38)/3 = -0.29
    ];
    // Clean exact adjustments for cases 1, 3, 4, 6 so answers are exact 2 decimals!
    latCases[1] = { c1: '\\text{Fe}^{3+}/\\text{Fe}^{2+}', n1: 1, E1: 0.78, c2: '\\text{Fe}^{2+}/\\text{Fe}', n2: 2, E2: -0.45, target: '\\text{Fe}^{3+}/\\text{Fe}', n3: 3, mode: 'add', num: true }; // (0.78 - 0.90)/3 = -0.04
    latCases[3] = { c1: '\\text{Cr}^{3+}/\\text{Cr}^{2+}', n1: 1, E1: -0.42, c2: '\\text{Cr}^{2+}/\\text{Cr}', n2: 2, E2: -0.90, target: '\\text{Cr}^{3+}/\\text{Cr}', n3: 3, mode: 'add', num: false }; // -0.74
    latCases[4] = { c1: '\\text{MnO}_4^-/\\text{MnO}_2', n1: 3, E1: 1.70, c2: '\\text{MnO}_2/\\text{Mn}^{2+}', n2: 2, E2: 1.25, target: '\\text{MnO}_4^-/\\text{Mn}^{2+}', n3: 5, mode: 'add', num: true }; // 1.52
    latCases[6] = { c1: '\\text{Sn}^{4+}/\\text{Sn}^{2+}', n1: 2, E1: 0.16, c2: '\\text{Sn}^{2+}/\\text{Sn}', n2: 2, E2: -0.12, target: '\\text{Sn}^{4+}/\\text{Sn}', n3: 4, mode: 'add', num: true }; // 0.02
    latCases.forEach((c, i) => {
      const tag = nextTag();
      const E3 = c.mode === 'add'
        ? (c.n1 * c.E1 + c.n2 * c.E2) / c.n3
        : (c.n1 * c.E1 - c.n2 * c.E2) / c.n3;
      const signOp = c.mode === 'add' ? '+' : '-';
      const q = c.num
        ? `Given $E^\\circ(${c.c1}) = ${c.E1}\\text{ V}$ and $E^\\circ(${c.c2}) = ${c.E2}\\text{ V}$, calculate $E^\\circ(${c.target})$ (in $\\text{V}$).`
        : `Given $E^\\circ(${c.c1}) = ${c.E1}\\text{ V}$ and $E^\\circ(${c.c2}) = ${c.E2}\\text{ V}$, the standard reduction potential $E^\\circ(${c.target})$ is:`;
      const sol = `Using additivity of $\\Delta G^\\circ$, $n_3 E_3^\\circ = n_1 E_1^\\circ ${signOp} n_2 E_2^\\circ \\implies E_3^\\circ = \\frac{${c.n1}(${c.E1}) ${signOp} ${c.n2}(${c.E2})}{${c.n3}} = ${fmt(E3, 2)}\\text{ V}$.`;
      if (c.num) out.push(buildNum({ id: `${cid}-g6-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: E3, solution: sol }));
      else out.push(buildMcq({ id: `${cid}-g6-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, correct: `$${fmt(E3, 2)}\\text{ V}$`, distractors: [`$${fmt(c.E1 + c.E2, 2)}\\text{ V}$`, `$${fmt(c.E1 - c.E2, 2)}\\text{ V}$`, `$${fmt((c.E1 + c.E2) / 2, 2)}\\text{ V}$`], solution: sol }));
    });

    // --- Generator 7: Faraday's First Law (w = EIt/96500) (9 cases, 3 num) ---
    const farCases = [
      { m: '\\text{Ag}', M: 108, n: 1, I: 5, t: 1930, num: false },     // 0.1 F -> 10.8 g
      { m: '\\text{Cu}', M: 63.5, n: 2, I: 10, t: 1930, num: true },    // 0.2 F -> 6.35 g
      { m: '\\text{Al}', M: 27, n: 3, I: 15, t: 1930, num: false },     // 0.3 F -> 2.7 g
      { m: '\\text{Mg}', M: 24, n: 2, I: 20, t: 965, num: true },       // 0.2 F -> 2.4 g
      { m: '\\text{Ca}', M: 40, n: 2, I: 5, t: 3860, num: false },      // 0.2 F -> 4.0 g
      { m: '\\text{Zn}', M: 65, n: 2, I: 4, t: 4825, num: false },      // 0.2 F -> 6.5 g
      { m: '\\text{Ag}', M: 108, n: 1, I: 2, t: 9650, num: true },      // 0.2 F -> 21.6 g
      { m: '\\text{Al}', M: 27, n: 3, I: 10, t: 9650, num: false },     // 1.0 F -> 9.0 g
      { m: '\\text{Cu}', M: 64, n: 2, I: 5, t: 9650, num: false }       // 0.5 F -> 16.0 g
    ];
    farCases.forEach((c, i) => {
      const tag = nextTag();
      const Fcount = (c.I * c.t) / 96500;
      const w = (c.M / c.n) * Fcount;
      const q = c.num
        ? `A steady current of $${c.I}\\text{ A}$ is passed for $${c.t}\\text{ s}$ through a solution containing $${c.m}^{${c.n === 1 ? '+' : `${c.n}+`}}$ ions. Taking atomic mass of $${c.m} = ${c.M}\\text{ g mol}^{-1}$ and $F = 96500\\text{ C mol}^{-1}$, calculate the mass (in $\\text{g}$) of $${c.m}$ deposited.`
        : `When a current of $${c.I}\\text{ A}$ flows for $${c.t}\\text{ s}$ through an aqueous salt of $${c.m}^{${c.n === 1 ? '+' : `${c.n}+`}}$ (atomic mass $= ${c.M}$, $F = 96500\\text{ C mol}^{-1}$), the mass of $${c.m}$ deposited is:`;
      const sol = `Charge $= \\frac{It}{96500} = \\frac{${c.I}\\times ${c.t}}{96500} = ${fmt(Fcount, 2)}\\text{ F}$. Mass $w = \\frac{M}{n} \\times \\text{Faradays} = \\frac{${c.M}}{${c.n}} \\times ${fmt(Fcount, 2)} = ${fmt(w, 2)}\\text{ g}$.`;
      if (c.num) out.push(buildNum({ id: `${cid}-g7-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: w, solution: sol }));
      else out.push(buildMcq({ id: `${cid}-g7-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(w, 'g', [0.5, 2, 1.5, 3]), solution: sol }));
    });

    // --- Generator 8: Faraday's Second Law (Cells in Series) (8 cases, 1 num) ---
    const far2Cases = [
      { m1: '\\text{Ag}', E1: 108, w1: 10.8, m2: '\\text{Cu}', E2: 31.75, num: false },
      { m1: '\\text{Ag}', E1: 108, w1: 21.6, m2: '\\text{Al}', E2: 9, num: true },
      { m1: '\\text{Cu}', E1: 32, w1: 6.4, m2: '\\text{Ag}', E2: 108, num: false },
      { m1: '\\text{Zn}', E1: 32.5, w1: 6.5, m2: '\\text{Mg}', E2: 12, num: false },
      { m1: '\\text{Al}', E1: 9, w1: 2.7, m2: '\\text{Ca}', E2: 20, num: false },
      { m1: '\\text{Ag}', E1: 108, w1: 5.4, m2: '\\text{Zn}', E2: 32.5, num: false },
      { m1: '\\text{Cu}', E1: 32, w1: 16, m2: '\\text{Al}', E2: 9, num: false },
      { m1: '\\text{Ca}', E1: 20, w1: 4, m2: '\\text{Ag}', E2: 108, num: false }
    ];
    far2Cases.forEach((c, i) => {
      const tag = nextTag();
      const w2 = (c.w1 * c.E2) / c.E1;
      const q = c.num
        ? `Two electrolytic cells containing salts of $${c.m1}$ ($E = ${c.E1}$) and $${c.m2}$ ($E = ${c.E2}$) are connected in series. If $${c.w1}\\text{ g}$ of $${c.m1}$ is deposited, calculate the mass (in $\\text{g}$) of $${c.m2}$ deposited.`
        : `When the same quantity of electricity is passed through cells in series containing $${c.m1}$ ($E = ${c.E1}$) and $${c.m2}$ ($E = ${c.E2}$), $${c.w1}\\text{ g}$ of $${c.m1}$ is deposited. The mass of $${c.m2}$ deposited is:`;
      const sol = `By Faraday\'s second law, $\\frac{w_1}{E_1} = \\frac{w_2}{E_2} \\implies w_2 = \\frac{${c.w1} \\times ${c.E2}}{${c.E1}} = ${fmt(w2, 2)}\\text{ g}$.`;
      if (c.num) out.push(buildNum({ id: `${cid}-g8-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: w2, solution: sol }));
      else out.push(buildMcq({ id: `${cid}-g8-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(w2, 'g', [0.5, 2, 1.5, 3]), solution: sol }));
    });

    // --- Generator 9: Conductance, Cell Constant & Molar Conductivity (9 cases, 2 num) ---
    const condCases = [
      { kind: 'lm', k: 0.025, M: 0.2, num: false },
      { kind: 'lm', k: 0.012, M: 0.1, num: true },
      { kind: 'lm', k: 0.005, M: 0.02, num: false },
      { kind: 'lm', k: 0.015, M: 0.05, num: false },
      { kind: 'lm', k: 0.0024, M: 0.01, num: false },
      { kind: 'cell', R: 50, Gstar: 0.5, M: 0.1, num: true },     // k = 0.01, Lm = 100
      { kind: 'cell', R: 100, Gstar: 1.2, M: 0.05, num: false },  // k = 0.012, Lm = 240
      { kind: 'cell', R: 200, Gstar: 0.8, M: 0.02, num: false },  // k = 0.004, Lm = 200
      { kind: 'cell', R: 40, Gstar: 0.6, M: 0.1, num: false }     // k = 0.015, Lm = 150
    ];
    condCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.kind === 'lm') {
        const Lm = (1000 * c.k) / c.M;
        const q = c.num
          ? `The conductivity of a $${c.M}\\text{ M}$ electrolyte solution is $${c.k}\\text{ S cm}^{-1}$. Calculate its molar conductivity $\\Lambda_m$ (in $\\text{S cm}^2\\text{ mol}^{-1}$).`
          : `If the conductivity of a $${c.M}\\text{ M}$ solution is $${c.k}\\text{ S cm}^{-1}$, its molar conductivity $\\Lambda_m$ is:`;
        const sol = `$\\Lambda_m = \\frac{1000\\,\\kappa}{M} = \\frac{1000 \\times ${c.k}}{${c.M}} = ${fmt(Lm)}\\text{ S cm}^2\\text{ mol}^{-1}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g9-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: Lm, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g9-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${fmt(Lm)}\\text{ S cm}^2\\text{ mol}^{-1}$`, distractors: [`$${fmt(Lm * 0.5)}\\text{ S cm}^2\\text{ mol}^{-1}$`, `$${fmt(Lm * 2)}\\text{ S cm}^2\\text{ mol}^{-1}$`, `$${fmt(Lm * 1.5)}\\text{ S cm}^2\\text{ mol}^{-1}$`], solution: sol }));
      } else {
        const k = c.Gstar / c.R;
        const Lm = (1000 * k) / c.M;
        const q = c.num
          ? `A conductivity cell of cell constant $${c.Gstar}\\text{ cm}^{-1}$ filled with $${c.M}\\text{ M KCl}$ has a resistance of $${c.R}\\,\\Omega$. Calculate the molar conductivity $\\Lambda_m$ (in $\\text{S cm}^2\\text{ mol}^{-1}$).`
          : `The resistance of a $${c.M}\\text{ M}$ solution in a cell of cell constant $${c.Gstar}\\text{ cm}^{-1}$ is $${c.R}\\,\\Omega$. Its molar conductivity is:`;
        const sol = `$\\kappa = \\frac{G^*}{R} = \\frac{${c.Gstar}}{${c.R}} = ${fmt(k, 4)}\\text{ S cm}^{-1}$. Then $\\Lambda_m = \\frac{1000\\kappa}{M} = ${fmt(Lm)}\\text{ S cm}^2\\text{ mol}^{-1}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g9-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: Lm, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g9-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, correct: `$${fmt(Lm)}\\text{ S cm}^2\\text{ mol}^{-1}$`, distractors: [`$${fmt(Lm * 0.5)}\\text{ S cm}^2\\text{ mol}^{-1}$`, `$${fmt(Lm * 2)}\\text{ S cm}^2\\text{ mol}^{-1}$`, `$${fmt(Lm * 1.5)}\\text{ S cm}^2\\text{ mol}^{-1}$`], solution: sol }));
      }
    });

    // --- Generator 10: Kohlrausch's Law, α & Ka (8 cases, 2 num) ---
    const kohlCases = [
      { kind: 'lam0', target: '\\text{CH}_3\\text{COOH}', s1: '\\text{CH}_3\\text{COONa}', v1: 91, s2: '\\text{HCl}', v2: 426, s3: '\\text{NaCl}', v3: 126, num: false },
      { kind: 'lam0', target: '\\text{NH}_4\\text{OH}', s1: '\\text{NH}_4\\text{Cl}', v1: 150, s2: '\\text{NaOH}', v2: 248, s3: '\\text{NaCl}', v3: 126, num: true },
      { kind: 'lam0', target: '\\text{HCOOH}', s1: '\\text{HCOONa}', v1: 105, s2: '\\text{HCl}', v2: 426, s3: '\\text{NaCl}', v3: 126, num: false },
      { kind: 'lam0', target: '\\text{AgCl}', s1: '\\text{AgNO}_3', v1: 133, s2: '\\text{KCl}', v2: 150, s3: '\\text{KNO}_3', v3: 145, num: false },
      { kind: 'alpha', Lm: 40, Lm0: 400, num: false },
      { kind: 'alpha', Lm: 19.5, Lm0: 390, num: true },
      { kind: 'Ka', c: 0.01, Lm: 40, Lm0: 400, num: false }, // alpha = 0.1 -> Ka = 0.01*0.01/0.9 = 1.11e-4
      { kind: 'Ka', c: 0.005, Lm: 20, Lm0: 400, num: false } // alpha = 0.05 -> Ka = 0.005*0.0025/0.95 = 1.32e-5
    ];
    kohlCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.kind === 'lam0') {
        const val = c.v1 + c.v2 - c.v3;
        const q = c.num
          ? `Given $\\Lambda_m^\\circ$ values (in $\\text{S cm}^2\\text{ mol}^{-1}$): $${c.s1} = ${c.v1}$, $${c.s2} = ${c.v2}$, and $${c.s3} = ${c.v3}$. Calculate $\\Lambda_m^\\circ(${c.target})$.`
          : `Using Kohlrausch\'s law with $\\Lambda_m^\\circ(${c.s1}) = ${c.v1}$, $\\Lambda_m^\\circ(${c.s2}) = ${c.v2}$, and $\\Lambda_m^\\circ(${c.s3}) = ${c.v3}\\text{ S cm}^2\\text{ mol}^{-1}$, the value of $\\Lambda_m^\\circ(${c.target})$ is:`;
        const sol = `$\\Lambda_m^\\circ(${c.target}) = \\Lambda_m^\\circ(${c.s1}) + \\Lambda_m^\\circ(${c.s2}) - \\Lambda_m^\\circ(${c.s3}) = ${c.v1} + ${c.v2} - ${c.v3} = ${val}\\text{ S cm}^2\\text{ mol}^{-1}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g10-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: val, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g10-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${val}$`, distractors: [`$${c.v1 + c.v2 + c.v3}$`, `$${val - 50}$`, `$${val + 50}$`], solution: sol }));
      } else if (c.kind === 'alpha') {
        const pct = (c.Lm / c.Lm0) * 100;
        const q = c.num
          ? `A weak monobasic acid has $\\Lambda_m = ${c.Lm}$ and $\\Lambda_m^\\circ = ${c.Lm0}\\text{ S cm}^2\\text{ mol}^{-1}$. Calculate its percentage degree of dissociation.`
          : `For a weak acid with $\\Lambda_m = ${c.Lm}$ and $\\Lambda_m^\\circ = ${c.Lm0}\\text{ S cm}^2\\text{ mol}^{-1}$, the percentage dissociation is:`;
        const sol = `$\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^\\circ} = \\frac{${c.Lm}}{${c.Lm0}} = ${fmt(c.Lm / c.Lm0, 3)} = ${fmt(pct, 1)}\\%$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g10-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: pct, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g10-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...pctOptions(pct, [0.5, 2, 1.5, 0.25]), solution: sol }));
      } else {
        const a = c.Lm / c.Lm0;
        const Ka = (c.c * a * a) / (1 - a);
        const exp = Math.floor(Math.log10(Ka));
        const coeff = Ka / Math.pow(10, exp);
        const q = `A $${c.c}\\text{ M}$ solution of a weak monobasic acid has $\\Lambda_m = ${c.Lm}$ and $\\Lambda_m^\\circ = ${c.Lm0}\\text{ S cm}^2\\text{ mol}^{-1}$. Its dissociation constant $K_a$ is:`;
        const sol = `$\\alpha = \\frac{${c.Lm}}{${c.Lm0}} = ${fmt(a, 2)}$. $K_a = \\frac{c\\alpha^2}{1 - \\alpha} = \\frac{${c.c}(${fmt(a, 2)})^2}{${fmt(1 - a, 2)}} = ${fmt(coeff, 2)} \\times 10^{${exp}}$.`;
        out.push(buildMcq({
          id: `${cid}-g10-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q,
          correct: `$${fmt(coeff, 2)} \\times 10^{${exp}}$`,
          distractors: [`$${fmt(coeff * 2, 2)} \\times 10^{${exp}}$`, `$${fmt(coeff, 2)} \\times 10^{${exp - 1}}$`, `$${fmt(coeff, 2)} \\times 10^{${exp + 1}}$`],
          solution: sol
        }));
      }
    });

    return out;
  },

  // =========================================================================
  // 7. CHEMICAL KINETICS (chem-kinetics)
  // =========================================================================
  'chem-kinetics': () => {
    const out = [];
    const cid = 'chem-kinetics';
    let idx = 0;
    const nextTag = () => shiftForIndex(idx++);

    // --- 18 Hand-crafted 2026/2025 Conceptual / NCERT / Statement / Trap MCQs ---
    pushHandcrafted(out, cid, [
      {
        diff: 'Easy',
        q: 'Which statement correctly distinguishes the order of a reaction from its molecularity?',
        a: 'Order is an experimental quantity that can be zero, fractional, or negative, whereas molecularity is a theoretical positive integer defined only for an elementary step.',
        d: [
          'Molecularity can be zero or fractional, whereas order is always a positive integer.',
          'Order and molecularity are always identical for every complex multi-step reaction.',
          'Order is determined directly from the balanced overall stoichiometric equation.'
        ],
        s: 'Molecularity equals the number of colliding species in a single elementary step ($1, 2$, or rarely $3$). Order is experimentally determined from the rate law and applies to both elementary and complex reactions.'
      },
      {
        diff: 'Easy',
        q: 'Acid-catalyzed hydrolysis of ethyl acetate ($\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+} \\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH}$) and inversion of cane sugar are classic examples of:',
        a: 'Pseudo-first-order reactions (molecularity $= 2$, order $= 1$)',
        d: [
          'Zero-order reactions (molecularity $= 0$, order $= 0$)',
          'Second-order elementary reactions (molecularity $= 2$, order $= 2$)',
          'Unimolecular first-order reactions (molecularity $= 1$, order $= 1$)'
        ],
        s: 'Because $\\text{H}_2\\text{O}$ is present in huge excess, its concentration remains practically constant during the reaction, reducing the apparent rate law to first order.'
      },
      {
        diff: 'Easy',
        q: 'Thermal decomposition of gaseous ammonia ($\\text{NH}_3$) on a hot platinum surface at high pressure follows which reaction order?',
        a: 'Zero order',
        d: ['First order', 'Second order', 'Half order'],
        s: 'At high pressure, the Pt catalyst surface becomes completely saturated with adsorbed $\\text{NH}_3$, so further increasing $[\\text{NH}_3]$ has no effect on rate (zero-order kinetics).'
      },
      {
        diff: 'Easy',
        q: 'All natural and artificial radioactive nuclear decays strictly follow:',
        a: 'First-order kinetics',
        d: ['Zero-order kinetics', 'Second-order kinetics', 'Third-order kinetics'],
        s: 'The rate of radioactive disintegration is directly proportional to the number of undecayed nuclei ($-dN/dt = \\lambda N$), making every radioactive decay first order with constant half-life.'
      },
      {
        diff: 'Moderate',
        q: 'For a reaction $A \\to \\text{Products}$, a plot of $\\frac{1}{[A]}$ versus time $t$ yields a straight line with positive slope $+k$. The order of the reaction is:',
        a: 'Second order',
        d: ['Zero order', 'First order', 'Half order'],
        s: 'Integrated rate laws: Zero order $[A] = [A]_0 - kt$; First order $\\ln[A] = \\ln[A]_0 - kt$; Second order $\\frac{1}{[A]} = \\frac{1}{[A]_0} + kt$ (linear in $1/[A]$ vs $t$ with slope $+k$).'
      },
      {
        diff: 'Moderate',
        q: 'Statement I: A positive catalyst accelerates a chemical reaction by providing an alternate reaction pathway of lower activation energy ($E_a$).\nStatement II: A catalyst alters the enthalpy of reaction ($\\Delta H$) and shifts the equilibrium constant ($K$) in favour of products.',
        a: 'Statement I is true, but Statement II is false.',
        d: [
          'Both Statement I and Statement II are true.',
          'Statement I is false, but Statement II is true.',
          'Both Statement I and Statement II are false.'
        ],
        s: 'A catalyst lowers $E_a$ of both forward and reverse steps equally, speeding up equilibrium attainment without changing $\\Delta H$, $\\Delta G$, or $K_{\\text{eq}}$.'
      },
      {
        diff: 'Easy',
        q: 'In collision theory, the rate of a bimolecular reaction is expressed as $\\text{Rate} = P Z_{AB} e^{-E_a / RT}$. Here the factor $P$ represents:',
        a: 'the steric (probability) factor accounting for proper spatial orientation of colliding molecules.',
        d: [
          'the total pressure of the gaseous reaction mixture.',
          'the fraction of molecules possessing kinetic energy $\\ge E_a$.',
          'the total collision frequency per unit volume.'
        ],
        s: 'Only collisions having BOTH sufficient kinetic energy ($\\ge E_a$, Boltzmann factor $e^{-E_a/RT}$) AND proper molecular orientation (steric factor $P$) lead to product formation.'
      },
      {
        diff: 'Moderate',
        q: 'When the temperature of a gaseous reaction increases from $T_1$ to $T_2$ ($T_2 > T_1$), the Maxwell-Boltzmann energy distribution curve:',
        a: 'shifts its peak to higher energy and lowers in height, significantly increasing the shaded area beyond $E_a$.',
        d: [
          'shifts its peak to lower energy and becomes taller and narrower.',
          'shifts the activation energy $E_a$ value to the left.',
          'increases the total area under the entire curve.'
        ],
        s: 'Total area under the curve stays constant ($= 1$), and $E_a$ stays fixed; the curve broadens and shifts right, markedly increasing the fraction $e^{-E_a/RT}$ of molecules exceeding $E_a$.'
      },
      {
        diff: 'Moderate',
        q: 'In the Arrhenius equation $k = A e^{-E_a / RT}$, as $T \\to \\infty$ (or when $E_a = 0$), the rate constant $k$ approaches:',
        a: '$A$ (the pre-exponential frequency factor, having the same units as $k$)',
        d: ['Zero', '$\\infty$', '$1\\text{ s}^{-1}$ for every reaction order'],
        s: 'When $T \\to \\infty$ or $E_a = 0$, $e^{-E_a/RT} \\to e^0 = 1$, so $k \\to A$. Since $e^{-E_a/RT}$ is dimensionless, $A$ carries the exact same units as $k$.'
      },
      {
        diff: 'Easy',
        q: 'For a reversible reaction $A \\rightleftharpoons B$ with enthalpy change $\\Delta H = E_{a,f} - E_{a,b}$, if the forward reaction is ENDOTHERMIC ($\\Delta H > 0$), then:',
        a: '$E_{a,f} > E_{a,b}$ (specifically $E_{a,f} > \\Delta H$)',
        d: ['$E_{a,f} < E_{a,b}$', '$E_{a,f} = E_{a,b}$', '$E_{a,b} > E_{a,f} + \\Delta H$'],
        s: 'Since $\\Delta H = E_{a,f} - E_{a,b} > 0$, the activation energy of the forward step must exceed that of the backward step ($E_{a,f} = E_{a,b} + \\Delta H > E_{a,b}$).'
      },
      {
        diff: 'Moderate',
        q: 'Statement I: A zero-order reaction reaches $100\\%$ completion in a finite time $t_{100\\%} = [A]_0 / k = 2t_{1/2}$.\nStatement II: A first-order reaction theoretically requires infinite time to reach $100\\%$ completion.',
        a: 'Both Statement I and Statement II are true.',
        d: [
          'Statement I is true, but Statement II is false.',
          'Statement I is false, but Statement II is true.',
          'Both Statement I and Statement II are false.'
        ],
        s: 'For zero order, $[A]_t = [A]_0 - kt = 0$ at $t = [A]_0/k = 2t_{1/2}$. For first order, $[A]_t = [A]_0 e^{-kt}$ decays exponentially and reaches zero only as $t \\to \\infty$.'
      },
      {
        diff: 'Moderate',
        q: 'The reaction $2\\text{NO}_2(g) + \\text{F}_2(g) \\to 2\\text{NO}_2\\text{F}(g)$ proceeds via:\nStep 1 (slow): $\\text{NO}_2 + \\text{F}_2 \\to \\text{NO}_2\\text{F} + \\text{F}$\nStep 2 (fast): $\\text{NO}_2 + \\text{F} \\to \\text{NO}_2\\text{F}$\nThe experimental rate law is:',
        a: '$\\text{Rate} = k[\\text{NO}_2][\\text{F}_2]$',
        d: [
          '$\\text{Rate} = k[\\text{NO}_2]^2[\\text{F}_2]$',
          '$\\text{Rate} = k[\\text{NO}_2][\\text{F}]$',
          '$\\text{Rate} = k[\\text{NO}_2\\text{F}]^2$'
        ],
        s: 'In a multi-step mechanism, the slowest elementary step is the rate-determining step (RDS). Thus $\\text{Rate} = k[\\text{NO}_2][\\text{F}_2]$.'
      },
      {
        diff: 'Easy',
        q: 'Which of the following plots is a horizontal straight line parallel to the concentration axis for a first-order reaction?',
        a: '$t_{1/2}$ versus $[A]_0$',
        d: ['$\\text{Rate}$ versus $[A]$', '$\\ln[A]$ versus $t$', '$[A]$ versus $t$'],
        s: 'For a first-order reaction, $t_{1/2} = \\frac{0.693}{k}$ is completely independent of initial concentration $[A]_0$, giving a horizontal line.'
      },
      {
        diff: 'Moderate',
        q: 'In the Arrhenius equation $k = A e^{-E_a/RT}$, the Boltzmann factor $e^{-E_a/RT}$ physically represents:',
        a: 'the fraction of reactant molecules having kinetic energy equal to or greater than the activation energy $E_a$.',
        d: [
          'the total number of collisions per second per litre.',
          'the ratio of forward to backward rate constants.',
          'the steric probability factor for proper orientation.'
        ],
        s: 'From Maxwell-Boltzmann statistics, $e^{-E_a/RT} = N_E / N_T$ is the fraction of molecules possessing energy $\\ge E_a$.'
      },
      {
        diff: 'Hard',
        q: 'A reactant $A$ undergoes two parallel first-order reactions: $A \\xrightarrow{k_1} B$ and $A \\xrightarrow{k_2} C$. The effective rate constant for disappearance of $A$ and the molar ratio $[B]/[C]$ at any time are respectively:',
        a: '$k_{\\text{eff}} = k_1 + k_2$ and $[B]/[C] = k_1 / k_2$',
        d: [
          '$k_{\\text{eff}} = k_1 k_2 / (k_1 + k_2)$ and $[B]/[C] = k_1 / k_2$',
          '$k_{\\text{eff}} = k_1 + k_2$ and $[B]/[C] = k_2 / k_1$',
          '$k_{\\text{eff}} = |k_1 - k_2|$ and $[B]/[C] = k_1 / k_2$'
        ],
        s: '$-\\frac{d[A]}{dt} = (k_1 + k_2)[A] \\implies k_{\\text{eff}} = k_1 + k_2$. Since $d[B]/dt = k_1[A]$ and $d[C]/dt = k_2[A]$, $\\frac{[B]}{[C]} = \\frac{k_1}{k_2}$.'
      },
      {
        diff: 'Hard',
        q: 'For a gas-phase first-order decomposition $A(g) \\to B(g) + C(g)$ in a rigid vessel starting with pure $A$ at initial pressure $P_i$, if total pressure at time $t$ is $P_t$, the rate constant $k$ is:',
        a: '$k = \\frac{2.303}{t}\\log\\left(\\frac{P_i}{2P_i - P_t}\\right)$',
        d: [
          '$k = \\frac{2.303}{t}\\log\\left(\\frac{P_i}{P_t}\\right)$',
          '$k = \\frac{2.303}{t}\\log\\left(\\frac{P_i}{P_i - P_t}\\right)$',
          '$k = \\frac{2.303}{t}\\log\\left(\\frac{2P_i}{P_t}\\right)$'
        ],
        s: 'At time $t$: $P_A = P_i - x$, $P_B = x$, $P_C = x$, so $P_t = P_i + x \\implies x = P_t - P_i$ and $P_A = 2P_i - P_t$. Substituting into $k = \\frac{2.303}{t}\\log(P_i / P_A)$ gives the result.'
      },
      {
        diff: 'Easy',
        q: 'For which reaction order are the units of the rate constant ($k$) identical to the units of the rate of reaction ($\\text{mol L}^{-1}\\text{ s}^{-1}$)?',
        a: 'Zero order ($n = 0$)',
        d: ['First order ($n = 1$)', 'Second order ($n = 2$)', 'Half order ($n = 0.5$)'],
        s: 'Units of $k$ are $\\text{mol}^{1-n}\\text{ L}^{n-1}\\text{ s}^{-1}$. Setting $n = 0$ gives $\\text{mol L}^{-1}\\text{ s}^{-1}$, identical to rate.'
      },
      {
        diff: 'Moderate',
        q: 'For the reaction $2\\text{NO}(g) + \\text{O}_2(g) \\to 2\\text{NO}_2(g)$, the observed rate slightly decreases as temperature increases. This corresponds to:',
        a: 'an apparent negative activation energy arising from an exothermic rapid pre-equilibrium step.',
        d: [
          'a violation of conservation of energy.',
          'zero-order kinetics with respect to $\\text{NO}$.',
          'an infinitely large frequency factor $A$.'
        ],
        s: 'Elementary steps always have $E_a \\ge 0$, but complex reactions involving a fast exothermic pre-equilibrium ($2\\text{NO} \\rightleftharpoons \\text{N}_2\\text{O}_2$, $\\Delta H < 0$) can exhibit negative apparent $E_a = E_{a2} + \\Delta H < 0$.'
      }
    ]);

    // --- Generator 1: Stoichiometric Rate Relations (9 cases, 2 num) ---
    const stoichCases = [
      { rxn: '\\text{N}_2 + 3\\text{H}_2 \\to 2\\text{NH}_3', givenSp: '\\text{H}_2', gC: 3, gRate: 0.6, askSp: '\\text{NH}_3', aC: 2, verb: 'formation', num: false },
      { rxn: '2\\text{N}_2\\text{O}_5 \\to 4\\text{NO}_2 + \\text{O}_2', givenSp: '\\text{N}_2\\text{O}_5', gC: 2, gRate: 0.4, askSp: '\\text{NO}_2', aC: 4, verb: 'appearance', num: true },
      { rxn: '2\\text{N}_2\\text{O}_5 \\to 4\\text{NO}_2 + \\text{O}_2', givenSp: '\\text{NO}_2', gC: 4, gRate: 1.2, askSp: '\\text{O}_2', aC: 1, verb: 'appearance', num: false },
      { rxn: '4\\text{NH}_3 + 5\\text{O}_2 \\to 4\\text{NO} + 6\\text{H}_2\\text{O}', givenSp: '\\text{NH}_3', gC: 4, gRate: 0.8, askSp: '\\text{H}_2\\text{O}', aC: 6, verb: 'formation', num: true },
      { rxn: '4\\text{NH}_3 + 5\\text{O}_2 \\to 4\\text{NO} + 6\\text{H}_2\\text{O}', givenSp: '\\text{O}_2', gC: 5, gRate: 1.5, askSp: '\\text{NO}', aC: 4, verb: 'appearance', num: false },
      { rxn: '2\\text{A} + 3\\text{B} \\to 4\\text{C}', givenSp: '\\text{A}', gC: 2, gRate: 0.5, askSp: '\\text{B}', aC: 3, verb: 'disappearance', num: false },
      { rxn: '5\\text{Br}^- + \\text{BrO}_3^- + 6\\text{H}^+ \\to 3\\text{Br}_2 + 3\\text{H}_2\\text{O}', givenSp: '\\text{H}^+', gC: 6, gRate: 1.8, askSp: '\\text{Br}_2', aC: 3, verb: 'formation', num: false },
      { rxn: '2\\text{SO}_2 + \\text{O}_2 \\to 2\\text{SO}_3', givenSp: '\\text{SO}_2', gC: 2, gRate: 0.9, askSp: '\\text{O}_2', aC: 1, verb: 'disappearance', num: false },
      { rxn: '\\text{N}_2 + 3\\text{H}_2 \\to 2\\text{NH}_3', givenSp: '\\text{NH}_3', gC: 2, gRate: 0.5, askSp: '\\text{H}_2', aC: 3, verb: 'disappearance', num: false }
    ];
    stoichCases.forEach((c, i) => {
      const tag = nextTag();
      const ans = (c.gRate * c.aC) / c.gC;
      const q = c.num
        ? `For the reaction $${c.rxn}$, if the rate of change of $${c.givenSp}$ is $${c.gRate}\\text{ mol L}^{-1}\\text{ s}^{-1}$, calculate the rate of ${c.verb} of $${c.askSp}$ (in $\\text{mol L}^{-1}\\text{ s}^{-1}$).`
        : `For $${c.rxn}$, if the magnitude of rate of change of $${c.givenSp}$ is $${c.gRate}\\text{ mol L}^{-1}\\text{ s}^{-1}$, the rate of ${c.verb} of $${c.askSp}$ is:`;
      const sol = `$\\text{Rate} = \\frac{1}{${c.gC}}\\left|\\frac{d[${c.givenSp}]}{dt}\\right| = \\frac{1}{${c.aC}}\\left|\\frac{d[${c.askSp}]}{dt}\\right| \\implies \\text{Rate}(${c.askSp}) = \\frac{${c.aC}}{${c.gC}} \\times ${c.gRate} = ${fmt(ans, 2)}\\text{ mol L}^{-1}\\text{ s}^{-1}$.`;
      if (c.num) out.push(buildNum({ id: `${cid}-g1-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: ans, solution: sol }));
      else out.push(buildMcq({ id: `${cid}-g1-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(ans, 'M/s', [0.5, 2, 1.5, 0.25]), solution: sol }));
    });

    // --- Generator 2: Order & Rate Scaling from Initial Rate Data (9 cases, 2 num) ---
    const ordCases = [
      { x: 1, y: 2, fA: 2, fB: 2, ask: 'factor', num: false },
      { x: 2, y: 1, fA: 3, fB: 2, ask: 'factor', num: true },
      { x: 1, y: 1, fA: 2, fB: 3, ask: 'factor', num: false },
      { x: 2, y: 0, fA: 4, fB: 3, ask: 'factor', num: false },
      { x: 2, y: 1, fA: 2, fB: 0.5, ask: 'factor', num: false },
      { kind: 'find', m1: 2, r1: 4, m2: 2, r2: 2, ord: 3, num: true },   // x=2, y=1 -> overall 3
      { kind: 'find', m1: 2, r1: 2, m2: 3, r2: 9, ord: 3, num: false },  // x=1, y=2 -> overall 3
      { kind: 'find', m1: 2, r1: 8, m2: 2, r2: 1, ord: 3, num: false },  // x=3, y=0 -> overall 3
      { kind: 'find', m1: 4, r1: 2, m2: 2, r2: 4, ord: 2.5, num: false } // x=0.5, y=2 -> overall 2.5
    ];
    ordCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.kind === 'find') {
        const x = Math.log(c.r1) / Math.log(c.m1);
        const y = Math.log(c.r2) / Math.log(c.m2);
        const tot = x + y;
        const q = c.num
          ? `For the reaction $A + B \\to \\text{Products}$, increasing $[A]$ by $${c.m1}$ times (keeping $[B]$ constant) increases the rate by $${c.r1}$ times, while increasing $[B]$ by $${c.m2}$ times (keeping $[A]$ constant) increases the rate by $${c.r2}$ times. Find the overall order of the reaction.`
          : `In a reaction $A + B \\to P$, multiplying $[A]$ by $${c.m1}$ increases the rate $${c.r1}$-fold (at constant $[B]$), and multiplying $[B]$ by $${c.m2}$ changes the rate $${c.r2}$-fold (at constant $[A]$). The overall order of the reaction is:`;
        const sol = `$${c.m1}^x = ${c.r1} \\implies x = ${fmt(x, 1)}$, and $${c.m2}^y = ${c.r2} \\implies y = ${fmt(y, 1)}$. Overall order $= x + y = ${fmt(tot, 1)}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g2-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: tot, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g2-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${fmt(tot, 1)}$`, distractors: [`$${fmt(tot - 1, 1)}$`, `$${fmt(tot + 1, 1)}$`, `$${fmt(tot + 0.5, 1)}$`], solution: sol }));
      } else {
        const factor = Math.pow(c.fA, c.x) * Math.pow(c.fB, c.y);
        const q = c.num
          ? `For a reaction with rate law $\\text{Rate} = k[A]^{${c.x}}[B]^{${c.y}}$, if $[A]$ is changed by a factor of $${c.fA}$ and $[B]$ by a factor of $${c.fB}$, by what factor does the rate change?`
          : `For the rate law $\\text{Rate} = k[A]^{${c.x}}[B]^{${c.y}}$, if $[A]$ is multiplied by $${c.fA}$ and $[B]$ by $${c.fB}$, the reaction rate becomes:`;
        const sol = `$\\frac{r_2}{r_1} = (${c.fA})^{${c.x}} (${c.fB})^{${c.y}} = ${fmt(factor)}$ times.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g2-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: factor, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g2-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${fmt(factor)}$ times`, distractors: [factor * 2, factor / 2, factor * 4, factor + 2, factor + 4].map(v => `$${fmt(v)}$ times`), solution: sol }));
      }
    });

    // --- Generator 3: Units of Rate Constant k (8 cases, MCQs) ---
    const unitCases = [
      { n: 0, u: '\\text{mol L}^{-1}\\text{ s}^{-1}', ask: 'unit' },
      { n: 1, u: '\\text{s}^{-1}', ask: 'unit' },
      { n: 2, u: '\\text{L mol}^{-1}\\text{ s}^{-1}', ask: 'unit' },
      { n: 3, u: '\\text{L}^2\\text{ mol}^{-2}\\text{ s}^{-1}', ask: 'unit' },
      { n: 0.5, u: '\\text{mol}^{1/2}\\text{ L}^{-1/2}\\text{ s}^{-1}', ask: 'order' },
      { n: 1.5, u: '\\text{L}^{1/2}\\text{ mol}^{-1/2}\\text{ s}^{-1}', ask: 'order' },
      { n: 2, u: '\\text{atm}^{-1}\\text{ s}^{-1}', ask: 'order_p' },
      { n: 3, u: '\\text{atm}^{-2}\\text{ s}^{-1}', ask: 'order_p' }
    ];
    const allUnits = ['\\text{mol L}^{-1}\\text{ s}^{-1}', '\\text{s}^{-1}', '\\text{L mol}^{-1}\\text{ s}^{-1}', '\\text{L}^2\\text{ mol}^{-2}\\text{ s}^{-1}', '\\text{L}^3\\text{ mol}^{-3}\\text{ s}^{-1}'];
    unitCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.ask === 'unit') {
        const q = `The units of the rate constant $k$ for a reaction of order $n = ${c.n}$ (with concentration in $\\text{mol L}^{-1}$ and time in $\\text{s}$) are:`;
        const sol = `Using $(\\text{mol L}^{-1})^{1-n}\\text{ s}^{-1}$ for $n = ${c.n}$ gives $${c.u}$.`;
        const d = allUnits.filter(x => x !== c.u).slice(0, 3).map(x => `$${x}$`);
        out.push(buildMcq({ id: `${cid}-g3-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${c.u}$`, distractors: d, solution: sol }));
      } else {
        const q = `If the rate constant $k$ of a reaction has units $${c.u}$, the overall order of the reaction is:`;
        const formula = c.ask === 'order_p' ? '$\\text{atm}^{1-n}\\text{ s}^{-1}$' : '$(\\text{mol L}^{-1})^{1-n}\\text{ s}^{-1}$';
        const sol = `Comparing with ${formula} gives $1 - n = ${fmt(1 - c.n, 1)} \\implies n = ${c.n}$.`;
        const pool = [0, 0.5, 1, 1.5, 2, 2.5, 3].filter(x => x !== c.n).slice(0, 3).map(x => `$${x}$`);
        out.push(buildMcq({ id: `${cid}-g3-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${c.n}$`, distractors: pool, solution: sol }));
      }
    });

    // --- Generator 4: Zero-Order Kinetics (9 cases, 3 num) ---
    const zCases = [
      { ask: 't12', A0: 0.4, k: 0.02, num: false },      // t1/2 = 10 s
      { ask: 't12', A0: 0.6, k: 0.015, num: true },      // t1/2 = 20 s
      { ask: 't100', A0: 0.5, k: 0.01, num: false },     // t100 = 50 s
      { ask: 't100', A0: 0.8, k: 0.02, num: true },      // t100 = 40 s
      { ask: 'At', A0: 0.5, k: 0.02, t: 10, num: false }, // At = 0.3 M
      { ask: 'At', A0: 1.0, k: 0.04, t: 15, num: true },  // At = 0.4 M
      { ask: 'k', A0: 0.8, At: 0.2, t: 30, num: false },  // k = 0.02 M/s
      { ask: 't_pct', t12: 20, pct: 75, num: false },     // t75 = 1.5 * t1/2 = 30 min
      { ask: 't_pct', t12: 40, pct: 100, num: false }     // t100 = 2 * t1/2 = 80 min
    ];
    zCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.ask === 't12') {
        const t12 = c.A0 / (2 * c.k);
        const q = c.num
          ? `A zero-order reaction has initial reactant concentration $[A]_0 = ${c.A0}\\text{ M}$ and rate constant $k = ${c.k}\\text{ M s}^{-1}$. Calculate its half-life (in $\\text{s}$).`
          : `For a zero-order reaction with $[A]_0 = ${c.A0}\\text{ M}$ and $k = ${c.k}\\text{ M s}^{-1}$, the half-life $t_{1/2}$ is:`;
        const sol = `For zero order, $t_{1/2} = \\frac{[A]_0}{2k} = \\frac{${c.A0}}{2(${c.k})} = ${fmt(t12)}\\text{ s}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: t12, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(t12, 's', [0.5, 2, 1.5, 4]), solution: sol }));
      } else if (c.ask === 't100') {
        const t100 = c.A0 / c.k;
        const q = c.num
          ? `Calculate the time (in $\\text{s}$) required for $100\\%$ completion of a zero-order reaction with $[A]_0 = ${c.A0}\\text{ M}$ and $k = ${c.k}\\text{ M s}^{-1}$.`
          : `A zero-order reaction starts with $[A]_0 = ${c.A0}\\text{ M}$ and $k = ${c.k}\\text{ M s}^{-1}$. The time for complete consumption of $A$ is:`;
        const sol = `$t_{100\\%} = \\frac{[A]_0}{k} = \\frac{${c.A0}}{${c.k}} = ${fmt(t100)}\\text{ s}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: t100, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(t100, 's', [0.5, 2, 1.5, 0.25]), solution: sol }));
      } else if (c.ask === 'At') {
        const At = c.A0 - c.k * c.t;
        const q = c.num
          ? `A zero-order reaction has $[A]_0 = ${c.A0}\\text{ M}$ and $k = ${c.k}\\text{ M s}^{-1}$. Calculate the concentration of $A$ (in $\\text{M}$) remaining after $${c.t}\\text{ s}$.`
          : `For a zero-order reaction ($[A]_0 = ${c.A0}\\text{ M}$, $k = ${c.k}\\text{ M s}^{-1}$), the concentration $[A]$ left after $${c.t}\\text{ s}$ is:`;
        const sol = `$[A]_t = [A]_0 - kt = ${c.A0} - (${c.k})(${c.t}) = ${fmt(At, 2)}\\text{ M}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: At, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(At, 'M', [0.5, 2, 1.5, 0.25]), solution: sol }));
      } else if (c.ask === 'k') {
        const k = (c.A0 - c.At) / c.t;
        const q = `In a zero-order reaction, $[A]$ drops from $${c.A0}\\text{ M}$ to $${c.At}\\text{ M}$ in $${c.t}\\text{ s}$. The rate constant $k$ is:`;
        const sol = `$k = \\frac{[A]_0 - [A]_t}{t} = \\frac{${c.A0} - ${c.At}}{${c.t}} = ${fmt(k, 3)}\\text{ M s}^{-1}$.`;
        out.push(buildMcq({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(k, 'M/s', [0.5, 2, 1.5, 0.25], 3), solution: sol }));
      } else {
        const t = (c.pct / 50) * c.t12;
        const q = `The half-life of a zero-order reaction is $${c.t12}\\text{ min}$. The time required for $${c.pct}\\%$ completion of the reaction is:`;
        const sol = `In a zero-order reaction, time is directly proportional to fraction completed: $t_{${c.pct}\\%} = \\frac{${c.pct}}{50} \\times t_{1/2} = ${fmt(t)}\\text{ min}$.`;
        out.push(buildMcq({ id: `${cid}-g4-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(t, 'min', [0.5, 2, 1.33, 0.75]), solution: sol }));
      }
    });

    // --- Generator 5: First-Order Kinetics (k, t1/2, fraction left) (9 cases, 3 num) ---
    const foCases = [
      { ask: 't12', k: 0.0693, unit: 's', num: false },       // t1/2 = 10 s
      { ask: 't12', k: 0.03465, unit: 'min', num: true },     // t1/2 = 20 min
      { ask: 'k', t12: 69.3, unit: 's', num: false },         // k = 0.01 s^-1
      { ask: 'rem', A0: 80, t12: 10, t: 30, num: true },      // 80 / 8 = 10 g
      { ask: 'rem', A0: 64, t12: 15, t: 60, num: false },     // 64 / 16 = 4 g
      { ask: 'rem', A0: 100, t12: 20, t: 40, num: false },    // 25 g
      { ask: 't_frac', t12: 12, n: 3, num: true },            // 1/8 left -> 36 min
      { ask: 'k_90', t: 23.03, num: false },                  // 90% complete: k = 2.303/23.03 * 1 = 0.1 min^-1
      { ask: 'k_99', t: 46.06, num: false }                   // 99% complete: k = 2.303/46.06 * 2 = 0.1 min^-1
    ];
    foCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.ask === 't12') {
        const t12 = 0.693 / c.k;
        const q = c.num
          ? `A first-order reaction has rate constant $k = ${c.k}\\text{ ${c.unit}}^{-1}$. Calculate its half-life (in $\\text{${c.unit}}$).`
          : `For a first-order reaction with $k = ${c.k}\\text{ ${c.unit}}^{-1}$, the half-life is:`;
        const sol = `$t_{1/2} = \\frac{0.693}{k} = \\frac{0.693}{${c.k}} = ${fmt(t12)}\\text{ ${c.unit}}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: t12, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(t12, c.unit, [0.5, 2, 1.5, 4]), solution: sol }));
      } else if (c.ask === 'k') {
        const k = 0.693 / c.t12;
        const q = `The half-life of a first-order reaction is $${c.t12}\\text{ s}$. Its rate constant $k$ is:`;
        const sol = `$k = \\frac{0.693}{t_{1/2}} = \\frac{0.693}{${c.t12}} = ${fmt(k, 3)}\\text{ s}^{-1}$.`;
        out.push(buildMcq({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${fmt(k, 3)}\\text{ s}^{-1}$`, distractors: [`$${fmt(k * 2, 3)}\\text{ s}^{-1}$`, `$${fmt(k / 2, 3)}\\text{ s}^{-1}$`, `$${fmt(k * 10, 3)}\\text{ s}^{-1}$`], solution: sol }));
      } else if (c.ask === 'rem') {
        const n = c.t / c.t12;
        const rem = c.A0 / Math.pow(2, n);
        const q = c.num
          ? `A first-order radioactive sample of initial mass $${c.A0}\\text{ g}$ has a half-life of $${c.t12}\\text{ min}$. Calculate the mass (in $\\text{g}$) remaining undecayed after $${c.t}\\text{ min}$.`
          : `Starting with $${c.A0}\\text{ g}$ of a reactant undergoing first-order decay ($t_{1/2} = ${c.t12}\\text{ min}$), the mass left after $${c.t}\\text{ min}$ is:`;
        const sol = `Number of half-lives $n = \\frac{${c.t}}{${c.t12}} = ${n}$. Mass remaining $= \\frac{${c.A0}}{2^{${n}}} = ${fmt(rem)}\\text{ g}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: rem, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(rem, 'g', [0.5, 2, 4, 0.25]), solution: sol }));
      } else if (c.ask === 't_frac') {
        const t = c.n * c.t12;
        const denom = Math.pow(2, c.n);
        const q = `A first-order reaction has $t_{1/2} = ${c.t12}\\text{ min}$. Calculate the time (in $\\text{min}$) required for the reactant concentration to fall to $\\frac{1}{${denom}}$ of its initial value.`;
        const sol = `Since $\\frac{1}{${denom}} = \\left(\\frac{1}{2}\\right)^{${c.n}}$, it takes $n = ${c.n}$ half-lives: $t = ${c.n} \\times ${c.t12} = ${t}\\text{ min}$.`;
        out.push(buildNum({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: t, solution: sol }));
      } else {
        const pct = c.ask === 'k_90' ? 90 : 99;
        const logVal = c.ask === 'k_90' ? 1 : 2;
        const k = (2.303 / c.t) * logVal;
        const q = `A first-order reaction is $${pct}\\%$ complete in $${c.t}\\text{ min}$. Its rate constant $k$ is:`;
        const sol = `$k = \\frac{2.303}{t}\\log\\left(\\frac{100}{${100 - pct}}\\right) = \\frac{2.303}{${c.t}} \\times ${logVal} = ${fmt(k, 2)}\\text{ min}^{-1}$.`;
        out.push(buildMcq({ id: `${cid}-g5-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, correct: `$${fmt(k, 2)}\\text{ min}^{-1}$`, distractors: [`$${fmt(k * 2, 2)}\\text{ min}^{-1}$`, `$${fmt(k / 2, 2)}\\text{ min}^{-1}$`, `$${fmt(k * 5, 2)}\\text{ min}^{-1}$`], solution: sol }));
      }
    });

    // --- Generator 6: First-Order Completion Time Ratios (9 cases, 3 num) ---
    const foRatCases = [
      { p1: 50, t1: 15, p2: 75, mult: 2, num: false },
      { p1: 50, t1: 20, p2: 87.5, mult: 3, num: true },
      { p1: 50, t1: 10, p2: 93.75, mult: 4, num: false },
      { p1: 90, t1: 25, p2: 99, mult: 2, num: true },
      { p1: 90, t1: 15, p2: 99.9, mult: 3, num: false },
      { p1: 50, t1: 12, p2: 99.9, mult: 10, num: true },
      { p1: 75, t1: 30, p2: 50, mult: 0.5, num: false },
      { p1: 99, t1: 40, p2: 90, mult: 0.5, num: false },
      { p1: 75, t1: 24, p2: 87.5, mult: 1.5, num: false }
    ];
    foRatCases.forEach((c, i) => {
      const tag = nextTag();
      const t2 = c.t1 * c.mult;
      const hint = c.p2 === 99.9 && c.p1 === 50 ? ' (Take $\\log 2 = 0.30$)' : '';
      const q = c.num
        ? `A first-order reaction takes $${c.t1}\\text{ min}$ for $${c.p1}\\%$ completion. Calculate the time (in $\\text{min}$) required for $${c.p2}\\%$ completion.${hint}`
        : `For a first-order reaction, if $${c.p1}\\%$ completion takes $${c.t1}\\text{ min}$, the time required for $${c.p2}\\%$ completion is:${hint}`;
      const sol = `For first-order kinetics, $\\frac{t_{${c.p2}\\%}}{t_{${c.p1}\\%}} = \\frac{\\log(100/${fmt(100 - c.p2, 2)})}{\\log(100/${fmt(100 - c.p1, 2)})} = ${c.mult}$. Thus $t_{${c.p2}\\%} = ${c.mult} \\times ${c.t1} = ${fmt(t2)}\\text{ min}$.`;
      if (c.num) out.push(buildNum({ id: `${cid}-g6-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: t2, solution: sol }));
      else out.push(buildMcq({ id: `${cid}-g6-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(t2, 'min', [0.5, 2, 1.5, 0.75]), solution: sol }));
    });

    // --- Generator 7: nth-Order Half-Life Scaling (t1/2 ∝ [A]0^(1-n)) (9 cases, 2 num) ---
    const nthCases = [
      { ask: 'n', c1: 0.1, t1: 40, c2: 0.2, t2: 20, n: 2, num: false },
      { ask: 'n', c1: 0.1, t1: 30, c2: 0.2, t2: 60, n: 0, num: true },
      { ask: 'n', c1: 0.1, t1: 50, c2: 0.4, t2: 50, n: 1, num: false },
      { ask: 'n', c1: 0.1, t1: 80, c2: 0.2, t2: 20, n: 3, num: true },
      { ask: 'n', c1: 0.1, t1: 40, c2: 0.4, t2: 20, n: 1.5, num: false },
      { ask: 't2', n: 2, t1: 60, fC: 3, num: false }, // 60 / 3 = 20 min
      { ask: 't2', n: 2, t1: 25, fC: 0.5, num: false }, // 50 min
      { ask: 't2', n: 3, t1: 80, fC: 2, num: false }, // 80 / 4 = 20 min
      { ask: 't2', n: 0, t1: 15, fC: 4, num: false }  // 15 * 4 = 60 min
    ];
    nthCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.ask === 'n') {
        const q = c.num
          ? `For a reaction $A \\to \\text{Products}$, the half-life is $${c.t1}\\text{ min}$ at $[A]_0 = ${c.c1}\\text{ M}$ and $${c.t2}\\text{ min}$ at $[A]_0 = ${c.c2}\\text{ M}$. Find the order ($n$) of the reaction.`
          : `The half-life of a reaction changes from $${c.t1}\\text{ min}$ to $${c.t2}\\text{ min}$ when initial concentration $[A]_0$ is changed from $${c.c1}\\text{ M}$ to $${c.c2}\\text{ M}$. The order of the reaction is:`;
        const sol = `Using $\\frac{(t_{1/2})_2}{(t_{1/2})_1} = \\left(\\frac{c_2}{c_1}\\right)^{1-n} \\implies \\frac{${c.t2}}{${c.t1}} = \\left(\\frac{${c.c2}}{${c.c1}}\\right)^{1-n} \\implies 1 - n = ${fmt(1 - c.n, 1)} \\implies n = ${c.n}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g7-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: c.n, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g7-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, correct: `$${c.n}$`, distractors: [0, 1, 1.5, 2, 3].filter(x => x !== c.n).slice(0, 3).map(x => `$${x}$`), solution: sol }));
      } else {
        const t2 = c.t1 * Math.pow(c.fC, 1 - c.n);
        const q = `A reaction of order $n = ${c.n}$ has a half-life of $${c.t1}\\text{ min}$. If the initial concentration $[A]_0$ is multiplied by $${c.fC}$, the new half-life will be:`;
        const sol = `Since $t_{1/2} \\propto [A]_0^{1-n}$, $t'_{1/2} = ${c.t1} \\times (${c.fC})^{1 - ${c.n}} = ${fmt(t2)}\\text{ min}$.`;
        out.push(buildMcq({ id: `${cid}-g7-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(t2, 'min', [0.5, 2, 1.5, 4]), solution: sol }));
      }
    });

    // --- Generator 8: Arrhenius Ea from Slope of ln k / log k vs 1/T (9 cases, 3 num) ---
    // R = 8.3 J/mol K explicitly stated so Ea = |slope| * R / 1000 is exact!
    const arrSlopeCases = [
      { kind: 'lnk', B: 5000, num: false },
      { kind: 'lnk', B: 10000, num: true },
      { kind: 'lnk', B: 4000, num: false },
      { kind: 'lnk', B: 8000, num: false },
      { kind: 'exp', B: 6000, num: true },
      { kind: 'exp', B: 12000, num: false },
      { kind: 'logk', slope: -2000, num: false }, // Ea = 2000 * 2.303 * 8.3 / 1000 = 38.23 kJ/mol
      { kind: 'logk', slope: -5000, num: true },  // Ea = 95.57 kJ/mol
      { kind: 'logk', slope: -4000, num: false }  // Ea = 76.46 kJ/mol
    ];
    arrSlopeCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.kind === 'lnk') {
        const Ea = (c.B * 8.3) / 1000;
        const q = c.num
          ? `A plot of $\\ln k$ versus $\\frac{1}{T}$ for a reaction is a straight line with slope $-${c.B}\\text{ K}$. Taking $R = 8.3\\text{ J K}^{-1}\\text{mol}^{-1}$, calculate the activation energy $E_a$ (in $\\text{kJ mol}^{-1}$).`
          : `For a chemical reaction, the slope of the linear plot of $\\ln k$ vs $1/T$ is $-${c.B}\\text{ K}$. Taking $R = 8.3\\text{ J K}^{-1}\\text{mol}^{-1}$, the activation energy $E_a$ is:`;
        const sol = `Slope of $\\ln k$ vs $1/T$ is $-\\frac{E_a}{R} = -${c.B} \\implies E_a = ${c.B} \\times 8.3 = ${fmt(Ea, 2)}\\text{ kJ mol}^{-1}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g8-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: Ea, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g8-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(Ea, 'kJ/mol', [0.5, 2, 1.5, 0.75]), solution: sol }));
      } else if (c.kind === 'exp') {
        const Ea = (c.B * 8.3) / 1000;
        const q = c.num
          ? `The rate constant of a first-order reaction varies with temperature as $k = (2.5 \\times 10^{12}\\text{ s}^{-1})\\,e^{-${c.B}/T}$. Taking $R = 8.3\\text{ J K}^{-1}\\text{mol}^{-1}$, calculate $E_a$ (in $\\text{kJ mol}^{-1}$).`
          : `If the rate constant is given by $k = A\\,e^{-${c.B}/T}$ ($R = 8.3\\text{ J K}^{-1}\\text{mol}^{-1}$), the activation energy $E_a$ is:`;
        const sol = `Comparing with $k = A e^{-E_a / RT}$ gives $\\frac{E_a}{R} = ${c.B} \\implies E_a = ${c.B} \\times 8.3 \\times 10^{-3} = ${fmt(Ea, 2)}\\text{ kJ mol}^{-1}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g8-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: Ea, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g8-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(Ea, 'kJ/mol', [0.5, 2, 1.5, 0.75]), solution: sol }));
      } else {
        const Ea = (-c.slope * 2.303 * 8.3) / 1000;
        const q = c.num
          ? `The slope of the straight line plot of $\\log_{10} k$ versus $\\frac{1}{T}$ is $${c.slope}\\text{ K}$. Taking $R = 8.3\\text{ J K}^{-1}\\text{mol}^{-1}$, calculate $E_a$ (in $\\text{kJ mol}^{-1}$).`
          : `If the plot of $\\log_{10} k$ vs $1/T$ has a slope of $${c.slope}\\text{ K}$ ($R = 8.3\\text{ J K}^{-1}\\text{mol}^{-1}$), the activation energy $E_a$ is:`;
        const sol = `Slope $= -\\frac{E_a}{2.303 R} = ${c.slope} \\implies E_a = ${-c.slope} \\times 2.303 \\times 8.3 \\times 10^{-3} = ${fmt(Ea, 2)}\\text{ kJ mol}^{-1}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g8-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: Ea, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g8-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, ...numericOptions(Ea, 'kJ/mol', [0.5, 2, 1.5, 0.43]), solution: sol }));
      }
    });

    // --- Generator 9: Arrhenius Two-Temperature Calculation (9 cases, 2 num) ---
    // State 2.303 R = 19.15 J/K mol (or 19.2) explicitly for clean exact match!
    const arr2TCases = [
      { T1: 300, T2: 600, ratio: 10, logR: 1, num: false },
      { T1: 300, T2: 400, ratio: 10, logR: 1, num: true },
      { T1: 400, T2: 500, ratio: 10, logR: 1, num: false },
      { T1: 300, T2: 600, ratio: 100, logR: 2, num: false },
      { T1: 200, T2: 400, ratio: 10, logR: 1, num: true },
      { T1: 300, T2: 310, ratio: 2, logR: 0.30, num: false },
      { T1: 300, T2: 320, ratio: 4, logR: 0.60, num: false },
      { T1: 500, T2: 600, ratio: 10, logR: 1, num: false },
      { T1: 400, T2: 800, ratio: 100, logR: 2, num: false }
    ];
    arr2TCases.forEach((c, i) => {
      const tag = nextTag();
      // Using 2.303 R = 19.15 J K^-1 mol^-1
      const Ea = (19.15 * c.logR * c.T1 * c.T2) / ((c.T2 - c.T1) * 1000);
      const hint = c.ratio === 2 || c.ratio === 4 ? ' (Take $2.303\\,R = 19.15\\text{ J K}^{-1}\\text{mol}^{-1}$ and $\\log 2 = 0.30$)' : ' (Take $2.303\\,R = 19.15\\text{ J K}^{-1}\\text{mol}^{-1}$)';
      const q = c.num
        ? `The rate constant of a reaction increases by a factor of $${c.ratio}$ when temperature is raised from $${c.T1}\\text{ K}$ to $${c.T2}\\text{ K}$. Calculate the activation energy $E_a$ (in $\\text{kJ mol}^{-1}$).${hint}`
        : `When temperature increases from $${c.T1}\\text{ K}$ to $${c.T2}\\text{ K}$, the rate constant becomes $${c.ratio}$ times larger. The activation energy $E_a$ is:${hint}`;
      const sol = `$\\log\\left(\\frac{k_2}{k_1}\\right) = \\frac{E_a}{2.303 R}\\left(\\frac{T_2 - T_1}{T_1 T_2}\\right) \\implies E_a = \\frac{19.15 \\times ${c.logR} \\times ${c.T1} \\times ${c.T2}}{${c.T2 - c.T1} \\times 1000} = ${fmt(Ea, 2)}\\text{ kJ mol}^{-1}$.`;
      if (c.num) out.push(buildNum({ id: `${cid}-g9-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, answer: Ea, solution: sol }));
      else out.push(buildMcq({ id: `${cid}-g9-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Moderate', question: q, ...numericOptions(Ea, 'kJ/mol', [0.5, 2, 1.5, 0.75]), solution: sol }));
    });

    // --- Generator 10: Temperature Coefficient & Reversible Reaction Ea (8 cases, 2 num) ---
    const tcCases = [
      { kind: 'tc', mu: 2, T1: 20, T2: 60, num: false },  // 2^4 = 16
      { kind: 'tc', mu: 2, T1: 25, T2: 75, num: true },   // 2^5 = 32
      { kind: 'tc', mu: 3, T1: 20, T2: 50, num: false },  // 3^3 = 27
      { kind: 'tc', mu: 2, T1: 10, T2: 70, num: false },  // 2^6 = 64
      { kind: 'rev', Eaf: 120, dH: -40, num: true },      // Eab = 120 - (-40) = 160
      { kind: 'rev', Eaf: 150, dH: 60, num: false },      // Eab = 90
      { kind: 'rev', Eaf: 85, dH: -35, num: false },      // Eab = 120
      { kind: 'cat', Eaf: 140, Eab: 90, drop: 30, num: false } // catalyzed Eab = 60
    ];
    tcCases.forEach((c, i) => {
      const tag = nextTag();
      if (c.kind === 'tc') {
        const steps = (c.T2 - c.T1) / 10;
        const factor = Math.pow(c.mu, steps);
        const q = c.num
          ? `The temperature coefficient ($k_{T+10}/k_T$) of a reaction is $${c.mu}$. By what factor does the rate increase when the temperature is raised from $${c.T1}^\\circ\\text{C}$ to $${c.T2}^\\circ\\text{C}$?`
          : `If the rate of a reaction increases by a factor of $${c.mu}$ for every $10^\\circ\\text{C}$ rise in temperature, increasing the temperature from $${c.T1}^\\circ\\text{C}$ to $${c.T2}^\\circ\\text{C}$ increases the rate by a factor of:`;
        const sol = `$\\frac{r_2}{r_1} = \\mu^{\\Delta T / 10} = ${c.mu}^{(${c.T2} - ${c.T1})/10} = ${c.mu}^{${steps}} = ${factor}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g10-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: factor, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g10-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(factor, '', [0.5, 2, 0.25, 1.5]), solution: sol }));
      } else if (c.kind === 'rev') {
        const Eab = c.Eaf - c.dH;
        const q = c.num
          ? `For a reversible reaction $A \\rightleftharpoons B$, the activation energy of the forward reaction is $E_{a,f} = ${c.Eaf}\\text{ kJ mol}^{-1}$ and the enthalpy change is $\\Delta H = ${c.dH}\\text{ kJ mol}^{-1}$. Calculate the activation energy of the backward reaction $E_{a,b}$ (in $\\text{kJ mol}^{-1}$).`
          : `If a reversible reaction has $E_{a,f} = ${c.Eaf}\\text{ kJ mol}^{-1}$ and $\\Delta H = ${c.dH}\\text{ kJ mol}^{-1}$, the activation energy for the reverse reaction ($E_{a,b}$) is:`;
        const sol = `$\\Delta H = E_{a,f} - E_{a,b} \\implies E_{a,b} = E_{a,f} - \\Delta H = ${c.Eaf} - (${c.dH}) = ${Eab}\\text{ kJ mol}^{-1}$.`;
        if (c.num) out.push(buildNum({ id: `${cid}-g10-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, answer: Eab, solution: sol }));
        else out.push(buildMcq({ id: `${cid}-g10-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(Eab, 'kJ/mol', [0.5, 1.5, 0.75, 1.25]), solution: sol }));
      } else {
        const EabCat = c.Eab - c.drop;
        const q = `An uncatalyzed reversible reaction has $E_{a,f} = ${c.Eaf}\\text{ kJ mol}^{-1}$ and $E_{a,b} = ${c.Eab}\\text{ kJ mol}^{-1}$. A catalyst lowers the activation energy of the forward step by $${c.drop}\\text{ kJ mol}^{-1}$. The activation energy of the catalyzed backward step is:`;
        const sol = `A catalyst lowers the transition state by the exact same amount for both forward and reverse directions: $E'_{a,b} = ${c.Eab} - ${c.drop} = ${EabCat}\\text{ kJ mol}^{-1}$.`;
        out.push(buildMcq({ id: `${cid}-g10-${i}`, chapterId: cid, subject: 'chemistry', ...tag, diff: 'Easy', question: q, ...numericOptions(EabCat, 'kJ/mol', [0.5, 1.5, 2, 1.25]), solution: sol }));
      }
    });

    return out;
  }
};
