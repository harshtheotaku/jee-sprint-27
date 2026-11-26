export const MATHS_NOTES = [
  {
    id: 'math-vectors-3d',
    syllabusId: 'math-3d',
    subject: 'maths',
    title: 'Vectors & 3D Geometry (Highest Maths ROI)',
    weight: 1,
    avgQs: '3-4 Qs/shift (combined)',
    summary: 'Single highest-scoring Maths block in JEE Main. Master shortest distance, foot of perpendicular, and vector triple product.',
    items: [
      {
        label: 'Lagrange\'s Identity & Vector Triple Product',
        formula: '$|\\vec{a}\\times\\vec{b}|^2 + (\\vec{a}\\cdot\\vec{b})^2 = |\\vec{a}|^2|\\vec{b}|^2, \\quad \\vec{a}\\times(\\vec{b}\\times\\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}$',
        note: 'Projection of $\\vec{a}$ on $\\vec{b}$: scalar $= \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$, vector $= \\left(\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\right)\\vec{b}$.'
      },
      {
        label: 'Area & Volume via Vectors',
        formula: 'Triangle area $= \\frac{1}{2}|\\vec{a}\\times\\vec{b}|$, \\quad Parallelepiped vol $= |[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|$, \\quad Tetrahedron $= \\frac{1}{6}|[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|$',
        note: 'Three vectors are coplanar iff $[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = 0$.'
      },
      {
        label: 'Shortest Distance Between Skew Lines',
        formula: '$d = \\frac{|(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{b}_1\\times\\vec{b}_2)|}{|\\vec{b}_1\\times\\vec{b}_2|}$',
        note: 'For PARALLEL lines ($\\vec{b}_1 \\parallel \\vec{b}_2 = \\vec{b}$): $d = \\frac{|(\\vec{a}_2 - \\vec{a}_1)\\times\\vec{b}|}{|\\vec{b}|}$. Lines intersect iff $d = 0$.'
      },
      {
        label: 'Foot of Perpendicular & Image of Point $P$ in a Line',
        formula: 'General point on line $Q(\\lambda) = \\vec{a} + \\lambda\\vec{b}$; solve $\\overrightarrow{PQ}\\cdot\\vec{b} = 0$ for $\\lambda$',
        note: 'Once foot $Q$ is found, image $P\' = 2Q - P$ (midpoint formula). Clean, zero-memorization, 100% foolproof!'
      },
      {
        label: 'Direction Cosines & Angle Between Lines',
        formula: '$l^2 + m^2 + n^2 = 1, \\quad \\cos\\theta = \\frac{|a_1a_2 + b_1b_2 + c_1c_2|}{\\sqrt{a_1^2+b_1^2+c_1^2}\\sqrt{a_2^2+b_2^2+c_2^2}}$',
        note: 'For lines in symmetric form $\\frac{x-x_1}{a} = \\frac{y-y_1}{b} = \\frac{z-z_1}{c}$, ALWAYS ensure coefficients of $x, y, z$ are $+1$ before reading $(a, b, c)$!'
      }
    ],
    traps: [
      'Before reading direction ratios from $\\frac{2x-1}{3} = \\frac{1-y}{2} = \\frac{z}{4}$, rewrite as $\\frac{x-1/2}{3/2} = \\frac{y-1}{-2} = \\frac{z}{4}$ so DRs are $(3/2, -2, 4)$!',
      'Check if two lines are PARALLEL before using the skew-line formula (otherwise $\\vec{b}_1\\times\\vec{b}_2 = \\vec{0}$ gives $0/0$!).'
    ]
  },
  {
    id: 'math-matrices',
    syllabusId: 'math-matrices',
    subject: 'maths',
    title: 'Matrices & Determinants',
    weight: 1,
    avgQs: '2 Qs/shift',
    summary: 'Adjoint identities, Cayley-Hamilton theorem, and Cramer\'s rule appear in nearly every shift.',
    items: [
      {
        label: 'Adjoint Power Identities (Order $n\\times n$)',
        formula: '$|\\text{adj } A| = |A|^{n-1}, \\quad |\\text{adj}(\\text{adj } A)| = |A|^{(n-1)^2}, \\quad \\text{adj}(\\text{adj } A) = |A|^{n-2} A$',
        note: 'Also: $|kA| = k^n|A|$, $\\text{adj}(kA) = k^{n-1}\\text{adj } A$, $(AB)^{-1} = B^{-1}A^{-1}$, $\\text{adj}(AB) = (\\text{adj } B)(\\text{adj } A)$.'
      },
      {
        label: 'Cayley-Hamilton Theorem',
        formula: 'Every square matrix $A$ satisfies its characteristic equation $|A - \\lambda I| = 0$',
        note: 'For $2\\times 2$: $A^2 - \\text{Tr}(A)A + |A|I = O$. Massive shortcut for finding $A^{10}$, $A^{-1}$, or matrix polynomials!'
      },
      {
        label: 'System of Linear Equations ($AX = B$)',
        formula: '$\\Delta \\ne 0$: Unique solution | $\\Delta = 0$ & all $\\Delta_i = 0$: Infinite (or inconsistent — verify!) | $\\Delta = 0$ & some $\\Delta_i \\ne 0$: No solution',
        note: 'Homogeneous $AX = O$: always consistent; non-trivial (infinite) solutions exist iff $|A| = 0$.'
      },
      {
        label: 'Special Matrices Quick Reference',
        formula: 'Skew-symmetric odd order: $|A| = 0$ | Orthogonal ($A^T A = I$): $|A| = \\pm 1$ | Idempotent ($A^2 = A$): $|A| \\in \\{0, 1\\}$',
        note: 'Involutory: $A^2 = I$. Nilpotent: $A^k = O \\implies |A| = 0, \\text{Tr}(A) = 0$.'
      }
    ],
    traps: [
      'When using $|kA| = k^n|A|$, double-check the order $n$ of the matrix (usually $3\\times 3$, so factor $k^3$, NOT $k$!).',
      'For $\\Delta = \\Delta_1 = \\Delta_2 = \\Delta_3 = 0$ in 3 variables, check if two planes are parallel (e.g. $x+y+z=1$ and $x+y+z=2$) — that gives NO solution, not infinite!'
    ]
  },
  {
    id: 'math-calculus-diff',
    syllabusId: 'math-lcd',
    subject: 'maths',
    title: 'Calculus: Limits, Continuity, Diff & AOD',
    weight: 1,
    avgQs: '3 Qs/shift (combined)',
    summary: 'Taylor expansions, $1^\\infty$ limits, Newton-Leibniz differentiation, and monotonicity.',
    items: [
      {
        label: 'Must-Know Taylor Series ($x \\to 0$)',
        formula: '$\\sin x = x - \\frac{x^3}{6}, \\; \\cos x = 1 - \\frac{x^2}{2} + \\frac{x^4}{24}, \\; \\tan x = x + \\frac{x^3}{3}, \\; e^x = 1 + x + \\frac{x^2}{2}, \\; \\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3}$',
        note: 'Series expansions beat L\'Hopital\'s rule on messy $0/0$ limits by 3x speed and fewer algebra errors!'
      },
      {
        label: 'Standard $1^\\infty$ Indeterminate Form',
        formula: '$\\lim_{x\\to a} [f(x)]^{g(x)} = e^{\\lim_{x\\to a} g(x)[f(x) - 1]} \\quad (\\text{when } f(x)\\to 1,\\; g(x)\\to\\infty)$',
        note: 'Also remember $\\lim_{x\\to 0}\\frac{a^x - 1}{x} = \\ln a$.'
      },
      {
        label: 'Newton-Leibniz Rule (Differentiation Under Integral)',
        formula: '$\\frac{d}{dx}\\int_{g(x)}^{h(x)} f(t)\\,dt = f(h(x))\\cdot h\'(x) - f(g(x))\\cdot g\'(x)$',
        note: 'Heavily tested inside $0/0$ L\'Hopital limits and functional equations!'
      },
      {
        label: 'Differentiability & Critical Points',
        formula: 'Continuous $\\not\\Rightarrow$ Differentiable (sharp corners like $|x-a|$); Differentiable $\\implies$ Continuous',
        note: 'If $g(x)$ is continuous at $a$ and $f(x) = (x-a)|x-a|$: $f$ IS differentiable at $a$ ($f\'(a)=0$) because factor $(x-a)$ kills the corner!'
      },
      {
        label: 'Mean Value Theorems & Monotonicity',
        formula: 'LMVT: $f\'(c) = \\frac{f(b)-f(a)}{b-a}$ | Rolle\'s: $f(a)=f(b) \\implies f\'(c)=0$',
        note: 'Watch global extrema on closed $[a, b]$: ALWAYS compare critical points AND endpoints $f(a), f(b)$!'
      }
    ],
    traps: [
      'Before applying L\'Hopital\'s rule, ALWAYS verify the expression is genuinely $0/0$ or $\\infty/\\infty$ — applying it otherwise gives completely wrong answers!',
      'For $f(x) = |g(x)|$, check points where $g(x) = 0$: $f$ is non-differentiable at simple roots of $g$, but DIFFERENTIABLE at repeated roots where $g\'(a) = 0$.'
    ]
  },
  {
    id: 'math-calculus-int',
    syllabusId: 'math-def',
    subject: 'maths',
    title: 'Calculus: Definite Integration, Area & Diff Eq',
    weight: 1,
    avgQs: '4 Qs/shift (combined)',
    summary: 'King\'s property, Limit of a Sum, Walli\'s formula, and Linear Differential Equations.',
    items: [
      {
        label: 'King\'s & Queen\'s Properties',
        formula: '$\\int_a^b f(x)\\,dx = \\int_a^b f(a+b-x)\\,dx, \\quad \\int_0^{2a} f(x)\\,dx = \\int_0^a [f(x) + f(2a-x)]\\,dx$',
        note: 'Corollary: $\\int_a^b \\frac{f(x)}{f(x) + f(a+b-x)}\\,dx = \\frac{b - a}{2}$.'
      },
      {
        label: 'Limit of a Sum (Riemann Sum)',
        formula: '$\\lim_{n\\to\\infty}\\frac{1}{n}\\sum_{r=a}^{bn} f\\left(\\frac{r}{n}\\right) = \\int_0^b f(x)\\,dx$',
        note: 'Replace $\\frac{r}{n} \\to x$, $\\frac{1}{n} \\to dx$, lower limit $= \\lim\\frac{r_{\\min}}{n}$, upper limit $= \\lim\\frac{r_{\\max}}{n}$.'
      },
      {
        label: 'Walli\'s Formula (Instant Reduction)',
        formula: '$\\int_0^{\\pi/2} \\sin^m x\\cos^n x\\,dx = \\frac{[(m-1)(m-3)\\cdots][(n-1)(n-3)\\cdots]}{(m+n)(m+n-2)\\cdots} \\cdot K$',
        note: '$K = \\frac{\\pi}{2}$ ONLY if BOTH $m, n$ are even; otherwise $K = 1$.'
      },
      {
        label: 'Linear Differential Equation & Bernoulli',
        formula: '$\\frac{dy}{dx} + P(x)y = Q(x) \\implies \\text{IF} = e^{\\int P\\,dx}, \\quad y\\cdot\\text{IF} = \\int Q\\cdot\\text{IF}\\,dx + C$',
        note: 'Exact differentials to spot instantly: $d(xy) = xdy+ydx$, $d(y/x) = \\frac{xdy-ydx}{x^2}$, $d(\\tan^{-1}(y/x)) = \\frac{xdy-ydx}{x^2+y^2}$.'
      },
      {
        label: 'Standard Area Shortcuts',
        formula: 'Between $y^2 = 4ax$ & $x^2 = 4by$: $A = \\frac{16ab}{3}$ | Between $y^2 = 4ax$ & $y = mx$: $A = \\frac{8a^2}{3m^3}$',
        note: 'Always sketch rough curves to catch intersection points and sign flips (split integral where curves cross!).'
      }
    ],
    traps: [
      'In $\\int e^x[f(x) + f\'(x)]\\,dx = e^x f(x) + C$, watch for hidden substitution $x = kt$ or $e^{kx}[k f(x) + f\'(x)]$.',
      'Order of a differential equation is always defined; DEGREE is defined ONLY if the equation can be written as a polynomial in derivatives (e.g., $\\sin(y\')$ has undefined degree!).'
    ]
  },
  {
    id: 'math-algebra-core',
    syllabusId: 'math-binomial',
    subject: 'maths',
    title: 'Algebra: Binomial, Seq & Series, Prob & Stats',
    weight: 1,
    avgQs: '5-6 Qs/shift (combined)',
    summary: 'Formulaic, high-accuracy chapters — Statistics alone is almost a guaranteed free +4 marks!',
    items: [
      {
        label: 'Statistics (Mean, Variance & Combined Data)',
        formula: '$\\sigma^2 = \\frac{\\sum x_i^2}{n} - \\bar{x}^2, \\quad \\sigma_{\\text{comb}}^2 = \\frac{n_1(\\sigma_1^2 + d_1^2) + n_2(\\sigma_2^2 + d_2^2)}{n_1 + n_2}$',
        note: 'Where $d_i = \\bar{x}_i - \\bar{x}_{\\text{comb}}$. Scaling $y_i = ax_i + b$: new mean $= a\\bar{x} + b$, new variance $= a^2\\sigma^2$ (shift $b$ does NOT affect variance!).'
      },
      {
        label: 'Binomial Theorem Essentials',
        formula: '$T_{r+1} = \\binom{n}{r} x^{n-r} y^r, \\quad \\sum_{r=0}^n \\binom{n}{r}^2 = \\binom{2n}{n}, \\quad \\sum r\\binom{n}{r} = n 2^{n-1}$',
        note: 'Multinomial general term in $(x_1 + x_2 + \\dots + x_k)^n$: $\\frac{n!}{r_1! r_2!\\cdots r_k!} x_1^{r_1}\\cdots x_k^{r_k}$ with $\\sum r_i = n$. Remainder tricks: write $a^n = (k\\cdot m \\pm 1)^n$.'
      },
      {
        label: 'Sequences: AGP & Telescoping Series',
        formula: 'Sum of $n$ terms: $\\sum k = \\frac{n(n+1)}{2}, \\; \\sum k^2 = \\frac{n(n+1)(2n+1)}{6}, \\; \\sum k^3 = \\left[\\frac{n(n+1)}{2}\\right]^2$',
        note: 'AM $\\ge$ GM $\\ge$ HM for positive reals; equality iff all terms are equal. Infinite AGP: $S_\\infty = \\frac{a}{1-r} + \\frac{dr}{(1-r)^2}$ ($|r|<1$).'
      },
      {
        label: 'Probability: Bayes\' Theorem & Binomial Dist.',
        formula: '$P(E_i|A) = \\frac{P(E_i)P(A|E_i)}{\\sum P(E_j)P(A|E_j)}, \\quad P(X=r) = \\binom{n}{r}p^r q^{n-r}$',
        note: 'For Binomial distribution: Mean $\\mu = np$, Variance $\\sigma^2 = npq$. Note: always $\\mu > \\sigma^2$!'
      },
      {
        label: 'PnC: Beggar\'s Method & Derangements',
        formula: 'Non-neg solutions of $x_1+\\dots+x_r = n$: $\\binom{n+r-1}{r-1}$ | Derangements: $D_n = n!\\sum_{k=0}^n \\frac{(-1)^k}{k!}$',
        note: 'Memorize small derangements: $D_2 = 1, D_3 = 2, D_4 = 9, D_5 = 44$.'
      }
    ],
    traps: [
      'In Statistics, adding a constant $b$ changes the Mean ($\\bar{x} + b$), NOT the Variance or SD! Multiplying by $a$ multiplies SD by $|a|$ and Variance by $a^2$.',
      'For independent events $A, B$: $P(A\\cap B) = P(A)P(B)$, NOT $0$! ($P(A\\cap B)=0$ is Mutually Exclusive, completely different!)'
    ]
  },
  {
    id: 'math-conics',
    syllabusId: 'math-conics',
    subject: 'maths',
    title: 'Coordinate Geometry: Lines, Circles & Conics',
    weight: 1,
    avgQs: '3-4 Qs/shift (combined)',
    summary: 'Parametric forms, eccentricities, focal chord properties, and circle orthogonality.',
    items: [
      {
        label: 'Straight Line Essentials',
        formula: 'Dist from $(x_1,y_1)$ to $ax+by+c=0$: $d = \\frac{|ax_1+by_1+c|}{\\sqrt{a^2+b^2}}$ | Parallel lines: $\\frac{|c_1-c_2|}{\\sqrt{a^2+b^2}}$',
        note: 'Image $(x\',y\')$ of $(x_1,y_1)$ in $ax+by+c=0$: $\\frac{x\'-x_1}{a} = \\frac{y\'-y_1}{b} = \\frac{-2(ax_1+by_1+c)}{a^2+b^2}$ (replace $-2$ with $-1$ for foot of perpendicular).'
      },
      {
        label: 'Circles: Orthogonality & Family of Circles',
        formula: 'Orthogonal circles: $2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$ | Radical axis: $S_1 - S_2 = 0$',
        note: 'Length of tangent from external point $(x_1, y_1)$: $L = \\sqrt{S_1}$. Chord of contact: $T = 0$. Chord with midpoint $(x_1, y_1)$: $T = S_1$.'
      },
      {
        label: 'Parabola ($y^2 = 4ax$)',
        formula: 'Parametric: $(at^2, 2at)$ | Focus: $(a,0)$ | Latus Rectum $= 4a$ | Focal chord: $t_1 t_2 = -1$',
        note: 'Length of focal chord $= a(t + 1/t)^2 = 4a\\csc^2\\theta$. Semi-latus rectum is the HM of focal chord segments!'
      },
      {
        label: 'Ellipse ($\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1, \\; a>b$)',
        formula: '$b^2 = a^2(1-e^2), \\quad \\text{Foci: } (\\pm ae, 0), \\quad \\text{LR} = \\frac{2b^2}{a}, \\quad PS + PS\' = 2a$',
        note: 'Parametric point: $(a\\cos\\theta, b\\sin\\theta)$. Auxiliary circle: $x^2 + y^2 = a^2$.'
      },
      {
        label: 'Hyperbola ($\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$)',
        formula: '$b^2 = a^2(e^2 - 1), \\quad \\text{Foci: } (\\pm ae, 0), \\quad \\text{LR} = \\frac{2b^2}{a}, \\quad |PS - PS\'| = 2a$',
        note: 'Conjugate hyperbola eccentricity relation: $\\frac{1}{e_1^2} + \\frac{1}{e_2^2} = 1$. Rectangular hyperbola ($a=b$): $e = \\sqrt{2}$.'
      }
    ],
    traps: [
      'Before using $S_1 - S_2 = 0$ (radical axis) or $2g_1g_2+2f_1f_2=c_1+c_2$, make sure the coefficients of $x^2$ and $y^2$ are $+1$ in BOTH circle equations!',
      'In ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, always check whether $a > b$ (horizontal major axis) or $b > a$ (vertical major axis, LR $= 2a^2/b$, foci $(0, \\pm be)$).'
    ]
  }
];
