const makeItem = (label, lines, note = '') => ({
  label,
  lines,
  formula: lines.map((l) => (l.desc ? `${l.eq} — ${l.desc}` : l.eq)).join('\n'),
  note
});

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
      makeItem(
        'Lagrange\'s Identity & Vector Triple Product',
        [
          {
            eq: '$|\\vec{a}\\times\\vec{b}|^2 + (\\vec{a}\\cdot\\vec{b})^2 = |\\vec{a}|^2|\\vec{b}|^2$',
            desc: 'Lagrange’s identity bridging dot and cross product magnitudes'
          },
          {
            eq: '$\\vec{a}\\times(\\vec{b}\\times\\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}$',
            desc: 'Vector triple product (lies in the plane of $\\vec{b}, \\vec{c}$ and is $\\perp$ to $\\vec{a}$)'
          }
        ],
        'Projection of $\\vec{a}$ on $\\vec{b}$: scalar $= \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$, vector $= \\left(\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\right)\\vec{b}$.'
      ),
      makeItem(
        'Area & Volume via Vectors',
        [
          {
            eq: '$\\text{Area}(\\triangle) = \\frac{1}{2}|\\vec{a}\\times\\vec{b}|$',
            desc: 'Triangle with adjacent side vectors $\\vec{a}, \\vec{b}$ (parallelogram area $= |\\vec{a}\\times\\vec{b}|$)'
          },
          {
            eq: '$V_{\\text{parallelepiped}} = |[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|$',
            desc: 'Box product $[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = \\vec{a}\\cdot(\\vec{b}\\times\\vec{c})$ (coterminous edges)'
          },
          {
            eq: '$V_{\\text{tetrahedron}} = \\frac{1}{6}|[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|$',
            desc: 'One-sixth of the parallelepiped volume'
          }
        ],
        'Three vectors are coplanar iff $[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = 0$.'
      ),
      makeItem(
        'Shortest Distance Between Skew Lines',
        [
          {
            eq: '$d_{\\text{skew}} = \\frac{|(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{b}_1\\times\\vec{b}_2)|}{|\\vec{b}_1\\times\\vec{b}_2|}$',
            desc: 'Non-parallel lines $\\vec{r} = \\vec{a}_1 + \\lambda\\vec{b}_1$ and $\\vec{r} = \\vec{a}_2 + \\mu\\vec{b}_2$ (intersect iff $d = 0$)'
          },
          {
            eq: '$d_{\\text{parallel}} = \\frac{|(\\vec{a}_2 - \\vec{a}_1)\\times\\vec{b}|}{|\\vec{b}|}$',
            desc: 'Parallel lines ($\\vec{b}_1 \\parallel \\vec{b}_2 = \\vec{b}$)'
          }
        ],
        'Always check if $\\vec{b}_1 \\parallel \\vec{b}_2$ first — plugging parallel lines into the skew formula gives $0/0$!'
      ),
      {
        label: 'Foot of Perpendicular & Image of Point $P$ in a Line',
        formula: 'General point on line $Q(\\lambda) = \\vec{a} + \\lambda\\vec{b}$; solve $\\overrightarrow{PQ}\\cdot\\vec{b} = 0$ for $\\lambda$',
        note: 'Once foot $Q$ is found, image $P\' = 2Q - P$ (midpoint formula). Clean, zero-memorization, 100% foolproof!'
      },
      makeItem(
        'Direction Cosines & Angle Between Lines',
        [
          {
            eq: '$l^2 + m^2 + n^2 = 1$',
            desc: 'Fundamental identity for direction cosines $(l, m, n) = (\\cos\\alpha, \\cos\\beta, \\cos\\gamma)$'
          },
          {
            eq: '$\\cos\\theta = \\frac{|a_1 a_2 + b_1 b_2 + c_1 c_2|}{\\sqrt{a_1^2 + b_1^2 + c_1^2}\\sqrt{a_2^2 + b_2^2 + c_2^2}}$',
            desc: 'Acute angle $\\theta$ between two lines with direction ratios $(a_1, b_1, c_1)$ and $(a_2, b_2, c_2)$'
          }
        ],
        'For lines in symmetric form $\\frac{x-x_1}{a} = \\frac{y-y_1}{b} = \\frac{z-z_1}{c}$, ALWAYS ensure coefficients of $x, y, z$ are $+1$ before reading $(a, b, c)$!'
      )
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
      makeItem(
        'Adjoint Power Identities (Order $n\\times n$)',
        [
          {
            eq: '$|\\text{adj } A| = |A|^{n-1}$',
            desc: 'Determinant of adjoint ($A \\cdot \\text{adj } A = |A| I_n$)'
          },
          {
            eq: '$|\\text{adj}(\\text{adj } A)| = |A|^{(n-1)^2}$',
            desc: 'Nested $k$ times: $|\\text{adj}(\\cdots\\text{adj } A)| = |A|^{(n-1)^k}$'
          },
          {
            eq: '$\\text{adj}(\\text{adj } A) = |A|^{n-2} A$',
            desc: 'Matrix identity (valid when $|A| \\ne 0$)'
          }
        ],
        'Also: $|kA| = k^n|A|$, $\\text{adj}(kA) = k^{n-1}\\text{adj } A$, $(AB)^{-1} = B^{-1}A^{-1}$, $\\text{adj}(AB) = (\\text{adj } B)(\\text{adj } A)$.'
      ),
      makeItem(
        'Cayley-Hamilton Theorem',
        [
          {
            eq: '$|A - \\lambda I| = 0 \\implies p(A) = O$',
            desc: 'Every square matrix $A$ satisfies its own characteristic polynomial equation'
          },
          {
            eq: '$A^2 - \\text{Tr}(A)\\,A + |A|\\,I = O \\quad (2\\times 2\\text{ shortcut})$',
            desc: 'Instant reduction for high powers $A^{10}$, $A^{-1}$, or matrix polynomials'
          }
        ],
        'For $3\\times 3$: $A^3 - \\text{Tr}(A)A^2 + (A_{11}+A_{22}+A_{33})A - |A|I = O$.'
      ),
      makeItem(
        'System of Linear Equations ($AX = B$)',
        [
          {
            eq: '$\\Delta \\ne 0 \\implies \\text{Unique solution } (X = A^{-1}B)$',
            desc: 'Consistent system solved uniquely by Cramer’s rule ($x_i = \\Delta_i / \\Delta$)'
          },
          {
            eq: '$\\Delta = 0 \\text{ and all } \\Delta_i = 0 \\implies \\text{Infinite solutions (verify consistency!)}$',
            desc: 'Check for parallel planes (e.g. $x+y+z=1$ & $x+y+z=2$), which still give NO solution'
          },
          {
            eq: '$\\Delta = 0 \\text{ and some } \\Delta_i \\ne 0 \\implies \\text{No solution}$',
            desc: 'Inconsistent system'
          }
        ],
        'Homogeneous $AX = O$: always consistent; non-trivial (infinite) solutions exist iff $|A| = 0$.'
      ),
      makeItem(
        'Special Matrices Quick Reference',
        [
          {
            eq: '$A^T = -A \\implies |A| = 0 \\text{ (odd order } n\\text{)}$',
            desc: 'Skew-symmetric matrix (all diagonal entries are $0$; even order $|A| = k^2$)'
          },
          {
            eq: '$A^T A = I \\implies |A| = \\pm 1, \\; A^{-1} = A^T$',
            desc: 'Orthogonal matrix (rows and columns are orthonormal vectors)'
          },
          {
            eq: '$A^2 = A \\implies |A| \\in \\{0, 1\\}$',
            desc: 'Idempotent matrix (eigenvalues only $0$ or $1$)'
          }
        ],
        'Involutory: $A^2 = I$. Nilpotent: $A^k = O \\implies |A| = 0, \\text{Tr}(A) = 0$.'
      )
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
      makeItem(
        'Differentiability & Critical Points',
        [
          {
            eq: '$\\text{Differentiable at } a \\implies \\text{Continuous at } a$',
            desc: 'Smoothness guarantees continuity (contrapositive: discontinuous $\\implies$ non-differentiable)'
          },
          {
            eq: '$\\text{Continuous at } a \\not\\Rightarrow \\text{Differentiable at } a \\quad (\\text{e.g., } |x - a|)$',
            desc: 'Sharp corners or vertical tangents break differentiability despite being continuous'
          }
        ],
        'If $g(x)$ is continuous at $a$ and $f(x) = (x-a)|x-a|$: $f$ IS differentiable at $a$ ($f\'(a)=0$) because factor $(x-a)$ kills the corner!'
      ),
      makeItem(
        'Mean Value Theorems & Monotonicity',
        [
          {
            eq: '$f\'(c) = \\frac{f(b) - f(a)}{b - a} \\quad \\text{for some } c \\in (a, b)$',
            desc: 'Lagrange’s Mean Value Theorem (LMVT): requires $f$ continuous on $[a,b]$ & differentiable on $(a,b)$'
          },
          {
            eq: '$f(a) = f(b) \\implies f\'(c) = 0 \\quad \\text{for some } c \\in (a, b)$',
            desc: 'Rolle’s Theorem: guarantees at least one horizontal tangent / root of $f\'(x) = 0$ between roots of $f$'
          }
        ],
        'Watch global extrema on closed $[a, b]$: ALWAYS compare critical points AND endpoints $f(a), f(b)$!'
      )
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
      makeItem(
        'Standard Area Shortcuts',
        [
          {
            eq: '$A = \\frac{16ab}{3}$',
            desc: 'Area enclosed between two orthogonal parabolas $y^2 = 4ax$ and $x^2 = 4by$'
          },
          {
            eq: '$A = \\frac{8a^2}{3m^3}$',
            desc: 'Area enclosed between parabola $y^2 = 4ax$ and line $y = mx$'
          }
        ],
        'Always sketch rough curves to catch intersection points and sign flips (split integral where curves cross!).'
      )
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
      makeItem(
        'Probability: Bayes\' Theorem & Binomial Dist.',
        [
          {
            eq: '$P(E_i|A) = \\frac{P(E_i)\\,P(A|E_i)}{\\sum_j P(E_j)\\,P(A|E_j)}$',
            desc: 'Bayes’ Theorem (posterior probability of cause $E_i$ given observed event $A$)'
          },
          {
            eq: '$P(X = r) = \\binom{n}{r} p^r q^{n-r} \\quad (p + q = 1)$',
            desc: 'Binomial distribution for $r$ successes in $n$ independent Bernoulli trials'
          }
        ],
        'For Binomial distribution: Mean $\\mu = np$, Variance $\\sigma^2 = npq$. Note: always $\\mu > \\sigma^2$!'
      ),
      makeItem(
        'PnC: Beggar\'s Method & Derangements',
        [
          {
            eq: '$\\text{Non-negative integer solutions of } x_1 + \\dots + x_r = n: \\quad \\binom{n + r - 1}{r - 1}$',
            desc: 'Beggar’s / Stars-and-Bars method (for positive integer solutions $x_i \\ge 1$, use $\\binom{n-1}{r-1}$)'
          },
          {
            eq: '$D_n = n!\\sum_{k=0}^{n} \\frac{(-1)^k}{k!}$',
            desc: 'Derangements (number of permutations with NO object in its original position)'
          }
        ],
        'Memorize small derangements: $D_2 = 1, D_3 = 2, D_4 = 9, D_5 = 44$.'
      )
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
      makeItem(
        'Straight Line Essentials',
        [
          {
            eq: '$d = \\frac{|ax_1 + by_1 + c|}{\\sqrt{a^2 + b^2}}$',
            desc: 'Perpendicular distance from point $(x_1, y_1)$ to line $ax + by + c = 0$'
          },
          {
            eq: '$d_{\\parallel} = \\frac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}}$',
            desc: 'Distance between parallel lines $ax + by + c_1 = 0$ and $ax + by + c_2 = 0$ (match $a, b$ first!)'
          }
        ],
        'Image $(x\',y\')$ of $(x_1,y_1)$ in $ax+by+c=0$: $\\frac{x\'-x_1}{a} = \\frac{y\'-y_1}{b} = \\frac{-2(ax_1+by_1+c)}{a^2+b^2}$ (replace $-2$ with $-1$ for foot of perpendicular).'
      ),
      makeItem(
        'Circles: Orthogonality & Family of Circles',
        [
          {
            eq: '$2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$',
            desc: 'Condition for two standard circles to intersect orthogonally (normalize $x^2, y^2$ coeff to $+1$ first!)'
          },
          {
            eq: '$S_1 - S_2 = 0$',
            desc: 'Radical axis (equals common chord when circles intersect, or common tangent when they touch)'
          }
        ],
        'Length of tangent from external point $(x_1, y_1)$: $L = \\sqrt{S_1}$. Chord of contact: $T = 0$. Chord with midpoint $(x_1, y_1)$: $T = S_1$.'
      ),
      makeItem(
        'Parabola ($y^2 = 4ax$)',
        [
          {
            eq: '$P(t) = (at^2,\\; 2at), \\quad \\text{Focus } S(a, 0), \\quad \\text{Directrix } x = -a$',
            desc: 'Parametric coordinates, focus, and directrix of the standard right-opening parabola'
          },
          {
            eq: '$\\text{Latus Rectum} = 4a, \\quad \\text{Focal chord condition: } t_1 t_2 = -1$',
            desc: 'Tangents at the endpoints of a focal chord intersect perpendicularly on the directrix $x = -a$'
          }
        ],
        'Length of focal chord $= a(t + 1/t)^2 = 4a\\csc^2\\theta$. Semi-latus rectum is the HM of focal chord segments!'
      ),
      {
        label: 'Ellipse ($\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1, \\; a>b$)',
        formula: '$b^2 = a^2(1-e^2), \\quad \\text{Foci: } (\\pm ae, 0), \\quad \\text{LR} = \\frac{2b^2}{a}, \\quad PS + PS\' = 2a$',
        note: 'Parametric point: $(a\\cos\\theta, b\\sin\\theta)$. Auxiliary circle: $x^2 + y^2 = a^2$.'
      },
      makeItem(
        'Hyperbola ($\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$)',
        [
          {
            eq: '$b^2 = a^2(e^2 - 1), \\quad \\text{Foci: } (\\pm ae, 0), \\quad \\text{LR} = \\frac{2b^2}{a}$',
            desc: 'Eccentricity ($e > 1$), foci, and latus rectum (directrices: $x = \\pm a/e$; asymptotes: $y = \\pm \\frac{b}{a}x$)'
          },
          {
            eq: '$|PS - PS\'| = 2a$',
            desc: 'Constant difference of focal distances equals transverse axis length $2a$'
          }
        ],
        'Conjugate hyperbola eccentricity relation: $\\frac{1}{e_1^2} + \\frac{1}{e_2^2} = 1$. Rectangular hyperbola ($a=b$): $e = \\sqrt{2}$.'
      )
    ],
    traps: [
      'Before using $S_1 - S_2 = 0$ (radical axis) or $2g_1g_2+2f_1f_2=c_1+c_2$, make sure the coefficients of $x^2$ and $y^2$ are $+1$ in BOTH circle equations!',
      'In ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, always check whether $a > b$ (horizontal major axis) or $b > a$ (vertical major axis, LR $= 2a^2/b$, foci $(0, \\pm be)$).'
    ]
  }
];
