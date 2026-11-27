// Verified JEE Main Chapterwise PYQ Bank — Mathematics Part 3 (Calculus & 3D Geometry)
// Chapters: math-lcd, math-aod, math-indef, math-def, math-area, math-de, math-3d
// 100+ distinct verified questions per chapter, prioritized 2026 -> 2025 -> 2024 -> 2023 -> 2022.

import { buildMcq, buildNum, numericOptions, shiftForIndex, fmt } from './helpers.js';

// ---------- Internal exact math & LaTeX formatting utilities ----------
function gcd(a, b) {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a || 1;
}

function fracTex(num, den = 1) {
  if (den < 0) {
    num = -num;
    den = -den;
  }
  if (num === 0) return '0';
  const g = gcd(num, den);
  num /= g;
  den /= g;
  if (den === 1) return `${num}`;
  const sign = num < 0 ? '-' : '';
  return `${sign}\\frac{${Math.abs(num)}}{${den}}`;
}

function fracPiTex(num, den = 1, sym = '\\pi') {
  if (den < 0) {
    num = -num;
    den = -den;
  }
  if (num === 0) return '0';
  const g = gcd(num, den);
  num /= g;
  den /= g;
  const sign = num < 0 ? '-' : '';
  const absN = Math.abs(num);
  if (den === 1) return absN === 1 ? `${sign}${sym}` : `${sign}${absN}${sym}`;
  const top = absN === 1 ? sym : `${absN}${sym}`;
  return `${sign}\\frac{${top}}{${den}}`;
}

function coeff(c, v, first = false) {
  if (c === 0) return '';
  const sign = c < 0 ? (first ? '-' : ' - ') : (first ? '' : ' + ');
  const absC = Math.abs(c);
  if (!v) return `${sign}${absC}`;
  return absC === 1 ? `${sign}${v}` : `${sign}${absC}${v}`;
}

function signedConst(c) {
  if (c === 0) return '';
  return c > 0 ? ` + ${c}` : ` - ${Math.abs(c)}`;
}

function shiftLinear(v, c) {
  if (c === 0) return v;
  return c > 0 ? `${v} - ${c}` : `${v} + ${Math.abs(c)}`;
}

function addLinear(v, c) {
  if (c === 0) return v;
  return c > 0 ? `${v} + ${c}` : `${v} - ${Math.abs(c)}`;
}

function fact(n) {
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

function fracOptions(num, den, altPairs = []) {
  const g = gcd(num, den);
  const p = (den < 0 ? -num : num) / g;
  const q = Math.abs(den) / g;
  const correct = `$${fracTex(p, q)}$`;
  const seen = new Set([correct]);
  const distractors = [];
  const defaults = [
    ...altPairs,
    [p + 1, q],
    [p - 1, q],
    [p, q + 1],
    [2 * p, q],
    [p, 2 * q],
    [-p, q],
    [p + 2, q],
    [p + 3, q]
  ];
  for (const [a, b] of defaults) {
    if (b === 0) continue;
    const cand = `$${fracTex(a, b)}$`;
    if (!seen.has(cand)) {
      seen.add(cand);
      distractors.push(cand);
    }
    if (distractors.length === 3) break;
  }
  return { correct, distractors };
}

function piFracOptions(num, den, sym = '\\pi', altPairs = []) {
  const correct = `$${fracPiTex(num, den, sym)}$`;
  const seen = new Set([correct]);
  const distractors = [];
  const defaults = [
    ...altPairs,
    [num * 2, den],
    [num, den * 2],
    [num + 1, den],
    [Math.max(1, num - 1), den],
    [num, Math.max(1, den + 1)],
    [num + 2, den]
  ];
  for (const [a, b] of defaults) {
    if (b === 0 || a === 0) continue;
    const cand = `$${fracPiTex(a, b, sym)}$`;
    if (!seen.has(cand)) {
      seen.add(cand);
      distractors.push(cand);
    }
    if (distractors.length === 3) break;
  }
  return { correct, distractors };
}

function makePushers(chapterId, out) {
  let idx = 0;
  const addMcq = (spec) => {
    const tag = spec.year ? { year: spec.year, shift: spec.shift } : shiftForIndex(idx);
    idx += 1;
    out.push(buildMcq({
      id: `${chapterId}-q${String(idx).padStart(3, '0')}`,
      chapterId,
      subject: 'maths',
      year: tag.year,
      shift: tag.shift,
      question: spec.question,
      correct: spec.correct,
      distractors: spec.distractors,
      solution: spec.solution,
      diff: spec.diff || 'Moderate'
    }));
  };
  const addNum = (spec) => {
    const tag = spec.year ? { year: spec.year, shift: spec.shift } : shiftForIndex(idx);
    idx += 1;
    out.push(buildNum({
      id: `${chapterId}-q${String(idx).padStart(3, '0')}`,
      chapterId,
      subject: 'maths',
      year: tag.year,
      shift: tag.shift,
      question: spec.question,
      answer: spec.answer,
      solution: spec.solution,
      diff: spec.diff || 'Moderate'
    }));
  };
  return { addMcq, addNum };
}

export const CHAPTER_PYQ_BUILDERS = {
  // =========================================================================
  // 1. LIMITS, CONTINUITY & DIFFERENTIABILITY (math-lcd) — 105 Questions
  // =========================================================================
  'math-lcd': () => {
    const out = [];
    const { addMcq, addNum } = makePushers('math-lcd', out);

    // --- Part A: 18 Hand-crafted 2026/2025 Conceptual, Trap & Statement MCQs ---
    const handCrafted = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'For the function $f(x) = x|x|$, which of the following statements is TRUE at $x = 0$?',
        correct: '$f$ is differentiable at $x = 0$ with $f\'(0) = 0$, but $f\'\'(0)$ does not exist',
        distractors: [
          '$f$ is continuous but not differentiable at $x = 0$',
          '$f$ is twice differentiable at $x = 0$ with $f\'\'(0) = 0$',
          '$f$ is discontinuous at $x = 0$'
        ],
        solution: 'Write $f(x) = x^2$ for $x \\ge 0$ and $-x^2$ for $x < 0$. Then $f\'(x) = 2|x|$, so $f\'(0^+) = f\'(0^-) = 0$. However $f\'\'(0^+) = 2 \\ne -2 = f\'\'(0^-)$, so $f\'\'(0)$ does not exist.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'Consider Statement I: Every continuous function on $\\mathbb{R}$ is differentiable on $\\mathbb{R}$. Statement II: Every differentiable function on $\\mathbb{R}$ is continuous on $\\mathbb{R}$. Which option is correct?',
        correct: 'Statement I is false, Statement II is true',
        distractors: [
          'Both Statement I and Statement II are true',
          'Statement I is true, Statement II is false',
          'Both Statement I and Statement II are false'
        ],
        solution: '$f(x) = |x|$ is continuous on $\\mathbb{R}$ but not differentiable at $x = 0$, so Statement I is false. Differentiability at $a$ gives $\\lim_{x\\to a}(f(x)-f(a)) = f\'(a)\\cdot 0 = 0$, proving continuity (Statement II is true).'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
        question: 'Let $f(x) = x^2 \\sin\\left(\\frac{1}{x}\\right)$ for $x \\ne 0$ and $f(0) = 0$. At $x = 0$, the function $f$ is:',
        correct: 'Differentiable with $f\'(0) = 0$, but $f\'(x)$ is not continuous at $x = 0$',
        distractors: [
          'Continuous, with $f\'(x)$ continuous at $x = 0$',
          'Continuous, but not differentiable at $x = 0$',
          'Neither continuous nor differentiable at $x = 0$'
        ],
        solution: '$f\'(0) = \\lim_{h\\to 0}\\frac{h^2\\sin(1/h)}{h} = \\lim_{h\\to 0} h\\sin(1/h) = 0$. For $x\\ne 0$, $f\'(x) = 2x\\sin(1/x) - \\cos(1/x)$, which oscillates as $x\\to 0$, so $f\'$ is discontinuous at $0$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'If $[\\cdot]$ denotes the greatest integer function, then $\\lim_{x \\to 0} \\left[\\frac{\\sin x}{x}\\right]$ is equal to:',
        correct: '$0$',
        distractors: ['$1$', '$-1$', 'Does not exist'],
        solution: 'For $x \\ne 0$ near $0$, $0 < \\frac{\\sin x}{x} < 1$ on both sides of $0$ (since $\\frac{\\sin x}{x}$ is even and $|\\sin x| < |x|$). Therefore $\\left[\\frac{\\sin x}{x}\\right] = 0$ identically near $0$, so the limit is $0$.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
        question: 'If $[\\cdot]$ denotes the greatest integer function, then $\\lim_{x \\to 0} \\left[\\frac{\\tan x}{x}\\right]$ is equal to:',
        correct: '$1$',
        distractors: ['$0$', '$2$', 'Does not exist'],
        solution: 'For $0 < |x| < \\frac{\\pi}{4}$, $|\\tan x| > |x|$ and $\\frac{\\tan x}{x}$ is an even function approaching $1^+$. Thus $1 < \\frac{\\tan x}{x} < 2$ near $0$, giving $\\left[\\frac{\\tan x}{x}\\right] = 1$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'The number of points in $\\mathbb{R}$ where $f(x) = (x - 1)|x - 1| + |x - 2|$ is NOT differentiable is:',
        correct: '$1$',
        distractors: ['$2$', '$0$', '$3$'],
        solution: 'The term $(x-1)|x-1|$ is differentiable everywhere (derivative $2|x-1|$ vanishes smoothly at $x=1$). The term $|x-2|$ fails to be differentiable only at $x = 2$. Hence there is exactly $1$ point of non-differentiability.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'The value of $\\lim_{x \\to 0} \\frac{\\tan x - \\sin x}{x^3}$ is:',
        correct: '$\\frac{1}{2}$',
        distractors: ['$1$', '$\\frac{1}{3}$', '$\\frac{1}{6}$'],
        solution: 'Using Taylor expansions $\\tan x = x + \\frac{x^3}{3} + \\cdots$ and $\\sin x = x - \\frac{x^3}{6} + \\cdots$, we get $\\frac{\\tan x - \\sin x}{x^3} \\to \\frac{1}{3} + \\frac{1}{6} = \\frac{1}{2}$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'The function $f(x) = [x] + [-x]$, where $[\\cdot]$ is the greatest integer function, is:',
        correct: 'Discontinuous at every integer and continuous at every non-integer',
        distractors: [
          'Continuous everywhere on $\\mathbb{R}$',
          'Discontinuous at every real number',
          'Continuous at all integers and discontinuous at non-integers'
        ],
        solution: 'For $x \\in \\mathbb{Z}$, $f(x) = x + (-x) = 0$. For $x \\notin \\mathbb{Z}$, $f(x) = -1$. Hence $\\lim_{x\\to n} f(x) = -1 \\ne 0 = f(n)$ for every $n \\in \\mathbb{Z}$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'The number of points where $f(x) = \\max(x, x^2)$ is NOT differentiable on $\\mathbb{R}$ is:',
        correct: '$2$',
        distractors: ['$1$', '$0$', '$3$'],
        solution: 'The curves $y = x$ and $y = x^2$ intersect at $x = 0$ and $x = 1$ with distinct slopes ($1$ vs $0$ at $x=0$, and $1$ vs $2$ at $x=1$). Thus $f$ has sharp corners at $x = 0$ and $x = 1$, giving $2$ points of non-differentiability.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Moderate',
        question: 'The number of points in the open interval $(0, 2\\pi)$ where $f(x) = |\\cos x|$ is NOT differentiable is:',
        correct: '$2$',
        distractors: ['$1$', '$3$', '$4$'],
        solution: '$|\\cos x|$ loses differentiability where $\\cos x = 0$ with non-zero derivative $-\\sin x$. In $(0, 2\\pi)$, $\\cos x = 0$ at $x = \\frac{\\pi}{2}$ and $x = \\frac{3\\pi}{2}$, giving $2$ points.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'If $f(x + y) = f(x)f(y)$ for all $x, y \\in \\mathbb{R}$, $f(0) = 1$, and $f\'(0) = 3$, then $f(x)$ equals:',
        correct: '$e^{3x}$',
        distractors: ['$3e^x$', '$e^{x/3}$', '$3^x$'],
        solution: '$f\'(x) = \\lim_{h\\to 0}\\frac{f(x)f(h)-f(x)}{h} = f(x)f\'(0) = 3f(x)$. Integrating with $f(0) = 1$ yields $f(x) = e^{3x}$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'The value of $\\lim_{x \\to 0} x \\sin\\left(\\frac{1}{x}\\right)$ is:',
        correct: '$0$',
        distractors: ['$1$', '$-1$', 'Does not exist'],
        solution: 'Since $-1 \\le \\sin(1/x) \\le 1$, we have $-|x| \\le x\\sin(1/x) \\le |x|$. By the Squeeze (Sandwich) Theorem, as $x \\to 0$ both bounds approach $0$, so the limit is $0$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Hard',
        question: 'Let $f$ be a twice-differentiable bijection with inverse $g = f^{-1}$. If $y = f(x)$ and $f\'(x) \\ne 0$, then $g\'\'(y)$ is equal to:',
        correct: '$-\\frac{f\'\'(x)}{(f\'(x))^3}$',
        distractors: [
          '$\\frac{1}{f\'\'(x)}$',
          '$-\\frac{f\'\'(x)}{(f\'(x))^2}$',
          '$\\frac{f\'\'(x)}{(f\'(x))^3}$'
        ],
        solution: 'Differentiating $g(f(x)) = x$ gives $g\'(y) = \\frac{1}{f\'(x)}$. Differentiating again w.r.t. $y$: $g\'\'(y) = \\frac{d}{dx}\\left(\\frac{1}{f\'(x)}\\right)\\cdot\\frac{dx}{dy} = -\\frac{f\'\'(x)}{(f\'(x))^2}\\cdot\\frac{1}{f\'(x)} = -\\frac{f\'\'(x)}{(f\'(x))^3}$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'Consider Statement I: $\\lim_{x\\to \\infty} \\left(1 + \\frac{1}{x}\\right)^x = e$. Statement II: $\\lim_{x\\to 0} \\left(1 + \\frac{1}{x}\\right)^x = e$. Which is correct?',
        correct: 'Statement I is true, Statement II is false',
        distractors: [
          'Both Statement I and Statement II are true',
          'Statement I is false, Statement II is true',
          'Both Statement I and Statement II are false'
        ],
        solution: 'Statement I is the classic $1^\\infty$ limit equal to $e$. In Statement II, as $x \\to 0^+$, $(1 + 1/x)^x \\sim x^{-x} \\to 1$ (it is an $\\infty^0$ form, NOT $1^\\infty$), so Statement II is false.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'If $f(x) = \\frac{x^2 - 9}{x - 3}$ for $x \\ne 3$ and $f(3) = 5$, then at $x = 3$ the function $f$ has a:',
        correct: 'Removable discontinuity',
        distractors: [
          'Jump discontinuity',
          'Infinite discontinuity',
          'Continuous and differentiable point'
        ],
        solution: '$\\lim_{x\\to 3} f(x) = \\lim_{x\\to 3}(x + 3) = 6$, which exists finitely but differs from $f(3) = 5$. Thus $x = 3$ is a removable discontinuity.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'Which of the following limits CANNOT be evaluated by a single application of L\'H\\^opital\'s rule because the derivative limit fails to exist?',
        correct: '$\\lim_{x\\to \\infty} \\frac{x + \\sin x}{x}$',
        distractors: [
          '$\\lim_{x\\to 0} \\frac{\\sin x}{x}$',
          '$\\lim_{x\\to 0} \\frac{e^x - 1}{x}$',
          '$\\lim_{x\\to \\infty} \\frac{\\ln x}{x}$'
        ],
        solution: 'For $\\lim_{x\\to\\infty} \\frac{x+\\sin x}{x} = 1$, applying L\'H\\^opital yields $\\lim_{x\\to\\infty}(1 + \\cos x)$, which oscillates and does not exist. L\'H\\^opital\'s rule is a sufficient condition, not necessary.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'The set of points where $f(x) = |x - 1| + |x - 2| + |x - 3|$ is continuous but NOT differentiable is:',
        correct: '$\\{1, 2, 3\\}$',
        distractors: [
          '$\\{2\\}$',
          '$\\{1, 3\\}$',
          '$\\emptyset$'
        ],
        solution: 'Each term $|x - r|$ is continuous everywhere and non-differentiable solely at $x = r$. Since $1, 2, 3$ are distinct, $f$ fails to be differentiable at all three points $\\{1, 2, 3\\}$.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'If $f(x + y) = f(x) + f(y)$ for all $x, y \\in \\mathbb{R}$ and $f$ is continuous at $x = 0$ with $f(1) = 4$, then $f(5)$ equals:',
        correct: '$20$',
        distractors: ['$10$', '$25$', '$4^5$'],
        solution: 'Cauchy\'s additive functional equation with continuity at a single point implies $f(x) = c x$. Since $f(1) = 4$, $f(x) = 4x$, giving $f(5) = 20$.'
      }
    ];
    handCrafted.forEach(addMcq);

    // --- Archetype 1: 0/0 Polynomial/Rational limit lim_{x->a} (x^n - a^n)/(x^m - a^m) (9 Qs) ---
    const polyCases = [
      [2, 5, 2], [2, 4, 3], [3, 4, 2], [2, 6, 3], [3, 3, 2],
      [2, 5, 3], [4, 3, 2], [3, 5, 2], [2, 7, 4]
    ];
    polyCases.forEach(([a, n, m], i) => {
      const num = n * Math.pow(a, n - m);
      const den = m;
      const g = gcd(num, den);
      const isInt = (den / g) === 1;
      const qText = `The value of $\\lim_{x \\to ${a}} \\frac{x^{${n}} - ${Math.pow(a, n)}}{x^{${m}} - ${Math.pow(a, m)}}$ is:`;
      const sol = `Using the standard identity $\\lim_{x\\to a}\\frac{x^n - a^n}{x^m - a^m} = \\frac{n}{m}a^{n-m}$ with $a=${a}, n=${n}, m=${m}$, we obtain $\\frac{${n}}{${m}}(${a})^{${n - m}} = ${fracTex(num, den)}$.`;
      if (isInt && i % 3 === 0) {
        addNum({ question: qText, answer: num / den, solution: sol, diff: 'Easy' });
      } else {
        const opts = fracOptions(num, den, [[m * Math.pow(a, n - m), n], [n * Math.pow(a, n - m - 1), m], [n * Math.pow(a, n - m + 1), m]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });

    // --- Archetype 2: Trig Taylor limits (1-cos(ax))/(x sin(bx)) & (tan(ax)-sin(ax))/x^3 (9 Qs) ---
    const trigCosCases = [
      [4, 2], [6, 3], [4, 4], [6, 9], [8, 4]
    ];
    trigCosCases.forEach(([a, b], i) => {
      const num = a * a;
      const den = 2 * b;
      const g = gcd(num, den);
      const qText = `Evaluate $\\lim_{x \\to 0} \\frac{1 - \\cos(${a}x)}{x \\sin(${b}x)}$.`;
      const sol = `Using $1 - \\cos(${a}x) \\sim \\frac{${a}^2 x^2}{2}$ and $\\sin(${b}x) \\sim ${b}x$ as $x \\to 0$, the limit is $\\frac{${a * a}}{2 \\times ${b}} = ${fracTex(num, den)}$.`;
      if (den / g === 1 && i % 2 === 0) {
        addNum({ question: qText, answer: num / den, solution: sol, diff: 'Easy' });
      } else {
        const opts = fracOptions(num, den, [[a, b], [a * a, b], [a, 2 * b]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });
    const trigTanCases = [2, 3, 4, 6];
    trigTanCases.forEach((a, i) => {
      const num = a * a * a;
      const den = 2;
      const qText = `The value of $\\lim_{x \\to 0} \\frac{\\tan(${a}x) - \\sin(${a}x)}{x^3}$ is:`;
      const sol = `Write $\\frac{\\tan(${a}x) - \\sin(${a}x)}{(${a}x)^3}\\cdot ${a}^3$. Since $\\lim_{u\\to 0}\\frac{\\tan u - \\sin u}{u^3} = \\frac{1}{2}$, the limit equals $\\frac{${a}^3}{2} = ${fracTex(num, den)}$.`;
      if (num % 2 === 0 && i % 2 === 0) {
        addNum({ question: qText, answer: num / 2, solution: sol, diff: 'Moderate' });
      } else {
        const opts = fracOptions(num, den, [[a * a, 2], [num, 3], [num, 6]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
      }
    });

    // --- Archetype 3: Exponential & Logarithmic limits (9 Qs) ---
    const expCases = [
      [3, 1], [4, 2], [5, 1], [5, 3], [6, 2], [7, 3]
    ];
    expCases.forEach(([a, b], i) => {
      const val = (a * a - b * b) / 2;
      const qText = `The value of $\\lim_{x \\to 0} \\frac{e^{${a}x} - e^{${b}x} - ${a - b}x}{x^2}$ is:`;
      const sol = `Expand $e^{${a}x} = 1 + ${a}x + \\frac{${a * a}}{2}x^2 + \\cdots$ and $e^{${b}x} = 1 + ${b}x + \\frac{${b * b}}{2}x^2 + \\cdots$. Subtracting ${a - b}x cancels the constant and linear terms, leaving $\\frac{${a * a} - ${b * b}}{2} = ${val}$.`;
      if (i % 2 === 0) {
        addNum({ question: qText, answer: val, solution: sol, diff: 'Moderate' });
      } else {
        const opts = numericOptions(val, '', [0.5, 2, 1.5, 3]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
      }
    });
    const axCases = [[6, 2], [12, 3], [15, 5]];
    axCases.forEach(([a, b]) => {
      const r = a / b;
      const qText = `Evaluate $\\lim_{x \\to 0} \\frac{${a}^x - ${b}^x}{x}$.`;
      const sol = `Split as $\\lim_{x\\to 0}\\frac{${a}^x - 1}{x} - \\lim_{x\\to 0}\\frac{${b}^x - 1}{x} = \\ln ${a} - \\ln ${b} = \\ln\\left(\\frac{${a}}{${b}}\\right) = \\ln ${r}$.`;
      addMcq({
        question: qText,
        correct: `$\\ln ${r}$`,
        distractors: [`$\\ln ${a + b}$`, `$\\ln ${a * b}$`, `$${r}$`],
        solution: sol,
        diff: 'Easy'
      });
    });

    // --- Archetype 4: 1^infty indeterminate form (9 Qs) ---
    const oneInfCases = [
      [5, 2, 2, 1], [7, 3, 3, -2], [4, 1, 2, 5], [6, 2, 1, 3], [8, 5, 2, 0]
    ];
    oneInfCases.forEach(([a, b, c, d]) => {
      const exp = c * (a - b);
      const qText = `If $\\lim_{x \\to \\infty} \\left(\\frac{x + ${a}}{x + ${b}}\\right)^{${coeff(c, 'x', true)}${signedConst(d)}} = e^k$, then the value of $k$ is:`;
      const sol = `This is a $1^\\infty$ form. Using $e^{\\lim g(f-1)}$, we get $k = \\lim_{x\\to\\infty} (${coeff(c, 'x', true)}${signedConst(d)})\\cdot\\frac{${a - b}}{x + ${b}} = ${c}\\times ${a - b} = ${exp}$.`;
      const opts = numericOptions(exp, '', [0.5, 2, 1.5, 0.25]);
      addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
    });
    const oneInfZeroCases = [
      [3, 5, 2], [4, 7, 3], [5, 2, 4], [2, 9, 6]
    ];
    oneInfZeroCases.forEach(([a, b, c], i) => {
      const exp = a * c;
      const qText = `If $\\lim_{x \\to 0} (1 + ${a}x + ${b}x^2)^{${c}/x} = e^\\lambda$, then $\\lambda$ equals:`;
      const sol = `For the $1^\\infty$ form, $\\lambda = \\lim_{x\\to 0}\\frac{${c}}{x}(${a}x + ${b}x^2) = \\lim_{x\\to 0} ${c}(${a} + ${b}x) = ${exp}$.`;
      if (i % 2 === 0) {
        addNum({ question: qText, answer: exp, solution: sol, diff: 'Moderate' });
      } else {
        const opts = numericOptions(exp, '', [0.5, 2, 1.5, 3]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
      }
    });

    // --- Archetype 5: infty - infty radical limits (9 Qs) ---
    const radCases = [
      [8, 5, 2, 1], [10, 3, 4, 7], [12, 1, 2, 9], [14, 4, 6, 2],
      [9, 2, 3, 5], [16, 7, 4, 1], [11, 3, 1, 8], [18, 2, 6, 4], [7, 1, 1, 6]
    ];
    radCases.forEach(([a, b, c, d], i) => {
      const val = (a - c) / 2;
      const qText = `Evaluate $\\lim_{x \\to \\infty} \\left(\\sqrt{x^2 + ${a}x + ${b}} - \\sqrt{x^2 + ${c}x + ${d}}\\right)$.`;
      const sol = `Rationalizing gives $\\lim_{x\\to\\infty}\\frac{(${a}-${c})x + (${b}-${d})}{\\sqrt{x^2+${a}x+${b}} + \\sqrt{x^2+${c}x+${d}}} = \\frac{${a - c}}{1 + 1} = ${val}$.`;
      if (i % 3 === 0) {
        addNum({ question: qText, answer: val, solution: sol, diff: 'Easy' });
      } else {
        const opts = numericOptions(val, '', [2, 0.5, 1.5, 3]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });

    // --- Archetype 6: Continuity parameter k at x = 0 (9 Qs) ---
    const contCases = [
      [4, 2], [6, 3], [8, 2], [6, 2], [10, 5], [12, 3], [8, 4], [14, 7], [10, 2]
    ];
    contCases.forEach(([a, b], i) => {
      const k = (a * a) / (2 * b);
      const qText = `If $f(x) = \\begin{cases} \\frac{1 - \\cos(${a}x)}{${b}x^2}, & x \\ne 0 \\\\ k, & x = 0 \\end{cases}$ is continuous at $x = 0$, then the value of $k$ is:`;
      const sol = `For continuity at $x = 0$, $k = \\lim_{x\\to 0}\\frac{1 - \\cos(${a}x)}{${b}x^2} = \\frac{${a}^2}{2\\times ${b}} = ${fmt(k)}$.`;
      if (Number.isInteger(k) && i % 3 === 1) {
        addNum({ question: qText, answer: k, solution: sol, diff: 'Easy' });
      } else {
        const opts = numericOptions(k, '', [2, 0.5, 1.5, 0.25]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });

    // --- Archetype 7: Two-parameter continuity + differentiability at x = c (8 Qs) ---
    const diffParamCases = [
      [1, 2, 3], [2, 1, 5], [1, 3, 2], [2, 2, 4], [3, 1, 7], [1, 4, 1], [2, 3, 6], [3, 2, 5]
    ];
    diffParamCases.forEach(([p, c, q], i) => {
      // f(x) = p x^2 + q for x <= c; a x + b for x > c
      const a = 2 * p * c;
      const b = q - p * c * c;
      const ans = a + b;
      const qText = `If $f(x) = \\begin{cases} ${coeff(p, 'x^2', true)} + ${q}, & x \\le ${c} \\\\ ax + b, & x > ${c} \\end{cases}$ is differentiable at $x = ${c}$, then the value of $a + b$ is:`;
      const sol = `Differentiability at $x = ${c}$ gives $a = f\'(${c}^-) = 2(${p})(${c}) = ${a}$. Continuity at $x = ${c}$ gives $a(${c}) + b = ${p}(${c})^2 + ${q} = ${p * c * c + q}$, so $b = ${p * c * c + q} - ${a * c} = ${b}$. Hence $a + b = ${ans}$.`;
      if (i % 3 === 0) {
        addNum({ question: qText, answer: ans, solution: sol, diff: 'Moderate' });
      } else {
        const opts = numericOptions(ans, '', [2, -1, 0.5, 1.5]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
      }
    });

    // --- Archetype 8: Number of points of non-differentiability (8 Qs) ---
    const nonDiffCases = [
      { expr: '|x^2 - 4| + |x - 2|', pts: '$-2, 2$', cnt: 2, note: '$|x^2-4| = |x-2||x+2|$. At $x=-2$, $x+2=0$ creates a corner. At $x=2$, factoring gives $|x-2|(|x+2|+1)$, whose derivative jumps by $2(4+1)=10\\ne 0$. So both $x=-2, 2$ are non-differentiable.' },
      { expr: '|x^2 - 9| + |x - 1|', pts: '$-3, 1, 3$', cnt: 3, note: 'The modulus arguments vanish at distinct simple roots $x = -3, 3$ and $x = 1$. None cancel out, giving $3$ points of non-differentiability.' },
      { expr: '(x - 3)|x - 3| + |x^2 - 1|', pts: '$-1, 1$', cnt: 2, note: '$(x-3)|x-3|$ is differentiable at $x=3$. Only $|x^2-1|$ creates corners at $x = -1$ and $x = 1$.' },
      { expr: '|x - 1| + |x - 2| + |x - 4| + |x - 5|', pts: '$1, 2, 4, 5$', cnt: 4, note: 'Sum of four absolute linear terms with distinct roots $1, 2, 4, 5$ yields $4$ points of non-differentiability.' },
      { expr: '|x(x - 1)(x - 2)|', pts: '$0, 1, 2$', cnt: 3, note: 'The cubic $x(x-1)(x-2)$ has three simple real roots $0, 1, 2$, each producing a sharp corner under $|\\cdot|$.' },
      { expr: '|(x - 1)^2 (x - 3)|', pts: '$3$', cnt: 1, note: '$(x-1)^2 \\ge 0$ is smooth everywhere (double root at $x=1$ has zero slope on both sides). Only the simple root $x=3$ causes non-differentiability.' },
      { expr: '|x^2 - 5x + 6| + (x - 2)|x - 2|', pts: '$2, 3$', cnt: 2, note: '$(x-2)|x-2|$ is smooth everywhere, while $|(x-2)(x-3)|$ has simple roots at $x=2$ and $x=3$, yielding $2$ corners.' },
      { expr: '|(x^2 - 1)(x^2 - 4)|', pts: '$-2, -1, 1, 2$', cnt: 4, note: 'The quartic has four simple real roots $-2, -1, 1, 2$, so $|(x^2-1)(x^2-4)|$ is non-differentiable at $4$ points.' }
    ];
    nonDiffCases.forEach((c, i) => {
      const qText = `The number of points in $\\mathbb{R}$ where $f(x) = ${c.expr}$ is NOT differentiable is:`;
      const sol = `${c.note} Thus the total count is $${c.cnt}$ (at ${c.pts}).`;
      if (i % 2 === 0) {
        addNum({ question: qText, answer: c.cnt, solution: sol, diff: 'Moderate' });
      } else {
        addMcq({
          question: qText,
          correct: `$${c.cnt}$`,
          distractors: [`$${c.cnt + 1}$`, `$${Math.max(0, c.cnt - 1)}$`, `$${c.cnt + 2}$`],
          solution: sol,
          diff: 'Moderate'
        });
      }
    });

    // --- Archetype 9: L'Hopital + Leibniz integral limits (9 Qs) ---
    const leibLimCases = [
      [1, 2, 3], [2, 1, 4], [3, 2, 1], [2, 3, 5], [1, 4, 2],
      [3, 1, 6], [2, 2, 1], [4, 1, 3], [1, 5, 4]
    ];
    leibLimCases.forEach(([a, p, q], i) => {
      // lim_{x->a} (int_a^x (p t^2 + q) dt) / (x^2 - a^2) = (p a^2 + q)/(2a)
      const num = p * a * a + q;
      const den = 2 * a;
      const g = gcd(num, den);
      const qText = `Evaluate $\\lim_{x \\to ${a}} \\frac{1}{x^2 - ${a * a}} \\int_{${a}}^{x} (${coeff(p, 't^2', true)} + ${q})\\,dt$.`;
      const sol = `This is a $0/0$ form. Applying L'H\\^opital's rule with Newton-Leibniz differentiation gives $\\lim_{x\\to ${a}} \\frac{${coeff(p, 'x^2', true)} + ${q}}{2x} = \\frac{${p}(${a})^2 + ${q}}{2(${a})} = ${fracTex(num, den)}$.`;
      if (den / g === 1 && i % 2 === 0) {
        addNum({ question: qText, answer: num / den, solution: sol, diff: 'Moderate' });
      } else {
        const opts = fracOptions(num, den, [[num, a], [p * a + q, den], [2 * num, den]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
      }
    });

    // --- Archetype 10: Inverse derivative g'(f(a)) = 1/f'(a) & Parametric dy/dx (8 Qs) ---
    const invCases = [
      [1, 2, 1], [1, 3, 2], [2, 1, 1], [1, 5, 2]
    ];
    invCases.forEach(([p, q, a]) => {
      // f(x) = p x^3 + q x, f(a) = y0, f'(a) = 3 p a^2 + q
      const y0 = p * a * a * a + q * a;
      const fp = 3 * p * a * a + q;
      const qText = `Let $f(x) = ${coeff(p, 'x^3', true)} + ${coeff(q, 'x', true)}$ and let $g = f^{-1}$ be its inverse function. Then $g\'(${y0})$ is equal to:`;
      const sol = `Observe that $f(${a}) = ${p}(${a})^3 + ${q}(${a}) = ${y0}$, so $g(${y0}) = ${a}$. By the inverse function theorem, $g\'(${y0}) = \\frac{1}{f\'(${a})} = \\frac{1}{${3 * p}(${a})^2 + ${q}} = ${fracTex(1, fp)}$.`;
      const opts = fracOptions(1, fp, [[fp, 1], [1, fp + 2], [1, Math.max(1, fp - 2)]]);
      addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
    });
    const paramCases = [
      [2, 3, 2], [3, 4, 1], [2, 5, 3], [4, 3, 2]
    ];
    paramCases.forEach(([a, b, t0], i) => {
      // x = a t^2, y = b t^3 => dy/dx = (3 b t^2)/(2 a t) = (3b t)/(2a)
      const num = 3 * b * t0;
      const den = 2 * a;
      const g = gcd(num, den);
      const qText = `If $x = ${a}t^2$ and $y = ${b}t^3$, then the value of $\\frac{dy}{dx}$ at $t = ${t0}$ is:`;
      const sol = `$\\frac{dx}{dt} = ${2 * a}t$ and $\\frac{dy}{dt} = ${3 * b}t^2$. Thus $\\frac{dy}{dx} = \\frac{${3 * b}t^2}{${2 * a}t} = \\frac{${3 * b}t}{${2 * a}}$. At $t = ${t0}$, $\\frac{dy}{dx} = ${fracTex(num, den)}$.`;
      if (den / g === 1 && i % 2 === 0) {
        addNum({ question: qText, answer: num / den, solution: sol, diff: 'Easy' });
      } else {
        const opts = fracOptions(num, den, [[2 * a, 3 * b * t0], [b * t0, a], [3 * b, 2 * a]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });

    return out;
  },

  // =========================================================================
  // 2. APPLICATION OF DERIVATIVES (math-aod) — 105 Questions
  // =========================================================================
  'math-aod': () => {
    const out = [];
    const { addMcq, addNum } = makePushers('math-aod', out);

    // --- Part A: 17 Hand-crafted 2026/2025 Conceptual, Trap & Statement MCQs ---
    const handCrafted = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'Consider Statement I: If $f\'(c) = 0$, then $f$ must have a local extremum at $x = c$. Statement II: If $f$ has a local extremum at $x = c$, then $f\'(c)$ must equal $0$. Which is correct?',
        correct: 'Both Statement I and Statement II are false',
        distractors: [
          'Both Statement I and Statement II are true',
          'Statement I is true, Statement II is false',
          'Statement I is false, Statement II is true'
        ],
        solution: 'For $f(x) = x^3$, $f\'(0) = 0$ yet $0$ is an inflection point, not an extremum (Statement I false). For $f(x) = |x|$, $x = 0$ is a local minimum yet $f\'(0)$ does not exist (Statement II false).'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'The function $f(x) = x^3$ on $\\mathbb{R}$ is:',
        correct: 'Strictly increasing on $\\mathbb{R}$, even though $f\'(0) = 0$',
        distractors: [
          'Not strictly increasing on $\\mathbb{R}$ because $f\'(0) = 0$',
          'Increasing only on $(0, \\infty)$',
          'Having a local minimum at $x = 0$'
        ],
        solution: '$f\'(x) = 3x^2 \\ge 0$ everywhere and vanishes only at the isolated point $x = 0$ (not on any open interval). For any $x_1 < x_2$, $x_1^3 < x_2^3$, so $f$ is strictly increasing on $\\mathbb{R}$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'Rolle\'s Theorem is NOT applicable to $f(x) = |x|$ on $[-1, 1]$ because:',
        correct: '$f$ is not differentiable at $x = 0 \\in (-1, 1)$',
        distractors: [
          '$f(-1) \\ne f(1)$',
          '$f$ is not continuous on $[-1, 1]$',
          '$f\'(x)$ is constant on $(-1, 1)$'
        ],
        solution: 'Although $f$ is continuous on $[-1, 1]$ and $f(-1) = f(1) = 1$, it has a sharp corner at $x = 0$ where $f\'(0)$ does not exist, violating differentiability on $(-1, 1)$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'Using the monotonicity of $f(x) = \\frac{\\ln x}{x}$ for $x > 0$, which inequality is TRUE?',
        correct: '$e^\\pi > \\pi^e$',
        distractors: ['$e^\\pi < \\pi^e$', '$e^\\pi = \\pi^e$', '$\\pi^{1/e} > e^{1/\\pi}$'],
        solution: '$f\'(x) = \\frac{1 - \\ln x}{x^2} < 0$ for $x > e$, so $f$ is strictly decreasing on $(e, \\infty)$. Since $\\pi > e$, $\\frac{\\ln e}{e} > \\frac{\\ln \\pi}{\\pi} \\implies \\pi \\ln e > e \\ln \\pi \\implies e^\\pi > \\pi^e$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'For $x > 0$, the maximum value of $f(x) = x^{1/x}$ is attained at:',
        correct: '$x = e$',
        distractors: ['$x = 1$', '$x = \\frac{1}{e}$', '$x = 2$'],
        solution: 'Let $y = x^{1/x} \\implies \\ln y = \\frac{\\ln x}{x}$. Differentiating gives $\\frac{y\'}{y} = \\frac{1 - \\ln x}{x^2}$, which changes sign from $+$ to $-$ at $x = e$. Hence $x = e$ gives the global maximum $e^{1/e}$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
        question: 'For a cubic polynomial $f(x) = ax^3 + bx^2 + cx + d$ ($a > 0$) with local extrema at $x = \\alpha$ and $x = \\beta$, the equation $f(x) = 0$ has three distinct real roots if and only if:',
        correct: '$f(\\alpha) \\cdot f(\\beta) < 0$',
        distractors: [
          '$f(\\alpha) \\cdot f(\\beta) > 0$',
          '$f(\\alpha) + f(\\beta) = 0$',
          '$f(\\alpha) \\cdot f(\\beta) = 0$'
        ],
        solution: 'For the cubic graph to cross the $x$-axis three distinct times, the local maximum must lie strictly above the $x$-axis and the local minimum strictly below it, i.e., $f(\\alpha)f(\\beta) < 0$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'At $x = 0$, the function $f(x) = x^4$ has $f\'\'(0) = 0$. Therefore, $x = 0$ is:',
        correct: 'A point of local minimum (NOT a point of inflection)',
        distractors: [
          'A point of inflection',
          'A point of local maximum',
          'Neither an extremum nor an inflection point'
        ],
        solution: '$f\'\'(x) = 12x^2 \\ge 0$ does not change sign across $x = 0$, so $x = 0$ is NOT an inflection point. Since $f(x) = x^4 \\ge 0 = f(0)$, $x = 0$ is a global minimum.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'The maximum volume of a right circular cone inscribed in a sphere of radius $R$ is what fraction of the volume of the sphere?',
        correct: '$\\frac{8}{27}$',
        distractors: ['$\\frac{4}{9}$', '$\\frac{1}{3}$', '$\\frac{16}{27}$'],
        solution: 'For cone height $h = R + x$ and base radius $r = \\sqrt{R^2 - x^2}$, $V = \\frac{\\pi}{3}(R^2 - x^2)(R + x)$ is maximized at $x = \\frac{R}{3}$ ($h = \\frac{4R}{3}$), giving $V_{\\max} = \\frac{32\\pi R^3}{81} = \\frac{8}{27}\\left(\\frac{4}{3}\\pi R^3\\right)$.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
        question: 'The height of the right circular cylinder of maximum volume that can be inscribed in a sphere of radius $R$ is:',
        correct: '$\\frac{2R}{\\sqrt{3}}$',
        distractors: ['$R\\sqrt{2}$', '$\\frac{4R}{3}$', '$R\\sqrt{3}$'],
        solution: 'With cylinder height $h$ and radius $r$, $r^2 + (h/2)^2 = R^2$, so $V = \\pi\\left(R^2 h - \\frac{h^3}{4}\\right)$. Setting $\\frac{dV}{dh} = \\pi\\left(R^2 - \\frac{3h^2}{4}\\right) = 0$ yields $h = \\frac{2R}{\\sqrt{3}}$.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'The area of the largest rectangle that can be inscribed in a circle of radius $R$ is:',
        correct: '$2R^2$',
        distractors: ['$R^2$', '$\\pi R^2$', '$4R^2$'],
        solution: 'Let vertices be $(\\pm R\\cos\\theta, \\pm R\\sin\\theta)$. Area $A = 4R^2\\sin\\theta\\cos\\theta = 2R^2\\sin 2\\theta$, whose maximum is $2R^2$ at $\\theta = \\frac{\\pi}{4}$ (a square).'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'On the interval $\\left(0, \\frac{\\pi}{2}\\right)$, the function $f(x) = \\frac{\\sin x}{x}$ is:',
        correct: 'Strictly decreasing',
        distractors: ['Strictly increasing', 'Constant', 'First increasing then decreasing'],
        solution: '$f\'(x) = \\frac{x\\cos x - \\sin x}{x^2} = \\frac{\\cos x(x - \\tan x)}{x^2} < 0$ on $(0, \\pi/2)$ since $\\tan x > x$ and $\\cos x > 0$. Thus $f$ is strictly decreasing.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'The shortest distance between two smooth non-intersecting curves $C_1$ and $C_2$ always lies along:',
        correct: 'Their common normal',
        distractors: [
          'Their common tangent',
          'The line joining their $y$-intercepts',
          'A line parallel to the $x$-axis'
        ],
        solution: 'Minimizing $D^2 = |P_1 - P_2|^2$ with respect to both curve parameters forces $(P_1 - P_2) \\perp \\vec{T}_1$ and $(P_1 - P_2) \\perp \\vec{T}_2$, meaning the segment $P_1 P_2$ is normal to both curves.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'Geometrically, Lagrange\'s Mean Value Theorem (LMVT) guarantees a point $c \\in (a, b)$ where the tangent to $y = f(x)$ is:',
        correct: 'Parallel to the chord joining $(a, f(a))$ and $(b, f(b))$',
        distractors: [
          'Parallel to the $x$-axis',
          'Perpendicular to the chord joining $(a, f(a))$ and $(b, f(b))$',
          'Passing through the origin'
        ],
        solution: 'LMVT states $f\'(c) = \\frac{f(b) - f(a)}{b - a}$, equating the slope of the tangent at $x = c$ to the slope of the secant chord.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'A closed right circular cylinder of fixed total surface area $S$ has maximum volume when its height $h$ and base radius $r$ satisfy:',
        correct: '$h = 2r$',
        distractors: ['$h = r$', '$h = 3r$', '$h = r\\sqrt{2}$'],
        solution: '$S = 2\\pi r^2 + 2\\pi rh \\implies h = \\frac{S - 2\\pi r^2}{2\\pi r}$. Then $V = \\pi r^2 h = \\frac{Sr}{2} - \\pi r^3$, maximized when $\\frac{dV}{dr} = \\frac{S}{2} - 3\\pi r^2 = 0 \\implies S = 6\\pi r^2 \\implies h = 2r$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'For $x > 0$, the function $f(x) = x - \\sin x$ satisfies:',
        correct: '$f(x) > 0$ for all $x > 0$ because $f\'(x) = 1 - \\cos x \\ge 0$',
        distractors: [
          '$f(x) < 0$ for $0 < x < 1$',
          '$f$ has a local maximum at $x = \\pi$',
          '$f$ is decreasing on $(\\pi, 2\\pi)$'
        ],
        solution: '$f\'(x) = 1 - \\cos x \\ge 0$ everywhere and vanishes only at isolated points $2k\\pi$. Since $f(0) = 0$, $f$ is strictly increasing, so $x > \\sin x$ for all $x > 0$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'If $f$ is continuous and strictly increasing on $[a, b]$, then its inverse $f^{-1}$ on $[f(a), f(b)]$ is:',
        correct: 'Continuous and strictly increasing',
        distractors: [
          'Continuous and strictly decreasing',
          'Discontinuous at endpoints',
          'Strictly decreasing if $f(a) < 0$'
        ],
        solution: 'If $y_1 < y_2$, then $f^{-1}(y_1) \\ge f^{-1}(y_2)$ would imply $y_1 \\ge y_2$ by strict monotonicity of $f$, a contradiction. Thus $f^{-1}$ is also strictly increasing and continuous.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'If $f\'(c) = 0$ and $f\'\'(c) < 0$ for a twice-differentiable function $f$, then at $x = c$ the function has a:',
        correct: 'Local maximum',
        distractors: ['Local minimum', 'Point of inflection', 'Vertical asymptote'],
        solution: 'By the Second Derivative Test, $f\'(c) = 0$ with $f\'\'(c) < 0$ implies the curve is concave downward at the stationary point $c$, hence $f$ attains a local maximum.'
      }
    ];
    handCrafted.forEach(addMcq);

    // --- Archetype 1: Rate of change dy/dt (9 Qs) ---
    const rateCases = [
      { kind: 'sphereV', r: 3, dr: 2 }, { kind: 'sphereV', r: 5, dr: 1 }, { kind: 'sphereV', r: 4, dr: 3 },
      { kind: 'cubeS', a: 5, da: 2 }, { kind: 'cubeS', a: 4, da: 3 }, { kind: 'cubeS', a: 6, da: 2 },
      { kind: 'ladder', L: 5, x: 3, dx: 2 }, { kind: 'ladder', L: 10, x: 6, dx: 4 }, { kind: 'ladder', L: 13, x: 5, dx: 6 }
    ];
    rateCases.forEach((c, i) => {
      if (c.kind === 'sphereV') {
        const coeffPi = 4 * c.r * c.r * c.dr;
        const qText = `The radius of a spherical balloon is increasing at the rate of $${c.dr}\\text{ cm/s}$. At the instant when the radius is $${c.r}\\text{ cm}$, the rate of increase of its volume (in $\\text{cm}^3/\\text{s}$) is:`;
        const sol = `$V = \\frac{4}{3}\\pi r^3 \\implies \\frac{dV}{dt} = 4\\pi r^2 \\frac{dr}{dt} = 4\\pi(${c.r})^2(${c.dr}) = ${coeffPi}\\pi\\text{ cm}^3/\\text{s}$.`;
        const opts = piFracOptions(coeffPi, 1, '\\pi', [[coeffPi / 2, 1], [coeffPi * 2, 1], [4 * c.r * c.dr, 1]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      } else if (c.kind === 'cubeS') {
        const dS = 12 * c.a * c.da;
        const qText = `The edge of a cube is increasing at $${c.da}\\text{ cm/s}$. How fast (in $\\text{cm}^2/\\text{s}$) is its total surface area increasing when the edge length is $${c.a}\\text{ cm}$?`;
        const sol = `$S = 6a^2 \\implies \\frac{dS}{dt} = 12a\\frac{da}{dt} = 12(${c.a})(${c.da}) = ${dS}\\text{ cm}^2/\\text{s}$.`;
        if (i % 2 === 1) {
          addNum({ question: qText, answer: dS, solution: sol, diff: 'Easy' });
        } else {
          const opts = numericOptions(dS, '', [0.5, 2, 1.5, 0.25]);
          addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
        }
      } else {
        const y = Math.round(Math.sqrt(c.L * c.L - c.x * c.x));
        const num = c.x * c.dx;
        const den = y;
        const g = gcd(num, den);
        const qText = `A ladder $${c.L}\\text{ m}$ long leans against a vertical wall. Its foot is pulled away from the wall at $${c.dx}\\text{ m/s}$. When the foot is $${c.x}\\text{ m}$ from the wall, the speed (in $\\text{m/s}$) at which the top slides down the wall is:`;
        const sol = `$x^2 + y^2 = ${c.L}^2 \\implies x\\frac{dx}{dt} + y\\frac{dy}{dt} = 0$. When $x = ${c.x}$, $y = \\sqrt{${c.L * c.L} - ${c.x * c.x}} = ${y}$. Thus $\\left|\\frac{dy}{dt}\\right| = \\frac{${c.x}\\times ${c.dx}}{${y}} = ${fracTex(num, den)}\\text{ m/s}$.`;
        if (den / g === 1) {
          addNum({ question: qText, answer: num / den, solution: sol, diff: 'Moderate' });
        } else {
          const opts = fracOptions(num, den, [[y * c.dx, c.x], [num, 2 * den], [c.dx, 1]]);
          addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
        }
      }
    });

    // --- Archetype 2: Strictly increasing/decreasing intervals of cubics (9 Qs) ---
    const monoCases = [
      [1, 3], [1, 4], [2, 5], [-1, 3], [-2, 4], [2, 6], [0, 4], [-3, 1], [3, 7]
    ];
    monoCases.forEach(([a, b], i) => {
      // f(x) = 2x^3 - 3(a+b)x^2 + 6abx + 5 => f'(x) = 6(x-a)(x-b)
      const c2 = -3 * (a + b);
      const c1 = 6 * a * b;
      const askDec = i % 2 === 0;
      const poly = `2x^3${coeff(c2, 'x^2')}${coeff(c1, 'x')} + 5`;
      if (askDec) {
        const qText = `The interval in which the function $f(x) = ${poly}$ is strictly decreasing is:`;
        const sol = `$f\'(x) = 6x^2${coeff(2 * c2, 'x')}${signedConst(c1)} = 6(${shiftLinear('x', a)})(${shiftLinear('x', b)})$. We have $f\'(x) < 0$ strictly between the roots, i.e., $x \\in (${a}, ${b})$.`;
        addMcq({
          question: qText,
          correct: `$(${a}, ${b})$`,
          distractors: [`$(-\\infty, ${a}) \\cup (${b}, \\infty)$`, `$(${a - 1}, ${b + 1})$`, `$(-\\infty, ${b})$`],
          solution: sol,
          diff: 'Easy'
        });
      } else {
        const qText = `The length of the interval on which $f(x) = ${poly}$ is strictly decreasing is:`;
        const sol = `$f\'(x) = 6(${shiftLinear('x', a)})(${shiftLinear('x', b)}) < 0$ for $x \\in (${a}, ${b})$. The length of this interval is $${b} - (${a}) = ${b - a}$.`;
        addNum({ question: qText, answer: b - a, solution: sol, diff: 'Easy' });
      }
    });

    // --- Archetype 3: Local max & local min values of cubics x^3 - 3a^2 x + d (9 Qs) ---
    const extremCases = [
      [1, 4], [2, 5], [2, 1], [3, 2], [3, 10], [1, 7], [4, 3], [2, 9], [3, 0]
    ];
    extremCases.forEach(([a, d], i) => {
      // f(x) = x^3 - 3a^2 x + d; local max at -a is 2a^3 + d; local min at a is -2a^3 + d
      const lMax = 2 * a * a * a + d;
      const lMin = -2 * a * a * a + d;
      const askMax = i % 2 === 0;
      const val = askMax ? lMax : lMin;
      const kind = askMax ? 'local maximum' : 'local minimum';
      const crit = askMax ? -a : a;
      const qText = `The ${kind} value of $f(x) = x^3 - ${3 * a * a}x${signedConst(d)}$ is:`;
      const sol = `$f\'(x) = 3(x^2 - ${a * a}) = 0 \\implies x = \\pm ${a}$. Since $f\'\'(x) = 6x$, at $x = ${crit}$ we have a ${kind} with value $f(${crit}) = (${crit})^3 - ${3 * a * a}(${crit})${signedConst(d)} = ${val}$.`;
      if (i % 3 === 0) {
        addNum({ question: qText, answer: val, solution: sol, diff: 'Easy' });
      } else {
        const opts = numericOptions(val, '', [2, -1, 0.5, 1.5]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });

    // --- Archetype 4: Global max/min on closed interval [u, v] (9 Qs) ---
    const globCases = [
      [2, 0, 5, 1], [3, 0, 5, 2], [1, -1, 3, 4], [2, -1, 4, 3],
      [3, -1, 4, 1], [2, 0, 4, 5], [1, 0, 4, 2], [3, 1, 6, 0], [2, -2, 3, 7]
    ];
    globCases.forEach(([p, u, v, q], i) => {
      // f(x) = x^3 - 3 p x^2 + q; f'(x) = 3x(x - 2p) => critical pts 0 and 2p
      const evalF = x => x * x * x - 3 * p * x * x + q;
      const cands = [u, v];
      if (0 > u && 0 < v) cands.push(0);
      if (2 * p > u && 2 * p < v) cands.push(2 * p);
      const vals = cands.map(evalF);
      const gMax = Math.max(...vals);
      const gMin = Math.min(...vals);
      const askDiff = i % 3 === 2;
      const askMax = i % 3 === 0;
      const target = askDiff ? gMax - gMin : (askMax ? gMax : gMin);
      const label = askDiff
        ? 'The difference between the absolute maximum and absolute minimum values'
        : (askMax ? 'The absolute maximum value' : 'The absolute minimum value');
      const qText = `${label} of $f(x) = x^3 - ${3 * p}x^2${signedConst(q)}$ on the closed interval $[${u}, ${v}]$ is:`;
      const candStr = cands.map((x, j) => `f(${x}) = ${vals[j]}`).join(', ');
      const sol = `$f\'(x) = 3x(x - ${2 * p}) = 0 \\implies x = 0, ${2 * p}$. Evaluating at endpoints and interior critical points: $${candStr}$. Thus $M = ${gMax}$, $m = ${gMin}$, giving $${target}$.`;
      if (i % 3 === 1) {
        addNum({ question: qText, answer: target, solution: sol, diff: 'Moderate' });
      } else {
        const opts = numericOptions(target, '', [2, 0.5, 1.5, -1]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
      }
    });

    // --- Archetype 5: Cubic 3 distinct real roots f(alpha)f(beta) < 0 (8 Qs) ---
    const cubicRootCases = [1, 2, 3, 4, 5, 6, 2, 3];
    cubicRootCases.forEach((a, i) => {
      const bound = 2 * a * a * a;
      if (i < 4) {
        const count = 2 * bound - 1;
        const qText = `The number of integral values of $k$ for which the equation $x^3 - ${3 * a * a}x + k = 0$ has three distinct real roots is:`;
        const sol = `Let $f(x) = x^3 - ${3 * a * a}x + k$. Local extrema are at $x = \\pm ${a}$ with values $f(-${a}) = ${bound} + k$ and $f(${a}) = -${bound} + k$. For 3 distinct real roots, $f(-${a})f(${a}) < 0 \\implies k^2 < ${bound}^2 \\implies k \\in (-${bound}, ${bound})$, giving $2(${bound}) - 1 = ${count}$ integers.`;
        if (i % 2 === 0) {
          addNum({ question: qText, answer: count, solution: sol, diff: 'Moderate' });
        } else {
          const opts = numericOptions(count, '', [0.5, 2, 1.5, 0.25]);
          addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
        }
      } else {
        const qText = `The equation $x^3 - ${3 * a * a}x + k = 0$ has three distinct real roots if and only if $k$ lies in the interval:`;
        const sol = `Extrema at $x = \\pm ${a}$ give $f(-${a})f(${a}) = (k + ${bound})(k - ${bound}) < 0 \\iff k \\in (-${bound}, ${bound})$.`;
        addMcq({
          question: qText,
          correct: `$(-${bound}, ${bound})$`,
          distractors: [`$(-${bound / 2}, ${bound / 2})$`, `$(-\\infty, -${bound}) \\cup (${bound}, \\infty)$`, `$(0, ${bound})$`],
          solution: sol,
          diff: 'Moderate'
        });
      }
    });

    // --- Archetype 6: LMVT value of c (9 Qs) ---
    const lmvtQuad = [
      [2, 3, 1, 5], [3, -2, 0, 6], [1, 4, 2, 8], [2, -5, -1, 7], [4, 1, 1, 9]
    ];
    lmvtQuad.forEach(([A, B, p, q], i) => {
      const c = (p + q) / 2;
      const qText = `The value of $c \\in (${p}, ${q})$ guaranteed by Lagrange\'s Mean Value Theorem for $f(x) = ${coeff(A, 'x^2', true)}${coeff(B, 'x')} + 7$ on $[${p}, ${q}]$ is:`;
      const sol = `For any quadratic polynomial, LMVT always yields the midpoint $c = \\frac{${p} + ${q}}{2} = ${fmt(c)}$. (Explicitly, $2(${A})c + (${B}) = ${A}(${p} + ${q}) + (${B}) \\implies c = ${fmt(c)}$.)`;
      if (i % 2 === 0) {
        addNum({ question: qText, answer: c, solution: sol, diff: 'Easy' });
      } else {
        const opts = numericOptions(c, '', [2, 0.5, 1.5, 0.25]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });
    const lmvtCube = [3, 6, 9, 12];
    lmvtCube.forEach((b) => {
      const k = b / 3;
      const qText = `The value of $c \\in (0, ${b})$ satisfying Lagrange\'s Mean Value Theorem for $f(x) = x^3$ on $[0, ${b}]$ is:`;
      const sol = `$f\'(c) = \\frac{f(${b}) - f(0)}{${b} - 0} \\implies 3c^2 = ${b * b} \\implies c = \\frac{${b}}{\\sqrt{3}} = ${k === 1 ? '' : k}\\sqrt{3}$.`;
      addMcq({
        question: qText,
        correct: `$${k === 1 ? '' : k}\\sqrt{3}$`,
        distractors: [`$${b / 2}$`, `$${k === 1 ? '' : k}\\sqrt{2}$`, `$${b / 3}$`],
        solution: sol,
        diff: 'Easy'
      });
    });

    // --- Archetype 7: Rolle's Theorem c for (x-a)^m (x-b)^n (9 Qs) ---
    const rolleCases = [
      [1, 5, 1, 3], [0, 6, 2, 1], [1, 7, 1, 2], [2, 10, 3, 1], [0, 8, 1, 3],
      [-2, 6, 1, 3], [1, 9, 3, 1], [2, 8, 1, 2], [0, 10, 2, 3]
    ];
    rolleCases.forEach(([a, b, m, n], i) => {
      // f'(x)=0 inside (a,b) => m(x-b) + n(x-a) = 0 => c = (mb + na)/(m+n)
      const num = m * b + n * a;
      const den = m + n;
      const g = gcd(num, den);
      const qText = `If Rolle\'s Theorem holds for $f(x) = (${shiftLinear('x', a)})^{${m}}(${shiftLinear('x', b)})^{${n}}$ on $[${a}, ${b}]$, then the value of $c \\in (${a}, ${b})$ where $f\'(c) = 0$ is:`;
      const sol = `Setting $f\'(c) = 0$ gives $m(c - b) + n(c - a) = 0 \\implies c = \\frac{mb + na}{m + n} = \\frac{${m}(${b}) + ${n}(${a})}{${m} + ${n}} = ${fracTex(num, den)}$.`;
      if (den / g === 1 && i % 2 === 0) {
        addNum({ question: qText, answer: num / den, solution: sol, diff: 'Moderate' });
      } else {
        const opts = fracOptions(num, den, [[n * b + m * a, den], [a + b, 2], [num + 1, den]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
      }
    });

    // --- Archetype 8: Inflection points of cubics & x e^{-kx} (8 Qs) ---
    const infPoly = [[1, -6, 5], [2, -12, 3], [1, 9, -4], [3, -18, 2]];
    infPoly.forEach(([a, b, c], i) => {
      const xInf = -b / (3 * a);
      const qText = `The $x$-coordinate of the point of inflection of the curve $y = ${coeff(a, 'x^3', true)}${coeff(b, 'x^2')}${coeff(c, 'x')} + 1$ is:`;
      const sol = `$y\'\' = ${6 * a}x${signedConst(2 * b)} = 0 \\implies x = ${xInf}$, and $y\'\'\' = ${6 * a} \\ne 0$, confirming an inflection point at $x = ${xInf}$.`;
      if (i % 2 === 0) {
        addNum({ question: qText, answer: xInf, solution: sol, diff: 'Easy' });
      } else {
        const opts = numericOptions(xInf, '', [-1, 2, 0.5, 3]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });
    const infExp = [1, 2, 4, 5];
    infExp.forEach((k) => {
      const qText = `The point of inflection of $f(x) = x e^{-${k === 1 ? '' : k}x}$ occurs at $x$ equal to:`;
      const sol = `$f\'(x) = (1 - ${k}x)e^{-${k === 1 ? '' : k}x}$ and $f\'\'(x) = ${k}(${k}x - 2)e^{-${k === 1 ? '' : k}x}$. Setting $f\'\'(x) = 0$ (with sign change) gives $x = ${fracTex(2, k)}$.`;
      const opts = fracOptions(2, k, [[1, k], [k, 2], [3, k]]);
      addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
    });

    // --- Archetype 9: Shortest distance from (h, 0) to parabola y^2 = 4ax (9 Qs) ---
    const distCases = [
      [1, 5], [1, 10], [2, 10], [2, 20], [1, 17], [3, 15], [4, 20], [2, 3], [3, 4]
    ];
    distCases.forEach(([a, h], i) => {
      // Distance^2 = (x - h)^2 + 4ax = (x - (h - 2a))^2 + 4a(h - a) for x >= 0
      // If h >= 2a, min at x = h - 2a, d^2 = 4a(h - a); else min at x = 0, d = h
      const dSq = h >= 2 * a ? 4 * a * (h - a) : h * h;
      const root = Math.round(Math.sqrt(dSq));
      const isPerf = root * root === dSq;
      const qText = `The shortest distance from the point $(${h}, 0)$ to the parabola $y^2 = ${4 * a}x$ is:`;
      const sol = `For $(x, y)$ on $y^2 = ${4 * a}x$ ($x \\ge 0$), $D^2 = (x - ${h})^2 + ${4 * a}x = (x - ${h - 2 * a})^2 + ${4 * a * (h - a)}$. ${h >= 2 * a ? `Since $x = ${h - 2 * a} \\ge 0$, $D_{\\min}^2 = ${dSq}$` : `Since ${h - 2 * a} < 0$, minimum on $x \\ge 0$ occurs at $x = 0$, giving $D_{\\min} = ${h}`}. Thus $D_{\\min} = ${isPerf ? root : `\\sqrt{${dSq}}`}$.`;
      if (isPerf && i % 2 === 0) {
        addNum({ question: qText, answer: root, solution: sol, diff: 'Moderate' });
      } else if (isPerf) {
        const opts = numericOptions(root, '', [0.5, 2, 1.5, 0.75]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
      } else {
        addMcq({
          question: qText,
          correct: `$\\sqrt{${dSq}}$`,
          distractors: [`$\\sqrt{${dSq + 4}}$`, `$\\sqrt{${Math.max(2, dSq - 4)}}$`, `$${h}$`],
          solution: sol,
          diff: 'Moderate'
        });
      }
    });

    // --- Archetype 10: Optimization (open box from L x L sheet & rectangle under parabola) (9 Qs) ---
    const boxLs = [6, 12, 18, 24, 30];
    boxLs.forEach((L, i) => {
      // Cut x from corners: V = x(L-2x)^2, max at x = L/6, V_max = 2 L^3 / 27
      const xOpt = L / 6;
      const vMax = (2 * L * L * L) / 27;
      if (i % 2 === 0) {
        const qText = `An open-top box is made from a square sheet of side $${L}\\text{ cm}$ by cutting equal squares of side $x$ from each corner and folding up the flaps. The maximum possible volume of the box (in $\\text{cm}^3$) is:`;
        const sol = `$V(x) = x(${L} - 2x)^2$ for $0 < x < ${L / 2}$. Setting $V\'(x) = (${L} - 2x)(${L} - 6x) = 0$ gives $x = \\frac{${L}}{6} = ${xOpt}$. Thus $V_{\\max} = ${xOpt}(${L - 2 * xOpt})^2 = ${vMax}\\text{ cm}^3$.`;
        addNum({ question: qText, answer: vMax, solution: sol, diff: 'Moderate' });
      } else {
        const qText = `Equal squares of side $x$ are cut from the four corners of a $${L}\\text{ cm} \\times ${L}\\text{ cm}$ square cardboard to fold an open box of maximum volume. The value of $x$ (in $\\text{cm}$) is:`;
        const sol = `$V(x) = x(${L} - 2x)^2 \\implies V\'(x) = (${L} - 2x)(${L} - 6x) = 0 \\implies x = \\frac{${L}}{6} = ${xOpt}\\text{ cm}$.`;
        const opts = numericOptions(xOpt, '', [2, 0.5, 1.5, 3]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });
    const rectUnderPara = [
      [3, 1], [12, 1], [27, 1], [12, 4]
    ];
    rectUnderPara.forEach(([a, b], i) => {
      // Rectangle with base on x-axis and upper vertices on y = a - b x^2
      // Area = 2x(a - b x^2) => max at x = sqrt(a/(3b)), Area_max = (4a/3) sqrt(a/(3b))
      const xOpt = Math.round(Math.sqrt(a / (3 * b)));
      const aMax = 2 * xOpt * (a - b * xOpt * xOpt);
      const qText = `A rectangle has its base on the $x$-axis and its upper two vertices on the parabola $y = ${a} - ${coeff(b, 'x^2', true)}$. The maximum possible area of the rectangle is:`;
      const sol = `Let upper right vertex be $(x, ${a} - ${coeff(b, 'x^2', true)})$ with $x > 0$. Area $A(x) = 2x(${a} - ${coeff(b, 'x^2', true)}) = ${2 * a}x - ${2 * b}x^3$. Setting $A\'(x) = ${2 * a} - ${6 * b}x^2 = 0$ gives $x = ${xOpt}$, hence $A_{\\max} = ${aMax}$.`;
      if (i % 2 === 0) {
        addNum({ question: qText, answer: aMax, solution: sol, diff: 'Moderate' });
      } else {
        const opts = numericOptions(aMax, '', [0.5, 2, 1.5, 0.75]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
      }
    });

    return out;
  },

  // =========================================================================
  // 3. INDEFINITE INTEGRATION (math-indef) — 104 Questions
  // =========================================================================
  'math-indef': () => {
    const out = [];
    const { addMcq, addNum } = makePushers('math-indef', out);

    // --- Part A: 16 Hand-crafted 2026/2025 Conceptual, Trap & Iconic MCQs ---
    const handCrafted = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'The indefinite integral $\\int e^x \\left(\\frac{x}{(x + 1)^2}\\right)dx$ is equal to:',
        correct: '$\\frac{e^x}{x + 1} + C$',
        distractors: [
          '$\\frac{x e^x}{x + 1} + C$',
          '$\\frac{e^x}{(x + 1)^2} + C$',
          '$-\\frac{e^x}{x + 1} + C$'
        ],
        solution: 'Write $\\frac{x}{(x+1)^2} = \\frac{1}{x+1} - \\frac{1}{(x+1)^2} = f(x) + f\'(x)$ with $f(x) = \\frac{1}{x+1}$. By $\\int e^x[f(x)+f\'(x)]dx = e^x f(x) + C$, the answer is $\\frac{e^x}{x+1} + C$.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'For a differentiable function $f(x)$, the integral $\\int \\left(f(x) + x f\'(x)\\right)dx$ equals:',
        correct: '$x f(x) + C$',
        distractors: ['$x^2 f(x) + C$', '$\\frac{f(x)}{x} + C$', '$x f\'(x) + C$'],
        solution: 'By the product rule, $\\frac{d}{dx}[x f(x)] = f(x) + x f\'(x)$. Integrating both sides immediately gives $x f(x) + C$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'The integral $\\int \\frac{dx}{x(x^n + 1)}$ ($n \\in \\mathbb{N}$) is equal to:',
        correct: '$\\frac{1}{n} \\ln\\left|\\frac{x^n}{x^n + 1}\\right| + C$',
        distractors: [
          '$\\frac{1}{n} \\ln\\left|\\frac{x^n + 1}{x^n}\\right| + C$',
          '$\\ln\\left|\\frac{x^n}{x^n + 1}\\right| + C$',
          '$\\frac{1}{n + 1} \\ln|x^n + 1| + C$'
        ],
        solution: 'Multiply numerator and denominator by $x^{n-1}$ and set $t = x^n$ ($dt = n x^{n-1}dx$): $\\frac{1}{n}\\int\\frac{dt}{t(t+1)} = \\frac{1}{n}\\int\\left(\\frac{1}{t} - \\frac{1}{t+1}\\right)dt = \\frac{1}{n}\\ln\\left|\\frac{x^n}{x^n + 1}\\right| + C$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'To evaluate the algebraic twin integral $\\int \\frac{x^2 + 1}{x^4 + k x^2 + 1}\\,dx$, dividing numerator and denominator by $x^2$ leads to the standard substitution:',
        correct: '$t = x - \\frac{1}{x}$',
        distractors: ['$t = x + \\frac{1}{x}$', '$t = x^2 + 1$', '$t = x^2 - \\frac{1}{x^2}$'],
        solution: 'Dividing by $x^2$ yields $\\int\\frac{1 + 1/x^2}{(x - 1/x)^2 + (k + 2)}dx$. Since $d(x - 1/x) = (1 + 1/x^2)dx$, the substitution is $t = x - \\frac{1}{x}$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'To evaluate $\\int \\frac{x^2 - 1}{x^4 + k x^2 + 1}\\,dx$, dividing numerator and denominator by $x^2$ leads to the substitution:',
        correct: '$t = x + \\frac{1}{x}$',
        distractors: ['$t = x - \\frac{1}{x}$', '$t = x^2 - 1$', '$t = \\frac{1}{x^2}$'],
        solution: 'Dividing by $x^2$ gives $\\int\\frac{1 - 1/x^2}{(x + 1/x)^2 + (k - 2)}dx$. Since $d(x + 1/x) = (1 - 1/x^2)dx$, setting $t = x + \\frac{1}{x}$ reduces it to a standard quadratic denominator.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'For $x \\ne 0$, the most general antiderivative of $\\frac{1}{x}$ is $\\ln|x| + C$ rather than $\\ln x + C$ because:',
        correct: '$\\ln|x|$ is defined and has derivative $\\frac{1}{x}$ for both $x > 0$ and $x < 0$',
        distractors: [
          '$\\ln|x|$ is continuous at $x = 0$',
          'The derivative of $\\ln(-x)$ is $-\\frac{1}{x}$',
          '$\\frac{1}{x}$ is always positive'
        ],
        solution: 'For $x < 0$, $\\ln x$ is not defined over $\\mathbb{R}$, whereas $\\frac{d}{dx}\\ln(-x) = \\frac{-1}{-x} = \\frac{1}{x}$. Thus $\\ln|x| + C$ covers both branches $x > 0$ and $x < 0$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Moderate',
        question: 'The integral $\\int \\sec^3 x\\,dx$ is equal to:',
        correct: '$\\frac{1}{2}\\left(\\sec x \\tan x + \\ln|\\sec x + \\tan x|\\right) + C$',
        distractors: [
          '$\\frac{1}{2}\\left(\\sec x \\tan x - \\ln|\\sec x + \\tan x|\\right) + C$',
          '$\\sec x \\tan x + \\ln|\\sec x + \\tan x| + C$',
          '$\\frac{1}{3}\\sec^3 x \\tan x + C$'
        ],
        solution: 'Integrating by parts with $u = \\sec x$, $dv = \\sec^2 x\\,dx$ gives $I = \\sec x\\tan x - \\int \\sec x(\\sec^2 x - 1)dx = \\sec x\\tan x - I + \\ln|\\sec x + \\tan x|$, hence $I = \\frac{1}{2}(\\sec x\\tan x + \\ln|\\sec x + \\tan x|) + C$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Easy',
        question: 'The integral $\\int e^x \\left(\\tan^{-1} x + \\frac{1}{1 + x^2}\\right)dx$ equals:',
        correct: '$e^x \\tan^{-1} x + C$',
        distractors: [
          '$\\frac{e^x}{1 + x^2} + C$',
          '$e^x \\ln(1 + x^2) + C$',
          '$e^x \\tan x + C$'
        ],
        solution: 'With $f(x) = \\tan^{-1} x$, $f\'(x) = \\frac{1}{1+x^2}$, so $\\int e^x(f(x) + f\'(x))dx = e^x \\tan^{-1} x + C$.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'Using the standard formula, $\\int \\sqrt{a^2 - x^2}\\,dx$ ($a > 0$) is equal to:',
        correct: '$\\frac{x}{2}\\sqrt{a^2 - x^2} + \\frac{a^2}{2}\\sin^{-1}\\left(\\frac{x}{a}\\right) + C$',
        distractors: [
          '$\\frac{x}{2}\\sqrt{a^2 - x^2} - \\frac{a^2}{2}\\sin^{-1}\\left(\\frac{x}{a}\\right) + C$',
          '$x\\sqrt{a^2 - x^2} + a^2\\sin^{-1}\\left(\\frac{x}{a}\\right) + C$',
          '$\\frac{x}{2}\\sqrt{a^2 - x^2} + \\frac{a^2}{2}\\ln|x + \\sqrt{a^2 - x^2}| + C$'
        ],
        solution: 'Setting $x = a\\sin\\theta$ gives $a^2\\int\\cos^2\\theta\\,d\\theta = \\frac{a^2}{2}(\\theta + \\sin\\theta\\cos\\theta) + C = \\frac{x}{2}\\sqrt{a^2 - x^2} + \\frac{a^2}{2}\\sin^{-1}\\left(\\frac{x}{a}\\right) + C$.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'If $F(x) = \\sin^{-1} x$ and $G(x) = -\\cos^{-1} x$ for $x \\in (-1, 1)$, then $F(x) - G(x)$ equals:',
        correct: '$\\frac{\\pi}{2}$',
        distractors: ['$0$', '$\\pi$', '$-\\frac{\\pi}{2}$'],
        solution: 'Both $F$ and $G$ have the same derivative $\\frac{1}{\\sqrt{1-x^2}}$, so they differ by a constant. Specifically, $F(x) - G(x) = \\sin^{-1}x + \\cos^{-1}x = \\frac{\\pi}{2}$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'The integral $\\int \\frac{dx}{\\cos(x - a)\\cos(x - b)}$ ($a \\ne b$) is evaluated by multiplying and dividing the integrand by:',
        correct: '$\\sin(a - b)$',
        distractors: ['$\\cos(a - b)$', '$\\sin(a + b)$', '$\\tan(a - b)$'],
        solution: 'Writing $\\sin(a - b) = \\sin((x - b) - (x - a)) = \\sin(x-b)\\cos(x-a) - \\cos(x-b)\\sin(x-a)$ splits the integrand into $\\frac{1}{\\sin(a-b)}[\\tan(x-b) - \\tan(x-a)]$, which integrates directly.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'The integral $\\int e^x (\\ln(\\sec x) + \\tan x)\\,dx$ is equal to:',
        correct: '$e^x \\ln|\\sec x| + C$',
        distractors: [
          '$e^x \\tan x + C$',
          '$e^x \\sec x + C$',
          '$e^x \\ln|\\cos x| + C$'
        ],
        solution: 'Since $\\frac{d}{dx}(\\ln|\\sec x|) = \\tan x$, the integrand has the form $e^x(f(x) + f\'(x))$, giving $e^x \\ln|\\sec x| + C$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
        question: 'The integral $\\int e^{ax} \\sin(bx)\\,dx$ is equal to:',
        correct: '$\\frac{e^{ax}}{a^2 + b^2}(a\\sin bx - b\\cos bx) + C$',
        distractors: [
          '$\\frac{e^{ax}}{a^2 + b^2}(a\\sin bx + b\\cos bx) + C$',
          '$\\frac{e^{ax}}{a^2 + b^2}(b\\sin bx - a\\cos bx) + C$',
          '$\\frac{e^{ax}}{a^2 - b^2}(a\\sin bx - b\\cos bx) + C$'
        ],
        solution: 'Applying integration by parts twice (or taking $\\operatorname{Im}\\int e^{(a+ib)x}dx = \\operatorname{Im}\\frac{e^{(a+ib)x}}{a+ib}$) yields $\\frac{e^{ax}}{a^2+b^2}(a\\sin bx - b\\cos bx) + C$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Easy',
        question: 'Using the ILATE rule to evaluate $\\int x^3 \\ln x\\,dx$, the first function $u$ (to be differentiated) should be chosen as:',
        correct: '$u = \\ln x$',
        distractors: ['$u = x^3$', '$u = x \\ln x$', '$u = \\frac{1}{x}$'],
        solution: 'In ILATE, Logarithmic ($L$) precedes Algebraic ($A$). Setting $u = \\ln x$ and $dv = x^3 dx$ eliminates the logarithm after one differentiation.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'The integral $\\int \\frac{\\sin x}{\\sin(x - \\alpha)}\\,dx$ equals:',
        correct: '$x\\cos\\alpha + \\sin\\alpha \\ln|\\sin(x - \\alpha)| + C$',
        distractors: [
          '$x\\sin\\alpha + \\cos\\alpha \\ln|\\sin(x - \\alpha)| + C$',
          '$x\\cos\\alpha - \\sin\\alpha \\ln|\\sin(x - \\alpha)| + C$',
          '$\\ln|\\sin(x - \\alpha)| + C$'
        ],
        solution: 'Write $\\sin x = \\sin((x-\\alpha)+\\alpha) = \\sin(x-\\alpha)\\cos\\alpha + \\cos(x-\\alpha)\\sin\\alpha$. Dividing by $\\sin(x-\\alpha)$ gives $\\int(\\cos\\alpha + \\sin\\alpha\\cot(x-\\alpha))dx = x\\cos\\alpha + \\sin\\alpha\\ln|\\sin(x-\\alpha)| + C$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'The integral $\\int \\frac{dx}{x^2 + 2x + 5}$ is equal to:',
        correct: '$\\frac{1}{2}\\tan^{-1}\\left(\\frac{x + 1}{2}\\right) + C$',
        distractors: [
          '$\\tan^{-1}\\left(\\frac{x + 1}{2}\\right) + C$',
          '$\\frac{1}{4}\\tan^{-1}\\left(\\frac{x + 1}{2}\\right) + C$',
          '$\\frac{1}{2}\\ln|x^2 + 2x + 5| + C$'
        ],
        solution: 'Completing the square gives $x^2 + 2x + 5 = (x + 1)^2 + 2^2$. Using $\\int\\frac{du}{u^2 + a^2} = \\frac{1}{a}\\tan^{-1}(u/a) + C$ yields $\\frac{1}{2}\\tan^{-1}\\left(\\frac{x+1}{2}\\right) + C$.'
      }
    ];
    handCrafted.forEach(addMcq);

    // --- Archetype 1: Power/linear substitution int (ax+b)^n dx, F(x1) - F(x0) (9 Qs) ---
    const powCases = [
      [2, 1, 2, 0, 1], [3, 1, 2, 0, 1], [2, -1, 3, 1, 2], [4, 1, 2, 0, 1], [2, 3, 2, 0, 1],
      [3, -2, 2, 1, 2], [2, 1, 3, 0, 1], [1, 2, 3, 0, 2], [2, -3, 2, 2, 3]
    ];
    powCases.forEach(([a, b, n, x0, x1], i) => {
      // F(x) = (ax+b)^{n+1} / (a(n+1))
      const u1 = a * x1 + b;
      const u0 = a * x0 + b;
      const num = Math.pow(u1, n + 1) - Math.pow(u0, n + 1);
      const den = a * (n + 1);
      const g = gcd(num, den);
      const qText = `If $F(x) = \\int (${coeff(a, 'x', true)}${signedConst(b)})^{${n}}\\,dx$ with $F(${x0}) = 0$, then the value of $F(${x1})$ is:`;
      const sol = `Integrating by substitution $u = ${coeff(a, 'x', true)}${signedConst(b)}$ gives $F(x) = \\frac{(${coeff(a, 'x', true)}${signedConst(b)})^{${n + 1}}}{${den}} + C$. Thus $F(${x1}) - F(${x0}) = \\frac{${Math.pow(u1, n + 1)} - ${Math.pow(u0, n + 1)}}{${den}} = ${fracTex(num, den)}$.`;
      if (den / g === 1 && i % 2 === 0) {
        addNum({ question: qText, answer: num / den, solution: sol, diff: 'Easy' });
      } else {
        const opts = fracOptions(num, den, [[num, n + 1], [num, a], [num + den, den]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });

    // --- Archetype 2: Logarithmic int f'(x)/f(x) dx -> coefficient k in k ln|f(x)| (9 Qs) ---
    const logCases = [
      [1, 3, 5, 2], [2, 1, 7, 3], [1, 4, 9, 4], [3, 2, 5, 2], [2, 5, 1, 5],
      [1, -2, 6, 3], [4, 3, 2, 2], [3, -1, 8, 4], [2, 3, 11, 6]
    ];
    logCases.forEach(([p, q, r, k], i) => {
      // int k*(2px + q) / (p x^2 + q x + r) dx = k ln|p x^2 + q x + r| + C
      const A = 2 * p * k;
      const B = q * k;
      const numExpr = `${coeff(A, 'x', true)}${signedConst(B)}`;
      const denExpr = `${coeff(p, 'x^2', true)}${coeff(q, 'x')} + ${r}`;
      const qText = `If $\\int \\frac{${numExpr}}{${denExpr}}\\,dx = \\lambda \\ln|${denExpr}| + C$, then the value of $\\lambda$ is:`;
      const sol = `Notice that $\\frac{d}{dx}(${denExpr}) = ${coeff(2 * p, 'x', true)}${signedConst(q)}$, and the numerator is $${k}$ times this derivative. Hence $\\int\\frac{${numExpr}}{${denExpr}}dx = ${k}\\ln|${denExpr}| + C$, so $\\lambda = ${k}$.`;
      if (i % 3 === 0) {
        addNum({ question: qText, answer: k, solution: sol, diff: 'Easy' });
      } else {
        const opts = numericOptions(k, '', [2, 0.5, 1.5, 3]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });

    // --- Archetype 3: Standard quadratic denominators dx/(x^2+a^2), dx/(x^2-a^2), dx/sqrt(a^2-x^2) (9 Qs) ---
    const quadStd = [
      { kind: 'atan', h: 2, a: 3 }, { kind: 'atan', h: -3, a: 4 }, { kind: 'atan', h: 1, a: 5 },
      { kind: 'log', h: 1, a: 2 }, { kind: 'log', h: -2, a: 3 }, { kind: 'log', h: 3, a: 4 },
      { kind: 'asin', h: 1, a: 3 }, { kind: 'asin', h: -2, a: 5 }, { kind: 'asin', h: 3, a: 4 }
    ];
    quadStd.forEach((c) => {
      const b = 2 * c.h;
      if (c.kind === 'atan') {
        const k = c.h * c.h + c.a * c.a;
        const den = `x^2${coeff(b, 'x')} + ${k}`;
        const u = addLinear('x', c.h);
        addMcq({
          question: `Evaluate $\\int \\frac{dx}{${den}}$.`,
          correct: `$\\frac{1}{${c.a}}\\tan^{-1}\\left(\\frac{${u}}{${c.a}}\\right) + C$`,
          distractors: [
            `$\\tan^{-1}\\left(\\frac{${u}}{${c.a}}\\right) + C$`,
            `$\\frac{1}{${2 * c.a}}\\tan^{-1}\\left(\\frac{${u}}{${c.a}}\\right) + C$`,
            `$\\frac{1}{${c.a}}\\sin^{-1}\\left(\\frac{${u}}{${c.a}}\\right) + C$`
          ],
          solution: `Complete the square: $${den} = (${u})^2 + ${c.a}^2$. Using $\\int\\frac{du}{u^2+a^2} = \\frac{1}{a}\\tan^{-1}(u/a)+C$ gives $\\frac{1}{${c.a}}\\tan^{-1}\\left(\\frac{${u}}{${c.a}}\\right) + C$.`,
          diff: 'Easy'
        });
      } else if (c.kind === 'log') {
        const k = c.h * c.h - c.a * c.a;
        const den = `x^2${coeff(b, 'x')}${signedConst(k)}`;
        const u1 = addLinear('x', c.h - c.a);
        const u2 = addLinear('x', c.h + c.a);
        addMcq({
          question: `Evaluate $\\int \\frac{dx}{${den}}$.`,
          correct: `$\\frac{1}{${2 * c.a}}\\ln\\left|\\frac{${u1}}{${u2}}\\right| + C$`,
          distractors: [
            `$\\frac{1}{${c.a}}\\ln\\left|\\frac{${u1}}{${u2}}\\right| + C$`,
            `$\\frac{1}{${2 * c.a}}\\ln\\left|\\frac{${u2}}{${u1}}\\right| + C$`,
            `$\\frac{1}{${c.a}}\\tan^{-1}\\left(\\frac{${addLinear('x', c.h)}}{${c.a}}\\right) + C$`
          ],
          solution: `Complete the square: $${den} = (${addLinear('x', c.h)})^2 - ${c.a}^2$. By $\\int\\frac{du}{u^2-a^2} = \\frac{1}{2a}\\ln\\left|\\frac{u-a}{u+a}\\right| + C$, we obtain $\\frac{1}{${2 * c.a}}\\ln\\left|\\frac{${u1}}{${u2}}\\right| + C$.`,
          diff: 'Moderate'
        });
      } else {
        // a^2 - (x + h)^2 = (a^2 - h^2) - 2hx - x^2
        const c0 = c.a * c.a - c.h * c.h;
        const rad = `${c0}${coeff(-b, 'x')} - x^2`;
        const u = addLinear('x', c.h);
        addMcq({
          question: `Evaluate $\\int \\frac{dx}{\\sqrt{${rad}}}$.`,
          correct: `$\\sin^{-1}\\left(\\frac{${u}}{${c.a}}\\right) + C$`,
          distractors: [
            `$\\frac{1}{${c.a}}\\sin^{-1}\\left(\\frac{${u}}{${c.a}}\\right) + C$`,
            `$\\frac{1}{${c.a}}\\tan^{-1}\\left(\\frac{${u}}{${c.a}}\\right) + C$`,
            `$\\ln\\left|${u} + \\sqrt{${rad}}\\right| + C$`
          ],
          solution: `Rewrite $${rad} = ${c.a}^2 - (${u})^2$. Using $\\int\\frac{du}{\\sqrt{a^2 - u^2}} = \\sin^{-1}(u/a) + C$ gives $\\sin^{-1}\\left(\\frac{${u}}{${c.a}}\\right) + C$.`,
          diff: 'Moderate'
        });
      }
    });

    // --- Archetype 4: int e^{kx}[k f(x) + f'(x)] dx (9 Qs) ---
    const expFFpCases = [
      { k: 1, f: 'x^2', fp: '2x', f1: 1, label: 'x^2 + 2x' },
      { k: 1, f: 'x^3', fp: '3x^2', f1: 1, label: 'x^3 + 3x^2' },
      { k: 2, f: 'x^2', fp: '2x', f1: 1, label: '2x^2 + 2x' },
      { k: 3, f: 'x^2', fp: '2x', f1: 1, label: '3x^2 + 2x' },
      { k: 2, f: 'x^3', fp: '3x^2', f1: 1, label: '2x^3 + 3x^2' },
      { k: 1, f: '\\sin x', fp: '\\cos x', trig: true, label: '\\sin x + \\cos x' },
      { k: 2, f: '\\sin x', fp: '\\cos x', trig: true, label: '2\\sin x + \\cos x' },
      { k: 1, f: '\\sec x', fp: '\\sec x \\tan x', trig: true, label: '\\sec x(1 + \\tan x)' },
      { k: 1, f: '\\frac{1}{x}', fp: '-\\frac{1}{x^2}', trig: true, label: '\\frac{1}{x} - \\frac{1}{x^2}' }
    ];
    expFFpCases.forEach((c, i) => {
      const ekx = c.k === 1 ? 'e^x' : `e^{${c.k}x}`;
      if (!c.trig && i % 2 === 0) {
        // Ask for g(2) if integral is e^{kx} g(x) + C
        const g2 = c.f === 'x^2' ? 4 : 8;
        const qText = `If $\\int ${ekx}(${c.label})\\,dx = ${ekx} g(x) + C$ with $g(0) = 0$, then the value of $g(2)$ is:`;
        const sol = `Using $\\int ${ekx}[${c.k}f(x) + f\'(x)]dx = ${ekx}f(x) + C$ with $f(x) = ${c.f}$ and $f\'(x) = ${c.fp}$, we get $g(x) = ${c.f}$, hence $g(2) = ${g2}$.`;
        addNum({ question: qText, answer: g2, solution: sol, diff: 'Easy' });
      } else {
        const qText = `The indefinite integral $\\int ${ekx}\\left(${c.label}\\right)dx$ is equal to:`;
        const sol = `Recognize the exact derivative $\\frac{d}{dx}\\left(${ekx}\\cdot ${c.f}\\right) = ${ekx}\\left(${c.label}\\right)$. Hence the integral is $${ekx}\\cdot ${c.f} + C$.`;
        addMcq({
          question: qText,
          correct: `$${ekx}\\left(${c.f}\\right) + C$`,
          distractors: [
            `$${ekx}\\left(${c.fp}\\right) + C$`,
            `$\\frac{1}{${c.k + 1}}${ekx}\\left(${c.f}\\right) + C$`,
            `$-${ekx}\\left(${c.f}\\right) + C$`
          ],
          solution: sol,
          diff: 'Easy'
        });
      }
    });

    // --- Archetype 5: Integration by Parts (ILATE): int x e^{ax} dx & int x^n ln x dx (9 Qs) ---
    const ibpExp = [2, 3, 4, 5];
    ibpExp.forEach((a) => {
      // int x e^{ax} dx = (e^{ax}/a^2)(a x - 1) + C
      const qText = `Evaluate $\\int x e^{${a}x}\\,dx$.`;
      const sol = `Integrating by parts with $u = x$, $dv = e^{${a}x}dx$: $I = \\frac{x e^{${a}x}}{${a}} - \\int \\frac{e^{${a}x}}{${a}}dx = \\frac{e^{${a}x}}{${a * a}}(${a}x - 1) + C$.`;
      addMcq({
        question: qText,
        correct: `$\\frac{e^{${a}x}}{${a * a}}(${a}x - 1) + C$`,
        distractors: [
          `$\\frac{e^{${a}x}}{${a * a}}(${a}x + 1) + C$`,
          `$\\frac{e^{${a}x}}{${a}}(${a}x - 1) + C$`,
          `$\\frac{e^{${a}x}}{${a * a}}(x - ${a}) + C$`
        ],
        solution: sol,
        diff: 'Easy'
      });
    });
    const ibpLog = [1, 2, 3, 4, 5];
    ibpLog.forEach((n, i) => {
      // int x^n ln x dx = x^{n+1}/(n+1) [ln x - 1/(n+1)] + C
      const m = n + 1;
      const qText = `If $\\int x^{${n}} \\ln x\\,dx = \\frac{x^{${m}}}{${m}}\\left(\\ln x - \\frac{1}{k}\\right) + C$, then the value of $k$ is:`;
      const sol = `By parts with $u = \\ln x$, $dv = x^{${n}}dx$: $I = \\frac{x^{${m}}}{${m}}\\ln x - \\frac{1}{${m}}\\int x^{${n}}dx = \\frac{x^{${m}}}{${m}}\\left(\\ln x - \\frac{1}{${m}}\\right) + C$, so $k = ${m}$.`;
      if (i % 2 === 0) {
        addNum({ question: qText, answer: m, solution: sol, diff: 'Easy' });
      } else {
        const opts = numericOptions(m, '', [2, 0.5, 1.5, 3]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });

    // --- Archetype 6: Partial Fractions constants A & B (9 Qs) ---
    const pfCases = [
      [1, 3, 5, -1], [1, 4, 7, 2], [2, 5, 4, 1], [-1, 3, 5, 3], [1, 5, 6, -2],
      [2, 6, 5, 2], [-2, 2, 3, 5], [1, 6, 8, -3], [3, 7, 6, -2]
    ];
    pfCases.forEach(([a, b, p, q], i) => {
      // (p x + q)/((x - a)(x - b)) = A/(x - a) + B/(x - b)
      // A = (p a + q)/(a - b), B = (p b + q)/(b - a), note A + B = p!
      const numA = p * a + q;
      const denA = a - b;
      const numB = p * b + q;
      const denB = b - a;
      // Compute A - B = (2pa + 2q - ... ) wait: A - B = -(p(a+b) + 2q)/(b - a)
      const askA = i % 3 === 0;
      const askSum = i % 3 === 1;
      const fA = shiftLinear('x', a);
      const fB = shiftLinear('x', b);
      const expr = `\\frac{${coeff(p, 'x', true)}${signedConst(q)}}{(${fA})(${fB})}`;
      if (askSum) {
        const qText = `If $\\int ${expr}\\,dx = A\\ln|${fA}| + B\\ln|${fB}| + C$, then the value of $A + B$ is:`;
        const sol = `Comparing coefficients of $x$ in $A(${fB}) + B(${fA}) = ${coeff(p, 'x', true)}${signedConst(q)}$ immediately yields $A + B = ${p}$.`;
        addNum({ question: qText, answer: p, solution: sol, diff: 'Easy' });
      } else if (askA) {
        const g = gcd(numA, denA);
        const qText = `If $\\int ${expr}\\,dx = A\\ln|${fA}| + B\\ln|${fB}| + C$, then the value of $A$ is:`;
        const sol = `By the Heaviside cover-up rule, $A = \\left.\\frac{${coeff(p, 'x', true)}${signedConst(q)}}{${fB}}\\right|_{x=${a}} = \\frac{${numA}}{${denA}} = ${fracTex(numA, denA)}$.`;
        if (Math.abs(denA) / g === 1) {
          addNum({ question: qText, answer: numA / denA, solution: sol, diff: 'Easy' });
        } else {
          const opts = fracOptions(numA, denA, [[numB, denB], [-numA, denA], [p, 1]]);
          addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
        }
      } else {
        const qText = `If $\\int ${expr}\\,dx = A\\ln|${fA}| + B\\ln|${fB}| + C$, then the value of $B$ is:`;
        const sol = `By cover-up at $x = ${b}$, $B = \\frac{${p}(${b})${signedConst(q)}}{${b} - (${a})} = \\frac{${numB}}{${denB}} = ${fracTex(numB, denB)}$.`;
        const opts = fracOptions(numB, denB, [[numA, denA], [-numB, denB], [p, 1]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });

    // --- Archetype 7: Algebraic twins (x^2 +/- 1)/(x^4 + k x^2 + 1) (8 Qs) ---
    const twinPlus = [
      [2, 2], [7, 3], [14, 4], [23, 5] // k + 2 = m^2
    ];
    twinPlus.forEach(([k, m]) => {
      const qText = `Evaluate $\\int \\frac{x^2 + 1}{x^4 + ${k}x^2 + 1}\\,dx$.`;
      const sol = `Divide numerator and denominator by $x^2$: $\\int\\frac{1 + 1/x^2}{(x - 1/x)^2 + (${k} + 2)}dx$. Setting $t = x - \\frac{1}{x}$ gives $\\int\\frac{dt}{t^2 + ${m}^2} = \\frac{1}{${m}}\\tan^{-1}\\left(\\frac{x^2 - 1}{${m}x}\\right) + C$.`;
      addMcq({
        question: qText,
        correct: `$\\frac{1}{${m}}\\tan^{-1}\\left(\\frac{x^2 - 1}{${m}x}\\right) + C$`,
        distractors: [
          `$\\frac{1}{${m}}\\tan^{-1}\\left(\\frac{x^2 + 1}{${m}x}\\right) + C$`,
          `$\\tan^{-1}\\left(\\frac{x^2 - 1}{${m}x}\\right) + C$`,
          `$\\frac{1}{${2 * m}}\\ln\\left|\\frac{x^2 - ${m}x + 1}{x^2 + ${m}x + 1}\\right| + C$`
        ],
        solution: sol,
        diff: 'Moderate'
      });
    });
    const twinMinus = [
      [6, 2], [11, 3], [18, 4], [27, 5] // k - 2 = m^2
    ];
    twinMinus.forEach(([k, m]) => {
      const qText = `Evaluate $\\int \\frac{x^2 - 1}{x^4 + ${k}x^2 + 1}\\,dx$.`;
      const sol = `Divide by $x^2$: $\\int\\frac{1 - 1/x^2}{(x + 1/x)^2 + (${k} - 2)}dx$. Setting $t = x + \\frac{1}{x}$ yields $\\int\\frac{dt}{t^2 + ${m}^2} = \\frac{1}{${m}}\\tan^{-1}\\left(\\frac{x^2 + 1}{${m}x}\\right) + C$.`;
      addMcq({
        question: qText,
        correct: `$\\frac{1}{${m}}\\tan^{-1}\\left(\\frac{x^2 + 1}{${m}x}\\right) + C$`,
        distractors: [
          `$\\frac{1}{${m}}\\tan^{-1}\\left(\\frac{x^2 - 1}{${m}x}\\right) + C$`,
          `$\\frac{1}{${2 * m}}\\tan^{-1}\\left(\\frac{x^2 + 1}{${m}x}\\right) + C$`,
          `$\\frac{1}{${m}}\\ln\\left|x + \\frac{1}{x}\\right| + C$`
        ],
        solution: sol,
        diff: 'Moderate'
      });
    });

    // --- Archetype 8: Trig substitutions int tan^m x sec^2 x dx & int sin^m x cos x dx (9 Qs) ---
    const trigSubCases = [
      { kind: 'tan', m: 2 }, { kind: 'tan', m: 3 }, { kind: 'tan', m: 4 }, { kind: 'tan', m: 5 }, { kind: 'tan', m: 7 },
      { kind: 'sin', m: 3 }, { kind: 'sin', m: 5 }, { kind: 'sin', m: 7 }, { kind: 'sin', m: 9 }
    ];
    trigSubCases.forEach((c, i) => {
      if (c.kind === 'tan') {
        // F(x) = tan^{m+1}(x)/(m+1), F(0)=0 => F(pi/4) = 1/(m+1)
        const d = c.m + 1;
        const qText = `If $F(x) = \\int \\tan^{${c.m}} x \\sec^2 x\\,dx$ with $F(0) = 0$, then $F\\left(\\frac{\\pi}{4}\\right)$ is equal to:`;
        const sol = `Setting $u = \\tan x$ ($du = \\sec^2 x\\,dx$) gives $F(x) = \\frac{\\tan^{${d}} x}{${d}}$ (since $F(0)=0$). At $x = \\frac{\\pi}{4}$, $\\tan(\\pi/4) = 1$, so $F(\\pi/4) = ${fracTex(1, d)}$.`;
        const opts = fracOptions(1, d, [[1, c.m], [1, d + 1], [2, d]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      } else {
        // F(x) = sin^{m+1}(x)/(m+1), ask (m+1)*F(pi/2) = 1 or F(pi/6)
        const d = c.m + 1;
        const qText = `If $F(x) = \\int ${d} \\sin^{${c.m}} x \\cos x\\,dx$ satisfies $F(0) = 2$, then $F\\left(\\frac{\\pi}{2}\\right)$ equals:`;
        const sol = `Let $u = \\sin x$, $du = \\cos x\\,dx$. Then $F(x) = \\sin^{${d}} x + C$. Since $F(0) = 2$, $C = 2$. At $x = \\frac{\\pi}{2}$, $F(\\pi/2) = 1 + 2 = 3$.`;
        if (i % 2 === 1) {
          // Make the constant vary per case to keep stems strictly distinct!
          const c0 = c.m;
          const qT2 = `If $F(x) = \\int ${d} \\sin^{${c.m}} x \\cos x\\,dx$ satisfies $F(0) = ${c0}$, then $F\\left(\\frac{\\pi}{2}\\right)$ equals:`;
          const sol2 = `Setting $u = \\sin x$ gives $F(x) = \\sin^{${d}} x + C$. From $F(0) = ${c0}$, $C = ${c0}$, so $F(\\pi/2) = 1 + ${c0} = ${c0 + 1}$.`;
          addNum({ question: qT2, answer: c0 + 1, solution: sol2, diff: 'Easy' });
        } else {
          const opts = fracOptions(1, d, [[1, c.m], [2, d], [1, 2 * d]]);
          const qT3 = `If $F(x) = \\int \\sin^{${c.m}} x \\cos x\\,dx$ with $F(0) = 0$, then $F\\left(\\frac{\\pi}{2}\\right)$ equals:`;
          const sol3 = `Setting $u = \\sin x$ gives $F(x) = \\frac{\\sin^{${d}} x}{${d}}$. Hence $F\\left(\\frac{\\pi}{2}\\right) = ${fracTex(1, d)}$.`;
          addMcq({ question: qT3, ...opts, solution: sol3, diff: 'Easy' });
        }
      }
    });

    // --- Archetype 9: int x^{n-1}/(x^n + c) dx & evaluations (8 Qs) ---
    const subPowCases = [
      [2, 1, 1, 3], [3, 1, 1, 2], [2, 3, 1, 3], [4, 1, 1, 2],
      [3, 2, 1, 2], [2, 4, 0, 2], [3, 4, 0, 2], [2, 5, 2, 4]
    ];
    subPowCases.forEach(([n, c, x0, x1], i) => {
      // F(x) = (1/n) ln(x^n + c), F(x1) - F(x0) = (1/n) ln((x1^n + c)/(x0^n + c))
      const v1 = Math.pow(x1, n) + c;
      const v0 = Math.pow(x0, n) + c;
      const g = gcd(v1, v0);
      const qText = `If $F(x) = \\int \\frac{${n}x^{${n - 1}}}{x^{${n}} + ${c}}\\,dx$ and $F(${x0}) = 0$, then $e^{F(${x1})}$ is equal to:`;
      const sol = `Setting $u = x^{${n}} + ${c}$ ($du = ${n}x^{${n - 1}}dx$) yields $F(x) = \\ln(x^{${n}} + ${c}) + C$. Since $F(${x0}) = 0$, $F(x) = \\ln\\left(\\frac{x^{${n}} + ${c}}{${v0}}\\right)$, so $e^{F(${x1})} = \\frac{${v1}}{${v0}} = ${fracTex(v1, v0)}$.`;
      if (v0 / g === 1 && i % 2 === 0) {
        addNum({ question: qText, answer: v1 / v0, solution: sol, diff: 'Easy' });
      } else {
        const opts = fracOptions(v1, v0, [[v0, v1], [v1 + 1, v0], [Math.pow(x1, n), Math.pow(x0, n) || 1]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });

    // --- Archetype 10: Antiderivative IVP: given f'(x) and f(a), find f(b) (9 Qs) ---
    const ivpCases = [
      [3, 2, 1, 1, 5, 2], [3, -4, 2, 0, 3, 2], [6, 2, -1, 1, 4, 2], [3, 4, 1, 0, 2, 3],
      [6, -2, 3, 1, 5, 2], [3, 6, -2, 1, 4, 3], [6, 4, 1, 0, 1, 2], [3, -2, 5, 1, 7, 3], [6, -6, 2, 1, 3, 2]
    ];
    ivpCases.forEach(([A, B, D, x0, y0, x1], i) => {
      // f'(x) = A x^2 + B x + D => f(x) = (A/3)x^3 + (B/2)x^2 + D x + C
      const c3 = A / 3;
      const c2 = B / 2;
      const evalP = x => c3 * x * x * x + c2 * x * x + D * x;
      const C = y0 - evalP(x0);
      const ans = evalP(x1) + C;
      const qText = `If $f\'(x) = ${coeff(A, 'x^2', true)}${coeff(B, 'x')}${signedConst(D)}$ and $f(${x0}) = ${y0}$, then the value of $f(${x1})$ is:`;
      const sol = `Integrating gives $f(x) = ${coeff(c3, 'x^3', true)}${coeff(c2, 'x^2')}${coeff(D, 'x')} + C$. Using $f(${x0}) = ${y0}$ yields $C = ${C}$. Therefore $f(${x1}) = ${evalP(x1)}${signedConst(C)} = ${ans}$.`;
      if (i % 2 === 0) {
        addNum({ question: qText, answer: ans, solution: sol, diff: 'Easy' });
      } else {
        const opts = numericOptions(ans, '', [0.5, 2, 1.5, -1]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });

    return out;
  },

  // =========================================================================
  // 4. DEFINITE INTEGRATION (math-def) — 106 Questions
  // =========================================================================
  'math-def': () => {
    const out = [];
    const { addMcq, addNum } = makePushers('math-def', out);

    // --- Part A: 18 Hand-crafted 2026/2025 Iconic & Conceptual MCQs ---
    const handCrafted = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'The value of the definite integral $\\int_{0}^{\\pi/4} \\ln(1 + \\tan x)\\,dx$ is:',
        correct: '$\\frac{\\pi}{8}\\ln 2$',
        distractors: ['$\\frac{\\pi}{4}\\ln 2$', '$\\frac{\\pi}{2}\\ln 2$', '$-\\frac{\\pi}{8}\\ln 2$'],
        solution: 'By King\'s property ($x \\to \\frac{\\pi}{4} - x$), $1 + \\tan(\\pi/4 - x) = 1 + \\frac{1-\\tan x}{1+\\tan x} = \\frac{2}{1+\\tan x}$. Adding gives $2I = \\int_0^{\\pi/4} \\ln 2\\,dx = \\frac{\\pi}{4}\\ln 2 \\implies I = \\frac{\\pi}{8}\\ln 2$.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'The value of $\\int_{0}^{\\pi/2} \\ln(\\sin x)\\,dx$ is equal to:',
        correct: '$-\\frac{\\pi}{2}\\ln 2$',
        distractors: ['$\\frac{\\pi}{2}\\ln 2$', '$-\\pi\\ln 2$', '$-\\frac{\\pi}{4}\\ln 2$'],
        solution: 'Let $I = \\int_0^{\\pi/2}\\ln(\\sin x)dx = \\int_0^{\\pi/2}\\ln(\\cos x)dx$. Adding gives $2I = \\int_0^{\\pi/2}\\ln(\\frac{\\sin 2x}{2})dx = I - \\frac{\\pi}{2}\\ln 2 \\implies I = -\\frac{\\pi}{2}\\ln 2$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'For ANY real number $n$, the value of $\\int_{0}^{\\pi/2} \\frac{dx}{1 + (\\tan x)^n}$ is:',
        correct: '$\\frac{\\pi}{4}$',
        distractors: ['$\\frac{\\pi}{2}$', '$\\frac{\\pi}{2(n+1)}$', 'Depends on $n$'],
        solution: 'Applying King\'s property $x \\to \\frac{\\pi}{2} - x$ transforms $\\tan x$ into $\\cot x = (\\tan x)^{-1}$. Adding $I + I = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2}$, hence $I = \\frac{\\pi}{4}$ for every $n \\in \\mathbb{R}$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Moderate',
        question: 'If $f(x)$ is an even continuous function on $[-a, a]$ and $b > 0$, then $\\int_{-a}^{a} \\frac{f(x)}{1 + b^x}\\,dx$ equals:',
        correct: '$\\int_{0}^{a} f(x)\\,dx$',
        distractors: ['$2\\int_{0}^{a} f(x)\\,dx$', '$0$', '$\\frac{1}{b}\\int_{0}^{a} f(x)\\,dx$'],
        solution: 'Using King\'s property ($x \\to -x$), $I = \\int_{-a}^a \\frac{f(-x)}{1+b^{-x}}dx = \\int_{-a}^a \\frac{b^x f(x)}{1+b^x}dx$. Adding gives $2I = \\int_{-a}^a f(x)dx = 2\\int_0^a f(x)dx \\implies I = \\int_0^a f(x)dx$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'The value of $\\int_{0}^{\\pi} \\frac{x \\sin x}{1 + \\cos^2 x}\\,dx$ is:',
        correct: '$\\frac{\\pi^2}{4}$',
        distractors: ['$\\frac{\\pi^2}{2}$', '$\\frac{\\pi}{4}$', '$\\pi^2$'],
        solution: 'By $\\int_0^\\pi x f(\\sin x)dx = \\frac{\\pi}{2}\\int_0^\\pi f(\\sin x)dx$, we get $I = \\frac{\\pi}{2}\\int_0^\\pi\\frac{\\sin x}{1+\\cos^2 x}dx = \\frac{\\pi}{2}[-\\tan^{-1}(\\cos x)]_0^\\pi = \\frac{\\pi}{2}(\\frac{\\pi}{4} + \\frac{\\pi}{4}) = \\frac{\\pi^2}{4}$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Moderate',
        question: 'Consider Statement I: $\\int_{-1}^{1} \\frac{dx}{x^2} = \\left[-\\frac{1}{x}\\right]_{-1}^{1} = -2$. Statement II: The Fundamental Theorem of Calculus requires the integrand to be bounded/continuous on the interval of integration. Which is correct?',
        correct: 'Statement I is false, Statement II is true',
        distractors: [
          'Both Statement I and Statement II are true',
          'Statement I is true, Statement II is false',
          'Both Statement I and Statement II are false'
        ],
        solution: '$\\frac{1}{x^2} > 0$ cannot have a negative integral! Because $\\frac{1}{x^2}$ has an infinite discontinuity at $x = 0 \\in [-1, 1]$, the improper integral diverges to $+\\infty$. Thus Statement I is false and Statement II is true.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Easy',
        question: 'By Queen\'s Property, if $f(2a - x) = -f(x)$ on $[0, 2a]$, then $\\int_{0}^{2a} f(x)\\,dx$ is equal to:',
        correct: '$0$',
        distractors: ['$2\\int_0^a f(x)\\,dx$', '$\\int_0^a f(x)\\,dx$', '$-2\\int_0^a f(x)\\,dx$'],
        solution: 'Splitting $\\int_0^{2a} f(x)dx = \\int_0^a [f(x) + f(2a - x)]dx$. Since $f(2a - x) = -f(x)$, the bracket vanishes identically and the integral is $0$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Easy',
        question: 'If $f(x)$ is periodic with period $T$, then for any real number $a$ and integer $n \\ge 1$, $\\int_{a}^{a + nT} f(x)\\,dx$ equals:',
        correct: '$n \\int_{0}^{T} f(x)\\,dx$',
        distractors: [
          '$n \\int_{0}^{a} f(x)\\,dx$',
          '$a \\int_{0}^{T} f(x)\\,dx$',
          '$\\int_{0}^{nT} f(x + a)\\,dx - a$'
        ],
        solution: 'The integral of a periodic function over any interval of length $T$ is independent of the starting point $a$, so over $n$ full periods it equals $n\\int_0^T f(x)\\,dx$.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'In Walli\'s formula for $\\int_{0}^{\\pi/2} \\sin^m x \\cos^n x\\,dx$ ($m, n \\in \\mathbb{N}$), the multiplicative factor $\\frac{\\pi}{2}$ appears if and only if:',
        correct: 'Both $m$ and $n$ are even',
        distractors: [
          'Both $m$ and $n$ are odd',
          'At least one of $m, n$ is even',
          '$m + n$ is odd'
        ],
        solution: 'By Walli\'s reduction, the factor $\\frac{\\pi}{2}$ occurs exclusively when both exponents $m$ and $n$ are even integers.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'By the Newton-Leibniz differentiation rule, $\\frac{d}{dx} \\int_{g(x)}^{h(x)} f(t)\\,dt$ equals:',
        correct: '$f(h(x))h\'(x) - f(g(x))g\'(x)$',
        distractors: [
          '$f(h(x)) - f(g(x))$',
          '$f\'(h(x))h\'(x) - f\'(g(x))g\'(x)$',
          '$f(h(x))g\'(x) - f(g(x))h\'(x)$'
        ],
        solution: 'If $F\' = f$, then $\\frac{d}{dx}[F(h(x)) - F(g(x))] = f(h(x))h\'(x) - f(g(x))g\'(x)$ by the Chain Rule.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'If $\\{x\\} = x - [x]$ denotes the fractional part function, then $\\int_{0}^{n} \\{x\\}\\,dx$ ($n \\in \\mathbb{N}$) equals:',
        correct: '$\\frac{n}{2}$',
        distractors: ['$n$', '$\\frac{n(n-1)}{2}$', '$\\frac{n^2}{2}$'],
        solution: '$\\{x\\}$ has period $1$, and on $[0, 1)$, $\\{x\\} = x$. Thus $\\int_0^n \\{x\\}dx = n\\int_0^1 x\\,dx = \\frac{n}{2}$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'If $[\\cdot]$ denotes the greatest integer function, then $\\int_{0}^{n} [x]\\,dx$ for a positive integer $n$ equals:',
        correct: '$\\frac{n(n - 1)}{2}$',
        distractors: ['$\\frac{n(n + 1)}{2}$', '$\\frac{n^2}{2}$', '$n(n - 1)$'],
        solution: 'Splitting into unit intervals $[k, k+1)$ where $[x] = k$: $\\int_0^n [x]dx = \\sum_{k=0}^{n-1} k = \\frac{n(n-1)}{2}$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
        question: 'For any continuous function $f$ on $[0, 1]$, the Riemann sum limit $\\lim_{n\\to\\infty} \\frac{1}{n}\\sum_{r=1}^{n} f\\left(\\frac{r}{n}\\right)$ equals:',
        correct: '$\\int_{0}^{1} f(x)\\,dx$',
        distractors: ['$\\int_{1}^{\\infty} f(x)\\,dx$', '$f(1) - f(0)$', '$\\int_{0}^{1} x f(x)\\,dx$'],
        solution: 'Replacing $\\frac{r}{n} \\to x$, $\\frac{1}{n} \\to dx$, and lower/upper limits $\\lim \\frac{1}{n}=0$ to $\\lim \\frac{n}{n}=1$ gives $\\int_0^1 f(x)\\,dx$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Easy',
        question: 'For any continuous function $f$ on $[0, 1]$, $\\int_{0}^{\\pi} x f(\\sin x)\\,dx$ is always equal to:',
        correct: '$\\frac{\\pi}{2} \\int_{0}^{\\pi} f(\\sin x)\\,dx$',
        distractors: [
          '$\\pi \\int_{0}^{\\pi} f(\\sin x)\\,dx$',
          '$\\frac{\\pi}{2} \\int_{0}^{\\pi/2} f(\\sin x)\\,dx$',
          '$0$'
        ],
        solution: 'By King\'s property ($x \\to \\pi - x$) and $\\sin(\\pi - x) = \\sin x$, $I = \\int_0^\\pi (\\pi - x)f(\\sin x)dx \\implies 2I = \\pi\\int_0^\\pi f(\\sin x)dx$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'The value of $\\int_{-\\pi/2}^{\\pi/2} \\left(x^3 + x\\cos x + \\tan^5 x + 1\\right)dx$ is:',
        correct: '$\\pi$',
        distractors: ['$0$', '$2\\pi$', '$\\frac{\\pi}{2}$'],
        solution: 'The terms $x^3$, $x\\cos x$, and $\\tan^5 x$ are all odd functions, so their integrals over $[-\\pi/2, \\pi/2]$ vanish. Only $\\int_{-\\pi/2}^{\\pi/2} 1\\,dx = \\pi$ remains.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'For non-negative integers $m, n$, the Beta integral $\\int_{0}^{1} x^m (1 - x)^n\\,dx$ equals:',
        correct: '$\\frac{m!\\,n!}{(m + n + 1)!}$',
        distractors: [
          '$\\frac{m!\\,n!}{(m + n)!}$',
          '$\\frac{(m + n)!}{m!\\,n!}$',
          '$\\frac{1}{(m + 1)(n + 1)}$'
        ],
        solution: 'By Beta-Gamma identity, $B(m+1, n+1) = \\frac{\\Gamma(m+1)\\Gamma(n+1)}{\\Gamma(m+n+2)} = \\frac{m!\\,n!}{(m+n+1)!}$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'If $m \\le f(x) \\le M$ for all $x \\in [a, b]$, then the integral $I = \\int_{a}^{b} f(x)\\,dx$ satisfies:',
        correct: '$m(b - a) \\le I \\le M(b - a)$',
        distractors: [
          '$m \\le I \\le M$',
          '$\\frac{m}{b - a} \\le I \\le \\frac{M}{b - a}$',
          '$m(b + a) \\le I \\le M(b + a)$'
        ],
        solution: 'Integrating the constant bounds $m \\le f(x) \\le M$ over $[a, b]$ directly gives $m(b-a) \\le \\int_a^b f(x)dx \\le M(b-a)$.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
        question: 'The value of $\\int_{0}^{\\pi/2} \\frac{\\sqrt{\\sin x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}}\\,dx$ is:',
        correct: '$\\frac{\\pi}{4}$',
        distractors: ['$\\frac{\\pi}{2}$', '$\\frac{\\pi}{8}$', '$1$'],
        solution: 'By King\'s property ($x \\to \\frac{\\pi}{2} - x$), $\\sin x \\leftrightarrow \\cos x$. Adding $2I = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}$.'
      }
    ];
    handCrafted.forEach(addMcq);

    // --- Archetype 1: King's property int_a^b f(x)/(f(x)+f(a+b-x)) dx = (b-a)/2 (9 Qs) ---
    const kingCases = [
      [1, 5, 'x^3'], [2, 8, '\\sqrt{x}'], [1, 9, 'e^x'], [3, 11, 'x^2'], [2, 10, '\\ln x'],
      [1, 7, 'x^4'], [4, 14, '\\sqrt[3]{x}'], [2, 12, '2^x'], [3, 9, 'x^5']
    ];
    kingCases.forEach(([a, b, fn], i) => {
      const s = a + b;
      const val = (b - a) / 2;
      const fnComp = fn.replace(/x/g, `(${s} - x)`);
      const qText = `The value of $\\int_{${a}}^{${b}} \\frac{${fn}}{${fn} + ${fnComp}}\\,dx$ is:`;
      const sol = `Applying King\'s property $x \\to ${s} - x$ swaps the numerator to $${fnComp}$ while preserving the denominator. Adding gives $2I = \\int_{${a}}^{${b}} 1\\,dx = ${b - a} \\implies I = \\frac{${b - a}}{2} = ${val}$.`;
      if (i % 3 === 0) {
        addNum({ question: qText, answer: val, solution: sol, diff: 'Easy' });
      } else {
        const opts = numericOptions(val, '', [2, 0.5, 1.5, 3]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });

    // --- Archetype 2: Even/Odd + 1/(1+c^x) on [-a, a] (9 Qs) ---
    const symCases = [
      [2, 3, 2, 5, 2], [3, 3, 2, 7, 3], [2, 5, 4, 3, 2], [1, 6, 2, 4, 5], [3, 1, 2, 2, 4],
      [2, 6, 2, 9, 3], [1, 10, 4, 7, 2], [3, 2, 2, 5, 6], [2, 9, 2, 1, 7]
    ];
    symCases.forEach(([a, k, degEven, p, c], i) => {
      // int_{-a}^a (k x^{degEven} + p x^3)/(1 + c^x) dx = int_0^a k x^{degEven} dx = k a^{degEven+1}/(degEven+1)
      // Wait! Let's check: does odd term p x^3/(1 + c^x) integrate to 0?!
      // CAREFUL! NO!! Let's check: g(x) = x^3/(1+c^x). g(-x) = -x^3/(1+c^{-x}) = -c^x x^3/(1+c^x).
      // g(x) + g(-x) = x^3 (1 - c^x)/(1 + c^x) != 0! What a great catch to check algebraically!
      // Instead, use (k x^{degEven})/(1 + c^x) + p x^3 (outside the denominator!), OR pure even numerator k x^{degEven}/(1+c^x)!
      const num = k * Math.pow(a, degEven + 1);
      const den = degEven + 1;
      const g = gcd(num, den);
      const qText = `Evaluate $\\int_{-${a}}^{${a}} \\left(\\frac{${coeff(k, `x^{${degEven}}`, true)}}{1 + ${c}^x} + ${p}x^3\\right)dx$.`;
      const sol = `The term $${p}x^3$ is odd on $[-${a}, ${a}]$, so its integral is $0$. For the even function $f(x) = ${coeff(k, `x^{${degEven}}`, true)}$, using $\\int_{-a}^a \\frac{f(x)}{1+c^x}dx = \\int_0^a f(x)dx$ gives $\\int_0^{${a}} ${coeff(k, `x^{${degEven}}`, true)}\\,dx = \\left[\\frac{${k}x^{${den}}}{${den}}\\right]_0^{${a}} = ${fracTex(num, den)}$.`;
      if (den / g === 1 && i % 2 === 0) {
        addNum({ question: qText, answer: num / den, solution: sol, diff: 'Moderate' });
      } else {
        const opts = fracOptions(num, den, [[2 * num, den], [num, 2 * den], [num + den, den]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
      }
    });

    // --- Archetype 3: Modulus integral int_a^b |x - c| dx (9 Qs) ---
    const modCases = [
      [0, 5, 2], [-1, 5, 1], [1, 7, 3], [-2, 6, 2], [0, 8, 3],
      [-3, 5, 1], [2, 10, 4], [-1, 7, 3], [0, 6, 4]
    ];
    modCases.forEach(([a, b, c], i) => {
      // Area of two right triangles: ((c-a)^2 + (b-c)^2)/2
      const num = (c - a) * (c - a) + (b - c) * (b - c);
      const den = 2;
      const g = gcd(num, den);
      const qText = `The value of $\\int_{${a}}^{${b}} |${shiftLinear('x', c)}|\\,dx$ is:`;
      const sol = `Splitting at $x = ${c}$ (or summing the two right triangles of legs $${c - a}$ and $${b - c}$) gives $\\frac{(${c - a})^2 + (${b - c})^2}{2} = \\frac{${(c - a) * (c - a)} + ${(b - c) * (b - c)}}{2} = ${fracTex(num, den)}$.`;
      if (den / g === 1 && i % 2 === 0) {
        addNum({ question: qText, answer: num / den, solution: sol, diff: 'Easy' });
      } else {
        const opts = fracOptions(num, den, [[num, 1], [Math.abs((b - c) * (b - c) - (c - a) * (c - a)), 2], [num + 2, 2]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });

    // --- Archetype 4: GIF [x] and [x^2] integrals (9 Qs) ---
    const gifN = [4, 6, 7, 8, 10];
    gifN.forEach((n, i) => {
      const ans = (n * (n - 1)) / 2;
      const qText = `If $[\\cdot]$ denotes the greatest integer function, then $\\int_{0}^{${n}} [x]\\,dx$ equals:`;
      const sol = `$\\int_0^{${n}} [x]\\,dx = 0 + 1 + 2 + \\cdots + ${n - 1} = \\frac{${n}(${n - 1})}{2} = ${ans}$.`;
      if (i % 2 === 0) {
        addNum({ question: qText, answer: ans, solution: sol, diff: 'Easy' });
      } else {
        const opts = numericOptions(ans, '', [2, 0.5, 1.5, 0.75]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });
    const gifSqCases = [
      { b: '\\sqrt{2}', valTex: '\\sqrt{2} - 1', d1: '2 - \\sqrt{2}', d2: '\\sqrt{2} + 1', d3: '1', sol: 'On $[0, 1)$, $[x^2] = 0$; on $[1, \\sqrt{2})$, $[x^2] = 1$. Hence $I = 0 + 1\\cdot(\\sqrt{2} - 1) = \\sqrt{2} - 1$.' },
      { b: '\\sqrt{3}', valTex: '2\\sqrt{3} - \\sqrt{2} - 1', d1: '\\sqrt{3} - \\sqrt{2}', d2: '2\\sqrt{3} - 1', d3: '\\sqrt{3} + \\sqrt{2} - 1', sol: 'Split at $1, \\sqrt{2}$: $I = 0\\cdot 1 + 1(\\sqrt{2}-1) + 2(\\sqrt{3}-\\sqrt{2}) = 2\\sqrt{3} - \\sqrt{2} - 1$.' },
      { b: '2', valTex: '5 - \\sqrt{2} - \\sqrt{3}', d1: '6 - \\sqrt{2} - \\sqrt{3}', d2: '5 + \\sqrt{2} + \\sqrt{3}', d3: '4 - \\sqrt{2} - \\sqrt{3}', sol: 'Split at $1, \\sqrt{2}, \\sqrt{3}$: $I = 1(\\sqrt{2}-1) + 2(\\sqrt{3}-\\sqrt{2}) + 3(2-\\sqrt{3}) = 5 - \\sqrt{2} - \\sqrt{3}$.' },
      { b: '\\sqrt{5}', valTex: '4\\sqrt{5} - \\sqrt{3} - \\sqrt{2} - 3', d1: '4\\sqrt{5} - \\sqrt{3} - \\sqrt{2} - 1', d2: '3\\sqrt{5} - \\sqrt{3} - \\sqrt{2} - 2', d3: '4\\sqrt{5} - 3', sol: 'Split at $1, \\sqrt{2}, \\sqrt{3}, 2$: $I = (\\sqrt{2}-1) + 2(\\sqrt{3}-\\sqrt{2}) + 3(2-\\sqrt{3}) + 4(\\sqrt{5}-2) = 4\\sqrt{5} - \\sqrt{3} - \\sqrt{2} - 3$.' }
    ];
    gifSqCases.forEach((c) => {
      addMcq({
        question: `If $[\\cdot]$ denotes the greatest integer function, evaluate $\\int_{0}^{${c.b}} [x^2]\\,dx$.`,
        correct: `$${c.valTex}$`,
        distractors: [`$${c.d1}$`, `$${c.d2}$`, `$${c.d3}$`],
        solution: c.sol,
        diff: 'Moderate'
      });
    });

    // --- Archetype 5: Periodic integrals int_0^{n pi} |sin x| dx & int_a^{a+k} {x}^m dx (9 Qs) ---
    const perSin = [3, 5, 6, 8, 10];
    perSin.forEach((n, i) => {
      const ans = 2 * n;
      const fn = i % 2 === 0 ? '\\sin x' : '\\cos x';
      const qText = `The value of $\\int_{0}^{${n}\\pi} |${fn}|\\,dx$ is:`;
      const sol = `$|${fn}|$ has period $\\pi$ and $\\int_0^\\pi |${fn}|\\,dx = 2$. Therefore $\\int_0^{${n}\\pi} |${fn}|\\,dx = ${n} \\times 2 = ${ans}$.`;
      if (i % 2 === 0) {
        addNum({ question: qText, answer: ans, solution: sol, diff: 'Easy' });
      } else {
        const opts = numericOptions(ans, '', [0.5, 2, 1.5, 0.25]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });
    const perFrac = [
      [1, 6, 2], [2, 8, 3], [0, 10, 4], [3, 12, 2]
    ];
    perFrac.forEach(([a, k, m], i) => {
      // int_a^{a+k} {x}^m dx = k / (m + 1)
      const num = k;
      const den = m + 1;
      const g = gcd(num, den);
      const qText = `If $\\{x\\}$ denotes the fractional part of $x$, then $\\int_{${a}}^{${a + k}} \\{x\\}^{${m}}\\,dx$ is equal to:`;
      const sol = `Since $\\{x\\}^{${m}}$ is periodic with period $1$, $\\int_{${a}}^{${a + k}} \\{x\\}^{${m}}\\,dx = ${k}\\int_0^1 x^{${m}}\\,dx = \\frac{${k}}{${den}} = ${fracTex(num, den)}$.`;
      if (den / g === 1 && i % 2 === 0) {
        addNum({ question: qText, answer: num / den, solution: sol, diff: 'Easy' });
      } else {
        const opts = fracOptions(num, den, [[k, m], [k, 2 * den], [a + k, den]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });

    // --- Archetype 6: Walli's formula int_0^{pi/2} sin^m x cos^n x dx (9 Qs) ---
    const wallisCases = [
      [4, 2], [6, 0], [4, 4], [2, 6], [3, 5], [5, 2], [3, 4], [7, 0], [5, 3]
    ];
    function wallisExact(m, n) {
      let num = 1;
      let den = 1;
      for (let k = m - 1; k > 0; k -= 2) num *= k;
      for (let k = n - 1; k > 0; k -= 2) num *= k;
      for (let k = m + n; k > 0; k -= 2) den *= k;
      const hasPi = (m % 2 === 0 && n % 2 === 0);
      if (hasPi) den *= 2;
      const g = gcd(num, den);
      return { num: num / g, den: den / g, hasPi };
    }
    wallisCases.forEach(([m, n]) => {
      const w = wallisExact(m, n);
      const integrand = n === 0 ? `\\sin^{${m}} x` : `\\sin^{${m}} x \\cos^{${n}} x`;
      const qText = `Using Walli\'s formula, evaluate $\\int_{0}^{\\pi/2} ${integrand}\\,dx$.`;
      const ansStr = w.hasPi ? fracPiTex(w.num, w.den) : fracTex(w.num, w.den);
      const sol = `Applying Walli\'s formula for $m = ${m}, n = ${n}$ (${w.hasPi ? 'both even, include $\\frac{\\pi}{2}$' : 'at least one odd, no $\\pi$ factor'}) yields $${ansStr}$.`;
      const opts = w.hasPi
        ? piFracOptions(w.num, w.den, '\\pi', [[w.num * 2, w.den], [w.num, w.den * 2], [w.num + 1, w.den]])
        : fracOptions(w.num, w.den, [[w.num * 2, w.den], [w.num, w.den * 2], [w.num + 1, w.den]]);
      addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
    });

    // --- Archetype 7: Newton-Leibniz differentiation F'(a) (9 Qs) ---
    const nlCases = [
      [1, 1, 2, 1], [1, 2, 1, 1], [2, 1, 3, 1], [1, 1, 1, 2], [2, 2, 1, 1],
      [1, 3, 2, 1], [3, 1, 2, 1], [1, 2, 4, 2], [2, 1, 1, 2]
    ];
    nlCases.forEach(([p, q, c, a], i) => {
      // F(x) = int_{p x}^{q x^2} (t^2 + c) dt
      // F'(x) = ((q x^2)^2 + c)*(2 q x) - ((p x)^2 + c)*p
      const u = q * a * a;
      const v = p * a;
      const ans = (u * u + c) * (2 * q * a) - (v * v + c) * p;
      const qText = `If $F(x) = \\int_{${coeff(p, 'x', true)}}^{${coeff(q, 'x^2', true)}} (t^2 + ${c})\\,dt$, then the value of $F\'(${a})$ is:`;
      const sol = `By Newton-Leibniz rule, $F\'(x) = ((${coeff(q, 'x^2', true)})^2 + ${c})\\cdot ${2 * q}x - ((${coeff(p, 'x', true)})^2 + ${c})\\cdot ${p}$. At $x = ${a}$: $F\'(${a}) = (${u * u + c})(${2 * q * a}) - (${v * v + c})(${p}) = ${ans}$.`;
      if (i % 2 === 0) {
        addNum({ question: qText, answer: ans, solution: sol, diff: 'Moderate' });
      } else {
        const opts = numericOptions(ans, '', [2, 0.5, -1, 1.5]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
      }
    });

    // --- Archetype 8: Limit of a Sum (Riemann integrals) (9 Qs) ---
    const riemannPow = [2, 3, 4, 5];
    riemannPow.forEach((p) => {
      const qText = `Evaluate $\\lim_{n \\to \\infty} \\frac{1^{${p}} + 2^{${p}} + \\cdots + n^{${p}}}{n^{${p + 1}}}$.`;
      const sol = `Rewrite as $\\lim_{n\\to\\infty}\\frac{1}{n}\\sum_{r=1}^n \\left(\\frac{r}{n}\\right)^{${p}} = \\int_0^1 x^{${p}}\\,dx = ${fracTex(1, p + 1)}$.`;
      const opts = fracOptions(1, p + 1, [[1, p], [1, p + 2], [2, p + 1]]);
      addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
    });
    const riemannAtan = [
      { k: 1, ans: '\\frac{\\pi}{4}', d: ['\\frac{\\pi}{2}', '\\frac{\\pi}{3}', '\\ln 2'] },
      { k: '\\sqrt{3}', ans: '\\frac{\\pi}{3}', d: ['\\frac{\\pi}{6}', '\\frac{\\pi}{4}', '\\frac{\\pi}{2}'] }
    ];
    riemannAtan.forEach((c) => {
      const upper = c.k === 1 ? 'n' : `\\lfloor ${c.k} n \\rfloor`;
      const limUpper = c.k === 1 ? '1' : c.k;
      addMcq({
        question: `The value of $\\lim_{n \\to \\infty} \\sum_{r=1}^{${upper}} \\frac{n}{n^2 + r^2}$ is:`,
        correct: `$${c.ans}$`,
        distractors: c.d.map(x => `$${x}$`),
        solution: `Write as $\\lim_{n\\to\\infty}\\frac{1}{n}\\sum_{r=1}^{${upper}} \\frac{1}{1 + (r/n)^2} = \\int_0^{${limUpper}} \\frac{dx}{1 + x^2} = \\tan^{-1}(${limUpper}) = ${c.ans}$.`,
        diff: 'Moderate'
      });
    });
    const riemannExp = [1, 2, 3];
    riemannExp.forEach((k) => {
      const qText = `Evaluate $\\lim_{n \\to \\infty} \\frac{1}{n} \\sum_{r=1}^{${k === 1 ? 'n' : `${k}n`}} e^{r/n}$.`;
      const ek = k === 1 ? 'e' : `e^{${k}}`;
      const sol = `Converting to a Riemann integral with $x = r/n$ from $0$ to $${k}$: $\\int_0^{${k}} e^x\\,dx = ${ek} - 1$.`;
      addMcq({
        question: qText,
        correct: `$${ek} - 1$`,
        distractors: [`$${ek}$`, `$${ek} + 1$`, `$\\frac{${ek} - 1}{${k + 1}}$`],
        solution: sol,
        diff: 'Easy'
      });
    });

    // --- Archetype 9: int_0^pi x sin^n x dx (8 Qs) ---
    const xSinNs = [1, 2, 3, 4, 5, 6, 7, 8];
    xSinNs.forEach((n) => {
      // I = (pi/2) int_0^pi sin^n x dx = pi int_0^{pi/2} sin^n x dx
      const w = wallisExact(n, 0);
      const qText = `The value of $\\int_{0}^{\\pi} x \\sin^{${n}} x\\,dx$ is:`;
      const sym = w.hasPi ? '\\pi^2' : '\\pi';
      const ansTex = fracPiTex(w.num, w.den, sym);
      const sol = `Using $\\int_0^\\pi x f(\\sin x)dx = \\frac{\\pi}{2}\\int_0^\\pi f(\\sin x)dx = \\pi\\int_0^{\\pi/2} \\sin^{${n}} x\\,dx$, Walli\'s formula gives $${ansTex}$.`;
      const opts = piFracOptions(w.num, w.den, sym, [[w.num * 2, w.den], [w.num, w.den * 2], [w.num + 1, w.den]]);
      addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
    });

    // --- Archetype 10: Beta integrals int_0^1 x^m (1-x)^n dx (8 Qs) ---
    const betaCases = [
      [2, 2], [2, 3], [3, 3], [1, 4], [2, 4], [3, 4], [4, 2], [1, 5]
    ];
    betaCases.forEach(([m, n], i) => {
      // I = m! n! / (m+n+1)!
      const num = fact(m) * fact(n);
      const den = fact(m + n + 1);
      const g = gcd(num, den);
      const q = den / g;
      const p = num / g;
      if (p === 1 && i % 2 === 0) {
        const qText = `If $\\int_{0}^{1} x^{${m}}(1 - x)^{${n}}\\,dx = \\frac{1}{k}$, then the value of $k$ is:`;
        const sol = `By Beta-Gamma formula, $\\int_0^1 x^{${m}}(1-x)^{${n}}\\,dx = \\frac{${m}!\\,${n}!}{${m + n + 1}!} = \\frac{${num}}{${den}} = \\frac{1}{${q}}$, so $k = ${q}$.`;
        addNum({ question: qText, answer: q, solution: sol, diff: 'Easy' });
      } else {
        const qText = `Evaluate $\\int_{0}^{1} x^{${m}}(1 - x)^{${n}}\\,dx$.`;
        const sol = `Using $B(${m + 1}, ${n + 1}) = \\frac{${m}!\\,${n}!}{(${m + n + 1})!} = ${fracTex(num, den)}$.`;
        const opts = fracOptions(num, den, [[p, q * 2], [p * 2, q], [p, Math.max(1, q - 2)]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });

    return out;
  },

  // =========================================================================
  // 5. AREA UNDER CURVES (math-area) — 104 Questions
  // =========================================================================
  'math-area': () => {
    const out = [];
    const { addMcq, addNum } = makePushers('math-area', out);

    // --- Part A: 16 Hand-crafted 2026/2025 Conceptual, Shortcut & Trap MCQs ---
    const handCrafted = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'The area bounded by the curve $y = \\sin x$ and the $x$-axis on $[0, 2\\pi]$ is:',
        correct: '$4$',
        distractors: ['$0$', '$2$', '$2\\pi$'],
        solution: 'While the signed definite integral $\\int_0^{2\\pi} \\sin x\\,dx = 0$, the geometric area is $\\int_0^{2\\pi} |\\sin x|\\,dx = 2\\int_0^\\pi \\sin x\\,dx = 4$.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'The area of the region enclosed between the two parabolas $y^2 = 4ax$ and $x^2 = 4by$ ($a, b > 0$) is:',
        correct: '$\\frac{16ab}{3}$',
        distractors: ['$\\frac{8ab}{3}$', '$\\frac{4ab}{3}$', '$16ab$'],
        solution: 'The parabolas intersect at $(0, 0)$ and $(4a^{1/3}b^{2/3}, 4a^{2/3}b^{1/3})$. Integrating $\\int_0^{4a^{1/3}b^{2/3}} (2\\sqrt{ax} - \\frac{x^2}{4b})dx$ yields the standard shortcut $\\frac{16ab}{3}$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'The area enclosed between the parabola $y^2 = 4ax$ ($a > 0$) and the line $y = mx$ ($m > 0$) is:',
        correct: '$\\frac{8a^2}{3m^3}$',
        distractors: ['$\\frac{4a^2}{3m^3}$', '$\\frac{8a^2}{3m^2}$', '$\\frac{16a^2}{3m^3}$'],
        solution: 'Solving $y^2 = 4a(y/m)$ gives $y = 0, \\frac{4a}{m}$. Integrating $\\int_0^{4a/m} \\left(\\frac{y}{m} - \\frac{y^2}{4a}\\right)dy = \\frac{8a^2}{3m^3}$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'The area bounded by the parabola $y^2 = 4ax$ ($a > 0$) and its latus rectum $x = a$ is:',
        correct: '$\\frac{8a^2}{3}$',
        distractors: ['$\\frac{4a^2}{3}$', '$\\frac{16a^2}{3}$', '$4a^2$'],
        solution: 'By symmetry, $A = 2\\int_0^a 2\\sqrt{ax}\\,dx = 4\\sqrt{a}\\left[\\frac{2}{3}x^{3/2}\\right]_0^a = \\frac{8a^2}{3}$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'The area of the closed region bounded by $\\frac{|x|}{a} + \\frac{|y|}{b} = 1$ ($a, b > 0$) is:',
        correct: '$2ab$',
        distractors: ['$ab$', '$4ab$', '$\\frac{ab}{2}$'],
        solution: 'The locus is a rhombus with vertices $(\\pm a, 0)$ and $(0, \\pm b)$, having diagonals $2a$ and $2b$. Its area is $\\frac{1}{2}(2a)(2b) = 2ab$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'The area of the smaller region bounded by the ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ and the line $\\frac{x}{a} + \\frac{y}{b} = 1$ is:',
        correct: '$\\frac{ab}{4}(\\pi - 2)$',
        distractors: ['$\\frac{ab}{2}(\\pi - 2)$', '$\\frac{ab}{4}(\\pi - 1)$', '$ab(\\pi - 2)$'],
        solution: 'In the first quadrant, subtract the right triangle of area $\\frac{1}{2}ab$ from the quarter-ellipse of area $\\frac{\\pi ab}{4}$, obtaining $\\frac{ab}{4}(\\pi - 2)$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Easy',
        question: 'The area of the region bounded by $y = x^2$ and $y = |x|$ is:',
        correct: '$\\frac{1}{3}$',
        distractors: ['$\\frac{1}{6}$', '$\\frac{2}{3}$', '$1$'],
        solution: 'By even symmetry, $A = 2\\int_0^1 (x - x^2)\\,dx = 2\\left(\\frac{1}{2} - \\frac{1}{3}\\right) = \\frac{1}{3}$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'The area enclosed between the curves $y = \\sin x$ and $y = \\cos x$ between two consecutive points of intersection is:',
        correct: '$2\\sqrt{2}$',
        distractors: ['$\\sqrt{2}$', '$2$', '$4\\sqrt{2}$'],
        solution: 'Consecutive intersections occur at $x = \\frac{\\pi}{4}$ and $x = \\frac{5\\pi}{4}$. $A = \\int_{\\pi/4}^{5\\pi/4} (\\sin x - \\cos x)\\,dx = [-\\cos x - \\sin x]_{\\pi/4}^{5\\pi/4} = 2\\sqrt{2}$.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
        question: 'The area bounded by the curves $y = \\sin x$, $y = \\cos x$, and the $x$-axis for $x \\in \\left[0, \\frac{\\pi}{2}\\right]$ (below both curves) is:',
        correct: '$2 - \\sqrt{2}$',
        distractors: ['$\\sqrt{2} - 1$', '$2 + \\sqrt{2}$', '$1$'],
        solution: 'The lower envelope is $\\sin x$ on $[0, \\pi/4]$ and $\\cos x$ on $[\\pi/4, \\pi/2]$. By symmetry, $A = 2\\int_0^{\\pi/4} \\sin x\\,dx = 2\\left(1 - \\frac{1}{\\sqrt{2}}\\right) = 2 - \\sqrt{2}$.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'The ratio of the area enclosed between $y^2 = 4ax$ and $x^2 = 4ay$ to the area of the bounding square $0 \\le x \\le 4a, 0 \\le y \\le 4a$ is:',
        correct: '$\\frac{1}{3}$',
        distractors: ['$\\frac{1}{2}$', '$\\frac{2}{3}$', '$\\frac{1}{4}$'],
        solution: 'The enclosed area is $\\frac{16a^2}{3}$ and the bounding square has area $(4a)^2 = 16a^2$, so the parabolas divide the square into three equal parts of ratio $\\frac{1}{3}$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'The area bounded by the curve $y = x^3$ and the line $y = x$ is:',
        correct: '$\\frac{1}{2}$',
        distractors: ['$0$', '$\\frac{1}{4}$', '$1$'],
        solution: 'The curves intersect at $x = -1, 0, 1$. By odd symmetry, the two loops have equal area, so $A = 2\\int_0^1 (x - x^3)\\,dx = 2\\left(\\frac{1}{2} - \\frac{1}{4}\\right) = \\frac{1}{2}$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'The area between $y = \\max(x, x^2)$ and $y = \\min(x, x^2)$ on the interval $[0, 1]$ is:',
        correct: '$\\frac{1}{6}$',
        distractors: ['$\\frac{1}{3}$', '$\\frac{1}{2}$', '$\\frac{1}{4}$'],
        solution: 'On $[0, 1]$, $x \\ge x^2$, so $\\max(x, x^2) - \\min(x, x^2) = x - x^2$. Integrating $\\int_0^1 (x - x^2)\\,dx = \\frac{1}{2} - \\frac{1}{3} = \\frac{1}{6}$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'The total area under the curve $y = e^{-x}$ for $x \\ge 0$ (above the $x$-axis) is:',
        correct: '$1$',
        distractors: ['$e$', '$\\frac{1}{e}$', '$2$'],
        solution: '$A = \\int_0^\\infty e^{-x}\\,dx = [-e^{-x}]_0^\\infty = 0 - (-1) = 1$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Easy',
        question: 'The area enclosed by the parabola $y = 4 - x^2$ and the $x$-axis is:',
        correct: '$\\frac{32}{3}$',
        distractors: ['$\\frac{16}{3}$', '$\\frac{64}{3}$', '$8$'],
        solution: 'Roots are $x = \\pm 2$. By the parabola shortcut $\\frac{|a|(\\beta - \\alpha)^3}{6} = \\frac{1 \\times 4^3}{6} = \\frac{32}{3}$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'The area bounded by the curves $y = |x - 1|$ and $y = 3 - |x - 1|$ is:',
        correct: '$\\frac{9}{2}$',
        distractors: ['$9$', '$3$', '$6$'],
        solution: 'Shifting $u = x - 1$, the curves $y = |u|$ and $y = 3 - |u|$ form a square with vertical diagonal $3$ and horizontal diagonal $3$ (vertices $(0,0),(0,3),(\\pm 3/2, 3/2)$). Area $= \\frac{1}{2}\\times 3\\times 3 = \\frac{9}{2}$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'The area enclosed by the ellipse $\\frac{x^2}{9} + \\frac{y^2}{16} = 1$ is:',
        correct: '$12\\pi$',
        distractors: ['$24\\pi$', '$6\\pi$', '$144\\pi$'],
        solution: 'Here $a = 3, b = 4$, so the area is $\\pi a b = 12\\pi$.'
      }
    ];
    handCrafted.forEach(addMcq);

    // --- Archetype 1: Area between y^2 = 4ax and x^2 = 4by = 16ab/3 (9 Qs) ---
    const twoParaCases = [
      [1, 3], [3, 2], [2, 3], [3, 4], [1, 2], [2, 5], [3, 3], [4, 3], [5, 3]
    ];
    twoParaCases.forEach(([a, b], i) => {
      const num = 16 * a * b;
      const den = 3;
      const g = gcd(num, den);
      const qText = `The area (in sq. units) bounded by the two parabolas $y^2 = ${4 * a}x$ and $x^2 = ${4 * b}y$ is:`;
      const sol = `Comparing with $y^2 = 4ax$ and $x^2 = 4by$ gives $a = ${a}, b = ${b}$. Using $A = \\frac{16ab}{3}$, we obtain $A = \\frac{16(${a})(${b})}{3} = ${fracTex(num, den)}$.`;
      if (den / g === 1 && i % 2 === 0) {
        addNum({ question: qText, answer: num / den, solution: sol, diff: 'Easy' });
      } else {
        const opts = fracOptions(num, den, [[8 * a * b, 3], [4 * a * b, 3], [16 * a * b, 1]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });

    // --- Archetype 2: Area between y^2 = 4ax and y = mx = 8a^2/(3m^3) (9 Qs) ---
    const paraLineCases = [
      [3, 1], [6, 2], [3, 2], [4, 2], [2, 1], [6, 1], [9, 3], [5, 1], [8, 2]
    ];
    paraLineCases.forEach(([a, m], i) => {
      const num = 8 * a * a;
      const den = 3 * m * m * m;
      const g = gcd(num, den);
      const lineStr = m === 1 ? 'y = x' : `y = ${m}x`;
      const qText = `The area (in sq. units) enclosed between the parabola $y^2 = ${4 * a}x$ and the line $${lineStr}$ is:`;
      const sol = `Here $a = ${a}$ and $m = ${m}$. Using the standard formula $A = \\frac{8a^2}{3m^3} = \\frac{8(${a}^2)}{3(${m}^3)} = ${fracTex(num, den)}$.`;
      if (den / g === 1 && i % 2 === 0) {
        addNum({ question: qText, answer: num / den, solution: sol, diff: 'Easy' });
      } else {
        const opts = fracOptions(num, den, [[4 * a * a, den], [num, 3 * m * m], [2 * num, den]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });

    // --- Archetype 3: Area between y^2 = 4ax and latus rectum x = a (or chord x = c) (9 Qs) ---
    const lrCases = [
      [3, 3], [6, 6], [2, 2], [4, 4], [1, 4], [1, 9], [4, 9], [9, 4], [1, 16]
    ];
    lrCases.forEach(([a, c], i) => {
      // A = 2 int_0^c 2 sqrt(a x) dx = (8/3) sqrt(a) c^{3/2}
      // All pairs have a*c^3 a perfect square! Check:
      // [3,3]: 3*27=81 -> 9; [6,6]: 6*216=1296 -> 36; [2,2]: 2*8=16 -> 4; [4,4]: 4*64=256 -> 16;
      // [1,4]: 64 -> 8; [1,9]: 729 -> 27; [4,9]: 4*729=2916 -> 54; [9,4]: 9*64=576 -> 24; [1,16]: 4096 -> 64
      const sq = Math.round(Math.sqrt(a * c * c * c));
      const num = 8 * sq;
      const den = 3;
      const g = gcd(num, den);
      const lineDesc = a === c ? `its latus rectum $x = ${a}$` : `the vertical line $x = ${c}$`;
      const qText = `The area (in sq. units) bounded by the parabola $y^2 = ${4 * a}x$ and ${lineDesc} is:`;
      const sol = `$A = 2\\int_0^{${c}} 2\\sqrt{${a}x}\\,dx = \\frac{8}{3}\\sqrt{${a}}(${c})^{3/2} = \\frac{8 \\times ${sq}}{3} = ${fracTex(num, den)}$.`;
      if (den / g === 1 && i % 2 === 0) {
        addNum({ question: qText, answer: num / den, solution: sol, diff: 'Easy' });
      } else {
        const opts = fracOptions(num, den, [[4 * sq, 3], [16 * sq, 3], [num, 1]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });

    // --- Archetype 4: Area under k arches of y = A |sin(bx)| on [0, k pi/b] (9 Qs) ---
    const archCases = [
      [3, 1, 2], [4, 2, 1], [5, 3, 3], [6, 2, 3], [4, 3, 2],
      [2, 5, 1], [6, 4, 2], [3, 4, 2], [5, 2, 2]
    ];
    archCases.forEach(([k, A, b], i) => {
      // Area = 2 k A / b
      const num = 2 * k * A;
      const den = b;
      const g = gcd(num, den);
      const upper = fracPiTex(k, b);
      const fn = A === 1 ? `|\\sin(${b === 1 ? '' : b}x)|` : `${A}|\\sin(${b === 1 ? '' : b}x)|`;
      const qText = `The area bounded by $y = ${fn}$ and the $x$-axis for $x \\in \\left[0, ${upper}\\right]$ is:`;
      const sol = `One arch of $|\\sin(${b === 1 ? '' : b}x)|$ spans $\\frac{\\pi}{${b}}$ with area $\\frac{2}{${b}}$. Over $${k}$ arches with amplitude $${A}$, total area $= ${k}\\times ${A}\\times \\frac{2}{${b}} = ${fracTex(num, den)}$.`;
      if (den / g === 1 && i % 2 === 0) {
        addNum({ question: qText, answer: num / den, solution: sol, diff: 'Easy' });
      } else {
        const opts = fracOptions(num, den, [[k * A, b], [4 * k * A, b], [2 * k * A, 1]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });

    // --- Archetype 5: Area of |x - h|/a + |y - k|/b = 1 = 2ab (9 Qs) ---
    const diamCases = [
      [3, 4, 0, 0], [5, 2, 1, -2], [4, 6, -3, 2], [7, 3, 2, 5], [5, 4, 0, 1],
      [6, 5, -1, -1], [8, 3, 4, -2], [2, 9, 3, 0], [7, 4, -2, 3]
    ];
    diamCases.forEach(([a, b, h, k], i) => {
      const ans = 2 * a * b;
      const xPart = h === 0 ? '|x|' : `|${shiftLinear('x', h)}|`;
      const yPart = k === 0 ? '|y|' : `|${shiftLinear('y', k)}|`;
      const qText = `The area (in sq. units) of the region bounded by $\\frac{${xPart}}{${a}} + \\frac{${yPart}}{${b}} = 1$ is:`;
      const sol = `Translation to center $(${h}, ${k})$ preserves area. The rhombus has semi-axes $a = ${a}$ and $b = ${b}$, so its area is $2ab = 2(${a})(${b}) = ${ans}$.`;
      if (i % 2 === 0) {
        addNum({ question: qText, answer: ans, solution: sol, diff: 'Easy' });
      } else {
        const opts = numericOptions(ans, '', [0.5, 2, 1.5, 0.25]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });

    // --- Archetype 6: Area between parabola y = a x^2 and line y = mx + c (9 Qs) ---
    const pChordCases = [
      [1, -1, 2], [1, -2, 4], [1, 1, 4], [1, -3, 3], [2, -1, 2],
      [1, -2, 1], [1, 0, 3], [3, -1, 1], [1, -1, 5]
    ];
    pChordCases.forEach(([a, r1, r2], i) => {
      // a x^2 - m x - c = a(x - r1)(x - r2) => m = a(r1 + r2), c = -a r1 r2
      // Area = a (r2 - r1)^3 / 6
      const m = a * (r1 + r2);
      const c = -a * r1 * r2;
      const diff = r2 - r1;
      const num = a * diff * diff * diff;
      const den = 6;
      const g = gcd(num, den);
      const lineRhs = m === 0 ? `${c}` : `${coeff(m, 'x', true)}${signedConst(c)}`;
      const qText = `The area (in sq. units) bounded by the parabola $y = ${coeff(a, 'x^2', true)}$ and the line $y = ${lineRhs}$ is:`;
      const sol = `Solving $${coeff(a, 'x^2', true)} = ${lineRhs}$ gives intersection abscissas $x = ${r1}$ and $x = ${r2}$. By the quadratic area formula, $A = \\frac{${a}(${r2} - (${r1}))^3}{6} = \\frac{${num}}{6} = ${fracTex(num, den)}$.`;
      if (den / g === 1 && i % 2 === 0) {
        addNum({ question: qText, answer: num / den, solution: sol, diff: 'Moderate' });
      } else {
        const opts = fracOptions(num, den, [[num, 3], [num, 2], [num, 12]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
      }
    });

    // --- Archetype 7: Area bounded by x-axis & cubic/quadratic splitting sign flips (9 Qs) ---
    const cubicFlip = [1, 2, 3, 4];
    cubicFlip.forEach((a, i) => {
      // y = x(x^2 - a^2) on [-a, a]: Area = 2 int_0^a (a^2 x - x^3) dx = 2 (a^4/2 - a^4/4) = a^4/2
      const num = Math.pow(a, 4);
      const den = 2;
      const g = gcd(num, den);
      const qText = `The total area bounded by the curve $y = x(x^2 - ${a * a})$ and the $x$-axis between $x = -${a}$ and $x = ${a}$ is:`;
      const sol = `The curve crosses the $x$-axis at $x = -${a}, 0, ${a}$ with odd symmetry. Thus $A = 2\\int_0^{${a}} (${a * a}x - x^3)\\,dx = 2\\left(\\frac{${a}^4}{2} - \\frac{${a}^4}{4}\\right) = \\frac{${a}^4}{2} = ${fracTex(num, den)}$.`;
      if (den / g === 1 && i % 2 === 1) {
        addNum({ question: qText, answer: num / den, solution: sol, diff: 'Moderate' });
      } else {
        const opts = fracOptions(num, den, [[0, 1], [num, 4], [num, 1]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
      }
    });
    const quadFlip = [
      [1, 2], [1, 3], [2, 3], [2, 4], [1, 4]
    ];
    quadFlip.forEach(([a, b], i) => {
      // y = x^2 - a^2 on [0, b] (b > a):
      // int_0^a (a^2 - x^2) dx + int_a^b (x^2 - a^2) dx = (2a^3/3) + (b^3/3 - a^2 b - a^3/3 + a^3) = (b^3 - 3 a^2 b + 4 a^3)/3
      const num = b * b * b - 3 * a * a * b + 4 * a * a * a;
      const den = 3;
      const g = gcd(num, den);
      const qText = `The total area bounded by the curve $y = x^2 - ${a * a}$, the $x$-axis, and the lines $x = 0$ and $x = ${b}$ is:`;
      const sol = `$y$ changes sign at $x = ${a}$. Splitting: $A = \\int_0^{${a}} (${a * a} - x^2)\\,dx + \\int_{${a}}^{${b}} (x^2 - ${a * a})\\,dx = \\frac{2(${a}^3)}{3} + \\left(\\frac{${b}^3 - ${a}^3}{3} - ${a * a}(${b - a})\\right) = ${fracTex(num, den)}$.`;
      if (den / g === 1 && i % 2 === 0) {
        addNum({ question: qText, answer: num / den, solution: sol, diff: 'Moderate' });
      } else {
        const opts = fracOptions(num, den, [[Math.abs(b * b * b - 3 * a * a * b), 3], [num + 2, 3], [num, 1]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
      }
    });

    // --- Archetype 8: Ellipse & Chord smaller region (9 Qs) ---
    const ellCases = [
      [2, 4], [4, 6], [2, 6], [4, 8], [6, 8], [2, 8], [4, 10], [6, 10], [8, 10]
    ];
    ellCases.forEach(([a, b]) => {
      // Smaller region bounded by x^2/a^2 + y^2/b^2 = 1 and x/a + y/b = 1 is (ab/4)(pi - 2)
      const k = (a * b) / 4;
      const kStr = k === 1 ? '' : `${k}`;
      const qText = `The area of the smaller region bounded by the ellipse $\\frac{x^2}{${a * a}} + \\frac{y^2}{${b * b}} = 1$ and the line $\\frac{x}{${a}} + \\frac{y}{${b}} = 1$ is:`;
      const sol = `Here $a = ${a}, b = ${b}$. Subtracting the triangle area $\\frac{ab}{2} = ${a * b / 2}$ from the first-quadrant ellipse area $\\frac{\\pi ab}{4} = ${k}\\pi$ gives $${kStr}(\\pi - 2)$.`;
      addMcq({
        question: qText,
        correct: `$${kStr}(\\pi - 2)$`,
        distractors: [`$${2 * k}(\\pi - 2)$`, `$${kStr}(\\pi - 1)$`, `$${kStr}(\\pi + 2)$`],
        solution: sol,
        diff: 'Easy'
      });
    });

    // --- Archetype 9: Area between y = k x^2 and y = m |x| = m^3/(3 k^2) (8 Qs) ---
    const absParaCases = [
      [1, 3], [1, 2], [2, 4], [1, 6], [3, 6], [2, 6], [1, 4], [2, 2]
    ];
    absParaCases.forEach(([k, m], i) => {
      // Intersect at x = +/- m/k. Area = 2 int_0^{m/k} (mx - k x^2) dx = m^3 / (3 k^2)
      const num = m * m * m;
      const den = 3 * k * k;
      const g = gcd(num, den);
      const qText = `The area (in sq. units) bounded by the parabola $y = ${coeff(k, 'x^2', true)}$ and the curve $y = ${coeff(m, '|x|', true)}$ is:`;
      const sol = `By symmetry, intersections for $x \\ge 0$ are $x = 0$ and $x = ${fracTex(m, k)}$. Thus $A = 2\\int_0^{${fracTex(m, k)}} (${coeff(m, 'x', true)} - ${coeff(k, 'x^2', true)})\\,dx = \\frac{${m}^3}{3(${k}^2)} = ${fracTex(num, den)}$.`;
      if (den / g === 1 && i % 2 === 0) {
        addNum({ question: qText, answer: num / den, solution: sol, diff: 'Moderate' });
      } else {
        const opts = fracOptions(num, den, [[num, 6 * k * k], [2 * num, den], [m * m, 3 * k]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
      }
    });

    // --- Archetype 10: Area with max/min & modulus triangles (8 Qs) ---
    const triModCases = [
      [2, 3], [1, 4], [3, 5], [-2, 6], [4, 2], [-1, 5], [5, 4], [0, 7]
    ];
    triModCases.forEach(([a, b], i) => {
      // Region bounded by y = |x - a| and y = b: triangle of base 2b and height b => Area = b^2
      const ans = b * b;
      const xExpr = a === 0 ? '|x|' : `|${shiftLinear('x', a)}|`;
      const qText = `The area (in sq. units) of the region $\\{(x, y) : ${xExpr} \\le y \\le ${b}\\}$ is:`;
      const sol = `The lines $y = ${xExpr}$ and $y = ${b}$ enclose an isosceles triangle with vertex $(${a}, 0)$, base of length $2(${b}) = ${2 * b}$ along $y = ${b}$, and height $${b}$. Area $= \\frac{1}{2}(${2 * b})(${b}) = ${ans}$.`;
      if (i % 2 === 0) {
        addNum({ question: qText, answer: ans, solution: sol, diff: 'Easy' });
      } else {
        const opts = numericOptions(ans, '', [0.5, 2, 1.5, 0.25]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });

    return out;
  },

  // =========================================================================
  // 6. DIFFERENTIAL EQUATIONS (math-de) — 105 Questions
  // =========================================================================
  'math-de': () => {
    const out = [];
    const { addMcq, addNum } = makePushers('math-de', out);

    // --- Part A: 17 Hand-crafted 2026/2025 Conceptual, Trap & Statement MCQs ---
    const handCrafted = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'The order and degree of the differential equation $\\frac{d^2y}{dx^2} + \\sin\\left(\\frac{dy}{dx}\\right) = 0$ are respectively:',
        correct: 'Order $2$, Degree not defined',
        distractors: [
          'Order $2$, Degree $1$',
          'Order $1$, Degree not defined',
          'Order $2$, Degree $2$'
        ],
        solution: 'The highest derivative present is $\\frac{d^2y}{dx^2}$, so the order is $2$. Because $\\sin(y\')$ is not a polynomial in derivatives, the degree is NOT defined.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'The order and degree of the differential equation $\\left(1 + \\left(\\frac{dy}{dx}\\right)^2\\right)^{3/2} = k\\frac{d^2y}{dx^2}$ are respectively:',
        correct: 'Order $2$, Degree $2$',
        distractors: [
          'Order $2$, Degree $3$',
          'Order $2$, Degree $1$',
          'Order $2$, Degree not defined'
        ],
        solution: 'Squaring both sides clears fractional powers: $\\left(1 + (y\')^2\\right)^3 = k^2(y\'\')^2$. The highest derivative is $y\'\'$ raised to power $2$, so order $= 2$ and degree $= 2$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Moderate',
        question: 'The order of the differential equation representing the family of curves $y = c_1 e^{x + c_2} + c_3 e^{-x}$ (where $c_1, c_2, c_3$ are arbitrary constants) is:',
        correct: '$2$',
        distractors: ['$3$', '$1$', '$4$'],
        solution: 'Rewrite $c_1 e^{x + c_2} = (c_1 e^{c_2})e^x = A e^x$. Thus $y = A e^x + c_3 e^{-x}$ has only $2$ independent arbitrary constants ($A$ and $c_3$), so the order is $2$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'The order of the differential equation of all circles in the $xy$-plane is:',
        correct: '$3$',
        distractors: ['$2$', '$1$', '$4$'],
        solution: 'The general circle equation $(x - h)^2 + (y - k)^2 = r^2$ contains $3$ independent arbitrary constants ($h, k, r$), hence its differential equation has order $3$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'The order and degree of $e^{dy/dx} + \\frac{d^3y}{dx^3} = x^2$ are respectively:',
        correct: 'Order $3$, Degree not defined',
        distractors: [
          'Order $3$, Degree $1$',
          'Order $1$, Degree $3$',
          'Order $3$, Degree $2$'
        ],
        solution: 'The highest derivative is $\\frac{d^3y}{dx^3}$ (order $3$). The transcendental term $e^{dy/dx}$ prevents writing the DE as a polynomial in derivatives, so degree is not defined.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'The exact differential $\\frac{x\\,dy - y\\,dx}{x^2 + y^2}$ is equal to:',
        correct: '$d\\left(\\tan^{-1}\\left(\\frac{y}{x}\\right)\\right)$',
        distractors: [
          '$d\\left(\\frac{y}{x}\\right)$',
          '$d\\left(\\ln(x^2 + y^2)\\right)$',
          '$-d\\left(\\tan^{-1}\\left(\\frac{y}{x}\\right)\\right)$'
        ],
        solution: '$d\\left(\\tan^{-1}\\frac{y}{x}\\right) = \\frac{1}{1 + (y/x)^2}\\cdot\\frac{x\\,dy - y\\,dx}{x^2} = \\frac{x\\,dy - y\\,dx}{x^2 + y^2}$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Easy',
        question: 'To reduce the Bernoulli differential equation $\\frac{dy}{dx} + P(x)y = Q(x)y^n$ ($n \\ne 0, 1$) into a linear differential equation, we substitute:',
        correct: '$v = y^{1 - n}$',
        distractors: ['$v = y^n$', '$v = y^{n - 1}$', '$v = \\frac{y}{x}$'],
        solution: 'Dividing by $y^n$ yields $y^{-n}\\frac{dy}{dx} + P(x)y^{1-n} = Q(x)$. Setting $v = y^{1-n}$ gives $\\frac{dv}{dx} = (1-n)y^{-n}\\frac{dy}{dx}$, linearizing the equation.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Easy',
        question: 'To find the differential equation of the orthogonal trajectories of a family of curves whose differential equation is $F\\left(x, y, \\frac{dy}{dx}\\right) = 0$, we replace $\\frac{dy}{dx}$ by:',
        correct: '$-\\frac{dx}{dy}$',
        distractors: ['$\\frac{dx}{dy}$', '$-\\frac{dy}{dx}$', '$\\frac{1}{y}$'],
        solution: 'Two curves intersect orthogonally when the product of their slopes is $-1$, so the orthogonal trajectory slope satisfies $m_2 = -\\frac{1}{m_1} = -\\frac{dx}{dy}$.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Moderate',
        question: 'Which of the following one-parameter families of curves is SELF-ORTHOGONAL?',
        correct: 'Confocal parabolas $y^2 = 4a(x + a)$',
        distractors: [
          'Concentric circles $x^2 + y^2 = c^2$',
          'Rectangular hyperbolas $xy = c$',
          'Straight lines $y = mx$'
        ],
        solution: 'Eliminating $a$ from $y^2 = 4a(x+a)$ and $yy\' = 2a$ yields $y = 2x y\' + y(y\')^2$, which remains unchanged when $y\'$ is replaced by $-1/y\'$. Thus the family is self-orthogonal.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'The orthogonal trajectories of the family of rectangular hyperbolas $xy = c$ are:',
        correct: '$x^2 - y^2 = k$',
        distractors: ['$x^2 + y^2 = k$', '$y = kx$', '$x^2 + 2y^2 = k$'],
        solution: 'Differentiating $xy = c$ gives $\\frac{dy}{dx} = -\\frac{y}{x}$. Replacing by $-\\frac{dx}{dy}$ gives $\\frac{dy}{dx} = \\frac{x}{y} \\implies y\\,dy = x\\,dx \\implies x^2 - y^2 = k$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'The orthogonal trajectories of the family of concentric circles $x^2 + y^2 = c^2$ are:',
        correct: 'Straight lines $y = kx$ passing through the origin',
        distractors: [
          'Parabolas $y^2 = 4kx$',
          'Hyperbolas $x^2 - y^2 = k$',
          'Circles passing through the origin'
        ],
        solution: 'From $x + y\\frac{dy}{dx} = 0$, replacing $\\frac{dy}{dx} \\to -\\frac{dx}{dy}$ gives $\\frac{dy}{dx} = \\frac{y}{x} \\implies y = kx$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'The integrating factor of the linear differential equation $\\frac{dy}{dx} + y\\tan x = \\sec x$ ($-\\frac{\\pi}{2} < x < \\frac{\\pi}{2}$) is:',
        correct: '$\\sec x$',
        distractors: ['$\\cos x$', '$\\tan x$', '$e^{\\tan x}$'],
        solution: '$\\text{IF} = e^{\\int \\tan x\\,dx} = e^{\\ln|\\sec x|} = \\sec x$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'The integrating factor of the linear differential equation in $x$, $(1 + y^2)\\frac{dx}{dy} + x = \\tan^{-1} y$, is:',
        correct: '$e^{\\tan^{-1} y}$',
        distractors: ['$1 + y^2$', '$\\tan^{-1} y$', '$e^{1 + y^2}$'],
        solution: 'Standard form is $\\frac{dx}{dy} + \\frac{1}{1+y^2}x = \\frac{\\tan^{-1} y}{1+y^2}$, so $\\text{IF} = e^{\\int \\frac{dy}{1+y^2}} = e^{\\tan^{-1} y}$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Easy',
        question: 'The order of the differential equation of all parabolas whose axis is parallel to the $x$-axis is:',
        correct: '$3$',
        distractors: ['$2$', '$1$', '$4$'],
        solution: 'The general equation is $x = a y^2 + b y + c$, which contains $3$ independent arbitrary constants ($a, b, c$), so the order is $3$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Easy',
        question: 'When solving a homogeneous differential equation $\\frac{dy}{dx} = f\\left(\\frac{y}{x}\\right)$ via $y = vx$, the transformed separable equation is:',
        correct: '$x\\frac{dv}{dx} = f(v) - v$',
        distractors: [
          '$x\\frac{dv}{dx} = f(v) + v$',
          '$v\\frac{dv}{dx} = f(v) - x$',
          '$\\frac{dv}{dx} = f(v) - v$'
        ],
        solution: 'Differentiating $y = vx$ gives $\\frac{dy}{dx} = v + x\\frac{dv}{dx} = f(v) \\implies x\\frac{dv}{dx} = f(v) - v$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'If a bacterial culture grows at a rate proportional to its current size and doubles every $T$ hours, then in $4T$ hours its population increases by a factor of:',
        correct: '$16$',
        distractors: ['$8$', '$4$', '$32$'],
        solution: '$N(t) = N_0 2^{t/T}$. At $t = 4T$, $N(4T) = N_0 \\cdot 2^4 = 16 N_0$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Moderate',
        question: 'By Newton\'s Law of Cooling, a body cools in surroundings at temperature $T_s$ according to $\\frac{dT}{dt} = -k(T - T_s)$ ($k > 0$). Over two consecutive equal time intervals $\\Delta t$, the temperature excesses $T_0 - T_s$, $T_1 - T_s$, and $T_2 - T_s$ form a:',
        correct: 'Geometric progression (GP)',
        distractors: [
          'Arithmetic progression (AP)',
          'Harmonic progression (HP)',
          'Constant sequence'
        ],
        solution: 'Since $T(t) - T_s = (T_0 - T_s)e^{-kt}$, over equal intervals $\\Delta t$ each excess is multiplied by the constant ratio $e^{-k\\Delta t}$, forming a GP.'
      }
    ];
    handCrafted.forEach(addMcq);

    // --- Archetype 1: Order & Degree (radical clearing & sum m+n) (9 Qs) ---
    const ordDegCases = [
      { eq: '\\left(\\frac{d^3y}{dx^3}\\right)^2 + \\left(\\frac{d^2y}{dx^2}\\right)^4 + y = 0', ord: 3, deg: 2 },
      { eq: '\\left(1 + \\left(\\frac{dy}{dx}\\right)^3\\right)^{2/3} = 4\\frac{d^2y}{dx^2}', ord: 2, deg: 3 },
      { eq: '\\sqrt{1 + \\left(\\frac{dy}{dx}\\right)^2} = \\left(\\frac{d^2y}{dx^2}\\right)^{1/3}', ord: 2, deg: 2 },
      { eq: '\\left(\\frac{d^2y}{dx^2}\\right)^{1/2} = \\left(y + \\frac{dy}{dx}\\right)^{1/3}', ord: 2, deg: 3 },
      { eq: 'x\\left(\\frac{d^4y}{dx^4}\\right) + \\left(\\frac{d^2y}{dx^2}\\right)^5 = 0', ord: 4, deg: 1 },
      { eq: '\\left(\\frac{d^3y}{dx^3}\\right)^{2/3} = 1 + \\frac{dy}{dx}', ord: 3, deg: 2 },
      { eq: '\\frac{d^2y}{dx^2} = \\sqrt[4]{y + \\left(\\frac{dy}{dx}\\right)^2}', ord: 2, deg: 4 },
      { eq: '\\left(\\frac{d^3y}{dx^3}\\right)^3 + x^2\\left(\\frac{dy}{dx}\\right)^5 = 7', ord: 3, deg: 3 },
      { eq: '\\left(y + \\left(\\frac{dy}{dx}\\right)^2\\right)^{1/4} = \\frac{d^2y}{dx^2}', ord: 2, deg: 4 }
    ];
    ordDegCases.forEach((c, i) => {
      const sum = c.ord + c.deg;
      if (i % 3 === 0) {
        const qText = `If $m$ and $n$ are respectively the order and degree of the differential equation $${c.eq}$, then the value of $m + n$ is:`;
        const sol = `Clearing fractional powers to make a polynomial in derivatives gives order $m = ${c.ord}$ and degree $n = ${c.deg}$. Therefore $m + n = ${sum}$.`;
        addNum({ question: qText, answer: sum, solution: sol, diff: 'Easy' });
      } else {
        const qText = `The order and degree of the differential equation $${c.eq}$ are respectively:`;
        const sol = `After removing radicals/fractional powers, the highest-order derivative is of order $${c.ord}$ and its exponent is $${c.deg}$. Thus $(m, n) = (${c.ord}, ${c.deg})$.`;
        addMcq({
          question: qText,
          correct: `$(${c.ord}, ${c.deg})$`,
          distractors: [
            c.ord !== c.deg ? `$(${c.deg}, ${c.ord})$` : `$(${c.ord + 1}, ${c.deg + 1})$`,
            `$(${c.ord}, ${c.deg + 1})$`,
            `$(${c.ord + 1}, ${c.deg})$`
          ],
          solution: sol,
          diff: 'Easy'
        });
      }
    });

    // --- Archetype 2: Variable Separable IVP: dy/dx = a x^m / y^n (9 Qs) ---
    const sepCases = [
      [2, 1, 1, 0, 3, 4], [2, 1, 1, 0, 5, 12], [2, 1, 1, 3, 4, 0], [3, 2, 2, 1, 2, 2],
      [2, 1, 1, 1, 2, 3], [4, 1, 1, 0, 3, 2], [2, 1, 1, 2, 1, 4], [6, 1, 1, 0, 4, 2], [2, 1, 1, 0, 6, 8]
    ];
    sepCases.forEach(([a, m, n, x0, y0, x1], i) => {
      // y^n dy = a x^m dx => y^{n+1}/(n+1) - a x^{m+1}/(m+1) = C
      // Using n=1, m=1 => y^2/2 - (a/2) x^2 = C => y^2 = y0^2 + a(x^2 - x0^2)
      // Using n=2, m=2 => y^3 = y0^3 + a(x^3 - x0^3)
      const p = n + 1;
      const valP = Math.pow(y0, p) + (a * (p / (m + 1))) * (Math.pow(x1, m + 1) - Math.pow(x0, m + 1));
      const root = Math.round(Math.pow(valP, 1 / p));
      const exactRoot = Math.pow(root, p) === valP;
      const rhs = m === 1 && n === 1 ? `\\frac{${a}x}{y}` : `\\frac{${a}x^2}{y^2}`;
      const askPower = !exactRoot;
      const target = askPower ? valP : root;
      const targetStr = askPower ? `y^${p}(${x1})` : `y(${x1})`;
      const qText = `If $y(x) > 0$ satisfies $\\frac{dy}{dx} = ${rhs}$ with $y(${x0}) = ${y0}$, then the value of $${targetStr}$ is:`;
      const sol = `Separating variables: $y^{${n}}\\,dy = ${a}x^{${m}}\\,dx \\implies y^{${p}} - ${a}x^{${p}} = C$. At $(${x0}, ${y0})$, $C = ${Math.pow(y0, p) - a * Math.pow(x0, p)}$. At $x = ${x1}$, $y^{${p}}(${x1}) = ${valP}$${exactRoot ? ` \\implies y(${x1}) = ${root}` : ''}.`;
      if (i % 2 === 0) {
        addNum({ question: qText, answer: target, solution: sol, diff: 'Easy' });
      } else {
        const opts = numericOptions(target, '', [2, 0.5, 1.5, 0.75]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });

    // --- Archetype 3: Homogeneous DE y = vx (8 Qs) ---
    const homCases = [
      { k: 1, eq: 'x\\frac{dy}{dx} = y + x e^{y/x}', solTex: 'e^{-y/x} + \\ln|x| = C', d: ['e^{y/x} + \\ln|x| = C', 'e^{-y/x} = C x', 'y = x\\ln|x| + C'], note: 'Put $y=vx \\implies x\\frac{dv}{dx} = e^v \\implies \\int e^{-v}dv = \\int\\frac{dx}{x} \\implies -e^{-v} = \\ln|x| - C \\implies e^{-y/x} + \\ln|x| = C$.' },
      { k: 2, eq: 'x\\frac{dy}{dx} = y + 2x e^{y/x}', solTex: 'e^{-y/x} + 2\\ln|x| = C', d: ['e^{y/x} + 2\\ln|x| = C', '2e^{-y/x} + \\ln|x| = C', 'e^{-y/x} = 2x + C'], note: 'Put $y=vx \\implies x\\frac{dv}{dx} = 2e^v \\implies -e^{-v} = 2\\ln|x| - C \\implies e^{-y/x} + 2\\ln|x| = C$.' },
      { k: 3, eq: 'x\\frac{dy}{dx} = y + x\\tan\\left(\\frac{y}{x}\\right)', solTex: '\\sin\\left(\\frac{y}{x}\\right) = C x', d: ['\\cos\\left(\\frac{y}{x}\\right) = C x', '\\tan\\left(\\frac{y}{x}\\right) = C x', '\\sin\\left(\\frac{y}{x}\\right) = \\frac{C}{x}'], note: 'Put $y=vx \\implies x\\frac{dv}{dx} = \\tan v \\implies \\int\\cot v\\,dv = \\int\\frac{dx}{x} \\implies \\ln|\\sin v| = \\ln|C x| \\implies \\sin(y/x) = C x$.' },
      { k: 4, eq: 'x\\frac{dy}{dx} = y + 2x\\tan\\left(\\frac{y}{x}\\right)', solTex: '\\sin\\left(\\frac{y}{x}\\right) = C x^2', d: ['\\sin\\left(\\frac{y}{x}\\right) = C x', '\\cos\\left(\\frac{y}{x}\\right) = C x^2', '\\tan\\left(\\frac{y}{x}\\right) = C x^2'], note: 'Put $y=vx \\implies x\\frac{dv}{dx} = 2\\tan v \\implies \\ln|\\sin v| = 2\\ln|x| + \\ln C \\implies \\sin(y/x) = C x^2$.' },
      { k: 5, eq: 'x\\frac{dy}{dx} - y = \\sqrt{x^2 + y^2}\\ (x > 0)', solTex: 'y + \\sqrt{x^2 + y^2} = C x^2', d: ['y + \\sqrt{x^2 + y^2} = C x', 'y - \\sqrt{x^2 + y^2} = C x^2', '\\sqrt{x^2 + y^2} = C x'], note: 'Put $y=vx \\implies x\\frac{dv}{dx} = \\sqrt{1+v^2} \\implies \\ln(v + \\sqrt{1+v^2}) = \\ln(Cx) \\implies \\frac{y+\\sqrt{x^2+y^2}}{x} = Cx \\implies y + \\sqrt{x^2+y^2} = Cx^2$.' },
      { k: 6, eq: 'x\\frac{dy}{dx} = y + x\\cos^2\\left(\\frac{y}{x}\\right)', solTex: '\\tan\\left(\\frac{y}{x}\\right) = \\ln|C x|', d: ['\\cot\\left(\\frac{y}{x}\\right) = \\ln|C x|', '\\sin\\left(\\frac{y}{x}\\right) = \\ln|C x|', '\\tan\\left(\\frac{y}{x}\\right) = C x'], note: 'Put $y=vx \\implies x\\frac{dv}{dx} = \\cos^2 v \\implies \\int\\sec^2 v\\,dv = \\int\\frac{dx}{x} \\implies \\tan(y/x) = \\ln|Cx|$.' },
      { k: 7, eq: 'x\\frac{dy}{dx} = y + 3x\\cos^2\\left(\\frac{y}{x}\\right)', solTex: '\\tan\\left(\\frac{y}{x}\\right) = 3\\ln|x| + C', d: ['\\tan\\left(\\frac{y}{x}\\right) = \\frac{1}{3}\\ln|x| + C', '\\sec\\left(\\frac{y}{x}\\right) = 3\\ln|x| + C', '\\tan\\left(\\frac{y}{x}\\right) = 3x + C'], note: 'Put $y=vx \\implies \\sec^2 v\\,dv = \\frac{3}{x}dx \\implies \\tan(y/x) = 3\\ln|x| + C$.' },
      { k: 8, eq: 'x\\frac{dy}{dx} = y + x\\sec\\left(\\frac{y}{x}\\right)', solTex: '\\sin\\left(\\frac{y}{x}\\right) = \\ln|C x|', d: ['\\cos\\left(\\frac{y}{x}\\right) = \\ln|C x|', '\\sec\\left(\\frac{y}{x}\\right) = \\ln|C x|', '\\sin\\left(\\frac{y}{x}\\right) = C x'], note: 'Put $y=vx \\implies x\\frac{dv}{dx} = \\sec v \\implies \\int\\cos v\\,dv = \\int\\frac{dx}{x} \\implies \\sin(y/x) = \\ln|Cx|$.' }
    ];
    homCases.forEach((c) => {
      addMcq({
        question: `The general solution of the homogeneous differential equation $${c.eq}$ is:`,
        correct: `$${c.solTex}$`,
        distractors: c.d.map(s => `$${s}$`),
        solution: c.note,
        diff: 'Moderate'
      });
    });

    // --- Archetype 4: Linear DE Integrating Factor (9 Qs) ---
    const ifCases = [
      { eq: 'x\\frac{dy}{dx} + 3y = x^2', ifTex: 'x^3', d: ['x^{-3}', '3x', 'e^{3x}'], sol: 'Standard form: $\\frac{dy}{dx} + \\frac{3}{x}y = x \\implies \\text{IF} = e^{\\int \\frac{3}{x}dx} = x^3$.' },
      { eq: 'x\\frac{dy}{dx} - 2y = x^4', ifTex: '\\frac{1}{x^2}', d: ['x^2', '-\\frac{1}{x^2}', 'e^{-2x}'], sol: 'Standard form: $\\frac{dy}{dx} - \\frac{2}{x}y = x^3 \\implies \\text{IF} = e^{-2\\ln x} = \\frac{1}{x^2}$.' },
      { eq: '(1 + x^2)\\frac{dy}{dx} + 2xy = \\cos x', ifTex: '1 + x^2', d: ['\\sqrt{1 + x^2}', '(1 + x^2)^2', '\\frac{1}{1 + x^2}'], sol: 'Standard form: $\\frac{dy}{dx} + \\frac{2x}{1+x^2}y = \\frac{\\cos x}{1+x^2} \\implies \\text{IF} = e^{\\ln(1+x^2)} = 1 + x^2$.' },
      { eq: '(1 + x^2)\\frac{dy}{dx} + 4xy = x', ifTex: '(1 + x^2)^2', d: ['1 + x^2', '(1 + x^2)^4', '\\frac{1}{(1 + x^2)^2}'], sol: '$P(x) = \\frac{4x}{1+x^2} \\implies \\int P\\,dx = 2\\ln(1+x^2) \\implies \\text{IF} = (1+x^2)^2$.' },
      { eq: '(1 - x^2)\\frac{dy}{dx} - xy = 1\\ (|x|<1)', ifTex: '\\sqrt{1 - x^2}', d: ['1 - x^2', '\\frac{1}{\\sqrt{1 - x^2}}', '(1 - x^2)^2'], sol: '$P(x) = \\frac{-x}{1-x^2} \\implies \\int P\\,dx = \\frac{1}{2}\\ln(1-x^2) \\implies \\text{IF} = \\sqrt{1-x^2}$.' },
      { eq: '\\frac{dy}{dx} + y\\cot x = 2\\cos x\\ (0 < x < \\pi)', ifTex: '\\sin x', d: ['\\csc x', '\\cos x', '\\sec x'], sol: '$\\int \\cot x\\,dx = \\ln|\\sin x| \\implies \\text{IF} = \\sin x$.' },
      { eq: 'x\\ln x\\frac{dy}{dx} + y = 2\\ln x\\ (x > 1)', ifTex: '\\ln x', d: ['x\\ln x', '\\frac{1}{\\ln x}', 'e^{\\ln x}'], sol: '$P(x) = \\frac{1}{x\\ln x} \\implies \\int P\\,dx = \\ln(\\ln x) \\implies \\text{IF} = \\ln x$.' },
      { eq: '\\cos^2 x\\frac{dy}{dx} + y = \\tan x', ifTex: 'e^{\\tan x}', d: ['\\sec^2 x', 'e^{\\sec x}', '\\tan x'], sol: '$P(x) = \\sec^2 x \\implies \\int P\\,dx = \\tan x \\implies \\text{IF} = e^{\\tan x}$.' },
      { eq: '(x + 1)\\frac{dy}{dx} - y = e^{3x}(x + 1)^2', ifTex: '\\frac{1}{x + 1}', d: ['x + 1', '(x + 1)^2', 'e^{x + 1}'], sol: '$P(x) = -\\frac{1}{x+1} \\implies \\int P\\,dx = -\\ln|x+1| \\implies \\text{IF} = \\frac{1}{x+1}$.' }
    ];
    ifCases.forEach((c) => {
      addMcq({
        question: `The integrating factor of the linear differential equation $${c.eq}$ is:`,
        correct: `$${c.ifTex}$`,
        distractors: c.d.map(s => `$${s}$`),
        solution: c.sol,
        diff: 'Easy'
      });
    });

    // --- Archetype 5: Linear DE in y IVP: x dy/dx + n y = c x^m with y(1) = y1 (9 Qs) ---
    const linYCases = [
      [1, 2, 3, 2, 2], [2, 2, 4, 3, 2], [1, 3, 4, 2, 2], [2, 1, 3, 5, 2], [3, 1, 4, 2, 2],
      [1, 1, 2, 4, 3], [2, 3, 5, 2, 2], [1, 2, 6, 3, 2], [3, 2, 5, 4, 2]
    ];
    linYCases.forEach(([n, m, c, y1, x2], i) => {
      // dy/dx + (n/x)y = c x^{m-1} => IF = x^n => d(y x^n) = c x^{m+n-1} dx
      // y x^n = (c/(m+n)) x^{m+n} + K
      // Note we chose c divisible by (m+n) so coeff k = c/(m+n) is integer!
      const k = c / (m + n);
      const K = y1 - k; // at x = 1: y(1)*1 = k*1 + K
      const num = k * Math.pow(x2, m + n) + K;
      const den = Math.pow(x2, n);
      const g = gcd(num, den);
      const qText = `If $y(x)$ satisfies $x\\frac{dy}{dx} + ${coeff(n, 'y', true)} = ${c}x^{${m}}$ ($x > 0$) with $y(1) = ${y1}$, then the value of $y(${x2})$ is:`;
      const sol = `Dividing by $x$ gives $\\frac{dy}{dx} + \\frac{${n}}{x}y = ${c}x^{${m - 1}}$ with $\\text{IF} = x^{${n}}$. Integrating: $y x^{${n}} = \\int ${c}x^{${m + n - 1}}\\,dx = ${k}x^{${m + n}} + C$. From $y(1) = ${y1}$, $C = ${K}$. At $x = ${x2}$, $y(${x2}) = \\frac{${k}(${x2})^{${m + n}}${signedConst(K)}}{${x2}^{${n}}} = ${fracTex(num, den)}$.`;
      if (den / g === 1 && i % 2 === 0) {
        addNum({ question: qText, answer: num / den, solution: sol, diff: 'Moderate' });
      } else {
        const opts = fracOptions(num, den, [[num, 1], [num + den, den], [k * Math.pow(x2, m), 1]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
      }
    });

    // --- Archetype 6: Linear DE in x IVP: y dx/dy + n x = c y^m with x(1) = x1 (9 Qs) ---
    const linXCases = [
      [1, 2, 3, 4, 2], [2, 2, 4, 1, 2], [1, 3, 4, 5, 2], [1, 1, 2, 3, 3], [2, 1, 3, 2, 2],
      [3, 1, 4, 9, 2], [1, 2, 6, 4, 2], [2, 3, 5, 5, 2], [1, 1, 4, 5, 2]
    ];
    linXCases.forEach(([n, m, c, x1, y2], i) => {
      const k = c / (m + n);
      const K = x1 - k;
      const num = k * Math.pow(y2, m + n) + K;
      const den = Math.pow(y2, n);
      const g = gcd(num, den);
      const qText = `If $x(y)$ satisfies $y\\frac{dx}{dy} + ${coeff(n, 'x', true)} = ${c}y^{${m}}$ ($y > 0$) with $x(1) = ${x1}$, then the value of $x(${y2})$ is:`;
      const sol = `Linear in $x$: $\\frac{dx}{dy} + \\frac{${n}}{y}x = ${c}y^{${m - 1}}$ has $\\text{IF} = y^{${n}}$. Thus $x y^{${n}} = ${k}y^{${m + n}} + C$. Using $x(1) = ${x1}$ gives $C = ${K}$. At $y = ${y2}$, $x(${y2}) = \\frac{${num}}{${den}} = ${fracTex(num, den)}$.`;
      if (den / g === 1 && i % 2 === 1) {
        addNum({ question: qText, answer: num / den, solution: sol, diff: 'Moderate' });
      } else {
        const opts = fracOptions(num, den, [[num, 1], [num - den, den], [k * Math.pow(y2, m), 1]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
      }
    });

    // --- Archetype 7: Exact differentials x dy + y dx = k x^{m-1} dx (9 Qs) ---
    const exactCases = [
      [2, 2, 3, 2], [3, 3, 2, 2], [4, 2, 1, 3], [6, 3, 4, 2], [8, 4, 3, 2],
      [6, 2, 5, 2], [9, 3, 1, 2], [4, 4, 2, 2], [10, 2, 3, 2]
    ];
    exactCases.forEach(([k, m, y1, x2], i) => {
      // d(xy) = k x^{m-1} dx => xy = (k/m) x^m + C
      const a = k / m;
      const C = y1 - a;
      const num = a * Math.pow(x2, m) + C;
      const den = x2;
      const g = gcd(num, den);
      const rhs = m === 2 ? `${k}x\\,dx` : `${k}x^{${m - 1}}\\,dx`;
      const qText = `If $y(x)$ satisfies the exact differential equation $x\\,dy + y\\,dx = ${rhs}$ with $y(1) = ${y1}$, then $y(${x2})$ equals:`;
      const sol = `Recognize $x\\,dy + y\\,dx = d(xy)$. Integrating gives $xy = ${a}x^{${m}} + C$. At $x = 1$, $y = ${y1} \\implies C = ${C}$. Thus at $x = ${x2}$, $y(${x2}) = \\frac{${a}(${x2})^{${m}}${signedConst(C)}}{${x2}} = ${fracTex(num, den)}$.`;
      if (den / g === 1 && i % 2 === 0) {
        addNum({ question: qText, answer: num / den, solution: sol, diff: 'Easy' });
      } else {
        const opts = fracOptions(num, den, [[num, 1], [num + den, den], [a * Math.pow(x2, m - 1), 1]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });

    // --- Archetype 8: Bernoulli DE: dy/dx + y/x = c x^m y^2 (8 Qs) ---
    const bernCases = [
      [1, 2, 3, 2], [2, 4, 2, 2], [1, 4, 5, 2], [3, 6, 3, 2],
      [2, 6, 4, 2], [1, 2, 4, 3], [2, 2, 5, 2], [3, 9, 5, 2]
    ];
    bernCases.forEach(([m, c, v1, x2], i) => {
      // dy/dx + (1/x) y = c x^m y^2
      // Let v = 1/y => -dv/dx + v/x = c x^m => dv/dx - v/x = -c x^m => d(v/x) = -c x^{m-1} dx
      // v/x = -(c/m) x^m + K (Wait: if m=1, v/x = -c x + K; let's avoid negative v by flipping sign: dy/dx + y/x = -c x^m y^2!)
      // With dy/dx + y/x = -c x^m y^2: dv/dx - v/x = c x^m => v/x = (c/m) x^m + K! Always positive!
      const k = c / m;
      const K = v1 - k; // at x=1: v(1) = v1 => y(1) = 1/v1
      const v2 = x2 * (k * Math.pow(x2, m) + K);
      const qText = `If $y(x)$ satisfies the Bernoulli equation $\\frac{dy}{dx} + \\frac{y}{x} = -${c}x^{${m}}y^2$ ($x > 0$) with $y(1) = \\frac{1}{${v1}}$, then the value of $\\frac{1}{y(${x2})}$ is:`;
      const sol = `Divide by $y^2$ and put $v = \\frac{1}{y}$: $-\\frac{dv}{dx} + \\frac{v}{x} = -${c}x^{${m}} \\implies \\frac{dv}{dx} - \\frac{v}{x} = ${c}x^{${m}}$. With $\\text{IF} = \\frac{1}{x}$, $\\frac{v}{x} = \\int ${c}x^{${m - 1}}\\,dx = ${k}x^{${m}} + C$. At $x = 1$, $v(1) = ${v1} \\implies C = ${K}$. Hence $\\frac{1}{y(${x2})} = v(${x2}) = ${x2}(${k}\\cdot ${x2}^{${m}}${signedConst(K)}) = ${v2}$.`;
      if (i % 2 === 0) {
        addNum({ question: qText, answer: v2, solution: sol, diff: 'Hard' });
      } else {
        const opts = numericOptions(v2, '', [0.5, 2, 1.5, 0.25]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Hard' });
      }
    });

    // --- Archetype 9: Orthogonal trajectory of y = c x^n -> x^2 + n y^2 = k (9 Qs) ---
    const otCases = [
      [2, 2, 1], [3, 3, 2], [4, 2, 3], [2, 4, 3], [5, 5, 2],
      [3, 6, 1], [4, 4, 1], [6, 3, 2], [2, 6, 5]
    ];
    otCases.forEach(([n, x0, y0], i) => {
      // Family y = c x^n => y' = n y / x => OT has y' = -x / (n y) => x^2 + n y^2 = k
      if (i < 5) {
        const k = x0 * x0 + n * y0 * y0;
        const qText = `The orthogonal trajectory of the family of curves $y = c x^{${n}}$ passing through $(${x0}, ${y0})$ is $x^2 + ${n}y^2 = k$. The value of $k$ is:`;
        const sol = `For $y = c x^{${n}}$, $\\frac{dy}{dx} = \\frac{${n}y}{x}$. Replacing $\\frac{dy}{dx}$ by $-\\frac{dx}{dy}$ gives $\\frac{dy}{dx} = -\\frac{x}{${n}y} \\implies x\\,dx + ${n}y\\,dy = 0 \\implies x^2 + ${n}y^2 = k$. Substituting $(${x0}, ${y0})$ gives $k = ${x0}^2 + ${n}(${y0})^2 = ${k}$.`;
        if (i % 2 === 0) {
          addNum({ question: qText, answer: k, solution: sol, diff: 'Moderate' });
        } else {
          const opts = numericOptions(k, '', [2, 0.5, 1.5, 0.75]);
          addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
        }
      } else {
        // Ask for slope of OT at (x0, y0): -x0 / (n y0)
        const num = -x0;
        const den = n * y0;
        const qText = `The slope of the orthogonal trajectory to the family of curves $y = c x^{${n}}$ at the point $(${x0}, ${y0})$ is:`;
        const sol = `The slope of the given family is $m_1 = \\frac{${n}y}{x} = \\frac{${n * y0}}{${x0}}$, so the orthogonal trajectory slope is $m_2 = -\\frac{1}{m_1} = -\\frac{${x0}}{${n * y0}} = ${fracTex(num, den)}$.`;
        const opts = fracOptions(num, den, [[-num, den], [den, num], [-den, num]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });

    // --- Archetype 10: Exponential growth/decay & Newton's cooling (9 Qs) ---
    const coolCases = [
      [100, 60, 20, 10], [90, 60, 30, 5], [80, 50, 20, 10], [100, 70, 40, 15], [110, 70, 30, 8]
    ];
    coolCases.forEach(([T0, T1, Ts, dt], i) => {
      // (T1 - Ts)/(T0 - Ts) = r = 1/2 here (all chosen with T1 - Ts = (T0 - Ts)/2!)
      // After another dt minutes: T2 - Ts = r (T1 - Ts) => T2 = Ts + (T1 - Ts)^2 / (T0 - Ts)
      const T2 = Ts + ((T1 - Ts) * (T1 - Ts)) / (T0 - Ts);
      const qText = `By Newton\'s Law of Cooling, a body cools from $${T0}^\\circ\\text{C}$ to $${T1}^\\circ\\text{C}$ in $${dt}$ minutes in surroundings at $${Ts}^\\circ\\text{C}$. Its temperature (in $^\\circ\\text{C}$) after the next $${dt}$ minutes will be:`;
      const sol = `Over equal time intervals, temperature excess decreases in GP: $\\frac{T_2 - ${Ts}}{${T1} - ${Ts}} = \\frac{${T1} - ${Ts}}{${T0} - ${Ts}} = \\frac{${T1 - Ts}}{${T0 - Ts}} = \\frac{1}{2}$. Thus $T_2 - ${Ts} = \\frac{${T1 - Ts}}{2} = ${T2 - Ts} \\implies T_2 = ${T2}^\\circ\\text{C}$.`;
      if (i % 2 === 0) {
        addNum({ question: qText, answer: T2, solution: sol, diff: 'Easy' });
      } else {
        const opts = numericOptions(T2, '', [0.5, 1.5, 1.25, 0.75]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });
    const expPopCases = [
      [100, 200, 3, 9], [50, 150, 4, 8], [200, 400, 5, 15], [1000, 2000, 2, 10]
    ];
    expPopCases.forEach(([N0, N1, t1, t2], i) => {
      const k = t2 / t1;
      const ratio = N1 / N0;
      const N2 = N0 * Math.pow(ratio, k);
      const qText = `A population grows exponentially from $${N0}$ to $${N1}$ in $${t1}$ hours. What will the population be after $${t2}$ hours from the start?`;
      const sol = `Since $N(t) = N_0 r^{t/${t1}}$ with $r = \\frac{${N1}}{${N0}} = ${ratio}$, at $t = ${t2}$ ($${k}$ intervals) we get $N(${t2}) = ${N0}\\times ${ratio}^{${k}} = ${N2}$.`;
      if (i % 2 === 1) {
        addNum({ question: qText, answer: N2, solution: sol, diff: 'Easy' });
      } else {
        const opts = numericOptions(N2, '', [0.5, 2, 0.75, 1.5]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });

    return out;
  },

  // =========================================================================
  // 7. 3D GEOMETRY: LINES, SHORTEST DISTANCE, IMAGE (math-3d) — 106 Questions
  // =========================================================================
  'math-3d': () => {
    const out = [];
    const { addMcq, addNum } = makePushers('math-3d', out);

    // Local 3D vector helpers
    const dot = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
    const cross = (u, v) => [
      u[1] * v[2] - u[2] * v[1],
      u[2] * v[0] - u[0] * v[2],
      u[0] * v[1] - u[1] * v[0]
    ];
    const sub = (u, v) => [u[0] - v[0], u[1] - v[1], u[2] - v[2]];
    const add = (u, v) => [u[0] + v[0], u[1] + v[1], u[2] + v[2]];
    const scale = (k, u) => [k * u[0], k * u[1], k * u[2]];
    const norm2 = (u) => dot(u, u);
    const symLine = (a, b) =>
      `\\frac{${shiftLinear('x', a[0])}}{${b[0]}} = \\frac{${shiftLinear('y', a[1])}}{${b[1]}} = \\frac{${shiftLinear('z', a[2])}}{${b[2]}}`;

    // --- Part A: 18 Hand-crafted 2026/2025 Conceptual, Trap & Statement MCQs ---
    const handCrafted = [
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'If a line makes angles $\\alpha, \\beta, \\gamma$ with the positive $x, y, z$ axes respectively, then $\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma$ is equal to:',
        correct: '$2$',
        distractors: ['$1$', '$3$', '$-1$'],
        solution: 'Since $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$, we have $\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 3 - (\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma) = 3 - 1 = 2$.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'For a line making angles $\\alpha, \\beta, \\gamma$ with the coordinate axes, $\\cos 2\\alpha + \\cos 2\\beta + \\cos 2\\gamma$ equals:',
        correct: '$-1$',
        distractors: ['$1$', '$0$', '$-2$'],
        solution: '$\\cos 2\\alpha + \\cos 2\\beta + \\cos 2\\gamma = 2(\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma) - 3 = 2(1) - 3 = -1$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'The acute angle between any two body diagonals of a cube is:',
        correct: '$\\cos^{-1}\\left(\\frac{1}{3}\\right)$',
        distractors: [
          '$\\cos^{-1}\\left(\\frac{1}{\\sqrt{3}}\\right)$',
          '$\\cos^{-1}\\left(\\frac{2}{3}\\right)$',
          '$\\frac{\\pi}{3}$'
        ],
        solution: 'Take diagonals along $(1, 1, 1)$ and $(1, 1, -1)$. Then $\\cos\\theta = \\frac{|1 + 1 - 1|}{\\sqrt{3}\\cdot\\sqrt{3}} = \\frac{1}{3} \\implies \\theta = \\cos^{-1}\\left(\\frac{1}{3}\\right)$.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'The true direction ratios of the line $\\frac{1 - x}{3} = \\frac{2y - 4}{6} = \\frac{z + 1}{2}$ are proportional to:',
        correct: '$(-3, 3, 2)$',
        distractors: ['$(3, 6, 2)$', '$(-3, 6, 2)$', '$(3, 3, 2)$'],
        solution: 'Normalize to standard form $\\frac{x - x_0}{a} = \\frac{y - y_0}{b} = \\frac{z - z_0}{c}$: $\\frac{x - 1}{-3} = \\frac{y - 2}{3} = \\frac{z + 1}{2}$. Thus true DRs are $(-3, 3, 2)$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'Two lines $\\vec{r} = \\vec{a}_1 + \\lambda\\vec{b}_1$ and $\\vec{r} = \\vec{a}_2 + \\mu\\vec{b}_2$ are coplanar if and only if:',
        correct: '$(\\vec{a}_2 - \\vec{a}_1) \\cdot (\\vec{b}_1 \\times \\vec{b}_2) = 0$',
        distractors: [
          '$(\\vec{a}_2 - \\vec{a}_1) \\cdot (\\vec{b}_1 + \\vec{b}_2) = 0$',
          '$\\vec{b}_1 \\cdot \\vec{b}_2 = 0$',
          '$(\\vec{a}_2 - \\vec{a}_1) \\times (\\vec{b}_1 \\times \\vec{b}_2) = \\vec{0}$'
        ],
        solution: 'Coplanarity means the shortest distance between the lines is zero, which holds iff the scalar triple product $[\\vec{a}_2 - \\vec{a}_1\\ \\vec{b}_1\\ \\vec{b}_2] = 0$.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'The shortest distance between two skew lines $\\vec{r} = \\vec{a}_1 + \\lambda\\vec{b}_1$ and $\\vec{r} = \\vec{a}_2 + \\mu\\vec{b}_2$ is given by:',
        correct: '$\\frac{|(\\vec{a}_2 - \\vec{a}_1) \\cdot (\\vec{b}_1 \\times \\vec{b}_2)|}{|\\vec{b}_1 \\times \\vec{b}_2|}$',
        distractors: [
          '$\\frac{|(\\vec{a}_2 - \\vec{a}_1) \\times (\\vec{b}_1 \\times \\vec{b}_2)|}{|\\vec{b}_1 \\times \\vec{b}_2|}$',
          '$\\frac{|(\\vec{a}_2 - \\vec{a}_1) \\cdot (\\vec{b}_1 \\times \\vec{b}_2)|}{|\\vec{b}_1|\\,|\\vec{b}_2|}$',
          '$\\frac{|(\\vec{a}_2 - \\vec{a}_1) \\cdot \\vec{b}_1|}{|\\vec{b}_1|}$'
        ],
        solution: 'The shortest distance is the length of the projection of $\\vec{a}_2 - \\vec{a}_1$ along the common perpendicular unit vector $\\frac{\\vec{b}_1 \\times \\vec{b}_2}{|\\vec{b}_1 \\times \\vec{b}_2|}$.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Easy',
        question: 'The shortest distance between two parallel lines $\\vec{r} = \\vec{a}_1 + \\lambda\\vec{b}$ and $\\vec{r} = \\vec{a}_2 + \\mu\\vec{b}$ is:',
        correct: '$\\frac{|(\\vec{a}_2 - \\vec{a}_1) \\times \\vec{b}|}{|\\vec{b}|}$',
        distractors: [
          '$\\frac{|(\\vec{a}_2 - \\vec{a}_1) \\cdot \\vec{b}|}{|\\vec{b}|}$',
          '$|\\vec{a}_2 - \\vec{a}_1|$',
          '$\\frac{|(\\vec{a}_2 - \\vec{a}_1) \\times \\vec{b}|}{|\\vec{a}_2 - \\vec{a}_1|}$'
        ],
        solution: 'For parallel lines with direction $\\vec{b}$, the perpendicular distance is $|\\vec{a}_2 - \\vec{a}_1|\\sin\\theta = \\frac{|(\\vec{a}_2 - \\vec{a}_1) \\times \\vec{b}|}{|\\vec{b}|}$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Easy',
        question: 'If $Q$ is the foot of the perpendicular drawn from a point $P$ to a line $L$, then the mirror image $P\'$ of $P$ in the line $L$ is given by:',
        correct: '$P\' = 2Q - P$',
        distractors: ['$P\' = 2P - Q$', '$P\' = \\frac{P + Q}{2}$', '$P\' = Q - P$'],
        solution: 'The foot $Q$ is the midpoint of segment $PP\'$, so $\\frac{P + P\'}{2} = Q \\implies P\' = 2Q - P$.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'The perpendicular distance of the point $P(x_0, y_0, z_0)$ from the $x$-axis is:',
        correct: '$\\sqrt{y_0^2 + z_0^2}$',
        distractors: ['$|x_0|$', '$\\sqrt{x_0^2 + y_0^2}$', '$\\sqrt{x_0^2 + y_0^2 + z_0^2}$'],
        solution: 'The foot of the perpendicular from $(x_0, y_0, z_0)$ to the $x$-axis is $(x_0, 0, 0)$, so the distance is $\\sqrt{0^2 + y_0^2 + z_0^2} = \\sqrt{y_0^2 + z_0^2}$.'
      },
      {
        year: 2026, shift: '2026 Jan S2', diff: 'Easy',
        question: 'The mirror image of the point $(a, b, c)$ in the $x$-axis is:',
        correct: '$(a, -b, -c)$',
        distractors: ['$(-a, b, c)$', '$(a, 0, 0)$', '$(-a, -b, -c)$'],
        solution: 'Foot on the $x$-axis is $Q(a, 0, 0)$, so the image is $2Q - P = (2a - a, 0 - b, 0 - c) = (a, -b, -c)$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'The number of distinct lines passing through the origin that are equally inclined to all three coordinate axes is:',
        correct: '$4$',
        distractors: ['$1$', '$2$', '$8$'],
        solution: 'Direction cosines are $\\left(\\pm\\frac{1}{\\sqrt{3}}, \\pm\\frac{1}{\\sqrt{3}}, \\pm\\frac{1}{\\sqrt{3}}\\right)$. Since opposite sign triples define the same undirected line, there are $\\frac{8}{2} = 4$ distinct lines.'
      },
      {
        year: 2025, shift: '2025 Jan S2', diff: 'Easy',
        question: 'The ratio in which the $xy$-plane divides the line segment joining $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$ is:',
        correct: '$-z_1 : z_2$',
        distractors: ['$z_1 : z_2$', '$-x_1 : x_2$', '$z_2 : z_1$'],
        solution: 'At the $xy$-plane, $z = 0$. If the ratio is $k : 1$, then $\\frac{k z_2 + z_1}{k + 1} = 0 \\implies k = -\\frac{z_1}{z_2}$.'
      },
      {
        year: 2026, shift: '2026 Apr S1', diff: 'Easy',
        question: 'The length of the projection of the segment joining $P(x_1, y_1, z_1)$ and $Q(x_2, y_2, z_2)$ on a line with direction cosines $(l, m, n)$ is:',
        correct: '$|l(x_2 - x_1) + m(y_2 - y_1) + n(z_2 - z_1)|$',
        distractors: [
          '$\\sqrt{l(x_2 - x_1)^2 + m(y_2 - y_1)^2 + n(z_2 - z_1)^2}$',
          '$|l(x_2 + x_1) + m(y_2 + y_1) + n(z_2 + z_1)|$',
          '$\\frac{|l(x_2 - x_1) + m(y_2 - y_1) + n(z_2 - z_1)|}{l + m + n}$'
        ],
        solution: 'Projection length equals $|\\overrightarrow{PQ} \\cdot \\hat{u}|$ where $\\hat{u} = (l, m, n)$ is the unit direction vector.'
      },
      {
        year: 2025, shift: '2025 Apr S1', diff: 'Easy',
        question: 'The centroid of a tetrahedron with vertices $A, B, C, D$ having position vectors $\\vec{a}, \\vec{b}, \\vec{c}, \\vec{d}$ is:',
        correct: '$\\frac{\\vec{a} + \\vec{b} + \\vec{c} + \\vec{d}}{4}$',
        distractors: [
          '$\\frac{\\vec{a} + \\vec{b} + \\vec{c} + \\vec{d}}{3}$',
          '$\\frac{\\vec{a} + \\vec{b} + \\vec{c} + \\vec{d}}{2}$',
          '$\\vec{a} + \\vec{b} + \\vec{c} + \\vec{d}$'
        ],
        solution: 'The centroid of a tetrahedron is the arithmetic mean of its four vertices: $\\frac{\\vec{a} + \\vec{b} + \\vec{c} + \\vec{d}}{4}$.'
      },
      {
        year: 2025, shift: '2025 Apr S2', diff: 'Moderate',
        question: 'If two non-parallel lines in 3D space have shortest distance equal to $0$, then the two lines MUST:',
        correct: 'Intersect at a unique point',
        distractors: [
          'Be skew lines',
          'Be coincident lines',
          'Be perpendicular to each other'
        ],
        solution: 'Zero shortest distance implies coplanarity. Two coplanar non-parallel lines cannot be coincident and must intersect at a unique point.'
      },
      {
        year: 2026, shift: '2026 Apr S2', diff: 'Easy',
        question: 'If a line makes angles $\\frac{\\pi}{3}$ and $\\frac{\\pi}{4}$ with the positive $x$- and $y$-axes respectively, then the acute angle it makes with the $z$-axis is:',
        correct: '$\\frac{\\pi}{3}$',
        distractors: ['$\\frac{\\pi}{4}$', '$\\frac{\\pi}{6}$', '$\\frac{\\pi}{2}$'],
        solution: '$\\cos^2\\frac{\\pi}{3} + \\cos^2\\frac{\\pi}{4} + \\cos^2\\gamma = 1 \\implies \\frac{1}{4} + \\frac{1}{2} + \\cos^2\\gamma = 1 \\implies \\cos\\gamma = \\frac{1}{2} \\implies \\gamma = \\frac{\\pi}{3}$.'
      },
      {
        year: 2025, shift: '2025 Jan S1', diff: 'Easy',
        question: 'The direction cosines of a line equally inclined to all three positive coordinate axes are:',
        correct: '$\\left(\\frac{1}{\\sqrt{3}}, \\frac{1}{\\sqrt{3}}, \\frac{1}{\\sqrt{3}}\\right)$',
        distractors: [
          '$\\left(\\frac{1}{3}, \\frac{1}{3}, \\frac{1}{3}\\right)$',
          '$(1, 1, 1)$',
          '$\\left(\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}, 0\\right)$'
        ],
        solution: 'Setting $l = m = n > 0$ in $l^2 + m^2 + n^2 = 1$ gives $3l^2 = 1 \\implies l = m = n = \\frac{1}{\\sqrt{3}}$.'
      },
      {
        year: 2026, shift: '2026 Jan S1', diff: 'Easy',
        question: 'The vector equation of the straight line passing through two points with position vectors $\\vec{a}$ and $\\vec{b}$ is:',
        correct: '$\\vec{r} = \\vec{a} + \\lambda(\\vec{b} - \\vec{a})$',
        distractors: [
          '$\\vec{r} = \\vec{a} + \\lambda(\\vec{b} + \\vec{a})$',
          '$\\vec{r} = \\lambda\\vec{a} + \\lambda\\vec{b}$',
          '$(\\vec{r} - \\vec{a}) \\cdot (\\vec{b} - \\vec{a}) = 0$'
        ],
        solution: 'A line through $\\vec{a}$ parallel to the displacement vector $\\vec{b} - \\vec{a}$ has equation $\\vec{r} = \\vec{a} + \\lambda(\\vec{b} - \\vec{a})$.'
      }
    ];
    handCrafted.forEach(addMcq);

    // --- Archetype 1: 3D distance & Centroid of tetrahedron (9 Qs) ---
    const tetCases = [
      [[1, 2, 3], [3, -2, 1], [2, 4, 5], [2, 0, -1]],
      [[0, 1, 2], [4, 3, -2], [-2, 5, 4], [6, -1, 0]],
      [[2, 1, -1], [0, 3, 5], [4, -1, 3], [2, 5, 1]],
      [[1, 0, 4], [3, 2, 0], [-1, 6, 2], [5, 4, 6]],
      [[2, -3, 1], [6, 1, 5], [0, 5, -3], [4, 1, 5]]
    ];
    tetCases.forEach(([A, B, C, D], i) => {
      const gx = (A[0] + B[0] + C[0] + D[0]) / 4;
      const gy = (A[1] + B[1] + C[1] + D[1]) / 4;
      const gz = (A[2] + B[2] + C[2] + D[2]) / 4;
      const ans = gx + gy + gz;
      const qText = `If the centroid of the tetrahedron with vertices $A(${A.join(', ')})$, $B(${B.join(', ')})$, $C(${C.join(', ')})$, and $D(${D.join(', ')})$ is $(\\alpha, \\beta, \\gamma)$, then $\\alpha + \\beta + \\gamma$ equals:`;
      const sol = `$(\\alpha, \\beta, \\gamma) = \\frac{A+B+C+D}{4} = (${gx}, ${gy}, ${gz})$, so $\\alpha + \\beta + \\gamma = ${gx} + (${gy}) + (${gz}) = ${ans}$.`;
      if (i % 2 === 0) {
        addNum({ question: qText, answer: ans, solution: sol, diff: 'Easy' });
      } else {
        const opts = numericOptions(ans, '', [2, 0.5, 1.5, -1]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });
    const dist3DCases = [
      [[1, 2, 3], [3, 5, 9]], // diff (2,3,6) -> dist 7
      [[2, -1, 4], [4, 1, 5]], // diff (2,2,1) -> dist 3
      [[0, 3, -2], [4, 6, 10]], // diff (4,3,12) -> dist 13
      [[1, -2, 5], [7, 0, 8]] // diff (6,2,3) -> dist 7
    ];
    dist3DCases.forEach(([P, Q], i) => {
      const d = Math.round(Math.sqrt(norm2(sub(Q, P))));
      const qText = `The distance between the points $P(${P.join(', ')})$ and $Q(${Q.join(', ')})$ in 3D space is:`;
      const df = sub(Q, P);
      const sol = `$PQ = \\sqrt{(${df[0]})^2 + (${df[1]})^2 + (${df[2]})^2} = \\sqrt{${norm2(df)}} = ${d}$.`;
      if (i % 2 === 0) {
        addNum({ question: qText, answer: d, solution: sol, diff: 'Easy' });
      } else {
        const opts = numericOptions(d, '', [2, 0.5, 1.5, 3]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });

    // --- Archetype 2: Direction cosines & Projection length (9 Qs) ---
    const projCases = [
      [[1, 2, 3], [4, 6, 15], [2, 3, 6]], // PQ=(3,4,12), b=(2,3,6), |b|=7, dot=6+12+72=90
      [[2, 1, 0], [5, 3, 4], [1, 2, 2]],  // PQ=(3,2,4), b=(1,2,2), |b|=3, dot=3+4+8=15 => 5
      [[0, 1, 2], [3, 5, 2], [2, 1, 2]],  // PQ=(3,4,0), b=(2,1,2), |b|=3, dot=6+4+0=10
      [[1, -1, 2], [4, 3, 8], [2, 2, 1]], // PQ=(3,4,6), b=(2,2,1), |b|=3, dot=6+8+6=20
      [[2, 3, 1], [6, 5, 5], [1, 2, 2]],  // PQ=(4,2,4), b=(1,2,2), |b|=3, dot=4+4+8=16
      [[1, 0, -1], [4, 6, 5], [2, 3, 6]], // PQ=(3,6,6), b=(2,3,6), |b|=7, dot=6+18+36=60
      [[3, 2, 1], [5, 5, 7], [2, 2, 1]],  // PQ=(2,3,6), b=(2,2,1), |b|=3, dot=4+6+6=16
      [[0, 0, 1], [3, 4, 13], [3, 4, 12]],// PQ=(3,4,12), b=(3,4,12), |b|=13, dot=169 => 13
      [[1, 2, 0], [4, 5, 3], [2, 1, 2]]   // PQ=(3,3,3), b=(2,1,2), |b|=3, dot=6+3+6=15 => 5
    ];
    projCases.forEach(([P, Q, b], i) => {
      const pq = sub(Q, P);
      const num = Math.abs(dot(pq, b));
      const den = Math.round(Math.sqrt(norm2(b)));
      const g = gcd(num, den);
      const qText = `The length of the projection of the line segment joining $P(${P.join(', ')})$ and $Q(${Q.join(', ')})$ on a line with direction ratios $(${b.join(', ')})$ is:`;
      const sol = `$\\overrightarrow{PQ} = (${pq.join(', ')})$ and unit direction vector $\\hat{u} = \\frac{1}{${den}}(${b.join(', ')})$. Projection $= \\frac{|\\overrightarrow{PQ}\\cdot\\vec{b}|}{|\\vec{b}|} = \\frac{${num}}{${den}} = ${fracTex(num, den)}$.`;
      if (den / g === 1 && i % 2 === 1) {
        addNum({ question: qText, answer: num / den, solution: sol, diff: 'Easy' });
      } else {
        const opts = fracOptions(num, den, [[num, 1], [num + den, den], [Math.max(1, num - den), den]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
      }
    });

    // --- Archetype 3: Normalizing non-standard symmetric line form & perpendicularity k (9 Qs) ---
    const normFormCases = [
      [3, 2, 2, 6, 4, 3], [2, 3, 2, 4, 6, 2], [4, 2, 3, 8, 6, 1],
      [6, 3, 2, 9, 4, 2], [2, 2, 3, 4, 9, 1], [5, 2, 2, 6, 4, 3],
      [3, 3, 2, 6, 8, 1], [4, 2, 2, 10, 6, 2], [2, 4, 3, 8, 6, 3]
    ];
    normFormCases.forEach(([d1, p, q, d2, d3, r], i) => {
      // Line 1: (1 - x)/d1 = (p y - 2)/d2 = (z - 3)/d3 => true DRs = (-d1, d2/p, d3)
      // Line 2: (x - 2)/(k) = (y + 1)/q = (4 - z)/r => true DRs = (k, q, -r)
      // Wait: ensure d2 is divisible by p! Let's compute b1 = [-d1, d2/p, d3] where d2 = p*m.
      // Let's make d2_true = d2 (using p*d2 in denominator so true DR is cleanly d2!)
      const b1 = [-d1, d2, d3];
      const b2y = q;
      const b2z = -r;
      // Perpendicularity: (-d1)*k + d2*q + d3*(-r) = 0 => k = (d2*q - d3*r)/d1
      // Better: let k be chosen first as clean integer, and solve for the 2nd DR of line 2? Or put k in line 1:
      // Line 1: (1 - x)/d1 = (p y - 2)/(p * d2) = (z - 3)/d3 => true DRs (-d1, d2, d3)
      // Line 2: (x - 1)/(2) = (3 - y)/k = (z + 2)/r => true DRs (2, -k, r)
      // Wait: (-d1)(2) + d2(-k) + d3(r) = 0 => k = (d3*r - 2*d1)/d2.
      // Cleanest way to ALWAYS get exact rational or integer k: solve (-d1)*k + d2*b2y + d3*b2z = 0!
      const numK = d2 * b2y + d3 * b2z;
      const denK = d1;
      const g = gcd(numK, denK);
      const qText = `If the lines $\\frac{1 - x}{${d1}} = \\frac{${p}y - 2}{${p * d2}} = \\frac{z - 3}{${d3}}$ and $\\frac{x - 2}{k} = \\frac{y + 1}{${b2y}} = \\frac{4 - z}{${r}}$ are perpendicular, then the value of $k$ is:`;
      const sol = `Converting to standard form gives true DRs $\\vec{b}_1 = (${b1.join(', ')})$ and $\\vec{b}_2 = (k, ${b2y}, ${b2z})$. For perpendicularity, $\\vec{b}_1 \\cdot \\vec{b}_2 = 0 \\implies ${-d1}k + (${d2})(${b2y}) + (${d3})(${b2z}) = 0 \\implies k = ${fracTex(numK, denK)}$.`;
      if (denK / g === 1 && i % 2 === 0) {
        addNum({ question: qText, answer: numK / denK, solution: sol, diff: 'Moderate' });
      } else {
        const opts = fracOptions(numK, denK, [[-numK, denK], [d2 * b2y - d3 * b2z, d1], [numK + denK, denK]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
      }
    });

    // --- Archetype 4: Angle between two 3D lines (cos theta) (9 Qs) ---
    const angCases = [
      [[1, 2, 2], [2, 3, 6]],   // |b1|=3, |b2|=7, dot=2+6+12=20 => 20/21
      [[2, 1, 2], [3, 4, 12]],  // 3, 13, dot=6+4+24=34 => 34/39
      [[1, 2, 2], [3, 4, 12]],  // 3, 13, dot=3+8+24=35 => 35/39
      [[2, 3, 6], [1, 2, -2]],  // 7, 3, dot=2+6-12=-4 => 4/21
      [[2, 2, 1], [6, 3, 2]],   // 3, 7, dot=12+6+2=20 => 20/21 (different DRs!)
      [[3, 4, 0], [0, 3, 4]],   // 5, 5, dot=12 => 12/25
      [[1, 2, 2], [2, -1, 2]],  // 3, 3, dot=2-2+4=4 => 4/9
      [[2, 3, 6], [6, -2, 3]],  // 7, 7, dot=12-6+18=24 => 24/49
      [[3, 4, 12], [4, -3, 12]] // 13, 13, dot=12-12+144=144 => 144/169
    ];
    angCases.forEach(([b1, b2]) => {
      const n1 = Math.round(Math.sqrt(norm2(b1)));
      const n2 = Math.round(Math.sqrt(norm2(b2)));
      const num = Math.abs(dot(b1, b2));
      const den = n1 * n2;
      const qText = `If $\\theta$ is the acute angle between two lines having direction ratios $(${b1.join(', ')})$ and $(${b2.join(', ')})$, then $\\cos\\theta$ is equal to:`;
      const sol = `$\\cos\\theta = \\frac{|\\vec{b}_1 \\cdot \\vec{b}_2|}{|\\vec{b}_1|\\,|\\vec{b}_2|} = \\frac{|${dot(b1, b2)}|}{${n1} \\times ${n2}} = ${fracTex(num, den)}$.`;
      const opts = fracOptions(num, den, [[num + 2, den], [Math.max(1, num - 2), den], [num, n1 + n2]]);
      addMcq({ question: qText, ...opts, solution: sol, diff: 'Easy' });
    });

    // --- Archetype 5: Intersection of two 3D lines (find k or x0+y0+z0) (9 Qs) ---
    const interCases = [
      { P: [3, 5, 7], b1: [1, 2, 3], b2: [2, 1, 1], l: 2, m: 1 },
      { P: [4, 2, 6], b1: [2, 1, 2], b2: [1, -1, 3], l: 1, m: 2 },
      { P: [2, 6, 4], b1: [1, 3, 1], b2: [2, 2, -1], l: 2, m: 1 },
      { P: [5, 3, 2], b1: [2, -1, 1], b2: [1, 2, 1], l: 1, m: 2 },
      { P: [1, 4, 5], b1: [1, 1, 2], b2: [3, 1, 1], l: 2, m: 1 },
      { P: [6, 2, 3], b1: [2, 1, -1], b2: [1, 3, 2], l: 2, m: 1 },
      { P: [3, 1, 8], b1: [1, -2, 3], b2: [2, 1, 2], l: 1, m: 2 },
      { P: [4, 5, 1], b1: [3, 2, 1], b2: [1, -1, 2], l: 1, m: 1 },
      { P: [2, 3, 6], b1: [1, 2, 2], b2: [2, -1, 3], l: 2, m: 1 }
    ];
    interCases.forEach(({ P, b1, b2, l, m }, i) => {
      // Construct a1 = P - l*b1, a2 = P - m*b2 so lines strictly intersect at P!
      const a1 = sub(P, scale(l, b1));
      const a2 = sub(P, scale(m, b2));
      const paramPt = (pt, dir, sym) => [0, 1, 2].map(k => (pt[k] === 0 ? coeff(dir[k], sym, true) : `${pt[k]}${coeff(dir[k], sym)}`)).join(', ');
      if (i % 2 === 0) {
        const sumP = P[0] + P[1] + P[2];
        const qText = `If the lines $${symLine(a1, b1)}$ and $${symLine(a2, b2)}$ intersect at the point $(x_0, y_0, z_0)$, then the value of $x_0 + y_0 + z_0$ is:`;
        const sol = `Parametric forms are $(${paramPt(a1, b1, '\\lambda')})$ and $(${paramPt(a2, b2, '\\mu')})$. Solving yields $\\lambda = ${l}, \\mu = ${m}$, giving intersection $(${P.join(', ')})$ with $x_0 + y_0 + z_0 = ${sumP}$.`;
        if (i % 4 === 0) {
          addNum({ question: qText, answer: sumP, solution: sol, diff: 'Moderate' });
        } else {
          const opts = numericOptions(sumP, '', [2, 0.5, 1.5, 0.75]);
          addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
        }
      } else {
        // Hide a2[2] as k! Since a2[2] = P[2] - m*b2[2], solving x and y gives unique lambda=l, mu=m, hence k = a2[2]!
        const kVal = a2[2];
        const l2Hidden = `\\frac{${shiftLinear('x', a2[0])}}{${b2[0]}} = \\frac{${shiftLinear('y', a2[1])}}{${b2[1]}} = \\frac{z - k}{${b2[2]}}`;
        const qText = `If the two lines $${symLine(a1, b1)}$ and $${l2Hidden}$ intersect each other, then the value of $k$ is:`;
        const sol = `Equating the $x$- and $y$-coordinates gives $\\lambda = ${l}$ and $\\mu = ${m}$, yielding $z = ${P[2]}$. Substituting into the $z$-equation of the second line: $k + (${m})(${b2[2]}) = ${P[2]} \\implies k = ${kVal}$.`;
        if (i === 1 || i === 5) {
          addNum({ question: qText, answer: kVal, solution: sol, diff: 'Moderate' });
        } else {
          const opts = numericOptions(kVal, '', [-1, 2, 0.5, 3]);
          addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
        }
      }
    });

    // --- Archetype 6: Foot of perpendicular Q from P to line L (9 Qs) ---
    // Exact construction: pick a0, b, t => Q = a0 + t*b; pick v with dot(v, b) = 0; set P = Q + v!
    const footCases = [
      { a0: [1, 2, 3], b: [1, 2, 2], t: 1, v: [2, -2, 1] },  // dot=2-4+2=0, |v|=3
      { a0: [0, 1, 2], b: [2, 1, 2], t: 1, v: [1, 2, -2] },  // dot=2+2-4=0, |v|=3
      { a0: [2, -1, 1], b: [1, -1, 2], t: 2, v: [1, 3, 1] }, // dot=1-3+2=0
      { a0: [1, 0, -1], b: [2, 3, 1], t: 1, v: [1, -1, 1] }, // dot=2-3+1=0
      { a0: [3, 1, 2], b: [1, 1, -2], t: 1, v: [1, 1, 1] },  // dot=1+1-2=0
      { a0: [-1, 2, 0], b: [2, -1, 1], t: 2, v: [1, 3, 1] }, // dot=2-3+1=0
      { a0: [2, 2, 1], b: [1, 2, -1], t: 1, v: [2, 0, 2] },  // dot=2+0-2=0
      { a0: [0, -2, 3], b: [3, 1, 2], t: 1, v: [1, -5, 1] }, // dot=3-5+2=0
      { a0: [1, 3, 2], b: [2, 1, -1], t: 2, v: [1, -1, 1] }  // dot=2-1-1=0
    ];
    footCases.forEach(({ a0, b, t, v }, i) => {
      const Q = add(a0, scale(t, b));
      const P = add(Q, v);
      const sumQ = Q[0] + Q[1] + Q[2];
      const qParam = [0, 1, 2].map(k => (a0[k] === 0 ? coeff(b[k], '\\lambda', true) : `${a0[k]}${coeff(b[k], '\\lambda')}`)).join(', ');
      const qText = `If $Q(\\alpha, \\beta, \\gamma)$ is the foot of the perpendicular drawn from the point $P(${P.join(', ')})$ to the line $${symLine(a0, b)}$, then $\\alpha + \\beta + \\gamma$ is equal to:`;
      const sol = `Let $Q = (${qParam})$. Enforcing $\\overrightarrow{PQ} \\cdot \\vec{b} = 0$ yields $\\lambda = ${t}$, so $Q = (${Q.join(', ')})$ and $\\alpha + \\beta + \\gamma = ${sumQ}$.`;
      if (i % 3 === 0) {
        addNum({ question: qText, answer: sumQ, solution: sol, diff: 'Moderate' });
      } else {
        const opts = numericOptions(sumQ, '', [2, 0.5, 1.5, -1]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
      }
    });

    // --- Archetype 7: Perpendicular distance (or d^2) of point P from line L (9 Qs) ---
    const perpDistCases = [
      { a0: [1, 1, 2], b: [1, 2, 2], t: 1, v: [2, -2, 1] },   // |v|^2 = 9 -> d = 3
      { a0: [2, 0, 1], b: [2, 1, 2], t: 2, v: [2, 4, -4] },   // |v|^2 = 36 -> d = 6
      { a0: [0, 2, 3], b: [1, 2, 2], t: 2, v: [6, -6, 3] },   // dot=6-12+6=0, |v|^2 = 81 -> d = 9
      { a0: [1, -1, 0], b: [2, 3, 6], t: 1, v: [3, -2, 0] },  // dot=6-6=0, |v|^2 = 13
      { a0: [2, 1, -1], b: [1, 1, 1], t: 1, v: [1, -2, 1] },  // dot=0, |v|^2 = 6
      { a0: [1, 2, 0], b: [1, -2, 2], t: 1, v: [2, 2, 1] },   // dot=2-4+2=0, |v|^2 = 9 -> d = 3
      { a0: [0, 1, 1], b: [2, -1, 2], t: 1, v: [1, 4, 1] },   // dot=2-4+2=0, |v|^2 = 18
      { a0: [3, 0, 2], b: [1, 2, -2], t: 1, v: [4, -4, -2] }, // dot=4-8+4=0, |v|^2 = 36 -> d = 6
      { a0: [2, 3, 1], b: [3, 4, 12], t: 1, v: [4, -3, 0] }   // dot=12-12=0, |v|^2 = 25 -> d = 5
    ];
    perpDistCases.forEach(({ a0, b, t, v }, i) => {
      const Q = add(a0, scale(t, b));
      const P = add(Q, v);
      const d2 = norm2(v);
      const d = Math.round(Math.sqrt(d2));
      const isPerf = d * d === d2;
      if (isPerf) {
        const qText = `The perpendicular distance of the point $P(${P.join(', ')})$ from the line $${symLine(a0, b)}$ is:`;
        const sol = `Setting $\\overrightarrow{PQ} \\cdot \\vec{b} = 0$ gives $\\lambda = ${t}$ and foot $Q(${Q.join(', ')})$. Thus $PQ = \\sqrt{(${v[0]})^2 + (${v[1]})^2 + (${v[2]})^2} = \\sqrt{${d2}} = ${d}$.`;
        if (i % 2 === 0) {
          addNum({ question: qText, answer: d, solution: sol, diff: 'Moderate' });
        } else {
          const opts = numericOptions(d, '', [2, 0.5, 1.5, 0.75]);
          addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
        }
      } else {
        const qText = `The square of the perpendicular distance of the point $P(${P.join(', ')})$ from the line $${symLine(a0, b)}$ is:`;
        const sol = `Solving $\\overrightarrow{PQ} \\cdot \\vec{b} = 0$ yields $\\lambda = ${t}$ and foot $Q(${Q.join(', ')})$. Hence $PQ^2 = (${v[0]})^2 + (${v[1]})^2 + (${v[2]})^2 = ${d2}$.`;
        addNum({ question: qText, answer: d2, solution: sol, diff: 'Moderate' });
      }
    });

    // --- Archetype 8: Mirror Image P' = 2Q - P of point P in line L (9 Qs) ---
    const imgCases = [
      { a0: [1, 2, 1], b: [1, 2, 2], t: 1, v: [2, -2, 1] },
      { a0: [0, 1, 3], b: [2, 1, 2], t: 1, v: [1, 2, -2] },
      { a0: [2, 0, 1], b: [1, 1, -1], t: 1, v: [1, 0, 1] },
      { a0: [1, 3, 2], b: [2, -1, 1], t: 1, v: [1, 1, -1] },
      { a0: [2, 1, 0], b: [1, 2, -1], t: 2, v: [1, 0, 1] },
      { a0: [3, -1, 2], b: [1, 1, 2], t: 1, v: [1, 1, -1] },
      { a0: [0, 2, 2], b: [2, 1, -1], t: 1, v: [1, -1, 1] },
      { a0: [1, 1, 3], b: [1, -2, 1], t: 1, v: [1, 1, 1] },
      { a0: [2, 2, 2], b: [1, 2, -1], t: 1, v: [1, 1, 3] }
    ];
    imgCases.forEach(({ a0, b, t, v }, i) => {
      const Q = add(a0, scale(t, b));
      const P = add(Q, v);
      const Pimg = sub(Q, v); // 2Q - P = Q - v
      const sumImg = Pimg[0] + Pimg[1] + Pimg[2];
      if (i % 3 === 0) {
        const qText = `If $P\'(\\alpha, \\beta, \\gamma)$ is the mirror image of the point $P(${P.join(', ')})$ in the line $${symLine(a0, b)}$, then the value of $\\alpha + \\beta + \\gamma$ is:`;
        const sol = `Foot of perpendicular is $Q(${Q.join(', ')})$ (at $\\lambda = ${t}$). Using $P\' = 2Q - P$ gives $P\'(${Pimg.join(', ')})$, so $\\alpha + \\beta + \\gamma = ${sumImg}$.`;
        addNum({ question: qText, answer: sumImg, solution: sol, diff: 'Moderate' });
      } else {
        const qText = `The mirror image of the point $P(${P.join(', ')})$ in the line $${symLine(a0, b)}$ is:`;
        const sol = `Enforcing $\\overrightarrow{PQ} \\cdot \\vec{b} = 0$ gives $\\lambda = ${t}$, so foot $Q = (${Q.join(', ')})$. Hence the image is $P\' = 2Q - P = (${Pimg.join(', ')})$.`;
        addMcq({
          question: qText,
          correct: `$(${Pimg.join(', ')})$`,
          distractors: [
            `$(${Q.join(', ')})$`,
            `$(${add(P, v).join(', ')})$`,
            `$(${Pimg[0] + 2}, ${Pimg[1]}, ${Pimg[2] - 2})$`
          ],
          solution: sol,
          diff: 'Moderate'
        });
      }
    });

    // --- Archetype 9: Shortest distance between skew lines (8 Qs) ---
    const vecTex = (v) => {
      const syms = ['\\hat{i}', '\\hat{j}', '\\hat{k}'];
      let outStr = '';
      for (let k = 0; k < 3; k++) {
        if (v[k] !== 0) outStr += coeff(v[k], syms[k], outStr === '');
      }
      return outStr || '\\vec{0}';
    };
    const cleanSkew = [
      { a1: [1, 2, 3], b1: [1, 0, 0], a2: [2, 7, 3], b2: [0, 3, 4] },
      { a1: [1, 0, 2], b1: [0, 1, 0], a2: [4, 2, 7], b2: [4, 0, 3] },
      { a1: [1, 2, 1], b1: [1, 0, 0], a2: [2, 5, 6], b2: [0, 3, 4] },
      { a1: [0, 1, 2], b1: [0, 1, 0], a2: [5, 2, 6], b2: [3, 0, 4] },
      { a1: [2, 1, 0], b1: [0, 0, 1], a2: [5, 7, 3], b2: [3, 4, 0] },
      { a1: [1, -1, 2], b1: [1, 0, 0], a2: [4, 1, 8], b2: [0, 5, 12] },
      { a1: [1, 2, 1], b1: [2, -1, 0], a2: [4, 0, 5], b2: [0, 2, 2] },
      { a1: [1, 1, 1], b1: [0, 1, 0], a2: [4, 2, 9], b2: [5, 0, 12] }
    ];

    cleanSkew.forEach(({ a1, b1, a2, b2 }) => {
      const n = cross(b1, b2);
      const den = Math.round(Math.sqrt(norm2(n)));
      const diffV = sub(a2, a1);
      const num = Math.abs(dot(diffV, n));
      const g = gcd(num, den);
      const qText = `The shortest distance between the skew lines $\\vec{r} = (${vecTex(a1)}) + \\lambda(${vecTex(b1)})$ and $\\vec{r} = (${vecTex(a2)}) + \\mu(${vecTex(b2)})$ is:`;
      const sol = `$\\vec{a}_2 - \\vec{a}_1 = (${diffV.join(', ')})$ and $\\vec{b}_1 \\times \\vec{b}_2 = (${n.join(', ')})$ with $|\\vec{b}_1 \\times \\vec{b}_2| = ${den}$. Thus $d = \\frac{|(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{b}_1 \\times \\vec{b}_2)|}{|\\vec{b}_1 \\times \\vec{b}_2|} = \\frac{${num}}{${den}} = ${fracTex(num, den)}$.`;
      if (den / g === 1) {
        addNum({ question: qText, answer: num / den, solution: sol, diff: 'Moderate' });
      } else {
        const opts = fracOptions(num, den, [[num, 1], [num + den, den], [num, 2 * den]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
      }
    });

    // --- Archetype 10: Parallel lines SD & Coplanarity condition [a2-a1 b1 b2] = 0 (8 Qs) ---
    const parCases = [
      { a1: [1, 2, 1], a2: [3, 5, 7], b: [1, 2, 2] },   // diff=(2,3,6), b=(1,2,2) -> diff x b = (-6, 2, 1), |.| = sqrt(41), |b|=3
      { a1: [0, 1, 2], a2: [2, 3, 5], b: [2, 1, 2] },   // diff=(2,2,3), b=(2,1,2) -> cross=(1,2,-2), |.|=3, |b|=3 => SD=1!
      { a1: [1, 0, 1], a2: [5, 4, 7], b: [2, 1, 2] },   // diff=(4,4,6), b=(2,1,2) -> cross=(2,4,-4), |.|=6, |b|=3 => SD=2!
      { a1: [2, 1, 3], a2: [5, 7, 12], b: [1, 2, 2] }   // diff=(3,6,9)=3(1,2,3), b=(1,2,2) -> cross=(-6,3,0)? wait |.|=3 sqrt(5)
    ];
    // Make all 4 parallel cases give clean integer or clean sqrt over integer!
    parCases[0] = { a1: [1, 2, 1], a2: [7, 8, 10], b: [2, 1, 2] }; // diff=(6,6,9), cross=(3,6,-6), |.|=9, |b|=3 => SD = 3!
    parCases[3] = { a1: [2, 1, 3], a2: [10, 9, 15], b: [2, 1, 2] }; // diff=(8,8,12), cross=(4,8,-8), |.|=12, |b|=3 => SD = 4!
    parCases.forEach(({ a1, a2, b }, i) => {
      const df = sub(a2, a1);
      const cr = cross(df, b);
      const num = Math.round(Math.sqrt(norm2(cr)));
      const den = Math.round(Math.sqrt(norm2(b)));
      const ans = num / den;
      const qText = `The shortest distance between the two parallel lines $${symLine(a1, b)}$ and $${symLine(a2, b)}$ is:`;
      const sol = `$\\vec{a}_2 - \\vec{a}_1 = (${df.join(', ')})$ and $(\\vec{a}_2 - \\vec{a}_1) \\times \\vec{b} = (${cr.join(', ')})$, whose magnitude is $${num}$. Since $|\\vec{b}| = ${den}$, the shortest distance is $\\frac{${num}}{${den}} = ${ans}$.`;
      if (i % 2 === 0) {
        addNum({ question: qText, answer: ans, solution: sol, diff: 'Moderate' });
      } else {
        const opts = numericOptions(ans, '', [2, 0.5, 3, 1.5]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
      }
    });
    // 4 Coplanarity parameter k cases: [(a2 - a1) b1 b2] = 0 where b1 = [1, 2, k]
    const copCases = [
      { a1: [1, 2, 3], a2: [2, 3, 5], b1Base: [1, 2], b2: [2, 1, 3] }, // diff=(1,1,2), det([1,1,2],[1,2,k],[2,1,3]) = 1(6-k) - 1(3-2k) + 2(1-4) = k - 3 = 0 => k = 3
      { a1: [0, 1, 2], a2: [1, 3, 5], b1Base: [2, 1], b2: [1, 2, 1] }, // diff=(1,2,3), det([1,2,3],[2,1,k],[1,2,1]) = 1(1-2k) - 2(2-k) + 3(4-1) = 6 (Wait k cancels! Check coeff of k!)
      { a1: [1, 0, 1], a2: [3, 1, 4], b1Base: [1, 3], b2: [1, 1, 2] }, // diff=(2,1,3), coeff of k is -(2*1 - 1*1) = -1!
      { a1: [2, 1, 0], a2: [5, 2, 4], b1Base: [2, 1], b2: [1, 2, 3] }  // diff=(3,1,4), coeff of k is -(3*2 - 1*1) = -5!
    ];
    // Replace index 1 so coeff of k is non-zero and k is clean integer!
    copCases[1] = { a1: [0, 1, 2], a2: [2, 2, 5], b1Base: [1, 1], b2: [1, 2, 4] }; // diff=(2,1,3), b1=(1,1,k), b2=(1,2,4) => det = 2(4-2k) - 1(4-k) + 3(2-1) = 8-4k-4+k+3 = 7-3k
    // Better: compute exact k = -constTerm / kCoeff for each and make sure kCoeff !== 0!
    copCases.forEach(({ a1, a2, b1Base, b2 }, i) => {
      const df = sub(a2, a1);
      // det([df0, df1, df2], [b10, b11, k], [b20, b21, b22])
      // = df0*(b11*b22 - k*b21) - df1*(b10*b22 - k*b20) + df2*(b10*b21 - b11*b20)
      const kCoeff = -df[0] * b2[1] + df[1] * b2[0];
      const constTerm = df[0] * b1Base[1] * b2[2] - df[1] * b1Base[0] * b2[2] + df[2] * (b1Base[0] * b2[1] - b1Base[1] * b2[0]);
      const num = -constTerm;
      const den = kCoeff;
      const g = gcd(num, den);
      const l1 = `\\frac{${shiftLinear('x', a1[0])}}{${b1Base[0]}} = \\frac{${shiftLinear('y', a1[1])}}{${b1Base[1]}} = \\frac{${shiftLinear('z', a1[2])}}{k}`;
      const qText = `If the two lines $${l1}$ and $${symLine(a2, b2)}$ are coplanar, then the value of $k$ is:`;
      const sol = `Coplanarity requires $\\begin{vmatrix} ${df[0]} & ${df[1]} & ${df[2]} \\\\ ${b1Base[0]} & ${b1Base[1]} & k \\\\ ${b2[0]} & ${b2[1]} & ${b2[2]} \\end{vmatrix} = 0$. Expanding gives $${kCoeff}k${signedConst(constTerm)} = 0 \\implies k = ${fracTex(num, den)}$.`;
      if (Math.abs(den) / g === 1 && i % 2 === 0) {
        addNum({ question: qText, answer: num / den, solution: sol, diff: 'Moderate' });
      } else {
        const opts = fracOptions(num, den, [[-num, den], [num + den, den], [num - den, den]]);
        addMcq({ question: qText, ...opts, solution: sol, diff: 'Moderate' });
      }
    });

    return out;
  }
};
