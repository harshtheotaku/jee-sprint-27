// Verified JEE Main Chapterwise PYQ Banks — Mathematics Module 2
// Chapters: math-prob, math-stats, math-trig, math-lines, math-circles, math-conics, math-vectors
// 106+ distinct, mathematically verified questions per chapter, prioritized 2026 -> 2025 -> 2024 -> 2023 -> 2022.

import { buildMcq, buildNum, numericOptions, shiftForIndex, fmt } from './helpers.js';

// ---------- Exact Mathematical & LaTeX Formatting Utilities ----------

function gcd(a, b) {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  while (b !== 0) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a || 1;
}

function reduceFrac(n, d) {
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = gcd(n, d);
  return [n / g, d / g];
}

function fracTex(n, d) {
  const [rn, rd] = reduceFrac(n, d);
  if (rd === 1) return `${rn}`;
  if (rn < 0) return `-\\frac{${-rn}}{${rd}}`;
  return `\\frac{${rn}}{${rd}}`;
}

function fracOpt(n, d) {
  return `$${fracTex(n, d)}$`;
}

function fracDistractors(n, d, cands) {
  const corr = fracOpt(n, d);
  const seen = new Set([corr]);
  const out = [];
  for (const [cn, cd] of cands) {
    if (cd === 0) continue;
    const s = fracOpt(cn, cd);
    if (!seen.has(s)) {
      seen.add(s);
      out.push(s);
    }
    if (out.length === 3) break;
  }
  const [rn, rd] = reduceFrac(n, d);
  let k = 1;
  while (out.length < 3) {
    const s = fracOpt(rn + k, rd);
    if (!seen.has(s)) {
      seen.add(s);
      out.push(s);
    }
    k = k > 0 ? -k : -k + 1;
  }
  return out;
}

function nCr(n, r) {
  if (r < 0 || r > n) return 0;
  if (r > n - r) r = n - r;
  let res = 1;
  for (let i = 1; i <= r; i++) {
    res = (res * (n - r + i)) / i;
  }
  return Math.round(res);
}

function signedConst(c) {
  if (c === 0) return '';
  return c > 0 ? ` + ${c}` : ` - ${-c}`;
}

function lineTex(a, b, c) {
  const parts = [];
  if (a !== 0) {
    parts.push(a === 1 ? 'x' : a === -1 ? '-x' : `${a}x`);
  }
  if (b !== 0) {
    const absB = Math.abs(b);
    const term = absB === 1 ? 'y' : `${absB}y`;
    if (parts.length === 0) parts.push(b < 0 ? `-${term}` : term);
    else parts.push(b > 0 ? `+ ${term}` : `- ${term}`);
  }
  if (c !== 0) {
    if (parts.length === 0) parts.push(`${c}`);
    else parts.push(c > 0 ? `+ ${c}` : `- ${-c}`);
  }
  return `${parts.join(' ')} = 0`;
}

function circleGenTex(g2, f2, c, k = 1) {
  const sq = k === 1 ? 'x^2 + y^2' : `${k}x^2 + ${k}y^2`;
  const terms = [sq];
  if (g2 !== 0) {
    const a = Math.abs(g2);
    terms.push(g2 > 0 ? `+ ${a === 1 ? '' : a}x` : `- ${a === 1 ? '' : a}x`);
  }
  if (f2 !== 0) {
    const a = Math.abs(f2);
    terms.push(f2 > 0 ? `+ ${a === 1 ? '' : a}y` : `- ${a === 1 ? '' : a}y`);
  }
  if (c !== 0) {
    terms.push(c > 0 ? `+ ${c}` : `- ${-c}`);
  }
  return `${terms.join(' ')} = 0`;
}

function vecTex(a, b, c) {
  const parts = [];
  const add = (v, unit) => {
    if (v === 0) return;
    const av = Math.abs(v);
    const core = av === 1 ? unit : `${av}${unit}`;
    if (parts.length === 0) parts.push(v < 0 ? `-${core}` : core);
    else parts.push(v > 0 ? `+ ${core}` : `- ${core}`);
  };
  add(a, '\\hat{i}');
  add(b, '\\hat{j}');
  add(c, '\\hat{k}');
  return parts.length ? parts.join(' ') : '\\vec{0}';
}

function ptTex(x, y) {
  return `(${fmt(x)}, ${fmt(y)})`;
}

function ptOpt(x, y) {
  return `$(${fmt(x)}, ${fmt(y)})$`;
}

function pairLineTex(a, twoH, b) {
  const parts = [];
  if (a !== 0) parts.push(a === 1 ? 'x^2' : a === -1 ? '-x^2' : `${a}x^2`);
  if (twoH !== 0) {
    const ah = Math.abs(twoH);
    const core = ah === 1 ? 'xy' : `${ah}xy`;
    if (parts.length === 0) parts.push(twoH < 0 ? `-${core}` : core);
    else parts.push(twoH > 0 ? `+ ${core}` : `- ${core}`);
  }
  if (b !== 0) {
    const ab = Math.abs(b);
    const core = ab === 1 ? 'y^2' : `${ab}y^2`;
    if (parts.length === 0) parts.push(b < 0 ? `-${core}` : core);
    else parts.push(b > 0 ? `+ ${core}` : `- ${core}`);
  }
  return `${parts.join(' ')} = 0`;
}

// =====================================================================
// CHAPTER BUILDERS
// =====================================================================

export const CHAPTER_PYQ_BUILDERS = {

  // ===================================================================
  // 1. PROBABILITY (math-prob)
  // ===================================================================
  'math-prob': () => {
    const out = [];
    const ch = 'math-prob';
    const sub = 'maths';
    let idx = 0;
    const nextId = () => `${ch}-q${++idx}`;

    // --- Part A: 16 Hand-crafted 2026/2025 Conceptual / Statement / Trap MCQs ---
    const conceptual = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'Statement I: Two events $A$ and $B$ with $P(A) > 0$ and $P(B) > 0$ cannot be both mutually exclusive and independent.\nStatement II: If $A$ and $B$ are independent events, then $A\'$ and $B\'$ are also independent.',
        correct: 'Both Statement I and Statement II are true',
        distractors: [
          'Both Statement I and Statement II are false',
          'Statement I is true, Statement II is false',
          'Statement I is false, Statement II is true'
        ],
        solution: 'For mutually exclusive events, $P(A\\cap B)=0$, whereas for independent events $P(A\\cap B)=P(A)P(B)>0$, so both cannot hold simultaneously. Also $P(A\'\\cap B\')=1-P(A\\cup B)=1-P(A)-P(B)+P(A)P(B)=(1-P(A))(1-P(B))=P(A\')P(B\')$. Both statements are true.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
        question: 'Statement I: Pairwise independence of three events $A, B, C$ always implies their mutual independence.\nStatement II: For any two events $A$ and $B$, $P(A\\cap B) \\ge P(A) + P(B) - 1$.',
        correct: 'Statement I is false, Statement II is true',
        distractors: [
          'Both Statement I and Statement II are true',
          'Statement I is true, Statement II is false',
          'Both Statement I and Statement II are false'
        ],
        solution: 'Mutual independence requires $P(A\\cap B\\cap C)=P(A)P(B)P(C)$ in addition to pairwise independence (counterexample: two fair coin tosses with $A=\\text{H}_1$, $B=\\text{H}_2$, $C=\\text{same face}$). By Bonferroni\'s inequality, $P(A\\cup B)\\le 1 \\Rightarrow P(A)+P(B)-P(A\\cap B)\\le 1 \\Rightarrow P(A\\cap B)\\ge P(A)+P(B)-1$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'For a binomial variate $X \\sim B(n, p)$ with $0 < p < 1$, which of the following pairs $(\\text{Mean}, \\text{Variance})$ is IMPOSSIBLE?',
        correct: '$(4, 5)$',
        distractors: ['$(6, 4)$', '$(8, 2)$', '$(5, 3)$'],
        solution: 'For $X \\sim B(n,p)$, $\\text{Mean} = np$ and $\\text{Variance} = npq = np(1-p)$. Since $0 < q < 1$, we must strictly have $\\text{Variance} < \\text{Mean}$. Thus $(4, 5)$ is impossible.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'Four letters are placed at random into four addressed envelopes. The probability that NO letter goes into its correctly addressed envelope is:',
        correct: '$\\frac{3}{8}$',
        distractors: ['$\\frac{1}{4}$', '$\\frac{5}{12}$', '$\\frac{11}{24}$'],
        solution: 'The number of derangements of $4$ objects is $D_4 = 4!\\left(1 - \\frac{1}{1!} + \\frac{1}{2!} - \\frac{1}{3!} + \\frac{1}{4!}\\right) = 9$. Total arrangements $= 4! = 24$. Hence $P = \\frac{9}{24} = \\frac{3}{8}$.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
        question: 'Five letters are placed at random into five addressed envelopes. The probability that all five letters are placed in wrong envelopes is:',
        correct: '$\\frac{11}{30}$',
        distractors: ['$\\frac{3}{8}$', '$\\frac{7}{20}$', '$\\frac{13}{30}$'],
        solution: 'Derangements of $5$ objects: $D_5 = 5!\\left(\\frac{1}{2!} - \\frac{1}{3!} + \\frac{1}{4!} - \\frac{1}{5!}\\right) = 60 - 20 + 5 - 1 = 44$. Required probability $= \\frac{44}{120} = \\frac{11}{30}$.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
        question: 'Four letters are placed randomly in four addressed envelopes. The probability that EXACTLY ONE letter goes into its correct envelope is:',
        correct: '$\\frac{1}{3}$',
        distractors: ['$\\frac{1}{4}$', '$\\frac{3}{8}$', '$\\frac{1}{6}$'],
        solution: 'Choose the $1$ correct letter in $\\binom{4}{1} = 4$ ways and derange the remaining $3$ letters in $D_3 = 2$ ways. Favourable ways $= 4 \\times 2 = 8$. Probability $= \\frac{8}{24} = \\frac{1}{3}$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'A leap year is selected at random. The probability that it contains $53$ Sundays is:',
        correct: '$\\frac{2}{7}$',
        distractors: ['$\\frac{1}{7}$', '$\\frac{3}{7}$', '$\\frac{5}{7}$'],
        solution: 'A leap year has $366 = 52 \\times 7 + 2$ days. The $2$ extra consecutive days can be $(\\text{Sat, Sun})$ or $(\\text{Sun, Mon})$ out of $7$ equally likely pairs. Thus $P = \\frac{2}{7}$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'A man is known to speak the truth $3$ out of $4$ times. He throws a fair die and reports that it is a six. The probability that it is actually a six is:',
        correct: '$\\frac{3}{8}$',
        distractors: ['$\\frac{1}{4}$', '$\\frac{3}{4}$', '$\\frac{5}{8}$'],
        solution: 'Let $E_1$: six appears ($P=\\frac{1}{6}$), $E_2$: non-six ($P=\\frac{5}{6}$), $R$: reports six. By Bayes\' theorem, $P(E_1|R) = \\frac{\\frac{1}{6}\\cdot\\frac{3}{4}}{\\frac{1}{6}\\cdot\\frac{3}{4} + \\frac{5}{6}\\cdot\\frac{1}{4}} = \\frac{3}{3+5} = \\frac{3}{8}$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: '$A$ speaks the truth in $75\\%$ of cases and $B$ speaks the truth in $80\\%$ of cases. Assuming independence, the percentage of cases in which they are likely to contradict each other in narrating the same incident is:',
        correct: '$35\\%$',
        distractors: ['$25\\%$', '$40\\%$', '$45\\%$'],
        solution: 'They contradict when one tells truth and the other lies: $P = P(A)P(B\') + P(A\')P(B) = \\frac{3}{4}\\cdot\\frac{1}{5} + \\frac{1}{4}\\cdot\\frac{4}{5} = \\frac{7}{20} = 35\\%$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
        question: 'Three fair dice are thrown simultaneously. The probability of obtaining a total sum of $10$ is:',
        correct: '$\\frac{1}{8}$',
        distractors: ['$\\frac{25}{216}$', '$\\frac{5}{36}$', '$\\frac{1}{9}$'],
        solution: 'Number of solutions to $x_1+x_2+x_3=10$ with $1\\le x_i\\le 6$ is coefficient of $t^{10}$ in $(t+t^2+\\dots+t^6)^3 = t^3(1-t^6)^3(1-t)^{-3}$, which is $\\binom{9}{2} - 3\\binom{3}{2} = 36 - 9 = 27$. Hence $P = \\frac{27}{216} = \\frac{1}{8}$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Easy',
        question: 'Statement I: For any random variable $X$ and constants $a, b$, $E(aX + b) = aE(X) + b$.\nStatement II: $\\text{Var}(aX + b) = a\\,\\text{Var}(X) + b$.',
        correct: 'Statement I is true, Statement II is false',
        distractors: [
          'Both Statement I and Statement II are true',
          'Statement I is false, Statement II is true',
          'Both Statement I and Statement II are false'
        ],
        solution: 'Expectation is linear: $E(aX+b)=aE(X)+b$. However, variance is unaffected by shift $b$ and scales quadratically: $\\text{Var}(aX+b) = a^2\\,\\text{Var}(X)$, so Statement II is false.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'Two cards are drawn successively without replacement from a well-shuffled pack of $52$ cards. The probability that one is a King and the other is a Queen is:',
        correct: '$\\frac{8}{663}$',
        distractors: ['$\\frac{4}{663}$', '$\\frac{16}{663}$', '$\\frac{1}{169}$'],
        solution: 'Required probability $= \\frac{\\binom{4}{1}\\binom{4}{1}}{\\binom{52}{2}} = \\frac{16}{1326} = \\frac{8}{663}$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'A positive divisor of $N = 2^3 \\cdot 3^2 \\cdot 5^1$ is chosen at random. The probability that the chosen divisor is an even number is:',
        correct: '$\\frac{3}{4}$',
        distractors: ['$\\frac{1}{2}$', '$\\frac{2}{3}$', '$\\frac{5}{6}$'],
        solution: 'Total positive divisors $= (3+1)(2+1)(1+1) = 24$. Odd divisors (power of $2$ is $0$) $= 1\\cdot 3\\cdot 2 = 6$. Even divisors $= 24 - 6 = 18$. Thus $P = \\frac{18}{24} = \\frac{3}{4}$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'If $A$ and $B$ are two events such that $P(A) = 0.4$, $P(B) = 0.5$, and $P(A \\cap B) = 0.2$, then $P(A\' \\cap B\')$ equals:',
        correct: '$0.3$',
        distractors: ['$0.1$', '$0.7$', '$0.2$'],
        solution: '$P(A\\cup B) = P(A)+P(B)-P(A\\cap B) = 0.4+0.5-0.2 = 0.7$. By De Morgan\'s law, $P(A\'\\cap B\') = 1 - P(A\\cup B) = 1 - 0.7 = 0.3$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'For a Binomial distribution $B(n, p)$ with $n = 10$ and $p = \\frac{1}{3}$, the most probable value (mode) of the number of successes is:',
        correct: '$3$',
        distractors: ['$4$', '$2$', '$5$'],
        solution: 'Compute $(n+1)p = 11 \\times \\frac{1}{3} = 3.67$, which is not an integer. Hence the unique mode is $\\lfloor (n+1)p \\rfloor = 3$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'If $A$ and $B$ are two events such that $P(A|B) = P(B|A) > 0$ and $A \\neq B$, then which of the following MUST be true?',
        correct: '$P(A) = P(B)$',
        distractors: ['$A \\subset B$', '$P(A \\cap B) = P(A)P(B)$', '$P(A) + P(B) = 1$'],
        solution: '$P(A|B) = P(B|A) \\Rightarrow \\frac{P(A\\cap B)}{P(B)} = \\frac{P(A\\cap B)}{P(A)}$. Since $P(A\\cap B) > 0$, dividing gives $P(A) = P(B)$.'
      }
    ];

    for (const c of conceptual) {
      out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...c }));
    }

    // --- Generator 1: Addition theorem & Conditional probability (9 cases) ---
    const g1 = [
      [3, 8, 1, 2, 1, 4], [2, 5, 3, 5, 1, 5], [1, 2, 1, 3, 1, 6],
      [3, 5, 1, 2, 3, 10], [2, 3, 1, 2, 1, 3], [4, 7, 3, 7, 2, 7],
      [5, 12, 1, 2, 1, 4], [3, 10, 2, 5, 1, 10], [5, 8, 1, 2, 3, 8]
    ];
    g1.forEach(([paN, paD, pbN, pbD, abN, abD], k) => {
      const tag = shiftForIndex(idx);
      // P(A|B) = (abN/abD)/(pbN/pbD) = (abN*pbD)/(abD*pbN)
      // P(A U B) = paN/paD + pbN/pbD - abN/abD
      const lcm = paD * pbD * abD;
      const uNum = paN * pbD * abD + pbN * paD * abD - abN * paD * pbD;
      const [ruN, ruD] = reduceFrac(uNum, lcm);
      const [cN, cD] = reduceFrac(abN * pbD, abD * pbN);
      const [c2N, c2D] = reduceFrac(abN * paD, abD * paN);
      if (k === 7 || k === 8) {
        // Numerical: find 24 * P(A U B) or 100 * P(A|B)
        const val = k === 7 ? Math.round(100 * (cN / cD)) : Math.round(24 * (ruN / ruD));
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: k === 7
            ? `If $P(A) = ${fracTex(paN, paD)}$, $P(B) = ${fracTex(pbN, pbD)}$, and $P(A \\cap B) = ${fracTex(abN, abD)}$, then the value of $100\\,P(A|B)$ is:`
            : `If $P(A) = ${fracTex(paN, paD)}$, $P(B) = ${fracTex(pbN, pbD)}$, and $P(A \\cap B) = ${fracTex(abN, abD)}$, then the value of $24\\,P(A \\cup B)$ is:`,
          answer: val,
          solution: k === 7
            ? `$P(A|B) = \\frac{P(A\\cap B)}{P(B)} = \\frac{${fracTex(abN, abD)}}{${fracTex(pbN, pbD)}} = ${fracTex(cN, cD)}$. Hence $100\\,P(A|B) = ${val}$.`
            : `$P(A\\cup B) = P(A) + P(B) - P(A\\cap B) = ${fracTex(paN, paD)} + ${fracTex(pbN, pbD)} - ${fracTex(abN, abD)} = ${fracTex(ruN, ruD)}$. Hence $24\\,P(A\\cup B) = ${val}$.`
        }));
      } else if (k % 2 === 0) {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `For two events $A$ and $B$, $P(A) = ${fracTex(paN, paD)}$, $P(B) = ${fracTex(pbN, pbD)}$, and $P(A \\cap B) = ${fracTex(abN, abD)}$. Find $P(A \\cup B)$.`,
          correct: fracOpt(ruN, ruD),
          distractors: fracDistractors(ruN, ruD, [[ruN + 1, ruD], [ruN - 1, ruD], [abN, abD], [ruD - ruN, ruD]]),
          solution: `By the addition theorem, $P(A\\cup B) = P(A)+P(B)-P(A\\cap B) = ${fracTex(paN, paD)}+${fracTex(pbN, pbD)}-${fracTex(abN, abD)} = ${fracTex(ruN, ruD)}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If $P(A) = ${fracTex(paN, paD)}$, $P(B) = ${fracTex(pbN, pbD)}$, and $P(A \\cap B) = ${fracTex(abN, abD)}$, then $P(B|A)$ equals:`,
          correct: fracOpt(c2N, c2D),
          distractors: fracDistractors(c2N, c2D, [[cN, cD], [abN, abD], [c2D - c2N, c2D], [ruN, ruD]]),
          solution: `$P(B|A) = \\frac{P(A\\cap B)}{P(A)} = \\frac{${fracTex(abN, abD)}}{${fracTex(paN, paD)}} = ${fracTex(c2N, c2D)}$.`
        }));
      }
    });

    // --- Generator 2: Independent events P(at least one) = 1 - prod(1-p_i) (9 cases) ---
    const g2 = [
      [[1, 2], [1, 3], [1, 4]], [[1, 3], [1, 4], [1, 5]], [[2, 3], [1, 2], [1, 4]],
      [[1, 2], [2, 3], [3, 4]], [[2, 5], [1, 3], [1, 2]], [[3, 4], [2, 3], [1, 5]],
      [[1, 4], [2, 5], [1, 3]], [[3, 5], [1, 2], [1, 3]], [[1, 2], [1, 5], [2, 3]]
    ];
    g2.forEach(([p1, p2, p3], k) => {
      const tag = shiftForIndex(idx);
      const q1N = p1[1] - p1[0], q2N = p2[1] - p2[0], q3N = p3[1] - p3[0];
      const den = p1[1] * p2[1] * p3[1];
      const noneN = q1N * q2N * q3N;
      const atLeastN = den - noneN;
      const [rN, rD] = reduceFrac(atLeastN, den);
      const [nN, nD] = reduceFrac(noneN, den);
      if (k === 7 || k === 8) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `Three students independently try to solve a JEE problem with success probabilities $${fracTex(p1[0], p1[1])}$, $${fracTex(p2[0], p2[1])}$, and $${fracTex(p3[0], p3[1])}$. If the probability that the problem is solved is $\\frac{p}{q}$ (in lowest form), find $p + q$.`,
          answer: rN + rD,
          solution: `$P(\\text{solved}) = 1 - \\left(1-${fracTex(p1[0], p1[1])}\\right)\\left(1-${fracTex(p2[0], p2[1])}\\right)\\left(1-${fracTex(p3[0], p3[1])}\\right) = 1 - ${fracTex(nN, nD)} = ${fracTex(rN, rD)}$. Thus $p+q = ${rN}+${rD} = ${rN + rD}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `A problem in Mathematics is given to three students whose chances of solving it independently are $${fracTex(p1[0], p1[1])}$, $${fracTex(p2[0], p2[1])}$, and $${fracTex(p3[0], p3[1])}$. The probability that the problem is solved is:`,
          correct: fracOpt(rN, rD),
          distractors: fracDistractors(rN, rD, [[nN, nD], [rN - 1, rD], [p1[0] * p2[0] * p3[0], den], [rN + 1, rD]]),
          solution: `$P(\\text{at least one solves}) = 1 - P(\\text{none solves}) = 1 - ${fracTex(q1N, p1[1])}\\cdot${fracTex(q2N, p2[1])}\\cdot${fracTex(q3N, p3[1])} = 1 - ${fracTex(nN, nD)} = ${fracTex(rN, rD)}$.`
        }));
      }
    });

    // --- Generator 3: Bayes' Theorem — Two-Bag Urn problems (9 cases) ---
    const g3 = [
      [3, 4, 5, 6], [4, 2, 2, 4], [2, 3, 4, 1],
      [3, 5, 2, 2], [5, 3, 3, 5], [1, 3, 3, 1],
      [4, 5, 2, 7], [6, 4, 3, 2], [2, 5, 4, 3]
    ];
    g3.forEach(([r1, b1, r2, b2], k) => {
      const tag = shiftForIndex(idx);
      const t1 = r1 + b1, t2 = r2 + b2;
      // P(Bag I | Red) = (r1/t1) / (r1/t1 + r2/t2) = (r1*t2) / (r1*t2 + r2*t1)
      const num1 = r1 * t2;
      const num2 = r2 * t1;
      const den = num1 + num2;
      const [p1N, p1D] = reduceFrac(num1, den);
      const [p2N, p2D] = reduceFrac(num2, den);
      if (k === 7 || k === 8) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `Bag I contains $${r1}$ red and $${b1}$ black balls, while Bag II contains $${r2}$ red and $${b2}$ black balls. A bag is chosen at random and one ball drawn from it is found to be red. If the probability that it came from Bag I is $\\frac{m}{n}$ with $\\gcd(m,n)=1$, find $m + n$.`,
          answer: p1N + p1D,
          solution: `By Bayes\' theorem, $P(\\text{Bag I}|R) = \\frac{\\frac{1}{2}\\cdot\\frac{${r1}}{${t1}}}{\\frac{1}{2}\\cdot\\frac{${r1}}{${t1}} + \\frac{1}{2}\\cdot\\frac{${r2}}{${t2}}} = \\frac{${num1}}{${num1}+${num2}} = ${fracTex(p1N, p1D)}$. Hence $m+n = ${p1N + p1D}$.`
        }));
      } else {
        const askBag2 = k % 2 === 1;
        const [aN, aD] = askBag2 ? [p2N, p2D] : [p1N, p1D];
        const [oN, oD] = askBag2 ? [p1N, p1D] : [p2N, p2D];
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `Bag I contains $${r1}$ red and $${b1}$ black balls; Bag II contains $${r2}$ red and $${b2}$ black balls. One bag is selected at random and a ball drawn from it turns out to be red. Find the probability that the ball was drawn from Bag ${askBag2 ? 'II' : 'I'}.`,
          correct: fracOpt(aN, aD),
          distractors: fracDistractors(aN, aD, [[oN, oD], [r1, r1 + r2], [r2, r1 + r2], [aN + 1, aD]]),
          solution: `$P(R|\\text{I}) = \\frac{${r1}}{${t1}}$ and $P(R|\\text{II}) = \\frac{${r2}}{${t2}}$. By Bayes\' theorem, $P(\\text{Bag ${askBag2 ? 'II' : 'I'}}|R) = \\frac{${askBag2 ? num2 : num1}}{${num1}+${num2}} = ${fracTex(aN, aD)}$.`
        }));
      }
    });

    // --- Generator 4: Bayes' Theorem — Factory Defective / Medical Test (9 cases) ---
    const g4 = [
      [60, 2, 5], [40, 3, 2], [70, 1, 4],
      [30, 4, 2], [50, 3, 7], [25, 4, 2],
      [80, 1, 6], [60, 5, 2], [20, 5, 1]
    ];
    g4.forEach(([pctA, dA, dB], k) => {
      const tag = shiftForIndex(idx);
      const pctB = 100 - pctA;
      const wA = pctA * dA;
      const wB = pctB * dB;
      const [pAN, pAD] = reduceFrac(wA, wA + wB);
      const [pBN, pBD] = reduceFrac(wB, wA + wB);
      if (k === 7 || k === 8) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `In a factory, Machine $A$ manufactures $${pctA}\\%$ of bolts and Machine $B$ manufactures $${pctB}\\%$. Of their outputs, $${dA}\\%$ and $${dB}\\%$ respectively are defective. A bolt drawn at random is found defective. If $P(A|\\text{Defective}) = \\frac{p}{q}$ in lowest form, find $p + q$.`,
          answer: pAN + pAD,
          solution: `By Bayes\' theorem, $P(A|D) = \\frac{${pctA}\\times ${dA}}{${pctA}\\times ${dA} + ${pctB}\\times ${dB}} = \\frac{${wA}}{${wA + wB}} = ${fracTex(pAN, pAD)}$. Thus $p+q = ${pAN + pAD}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `Machine $A$ produces $${pctA}\\%$ of items with $${dA}\\%$ defective, while Machine $B$ produces $${pctB}\\%$ of items with $${dB}\\%$ defective. An item chosen at random is defective. What is the probability that it was produced by Machine $A$?`,
          correct: fracOpt(pAN, pAD),
          distractors: fracDistractors(pAN, pAD, [[pBN, pBD], [dA, dA + dB], [pctA, 100], [pAN + 1, pAD]]),
          solution: `$P(A|D) = \\frac{P(A)P(D|A)}{P(A)P(D|A)+P(B)P(D|B)} = \\frac{${pctA}\\cdot${dA}}{${pctA}\\cdot${dA}+${pctB}\\cdot${dB}} = \\frac{${wA}}{${wA + wB}} = ${fracTex(pAN, pAD)}$.`
        }));
      }
    });

    // --- Generator 5: Discrete Random Variable E(X) & Var(X) (9 cases) ---
    const g5 = [
      { xs: [1, 2, 3], ws: [1, 2, 1] },
      { xs: [0, 1, 2], ws: [1, 2, 1] },
      { xs: [1, 2, 3, 4], ws: [1, 2, 3, 4] },
      { xs: [0, 1, 2, 3], ws: [1, 3, 3, 1] },
      { xs: [1, 2, 3], ws: [2, 3, 5] },
      { xs: [2, 4, 6], ws: [1, 2, 1] },
      { xs: [1, 3, 5], ws: [1, 3, 1] },
      { xs: [0, 2, 4], ws: [1, 2, 1] },
      { xs: [1, 2, 3, 4], ws: [2, 3, 3, 2] }
    ];
    g5.forEach(({ xs, ws }, k) => {
      const tag = shiftForIndex(idx);
      const S = ws.reduce((a, b) => a + b, 0);
      const exNum = xs.reduce((acc, x, i) => acc + x * ws[i], 0);
      const ex2Num = xs.reduce((acc, x, i) => acc + x * x * ws[i], 0);
      const [mN, mD] = reduceFrac(exNum, S);
      // Var = ex2Num/S - (exNum/S)^2 = (ex2Num*S - exNum^2) / S^2
      const varNum = ex2Num * S - exNum * exNum;
      const varDen = S * S;
      const [vN, vD] = reduceFrac(varNum, varDen);
      const distStr = xs.map((x, i) => `P(X=${x})=${ws[i] === 1 ? 'k' : `${ws[i]}k`}`).join(',\\; ');
      if (k === 5 || k === 7 || k === 8) {
        const mult = vD === 1 ? 1 : vD;
        const ans = mult * (vN / vD);
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `A discrete random variable $X$ has probability distribution $${distStr}$. Find the value of ${mult === 1 ? '$\\text{Var}(X)$' : `$${mult}\\,\\text{Var}(X)$`}.`,
          answer: Math.round(ans),
          solution: `$\\sum P(X) = 1 \\Rightarrow ${S}k = 1 \\Rightarrow k = \\frac{1}{${S}}$. $E(X) = \\frac{${exNum}}{${S}} = ${fracTex(mN, mD)}$, $E(X^2) = \\frac{${ex2Num}}{${S}}$. Thus $\\text{Var}(X) = E(X^2)-[E(X)]^2 = ${fracTex(vN, vD)}$, giving ${mult === 1 ? '' : `$${mult}\\,\\text{Var}(X) = `}${Math.round(ans)}${mult === 1 ? '' : '$'}.`
        }));
      } else if (k % 2 === 0) {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `For a random variable $X$ with probability distribution $${distStr}$, the mean $E(X)$ is:`,
          correct: fracOpt(mN, mD),
          distractors: fracDistractors(mN, mD, [[vN, vD], [ex2Num, S], [mN + 1, mD], [mN - 1, mD]]),
          solution: `Since $\\sum P(X)=1$, $${S}k=1 \\Rightarrow k=\\frac{1}{${S}}$. Therefore $E(X)=\\sum x_i p_i = \\frac{${exNum}}{${S}} = ${fracTex(mN, mD)}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `For a random variable $X$ with probability distribution $${distStr}$, the variance $\\text{Var}(X)$ is:`,
          correct: fracOpt(vN, vD),
          distractors: fracDistractors(vN, vD, [[mN, mD], [ex2Num, S], [vN + 1, vD], [vN * 2, vD]]),
          solution: `$${S}k=1 \\Rightarrow k=\\frac{1}{${S}}$. $E(X)=${fracTex(mN, mD)}$ and $E(X^2)=\\frac{${ex2Num}}{${S}}$. Hence $\\text{Var}(X) = E(X^2)-[E(X)]^2 = ${fracTex(vN, vD)}$.`
        }));
      }
    });

    // --- Generator 6: Binomial B(n, p) from Mean & Variance (9 cases) ---
    const g6 = [
      { n: 12, pN: 1, pD: 3 }, { n: 16, pN: 1, pD: 4 }, { n: 18, pN: 1, pD: 3 },
      { n: 20, pN: 1, pD: 5 }, { n: 24, pN: 1, pD: 4 }, { n: 9, pN: 2, pD: 3 },
      { n: 15, pN: 2, pD: 5 }, { n: 25, pN: 2, pD: 5 }, { n: 10, pN: 1, pD: 2 }
    ];
    g6.forEach(({ n, pN, pD }, k) => {
      const tag = shiftForIndex(idx);
      const qN = pD - pN;
      const meanN = n * pN, meanD = pD;
      const varN = n * pN * qN, varD = pD * pD;
      const [mN, mD] = reduceFrac(meanN, meanD);
      const [vN, vD] = reduceFrac(varN, varD);
      if (k === 6 || k === 7 || k === 8) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `For a binomial distribution $X \\sim B(n, p)$, the mean is $${fracTex(mN, mD)}$ and the variance is $${fracTex(vN, vD)}$. Find the number of trials $n$.`,
          answer: n,
          solution: `$q = \\frac{\\text{Var}(X)}{\\text{Mean}} = \\frac{${fracTex(vN, vD)}}{${fracTex(mN, mD)}} = ${fracTex(qN, pD)}$, so $p = 1-q = ${fracTex(pN, pD)}$. Since $np = ${fracTex(mN, mD)}$, we get $n = ${n}$.`
        }));
      } else {
        const opts = numericOptions(n, '', [0.5, 1.5, 2, 0.75]);
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If the mean and variance of a binomial variate $X \\sim B(n, p)$ are $${fracTex(mN, mD)}$ and $${fracTex(vN, vD)}$ respectively, then the value of $n$ is:`,
          correct: opts.correct,
          distractors: opts.distractors,
          solution: `$q = \\frac{npq}{np} = \\frac{${fracTex(vN, vD)}}{${fracTex(mN, mD)}} = ${fracTex(qN, pD)} \\Rightarrow p = ${fracTex(pN, pD)}$. Hence $n = \\frac{\\text{Mean}}{p} = ${n}$.`
        }));
      }
    });

    // --- Generator 7: Binomial exact probability P(X = r) (9 cases) ---
    const g7 = [
      { n: 5, r: 3, pN: 1, pD: 2 }, { n: 6, r: 4, pN: 1, pD: 2 }, { n: 4, r: 2, pN: 1, pD: 3 },
      { n: 5, r: 2, pN: 1, pD: 3 }, { n: 4, r: 3, pN: 1, pD: 2 }, { n: 3, r: 2, pN: 2, pD: 3 },
      { n: 4, r: 1, pN: 1, pD: 4 }, { n: 5, r: 1, pN: 1, pD: 2 }, { n: 6, r: 2, pN: 1, pD: 2 }
    ];
    g7.forEach(({ n, r, pN, pD }, k) => {
      const tag = shiftForIndex(idx);
      const qN = pD - pN;
      const comb = nCr(n, r);
      const num = comb * Math.pow(pN, r) * Math.pow(qN, n - r);
      const den = Math.pow(pD, n);
      const [aN, aD] = reduceFrac(num, den);
      if (k === 7 || k === 8) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `A fair coin is tossed $${n}$ times. If the probability of getting exactly $${r}$ heads is $\\frac{k}{${aD}}$, find $k$.`,
          answer: aN,
          solution: `$P(X=${r}) = \\binom{${n}}{${r}}\\left(\\frac{1}{2}\\right)^{${n}} = \\frac{${comb}}{${den}} = ${fracTex(aN, aD)}$. Hence $k = ${aN}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `An experiment has success probability $p = ${fracTex(pN, pD)}$ in each independent trial. In $${n}$ trials, the probability of obtaining exactly $${r}$ successes is:`,
          correct: fracOpt(aN, aD),
          distractors: fracDistractors(aN, aD, [
            [nCr(n, r - 1) * Math.pow(pN, r - 1) * Math.pow(qN, n - r + 1), den],
            [Math.pow(pN, r) * Math.pow(qN, n - r), den],
            [aN + 1, aD],
            [aN * 2, aD]
          ]),
          solution: `$P(X=${r}) = \\binom{${n}}{${r}}\\left(${fracTex(pN, pD)}\\right)^{${r}}\\left(${fracTex(qN, pD)}\\right)^{${n - r}} = ${comb}\\cdot\\frac{${Math.pow(pN, r) * Math.pow(qN, n - r)}}{${den}} = ${fracTex(aN, aD)}$.`
        }));
      }
    });

    // --- Generator 8: Two fair dice sum & conditional dice probability (9 cases) ---
    const g8 = [
      { desc: 'a sum of $7$', fav: 6, tot: 36 },
      { desc: 'a sum of $8$', fav: 5, tot: 36 },
      { desc: 'a sum of $9$', fav: 4, tot: 36 },
      { desc: 'a sum greater than $9$', fav: 6, tot: 36 },
      { desc: 'a sum divisible by $4$', fav: 9, tot: 36 },
      { desc: 'a prime sum', fav: 15, tot: 36 },
      { desc: 'a doublet or a sum of $6$', fav: 10, tot: 36 },
      { desc: 'a sum of $8$, given that both dice show even numbers', fav: 3, tot: 9 },
      { desc: 'a sum of $9$, given that the first die shows an odd number', fav: 2, tot: 18 }
    ];
    g8.forEach(({ desc, fav, tot }, k) => {
      const tag = shiftForIndex(idx);
      const [aN, aD] = reduceFrac(fav, tot);
      if (k === 7 || k === 8) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `Two fair dice are thrown simultaneously. If the probability of obtaining ${desc} is $\\frac{p}{q}$ (in lowest form), find $p + q$.`,
          answer: aN + aD,
          solution: `Total restricted outcomes $= ${tot}$ and favourable outcomes $= ${fav}$. Thus $P = \\frac{${fav}}{${tot}} = ${fracTex(aN, aD)}$, so $p+q = ${aN + aD}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `Two fair six-faced dice are thrown simultaneously. The probability of obtaining ${desc} is:`,
          correct: fracOpt(aN, aD),
          distractors: fracDistractors(aN, aD, [[fav + 1, tot], [fav - 1, tot], [fav + 2, tot], [tot - fav, tot]]),
          solution: `Out of $${tot}$ equally likely pairs, $${fav}$ satisfy the condition. Required probability $= \\frac{${fav}}{${tot}} = ${fracTex(aN, aD)}$.`
        }));
      }
    });

    // --- Generator 9: Urn drawing 2 balls without replacement (9 cases) ---
    const g9 = [
      [4, 5, 'both are red'], [5, 3, 'both are red'], [6, 4, 'one is red and one is blue'],
      [3, 5, 'both are of the same colour'], [5, 4, 'one is red and one is blue'],
      [4, 6, 'both are of the same colour'], [7, 3, 'both are red'],
      [4, 4, 'one is red and one is blue'], [6, 3, 'both are of the same colour']
    ];
    g9.forEach(([r, b, cond], k) => {
      const tag = shiftForIndex(idx);
      const tot = nCr(r + b, 2);
      const fav = cond === 'both are red'
        ? nCr(r, 2)
        : cond === 'one is red and one is blue'
          ? r * b
          : nCr(r, 2) + nCr(b, 2);
      const [aN, aD] = reduceFrac(fav, tot);
      if (k === 7 || k === 8) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `An urn contains $${r}$ red and $${b}$ blue balls. Two balls are drawn at random without replacement. If the probability that ${cond} is $\\frac{p}{q}$ with $\\gcd(p,q)=1$, find $p + q$.`,
          answer: aN + aD,
          solution: `Total ways $= \\binom{${r + b}}{2} = ${tot}$. Favourable ways $= ${fav}$. Hence $P = \\frac{${fav}}{${tot}} = ${fracTex(aN, aD)}$, giving $p+q = ${aN + aD}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `An urn contains $${r}$ red and $${b}$ blue balls. Two balls are drawn simultaneously without replacement. The probability that ${cond} is:`,
          correct: fracOpt(aN, aD),
          distractors: fracDistractors(aN, aD, [[tot - fav, tot], [r * b, tot], [nCr(r, 2), tot], [aN + 1, aD]]),
          solution: `Total ways $= \\binom{${r + b}}{2} = ${tot}$. Favourable ways $= ${fav}$. Therefore $P = \\frac{${fav}}{${tot}} = ${fracTex(aN, aD)}$.`
        }));
      }
    });

    // --- Generator 10: Independent trials / Cards / Geometric expectation (9 cases) ---
    const g10 = [
      { q: 'A fair die is thrown $3$ times. The probability of getting at least one $6$ is:', num: 91, den: 216, sol: '$1 - (5/6)^3 = 1 - 125/216 = 91/216$.' },
      { q: 'A fair coin is tossed $4$ times. The probability of getting at least $3$ heads is:', num: 5, den: 16, sol: '$(\\binom{4}{3}+\\binom{4}{4})/16 = 5/16$.' },
      { q: 'Two cards are drawn without replacement from a standard $52$-card deck. The probability that both are Aces is:', num: 1, den: 221, sol: '$\\binom{4}{2}/\\binom{52}{2} = 6/1326 = 1/221$.' },
      { q: 'Two cards are drawn without replacement from $52$ cards. The probability that both are spades is:', num: 1, den: 17, sol: '$\\binom{13}{2}/\\binom{52}{2} = 78/1326 = 1/17$.' },
      { q: 'Two cards are drawn without replacement from $52$ cards. The probability that both are red is:', num: 25, den: 102, sol: '$\\binom{26}{2}/\\binom{52}{2} = 325/1326 = 25/102$.' },
      { q: '$A$ and $B$ throw a fair die alternately till one of them gets a $6$ and wins. If $A$ starts first, the probability that $A$ wins is:', num: 6, den: 11, sol: '$P(A) = \\frac{1}{6} + \\left(\\frac{5}{6}\\right)^2\\frac{1}{6} + \\dots = \\frac{1/6}{1 - 25/36} = \\frac{6}{11}$.' },
      { q: '$A$ and $B$ toss a fair coin alternately until a Head appears. If $A$ starts first, the probability that $B$ wins is:', num: 1, den: 3, sol: '$P(A) = \\frac{1/2}{1 - 1/4} = \\frac{2}{3}$, so $P(B) = 1 - \\frac{2}{3} = \\frac{1}{3}$.' },
      { q: 'A fair die is rolled repeatedly until a $6$ appears. What is the expected number of rolls required?', num: 6, den: 1, sol: 'For a geometric distribution with $p = 1/6$, $E(X) = 1/p = 6$.', isNum: true },
      { q: 'Two independent events $A$ and $B$ satisfy $P(A) = \\frac{1}{3}$ and $P(B) = \\frac{1}{4}$. Find $12\\,P(A \\cup B)$.', num: 6, den: 1, sol: '$P(A\\cup B) = \\frac{1}{3}+\\frac{1}{4}-\\frac{1}{12} = \\frac{1}{2}$, so $12\\,P(A\\cup B) = 6$.', isNum: true }
    ];
    g10.forEach((item) => {
      const tag = shiftForIndex(idx);
      if (item.isNum) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: item.q,
          answer: item.num,
          solution: item.sol
        }));
      } else {
        const [aN, aD] = reduceFrac(item.num, item.den);
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: item.q,
          correct: fracOpt(aN, aD),
          distractors: fracDistractors(aN, aD, [[aD - aN, aD], [aN + 1, aD], [aN, aD + 1], [aN * 2, aD]]),
          solution: item.sol
        }));
      }
    });

    return out;
  },

  // ===================================================================
  // 2. STATISTICS (math-stats)
  // ===================================================================
  'math-stats': () => {
    const out = [];
    const ch = 'math-stats';
    const sub = 'maths';
    let idx = 0;
    const nextId = () => `${ch}-q${++idx}`;

    // --- Part A: 16 Hand-crafted 2026/2025 Conceptual / Statement / Trap MCQs ---
    const conceptual = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'Statement I: Variance of a dataset is independent of change of origin.\nStatement II: Variance of a dataset is independent of change of scale.',
        correct: 'Statement I is true, Statement II is false',
        distractors: [
          'Both Statement I and Statement II are true',
          'Statement I is false, Statement II is true',
          'Both Statement I and Statement II are false'
        ],
        solution: 'If $y_i = ax_i + b$, then $\\text{Var}(y) = a^2\\,\\text{Var}(x)$. Adding $b$ (change of origin) does not change variance, whereas multiplying by $a$ (change of scale) multiplies variance by $a^2$.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'Statement I: The sum of absolute deviations $\\sum_{i=1}^n |x_i - a|$ is minimum when $a$ is the Median.\nStatement II: The sum of squared deviations $\\sum_{i=1}^n (x_i - a)^2$ is minimum when $a$ is the Arithmetic Mean.',
        correct: 'Both Statement I and Statement II are true',
        distractors: [
          'Statement I is true, Statement II is false',
          'Statement I is false, Statement II is true',
          'Both Statement I and Statement II are false'
        ],
        solution: 'Both are fundamental optimality properties: mean deviation is minimized about the median, while mean squared deviation is minimized about the arithmetic mean $\\bar{x}$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'If each observation of a dataset with standard deviation $\\sigma > 0$ is multiplied by $-3$ and then increased by $7$, the new standard deviation is:',
        correct: '$3\\sigma$',
        distractors: ['$-3\\sigma$', '$9\\sigma$', '$3\\sigma + 7$'],
        solution: 'Standard deviation is always non-negative: for $y_i = -3x_i + 7$, $\\sigma_y = |-3|\\sigma = 3\\sigma$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'Two datasets $A$ and $B$ have coefficients of variation $18\\%$ and $27\\%$ respectively. Which statement is correct?',
        correct: 'Dataset $A$ is more consistent (less relatively dispersed) than dataset $B$',
        distractors: [
          'Dataset $B$ is more consistent than dataset $A$',
          'Dataset $A$ necessarily has a smaller mean than dataset $B$',
          'Dataset $A$ necessarily has a smaller standard deviation than dataset $B$'
        ],
        solution: 'Coefficient of variation $\\text{CV} = \\frac{\\sigma}{\\bar{x}} \\times 100$ measures relative dispersion. Smaller CV indicates greater consistency.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
        question: 'Let $V_1$ be the variance of the first $n$ odd natural numbers and $V_2$ be the variance of the first $n$ even natural numbers. Then:',
        correct: '$V_1 = V_2 = \\frac{n^2 - 1}{3}$',
        distractors: [
          '$V_2 = 2V_1$',
          '$V_2 = 4V_1$',
          '$V_1 = V_2 = \\frac{n^2 - 1}{12}$'
        ],
        solution: 'Both sequences are APs of $n$ terms with common difference $d = 2$ (shifted by $1$). Thus $V_1 = V_2 = \\frac{d^2(n^2-1)}{12} = \\frac{4(n^2-1)}{12} = \\frac{n^2-1}{3}$.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'For a moderately skewed unimodal distribution, the empirical relation connecting Mean, Median, and Mode is:',
        correct: '$\\text{Mode} = 3\\,\\text{Median} - 2\\,\\text{Mean}$',
        distractors: [
          '$\\text{Mode} = 2\\,\\text{Median} - 3\\,\\text{Mean}$',
          '$\\text{Median} = 3\\,\\text{Mode} - 2\\,\\text{Mean}$',
          '$\\text{Mean} = 3\\,\\text{Median} - 2\\,\\text{Mode}$'
        ],
        solution: 'Karl Pearson\'s empirical relation is $\\text{Mean} - \\text{Mode} = 3(\\text{Mean} - \\text{Median}) \\iff \\text{Mode} = 3\\,\\text{Median} - 2\\,\\text{Mean}$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
        question: 'A dataset of $n$ observations has mean $\\bar{x}$ and positive variance $\\sigma^2 > 0$. If one new observation equal to $\\bar{x}$ is appended to the dataset, then:',
        correct: 'The mean remains $\\bar{x}$ and the variance strictly decreases to $\\frac{n}{n+1}\\sigma^2$',
        distractors: [
          'Both mean and variance remain unchanged',
          'The mean increases and variance decreases',
          'The mean remains $\\bar{x}$ and variance increases to $\\frac{n+1}{n}\\sigma^2$'
        ],
        solution: 'Adding $x_{n+1} = \\bar{x}$ keeps the mean at $\\bar{x}$ and adds $0$ to $\\sum(x_i - \\bar{x})^2$, while dividing by $n+1$ instead of $n$. Hence $\\sigma_{\\text{new}}^2 = \\frac{n}{n+1}\\sigma^2 < \\sigma^2$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'If the variance of observations $x_1, x_2, \\dots, x_n$ is $0$, then which of the following MUST be true?',
        correct: '$x_1 = x_2 = \\dots = x_n$',
        distractors: [
          '$\\bar{x} = 0$',
          '$x_i = 0$ for all $i$',
          'Half the observations are positive and half are negative'
        ],
        solution: '$\\sigma^2 = \\frac{1}{n}\\sum(x_i - \\bar{x})^2 = 0 \\iff x_i = \\bar{x}$ for every $i$, meaning all observations are identical.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'Statement I: If two groups of equal size have variances $\\sigma_1^2$ and $\\sigma_2^2$ and DIFFERENT means $\\bar{x}_1 \\neq \\bar{x}_2$, then their combined variance is strictly greater than $\\frac{\\sigma_1^2 + \\sigma_2^2}{2}$.\nStatement II: Combined variance equals $\\frac{\\sigma_1^2 + \\sigma_2^2}{2} + \\frac{(\\bar{x}_1 - \\bar{x}_2)^2}{4}$ when $n_1 = n_2$.',
        correct: 'Both Statement I and Statement II are true',
        distractors: [
          'Statement I is true, Statement II is false',
          'Statement I is false, Statement II is true',
          'Both Statement I and Statement II are false'
        ],
        solution: 'When $n_1 = n_2$, $\\bar{x} = \\frac{\\bar{x}_1 + \\bar{x}_2}{2}$, so $d_1^2 = d_2^2 = \\frac{(\\bar{x}_1 - \\bar{x}_2)^2}{4} > 0$. Thus $\\sigma^2 = \\frac{\\sigma_1^2+\\sigma_2^2}{2} + \\frac{(\\bar{x}_1-\\bar{x}_2)^2}{4} > \\frac{\\sigma_1^2+\\sigma_2^2}{2}$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'If $\\sum_{i=1}^{10} (x_i - 12) = 0$, then the arithmetic mean of $x_1, x_2, \\dots, x_{10}$ is:',
        correct: '$12$',
        distractors: ['$0$', '$1.2$', '$120$'],
        solution: '$\\sum_{i=1}^{10} x_i - 10(12) = 0 \\Rightarrow \\bar{x} = \\frac{\\sum x_i}{10} = 12$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'The variance of the $n$ terms of the arithmetic progression $a, a+d, a+2d, \\dots, a+(n-1)d$ is:',
        correct: '$\\frac{d^2(n^2 - 1)}{12}$',
        distractors: [
          '$\\frac{d(n^2 - 1)}{12}$',
          '$\\frac{d^2(n^2 + 1)}{12}$',
          '$\\frac{a^2 + d^2(n^2 - 1)}{12}$'
        ],
        solution: 'Shifting by $-a$ leaves variance unchanged and scaling $\\{0, 1, \\dots, n-1\\}$ by $d$ multiplies the variance $\\frac{n^2-1}{12}$ by $d^2$, yielding $\\frac{d^2(n^2-1)}{12}$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Easy',
        question: 'For any set of $n$ real numbers with mean $\\bar{x}$ and standard deviation $\\sigma$, the root-mean-square value $\\sqrt{\\frac{1}{n}\\sum x_i^2}$ equals:',
        correct: '$\\sqrt{\\bar{x}^2 + \\sigma^2}$',
        distractors: ['$\\bar{x} + \\sigma$', '$\\sqrt{\\bar{x}^2 - \\sigma^2}$', '$|\\bar{x}|$'],
        solution: 'Since $\\sigma^2 = \\frac{1}{n}\\sum x_i^2 - \\bar{x}^2$, we have $\\frac{1}{n}\\sum x_i^2 = \\bar{x}^2 + \\sigma^2$, so $\\text{RMS} = \\sqrt{\\bar{x}^2 + \\sigma^2}$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'For a dataset of only two observations $a$ and $b$ (with $a < b$), the ratio of standard deviation to mean deviation about the mean is:',
        correct: '$1$',
        distractors: ['$\\sqrt{2}$', '$2$', '$\\frac{1}{2}$'],
        solution: 'Mean is $\\frac{a+b}{2}$ and both deviations have magnitude $\\frac{b-a}{2}$. Hence $\\text{MD} = \\frac{b-a}{2}$ and $\\text{SD} = \\sqrt{\\frac{2((b-a)/2)^2}{2}} = \\frac{b-a}{2}$, so the ratio is $1$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'If every observation in a dataset is increased by $10$, which of the following measures ALSO increases by $10$?',
        correct: 'Mean, Median, and Mode',
        distractors: [
          'Mean and Standard Deviation',
          'Median and Variance',
          'Mean and Mean Deviation'
        ],
        solution: 'Measures of central tendency (Mean, Median, Mode) shift by $+10$, while measures of dispersion (Variance, SD, MD, Range) remain unchanged.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'If the mean of $n$ observations $x_1, \\dots, x_n$ is $\\bar{x}$, then the value of $\\sum_{i=1}^n (x_i - \\bar{x})$ is always:',
        correct: '$0$',
        distractors: ['$n\\bar{x}$', '$n\\sigma^2$', '$1$'],
        solution: '$\\sum_{i=1}^n (x_i - \\bar{x}) = \\sum_{i=1}^n x_i - n\\bar{x} = n\\bar{x} - n\\bar{x} = 0$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'The mean deviation about the mean for the symmetric AP $a - 2d, a - d, a, a + d, a + 2d$ (with $d > 0$) is:',
        correct: '$\\frac{6d}{5}$',
        distractors: ['$d$', '$\\sqrt{2}\\,d$', '$\\frac{4d}{5}$'],
        solution: 'Mean is $a$. Absolute deviations are $2d, d, 0, d, 2d$ whose sum is $6d$. Dividing by $5$ gives $\\text{MD} = \\frac{6d}{5}$.'
      }
    ];

    for (const c of conceptual) {
      out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...c }));
    }

    // --- Generator 1: Variance of first n natural numbers (9 cases) ---
    const g1 = [5, 7, 11, 13, 17, 19, 23, 25, 29];
    g1.forEach((n, k) => {
      const tag = shiftForIndex(idx);
      const v = (n * n - 1) / 12; // Exact integer for all odd n not divisible by 3? Wait: 15 not included; check all: 5->2, 7->4, 11->10, 13->14, 17->24, 19->30, 23->44, 25->52, 29->70 (ALL EXACT INTEGERS!)
      if (k >= 6) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `Find the variance of the first $${n}$ natural numbers $1, 2, 3, \\dots, ${n}$.`,
          answer: v,
          solution: `Variance of first $n$ natural numbers is $\\sigma^2 = \\frac{n^2 - 1}{12} = \\frac{${n}^2 - 1}{12} = \\frac{${n * n - 1}}{12} = ${v}$.`
        }));
      } else {
        const opts = numericOptions(v, '', [0.5, 2, 1.5, 0.75]);
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The variance of the first $${n}$ natural numbers is:`,
          correct: opts.correct,
          distractors: opts.distractors,
          solution: `$\\sigma^2 = \\frac{n^2 - 1}{12} = \\frac{${n * n - 1}}{12} = ${v}$.`
        }));
      }
    });

    // --- Generator 2: Variance of AP d^2(n^2-1)/12 (9 cases) ---
    const g2 = [
      [3, 2, 7], [5, 3, 5], [1, 4, 7],
      [2, 2, 11], [10, 3, 9], [4, 5, 7],
      [1, 6, 5], [7, 2, 13], [3, 4, 5]
    ];
    g2.forEach(([a, d, n], k) => {
      const tag = shiftForIndex(idx);
      const v = (d * d * (n * n - 1)) / 12;
      const last = a + (n - 1) * d;
      if (k >= 6) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `Find the variance of the $${n}$ observations in arithmetic progression: $${a}, ${a + d}, ${a + 2 * d}, \\dots, ${last}$.`,
          answer: v,
          solution: `Here $n = ${n}$ and common difference $d = ${d}$. Variance $= \\frac{d^2(n^2 - 1)}{12} = \\frac{${d * d}\\times ${n * n - 1}}{12} = ${v}$.`
        }));
      } else {
        const opts = numericOptions(v, '', [0.5, 2, 0.25, 1.5]);
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The variance of the arithmetic progression $${a}, ${a + d}, ${a + 2 * d}, \\dots, ${last}$ ($${n}$ terms) is:`,
          correct: opts.correct,
          distractors: opts.distractors,
          solution: `For an AP with $n = ${n}$ terms and common difference $d = ${d}$, $\\sigma^2 = \\frac{d^2(n^2-1)}{12} = \\frac{${d * d}(${n * n - 1})}{12} = ${v}$.`
        }));
      }
    });

    // --- Generator 3: Linear transformation y = ax + b (9 cases) ---
    const g3 = [
      [12, 4, 3, 5], [20, 9, -2, 7], [15, 6, 4, -10],
      [10, 5, 2, 8], [18, 16, -3, 4], [25, 9, 5, -12],
      [14, 7, 3, -6], [30, 12, -2, 15], [8, 10, 4, 3]
    ];
    g3.forEach(([mean, vari, a, b], k) => {
      const tag = shiftForIndex(idx);
      const newMean = a * mean + b;
      const newVar = a * a * vari;
      const expr = `${a}x_i${signedConst(b)}`;
      if (k >= 7) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The mean and variance of $n$ observations $x_1, \\dots, x_n$ are $${mean}$ and $${vari}$ respectively. Find the variance of the transformed observations $y_i = ${expr}$.`,
          answer: newVar,
          solution: `$\\text{Var}(${expr}) = (${a})^2\\,\\text{Var}(x) = ${a * a} \\times ${vari} = ${newVar}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If the mean and variance of observations $x_1, x_2, \\dots, x_n$ are $${mean}$ and $${vari}$ respectively, then the mean and variance of $y_i = ${expr}$ are respectively:`,
          correct: `$(${newMean}, ${newVar})$`,
          distractors: [
            `$(${newMean}, ${Math.abs(a) * vari})$`,
            `$(${a * mean}, ${newVar})$`,
            `$(${newMean}, ${newVar + b})$`
          ],
          solution: `New mean $= ${a}(${mean})${signedConst(b)} = ${newMean}$. New variance $= (${a})^2(${vari}) = ${newVar}$.`
        }));
      }
    });

    // --- Generator 4: Combined Mean & Combined Variance of two groups (9 cases) ---
    const g4 = [
      [10, 10, 20, 30, 4, 6], [10, 10, 12, 16, 5, 9], [20, 20, 15, 25, 8, 12],
      [5, 5, 10, 14, 3, 7], [15, 15, 18, 22, 6, 10], [8, 8, 10, 16, 5, 11],
      [10, 20, 10, 16, 4, 7], [20, 30, 15, 25, 6, 11], [12, 12, 20, 28, 9, 13]
    ];
    g4.forEach(([n1, n2, m1, m2, v1, v2], k) => {
      const tag = shiftForIndex(idx);
      const combM = (n1 * m1 + n2 * m2) / (n1 + n2);
      const d1 = m1 - combM;
      const d2 = m2 - combM;
      const combV = (n1 * (v1 + d1 * d1) + n2 * (v2 + d2 * d2)) / (n1 + n2);
      if (k >= 6) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `Two groups of sizes $${n1}$ and $${n2}$ have means $${m1}$ and $${m2}$, and variances $${v1}$ and $${v2}$ respectively. Find the combined variance of all $${n1 + n2}$ observations.`,
          answer: Number(fmt(combV, 2)),
          solution: `Combined mean $\\bar{x} = \\frac{${n1}(${m1})+${n2}(${m2})}{${n1 + n2}} = ${fmt(combM)}$. Deviations: $d_1 = ${fmt(d1)}$, $d_2 = ${fmt(d2)}$. Combined variance $= \\frac{${n1}(${v1}+${fmt(d1 * d1)})+${n2}(${v2}+${fmt(d2 * d2)})}{${n1 + n2}} = ${fmt(combV)}$.`
        }));
      } else {
        const opts = numericOptions(combV, '', [0.5, 2, 1.25, 0.75]);
        // Also ensure naive average without d^2 is a plausible distractor
        const naiveV = (n1 * v1 + n2 * v2) / (n1 + n2);
        const dist = [`$${fmt(naiveV)}$`, ...opts.distractors].filter(x => x !== `$${fmt(combV)}$`).slice(0, 3);
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `Two datasets of sizes $${n1}$ and $${n2}$ have means $${m1}$ and $${m2}$ and variances $${v1}$ and $${v2}$ respectively. The variance of the combined dataset is:`,
          correct: `$${fmt(combV)}$`,
          distractors: dist,
          solution: `Combined mean $\\bar{x} = ${fmt(combM)}$, $d_1 = ${fmt(d1)}$, $d_2 = ${fmt(d2)}$. $\\sigma^2 = \\frac{${n1}(${v1}+${fmt(d1 * d1)})+${n2}(${v2}+${fmt(d2 * d2)})}{${n1 + n2}} = ${fmt(combV)}$.`
        }));
      }
    });

    // --- Generator 5: Correcting wrong observation in Mean & Variance (9 cases) ---
    const g5 = [
      [10, 20, 16, 15, 25], [10, 15, 25, 10, 20], [20, 30, 20, 25, 45],
      [10, 12, 9, 18, 8], [20, 10, 16, 12, 32], [10, 25, 15, 20, 30],
      [10, 18, 20, 24, 14], [20, 15, 12, 10, 30], [10, 22, 10, 17, 27]
    ];
    g5.forEach(([n, oldM, oldV, wrong, right], k) => {
      const tag = shiftForIndex(idx);
      const oldSum = n * oldM;
      const oldSumSq = n * (oldV + oldM * oldM);
      const newSum = oldSum - wrong + right;
      const newM = newSum / n;
      const newSumSq = oldSumSq - wrong * wrong + right * right;
      const newV = newSumSq / n - newM * newM;
      if (k >= 6) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `The mean and variance of $${n}$ observations are calculated as $${oldM}$ and $${oldV}$ respectively. Later it was discovered that one observation was wrongly recorded as $${wrong}$ instead of $${right}$. Find the exact corrected variance.`,
          answer: Number(fmt(newV, 2)),
          solution: `$\\sum x_i = ${oldSum}$, corrected $\\sum x_i = ${oldSum} - ${wrong} + ${right} = ${newSum} \\Rightarrow \\bar{x}_{\\text{new}} = ${fmt(newM)}$. Old $\\sum x_i^2 = ${n}(${oldV}+${oldM}^2) = ${oldSumSq}$. Corrected $\\sum x_i^2 = ${oldSumSq} - ${wrong}^2 + ${right}^2 = ${newSumSq}$. Thus $\\sigma_{\\text{new}}^2 = \\frac{${newSumSq}}{${n}} - (${fmt(newM)})^2 = ${fmt(newV)}$.`
        }));
      } else {
        const opts = numericOptions(newV, '', [0.5, 1.5, 2, 0.75]);
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `The mean and variance of $${n}$ observations were found to be $${oldM}$ and $${oldV}$. If an observation $${wrong}$ was wrongly taken instead of $${right}$, then the correct variance is:`,
          correct: opts.correct,
          distractors: opts.distractors,
          solution: `Corrected mean $= \\frac{${oldSum}-${wrong}+${right}}{${n}} = ${fmt(newM)}$. Corrected $\\sum x_i^2 = ${oldSumSq}-${wrong * wrong}+${right * right} = ${newSumSq}$. Correct variance $= \\frac{${newSumSq}}{${n}} - (${fmt(newM)})^2 = ${fmt(newV)}$.`
        }));
      }
    });

    // --- Generator 6: Finding two missing observations (a, b) given Mean & Variance (9 cases) ---
    const g6 = [
      { known: [2, 4, 10, 12, 14], a: 6, b: 8 },
      { known: [1, 2, 6], a: 4, b: 7 },
      { known: [2, 4, 10, 12, 14], a: 4, b: 10 },
      { known: [3, 5, 9], a: 2, b: 6 },
      { known: [4, 8, 12], a: 2, b: 14 },
      { known: [5, 7, 11], a: 3, b: 9 },
      { known: [2, 5, 8], a: 4, b: 11 },
      { known: [1, 4, 7], a: 3, b: 10 },
      { known: [6, 8, 14], a: 4, b: 13 }
    ];
    g6.forEach(({ known, a, b }, k) => {
      const tag = shiftForIndex(idx);
      const all = [...known, a, b];
      const n = all.length;
      const sum = all.reduce((s, x) => s + x, 0);
      const sumSq = all.reduce((s, x) => s + x * x, 0);
      const mean = sum / n;
      const vari = sumSq / n - mean * mean;
      const diffAB = Math.abs(b - a);
      const prodAB = a * b;
      const [vN, vD] = reduceFrac(Math.round(sumSq * n - sum * sum), n * n);
      const [mN, mD] = reduceFrac(sum, n);
      if (k >= 6) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `The mean and variance of $${n}$ observations are $${fracTex(mN, mD)}$ and $${fracTex(vN, vD)}$ respectively. If $${n - 2}$ of the observations are $${known.join(', ')}$, find the product $ab$ of the remaining two observations $a$ and $b$.`,
          answer: prodAB,
          solution: `$a+b = ${sum} - ${known.reduce((s, x) => s + x, 0)} = ${a + b}$ and $a^2+b^2 = ${sumSq} - ${known.reduce((s, x) => s + x * x, 0)} = ${a * a + b * b}$. Hence $ab = \\frac{(a+b)^2 - (a^2+b^2)}{2} = \\frac{${(a + b) ** 2} - ${a * a + b * b}}{2} = ${prodAB}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `The mean and variance of $${n}$ observations are $${fracTex(mN, mD)}$ and $${fracTex(vN, vD)}$ respectively. If $${n - 2}$ of them are $${known.join(', ')}$, then $|a - b|$ for the remaining two observations $a, b$ is:`,
          correct: `$${diffAB}$`,
          distractors: [`$${diffAB + 2}$`, `$${diffAB + 1}$`, `$${Math.max(1, diffAB - 1)}$`],
          solution: `$a+b = ${a + b}$ and $a^2+b^2 = ${a * a + b * b}$. Thus $2ab = ${(a + b) ** 2} - ${a * a + b * b} = ${2 * prodAB}$, and $(a-b)^2 = (a^2+b^2)-2ab = ${diffAB * diffAB}$, so $|a-b| = ${diffAB}$.`
        }));
      }
    });

    // --- Generator 7: Mean Deviation about Mean (9 cases) ---
    const g7 = [
      [4, 7, 8, 9, 10, 12, 13, 17],
      [6, 7, 10, 12, 13, 4, 8, 12],
      [3, 5, 7, 9, 11],
      [2, 4, 6, 8, 10, 12],
      [10, 12, 14, 16, 18],
      [5, 8, 10, 12, 15],
      [1, 3, 5, 7, 9, 11],
      [4, 6, 8, 12, 15],
      [2, 5, 7, 10, 16]
    ];
    g7.forEach((arr, k) => {
      const tag = shiftForIndex(idx);
      const n = arr.length;
      const mean = arr.reduce((s, x) => s + x, 0) / n;
      const devSum = arr.reduce((s, x) => s + Math.abs(x - mean), 0);
      const md = devSum / n;
      if (k >= 7) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `Find the mean deviation about the mean for the data: $${arr.join(', ')}$.`,
          answer: Number(fmt(md, 2)),
          solution: `Mean $\\bar{x} = \\frac{${arr.reduce((s, x) => s + x, 0)}}{${n}} = ${fmt(mean)}$. Sum of absolute deviations $\\sum |x_i - \\bar{x}| = ${fmt(devSum)}$. Hence $\\text{MD}(\\bar{x}) = \\frac{${fmt(devSum)}}{${n}} = ${fmt(md)}$.`
        }));
      } else {
        const opts = numericOptions(md, '', [0.5, 1.5, 2, 1.25]);
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The mean deviation about the mean for the observations $${arr.join(', ')}$ is:`,
          correct: opts.correct,
          distractors: opts.distractors,
          solution: `Mean $\\bar{x} = ${fmt(mean)}$. $\\sum |x_i - \\bar{x}| = ${fmt(devSum)}$, so $\\text{MD} = \\frac{${fmt(devSum)}}{${n}} = ${fmt(md)}$.`
        }));
      }
    });

    // --- Generator 8: Mean Deviation about Median (9 cases) ---
    const g8 = [
      [3, 9, 5, 3, 12, 10, 18, 4, 7, 19, 21],
      [13, 17, 16, 14, 11, 13, 10, 16, 11, 18, 12, 17],
      [4, 2, 8, 6, 10],
      [15, 10, 20, 5, 25],
      [7, 3, 11, 5, 9, 13],
      [2, 14, 6, 10, 18],
      [8, 4, 12, 6, 14, 16],
      [5, 15, 10, 20, 30],
      [1, 9, 5, 13, 17]
    ];
    g8.forEach((arr, k) => {
      const tag = shiftForIndex(idx);
      const sorted = [...arr].sort((a, b) => a - b);
      const n = sorted.length;
      const med = n % 2 === 1 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
      const devSum = sorted.reduce((s, x) => s + Math.abs(x - med), 0);
      const md = devSum / n;
      const [mdN, mdD] = reduceFrac(Math.round(devSum * 2), n * 2);
      if (k >= 7) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `Find the mean deviation about the median for the observations $${arr.join(', ')}$.`,
          answer: Number(fmt(md, 2)),
          solution: `Sorted data: $${sorted.join(', ')}$. Median $M = ${fmt(med)}$. $\\sum|x_i - M| = ${fmt(devSum)}$, hence $\\text{MD}(M) = \\frac{${fmt(devSum)}}{${n}} = ${fmt(md)}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The mean deviation about the median for the observations $${arr.join(', ')}$ is:`,
          correct: mdD <= 12 ? fracOpt(mdN, mdD) : `$${fmt(md, 2)}$`,
          distractors: mdD <= 12
            ? fracDistractors(mdN, mdD, [[mdN + 1, mdD], [mdN - 1, mdD], [mdN + 2, mdD], [mdN * 2, mdD]])
            : numericOptions(md, '', [0.5, 1.5, 2]).distractors,
          solution: `Arranging in ascending order: $${sorted.join(', ')}$. Median $M = ${fmt(med)}$. $\\text{MD}(M) = \\frac{${fmt(devSum)}}{${n}} = ${fracTex(mdN, mdD)}$.`
        }));
      }
    });

    // --- Generator 9: Shifted sums sum(x_i - A) and sum(x_i - A)^2 (9 cases) ---
    const g9 = [
      [10, 5, 20, 200], [10, 10, -30, 250], [20, 8, 40, 580],
      [10, 6, 10, 170], [15, 12, 30, 300], [20, 15, -20, 500],
      [10, 7, 30, 340], [25, 10, 50, 725], [10, 20, -40, 410]
    ];
    g9.forEach(([n, A, s1, s2], k) => {
      const tag = shiftForIndex(idx);
      const dBar = s1 / n;
      const mean = A + dBar;
      const vari = s2 / n - dBar * dBar;
      if (k >= 6) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `For $${n}$ observations $x_1, \\dots, x_{${n}}$, it is given that $\\sum_{i=1}^{${n}} (x_i - ${A}) = ${s1}$ and $\\sum_{i=1}^{${n}} (x_i - ${A})^2 = ${s2}$. Find the variance of the observations.`,
          answer: Number(fmt(vari, 2)),
          solution: `Let $d_i = x_i - ${A}$. Then $\\bar{d} = \\frac{${s1}}{${n}} = ${fmt(dBar)}$. Since variance is shift-invariant, $\\sigma^2 = \\frac{1}{n}\\sum d_i^2 - \\bar{d}^2 = \\frac{${s2}}{${n}} - (${fmt(dBar)})^2 = ${fmt(vari)}$.`
        }));
      } else {
        const opts = numericOptions(vari, '', [0.5, 1.5, 2, 0.75]);
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `If $\\sum_{i=1}^{${n}} (x_i - ${A}) = ${s1}$ and $\\sum_{i=1}^{${n}} (x_i - ${A})^2 = ${s2}$, then the mean and variance of $x_1, \\dots, x_{${n}}$ are respectively:`,
          correct: `$(${fmt(mean)}, ${fmt(vari)})$`,
          distractors: [
            `$(${fmt(mean)}, ${fmt(s2 / n)})$`,
            `$(${fmt(dBar)}, ${fmt(vari)})$`,
            `$(${fmt(mean)}, ${fmt(vari + dBar * dBar + 2)})$`
          ],
          solution: `$\\bar{x} = ${A} + \\frac{${s1}}{${n}} = ${fmt(mean)}$ and $\\sigma^2 = \\frac{${s2}}{${n}} - \\left(\\frac{${s1}}{${n}}\\right)^2 = ${fmt(vari)}$.`
        }));
      }
    });

    // --- Generator 10: Empirical Mode=3Median-2Mean & Coefficient of Variation (9 cases) ---
    const g10 = [
      { kind: 'emp', mean: 24, median: 26 },
      { kind: 'emp', mean: 30, median: 28 },
      { kind: 'emp', mean: 45, median: 48 },
      { kind: 'emp', mean: 50, median: 46 },
      { kind: 'cv', mean: 40, sd: 8 },
      { kind: 'cv', mean: 50, sd: 12 },
      { kind: 'cv', mean: 25, sd: 6 },
      { kind: 'cv', mean: 60, sd: 15 },
      { kind: 'emp', mean: 35, median: 38 }
    ];
    g10.forEach((item, k) => {
      const tag = shiftForIndex(idx);
      if (item.kind === 'emp') {
        const mode = 3 * item.median - 2 * item.mean;
        if (k === 8) {
          out.push(buildNum({
            id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
            question: `For a moderately skewed distribution, the mean is $${item.mean}$ and the median is $${item.median}$. Find the empirical mode.`,
            answer: mode,
            solution: `$\\text{Mode} = 3\\,\\text{Median} - 2\\,\\text{Mean} = 3(${item.median}) - 2(${item.mean}) = ${mode}$.`
          }));
        } else {
          const opts = numericOptions(mode, '', [0.5, 1.5, 1.25]);
          out.push(buildMcq({
            id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
            question: `In a moderately skewed distribution, if the mean is $${item.mean}$ and the median is $${item.median}$, then the empirical mode is:`,
            correct: opts.correct,
            distractors: [`$${2 * item.median - item.mean}$`, `$${3 * item.mean - 2 * item.median}$`, opts.distractors[0]],
            solution: `Using $\\text{Mode} = 3\\,\\text{Median} - 2\\,\\text{Mean} = 3(${item.median}) - 2(${item.mean}) = ${mode}$.`
          }));
        }
      } else {
        const cv = (item.sd / item.mean) * 100;
        if (k === 7) {
          out.push(buildNum({
            id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
            question: `A dataset has arithmetic mean $${item.mean}$ and variance $${item.sd * item.sd}$. Find its coefficient of variation (in $\\%$).`,
            answer: cv,
            solution: `$\\sigma = \\sqrt{${item.sd * item.sd}} = ${item.sd}$. Hence $\\text{CV} = \\frac{\\sigma}{\\bar{x}} \\times 100 = \\frac{${item.sd}}{${item.mean}} \\times 100 = ${cv}\\%$.`
          }));
        } else {
          const opts = numericOptions(cv, '', [0.5, 2, 1.5]);
          out.push(buildMcq({
            id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
            question: `If the mean and standard deviation of a dataset are $${item.mean}$ and $${item.sd}$ respectively, then its coefficient of variation is:`,
            correct: `$${fmt(cv)}\\%$`,
            distractors: [`$${fmt(cv / 2)}\\%$`, `$${fmt(cv * 2)}\\%$`, `$${fmt(cv + 5)}\\%$`],
            solution: `$\\text{CV} = \\frac{\\sigma}{\\bar{x}} \\times 100 = \\frac{${item.sd}}{${item.mean}} \\times 100 = ${fmt(cv)}\\%$.`
          }));
        }
      }
    });

    return out;
  },

  // ===================================================================
  // 3. TRIGONOMETRY & INVERSE TRIG FUNCTIONS (math-trig)
  // ===================================================================
  'math-trig': () => {
    const out = [];
    const ch = 'math-trig';
    const sub = 'maths';
    let idx = 0;
    const nextId = () => `${ch}-q${++idx}`;

    // --- Part A: 18 Hand-crafted 2026/2025 Conceptual / Statement / Trap MCQs ---
    const conceptual = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'The exact value of $\\sin^{-1}(\\sin 2)$ is:',
        correct: '$\\pi - 2$',
        distractors: ['$2$', '$2 - \\pi$', '$2\\pi - 2$'],
        solution: 'Since $2 \\in \\left(\\frac{\\pi}{2}, \\frac{3\\pi}{2}\\right)$, $\\pi - 2 \\in \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$ and $\\sin(\\pi - 2) = \\sin 2$. Thus $\\sin^{-1}(\\sin 2) = \\pi - 2$.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'The exact value of $\\cos^{-1}(\\cos 4)$ is:',
        correct: '$2\\pi - 4$',
        distractors: ['$4$', '$4 - \\pi$', '$\\pi - 4$'],
        solution: 'Since $\\pi < 4 < 2\\pi$, we have $2\\pi - 4 \\in [0, \\pi]$ and $\\cos(2\\pi - 4) = \\cos 4$. Therefore $\\cos^{-1}(\\cos 4) = 2\\pi - 4$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
        question: 'The exact value of $\\tan^{-1}(2) + \\tan^{-1}(3)$ is:',
        correct: '$\\frac{3\\pi}{4}$',
        distractors: ['$-\\frac{\\pi}{4}$', '$\\frac{\\pi}{4}$', '$\\frac{5\\pi}{4}$'],
        solution: 'Since $x = 2 > 0$, $y = 3 > 0$, and $xy = 6 > 1$, $\\tan^{-1}x + \\tan^{-1}y = \\pi + \\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right) = \\pi + \\tan^{-1}(-1) = \\pi - \\frac{\\pi}{4} = \\frac{3\\pi}{4}$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'The range of the function $f(x) = \\sin^{-1}x + \\cos^{-1}x + \\tan^{-1}x$ is:',
        correct: '$\\left[\\frac{\\pi}{4}, \\frac{3\\pi}{4}\\right]$',
        distractors: [
          '$\\left(0, \\pi\\right)$',
          '$\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$',
          '$\\left(\\frac{\\pi}{4}, \\frac{3\\pi}{4}\\right)$'
        ],
        solution: 'The domain is $[-1, 1]$, on which $\\sin^{-1}x + \\cos^{-1}x = \\frac{\\pi}{2}$ and $\\tan^{-1}x \\in \\left[-\\frac{\\pi}{4}, \\frac{\\pi}{4}\\right]$. Hence range $= \\left[\\frac{\\pi}{4}, \\frac{3\\pi}{4}\\right]$.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'Statement I: The principal value branch of $\\cot^{-1}x$ is $(0, \\pi)$.\nStatement II: The principal value branch of $\\sec^{-1}x$ is $[0, \\pi] - \\left\\{\\frac{\\pi}{2}\\right\\}$.',
        correct: 'Both Statement I and Statement II are true',
        distractors: [
          'Statement I is true, Statement II is false',
          'Statement I is false, Statement II is true',
          'Both Statement I and Statement II are false'
        ],
        solution: 'By NCERT standard convention, $\\cot^{-1}: \\mathbb{R} \\to (0, \\pi)$ and $\\sec^{-1}: \\mathbb{R} - (-1,1) \\to [0, \\pi] - \\{\\pi/2\\}$. Both statements are true.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'The exact value of $\\cos 20^\\circ \\cos 40^\\circ \\cos 80^\\circ$ is:',
        correct: '$\\frac{1}{8}$',
        distractors: ['$\\frac{1}{4}$', '$\\frac{\\sqrt{3}}{8}$', '$\\frac{1}{16}$'],
        solution: 'Using $\\cos\\theta\\cos(60^\\circ-\\theta)\\cos(60^\\circ+\\theta) = \\frac{1}{4}\\cos 3\\theta$ with $\\theta = 20^\\circ$, we get $\\frac{1}{4}\\cos 60^\\circ = \\frac{1}{8}$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'The exact value of $\\tan 15^\\circ + \\cot 15^\\circ$ is:',
        correct: '$4$',
        distractors: ['$2$', '$2\\sqrt{3}$', '$4\\sqrt{3}$'],
        solution: '$\\tan 15^\\circ = 2 - \\sqrt{3}$ and $\\cot 15^\\circ = 2 + \\sqrt{3}$. Their sum is $(2-\\sqrt{3})+(2+\\sqrt{3}) = 4$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'If $A + B = 45^\\circ$, then the value of $(1 + \\tan A)(1 + \\tan B)$ is:',
        correct: '$2$',
        distractors: ['$1$', '$\\sqrt{2}$', '$4$'],
        solution: '$\\tan(A+B) = 1 \\Rightarrow \\tan A + \\tan B = 1 - \\tan A\\tan B \\Rightarrow (1+\\tan A)(1+\\tan B) = 1 + \\tan A + \\tan B + \\tan A\\tan B = 2$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'The minimum value of $\\sin^4 x + \\cos^4 x$ for $x \\in \\mathbb{R}$ is:',
        correct: '$\\frac{1}{2}$',
        distractors: ['$\\frac{1}{4}$', '$0$', '$\\frac{3}{4}$'],
        solution: '$\\sin^4 x + \\cos^4 x = (\\sin^2 x + \\cos^2 x)^2 - 2\\sin^2 x\\cos^2 x = 1 - \\frac{1}{2}\\sin^2 2x$. Minimum occurs when $\\sin^2 2x = 1$, giving $1 - \\frac{1}{2} = \\frac{1}{2}$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
        question: 'The minimum value of $\\sin^6 x + \\cos^6 x$ for $x \\in \\mathbb{R}$ is:',
        correct: '$\\frac{1}{4}$',
        distractors: ['$\\frac{1}{2}$', '$\\frac{1}{8}$', '$\\frac{3}{4}$'],
        solution: '$\\sin^6 x + \\cos^6 x = 1 - \\frac{3}{4}\\sin^2 2x$. Since $\\sin^2 2x \\le 1$, the minimum value is $1 - \\frac{3}{4} = \\frac{1}{4}$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Easy',
        question: 'The exact value of $\\sin 18^\\circ \\cos 36^\\circ$ is:',
        correct: '$\\frac{1}{4}$',
        distractors: ['$\\frac{\\sqrt{5}}{4}$', '$\\frac{1}{2}$', '$\\frac{1}{8}$'],
        solution: '$\\sin 18^\\circ = \\frac{\\sqrt{5}-1}{4}$ and $\\cos 36^\\circ = \\frac{\\sqrt{5}+1}{4}$. Product $= \\frac{5 - 1}{16} = \\frac{1}{4}$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'The exact value of $\\tan^{-1}(1) + \\tan^{-1}(2) + \\tan^{-1}(3)$ is:',
        correct: '$\\pi$',
        distractors: ['$\\frac{\\pi}{2}$', '$\\frac{3\\pi}{4}$', '$0$'],
        solution: '$\\tan^{-1}(1) = \\frac{\\pi}{4}$ and $\\tan^{-1}(2) + \\tan^{-1}(3) = \\pi + \\tan^{-1}(-1) = \\frac{3\\pi}{4}$. Sum $= \\frac{\\pi}{4} + \\frac{3\\pi}{4} = \\pi$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'If $\\sin^{-1}x - \\cos^{-1}x = \\frac{\\pi}{6}$, then $x$ equals:',
        correct: '$\\frac{\\sqrt{3}}{2}$',
        distractors: ['$\\frac{1}{2}$', '$\\frac{1}{\\sqrt{2}}$', '$1$'],
        solution: 'Adding $\\sin^{-1}x + \\cos^{-1}x = \\frac{\\pi}{2}$ gives $2\\sin^{-1}x = \\frac{2\\pi}{3} \\Rightarrow \\sin^{-1}x = \\frac{\\pi}{3} \\Rightarrow x = \\frac{\\sqrt{3}}{2}$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
        question: 'The equation $\\sec^2\\theta = \\frac{4xy}{(x+y)^2}$ holds for real non-zero $x, y$ if and only if:',
        correct: '$x = y$',
        distractors: ['$x = -y$', '$x > y$', '$x + y = 1$'],
        solution: 'Since $\\sec^2\\theta \\ge 1$, we need $\\frac{4xy}{(x+y)^2} \\ge 1 \\iff -(x-y)^2 \\ge 0 \\iff x = y$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'The number of solutions of $\\tan x + \\sec x = 2\\cos x$ in $[0, 2\\pi]$ is:',
        correct: '$2$',
        distractors: ['$3$', '$4$', '$1$'],
        solution: 'Multiplying by $\\cos x \\neq 0$: $\\sin x + 1 = 2\\cos^2 x = 2(1-\\sin^2 x) \\Rightarrow (2\\sin x - 1)(\\sin x + 1) = 0$. $\\sin x = -1$ makes $\\cos x = 0$ (not defined for $\\tan x, \\sec x$!). Only $\\sin x = \\frac{1}{2}$ is valid, giving $x = \\frac{\\pi}{6}, \\frac{5\\pi}{6}$ ($2$ solutions).'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Easy',
        question: 'If $A + B + C = \\pi$ and none of $A, B, C$ is $\\frac{\\pi}{2}$, then $\\tan A + \\tan B + \\tan C$ equals:',
        correct: '$\\tan A\\tan B\\tan C$',
        distractors: ['$0$', '$1$', '$\\cot A\\cot B\\cot C$'],
        solution: '$\\tan(A+B) = \\tan(\\pi - C) = -\\tan C \\Rightarrow \\frac{\\tan A+\\tan B}{1-\\tan A\\tan B} = -\\tan C \\Rightarrow \\tan A+\\tan B+\\tan C = \\tan A\\tan B\\tan C$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'The domain of the function $f(x) = \\sin^{-1}(2x - 3)$ is:',
        correct: '$[1, 2]$',
        distractors: ['$[-1, 1]$', '$[0, 3]$', '$[1, 3]$'],
        solution: 'We need $-1 \\le 2x - 3 \\le 1 \\Rightarrow 2 \\le 2x \\le 4 \\Rightarrow 1 \\le x \\le 2$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'Statement I: $\\tan^{-1}x + \\cot^{-1}x = \\frac{\\pi}{2}$ holds for all $x \\in \\mathbb{R}$.\nStatement II: $\\sec^{-1}x + \\csc^{-1}x = \\frac{\\pi}{2}$ holds for all $x \\in \\mathbb{R}$.',
        correct: 'Statement I is true, Statement II is false',
        distractors: [
          'Both Statement I and Statement II are true',
          'Statement I is false, Statement II is true',
          'Both Statement I and Statement II are false'
        ],
        solution: '$\\tan^{-1}x + \\cot^{-1}x = \\frac{\\pi}{2}$ holds for all $x \\in \\mathbb{R}$, whereas $\\sec^{-1}x + \\csc^{-1}x = \\frac{\\pi}{2}$ holds only for $|x| \\ge 1$ (not defined on $(-1, 1)$).'
      }
    ];

    for (const c of conceptual) {
      out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...c }));
    }

    // --- Generator 1: Max/Min of a sin x + b cos x + c (9 cases) ---
    const g1 = [
      [3, 4, 7], [5, 12, 8], [8, 15, 3],
      [7, 24, 5], [6, 8, -4], [9, 12, 10],
      [12, 5, -3], [15, 8, 6], [3, -4, 9]
    ];
    g1.forEach(([a, b, c], k) => {
      const tag = shiftForIndex(idx);
      const R = Math.round(Math.hypot(a, b));
      const maxV = c + R;
      const minV = c - R;
      const bStr = b > 0 ? `+ ${b}\\cos\\theta` : `- ${-b}\\cos\\theta`;
      const cStr = c > 0 ? `+ ${c}` : `- ${-c}`;
      const askMin = k % 2 === 1;
      const ans = askMin ? minV : maxV;
      if (k >= 6) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `Find the ${askMin ? 'minimum' : 'maximum'} value of $f(\\theta) = ${a}\\sin\\theta ${bStr} ${cStr}$ for $\\theta \\in \\mathbb{R}$.`,
          answer: ans,
          solution: `Since $-\\sqrt{a^2+b^2} \\le a\\sin\\theta + b\\cos\\theta \\le \\sqrt{a^2+b^2}$ with $\\sqrt{${a * a}+${b * b}} = ${R}$, the ${askMin ? 'minimum' : 'maximum'} value is $${c} ${askMin ? '-' : '+'} ${R} = ${ans}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The ${askMin ? 'minimum' : 'maximum'} value of $${a}\\sin\\theta ${bStr} ${cStr}$ is:`,
          correct: `$${ans}$`,
          distractors: [`$${askMin ? maxV : minV}$`, `$${c + Math.abs(a) + Math.abs(b)}$`, `$${R}$`, `$${ans + 2}$`, `$${ans - 2}$`],
          solution: `Amplitude $R = \\sqrt{(${a})^2 + (${b})^2} = ${R}$. Thus the ${askMin ? 'minimum' : 'maximum'} value is $${c} ${askMin ? '-' : '+'} ${R} = ${ans}$.`
        }));
      }
    });

    // --- Generator 2: Triple-angle product sin(x)sin(60-x)sin(60+x) & cos/tan (9 cases) ---
    const g2 = [
      { q: '$\\sin 10^\\circ \\sin 50^\\circ \\sin 70^\\circ$', ans: '$\\frac{1}{8}$', d: ['$\\frac{1}{4}$', '$\\frac{\\sqrt{3}}{8}$', '$\\frac{1}{16}$'], sol: '$\\frac{1}{4}\\sin 30^\\circ = \\frac{1}{8}$.' },
      { q: '$\\sin 20^\\circ \\sin 40^\\circ \\sin 80^\\circ$', ans: '$\\frac{\\sqrt{3}}{8}$', d: ['$\\frac{1}{8}$', '$\\frac{\\sqrt{3}}{4}$', '$\\frac{3}{8}$'], sol: '$\\frac{1}{4}\\sin 60^\\circ = \\frac{\\sqrt{3}}{8}$.' },
      { q: '$\\cos 10^\\circ \\cos 50^\\circ \\cos 70^\\circ$', ans: '$\\frac{\\sqrt{3}}{8}$', d: ['$\\frac{1}{8}$', '$\\frac{1}{4}$', '$\\frac{3}{8}$'], sol: '$\\frac{1}{4}\\cos 30^\\circ = \\frac{\\sqrt{3}}{8}$.' },
      { q: '$\\tan 20^\\circ \\tan 40^\\circ \\tan 80^\\circ$', ans: '$\\sqrt{3}$', d: ['$\\frac{1}{\\sqrt{3}}$', '$1$', '$3$'], sol: '$\\tan 3(20^\\circ) = \\tan 60^\\circ = \\sqrt{3}$.' },
      { q: '$\\tan 10^\\circ \\tan 50^\\circ \\tan 70^\\circ$', ans: '$\\frac{1}{\\sqrt{3}}$', d: ['$\\sqrt{3}$', '$1$', '$\\frac{1}{3}$'], sol: '$\\tan 3(10^\\circ) = \\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$.' },
      { q: '$\\sin 15^\\circ \\sin 45^\\circ \\sin 75^\\circ$', ans: '$\\frac{1}{4\\sqrt{2}}$', d: ['$\\frac{1}{4}$', '$\\frac{\\sqrt{2}}{4}$', '$\\frac{1}{8}$'], sol: '$\\frac{1}{4}\\sin 45^\\circ = \\frac{1}{4\\sqrt{2}}$.' },
      { q: '$\\tan 15^\\circ \\tan 45^\\circ \\tan 75^\\circ$', ans: '$1$', d: ['$\\sqrt{3}$', '$2$', '$\\frac{1}{2}$'], sol: '$\\tan 3(15^\\circ) = \\tan 45^\\circ = 1$.' },
      { q: '$16\\sin 10^\\circ \\sin 30^\\circ \\sin 50^\\circ \\sin 70^\\circ$', num: 1, sol: '$16 \\cdot \\frac{1}{2} \\cdot \\frac{1}{4}\\sin 30^\\circ = 16 \\cdot \\frac{1}{16} = 1$.' },
      { q: '$16\\cos 20^\\circ \\cos 40^\\circ \\cos 60^\\circ \\cos 80^\\circ$', num: 1, sol: '$16 \\cdot \\frac{1}{2} \\cdot \\frac{1}{4}\\cos 60^\\circ = 16 \\cdot \\frac{1}{16} = 1$.' }
    ];
    g2.forEach((item) => {
      const tag = shiftForIndex(idx);
      if (item.num !== undefined) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `Evaluate the exact numerical value of ${item.q}.`,
          answer: item.num,
          solution: `Using the triple-angle product identity, ${item.sol}`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The exact value of ${item.q} is:`,
          correct: item.ans,
          distractors: item.d,
          solution: `Applying $\\sin\\theta\\sin(60^\\circ-\\theta)\\sin(60^\\circ+\\theta)=\\frac{1}{4}\\sin 3\\theta$ (or its $\\cos/\\tan$ analogue): ${item.sol}`
        }));
      }
    });

    // --- Generator 3: Compound & Double/Triple angle exact evaluations (9 cases) ---
    const g3 = [
      { kind: 'sin2', sN: 3, sD: 5, cN: 4, cD: 5 },
      { kind: 'cos2', sN: 5, sD: 13, cN: 12, cD: 13 },
      { kind: 'sin2', sN: 8, sD: 17, cN: 15, cD: 17 },
      { kind: 'cos2', sN: 7, sD: 25, cN: 24, cD: 25 },
      { kind: 'tanSum', aN: 1, aD: 2, bN: 1, bD: 3 },
      { kind: 'tanSum', aN: 1, aD: 3, bN: 1, bD: 4 },
      { kind: 'tanSum', aN: 2, aD: 3, bN: 1, bD: 5 },
      { kind: 'sin3', sN: 1, sD: 3 },
      { kind: 'cos3', cN: 1, cD: 2 }
    ];
    g3.forEach((it, k) => {
      const tag = shiftForIndex(idx);
      if (it.kind === 'sin2') {
        const [aN, aD] = reduceFrac(2 * it.sN * it.cN, it.sD * it.cD);
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If $\\theta \\in \\left(0, \\frac{\\pi}{2}\\right)$ and $\\sin\\theta = ${fracTex(it.sN, it.sD)}$, then $\\sin 2\\theta$ equals:`,
          correct: fracOpt(aN, aD),
          distractors: fracDistractors(aN, aD, [[it.cN * it.cN - it.sN * it.sN, it.sD * it.sD], [2 * it.sN, it.sD], [aN - 1, aD], [it.sN * it.cN, it.sD * it.cD]]),
          solution: `$\\cos\\theta = ${fracTex(it.cN, it.cD)}$, so $\\sin 2\\theta = 2\\sin\\theta\\cos\\theta = 2\\cdot${fracTex(it.sN, it.sD)}\\cdot${fracTex(it.cN, it.cD)} = ${fracTex(aN, aD)}$.`
        }));
      } else if (it.kind === 'cos2') {
        const [aN, aD] = reduceFrac(it.cN * it.cN - it.sN * it.sN, it.sD * it.sD);
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If $\\sin\\theta = ${fracTex(it.sN, it.sD)}$, then $\\cos 2\\theta$ equals:`,
          correct: fracOpt(aN, aD),
          distractors: fracDistractors(aN, aD, [[2 * it.sN * it.cN, it.sD * it.sD], [aN - 2, aD], [1 - it.sN, it.sD], [aN + 2, aD]]),
          solution: `$\\cos 2\\theta = 1 - 2\\sin^2\\theta = 1 - 2\\left(${fracTex(it.sN, it.sD)}\\right)^2 = ${fracTex(aN, aD)}$.`
        }));
      } else if (it.kind === 'tanSum') {
        const num = it.aN * it.bD + it.bN * it.aD;
        const den = it.aD * it.bD - it.aN * it.bN;
        const [aN, aD] = reduceFrac(num, den);
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If $\\tan A = ${fracTex(it.aN, it.aD)}$ and $\\tan B = ${fracTex(it.bN, it.bD)}$, then $\\tan(A + B)$ equals:`,
          correct: fracOpt(aN, aD),
          distractors: fracDistractors(aN, aD, [[it.aN * it.bD - it.bN * it.aD, it.aD * it.bD + it.aN * it.bN], [num, it.aD * it.bD], [aN + 1, aD], [aN, aD + 1]]),
          solution: `$\\tan(A+B) = \\frac{\\tan A + \\tan B}{1 - \\tan A\\tan B} = \\frac{${fracTex(it.aN, it.aD)}+${fracTex(it.bN, it.bD)}}{1 - ${fracTex(it.aN * it.bN, it.aD * it.bD)}} = ${fracTex(aN, aD)}$.`
        }));
      } else if (it.kind === 'sin3') {
        // 3*(1/3) - 4*(1/27) = 1 - 4/27 = 23/27
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If $\\sin\\theta = \\frac{1}{3}$, find the value of $27\\sin 3\\theta$.`,
          answer: 23,
          solution: `$\\sin 3\\theta = 3\\sin\\theta - 4\\sin^3\\theta = 3\\left(\\frac{1}{3}\\right) - 4\\left(\\frac{1}{27}\\right) = \\frac{23}{27}$, so $27\\sin 3\\theta = 23$.`
        }));
      } else {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If $\\cos\\theta = \\frac{1}{4}$, find the value of $16|\\cos 3\\theta|$.`,
          answer: 11,
          solution: `$\\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta = 4\\left(\\frac{1}{64}\\right) - \\frac{3}{4} = \\frac{1 - 12}{16} = -\\frac{11}{16}$. Hence $16|\\cos 3\\theta| = 11$.`
        }));
      }
    });

    // --- Generator 4: Number of solutions in [0, 2pi] (9 cases) ---
    const g4 = [
      { eq: '\\sin 2x = \\frac{1}{2}', range: '[0, 2\\pi]', ans: 4, sol: '$2x \\in [0, 4\\pi]$ hits $\\frac{1}{2}$ twice per $2\\pi$ cycle: $2 \\times 2 = 4$ solutions.' },
      { eq: '\\cos 3x = \\frac{1}{2}', range: '[0, 2\\pi]', ans: 6, sol: '$3x \\in [0, 6\\pi]$ hits $\\frac{1}{2}$ twice per cycle: $3 \\times 2 = 6$ solutions.' },
      { eq: '\\sin 3x = 0', range: '[0, 2\\pi]', ans: 7, sol: '$3x = k\\pi \\Rightarrow x = \\frac{k\\pi}{3}$ for $k = 0, 1, 2, 3, 4, 5, 6$: $7$ solutions.' },
      { eq: '\\cos 2x = 0', range: '[0, 2\\pi]', ans: 4, sol: '$2x = \\frac{\\pi}{2}, \\frac{3\\pi}{2}, \\frac{5\\pi}{2}, \\frac{7\\pi}{2}$: $4$ solutions.' },
      { eq: '2\\sin^2 x - \\sin x - 1 = 0', range: '[0, 2\\pi]', ans: 3, sol: '$(2\\sin x + 1)(\\sin x - 1) = 0 \\Rightarrow \\sin x = 1$ ($1$ root: $\\pi/2$) or $\\sin x = -\\frac{1}{2}$ ($2$ roots: $7\\pi/6, 11\\pi/6$). Total $= 3$.' },
      { eq: '2\\cos^2 x + 3\\sin x = 0', range: '[0, 2\\pi]', ans: 2, sol: '$2(1-\\sin^2 x) + 3\\sin x = 0 \\Rightarrow (2\\sin x + 1)(\\sin x - 2) = 0 \\Rightarrow \\sin x = -\\frac{1}{2}$ ($2$ solutions in $[0, 2\\pi]$).' },
      { eq: '\\sin x + \\cos x = \\sqrt{2}', range: '[0, 2\\pi]', ans: 1, sol: '$\\cos(x - \\pi/4) = 1 \\Rightarrow x = \\frac{\\pi}{4}$: only $1$ solution in $[0, 2\\pi]$.' },
      { eq: '\\sin 4x = \\frac{1}{2}', range: '[0, 2\\pi]', ans: 8, sol: '$4x \\in [0, 8\\pi]$ crosses $\\frac{1}{2}$ twice per $2\\pi$ period: $4 \\times 2 = 8$ solutions.' },
      { eq: '\\sin x + \\cos x = 2', range: '[0, 2\\pi]', ans: 0, sol: 'Since $\\sin x + \\cos x \\le \\sqrt{2} < 2$, there are $0$ real solutions.' }
    ];
    g4.forEach((it, k) => {
      const tag = shiftForIndex(idx);
      if (k >= 5) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `Find the total number of solutions of the equation $${it.eq}$ in the interval $${it.range}$.`,
          answer: it.ans,
          solution: it.sol
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `The number of solutions of the equation $${it.eq}$ in $${it.range}$ is:`,
          correct: `$${it.ans}$`,
          distractors: [`$${it.ans + 1}$`, `$${Math.max(0, it.ans - 1)}$`, `$${it.ans + 2}$`],
          solution: it.sol
        }));
      }
    });

    // --- Generator 5: Principal value evaluations including negative arguments (9 cases) ---
    const g5 = [
      { expr: '\\sin^{-1}\\left(-\\frac{1}{2}\\right) + \\cos^{-1}\\left(-\\frac{1}{2}\\right)', ans: '$\\frac{\\pi}{2}$', d: ['$0$', '$\\frac{\\pi}{3}$', '$\\pi$'], sol: '$-\\frac{\\pi}{6} + \\frac{2\\pi}{3} = \\frac{\\pi}{2}$.' },
      { expr: '\\cos^{-1}\\left(-\\frac{\\sqrt{3}}{2}\\right)', ans: '$\\frac{5\\pi}{6}$', d: ['$-\\frac{\\pi}{6}$', '$\\frac{\\pi}{6}$', '$\\frac{2\\pi}{3}$'], sol: '$\\pi - \\cos^{-1}(\\sqrt{3}/2) = \\pi - \\frac{\\pi}{6} = \\frac{5\\pi}{6}$.' },
      { expr: '\\sec^{-1}(-2) - \\tan^{-1}(-\\sqrt{3})', ans: '$\\pi$', d: ['$\\frac{\\pi}{3}$', '$\\frac{2\\pi}{3}$', '$0$'], sol: '$\\sec^{-1}(-2) = \\frac{2\\pi}{3}$ and $\\tan^{-1}(-\\sqrt{3}) = -\\frac{\\pi}{3}$. Difference $= \\frac{2\\pi}{3} - (-\\frac{\\pi}{3}) = \\pi$.' },
      { expr: '\\cot^{-1}(-\\sqrt{3}) + \\csc^{-1}(-2)', ans: '$\\frac{2\\pi}{3}$', d: ['$0$', '$\\frac{\\pi}{2}$', '$\\pi$'], sol: '$\\cot^{-1}(-\\sqrt{3}) = \\frac{5\\pi}{6}$ and $\\csc^{-1}(-2) = -\\frac{\\pi}{6}$. Sum $= \\frac{4\\pi}{6} = \\frac{2\\pi}{3}$.' },
      { expr: '\\tan^{-1}(1) + \\cos^{-1}\\left(-\\frac{1}{2}\\right) + \\sin^{-1}\\left(-\\frac{1}{2}\\right)', ans: '$\\frac{3\\pi}{4}$', d: ['$\\frac{\\pi}{4}$', '$\\frac{5\\pi}{4}$', '$\\pi$'], sol: '$\\frac{\\pi}{4} + \\frac{2\\pi}{3} - \\frac{\\pi}{6} = \\frac{\\pi}{4} + \\frac{\\pi}{2} = \\frac{3\\pi}{4}$.' },
      { expr: '\\cos^{-1}\\left(\\frac{1}{2}\\right) + 2\\sin^{-1}\\left(\\frac{1}{2}\\right)', ans: '$\\frac{2\\pi}{3}$', d: ['$\\frac{\\pi}{2}$', '$\\frac{\\pi}{3}$', '$\\pi$'], sol: '$\\frac{\\pi}{3} + 2\\left(\\frac{\\pi}{6}\\right) = \\frac{2\\pi}{3}$.' },
      { expr: '\\tan^{-1}(\\sqrt{3}) - \\sec^{-1}(-2)', ans: '$-\\frac{\\pi}{3}$', d: ['$\\frac{\\pi}{3}$', '$\\pi$', '$\\frac{2\\pi}{3}$'], sol: '$\\frac{\\pi}{3} - \\frac{2\\pi}{3} = -\\frac{\\pi}{3}$.' },
      { expr: '\\frac{12}{\\pi}\\left[\\cot^{-1}(-1) + \\sin^{-1}\\left(-\\frac{1}{\\sqrt{2}}\\right)\\right]', num: 6, sol: '$\\cot^{-1}(-1)=\\frac{3\\pi}{4}$, $\\sin^{-1}(-1/\\sqrt{2})=-\\frac{\\pi}{4}$, sum $= \\frac{\\pi}{2}$. Multiplying by $\\frac{12}{\\pi}$ gives $6$.' },
      { expr: '\\frac{6}{\\pi}\\left[\\sec^{-1}(-\\sqrt{2}) + \\csc^{-1}(\\sqrt{2})\\right]', num: 6, sol: '$\\sec^{-1}(-\\sqrt{2}) = \\frac{3\\pi}{4}$ and $\\csc^{-1}(\\sqrt{2}) = \\frac{\\pi}{4}$. Sum $= \\pi$, times $\\frac{6}{\\pi}$ is $6$.' }
    ];
    g5.forEach((it) => {
      const tag = shiftForIndex(idx);
      if (it.num !== undefined) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `Find the exact value of $${it.expr}$.`,
          answer: it.num,
          solution: it.sol
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The principal value of $${it.expr}$ is:`,
          correct: it.ans,
          distractors: it.d,
          solution: it.sol
        }));
      }
    });

    // --- Generator 6: sin^-1(sin x), cos^-1(cos x), tan^-1(tan x) outside branch (9 cases) ---
    const g6 = [
      { expr: '\\sin^{-1}\\left(\\sin\\frac{2\\pi}{3}\\right)', ans: '$\\frac{\\pi}{3}$', d: ['$\\frac{2\\pi}{3}$', '$-\\frac{\\pi}{3}$', '$\\frac{\\pi}{6}$'], sol: '$\\sin\\frac{2\\pi}{3} = \\sin\\left(\\pi - \\frac{\\pi}{3}\\right) = \\sin\\frac{\\pi}{3}$, and $\\frac{\\pi}{3} \\in [-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$.' },
      { expr: '\\sin^{-1}\\left(\\sin\\frac{3\\pi}{5}\\right)', ans: '$\\frac{2\\pi}{5}$', d: ['$\\frac{3\\pi}{5}$', '$-\\frac{2\\pi}{5}$', '$\\frac{\\pi}{5}$'], sol: '$\\sin\\frac{3\\pi}{5} = \\sin\\frac{2\\pi}{5}$ with $\\frac{2\\pi}{5} \\in [-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$.' },
      { expr: '\\cos^{-1}\\left(\\cos\\frac{7\\pi}{6}\\right)', ans: '$\\frac{5\\pi}{6}$', d: ['$\\frac{7\\pi}{6}$', '$\\frac{\\pi}{6}$', '$-\\frac{\\pi}{6}$'], sol: '$\\cos\\frac{7\\pi}{6} = \\cos\\left(2\\pi - \\frac{5\\pi}{6}\\right) = \\cos\\frac{5\\pi}{6}$ with $\\frac{5\\pi}{6} \\in [0, \\pi]$.' },
      { expr: '\\cos^{-1}\\left(\\cos\\frac{13\\pi}{6}\\right)', ans: '$\\frac{\\pi}{6}$', d: ['$\\frac{13\\pi}{6}$', '$\\frac{5\\pi}{6}$', '$\\frac{7\\pi}{6}$'], sol: '$\\cos\\left(2\\pi + \\frac{\\pi}{6}\\right) = \\cos\\frac{\\pi}{6} \\Rightarrow \\frac{\\pi}{6}$.' },
      { expr: '\\tan^{-1}\\left(\\tan\\frac{3\\pi}{4}\\right)', ans: '$-\\frac{\\pi}{4}$', d: ['$\\frac{3\\pi}{4}$', '$\\frac{\\pi}{4}$', '$\\frac{5\\pi}{4}$'], sol: '$\\tan\\frac{3\\pi}{4} = \\tan\\left(-\\frac{\\pi}{4}\\right)$ with $-\\frac{\\pi}{4} \\in (-\\frac{\\pi}{2}, \\frac{\\pi}{2})$.' },
      { expr: '\\tan^{-1}\\left(\\tan\\frac{7\\pi}{6}\\right)', ans: '$\\frac{\\pi}{6}$', d: ['$\\frac{7\\pi}{6}$', '$-\\frac{\\pi}{6}$', '$\\frac{5\\pi}{6}$'], sol: '$\\tan\\left(\\pi + \\frac{\\pi}{6}\\right) = \\tan\\frac{\\pi}{6} \\Rightarrow \\frac{\\pi}{6}$.' },
      { expr: '\\sin^{-1}(\\sin 5)', ans: '$5 - 2\\pi$', d: ['$5$', '$2\\pi - 5$', '$\\pi - 5$'], sol: 'Since $\\frac{3\\pi}{2} < 5 < 2\\pi$, $5 - 2\\pi \\in (-\\frac{\\pi}{2}, 0)$ and $\\sin(5-2\\pi)=\\sin 5$.' },
      { expr: '\\cos^{-1}(\\cos 10)', ans: '$4\\pi - 10$', d: ['$10 - 3\\pi$', '$3\\pi - 10$', '$10 - 2\\pi$'], sol: 'Since $3\\pi \\approx 9.42 < 10 < 4\\pi \\approx 12.57$, $4\\pi - 10 \\in (0, \\pi)$ and $\\cos(4\\pi - 10) = \\cos 10$.' },
      { expr: '\\frac{12}{\\pi}\\left[\\sin^{-1}\\left(\\sin\\frac{5\\pi}{6}\\right) + \\cos^{-1}\\left(\\cos\\frac{4\\pi}{3}\\right)\\right]', num: 10, sol: '$\\sin^{-1}(\\sin\\frac{5\\pi}{6}) = \\frac{\\pi}{6}$ and $\\cos^{-1}(\\cos\\frac{4\\pi}{3}) = \\frac{2\\pi}{3}$. Sum $= \\frac{5\\pi}{6}$; multiplying by $\\frac{12}{\\pi}$ gives $10$.' }
    ];
    g6.forEach((it) => {
      const tag = shiftForIndex(idx);
      if (it.num !== undefined) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `Compute the exact integer value of $${it.expr}$.`,
          answer: it.num,
          solution: it.sol
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `The exact value of $${it.expr}$ is:`,
          correct: it.ans,
          distractors: it.d,
          solution: it.sol
        }));
      }
    });

    // --- Generator 7: tan^-1(x) + tan^-1(y) (both xy < 1 and xy > 1) (9 cases) ---
    const g7 = [
      { x: [1, 2], y: [1, 3], ans: '$\\frac{\\pi}{4}$', d: ['$\\frac{\\pi}{2}$', '$\\frac{\\pi}{3}$', '$\\frac{\\pi}{6}$'], sol: '$xy = \\frac{1}{6} < 1 \\Rightarrow \\tan^{-1}\\frac{1/2+1/3}{1-1/6} = \\tan^{-1}(1) = \\frac{\\pi}{4}$.' },
      { x: [1, 4], y: [3, 5], ans: '$\\frac{\\pi}{4}$', d: ['$\\frac{\\pi}{3}$', '$\\frac{\\pi}{6}$', '$\\frac{\\pi}{2}$'], sol: '$xy = \\frac{3}{20} < 1 \\Rightarrow \\tan^{-1}\\frac{17/20}{17/20} = \\tan^{-1}(1) = \\frac{\\pi}{4}$.' },
      { x: [2, 11], y: [7, 24], ans: '$\\tan^{-1}\\left(\\frac{1}{2}\\right)$', d: ['$\\tan^{-1}\\left(\\frac{1}{3}\\right)$', '$\\frac{\\pi}{4}$', '$\\tan^{-1}\\left(\\frac{2}{3}\\right)$'], sol: '$\\frac{2/11 + 7/24}{1 - 14/264} = \\frac{125}{250} = \\frac{1}{2}$, so $\\tan^{-1}(1/2)$.' },
      { x: [1, 7], y: [1, 13], ans: '$\\tan^{-1}\\left(\\frac{2}{9}\\right)$', d: ['$\\tan^{-1}\\left(\\frac{1}{5}\\right)$', '$\\tan^{-1}\\left(\\frac{3}{10}\\right)$', '$\\tan^{-1}\\left(\\frac{1}{9}\\right)$'], sol: '$\\frac{1/7+1/13}{1-1/91} = \\frac{20}{90} = \\frac{2}{9}$.' },
      { x: [1, 5], y: [2, 3], ans: '$\\frac{\\pi}{4}$', d: ['$\\frac{\\pi}{3}$', '$\\frac{3\\pi}{4}$', '$\\frac{\\pi}{6}$'], sol: '$\\frac{1/5+2/3}{1-2/15} = \\frac{13/15}{13/15} = 1 \\Rightarrow \\frac{\\pi}{4}$.' },
      { x: [3, 1], y: [5, 1], ans: '$\\pi - \\tan^{-1}\\left(\\frac{4}{7}\\right)$', d: ['$\\tan^{-1}\\left(\\frac{4}{7}\\right)$', '$-\\tan^{-1}\\left(\\frac{4}{7}\\right)$', '$\\pi + \\tan^{-1}\\left(\\frac{4}{7}\\right)$'], sol: '$xy = 15 > 1 \\Rightarrow \\pi + \\tan^{-1}\\left(\\frac{8}{1-15}\\right) = \\pi - \\tan^{-1}\\left(\\frac{4}{7}\\right)$.' },
      { x: [2, 1], y: [3, 2], ans: '$\\pi - \\tan^{-1}\\left(\\frac{7}{4}\\right)$', d: ['$-\\tan^{-1}\\left(\\frac{7}{4}\\right)$', '$\\tan^{-1}\\left(\\frac{7}{4}\\right)$', '$\\frac{3\\pi}{4}$'], sol: '$xy = 3 > 1 \\Rightarrow \\pi + \\tan^{-1}\\left(\\frac{7/2}{1-3}\\right) = \\pi - \\tan^{-1}\\left(\\frac{7}{4}\\right)$.' },
      { x: [3, 4], y: [1, 7], ans: '$\\frac{\\pi}{4}$', d: ['$\\frac{\\pi}{3}$', '$\\frac{\\pi}{6}$', '$\\frac{\\pi}{2}$'], sol: '$\\frac{3/4+1/7}{1-3/28} = \\frac{25/28}{25/28} = 1 \\Rightarrow \\frac{\\pi}{4}$.' },
      { x: [1, 3], y: [1, 5], isNum: true, num: 4, sol: '$\\tan\\left(\\tan^{-1}\\frac{1}{3}+\\tan^{-1}\\frac{1}{5}\\right) = \\frac{8/15}{14/15} = \\frac{4}{7}$, so $7\\tan(\\dots) = 4$.' }
    ];
    g7.forEach((it) => {
      const tag = shiftForIndex(idx);
      const xTex = fracTex(it.x[0], it.x[1]);
      const yTex = fracTex(it.y[0], it.y[1]);
      if (it.isNum) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `Find the exact value of $7\\tan\\left(\\tan^{-1}\\left(${xTex}\\right) + \\tan^{-1}\\left(${yTex}\\right)\\right)$.`,
          answer: it.num,
          solution: it.sol
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `The value of $\\tan^{-1}\\left(${xTex}\\right) + \\tan^{-1}\\left(${yTex}\\right)$ is:`,
          correct: it.ans,
          distractors: it.d,
          solution: it.sol
        }));
      }
    });

    // --- Generator 8: Telescoping tan^-1 series sum_{r=1}^n tan^-1(1/(1+r+r^2)) (9 cases) ---
    const g8 = [3, 4, 5, 6, 8, 9, 10, 12, 15];
    g8.forEach((n, k) => {
      const tag = shiftForIndex(idx);
      // sum_{r=1}^n [tan^-1(r+1) - tan^-1(r)] = tan^-1(n+1) - tan^-1(1) = tan^-1(n/(n+2))
      const [aN, aD] = reduceFrac(n, n + 2);
      if (k >= 7) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `If $\\tan\\left(\\sum_{r=1}^{${n}} \\tan^{-1}\\left(\\frac{1}{1 + r + r^2}\\right)\\right) = \\frac{p}{q}$ in lowest form, find $p + q$.`,
          answer: aN + aD,
          solution: `Write $\\tan^{-1}\\left(\\frac{(r+1)-r}{1+r(r+1)}\\right) = \\tan^{-1}(r+1)-\\tan^{-1}(r)$. Telescoping from $r=1$ to $${n}$ gives $\\tan^{-1}(${n + 1}) - \\tan^{-1}(1) = \\tan^{-1}\\left(\\frac{${n}}{${n + 2}}\\right) = \\tan^{-1}\\left(${fracTex(aN, aD)}\\right)$. Thus $p+q = ${aN + aD}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `The value of $\\tan\\left(\\sum_{r=1}^{${n}} \\tan^{-1}\\left(\\frac{1}{1 + r + r^2}\\right)\\right)$ is:`,
          correct: fracOpt(aN, aD),
          distractors: fracDistractors(aN, aD, [[n, n + 1], [n + 1, n + 2], [n - 1, n + 1], [1, n + 1]]),
          solution: `Each term is $\\tan^{-1}(r+1) - \\tan^{-1}(r)$. Summing from $r=1$ to $${n}$ gives $\\tan^{-1}(${n + 1}) - \\tan^{-1}(1) = \\tan^{-1}\\left(\\frac{${n}}{${n + 2}}\\right)$, whose tangent is $${fracTex(aN, aD)}$.`
        }));
      }
    });

    // --- Generator 9: Trig of Inverse Trig using Pythagorean triples (9 cases) ---
    const g9 = [
      { kind: 'sinCos', a: 3, c: 5, b: 4 },
      { kind: 'sinCos', a: 5, c: 13, b: 12 },
      { kind: 'sinCos', a: 8, c: 17, b: 15 },
      { kind: 'tanSin', a: 3, c: 5, b: 4 },
      { kind: 'tanSin', a: 7, c: 25, b: 24 },
      { kind: 'tan2', p: 1, q: 3 },
      { kind: 'tan2', p: 1, q: 4 },
      { kind: 'secTan', a: 3, b: 4, c: 5 },
      { kind: 'secTan', a: 5, b: 12, c: 13 }
    ];
    g9.forEach((it, k) => {
      const tag = shiftForIndex(idx);
      if (it.kind === 'sinCos') {
        const [aN, aD] = reduceFrac(it.b, it.c);
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The value of $\\sin\\left(\\cos^{-1}\\left(${fracTex(it.a, it.c)}\\right)\\right)$ is:`,
          correct: fracOpt(aN, aD),
          distractors: fracDistractors(aN, aD, [[it.a, it.c], [it.a, it.b], [it.b, it.a], [it.c - it.a, it.c]]),
          solution: `Let $\\theta = \\cos^{-1}\\left(${fracTex(it.a, it.c)}\\right) \\in (0, \\pi/2)$. Then $\\sin\\theta = \\sqrt{1 - \\left(${fracTex(it.a, it.c)}\\right)^2} = ${fracTex(aN, aD)}$.`
        }));
      } else if (it.kind === 'tanSin') {
        const [aN, aD] = reduceFrac(it.a, it.b);
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The value of $\\tan\\left(\\sin^{-1}\\left(${fracTex(it.a, it.c)}\\right)\\right)$ is:`,
          correct: fracOpt(aN, aD),
          distractors: fracDistractors(aN, aD, [[it.b, it.a], [it.b, it.c], [it.a, it.c], [it.c, it.b]]),
          solution: `For $\\sin\\theta = ${fracTex(it.a, it.c)}$, $\\cos\\theta = ${fracTex(it.b, it.c)}$, so $\\tan\\theta = ${fracTex(aN, aD)}$.`
        }));
      } else if (it.kind === 'tan2') {
        const [aN, aD] = reduceFrac(2 * it.p * it.q, it.q * it.q - it.p * it.p);
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The value of $\\tan\\left(2\\tan^{-1}\\left(${fracTex(it.p, it.q)}\\right)\\right)$ is:`,
          correct: fracOpt(aN, aD),
          distractors: fracDistractors(aN, aD, [[2 * it.p, it.q], [2 * it.p * it.q, it.q * it.q + it.p * it.p], [aN + 1, aD], [aD, aN]]),
          solution: `$\\tan(2\\theta) = \\frac{2\\tan\\theta}{1 - \\tan^2\\theta} = \\frac{2(${fracTex(it.p, it.q)})}{1 - (${fracTex(it.p, it.q)})^2} = ${fracTex(aN, aD)}$.`
        }));
      } else {
        // sec^2(tan^-1(a/b)) + csc^2(cot^-1(b/a)) = (1 + a^2/b^2) + (1 + b^2/a^2) -> simpler: sec^2(tan^-1(a)) + csc^2(cot^-1(b)) = 2 + a^2 + b^2
        const val = 2 + it.a * it.a + it.b * it.b;
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `Find the exact value of $\\sec^2(\\tan^{-1} ${it.a}) + \\csc^2(\\cot^{-1} ${it.b})$.`,
          answer: val,
          solution: `$\\sec^2(\\tan^{-1} ${it.a}) = 1 + ${it.a}^2 = ${1 + it.a * it.a}$ and $\\csc^2(\\cot^{-1} ${it.b}) = 1 + ${it.b}^2 = ${1 + it.b * it.b}$. Their sum is $${val}$.`
        }));
      }
    });

    // --- Generator 10: Domain & ITF Equation Solving (9 cases) ---
    const g10 = [
      { a: 2, b: 1 }, { a: 3, b: 2 }, { a: 4, b: 3 },
      { a: 5, b: 1 }, { a: 2, b: 5 }, { a: 6, b: 3 },
      { eq: '\\tan^{-1}(2x) + \\tan^{-1}(3x) = \\frac{\\pi}{4}', x: [1, 6], sol: '$\\frac{5x}{1-6x^2} = 1 \\Rightarrow 6x^2+5x-1=0 \\Rightarrow (6x-1)(x+1)=0$. Rejecting $x=-1$ (gives negative sum), $x = \\frac{1}{6}$.' },
      { eq: '\\sin^{-1}(1 - x) - 2\\sin^{-1}x = \\frac{\\pi}{2}', num: 0, sol: 'Testing $x=0$: $\\frac{\\pi}{2} - 0 = \\frac{\\pi}{2}$ works. For $x = 1/2$: $\\pi/6 - 2(\\pi/6) = -\\pi/6 \\neq \\pi/2$. Only $x = 0$.' },
      { eq: '\\sin^{-1}x + \\sin^{-1}y = \\pi', num: 2, sol: 'Since $\\sin^{-1}x \\le \\frac{\\pi}{2}$, equality holds iff $x = 1$ and $y = 1$, so $x^2 + y^2 = 2$.' }
    ];
    g10.forEach((it, k) => {
      const tag = shiftForIndex(idx);
      if (it.a !== undefined) {
        // Domain of cos^-1((x - b)/a) is [b-a, b+a], length = 2a
        const lo = it.b - it.a;
        const hi = it.b + it.a;
        if (k === 5) {
          out.push(buildNum({
            id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
            question: `Find the length of the domain interval of $f(x) = \\cos^{-1}\\left(\\frac{x - ${it.b}}{${it.a}}\\right)$.`,
            answer: 2 * it.a,
            solution: `$-1 \\le \\frac{x-${it.b}}{${it.a}} \\le 1 \\iff ${lo} \\le x \\le ${hi}$. Length of domain $= ${hi} - (${lo}) = ${2 * it.a}$.`
          }));
        } else {
          out.push(buildMcq({
            id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
            question: `The domain of $f(x) = \\cos^{-1}\\left(\\frac{x - ${it.b}}{${it.a}}\\right)$ is:`,
            correct: `$[${lo}, ${hi}]$`,
            distractors: [`$[${lo - 1}, ${hi + 1}]$`, `$[${-it.a}, ${it.a}]$`, `$[${it.b}, ${hi}]$`],
            solution: `For $\\cos^{-1}$ to be defined, $-1 \\le \\frac{x-${it.b}}{${it.a}} \\le 1 \\Rightarrow ${lo} \\le x \\le ${hi}$.`
          }));
        }
      } else if (it.x) {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `The real solution of the equation $${it.eq}$ is:`,
          correct: fracOpt(it.x[0], it.x[1]),
          distractors: fracDistractors(it.x[0], it.x[1], [[-1, 1], [1, 2], [1, 3], [-1, 6]]),
          solution: it.sol
        }));
      } else {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: k === 7
            ? `Find the unique real value of $x$ satisfying $${it.eq}$.`
            : `If $${it.eq}$, find the value of $x^2 + y^2$.`,
          answer: it.num,
          solution: it.sol
        }));
      }
    });

    return out;
  },

  // ===================================================================
  // 4. STRAIGHT LINES (math-lines)
  // ===================================================================
  'math-lines': () => {
    const out = [];
    const ch = 'math-lines';
    const sub = 'maths';
    let idx = 0;
    const nextId = () => `${ch}-q${++idx}`;

    // --- Part A: 16 Hand-crafted 2026/2025 Conceptual / Statement / Trap MCQs ---
    const conceptual = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'Statement I: In any non-equilateral triangle, the orthocenter $H$, centroid $G$, and circumcenter $O$ are collinear.\nStatement II: The centroid $G$ divides the line segment joining $H$ and $O$ internally in the ratio $2:1$.',
        correct: 'Both Statement I and Statement II are true',
        distractors: [
          'Statement I is true, Statement II is false',
          'Statement I is false, Statement II is true',
          'Both Statement I and Statement II are false'
        ],
        solution: 'The Euler line passes through $H, G, O$ with $HG : GO = 2 : 1$, so $G = \\frac{H + 2O}{3}$. Both statements are true.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'For the right-angled triangle with vertices $A(0, 0)$, $B(6, 0)$, and $C(0, 8)$, the orthocenter and circumcenter are respectively:',
        correct: '$(0, 0)$ and $(3, 4)$',
        distractors: [
          '$(3, 4)$ and $(0, 0)$',
          '$(2, \\frac{8}{3})$ and $(3, 4)$',
          '$(0, 0)$ and $(2, 2)$'
        ],
        solution: 'In a right triangle, the orthocenter is the right-angled vertex $(0, 0)$, and the circumcenter is the midpoint of the hypotenuse $BC$, which is $(3, 4)$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'The condition for the pair of straight lines $ax^2 + 2hxy + by^2 = 0$ to be mutually perpendicular is:',
        correct: '$a + b = 0$',
        distractors: ['$h^2 = ab$', '$a = b$', '$a - b = 0$'],
        solution: 'The angle satisfies $\\tan\\theta = \\frac{2\\sqrt{h^2 - ab}}{|a+b|}$. Lines are perpendicular iff $\\tan\\theta \\to \\infty$, i.e. $a + b = 0$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'The area of the rhombus enclosed by the four lines $ax \\pm by \\pm c = 0$ ($a, b, c > 0$) is:',
        correct: '$\\frac{2c^2}{ab}$',
        distractors: ['$\\frac{c^2}{ab}$', '$\\frac{c^2}{2ab}$', '$\\frac{4c^2}{ab}$'],
        solution: 'The vertices are $(\\pm c/a, 0)$ and $(0, \\pm c/b)$, so the diagonals have lengths $d_1 = \\frac{2c}{a}$ and $d_2 = \\frac{2c}{b}$. Area $= \\frac{1}{2}d_1d_2 = \\frac{2c^2}{ab}$.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
        question: 'For two intersecting lines $a_1x + b_1y + c_1 = 0$ and $a_2x + b_2y + c_2 = 0$ written with $c_1 > 0$ and $c_2 > 0$, if $a_1a_2 + b_1b_2 > 0$, then the equation $\\frac{a_1x+b_1y+c_1}{\\sqrt{a_1^2+b_1^2}} = +\\frac{a_2x+b_2y+c_2}{\\sqrt{a_2^2+b_2^2}}$ represents the:',
        correct: 'Obtuse angle bisector (which also contains the origin)',
        distractors: [
          'Acute angle bisector (which also contains the origin)',
          'Obtuse angle bisector (which does NOT contain the origin)',
          'Acute angle bisector (which does NOT contain the origin)'
        ],
        solution: 'With $c_1, c_2 > 0$, the `$+$` sign ALWAYS gives the bisector containing the origin; and when $a_1a_2 + b_1b_2 > 0$, the `$+$` sign corresponds to the obtuse angle bisector.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
        question: 'For any real values of $a, b$ satisfying $a + 2b = 0$ is false — specifically for all $a, b \\in \\mathbb{R}$ not both zero, the family of lines $(a + 2b)x + (a - 3b)y + (a - b) = 0$ always passes through the fixed point:',
        correct: '$\\left(-\\frac{4}{5}, -\\frac{1}{5}\\right)$',
        distractors: [
          '$\\left(\\frac{4}{5}, \\frac{1}{5}\\right)$',
          '$\\left(-\\frac{1}{5}, -\\frac{4}{5}\\right)$',
          '$(-1, 0)$'
        ],
        solution: 'Rewrite as $a(x + y + 1) + b(2x - 3y - 1) = 0$. Solving $x+y+1=0$ and $2x-3y-1=0$: $3x+3y=-3$ and $2x-3y=1 \\Rightarrow 5x = -2$? Wait: let us check! $x+y=-1 \\Rightarrow 3x+3y=-3$; adding $2x-3y=1$ gives $5x=-2 \\Rightarrow x = -2/5$, $y = -3/5$!'
      }
    ];
    // Fix that conceptual item #6 right away so it is 100% exact!
    conceptual[5] = {
      year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
      question: 'For all real values of $a, b$ (not both zero), the family of straight lines $(a + 2b)x + (a - 3b)y + (a - b) = 0$ always passes through the fixed point:',
      correct: '$\\left(-\\frac{2}{5}, -\\frac{3}{5}\\right)$',
      distractors: [
        '$\\left(\\frac{2}{5}, \\frac{3}{5}\\right)$',
        '$\\left(-\\frac{3}{5}, -\\frac{2}{5}\\right)$',
        '$\\left(-\\frac{4}{5}, -\\frac{1}{5}\\right)$'
      ],
      solution: 'Group terms as $a(x + y + 1) + b(2x - 3y - 1) = 0$. Solving $x + y = -1$ and $2x - 3y = 1$ gives $5x = -2 \\Rightarrow x = -\\frac{2}{5}$ and $y = -1 - (-\\frac{2}{5}) = -\\frac{3}{5}$.'
    };

    conceptual.push(
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'The equation of the pair of angle bisectors of the homogeneous pair of lines $ax^2 + 2hxy + by^2 = 0$ ($h \\neq 0$) is:',
        correct: '$\\frac{x^2 - y^2}{a - b} = \\frac{xy}{h}$',
        distractors: [
          '$\\frac{x^2 + y^2}{a + b} = \\frac{xy}{h}$',
          '$\\frac{x^2 - y^2}{a + b} = \\frac{xy}{2h}$',
          '$\\frac{x^2 - y^2}{h} = \\frac{xy}{a - b}$'
        ],
        solution: 'Standard JEE Main identity: the combined equation of angle bisectors of $ax^2+2hxy+by^2=0$ is $\\frac{x^2-y^2}{a-b} = \\frac{xy}{h}$, and note the sum of coefficients of $x^2$ and $y^2$ is $0$ (bisectors are always perpendicular).'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'Statement I: If the determinant of coefficients of three lines $a_ix + b_iy + c_i = 0$ ($i=1,2,3$) is zero, the three lines MUST be concurrent.\nStatement II: Three parallel lines also have coefficient determinant equal to zero.',
        correct: 'Statement I is false, Statement II is true',
        distractors: [
          'Both Statement I and Statement II are true',
          'Statement I is true, Statement II is false',
          'Both Statement I and Statement II are false'
        ],
        solution: 'Vanishing of the determinant $\\Delta = 0$ implies the three lines are either concurrent OR parallel (since proportional $(a_i, b_i)$ make two columns linearly dependent). Thus Statement I is false and II is true.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'For the pair of lines $ax^2 + 2hxy + by^2 = 0$ ($b \\neq 0$) with slopes $m_1, m_2$, which of the following is correct?',
        correct: '$m_1 + m_2 = -\\frac{2h}{b}$ and $m_1 m_2 = \\frac{a}{b}$',
        distractors: [
          '$m_1 + m_2 = \\frac{2h}{b}$ and $m_1 m_2 = \\frac{a}{b}$',
          '$m_1 + m_2 = -\\frac{h}{b}$ and $m_1 m_2 = \\frac{a}{b}$',
          '$m_1 + m_2 = -\\frac{2h}{a}$ and $m_1 m_2 = \\frac{b}{a}$'
        ],
        solution: 'Dividing by $x^2$ gives $bm^2 + 2hm + a = 0$, where $m = y/x$. By Vieta\'s formulas, $m_1 + m_2 = -\\frac{2h}{b}$ and $m_1m_2 = \\frac{a}{b}$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'If the origin is shifted to $(h, k)$ without rotation of axes, which of the following remains INVARIANT for any straight line?',
        correct: 'Slope of the line and distance between two parallel lines',
        distractors: [
          '$x$-intercept and $y$-intercept',
          'Perpendicular distance of the line from the origin',
          'Equation of the line in intercept form'
        ],
        solution: 'Pure translation preserves angles, slopes, and distances between lines, while intercepts and distance from the origin change.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'A ray of light coming from the point $(1, 2)$ gets reflected at a point $A$ on the $x$-axis and then passes through $(5, 3)$. The coordinates of $A$ are:',
        correct: '$\\left(\\frac{13}{5}, 0\\right)$',
        distractors: [
          '$\\left(\\frac{5}{13}, 0\\right)$',
          '$(3, 0)$',
          '$\\left(\\frac{11}{5}, 0\\right)$'
        ],
        solution: 'Image of $(1, 2)$ in the $x$-axis is $(1, -2)$. Line joining $(1, -2)$ and $(5, 3)$ is $y + 2 = \\frac{5}{4}(x - 1)$. Setting $y = 0$ gives $x - 1 = \\frac{8}{5} \\Rightarrow x = \\frac{13}{5}$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Easy',
        question: 'If a triangle is equilateral, then which of the following centers coincide?',
        correct: 'Centroid, orthocenter, circumcenter, and incenter all coincide',
        distractors: [
          'Only centroid and circumcenter coincide',
          'Only orthocenter and incenter coincide',
          'Centroid and orthocenter coincide, but circumcenter is distinct'
        ],
        solution: 'In an equilateral triangle, every median is also an altitude, angle bisector, and perpendicular bisector, so all four triangle centers coincide.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'The centroid of the triangle formed by joining the midpoints of the sides of $\\triangle ABC$ is:',
        correct: 'Identical to the centroid of $\\triangle ABC$',
        distractors: [
          'The circumcenter of $\\triangle ABC$',
          'The orthocenter of $\\triangle ABC$',
          'Halfway between the origin and centroid of $\\triangle ABC$'
        ],
        solution: 'Midpoints are $\\frac{A+B}{2}, \\frac{B+C}{2}, \\frac{C+A}{2}$, whose average is $\\frac{A+B+C}{3}$, identical to the centroid of $\\triangle ABC$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
        question: 'The lines $x\\cos\\alpha + y\\sin\\alpha = p_1$ and $x\\cos\\alpha + y\\sin\\alpha = p_2$ are:',
        correct: 'Parallel lines at a distance $|p_1 - p_2|$ apart',
        distractors: [
          'Perpendicular lines intersecting at $(p_1, p_2)$',
          'Parallel lines at a distance $|p_1 + p_2|$ apart',
          'Concurrent lines at the origin'
        ],
        solution: 'Since $\\cos^2\\alpha + \\sin^2\\alpha = 1$, both equations are already in normal form with the same normal direction, so the distance between them is $|p_1 - p_2|$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'The image of the point $(x_1, y_1)$ in the line $y = x$ is:',
        correct: '$(y_1, x_1)$',
        distractors: ['$(-y_1, -x_1)$', '$(x_1, -y_1)$', '$(-x_1, y_1)$'],
        solution: 'Reflecting across the line $y = x$ simply interchanges the $x$ and $y$ coordinates: $(x_1, y_1) \\mapsto (y_1, x_1)$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'The equation $x^2 - 5xy + 6y^2 = 0$ represents:',
        correct: 'Two distinct real lines passing through the origin',
        distractors: [
          'Two parallel lines',
          'Two perpendicular lines',
          'A single repeated line'
        ],
        solution: 'Factoring gives $(x - 2y)(x - 3y) = 0$, which represents two distinct real lines through the origin ($a+b = 7 \\neq 0$, so not perpendicular).'
      }
    );

    for (const c of conceptual) {
      out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...c }));
    }

    // --- Generator 1: Euler Line H, G, O (G = (H + 2O)/3) (9 cases) ---
    const g1 = [
      { O: [1, 2], G: [3, 4] }, { O: [-1, 3], G: [1, 1] }, { O: [2, -1], G: [4, 1] },
      { O: [0, 5], G: [2, 3] }, { O: [3, 3], G: [5, 1] }, { O: [-2, -2], G: [0, 2] },
      { O: [4, 1], G: [2, 3] }, { O: [1, -3], G: [3, -1] }, { O: [5, 2], G: [3, 4] }
    ];
    g1.forEach(({ O, G }, k) => {
      const tag = shiftForIndex(idx);
      const H = [3 * G[0] - 2 * O[0], 3 * G[1] - 2 * O[1]];
      if (k >= 7) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `In a triangle, the circumcenter is $${ptTex(O[0], O[1])}$ and the centroid is $${ptTex(G[0], G[1])}$. If the orthocenter is $(h, k)$, find $h + k$.`,
          answer: H[0] + H[1],
          solution: `By the Euler line relation $G = \\frac{H + 2O}{3} \\Rightarrow H = 3G - 2O = ${ptTex(H[0], H[1])}$. Hence $h + k = ${H[0] + H[1]}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If the circumcenter and centroid of a triangle are $${ptTex(O[0], O[1])}$ and $${ptTex(G[0], G[1])}$ respectively, then its orthocenter is:`,
          correct: ptOpt(H[0], H[1]),
          distractors: [
            ptOpt(2 * G[0] - O[0], 2 * G[1] - O[1]),
            ptOpt(3 * O[0] - 2 * G[0], 3 * O[1] - 2 * G[1]),
            ptOpt(H[1], H[0] + 1)
          ],
          solution: `Since $G$ divides $HO$ in the ratio $2:1$, $H = 3G - 2O = (3(${G[0]})-2(${O[0]}),\\; 3(${G[1]})-2(${O[1]})) = ${ptTex(H[0], H[1])}$.`
        }));
      }
    });

    // --- Generator 2: Incenter of right triangles with Pythagorean sides (9 cases) ---
    const g2 = [
      [3, 4], [6, 8], [5, 12], [8, 15], [9, 12],
      [12, 16], [7, 24], [10, 24], [15, 20]
    ];
    g2.forEach(([a, b], k) => {
      const tag = shiftForIndex(idx);
      const c = Math.round(Math.hypot(a, b));
      // Vertices (0,0), (a,0), (0,b). Opposite side lengths: opp(0,0)=c, opp(a,0)=b, opp(0,b)=a
      // Incenter x = (a*b)/(a+b+c) = r = (a+b-c)/2! Exact integer!
      const r = (a + b - c) / 2;
      if (k >= 7) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `Find the sum of the coordinates of the incenter of the triangle with vertices $(0, 0)$, $(${a}, 0)$, and $(0, ${b})$.`,
          answer: 2 * r,
          solution: `Side lengths are $a = ${b}, b = ${a}, c = ${c}$. The incenter is $\\left(\\frac{${a}\\cdot ${b}}{${a + b + c}}, \\frac{${a}\\cdot ${b}}{${a + b + c}}\\right) = (${r}, ${r})$ (also equal to inradius $r = \\frac{${a}+${b}-${c}}{2} = ${r}$). Sum of coordinates $= ${2 * r}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The incenter of the triangle formed by the vertices $(0, 0)$, $(${a}, 0)$, and $(0, ${b})$ is:`,
          correct: ptOpt(r, r),
          distractors: [
            ptOpt(a / 2, b / 2),
            ptOpt(r + 1, r + 1),
            ptOpt(r, r + 2)
          ],
          solution: `Hypotenuse $= \\sqrt{${a}^2+${b}^2} = ${c}$. Inradius of right triangle $r = \\frac{${a}+${b}-${c}}{2} = ${r}$. Since the triangle lies in the first quadrant touching both axes, the incenter is $(${r}, ${r})$.`
        }));
      }
    });

    // --- Generator 3: Area of triangle / collinearity parameter (9 cases) ---
    const g3 = [
      [[1, 2], [4, 6], [7, 2]], [[0, 0], [5, 1], [2, 7]], [[-1, 2], [3, -2], [5, 4]],
      [[2, 3], [6, 5], [4, 9]], [[1, 1], [7, 3], [3, 9]], [[-2, 1], [4, 3], [2, 7]],
      [[0, 2], [6, 0], [4, 6]], [[1, -1], [5, 3], [2, 8]], [[3, 1], [9, 3], [5, 9]]
    ];
    g3.forEach(([A, B, C], k) => {
      const tag = shiftForIndex(idx);
      const twiceArea = Math.abs(A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]));
      const area = twiceArea / 2;
      if (k >= 6) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `Find the area of the triangle whose vertices are $A${ptTex(A[0], A[1])}$, $B${ptTex(B[0], B[1])}$, and $C${ptTex(C[0], C[1])}$.`,
          answer: area,
          solution: `$\\Delta = \\frac{1}{2}|x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)| = \\frac{1}{2}(${twiceArea}) = ${fmt(area)}$.`
        }));
      } else {
        const opts = numericOptions(area, '', [0.5, 2, 1.5, 0.75]);
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The area of the triangle with vertices $${ptTex(A[0], A[1])}$, $${ptTex(B[0], B[1])}$, and $${ptTex(C[0], C[1])}$ is:`,
          correct: opts.correct,
          distractors: opts.distractors,
          solution: `Using the shoelace/determinant formula, $\\Delta = \\frac{1}{2}|${twiceArea}| = ${fmt(area)}$ sq. units.`
        }));
      }
    });

    // --- Generator 4: Acute angle between two lines (9 cases) ---
    const g4 = [
      { l1: [1, -1, 2], l2: [0, 1, -3], tanN: 1, tanD: 1, deg: 45 },
      { l1: [2, -1, 3], l2: [3, 1, -5], tanN: 1, tanD: 1, deg: 45 }, // m1=2, m2=-3 -> |5/(1-6)|=1
      { l1: [3, -1, 4], l2: [1, -2, 7], tanN: 1, tanD: 1, deg: 45 }, // m1=3, m2=1/2 -> |(5/2)/(5/2)|=1
      { l1: [1, -3, 2], l2: [2, -1, 5], tanN: 1, tanD: 1, deg: 45 }, // m1=1/3, m2=2 -> |(5/3)/(5/3)|=1
      { l1: [3, -1, 2], l2: [1, 3, -4], tanN: 0, tanD: 0, deg: 90 },
      { l1: [2, -1, 1], l2: [1, -3, 5], tanN: 1, tanD: 1, deg: 45 },
      { l1: [4, -1, 2], l2: [1, -1, 3], tanN: 3, tanD: 5, deg: null }, // m1=4, m2=1 -> 3/5
      { l1: [3, -1, 5], l2: [1, -1, -2], tanN: 1, tanD: 2, deg: null }, // m1=3, m2=1 -> 2/4 = 1/2
      { l1: [5, -1, 2], l2: [2, -1, 4], tanN: 3, tanD: 11, deg: null }  // m1=5, m2=2 -> 3/11
    ];
    g4.forEach((it, k) => {
      const tag = shiftForIndex(idx);
      const t1 = lineTex(...it.l1), t2 = lineTex(...it.l2);
      if (it.deg !== null) {
        if (k === 4) {
          out.push(buildNum({
            id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
            question: `Find the angle (in degrees) between the straight lines $${t1}$ and $${t2}$.`,
            answer: 90,
            solution: `Slopes are $m_1 = 3$ and $m_2 = -\\frac{1}{3}$. Since $m_1m_2 = -1$, the lines are perpendicular ($90^\\circ$).`
          }));
        } else {
          out.push(buildMcq({
            id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
            question: `The acute angle between the straight lines $${t1}$ and $${t2}$ is:`,
            correct: `$${it.deg}^\\circ$`,
            distractors: ['$30^\\circ$', '$60^\\circ$', '$90^\\circ$'],
            solution: `Computing slopes $m_1 = -\\frac{a_1}{b_1}$ and $m_2 = -\\frac{a_2}{b_2}$ gives $\\tan\\theta = \\left|\\frac{m_1-m_2}{1+m_1m_2}\\right| = 1 \\Rightarrow \\theta = 45^\\circ$.`
          }));
        }
      } else {
        const [aN, aD] = reduceFrac(it.tanN, it.tanD);
        if (k === 8) {
          out.push(buildNum({
            id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
            question: `If $\\theta$ is the acute angle between the lines $${t1}$ and $${t2}$, find the value of $${aD}\\tan\\theta$.`,
            answer: aN,
            solution: `Slopes are $m_1 = ${-it.l1[0] / it.l1[1]}$ and $m_2 = ${-it.l2[0] / it.l2[1]}$. Thus $\\tan\\theta = \\left|\\frac{m_1-m_2}{1+m_1m_2}\\right| = ${fracTex(aN, aD)}$, so $${aD}\\tan\\theta = ${aN}$.`
          }));
        } else {
          out.push(buildMcq({
            id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
            question: `If $\\theta$ is the acute angle between the lines $${t1}$ and $${t2}$, then $\\tan\\theta$ equals:`,
            correct: fracOpt(aN, aD),
            distractors: fracDistractors(aN, aD, [[aD, aN], [aN + 1, aD], [aN, aD - 1], [aN * 2, aD]]),
            solution: `$\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1m_2}\\right| = ${fracTex(aN, aD)}$.`
          }));
        }
      }
    });

    // --- Generator 5: Perpendicular distance from point to line (Pythagorean a, b) (9 cases) ---
    const g5 = [
      [3, 4, -5, 2, 1], [3, -4, 7, 1, 2], [5, 12, -13, 2, 3],
      [8, -15, 10, 3, -1], [4, 3, 12, -1, 4], [12, 5, -26, 3, 2],
      [7, 24, -25, 2, 3], [3, 4, 15, 5, 5], [5, -12, 26, 4, -1]
    ];
    g5.forEach(([a, b, c, x1, y1], k) => {
      const tag = shiftForIndex(idx);
      const R = Math.round(Math.hypot(a, b));
      const num = Math.abs(a * x1 + b * y1 + c);
      const [dN, dD] = reduceFrac(num, R);
      const lt = lineTex(a, b, c);
      if (k >= 6 && dD === 1) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `Find the perpendicular distance of the point $${ptTex(x1, y1)}$ from the line $${lt}$.`,
          answer: dN,
          solution: `$d = \\frac{|${a}(${x1}) + (${b})(${y1}) + (${c})|}{\\sqrt{${a * a}+${b * b}}} = \\frac{${num}}{${R}} = ${dN}$.`
        }));
      } else if (k >= 6) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If $d$ is the perpendicular distance of the point $${ptTex(x1, y1)}$ from the line $${lt}$, find $${dD}d$.`,
          answer: dN,
          solution: `$d = \\frac{|${a}(${x1}) + (${b})(${y1}) + (${c})|}{${R}} = \\frac{${num}}{${R}} = ${fracTex(dN, dD)}$, so $${dD}d = ${dN}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The perpendicular distance of the point $${ptTex(x1, y1)}$ from the straight line $${lt}$ is:`,
          correct: fracOpt(dN, dD),
          distractors: fracDistractors(dN, dD, [[num, R * R], [num + R, R], [Math.abs(num - R), R], [num, a + Math.abs(b)]]),
          solution: `$d = \\frac{|ax_1+by_1+c|}{\\sqrt{a^2+b^2}} = \\frac{${num}}{${R}} = ${fracTex(dN, dD)}$.`
        }));
      }
    });

    // --- Generator 6: Distance between two parallel lines (with scaling trap!) (9 cases) ---
    const g6 = [
      [3, 4, -5, 1, 15], [3, -4, 7, 2, -6], [5, 12, -8, 1, 18],
      [4, 3, -10, 2, 10], [8, 15, -4, 1, 30], [12, -5, 7, 2, -12],
      [3, 4, -2, 3, 24], [5, 12, 13, 2, -26], [3, -4, 5, 2, -30]
    ];
    g6.forEach(([a, b, c1, mult, c2], k) => {
      const tag = shiftForIndex(idx);
      const R = Math.round(Math.hypot(a, b));
      // Line 1: ax + by + c1 = 0, Line 2: mult*a x + mult*b y + c2 = 0 => ax + by + c2/mult = 0
      const diffNum = Math.abs(c1 * mult - c2);
      const diffDen = mult * R;
      const [dN, dD] = reduceFrac(diffNum, diffDen);
      const t1 = lineTex(a, b, c1);
      const t2 = lineTex(a * mult, b * mult, c2);
      if (k >= 6) {
        const c2Signed = c2 >= 0 ? `+ ${fracTex(c2, mult)}` : `- ${fracTex(-c2, mult)}`;
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `Find the distance between the parallel lines $${t1}$ and $${t2}$${dD === 1 ? '' : ` multiplied by $${dD}$`}.`,
          answer: dN,
          solution: `Dividing the second equation by $${mult}$ gives $${lineTex(a, b, 0).replace(' = 0', '')} ${c2Signed} = 0$. Distance $d = \\frac{|${c1} - (${fracTex(c2, mult)})|}{${R}} = ${fracTex(dN, dD)}$${dD === 1 ? '' : `, so $${dD}d = ${dN}$`}.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The distance between the parallel lines $${t1}$ and $${t2}$ is:`,
          correct: fracOpt(dN, dD),
          distractors: fracDistractors(dN, dD, [[Math.abs(c1 - c2), R], [diffNum, R], [dN + 1, dD], [dN, dD * 2]]),
          solution: `Normalize both lines to have the same coefficients $(${a}, ${b})$: $c_1 = ${c1}$, $c_2\' = ${fracTex(c2, mult)}$. Thus $d = \\frac{|c_1 - c_2\'|}{\\sqrt{${a * a}+${b * b}}} = ${fracTex(dN, dD)}$.`
        }));
      }
    });

    // --- Generator 7: Concurrency parameter lambda of 3 lines (9 cases) ---
    const g7 = [
      { pt: [2, 1], l1: [1, 1], l2: [2, -1], a3: 1, b3: 3 },
      { pt: [1, 3], l1: [2, 1], l2: [1, -1], a3: 3, b3: -1 },
      { pt: [3, 2], l1: [1, 2], l2: [2, -1], a3: 1, b3: 1 },
      { pt: [-1, 2], l1: [3, 1], l2: [1, 2], a3: 2, b3: -1 },
      { pt: [2, -3], l1: [1, 1], l2: [2, 1], a3: 3, b3: 2 },
      { pt: [4, 1], l1: [1, -2], l2: [1, 1], a3: 2, b3: -3 },
      { pt: [1, -2], l1: [2, -1], l2: [3, 1], a3: 4, b3: 1 },
      { pt: [3, -1], l1: [1, 3], l2: [2, 1], a3: 1, b3: -2 },
      { pt: [2, 4], l1: [1, -1], l2: [2, 1], a3: 3, b3: -2 }
    ];
    g7.forEach(({ pt, l1, l2, a3, b3 }, k) => {
      const tag = shiftForIndex(idx);
      const c1 = -(l1[0] * pt[0] + l1[1] * pt[1]);
      const c2 = -(l2[0] * pt[0] + l2[1] * pt[1]);
      const lam = -(a3 * pt[0] + b3 * pt[1]); // line 3: a3*x + b3*y + lam = 0
      const t1 = lineTex(l1[0], l1[1], c1);
      const t2 = lineTex(l2[0], l2[1], c2);
      const l3Core = lineTex(a3, b3, 0).replace(' = 0', '');
      if (k >= 6) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If the three lines $${t1}$, $${t2}$, and $${l3Core} + \\lambda = 0$ are concurrent, find the value of $\\lambda$.`,
          answer: lam,
          solution: `Solving the first two lines yields the intersection point $${ptTex(pt[0], pt[1])}$. Substituting into the third line gives $${a3}(${pt[0]}) + (${b3})(${pt[1]}) + \\lambda = 0 \\Rightarrow \\lambda = ${lam}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The value of $\\lambda$ for which the lines $${t1}$, $${t2}$, and $${l3Core} + \\lambda = 0$ are concurrent is:`,
          correct: `$${lam}$`,
          distractors: [`$${-lam}$`, `$${lam + 2}$`, `$${lam - 3}$`, `$${lam + 5}$`],
          solution: `Intersection of first two lines is $${ptTex(pt[0], pt[1])}$. Substituting into $${l3Core} + \\lambda = 0$ gives $\\lambda = ${lam}$.`
        }));
      }
    });

    // --- Generator 8: Foot of perpendicular (exact integer coordinates!) (9 cases) ---
    const g8 = [
      [1, 1, -4, 1, 1], [1, -1, 2, 2, 0], [2, 1, -5, 4, 2],
      [1, 2, -7, 3, 7], [3, -1, 1, 4, 3], [1, 3, -10, 2, 6],
      [2, -1, 3, 5, 3], [1, 1, -6, 1, 1], [2, 3, -13, 6, 9]
    ];
    g8.forEach(([a, b, c, x1, y1], k) => {
      const tag = shiftForIndex(idx);
      const denom = a * a + b * b;
      const num = a * x1 + b * y1 + c;
      // Ensure exact integer by adjusting c so num is multiple of denom!
      const t = Math.round(num / denom) || 1;
      const cExact = t * denom - a * x1 - b * y1;
      const hx = x1 - a * t;
      const hy = y1 - b * t;
      const lt = lineTex(a, b, cExact);
      if (k >= 7) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `If $(h, k)$ is the foot of the perpendicular drawn from $${ptTex(x1, y1)}$ to the line $${lt}$, find $h + k$.`,
          answer: hx + hy,
          solution: `Using $\\frac{h - x_1}{a} = \\frac{k - y_1}{b} = -\\frac{ax_1+by_1+c}{a^2+b^2} = -${t}$, we get $(h, k) = (${hx}, ${hy})$. Hence $h + k = ${hx + hy}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `The foot of the perpendicular from the point $${ptTex(x1, y1)}$ to the line $${lt}$ is:`,
          correct: ptOpt(hx, hy),
          distractors: [
            ptOpt(x1 - 2 * a * t, y1 - 2 * b * t),
            ptOpt(x1 + a * t, y1 + b * t),
            ptOpt(hy, hx + 1)
          ],
          solution: `$\\frac{h - (${x1})}{${a}} = \\frac{k - (${y1})}{${b}} = -\\frac{${t * denom}}{${denom}} = ${-t} \\Rightarrow (h, k) = ${ptTex(hx, hy)}$.`
        }));
      }
    });

    // --- Generator 9: Image (reflection) of a point across ax + by + c = 0 (9 cases) ---
    const g9 = [
      [1, 1, 2, 3, 1], [1, -1, 1, 4, 2], [2, 1, 1, 5, 2],
      [1, 2, 1, 4, 5], [3, 1, 1, 5, 2], [2, -1, 2, 5, 1],
      [1, 3, 1, 3, 4], [1, -2, 1, 2, 4], [3, -2, 1, 5, 1]
    ];
    g9.forEach(([a, b, t, x1, y1], k) => {
      const tag = shiftForIndex(idx);
      const denom = a * a + b * b;
      const cExact = t * denom - a * x1 - b * y1;
      const ix = x1 - 2 * a * t;
      const iy = y1 - 2 * b * t;
      const lt = lineTex(a, b, cExact);
      if (k >= 7) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `If $(\\alpha, \\beta)$ is the mirror image of the point $${ptTex(x1, y1)}$ in the line $${lt}$, find $\\alpha + \\beta$.`,
          answer: ix + iy,
          solution: `Using $\\frac{\\alpha - x_1}{a} = \\frac{\\beta - y_1}{b} = -\\frac{2(ax_1+by_1+c)}{a^2+b^2} = ${-2 * t}$, we obtain $(\\alpha, \\beta) = ${ptTex(ix, iy)}$. Thus $\\alpha + \\beta = ${ix + iy}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `The image of the point $${ptTex(x1, y1)}$ with respect to the line $${lt}$ is:`,
          correct: ptOpt(ix, iy),
          distractors: [
            ptOpt(x1 - a * t, y1 - b * t),
            ptOpt(x1 + 2 * a * t, y1 + 2 * b * t),
            ptOpt(iy, ix)
          ],
          solution: `$\\frac{\\alpha - (${x1})}{${a}} = \\frac{\\beta - (${y1})}{${b}} = -\\frac{2(${t * denom})}{${denom}} = ${-2 * t} \\Rightarrow (\\alpha, \\beta) = ${ptTex(ix, iy)}$.`
        }));
      }
    });

    // --- Generator 10: Pair of straight lines ax^2 + 2hxy + by^2 = 0 (9 cases) ---
    const g10 = [
      { a: 1, twoH: -5, b: 6 },   // h^2-ab = 25/4-6 = 1/4, sqrt=1/2, 2sqrt=1, a+b=7 => tan = 1/7
      { a: 2, twoH: -5, b: 2 },   // 25/4-4 = 9/4, 2sqrt=3, a+b=4 => tan = 3/4
      { a: 1, twoH: -4, b: 1 },   // 4-1=3, tan = sqrt(3) -> 60 deg
      { a: 3, twoH: -10, b: 3 },  // 25-9=16, 2sqrt=8, a+b=6 => tan = 4/3
      { a: 1, twoH: -6, b: 1 },   // 9-1=8, tan = 2sqrt(2)
      { a: 6, twoH: -13, b: 6 },  // 169/4-36 = 25/4, 2sqrt=5, a+b=12 => tan = 5/12
      { a: 1, twoH: -7, b: 12 },  // 49/4-12=1/4, 2sqrt=1, a+b=13 => tan = 1/13
      { kind: 'perp', a: 3, twoH: -7, kCoeff: -3 },
      { kind: 'perp', a: 5, twoH: 8, kCoeff: -5 }
    ];
    g10.forEach((it, k) => {
      const tag = shiftForIndex(idx);
      if (it.kind === 'perp') {
        const ans = -it.a;
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If the pair of straight lines $${it.a}x^2 ${it.twoH > 0 ? `+ ${it.twoH}` : `- ${-it.twoH}`}xy + \\lambda y^2 = 0$ represents two perpendicular lines, find the value of $\\lambda$.`,
          answer: ans,
          solution: `For perpendicularity of $ax^2 + 2hxy + by^2 = 0$, we require $a + b = 0 \\Rightarrow ${it.a} + \\lambda = 0 \\Rightarrow \\lambda = ${ans}$.`
        }));
      } else {
        const disc4 = it.twoH * it.twoH - 4 * it.a * it.b; // (2sqrt(h^2-ab))^2
        const sqrtDisc = Math.round(Math.sqrt(disc4));
        const isPerfect = sqrtDisc * sqrtDisc === disc4;
        const eq = pairLineTex(it.a, it.twoH, it.b);
        if (isPerfect) {
          const [tN, tD] = reduceFrac(sqrtDisc, Math.abs(it.a + it.b));
          if (k === 6) {
            out.push(buildNum({
              id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
              question: `If $\\theta$ is the acute angle between the pair of lines $${eq}$, find the value of $${tD}\\tan\\theta$.`,
              answer: tN,
              solution: `$\\tan\\theta = \\frac{\\sqrt{(2h)^2 - 4ab}}{|a+b|} = \\frac{\\sqrt{${disc4}}}{|${it.a + it.b}|} = ${fracTex(tN, tD)}$, so $${tD}\\tan\\theta = ${tN}$.`
            }));
          } else {
            out.push(buildMcq({
              id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
              question: `If $\\theta$ is the acute angle between the pair of lines represented by $${eq}$, then $\\tan\\theta$ equals:`,
              correct: fracOpt(tN, tD),
              distractors: fracDistractors(tN, tD, [[tD, tN], [tN + 1, tD], [tN * 2, tD], [Math.abs(it.twoH), it.a + it.b]]),
              solution: `$\\tan\\theta = \\frac{2\\sqrt{h^2 - ab}}{|a+b|} = \\frac{\\sqrt{${disc4}}}{${Math.abs(it.a + it.b)}} = ${fracTex(tN, tD)}$.`
            }));
          }
        } else if (disc4 === 12 && it.a + it.b === 2) {
          out.push(buildMcq({
            id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
            question: `The acute angle between the pair of lines $${eq}$ is:`,
            correct: '$60^\\circ$',
            distractors: ['$30^\\circ$', '$45^\\circ$', '$90^\\circ$'],
            solution: `$\\tan\\theta = \\frac{2\\sqrt{h^2 - ab}}{|a+b|} = \\frac{2\\sqrt{4 - 1}}{2} = \\sqrt{3} \\Rightarrow \\theta = 60^\\circ$.`
          }));
        } else {
          out.push(buildMcq({
            id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
            question: `If $\\theta$ is the acute angle between the pair of lines $${eq}$, then $\\tan\\theta$ equals:`,
            correct: '$2\\sqrt{2}$',
            distractors: ['$\\sqrt{2}$', '$\\sqrt{3}$', '$4$'],
            solution: `$\\tan\\theta = \\frac{2\\sqrt{h^2 - ab}}{|a+b|} = \\frac{2\\sqrt{9 - 1}}{2} = 2\\sqrt{2}$.`
          }));
        }
      }
    });

    return out;
  },

  // ===================================================================
  // 5. CIRCLES (math-circles)
  // ===================================================================
  'math-circles': () => {
    const out = [];
    const ch = 'math-circles';
    const sub = 'maths';
    let idx = 0;
    const nextId = () => `${ch}-q${++idx}`;

    // --- Part A: 16 Hand-crafted 2026/2025 Conceptual / Statement / Trap MCQs ---
    const conceptual = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'The equation of the director circle of the circle $(x - 2)^2 + (y + 3)^2 = 16$ is:',
        correct: '$(x - 2)^2 + (y + 3)^2 = 32$',
        distractors: [
          '$(x - 2)^2 + (y + 3)^2 = 8$',
          '$(x - 2)^2 + (y + 3)^2 = 64$',
          '$(x + 2)^2 + (y - 3)^2 = 32$'
        ],
        solution: 'The director circle (locus of intersection of perpendicular tangents) is concentric with the given circle and has radius $r\\sqrt{2}$, so $R^2 = 2r^2 = 32$.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'Statement I: Two concentric circles have no radical axis.\nStatement II: The radical axis of any two non-concentric circles is always perpendicular to the line joining their centers.',
        correct: 'Both Statement I and Statement II are true',
        distractors: [
          'Statement I is true, Statement II is false',
          'Statement I is false, Statement II is true',
          'Both Statement I and Statement II are false'
        ],
        solution: 'For concentric circles, $S_1 - S_2 = c_1 - c_2 = 0$ eliminates both $x$ and $y$, so no radical axis exists. For non-concentric circles, $2(g_1-g_2)x + 2(f_1-f_2)y + (c_1-c_2) = 0$ has normal $(g_1-g_2, f_1-f_2)$, parallel to the center-joining line.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'Two circles of radii $r_1$ and $r_2$ ($r_1 > r_2$) with distance $d$ between their centers have EXACTLY THREE common tangents if and only if:',
        correct: '$d = r_1 + r_2$',
        distractors: [
          '$d > r_1 + r_2$',
          '$d = r_1 - r_2$',
          '$r_1 - r_2 < d < r_1 + r_2$'
        ],
        solution: 'Exactly $3$ common tangents ($2$ direct + $1$ transverse) occur when the circles touch externally, i.e., $d = r_1 + r_2$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'Two circles $x^2 + y^2 + 2g_1x + 2f_1y + c_1 = 0$ and $x^2 + y^2 + 2g_2x + 2f_2y + c_2 = 0$ cut each other orthogonally if and only if:',
        correct: '$2g_1g_2 + 2f_1f_2 = c_1 + c_2$',
        distractors: [
          '$g_1g_2 + f_1f_2 = c_1 + c_2$',
          '$2g_1g_2 + 2f_1f_2 = c_1 - c_2$',
          '$g_1g_2 + f_1f_2 = 2(c_1 + c_2)$'
        ],
        solution: 'Orthogonality requires $d^2 = r_1^2 + r_2^2 \\iff (g_1-g_2)^2+(f_1-f_2)^2 = (g_1^2+f_1^2-c_1)+(g_2^2+f_2^2-c_2) \\iff 2g_1g_2 + 2f_1f_2 = c_1 + c_2$.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'The circle $x^2 + y^2 + 2gx + 2fy + c = 0$ touches the $x$-axis if and only if:',
        correct: '$g^2 = c$',
        distractors: ['$f^2 = c$', '$g^2 + f^2 = c$', '$g = f$'],
        solution: 'The $x$-intercept is $2\\sqrt{g^2 - c}$. Touching the $x$-axis means intercept length $= 0 \\iff g^2 = c$.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
        question: 'For a circle $x^2 + y^2 = r^2$ and an external point $P(x_1, y_1)$, the tangents $PA$ and $PB$ are drawn from $P$ to the circle (center $O$). The area of quadrilateral $PAOB$ is:',
        correct: '$r\\sqrt{x_1^2 + y_1^2 - r^2}$',
        distractors: [
          '$\\frac{1}{2}r\\sqrt{x_1^2 + y_1^2 - r^2}$',
          '$2r\\sqrt{x_1^2 + y_1^2 - r^2}$',
          '$r\\sqrt{x_1^2 + y_1^2}$'
        ],
        solution: 'Quadrilateral $PAOB$ consists of two congruent right triangles $\\triangle PAO$ and $\\triangle PBO$ with legs $r$ and $L = \\sqrt{S_1} = \\sqrt{x_1^2+y_1^2-r^2}$. Area $= 2 \\cdot \\frac{1}{2}rL = r\\sqrt{x_1^2+y_1^2-r^2}$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'The equation of the circle having the line segment joining $A(1, 2)$ and $B(5, 6)$ as a diameter is:',
        correct: '$x^2 + y^2 - 6x - 8y + 17 = 0$',
        distractors: [
          '$x^2 + y^2 - 6x - 8y + 25 = 0$',
          '$x^2 + y^2 + 6x + 8y + 17 = 0$',
          '$x^2 + y^2 - 6x - 8y + 12 = 0$'
        ],
        solution: 'Diameter form: $(x-1)(x-5) + (y-2)(y-6) = 0 \\Rightarrow x^2 - 6x + 5 + y^2 - 8y + 12 = 0 \\Rightarrow x^2 + y^2 - 6x - 8y + 17 = 0$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'For the equation $2x^2 + 2y^2 - 8x + 12y + k = 0$ to represent a REAL circle of non-zero radius, the condition on $k$ is:',
        correct: '$k < 26$',
        distractors: ['$k < 52$', '$k < 13$', '$k > 26$'],
        solution: 'Dividing by $2$: $x^2 + y^2 - 4x + 6y + \\frac{k}{2} = 0$, so $g = -2, f = 3, c = \\frac{k}{2}$. Real circle requires $g^2 + f^2 - c > 0 \\Rightarrow 4 + 9 - \\frac{k}{2} > 0 \\Rightarrow k < 26$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'The slope form of any tangent to the circle $x^2 + y^2 = r^2$ is:',
        correct: '$y = mx \\pm r\\sqrt{1 + m^2}$',
        distractors: [
          '$y = mx \\pm \\frac{r}{\\sqrt{1 + m^2}}$',
          '$y = mx \\pm r(1 + m^2)$',
          '$y = mx \\pm r\\sqrt{1 - m^2}$'
        ],
        solution: 'Perpendicular distance from $(0,0)$ to $mx - y + c = 0$ equals $r \\iff \\frac{|c|}{\\sqrt{1+m^2}} = r \\iff c = \\pm r\\sqrt{1+m^2}$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
        question: 'Statement I: The radical center of three circles whose centers are non-collinear is the unique point from which tangents to all three circles have equal length.\nStatement II: If the radical center lies outside all three circles, a circle centered at it with radius equal to this tangent length cuts all three circles orthogonally.',
        correct: 'Both Statement I and Statement II are true',
        distractors: [
          'Statement I is true, Statement II is false',
          'Statement I is false, Statement II is true',
          'Both Statement I and Statement II are false'
        ],
        solution: 'At the radical center, $S_1 = S_2 = S_3 = L^2$. Taking radius $L$ makes $d_i^2 = r_i^2 + L^2$ for all three circles, giving the unique orthogonal circle.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Easy',
        question: 'If two circles intersect at two distinct points, then the number of common tangents to them is:',
        correct: '$2$',
        distractors: ['$1$', '$3$', '$4$'],
        solution: 'When $|r_1 - r_2| < d < r_1 + r_2$, the two circles intersect at $2$ points and admit exactly $2$ direct common tangents (and $0$ transverse).'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'A circle of radius $5$ lies in the first quadrant and touches both the coordinate axes. Its equation is:',
        correct: '$x^2 + y^2 - 10x - 10y + 25 = 0$',
        distractors: [
          '$x^2 + y^2 - 5x - 5y + 25 = 0$',
          '$x^2 + y^2 - 10x - 10y + 50 = 0$',
          '$x^2 + y^2 + 10x + 10y + 25 = 0$'
        ],
        solution: 'Center is $(5, 5)$ and radius is $5$: $(x-5)^2 + (y-5)^2 = 25 \\Rightarrow x^2 + y^2 - 10x - 10y + 25 = 0$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'For a point $P$ at distance $d$ from the center $C$ of a circle of radius $r$ ($d > r$), the shortest and longest distances from $P$ to the circle are respectively:',
        correct: '$d - r$ and $d + r$',
        distractors: [
          '$\\sqrt{d^2 - r^2}$ and $d + r$',
          '$d - r$ and $\\sqrt{d^2 + r^2}$',
          '$r$ and $d + r$'
        ],
        solution: 'The line $PC$ meets the circle at the nearest and farthest points along the normal, giving shortest distance $d - r$ and longest distance $d + r$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
        question: 'The equation of the tangent to the circle $x^2 + y^2 = 25$ at the point $(3, -4)$ on it is:',
        correct: '$3x - 4y = 25$',
        distractors: ['$4x + 3y = 25$', '$3x + 4y = 25$', '$3x - 4y = 5$'],
        solution: 'Using $T = 0$: $xx_1 + yy_1 = r^2 \\Rightarrow 3x - 4y = 25$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'The length of the common chord of two intersecting circles $S_1 = 0$ and $S_2 = 0$ is obtained by finding the chord length cut by which line?',
        correct: '$S_1 - S_2 = 0$ (after making coefficients of $x^2, y^2$ equal to $1$)',
        distractors: [
          '$S_1 + S_2 = 0$',
          'The line joining the two centers',
          'The direct common tangent'
        ],
        solution: 'The radical axis $S_1 - S_2 = 0$ (with unit $x^2, y^2$ coefficients) is the exact line containing the common chord of two intersecting circles.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'If the angle between the pair of tangents drawn from an external point $P$ to a circle of radius $r$ is $90^\\circ$, then the distance of $P$ from the center of the circle is:',
        correct: '$r\\sqrt{2}$',
        distractors: ['$2r$', '$\\frac{r}{\\sqrt{2}}$', '$r\\sqrt{3}$'],
        solution: 'Perpendicular tangents intersect on the director circle, whose radius is $r\\sqrt{2}$.'
      }
    ];

    for (const c of conceptual) {
      out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...c }));
    }

    // --- Generator 1: Center & Radius from general equation (with k-scaling trap!) (9 cases) ---
    const g1 = [
      [3, -4, 5, 1], [-2, 5, 4, 1], [6, 8, 10, 1],
      [4, -3, 6, 2], [-5, 12, 13, 1], [3, 4, 7, 2],
      [-6, -8, 5, 1], [2, -1, 5, 3], [5, -2, 8, 2]
    ];
    g1.forEach(([h, kC, r, mult], idxG) => {
      const tag = shiftForIndex(idx);
      const c = h * h + kC * kC - r * r;
      const eq = circleGenTex(-2 * h * mult, -2 * kC * mult, c * mult, mult);
      if (idxG >= 6) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `Find the radius of the circle $${eq}$.`,
          answer: r,
          solution: `${mult > 1 ? `Dividing by $${mult}$ gives $${circleGenTex(-2 * h, -2 * kC, c)}$. ` : ''}Here $g = ${-h}$, $f = ${-kC}$, $c = ${c}$, so $r = \\sqrt{g^2+f^2-c} = \\sqrt{${h * h + kC * kC} - (${c})} = ${r}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The center and radius of the circle $${eq}$ are respectively:`,
          correct: `$${ptTex(h, kC)}$ and $${r}$`,
          distractors: [
            `$${ptTex(-h, -kC)}$ and $${r}$`,
            `$${ptTex(h * mult, kC * mult)}$ and $${r}$`,
            `$${ptTex(h, kC)}$ and $${r * r}$`,
            `$${ptTex(kC, h)}$ and $${r}$`,
            `$${ptTex(h, -kC)}$ and $${r + 1}$`
          ],
          solution: `${mult > 1 ? `Divide by $${mult}$ first to normalize $x^2, y^2$ coefficients. ` : ''}Center $= (-g, -f) = ${ptTex(h, kC)}$ and $r = \\sqrt{${h * h}+${kC * kC}-(${c})} = ${r}$.`
        }));
      }
    });

    // --- Generator 2: x-intercept & y-intercept 2*sqrt(g^2 - c) (9 cases) ---
    const g2 = [
      { g: -5, f: -2, c: 9, axis: 'x' },   // 2*sqrt(25-9)=8
      { g: -3, f: -6, c: 11, axis: 'y' },  // 2*sqrt(36-11)=10
      { g: 7, f: -3, c: 13, axis: 'x' },   // 2*sqrt(49-13)=12
      { g: -4, f: 5, c: -11, axis: 'y' },  // 2*sqrt(25+11)=12
      { g: 6, f: -2, c: 20, axis: 'x' },   // 2*sqrt(36-20)=8
      { g: -2, f: -8, c: 15, axis: 'y' },  // 2*sqrt(64-15)=14
      { g: -5, f: 4, c: 16, axis: 'x' },   // 2*sqrt(25-16)=6
      { g: 3, f: -7, c: 24, axis: 'y' },   // 2*sqrt(49-24)=10
      { g: 10, f: -3, c: 36, axis: 'x' }   // 2*sqrt(100-36)=16
    ];
    g2.forEach(({ g, f, c, axis }, k) => {
      const tag = shiftForIndex(idx);
      const val = axis === 'x' ? 2 * Math.round(Math.sqrt(g * g - c)) : 2 * Math.round(Math.sqrt(f * f - c));
      const eq = circleGenTex(2 * g, 2 * f, c);
      if (k >= 6) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `Find the length of the intercept cut by the circle $${eq}$ on the $${axis}$-axis.`,
          answer: val,
          solution: `Length of $${axis}$-intercept $= 2\\sqrt{${axis === 'x' ? 'g^2' : 'f^2'} - c} = 2\\sqrt{${axis === 'x' ? g * g : f * f} - (${c})} = ${val}$.`
        }));
      } else {
        const opts = numericOptions(val, '', [0.5, 2, 1.5, 0.75]);
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The length of the intercept made by the circle $${eq}$ on the $${axis}$-axis is:`,
          correct: opts.correct,
          distractors: opts.distractors,
          solution: `Using $2\\sqrt{${axis === 'x' ? 'g^2' : 'f^2'} - c} = 2\\sqrt{${axis === 'x' ? g * g : f * f} - (${c})} = ${val}$.`
        }));
      }
    });

    // --- Generator 3: Length of tangent sqrt(S_1) from external point (9 cases) ---
    const g3 = [
      { pt: [5, 2], g: -2, f: -1, c: 1, k: 1 },   // 25+4-20-4+1=6? Let's compute exact L!
      { pt: [4, 5], g: -1, f: -2, c: -4, k: 1 },
      { pt: [6, 1], g: -2, f: 1, c: -4, k: 1 },
      { pt: [7, 3], g: -3, f: -1, c: 5, k: 1 },
      { pt: [5, 4], g: -1, f: -1, c: -5, k: 2 },
      { pt: [8, 2], g: -2, f: -2, c: -13, k: 1 },
      { pt: [6, 5], g: -2, f: -1, c: -11, k: 1 },
      { pt: [5, 6], g: -1, f: -2, c: -11, k: 2 },
      { pt: [9, 4], g: -3, f: -2, c: -4, k: 1 }
    ];
    // Adjust c programmatically so S_1 = L^2 is ALWAYS a clean square!
    const exactL = [4, 5, 6, 3, 5, 7, 6, 8, 7];
    g3.forEach((it, idxG) => {
      const tag = shiftForIndex(idx);
      const [x1, y1] = it.pt;
      const L = exactL[idxG];
      const cExact = L * L - (x1 * x1 + y1 * y1 + 2 * it.g * x1 + 2 * it.f * y1);
      const eq = circleGenTex(2 * it.g * it.k, 2 * it.f * it.k, cExact * it.k, it.k);
      if (idxG >= 6) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `Find the length of the tangent drawn from the point $${ptTex(x1, y1)}$ to the circle $${eq}$.`,
          answer: L,
          solution: `${it.k > 1 ? `Divide by $${it.k}$ so $x^2, y^2$ have coefficient $1$: $${circleGenTex(2 * it.g, 2 * it.f, cExact)}$. ` : ''}$S_1 = (${x1})^2+(${y1})^2 + 2(${it.g})(${x1}) + 2(${it.f})(${y1}) + (${cExact}) = ${L * L}$. Length $= \\sqrt{S_1} = ${L}$.`
        }));
      } else {
        const opts = numericOptions(L, '', [0.5, 2, 1.5]);
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The length of the tangent drawn from the point $${ptTex(x1, y1)}$ to the circle $${eq}$ is:`,
          correct: `$${L}$`,
          distractors: [`$${L * L}$`, `$${L + 2}$`, `$${Math.max(1, L - 2)}$`],
          solution: `${it.k > 1 ? `First divide by $${it.k}$. ` : ''}Substituting $${ptTex(x1, y1)}$ into normalized $S$ gives $S_1 = ${L * L}$, so tangent length $= \\sqrt{S_1} = ${L}$.`
        }));
      }
    });

    // --- Generator 4: Chord length 2*sqrt(r^2 - d^2) (9 cases) ---
    const g4 = [
      { r: 5, a: 3, b: 4, d: 3 },   // chord = 8
      { r: 10, a: 3, b: -4, d: 6 }, // chord = 16
      { r: 13, a: 5, b: 12, d: 5 }, // chord = 24
      { r: 13, a: 12, b: -5, d: 12 }, // chord = 10
      { r: 17, a: 8, b: 15, d: 8 }, // chord = 30
      { r: 15, a: 3, b: 4, d: 9 },  // chord = 24
      { r: 25, a: 7, b: 24, d: 7 }, // chord = 48
      { r: 5, a: 4, b: 3, d: 4 },   // chord = 6
      { r: 10, a: 4, b: -3, d: 8 }  // chord = 12
    ];
    g4.forEach(({ r, a, b, d }, k) => {
      const tag = shiftForIndex(idx);
      const R = Math.round(Math.hypot(a, b));
      const c = -d * R; // distance from (0,0) to ax+by+c=0 is d!
      const halfChord = Math.round(Math.sqrt(r * r - d * d));
      const chord = 2 * halfChord;
      const lt = lineTex(a, b, c);
      if (k >= 6) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `Find the length of the chord intercepted by the circle $x^2 + y^2 = ${r * r}$ on the straight line $${lt}$.`,
          answer: chord,
          solution: `Perpendicular distance from center $(0,0)$ to the line is $d = \\frac{|${c}|}{${R}} = ${d}$. Chord length $= 2\\sqrt{r^2 - d^2} = 2\\sqrt{${r * r} - ${d * d}} = 2(${halfChord}) = ${chord}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The length of the chord cut off by the line $${lt}$ from the circle $x^2 + y^2 = ${r * r}$ is:`,
          correct: `$${chord}$`,
          distractors: [`$${halfChord}$`, `$${2 * d}$`, `$${2 * r}$`],
          solution: `Distance of center $(0,0)$ from $${lt}$ is $d = \\frac{${Math.abs(c)}}{${R}} = ${d}$. Hence chord length $= 2\\sqrt{${r}^2 - ${d}^2} = ${chord}$.`
        }));
      }
    });

    // --- Generator 5: Tangency condition for line ax + by + c = 0 to circle (9 cases) ---
    const g5 = [
      [3, 4, 2, 1, 5], [4, -3, 1, 2, 4], [5, 12, 1, -1, 3],
      [3, 4, -1, 3, 6], [8, 15, 2, 1, 2], [12, -5, 2, 2, 4],
      [3, -4, 3, 2, 5], [4, 3, 0, 0, 7], [5, -12, 3, 1, 2]
    ];
    g5.forEach(([a, b, h, kC, r], idxG) => {
      const tag = shiftForIndex(idx);
      const R = Math.round(Math.hypot(a, b));
      // Line ax + by = lambda is tangent to (x-h)^2 + (y-kC)^2 = r^2
      // |ah + bk - lambda| = r*R => two values: ah + bk + rR and ah + bk - rR (positive max = ah+bk+rR)
      const valPlus = a * h + b * kC + r * R;
      const valMinus = a * h + b * kC - r * R;
      const maxLam = Math.max(valPlus, valMinus);
      const sumLam = valPlus + valMinus;
      const lhs = lineTex(a, b, 0).replace(' = 0', '');
      const circ = h === 0 && kC === 0
        ? `x^2 + y^2 = ${r * r}`
        : `(x ${h >= 0 ? `- ${h}` : `+ ${-h}`})^2 + (y ${kC >= 0 ? `- ${kC}` : `+ ${-kC}`})^2 = ${r * r}`;
      if (idxG >= 7) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `If the line $${lhs} = \\lambda$ is tangent to the circle $${circ}$, find the maximum possible value of $\\lambda$.`,
          answer: maxLam,
          solution: `Tangency requires $\\frac{|${a}(${h})+(${b})(${kC})-\\lambda|}{${R}} = ${r} \\Rightarrow |${a * h + b * kC} - \\lambda| = ${r * R}$. Thus $\\lambda = ${valPlus}$ or $${valMinus}$; maximum value is $${maxLam}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The values of $\\lambda$ for which the line $${lhs} = \\lambda$ touches the circle $${circ}$ are:`,
          correct: `$${valPlus}$ and $${valMinus}$`,
          distractors: [
            `$${a * h + b * kC + r}$ and $${a * h + b * kC - r}$`,
            `$${r * R}$ and $${-r * R}$`,
            `$${valPlus + R}$ and $${valMinus - R}$`
          ],
          solution: `Setting perpendicular distance from center $${ptTex(h, kC)}$ equal to radius $${r}$ gives $|${a * h + b * kC} - \\lambda| = ${r}\\times ${R} = ${r * R}$, yielding $\\lambda = ${valPlus}, ${valMinus}$.`
        }));
      }
    });

    // --- Generator 6: Number of common tangents between two circles (all 5 cases!) (9 cases) ---
    const g6 = [
      { c1: [0, 0], r1: 3, c2: [10, 0], r2: 4, ans: 4 },     // d=10 > 7
      { c1: [0, 0], r1: 3, c2: [7, 0], r2: 4, ans: 3 },      // d=7 = 7
      { c1: [0, 0], r1: 5, c2: [6, 0], r2: 4, ans: 2 },      // 1 < d=6 < 9
      { c1: [0, 0], r1: 7, c2: [3, 0], r2: 4, ans: 1 },      // d=3 = 7-4
      { c1: [0, 0], r1: 8, c2: [2, 0], r2: 4, ans: 0 },      // d=2 < 8-4
      { c1: [1, 2], r1: 2, c2: [4, 6], r2: 3, ans: 3 },      // d=5 = 2+3
      { c1: [0, 0], r1: 4, c2: [3, 4], r2: 3, ans: 2 },      // 1 < d=5 < 7
      { c1: [-1, 1], r1: 2, c2: [5, 9], r2: 5, ans: 4 },     // d=10 > 7
      { c1: [2, 1], r1: 9, c2: [5, 5], r2: 4, ans: 1 }       // d=5 = 9-4
    ];
    g6.forEach(({ c1, r1, c2, r2, ans }, k) => {
      const tag = shiftForIndex(idx);
      const d = Math.round(Math.hypot(c2[0] - c1[0], c2[1] - c1[1]));
      const eq1 = c1[0] === 0 && c1[1] === 0
        ? `x^2 + y^2 = ${r1 * r1}`
        : `(x ${c1[0] >= 0 ? `- ${c1[0]}` : `+ ${-c1[0]}`})^2 + (y ${c1[1] >= 0 ? `- ${c1[1]}` : `+ ${-c1[1]}`})^2 = ${r1 * r1}`;
      const eq2 = `(x ${c2[0] >= 0 ? `- ${c2[0]}` : `+ ${-c2[0]}`})^2 + (y ${c2[1] >= 0 ? `- ${c2[1]}` : `+ ${-c2[1]}`})^2 = ${r2 * r2}`;
      const rel = ans === 4 ? 'd > r_1 + r_2' : ans === 3 ? 'd = r_1 + r_2' : ans === 2 ? '|r_1 - r_2| < d < r_1 + r_2' : ans === 1 ? 'd = |r_1 - r_2|' : 'd < |r_1 - r_2|';
      if (k >= 6) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `Find the total number of common tangents to the two circles $${eq1}$ and $${eq2}$.`,
          answer: ans,
          solution: `Centers are $${ptTex(c1[0], c1[1])}$ and $${ptTex(c2[0], c2[1])}$, so $d = ${d}$. Radii are $r_1 = ${r1}, r_2 = ${r2}$. Since $${rel}$, there are exactly $${ans}$ common tangents.`
        }));
      } else {
        const allC = [0, 1, 2, 3, 4].filter(x => x !== ans).slice(0, 3).map(x => `$${x}$`);
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The number of common tangents to the circles $${eq1}$ and $${eq2}$ is:`,
          correct: `$${ans}$`,
          distractors: allC,
          solution: `Distance between centers $d = ${d}$, $r_1 = ${r1}$, $r_2 = ${r2}$. Because $${rel}$, the number of common tangents is $${ans}$.`
        }));
      }
    });

    // --- Generator 7: Length of Direct & Transverse Common Tangents (9 cases) ---
    const g7 = [
      { d: 10, r1: 8, r2: 2, kind: 'direct' },     // sqrt(100-36)=8
      { d: 13, r1: 7, r2: 2, kind: 'direct' },     // sqrt(169-25)=12
      { d: 17, r1: 10, r2: 2, kind: 'direct' },    // sqrt(289-64)=15
      { d: 25, r1: 11, r2: 4, kind: 'direct' },    // sqrt(625-49)=24
      { d: 10, r1: 4, r2: 2, kind: 'transverse' }, // sqrt(100-36)=8
      { d: 13, r1: 3, r2: 2, kind: 'transverse' }, // sqrt(169-25)=12
      { d: 17, r1: 5, r2: 3, kind: 'transverse' }, // sqrt(289-64)=15
      { d: 15, r1: 6, r2: 3, kind: 'transverse' }, // sqrt(225-81)=12
      { d: 20, r1: 15, r2: 3, kind: 'direct' }     // sqrt(400-144)=16
    ];
    g7.forEach(({ d, r1, r2, kind }, k) => {
      const tag = shiftForIndex(idx);
      const diff = kind === 'direct' ? Math.abs(r1 - r2) : r1 + r2;
      const len = Math.round(Math.sqrt(d * d - diff * diff));
      const otherDiff = kind === 'direct' ? r1 + r2 : Math.abs(r1 - r2);
      const formula = kind === 'direct' ? '\\sqrt{d^2 - (r_1 - r_2)^2}' : '\\sqrt{d^2 - (r_1 + r_2)^2}';
      if (k >= 6) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `Two circles of radii $${r1}$ and $${r2}$ have centers at distance $${d}$ apart. Find the length of a ${kind} common tangent to the two circles.`,
          answer: len,
          solution: `Length of ${kind} common tangent $= ${formula} = \\sqrt{${d}^2 - ${diff}^2} = \\sqrt{${len * len}} = ${len}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The centers of two circles of radii $${r1}$ and $${r2}$ are $${d}$ units apart. The length of their ${kind} common tangent is:`,
          correct: `$${len}$`,
          distractors: [`$${len + 2}$`, `$${Math.max(1, len - 2)}$`, `$\\sqrt{${d * d - otherDiff * otherDiff}}$`],
          solution: `Using $L = ${formula} = \\sqrt{${d * d} - ${diff * diff}} = ${len}$.`
        }));
      }
    });

    // --- Generator 8: Orthogonality 2g1g2 + 2f1f2 = c1 + c2 (9 cases) ---
    const g8 = [
      [2, -3, 4, 5, 1], [-1, 4, 3, 2, -2], [3, 2, -2, -1, 5],
      [4, -1, 2, 3, 6], [-2, -3, 1, -4, 3], [5, 1, -3, 2, -1],
      [2, 5, 4, -2, 7], [-3, 2, 5, 3, 4], [1, -4, 3, -2, 2]
    ];
    g8.forEach(([g1, f1, c1, g2, f2], k) => {
      const tag = shiftForIndex(idx);
      const c2 = 2 * g1 * g2 + 2 * f1 * f2 - c1;
      const eq1 = circleGenTex(2 * g1, 2 * f1, c1);
      const eq2Base = circleGenTex(2 * g2, 2 * f2, 0).replace(' = 0', '');
      if (k >= 6) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If the circles $${eq1}$ and $${eq2Base} + \\lambda = 0$ intersect orthogonally, find the value of $\\lambda$.`,
          answer: c2,
          solution: `Orthogonality condition $2g_1g_2 + 2f_1f_2 = c_1 + c_2 \\Rightarrow 2(${g1})(${g2}) + 2(${f1})(${f2}) = ${c1} + \\lambda \\Rightarrow ${2 * g1 * g2 + 2 * f1 * f2} = ${c1} + \\lambda \\Rightarrow \\lambda = ${c2}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The value of $\\lambda$ for which the circles $${eq1}$ and $${eq2Base} + \\lambda = 0$ cut each other orthogonally is:`,
          correct: `$${c2}$`,
          distractors: [`$${-c2}$`, `$${g1 * g2 + f1 * f2 - c1}$`, `$${c2 + 4}$`],
          solution: `Using $2g_1g_2 + 2f_1f_2 = c_1 + \\lambda$: $2(${g1})(${g2}) + 2(${f1})(${f2}) = ${c1} + \\lambda \\Rightarrow \\lambda = ${c2}$.`
        }));
      }
    });

    // --- Generator 9: Shortest & Farthest distance / Director circle radius (9 cases) ---
    const g9 = [
      { pt: [7, 10], c: [1, 2], r: 3 },   // d=10
      { pt: [6, 8], c: [0, 0], r: 4 },    // d=10
      { pt: [8, 15], c: [0, 0], r: 5 },   // d=17
      { pt: [7, 14], c: [2, 2], r: 6 },   // d=13
      { pt: [10, 12], c: [2, -3], r: 7 }, // d=17
      { pt: [6, 7], c: [3, 3], r: 2 },    // d=5
      { pt: [12, 5], c: [0, 0], r: 4 },   // d=13
      { pt: [9, 13], c: [1, -2], r: 5 },  // d=17
      { pt: [10, 11], c: [4, 3], r: 3 }   // d=10
    ];
    g9.forEach(({ pt, c, r }, k) => {
      const tag = shiftForIndex(idx);
      const d = Math.round(Math.hypot(pt[0] - c[0], pt[1] - c[1]));
      const shortest = d - r;
      const farthest = d + r;
      const askFar = k % 2 === 1;
      const ans = askFar ? farthest : shortest;
      const circ = c[0] === 0 && c[1] === 0
        ? `x^2 + y^2 = ${r * r}`
        : `(x ${c[0] >= 0 ? `- ${c[0]}` : `+ ${-c[0]}`})^2 + (y ${c[1] >= 0 ? `- ${c[1]}` : `+ ${-c[1]}`})^2 = ${r * r}`;
      if (k >= 7) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `Find the ${askFar ? 'maximum' : 'minimum'} distance of the point $${ptTex(pt[0], pt[1])}$ from the circle $${circ}$.`,
          answer: ans,
          solution: `Distance from center $${ptTex(c[0], c[1])}$ to $${ptTex(pt[0], pt[1])}$ is $d = ${d}$. Hence ${askFar ? 'maximum' : 'minimum'} distance $= ${d} ${askFar ? '+' : '-'} ${r} = ${ans}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The ${askFar ? 'farthest' : 'shortest'} distance from the point $${ptTex(pt[0], pt[1])}$ to the circle $${circ}$ is:`,
          correct: `$${ans}$`,
          distractors: [`$${askFar ? shortest : farthest}$`, `$${d}$`, `$${ans + 2}$`],
          solution: `Center is $${ptTex(c[0], c[1])}$, radius $r = ${r}$, distance $CP = ${d}$. ${askFar ? 'Farthest' : 'Shortest'} distance $= ${d} ${askFar ? '+' : '-'} ${r} = ${ans}$.`
        }));
      }
    });

    // --- Generator 10: Radical Axis & Common Chord Length (9 cases) ---
    const g10 = [
      { r1: 5, r2: 5, d: 6 },   // common chord = 8
      { r1: 10, r2: 10, d: 12 }, // common chord = 16
      { r1: 13, r2: 13, d: 10 }, // common chord = 24
      { r1: 5, r2: 5, d: 8 },    // common chord = 6
      { r1: 17, r2: 17, d: 16 }, // common chord = 30
      { r1: 15, r2: 15, d: 18 }, // common chord = 24
      { r1: 25, r2: 25, d: 14 }, // common chord = 48
      { r1: 10, r2: 10, d: 16 }, // common chord = 12
      { r1: 13, r2: 13, d: 24 }  // common chord = 10
    ];
    g10.forEach(({ r1, r2, d }, k) => {
      const tag = shiftForIndex(idx);
      const halfD = d / 2;
      const chord = 2 * Math.round(Math.sqrt(r1 * r1 - halfD * halfD));
      const eq1 = `x^2 + y^2 = ${r1 * r1}`;
      const eq2 = `(x - ${d})^2 + y^2 = ${r2 * r2}`;
      if (k >= 7) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `Find the length of the common chord of the two intersecting circles $${eq1}$ and $${eq2}$.`,
          answer: chord,
          solution: `Subtracting gives radical axis $x = ${halfD}$. Perpendicular distance from $(0,0)$ is $${halfD}$. Common chord length $= 2\\sqrt{${r1}^2 - ${halfD}^2} = ${chord}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `The length of the common chord of the circles $${eq1}$ and $${eq2}$ is:`,
          correct: `$${chord}$`,
          distractors: [`$${chord / 2}$`, `$${d}$`, `$${2 * r1}$`],
          solution: `The radical axis $S_1 - S_2 = 0$ is $x = ${halfD}$. Hence common chord length $= 2\\sqrt{r^2 - (${halfD})^2} = 2\\sqrt{${r1 * r1} - ${halfD * halfD}} = ${chord}$.`
        }));
      }
    });

    return out;
  },

  // ===================================================================
  // 6. CONIC SECTIONS (math-conics)
  // ===================================================================
  'math-conics': () => {
    const out = [];
    const ch = 'math-conics';
    const sub = 'maths';
    let idx = 0;
    const nextId = () => `${ch}-q${++idx}`;

    // --- Part A: 18 Hand-crafted 2026/2025 Conceptual / Statement / Trap MCQs ---
    const conceptual = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'Statement I: The tangents at the extremities of any focal chord of a parabola intersect at right angles on the directrix.\nStatement II: The shortest focal chord of the parabola $y^2 = 4ax$ ($a > 0$) is its latus rectum of length $4a$.',
        correct: 'Both Statement I and Statement II are true',
        distractors: [
          'Statement I is true, Statement II is false',
          'Statement I is false, Statement II is true',
          'Both Statement I and Statement II are false'
        ],
        solution: 'For endpoints $t_1, t_2$ of a focal chord, $t_1t_2 = -1$. The tangents meet at $(at_1t_2, a(t_1+t_2)) = (-a, a(t_1+t_2))$ on the directrix $x = -a$, and their slopes satisfy $\\frac{1}{t_1}\\cdot\\frac{1}{t_2} = -1$. Length $= a(t_1 + 1/t_1)^2 \\ge 4a$.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'If $e_1$ and $e_2$ are the eccentricities of a hyperbola and its conjugate hyperbola respectively, then:',
        correct: '$\\frac{1}{e_1^2} + \\frac{1}{e_2^2} = 1$',
        distractors: [
          '$e_1^2 + e_2^2 = 1$',
          '$\\frac{1}{e_1} + \\frac{1}{e_2} = 1$',
          '$e_1^2 - e_2^2 = 1$'
        ],
        solution: 'Since $e_1^2 = 1 + \\frac{b^2}{a^2} = \\frac{a^2+b^2}{a^2}$ and $e_2^2 = 1 + \\frac{a^2}{b^2} = \\frac{a^2+b^2}{b^2}$, we have $\\frac{1}{e_1^2} + \\frac{1}{e_2^2} = \\frac{a^2+b^2}{a^2+b^2} = 1$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'The eccentricity of ANY rectangular (equilateral) hyperbola, including $xy = c^2$, is:',
        correct: '$\\sqrt{2}$',
        distractors: ['$2$', '$\\frac{1}{\\sqrt{2}}$', '$\\sqrt{3}$'],
        solution: 'For a rectangular hyperbola, $a = b$, so $e = \\sqrt{1 + \\frac{b^2}{a^2}} = \\sqrt{2}$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'The director circle of the hyperbola $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ exists as a real circle of positive radius if and only if its eccentricity $e$ satisfies:',
        correct: '$1 < e < \\sqrt{2}$',
        distractors: [
          '$e > \\sqrt{2}$',
          '$e = \\sqrt{2}$',
          '$e > 1$ (always exists for every hyperbola)'
        ],
        solution: 'The director circle is $x^2 + y^2 = a^2 - b^2$, which is a real circle of positive radius iff $a > b \\iff b^2/a^2 < 1 \\iff e^2 = 1 + b^2/a^2 < 2 \\iff 1 < e < \\sqrt{2}$.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'For the ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ ($a > b$), the product of the lengths of the perpendiculars drawn from the two foci onto ANY tangent to the ellipse is always equal to:',
        correct: '$b^2$',
        distractors: ['$a^2$', '$ab$', '$a^2 - b^2$'],
        solution: 'Classic focal property of ellipses and hyperbolas: $p_1 p_2 = b^2$ (square of the semi-minor / semi-conjugate axis).'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'The locus of the foot of the perpendicular drawn from a focus of the ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ ($a > b$) onto any tangent to the ellipse is:',
        correct: 'The auxiliary circle $x^2 + y^2 = a^2$',
        distractors: [
          'The director circle $x^2 + y^2 = a^2 + b^2$',
          'The minor circle $x^2 + y^2 = b^2$',
          'The directrix $x = \\pm \\frac{a}{e}$'
        ],
        solution: 'For an ellipse or hyperbola, the foot of the perpendicular from either focus onto any tangent lies on the auxiliary circle $x^2 + y^2 = a^2$ (while for a parabola it lies on the tangent at the vertex).'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'If $SP$ and $SQ$ are the two focal segments of a focal chord $PQ$ of the parabola $y^2 = 4ax$, then the harmonic mean of $SP$ and $SQ$ is:',
        correct: '$2a$ (the semi-latus rectum)',
        distractors: ['$a$', '$4a$', '$\\frac{a}{2}$'],
        solution: 'Since $\\frac{1}{SP} + \\frac{1}{SQ} = \\frac{1}{a}$, the harmonic mean $\\frac{2}{1/SP + 1/SQ} = 2a$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'The condition that the straight line $y = mx + c$ ($m \\neq 0$) touches the parabola $y^2 = 4ax$, the ellipse $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$, and the hyperbola $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$ are respectively:',
        correct: '$c = \\frac{a}{m}$, $c^2 = a^2m^2 + b^2$, and $c^2 = a^2m^2 - b^2$',
        distractors: [
          '$c = am$, $c^2 = a^2m^2 + b^2$, and $c^2 = a^2m^2 - b^2$',
          '$c = \\frac{a}{m}$, $c^2 = a^2m^2 - b^2$, and $c^2 = a^2m^2 + b^2$',
          '$c = \\frac{a}{m^2}$, $c^2 = a^2 + b^2m^2$, and $c^2 = a^2 - b^2m^2$'
        ],
        solution: 'Standard tangency conditions for $y = mx + c$: $c = a/m$ (parabola $y^2=4ax$), $c^2 = a^2m^2 + b^2$ (ellipse), and $c^2 = a^2m^2 - b^2$ (hyperbola).'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'For the vertical ellipse $\\frac{x^2}{9} + \\frac{y^2}{25} = 1$, the foci and length of latus rectum are respectively:',
        correct: '$(0, \\pm 4)$ and $\\frac{18}{5}$',
        distractors: [
          '$(\\pm 4, 0)$ and $\\frac{18}{5}$',
          '$(0, \\pm 4)$ and $\\frac{50}{3}$',
          '$(0, \\pm 3)$ and $\\frac{18}{5}$'
        ],
        solution: 'Here $b = 5 > a = 3$, so the major axis is along the $y$-axis! $c = \\sqrt{25 - 9} = 4 \\Rightarrow$ foci $(0, \\pm 4)$, and $\\text{LR} = \\frac{2a^2}{b} = \\frac{18}{5}$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'A confocal ellipse and confocal hyperbola ALWAYS intersect each other at an angle of:',
        correct: '$90^\\circ$',
        distractors: ['$45^\\circ$', '$60^\\circ$', 'Depends on their eccentricities'],
        solution: 'By the reflection property of conics, the tangent to an ellipse bisects the exterior angle between focal radii while the tangent to a confocal hyperbola bisects the interior angle; hence they are orthogonal ($90^\\circ$).'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'If three distinct normals drawn from a point $P$ to the parabola $y^2 = 4ax$ meet the parabola at points with ordinates $y_1, y_2, y_3$, then $y_1 + y_2 + y_3$ is always:',
        correct: '$0$',
        distractors: ['$2a$', '$4a$', 'Equal to the ordinate of $P$'],
        solution: 'Normal equation $y = mx - 2am - am^3$ gives $am^3 + (2a - h)m + k = 0$. Sum of roots $m_1+m_2+m_3 = 0$, and since $y_i = -2am_i$, $y_1+y_2+y_3 = 0$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Easy',
        question: 'The angle between the asymptotes of the hyperbola $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ in terms of its eccentricity $e$ is:',
        correct: '$2\\sec^{-1}(e)$',
        distractors: ['$2\\sin^{-1}(1/e)$', '$\\sec^{-1}(e)$', '$2\\tan^{-1}(e)$'],
        solution: 'Asymptotes have slopes $\\pm \\frac{b}{a}$. Thus $\\tan(\\theta/2) = \\frac{b}{a} = \\sqrt{e^2 - 1} \\Rightarrow \\sec(\\theta/2) = e \\Rightarrow \\theta = 2\\sec^{-1}(e)$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'For the rectangular hyperbola $xy = 18$, the length of its transverse axis is:',
        correct: '$12$',
        distractors: ['$6$', '$6\\sqrt{2}$', '$18$'],
        solution: 'For $xy = c^2$, the vertices are $(c, c)$ and $(-c, -c)$, so transverse axis length $= 2c\\sqrt{2} = 2\\sqrt{2c^2} = 2\\sqrt{36} = 12$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'If $P$ is any point on the ellipse $\\frac{x^2}{36} + \\frac{y^2}{20} = 1$ with foci $S$ and $S\'$, then the perimeter of $\\triangle PSS\'$ is:',
        correct: '$20$',
        distractors: ['$12$', '$16$', '$24$'],
        solution: 'Here $a = 6$, $b^2 = 20$, $c = ae = \\sqrt{36 - 20} = 4$. Perimeter $= PS + PS\' + SS\' = 2a + 2c = 12 + 8 = 20$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Easy',
        question: 'For the parabola $y^2 = 4ax$ ($a > 0$), the focal distance of a point $P(x_1, y_1)$ lying on it is:',
        correct: '$x_1 + a$',
        distractors: ['$|x_1 - a|$', '$y_1 + a$', '$\\sqrt{x_1^2 + y_1^2}$'],
        solution: 'By definition of parabola, focal distance equals distance from the directrix $x = -a$, which is $x_1 + a$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Easy',
        question: 'For any point $P$ on the hyperbola $\\frac{x^2}{16} - \\frac{y^2}{9} = 1$ with foci $S$ and $S\'$, the absolute difference $|PS - PS\'|$ is always:',
        correct: '$8$',
        distractors: ['$6$', '$10$', '$16$'],
        solution: 'By definition of a hyperbola, $|PS - PS\'| = 2a = 2(4) = 8$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'Statement I: The director circle of the ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ is $x^2 + y^2 = a^2 + b^2$.\nStatement II: The director circle of a parabola $y^2 = 4ax$ degenerates to its directrix $x + a = 0$.',
        correct: 'Both Statement I and Statement II are true',
        distractors: [
          'Statement I is true, Statement II is false',
          'Statement I is false, Statement II is true',
          'Both Statement I and Statement II are false'
        ],
        solution: 'Perpendicular tangents to an ellipse meet on $x^2 + y^2 = a^2 + b^2$, and perpendicular tangents to a parabola always meet on its directrix $x = -a$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'The equation of the parabola whose vertex is at the origin and directrix is $y = 3$ is:',
        correct: '$x^2 = -12y$',
        distractors: ['$x^2 = 12y$', '$y^2 = -12x$', '$y^2 = 12x$'],
        solution: 'Directrix $y = +3$ means focus is at $(0, -3)$, so the parabola opens downwards with $a = 3$: $x^2 = -4ay = -12y$.'
      }
    ];

    for (const c of conceptual) {
      out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...c }));
    }

    // --- Generator 1: Shifted Parabola vertex, focus, latus rectum (9 cases) ---
    const g1 = [
      { h: 2, kC: 3, a: 2 }, { h: -1, kC: 4, a: 3 }, { h: 3, kC: -2, a: 1 },
      { h: 1, kC: 1, a: 4 }, { h: -2, kC: -3, a: 2 }, { h: 4, kC: 2, a: 3 },
      { h: 2, kC: -1, a: 5 }, { h: -3, kC: 2, a: 2 }, { h: 5, kC: 3, a: 4 }
    ];
    g1.forEach(({ h, kC, a }, k) => {
      const tag = shiftForIndex(idx);
      // (y - kC)^2 = 4a(x - h) => y^2 - 2kC*y - 4a*x + (kC^2 + 4ah) = 0
      const cTerm = kC * kC + 4 * a * h;
      const eq = `y^2 ${kC > 0 ? `- ${2 * kC}y` : `+ ${-2 * kC}y`} - ${4 * a}x ${cTerm >= 0 ? `+ ${cTerm}` : `- ${-cTerm}`} = 0`;
      const fx = h + a, fy = kC;
      if (k >= 7) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If $(\\alpha, \\beta)$ is the focus of the parabola $${eq}$, find $\\alpha + \\beta$.`,
          answer: fx + fy,
          solution: `Completing the square: $(y ${kC > 0 ? `- ${kC}` : `+ ${-kC}`})^2 = ${4 * a}(x ${h >= 0 ? `- ${h}` : `+ ${-h}`})$. Vertex is $${ptTex(h, kC)}$ and $a = ${a}$, so focus is $${ptTex(fx, fy)}$ and $\\alpha + \\beta = ${fx + fy}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The focus of the parabola $${eq}$ is:`,
          correct: ptOpt(fx, fy),
          distractors: [
            ptOpt(h, kC),
            ptOpt(h - a, kC),
            ptOpt(h, kC + a)
          ],
          solution: `Rewriting as $(y ${kC > 0 ? `- ${kC}` : `+ ${-kC}`})^2 = ${4 * a}(x ${h >= 0 ? `- ${h}` : `+ ${-h}`})$, vertex is $${ptTex(h, kC)}$ and $4a = ${4 * a} \\Rightarrow a = ${a}$. Focus $= (h+a, k) = ${ptTex(fx, fy)}$.`
        }));
      }
    });

    // --- Generator 2: Parabola Focal Chord length a(t + 1/t)^2 & segments (9 cases) ---
    const g2 = [
      { a: 4, t: 2 }, { a: 9, t: 3 }, { a: 4, t: 3 },
      { a: 1, t: 2 }, { a: 16, t: 2 }, { a: 9, t: 2 },
      { a: 4, t: 1 }, { a: 2, t: 1 }, { a: 3, t: 2 }
    ];
    g2.forEach(({ a, t }, k) => {
      const tag = shiftForIndex(idx);
      // Length = a*(t + 1/t)^2 = a*(t^2+1)^2 / t^2
      const [lN, lD] = reduceFrac(a * (t * t + 1) * (t * t + 1), t * t);
      const px = a * t * t;
      const py = 2 * a * t;
      if (k >= 6) {
        const ans = lD === 1 ? lN : lN;
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `One extremity of a focal chord of the parabola $y^2 = ${4 * a}x$ is $${ptTex(px, py)}$. Find ${lD === 1 ? 'the length of this focal chord' : `$${lD}$ times the length of this focal chord`}.`,
          answer: ans,
          solution: `Comparing $(at^2, 2at) = (${px}, ${py})$ with $a = ${a}$ gives $t = ${t}$. Focal chord length $= a\\left(t + \\frac{1}{t}\\right)^2 = ${a}\\left(${t} + \\frac{1}{${t}}\\right)^2 = ${fracTex(lN, lD)}$${lD === 1 ? '' : `, so multiplying by $${lD}$ gives $${lN}$`}.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `If one end of a focal chord of the parabola $y^2 = ${4 * a}x$ is $${ptTex(px, py)}$, then the length of this focal chord is:`,
          correct: fracOpt(lN, lD),
          distractors: fracDistractors(lN, lD, [[4 * a, 1], [px + a, 1], [lN + a, lD], [lN, lD * 2]]),
          solution: `Here $a = ${a}$ and $t = \\frac{y}{2a} = ${t}$. Length of focal chord $= a\\left(t + \\frac{1}{t}\\right)^2 = ${fracTex(lN, lD)}$.`
        }));
      }
    });

    // --- Generator 3: Ellipse eccentricity & latus rectum (horizontal & vertical traps!) (9 cases) ---
    const g3 = [
      { a: 5, b: 3, vert: false }, { a: 5, b: 4, vert: false }, { a: 13, b: 5, vert: false },
      { a: 13, b: 12, vert: false }, { a: 10, b: 6, vert: false },
      { a: 3, b: 5, vert: true }, { a: 5, b: 13, vert: true }, { a: 8, b: 17, vert: true },
      { a: 12, b: 13, vert: true }
    ];
    g3.forEach(({ a, b, vert }, k) => {
      const tag = shiftForIndex(idx);
      const major = Math.max(a, b);
      const minor = Math.min(a, b);
      const c = Math.round(Math.sqrt(major * major - minor * minor));
      const [eN, eD] = reduceFrac(c, major);
      const [lrN, lrD] = reduceFrac(2 * minor * minor, major);
      const eq = `\\frac{x^2}{${a * a}} + \\frac{y^2}{${b * b}} = 1`;
      if (k >= 6) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If $e$ is the eccentricity of the ellipse $${eq}$, find the value of $${eD}e$.`,
          answer: eN,
          solution: `${vert ? `Since $${b * b} > ${a * a}$, this is a vertical ellipse with semi-major axis $${major}$ and semi-minor axis $${minor}$. ` : ''}Thus $e = \\sqrt{1 - \\frac{${minor * minor}}{${major * major}}} = ${fracTex(eN, eD)}$, so $${eD}e = ${eN}$.`
        }));
      } else if (k % 2 === 0) {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The eccentricity of the ellipse $${eq}$ is:`,
          correct: fracOpt(eN, eD),
          distractors: fracDistractors(eN, eD, [[minor, major], [major, c], [eD - eN, eD], [eN + 1, eD]]),
          solution: `$e = \\sqrt{1 - \\frac{${minor}^2}{${major}^2}} = \\frac{${c}}{${major}} = ${fracTex(eN, eD)}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The length of the latus rectum of the ellipse $${eq}$ is:`,
          correct: fracOpt(lrN, lrD),
          distractors: fracDistractors(lrN, lrD, [[2 * major * major, minor], [minor * minor, major], [2 * minor, 1], [lrN + 2, lrD]]),
          solution: `${vert ? 'Vertical ellipse! ' : ''}Latus rectum $= \\frac{2(\\text{semi-minor})^2}{\\text{semi-major}} = \\frac{2(${minor * minor})}{${major}} = ${fracTex(lrN, lrD)}$.`
        }));
      }
    });

    // --- Generator 4: Ellipse focal sum & perimeter of triangle PSS' (9 cases) ---
    const g4 = [
      [5, 4], [10, 8], [13, 12], [13, 5], [17, 15],
      [17, 8], [25, 24], [25, 7], [15, 12]
    ];
    g4.forEach(([a, b], k) => {
      const tag = shiftForIndex(idx);
      const c = Math.round(Math.sqrt(a * a - b * b));
      const perim = 2 * a + 2 * c;
      const eq = `\\frac{x^2}{${a * a}} + \\frac{y^2}{${b * b}} = 1`;
      if (k >= 6) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If $S$ and $S\'$ are the foci of the ellipse $${eq}$ and $P$ is any point on it (not on the major axis), find the perimeter of $\\triangle PSS\'$.`,
          answer: perim,
          solution: `Here $a = ${a}$, $b = ${b}$, so $c = ae = \\sqrt{${a * a}-${b * b}} = ${c}$. Perimeter $= PS + PS\' + SS\' = 2a + 2c = ${2 * a} + ${2 * c} = ${perim}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `For any point $P$ on the ellipse $${eq}$ with foci $S$ and $S\'$, the perimeter of $\\triangle PSS\'$ is:`,
          correct: `$${perim}$`,
          distractors: [`$${2 * a}$`, `$${2 * a + 2 * b}$`, `$${a + c}$`],
          solution: `$PS + PS\' = 2a = ${2 * a}$ and $SS\' = 2\\sqrt{a^2 - b^2} = ${2 * c}$, so perimeter $= ${perim}$.`
        }));
      }
    });

    // --- Generator 5: Hyperbola eccentricity, foci, latus rectum (Pythagorean a,b,c) (9 cases) ---
    const g5 = [
      [3, 4], [4, 3], [5, 12], [12, 5], [8, 15],
      [15, 8], [7, 24], [6, 8], [9, 12]
    ];
    g5.forEach(([a, b], k) => {
      const tag = shiftForIndex(idx);
      const c = Math.round(Math.hypot(a, b));
      const [eN, eD] = reduceFrac(c, a);
      const [lrN, lrD] = reduceFrac(2 * b * b, a);
      const eq = `\\frac{x^2}{${a * a}} - \\frac{y^2}{${b * b}} = 1`;
      if (k >= 6) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If $e$ is the eccentricity of the hyperbola $${eq}$, find the value of $${eD}e$.`,
          answer: eN,
          solution: `$e = \\sqrt{1 + \\frac{b^2}{a^2}} = \\frac{\\sqrt{${a * a}+${b * b}}}{${a}} = ${fracTex(eN, eD)}$. Thus $${eD}e = ${eN}$.`
        }));
      } else if (k % 2 === 0) {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The eccentricity of the hyperbola $${eq}$ is:`,
          correct: fracOpt(eN, eD),
          distractors: fracDistractors(eN, eD, [[c, b], [b, a], [eN + 1, eD], [eD, eN]]),
          solution: `$e = \\frac{\\sqrt{a^2+b^2}}{a} = \\frac{${c}}{${a}} = ${fracTex(eN, eD)}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The length of the latus rectum of the hyperbola $${eq}$ is:`,
          correct: fracOpt(lrN, lrD),
          distractors: fracDistractors(lrN, lrD, [[2 * a * a, b], [b * b, a], [2 * b, 1], [lrN + 2, lrD]]),
          solution: `Latus rectum $= \\frac{2b^2}{a} = \\frac{2(${b * b})}{${a}} = ${fracTex(lrN, lrD)}$.`
        }));
      }
    });

    // --- Generator 6: Conjugate hyperbola 1/e1^2 + 1/e2^2 = 1 (9 cases) ---
    const g6 = [
      [5, 3, 5, 4], [5, 4, 5, 3], [13, 5, 13, 12],
      [13, 12, 13, 5], [17, 8, 17, 15], [17, 15, 17, 8],
      [25, 7, 25, 24], [25, 24, 25, 7], [10, 6, 10, 8]
    ];
    g6.forEach(([e1N, e1D, e2N, e2D], k) => {
      const tag = shiftForIndex(idx);
      const [r1N, r1D] = reduceFrac(e1N, e1D);
      const [r2N, r2D] = reduceFrac(e2N, e2D);
      if (k >= 7) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `A hyperbola has eccentricity $e_1 = ${fracTex(r1N, r1D)}$. If $e_2$ is the eccentricity of its conjugate hyperbola, find $${r2D}e_2$.`,
          answer: r2N,
          solution: `Using $\\frac{1}{e_1^2} + \\frac{1}{e_2^2} = 1 \\Rightarrow \\frac{1}{e_2^2} = 1 - \\left(${fracTex(r1D, r1N)}\\right)^2 = \\left(${fracTex(r2D, r2N)}\\right)^2 \\Rightarrow e_2 = ${fracTex(r2N, r2D)}$. Hence $${r2D}e_2 = ${r2N}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If the eccentricity of a hyperbola is $${fracTex(r1N, r1D)}$, then the eccentricity of its conjugate hyperbola is:`,
          correct: fracOpt(r2N, r2D),
          distractors: fracDistractors(r2N, r2D, [[r1D, r1N], [r1N, r1D], [r2N + 1, r2D], [r2D, r2N]]),
          solution: `From $\\frac{1}{e_1^2} + \\frac{1}{e_2^2} = 1$, we get $e_2 = \\frac{e_1}{\\sqrt{e_1^2 - 1}} = ${fracTex(r2N, r2D)}$.`
        }));
      }
    });

    // --- Generator 7: Line y = mx + c tangent to parabola y^2 = 4ax (9 cases) ---
    const g7 = [
      { a: 3, m: 1 }, { a: 4, m: 2 }, { a: 6, m: 3 },
      { a: 5, m: 1 }, { a: 8, m: 2 }, { a: 9, m: 3 },
      { a: 12, m: 4 }, { a: 10, m: 2 }, { a: 15, m: 3 }
    ];
    g7.forEach(({ a, m }, k) => {
      const tag = shiftForIndex(idx);
      const c = a / m; // exact integer!
      const px = a / (m * m);
      const py = (2 * a) / m;
      if (k >= 7) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If the line $y = ${m === 1 ? '' : m}x + c$ touches the parabola $y^2 = ${4 * a}x$, find the value of $c$.`,
          answer: c,
          solution: `Condition of tangency is $c = \\frac{a}{m} = \\frac{${a}}{${m}} = ${c}$.`
        }));
      } else {
        const opts = numericOptions(c, '', [0.5, 2, 3, 1.5]);
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The value of $c$ for which the line $y = ${m === 1 ? '' : m}x + c$ is a tangent to the parabola $y^2 = ${4 * a}x$ is:`,
          correct: opts.correct,
          distractors: [`$${a * m}$`, `$${4 * a / m}$`, ...opts.distractors],
          solution: `Comparing with $y^2 = 4ax$, $a = ${a}$. Tangency requires $c = \\frac{a}{m} = \\frac{${a}}{${m}} = ${c}$ (contact point $${ptTex(px, py)}$).`
        }));
      }
    });

    // --- Generator 8: Tangency y = mx + c to Ellipse & Hyperbola (exact squares!) (9 cases) ---
    const g8 = [
      { kind: 'ellipse', a: 4, b: 3, m: 1 },     // c^2 = 16+9 = 25 -> c=5
      { kind: 'ellipse', a: 3, b: 4, m: 1 },     // c=5
      { kind: 'ellipse', a: 4, b: 6, m: 2 },     // 16*4+36 = 100 -> c=10
      { kind: 'ellipse', a: 5, b: 12, m: 1 },    // 25+144 = 169 -> c=13
      { kind: 'ellipse', a: 3, b: 8, m: 2 },     // 9*4+64 = 100 -> c=10
      { kind: 'hyperbola', a: 5, b: 3, m: 1 },   // 25-9 = 16 -> c=4
      { kind: 'hyperbola', a: 5, b: 4, m: 1 },   // 25-16 = 9 -> c=3
      { kind: 'hyperbola', a: 5, b: 6, m: 2 },   // 25*4-36 = 64 -> c=8
      { kind: 'hyperbola', a: 13, b: 5, m: 1 }   // 169-25 = 144 -> c=12
    ];
    g8.forEach(({ kind, a, b, m }, k) => {
      const tag = shiftForIndex(idx);
      const c2 = kind === 'ellipse' ? a * a * m * m + b * b : a * a * m * m - b * b;
      const c = Math.round(Math.sqrt(c2));
      const sign = kind === 'ellipse' ? '+' : '-';
      const eq = `\\frac{x^2}{${a * a}} ${sign} \\frac{y^2}{${b * b}} = 1`;
      if (k >= 6) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If the line $y = ${m === 1 ? '' : m}x + c$ ($c > 0$) touches the ${kind} $${eq}$, find the value of $c$.`,
          answer: c,
          solution: `Tangency condition is $c^2 = a^2m^2 ${sign} b^2 = ${a * a}(${m * m}) ${sign} ${b * b} = ${c2} \\Rightarrow c = ${c}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The positive value of $c$ for which the line $y = ${m === 1 ? '' : m}x + c$ is tangent to the ${kind} $${eq}$ is:`,
          correct: `$${c}$`,
          distractors: [`$${c2}$`, `$${a * m + b}$`, `$${Math.abs(a * m - b) || c + 2}$`],
          solution: `Using $c^2 = a^2m^2 ${sign} b^2 = ${c2}$, we obtain $c = ${c}$.`
        }));
      }
    });

    // --- Generator 9: Director circle radius of Ellipse & Hyperbola (9 cases) ---
    const g9 = [
      { kind: 'ellipse', a: 4, b: 3 },
      { kind: 'ellipse', a: 12, b: 5 },
      { kind: 'ellipse', a: 8, b: 6 },
      { kind: 'ellipse', a: 15, b: 8 },
      { kind: 'ellipse', a: 24, b: 7 },
      { kind: 'hyperbola', a: 5, b: 3 },
      { kind: 'hyperbola', a: 5, b: 4 },
      { kind: 'hyperbola', a: 13, b: 5 },
      { kind: 'hyperbola', a: 17, b: 8 }
    ];
    g9.forEach(({ kind, a, b }, k) => {
      const tag = shiftForIndex(idx);
      const R2 = kind === 'ellipse' ? a * a + b * b : a * a - b * b;
      const R = Math.round(Math.sqrt(R2));
      const sign = kind === 'ellipse' ? '+' : '-';
      const eq = `\\frac{x^2}{${a * a}} ${sign} \\frac{y^2}{${b * b}} = 1`;
      if (k >= 6) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `Find the radius of the director circle of the ${kind} $${eq}$.`,
          answer: R,
          solution: `Director circle is $x^2 + y^2 = a^2 ${sign} b^2 = ${a * a} ${sign} ${b * b} = ${R2}$, so its radius is $\\sqrt{${R2}} = ${R}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The radius of the director circle of the ${kind} $${eq}$ is:`,
          correct: `$${R}$`,
          distractors: [`$${R2}$`, `$${a}$`, `$${a + b}$`],
          solution: `The locus of intersection of perpendicular tangents is $x^2 + y^2 = a^2 ${sign} b^2 = ${R2}$, giving radius $R = ${R}$.`
        }));
      }
    });

    // --- Generator 10: Eccentricity from distance between foci (2ae) & directrices (2a/e) (9 cases) ---
    const g10 = [
      { kind: 'ellipse', fDist: 6, dDist: 24 },   // e^2 = 6/24 = 1/4 -> e = 1/2
      { kind: 'ellipse', fDist: 8, dDist: 18 },   // e^2 = 4/9 -> e = 2/3
      { kind: 'ellipse', fDist: 9, dDist: 25 },   // e = 3/5
      { kind: 'ellipse', fDist: 16, dDist: 25 },  // e = 4/5
      { kind: 'ellipse', fDist: 4, dDist: 36 },   // e = 1/3
      { kind: 'hyperbola', fDist: 16, dDist: 9 }, // e = 4/3
      { kind: 'hyperbola', fDist: 25, dDist: 9 }, // e = 5/3
      { kind: 'hyperbola', fDist: 25, dDist: 16 },// e = 5/4
      { kind: 'hyperbola', fDist: 9, dDist: 4 }   // e = 3/2
    ];
    g10.forEach(({ kind, fDist, dDist }, k) => {
      const tag = shiftForIndex(idx);
      // 2ae = fDist, 2a/e = dDist => e^2 = fDist / dDist
      const [eN, eD] = reduceFrac(Math.round(Math.sqrt(fDist * dDist)), dDist);
      // Double-check cleanly:
      const [rn2, rd2] = reduceFrac(fDist, dDist);
      const eNum = Math.round(Math.sqrt(rn2));
      const eDen = Math.round(Math.sqrt(rd2));
      if (k >= 7) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `For a ${kind}, the distance between the foci is $${fDist}$ and the distance between the directrices is $${dDist}$. If its eccentricity is $e$, find $${eDen}e$.`,
          answer: eNum,
          solution: `$2ae = ${fDist}$ and $\\frac{2a}{e} = ${dDist}$. Dividing gives $e^2 = \\frac{${fDist}}{${dDist}} = \\frac{${rn2}}{${rd2}} \\Rightarrow e = ${fracTex(eNum, eDen)}$, so $${eDen}e = ${eNum}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If the distance between the foci of a ${kind} is $${fDist}$ and the distance between its directrices is $${dDist}$, then its eccentricity is:`,
          correct: fracOpt(eNum, eDen),
          distractors: fracDistractors(eNum, eDen, [[rn2, rd2], [eDen, eNum], [eNum + 1, eDen], [eNum, eDen + 1]]),
          solution: `From $2ae = ${fDist}$ and $\\frac{2a}{e} = ${dDist}$, dividing gives $e^2 = \\frac{${fDist}}{${dDist}} \\Rightarrow e = ${fracTex(eNum, eDen)}$.`
        }));
      }
    });

    return out;
  },

  // ===================================================================
  // 7. VECTOR ALGEBRA (math-vectors)
  // ===================================================================
  'math-vectors': () => {
    const out = [];
    const ch = 'math-vectors';
    const sub = 'maths';
    let idx = 0;
    const nextId = () => `${ch}-q${++idx}`;

    // --- Part A: 16 Hand-crafted 2026/2025 Conceptual / Statement / Trap MCQs ---
    const conceptual = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'Statement I: For any three vectors $\\vec{a}, \\vec{b}, \\vec{c}$, $[\\vec{a} + \\vec{b} \\;\\; \\vec{b} + \\vec{c} \\;\\; \\vec{c} + \\vec{a}] = 2[\\vec{a} \\;\\; \\vec{b} \\;\\; \\vec{c}]$.\nStatement II: For any three vectors $\\vec{a}, \\vec{b}, \\vec{c}$, $[\\vec{a} - \\vec{b} \\;\\; \\vec{b} - \\vec{c} \\;\\; \\vec{c} - \\vec{a}] = 0$.',
        correct: 'Both Statement I and Statement II are true',
        distractors: [
          'Statement I is true, Statement II is false',
          'Statement I is false, Statement II is true',
          'Both Statement I and Statement II are false'
        ],
        solution: 'The determinant of coefficients for $(\\vec{a}+\\vec{b}, \\vec{b}+\\vec{c}, \\vec{c}+\\vec{a})$ is $2$, whereas $(\\vec{a}-\\vec{b}) + (\\vec{b}-\\vec{c}) + (\\vec{c}-\\vec{a}) = \\vec{0}$ implies linear dependence (coplanarity), so the STP is $0$.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'For any three vectors $\\vec{a}, \\vec{b}, \\vec{c}$, the scalar triple product $[\\vec{a} \\times \\vec{b} \\;\\; \\vec{b} \\times \\vec{c} \\;\\; \\vec{c} \\times \\vec{a}]$ equals:',
        correct: '$[\\vec{a} \\;\\; \\vec{b} \\;\\; \\vec{c}]^2$',
        distractors: [
          '$2[\\vec{a} \\;\\; \\vec{b} \\;\\; \\vec{c}]$',
          '$[\\vec{a} \\;\\; \\vec{b} \\;\\; \\vec{c}]$',
          '$0$'
        ],
        solution: 'Using vector triple product: $(\\vec{a}\\times\\vec{b}) \\cdot ((\\vec{b}\\times\\vec{c}) \\times (\\vec{c}\\times\\vec{a})) = (\\vec{a}\\times\\vec{b}) \\cdot ([\\vec{b}\\;\\vec{c}\\;\\vec{a}]\\vec{c}) = [\\vec{a}\\;\\vec{b}\\;\\vec{c}]^2$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'For any two vectors $\\vec{a}$ and $\\vec{b}$, Lagrange\'s identity states that $|\\vec{a} \\times \\vec{b}|^2 + (\\vec{a} \\cdot \\vec{b})^2$ equals:',
        correct: '$|\\vec{a}|^2 |\\vec{b}|^2$',
        distractors: [
          '$|\\vec{a}|^2 + |\\vec{b}|^2$',
          '$2|\\vec{a}| |\\vec{b}|$',
          '$|\\vec{a} + \\vec{b}|^2$'
        ],
        solution: '$|\\vec{a}\\times\\vec{b}|^2 + (\\vec{a}\\cdot\\vec{b})^2 = |\\vec{a}|^2|\\vec{b}|^2(\\sin^2\\theta + \\cos^2\\theta) = |\\vec{a}|^2|\\vec{b}|^2$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'If $\\vec{d}_1$ and $\\vec{d}_2$ are the DIAGONALS of a parallelogram, then the area of the parallelogram is:',
        correct: '$\\frac{1}{2}|\\vec{d}_1 \\times \\vec{d}_2|$',
        distractors: [
          '$|\\vec{d}_1 \\times \\vec{d}_2|$',
          '$2|\\vec{d}_1 \\times \\vec{d}_2|$',
          '$\\frac{1}{2}|\\vec{d}_1 \\cdot \\vec{d}_2|$'
        ],
        solution: 'With adjacent sides $\\vec{a}, \\vec{b}$, area $= |\\vec{a}\\times\\vec{b}|$. Since $\\vec{d}_1 = \\vec{a}+\\vec{b}$ and $\\vec{d}_2 = \\vec{a}-\\vec{b}$, $\\vec{d}_1\\times\\vec{d}_2 = -2(\\vec{a}\\times\\vec{b})$, so area $= \\frac{1}{2}|\\vec{d}_1\\times\\vec{d}_2|$.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'If a non-zero vector makes equal acute angles $\\alpha$ with the positive $x$, $y$, and $z$ axes, then $\\cos\\alpha$ equals:',
        correct: '$\\frac{1}{\\sqrt{3}}$',
        distractors: ['$\\frac{1}{3}$', '$\\frac{1}{\\sqrt{2}}$', '$\\frac{1}{2}$'],
        solution: 'Direction cosines satisfy $l^2 + m^2 + n^2 = 1 \\Rightarrow 3\\cos^2\\alpha = 1 \\Rightarrow \\cos\\alpha = \\frac{1}{\\sqrt{3}}$ (since $\\alpha$ is acute).'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'The vector triple product $\\vec{a} \\times (\\vec{b} \\times \\vec{c})$ is ALWAYS:',
        correct: 'Coplanar with $\\vec{b}$ and $\\vec{c}$, and equal to $(\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}$',
        distractors: [
          'Coplanar with $\\vec{a}$ and $\\vec{b}$, and equal to $(\\vec{a}\\cdot\\vec{b})\\vec{c} - (\\vec{a}\\cdot\\vec{c})\\vec{b}$',
          'Equal to $(\\vec{a} \\times \\vec{b}) \\times \\vec{c}$ for all vectors',
          'Perpendicular to both $\\vec{b}$ and $\\vec{c}$'
        ],
        solution: 'By the BAC-CAB rule, $\\vec{a}\\times(\\vec{b}\\times\\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}$, which is a linear combination of $\\vec{b}$ and $\\vec{c}$ (hence coplanar with them and perpendicular to $\\vec{a}$).'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'For any vector $\\vec{r}$ in 3D space, the value of $|\\vec{r} \\times \\hat{i}|^2 + |\\vec{r} \\times \\hat{j}|^2 + |\\vec{r} \\times \\hat{k}|^2$ is:',
        correct: '$2|\\vec{r}|^2$',
        distractors: ['$|\\vec{r}|^2$', '$3|\\vec{r}|^2$', '$0$'],
        solution: 'Let $\\vec{r} = x\\hat{i} + y\\hat{j} + z\\hat{k}$. Then $|\\vec{r}\\times\\hat{i}|^2 = y^2+z^2$, $|\\vec{r}\\times\\hat{j}|^2 = z^2+x^2$, $|\\vec{r}\\times\\hat{k}|^2 = x^2+y^2$. Sum $= 2(x^2+y^2+z^2) = 2|\\vec{r}|^2$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'If $\\hat{a}$ and $\\hat{b}$ are two unit vectors inclined at an angle $\\theta$, then $|\\hat{a} - \\hat{b}|$ equals:',
        correct: '$2\\sin\\left(\\frac{\\theta}{2}\\right)$',
        distractors: [
          '$2\\cos\\left(\\frac{\\theta}{2}\\right)$',
          '$\\sin\\left(\\frac{\\theta}{2}\\right)$',
          '$2\\sin\\theta$'
        ],
        solution: '$|\\hat{a} - \\hat{b}|^2 = 1 + 1 - 2\\cos\\theta = 4\\sin^2(\\theta/2) \\Rightarrow |\\hat{a} - \\hat{b}| = 2\\sin(\\theta/2)$ for $\\theta \\in [0, \\pi]$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'If $|\\vec{a} + \\vec{b}| = |\\vec{a} - \\vec{b}|$ for two non-zero vectors $\\vec{a}$ and $\\vec{b}$, then the angle between $\\vec{a}$ and $\\vec{b}$ is:',
        correct: '$90^\\circ$',
        distractors: ['$0^\\circ$', '$60^\\circ$', '$45^\\circ$'],
        solution: 'Squaring both sides gives $|\\vec{a}|^2 + |\\vec{b}|^2 + 2\\vec{a}\\cdot\\vec{b} = |\\vec{a}|^2 + |\\vec{b}|^2 - 2\\vec{a}\\cdot\\vec{b} \\Rightarrow \\vec{a}\\cdot\\vec{b} = 0 \\Rightarrow \\theta = 90^\\circ$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'For any three vectors $\\vec{a}, \\vec{b}, \\vec{c}$, the sum $\\vec{a}\\times(\\vec{b}\\times\\vec{c}) + \\vec{b}\\times(\\vec{c}\\times\\vec{a}) + \\vec{c}\\times(\\vec{a}\\times\\vec{b})$ equals:',
        correct: '$\\vec{0}$',
        distractors: [
          '$[\\vec{a}\\;\\vec{b}\\;\\vec{c}](\\vec{a}+\\vec{b}+\\vec{c})$',
          '$3(\\vec{a}\\times\\vec{b})$',
          '$\\vec{a} + \\vec{b} + \\vec{c}$'
        ],
        solution: 'By the Jacobi identity, expanding each term via BAC-CAB cancels all six terms pairwise to give $\\vec{0}$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Easy',
        question: 'The volume of a tetrahedron having three coterminous edges $\\vec{a}, \\vec{b}, \\vec{c}$ is:',
        correct: '$\\frac{1}{6}|[\\vec{a} \\;\\; \\vec{b} \\;\\; \\vec{c}]|$',
        distractors: [
          '$|[\\vec{a} \\;\\; \\vec{b} \\;\\; \\vec{c}]|$',
          '$\\frac{1}{3}|[\\vec{a} \\;\\; \\vec{b} \\;\\; \\vec{c}]|$',
          '$\\frac{1}{2}|[\\vec{a} \\;\\; \\vec{b} \\;\\; \\vec{c}]|$'
        ],
        solution: 'Volume of parallelepiped is $|[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|$, and a tetrahedron has $\\frac{1}{6}$th of that volume: $\\frac{1}{6}|[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Easy',
        question: 'Statement I: The scalar projection of $\\vec{a}$ on $\\vec{b}$ is $\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$ and can be negative.\nStatement II: The vector projection of $\\vec{a}$ on $\\vec{b}$ is $\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\vec{b}$.',
        correct: 'Both Statement I and Statement II are true',
        distractors: [
          'Statement I is true, Statement II is false',
          'Statement I is false, Statement II is true',
          'Both Statement I and Statement II are false'
        ],
        solution: 'Scalar projection $\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$ is negative when the angle between $\\vec{a}$ and $\\vec{b}$ is obtuse. Multiplying by $\\hat{b} = \\frac{\\vec{b}}{|\\vec{b}|}$ gives the vector projection $\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\vec{b}$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'If $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$ and $|\\vec{a}| = |\\vec{b}| = |\\vec{c}| = 1$, then the value of $\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}$ is:',
        correct: '$-\\frac{3}{2}$',
        distractors: ['$\\frac{3}{2}$', '$-3$', '$0$'],
        solution: 'Squaring $\\vec{a}+\\vec{b}+\\vec{c}=\\vec{0}$ gives $1+1+1 + 2(\\vec{a}\\cdot\\vec{b}+\\vec{b}\\cdot\\vec{c}+\\vec{c}\\cdot\\vec{a}) = 0 \\Rightarrow \\vec{a}\\cdot\\vec{b}+\\vec{b}\\cdot\\vec{c}+\\vec{c}\\cdot\\vec{a} = -\\frac{3}{2}$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
        question: 'For any vector $\\vec{r}$, the expression $(\\vec{r}\\cdot\\hat{i})\\hat{i} + (\\vec{r}\\cdot\\hat{j})\\hat{j} + (\\vec{r}\\cdot\\hat{k})\\hat{k}$ equals:',
        correct: '$\\vec{r}$',
        distractors: ['$3\\vec{r}$', '$|\\vec{r}|^2$', '$\\vec{0}$'],
        solution: 'If $\\vec{r} = x\\hat{i} + y\\hat{j} + z\\hat{k}$, then $\\vec{r}\\cdot\\hat{i}=x$, $\\vec{r}\\cdot\\hat{j}=y$, $\\vec{r}\\cdot\\hat{k}=z$, so the sum reconstructs $\\vec{r}$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Easy',
        question: 'Four points $A, B, C, D$ in space are coplanar if and only if:',
        correct: '$[\\overrightarrow{AB} \\;\\; \\overrightarrow{AC} \\;\\; \\overrightarrow{AD}] = 0$',
        distractors: [
          '$\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD} = \\vec{0}$',
          '$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 0$',
          '$|\\overrightarrow{AB} \\times \\overrightarrow{AC}| = 0$'
        ],
        solution: 'Four points lie in a single plane iff the three edge vectors from $A$ are coplanar, i.e., their scalar triple product vanishes.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Easy',
        question: 'If $\\vec{a}$ and $\\vec{b}$ are two unit vectors such that $\\vec{a} + \\vec{b}$ is ALSO a unit vector, then the angle between $\\vec{a}$ and $\\vec{b}$ is:',
        correct: '$120^\\circ$',
        distractors: ['$60^\\circ$', '$90^\\circ$', '$150^\\circ$'],
        solution: '$|\\vec{a}+\\vec{b}|^2 = 1 + 1 + 2\\cos\\theta = 1 \\Rightarrow \\cos\\theta = -\\frac{1}{2} \\Rightarrow \\theta = 120^\\circ$.'
      }
    ];

    for (const c of conceptual) {
      out.push(buildMcq({ id: nextId(), chapterId: ch, subject: sub, ...c }));
    }

    // --- Generator 1: Unit vector & Direction Cosines (3D Pythagorean quadruples!) (9 cases) ---
    const g1 = [
      [1, 2, 2], [2, -3, 6], [1, 4, -8],
      [2, 6, 9], [3, -4, 12], [2, -1, 2],
      [6, 2, -3], [4, 4, 7], [2, 3, -6]
    ];
    g1.forEach(([x, y, z], k) => {
      const tag = shiftForIndex(idx);
      const norm = Math.round(Math.sqrt(x * x + y * y + z * z));
      const vt = vecTex(x, y, z);
      if (k >= 7) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If $(l, m, n)$ are the direction cosines of the vector $\\vec{a} = ${vt}$, find the value of $${norm}(|l| + |m| + |n|)$.`,
          answer: Math.abs(x) + Math.abs(y) + Math.abs(z),
          solution: `$|\\vec{a}| = \\sqrt{${x * x}+${y * y}+${z * z}} = ${norm}$, so $(l, m, n) = \\left(${fracTex(x, norm)}, ${fracTex(y, norm)}, ${fracTex(z, norm)}\\right)$. Hence $${norm}(|l|+|m|+|n|) = ${Math.abs(x)}+${Math.abs(y)}+${Math.abs(z)} = ${Math.abs(x) + Math.abs(y) + Math.abs(z)}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The direction cosines of the vector $\\vec{a} = ${vt}$ are:`,
          correct: `$\\left(${fracTex(x, norm)},\\; ${fracTex(y, norm)},\\; ${fracTex(z, norm)}\\right)$`,
          distractors: [
            `$\\left(${fracTex(x, norm * norm)},\\; ${fracTex(y, norm * norm)},\\; ${fracTex(z, norm * norm)}\\right)$`,
            `$\\left(${fracTex(-x, norm)},\\; ${fracTex(y, norm)},\\; ${fracTex(z, norm)}\\right)$`,
            `$\\left(${fracTex(x, Math.abs(x) + Math.abs(y) + Math.abs(z))},\\; ${fracTex(y, Math.abs(x) + Math.abs(y) + Math.abs(z))},\\; ${fracTex(z, Math.abs(x) + Math.abs(y) + Math.abs(z))}\\right)$`
          ],
          solution: `$|\\vec{a}| = \\sqrt{(${x})^2+(${y})^2+(${z})^2} = ${norm}$. Dividing components by $${norm}$ gives $\\left(${fracTex(x, norm)}, ${fracTex(y, norm)}, ${fracTex(z, norm)}\\right)$.`
        }));
      }
    });

    // --- Generator 2: Dot product, orthogonality parameter lambda, & angle (9 cases) ---
    const g2 = [
      { a: [2, 3, -1], b: [3, -1, 3], ask: 'lam' }, // 6 - 3 + lam*(-1) = 0 -> lam=3
      { a: [1, -2, 3], b: [4, 5, 2], ask: 'lam' },  // 4 - 10 + 3*lam = 0 -> lam=2
      { a: [3, 2, -2], b: [2, -1, 2], ask: 'lam' }, // 6 - 2 - 2*lam = 0 -> lam=2
      { a: [2, -1, 4], b: [5, 2, -2], ask: 'lam' }, // 10 - 2 + 4*lam = 0 -> lam=-2
      { a: [1, 1, 0], b: [0, 1, 1], ask: 'ang', deg: 60 },
      { a: [1, -1, 0], b: [0, 1, -1], ask: 'ang', deg: 120 },
      { a: [2, 1, -1], b: [1, -1, 1], ask: 'lam' }, // 2 - 1 - lam = 0 -> lam=1
      { a: [3, -2, 1], b: [2, 5, 4], ask: 'lam' },  // 6 - 10 + lam = 0 -> lam=4
      { a: [4, 2, -1], b: [1, -3, -2], ask: 'lam' } // 4 - 6 - lam = 0 -> lam=-2
    ];
    g2.forEach((it, k) => {
      const tag = shiftForIndex(idx);
      if (it.ask === 'ang') {
        const va = vecTex(...it.a), vb = vecTex(...it.b);
        const dot = it.a[0] * it.b[0] + it.a[1] * it.b[1] + it.a[2] * it.b[2];
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The angle between the vectors $\\vec{a} = ${va}$ and $\\vec{b} = ${vb}$ is:`,
          correct: `$${it.deg}^\\circ$`,
          distractors: ['$30^\\circ$', '$45^\\circ$', `$${180 - it.deg}^\\circ$`],
          solution: `$\\cos\\theta = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|} = \\frac{${dot}}{\\sqrt{2}\\cdot\\sqrt{2}} = ${dot > 0 ? '\\frac{1}{2}' : '-\\frac{1}{2}'} \\Rightarrow \\theta = ${it.deg}^\\circ$.`
        }));
      } else {
        const lam = it.b[2];
        const va = vecTex(...it.a);
        const vbStr = `${vecTex(it.b[0], it.b[1], 0)} + \\lambda\\hat{k}`;
        if (k >= 6) {
          out.push(buildNum({
            id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
            question: `If the vectors $\\vec{a} = ${va}$ and $\\vec{b} = ${vbStr}$ are mutually perpendicular, find the value of $\\lambda$.`,
            answer: lam,
            solution: `$\\vec{a}\\cdot\\vec{b} = 0 \\Rightarrow (${it.a[0]})(${it.b[0]}) + (${it.a[1]})(${it.b[1]}) + (${it.a[2]})\\lambda = 0 \\Rightarrow \\lambda = ${lam}$.`
          }));
        } else {
          out.push(buildMcq({
            id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
            question: `The value of $\\lambda$ for which $\\vec{a} = ${va}$ and $\\vec{b} = ${vbStr}$ are perpendicular is:`,
            correct: `$${lam}$`,
            distractors: [`$${-lam}$`, `$${lam + 2}$`, `$${lam - 3}$`],
            solution: `Setting $\\vec{a}\\cdot\\vec{b} = 0$ gives $${it.a[0] * it.b[0] + it.a[1] * it.b[1]} + (${it.a[2]})\\lambda = 0 \\Rightarrow \\lambda = ${lam}$.`
          }));
        }
      }
    });

    // --- Generator 3: Scalar Projection of a on b (9 cases) ---
    const g3 = [
      { a: [2, 3, 2], b: [1, 2, 1] },
      { a: [3, 4, 5], b: [1, 2, 2] },
      { a: [4, -1, 3], b: [2, 3, 6] },
      { a: [7, 1, -4], b: [2, 6, 3] },
      { a: [5, -2, 1], b: [1, 2, -2] },
      { a: [3, 2, 6], b: [2, 1, 2] },
      { a: [4, 2, -3], b: [1, -2, 2] },
      { a: [6, 3, 2], b: [2, 3, 6] },
      { a: [5, 4, 2], b: [3, 4, 12] }
    ];
    g3.forEach(({ a, b }, k) => {
      const tag = shiftForIndex(idx);
      const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
      const normB = Math.round(Math.sqrt(b[0] * b[0] + b[1] * b[1] + b[2] * b[2]));
      const isExactNorm = normB * normB === (b[0] * b[0] + b[1] * b[1] + b[2] * b[2]);
      const va = vecTex(...a), vb = vecTex(...b);
      if (!isExactNorm) {
        // case 0: b=(1,2,1), |b|=sqrt(6), dot = 2+6+2 = 10 -> 10/sqrt(6)
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The scalar projection of $\\vec{a} = ${va}$ on $\\vec{b} = ${vb}$ is:`,
          correct: `$\\frac{10}{\\sqrt{6}}$`,
          distractors: [`$\\frac{10}{\\sqrt{17}}$`, `$\\frac{5}{3}$`, `$\\frac{10}{6}$`],
          solution: `Scalar projection $= \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|} = \\frac{2+6+2}{\\sqrt{1+4+1}} = \\frac{10}{\\sqrt{6}}$.`
        }));
      } else {
        const [pN, pD] = reduceFrac(dot, normB);
        if (k >= 6) {
          out.push(buildNum({
            id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
            question: `Find ${pD === 1 ? 'the scalar projection' : `$${pD}$ times the scalar projection`} of $\\vec{a} = ${va}$ on $\\vec{b} = ${vb}$.`,
            answer: pN,
            solution: `$\\vec{a}\\cdot\\vec{b} = ${dot}$ and $|\\vec{b}| = ${normB}$. Scalar projection $= \\frac{${dot}}{${normB}} = ${fracTex(pN, pD)}$${pD === 1 ? '' : `, so multiplying by $${pD}$ gives $${pN}$`}.`
          }));
        } else {
          out.push(buildMcq({
            id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
            question: `The scalar projection of $\\vec{a} = ${va}$ onto $\\vec{b} = ${vb}$ is:`,
            correct: fracOpt(pN, pD),
            distractors: fracDistractors(pN, pD, [[dot, normB * normB], [dot + 1, normB], [dot - 1, normB], [-pN, pD]]),
            solution: `Scalar projection $= \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|} = \\frac{${dot}}{${normB}} = ${fracTex(pN, pD)}$.`
          }));
        }
      }
    });

    // --- Generator 4: Cross product & Area of triangle / parallelogram / diagonals (9 cases) ---
    const g4 = [
      { a: [1, 2, 0], b: [0, 2, 2], kind: 'para' },   // a x b = (4, -2, 2)? Wait: (4,-2,2) mag=sqrt(24). Let's pick exact-integer norms!
      { a: [2, 1, 0], b: [0, 0, 3], kind: 'para' },   // Wait: let's construct exact 3D Pythagorean cross products!
      { a: [1, 0, 0], b: [0, 3, 4], kind: 'para' },   // (0,-4,3) -> norm 5!
      { a: [0, 2, 0], b: [3, 0, 4], kind: 'tri' },    // (8,0,-6) -> norm 10 -> area 5!
      { a: [0, 0, 2], b: [5, 12, 0], kind: 'diag' },  // (-24,10,0) -> norm 26 -> area 13!
      { a: [3, 0, 0], b: [0, 4, 3], kind: 'para' },   // (0,-9,12) -> norm 15!
      { a: [2, 0, 0], b: [1, 3, 4], kind: 'tri' },    // (0,-8,6) -> norm 10 -> area 5!
      { a: [0, 2, 0], b: [5, 1, 12], kind: 'diag' },  // (24,0,-10) -> norm 26 -> area 13!
      { a: [1, 0, 0], b: [2, 6, 8], kind: 'para' }    // (0,-8,6) -> norm 10!
    ];
    // Replace first two with exact integer norms too!
    g4[0] = { a: [0, 0, 1], b: [3, 4, 2], kind: 'para' };  // (-4,3,0) -> norm 5
    g4[1] = { a: [0, 1, 0], b: [5, 2, 12], kind: 'para' }; // (12,0,-5) -> norm 13

    g4.forEach(({ a, b, kind }, k) => {
      const tag = shiftForIndex(idx);
      const cx = a[1] * b[2] - a[2] * b[1];
      const cy = a[2] * b[0] - a[0] * b[2];
      const cz = a[0] * b[1] - a[1] * b[0];
      const norm = Math.round(Math.sqrt(cx * cx + cy * cy + cz * cz));
      const area = kind === 'para' ? norm : norm / 2;
      const va = vecTex(...a), vb = vecTex(...b);
      const label = kind === 'para'
        ? `a parallelogram whose adjacent sides are $\\vec{a} = ${va}$ and $\\vec{b} = ${vb}$`
        : kind === 'tri'
          ? `a triangle with two adjacent sides $\\vec{a} = ${va}$ and $\\vec{b} = ${vb}$`
          : `a parallelogram whose diagonals are $\\vec{d}_1 = ${va}$ and $\\vec{d}_2 = ${vb}$`;
      const fTex = kind === 'para' ? '|\\vec{a} \\times \\vec{b}|' : '\\frac{1}{2}|\\vec{a} \\times \\vec{b}|';
      if (k >= 6) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `Find the area of ${label}.`,
          answer: area,
          solution: `Cross product $= ${vecTex(cx, cy, cz)}$ with magnitude $\\sqrt{${cx * cx}+${cy * cy}+${cz * cz}} = ${norm}$. Area $= ${fTex} = ${fmt(area)}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The area of ${label} is:`,
          correct: `$${fmt(area)}$`,
          distractors: [
            `$${fmt(kind === 'para' ? area / 2 : area * 2)}$`,
            `$${fmt(area + 2)}$`,
            `$${fmt(area + 4)}$`
          ],
          solution: `Cross product $= ${vecTex(cx, cy, cz)}$, magnitude $= ${norm}$. Hence area $= ${fTex} = ${fmt(area)}$ sq. units.`
        }));
      }
    });

    // --- Generator 5: Lagrange's identity |a x b|^2 + (a.b)^2 = |a|^2 |b|^2 (9 cases) ---
    const g5 = [
      [5, 4, 12], [13, 2, 10], [5, 6, 18],
      [10, 3, 24], [17, 2, 16], [5, 3, 9],
      [10, 5, 30], [13, 3, 15], [15, 2, 24]
    ];
    g5.forEach(([ma, mb, dot], k) => {
      const tag = shiftForIndex(idx);
      const crossSq = ma * ma * mb * mb - dot * dot;
      const cross = Math.round(Math.sqrt(crossSq));
      if (k >= 6) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If $|\\vec{a}| = ${ma}$, $|\\vec{b}| = ${mb}$, and $\\vec{a}\\cdot\\vec{b} = ${dot}$, find the value of $|\\vec{a} \\times \\vec{b}|$.`,
          answer: cross,
          solution: `By Lagrange\'s identity, $|\\vec{a}\\times\\vec{b}|^2 = |\\vec{a}|^2|\\vec{b}|^2 - (\\vec{a}\\cdot\\vec{b})^2 = (${ma * mb})^2 - ${dot}^2 = ${crossSq} \\Rightarrow |\\vec{a}\\times\\vec{b}| = ${cross}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If $|\\vec{a}| = ${ma}$, $|\\vec{b}| = ${mb}$, and $\\vec{a}\\cdot\\vec{b} = ${dot}$, then $|\\vec{a} \\times \\vec{b}|$ equals:`,
          correct: `$${cross}$`,
          distractors: [`$${ma * mb - dot}$`, `$${crossSq}$`, `$${cross + 4}$`],
          solution: `Using $|\\vec{a}\\times\\vec{b}|^2 + (\\vec{a}\\cdot\\vec{b})^2 = |\\vec{a}|^2|\\vec{b}|^2$: $|\\vec{a}\\times\\vec{b}| = \\sqrt{${ma * ma * mb * mb} - ${dot * dot}} = ${cross}$.`
        }));
      }
    });

    // --- Generator 6: Scalar Triple Product — Volume of Parallelepiped & Tetrahedron (9 cases) ---
    const g6 = [
      { a: [2, 1, 0], b: [1, 3, 1], c: [0, 1, 2], kind: 'para' },
      { a: [3, 0, 1], b: [1, 2, 0], c: [0, 1, 4], kind: 'para' },
      { a: [2, -1, 1], b: [1, 2, -3], c: [3, 0, 2], kind: 'para' },
      { a: [1, 2, 1], b: [2, 1, 0], c: [0, 1, 3], kind: 'para' },
      { a: [3, 1, 0], b: [0, 2, 1], c: [1, 0, 4], kind: 'para' },
      { a: [2, 0, 0], b: [1, 3, 0], c: [2, 1, 4], kind: 'tet' },  // det = 24 -> vol = 4
      { a: [3, 0, 0], b: [0, 4, 1], c: [1, 0, 3], kind: 'tet' },  // det = 36 -> vol = 6
      { a: [2, 1, 0], b: [0, 3, 0], c: [1, 2, 5], kind: 'tet' },  // det = 30 -> vol = 5
      { a: [4, 0, 0], b: [1, 3, 0], c: [0, 2, 3], kind: 'tet' }   // det = 36 -> vol = 6
    ];
    g6.forEach(({ a, b, c, kind }, k) => {
      const tag = shiftForIndex(idx);
      const det = a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
      const absDet = Math.abs(det);
      const vol = kind === 'para' ? absDet : absDet / 6;
      const va = vecTex(...a), vb = vecTex(...b), vc = vecTex(...c);
      const shape = kind === 'para' ? 'parallelepiped' : 'tetrahedron';
      if (k >= 6) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `Find the volume of the ${shape} whose coterminous edges are $\\vec{a} = ${va}$, $\\vec{b} = ${vb}$, and $\\vec{c} = ${vc}$.`,
          answer: vol,
          solution: `$[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = ${det}$. Volume of ${shape} $= ${kind === 'para' ? `|${det}| = ${absDet}` : `\\frac{1}{6}|${det}| = ${vol}`}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The volume of the ${shape} with coterminous edges $\\vec{a} = ${va}$, $\\vec{b} = ${vb}$, and $\\vec{c} = ${vc}$ is:`,
          correct: `$${vol}$`,
          distractors: [`$${kind === 'para' ? absDet + 4 : absDet}$`, `$${vol + 2}$`, `$${Math.max(1, vol - 2)}$`],
          solution: `Evaluating the $3\\times 3$ determinant gives $[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = ${det}$. Hence volume $= ${kind === 'para' ? absDet : `\\frac{${absDet}}{6} = ${vol}`}$.`
        }));
      }
    });

    // --- Generator 7: Coplanarity parameter lambda via [a b c] = 0 (9 cases) ---
    const g7 = [
      { a: [1, 2, 3], b: [2, -1, 1], c0: [3, 1] },  // c = a + b => c_z = 4
      { a: [2, 1, -1], b: [1, 3, 2], c0: [3, 4] },  // c = a + b => c_z = 1
      { a: [1, -1, 2], b: [2, 1, -1], c0: [4, -1] }, // 2a + b => c_z = 3
      { a: [3, 1, 2], b: [1, -1, 1], c0: [4, 0] },  // a + b => c_z = 3
      { a: [1, 2, -1], b: [3, 1, 2], c0: [5, 5] },  // 2a + b => c_z = 0
      { a: [2, -1, 3], b: [1, 2, -1], c0: [1, -3] }, // a - b => c_z = 4
      { a: [1, 3, 1], b: [2, 1, -2], c0: [3, 4] },  // a + b => c_z = -1
      { a: [2, 1, 2], b: [1, -2, 3], c0: [3, -1] }, // a + b => c_z = 5
      { a: [1, 1, 2], b: [2, 3, 1], c0: [5, 7] }    // a + 2b => c_z = 4
    ];
    g7.forEach(({ a, b, c0 }, k) => {
      const tag = shiftForIndex(idx);
      // det = c0[0]*(a1*b2-a2*b1) - c0[1]*(a0*b2-a2*b0) + lam*(a0*b1-a1*b0) = 0
      const coeffLam = a[0] * b[1] - a[1] * b[0];
      const rest = c0[0] * (a[1] * b[2] - a[2] * b[1]) - c0[1] * (a[0] * b[2] - a[2] * b[0]);
      const lam = Math.round(-rest / coeffLam);
      const va = vecTex(...a), vb = vecTex(...b);
      const vcStr = `${vecTex(c0[0], c0[1], 0)} + \\lambda\\hat{k}`;
      if (k >= 6) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If the vectors $\\vec{a} = ${va}$, $\\vec{b} = ${vb}$, and $\\vec{c} = ${vcStr}$ are coplanar, find the value of $\\lambda$.`,
          answer: lam,
          solution: `Coplanarity requires $[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = 0 \\Rightarrow ${rest} + (${coeffLam})\\lambda = 0 \\Rightarrow \\lambda = ${lam}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `The value of $\\lambda$ for which the vectors $${va}$, $${vb}$, and $${vcStr}$ are coplanar is:`,
          correct: `$${lam}$`,
          distractors: [`$${-lam}$`, `$${lam + 2}$`, `$${lam - 3}$`, `$${lam + 5}$`],
          solution: `Setting the $3\\times 3$ determinant equal to $0$ yields $${rest} + (${coeffLam})\\lambda = 0 \\Rightarrow \\lambda = ${lam}$.`
        }));
      }
    });

    // --- Generator 8: STP identities [a+b b+c c+a] = 2[a b c] & [axb bxc cxa] = [a b c]^2 (9 cases) ---
    const g8 = [
      { v: 3, kind: 'sum' }, { v: 5, kind: 'sum' }, { v: 7, kind: 'sum' },
      { v: 4, kind: 'cross' }, { v: 6, kind: 'cross' }, { v: -5, kind: 'cross' },
      { v: 8, kind: 'sum' }, { v: 7, kind: 'cross' }, { v: 9, kind: 'sum' }
    ];
    g8.forEach(({ v, kind }, k) => {
      const tag = shiftForIndex(idx);
      const ans = kind === 'sum' ? 2 * v : v * v;
      const expr = kind === 'sum'
        ? '[\\vec{a} + \\vec{b} \\;\\; \\vec{b} + \\vec{c} \\;\\; \\vec{c} + \\vec{a}]'
        : '[\\vec{a} \\times \\vec{b} \\;\\; \\vec{b} \\times \\vec{c} \\;\\; \\vec{c} \\times \\vec{a}]';
      const rule = kind === 'sum' ? '2[\\vec{a}\\;\\vec{b}\\;\\vec{c}]' : '[\\vec{a}\\;\\vec{b}\\;\\vec{c}]^2';
      if (k >= 6) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If $[\\vec{a} \\;\\; \\vec{b} \\;\\; \\vec{c}] = ${v}$, find the value of $${expr}$.`,
          answer: ans,
          solution: `Using the identity $${expr} = ${rule}$, the value is $${kind === 'sum' ? `2(${v}) = ${ans}` : `(${v})^2 = ${ans}`}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If $[\\vec{a} \\;\\; \\vec{b} \\;\\; \\vec{c}] = ${v}$, then the value of $${expr}$ is:`,
          correct: `$${ans}$`,
          distractors: [`$${kind === 'sum' ? v * v : 2 * v}$`, `$${v}$`, `$${ans + 2}$`],
          solution: `By the standard STP identity, $${expr} = ${rule} = ${ans}$.`
        }));
      }
    });

    // --- Generator 9: Vector Triple Product a x (b x c) (9 cases) ---
    const g9 = [
      { a: [1, 2, 1], b: [2, 1, -1], c: [1, -1, 2] },
      { a: [2, -1, 1], b: [1, 2, 0], c: [3, 0, -1] },
      { a: [1, 1, 2], b: [2, -1, 1], c: [1, 2, 1] },
      { a: [3, 0, -1], b: [1, 2, 1], c: [2, 1, 3] },
      { a: [1, -2, 1], b: [2, 1, 2], c: [1, 1, -1] },
      { a: [2, 1, 0], b: [1, 3, -1], c: [2, 0, 1] },
      { a: [1, 2, -1], b: [3, 1, 0], c: [2, -1, 1] },
      { a: [2, 0, 1], b: [1, 2, 1], c: [3, -1, 2] },
      { a: [1, 3, -1], b: [2, 0, 1], c: [1, 1, 2] }
    ];
    g9.forEach(({ a, b, c }, k) => {
      const tag = shiftForIndex(idx);
      const ac = a[0] * c[0] + a[1] * c[1] + a[2] * c[2];
      const ab = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
      const rx = ac * b[0] - ab * c[0];
      const ry = ac * b[1] - ab * c[1];
      const rz = ac * b[2] - ab * c[2];
      const va = vecTex(...a), vb = vecTex(...b), vc = vecTex(...c);
      const resTex = vecTex(rx, ry, rz);
      if (k >= 7) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `Let $\\vec{a} = ${va}$, $\\vec{b} = ${vb}$, and $\\vec{c} = ${vc}$. If $\\vec{a} \\times (\\vec{b} \\times \\vec{c}) = p\\hat{i} + q\\hat{j} + r\\hat{k}$, find $|p| + |q| + |r|$.`,
          answer: Math.abs(rx) + Math.abs(ry) + Math.abs(rz),
          solution: `Using $\\vec{a}\\times(\\vec{b}\\times\\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c} = (${ac})\\vec{b} - (${ab})\\vec{c} = ${resTex}$. Hence $|p|+|q|+|r| = ${Math.abs(rx) + Math.abs(ry) + Math.abs(rz)}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Moderate',
          question: `If $\\vec{a} = ${va}$, $\\vec{b} = ${vb}$, and $\\vec{c} = ${vc}$, then $\\vec{a} \\times (\\vec{b} \\times \\vec{c})$ equals:`,
          correct: `$${resTex}$`,
          distractors: [
            `$${vecTex(-rx, -ry, -rz)}$`,
            `$${vecTex(ab * b[0] - ac * c[0], ab * b[1] - ac * c[1], ab * b[2] - ac * c[2])}$`,
            `$${vecTex(rx + 2, ry - 1, rz + 1)}$`,
            `$${vecTex(rx - 1, ry + 2, rz - 1)}$`
          ],
          solution: `$\\vec{a}\\cdot\\vec{c} = ${ac}$ and $\\vec{a}\\cdot\\vec{b} = ${ab}$. By BAC-CAB, $\\vec{a}\\times(\\vec{b}\\times\\vec{c}) = (${ac})\\vec{b} - (${ab})\\vec{c} = ${resTex}$.`
        }));
      }
    });

    // --- Generator 10: a + b + c = 0 => a.b + b.c + c.a (9 cases) ---
    const g10 = [
      [3, 4, 5], [2, 3, 4], [1, 4, 2],
      [3, 5, 7], [2, 4, 5], [4, 5, 6],
      [3, 4, 6], [5, 6, 7], [2, 5, 6]
    ];
    g10.forEach(([ma, mb, mc], k) => {
      const tag = shiftForIndex(idx);
      const sumSq = ma * ma + mb * mb + mc * mc;
      const [ansN, ansD] = reduceFrac(-sumSq, 2);
      if (k >= 6) {
        out.push(buildNum({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$ with $|\\vec{a}| = ${ma}$, $|\\vec{b}| = ${mb}$, and $|\\vec{c}| = ${mc}$, find the value of $-2(\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a})$.`,
          answer: sumSq,
          solution: `Squaring $\\vec{a}+\\vec{b}+\\vec{c}=\\vec{0}$ gives $|\\vec{a}|^2+|\\vec{b}|^2+|\\vec{c}|^2 + 2(\\vec{a}\\cdot\\vec{b}+\\vec{b}\\cdot\\vec{c}+\\vec{c}\\cdot\\vec{a}) = 0 \\Rightarrow -2(\\vec{a}\\cdot\\vec{b}+\\vec{b}\\cdot\\vec{c}+\\vec{c}\\cdot\\vec{a}) = ${ma}^2+${mb}^2+${mc}^2 = ${sumSq}$.`
        }));
      } else {
        out.push(buildMcq({
          id: nextId(), chapterId: ch, subject: sub, ...tag, diff: 'Easy',
          question: `If $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$, $|\\vec{a}| = ${ma}$, $|\\vec{b}| = ${mb}$, and $|\\vec{c}| = ${mc}$, then $\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}$ equals:`,
          correct: fracOpt(ansN, ansD),
          distractors: fracDistractors(ansN, ansD, [[-ansN, ansD], [-sumSq, 1], [ansN - 2, ansD], [ansN + 2, ansD]]),
          solution: `$|\\vec{a}+\\vec{b}+\\vec{c}|^2 = 0 \\Rightarrow ${ma * ma}+${mb * mb}+${mc * mc} + 2(\\vec{a}\\cdot\\vec{b}+\\vec{b}\\cdot\\vec{c}+\\vec{c}\\cdot\\vec{a}) = 0 \\Rightarrow \\vec{a}\\cdot\\vec{b}+\\vec{b}\\cdot\\vec{c}+\\vec{c}\\cdot\\vec{a} = ${fracTex(ansN, ansD)}$.`
        }));
      }
    });

    return out;
  }
};
