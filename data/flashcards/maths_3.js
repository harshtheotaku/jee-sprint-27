export const MATHS_FC_3 = [
  // =========================================================================
  // CHAPTER 1: Limits, Continuity & Differentiability (36 cards)
  // =========================================================================
  {
    id: 'math-lcd-01',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'Concept',
    front: 'What are the 7 indeterminate forms in limits, and which common-looking forms are NOT indeterminate?',
    back: 'The 7 indeterminate forms are:\n$\\frac{0}{0},\\; \\frac{\\infty}{\\infty},\\; 0 \\times \\infty,\\; \\infty - \\infty,\\; 1^{\\infty},\\; 0^0,\\; \\infty^0$\n\nNOT indeterminate (determinate!):\n$0^{\\infty} = 0$, $\\infty^{\\infty} = \\infty$, $0^{-\\infty} = \\infty$, $\\infty + \\infty = \\infty$, $\\frac{0}{\\infty} = 0$.'
  },
  {
    id: 'math-lcd-02',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'JEE Trap',
    front: 'For which classic JEE functions does $\\lim_{x \\to a} f(x)$ FAIL to exist because $\\text{LHL} \\ne \\text{RHL}$ (or oscillation)?',
    back: '1. $\\lim_{x\\to 0} \\frac{|x|}{x}$: $\\text{LHL} = -1$, $\\text{RHL} = +1$ (DNE)\n2. $\\lim_{x\\to n} [x]$ ($n\\in\\mathbb{Z}$): $\\text{LHL} = n-1$, $\\text{RHL} = n$ (DNE)\n3. $\\lim_{x\\to 0} e^{1/x}$: $\\text{LHL} = 0$, $\\text{RHL} = +\\infty$ (DNE)\n4. $\\lim_{x\\to 0} \\tan^{-1}(1/x)$: $\\text{LHL} = -\\frac{\\pi}{2}$, $\\text{RHL} = +\\frac{\\pi}{2}$ (DNE)\n5. $\\lim_{x\\to 0} \\sin(1/x)$: oscillates in $[-1, 1]$ (DNE)'
  },
  {
    id: 'math-lcd-03',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'Formula',
    front: 'State the four standard first-order trigonometric limits as $x \\to 0$ (and the degree-measure JEE trap!).',
    back: 'In RADIANS:\n$\\lim_{x\\to 0}\\frac{\\sin x}{x} = \\lim_{x\\to 0}\\frac{\\tan x}{x} = \\lim_{x\\to 0}\\frac{\\sin^{-1}x}{x} = \\lim_{x\\to 0}\\frac{\\tan^{-1}x}{x} = 1$\n\nDegree Trap: $\\lim_{x\\to 0}\\frac{\\sin x^{\\circ}}{x} = \\frac{\\pi}{180}$, NOT $1$!'
  },
  {
    id: 'math-lcd-04',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'Formula',
    front: 'State the high-yield quadratic and cubic trigonometric limits as $x \\to 0$.',
    back: '$\\lim_{x\\to 0}\\frac{1 - \\cos x}{x^2} = \\frac{1}{2}$ and $\\lim_{x\\to 0}\\frac{1 - \\cos(ax)}{x^2} = \\frac{a^2}{2}$\n\n$\\lim_{x\\to 0}\\frac{\\tan x - \\sin x}{x^3} = \\frac{1}{2}$\n$\\lim_{x\\to 0}\\frac{x - \\sin x}{x^3} = \\frac{1}{6}$, $\\quad \\lim_{x\\to 0}\\frac{\\tan x - x}{x^3} = \\frac{1}{3}$'
  },
  {
    id: 'math-lcd-05',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'Formula',
    front: 'State the standard exponential and logarithmic limits as $x \\to 0$.',
    back: '$\\lim_{x\\to 0}\\frac{e^x - 1}{x} = 1$, $\\quad \\lim_{x\\to 0}\\frac{a^x - 1}{x} = \\ln a$ ($a>0$)\n\n$\\lim_{x\\to 0}\\frac{\\ln(1+x)}{x} = 1$, $\\quad \\lim_{x\\to 0}\\frac{\\log_a(1+x)}{x} = \\frac{1}{\\ln a} = \\log_a e$'
  },
  {
    id: 'math-lcd-06',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'Formula',
    front: 'State the standard algebraic power limits for $x^n - a^n$ and $(1+x)^n - 1$.',
    back: '$\\lim_{x\\to a}\\frac{x^n - a^n}{x - a} = n\\,a^{n-1}$ (for all $n \\in \\mathbb{R}$, $a > 0$)\n\n$\\lim_{x\\to 0}\\frac{(1+x)^n - 1}{x} = n$\n\nGeneralization: $\\lim_{x\\to a}\\frac{x^m - a^m}{x^n - a^n} = \\frac{m}{n}a^{m-n}$.'
  },
  {
    id: 'math-lcd-07',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'Formula',
    front: 'State Euler\'s exponential limits as $x \\to 0$ and as $x \\to \\infty$.',
    back: '$\\lim_{x\\to 0}(1 + x)^{1/x} = e$ and $\\lim_{x\\to \\infty}\\left(1 + \\frac{1}{x}\\right)^x = e$\n\nGeneralized: $\\lim_{x\\to 0}(1 + kx)^{m/x} = \\lim_{x\\to\\infty}\\left(1 + \\frac{k}{x}\\right)^{mx} = e^{km}$.'
  },
  {
    id: 'math-lcd-08',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'Shortcut',
    front: 'What is the master shortcut for the $1^{\\infty}$ indeterminate form $\\lim_{x\\to a}[f(x)]^{g(x)}$, and what is the "exact $1$" JEE trap?',
    back: 'If $f(x) \\to 1$ and $g(x) \\to \\pm\\infty$ as $x \\to a$:\n$\\lim_{x\\to a}[f(x)]^{g(x)} = e^{\\lim_{x\\to a} g(x)\\,[f(x) - 1]}$\n\nTrap: If $f(x)$ is IDENTICALLY $1$ near $a$ (e.g. $\\lim_{x\\to 0} 1^{1/x} = 1$), exact $1^{\\infty}$ equals $1$ (NOT indeterminate!). Also watch GIF bases like $[\\cos x] = 0$ for small $x \\ne 0$!'
  },
  {
    id: 'math-lcd-09',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'Concept',
    front: 'How do you evaluate $0^0$ and $\\infty^0$ indeterminate forms? Give the values of $\\lim_{x\\to 0^+} x^x$ and $\\lim_{x\\to\\infty} x^{1/x}$.',
    back: 'Set $L = \\lim [f(x)]^{g(x)}$, take natural log:\n$\\ln L = \\lim g(x)\\ln f(x)$ (converts to $0 \\times \\infty \\to \\frac{\\infty}{\\infty}$), then $L = e^{\\ln L}$.\n\nKey results: $\\lim_{x\\to 0^+} x^x = 1$ (since $x\\ln x \\to 0$) and $\\lim_{x\\to\\infty} x^{1/x} = 1$ (since $\\frac{\\ln x}{x} \\to 0$).'
  },
  {
    id: 'math-lcd-10',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'JEE Trap',
    front: 'What is the classic sign trap when evaluating $\\lim_{x\\to -\\infty} \\frac{\\sqrt{ax^2+bx+c}}{px+q}$?',
    back: '$\\sqrt{x^2} = |x| = \\begin{cases} +x & x \\to +\\infty \\\\ -x & x \\to -\\infty \\end{cases}$\n\nWhen $x \\to -\\infty$, pulling $x^2$ out of $\\sqrt{ax^2+bx+c}$ gives $-x\\sqrt{a + \\frac{b}{x} + \\frac{c}{x^2}}$ (with a MINUS sign!).\nForgetting the minus sign flips the answer\'s sign!'
  },
  {
    id: 'math-lcd-11',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'Shortcut',
    front: 'What is the instant shortcut for $\\lim_{x\\to +\\infty}\\left(\\sqrt{ax^2+bx+c} - \\sqrt{a}\\,x\\right)$ ($a > 0$)?',
    back: '$\\lim_{x\\to +\\infty}\\left(\\sqrt{ax^2+bx+c} - \\sqrt{a}\\,x\\right) = \\frac{b}{2\\sqrt{a}}$\n\nCorollary: $\\lim_{x\\to +\\infty}\\left(\\sqrt{x^2+px+q} - \\sqrt{x^2+rx+s}\\right) = \\frac{p - r}{2}$.'
  },
  {
    id: 'math-lcd-12',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'Formula',
    front: 'Recall the Maclaurin (Taylor at $x=0$) series expansions of $\\sin x$, $\\cos x$, and $\\tan x$ used to crush tough $0/0$ limits.',
    back: '$\\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\cdots$\n$\\cos x = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\cdots$\n$\\tan x = x + \\frac{x^3}{3} + \\frac{2x^5}{15} + \\cdots$\n\nTip: Expand only up to the lowest non-cancelling power of $x$!'
  },
  {
    id: 'math-lcd-13',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'Formula',
    front: 'Recall the Maclaurin expansions of $e^x$, $\\ln(1+x)$, $(1+x)^n$, $\\sin^{-1}x$, and $\\tan^{-1}x$.',
    back: '$e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\cdots$\n$\\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\cdots$ ($|x|<1$)\n$(1+x)^n = 1 + nx + \\frac{n(n-1)}{2!}x^2 + \\cdots$\n$\\sin^{-1}x = x + \\frac{x^3}{6} + \\cdots$, $\\quad \\tan^{-1}x = x - \\frac{x^3}{3} + \\frac{x^5}{5} - \\cdots$'
  },
  {
    id: 'math-lcd-14',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'JEE Trap',
    front: 'State L\'Hôpital\'s Rule and list the 3 critical traps where applying it gives a WRONG answer.',
    back: 'If $\\lim_{x\\to a}\\frac{f(x)}{g(x)}$ is $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$ and $\\lim\\frac{f\'(x)}{g\'(x)}$ exists, then $\\lim\\frac{f}{g} = \\lim\\frac{f\'}{g\'}$.\n\nTraps:\n1. Applying when the form is NOT $0/0$ or $\\infty/\\infty$ (check at EVERY repeated step!).\n2. Non-existence of $\\lim\\frac{f\'}{g\'}$ does NOT mean $\\lim\\frac{f}{g}$ DNE (e.g. $\\lim_{x\\to\\infty}\\frac{x+\\sin x}{x} = 1$, but $\\lim(1+\\cos x)$ oscillates!).\n3. Looping derivatives (e.g. $\\frac{\\sqrt{x^2+1}}{x}$).'
  },
  {
    id: 'math-lcd-15',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'Concept',
    front: 'State the Sandwich (Squeeze) Theorem and evaluate $\\lim_{n\\to\\infty}\\frac{[x]+[2x]+\\dots+[nx]}{n^2}$ and $\\lim_{x\\to 0} x\\left[\\frac{1}{x}\\right]$.',
    back: 'If $g(x) \\le f(x) \\le h(x)$ near $a$ and $\\lim_{x\\to a} g(x) = \\lim_{x\\to a} h(x) = L$, then $\\lim_{x\\to a} f(x) = L$.\n\nUsing $t - 1 < [t] \\le t$:\n$\\lim_{n\\to\\infty}\\frac{\\sum_{r=1}^n [rx]}{n^2} = \\frac{x}{2}$ and $\\lim_{x\\to 0} x\\left[\\frac{1}{x}\\right] = 1$.'
  },
  {
    id: 'math-lcd-16',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'Concept',
    front: 'Define continuity of $f(x)$ at a point $x = a$ and on a closed interval $[a, b]$.',
    back: 'At $x = a$: $\\lim_{x\\to a^-} f(x) = \\lim_{x\\to a^+} f(x) = f(a)$ (must be a finite real number).\n\nOn $[a, b]$:\n1. Continuous at every $x \\in (a, b)$\n2. Right-continuous at $a$: $\\lim_{x\\to a^+} f(x) = f(a)$\n3. Left-continuous at $b$: $\\lim_{x\\to b^-} f(x) = f(b)$.'
  },
  {
    id: 'math-lcd-17',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'Concept',
    front: 'Classify all types of discontinuities of a function at $x = a$.',
    back: '1. Removable Discontinuity: $\\lim_{x\\to a} f(x)$ exists finitely, but $\\ne f(a)$ (or $f(a)$ is undefined).\n2. Non-removable (1st kind / Jump): $\\text{LHL}$ and $\\text{RHL}$ both exist finitely, but $\\text{LHL} \\ne \\text{RHL}$ (e.g. $[x]$ at integers).\n3. Non-removable (2nd kind): At least one of $\\text{LHL}, \\text{RHL}$ is infinite ($1/x$) or oscillatory ($\\sin(1/x)$).'
  },
  {
    id: 'math-lcd-18',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'NCERT Fact',
    front: 'State the Intermediate Value Theorem (IVT) and its root-existence corollary.',
    back: 'If $f$ is continuous on $[a, b]$ and $f(a) \\ne f(b)$, then $f$ takes EVERY value between $f(a)$ and $f(b)$ at least once in $(a, b)$.\n\nCorollary (Bolzano): If $f$ is continuous on $[a,b]$ and $f(a)\\cdot f(b) < 0$, then $f(x) = 0$ has AT LEAST ONE real root in $(a, b)$.'
  },
  {
    id: 'math-lcd-19',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'JEE Trap',
    front: 'If $f(x)$ and $g(x)$ are BOTH discontinuous at $x = a$, must $f+g$ or $f\\cdot g$ be discontinuous at $a$?',
    back: 'NO! Sum or product of two discontinuous functions CAN be continuous!\nExamples at $x = 0$:\n• $f(x) = [x],\\; g(x) = -[x]$: both discontinuous at $0$, yet $f(x) + g(x) = 0$ everywhere!\n• $f(x) = g(x) = \\begin{cases} 1 & x\\ge 0 \\\\ -1 & x<0 \\end{cases}$: both discontinuous at $0$, yet $f(x)\\cdot g(x) = 1$ everywhere!\n\nHowever: (Continuous) $+$ (Discontinuous) is ALWAYS discontinuous!'
  },
  {
    id: 'math-lcd-20',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'JEE Trap',
    front: 'How do you find ALL points of discontinuity of a composite function $h(x) = f(g(x))$?',
    back: 'Check TWO sets of candidate points:\n1. All points where the INNER function $g(x)$ is discontinuous.\n2. All points $x$ where $g(x) = c$, for every discontinuity point $c$ of the OUTER function $f$.\n\nTrap: Do NOT simplify $f(g(x))$ algebraically before finding domain/discontinuities! (e.g. $f(t)=\\frac{1}{t-1}, g(x)=\\frac{1}{x-2}$ is discontinuous at $x=2$ AND $x=3$.)'
  },
  {
    id: 'math-lcd-21',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'Concept',
    front: 'Where is $h(x) = [f(x)]$ (where $[\\cdot]$ is GIF) potentially discontinuous, and what is the local-extremum exception?',
    back: '$[f(x)]$ is potentially discontinuous at every $x_0$ where $f(x_0) \\in \\mathbb{Z}$ (besides discontinuities of $f$).\n\nException: If $f$ is continuous and has a local MINIMUM at $x_0$ with $f(x_0) = n \\in \\mathbb{Z}$, then near $x_0$, $f(x) \\ge n \\implies [f(x)] = n$ on both sides, so $[f(x)]$ IS CONTINUOUS at $x_0$! (e.g. $[x^2]$ is continuous at $x = 0$, whereas $[-x^2]$ is NOT!)'
  },
  {
    id: 'math-lcd-22',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'Formula',
    front: 'Write the first-principles definitions of Left-Hand Derivative (LHD) and Right-Hand Derivative (RHD) at $x = a$.',
    back: '$\\text{LHD} = f\'(a^-) = \\lim_{h\\to 0^+} \\frac{f(a - h) - f(a)}{-h}$\n\n$\\text{RHD} = f\'(a^+) = \\lim_{h\\to 0^+} \\frac{f(a + h) - f(a)}{h}$\n\n$f$ is differentiable at $a \\iff \\text{LHD} = \\text{RHD} = \\text{finite real number}$.'
  },
  {
    id: 'math-lcd-23',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'Graph',
    front: 'How are differentiability and continuity related? List the 3 geometric ways a continuous function can fail to be differentiable.',
    back: 'Differentiable at $a \\implies$ Continuous at $a$ (CONVERSE IS FALSE!).\n\nA continuous function fails to be differentiable at:\n1. Sharp corner ($\\text{LHD} \\ne \\text{RHD}$, both finite), e.g. $|x|$ at $0$\n2. Cusp ($\\text{LHD} = \\pm\\infty$, $\\text{RHD} = \\mp\\infty$), e.g. $x^{2/3}$ at $0$\n3. Vertical tangent ($\\text{LHD} = \\text{RHD} = \\pm\\infty$), e.g. $x^{1/3}$ at $0$.',
    diagram: 'math-mod-corner'
  },
  {
    id: 'math-lcd-24',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'Graph',
    front: 'Compare the differentiability of $f(x) = |x|$ and $g(x) = x|x|$ at $x = 0$.',
    back: '• $f(x) = |x|$: $\\text{LHD} = -1 \\ne \\text{RHD} = +1 \\implies$ NOT differentiable at $0$ (sharp corner).\n• $g(x) = x|x| = \\begin{cases} x^2 & x\\ge 0 \\\\ -x^2 & x<0 \\end{cases}$: $g\'(0^-) = 0 = g\'(0^+) \\implies$ DIFFERENTIABLE at $0$ with $g\'(0) = 0$!\n\nNote: $g\'(x) = 2|x|$, so $g\'(x)$ is NOT differentiable at $0$ ($g\'\'(0)$ DNE).',
    frontDiagram: 'math-mod-corner'
  },
  {
    id: 'math-lcd-25',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'Shortcut',
    front: 'For a differentiable function $g(x)$, when is $|g(x)|$ differentiable at a root $x = a$ ($g(a) = 0$)?',
    back: '$|g(x)|$ is differentiable at a root $a$ of $g(x)$ IFF $g\'(a) = 0$ (i.e. $a$ is a REPEATED root of $g$).\n\n• Simple root ($g(a)=0, g\'(a)\\ne 0$): sharp corner $\\implies$ NON-differentiable (e.g. $|\\sin x|$ at $x = n\\pi$).\n• Repeated root ($g(a)=g\'(a)=0$): smooth $\\implies$ DIFFERENTIABLE (e.g. $|(x-1)^2(x-2)|$ is differentiable at $x=1$, non-diff at $x=2$).'
  },
  {
    id: 'math-lcd-26',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'Shortcut',
    front: 'If $f(x)$ and $g(x)$ are differentiable at $x = a$ and $g(a) = 0, g\'(a) \\ne 0$, when is the product $h(x) = f(x)\\cdot|g(x)|$ differentiable at $x = a$?',
    back: '$h(x) = f(x)\\cdot|g(x)|$ is differentiable at $x = a$ IFF $f(a) = 0$!\n\nProof: $\\text{RHD} - \\text{LHD} = 2f(a)|g\'(a)| = 0 \\iff f(a) = 0$.\nExample: $(x^2 - 4)|x^2 - 3x + 2| = (x-2)(x+2)|(x-1)(x-2)|$ is differentiable at $x = 2$ (killed by $(x-2)$), non-diff at $x = 1$!'
  },
  {
    id: 'math-lcd-27',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'Shortcut',
    front: 'For $f(x) = x^n \\sin\\left(\\frac{1}{x}\\right)$ ($x\\ne 0$) and $f(0) = 0$, state the exact conditions on $n$ for continuity, differentiability, and continuity of $f\'(x)$ at $x = 0$.',
    back: 'Memorize this JEE goldmine:\n1. Continuous at $x = 0 \\iff n > 0$\n2. Differentiable at $x = 0 \\iff n > 1$ (with $f\'(0) = 0$)\n3. $f\'(x)$ is continuous at $x = 0 \\iff n > 2$\n\n(Same conditions hold for $x^n \\cos(1/x)$!)'
  },
  {
    id: 'math-lcd-28',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'JEE Trap',
    front: 'Can the sum or product of two non-differentiable functions be differentiable? What about (Diff) $+$ (Non-Diff)?',
    back: '• (Diff) $+$ (Non-Diff) is ALWAYS Non-Differentiable.\n• (Non-Diff) $+$ (Non-Diff) CAN be differentiable (e.g. $|x| + (-|x|) = 0$).\n• (Diff) $\\times$ (Non-Diff) CAN be differentiable (e.g. $x \\cdot |x|$ at $0$).\n• (Non-Diff) $\\times$ (Non-Diff) CAN be differentiable (e.g. $|x|\\cdot|x| = x^2$).'
  },
  {
    id: 'math-lcd-29',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'JEE Trap',
    front: 'When is it valid to check differentiability at $x = a$ by simply differentiating piecewise formulas and comparing $\\lim_{x\\to a^-} f\'(x)$ with $\\lim_{x\\to a^+} f\'(x)$?',
    back: 'ONLY AFTER verifying that $f(x)$ is CONTINUOUS at $x = a$!\n\nClassic Trap: $f(x) = \\begin{cases} x+1 & x\\ge 0 \\\\ x & x<0 \\end{cases}$ has $f\'(0^-) = 1 = f\'(0^+)$, yet $f$ is DISCONTINUOUS at $0$, so it is NOT differentiable at $0$!\nAlso, $f\'(a)$ can exist even if $\\lim_{x\\to a} f\'(x)$ does not (e.g. $x^2\\sin(1/x)$).'
  },
  {
    id: 'math-lcd-30',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'Concept',
    front: 'Where can $h(x) = \\max\\{f(x), g(x)\\}$ or $\\min\\{f(x), g(x)\\}$ (for differentiable $f, g$) fail to be differentiable?',
    back: 'At intersection points $x = a$ where $f(a) = g(a)$ AND $f\'(a) \\ne g\'(a)$ (the graph switches branches with a sharp corner!).\n\nRecall: $\\max(f,g) = \\frac{f+g+|f-g|}{2}$ and $\\min(f,g) = \\frac{f+g-|f-g|}{2}$, so it reduces directly to differentiability of $|f(x)-g(x)|$!'
  },
  {
    id: 'math-lcd-31',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'Shortcut',
    front: 'What are the standard continuous/differentiable solutions of the 4 Cauchy functional equations, and what is the partial-derivative trick?',
    back: '1. $f(x+y) = f(x) + f(y) \\implies f(x) = kx$\n2. $f(x+y) = f(x)f(y) \\implies f(x) = a^x$ (or $0$)\n3. $f(xy) = f(x) + f(y) \\implies f(x) = k\\ln|x|$\n4. $f(xy) = f(x)f(y) \\implies f(x) = x^n$ (or $0$)\n\nShortcut for any differentiable FE: Partially differentiate wrt $y$ (treating $x$ constant), then set $y = 0$ (or $y = 1$) to get an ODE for $f\'(x)$!'
  },
  {
    id: 'math-lcd-32',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'Formula',
    front: 'How do you differentiate a function $u = f(x)$ with respect to another function $v = g(x)$?',
    back: '$\\frac{du}{dv} = \\frac{du/dx}{dv/dx} = \\frac{f\'(x)}{g\'(x)}$ (provided $g\'(x) \\ne 0$).\n\nExample: Derivative of $\\sin^{-1}\\left(\\frac{2x}{1+x^2}\\right)$ wrt $\\tan^{-1}x$ for $|x|<1$ is $\\frac{2/(1+x^2)}{1/(1+x^2)} = 2$ (watch the sign for $|x|>1$!).'
  },
  {
    id: 'math-lcd-33',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'Shortcut',
    front: 'What is the fast partial-derivative shortcut for implicit differentiation of $F(x, y) = 0$?',
    back: '$\\frac{dy}{dx} = -\\frac{\\partial F / \\partial x}{\\partial F / \\partial y}$ (assuming $\\partial F/\\partial y \\ne 0$)\n\nTreat $y$ as constant to compute $\\partial F/\\partial x$, and $x$ as constant to compute $\\partial F/\\partial y$. Saves huge time on expressions like $x^y + y^x = c$!'
  },
  {
    id: 'math-lcd-34',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'Formula',
    front: 'What is the direct formula for differentiating $y = [f(x)]^{g(x)}$ ($f(x) > 0$), and what is the common power-rule trap?',
    back: '$\\frac{d}{dx}\\left([f(x)]^{g(x)}\\right) = [f(x)]^{g(x)}\\left[g\'(x)\\ln f(x) + g(x)\\frac{f\'(x)}{f(x)}\\right]$\n\nMemory trick: (Differentiate treating base as constant) $+$ (Differentiate treating exponent as constant).\nTrap: Never write $g(x)[f(x)]^{g(x)-1}f\'(x)$ when the exponent also depends on $x$!'
  },
  {
    id: 'math-lcd-35',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'JEE Trap',
    front: 'For parametric curves $x = f(t),\\; y = g(t)$, what is the formula for the SECOND derivative $\\frac{d^2y}{dx^2}$?',
    back: '$\\frac{dy}{dx} = \\frac{g\'(t)}{f\'(t)}$, $\\quad \\frac{d^2y}{dx^2} = \\frac{d}{dt}\\left(\\frac{dy}{dx}\\right) \\cdot \\frac{1}{dx/dt} = \\frac{f\'(t)g\'\'(t) - g\'(t)f\'\'(t)}{[f\'(t)]^3}$\n\nClassic Trap: $\\frac{d^2y}{dx^2} \\ne \\frac{d^2y/dt^2}{d^2x/dt^2}$! Never forget the extra division by $\\frac{dx}{dt}$!'
  },
  {
    id: 'math-lcd-36',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'Limits, Continuity & Differentiability',
    tag: 'Formula',
    front: 'If $g = f^{-1}$ is the inverse of a differentiable bijection $f$, give the formulas for $g\'(y)$ and $g\'\'(y)$ where $y = f(x)$.',
    back: '$g\'(f(x)) = \\frac{1}{f\'(x)}$ (i.e. $g\'(y) = \\frac{1}{f\'(x)}$)\n\nDifferentiating again wrt $x$:\n$g\'\'(f(x))\\cdot f\'(x) = -\\frac{f\'\'(x)}{[f\'(x)]^2} \\implies g\'\'(y) = -\\frac{f\'\'(x)}{[f\'(x)]^3}$\n\n(Watch the CUBE in the denominator of $g\'\'$!)'
  },

  // =========================================================================
  // CHAPTER 2: Application of Derivatives (Monotonicity, Maxima) (36 cards)
  // =========================================================================
  {
    id: 'math-aod-01',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'Concept',
    front: 'How do you solve Related Rates problems using $\\frac{dy}{dt}$? Give the sphere volume/surface-area link.',
    back: 'Write a geometric relation $F(x,y) = 0$ and differentiate implicitly wrt time $t$ via Chain Rule.\n\nSphere ($V = \\frac{4}{3}\\pi r^3$, $S = 4\\pi r^2$):\n$\\frac{dV}{dt} = 4\\pi r^2 \\frac{dr}{dt} = S\\frac{dr}{dt}$, $\\quad \\frac{dS}{dt} = 8\\pi r \\frac{dr}{dt} = \\frac{2}{r}\\frac{dV}{dt}$.\n(Rate is positive when increasing, negative when decreasing!)'
  },
  {
    id: 'math-aod-02',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'JEE Trap',
    front: 'Does $f\'(x) > 0$ have to hold at EVERY point for $f$ to be STRICTLY increasing on an interval?',
    back: 'NO! If $f$ is continuous on $I$ and $f\'(x) \\ge 0$ with $f\'(x) = 0$ ONLY at isolated (discrete) points (NOT on any sub-interval), then $f$ is STILL STRICTLY INCREASING!\n\nExamples: $f(x) = x^3$ ($f\'(0)=0$) and $g(x) = x - \\sin x$ ($g\'(2n\\pi)=0$) are strictly increasing on ALL of $\\mathbb{R}$!'
  },
  {
    id: 'math-aod-03',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'Shortcut',
    front: 'What is the exact condition for a cubic $f(x) = ax^3 + bx^2 + cx + d$ ($a > 0$) to be strictly increasing (one-one / bijective) on $\\mathbb{R}$?',
    back: '$f\'(x) = 3ax^2 + 2bx + c \\ge 0\\; \\forall x \\in \\mathbb{R}$\n\nSince $3a > 0$, discriminant $D \\le 0$:\n$4b^2 - 12ac \\le 0 \\iff b^2 \\le 3ac$\n\n(Note: $b^2 = 3ac$ gives a single isolated zero of $f\'$, so $f$ is STILL strictly increasing!)'
  },
  {
    id: 'math-aod-04',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'Shortcut',
    front: 'Where do $f(x) = \\frac{\\ln x}{x}$ and $g(x) = x^{1/x}$ ($x > 0$) attain their global maximum, and how does this compare $e^{\\pi}$ vs $\\pi^e$?',
    back: '$f\'(x) = \\frac{1 - \\ln x}{x^2} = 0 \\implies x = e$.\n• Increasing on $(0, e]$, decreasing on $[e, \\infty)$.\n• Global MAX at $x = e$ ($f(e) = 1/e$, $g(e) = e^{1/e}$).\n\nSince $e < \\pi$ and $f$ decreases on $[e, \\infty)$:\n$\\frac{\\ln e}{e} > \\frac{\\ln \\pi}{\\pi} \\implies \\pi \\ln e > e \\ln \\pi \\implies e^{\\pi} > \\pi^e$!\n(In fact $e^x > x^e$ for all $x > 0, x \\ne e$!)'
  },
  {
    id: 'math-aod-05',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'Concept',
    front: 'State the two most frequently used monotonicity inequalities in JEE Main (involving $\\sin x, \\tan x$, and $e^x$).',
    back: '1. For all $x \\in (0, \\pi/2)$: $\\sin x < x < \\tan x$\n(Check $h_1(x) = x - \\sin x \\implies h_1\'(x) = 1 - \\cos x > 0$; $h_2(x) = \\tan x - x \\implies h_2\'(x) = \\tan^2 x > 0$.)\n\n2. For all $x \\in \\mathbb{R}$: $e^x \\ge 1 + x$ (equality iff $x = 0$).\nAlso $\\frac{\\sin x}{x}$ is strictly DECREASING on $(0, \\pi/2)$!'
  },
  {
    id: 'math-aod-06',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'Concept',
    front: 'State the logarithmic inequality for $\\ln(1+x)$ ($x > 0$) and Jordan\'s inequality for $\\sin x$ on $(0, \\pi/2)$.',
    back: '1. For all $x > 0$: $\\frac{x}{1+x} < \\ln(1+x) < x$\n(And for $x > -1$: $\\ln(1+x) \\le x$, equality iff $x = 0$.)\n\n2. Jordan\'s Inequality on $(0, \\pi/2)$:\n$\\frac{2}{\\pi}x < \\sin x < x$ (follows from concavity of $\\sin x$ on $[0, \\pi/2]$!).'
  },
  {
    id: 'math-aod-07',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'Concept',
    front: 'How do you determine the monotonicity of a composite function $h(x) = f(g(x))$?',
    back: 'By Chain Rule, $h\'(x) = f\'(g(x))\\cdot g\'(x)$:\n• $f \\uparrow, g \\uparrow \\implies f(g) \\uparrow$\n• $f \\downarrow, g \\downarrow \\implies f(g) \\uparrow$\n• $f \\uparrow, g \\downarrow$ or $f \\downarrow, g \\uparrow \\implies f(g) \\downarrow$\n\n(Just like sign multiplication: same nature $\\implies$ increasing; opposite $\\implies$ decreasing!)'
  },
  {
    id: 'math-aod-08',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'JEE Trap',
    front: 'What is the difference between a CRITICAL point and a STATIONARY point of $f(x)$?',
    back: '• Stationary point: $x \\in \\text{Dom}(f)$ where $f\'(x) = 0$.\n• Critical point: $x \\in \\text{Dom}(f)$ where $f\'(x) = 0$ OR $f\'(x)$ DOES NOT EXIST!\n\nJEE Trap: Always include points where $f\'$ is undefined (e.g. $x = 0$ for $|x|$ or $x^{2/3}$) when listing critical points — never check only $f\'(x) = 0$!'
  },
  {
    id: 'math-aod-09',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'JEE Trap',
    front: 'Can a local maximum or minimum occur at a point where $f$ is non-differentiable or even discontinuous?',
    back: 'YES! Local extremum depends ONLY on comparing $f(c)$ with $f(x)$ in a deleted neighborhood $(c-\\delta, c+\\delta)$:\n• Non-differentiable min: $f(x) = |x|$ at $x = 0$.\n• Discontinuous max: $f(x) = \\begin{cases} 1 - x^2 & x\\ne 0 \\\\ 5 & x = 0 \\end{cases}$ has a strict local maximum at $x = 0$!'
  },
  {
    id: 'math-aod-10',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'Concept',
    front: 'State the First Derivative Test for classifying a critical point $x = c$ of a continuous function $f$.',
    back: 'As $x$ increases through $c$:\n• $f\'(x)$ changes sign $+ \\to -$ $\\implies$ Local MAXIMUM at $c$\n• $f\'(x)$ changes sign $- \\to +$ $\\implies$ Local MINIMUM at $c$\n• $f\'(x)$ does NOT change sign $\\implies$ Neither max nor min (e.g. $x^3$ at $0$).\n\nAdvantage: Works even when $f\'(c)$ does not exist (as long as $f$ is continuous at $c$)!'
  },
  {
    id: 'math-aod-11',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'Formula',
    front: 'State the Second Derivative Test for local extrema at a stationary point $f\'(c) = 0$. What if $f\'\'(c) = 0$?',
    back: 'Given $f\'(c) = 0$:\n• $f\'\'(c) < 0 \\implies$ Local MAXIMUM\n• $f\'\'(c) > 0 \\implies$ Local MINIMUM\n• $f\'\'(c) = 0 \\implies$ TEST IS INCONCLUSIVE (fails! Could be max like $-x^4$, min like $x^4$, or neither like $x^3$ — use 1st derivative or higher-order test!)'
  },
  {
    id: 'math-aod-12',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'Concept',
    front: 'State the Higher-Order Derivative Test when $f\'(c) = f\'\'(c) = \\dots = f^{(n-1)}(c) = 0$ and $f^{(n)}(c) \\ne 0$.',
    back: 'Find the first non-zero derivative $f^{(n)}(c)$:\n• If $n$ is EVEN: local MAXIMUM if $f^{(n)}(c) < 0$; local MINIMUM if $f^{(n)}(c) > 0$.\n• If $n$ is ODD: NEITHER max nor min (point of inflection!).\n\nExample: $f(x) = x^4$ has $f^{(4)}(0) = 24 > 0$ ($n=4$ even) $\\implies$ local min.'
  },
  {
    id: 'math-aod-13',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'Concept',
    front: 'What is the exact procedure to find Global (Absolute) Maximum and Minimum of a continuous function $f$ on a closed interval $[a, b]$?',
    back: '1. Find ALL critical points $c_1, c_2, \\dots, c_k \\in (a, b)$ (where $f\' = 0$ OR $f\'$ DNE).\n2. Compute $f(c_1), \\dots, f(c_k)$ AND endpoint values $f(a), f(b)$.\n3. Global Max $= \\max\\{f(a), f(b), f(c_i)\\}$; Global Min $= \\min\\{f(a), f(b), f(c_i)\\}$.\n\nTrap: NEVER forget to check the endpoints $a$ and $b$!'
  },
  {
    id: 'math-aod-14',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'JEE Trap',
    front: 'How do global extrema behave on an OPEN interval $(a, b)$ or on $\\mathbb{R}$?',
    back: 'Compare all local extrema with the boundary limits $L_1 = \\lim_{x\\to a^+} f(x)$ and $L_2 = \\lim_{x\\to b^-} f(x)$.\n\n• If $\\max\\{f(c_i)\\} < \\max(L_1, L_2)$, then NO global maximum exists!\n• Example: $f(x) = x$ on $(0, 1)$ has neither global max nor global min.'
  },
  {
    id: 'math-aod-15',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'Graph',
    front: 'How does the sign of $f\'\'(x)$ determine concavity and the position of the tangent line relative to the curve?',
    back: '• $f\'\'(x) > 0$: Concave UPWARD (convex), $f\'(x)$ is increasing, curve lies ABOVE its tangent lines, chord lies ABOVE curve (Jensen: $f\\left(\\frac{x+y}{2}\\right) \\le \\frac{f(x)+f(y)}{2}$).\n• $f\'\'(x) < 0$: Concave DOWNWARD, $f\'(x)$ is decreasing, curve lies BELOW its tangent lines.'
  },
  {
    id: 'math-aod-16',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'JEE Trap',
    front: 'Define a Point of Inflection. Is $f\'\'(c) = 0$ necessary or sufficient for an inflection point?',
    back: 'A point of inflection is a point where the curve is continuous, has a tangent, and CHANGES CONCAVITY (i.e. $f\'\'(x)$ changes sign across $c$).\n\n$f\'\'(c) = 0$ is NEITHER necessary NOR sufficient!\n• Not sufficient: $f(x) = x^4$ has $f\'\'(0) = 0$, but $f\'\'(x) = 12x^2 \\ge 0$ (no sign change $\\implies$ NOT inflection).\n• Not necessary: $f(x) = x^{1/3}$ has an inflection point at $x = 0$ even though $f\'\'(0)$ DNE!'
  },
  {
    id: 'math-aod-17',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'NCERT Fact',
    front: 'State Rolle\'s Theorem with all THREE hypotheses and its geometric meaning.',
    back: 'If $f(x)$ is:\n1. Continuous on closed $[a, b]$,\n2. Differentiable on open $(a, b)$, and\n3. $f(a) = f(b)$,\nthen $\\exists\\; c \\in (a, b)$ such that $f\'(c) = 0$.\n\nGeometry: At least one point on the arc has a HORIZONTAL tangent (parallel to the x-axis).'
  },
  {
    id: 'math-aod-18',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'Shortcut',
    front: 'State the two root-counting corollaries of Rolle\'s Theorem used in JEE polynomial/transcendental equations.',
    back: '1. Between any two distinct real roots of $f(x) = 0$, there is AT LEAST ONE real root of $f\'(x) = 0$.\n2. Contrapositive: If $f\'(x) = 0$ has $k$ real roots in an interval, then $f(x) = 0$ can have AT MOST $k + 1$ real roots in that interval!\n\n(If $f\'(x) \\ne 0$ everywhere on $I$, then $f(x) = 0$ has AT MOST ONE root on $I$!)'
  },
  {
    id: 'math-aod-19',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'Shortcut',
    front: 'Which auxiliary function $h(x)$ do you construct for Rolle\'s Theorem to prove the existence of $c \\in (a,b)$ satisfying common derivative relations?',
    back: '• $f\'(c) + k f(c) = 0 \\longrightarrow h(x) = e^{kx} f(x)$\n• $x f\'(c) + k f(c) = 0 \\longrightarrow h(x) = x^k f(x)$\n• $f\'(c)g(c) + f(c)g\'(c) = 0 \\longrightarrow h(x) = f(x)g(x)$\n• $f\'(c)g(c) - f(c)g\'(c) = 0 \\longrightarrow h(x) = \\frac{f(x)}{g(x)}$\n• $a_0 + \\frac{a_1}{2} + \\dots + \\frac{a_n}{n+1} = 0 \\longrightarrow h(x) = a_0 x + \\frac{a_1}{2}x^2 + \\dots + \\frac{a_n}{n+1}x^{n+1}$ (check $h(0)=h(1)=0$!).'
  },
  {
    id: 'math-aod-20',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'NCERT Fact',
    front: 'State Lagrange\'s Mean Value Theorem (LMVT) and its geometric meaning.',
    back: 'If $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, then $\\exists\\; c \\in (a, b)$ such that:\n$$f\'(c) = \\frac{f(b) - f(a)}{b - a}$$\n\nGeometry: At least one point $c \\in (a, b)$ has a tangent PARALLEL to the secant chord joining $(a, f(a))$ and $(b, f(b))$.'
  },
  {
    id: 'math-aod-21',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'Shortcut',
    front: 'How do you use LMVT to bound $f(b)$ when $f(a)$ and bounds on $f\'(x)$ are given?',
    back: 'If $m \\le f\'(x) \\le M$ for all $x \\in (a, b)$, then by LMVT:\n$m(b - a) \\le f(b) - f(a) \\le M(b - a)$\n\nExample: If $f(1) = 3$ and $f\'(x) \\ge 2$ on $[1, 5]$, then $f(5) \\ge 3 + 2(5-1) = 11$!'
  },
  {
    id: 'math-aod-22',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'Formula',
    front: 'State Cauchy\'s Mean Value Theorem (CMVT).',
    back: 'If $f, g$ are continuous on $[a, b]$, differentiable on $(a, b)$, and $g\'(x) \\ne 0$ on $(a, b)$, then $\\exists\\; c \\in (a, b)$ such that:\n$$\\frac{f\'(c)}{g\'(c)} = \\frac{f(b) - f(a)}{g(b) - g(a)}$$\n\n(Setting $g(x) = x$ recovers LMVT!)'
  },
  {
    id: 'math-aod-23',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'Shortcut',
    front: 'For a cubic $f(x) = ax^3 + bx^2 + cx + d$ whose derivative $f\'(x) = 0$ has two distinct real roots $\\alpha < \\beta$, how do you classify the number of real roots of $f(x) = 0$?',
    back: 'Check the product of the two local extreme values $f(\\alpha)\\cdot f(\\beta)$:\n• $f(\\alpha)\\cdot f(\\beta) < 0 \\iff$ 3 DISTINCT real roots\n• $f(\\alpha)\\cdot f(\\beta) = 0 \\iff$ 3 real roots with a REPEATED root (tangent to x-axis)\n• $f(\\alpha)\\cdot f(\\beta) > 0 \\iff$ ONLY 1 real root (and 2 non-real conjugates).'
  },
  {
    id: 'math-aod-24',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'Formula',
    front: 'What is the direct algebraic condition for the depressed cubic $x^3 + px + q = 0$ to have 3 distinct real roots?',
    back: '$4p^3 + 27q^2 < 0$ (requires $p < 0$!)\n\n• $4p^3 + 27q^2 < 0 \\implies$ 3 distinct real roots\n• $4p^3 + 27q^2 = 0 \\implies$ repeated real root\n• $4p^3 + 27q^2 > 0 \\implies$ 1 real root, 2 non-real roots\n(Derived directly from $f(\\alpha)f(\\beta) < 0$ at $\\alpha, \\beta = \\pm\\sqrt{-p/3}$!)'
  },
  {
    id: 'math-aod-25',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'Graph',
    front: 'What is the fastest strategy to find the range of $k$ for which $g(x) = k$ has exactly $m$ real solutions?',
    back: 'Isolate $k$ on one side: $f(x) = k$, then sketch $y = f(x)$ using:\n1. Domain & vertical asymptotes\n2. Limits as $x \\to \\pm\\infty$ and near discontinuities\n3. Local maxima & minima via $f\'(x) = 0$\n\nCount intersections with the horizontal line $y = k$!'
  },
  {
    id: 'math-aod-26',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'Formula',
    front: 'Write the equations of the Tangent and Normal to $y = f(x)$ at $(x_1, y_1)$ (including the vertical tangent case).',
    back: 'Let $m = \\left.\\frac{dy}{dx}\\right|_{(x_1,y_1)}$:\n• Tangent: $y - y_1 = m(x - x_1)$ (if $m = \\infty$, vertical tangent $x = x_1$)\n• Normal: $y - y_1 = -\\frac{1}{m}(x - x_1)$ (if $m = 0$, vertical normal $x = x_1$; if $m = \\infty$, horizontal normal $y = y_1$).'
  },
  {
    id: 'math-aod-27',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'Formula',
    front: 'How do you find the angle of intersection $\\theta$ between two curves $y = f(x)$ and $y = g(x)$? When are they orthogonal?',
    back: 'At a point of intersection $(x_1, y_1)$, find slopes $m_1 = f\'(x_1)$ and $m_2 = g\'(x_1)$:\n$$\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|$$\n\n• Orthogonal (cut at $90^{\\circ}$): $m_1 m_2 = -1$ (or one vertical, one horizontal).\n• Touching each other: $m_1 = m_2$.'
  },
  {
    id: 'math-aod-28',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'Concept',
    front: 'What geometric property ALWAYS characterizes the shortest distance from a fixed point $P$ to a smooth curve (or between two smooth non-intersecting curves)?',
    back: 'The shortest-distance segment ALWAYS lies along the NORMAL to the curve (and along the COMMON NORMAL for two curves)!\n\nProof: Minimizing $D^2(t) = (x(t)-x_0)^2 + (y(t)-y_0)^2$ gives $(x-x_0)x\' + (y-y_0)y\' = 0$, i.e. $\\overrightarrow{PQ} \\perp \\text{tangent}$!'
  },
  {
    id: 'math-aod-29',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'Shortcut',
    front: 'Memorize the maximum area of a rectangle inscribed in: (a) a circle of radius $R$, (b) a semicircle of radius $R$, (c) an ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$.',
    back: '(a) Circle (radius $R$): Square of side $\\sqrt{2}R$, $A_{\\max} = 2R^2$\n(b) Semicircle (radius $R$): Dimensions $\\sqrt{2}R \\times \\frac{R}{\\sqrt{2}}$, $A_{\\max} = R^2$\n(c) Ellipse (axes $2a, 2b$): Dimensions $\\sqrt{2}a \\times \\sqrt{2}b$, $A_{\\max} = 2ab$.'
  },
  {
    id: 'math-aod-30',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'Shortcut',
    front: 'What are the dimensions and maximum volume of the largest right circular CYLINDER inscribed in a sphere of radius $R$?',
    back: 'Height $h = \\frac{2R}{\\sqrt{3}}$, radius $r = R\\sqrt{\\frac{2}{3}}$\n\n$V_{\\max} = \\frac{4\\pi R^3}{3\\sqrt{3}} = \\frac{1}{\\sqrt{3}}\\,V_{\\text{sphere}}$\n\n(Check: $r^2 + (h/2)^2 = R^2 \\implies \\frac{2}{3}R^2 + \\frac{1}{3}R^2 = R^2$.)'
  },
  {
    id: 'math-aod-31',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'Shortcut',
    front: 'What are the height and maximum volume of the largest right circular CONE inscribed in a sphere of radius $R$?',
    back: 'Height $h = \\frac{4R}{3}$, base radius $r = \\frac{2\\sqrt{2}}{3}R$\n\n$V_{\\max} = \\frac{32\\pi R^3}{81} = \\frac{8}{27}\\,V_{\\text{sphere}}$\n\n(Super-frequent NCERT & JEE Main direct ratio: $\\frac{8}{27}$!)'
  },
  {
    id: 'math-aod-32',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'Shortcut',
    front: 'What are the dimensions and maximum volume of the largest right circular CYLINDER inscribed in a cone of height $H$ and radius $R$?',
    back: 'Cylinder height $h = \\frac{H}{3}$, cylinder radius $r = \\frac{2R}{3}$\n\n$V_{\\max} = \\frac{4}{9}\\,V_{\\text{cone}} = \\frac{4}{27}\\pi R^2 H$\n\n(Largest curved surface area of inscribed cylinder occurs at $h = \\frac{H}{2},\\; r = \\frac{R}{2}$!)'
  },
  {
    id: 'math-aod-33',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'Shortcut',
    front: 'State the optimal semi-vertical angle $\\theta$ of a right circular cone of maximum volume for: (a) given slant height $l$, (b) given total surface area $S$.',
    back: '(a) Given slant height $l$: $\\tan\\theta = \\sqrt{2}$ (i.e. $\\cos\\theta = \\frac{1}{\\sqrt{3}}$, $h = \\frac{l}{\\sqrt{3}}$, $r = l\\sqrt{\\frac{2}{3}}$).\n\n(b) Given total surface area $S$: $\\sin\\theta = \\frac{1}{3}$ (i.e. $l = 3r$).'
  },
  {
    id: 'math-aod-34',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'NCERT Fact',
    front: 'For a right circular cylinder of given surface area, what $h:r$ ratio maximizes volume for (a) a CLOSED cylinder and (b) an OPEN-TOP cylinder?',
    back: '(a) Closed cylinder ($S = 2\\pi r^2 + 2\\pi rh$): $h = 2r$ (height $=$ diameter!).\n(b) Open-top cylinder ($S = \\pi r^2 + 2\\pi rh$): $h = r$ (height $=$ radius!).\n\n(Same ratios minimize surface area for a given fixed volume $V$!)'
  },
  {
    id: 'math-aod-35',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'Shortcut',
    front: 'For real numbers $a_1 \\le a_2 \\le \\dots \\le a_n$, where do $f(x) = \\sum_{i=1}^n (x - a_i)^2$ and $g(x) = \\sum_{i=1}^n |x - a_i|$ attain their minimum?',
    back: '• $f(x) = \\sum_{i=1}^n (x - a_i)^2$ is minimized at $x = \\bar{a} = \\frac{1}{n}\\sum a_i$ (ARITHMETIC MEAN).\n• $g(x) = \\sum_{i=1}^n |x - a_i|$ is minimized at $x =$ MEDIAN of $a_1, \\dots, a_n$ (for even $n$, ANY $x \\in [a_{n/2}, a_{n/2+1}]$ gives the same minimum!).'
  },
  {
    id: 'math-aod-36',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'Application of Derivatives (Monotonicity, Maxima)',
    tag: 'Concept',
    front: 'What is the shortest length of a line segment passing through $(a, b)$ ($a,b>0$) with endpoints on the positive x- and y-axes?',
    back: 'Minimum length $L_{\\min} = \\left(a^{2/3} + b^{2/3}\\right)^{3/2}$\n\n(Attained when angle with x-axis satisfies $\\tan\\theta = (b/a)^{1/3}$; also equals the longest pole that can turn an L-shaped corridor of widths $a$ and $b$!)'
  },

  // =========================================================================
  // CHAPTER 3: Indefinite Integration (36 cards)
  // =========================================================================
  {
    id: 'math-indef-01',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Formula',
    front: 'Recall the core elementary power, logarithmic, and exponential antiderivatives.',
    back: '$\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C$ ($n \\ne -1$)\n$\\int \\frac{1}{x}\\,dx = \\ln|x| + C$\n$\\int e^x\\,dx = e^x + C$, $\\quad \\int a^x\\,dx = \\frac{a^x}{\\ln a} + C$ ($a>0, a\\ne 1$)\n\n(Always include $|x|$ in $\\ln|x|$ and the integration constant $+C$!)'
  },
  {
    id: 'math-indef-02',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Formula',
    front: 'Recall the 6 basic trigonometric antiderivatives (mind the signs!).',
    back: '$\\int \\sin x\\,dx = -\\cos x + C$, $\\quad \\int \\cos x\\,dx = \\sin x + C$\n$\\int \\sec^2 x\\,dx = \\tan x + C$, $\\quad \\int \\csc^2 x\\,dx = -\\cot x + C$\n$\\int \\sec x\\tan x\\,dx = \\sec x + C$, $\\quad \\int \\csc x\\cot x\\,dx = -\\csc x + C$\n\nRule: Every result starting with "co-" gets a MINUS sign!'
  },
  {
    id: 'math-indef-03',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Formula',
    front: 'State the 4 logarithmic trigonometric integrals: $\\int \\tan x$, $\\int \\cot x$, $\\int \\sec x$, and $\\int \\csc x$.',
    back: '$\\int \\tan x\\,dx = \\ln|\\sec x| + C = -\\ln|\\cos x| + C$\n$\\int \\cot x\\,dx = \\ln|\\sin x| + C$\n$\\int \\sec x\\,dx = \\ln|\\sec x + \\tan x| + C = \\ln\\left|\\tan\\left(\\frac{\\pi}{4}+\\frac{x}{2}\\right)\\right| + C$\n$\\int \\csc x\\,dx = \\ln|\\csc x - \\cot x| + C = \\ln\\left|\\tan\\frac{x}{2}\\right| + C$'
  },
  {
    id: 'math-indef-04',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Formula',
    front: 'State the linear-argument rule for indefinite integrals.',
    back: 'If $\\int f(x)\\,dx = F(x) + C$, then:\n$$\\int f(ax + b)\\,dx = \\frac{1}{a}\\,F(ax + b) + C \\quad (a \\ne 0)$$\n\nTrap: Works ONLY for LINEAR arguments $ax + b$, never for $x^2$ or $\\sin x$!'
  },
  {
    id: 'math-indef-05',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Formula',
    front: 'State the three standard quadratic-denominator integrals: $\\int\\frac{dx}{x^2+a^2}$, $\\int\\frac{dx}{x^2-a^2}$, $\\int\\frac{dx}{a^2-x^2}$.',
    back: '$\\int \\frac{dx}{x^2 + a^2} = \\frac{1}{a}\\tan^{-1}\\left(\\frac{x}{a}\\right) + C$\n$\\int \\frac{dx}{x^2 - a^2} = \\frac{1}{2a}\\ln\\left|\\frac{x - a}{x + a}\\right| + C$\n$\\int \\frac{dx}{a^2 - x^2} = \\frac{1}{2a}\\ln\\left|\\frac{a + x}{a - x}\\right| + C$\n\n(Watch the $\\frac{1}{2a}$ factor and numerator/denominator order!)'
  },
  {
    id: 'math-indef-06',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Formula',
    front: 'State the three standard square-root denominator integrals: $\\int\\frac{dx}{\\sqrt{a^2-x^2}}$, $\\int\\frac{dx}{\\sqrt{x^2+a^2}}$, $\\int\\frac{dx}{\\sqrt{x^2-a^2}}$.',
    back: '$\\int \\frac{dx}{\\sqrt{a^2 - x^2}} = \\sin^{-1}\\left(\\frac{x}{a}\\right) + C$ (NO $\\frac{1}{a}$ outside!)\n\n$\\int \\frac{dx}{\\sqrt{x^2 + a^2}} = \\ln\\left|x + \\sqrt{x^2 + a^2}\\right| + C$\n\n$\\int \\frac{dx}{\\sqrt{x^2 - a^2}} = \\ln\\left|x + \\sqrt{x^2 - a^2}\\right| + C$'
  },
  {
    id: 'math-indef-07',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Formula',
    front: 'State the three standard square-root NUMERATOR integrals: $\\int\\sqrt{a^2-x^2}\\,dx$ and $\\int\\sqrt{x^2\\pm a^2}\\,dx$.',
    back: '$\\int \\sqrt{a^2 - x^2}\\,dx = \\frac{x}{2}\\sqrt{a^2-x^2} + \\frac{a^2}{2}\\sin^{-1}\\left(\\frac{x}{a}\\right) + C$\n\n$\\int \\sqrt{x^2 + a^2}\\,dx = \\frac{x}{2}\\sqrt{x^2+a^2} + \\frac{a^2}{2}\\ln\\left|x + \\sqrt{x^2+a^2}\\right| + C$\n\n$\\int \\sqrt{x^2 - a^2}\\,dx = \\frac{x}{2}\\sqrt{x^2-a^2} - \\frac{a^2}{2}\\ln\\left|x + \\sqrt{x^2-a^2}\\right| + C$\n\nPattern: $\\frac{x}{2}(\\text{same root}) \\pm \\frac{a^2}{2}(\\text{denominator integral})$!'
  },
  {
    id: 'math-indef-08',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'JEE Trap',
    front: 'What is $\\int \\frac{dx}{x\\sqrt{x^2 - a^2}}$ ($a > 0$), and what is the sign trap for $x < -a$?',
    back: '$\\int \\frac{dx}{x\\sqrt{x^2 - a^2}} = \\frac{1}{a}\\sec^{-1}\\left|\\frac{x}{a}\\right| + C$ (note the $|x|$ inside $\\sec^{-1}$!)\n\nWhy? $\\frac{d}{dx}(\\sec^{-1}u) = \\frac{1}{|u|\\sqrt{u^2-1}}$, whereas the integrand has $x$ (not $|x|$). Using $\\sec^{-1}|x/a|$ gives the correct sign for both $x > a$ and $x < -a$!'
  },
  {
    id: 'math-indef-09',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Formula',
    front: 'Recall the three instant substitution templates involving $f\'(x)$ and $f(x)$.',
    back: '1. $\\int \\frac{f\'(x)}{f(x)}\\,dx = \\ln|f(x)| + C$\n2. $\\int \\frac{f\'(x)}{\\sqrt{f(x)}}\\,dx = 2\\sqrt{f(x)} + C$\n3. $\\int [f(x)]^n f\'(x)\\,dx = \\frac{[f(x)]^{n+1}}{n+1} + C$ ($n \\ne -1$)'
  },
  {
    id: 'math-indef-10',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Formula',
    front: 'State the Integration by Parts (IBP) formula and the ILATE rule for choosing the first function $u$.',
    back: '$\\int u\\,v\\,dx = u\\int v\\,dx - \\int\\left(u\'\\int v\\,dx\\right)dx$\n\nILATE priority for $u$ (function to differentiate):\n**I**nverse trig $>$ **L**ogarithmic $>$ **A**lgebraic $>$ **T**rigonometric $>$ **E**xponential.\n\nTip: Always pick the easily integrable part as $v$ when a tricky derivative appears (e.g. $\\int \\frac{x\\,e^x}{(1+x)^2}dx$)! '
  },
  {
    id: 'math-indef-11',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Formula',
    front: 'Memorize the three classic single-function IBP integrals (taking $v = 1$): $\\int \\ln x$, $\\int \\tan^{-1}x$, $\\int \\sin^{-1}x$.',
    back: '$\\int \\ln x\\,dx = x\\ln x - x + C$\n$\\int \\tan^{-1}x\\,dx = x\\tan^{-1}x - \\frac{1}{2}\\ln(1+x^2) + C$\n$\\int \\sin^{-1}x\\,dx = x\\sin^{-1}x + \\sqrt{1-x^2} + C$'
  },
  {
    id: 'math-indef-12',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Shortcut',
    front: 'State Bernoulli\'s generalized (tabular) IBP shortcut for $\\int P(x)\\,v(x)\\,dx$ when $P(x)$ is a polynomial.',
    back: '$\\int u\\,v\\,dx = u\\,v_1 - u\'\\,v_2 + u\'\'\\,v_3 - u\'\'\'\\,v_4 + \\cdots + C$\n\nwhere $v_1 = \\int v$, $v_2 = \\int v_1$, $v_3 = \\int v_2$, etc.\nExample: $\\int x^2 e^{ax}dx = e^{ax}\\left(\\frac{x^2}{a} - \\frac{2x}{a^2} + \\frac{2}{a^3}\\right) + C$ in 5 seconds!'
  },
  {
    id: 'math-indef-13',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Shortcut',
    front: 'State the exponential cancellation IBP identity (and its generalized $e^{kx}$ form).',
    back: '$\\int e^x\\,[f(x) + f\'(x)]\\,dx = e^x f(x) + C$\n\nGeneralized:\n$\\int e^{kx}\\,[k\\,f(x) + f\'(x)]\\,dx = e^{kx} f(x) + C$\n\nClassic JEE split: $\\int e^x\\frac{x}{(1+x)^2}dx = \\int e^x\\left(\\frac{1}{1+x} - \\frac{1}{(1+x)^2}\\right)dx = \\frac{e^x}{1+x} + C$!'
  },
  {
    id: 'math-indef-14',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Shortcut',
    front: 'State the product-rule cancellation IBP identity $\\int [x f\'(x) + f(x)]\\,dx$ and its $\\ln x$ companion.',
    back: '$\\int [x\\,f\'(x) + f(x)]\\,dx = x\\,f(x) + C$\n\nMore generally: $\\int [f(x)g\'(x) + f\'(x)g(x)]\\,dx = f(x)g(x) + C$.\n\nClassic JEE example: $\\int \\left(\\ln(\\ln x) + \\frac{1}{(\\ln x)^2}\\right)dx = x\\ln(\\ln x) - \\frac{x}{\\ln x} + C$ (add & subtract $\\frac{1}{\\ln x}$!).'
  },
  {
    id: 'math-indef-15',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Formula',
    front: 'Memorize the cyclic IBP formulas for $\\int e^{ax}\\sin(bx)\\,dx$ and $\\int e^{ax}\\cos(bx)\\,dx$.',
    back: '$\\int e^{ax}\\sin(bx)\\,dx = \\frac{e^{ax}}{a^2 + b^2}\\,[a\\sin(bx) - b\\cos(bx)] + C$\n\n$\\int e^{ax}\\cos(bx)\\,dx = \\frac{e^{ax}}{a^2 + b^2}\\,[a\\cos(bx) + b\\sin(bx)] + C$\n\nMemory trick: $\\frac{e^{ax}}{a^2+b^2}(a\\cdot\\text{same} - \\text{derivative of same})$!'
  },
  {
    id: 'math-indef-16',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'JEE Trap',
    front: 'What are the Partial Fraction templates for linear, repeated linear, and irreducible quadratic factors — and what MUST you check first?',
    back: 'FIRST CHECK: Degree of Numerator MUST be STRICTLY LESS than Degree of Denominator! If $\\deg(N) \\ge \\deg(D)$, do polynomial division first!\n\nTemplates:\n• $(x-a)(x-b) \\to \\frac{A}{x-a} + \\frac{B}{x-b}$\n• $(x-a)^2 \\to \\frac{A}{x-a} + \\frac{B}{(x-a)^2}$\n• $(x^2+bx+c)$ (irreducible) $\\to \\frac{Ax+B}{x^2+bx+c}$.'
  },
  {
    id: 'math-indef-17',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Shortcut',
    front: 'How do the Heaviside Cover-Up method and the "only-$x^2$" trick speed up partial fractions?',
    back: '1. Cover-up for distinct linear factor $(x-a)$: cover $(x-a)$ in the denominator and plug $x = a$ into the rest to get its coefficient $A$ instantly!\n2. Only-$x^2$ trick: For $\\int \\frac{x^2+1}{(x^2+2)(x^2+3)}dx$, temporarily put $x^2 = t$ ONLY for algebra (NOT $dx$!) $\\to \\frac{t+1}{(t+2)(t+3)} = \\frac{-1}{t+2} + \\frac{2}{t+3}$, then put back $t = x^2$ and integrate via $\\tan^{-1}$!'
  },
  {
    id: 'math-indef-18',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Concept',
    front: 'Give the standard Trigonometric Substitution table for algebraic radicals.',
    back: '• $\\sqrt{a^2 - x^2} \\longrightarrow x = a\\sin\\theta$ (or $a\\cos\\theta$)\n• $\\sqrt{a^2 + x^2} \\longrightarrow x = a\\tan\\theta$\n• $\\sqrt{x^2 - a^2} \\longrightarrow x = a\\sec\\theta$\n• $\\sqrt{\\frac{a-x}{a+x}}$ or $\\sqrt{a^2 - x^2}$ with $a\\pm x \\longrightarrow x = a\\cos 2\\theta$\n• $\\sqrt{(x-a)(b-x)} \\longrightarrow x = a\\cos^2\\theta + b\\sin^2\\theta$.'
  },
  {
    id: 'math-indef-19',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Formula',
    front: 'How do you evaluate $\\int \\frac{dx}{a + b\\sin x + c\\cos x}$ using the Weierstrass half-angle substitution?',
    back: 'Substitute $t = \\tan\\left(\\frac{x}{2}\\right)$:\n$$\\sin x = \\frac{2t}{1+t^2},\\quad \\cos x = \\frac{1-t^2}{1+t^2},\\quad dx = \\frac{2\\,dt}{1+t^2}$$\n\nThis converts ANY rational function of $\\sin x, \\cos x$ into a standard $\\int \\frac{dt}{At^2+Bt+C}$ integral!'
  },
  {
    id: 'math-indef-20',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Shortcut',
    front: 'What is the fast substitution for $\\int \\frac{dx}{a\\sin^2 x + b\\cos^2 x + c}$ or $\\int \\frac{dx}{a\\sin^2 x + b\\sin x\\cos x + c\\cos^2 x}$?',
    back: 'Divide numerator and denominator by $\\cos^2 x$:\n• Numerator becomes $\\sec^2 x\\,dx = dt$\n• Denominator becomes a quadratic in $t = \\tan x$ (using $\\sec^2 x = 1 + t^2$ for any constant term $c$)!\n\nMuch faster than $t = \\tan(x/2)$!'
  },
  {
    id: 'math-indef-21',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Shortcut',
    front: 'How do you evaluate $\\int \\frac{p\\sin x + q\\cos x}{a\\sin x + b\\cos x}\\,dx$ in two lines?',
    back: 'Write Numerator $= A(\\text{Denominator}) + B(\\text{Derivative of Denominator})$:\n$p\\sin x + q\\cos x = A(a\\sin x + b\\cos x) + B(a\\cos x - b\\sin x)$\n\nDirect values: $A = \\frac{ap + bq}{a^2 + b^2}$, $B = \\frac{aq - bp}{a^2 + b^2}$.\nAnswer: $Ax + B\\ln|a\\sin x + b\\cos x| + C$!'
  },
  {
    id: 'math-indef-22',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Shortcut',
    front: 'How do you evaluate the "Algebraic Twins" $\\int \\frac{x^2 + 1}{x^4 + kx^2 + 1}\\,dx$ and $\\int \\frac{x^2 - 1}{x^4 + kx^2 + 1}\\,dx$?',
    back: 'Divide numerator and denominator by $x^2$:\n• For $x^2 + 1$: $\\int \\frac{1 + 1/x^2}{(x - 1/x)^2 + (k + 2)}\\,dx \\implies$ put $t = x - \\frac{1}{x}$ ($dt = (1+1/x^2)dx$)\n• For $x^2 - 1$: $\\int \\frac{1 - 1/x^2}{(x + 1/x)^2 + (k - 2)}\\,dx \\implies$ put $t = x + \\frac{1}{x}$ ($dt = (1-1/x^2)dx$)!'
  },
  {
    id: 'math-indef-23',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Shortcut',
    front: 'How do you convert $\\int \\frac{dx}{x^4 + kx^2 + 1}$ or $\\int \\frac{x^2\\,dx}{x^4 + kx^2 + 1}$ into the Algebraic Twins?',
    back: 'Use the instant identities:\n$$1 = \\frac{1}{2}\\left[(x^2 + 1) - (x^2 - 1)\\right]$$\n$$x^2 = \\frac{1}{2}\\left[(x^2 + 1) + (x^2 - 1)\\right]$$\n\nSplit into two integrals and solve each by dividing by $x^2$!'
  },
  {
    id: 'math-indef-24',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Concept',
    front: 'State the standard method for $\\int \\frac{px + q}{ax^2 + bx + c}\\,dx$ and $\\int \\frac{px + q}{\\sqrt{ax^2 + bx + c}}\\,dx$.',
    back: 'Express the linear numerator in terms of the derivative of the quadratic:\n$px + q = A(2ax + b) + B$, where $A = \\frac{p}{2a}$ and $B = q - \\frac{pb}{2a}$.\n\n• 1st integral integrates immediately to $A\\ln|Q|$ or $2A\\sqrt{Q}$.\n• 2nd integral is solved by completing the square in $ax^2 + bx + c$!'
  },
  {
    id: 'math-indef-25',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Shortcut',
    front: 'Memorize the 4 standard irrational substitution rules for $\\int \\frac{dx}{P\\sqrt{Q}}$ (where $L=$ linear, $Q=$ quadratic).',
    back: '1. $\\frac{1}{L_1\\sqrt{L_2}}$: put $L_2 = t^2$\n2. $\\frac{1}{Q\\sqrt{L}}$: put $L = t^2$\n3. $\\frac{1}{L\\sqrt{Q}}$: put $L = \\frac{1}{t}$ (most tested in JEE Main!)\n4. $\\frac{1}{(ax^2+b)\\sqrt{cx^2+d}}$: put $x = \\frac{1}{t}$, then $c + dt^2 = u^2$!'
  },
  {
    id: 'math-indef-26',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Shortcut',
    front: 'What is the "pull highest power out" trick for JEE integrals like $\\int \\frac{dx}{x^2(x^4 + 1)^{3/4}}$ or $\\int \\frac{dx}{(x^5 + x^2)^{1/3}}$?',
    back: 'Factor the highest power of $x$ out of the bracket!\n\nExample: $\\int \\frac{dx}{x^2(x^4+1)^{3/4}} = \\int \\frac{dx}{x^2 \\cdot x^3(1+x^{-4})^{3/4}} = \\int \\frac{x^{-5}\\,dx}{(1+x^{-4})^{3/4}}$.\nNow set $t = 1 + x^{-4} \\implies dt = -4x^{-5}dx$! Instant power rule: $-(1+x^{-4})^{1/4} + C$!'
  },
  {
    id: 'math-indef-27',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Concept',
    front: 'State the complete strategy for $\\int \\sin^m x \\cos^n x\\,dx$ based on the parity of $m$ and $n$.',
    back: '• $m$ odd positive: keep one $\\sin x\\,dx$, put $t = \\cos x$.\n• $n$ odd positive: keep one $\\cos x\\,dx$, put $t = \\sin x$.\n• Both $m, n$ even non-negative: use $\\sin^2 x = \\frac{1-\\cos 2x}{2}$, $\\cos^2 x = \\frac{1+\\cos 2x}{2}$.\n• $m + n = -2k$ (negative EVEN integer, e.g. $\\frac{dx}{\\sin^{1/2}x\\cos^{7/2}x}$): divide by $\\cos^{-(m+n)}x$ and set $t = \\tan x$!'
  },
  {
    id: 'math-indef-28',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Concept',
    front: 'State the strategy for $\\int \\tan^m x \\sec^n x\\,dx$ (and $\\int \\cot^m x \\csc^n x\\,dx$).',
    back: '• $n$ even positive: save $\\sec^2 x\\,dx$, express rest via $\\sec^2 x = 1+\\tan^2 x$, put $t = \\tan x$.\n• $m$ odd positive: save $\\sec x\\tan x\\,dx$, express rest via $\\tan^2 x = \\sec^2 x - 1$, put $t = \\sec x$.\n• $m$ even, $n$ odd: convert to powers of $\\sec x$ and use IBP/reduction.'
  },
  {
    id: 'math-indef-29',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Shortcut',
    front: 'How do you evaluate the classic JEE integral $\\int (\\sqrt{\\tan x} + \\sqrt{\\cot x})\\,dx$ (and $\\int \\sqrt{\\tan x}\\,dx$)?',
    back: '$\\sqrt{\\tan x} + \\sqrt{\\cot x} = \\frac{\\sin x + \\cos x}{\\sqrt{\\sin x\\cos x}} = \\sqrt{2}\\,\\frac{\\sin x + \\cos x}{\\sqrt{1 - (\\sin x - \\cos x)^2}}$\n\nPut $t = \\sin x - \\cos x \\implies dt = (\\cos x + \\sin x)dx$:\n$= \\sqrt{2}\\,\\sin^{-1}(\\sin x - \\cos x) + C$!\n\nFor $\\int \\sqrt{\\tan x}\\,dx$: write $\\sqrt{\\tan x} = \\frac{1}{2}[(\\sqrt{\\tan x}+\\sqrt{\\cot x}) + (\\sqrt{\\tan x}-\\sqrt{\\cot x})]$ (or put $\\tan x = t^2 \\to$ algebraic twins!).'
  },
  {
    id: 'math-indef-30',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Shortcut',
    front: 'What substitution solves $\\int \\frac{\\sin x + \\cos x}{f(\\sin 2x)}\\,dx$ and $\\int \\frac{\\sin x - \\cos x}{f(\\sin 2x)}\\,dx$?',
    back: '• Numerator $\\sin x + \\cos x$: put $t = \\sin x - \\cos x$, so $dt = (\\cos x + \\sin x)dx$ and $\\sin 2x = 1 - t^2$.\n• Numerator $\\sin x - \\cos x$: put $t = \\sin x + \\cos x$, so $dt = (\\cos x - \\sin x)dx$ and $\\sin 2x = t^2 - 1$.'
  },
  {
    id: 'math-indef-31',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Shortcut',
    front: 'What is the direct formula for $\\int \\frac{dx}{\\sqrt{(x - a)(b - x)}}$ ($a < x < b$)?',
    back: '$\\int \\frac{dx}{\\sqrt{(x - a)(b - x)}} = 2\\sin^{-1}\\sqrt{\\frac{x - a}{b - a}} + C$ (or $\\sin^{-1}\\left(\\frac{2x - a - b}{b - a}\\right) + C$)\n\nSubstitute $x = a\\cos^2\\theta + b\\sin^2\\theta \\implies dx = 2(b-a)\\sin\\theta\\cos\\theta\\,d\\theta$ and $\\sqrt{(x-a)(b-x)} = (b-a)\\sin\\theta\\cos\\theta$ — collapses instantly to $\\int 2\\,d\\theta$!'
  },
  {
    id: 'math-indef-32',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Formula',
    front: 'Which product-to-sum identities evaluate $\\int \\sin(mx)\\cos(nx)\\,dx$, $\\int \\cos(mx)\\cos(nx)\\,dx$, and $\\int \\sin(mx)\\sin(nx)\\,dx$?',
    back: '• $2\\sin A\\cos B = \\sin(A+B) + \\sin(A-B)$\n• $2\\cos A\\cos B = \\cos(A+B) + \\cos(A-B)$\n• $2\\sin A\\sin B = \\cos(A-B) - \\cos(A+B)$\n\nConvert product to sum first, then integrate term-by-term!'
  },
  {
    id: 'math-indef-33',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Shortcut',
    front: 'How do you quickly integrate $\\int \\frac{dx}{a e^x + b}$ and $\\int \\frac{dx}{e^x + e^{-x}}$?',
    back: '• $\\int \\frac{dx}{a e^x + b}$: multiply N & D by $e^{-x} \\implies \\int \\frac{e^{-x}\\,dx}{a + b e^{-x}} = -\\frac{1}{b}\\ln|a + be^{-x}| + C = \\frac{1}{b}\\ln\\left|\\frac{e^x}{a e^x + b}\\right| + C$.\n• $\\int \\frac{dx}{e^x + e^{-x}} = \\int \\frac{e^x\\,dx}{e^{2x} + 1} = \\tan^{-1}(e^x) + C$.'
  },
  {
    id: 'math-indef-34',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Formula',
    front: 'State the reduction formulas for $I_n = \\int \\tan^n x\\,dx$ and $J_n = \\int \\sin^n x\\,dx$.',
    back: '• For $I_n = \\int \\tan^n x\\,dx$: $I_n + I_{n-2} = \\frac{\\tan^{n-1}x}{n - 1} + C$\n(Proof: $\\tan^n x + \\tan^{n-2}x = \\tan^{n-2}x\\sec^2 x$ — super fast in JEE!)\n\n• For $J_n = \\int \\sin^n x\\,dx$: $J_n = -\\frac{\\sin^{n-1}x\\cos x}{n} + \\frac{n-1}{n}J_{n-2}$.'
  },
  {
    id: 'math-indef-35',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'JEE Trap',
    front: 'Why can two different-looking answers to the same indefinite integral BOTH be correct?',
    back: 'Two antiderivatives of the same function on an interval differ ONLY by a constant $C$!\n\nExamples:\n• $\\sin^{-1}x + C_1$ and $-\\cos^{-1}x + C_2$ (differ by $\\pi/2$)\n• $\\frac{1}{2}\\ln\\left|\\frac{1+x}{1-x}\\right|$ and $\\ln|\\sec\\theta + \\tan\\theta|$ for $x=\\sin\\theta$\n• $\\int 2\\sin x\\cos x\\,dx = \\sin^2 x + C_1 = -\\cos^2 x + C_2 = -\\frac{1}{2}\\cos 2x + C_3$.'
  },
  {
    id: 'math-indef-36',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'Indefinite Integration',
    tag: 'Shortcut',
    front: 'What is the smartest JEE Main MCQ shortcut when an indefinite integral looks ugly or asks for $F(x)$ given $F(x_0)$?',
    back: '1. Differentiate the given answer options (or match $F\'(x) = f(x)$ at a clean test value like $x = 0$ or $x = 1$)!\n2. If asked for $F(b)$ given $F(a)$: compute the DEFINITE integral $F(b) - F(a) = \\int_a^b f(x)\\,dx$ — this eliminates $C$ automatically!'
  },

  // =========================================================================
  // CHAPTER 4: Definite Integration (36 cards)
  // =========================================================================
  {
    id: 'math-def-01',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'NCERT Fact',
    front: 'State the Fundamental Theorem of Calculus (Evaluation Theorem) for a continuous function $f$ on $[a, b]$.',
    back: 'If $F\'(x) = f(x)$ on $[a, b]$, then:\n$$\\int_a^b f(x)\\,dx = [F(x)]_a^b = F(b) - F(a)$$\n\nThe arbitrary constant $C$ cancels: $(F(b)+C) - (F(a)+C) = F(b) - F(a)$.'
  },
  {
    id: 'math-def-02',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Formula',
    front: 'State the 4 basic structural properties of definite integrals (dummy variable, limit swap, zero-width, interval additivity).',
    back: '1. $\\int_a^b f(x)\\,dx = \\int_a^b f(t)\\,dt$ (dummy variable)\n2. $\\int_a^b f(x)\\,dx = -\\int_b^a f(x)\\,dx$ (swapping limits flips sign)\n3. $\\int_a^a f(x)\\,dx = 0$\n4. $\\int_a^b f(x)\\,dx = \\int_a^c f(x)\\,dx + \\int_c^b f(x)\\,dx$ (valid for ANY $c$ where $f$ is integrable).'
  },
  {
    id: 'math-def-03',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Concept',
    front: 'How do you handle definite integrals containing $|f(x)|$, $[f(x)]$, $\\text{sgn}(f(x))$, or $\\max/\\min$?',
    back: 'Split $[a, b]$ at EVERY critical break point:\n• $|f(x)|$ or $\\text{sgn}(f(x))$: break at all roots of $f(x) = 0$ inside $(a, b)$.\n• $[f(x)]$: break at all points in $(a, b)$ where $f(x) \\in \\mathbb{Z}$ (on each sub-interval, $[f(x)]$ is a CONSTANT!).\n• $\\max(f,g)$: break at all intersections $f(x) = g(x)$.'
  },
  {
    id: 'math-def-04',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Shortcut',
    front: 'Memorize the instant formulas for $\\int_0^n [x]\\,dx$, $\\int_0^n \\{x\\}\\,dx$, and $\\int_a^b |x - c|\\,dx$.',
    back: 'For $n \\in \\mathbb{Z}^+$:\n• $\\int_0^n [x]\\,dx = 0 + 1 + 2 + \\dots + (n-1) = \\frac{n(n-1)}{2}$\n• $\\int_0^n \\{x\\}\\,dx = n \\int_0^1 x\\,dx = \\frac{n}{2}$\n• For $a \\le c \\le b$: $\\int_a^b |x - c|\\,dx = \\frac{(c-a)^2 + (b-c)^2}{2}$ (sum of two right triangles!).'
  },
  {
    id: 'math-def-05',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'JEE Trap',
    front: 'What is the hidden JEE trap when making a substitution $t = \\phi(x)$ in a definite integral?',
    back: 'The substitution $t = \\phi(x)$ MUST be continuous and monotonic (or split into monotonic pieces) on $[a, b]$!\n\nClassic Trap: In $\\int_{-1}^1 \\frac{dx}{1+x^2} = \\frac{\\pi}{2}$, putting $t = 1/x$ gives $\\int_{-1}^1 \\frac{-dt}{1+t^2} = -\\frac{\\pi}{2}$ (WRONG! Because $1/x$ is discontinuous at $x = 0 \\in [-1, 1]$!).\nAlso in $\\int_0^\\pi \\frac{dx}{1+\\cos^2 x}$, $t = \\tan x$ blows up at $x = \\pi/2$ — split at $\\pi/2$ first!'
  },
  {
    id: 'math-def-06',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Formula',
    front: 'State King\'s Property of definite integration (both general $[a, b]$ and $[0, a]$ forms).',
    back: '$$\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx$$\n\nSpecial case ($a = 0$):\n$$\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx$$\n\nTypical workflow: Call original $I$, apply King\'s to get second form of $I$, then ADD $2I = \\int_a^b [f(x) + f(a+b-x)]\\,dx$!'
  },
  {
    id: 'math-def-07',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Shortcut',
    front: 'State King\'s Master Corollary for $\\int_a^b \\frac{f(x)}{f(x) + f(a+b-x)}\\,dx$.',
    back: '$$\\int_a^b \\frac{f(x)}{f(x) + f(a + b - x)}\\,dx = \\frac{b - a}{2}$$\n\nExamples (all instant!):\n• $\\int_0^{\\pi/2}\\frac{\\sin^n x}{\\sin^n x + \\cos^n x}\\,dx = \\frac{\\pi}{4}$\n• $\\int_{\\pi/6}^{\\pi/3}\\frac{dx}{1 + \\sqrt{\\tan x}} = \\frac{\\pi}{12}$ (since $\\frac{\\pi}{6}+\\frac{\\pi}{3} = \\frac{\\pi}{2}$!).'
  },
  {
    id: 'math-def-08',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Formula',
    front: 'State the Even/Odd property on a symmetric interval $[-a, a]$.',
    back: '$$\\int_{-a}^a f(x)\\,dx = \\int_0^a [f(x) + f(-x)]\\,dx = \\begin{cases} 0 & \\text{if } f(-x) = -f(x)\\; (\\text{odd}) \\\\ 2\\int_0^a f(x)\\,dx & \\text{if } f(-x) = f(x)\\; (\\text{even}) \\end{cases}$$\n\nTip: Even when $f$ is neither even nor odd, writing $\\int_0^a [f(x)+f(-x)]dx$ often simplifies dramatically!'
  },
  {
    id: 'math-def-09',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Shortcut',
    front: 'What is the instant shortcut for $\\int_{-a}^a \\frac{f(x)}{1 + b^{g(x)}}\\,dx$ when $f$ is EVEN and $g$ is ODD ($b > 0$)?',
    back: '$$\\int_{-a}^a \\frac{f(x)}{1 + b^{g(x)}}\\,dx = \\int_0^a f(x)\\,dx$$\n\nProof: Add $f(x)/(1+b^{g(x)}) + f(-x)/(1+b^{-g(x)}) = f(x)\\left(\\frac{1}{1+b^{g}} + \\frac{b^g}{b^g+1}\\right) = f(x)$!\nClassic JEE Main killer (e.g. $\\int_{-\\pi/2}^{\\pi/2}\\frac{\\cos x}{1+e^x}dx = \\int_0^{\\pi/2}\\cos x\\,dx = 1$)!'
  },
  {
    id: 'math-def-10',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Formula',
    front: 'State Queen\'s Property for $\\int_0^{2a} f(x)\\,dx$.',
    back: '$$\\int_0^{2a} f(x)\\,dx = \\int_0^a [f(x) + f(2a - x)]\\,dx$$\n\n• If $f(2a - x) = f(x) \\implies 2\\int_0^a f(x)\\,dx$\n• If $f(2a - x) = -f(x) \\implies 0$\n\nUse whenever King\'s property fails to simplify (e.g. $\\int_0^\\pi \\frac{dx}{1+\\cos^2 x} = 2\\int_0^{\\pi/2}\\frac{dx}{1+\\cos^2 x}$).'
  },
  {
    id: 'math-def-11',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Formula',
    front: 'State all 4 definite integral properties for a periodic function $f(x)$ with period $T$ ($f(x+T) = f(x)$).',
    back: '1. $\\int_0^{nT} f(x)\\,dx = n\\int_0^T f(x)\\,dx$ ($n \\in \\mathbb{Z}$)\n2. $\\int_a^{a+T} f(x)\\,dx = \\int_0^T f(x)\\,dx$ (independent of $a$!)\n3. $\\int_a^{a+nT} f(x)\\,dx = n\\int_0^T f(x)\\,dx$\n4. $\\int_{a+nT}^{b+nT} f(x)\\,dx = \\int_a^b f(x)\\,dx$ and $\\int_{mT}^{nT} f(x)\\,dx = (n-m)\\int_0^T f(x)\\,dx$.'
  },
  {
    id: 'math-def-12',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Shortcut',
    front: 'Give the period and instant integral over $[0, n\\pi]$ for $|\\sin x|$, $|\\cos x|$, and $|\\sin x| + |\\cos x|$.',
    back: '• $|\\sin x|$ and $|\\cos x|$ have period $T = \\pi$: $\\int_0^{n\\pi} |\\sin x|\\,dx = \\int_0^{n\\pi} |\\cos x|\\,dx = 2n$.\n• $|\\sin x| + |\\cos x|$ has period $T = \\frac{\\pi}{2}$: $\\int_0^{\\pi/2}(\\sin x + \\cos x)\\,dx = 2$, so $\\int_0^{n\\pi}(|\\sin x|+|\\cos x|)\\,dx = 4n$!'
  },
  {
    id: 'math-def-13',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Shortcut',
    front: 'State the $x$-elimination identity for $\\int_0^{\\pi} x\\,f(\\sin x)\\,dx$ (and its $[a, b]$ version).',
    back: '$$\\int_0^{\\pi} x\\,f(\\sin x)\\,dx = \\frac{\\pi}{2}\\int_0^{\\pi} f(\\sin x)\\,dx = \\pi\\int_0^{\\pi/2} f(\\sin x)\\,dx$$\n\nGeneral King\'s form: If $f(a+b-x) = f(x)$, then:\n$$\\int_a^b x\\,f(x)\\,dx = \\frac{a + b}{2}\\int_a^b f(x)\\,dx$$'
  },
  {
    id: 'math-def-14',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Formula',
    front: 'Memorize Euler\'s log-sine and log-cosine definite integrals on $[0, \\pi/2]$ and $[0, \\pi]$.',
    back: '$\\int_0^{\\pi/2} \\ln(\\sin x)\\,dx = \\int_0^{\\pi/2} \\ln(\\cos x)\\,dx = -\\frac{\\pi}{2}\\ln 2$\n\n$\\int_0^{\\pi} \\ln(\\sin x)\\,dx = -\\pi\\ln 2$\n\nAlso: $\\int_0^{\\pi/2} \\ln(\\tan x)\\,dx = 0$ (by King\'s: $\\ln\\tan x + \\ln\\cot x = 0$!).'
  },
  {
    id: 'math-def-15',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Shortcut',
    front: 'What is the value of the classic JEE integral $\\int_0^{\\pi/4} \\ln(1 + \\tan x)\\,dx$ (and how is it proved)?',
    back: '$$\\int_0^{\\pi/4} \\ln(1 + \\tan x)\\,dx = \\frac{\\pi}{8}\\ln 2$$\n\nProof via King\'s ($x \\to \\frac{\\pi}{4} - x$):\n$1 + \\tan\\left(\\frac{\\pi}{4}-x\\right) = 1 + \\frac{1-\\tan x}{1+\\tan x} = \\frac{2}{1+\\tan x} \\implies 2I = \\int_0^{\\pi/4}\\ln 2\\,dx = \\frac{\\pi}{4}\\ln 2$.'
  },
  {
    id: 'math-def-16',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Shortcut',
    front: 'What substitution unlocks reciprocal-limit integrals like $\\int_{1/a}^a \\frac{f(x)}{x}\\,dx$ or $\\int_0^{\\infty} \\frac{dx}{(1+x^2)(1+x^{\\alpha})}$?',
    back: 'Substitute $x = \\frac{1}{t}$ ($dx = -\\frac{dt}{t^2}$), which swaps limits $1/a \\leftrightarrow a$ (or $0 \\leftrightarrow \\infty$)!\n\nClassic result (independent of $\\alpha \\in \\mathbb{R}$!):\n$$\\int_0^{\\infty} \\frac{dx}{(1+x^2)(1+x^{\\alpha})} = \\frac{\\pi}{4}$$'
  },
  {
    id: 'math-def-17',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Formula',
    front: 'State the Newton-Leibniz Rule for differentiating an integral with variable limits.',
    back: '$$\\frac{d}{dx}\\int_{g(x)}^{h(x)} f(t)\\,dt = f\\big(h(x)\\big)\\cdot h\'(x) - f\\big(g(x)\\big)\\cdot g\'(x)$$\n\n(Assuming $f$ is continuous and $g, h$ are differentiable.)'
  },
  {
    id: 'math-def-18',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'JEE Trap',
    front: 'How do you differentiate $F(x) = \\int_0^x (x - t)f(t)\\,dt$ when $x$ appears INSIDE the integrand?',
    back: 'NEVER apply simple Leibniz directly while $x$ is inside the integral! Split and pull $x$ out FIRST:\n$F(x) = x\\int_0^x f(t)\\,dt - \\int_0^x t\\,f(t)\\,dt$\n\nNow differentiate using Product Rule + Leibniz:\n$F\'(x) = \\int_0^x f(t)\\,dt + x f(x) - x f(x) = \\int_0^x f(t)\\,dt$, and $F\'\'(x) = f(x)$!'
  },
  {
    id: 'math-def-19',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Shortcut',
    front: 'How do Newton-Leibniz and L\'Hôpital\'s Rule combine to solve limits of the form $\\lim_{x\\to a} \\frac{\\int_{g(x)}^{h(x)} f(t)\\,dt}{p(x)}$?',
    back: 'When $g(a) = h(a)$ and $p(a) = 0$ (giving $0/0$ form), apply L\'Hôpital directly using Newton-Leibniz on the numerator:\n$$\\lim_{x\\to a} \\frac{f(h(x))h\'(x) - f(g(x))g\'(x)}{p\'(x)}$$\n\nYou NEVER need to actually integrate $f(t)$!'
  },
  {
    id: 'math-def-20',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Formula',
    front: 'State Walli\'s Formula for $\\int_0^{\\pi/2} \\sin^m x \\cos^n x\\,dx$ ($m, n \\in \\mathbb{Z}^+$) — and the exact condition for the $\\frac{\\pi}{2}$ factor!',
    back: '$$\\int_0^{\\pi/2} \\sin^m x \\cos^n x\\,dx = \\frac{[(m-1)(m-3)\\cdots]\\,[(n-1)(n-3)\\cdots]}{(m+n)(m+n-2)(m+n-4)\\cdots}\\cdot K$$\n(stop each product at $1$ or $2$)\n\nwhere $K = \\frac{\\pi}{2}$ IFF BOTH $m$ and $n$ are EVEN; otherwise $K = 1$!'
  },
  {
    id: 'math-def-21',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Shortcut',
    front: 'State Walli\'s formula for $\\int_0^{\\pi/2} \\sin^n x\\,dx = \\int_0^{\\pi/2} \\cos^n x\\,dx$ and quick values for $n = 2, 3, 4, 5, 6$.',
    back: '$\\int_0^{\\pi/2} \\sin^n x\\,dx = \\frac{(n-1)(n-3)\\cdots}{n(n-2)\\cdots}\\cdot K$ ($K = \\frac{\\pi}{2}$ if $n$ even, $1$ if $n$ odd).\n\nInstant values:\n• $n=2: \\frac{\\pi}{4}$, $\\quad n=3: \\frac{2}{3}$, $\\quad n=4: \\frac{3\\pi}{16}$\n• $n=5: \\frac{8}{15}$, $\\quad n=6: \\frac{5\\pi}{32}$.'
  },
  {
    id: 'math-def-22',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Formula',
    front: 'State the Limit of a Sum (Riemann Sum) conversion rule.',
    back: '$$\\lim_{n\\to\\infty} \\frac{1}{n} \\sum_{r=a(n)}^{b(n)} f\\left(\\frac{r}{n}\\right) = \\int_{\\alpha}^{\\beta} f(x)\\,dx$$\n\nDictionary:\n• $\\frac{r}{n} \\longrightarrow x$, $\\quad \\frac{1}{n} \\longrightarrow dx$, $\\quad \\sum \\longrightarrow \\int$\n• Lower limit $\\alpha = \\lim_{n\\to\\infty}\\frac{a(n)}{n}$, upper limit $\\beta = \\lim_{n\\to\\infty}\\frac{b(n)}{n}$.'
  },
  {
    id: 'math-def-23',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Shortcut',
    front: 'How do you evaluate a Limit of a Product of the form $L = \\lim_{n\\to\\infty} \\left[\\prod_{r=1}^n g\\left(\\frac{r}{n}\\right)\\right]^{1/n}$?',
    back: 'Take natural logarithm on both sides:\n$$\\ln L = \\lim_{n\\to\\infty} \\frac{1}{n} \\sum_{r=1}^n \\ln\\,g\\left(\\frac{r}{n}\\right) = \\int_0^1 \\ln g(x)\\,dx$$\nThen $L = e^{\\int_0^1 \\ln g(x)\\,dx}$!\n\nClassic example: $\\lim_{n\\to\\infty}\\left(\\frac{(2n)!}{n!\\,n^n}\\right)^{1/n} = e^{\\int_0^1 \\ln(1+x)\\,dx} = \\frac{4}{e}$.'
  },
  {
    id: 'math-def-24',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'JEE Trap',
    front: 'What are the two most common JEE Main traps in Limit of a Sum problems?',
    back: '1. Limits of integration NOT $[0, 1]$: If $r$ runs from $1$ to $3n$, upper limit is $\\lim \\frac{3n}{n} = 3$ (NOT $1$!). If $r$ runs from $n+1$ to $2n$, integral is $\\int_1^2$!\n2. Missing $\\frac{1}{n}$ factor: Always pull out $n$ from the denominator so the expression is strictly $\\frac{1}{n}\\cdot f(r/n)$ before converting.'
  },
  {
    id: 'math-def-25',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Formula',
    front: 'State the Estimation Inequality for definite integrals.',
    back: 'If $m \\le f(x) \\le M$ for all $x \\in [a, b]$ (with $a < b$), then:\n$$m(b - a) \\le \\int_a^b f(x)\\,dx \\le M(b - a)$$\n\nTip: To tighten bounds on $[a, b]$, split $[a, b]$ into sub-intervals or replace part of the integrand by its min/max on $[a, b]$!'
  },
  {
    id: 'math-def-26',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Concept',
    front: 'State the Comparison Inequality and Triangle Inequality for definite integrals (with the $a < b$ sign trap!).',
    back: 'For $a < b$:\n• $f(x) \\le g(x)$ on $[a, b] \\implies \\int_a^b f(x)\\,dx \\le \\int_a^b g(x)\\,dx$\n• $\\left|\\int_a^b f(x)\\,dx\\right| \\le \\int_a^b |f(x)|\\,dx$\n\nTrap: If $a > b$, the comparison inequality REVERSES!'
  },
  {
    id: 'math-def-27',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Formula',
    front: 'State the Cauchy-Schwarz Inequality for definite integrals.',
    back: '$$\\left(\\int_a^b f(x)g(x)\\,dx\\right)^2 \\le \\left(\\int_a^b f^2(x)\\,dx\\right)\\left(\\int_a^b g^2(x)\\,dx\\right)$$\n\nEquality holds iff $f(x) = k\\,g(x)$ on $[a, b]$ (for some constant $k$).\nSpecial case ($g(x)=1$): $\\left(\\int_a^b f(x)\\,dx\\right)^2 \\le (b-a)\\int_a^b f^2(x)\\,dx$.'
  },
  {
    id: 'math-def-28',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Formula',
    front: 'State Definite Integration by Parts and give the fast evaluation of $\\int_0^{\\pi/2} e^{-x}\\sin x\\,dx$ or reduction recurrences.',
    back: '$\\int_a^b u(x)v\'(x)\\,dx = [u(x)v(x)]_a^b - \\int_a^b u\'(x)v(x)\\,dx$\n\nTip: For definite reductions like $I_n = \\int_0^1 x^n e^{-x}dx$, the boundary term $[u v]_a^b$ evaluates immediately to a number, giving clean recurrences like $I_n = n I_{n-1} - e^{-1}$!'
  },
  {
    id: 'math-def-29',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Formula',
    front: 'Define the Gamma function $\\Gamma(n)$ and state its 4 essential JEE properties.',
    back: '$\\Gamma(n) = \\int_0^{\\infty} e^{-x} x^{n-1}\\,dx$ ($n > 0$)\n\n1. $\\Gamma(n+1) = n\\Gamma(n)$\n2. For $n \\in \\mathbb{Z}^+$: $\\Gamma(n) = (n-1)!$ ($\\Gamma(1) = 1$)\n3. $\\Gamma\\left(\\frac{1}{2}\\right) = \\sqrt{\\pi}$, $\\quad \\Gamma\\left(\\frac{3}{2}\\right) = \\frac{\\sqrt{\\pi}}{2}$, $\\quad \\Gamma\\left(\\frac{5}{2}\\right) = \\frac{3\\sqrt{\\pi}}{4}$\n4. Reflection formula: $\\Gamma(n)\\Gamma(1-n) = \\frac{\\pi}{\\sin(n\\pi)}$ ($0 < n < 1$).'
  },
  {
    id: 'math-def-30',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Formula',
    front: 'Define the Beta function $B(m, n)$ (algebraic & trigonometric forms) and its exact relation to Gamma.',
    back: '$B(m, n) = \\int_0^1 x^{m-1}(1-x)^{n-1}\\,dx = 2\\int_0^{\\pi/2} \\sin^{2m-1}\\theta\\cos^{2n-1}\\theta\\,d\\theta$\n\n$$B(m, n) = \\frac{\\Gamma(m)\\,\\Gamma(n)}{\\Gamma(m + n)} \\quad (m, n > 0)$$\n\nSuper-shortcut: $\\int_0^{\\pi/2} \\sin^p\\theta\\cos^q\\theta\\,d\\theta = \\frac{\\Gamma\\left(\\frac{p+1}{2}\\right)\\Gamma\\left(\\frac{q+1}{2}\\right)}{2\\,\\Gamma\\left(\\frac{p+q+2}{2}\\right)}$ (works even for fractional $p, q > -1$!).'
  },
  {
    id: 'math-def-31',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Shortcut',
    front: 'Memorize the Gaussian integral $\\int_0^{\\infty} e^{-ax^2}\\,dx$ ($a > 0$) and $\\int_0^{\\infty} x^n e^{-ax}\\,dx$.',
    back: '• $\\int_0^{\\infty} e^{-ax^2}\\,dx = \\frac{1}{2}\\sqrt{\\frac{\\pi}{a}}$ (and $\\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx = \\sqrt{\\pi}$)\n\n• $\\int_0^{\\infty} x^n e^{-ax}\\,dx = \\frac{\\Gamma(n+1)}{a^{n+1}} = \\frac{n!}{a^{n+1}}$ ($a > 0$, $n \\in \\mathbb{Z}_{\\ge 0}$).'
  },
  {
    id: 'math-def-32',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Shortcut',
    front: 'How do you solve a Fredholm integral equation with CONSTANT limits, e.g. $f(x) = g(x) + \\int_a^b (x t + t^2)f(t)\\,dt$?',
    back: 'Pull functions of $x$ outside the $t$-integral and name each definite integral a CONSTANT!\n\nSet $C_1 = \\int_a^b t\\,f(t)\\,dt$ and $C_2 = \\int_a^b t^2 f(t)\\,dt$, so $f(x) = g(x) + C_1 x + C_2$.\nSubstitute this expression for $f(t)$ back into the definitions of $C_1, C_2$ and solve the linear system for $C_1, C_2$!'
  },
  {
    id: 'math-def-33',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Shortcut',
    front: 'How do you solve a Volterra integral equation with VARIABLE upper limit, e.g. $f(x) = g(x) + \\int_a^x h(t)f(t)\\,dt$?',
    back: '1. Put $x = a$ immediately to get the initial value: $f(a) = g(a)$!\n2. Differentiate both sides wrt $x$ via Newton-Leibniz: $f\'(x) = g\'(x) + h(x)f(x)$.\n3. Solve the resulting 1st-order ODE using $f(a) = g(a)$ to fix the constant!'
  },
  {
    id: 'math-def-34',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Shortcut',
    front: 'State the geometric identity linking $\\int_a^b f(x)\\,dx$ and $\\int_{f(a)}^{f(b)} f^{-1}(y)\\,dy$ for a continuous strictly increasing function $f$.',
    back: '$$\\int_a^b f(x)\\,dx + \\int_{f(a)}^{f(b)} f^{-1}(y)\\,dy = b\\,f(b) - a\\,f(a)$$\n\n(Difference of the two rectangles $[0,b]\\times[0,f(b)]$ and $[0,a]\\times[0,f(a)]$! Solves ugly inverse-function definite integrals in 10 seconds!)'
  },
  {
    id: 'math-def-35',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'JEE Trap',
    front: 'What is WRONG with writing $\\int_{-1}^1 \\frac{dx}{x^2} = \\left[-\\frac{1}{x}\\right]_{-1}^1 = -1 - 1 = -2$?',
    back: 'The integrand $\\frac{1}{x^2} > 0$ everywhere, so its integral can NEVER be negative!\n\nWhy FTC failed: $f(x) = \\frac{1}{x^2}$ has an INFINITE DISCONTINUITY at $x = 0 \\in [-1, 1]$. The improper integral actually DIVERGES to $+\\infty$!\nAlways check for vertical asymptotes inside $(a, b)$ before applying FTC!'
  },
  {
    id: 'math-def-36',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'Definite Integration',
    tag: 'Shortcut',
    front: 'Memorize the standard JEE Main definite integral $\\int_0^{\\pi/2} \\frac{dx}{a^2\\cos^2 x + b^2\\sin^2 x}$ ($a, b > 0$).',
    back: '$$\\int_0^{\\pi/2} \\frac{dx}{a^2\\cos^2 x + b^2\\sin^2 x} = \\frac{\\pi}{2ab}$$\n\nAnd over $[0, \\pi]$: $\\int_0^{\\pi} \\frac{dx}{a^2\\cos^2 x + b^2\\sin^2 x} = \\frac{\\pi}{ab}$ (by Queen\'s property!).\n(Derived by dividing N & D by $\\cos^2 x$ and setting $t = \\tan x$ from $0$ to $\\infty$.)'
  },

  // =========================================================================
  // CHAPTER 5: Area Under Curves (36 cards)
  // =========================================================================
  {
    id: 'math-area-01',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'JEE Trap',
    front: 'What is the crucial difference between the definite integral $\\int_a^b f(x)\\,dx$ and the GEOMETRIC AREA bounded by $y = f(x)$, the x-axis, and $x = a, x = b$?',
    back: '• $\\int_a^b f(x)\\,dx$ is SIGNED area (regions below the x-axis count NEGATIVE).\n• Geometric area is ALWAYS positive: $A = \\int_a^b |f(x)|\\,dx$.\n\nAlways find zeros of $f(x)$ in $(a, b)$ and take the absolute value of each sub-integral!'
  },
  {
    id: 'math-area-02',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Concept',
    front: 'Write the formula for the area enclosed between two curves $y = f(x)$ and $y = g(x)$ from $x = a$ to $x = b$.',
    back: '$$A = \\int_a^b |f(x) - g(x)|\\,dx = \\int_a^b (y_{\\text{top}} - y_{\\text{bottom}})\\,dx$$\n\nFind all intersection points $f(x) = g(x)$ in $(a, b)$ and split the integral whenever the curves cross!'
  },
  {
    id: 'math-area-03',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Concept',
    front: 'When should you integrate along the y-axis using horizontal strips $A = \\int_c^d (x_{\\text{right}} - x_{\\text{left}})\\,dy$?',
    back: 'Whenever $x$ is cleanly expressed as a function of $y$ (e.g. $x = y^2$, $x = my + c$, $x = \\ln y$), OR when vertical strips would force splitting the region into 2+ integrals while horizontal strips need ONLY ONE integral!\n\nExample: Area between $y^2 = 4x$ and $y = 2x - 4$ is a single integral in $y$ from $y = -2$ to $y = 4$!'
  },
  {
    id: 'math-area-04',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Concept',
    front: 'What is the 4-point quick-sketch checklist before setting up any JEE Area integral?',
    back: '1. Symmetry: even in $x$ (about y-axis), even in $y$ (about x-axis), both (origin), swap $x\\leftrightarrow y$ (about $y=x$).\n2. Intercepts with coordinate axes.\n3. Exact intersection points of all boundary curves.\n4. Identify which curve is on top (or right) in each sub-interval — then use symmetry to integrate over half/quarter!'
  },
  {
    id: 'math-area-05',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Formula',
    front: 'State the areas of a circle $x^2 + y^2 = r^2$ and an ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, plus the ellipse-to-circle scaling trick.',
    back: '• Circle: $A = \\pi r^2$\n• Ellipse: $A = \\pi a b$\n\nScaling Trick: Under $x = aX,\\; y = bY$, the ellipse $\\frac{x^2}{a^2}+\\frac{y^2}{b^2} \\le 1$ maps to the unit circle $X^2 + Y^2 \\le 1$, and ANY area scales by factor $ab$ ($A_{xy} = ab \\cdot A_{XY}$)!'
  },
  {
    id: 'math-area-06',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Shortcut',
    front: 'Memorize the area under one arch of $y = \\sin x$, $y = \\sin(kx)$, and $y = \\sin^2 x$ (on $[0, \\pi]$).',
    back: '• One arch of $y = \\sin x$ (or $\\cos x$): $\\int_0^{\\pi} \\sin x\\,dx = 2$\n• One arch of $y = \\sin(kx)$ ($k > 0$): $\\int_0^{\\pi/k} \\sin(kx)\\,dx = \\frac{2}{k}$\n• $y = \\sin^2 x$ on $[0, \\pi]$: $\\int_0^{\\pi} \\sin^2 x\\,dx = \\frac{\\pi}{2}$ (half the bounding rectangle $[0,\\pi]\\times[0,1]$!).'
  },
  {
    id: 'math-area-07',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Diagram',
    front: 'What is the area enclosed between the two orthogonal parabolas $y^2 = 4ax$ and $x^2 = 4by$ ($a, b > 0$)?',
    back: '$$A = \\frac{16ab}{3}$$\n\nIntersection points: $(0, 0)$ and $\\left(4a^{1/3}b^{2/3},\\; 4a^{2/3}b^{1/3}\\right)$.\nExample: For $y^2 = x$ ($a=1/4$) and $x^2 = y$ ($b=1/4$), $A = \\frac{16(1/16)}{3} = \\frac{1}{3}$!',
    diagram: 'math-area-parabolas'
  },
  {
    id: 'math-area-08',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Shortcut',
    front: 'Look at the bounding rectangle formed by the origin and the second intersection point $P$ of $y^2 = 4ax$ and $x^2 = 4by$. How do the two parabolas divide this rectangle?',
    back: 'They TRISECT the bounding rectangle into THREE EQUAL AREAS!\n\nRectangle area $= (4a^{1/3}b^{2/3})(4a^{2/3}b^{1/3}) = 16ab$.\nEach of the 3 parts (below $x^2=4by$, between the parabolas, above $y^2=4ax$) has area $= \\frac{16ab}{3}$!',
    frontDiagram: 'math-area-parabolas'
  },
  {
    id: 'math-area-09',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Formula',
    front: 'What is the area enclosed between the parabola $y^2 = 4ax$ and the line $y = mx$ ($m \\ne 0$)?',
    back: '$$A = \\frac{8a^2}{3|m|^3}$$\n\n(Intersections at $(0,0)$ and $\\left(\\frac{4a}{m^2}, \\frac{4a}{m}\\right)$.)\nSimilarly, between $x^2 = 4ay$ and $y = mx$: $A = \\frac{8a^2|m|^3}{3}$!'
  },
  {
    id: 'math-area-10',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Formula',
    front: 'What is the area bounded by the parabola $y^2 = 4ax$ and its latus rectum ($x = a$)?',
    back: '$$A = \\frac{8a^2}{3}$$\n\nCheck via Archimedes: Bounding rectangle has width $a$ and height $4a$ (area $4a^2$); parabola encloses $\\frac{2}{3}(4a^2) = \\frac{8a^2}{3}$!'
  },
  {
    id: 'math-area-11',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Shortcut',
    front: 'State Archimedes\' Parabolic Segment Formula for the area enclosed by ANY parabola and ANY chord $AB$.',
    back: '$$\\text{Area of parabolic segment} = \\frac{4}{3} \\times \\text{Area}(\\triangle ABC) = \\frac{2}{3} \\times (\\text{Area of bounding parallelogram})$$\n\nwhere $C$ is the point on the parabola whose tangent is PARALLEL to chord $AB$ (for $y=ax^2+bx+c$, $x_C = \\frac{x_A + x_B}{2}$!).'
  },
  {
    id: 'math-area-12',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Shortcut',
    front: 'State the ultimate JEE Main 5-second formula for the area enclosed between $y = ax^2+bx+c$ and $y = mx+k$ (or between two parabolas $a_1x^2+\\dots$ and $a_2x^2+\\dots$).',
    back: 'If $\\alpha, \\beta$ are the $x$-coordinates of the two intersection points:\n$$A = \\frac{|a|}{6}|\\beta - \\alpha|^3 = \\frac{\\Delta^{3/2}}{6a^2}$$\n\nBetween two parabolas ($a_1 x^2+\\dots$ and $a_2 x^2+\\dots$): replace $a$ by $(a_1 - a_2)$:\n$$A = \\frac{|a_1 - a_2|}{6}|\\beta - \\alpha|^3$$\n(Works for horizontal parabolas $x = ay^2 + by + c$ using $|y_2 - y_1|^3$ too!)'
  },
  {
    id: 'math-area-13',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Shortcut',
    front: 'What is the enclosed area of the diamond $|x| + |y| = a$ and the scaled diamond $\\left|\\frac{x}{a}\\right| + \\left|\\frac{y}{b}\\right| = 1$ ($a,b > 0$)?',
    back: '• $|x| + |y| = a$: Square rotated by $45^{\\circ}$ with diagonals $2a, 2a \\implies A = \\frac{1}{2}(2a)(2a) = 2a^2$.\n• $\\left|\\frac{x}{a}\\right| + \\left|\\frac{y}{b}\\right| = 1$: Rhombus with diagonals $2a, 2b \\implies A = \\frac{1}{2}(2a)(2b) = 2ab$.\n\n(General $|px| + |qy| = r \\implies A = \\frac{2r^2}{|pq|}$!)'
  },
  {
    id: 'math-area-14',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Shortcut',
    front: 'Identify the region and area of $\\max(|x|, |y|) \\le a$ and $|x - h| + |y - k| \\le a$ ($a > 0$).',
    back: '• $\\max(|x|, |y|) \\le a \\iff |x| \\le a$ AND $|y| \\le a$: axis-aligned square $[-a, a]\\times[-a, a]$ of area $4a^2$.\n• $|x - h| + |y - k| \\le a$: diamond centered at $(h, k)$ — same area $2a^2$ (area is translation-invariant!).'
  },
  {
    id: 'math-area-15',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Shortcut',
    front: 'How does shifting the origin simplify shifted-conic area problems like $(y - 3)^2 = 4(x - 2)$ and $y - 3 = 2(x - 2)$?',
    back: 'Translation $X = x - h,\\; Y = y - k$ preserves ALL areas!\n\nReplace $(x-2)\\to X$ and $(y-3)\\to Y$: now it\'s simply $Y^2 = 4X$ and $Y = 2X$, giving $A = \\frac{8(1)^2}{3(2)^3} = \\frac{1}{3}$ instantly!'
  },
  {
    id: 'math-area-16',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Concept',
    front: 'How do you find the area of a region defined by $|y| \\le f(x)$ (for $f(x) \\ge 0$ on $[a, b]$)?',
    back: '$|y| \\le f(x) \\iff -f(x) \\le y \\le f(x)$.\nThe region is symmetric about the x-axis, so:\n$$A = \\int_a^b [f(x) - (-f(x))]\\,dx = 2\\int_a^b f(x)\\,dx$$\n\n(Similarly, $|x| \\le g(y)$ is symmetric about the y-axis: $A = 2\\int_c^d g(y)\\,dy$.)'
  },
  {
    id: 'math-area-17',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Concept',
    front: 'What is the standard setup for the JEE favorite: area of the region $y^2 \\le 4ax$ inside the circle $x^2 + y^2 \\le R^2$?',
    back: '1. Find positive $x_0$ of intersection: $x_0^2 + 4ax_0 - R^2 = 0$.\n2. Use x-axis symmetry (double the 1st-quadrant area) and split at $x = x_0$:\n$$A = 2\\left[\\int_0^{x_0} 2\\sqrt{ax}\\,dx + \\int_{x_0}^R \\sqrt{R^2 - x^2}\\,dx\\right]$$\n\nTip: Compute the circular cap $\\int_{x_0}^R \\sqrt{R^2-x^2}\\,dx$ geometrically as (Sector $-$ Triangle)!'
  },
  {
    id: 'math-area-18',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Shortcut',
    front: 'What is the geometric shortcut for the circular cap integral $2\\int_{x_0}^R \\sqrt{R^2 - x^2}\\,dx$ (with $x_0 = R\\cos\\theta$, $0 \\le \\theta \\le \\pi/2$)?',
    back: '$$2\\int_{R\\cos\\theta}^R \\sqrt{R^2 - x^2}\\,dx = R^2\\theta - R^2\\sin\\theta\\cos\\theta = \\frac{R^2}{2}(2\\theta - \\sin 2\\theta)$$\n\n(Sector of central angle $2\\theta$ MINUS isosceles triangle of sides $R, R$ and included angle $2\\theta$! Beats plugging into $\\frac{x}{2}\\sqrt{R^2-x^2}+\\frac{R^2}{2}\\sin^{-1}(x/R)$!)'
  },
  {
    id: 'math-area-19',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Graph',
    front: 'How do you find the area under $y = \\min\\{f(x), g(x)\\}$ or $y = \\max\\{f(x), g(x)\\}$ on $[a, b]$?',
    back: '1. Sketch both $y = f(x)$ and $y = g(x)$ on $[a, b]$ and find all intersections.\n2. For $\\min(f, g)$, trace the LOWER envelope; for $\\max(f, g)$, trace the UPPER envelope.\n3. Split $[a, b]$ at each intersection and integrate the active branch on each piece.\n\nQuick check: $\\int_a^b \\max(f,g) + \\int_a^b \\min(f,g) = \\int_a^b (f+g)\\,dx$!'
  },
  {
    id: 'math-area-20',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Shortcut',
    front: 'What is the area enclosed between $y = \\max\\{f(x), g(x)\\}$ and $y = \\min\\{f(x), g(x)\\}$ on $[a, b]$?',
    back: 'Since $\\max(f,g) - \\min(f,g) = |f(x) - g(x)|$, the area is simply:\n$$A = \\int_a^b |f(x) - g(x)|\\,dx$$\n\n(No need to construct $\\max$ and $\\min$ separately!)'
  },
  {
    id: 'math-area-21',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Shortcut',
    front: 'How do you quickly compute areas involving $[x]$ or $\\{x\\}$ (e.g. area bounded by $y = [x]$, $y = x$, or $y = \\{x\\}$)?',
    back: 'Break into unit intervals $[k, k+1]$ and sum elementary rectangles/triangles!\n\n• $y = [x]$ on $[k, k+1]$: rectangle of height $k$, width $1$ (area $|k|$).\n• $y = \\{x\\}$ on $[k, k+1]$: right triangle of base $1$, height $1$ (area $= \\frac{1}{2}$ per unit interval!).\n• Region between $y = x$ and $y = [x]$ on $[0, n]$: $n$ congruent triangles $\\implies A = \\frac{n}{2}$!'
  },
  {
    id: 'math-area-22',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Shortcut',
    front: 'How do you find the area enclosed between a strictly increasing function $y = f(x)$ and its inverse $y = f^{-1}(x)$?',
    back: 'Since $y = f(x)$ and $y = f^{-1}(x)$ are mirror images in the line $y = x$:\n1. Find intersection points with $y = x$ (say $x = a$ and $x = b$).\n2. Double the area between $y = f(x)$ and $y = x$:\n$$A = 2\\int_a^b |f(x) - x|\\,dx$$\n\nYou NEVER even need to find the formula for $f^{-1}(x)$!'
  },
  {
    id: 'math-area-23',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'JEE Trap',
    front: 'Do $y = f(x)$ and $y = f^{-1}(x)$ ALWAYS intersect ONLY on the line $y = x$?',
    back: 'NO! That is guaranteed ONLY when $f$ is strictly INCREASING!\n\nIf $f$ is strictly DECREASING, $y = f(x)$ and $y = f^{-1}(x)$ can ALSO intersect at off-diagonal symmetric pairs $(p, q)$ and $(q, p)$ (where $f(p) = q$ and $f(q) = p$, e.g. $f(x) = -x^3$ or $f(x) = 1/x$)!'
  },
  {
    id: 'math-area-24',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Shortcut',
    front: 'What is the instant geometric formula for the area enclosed by $y = a|x - h| + k$ ($a > 0$) and the horizontal line $y = c$ ($c > k$)?',
    back: 'It is an isosceles triangle of height $H = c - k$ and base $B = \\frac{2(c - k)}{a}$:\n$$A = \\frac{1}{2} B H = \\frac{(c - k)^2}{a}$$\n\nNever waste time integrating piecewise modulus functions when the region is just triangles or trapeziums!'
  },
  {
    id: 'math-area-25',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Shortcut',
    front: 'How does the curve $y = x^n$ ($n > 0$) divide the unit square $[0, 1]\\times[0, 1]$?',
    back: '• Area BELOW $y = x^n$: $\\int_0^1 x^n\\,dx = \\frac{1}{n + 1}$\n• Area ABOVE $y = x^n$: $1 - \\frac{1}{n + 1} = \\frac{n}{n + 1}$\n\nRatio (Below : Above) $= 1 : n$.\nBetween $y = x^m$ and $y = x^n$ on $[0, 1]$: $A = \\left|\\frac{1}{m+1} - \\frac{1}{n+1}\\right|$!'
  },
  {
    id: 'math-area-26',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Formula',
    front: 'What is the area bounded by $y = e^x$, $y = e^{-x}$, and the vertical line $x = a$ ($a > 0$)?',
    back: 'They intersect at $(0, 1)$, with $e^x \\ge e^{-x}$ for $x \\ge 0$:\n$$A = \\int_0^a (e^x - e^{-x})\\,dx = [e^x + e^{-x}]_0^a = e^a + e^{-a} - 2 = \\left(e^{a/2} - e^{-a/2}\\right)^2$$'
  },
  {
    id: 'math-area-27',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Shortcut',
    front: 'What is the area bounded by $y = \\ln x$, the x-axis, and $x = e$ (and its mirror image with $y = e^x$)?',
    back: '• Under $y = \\ln x$ from $x = 1$ to $x = e$: $A = \\int_1^e \\ln x\\,dx = [x\\ln x - x]_1^e = (e - e) - (0 - 1) = 1$!\n• By reflection in $y = x$: area between $y = e^x$, the y-axis, and $y = e$ is ALSO $1$!'
  },
  {
    id: 'math-area-28',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Shortcut',
    front: 'For what value of $c$ does the vertical line $x = c$ bisect the area bounded by $y^2 = 4ax$ and $x = b$ ($b > 0$)?',
    back: 'Area from $0$ to $t$ is proportional to $t^{3/2}$ ($A(t) = \\frac{8}{3}\\sqrt{a}\\,t^{3/2}$).\nFor half area: $c^{3/2} = \\frac{1}{2} b^{3/2} \\implies c = \\frac{b}{2^{2/3}} = \\frac{b}{\\sqrt[3]{4}}$!\n\n(General $y = k x^p$ on $[0, b]$: bisector is $c = b\\cdot 2^{-1/(p+1)}$!)'
  },
  {
    id: 'math-area-29',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Formula',
    front: 'State the area formula for a parametric curve $x = x(t),\\; y = y(t)$ and the area under one arch of a cycloid.',
    back: '$$A = \\int_{t_1}^{t_2} |y(t)\\,x\'(t)|\\,dt$$\n\nOne arch of cycloid $x = a(\\theta - \\sin\\theta),\\; y = a(1 - \\cos\\theta)$ ($\\theta \\in [0, 2\\pi]$):\n$A = \\int_0^{2\\pi} a^2(1-\\cos\\theta)^2\\,d\\theta = 3\\pi a^2$ (3 times the area of the rolling circle!).'
  },
  {
    id: 'math-area-30',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Shortcut',
    front: 'What is the total area enclosed by the astroid $x^{2/3} + y^{2/3} = a^{2/3}$ ($a > 0$)?',
    back: 'Parametrize: $x = a\\cos^3\\theta,\\; y = a\\sin^3\\theta$ ($\\theta \\in [0, \\pi/2]$ for 1st quadrant).\n$$A = 4\\int_0^{\\pi/2} (a\\sin^3\\theta)(3a\\cos^2\\theta\\sin\\theta)\\,d\\theta = 12a^2\\int_0^{\\pi/2}\\sin^4\\theta\\cos^2\\theta\\,d\\theta = \\frac{3\\pi a^2}{8}$$'
  },
  {
    id: 'math-area-31',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Shortcut',
    front: 'What is the smaller area bounded by the ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ and the line $\\frac{x}{a} + \\frac{y}{b} = 1$?',
    back: 'Quarter-ellipse minus right triangle with legs $a, b$:\n$$A = \\frac{\\pi ab}{4} - \\frac{1}{2}ab = \\frac{ab}{4}(\\pi - 2)$$\n\n(Instant via geometry — zero integration!)'
  },
  {
    id: 'math-area-32',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Concept',
    front: 'If the area bounded by $y = f(x)$ ($f > 0$), the x-axis, $x = a$, and variable ordinate $x = t$ is given as a known function $A(t)$, how do you recover $f(x)$?',
    back: 'Since $A(t) = \\int_a^t f(x)\\,dx$, differentiate wrt $t$ via Newton-Leibniz:\n$$f(t) = A\'(t)$$\n\nTrap: Also check $A(a) = 0$ if a parameter needs to be determined!'
  },
  {
    id: 'math-area-33',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Shortcut',
    front: 'What is the area enclosed between $y = \\sin x$ and $y = \\cos x$ between any two consecutive points of intersection?',
    back: 'Consecutive intersections: $x = \\frac{\\pi}{4}$ and $x = \\frac{5\\pi}{4}$ (on which $\\sin x \\ge \\cos x$).\n$$A = \\int_{\\pi/4}^{5\\pi/4} (\\sin x - \\cos x)\\,dx = [-\\cos x - \\sin x]_{\\pi/4}^{5\\pi/4} = 2\\sqrt{2}$$'
  },
  {
    id: 'math-area-34',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Shortcut',
    front: 'What is the area bounded by $y = x^2$ and $y = |x|$ (or $y^2 = 4ax$ and $|y| = 2x$)?',
    back: 'By y-axis symmetry, double the 1st-quadrant area between $y = x^2$ and $y = x$:\n• Between $y = x^2$ and $y = x$ on $[0, 1]$: $\\frac{1}{6}(1-0)^3 = \\frac{1}{6}$.\n• Between $y = x^2$ and $y = |x|$: $A = 2 \\times \\frac{1}{6} = \\frac{1}{3}$!'
  },
  {
    id: 'math-area-35',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'JEE Trap',
    front: 'Find the geometric area bounded by $y = x^3$, the x-axis, and the ordinates $x = -1$ and $x = 2$. What is the common trap?',
    back: 'Trap: Computing $\\int_{-1}^2 x^3\\,dx = \\left[\\frac{x^4}{4}\\right]_{-1}^2 = \\frac{15}{4}$ is WRONG because $x^3 < 0$ on $[-1, 0)$!\n\nCorrect geometric area:\n$$A = \\int_{-1}^0 (-x^3)\\,dx + \\int_0^2 x^3\\,dx = \\frac{1}{4} + 4 = \\frac{17}{4}$$'
  },
  {
    id: 'math-area-36',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'Area Under Curves',
    tag: 'Concept',
    front: 'What is the area bounded by the rectangular hyperbola $xy = c^2$ ($c > 0$), the x-axis, and $x = a,\\; x = b$ ($0 < a < b$)?',
    back: '$$A = \\int_a^b \\frac{c^2}{x}\\,dx = c^2 \\ln\\left(\\frac{b}{a}\\right)$$\n\nScaling Property: Area depends ONLY on the ratio $b/a$, so $[a, b]$ and $[ka, kb]$ enclose the EXACT same area!'
  },

  // =========================================================================
  // CHAPTER 6: Differential Equations (36 cards)
  // =========================================================================
  {
    id: 'math-de-01',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'NCERT Fact',
    front: 'Define the ORDER of a differential equation. Is order always defined?',
    back: 'The ORDER of a DE is the order of the HIGHEST-order derivative appearing in the equation.\n\nIt is ALWAYS a positive integer and ALWAYS defined (even if the degree is not defined!).\nExample: $y\'\'\' + \\sin(y\') = x^5$ has order $3$.'
  },
  {
    id: 'math-de-02',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'NCERT Fact',
    front: 'Define the DEGREE of a differential equation (and the mandatory preprocessing step!).',
    back: 'The DEGREE is the highest positive integer exponent of the highest-order derivative AFTER:\n1. Expressing the DE as a polynomial in all derivatives ($y\', y\'\', \\dots$),\n2. Clearing ALL radicals and negative/fractional powers of derivatives.\n\nExample: $\\left(1 + (y\')^2\\right)^{3/2} = k y\'\' \\implies$ square both sides $\\implies$ Order $= 2$, Degree $= 2$!'
  },
  {
    id: 'math-de-03',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'JEE Trap',
    front: 'When is the DEGREE of a differential equation NOT DEFINED?',
    back: 'Whenever the DE CANNOT be written as a polynomial equation in its derivatives — specifically when ANY derivative ($y\', y\'\'$, etc.) appears inside a transcendental function like $\\sin(y\')$, $\\cos(y\'\')$, $e^{y\'}$, $\\ln(y\')$, or $\\tan^{-1}(y\')$!\n\nExample: $y\'\' + e^{y\'} = 0 \\implies$ Order $= 2$, Degree $=$ NOT DEFINED.'
  },
  {
    id: 'math-de-04',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'JEE Trap',
    front: 'Does $y\'\' + \\sin(x + y) = e^x$ have a defined degree? What about $\\ln(y\') = x$?',
    back: '1. $y\'\' + \\sin(x + y) = e^x$: YES! Degree $= 1$ (transcendental functions of $x$ and $y$ are totally fine — ONLY derivatives inside $\\sin, e, \\ln$ kill the degree!).\n2. $\\ln(y\') = x$: YES! Rewrite as $y\' = e^x \\implies$ polynomial in $y\' \\implies$ Order $= 1$, Degree $= 1$! Always check if the transcendental function can be inverted cleanly!'
  },
  {
    id: 'math-de-05',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'JEE Trap',
    front: 'How do you find the order of the DE representing a family of curves? Watch out for dependent constants!',
    back: 'Order of the DE $=$ number of INDEPENDENT (essential) arbitrary constants!\n\nClassic JEE Trap: Reduce redundant constants FIRST!\n• $y = c_1 e^{x + c_2} = (c_1 e^{c_2})e^x = C e^x \\implies$ ONLY $1$ essential constant $\\implies$ Order $= 1$!\n• $y = c_1\\cos(x + c_2) + c_3 e^{x + c_4} = A\\cos x + B\\sin x + C e^x \\implies$ $3$ essential constants $\\implies$ Order $= 3$!'
  },
  {
    id: 'math-de-06',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'Concept',
    front: 'Recall the order of the DE for classic JEE curve families in the xy-plane.',
    back: '• All non-vertical straight lines ($y = mx+c$): Order $2$\n• All circles in the plane ($x^2+y^2+2gx+2fy+c=0$): Order $3$\n• Circles of fixed radius $r$ ($h, k$ free): Order $2$\n• Circles touching x-axis at origin ($x^2+y^2-2ay=0$): Order $1$\n• Parabolas with axis $\\parallel$ x-axis ($x = ay^2+by+c$): Order $3$\n• Central conics $ax^2 + by^2 = 1$: Order $2$.'
  },
  {
    id: 'math-de-07',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'NCERT Fact',
    front: 'How many arbitrary constants appear in the GENERAL solution vs a PARTICULAR solution of an $n$-th order DE?',
    back: '• General solution of an $n$-th order DE: exactly $n$ independent arbitrary constants.\n• Particular solution of an $n$-th order DE: ZERO arbitrary constants (all constants are fixed by initial/boundary conditions)!'
  },
  {
    id: 'math-de-08',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'Formula',
    front: 'State the Variable Separable method and the singular-solution check when dividing by $g(y)$.',
    back: 'If $\\frac{dy}{dx} = f(x)\\,g(y)$, separate as $\\frac{dy}{g(y)} = f(x)\\,dx$ and integrate:\n$$\\int \\frac{dy}{g(y)} = \\int f(x)\\,dx + C$$\n\nCheck: Also check if $g(y) = 0$ gives constant solutions (e.g. $y = 0$ in $y\' = y^2$) that might be lost on dividing!'
  },
  {
    id: 'math-de-09',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'Formula',
    front: 'How do you solve $\\frac{dy}{dx} = f(ax + by + c)$ (reducible to variable separable)?',
    back: 'Substitute $t = ax + by + c$:\n$$\\frac{dt}{dx} = a + b\\frac{dy}{dx} = a + b\\,f(t)$$\nNow separate variables immediately:\n$$\\int \\frac{dt}{a + b\\,f(t)} = x + C$$'
  },
  {
    id: 'math-de-10',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'Formula',
    front: 'How do you recognize and solve a Homogeneous 1st-order DE $\\frac{dy}{dx} = f\\left(\\frac{y}{x}\\right)$?',
    back: 'Every term in numerator & denominator has the same total degree in $x, y$ (i.e. $F(\\lambda x, \\lambda y) = F(x, y)$).\n\nSubstitute $y = vx \\implies \\frac{dy}{dx} = v + x\\frac{dv}{dx}$:\n$$x\\frac{dv}{dx} = f(v) - v \\implies \\int \\frac{dv}{f(v) - v} = \\ln|x| + C$$\n\n(If $x/y$ is cleaner, put $x = vy \\implies \\frac{dx}{dy} = v + y\\frac{dv}{dy}$!)'
  },
  {
    id: 'math-de-11',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'Concept',
    front: 'How do you solve the non-homogeneous linear fractional DE $\\frac{dy}{dx} = \\frac{a_1x + b_1y + c_1}{a_2x + b_2y + c_2}$ in both cases?',
    back: '• Case 1 ($\\frac{a_1}{a_2} \\ne \\frac{b_1}{b_2}$): Shift origin $x = X + h,\\; y = Y + k$ where $(h, k)$ solves $a_1h+b_1k+c_1=0$ & $a_2h+b_2k+c_2=0 \\implies$ becomes homogeneous in $X, Y$!\n• Case 2 ($\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = m$): Substitute $t = a_2x + b_2y \\implies$ reduces to variable separable!'
  },
  {
    id: 'math-de-12',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'Formula',
    front: 'Memorize Exact Differentials Table (Part 1 — product & quotients): $d(xy)$, $d(y/x)$, $d(x/y)$.',
    back: '• $x\\,dy + y\\,dx = d(xy)$\n• $\\frac{x\\,dy - y\\,dx}{x^2} = d\\left(\\frac{y}{x}\\right)$\n• $\\frac{y\\,dx - x\\,dy}{y^2} = d\\left(\\frac{x}{y}\\right)$\n\nWhenever you spot $x\\,dy - y\\,dx$, try dividing by $x^2$, $y^2$, $xy$, or $x^2 + y^2$!'
  },
  {
    id: 'math-de-13',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'Formula',
    front: 'Memorize Exact Differentials Table (Part 2 — logs & inverse trig): $d(\\ln(xy))$, $d(\\ln(y/x))$, $d(\\tan^{-1}(y/x))$.',
    back: '• $\\frac{x\\,dy + y\\,dx}{xy} = d\\big(\\ln|xy|\\big)$\n• $\\frac{x\\,dy - y\\,dx}{xy} = d\\left(\\ln\\left|\\frac{y}{x}\\right|\\right)$\n• $\\frac{x\\,dy - y\\,dx}{x^2 + y^2} = d\\left(\\tan^{-1}\\frac{y}{x}\\right)$\n• $\\frac{x\\,dy - y\\,dx}{x^2 - y^2} = \\frac{1}{2}\\,d\\left(\\ln\\left|\\frac{x + y}{x - y}\\right|\\right)$'
  },
  {
    id: 'math-de-14',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'Formula',
    front: 'Memorize Exact Differentials Table (Part 3 — squares, exponentials & reciprocals).',
    back: '• $x\\,dx + y\\,dy = \\frac{1}{2}\\,d(x^2 + y^2)$\n• $\\frac{x\\,dx + y\\,dy}{x^2 + y^2} = \\frac{1}{2}\\,d\\big(\\ln(x^2 + y^2)\\big)$\n• $e^x(dy + y\\,dx) = d(e^x y)$, $\\quad \\frac{dy - y\\,dx}{e^x} = d\\left(\\frac{y}{e^x}\\right)$\n• $-\\frac{x\\,dy + y\\,dx}{x^2 y^2} = d\\left(\\frac{1}{xy}\\right)$'
  },
  {
    id: 'math-de-15',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'Shortcut',
    front: 'State the exactness test and direct solution formula for $M(x,y)\\,dx + N(x,y)\\,dy = 0$.',
    back: 'Exact iff $\\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x}$.\n\nDirect solution:\n$$\\int_{y\\text{ const}} M(x,y)\\,dx + \\int (\\text{terms of } N \\text{ free of } x)\\,dy = C$$\n\nSaves huge time on messy JEE Main equations!'
  },
  {
    id: 'math-de-16',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'Formula',
    front: 'State the standard Linear 1st-order DE in $y$, its Integrating Factor (IF), and its general solution.',
    back: 'Standard form: $\\frac{dy}{dx} + P(x)\\,y = Q(x)$\n\n• Integrating Factor: $\\text{IF} = e^{\\int P(x)\\,dx}$\n• General solution: $y\\cdot(\\text{IF}) = \\int Q(x)\\cdot(\\text{IF})\\,dx + C$\n\n(No $+C$ is needed while computing $\\int P(x)\\,dx$ for the IF!)'
  },
  {
    id: 'math-de-17',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'JEE Trap',
    front: 'What are the two most frequent mistakes students make when solving Linear DEs?',
    back: '1. Forgetting to normalize the coefficient of $\\frac{dy}{dx}$ to $+1$ FIRST! (In $(1+x^2)y\' + 2xy = 4$, $P(x) = \\frac{2x}{1+x^2}$, NOT $2x$!)\n2. Dropping a minus sign inside $e^{\\int P\\,dx}$: e.g. $e^{-2\\ln x} = e^{\\ln(x^{-2})} = \\frac{1}{x^2}$ (NOT $-x^2$!).\nAlso remember $e^{\\ln(f(x))} = f(x)$!'
  },
  {
    id: 'math-de-18',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'Shortcut',
    front: 'When should you switch to a Linear DE in $x$: $\\frac{dx}{dy} + P(y)\\,x = Q(y)$?',
    back: 'Whenever $x$ appears ONLY linearly (degree $1$) while $y$ appears inside nonlinear terms like $y^2$, $e^y$, $\\ln y$, $\\tan^{-1}y$, or $\\sin y$!\n\n• $\\text{IF} = e^{\\int P(y)\\,dy}$\n• Solution: $x\\cdot(\\text{IF}) = \\int Q(y)\\cdot(\\text{IF})\\,dy + C$.\nExample: $(1+y^2)\\frac{dx}{dy} + x = e^{\\tan^{-1}y}$ is linear in $x$!'
  },
  {
    id: 'math-de-19',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'Formula',
    front: 'How do you solve Bernoulli\'s Differential Equation $\\frac{dy}{dx} + P(x)\\,y = Q(x)\\,y^n$ ($n \\ne 0, 1$)?',
    back: '1. Divide through by $y^n$: $y^{-n}\\frac{dy}{dx} + P(x)y^{1-n} = Q(x)$.\n2. Substitute $v = y^{1-n} \\implies \\frac{dv}{dx} = (1-n)y^{-n}\\frac{dy}{dx}$.\n3. Solve the Linear DE:\n$$\\frac{dv}{dx} + (1 - n)P(x)\\,v = (1 - n)Q(x)$$'
  },
  {
    id: 'math-de-20',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'Shortcut',
    front: 'How do you recognize and solve a Generalized Reducible-to-Linear DE $f\'(y)\\frac{dy}{dx} + P(x)\\,f(y) = Q(x)$?',
    back: 'Spot a function $f(y)$ alongside its derivative $f\'(y)\\frac{dy}{dx}$, then put $t = f(y)$!\n\nIt immediately becomes the Linear DE $\\frac{dt}{dx} + P(x)\\,t = Q(x)$!\nCommon JEE choices: $t = \\sin y$, $t = \\tan y$, $t = e^y$, $t = \\ln y$, $t = \\frac{1}{y}$, $t = y^2$.'
  },
  {
    id: 'math-de-21',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'Shortcut',
    front: 'When should you use Polar Substitution $x = r\\cos\\theta,\\; y = r\\sin\\theta$ in a DE?',
    back: 'Whenever a DE mixes $x^2 + y^2$, $x\\,dx + y\\,dy$, and $x\\,dy - y\\,dx$!\n\nMagic identities:\n• $x^2 + y^2 = r^2$\n• $x\\,dx + y\\,dy = r\\,dr$\n• $x\\,dy - y\\,dx = r^2\\,d\\theta$\n\nInstantly separates variables in equations like $x\\,dx + y\\,dy = \\sqrt{x^2+y^2}(x\\,dy - y\\,dx)$!'
  },
  {
    id: 'math-de-22',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'Shortcut',
    front: 'How do you solve Clairaut\'s Equation $y = px + f(p)$ (where $p = \\frac{dy}{dx}$)?',
    back: 'Differentiate wrt $x$: $p = p + (x + f\'(p))\\frac{dp}{dx} \\implies \\frac{dp}{dx} = 0$ (or $x + f\'(p) = 0$).\n\n• General solution: Simply replace $p$ by constant $C$: $y = Cx + f(C)$ (a family of straight lines!).\n• Singular solution (envelope): eliminate $p$ between $y = px + f(p)$ and $x + f\'(p) = 0$.'
  },
  {
    id: 'math-de-23',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'Formula',
    front: 'State the 3-step method to find the Orthogonal Trajectories of a one-parameter family of curves $F(x, y, c) = 0$.',
    back: '1. Differentiate $F(x, y, c) = 0$ and eliminate the parameter $c$ to get the family\'s DE: $G\\left(x, y, \\frac{dy}{dx}\\right) = 0$.\n2. Replace $\\frac{dy}{dx}$ by $-\\frac{dx}{dy}$ (i.e. $-\\frac{1}{y\'}$).\n3. Integrate the new DE to get the orthogonal family!\n\nExample: Orthogonal trajectories of $y = cx^2$ satisfy $-\\frac{dx}{dy} = \\frac{2y}{x} \\implies x^2 + 2y^2 = k$ (ellipses!).'
  },
  {
    id: 'math-de-24',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'Shortcut',
    front: 'Name the two classic SELF-ORTHOGONAL families of curves frequently asked in JEE Main.',
    back: '1. Confocal co-axial parabolas: $y^2 = 4a(x + a)$ (where $a$ is the parameter).\n2. Confocal central conics: $\\frac{x^2}{a^2 + \\lambda} + \\frac{y^2}{b^2 + \\lambda} = 1$ ($\\lambda$ is the parameter; ellipses & hyperbolas sharing foci cut orthogonally!).'
  },
  {
    id: 'math-de-25',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'Formula',
    front: 'Write the 4 geometric DE formulas for the lengths of Tangent, Normal, Subtangent, and Subnormal at $(x, y)$ (let $m = y\'$).',
    back: '• Length of Subtangent $= \\left|\\frac{y}{m}\\right|$\n• Length of Subnormal $= |y m|$\n• Length of Tangent $= \\left|y\\sqrt{1 + \\frac{1}{m^2}}\\right|$\n• Length of Normal $= \\left|y\\sqrt{1 + m^2}\\right|$\n\nClassic curve results: constant subtangent $\\implies y = C e^{kx}$; constant subnormal $\\implies y^2 = 2kx + C$ (parabola!).'
  },
  {
    id: 'math-de-26',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'Shortcut',
    front: 'Write the x-intercept and y-intercept of the TANGENT at $(x, y)$, and identify the curve where $(x, y)$ bisects the tangent segment between the axes.',
    back: 'Tangent at $(x, y)$: $Y - y = y\'(X - x)$:\n• x-intercept: $X_T = x - \\frac{y}{y\'}$\n• y-intercept: $Y_T = y - x y\'$\n\nIf $(x, y)$ is the midpoint of the intercept segment: $X_T = 2x \\implies -\\frac{y}{y\'} = x \\implies \\frac{dy}{y} + \\frac{dx}{x} = 0 \\implies xy = C$ (rectangular hyperbola!).'
  },
  {
    id: 'math-de-27',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'Formula',
    front: 'Write the x-intercept and y-intercept of the NORMAL at $(x, y)$.',
    back: 'Normal at $(x, y)$: $Y - y = -\\frac{1}{y\'}(X - x)$:\n• x-intercept: $X_N = x + y y\'$\n• y-intercept: $Y_N = y + \\frac{x}{y\'}$\n\nExample: If normal always passes through the origin, $X_N = 0 \\implies x + y y\' = 0 \\implies x^2 + y^2 = r^2$ (circle centered at origin!).'
  },
  {
    id: 'math-de-28',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'Formula',
    front: 'State the Exponential Growth/Decay DE model and its half-life / doubling-time formulas.',
    back: '$\\frac{dN}{dt} = k N \\implies N(t) = N_0 e^{kt}$\n\n• Growth ($k > 0$): doubling time $t_2 = \\frac{\\ln 2}{k}$\n• Radioactive decay ($k = -\\lambda < 0$): half-life $t_{1/2} = \\frac{\\ln 2}{\\lambda}$\n• Equal-time ratio property: equal time intervals $\\Delta t$ multiply $N$ by the SAME constant ratio!'
  },
  {
    id: 'math-de-29',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'Formula',
    front: 'State Newton\'s Law of Cooling as a differential equation and give its integrated solution.',
    back: '$\\frac{dT}{dt} = -k(T - T_s)$ ($k > 0$, $T_s =$ constant surrounding temperature)\n\nSolution:\n$$T(t) - T_s = (T_0 - T_s)\\,e^{-kt}$$\n\nShortcut: Over equal time intervals, the excess temperature $(T - T_s)$ decreases in a GEOMETRIC PROGRESSION!'
  },
  {
    id: 'math-de-30',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'Concept',
    front: 'How do you set up the differential equation for a mixing-tank (salt/chemical inflow-outflow) problem?',
    back: 'Let $S(t)$ be the amount of solute in tank of volume $V(t) = V_0 + (r_{\\text{in}} - r_{\\text{out}})t$:\n$$\\frac{dS}{dt} = \\text{Rate in} - \\text{Rate out} = r_{\\text{in}} c_{\\text{in}} - r_{\\text{out}} \\frac{S(t)}{V(t)}$$\n\nThis is ALWAYS a 1st-order Linear DE in $S(t)$! Solve using $\\text{IF}$ and find $C$ from $S(0) = S_0$.'
  },
  {
    id: 'math-de-31',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'Shortcut',
    front: 'How do you convert an integral equation $y(x) = a + \\int_{x_0}^x f(t, y(t))\\,dt$ into an Initial Value Problem (IVP)?',
    back: '1. Differentiate both sides wrt $x$ via Newton-Leibniz: $\\frac{dy}{dx} = f(x, y)$.\n2. Substitute $x = x_0$ into the original integral equation (where $\\int_{x_0}^{x_0} = 0$) to get the exact initial condition: $y(x_0) = a$!\n3. Solve the ODE and plug $(x_0, a)$ to fix $C$.'
  },
  {
    id: 'math-de-32',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'JEE Trap',
    front: 'In solving an Initial Value Problem (IVP) with $\\ln|y| = \\ln|x| + C$, what is the sign-domain trap when removing absolute values?',
    back: 'Write $|y| = k|x| \\implies y = \\pm k x = C\' x$, where the sign of $C\'$ is UNIQUELY fixed by the initial condition $(x_0, y_0)$!\n\nTrap: Dropping $|\\cdot|$ prematurely when $x_0 < 0$ or $y_0 < 0$ can lead to $\\ln(\\text{negative})$ or the wrong sign branch! Always plug $(x_0, y_0)$ AFTER writing the general form cleanly.'
  },
  {
    id: 'math-de-33',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'Concept',
    front: 'When solving an IVP for a Linear DE $y\' + P(x)y = Q(x)$ given $y(x_0) = y_0$ and asked for $y(x_1)$, how can definite integration save time?',
    back: 'After multiplying by $\\text{IF} = \\mu(x)$, integrate BOTH sides directly from $x_0$ to $x_1$:\n$$[y(x)\\,\\mu(x)]_{x_0}^{x_1} = \\int_{x_0}^{x_1} Q(x)\\,\\mu(x)\\,dx$$\n$$y(x_1)\\mu(x_1) - y_0\\mu(x_0) = \\int_{x_0}^{x_1} Q(x)\\mu(x)\\,dx$$\nEliminates solving for $C$ completely — ideal for JEE numericals!'
  },
  {
    id: 'math-de-34',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'Shortcut',
    front: 'What substitution works instantly for DEs of the form $y\\,f(xy)\\,dx + x\\,g(xy)\\,dy = 0$?',
    back: 'Put $xy = t \\implies y = \\frac{t}{x}$ and $x\\,dy + y\\,dx = dt$!\n\nReplacing $dy = \\frac{x\\,dt - t\\,dx}{x^2}$ separates variables into $x$ and $t$ immediately!'
  },
  {
    id: 'math-de-35',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'Shortcut',
    front: 'How do you solve the 2nd-order DE $y\'\' = f(y)$ (missing independent variable $x$) in one trick?',
    back: 'Multiply both sides by $2y\'$ (or write $y\'\' = y\'\\frac{dy\'}{dy}$):\n$$2y\' y\'\' = 2f(y)y\' \\implies \\frac{d}{dx}[(y\')^2] = 2f(y)\\frac{dy}{dx}$$\nIntegrate immediately: $(y\')^2 = 2\\int f(y)\\,dy + C_1$, which is 1st-order variable separable!'
  },
  {
    id: 'math-de-36',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'Differential Equations',
    tag: 'Concept',
    front: 'For the linear DE $\\frac{dy}{dx} + a y = b$ ($a > 0$, $a, b$ constants), what is the limiting value $\\lim_{x\\to\\infty} y(x)$?',
    back: 'General solution: $y(x) = \\frac{b}{a} + C e^{-ax}$.\n\nSince $a > 0$, $e^{-ax} \\to 0$ as $x \\to \\infty$, so:\n$$\\lim_{x\\to\\infty} y(x) = \\frac{b}{a}$$ (completely INDEPENDENT of the initial condition $y(0)$!).\nShortcut: At steady state as $x\\to\\infty$, set $y\' = 0$ directly!'
  },

  // =========================================================================
  // CHAPTER 7: 3D Geometry (Lines, Shortest Distance, Image) (36 cards)
  // =========================================================================
  {
    id: 'math-3d-01',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'JEE Trap',
    front: 'State the 3D distance formula, section formula, and the distance of $P(x, y, z)$ from each coordinate AXIS vs coordinate PLANE.',
    back: '• Distance $PQ = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}$\n• Section ($m:n$): $\\left(\\frac{mx_2\\pm nx_1}{m\\pm n},\\; \\frac{my_2\\pm ny_1}{m\\pm n},\\; \\frac{mz_2\\pm nz_1}{m\\pm n}\\right)$\n\nTrap (Axes vs Planes):\n• Distance from **xy-plane** $= |z|$ (and foot $= (x, y, 0)$)\n• Distance from **x-axis** $= \\sqrt{y^2 + z^2}$ (NOT $|x|$! Foot $= (x, 0, 0)$!)'
  },
  {
    id: 'math-3d-02',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Formula',
    front: 'Write the centroid formulas for a triangle $\\triangle ABC$ and a tetrahedron $ABCD$ in 3D space.',
    back: '• Centroid of $\\triangle ABC$: $G = \\left(\\frac{x_1+x_2+x_3}{3},\\; \\frac{y_1+y_2+y_3}{3},\\; \\frac{z_1+z_2+z_3}{3}\\right)$\n• Centroid of Tetrahedron $ABCD$: $G = \\left(\\frac{\\sum_{i=1}^4 x_i}{4},\\; \\frac{\\sum_{i=1}^4 y_i}{4},\\; \\frac{\\sum_{i=1}^4 z_i}{4}\\right)$\n\n(In a tetrahedron, $G$ divides the segment from any vertex to the opposite face\'s centroid in ratio $3 : 1$!)'
  },
  {
    id: 'math-3d-03',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Formula',
    front: 'Define Direction Cosines (DCs) $(l, m, n)$ of a directed line making angles $\\alpha, \\beta, \\gamma$ with the $+x, +y, +z$ axes, and state their two key identities.',
    back: '$l = \\cos\\alpha,\\quad m = \\cos\\beta,\\quad n = \\cos\\gamma$\n\n1. $l^2 + m^2 + n^2 = \\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$\n2. $\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2$\n3. $\\cos 2\\alpha + \\cos 2\\beta + \\cos 2\\gamma = -1$'
  },
  {
    id: 'math-3d-04',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'NCERT Fact',
    front: 'How are Direction Ratios (DRs) $(a, b, c)$ related to Direction Cosines $(l, m, n)$? How many sets of DCs does an undirected line have?',
    back: 'Any triple $(a, b, c)$ proportional to $(l, m, n)$ (not all zero) is a set of DRs:\n$$l = \\pm\\frac{a}{\\sqrt{a^2+b^2+c^2}},\\quad m = \\pm\\frac{b}{\\sqrt{a^2+b^2+c^2}},\\quad n = \\pm\\frac{c}{\\sqrt{a^2+b^2+c^2}}$$\n(All 3 signs must be taken together: all $+$ or all $-$!)\n\n• An undirected line has TWO sets of DCs: $(l,m,n)$ and $(-l,-m,-n)$, and INFINITELY many DRs.'
  },
  {
    id: 'math-3d-05',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Shortcut',
    front: 'What are the DCs of a line equally inclined to all three coordinate axes, and how many such lines pass through the origin?',
    back: '$l^2 + l^2 + l^2 = 1 \\implies l = \\pm\\frac{1}{\\sqrt{3}},\\; m = \\pm\\frac{1}{\\sqrt{3}},\\; n = \\pm\\frac{1}{\\sqrt{3}}$\n\nTotal $= 4$ distinct undirected lines through the origin (corresponding to the 4 body diagonals of a cube: $(\\pm 1, \\pm 1, \\pm 1)$ modulo overall sign)! Angle with axes: $\\cos^{-1}\\left(\\frac{1}{\\sqrt{3}}\\right)$.'
  },
  {
    id: 'math-3d-06',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Formula',
    front: 'Write the formula for the length of the PROJECTION of segment $AB$ on a line with DCs $(l, m, n)$ (or DRs $(a, b, c)$).',
    back: 'With DCs $(l, m, n)$:\n$$\\text{Proj} = |(x_2 - x_1)l + (y_2 - y_1)m + (z_2 - z_1)n|$$\n\nWith DRs $(a, b, c)$:\n$$\\text{Proj} = \\frac{|(x_2 - x_1)a + (y_2 - y_1)b + (z_2 - z_1)c|}{\\sqrt{a^2 + b^2 + c^2}} = |\\overrightarrow{AB}\\cdot\\hat{b}|$$'
  },
  {
    id: 'math-3d-07',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Formula',
    front: 'Write both the Vector and Cartesian equations of a line passing through $A(x_1, y_1, z_1)$ parallel to $\\vec{b} = a\\hat{i} + b\\hat{j} + c\\hat{k}$.',
    back: '• Vector form: $\\vec{r} = \\vec{a} + \\lambda\\vec{b}$ ($\\lambda \\in \\mathbb{R}$)\n• Cartesian (symmetric) form:\n$$\\frac{x - x_1}{a} = \\frac{y - y_1}{b} = \\frac{z - z_1}{c}$$\n\nTip: Convert instantly between forms: numerators give the point $(x_1, y_1, z_1)$, denominators give the direction vector $(a, b, c)$!'
  },
  {
    id: 'math-3d-08',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'JEE Trap',
    front: 'Find the point and direction ratios of the line $\\frac{2x - 3}{4} = \\frac{1 - y}{5} = \\frac{3z + 6}{9}$. What is the #1 JEE Main trap here?',
    back: 'Trap: In symmetric form, coefficients of $x, y, z$ MUST be normalized to $+1$ FIRST!\n\nDivide each numerator & denominator by the coefficient of $x, y, z$:\n$$\\frac{x - 3/2}{2} = \\frac{y - 1}{-5} = \\frac{z + 2}{3}$$\nPoint $= (3/2, 1, -2)$, Direction Ratios $= (2, -5, 3)$ (NOT $(4, 5, 9)$!).'
  },
  {
    id: 'math-3d-09',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'JEE Trap',
    front: 'What does a ZERO denominator mean in the Cartesian equation of a 3D line, e.g. $\\frac{x - 2}{0} = \\frac{y + 1}{3} = \\frac{z - 4}{-2}$?',
    back: 'It is NOT an error! Setting the ratio $= \\lambda$ gives:\n$x = 2 + 0\\cdot\\lambda = 2$, $y = -1 + 3\\lambda$, $z = 4 - 2\\lambda$.\n\nSo the line lies in the plane $x = 2$ (perpendicular to the x-axis), passing through $(2, -1, 4)$ with direction ratios $(0, 3, -2)$!'
  },
  {
    id: 'math-3d-10',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Formula',
    front: 'Write the Vector and Cartesian equations of a line passing through two points $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$.',
    back: '• Vector form: $\\vec{r} = \\vec{a} + \\lambda(\\vec{b} - \\vec{a})$\n• Cartesian form:\n$$\\frac{x - x_1}{x_2 - x_1} = \\frac{y - y_1}{y_2 - y_1} = \\frac{z - z_1}{z_2 - z_1}$$'
  },
  {
    id: 'math-3d-11',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Formula',
    front: 'Write the formula for the acute angle $\\theta$ between two 3D lines with direction vectors $\\vec{b}_1 = (a_1, b_1, c_1)$ and $\\vec{b}_2 = (a_2, b_2, c_2)$.',
    back: '$$\\cos\\theta = \\frac{|\\vec{b}_1 \\cdot \\vec{b}_2|}{|\\vec{b}_1|\\,|\\vec{b}_2|} = \\frac{|a_1a_2 + b_1b_2 + c_1c_2|}{\\sqrt{a_1^2+b_1^2+c_1^2}\\sqrt{a_2^2+b_2^2+c_2^2}}$$\n\n(In terms of DCs: $\\cos\\theta = |l_1l_2 + m_1m_2 + n_1n_2|$! Works even for SKEW lines!)'
  },
  {
    id: 'math-3d-12',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Formula',
    front: 'State the exact conditions for two lines with DRs $(a_1,b_1,c_1)$ and $(a_2,b_2,c_2)$ to be (a) Perpendicular, (b) Parallel.',
    back: '(a) Perpendicular: $\\vec{b}_1 \\cdot \\vec{b}_2 = 0 \\iff a_1a_2 + b_1b_2 + c_1c_2 = 0$\n(b) Parallel: $\\vec{b}_1 \\times \\vec{b}_2 = \\vec{0} \\iff \\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$ (i.e. $\\vec{b}_1 = k\\vec{b}_2$).'
  },
  {
    id: 'math-3d-13',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Concept',
    front: 'What is the "$\\lambda$-parameter (general point) method" on a 3D line, and why does it solve most JEE 3D problems?',
    back: 'Set $\\frac{x - x_1}{a} = \\frac{y - y_1}{b} = \\frac{z - z_1}{c} = \\lambda$ to represent ANY point on the line with ONE variable:\n$$Q(\\lambda) = (x_1 + a\\lambda,\\; y_1 + b\\lambda,\\; z_1 + c\\lambda)$$\n\nThis single parametrization directly solves foot of perpendicular, image, line-line intersection, shortest-distance endpoints, and triangle-area problems!'
  },
  {
    id: 'math-3d-14',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Concept',
    front: 'How do you test whether two non-parallel lines $L_1$ and $L_2$ intersect, and find their point of intersection?',
    back: '1. Write general points $P(\\lambda) \\in L_1$ and $Q(\\mu) \\in L_2$ (use DIFFERENT parameters $\\lambda, \\mu$!).\n2. Equate the $x$- and $y$-coordinates to solve the 2 linear equations for $(\\lambda, \\mu)$.\n3. Plug $(\\lambda, \\mu)$ into the $z$-equation: if $z_1(\\lambda) = z_2(\\mu)$, they INTERSECT at $P(\\lambda)$; otherwise they are SKEW!'
  },
  {
    id: 'math-3d-15',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Shortcut',
    front: 'How do you find the FOOT OF PERPENDICULAR $Q$ from a point $P(\\vec{p})$ to a line $\\vec{r} = \\vec{a} + \\lambda\\vec{b}$?',
    back: 'Take general point $Q(\\lambda) = \\vec{a} + \\lambda\\vec{b}$ on the line and impose $\\overrightarrow{PQ} \\perp \\vec{b}$:\n$(\\vec{a} + \\lambda\\vec{b} - \\vec{p})\\cdot\\vec{b} = 0$\n\nInstant formula for $\\lambda$:\n$$\\lambda = \\frac{(\\vec{p} - \\vec{a})\\cdot\\vec{b}}{|\\vec{b}|^2} \\implies \\vec{q} = \\vec{a} + \\frac{(\\vec{p} - \\vec{a})\\cdot\\vec{b}}{|\\vec{b}|^2}\\vec{b}$$'
  },
  {
    id: 'math-3d-16',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Formula',
    front: 'Write both fast formulas for the PERPENDICULAR DISTANCE $d$ of a point $P(\\vec{p})$ from a line $\\vec{r} = \\vec{a} + \\lambda\\vec{b}$.',
    back: '1. Cross-product formula:\n$$d = \\frac{|(\\vec{p} - \\vec{a}) \\times \\vec{b}|}{|\\vec{b}|}$$\n2. Pythagoras (projection) formula (often faster numerically!):\n$$d = \\sqrt{|\\vec{p} - \\vec{a}|^2 - \\left(\\frac{(\\vec{p} - \\vec{a})\\cdot\\vec{b}}{|\\vec{b}|}\\right)^2}$$\n(Or simply compute $|PQ|$ after finding the foot $Q$!)'
  },
  {
    id: 'math-3d-17',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Formula',
    front: 'How do you find the IMAGE (reflection) $P\'$ of a point $P$ in a 3D line $L$?',
    back: '1. Find the foot of perpendicular $Q$ from $P$ to $L$ (via $\\overrightarrow{PQ}\\cdot\\vec{b} = 0$).\n2. Since $Q$ is the MIDPOINT of $PP\'$:\n$$P\' = 2Q - P \\quad (x\' = 2x_Q - x_P,\\; y\' = 2y_Q - y_P,\\; z\' = 2z_Q - z_P)$$\n\nDouble-check: $\\overrightarrow{PP\'}\\cdot\\vec{b} = 0$ and $|PQ| = |QP\'|$!'
  },
  {
    id: 'math-3d-18',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Concept',
    front: 'How do you find the distance of a point $P(\\vec{p})$ from a line $L$ measured ALONG (parallel to) a given direction $\\vec{u}$?',
    back: '1. Write the line through $P$ parallel to $\\vec{u}$: $\\vec{r} = \\vec{p} + t\\vec{u}$.\n2. Find its intersection point $R$ with line $L$ (gives parameter $t$).\n3. Required distance $= |PR| = |t|\\,|\\vec{u}|$!\n\n(Note: Always check if the line through $P$ along $\\vec{u}$ actually intersects $L$!)'
  },
  {
    id: 'math-3d-19',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Diagram',
    front: 'State the Vector formula for the SHORTEST DISTANCE between two SKEW lines $\\vec{r} = \\vec{a}_1 + \\lambda\\vec{b}_1$ and $\\vec{r} = \\vec{a}_2 + \\mu\\vec{b}_2$.',
    back: '$$d = \\frac{|(\\vec{a}_2 - \\vec{a}_1) \\cdot (\\vec{b}_1 \\times \\vec{b}_2)|}{|\\vec{b}_1 \\times \\vec{b}_2|} = \\frac{\\left|[\\vec{a}_2 - \\vec{a}_1 \\quad \\vec{b}_1 \\quad \\vec{b}_2]\\right|}{|\\vec{b}_1 \\times \\vec{b}_2|}$$\n\nGeometry: It is simply the projection of the connecting vector $\\vec{a}_2 - \\vec{a}_1$ onto the unit common normal $\\frac{\\vec{b}_1 \\times \\vec{b}_2}{|\\vec{b}_1 \\times \\vec{b}_2|}$!',
    diagram: 'math-skew-lines'
  },
  {
    id: 'math-3d-20',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Formula',
    front: 'Write the Cartesian determinant form for the Shortest Distance between skew lines $\\frac{x-x_1}{a_1}=\\frac{y-y_1}{b_1}=\\frac{z-z_1}{c_1}$ and $\\frac{x-x_2}{a_2}=\\frac{y-y_2}{b_2}=\\frac{z-z_2}{c_2}$.',
    back: '$$d = \\frac{\\left|\\det\\begin{pmatrix} x_2-x_1 & y_2-y_1 & z_2-z_1 \\\\ a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\end{pmatrix}\\right|}{\\sqrt{(b_1c_2-b_2c_1)^2 + (c_1a_2-c_2a_1)^2 + (a_1b_2-a_2b_1)^2}}$$\n\n(Denominator is just $|\\vec{b}_1 \\times \\vec{b}_2|$, i.e. root of sum of squares of the $2\\times 2$ minors of rows 2 & 3!)',
    frontDiagram: 'math-skew-lines'
  },
  {
    id: 'math-3d-21',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'JEE Trap',
    front: 'What is the shortest distance between two PARALLEL lines $\\vec{r} = \\vec{a}_1 + \\lambda\\vec{b}$ and $\\vec{r} = \\vec{a}_2 + \\mu\\vec{b}$? Why does the skew formula fail?',
    back: '$$d = \\frac{|(\\vec{a}_2 - \\vec{a}_1) \\times \\vec{b}|}{|\\vec{b}|}$$\n\nTrap: For parallel lines, $\\vec{b}_1 \\times \\vec{b}_2 = \\vec{0}$, so the skew-line formula becomes $\\frac{0}{0}$! Always check if $\\vec{b}_1 \\parallel \\vec{b}_2$ BEFORE applying the skew formula!'
  },
  {
    id: 'math-3d-22',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Formula',
    front: 'State the exact determinant condition for two non-parallel lines $L_1(\\vec{a}_1, \\vec{b}_1)$ and $L_2(\\vec{a}_2, \\vec{b}_2)$ to be COPLANAR (i.e. intersecting).',
    back: 'Shortest distance $= 0 \\iff$ Scalar Triple Product $= 0$:\n$$[\\vec{a}_2 - \\vec{a}_1 \\quad \\vec{b}_1 \\quad \\vec{b}_2] = \\det\\begin{pmatrix} x_2-x_1 & y_2-y_1 & z_2-z_1 \\\\ a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\end{pmatrix} = 0$$'
  },
  {
    id: 'math-3d-23',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'JEE Trap',
    front: 'True or False: "Two lines in 3D are coplanar if and only if they intersect."',
    back: 'FALSE!\nTwo lines in 3D are COPLANAR iff they are EITHER **intersecting** OR **parallel**!\n\nTwo lines are SKEW iff they are NEITHER parallel NOR intersecting (equivalently, non-coplanar, i.e. $[\\vec{a}_2-\\vec{a}_1\\;\\;\\vec{b}_1\\;\\;\\vec{b}_2] \\ne 0$).'
  },
  {
    id: 'math-3d-24',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Shortcut',
    front: 'How do you find the exact ENDPOINTS $P \\in L_1$ and $Q \\in L_2$ (and equation) of the Line of Shortest Distance between two skew lines?',
    back: '1. Take general points $P(\\lambda) \\in L_1$ and $Q(\\mu) \\in L_2$.\n2. Since $PQ$ is perpendicular to BOTH $L_1$ and $L_2$, solve the 2 linear equations in $(\\lambda, \\mu)$:\n$$\\overrightarrow{PQ} \\cdot \\vec{b}_1 = 0 \\quad \\text{and} \\quad \\overrightarrow{PQ} \\cdot \\vec{b}_2 = 0$$\n3. Plug $(\\lambda, \\mu)$ back to get endpoints $P, Q$; distance $= |PQ|$; line of SD passes through $P$ and $Q$ (direction $\\vec{b}_1 \\times \\vec{b}_2$)!'
  },
  {
    id: 'math-3d-25',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Shortcut',
    front: 'What is the acute angle $\\theta$ between any two body diagonals of a cube?',
    back: 'Take unit cube edges along axes; diagonals have DRs $(1, 1, 1)$ and $(-1, 1, 1)$:\n$$\\cos\\theta = \\frac{|(1)(-1) + (1)(1) + (1)(1)|}{\\sqrt{3}\\cdot\\sqrt{3}} = \\frac{1}{3} \\implies \\theta = \\cos^{-1}\\left(\\frac{1}{3}\\right)$$\n\n(Also angle between a body diagonal and a face diagonal $= \\cos^{-1}\\sqrt{\\frac{2}{3}}$!)'
  },
  {
    id: 'math-3d-26',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Shortcut',
    front: 'If a line makes angles $\\alpha, \\beta, \\gamma, \\delta$ with the 4 body diagonals of a cube, state the exact values of $\\sum \\cos^2$ and $\\sum \\sin^2$.',
    back: '$$\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma + \\cos^2\\delta = \\frac{4}{3}$$\n$$\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma + \\sin^2\\delta = \\frac{8}{3}$$\n\n(Classic direct JEE Main identity! Proof: sum $\\frac{(l\\pm m\\pm n)^2}{3} = \\frac{4(l^2+m^2+n^2)}{3} = \\frac{4}{3}$.)'
  },
  {
    id: 'math-3d-27',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Concept',
    front: 'How do you find the line passing through a given point $P$ that intersects BOTH skew lines $L_1$ and $L_2$?',
    back: '1. Take general points $A(\\lambda) \\in L_1$ and $B(\\mu) \\in L_2$.\n2. For $P, A, B$ to be collinear, make $\\overrightarrow{PA} \\parallel \\overrightarrow{PB}$:\n$$\\frac{x_A(\\lambda) - x_P}{x_B(\\mu) - x_P} = \\frac{y_A(\\lambda) - y_P}{y_B(\\mu) - y_P} = \\frac{z_A(\\lambda) - z_P}{z_B(\\mu) - z_P} = k$$\n(Equivalently, $\\overrightarrow{PA} \\times \\overrightarrow{PB} = \\vec{0}$!) Solve for $\\lambda, \\mu$ to get line $PA$!'
  },
  {
    id: 'math-3d-28',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Shortcut',
    front: 'What is the equation of the line passing through point $P(\\vec{p})$ and perpendicular to BOTH lines $\\vec{r} = \\vec{a}_1 + \\lambda\\vec{b}_1$ and $\\vec{r} = \\vec{a}_2 + \\mu\\vec{b}_2$?',
    back: 'Its direction vector MUST be $\\vec{b} = \\vec{b}_1 \\times \\vec{b}_2$:\n$$\\vec{r} = \\vec{p} + t(\\vec{b}_1 \\times \\vec{b}_2)$$\n\n(Compute $\\vec{b}_1 \\times \\vec{b}_2$ via $3\\times 3$ determinant; simplify any common factor to keep DRs clean!)'
  },
  {
    id: 'math-3d-29',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'JEE Trap',
    front: 'Write the equations of the ANGLE BISECTORS of two intersecting lines $\\vec{r} = \\vec{a} + \\lambda\\vec{b}_1$ and $\\vec{r} = \\vec{a} + \\mu\\vec{b}_2$. What is the #1 trap?',
    back: '$$\\vec{r} = \\vec{a} + t\\left(\\hat{b}_1 \\pm \\hat{b}_2\\right) = \\vec{a} + t\\left(\\frac{\\vec{b}_1}{|\\vec{b}_1|} \\pm \\frac{\\vec{b}_2}{|\\vec{b}_2|}\\right)$$\n\nTrap: NEVER write $\\vec{b}_1 \\pm \\vec{b}_2$ without normalizing to UNIT vectors $\\hat{b}_1, \\hat{b}_2$ first! (Unless $|\\vec{b}_1| = |\\vec{b}_2|$, $\\vec{b}_1 + \\vec{b}_2$ does NOT bisect the angle!)\nAlso: if $\\hat{b}_1\\cdot\\hat{b}_2 > 0$, then $\\hat{b}_1 + \\hat{b}_2$ bisects the ACUTE angle!'
  },
  {
    id: 'math-3d-30',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Concept',
    front: 'How do you find the REFLECTION (image) of a line $L_1$ in another line $L$?',
    back: '• Case 1 ($L_1$ intersects $L$ at point $A$): $A$ stays fixed ($A\' = A$). Pick any other point $P \\in L_1$, find its image $P\' = 2Q - P$ in $L$, then the reflected line is the line joining $A$ and $P\'$!\n• Case 2 ($L_1 \\parallel L$): Pick one point $P \\in L_1$, find its image $P\'$ in $L$; reflected line passes through $P\'$ with the SAME direction vector $\\vec{b}$!'
  },
  {
    id: 'math-3d-31',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Formula',
    front: 'How do you find the area of $\\triangle PQR$ in 3D when $P$ is a point and $Q, R$ lie on a line $L$?',
    back: 'Two clean options:\n1. Vector cross product: $\\text{Area}(\\triangle PQR) = \\frac{1}{2}|\\overrightarrow{PQ} \\times \\overrightarrow{PR}|$\n2. Base $\\times$ Height: $\\text{Area}(\\triangle PQR) = \\frac{1}{2}|QR|\\cdot d(P, L)$, where $d(P, L)$ is the perpendicular distance from $P$ to line $L$!'
  },
  {
    id: 'math-3d-32',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Concept',
    front: 'State the two fastest tests for COLLINEARITY of three points $A(x_1,y_1,z_1)$, $B(x_2,y_2,z_2)$, $C(x_3,y_3,z_3)$ in 3D.',
    back: '1. Proportional DRs:\n$$\\frac{x_2 - x_1}{x_3 - x_1} = \\frac{y_2 - y_1}{y_3 - y_1} = \\frac{z_2 - z_1}{z_3 - z_1}$$\n2. Zero cross product: $\\overrightarrow{AB} \\times \\overrightarrow{AC} = \\vec{0}$ (equivalently, $\\text{Area}(\\triangle ABC) = 0$).'
  },
  {
    id: 'math-3d-33',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Shortcut',
    front: 'How do you immediately write the TWO points on a line $L$ at a given distance $r$ from a point $A(x_1, y_1, z_1)$ lying on $L$?',
    back: 'Convert DRs $(a, b, c)$ of $L$ into UNIT Direction Cosines $(l, m, n) = \\frac{(a, b, c)}{\\sqrt{a^2+b^2+c^2}}$:\n$$P = (x_1 \\pm l r,\\; y_1 \\pm m r,\\; z_1 \\pm n r)$$\n\n(Exact 3D analogue of 2D parametric form $(x_1 \\pm r\\cos\\theta, y_1 \\pm r\\sin\\theta)$!)'
  },
  {
    id: 'math-3d-34',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Shortcut',
    front: 'In what ratios do the $yz$-, $zx$-, and $xy$-coordinate planes divide the line segment joining $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$?',
    back: '• $yz$-plane ($x = 0$) divides $AB$ in ratio $-x_1 : x_2$\n• $zx$-plane ($y = 0$) divides $AB$ in ratio $-y_1 : y_2$\n• $xy$-plane ($z = 0$) divides $AB$ in ratio $-z_1 : z_2$\n\n(Positive ratio $\\implies$ internal division; negative ratio $\\implies$ external division!)'
  },
  {
    id: 'math-3d-35',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Shortcut',
    front: 'How do you find the DRs $(l, m, n)$ of a line satisfying two linear relations $a_1 l + b_1 m + c_1 n = 0$ and $a_2 l + b_2 m + c_2 n = 0$ (or one linear + one quadratic relation)?',
    back: '• Two linear equations: $(l, m, n) \\propto (a_1, b_1, c_1) \\times (a_2, b_2, c_2)$ (cross-multiplication!).\n• One linear ($l+m+n=0$) + one quadratic ($l^2+m^2-n^2=0$): eliminate one variable ($n = -(l+m)$), solve the homogeneous quadratic in $l/m$ to get TWO sets of DRs (two lines), then find angle between them!'
  },
  {
    id: 'math-3d-36',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: '3D Geometry (Lines, Shortest Distance, Image)',
    tag: 'Concept',
    front: 'How do you find a point $Q$ on a line $L: \\vec{r} = \\vec{a} + \\lambda\\vec{b}$ such that $PQ$ makes a given angle $\\theta$ with $L$ (or $\\angle APQ = 90^{\\circ}$)?',
    back: '1. Write $Q(\\lambda) = \\vec{a} + \\lambda\\vec{b}$ and $\\overrightarrow{PQ} = \\vec{a} + \\lambda\\vec{b} - \\vec{p}$.\n2. Apply dot-product condition:\n• If $PQ$ makes angle $\\theta$ with $L$: $\\frac{|\\overrightarrow{PQ}\\cdot\\vec{b}|}{|\\overrightarrow{PQ}|\\,|\\vec{b}|} = \\cos\\theta$ (square to get a quadratic in $\\lambda$ — usually 2 symmetric points on $L$!).\n• If $\\angle APQ = 90^{\\circ}$: simply $\\overrightarrow{PA}\\cdot\\overrightarrow{PQ} = 0$ (linear in $\\lambda$!).'
  }
];
