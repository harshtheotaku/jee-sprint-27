// JEE Main 2027 Revision Flashcards — Mathematics Part 1 (Algebra: 7 Chapters, 252 Cards)
// Chapters: Sets/Relations/Functions, Quadratic Equations, Complex Numbers,
//           Sequences & Series, Permutations & Combinations, Binomial Theorem, Matrices & Determinants

export const MATHS_FC_1 = [
  // =========================================================================
  // 1. SETS, RELATIONS & FUNCTIONS (36 cards)
  // =========================================================================
  {
    id: 'math-sets-01',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Formula',
    front: 'If a finite set $A$ has $n$ elements, what are the cardinalities of its power set $P(A)$, proper subsets, non-empty proper subsets, and $P(P(A))$?',
    back: '- Total subsets: $n(P(A)) = 2^n$\n- Proper subsets: $2^n - 1$ (excludes $A$)\n- Non-empty proper subsets: $2^n - 2$ (excludes $\\emptyset$ and $A$)\n- Power set of power set: $n(P(P(A))) = 2^{2^n}$'
  },
  {
    id: 'math-sets-02',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Formula',
    front: 'State De Morgan\'s Laws for complements and set differences involving sets $A, B, C$.',
    back: 'For complements:\n$(A \\cup B)\' = A\' \\cap B\'$ and $(A \\cap B)\' = A\' \\cup B\'$\n\nFor set difference:\n$A - (B \\cup C) = (A - B) \\cap (A - C)$\n$A - (B \\cap C) = (A - B) \\cup (A - C)$\n\nAlso remember: $A - B = A \\cap B\' = A - (A \\cap B)$.'
  },
  {
    id: 'math-sets-03',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Concept',
    front: 'Define the symmetric difference $A \\triangle B$ and write its cardinality formula.',
    back: '$A \\triangle B = (A - B) \\cup (B - A) = (A \\cup B) - (A \\cap B)$\n\nCardinality: $n(A \\triangle B) = n(A) + n(B) - 2n(A \\cap B)$.\n\nProperties: commutative, associative, $A \\triangle \\emptyset = A$, $A \\triangle A = \\emptyset$.'
  },
  {
    id: 'math-sets-04',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Formula',
    front: 'State the Inclusion-Exclusion Principle for 2 and 3 sets, plus "exactly two" and "exactly one" of 3 sets.',
    back: '- 2 sets: $n(A\\cup B) = n(A) + n(B) - n(A\\cap B)$\n- 3 sets: $n(A\\cup B\\cup C) = \\sum n(A) - \\sum n(A\\cap B) + n(A\\cap B\\cap C)$\n- Exactly two of $A,B,C$: $\\sum n(A\\cap B) - 3n(A\\cap B\\cap C)$\n- Exactly one of $A,B,C$: $\\sum n(A) - 2\\sum n(A\\cap B) + 3n(A\\cap B\\cap C)$'
  },
  {
    id: 'math-sets-05',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Shortcut',
    front: 'Given $n(U)$, $n(A)$, and $n(B)$, what are the minimum and maximum possible values of $n(A \\cap B)$ and $n(A \\cup B)$?',
    back: '- $\\max\\, n(A \\cap B) = \\min(n(A), n(B))$\n- $\\min\\, n(A \\cap B) = \\max(0,\\, n(A) + n(B) - n(U))$\n- $\\max\\, n(A \\cup B) = \\min(n(U),\\, n(A) + n(B))$\n- $\\min\\, n(A \\cup B) = \\max(n(A), n(B))$'
  },
  {
    id: 'math-sets-06',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Formula',
    front: 'If $n(A) = m$ and $n(B) = n$, how many total relations and non-empty relations exist from $A$ to $B$?',
    back: 'A relation from $A$ to $B$ is any subset of $A \\times B$, which has $mn$ ordered pairs.\n\n- Total relations $= 2^{mn}$\n- Non-empty relations $= 2^{mn} - 1$'
  },
  {
    id: 'math-sets-07',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Concept',
    front: 'On a set $A$ with $n$ elements, what is the difference between an Identity relation and a Reflexive relation, and how many reflexive relations exist?',
    back: '- **Identity** $I_A = \\{(a,a) : a \\in A\\}$: contains ONLY diagonal pairs (count $= 1$).\n- **Reflexive**: must contain ALL $(a,a) \\in A\\times A$, and may optionally contain off-diagonal pairs.\n- Number of reflexive relations $= 2^{n^2 - n} = 2^{n(n-1)}$ (same count for irreflexive relations, where NO $(a,a)$ is present).'
  },
  {
    id: 'math-sets-08',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Formula',
    front: 'On a set $A$ with $n$ elements, how many (i) symmetric, (ii) reflexive & symmetric, and (iii) antisymmetric relations exist?',
    back: '- Symmetric ($aRb \\Rightarrow bRa$): $2^{\\frac{n(n+1)}{2}}$\n- Reflexive & Symmetric: $2^{\\frac{n(n-1)}{2}}$\n- Antisymmetric ($aRb \\text{ and } bRa \\Rightarrow a=b$): $2^n \\cdot 3^{\\frac{n(n-1)}{2}}$\n- Asymmetric (irreflexive + antisymmetric): $3^{\\frac{n(n-1)}{2}}$'
  },
  {
    id: 'math-sets-09',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'JEE Trap',
    front: 'Is the empty relation $R = \\emptyset$ on a non-empty set $A$ reflexive, symmetric, or transitive? What about $R = \\{(1,2)\\}$ on $A=\\{1,2,3\\}$?',
    back: '- $R = \\emptyset$ on non-empty $A$: **NOT reflexive**, but **symmetric** AND **transitive** (vacuously true!).\n- $R = \\{(1,2)\\}$: **transitive**! Because there is NO $(2,c) \\in R$ to violate the condition $(a,b),(b,c)\\in R \\Rightarrow (a,c)\\in R$.\n\nTrap: Students mistakenly mark $R = \\{(1,2)\\}$ as non-transitive.'
  },
  {
    id: 'math-sets-10',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Concept',
    front: 'What defines an Equivalence Relation, how do equivalence classes partition $A$, and how many equivalence relations exist on $n = 1, 2, 3, 4$ elements?',
    back: 'A relation is an **equivalence relation** iff it is Reflexive, Symmetric, and Transitive.\n\nEquivalence classes $[a] = \\{x \\in A : (x,a) \\in R\\}$ are pairwise disjoint (or identical) and their union is $A$.\n\nNumber of equivalence relations = Bell number $B_n$:\n$B_1 = 1,\\; B_2 = 2,\\; B_3 = 5,\\; B_4 = 15,\\; B_5 = 52$.'
  },
  {
    id: 'math-sets-11',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Concept',
    front: 'How are the inverse relation $R^{-1}$ and composition $S \\circ R$ related, and how do domain/range transform?',
    back: '- $R^{-1} = \\{(b,a) : (a,b) \\in R\\}$; $\\text{Dom}(R^{-1}) = \\text{Range}(R)$ and $\\text{Range}(R^{-1}) = \\text{Dom}(R)$.\n- Reversal law: $(S \\circ R)^{-1} = R^{-1} \\circ S^{-1}$.\n- $R$ is symmetric $\\iff R = R^{-1}$.'
  },
  {
    id: 'math-sets-12',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Formula',
    front: 'List the 6 essential domain restrictions tested in JEE Main function problems.',
    back: '1. $\\sqrt[2k]{f(x)}$: $f(x) \\ge 0$\n2. $\\frac{1}{f(x)}$: $f(x) \\neq 0$\n3. $\\log_{g(x)} f(x)$: $f(x) > 0,\\; g(x) > 0,\\; g(x) \\neq 1$\n4. $\\sin^{-1}(f(x))$ or $\\cos^{-1}(f(x))$: $|f(x)| \\le 1$\n5. $\\sec^{-1}(f(x))$ or $\\csc^{-1}(f(x))$: $|f(x)| \\ge 1$\n6. $^{f(x)}C_{g(x)}$: $f(x) \\in \\mathbb{N},\\; g(x) \\in \\mathbb{W},\\; f(x) \\ge g(x)$'
  },
  {
    id: 'math-sets-13',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Shortcut',
    front: 'Give the standard ranges for: (i) $a\\sin x + b\\cos x$, (ii) $x + \\frac{1}{x}$ ($x\\neq 0$), and (iii) $a^x + a^{-x}$ ($a>0$).',
    back: '- $a\\sin x + b\\cos x \\in \\left[-\\sqrt{a^2+b^2},\\; \\sqrt{a^2+b^2}\\right]$\n- $x + \\frac{1}{x} \\in (-\\infty, -2] \\cup [2, \\infty)$\n- $a^x + a^{-x} \\in [2, \\infty)$ (by AM $\\ge$ GM since $a^x > 0$)\n\nFor rational quadratic $y = \\frac{P(x)}{Q(x)}$, form quadratic in $x$ and enforce $D \\ge 0$ (checking leading coeff $= 0$ separately).'
  },
  {
    id: 'math-sets-14',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Formula',
    front: 'If $n(A) = m$ and $n(B) = n$, how many total functions and constant functions exist from $A$ to $B$?',
    back: 'Each of the $m$ elements in $A$ independently picks any of the $n$ images in $B$:\n\n- Total functions $= n^m$\n- Constant functions $= n$ (all elements map to the same single element of $B$)'
  },
  {
    id: 'math-sets-15',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Formula',
    front: 'How many one-one (injective) functions exist from $A$ ($|A|=m$) to $B$ ($|B|=n$), and what is the calculus test for injectivity?',
    back: '- Count: $^nP_m = \\frac{n!}{(n-m)!}$ if $n \\ge m$; and $0$ if $n < m$.\n- Graphical test: Every horizontal line cuts the graph at most once.\n- Calculus test (continuous $f$): $f$ is one-one iff $f$ is strictly monotonic ($f\'(x) \\ge 0$ or $f\'(x) \\le 0$ throughout, with $f\'(x)=0$ only at isolated points).'
  },
  {
    id: 'math-sets-16',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Formula',
    front: 'What is the exact Inclusion-Exclusion formula for the number of onto (surjective) functions from $A$ ($|A|=m$) to $B$ ($|B|=n$)?',
    back: 'If $m < n$: $0$ onto functions.\n\nIf $m \\ge n$:\n$$N_{\\text{onto}} = \\sum_{r=0}^{n} (-1)^r \\binom{n}{r} (n - r)^m$$\n\nQuick cases:\n- $n = 2$: $2^m - 2$\n- $n = 3$: $3^m - 3\\cdot 2^m + 3$\n- $m = n$: $n!$'
  },
  {
    id: 'math-sets-17',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Shortcut',
    front: 'From $A = \\{1,2,\\dots,m\\}$ to $B = \\{1,2,\\dots,n\\}$, how many (i) bijective, (ii) strictly increasing, and (iii) non-decreasing functions exist?',
    back: '- Bijective (1-1 & onto): $n!$ if $m = n$, else $0$.\n- Strictly increasing (or strictly decreasing): $\\binom{n}{m}$ (if $n \\ge m$, else $0$) — just pick $m$ distinct outputs and sort them uniquely!\n- Non-decreasing ($f(1) \\le f(2) \\le \\dots \\le f(m)$): $\\binom{n + m - 1}{m}$ (stars & bars!).'
  },
  {
    id: 'math-sets-18',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Concept',
    front: 'How can any function $f(x)$ defined on a symmetric domain be decomposed into even and odd parts, and what is $f(0)$ for an odd function?',
    back: 'Unique decomposition:\n$$f(x) = \\underbrace{\\frac{f(x) + f(-x)}{2}}_{\\text{Even}} + \\underbrace{\\frac{f(x) - f(-x)}{2}}_{\\text{Odd}}$$\n\n- Even: $f(-x) = f(x)$ (symmetric about y-axis).\n- Odd: $f(-x) = -f(x)$ (symmetric about origin). If $0$ is in the domain of an odd function, $f(0) = 0$ MUST hold.'
  },
  {
    id: 'math-sets-19',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'JEE Trap',
    front: 'Which function is BOTH even and odd? And is $f(x) = \\ln\\left(x + \\sqrt{x^2 + 1}\\right)$ even, odd, or neither?',
    back: '- ONLY $f(x) = 0$ (on a symmetric domain) is both even and odd.\n- $f(x) = \\ln(x + \\sqrt{x^2+1})$ is **ODD**:\n$f(-x) = \\ln(\\sqrt{x^2+1} - x) = \\ln\\left(\\frac{1}{\\sqrt{x^2+1}+x}\\right) = -f(x)$.\n\nAlso useful: $g(x) = x\\frac{a^x + 1}{a^x - 1}$ is **EVEN**!'
  },
  {
    id: 'math-sets-20',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Formula',
    front: 'State the fundamental periods of $\\sin^n x$, $\\tan^n x$, $|\\sin x|$, $\\{x\\}$, and $f(ax + b)$ if $f(x)$ has fundamental period $T$.',
    back: '- $f(ax + b)$: $\\frac{T}{|a|}$ (shifting by $b$ or scaling output $k f(x)$ does NOT change period!)\n- $\\sin^n x, \\cos^n x, \\sec^n x, \\csc^n x$: $2\\pi$ ($n$ odd), $\\pi$ ($n$ even)\n- $\\tan^n x, \\cot^n x$: $\\pi$ (all $n \\in \\mathbb{N}$)\n- $|\\sin x|, |\\cos x|, |\\tan x|$: $\\pi$\n- Fractional part $\\{x\\}$: $1$'
  },
  {
    id: 'math-sets-21',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'JEE Trap',
    front: 'How do you find the period of $f(x) + g(x)$ using LCM, and why does the LCM rule FAIL to give the fundamental period for $|\\sin x| + |\\cos x|$?',
    back: 'LCM of fractions: $\\text{LCM}\\left(\\frac{a}{b}, \\frac{c}{d}\\right) = \\frac{\\text{LCM}(a, c)}{\\text{HCF}(b, d)}$.\n\n**JEE Trap:** LCM gives *a* period, NOT always the *fundamental* (smallest) period when functions are complementary even functions!\n- $|\\sin x| + |\\cos x|$: LCM is $\\pi$, but actual fundamental period is $\\frac{\\pi}{2}$!\n- $\\sin^4 x + \\cos^4 x = 1 - \\frac{1}{2}\\sin^2(2x)$: period is $\\frac{\\pi}{2}$!\n- $|\\sin x| - |\\cos x|$: period is $\\pi$ (NOT $\\pi/2$, check $x + \\pi/2$!).'
  },
  {
    id: 'math-sets-22',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'JEE Trap',
    front: 'State whether each is periodic (and its fundamental period if so): (i) $f(x) = 5$, (ii) $\\sin x + \\{x\\}$, (iii) $\\sin(x^2)$, (iv) $\\cos(\\sin x)$.',
    back: '1. $f(x) = 5$: **Periodic**, with **NO fundamental period** (every $T > 0$ works).\n2. $\\sin x + \\{x\\}$: **Non-periodic** because $\\frac{2\\pi}{1}$ is irrational (LCM of rational & irrational does not exist).\n3. $\\sin(x^2)$: **Non-periodic**.\n4. $\\cos(\\sin x)$: **Periodic** with period $\\pi$ (since $\\cos(-\\sin x) = \\cos(\\sin x)$!).'
  },
  {
    id: 'math-sets-23',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Concept',
    front: 'For composite function $f \\circ g$, what is its domain, and what can you deduce if $f \\circ g$ is injective or surjective?',
    back: '- $\\text{Dom}(f \\circ g) = \\{x \\in \\text{Dom}(g) : g(x) \\in \\text{Dom}(f)\\}$.\n- If $f \\circ g$ is **one-one** $\\implies$ inner function $g$ MUST be one-one ($f$ need not be).\n- If $f \\circ g$ is **onto** $\\implies$ outer function $f$ MUST be onto ($g$ need not be).\n- If both $f, g$ are bijective $\\implies f \\circ g$ is bijective.'
  },
  {
    id: 'math-sets-24',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Concept',
    front: 'State the key properties of an inverse function $f^{-1}$, including its graph, composite inverse, and derivative.',
    back: '- $f^{-1}$ exists $\\iff f$ is **bijective** (one-one and onto).\n- Graph of $y = f^{-1}(x)$ is the mirror image of $y = f(x)$ in the line $y = x$.\n- $(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}$ (reversal law).\n- If $f(a) = b$, then $(f^{-1})\'(b) = \\frac{1}{f\'(a)}$ (provided $f\'(a) \\neq 0$).'
  },
  {
    id: 'math-sets-25',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'JEE Trap',
    front: 'Do all solutions of $f(x) = f^{-1}(x)$ always lie on the line $y = x$?',
    back: '**NO! Classic JEE Trap!**\n- If $f$ is **strictly increasing**: ALL solutions of $f(x) = f^{-1}(x)$ MUST lie on $y = x$ (i.e., $f(x) = x$).\n- If $f$ is **strictly decreasing**: solutions can ALSO occur OFF $y = x$ in symmetric pairs $(a, b)$ and $(b, a)$ where $f(a) = b$ and $f(b) = a$ (e.g., $f(x) = 1 - x$ or $f(x) = -x^3$).'
  },
  {
    id: 'math-sets-26',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Formula',
    front: 'Write the standard continuous (non-trivial) solutions to Cauchy\'s 4 fundamental functional equations.',
    back: '1. $f(x + y) = f(x) + f(y) \\implies f(x) = kx$\n2. $f(x + y) = f(x)f(y) \\implies f(x) = a^x$ ($a > 0$)\n3. $f(xy) = f(x) + f(y) \\implies f(x) = k\\ln x$ ($x > 0$)\n4. $f(xy) = f(x)f(y) \\implies f(x) = x^n$'
  },
  {
    id: 'math-sets-27',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Shortcut',
    front: 'What are all polynomial functions satisfying $f(x) \\cdot f\\left(\\frac{1}{x}\\right) = f(x) + f\\left(\\frac{1}{x}\\right)$ for all $x \\neq 0$?',
    back: '$$f(x) = 1 \\pm x^n \\quad (n \\in \\mathbb{N})$$\n\nProof trick: Rewrite as $(f(x) - 1)(f(1/x) - 1) = 1$. Let $g(x) = f(x) - 1$, then $g(x)g(1/x) = 1 \\implies g(x) = \\pm x^n$. Use the given value like $f(3)=28$ to fix the sign ($+$) and degree ($n=3$).'
  },
  {
    id: 'math-sets-28',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Shortcut',
    front: 'If $f(x) = \\frac{a^x}{a^x + \\sqrt{a}}$ ($a > 0$), what is $f(x) + f(1 - x)$, and how does this evaluate $\\sum_{k=1}^{n-1} f\\left(\\frac{k}{n}\\right)$?',
    back: '$$f(x) + f(1 - x) = \\frac{a^x}{a^x + \\sqrt{a}} + \\frac{a^{1-x}}{a^{1-x} + \\sqrt{a}} = \\frac{a^x}{a^x + \\sqrt{a}} + \\frac{\\sqrt{a}}{\\sqrt{a} + a^x} = 1$$\n\nPairing $k$ with $n-k$:\n$$\\sum_{k=1}^{n-1} f\\left(\\frac{k}{n}\\right) = \\frac{n - 1}{2}$$'
  },
  {
    id: 'math-sets-29',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Formula',
    front: 'State the core identities of the Greatest Integer Function (GIF) $[x]$: bounds, integer shift, and $[-x]$.',
    back: '- Bounds: $x - 1 < [x] \\le x$ and $[x] \\le x < [x] + 1$\n- Integer shift: $[x + n] = [x] + n$ for any $n \\in \\mathbb{Z}$\n- Reflection:\n$$[x] + [-x] = \\begin{cases} 0, & x \\in \\mathbb{Z} \\\\ -1, & x \\notin \\mathbb{Z} \\end{cases}$$\n- Subadditivity: $[x] + [y] \\le [x + y] \\le [x] + [y] + 1$'
  },
  {
    id: 'math-sets-30',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Shortcut',
    front: 'State Hermite\'s Identity for the Greatest Integer Function $[x]$.',
    back: 'For any $x \\in \\mathbb{R}$ and $n \\in \\mathbb{N}$:\n$$[x] + \\left[x + \\frac{1}{n}\\right] + \\left[x + \\frac{2}{n}\\right] + \\dots + \\left[x + \\frac{n - 1}{n}\\right] = [nx]$$\n\nFrequently asked in JEE Main with $n = 100$ or $n = 1000$ and $x = \\frac{1}{2}$ or $\\frac{1}{3}$!'
  },
  {
    id: 'math-sets-31',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'JEE Trap',
    front: 'Convert each GIF inequality into an interval for $x$ (where $n \\in \\mathbb{Z}$): $[x] \\ge n$, $[x] > n$, $[x] \\le n$, $[x] < n$.',
    back: '- $[x] \\ge n \\iff x \\ge n$\n- $[x] > n \\iff [x] \\ge n + 1 \\iff x \\ge n + 1$\n- $[x] \\le n \\iff x < n + 1$ (NOT $x \\le n$!)\n- $[x] < n \\iff x < n$\n\nTrap: $[x] = n \\iff n \\le x < n + 1$.'
  },
  {
    id: 'math-sets-32',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Formula',
    front: 'State the domain, range, period, and reflection property of the fractional part function $\\{x\\} = x - [x]$.',
    back: '- Domain: $\\mathbb{R}$, Range: $[0, 1)$, Fundamental period: $1$.\n- $\\{x + n\\} = \\{x\\}$ for $n \\in \\mathbb{Z}$.\n- Reflection:\n$$\\{x\\} + \\{-x\\} = \\begin{cases} 0, & x \\in \\mathbb{Z} \\\\ 1, & x \\notin \\mathbb{Z} \\end{cases}$$\n- Discontinuous at every integer $x \\in \\mathbb{Z}$.'
  },
  {
    id: 'math-sets-33',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Concept',
    front: 'Define the Signum function $\\text{sgn}(x)$ and state its domain, range, parity, and relation with $|x|$.',
    back: '$$\\text{sgn}(x) = \\begin{cases} 1, & x > 0 \\\\ 0, & x = 0 \\\\ -1, & x < 0 \\end{cases} = \\begin{cases} \\frac{|x|}{x}, & x \\neq 0 \\\\ 0, & x = 0 \\end{cases}$$\n\n- Domain: $\\mathbb{R}$, Range: $\\{-1, 0, 1\\}$.\n- Odd function; discontinuous at $x = 0$; $x = |x|\\cdot\\text{sgn}(x)$.'
  },
  {
    id: 'math-sets-34',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Graph',
    front: 'Compare the graphs and key properties of $f(x) = |x|$ and $g(x) = x|x|$ near $x = 0$, and give the basic modulus inequalities.',
    back: '- $|x|$ is even, continuous everywhere, has a sharp V-corner at $x=0$ (non-differentiable at $0$).\n- $x|x|$ is odd, strictly increasing, and smooth at $x=0$ ($g\'(0) = 0$!).\n- For $a > 0$: $|x| \\le a \\iff -a \\le x \\le a$; $|x| \\ge a \\iff x \\le -a \\text{ or } x \\ge a$.\n- $|x + y| = |x| + |y| \\iff xy \\ge 0$.',
    diagram: 'math-mod-corner'
  },
  {
    id: 'math-sets-35',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'JEE Trap',
    front: 'When are two functions $f$ and $g$ called identical? Are $f(x) = \\ln(x^2)$ and $g(x) = 2\\ln x$ identical?',
    back: 'Two functions $f$ and $g$ are **identical** iff:\n1. $\\text{Dom}(f) = \\text{Dom}(g)$\n2. $f(x) = g(x)$ for every $x$ in the common domain.\n\n**NOT identical:** $\\text{Dom}(\\ln(x^2)) = \\mathbb{R} - \\{0\\}$, whereas $\\text{Dom}(2\\ln x) = (0, \\infty)$!\nSimilarly, $\\frac{x^2-1}{x-1}$ and $x+1$ are NOT identical ($x=1$ excluded in the first).'
  },
  {
    id: 'math-sets-36',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'Sets, Relations & Functions',
    tag: 'Shortcut',
    front: 'When is a Mobius rational function $f(x) = \\frac{ax + b}{cx + d}$ ($ad - bc \\neq 0$) self-inverse, i.e., $f(f(x)) = x$?',
    back: '$$f(f(x)) = x \\iff a + d = 0 \\quad (\\text{i.e., } d = -a)$$\n\nSo $f(x) = \\frac{ax + b}{cx - a}$ is ALWAYS its own inverse ($f^{-1} = f$)!\nExample: $f(x) = \\frac{x + 1}{x - 1}$ satisfies $f(f(x)) = x$, so $f^{2027}(x) = f(x)$ and $f^{2026}(x) = x$.'
  },

  // =========================================================================
  // 2. QUADRATIC EQUATIONS (36 cards)
  // =========================================================================
  {
    id: 'math-quadratic-01',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'Formula',
    front: 'For $ax^2 + bx + c = 0$ ($a,b,c \\in \\mathbb{R}, a \\neq 0$), how does discriminant $D = b^2 - 4ac$ determine the nature of roots?',
    back: 'Roots: $x = \\frac{-b \\pm \\sqrt{D}}{2a}$.\n\n- $D > 0$: two distinct real roots\n- $D = 0$: two equal real roots ($x = -b/2a$)\n- $D < 0$: two non-real complex conjugate roots ($p \\pm iq$)'
  },
  {
    id: 'math-quadratic-02',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'Concept',
    front: 'What are the exact conditions for $ax^2 + bx + c = 0$ to have (i) rational roots and (ii) integer roots?',
    back: '- **Rational roots**: $a, b, c \\in \\mathbb{Q}$ AND $D = b^2 - 4ac$ is the square of a rational number.\n- **Integer roots** (sufficient condition): $a = 1$, $b, c \\in \\mathbb{Z}$, AND $D$ is a perfect square of an integer (note: $D$ and $b$ automatically have the same parity, so $\\frac{-b \\pm \\sqrt{D}}{2} \\in \\mathbb{Z}$!).'
  },
  {
    id: 'math-quadratic-03',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'Formula',
    front: 'State Vieta\'s formulas for the sum, product, and absolute difference of roots $\\alpha, \\beta$ of $ax^2 + bx + c = 0$.',
    back: '- Sum: $\\alpha + \\beta = -\\frac{b}{a}$\n- Product: $\\alpha\\beta = \\frac{c}{a}$\n- Difference: $|\\alpha - \\beta| = \\frac{\\sqrt{D}}{|a|} = \\frac{\\sqrt{b^2 - 4ac}}{|a|}$'
  },
  {
    id: 'math-quadratic-04',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'Shortcut',
    front: 'Express $\\alpha^2 + \\beta^2$, $\\alpha^3 + \\beta^3$, $\\alpha^4 + \\beta^4$, and $\\frac{\\alpha}{\\beta} + \\frac{\\beta}{\\alpha}$ in terms of $S = \\alpha+\\beta$ and $P = \\alpha\\beta$.',
    back: '- $\\alpha^2 + \\beta^2 = S^2 - 2P$\n- $\\alpha^3 + \\beta^3 = S^3 - 3PS = S(S^2 - 3P)$\n- $\\alpha^4 + \\beta^4 = (S^2 - 2P)^2 - 2P^2$\n- $\\frac{\\alpha}{\\beta} + \\frac{\\beta}{\\alpha} = \\frac{S^2 - 2P}{P}$\n- $\\frac{1}{\\alpha^2} + \\frac{1}{\\beta^2} = \\frac{S^2 - 2P}{P^2}$'
  },
  {
    id: 'math-quadratic-05',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'Shortcut',
    front: 'If $\\alpha, \\beta$ are roots of $f(x) = ax^2 + bx + c = 0$, how do you directly form the equation with roots $-\\alpha, \\frac{1}{\\alpha}, k\\alpha, \\alpha + k, \\alpha^2$?',
    back: 'Replace $x$ in $f(x) = 0$ by the inverse transformation:\n- Roots $-\\alpha, -\\beta$: $f(-x) = 0 \\implies ax^2 - bx + c = 0$\n- Roots $1/\\alpha, 1/\\beta$: $f(1/x) = 0 \\implies cx^2 + bx + a = 0$\n- Roots $k\\alpha, k\\beta$: $f(x/k) = 0$\n- Roots $\\alpha + k, \\beta + k$: $f(x - k) = 0$\n- Roots $\\alpha^2, \\beta^2$: $f(\\sqrt{x}) = 0 \\implies (ax + c)^2 = b^2 x$'
  },
  {
    id: 'math-quadratic-06',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'JEE Trap',
    front: 'State the Conjugate Root Theorems for irrational and complex roots — and the hidden trap JEE loves to test!',
    back: '- If $a,b,c \\in \\mathbb{Q}$ and $p + \\sqrt{q}$ ($\\sqrt{q} \\notin \\mathbb{Q}$) is a root $\\implies p - \\sqrt{q}$ is the other root.\n- If $a,b,c \\in \\mathbb{R}$ and $p + iq$ ($q \\neq 0$) is a root $\\implies p - iq$ is the other root.\n\n**JEE Trap:** If coefficients are NOT real (e.g., $x^2 - (2+i)x + 2i = 0$), non-real roots do NOT occur in conjugate pairs! Always verify $a,b,c \\in \\mathbb{R}$ (or $\\mathbb{Q}$) first.'
  },
  {
    id: 'math-quadratic-07',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'Formula',
    front: 'What is the condition for $a_1x^2 + b_1x + c_1 = 0$ and $a_2x^2 + b_2x + c_2 = 0$ to have a common root $\\alpha$, and what is $\\alpha$?',
    back: 'By cross-multiplication:\n$$\\frac{\\alpha^2}{b_1c_2 - b_2c_1} = \\frac{\\alpha}{c_1a_2 - c_2a_1} = \\frac{1}{a_1b_2 - a_2b_1}$$\n\nCondition: $(c_1a_2 - c_2a_1)^2 = (b_1c_2 - b_2c_1)(a_1b_2 - a_2b_1)$.\n\nCommon root: $\\alpha = \\frac{c_1a_2 - c_2a_1}{a_1b_2 - a_2b_1} = \\frac{b_1c_2 - b_2c_1}{c_1a_2 - c_2a_1}$ (provided $a_1b_2 \\neq a_2b_1$).'
  },
  {
    id: 'math-quadratic-08',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'JEE Trap',
    front: 'What is the condition for BOTH roots to be common, and when does having ONE common root automatically force BOTH roots to be common?',
    back: '- Both roots common: $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$.\n- **High-Yield JEE Trick:** If two quadratics with **real** coefficients have a common root AND one of them has $D < 0$ (non-real roots), then **BOTH roots MUST be common** (by conjugate pairs) — so directly apply $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$! Same if coefficients are rational and one has irrational roots.'
  },
  {
    id: 'math-quadratic-09',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'Concept',
    front: 'When does $ax^2 + bx + c = 0$ have MORE than two distinct roots?',
    back: 'Iff $a = 0,\\; b = 0,\\; c = 0$, in which case it is an **identity** satisfied by every $x \\in \\mathbb{R}$.\n\nClassic JEE application: $\\frac{(x-b)(x-c)}{(a-b)(a-c)} + \\frac{(x-c)(x-a)}{(b-c)(b-a)} + \\frac{(x-a)(x-b)}{(c-a)(c-b)} = 1$ holds for $x = a, b, c$ (3 values), hence is an identity for all $x$!'
  },
  {
    id: 'math-quadratic-10',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'Formula',
    front: 'State the necessary and sufficient conditions for $f(x) = ax^2 + bx + c$ to keep a fixed sign for ALL $x \\in \\mathbb{R}$.',
    back: '- $ax^2 + bx + c > 0\\; \\forall x \\in \\mathbb{R} \\iff a > 0 \\text{ and } D < 0$\n- $ax^2 + bx + c \\ge 0\\; \\forall x \\in \\mathbb{R} \\iff a > 0 \\text{ and } D \\le 0$\n- $ax^2 + bx + c < 0\\; \\forall x \\in \\mathbb{R} \\iff a < 0 \\text{ and } D < 0$\n- $ax^2 + bx + c \\le 0\\; \\forall x \\in \\mathbb{R} \\iff a < 0 \\text{ and } D \\le 0$\n\n(Always check the degenerate case $a = b = 0, c > 0$ if $a$ contains a parameter!)'
  },
  {
    id: 'math-quadratic-11',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'Graph',
    front: 'What are the vertex, axis of symmetry, and range of $y = ax^2 + bx + c$ ($a \\neq 0$)?',
    back: 'Rewrite as $y = a\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{D}{4a}$.\n\n- Vertex: $V = \\left(-\\frac{b}{2a},\\; -\\frac{D}{4a}\\right)$\n- Axis of symmetry: $x = -\\frac{b}{2a}$\n- Range: $\\left[-\\frac{D}{4a}, \\infty\\right)$ if $a > 0$; $\\left(-\\infty, -\\frac{D}{4a}\\right]$ if $a < 0$.'
  },
  {
    id: 'math-quadratic-12',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'Graph',
    front: 'How do you read the signs of $a, b, c, D$ directly from the graph of $y = ax^2 + bx + c$?',
    back: '- $a > 0$: opens upward; $a < 0$: opens downward.\n- $c = f(0)$: sign of the $y$-intercept.\n- $D$: $> 0$ (2 x-intercepts), $= 0$ (touches x-axis), $< 0$ (no x-intercept).\n- $b$: from vertex $x_V = -\\frac{b}{2a}$ — if vertex is right of y-axis ($x_V > 0$), $a$ and $b$ have OPPOSITE signs; if left ($x_V < 0$), $a$ and $b$ have SAME sign.'
  },
  {
    id: 'math-quadratic-13',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'Formula',
    front: 'Location of Roots (Case 1): What are the exact conditions for BOTH roots of $f(x) = ax^2 + bx + c = 0$ to be strictly greater than $k$?',
    back: 'All three conditions must hold simultaneously:\n1. $D \\ge 0$ (roots are real)\n2. $a \\cdot f(k) > 0$ ($k$ lies outside the roots)\n3. $-\\frac{b}{2a} > k$ (vertex lies to the right of $k$)'
  },
  {
    id: 'math-quadratic-14',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'Formula',
    front: 'Location of Roots (Case 2): What are the exact conditions for BOTH roots of $f(x) = ax^2 + bx + c = 0$ to be strictly less than $k$?',
    back: 'All three conditions must hold simultaneously:\n1. $D \\ge 0$\n2. $a \\cdot f(k) > 0$\n3. $-\\frac{b}{2a} < k$ (vertex lies to the left of $k$)'
  },
  {
    id: 'math-quadratic-15',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'Shortcut',
    front: 'Location of Roots (Case 3): What is the ONLY condition needed for a number $k$ to lie strictly between the roots ($\\alpha < k < \\beta$)?',
    back: '$$a \\cdot f(k) < 0$$\n\nThat\'s it! You do NOT need to check $D > 0$ separately, because $a \\cdot f(k) < 0$ guarantees the parabola crosses the x-axis on both sides of $k$, automatically forcing $D > 0$.'
  },
  {
    id: 'math-quadratic-16',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'Formula',
    front: 'Location of Roots (Case 4): What are the exact conditions for BOTH roots of $f(x) = ax^2 + bx + c = 0$ to lie strictly inside $(k_1, k_2)$ ($k_1 < k_2$)?',
    back: 'All four conditions must hold:\n1. $D \\ge 0$\n2. $a \\cdot f(k_1) > 0$\n3. $a \\cdot f(k_2) > 0$\n4. $k_1 < -\\frac{b}{2a} < k_2$ (vertex lies strictly inside $(k_1, k_2)$)'
  },
  {
    id: 'math-quadratic-17',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'JEE Trap',
    front: 'Location of Roots (Case 5): What is the condition for EXACTLY ONE root to lie in $(k_1, k_2)$, and what boundary trap do students miss?',
    back: 'Primary condition: $f(k_1) \\cdot f(k_2) < 0$.\n\n**JEE Trap:** You MUST also separately test the boundary cases $f(k_1) = 0$ or $f(k_2) = 0$! If one root equals $k_1$ (or $k_2$), check whether the *other* root lies strictly inside $(k_1, k_2)$ — if yes, include that parameter value!'
  },
  {
    id: 'math-quadratic-18',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'Formula',
    front: 'Location of Roots (Case 6): What are the exact conditions for BOTH $k_1$ and $k_2$ ($k_1 < k_2$) to lie strictly between the roots ($\\alpha < k_1 < k_2 < \\beta$)?',
    back: 'Only two conditions are needed:\n1. $a \\cdot f(k_1) < 0$\n2. $a \\cdot f(k_2) < 0$\n\n(Again, $D > 0$ is automatically guaranteed!)'
  },
  {
    id: 'math-quadratic-19',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'Shortcut',
    front: 'State Newton\'s Sum Recurrence for a quadratic $ax^2 + bx + c = 0$ with roots $\\alpha, \\beta$ and $S_n = p\\alpha^n + q\\beta^n$.',
    back: '$$a S_n + b S_{n-1} + c S_{n-2} = 0$$\n\nWorks for ANY linear combination $S_n = p\\alpha^n + q\\beta^n$ (such as $\\alpha^n + \\beta^n$ or $\\alpha^n - \\beta^n$)! One of the single most frequently tested JEE Main shortcuts.'
  },
  {
    id: 'math-quadratic-20',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'Shortcut',
    front: 'State Newton\'s Sum Recurrence for a cubic $ax^3 + bx^2 + cx + d = 0$ with $S_n = \\alpha^n + \\beta^n + \\gamma^n$.',
    back: '$$a S_n + b S_{n-1} + c S_{n-2} + d S_{n-3} = 0 \\quad (n \\ge 3)$$\n\nWith initial values: $S_0 = 3$, $S_1 = -\\frac{b}{a}$, $S_2 = S_1^2 - \\frac{2c}{a}$.'
  },
  {
    id: 'math-quadratic-21',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'Formula',
    front: 'State Vieta\'s relations for a cubic equation $ax^3 + bx^2 + cx + d = 0$ with roots $\\alpha, \\beta, \\gamma$.',
    back: '- $\\alpha + \\beta + \\gamma = -\\frac{b}{a}$\n- $\\alpha\\beta + \\beta\\gamma + \\gamma\\alpha = \\frac{c}{a}$\n- $\\alpha\\beta\\gamma = -\\frac{d}{a}$\n\nUseful identities: $\\sum \\alpha^2 = (\\sum \\alpha)^2 - 2\\sum \\alpha\\beta$; $\\sum \\frac{1}{\\alpha} = -\\frac{c}{d}$.'
  },
  {
    id: 'math-quadratic-22',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'Formula',
    front: 'State Vieta\'s relations for a biquadratic $ax^4 + bx^3 + cx^2 + dx + e = 0$ with roots $\\alpha, \\beta, \\gamma, \\delta$.',
    back: '- $\\sum \\alpha = -\\frac{b}{a}$\n- $\\sum \\alpha\\beta = \\frac{c}{a}$\n- $\\sum \\alpha\\beta\\gamma = -\\frac{d}{a}$\n- $\\alpha\\beta\\gamma\\delta = \\frac{e}{a}$\n\nNote the alternating signs: $-, +, -, +$.'
  },
  {
    id: 'math-quadratic-23',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'Concept',
    front: 'State Descartes\' Rule of Signs for a real polynomial $P(x)$ of degree $n$.',
    back: '- Max number of **positive** real roots $\\le p$ (number of sign changes in coefficients of $P(x)$), and differs from $p$ by an even integer.\n- Max number of **negative** real roots $\\le q$ (number of sign changes in $P(-x)$).\n- Minimum number of **non-real** roots $\\ge n - (p + q)$ (excluding any $x=0$ roots).'
  },
  {
    id: 'math-quadratic-24',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'Concept',
    front: 'State the Rational Root Theorem for a polynomial $a_n x^n + \\dots + a_1 x + a_0 = 0$ with integer coefficients ($a_n, a_0 \\neq 0$).',
    back: 'If $\\frac{p}{q}$ (in lowest terms, $\\gcd(p,q)=1$) is a rational root, then:\n- $p$ divides the constant term $a_0$\n- $q$ divides the leading coefficient $a_n$\n\nSpecial case ($a_n = 1$, monic integer polynomial): every rational root MUST be an integer dividing $a_0$!'
  },
  {
    id: 'math-quadratic-25',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'JEE Trap',
    front: 'How do you find the range (max/min) of $y = \\frac{a_1x^2 + b_1x + c_1}{a_2x^2 + b_2x + c_2}$ ($x \\in \\mathbb{R}$), and what are the two classic JEE traps?',
    back: 'Method: Cross-multiply to get $(a_2y - a_1)x^2 + (b_2y - b_1)x + (c_2y - c_1) = 0$ and enforce $D_x \\ge 0$.\n\n**Two Traps:**\n1. Check $y = \\frac{a_1}{a_2}$ (where $x^2$ coeff vanishes) separately!\n2. If numerator & denominator share a common linear factor $(x - r)$, cancel it first and EXCLUDE the hole value $y_0 = \\lim_{x \\to r} y(x)$ from the range!'
  },
  {
    id: 'math-quadratic-26',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'Formula',
    front: 'What is the condition for $ax^2 + 2hxy + by^2 + 2gx + 2fy + c$ to resolve into two linear factors?',
    back: '$$\\Delta = \\begin{vmatrix} a & h & g \\\\ h & b & f \\\\ g & f & c \\end{vmatrix} = abc + 2fgh - af^2 - bg^2 - ch^2 = 0$$\n\n(For real linear factors, also require $h^2 \\ge ab$.)'
  },
  {
    id: 'math-quadratic-27',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'Shortcut',
    front: 'What shortcut immediately gives one root of a cubic $ax^3 + bx^2 + cx + d = 0$ if its roots are in AP, GP, or HP?',
    back: '- Roots in **AP** ($\\alpha-\\delta, \\alpha, \\alpha+\\delta$): middle root is $\\alpha = -\\frac{b}{3a}$ (plug into cubic!).\n- Roots in **GP** ($\\alpha/r, \\alpha, \\alpha r$): middle root is $\\alpha = \\left(-\\frac{d}{a}\\right)^{1/3}$ (condition: $ac^3 = b^3d$).\n- Roots in **HP**: replace $x \\to 1/x$ to get roots in AP, so middle root is $\\alpha = -\\frac{3d}{c}$.'
  },
  {
    id: 'math-quadratic-28',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'Shortcut',
    front: 'How do you solve a symmetric biquadratic (reciprocal equation) $ax^4 + bx^3 + cx^2 + bx + a = 0$?',
    back: 'Divide by $x^2$ ($x \\neq 0$):\n$$a\\left(x^2 + \\frac{1}{x^2}\\right) + b\\left(x + \\frac{1}{x}\\right) + c = 0$$\n\nSubstitute $t = x + \\frac{1}{x}$ (so $x^2 + \\frac{1}{x^2} = t^2 - 2$) to get $a(t^2 - 2) + bt + c = 0$.\nFor real roots $x$, require $|t| \\ge 2$!'
  },
  {
    id: 'math-quadratic-29',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'JEE Trap',
    front: 'How do you count real roots of a modulus quadratic $a|x|^2 + b|x| + c = 0$ (or $a(x-k)^2 + b|x-k| + c = 0$)?',
    back: 'Put $t = |x| \\ge 0$ and solve $at^2 + bt + c = 0$:\n- Each root $t > 0$ gives **2 real roots** ($x = \\pm t$)\n- A root $t = 0$ gives **1 real root** ($x = 0$)\n- Each root $t < 0$ gives **0 real roots**\n\nTrap: Do NOT forget that $t = 0$ gives 1 root, not 2, and negative $t$ must be rejected!'
  },
  {
    id: 'math-quadratic-30',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'JEE Trap',
    front: 'What is the exact equivalence for solving the radical equation $\\sqrt{f(x)} = g(x)$ without introducing extraneous roots?',
    back: '$$\\sqrt{f(x)} = g(x) \\iff f(x) = [g(x)]^2 \\quad \\text{AND} \\quad g(x) \\ge 0$$\n\n(Note: $f(x) \\ge 0$ is automatically implied by $f(x) = [g(x)]^2$.)\n**Trap:** Squaring introduces spurious solutions where $g(x) < 0$ — ALWAYS check $g(x) \\ge 0$!'
  },
  {
    id: 'math-quadratic-31',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'JEE Trap',
    front: 'What domain/sign checks are mandatory when solving exponential ($a\\cdot k^{2x} + b\\cdot k^x + c = 0$) or logarithmic quadratics?',
    back: '- Exponential: $t = k^x$ ($k > 0, k \\neq 1$) MUST satisfy $t > 0$; reject any $t \\le 0$.\n- Logarithmic: EVERY argument inside $\\log$ in the **original** equation must be $> 0$, and every base must be $> 0, \\neq 1$.\n- Remember: $\\log(x^2)$ has domain $x \\neq 0$, while $2\\log x$ has domain $x > 0$!'
  },
  {
    id: 'math-quadratic-32',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'Shortcut',
    front: 'If $\\alpha_1, \\alpha_2, \\dots, \\alpha_n$ are the roots of $P(x) = a_n x^n + \\dots + a_0 = 0$, how do you quickly evaluate $\\prod (k - \\alpha_j)$ and $\\prod (1 + \\alpha_j^2)$?',
    back: 'Use the factor identity $P(x) = a_n \\prod_{j=1}^n (x - \\alpha_j)$:\n- $\\prod_{j=1}^n (k - \\alpha_j) = \\frac{P(k)}{a_n}$\n- $\\prod_{j=1}^n (1 + \\alpha_j^2) = \\prod (i - \\alpha_j)(-i - \\alpha_j) = \\frac{P(i)\\,P(-i)}{a_n^2} = \\frac{|P(i)|^2}{a_n^2}$ (for real $P$).'
  },
  {
    id: 'math-quadratic-33',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'Formula',
    front: 'State the conditions on $a, b, c$ ($\\in \\mathbb{R}$) for $ax^2 + bx + c = 0$ to have: (i) both positive roots, (ii) both negative roots, (iii) opposite-sign roots, (iv) equal & opposite roots.',
    back: '- Both positive: $D \\ge 0,\\; -\\frac{b}{a} > 0,\\; \\frac{c}{a} > 0$\n- Both negative: $D \\ge 0,\\; -\\frac{b}{a} < 0,\\; \\frac{c}{a} > 0$\n- Opposite signs: $\\frac{c}{a} < 0$ (implies $D > 0$ automatically!)\n- Equal in magnitude & opposite in sign: $b = 0$ and $ac < 0$'
  },
  {
    id: 'math-quadratic-34',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'JEE Trap',
    front: 'What are the 3 golden rules of the Wavy Curve Method for solving rational inequalities $\\frac{P(x)}{Q(x)} \\ge 0$?',
    back: '1. Make all leading coefficients of linear factors $(x - r_i)^{n_i}$ positive; sign starts $+$ on the far right.\n2. Crossing an **odd** power root flips sign; crossing an **even** power root keeps sign UNCHANGED.\n3. **Trap:** NEVER cross-multiply by $Q(x)$, ALWAYS exclude roots of $Q(x)$ from the solution, and remember to INCLUDE isolated even-power roots of $P(x)$ if the inequality is $\\ge 0$ or $\\le 0$!'
  },
  {
    id: 'math-quadratic-35',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'Concept',
    front: 'If $\\frac{a}{n+1} + \\frac{b}{n} + \\dots + c = 0$, why is $ax^n + bx^{n-1} + \\dots + c = 0$ guaranteed to have a root in $(0, 1)$?',
    back: 'Consider the antiderivative $F(x) = \\frac{a}{n+1}x^{n+1} + \\frac{b}{n}x^n + \\dots + cx$.\n\nClearly $F(0) = 0$ and $F(1) = \\frac{a}{n+1} + \\frac{b}{n} + \\dots + c = 0$.\nBy **Rolle\'s Theorem**, $F\'(x) = ax^n + bx^{n-1} + \\dots + c = 0$ MUST have at least one real root in $(0, 1)$!'
  },
  {
    id: 'math-quadratic-36',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'Quadratic Equations',
    tag: 'Shortcut',
    front: 'How do you find the maximum and minimum of $f(x) = ax^2 + bx + c$ on a closed interval $[p, q]$?',
    back: 'Check ONLY these candidates:\n1. Endpoints $f(p)$ and $f(q)$\n2. Vertex value $f\\left(-\\frac{b}{2a}\\right) = -\\frac{D}{4a}$, **ONLY IF** $-\\frac{b}{2a} \\in [p, q]$!\n\nIf the vertex lies outside $[p, q]$, $f$ is strictly monotonic on $[p, q]$ so extrema occur strictly at $p$ and $q$.'
  },

  // =========================================================================
  // 3. COMPLEX NUMBERS (36 cards)
  // =========================================================================
  {
    id: 'math-complex-01',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'JEE Trap',
    front: 'What is the cyclic pattern of $i^n$, the sum of 4 consecutive powers of $i$, and the trap in $\\sqrt{a}\\sqrt{b} = \\sqrt{ab}$?',
    back: '- $i^{4k} = 1,\\; i^{4k+1} = i,\\; i^{4k+2} = -1,\\; i^{4k+3} = -i$.\n- Sum of any 4 consecutive powers: $i^n + i^{n+1} + i^{n+2} + i^{n+3} = 0$.\n- **JEE Trap:** $\\sqrt{a}\\sqrt{b} = \\sqrt{ab}$ is valid ONLY when at least one of $a, b$ is $\\ge 0$. When BOTH $a < 0, b < 0$: $\\sqrt{a}\\sqrt{b} = -\\sqrt{ab}$ (e.g., $\\sqrt{-2}\\sqrt{-3} = -\\sqrt{6}$!).'
  },
  {
    id: 'math-complex-02',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Concept',
    front: 'When are two complex numbers equal, and when is an inequality like $z_1 > z_2$ meaningful?',
    back: '- $x_1 + iy_1 = x_2 + iy_2 \\iff x_1 = x_2$ AND $y_1 = y_2$ (assuming $x_k, y_k \\in \\mathbb{R}$).\n- Complex numbers are **NOT ordered**: $z_1 > z_2$ is meaningless unless $\\text{Im}(z_1) = \\text{Im}(z_2) = 0$ (both purely real). However, $|z_1| > |z_2|$ IS meaningful.'
  },
  {
    id: 'math-complex-03',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Formula',
    front: 'List the core conjugate $\\bar{z}$ identities and the algebraic conditions for $z$ to be purely real or purely imaginary.',
    back: '- $z + \\bar{z} = 2\\,\\text{Re}(z)$, $\\;z - \\bar{z} = 2i\\,\\text{Im}(z)$, $\\;z\\bar{z} = |z|^2$\n- $\\overline{z_1 \\pm z_2} = \\bar{z}_1 \\pm \\bar{z}_2$, $\\;\\overline{z_1 z_2} = \\bar{z}_1 \\bar{z}_2$, $\\;\\overline{(z_1/z_2)} = \\bar{z}_1/\\bar{z}_2$, $\\;\\overline{z^n} = (\\bar{z})^n$\n- Purely real $\\iff z = \\bar{z}$\n- Purely imaginary $\\iff z + \\bar{z} = 0$ ($z \\neq 0$)'
  },
  {
    id: 'math-complex-04',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Formula',
    front: 'State the key modulus $|z|$ identities and the expansion of $|z_1 \\pm z_2|^2$.',
    back: '- $|z_1 z_2| = |z_1||z_2|$, $\\;|z_1/z_2| = |z_1|/|z_2|$, $\\;|z^n| = |z|^n$, $\\;|z| = |\\bar{z}| = |-z|$\n- $|z_1 + z_2|^2 = |z_1|^2 + |z_2|^2 + 2\\,\\text{Re}(z_1 \\bar{z}_2) = |z_1|^2 + |z_2|^2 + 2|z_1||z_2|\\cos(\\theta_1 - \\theta_2)$\n- $|z_1 - z_2|^2 = |z_1|^2 + |z_2|^2 - 2\\,\\text{Re}(z_1 \\bar{z}_2)$'
  },
  {
    id: 'math-complex-05',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Formula',
    front: 'State the Triangle Inequality for complex numbers and the exact conditions for equality.',
    back: '$$\\big||z_1| - |z_2|\\big| \\le |z_1 \\pm z_2| \\le |z_1| + |z_2|$$\n\n- $|z_1 + z_2| = |z_1| + |z_2| \\iff \\arg(z_1) = \\arg(z_2)$ (same ray from origin, $z_1 = k z_2, k \\ge 0$)\n- $|z_1 - z_2| = |z_1| + |z_2| \\iff |\\arg(z_1) - \\arg(z_2)| = \\pi$ (opposite rays)'
  },
  {
    id: 'math-complex-06',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Shortcut',
    front: 'If $|z - z_1| = r$, what are the maximum and minimum values of $|z - z_2|$? What if $|z - z_1| \\le r$?',
    back: 'Let $d = |z_1 - z_2|$ (distance between center $z_1$ and point $z_2$).\n\n- On the circle $|z - z_1| = r$: $\\max = d + r$, $\\min = |d - r|$.\n- Inside the disk $|z - z_1| \\le r$: $\\max = d + r$, $\\min = \\max(0,\\; d - r)$ (zero if $z_2$ lies inside the disk!).'
  },
  {
    id: 'math-complex-07',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Formula',
    front: 'State the Parallelogram Law for complex numbers $z_1, z_2$ and its geometric meaning.',
    back: '$$|z_1 + z_2|^2 + |z_1 - z_2|^2 = 2\\left(|z_1|^2 + |z_2|^2\\right)$$\n\nMeaning: In a parallelogram with adjacent sides $z_1, z_2$, the sum of squares of the two diagonals equals the sum of squares of all four sides.\n\nCorollary: $|z_1 + z_2| = |z_1 - z_2| \\iff \\text{Re}(z_1\\bar{z}_2) = 0 \\iff z_1 \\perp z_2$ (rectangle!).'
  },
  {
    id: 'math-complex-08',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Formula',
    front: 'How do you find the Principal Argument $\\text{Arg}(z) \\in (-\\pi, \\pi]$ of $z = x + iy$ in each of the 4 quadrants?',
    back: 'Let $\\alpha = \\tan^{-1}\\left|\\frac{y}{x}\\right| \\in \\left(0, \\frac{\\pi}{2}\\right)$:\n- Q1 ($x>0, y>0$): $\\theta = \\alpha$\n- Q2 ($x<0, y>0$): $\\theta = \\pi - \\alpha$\n- Q3 ($x<0, y<0$): $\\theta = -(\\pi - \\alpha) = \\alpha - \\pi$\n- Q4 ($x>0, y<0$): $\\theta = -\\alpha$\n- Negative real axis ($x<0, y=0$): $\\theta = +\\pi$ (NOT $-\\pi$); $\\arg(0)$ is **undefined**!'
  },
  {
    id: 'math-complex-09',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'JEE Trap',
    front: 'Why is $\\text{Arg}(z_1 z_2) = \\text{Arg}(z_1) + \\text{Arg}(z_2)$ NOT always true for principal arguments?',
    back: 'Because $\\text{Arg}(z_1) + \\text{Arg}(z_2)$ may fall outside $(-\\pi, \\pi]$!\n\nExact rule:\n$$\\text{Arg}(z_1 z_2) = \\text{Arg}(z_1) + \\text{Arg}(z_2) + 2k\\pi, \\quad k \\in \\{-1, 0, 1\\}$$\n\nExample: $z_1 = z_2 = -1 \\implies \\text{Arg}(-1) = \\pi$, so $\\text{Arg}(z_1)+\\text{Arg}(z_2) = 2\\pi$, while $\\text{Arg}(1) = 0$ ($k = -1$). Also $\\text{Arg}(\\bar{z}) = -\\text{Arg}(z)$ fails for negative real $z$!'
  },
  {
    id: 'math-complex-10',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Diagram',
    front: 'Write the Polar and Euler forms of $z$, and express $\\cos\\theta$ and $\\sin\\theta$ in terms of $e^{i\\theta}$.',
    back: 'Polar / Euler form: $z = r(\\cos\\theta + i\\sin\\theta) = re^{i\\theta}$ where $r = |z|, \\theta = \\arg(z)$.\n\nEuler identities:\n$$\\cos\\theta = \\frac{e^{i\\theta} + e^{-i\\theta}}{2}, \\qquad \\sin\\theta = \\frac{e^{i\\theta} - e^{-i\\theta}}{2i}$$\n\nShortcut: $1 + e^{i\\theta} = 2\\cos\\frac{\\theta}{2}\\,e^{i\\theta/2}$ and $1 - e^{i\\theta} = -2i\\sin\\frac{\\theta}{2}\\,e^{i\\theta/2}$.',
    diagram: 'math-argand-plane'
  },
  {
    id: 'math-complex-11',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Shortcut',
    front: 'What is the killer algebraic trick for unimodular complex numbers ($|z| = 1$), and what is $\\left|\\frac{z_1 - z_2}{1 - \\bar{z}_1 z_2}\\right|$ when $|z_1| = 1$ or $|z_2| = 1$?',
    back: 'If $|z| = 1 \\implies z\\bar{z} = 1 \\implies \\bar{z} = \\frac{1}{z}$!\n\nConsequences:\n- If $|z_1| = 1$ OR $|z_2| = 1$ (and $z_1 \\neq z_2$): $\\left|\\frac{z_1 - z_2}{1 - \\bar{z}_1 z_2}\\right| = 1$ ALWAYS!\n- If $|z_1| = |z_2| = |z_3| = 1$: $|z_1 + z_2 + z_3| = \\left|\\frac{1}{z_1} + \\frac{1}{z_2} + \\frac{1}{z_3}\\right| = |z_1z_2 + z_2z_3 + z_3z_1|$.'
  },
  {
    id: 'math-complex-12',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'JEE Trap',
    front: 'State De Moivre\'s Theorem and the classic trap in evaluating $(\\sin\\theta + i\\cos\\theta)^n$.',
    back: 'For $n \\in \\mathbb{Z}$: $(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$.\n\n**JEE Trap:** $(\\sin\\theta + i\\cos\\theta)^n \\neq \\sin(n\\theta) + i\\cos(n\\theta)$!\nConvert first:\n$$\\sin\\theta + i\\cos\\theta = \\cos\\left(\\frac{\\pi}{2} - \\theta\\right) + i\\sin\\left(\\frac{\\pi}{2} - \\theta\\right) = i(\\cos\\theta - i\\sin\\theta)$$\nSo $(\\sin\\theta + i\\cos\\theta)^n = \\cos n\\left(\\frac{\\pi}{2}-\\theta\\right) + i\\sin n\\left(\\frac{\\pi}{2}-\\theta\\right)$.'
  },
  {
    id: 'math-complex-13',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Formula',
    front: 'How do you find all $n$ distinct $n$-th roots of $z = re^{i\\theta}$, and what geometric shape do they form?',
    back: '$$z_k = r^{1/n} \\exp\\left(i\\frac{\\theta + 2k\\pi}{n}\\right), \\qquad k = 0, 1, 2, \\dots, n - 1$$\n\nGeometry: They form the vertices of a **regular $n$-gon** inscribed in the circle $|w| = r^{1/n}$ centered at the origin. Their sum is always $0$ (for $n \\ge 2$).'
  },
  {
    id: 'math-complex-14',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Formula',
    front: 'What is the direct formula for the square roots of a complex number $z = a + ib$ ($b \\neq 0$)?',
    back: '$$\\sqrt{a + ib} = \\pm\\left(\\sqrt{\\frac{|z| + a}{2}} + i\\,\\text{sgn}(b)\\sqrt{\\frac{|z| - a}{2}}\\right)$$\n\nwhere $|z| = \\sqrt{a^2 + b^2}$, and the sign between real & imaginary parts matches the sign of $b$.\nQuick check: $\\sqrt{i} = \\pm\\frac{1+i}{\\sqrt{2}}$, $\\sqrt{-i} = \\pm\\frac{1-i}{\\sqrt{2}}$.'
  },
  {
    id: 'math-complex-15',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Formula',
    front: 'List all essential properties of the cube roots of unity $1, \\omega, \\omega^2$.',
    back: '- $\\omega = \\frac{-1 + i\\sqrt{3}}{2} = e^{i2\\pi/3}$, $\\;\\omega^2 = \\frac{-1 - i\\sqrt{3}}{2} = \\bar{\\omega} = \\frac{1}{\\omega}$\n- $\\omega^3 = 1$ and $1 + \\omega + \\omega^2 = 0$\n- Power sum:\n$$1 + \\omega^n + \\omega^{2n} = \\begin{cases} 3, & \\text{if } n \\text{ is a multiple of } 3 \\\\ 0, & \\text{otherwise} \\end{cases}$$\n- Geometry: Vertices of an equilateral triangle of side $\\sqrt{3}$ on the unit circle.'
  },
  {
    id: 'math-complex-16',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Shortcut',
    front: 'Write the high-yield algebraic factorizations using $\\omega$ (cube root of unity).',
    back: '- $x^2 + x + 1 = (x - \\omega)(x - \\omega^2)$\n- $x^2 - x + 1 = (x + \\omega)(x + \\omega^2)$\n- $a^2 + ab + b^2 = (a - b\\omega)(a - b\\omega^2)$\n- $a^3 + b^3 + c^3 - 3abc = (a + b + c)(a + b\\omega + c\\omega^2)(a + b\\omega^2 + c\\omega)$\n- Also note: $\\left(\\frac{1 + i\\sqrt{3}}{2}\\right) = -\\omega^2$ and $\\left(\\frac{1 - i\\sqrt{3}}{2}\\right) = -\\omega$!'
  },
  {
    id: 'math-complex-17',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Formula',
    front: 'For the $n$-th roots of unity $1, \\alpha, \\alpha^2, \\dots, \\alpha^{n-1}$ ($\\alpha = e^{i2\\pi/n}$), what are their sum, product, and sum of $p$-th powers?',
    back: '- Sum: $1 + \\alpha + \\alpha^2 + \\dots + \\alpha^{n-1} = 0$ ($n \\ge 2$)\n- Product: $1 \\cdot \\alpha \\cdot \\alpha^2 \\cdots \\alpha^{n-1} = (-1)^{n-1}$\n- Sum of $p$-th powers:\n$$\\sum_{k=0}^{n-1} (\\alpha^k)^p = \\begin{cases} n, & \\text{if } n \\mid p \\\\ 0, & \\text{if } n \\nmid p \\end{cases}$$'
  },
  {
    id: 'math-complex-18',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Shortcut',
    front: 'If $1, \\alpha, \\alpha^2, \\dots, \\alpha^{n-1}$ are the $n$-th roots of unity, what are $\\prod_{k=1}^{n-1}(1 - \\alpha^k)$ and $\\prod_{k=1}^{n-1}\\sin\\left(\\frac{k\\pi}{n}\\right)$?',
    back: 'Since $\\frac{z^n - 1}{z - 1} = 1 + z + \\dots + z^{n-1} = \\prod_{k=1}^{n-1}(z - \\alpha^k)$, put $z = 1$:\n$$\\prod_{k=1}^{n-1} (1 - \\alpha^k) = n$$\n\nTaking moduli ($|1 - e^{i2k\\pi/n}| = 2\\sin\\frac{k\\pi}{n}$):\n$$\\prod_{k=1}^{n-1} \\sin\\left(\\frac{k\\pi}{n}\\right) = \\frac{n}{2^{n-1}}$$'
  },
  {
    id: 'math-complex-19',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Diagram',
    front: 'State the Rotation Theorem (Coni\'s Formula) when vector $\\overrightarrow{AB}$ (from $z_1$ to $z_2$) is rotated anticlockwise by angle $\\theta$ about $z_1$ to reach $z_3$.',
    back: '$$\\frac{z_3 - z_1}{z_2 - z_1} = \\frac{|z_3 - z_1|}{|z_2 - z_1|}\\, e^{i\\theta}$$\n\n- Special case (equal lengths, $\\theta = \\pi/2$): $z_3 - z_1 = i(z_2 - z_1)$ (anticlockwise) or $-i(z_2 - z_1)$ (clockwise).\n- Equilateral triangle: $z_3 - z_1 = (z_2 - z_1) e^{\\pm i\\pi/3}$.',
    frontDiagram: 'math-argand-plane'
  },
  {
    id: 'math-complex-20',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Formula',
    front: 'Write the section formula, centroid, and parallelogram condition in the Argand plane.',
    back: '- Point dividing segment $z_1 z_2$ internally in ratio $m:n$: $z = \\frac{mz_2 + nz_1}{m + n}$ (externally: $\\frac{mz_2 - nz_1}{m - n}$).\n- Centroid of $\\triangle(z_1, z_2, z_3)$: $G = \\frac{z_1 + z_2 + z_3}{3}$.\n- $z_1, z_2, z_3, z_4$ (in cyclic order) form a parallelogram $\\iff z_1 + z_3 = z_2 + z_4$ (midpoints of diagonals coincide).'
  },
  {
    id: 'math-complex-21',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Formula',
    front: 'What are the center and radius of the circle $|z - z_0| = r$ and the general complex circle $z\\bar{z} + a\\bar{z} + \\bar{a}z + b = 0$ ($b \\in \\mathbb{R}$)?',
    back: '- $|z - z_0| = r$: center $= z_0$, radius $= r$.\n- $z\\bar{z} + a\\bar{z} + \\bar{a}z + b = 0$ ($b \\in \\mathbb{R}$):\nRewrite as $|z + a|^2 = |a|^2 - b$.\n  - Center $= -a$\n  - Radius $= \\sqrt{|a|^2 - b}$ (real circle iff $|a|^2 - b \\ge 0$).'
  },
  {
    id: 'math-complex-22',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Formula',
    front: 'Write the equation of the circle having the segment joining $z_1$ and $z_2$ as its diameter.',
    back: 'Three equivalent forms:\n1. $(z - z_1)(\\bar{z} - \\bar{z}_2) + (\\bar{z} - \\bar{z}_1)(z - z_2) = 0$\n2. $|z - z_1|^2 + |z - z_2|^2 = |z_1 - z_2|^2$\n3. $\\text{Re}\\left(\\frac{z - z_1}{z - z_2}\\right) = 0$ (excluding $z = z_2$)'
  },
  {
    id: 'math-complex-23',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Concept',
    front: 'What locus does $|z - z_1| = |z - z_2|$ represent, and what is the general equation of a straight line in the Argand plane?',
    back: '- $|z - z_1| = |z - z_2|$: **perpendicular bisector** of the segment joining $z_1$ and $z_2$.\n- General straight line: $\\bar{a}z + a\\bar{z} + b = 0$ ($a \\in \\mathbb{C}\\setminus\\{0\\},\\; b \\in \\mathbb{R}$).\n- Complex slope of line $\\bar{a}z + a\\bar{z} + b = 0$ is $-\\frac{a}{\\bar{a}}$; two lines with complex slopes $\\mu_1, \\mu_2$ are parallel iff $\\mu_1 = \\mu_2$ and perpendicular iff $\\mu_1 + \\mu_2 = 0$!'
  },
  {
    id: 'math-complex-24',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Concept',
    front: 'What locus does $\\left|\\frac{z - z_1}{z - z_2}\\right| = k$ ($k > 0$) represent in the Argand plane?',
    back: '- If $k = 1$: **perpendicular bisector** of segment $z_1 z_2$.\n- If $k > 0, k \\neq 1$: **Apollonius Circle** whose diameter endpoints divide segment $z_1 z_2$ internally and externally in the ratio $k : 1$.\n  - Center $= \\frac{z_1 - k^2 z_2}{1 - k^2}$, Radius $= \\frac{k|z_1 - z_2|}{|1 - k^2|}$.'
  },
  {
    id: 'math-complex-25',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Concept',
    front: 'Classify all possible loci of $|z - z_1| + |z - z_2| = 2a$ ($a > 0$) depending on $2a$ vs $|z_1 - z_2|$.',
    back: '- $2a > |z_1 - z_2|$: **Ellipse** with foci $z_1, z_2$, major axis $2a$, eccentricity $e = \\frac{|z_1 - z_2|}{2a}$.\n- $2a = |z_1 - z_2|$: **Closed line segment** joining $z_1$ and $z_2$.\n- $2a < |z_1 - z_2|$: **Empty set** (no locus, violates triangle inequality!).'
  },
  {
    id: 'math-complex-26',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Concept',
    front: 'Classify all possible loci of $\\big||z - z_1| - |z - z_2|\\big| = 2a$ ($a \\ge 0$) depending on $2a$ vs $|z_1 - z_2|$.',
    back: '- $0 < 2a < |z_1 - z_2|$: **Hyperbola** with foci $z_1, z_2$, transverse axis $2a$, eccentricity $e = \\frac{|z_1 - z_2|}{2a}$.\n- $2a = |z_1 - z_2|$: **Two opposite rays** along line $z_1 z_2$ excluding the open segment $(z_1, z_2)$.\n- $2a = 0$: **Perpendicular bisector** of $z_1 z_2$.\n- $2a > |z_1 - z_2|$: **Empty set** (no locus).'
  },
  {
    id: 'math-complex-27',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Graph',
    front: 'What exact locus does $\\arg(z - z_0) = \\alpha$ represent, and what point is EXCLUDED?',
    back: 'It represents an **open ray** starting from $z_0$ inclined at angle $\\alpha$ to the positive real axis.\n\n**Crucial Trap:** The starting point $z = z_0$ itself is **EXCLUDED** because $\\arg(0)$ is undefined! (And it is a single ray, NOT a full straight line.)'
  },
  {
    id: 'math-complex-28',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Graph',
    front: 'Classify the locus of $\\arg\\left(\\frac{z - z_1}{z - z_2}\\right) = \\theta$ for $\\theta \\in (-\\pi, \\pi]$.',
    back: 'Points $z_1, z_2$ are excluded.\n- $\\theta = \\pm \\frac{\\pi}{2}$: **Semicircle** on diameter $z_1 z_2$ (only ONE side depending on sign of $\\theta$!).\n- $0 < |\\theta| < \\frac{\\pi}{2}$: **Major circular arc** joining $z_1, z_2$.\n- $\\frac{\\pi}{2} < |\\theta| < \\pi$: **Minor circular arc** joining $z_1, z_2$.\n- $\\theta = \\pi$: Open **line segment** joining $z_1$ and $z_2$.\n- $\\theta = 0$: Line $z_1 z_2$ **minus** the closed segment $[z_1, z_2]$ (two external rays).'
  },
  {
    id: 'math-complex-29',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Formula',
    front: 'State the algebraic conditions for $z_1, z_2, z_3$ to be the vertices of an equilateral triangle.',
    back: 'Equivalent conditions:\n1. $z_1^2 + z_2^2 + z_3^2 = z_1z_2 + z_2z_3 + z_3z_1$\n2. $\\frac{1}{z_1 - z_2} + \\frac{1}{z_2 - z_3} + \\frac{1}{z_3 - z_1} = 0$\n3. $(z_1 - z_2) + \\omega(z_2 - z_3) + \\omega^2(z_3 - z_1) = 0$ (for appropriate orientation)\n\nIf the circumcenter is the origin: $|z_1| = |z_2| = |z_3|$ AND $z_1 + z_2 + z_3 = 0$!'
  },
  {
    id: 'math-complex-30',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Formula',
    front: 'Write the determinant formula for the area of $\\triangle(z_1, z_2, z_3)$ and the collinearity condition in the Argand plane.',
    back: 'Area:\n$$\\Delta = \\frac{1}{4}\\left|\\begin{vmatrix} z_1 & \\bar{z}_1 & 1 \\\\ z_2 & \\bar{z}_2 & 1 \\\\ z_3 & \\bar{z}_3 & 1 \\end{vmatrix}\\right|$$\n(Note: $\\frac{i}{4}\\det$ gives signed area for anticlockwise orientation.)\n\nCollinearity: determinant $= 0 \\iff \\frac{z_3 - z_1}{z_2 - z_1}$ is purely real.'
  },
  {
    id: 'math-complex-31',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Shortcut',
    front: 'What are the areas of the triangles formed by: (i) $0, z, iz$, (ii) $z, iz, z + iz$, and (iii) $z, \\omega z, \\omega^2 z$?',
    back: '- $(0, z, iz)$: right isosceles triangle, Area $= \\frac{1}{2}|z|^2$.\n- $(z, iz, z + iz)$: right isosceles triangle (translate by $-z$ to get $0, (i-1)z, iz$), Area $= \\frac{1}{2}|z|^2$.\n- $(z, \\omega z, \\omega^2 z)$: equilateral triangle of side $\\sqrt{3}|z|$, Area $= \\frac{3\\sqrt{3}}{4}|z|^2$.'
  },
  {
    id: 'math-complex-32',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Shortcut',
    front: 'If the circumcenter of $\\triangle(z_1, z_2, z_3)$ is at the origin ($|z_1| = |z_2| = |z_3| = R$), what is its orthocenter $H$?',
    back: '$$H = z_1 + z_2 + z_3$$\n\nProof: On the Euler line, centroid $G$ divides circumcenter $O(0)$ and orthocenter $H$ in ratio $1 : 2$, so $G = \\frac{2(0) + 1(H)}{3} \\implies H = 3G = z_1 + z_2 + z_3$!'
  },
  {
    id: 'math-complex-33',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Formula',
    front: 'What is the cross-ratio condition for four non-collinear points $z_1, z_2, z_3, z_4$ to be concyclic?',
    back: '$$\\frac{(z_1 - z_3)(z_2 - z_4)}{(z_1 - z_4)(z_2 - z_3)} \\in \\mathbb{R}$$\n\n(Geometrically, angles subtended by chord $z_1 z_2$ at $z_3$ and $z_4$ are equal or supplementary, so the difference of arguments is $0$ or $\\pi$.)'
  },
  {
    id: 'math-complex-34',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Shortcut',
    front: 'How is the complex logarithm defined, and what is the value of $i^i$?',
    back: '$\\text{Ln}(z) = \\ln|z| + i\\,\\text{Arg}(z)$ (general: $+ 2k\\pi i$).\n\nSince $i = e^{i\\pi/2}$ (principal):\n$$i^i = \\left(e^{i\\pi/2}\\right)^i = e^{i^2 \\pi/2} = e^{-\\pi/2}$$\n\nSurprising JEE fact: $i^i$ is **purely real** (general values $e^{-\\pi/2 - 2k\\pi}$, $k \\in \\mathbb{Z}$)!'
  },
  {
    id: 'math-complex-35',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'JEE Trap',
    front: 'How many complex solutions does the equation $z^n = \\bar{z}$ ($n \\in \\mathbb{N}, n \\ge 2$) have?',
    back: 'Take modulus on both sides: $|z|^n = |z| \\implies |z|(|z|^{n-1} - 1) = 0$.\n1. $|z| = 0 \\implies z = 0$ (**1 solution** — students often forget this!)\n2. $|z| = 1 \\implies \\bar{z} = \\frac{1}{z} \\implies z^{n+1} = 1$ (**$n + 1$ solutions**).\n\nTotal solutions $= n + 2$! (Similarly $z^n + \\bar{z} = 0$ also has $n + 2$ solutions.)'
  },
  {
    id: 'math-complex-36',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'Complex Numbers',
    tag: 'Formula',
    front: 'What are the perpendicular distance and reflection of point $z_0$ across the straight line $\\bar{a}z + a\\bar{z} + b = 0$ ($b \\in \\mathbb{R}$)?',
    back: '- Perpendicular distance:\n$$d = \\frac{|\\bar{a}z_0 + a\\bar{z}_0 + b|}{2|a|}$$\n- Mirror image $z_1$ of $z_0$ in the line satisfies:\n$$\\bar{a}z_1 + a\\bar{z}_0 + b = 0 \\implies z_1 = -\\frac{a\\bar{z}_0 + b}{\\bar{a}}$$'
  },

  // =========================================================================
  // 4. SEQUENCES & SERIES (AP, GP, AGP) (36 cards)
  // =========================================================================
  {
    id: 'math-seq-01',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Formula',
    front: 'State the $n$-th term, sum of $n$ terms, and equidistant pairing property of an AP.',
    back: '- $a_n = a + (n - 1)d$ (linear in $n$; coeff of $n$ is $d$)\n- $S_n = \\frac{n}{2}[2a + (n - 1)d] = \\frac{n}{2}(a + l)$\n- Equidistant sum: $a_p + a_q = a_r + a_s$ whenever $p + q = r + s$ (in particular $a_1 + a_n = a_2 + a_{n-1} = \\dots$)'
  },
  {
    id: 'math-seq-02',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'JEE Trap',
    front: 'If $S_n = An^2 + Bn + C$, how do you find $a_n$, and what is the JEE Trap when $C \\neq 0$?',
    back: 'Always use $a_1 = S_1$ and $a_n = S_n - S_{n-1}$ (for $n \\ge 2$).\n- If $C = 0$: $S_n = An^2 + Bn$ is a TRUE AP from $n=1$ with $d = 2A$, $a_1 = A + B$, $a_n = 2An + (B - A)$.\n- **JEE Trap:** If $C \\neq 0$, then $a_1 = A + B + C$, while $a_n = 2An + B - A$ for $n \\ge 2$ — so the sequence is an AP ONLY from the **2nd term** onwards!'
  },
  {
    id: 'math-seq-03',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Shortcut',
    front: 'If the ratio of sums of $n$ terms of two APs is $\\frac{S_n}{S\'_n} = f(n)$, how do you instantaneously get $\\frac{a_n}{a\'_n}$ (and vice versa)?',
    back: '- Given $\\frac{S_n}{S\'_n} = f(n) \\implies \\frac{a_n}{a\'_n} = f(2n - 1)$ (replace $n \\to 2n - 1$!).\n- Given $\\frac{a_n}{a\'_n} = g(n) \\implies \\frac{S_n}{S\'_n} = g\\left(\\frac{n + 1}{2}\\right)$ (replace $n \\to \\frac{n+1}{2}$!).\n\nProof: $\\frac{S_{2n-1}}{S\'_{2n-1}} = \\frac{2a + (2n-2)d}{2a\' + (2n-2)d\'} = \\frac{a + (n-1)d}{a\' + (n-1)d\'} = \\frac{a_n}{a\'_n}$.'
  },
  {
    id: 'math-seq-04',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Shortcut',
    front: 'What is the smartest symmetric choice of 3, 4, or 5 terms in AP (when sum is given) and in GP (when product is given)?',
    back: '**AP (sum given):**\n- 3 terms: $a-d,\\; a,\\; a+d$\n- 4 terms: $a-3d,\\; a-d,\\; a+d,\\; a+3d$ (common diff $= 2d$!)\n- 5 terms: $a-2d,\\; a-d,\\; a,\\; a+d,\\; a+2d$\n\n**GP (product given):**\n- 3 terms: $\\frac{a}{r},\\; a,\\; ar$\n- 4 terms: $\\frac{a}{r^3},\\; \\frac{a}{r},\\; ar,\\; ar^3$ (common ratio $= r^2$!)'
  },
  {
    id: 'math-seq-05',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Formula',
    front: 'If $n$ Arithmetic Means $A_1, A_2, \\dots, A_n$ are inserted between $a$ and $b$, what are $d$, $A_k$, and $\\sum_{k=1}^n A_k$?',
    back: '- Common difference: $d = \\frac{b - a}{n + 1}$\n- $k$-th AM: $A_k = a + k\\left(\\frac{b - a}{n + 1}\\right)$\n- Sum of all $n$ AMs: $\\sum_{k=1}^n A_k = n\\left(\\frac{a + b}{2}\\right) = n \\times (\\text{single AM of } a, b)$'
  },
  {
    id: 'math-seq-06',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Shortcut',
    front: 'How do you find all common terms of two APs with common differences $d_1$ and $d_2$?',
    back: 'The common terms themselves form an AP with:\n- First term $A$: smallest common term found by listing a few terms of both APs.\n- Common difference $D = \\text{LCM}(d_1, d_2)$.\n- Last common term $\\le \\min(\\text{last term of AP}_1,\\; \\text{last term of AP}_2)$.'
  },
  {
    id: 'math-seq-07',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Concept',
    front: 'For a decreasing AP ($a > 0, d < 0$), for which value(s) of $n$ is $S_n$ maximum?',
    back: 'Find the largest $n$ such that $a_n \\ge 0$ (i.e., $a + (n-1)d \\ge 0$).\n\n- If $a_k > 0$ and $a_{k+1} < 0$: unique max at $n = k$.\n- If $a_k = 0$: **BOTH** $S_{k-1}$ and $S_k$ attain the exact same maximum value!'
  },
  {
    id: 'math-seq-08',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'JEE Trap',
    front: 'State the $n$-th term and finite sum $S_n$ of a GP, and the variable-$r$ trap.',
    back: '- $a_n = ar^{n-1}$\n- Finite sum:\n$$S_n = \\begin{cases} \\frac{a(r^n - 1)}{r - 1}, & r \\neq 1 \\\\ na, & r = 1 \\end{cases}$$\n\n**JEE Trap:** When $r$ involves a variable (e.g., $r = x$ or $\\cos\\theta$), NEVER divide by $r - 1$ without separately checking the case $r = 1$!'
  },
  {
    id: 'math-seq-09',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Formula',
    front: 'When does an infinite GP converge, what is its sum $S_\\infty$, and what if each term equals $k$ times the sum of all succeeding terms?',
    back: '- Converges iff $|r| < 1$ ($-1 < r < 1$): $S_\\infty = \\frac{a}{1 - r}$.\n- If $a_n = k(a_{n+1} + a_{n+2} + \\dots)$:\n$$a r^{n-1} = k\\frac{a r^n}{1 - r} \\implies 1 - r = kr \\implies r = \\frac{1}{k + 1}$$'
  },
  {
    id: 'math-seq-10',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Shortcut',
    front: 'Write the shortcut formulas for recurring decimals ($0.a\\overline{bc}$) and repunit sums $k + kk + kkk + \\dots$ ($n$ terms).',
    back: '- Recurring decimal: $0.a\\overline{bc} = \\frac{abc - a}{990}$ (one $9$ per repeating digit, one $0$ per non-repeating decimal digit).\n- Repunit sum ($k \\in \\{1,\\dots,9\\}$):\n$$S_n = k + kk + \\dots + \\underbrace{k\\dots k}_{n} = \\frac{k}{9}\\left[\\frac{10(10^n - 1)}{9} - n\\right]$$'
  },
  {
    id: 'math-seq-11',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Formula',
    front: 'If $n$ Geometric Means $G_1, G_2, \\dots, G_n$ are inserted between $a > 0$ and $b > 0$, what are $r$, $G_k$, and $\\prod_{k=1}^n G_k$?',
    back: '- Common ratio: $r = \\left(\\frac{b}{a}\\right)^{\\frac{1}{n+1}}$\n- $k$-th GM: $G_k = a\\left(\\frac{b}{a}\\right)^{\\frac{k}{n+1}}$\n- Product of all $n$ GMs: $\\prod_{k=1}^n G_k = (\\sqrt{ab})^n = (\\text{single GM of } a, b)^n$'
  },
  {
    id: 'math-seq-12',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Shortcut',
    front: 'What is the product $P_n$ of the first $n$ terms of a GP in terms of first & last terms (or middle term)?',
    back: '$$P_n = (a_1 a_n)^{n/2} = (a_k a_{n+1-k})^{n/2}$$\n\n- If $n = 2m + 1$ (odd), $P_n = (a_{m+1})^n = (\\text{middle term})^n$!\n- Example: If 5th term of a GP is $2$, product of first 9 terms $= 2^9 = 512$!'
  },
  {
    id: 'math-seq-13',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Formula',
    front: 'Define Harmonic Progression (HP), Harmonic Mean (HM) of $a, b$, and how to insert $n$ HMs between $a$ and $b$.',
    back: '- $a_1, a_2, \\dots, a_n$ (all non-zero) are in HP $\\iff \\frac{1}{a_1}, \\frac{1}{a_2}, \\dots, \\frac{1}{a_n}$ are in AP.\n- Single HM of $a, b$: $H = \\frac{2ab}{a + b}$.\n- $n$ HMs: $\\frac{1}{H_k} = \\frac{1}{a} + k\\cdot \\frac{\\frac{1}{b} - \\frac{1}{a}}{n + 1} \\implies H_k = \\frac{(n+1)ab}{nb + a + k(a - b)}$.\n- Note: There is NO general closed-form sum formula for an HP!'
  },
  {
    id: 'math-seq-14',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Formula',
    front: 'How are the AM ($A$), GM ($G$), and HM ($H$) of two positive real numbers $a, b$ related, and what quadratic has $a, b$ as roots?',
    back: '- $A = \\frac{a+b}{2}$, $\\;G = \\sqrt{ab}$, $\\;H = \\frac{2ab}{a+b}$\n- $G^2 = AH$ (i.e., $A, G, H$ are in GP!)\n- $A \\ge G \\ge H$ (equality iff $a = b$)\n- Quadratic with roots $a, b$: $x^2 - 2Ax + G^2 = 0 \\implies a, b = A \\pm \\sqrt{A^2 - G^2}$.'
  },
  {
    id: 'math-seq-15',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Formula',
    front: 'State the general AM $\\ge$ GM $\\ge$ HM inequality for $n$ positive real numbers $x_1, x_2, \\dots, x_n$.',
    back: '$$\\frac{x_1 + x_2 + \\dots + x_n}{n} \\ge (x_1 x_2 \\cdots x_n)^{1/n} \\ge \\frac{n}{\\frac{1}{x_1} + \\frac{1}{x_2} + \\dots + \\frac{1}{x_n}}$$\n\nEquality holds iff $x_1 = x_2 = \\dots = x_n$.\nUseful corollary: $(x_1+\\dots+x_n)\\left(\\frac{1}{x_1}+\\dots+\\frac{1}{x_n}\\right) \\ge n^2$.'
  },
  {
    id: 'math-seq-16',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Shortcut',
    front: 'State the Weighted AM-GM inequality and the splitting shortcut to maximize $x^p y^q$ given $ax + by = c$ ($x, y > 0$).',
    back: 'Weighted AM-GM ($w_i > 0$, $W = \\sum w_i$):\n$$\\frac{\\sum w_i x_i}{W} \\ge \\left(\\prod x_i^{w_i}\\right)^{1/W}$$\n\n**Optimization Shortcut:** To maximize $x^p y^q$ given $ax + by = c$, split $ax$ into $p$ equal terms $\\frac{ax}{p}$ and $by$ into $q$ equal terms $\\frac{by}{q}$. Maximum occurs when:\n$$\\frac{ax}{p} = \\frac{by}{q} = \\frac{c}{p + q}$$'
  },
  {
    id: 'math-seq-17',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'JEE Trap',
    front: 'Why can you NOT blindly apply AM $\\ge$ GM to find the minimum of $x + \\frac{1}{x}$ for $x \\in \\mathbb{R}\\setminus\\{0\\}$ or $\\tan x + \\cot x$?',
    back: 'AM $\\ge$ GM holds **ONLY for positive numbers** ($x_i > 0$)! \n- For $x > 0$: $x + \\frac{1}{x} \\ge 2$.\n- For $x < 0$: let $x = -t$ ($t>0$), so $x + \\frac{1}{x} = -(t + \\frac{1}{t}) \\le -2$!\n- Similarly, $\\tan x + \\cot x \\in (-\\infty, -2] \\cup [2, \\infty)$ — it has NO global minimum!'
  },
  {
    id: 'math-seq-18',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Formula',
    front: 'What is the finite sum $S_n$ of an Arithmetico-Geometric Progression (AGP) $a + (a+d)r + (a+2d)r^2 + \\dots + [a+(n-1)d]r^{n-1}$ ($r \\neq 1$)?',
    back: '$$S_n = \\frac{a}{1 - r} + \\frac{dr(1 - r^{n-1})}{(1 - r)^2} - \\frac{[a + (n - 1)d]r^n}{1 - r}$$\n\nMethod to derive fast in exam: write $S_n$, write $rS_n$ shifted by one term, subtract to get $(1-r)S_n = a + d(r + r^2 + \\dots + r^{n-1}) - [a+(n-1)d]r^n$.'
  },
  {
    id: 'math-seq-19',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Formula',
    front: 'What is the infinite sum $S_\\infty$ of an AGP $a + (a+d)r + (a+2d)r^2 + \\dots$ when $|r| < 1$?',
    back: '$$S_\\infty = \\frac{a}{1 - r} + \\frac{dr}{(1 - r)^2} \\qquad (|r| < 1)$$\n\nSuper-common case ($a=1, d=1$): $1 + 2r + 3r^2 + \\dots = \\frac{1}{(1 - r)^2}$!\nAnd $1^2 + 2^2 r + 3^2 r^2 + \\dots = \\frac{1 + r}{(1 - r)^3}$ (apply $(1-r)$ twice!).'
  },
  {
    id: 'math-seq-20',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Formula',
    front: 'State the standard power sum formulas for $\\sum_{k=1}^n k$, $\\sum_{k=1}^n k^2$, $\\sum_{k=1}^n k^3$, and $\\sum_{k=1}^n (2k-1)$.',
    back: '- $\\sum_{k=1}^n k = \\frac{n(n+1)}{2}$\n- $\\sum_{k=1}^n k^2 = \\frac{n(n+1)(2n+1)}{6}$\n- $\\sum_{k=1}^n k^3 = \\left[\\frac{n(n+1)}{2}\\right]^2 = \\left(\\sum_{k=1}^n k\\right)^2$\n- $\\sum_{k=1}^n (2k - 1) = n^2$ and $\\sum_{k=1}^n 2k = n(n + 1)$'
  },
  {
    id: 'math-seq-21',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Shortcut',
    front: 'How do you evaluate $\\sum_{1 \\le i < j \\le n} a_i a_j$ (sum of products taken two at a time)?',
    back: '$$\\sum_{1 \\le i < j \\le n} a_i a_j = \\frac{1}{2}\\left[\\left(\\sum_{i=1}^n a_i\\right)^2 - \\sum_{i=1}^n a_i^2\\right]$$\n\nAlso for $i \\le j$: $\\sum_{1 \\le i \\le j \\le n} a_i a_j = \\frac{1}{2}\\left[\\left(\\sum a_i\\right)^2 + \\sum a_i^2\\right]$.'
  },
  {
    id: 'math-seq-22',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Shortcut',
    front: 'How does the Method of Differences identify the general term $T_n$ when successive differences form an AP or GP?',
    back: '- If 1st differences ($T_2-T_1, T_3-T_2, \\dots$) are in **AP**: $T_n = An^2 + Bn + C$ (find $A,B,C$ from $T_1, T_2, T_3$!).\n- If 2nd differences are in **AP**: $T_n = An^3 + Bn^2 + Cn + D$.\n- If 1st differences are in **GP** with ratio $r$: $T_n = Ar^{n-1} + B$.\n- If 2nd differences are in **GP** with ratio $r$: $T_n = Ar^{n-1} + Bn + C$.'
  },
  {
    id: 'math-seq-23',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Shortcut',
    front: 'State the $V_n$ (Telescoping Product) shortcut for $\\sum_{k=1}^n k(k+1)\\cdots(k+m-1)$ (or any AP factors).',
    back: '$$\\sum_{k=1}^n k(k+1)\\cdots(k+m-1) = \\frac{n(n+1)\\cdots(n+m)}{m + 1}$$\n\nGeneral rule for $m$ consecutive AP factors ($a_k$ with common diff $d$):\nAppend one factor ahead, subtract one factor behind at $k=1$, and divide by $(m + 1)d$:\n$$\\sum_{k=1}^n a_k a_{k+1}\\cdots a_{k+m-1} = \\frac{a_n a_{n+1}\\cdots a_{n+m} - a_0 a_1\\cdots a_m}{(m + 1)d}$$'
  },
  {
    id: 'math-seq-24',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Formula',
    front: 'State the telescoping sum formulas for $\\sum_{k=1}^n \\frac{1}{k(k+1)}$ and general AP denominators $\\sum_{k=1}^n \\frac{1}{a_k a_{k+1}}$.',
    back: '- $\\sum_{k=1}^n \\frac{1}{k(k+1)} = \\sum_{k=1}^n \\left(\\frac{1}{k} - \\frac{1}{k+1}\\right) = 1 - \\frac{1}{n+1} = \\frac{n}{n+1}$ ($S_\\infty = 1$).\n- General AP ($a_{k+1} - a_k = d$):\n$$\\sum_{k=1}^n \\frac{1}{a_k a_{k+1}} = \\frac{1}{d}\\left(\\frac{1}{a_1} - \\frac{1}{a_{n+1}}\\right) = \\frac{n}{a_1 a_{n+1}}$$'
  },
  {
    id: 'math-seq-25',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Shortcut',
    front: 'Evaluate $\\sum_{k=1}^n \\frac{1}{k(k+1)(k+2)}$ and its infinite sum using the $V_n$ telescoping trick.',
    back: 'Write $\\frac{1}{k(k+1)(k+2)} = \\frac{1}{2}\\left[\\frac{1}{k(k+1)} - \\frac{1}{(k+1)(k+2)}\\right]$:\n$$S_n = \\frac{1}{2}\\left[\\frac{1}{1\\cdot 2} - \\frac{1}{(n+1)(n+2)}\\right] = \\frac{n(n+3)}{4(n+1)(n+2)}$$\n\nInfinite sum: $S_\\infty = \\frac{1}{4}$.\nGeneral $m$-factor reciprocal ($d$-AP): $\\frac{1}{(m-1)d}\\left[\\frac{1}{a_1\\cdots a_{m-1}} - \\frac{1}{a_{n+1}\\cdots a_{n+m-1}}\\right]$.'
  },
  {
    id: 'math-seq-26',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Shortcut',
    front: 'State the two classic factorial telescoping identities for $\\sum_{r=1}^n r \\cdot r!$ and $\\sum_{r=1}^n \\frac{r}{(r+1)!}$.',
    back: '1. $r \\cdot r! = (r + 1 - 1)r! = (r + 1)! - r! \\implies \\sum_{r=1}^n r\\cdot r! = (n + 1)! - 1$.\n2. $\\frac{r}{(r+1)!} = \\frac{(r+1) - 1}{(r+1)!} = \\frac{1}{r!} - \\frac{1}{(r+1)!} \\implies \\sum_{r=1}^n \\frac{r}{(r+1)!} = 1 - \\frac{1}{(n+1)!}$.'
  },
  {
    id: 'math-seq-27',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Shortcut',
    front: 'How do you telescope the famous JEE Main series $\\sum_{r=1}^n \\frac{r}{r^4 + r^2 + 1}$ (and $\\sum_{r=1}^n \\frac{r}{4r^4 + 1}$)?',
    back: 'Factor $r^4 + r^2 + 1 = (r^2 - r + 1)(r^2 + r + 1)$:\n$$\\frac{r}{r^4 + r^2 + 1} = \\frac{1}{2}\\left(\\frac{1}{r^2 - r + 1} - \\frac{1}{r^2 + r + 1}\\right)$$\nNotice $(r+1)^2 - (r+1) + 1 = r^2 + r + 1$, so it telescopes cleanly to:\n$$S_n = \\frac{1}{2}\\left(1 - \\frac{1}{n^2 + n + 1}\\right) = \\frac{n(n+1)}{2(n^2 + n + 1)}, \\quad S_\\infty = \\frac{1}{2}$$'
  },
  {
    id: 'math-seq-28',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Shortcut',
    front: 'How do you evaluate $\\sum_{r=1}^n \\tan^{-1}\\left(\\frac{1}{1 + r + r^2}\\right)$ using telescoping?',
    back: 'Write $1 + r + r^2 = 1 + r(r+1)$ and $1 = (r+1) - r$:\n$$\\tan^{-1}\\left(\\frac{(r+1) - r}{1 + r(r+1)}\\right) = \\tan^{-1}(r + 1) - \\tan^{-1}(r)$$\n\nTelescoping gives:\n$$S_n = \\tan^{-1}(n + 1) - \\tan^{-1}(1) = \\tan^{-1}\\left(\\frac{n}{n + 2}\\right), \\qquad S_\\infty = \\frac{\\pi}{4}$$'
  },
  {
    id: 'math-seq-29',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Shortcut',
    front: 'Evaluate $\\sum_{k=1}^n \\frac{1}{\\sqrt{a_k} + \\sqrt{a_{k+1}}}$ where $a_1, a_2, \\dots, a_{n+1} > 0$ are in AP with common difference $d$.',
    back: 'Rationalize each term: $\\frac{1}{\\sqrt{a_k} + \\sqrt{a_{k+1}}} = \\frac{\\sqrt{a_{k+1}} - \\sqrt{a_k}}{a_{k+1} - a_k} = \\frac{\\sqrt{a_{k+1}} - \\sqrt{a_k}}{d}$.\n\nTelescoping sum:\n$$S_n = \\frac{\\sqrt{a_{n+1}} - \\sqrt{a_1}}{d} = \\frac{n}{\\sqrt{a_1} + \\sqrt{a_{n+1}}}$$'
  },
  {
    id: 'math-seq-30',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Formula',
    front: 'List the high-yield exponential series $e^x$ sums tested in JEE Main.',
    back: '$e^x = \\sum_{n=0}^\\infty \\frac{x^n}{n!}$ ($\\forall x \\in \\mathbb{R}$).\n\n- $\\sum_{n=0}^\\infty \\frac{1}{n!} = e$, $\\;\\sum_{n=0}^\\infty \\frac{(-1)^n}{n!} = e^{-1}$\n- $\\sum_{n=0}^\\infty \\frac{1}{(2n)!} = \\frac{e + e^{-1}}{2}$, $\\;\\sum_{n=0}^\\infty \\frac{1}{(2n+1)!} = \\frac{e - e^{-1}}{2}$\n- $\\sum_{n=1}^\\infty \\frac{n}{n!} = e$, $\\;\\sum_{n=1}^\\infty \\frac{n^2}{n!} = 2e$, $\\;\\sum_{n=1}^\\infty \\frac{n^3}{n!} = 5e$ (Bell numbers $B_k \\cdot e$!)'
  },
  {
    id: 'math-seq-31',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Formula',
    front: 'State the logarithmic series $\\ln(1+x)$, $\\ln(1-x)$, and $\\ln 2$ expansions with their intervals of convergence.',
    back: '- $\\ln(1 + x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\frac{x^4}{4} + \\dots$, valid for $-1 < x \\le 1$\n- $\\ln(1 - x) = -\\left(x + \\frac{x^2}{2} + \\frac{x^3}{3} + \\dots\\right)$, valid for $-1 \\le x < 1$\n- $\\frac{1}{2}\\ln\\left(\\frac{1+x}{1-x}\\right) = x + \\frac{x^3}{3} + \\frac{x^5}{5} + \\dots$ ($|x| < 1$)\n- $\\ln 2 = 1 - \\frac{1}{2} + \\frac{1}{3} - \\frac{1}{4} + \\dots$'
  },
  {
    id: 'math-seq-32',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Formula',
    front: 'Write the complete RMS $\\ge$ AM $\\ge$ GM $\\ge$ HM inequality chain for positive real numbers $x_1, \\dots, x_n$.',
    back: '$$\\sqrt{\\frac{x_1^2 + \\dots + x_n^2}{n}} \\ge \\frac{x_1 + \\dots + x_n}{n} \\ge (x_1\\cdots x_n)^{1/n} \\ge \\frac{n}{\\frac{1}{x_1} + \\dots + \\frac{1}{x_n}}$$\n\nEquality holds across the entire chain iff $x_1 = x_2 = \\dots = x_n$.'
  },
  {
    id: 'math-seq-33',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Formula',
    front: 'State the Cauchy-Schwarz Inequality and its fractional form (Titu\'s Lemma / Engel form).',
    back: '- **Cauchy-Schwarz** (for any $a_i, b_i \\in \\mathbb{R}$):\n$$\\left(\\sum_{i=1}^n a_i^2\\right)\\left(\\sum_{i=1}^n b_i^2\\right) \\ge \\left(\\sum_{i=1}^n a_i b_i\\right)^2$$\nEquality iff $\\frac{a_1}{b_1} = \\frac{a_2}{b_2} = \\dots = \\frac{a_n}{b_n}$.\n\n- **Titu\'s Lemma** ($b_i > 0$):\n$$\\frac{a_1^2}{b_1} + \\frac{a_2^2}{b_2} + \\dots + \\frac{a_n^2}{b_n} \\ge \\frac{(a_1 + a_2 + \\dots + a_n)^2}{b_1 + b_2 + \\dots + b_n}$$'
  },
  {
    id: 'math-seq-34',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Concept',
    front: 'What happens if positive numbers $a, b, c$ are in BOTH AP and GP? And what if $a,b,c$ are in AP, $b,c,d$ in GP, and $c,d,e$ in HP?',
    back: '- If $a, b, c$ are in both AP and GP (or any two of AP, GP, HP): $a = b = c$!\n- If $a,b,c$ in AP, $b,c,d$ in GP, $c,d,e$ in HP $\\implies a, c, e$ are in **GP** ($c^2 = ae$)! (Similarly, if $a,b,c$ in GP $\\implies \\log a, \\log b, \\log c$ are in AP.)'
  },
  {
    id: 'math-seq-35',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Shortcut',
    front: 'If the $p$-th, $q$-th, and $r$-th terms of an AP are in GP, what is their common ratio? And if $T_p = x, T_q = y, T_r = z$ in a GP, what identity holds?',
    back: '- In an AP, if $a_p, a_q, a_r$ are in GP:\n$$\\text{Common ratio } R = \\frac{a_q - a_r}{a_p - a_q} = \\frac{q - r}{p - q}$$\n- In a GP, if $T_p = x, T_q = y, T_r = z$:\n$$x^{q-r}\\, y^{r-p}\\, z^{p-q} = 1$$'
  },
  {
    id: 'math-seq-36',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'Sequences & Series (AP, GP, AGP)',
    tag: 'Concept',
    front: 'State the Power Mean Inequality ($m$-th power mean vs AM) for positive numbers $x_1, \\dots, x_n$.',
    back: 'For $x_i > 0$:\n- If $m \\ge 1$ or $m \\le 0$: $\\frac{x_1^m + x_2^m + \\dots + x_n^m}{n} \\ge \\left(\\frac{x_1 + x_2 + \\dots + x_n}{n}\\right)^m$\n- If $0 < m < 1$: inequality REVERSES ($\\le$).\n\nExample: For $a, b, c > 0$ with $a+b+c = 3$, immediately $a^3+b^3+c^3 \\ge 3$ and $\\sqrt{a}+\\sqrt{b}+\\sqrt{c} \\le 3$!'
  },

  // =========================================================================
  // 5. PERMUTATIONS & COMBINATIONS (36 cards)
  // =========================================================================
  {
    id: 'math-pnc-01',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Concept',
    front: 'When do you apply the Fundamental Counting Principle (FCP) Rule of Addition vs Rule of Multiplication?',
    back: '- **Addition (OR):** Two mutually exclusive tasks can be done in $m$ ways OR $n$ ways $\\implies m + n$ ways.\n- **Multiplication (AND):** Task 1 in $m$ ways AND then Task 2 in $n$ ways $\\implies m \\times n$ ways.\n\nGolden rule in PnC: Break complex problems into mutually exclusive CASES (add), and inside each case multiply sequential choices!'
  },
  {
    id: 'math-pnc-02',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Formula',
    front: 'State the definitions of $^nP_r$ and $^nC_r$, their relationship, and the value of $0!$.',
    back: '- $^nP_r = \\frac{n!}{(n - r)!}$ (ordered arrangements of $r$ out of $n$ distinct items)\n- $^nC_r = \\binom{n}{r} = \\frac{n!}{r!(n - r)!}$ (unordered selections)\n- Relationship: $^nP_r = r! \\cdot \\,^nC_r$ (first SELECT, then ARRANGE!)\n- $0! = 1$, $^nC_0 = \\,^nC_n = 1$, $^nP_0 = 1$.'
  },
  {
    id: 'math-pnc-03',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Formula',
    front: 'State the symmetry identity of $^nC_r$ and what $^nC_x = \\,^nC_y$ implies.',
    back: '- Symmetry: $^nC_r = \\,^nC_{n-r}$\n- Equality: $^nC_x = \\,^nC_y \\implies x = y \\quad \\text{OR} \\quad x + y = n$\n\n(Don\'t forget the second case $x + y = n$ when solving equations!)'
  },
  {
    id: 'math-pnc-04',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Formula',
    front: 'State Pascal\'s Rule, the ratio of consecutive combinations, and the absorption identity.',
    back: '- Pascal\'s Rule: $^nC_r + \\,^nC_{r-1} = \\,^{n+1}C_r$\n- Consecutive ratio: $\\frac{^nC_r}{^nC_{r-1}} = \\frac{n - r + 1}{r}$\n- Absorption identity: $r \\cdot \\,^nC_r = n \\cdot \\,^{n-1}C_{r-1}$ and $\\frac{^nC_r}{r+1} = \\frac{^{n+1}C_{r+1}}{n+1}$'
  },
  {
    id: 'math-pnc-05',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Concept',
    front: 'For fixed $n$, at which value(s) of $r$ does $^nC_r$ attain its maximum value?',
    back: '- If $n$ is **even**: unique maximum at $r = \\frac{n}{2}$.\n- If $n$ is **odd**: two equal maxima at $r = \\frac{n - 1}{2}$ and $r = \\frac{n + 1}{2}$.\n\n(The sequence $^nC_0, ^nC_1, \\dots, ^nC_n$ is unimodal and symmetric.)'
  },
  {
    id: 'math-pnc-06',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Formula',
    front: 'How many distinct linear permutations exist for $n$ objects where $p$ are alike of one kind, $q$ alike of a second kind, and $r$ alike of a third kind?',
    back: '$$\\text{Total arrangements} = \\frac{n!}{p!\\, q!\\, r!}$$\n\nAlso: number of arrangements of $n$ distinct items where $k$ specified items must stay in a FIXED relative order is $\\frac{n!}{k!}$ (treat those $k$ items as identical!).'
  },
  {
    id: 'math-pnc-07',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Shortcut',
    front: 'Explain the String/Tie Method (always together) vs Gap Method (no two together) for arranging $m$ boys and $n$ girls in a row.',
    back: '- **All girls together (Tie method):** Tie all $n$ girls as 1 unit $\\implies (m + 1)! \\times n!$.\n- **No two girls together (Gap method):** First seat $m$ boys in $m!$ ways, creating $m + 1$ gaps; place $n$ girls in these gaps $\\implies m! \\times \\,^{m+1}P_n$ (valid if $n \\le m + 1$, else $0$!).'
  },
  {
    id: 'math-pnc-08',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'JEE Trap',
    front: 'What is the crucial difference between "all $n$ girls are NOT together" and "NO TWO girls are together"?',
    back: '- **"All $n$ girls NOT together":** $\\text{Total} - (\\text{All together}) = (m+n)! - (m+1)!\\,n!$ (allows 2 or 3 girls to sit together, just not all $n$).\n- **"No two girls together":** Gap method $= m!\\,^{m+1}P_n$.\n\nThey are equal ONLY when $n = 2$! Mixing these two is a notorious JEE Trap.'
  },
  {
    id: 'math-pnc-09',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Formula',
    front: 'State the formulas for circular permutations (distinguishable clockwise/anticlockwise) and necklace/garland permutations.',
    back: '- $n$ distinct objects in a circle: $(n - 1)!$\n- $n$ distinct beads in a necklace/garland (flip allowed): $\\frac{(n - 1)!}{2}$ (for $n \\ge 3$; for $n = 1, 2$ it is $1$)\n- Selecting & arranging $r$ out of $n$ distinct items in a circle: $\\frac{^nP_r}{r}$ (necklace: $\\frac{^nP_r}{2r}$ for $r \\ge 3$)'
  },
  {
    id: 'math-pnc-10',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'JEE Trap',
    front: 'In how many ways can $n$ people sit around a circular table if the chairs are NUMBERED $1$ to $n$?',
    back: '$$n! \\quad (\\text{NOT } (n-1)!)$$\n\nWhy? Numbering the seats breaks rotational symmetry — rotating everyone by one seat creates a DIFFERENT seating assignment! Circular formula $(n-1)!$ applies ONLY when seats are identical/unnumbered.'
  },
  {
    id: 'math-pnc-11',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Shortcut',
    front: 'Describe the fast JEE shortcut to find the Dictionary Rank of a word (both without and with repeated letters).',
    back: 'For each position $i$ from left to right (with $k$ letters remaining including position $i$):\n1. Count $c_i$ = number of letters to the RIGHT of position $i$ that are alphabetically STRICTLY SMALLER than letter $i$.\n2. **No repeats:** add $c_i \\cdot (k - 1)!$.\n3. **With repeats:** divide $c_i \\cdot (k - 1)!$ by $p!q!\\cdots$ (frequencies of ALL repeated letters from position $i$ to the end, INCLUDING position $i$!).\n4. Finally **ADD $1$** to the total sum!'
  },
  {
    id: 'math-pnc-12',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Shortcut',
    front: 'What is the sum of all $n$-digit numbers formed using $n$ distinct non-zero digits $d_1, d_2, \\dots, d_n$ without repetition?',
    back: 'Each digit appears $(n - 1)!$ times in every place value ($1, 10, 10^2, \\dots, 10^{n-1}$):\n$$\\text{Sum} = (n - 1)! \\times (d_1 + d_2 + \\dots + d_n) \\times \\underbrace{111\\dots 1}_{n\\text{ ones}}$$\n\n(If $0$ is one of the $n$ digits: subtract the sum of $(n-1)$-digit numbers starting with $0$: $(n-2)! (\\sum d_i) \\underbrace{11\\dots 1}_{n-1}$!)'
  },
  {
    id: 'math-pnc-13',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Formula',
    front: 'State Legendre\'s Formula for the highest power of a prime $p$ dividing $n!$, and how to extend it to a composite base $m$.',
    back: 'For prime $p$:\n$$E_p(n!) = \\left[\\frac{n}{p}\\right] + \\left[\\frac{n}{p^2}\\right] + \\left[\\frac{n}{p^3}\\right] + \\dots$$\n(stop once $p^k > n$).\n\nFor composite $m = p_1^{a_1} p_2^{a_2} \\cdots$: highest power of $m$ in $n!$ is:\n$$\\min_i \\left\\lfloor \\frac{E_{p_i}(n!)}{a_i} \\right\\rfloor$$'
  },
  {
    id: 'math-pnc-14',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Shortcut',
    front: 'How do you find the number of trailing zeros in $n!$?',
    back: 'Trailing zeros $= \\min(E_2(n!), E_5(n!)) = E_5(n!)$ (since $2$ is always more abundant than $5$):\n$$\\text{Zeros in } n! = \\left[\\frac{n}{5}\\right] + \\left[\\frac{n}{25}\\right] + \\left[\\frac{n}{125}\\right] + \\dots$$\n\nExample: In $100!$, zeros $= 20 + 4 = 24$.'
  },
  {
    id: 'math-pnc-15',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Formula',
    front: 'If $N = p_1^{\\alpha_1} p_2^{\\alpha_2} \\cdots p_k^{\\alpha_k}$ (prime factorization), what is the total number of positive divisors $\\tau(N)$?',
    back: '$$\\tau(N) = (\\alpha_1 + 1)(\\alpha_2 + 1)\\cdots(\\alpha_k + 1)$$\n\n- Note: $\\tau(N)$ is **ODD** iff $N$ is a **perfect square** (all $\\alpha_i$ are even)!\n- Proper divisors (excluding $N$): $\\tau(N) - 1$; non-trivial divisors (excluding $1$ and $N$): $\\tau(N) - 2$.'
  },
  {
    id: 'math-pnc-16',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Shortcut',
    front: 'For $N = 2^{\\alpha_1} p_2^{\\alpha_2} \\cdots p_k^{\\alpha_k}$ ($p_i$ odd primes), how many odd divisors, even divisors, and divisors divisible by $d$ exist?',
    back: '- **Odd divisors** (power of $2$ is $0$): $(\\alpha_2 + 1)\\cdots(\\alpha_k + 1)$\n- **Even divisors** (power of $2$ is $1, \\dots, \\alpha_1$): $\\alpha_1(\\alpha_2 + 1)\\cdots(\\alpha_k + 1)$\n- **Divisors of $N$ that are multiples of $d$** (where $d \\mid N$): simply $\\tau(N / d)$!'
  },
  {
    id: 'math-pnc-17',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Formula',
    front: 'For $N = p_1^{\\alpha_1} p_2^{\\alpha_2} \\cdots p_k^{\\alpha_k}$, state the formulas for the SUM and PRODUCT of all positive divisors of $N$.',
    back: '- **Sum of divisors:**\n$$\\sigma(N) = \\prod_{i=1}^k \\frac{p_i^{\\alpha_i + 1} - 1}{p_i - 1}$$\n- **Product of all divisors:**\n$$P(N) = N^{\\tau(N)/2}$$\n(Pairs $d$ and $N/d$ multiply to $N$; holds even when $N$ is a perfect square!)'
  },
  {
    id: 'math-pnc-18',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Shortcut',
    front: 'In how many ways can $N = p_1^{\\alpha_1}\\cdots p_k^{\\alpha_k}$ be resolved as a product of two positive factors: (i) unordered, (ii) coprime unordered?',
    back: '- **Unordered pairs $(a, b)$ with $ab = N$:**\n  - $\\frac{\\tau(N)}{2}$ if $N$ is NOT a perfect square\n  - $\\frac{\\tau(N) + 1}{2}$ if $N$ IS a perfect square (includes $\\sqrt{N} \\times \\sqrt{N}$)\n- **Coprime unordered pairs** ($\\gcd(a,b) = 1$): $2^{k-1}$, where $k$ is the number of distinct prime factors of $N$!'
  },
  {
    id: 'math-pnc-19',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Formula',
    front: 'How many ways can you select items from $p$ identical items of type 1, $q$ identical items of type 2, and $r$ distinct items?',
    back: '- Total selections (including $0$ items): $(p + 1)(q + 1)\\,2^r$\n- At least ONE item selected: $(p + 1)(q + 1)\\,2^r - 1$\n- At least ONE of each identical type: $pq \\cdot 2^r$\n- At least ONE of each type (identical + distinct): $pq(2^r - 1)$'
  },
  {
    id: 'math-pnc-20',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Formula',
    front: 'State the Beggar\'s Method (Stars & Bars) for non-negative integral solutions of $x_1 + x_2 + \\dots + x_r = n$.',
    back: 'Number of solutions with $x_i \\ge 0$ ($x_i \\in \\mathbb{Z}$):\n$$\\binom{n + r - 1}{r - 1} = \\,^{n+r-1}C_{r-1}$$\n\nIdentical to: number of ways to distribute $n$ **identical** objects into $r$ **distinct** boxes (empty boxes allowed).'
  },
  {
    id: 'math-pnc-21',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Formula',
    front: 'State the Beggar\'s Method for positive integral solutions ($x_i \\ge 1$) and general lower-bounded solutions ($x_i \\ge a_i$) of $x_1 + \\dots + x_r = n$.',
    back: '- Positive solutions ($x_i \\ge 1$, i.e., no box empty): $\\binom{n - 1}{r - 1}$ ($n \\ge r$, else $0$).\n- Lower bounds $x_i \\ge a_i$: substitute $y_i = x_i - a_i \\ge 0$, so $y_1 + \\dots + y_r = n - \\sum a_i = N$:\n$$\\text{Solutions} = \\binom{N + r - 1}{r - 1} \\quad (N \\ge 0)$$'
  },
  {
    id: 'math-pnc-22',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Shortcut',
    front: 'How many non-negative integral solutions exist for the INEQUALITY $x_1 + x_2 + \\dots + x_r \\le n$?',
    back: 'Introduce a dummy (slack) variable $x_{r+1} \\ge 0$ so $x_1 + x_2 + \\dots + x_r + x_{r+1} = n$:\n$$\\text{Solutions} = \\binom{n + r}{r} = \\,^{n+r}C_r$$\n\n(For positive solutions $x_i \\ge 1$, $x_1 + \\dots + x_r \\le n$: put $y_i = x_i - 1 \\ge 0$, giving $\\binom{n}{r}$!)'
  },
  {
    id: 'math-pnc-23',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Shortcut',
    front: 'How do you find the number of integral solutions of $x_1 + x_2 + \\dots + x_r = n$ with UPPER bounds $0 \\le x_i \\le k$?',
    back: 'Use Generating Functions (Multinomial coefficient):\n$$\\text{Coeff of } x^n \\text{ in } (1 + x + \\dots + x^k)^r = \\text{Coeff of } x^n \\text{ in } (1 - x^{k+1})^r (1 - x)^{-r}$$\n\nExpand $(1 - x^{k+1})^r$ via Binomial Theorem and use coeff of $x^m$ in $(1-x)^{-r} = \\binom{m + r - 1}{r - 1}$! (Equivalent to Inclusion-Exclusion.)'
  },
  {
    id: 'math-pnc-24',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Formula',
    front: 'In how many ways can $n$ DISTINCT objects be distributed into $r$ DISTINCT boxes (i) empty allowed, (ii) no box empty?',
    back: '- Empty boxes allowed: $r^n$\n- No box empty (same as onto functions from $n$-set to $r$-set, $n \\ge r$):\n$$\\sum_{k=0}^r (-1)^k \\binom{r}{k} (r - k)^n$$\n\n(For $r = 2$: $2^n - 2$; for $r = 3$: $3^n - 3\\cdot 2^n + 3$.)'
  },
  {
    id: 'math-pnc-25',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'JEE Trap',
    front: 'In how many ways can $n$ distinct objects be partitioned into UNLABELED (identical) groups of sizes (i) $p, q, r$ (distinct) vs (ii) $k$ groups of equal size $m$?',
    back: '- Distinct group sizes ($p + q + r = n$): $\\frac{n!}{p!\\,q!\\,r!}$\n- $k$ groups of EQUAL size $m$ ($km = n$): **MUST divide by $k!$**:\n$$\\frac{n!}{(m!)^k \\cdot k!}$$\n\nGeneral rule: Whenever $a$ groups share the same size, divide by $a!$ for unlabeled groups!'
  },
  {
    id: 'math-pnc-26',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'JEE Trap',
    front: 'Contrast distributing $52$ playing cards equally among $4$ PLAYERS vs dividing them into $4$ UNLABELED heaps of $13$.',
    back: '- **4 Unlabeled heaps** (identical boxes): $\\frac{52!}{(13!)^4 \\cdot 4!}$\n- **4 Distinct players** (labeled boxes): multiply by $4!$, so $\\frac{52!}{(13!)^4}$!\n\nAlso: dividing $52$ cards into 3 heaps of $17$ and 1 heap of $1$: $\\frac{52!}{(17!)^3\\, 1!\\, 3!}$ (only the 3 equal heaps get $3!$).'
  },
  {
    id: 'math-pnc-27',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Formula',
    front: 'State the Derangement formula $D_n$ (no object goes to its own place) and memorize $D_1$ through $D_6$.',
    back: '$$D_n = n!\\left(1 - \\frac{1}{1!} + \\frac{1}{2!} - \\frac{1}{3!} + \\dots + \\frac{(-1)^n}{n!}\\right)$$\n\nMust-memorize values:\n- $D_1 = 0$, $\\;D_2 = 1$, $\\;D_3 = 2$, $\\;D_4 = 9$, $\\;D_5 = 44$, $\\;D_6 = 265$.'
  },
  {
    id: 'math-pnc-28',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Shortcut',
    front: 'State the derangement recurrence relation and the count when EXACTLY $k$ out of $n$ letters go into their correct envelopes.',
    back: '- Recurrence: $D_n = (n - 1)(D_{n-1} + D_{n-2})$ and $D_n = n D_{n-1} + (-1)^n$.\n- Exactly $k$ letters in correct envelopes (and remaining $n-k$ all wrong):\n$$\\binom{n}{k} \\cdot D_{n-k}$$\n\nTrap: Exactly $n - 1$ letters right is IMPOSSIBLE ($D_1 = 0$!).'
  },
  {
    id: 'math-pnc-29',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Formula',
    front: 'Out of $n$ points in a plane where $m$ points are collinear (and no other 3 collinear), how many straight lines and triangles can be formed?',
    back: '- Straight lines: $\\binom{n}{2} - \\binom{m}{2} + 1$ (don\'t forget the $+1$ for the collinear line itself!)\n- Triangles: $\\binom{n}{3} - \\binom{m}{3}$'
  },
  {
    id: 'math-pnc-30',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Formula',
    front: 'For a convex $n$-gon, how many diagonals exist, and what is the maximum number of interior intersection points of its diagonals?',
    back: '- Number of diagonals: $\\binom{n}{2} - n = \\frac{n(n - 3)}{2}$\n- Maximum interior intersection points of diagonals: $\\binom{n}{4}$ (every 4 vertices determine a unique convex quadrilateral whose 2 diagonals intersect strictly inside!)'
  },
  {
    id: 'math-pnc-31',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Formula',
    front: 'In an $m \\times n$ grid of unit squares (formed by $m+1$ horizontal and $n+1$ vertical lines), how many rectangles and squares exist?',
    back: '- Total **rectangles**: $\\binom{m+1}{2}\\binom{n+1}{2} = \\frac{m(m+1)n(n+1)}{4}$\n- Total **squares**: $\\sum_{k=1}^{\\min(m,n)} (m - k + 1)(n - k + 1)$\n- For an $n \\times n$ grid: squares $= \\frac{n(n+1)(2n+1)}{6}$, rectangles $= \\left[\\frac{n(n+1)}{2}\\right]^2$.\n- Standard $8 \\times 8$ chessboard: $1296$ rectangles, $204$ squares ($1092$ non-square rectangles).'
  },
  {
    id: 'math-pnc-32',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Shortcut',
    front: 'How many parallelograms are formed by $m$ parallel lines intersecting $n$ parallel lines, and into how many regions do $n$ lines (general position) divide a plane?',
    back: '- Parallelograms from $m$ parallel lines $\\times$ $n$ parallel lines: $\\binom{m}{2}\\binom{n}{2}$.\n- Max regions formed by $n$ straight lines in a plane (no 2 parallel, no 3 concurrent): $1 + \\frac{n(n+1)}{2}$.\n- Max intersection points of $n$ lines $= \\binom{n}{2}$; of $n$ circles $= 2\\binom{n}{2} = n(n-1)$.'
  },
  {
    id: 'math-pnc-33',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Shortcut',
    front: 'In how many ways can you choose $r$ objects from $n$ objects arranged in (i) a straight line and (ii) a circle such that NO TWO chosen objects are adjacent?',
    back: '- **In a line:** $\\binom{n - r + 1}{r}$ (remove $r-1$ buffer gaps!)\n- **In a circle:** $\\frac{n}{n - r}\\binom{n - r}{r}$ (provided $n \\ge 2r$)\n\nClassic JEE application: number of triangles formed by vertices of a convex $n$-gon sharing NO side with the $n$-gon $= \\frac{n}{n-3}\\binom{n-3}{3} = \\frac{n(n-4)(n-5)}{6}$!'
  },
  {
    id: 'math-pnc-34',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Shortcut',
    front: 'How many shortest grid paths go from $(0, 0)$ to $(m, n)$ moving only Right ($+1,0$) and Up ($0,+1$)?',
    back: 'Any shortest path consists of $m$ R\'s and $n$ U\'s arranged in any order:\n$$\\text{Total paths} = \\frac{(m + n)!}{m!\\, n!} = \\binom{m + n}{m}$$\n\n- Paths passing through $(a, b)$: $\\binom{a+b}{a} \\cdot \\binom{(m-a)+(n-b)}{m-a}$.\n- Paths avoiding $(a, b)$: Total minus paths through $(a, b)$.'
  },
  {
    id: 'math-pnc-35',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'JEE Trap',
    front: 'Why can you NOT use $^nC_r \\cdot r!$ to count $r$-letter words formed from a word with repeated letters (like MISSISSIPPI)?',
    back: 'Because different selections have DIFFERENT numbers of duplicate letters, so their permutation factors differ!\n\n**Mandatory Method:** Break into cases by repetition pattern (e.g., for $r = 4$):\n1. All 4 distinct: $\\binom{k}{4} \\cdot 4!$\n2. 2 alike + 2 distinct: $\\binom{k_2}{1}\\binom{k-1}{2} \\cdot \\frac{4!}{2!}$\n3. 2 alike + 2 alike: $\\binom{k_2}{2} \\cdot \\frac{4!}{2!2!}$\n4. 3 alike + 1 distinct: $\\binom{k_3}{1}\\binom{k-1}{1} \\cdot \\frac{4!}{3!}$\n5. All 4 alike: $\\binom{k_4}{1} \\cdot 1$.'
  },
  {
    id: 'math-pnc-36',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'Permutations & Combinations',
    tag: 'Concept',
    front: 'How is the Principle of Inclusion-Exclusion used in PnC to count items satisfying NONE of $k$ forbidden conditions?',
    back: 'Let $A_i$ be the set violating condition $i$:\n$$N(\\text{none violated}) = N_{\\text{total}} - \\sum |A_i| + \\sum |A_i \\cap A_j| - \\sum |A_i \\cap A_j \\cap A_k| + \\dots$$\n\nHigh-yield uses: integers in $[1, N]$ coprime to $30$ (not div by $2,3,5$), arrangements avoiding forbidden adjacent pairs, onto functions, and derangements.'
  },

  // =========================================================================
  // 6. BINOMIAL THEOREM (36 cards)
  // =========================================================================
  {
    id: 'math-binomial-01',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Formula',
    front: 'State the Binomial Theorem expansion for $(x + y)^n$ ($n \\in \\mathbb{N}$) and its general term $T_{r+1}$.',
    back: '$$(x + y)^n = \\sum_{r=0}^{n} \\binom{n}{r} x^{n-r} y^r$$\n\n- General term (the $(r+1)$-th term): $T_{r+1} = \\,^nC_r\\, x^{n-r} y^r$ ($0 \\le r \\le n$).\n- Total number of terms $= n + 1$.\n- In $(x - y)^n$: $T_{r+1} = (-1)^r \\,^nC_r\\, x^{n-r} y^r$.'
  },
  {
    id: 'math-binomial-02',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Shortcut',
    front: 'How do you quickly find the $r$-th term FROM THE END in the expansion of $(x + y)^n$?',
    back: 'Two equivalent shortcuts:\n1. Equals the $(n - r + 2)$-th term from the beginning: $T_{n-r+2} = \\binom{n}{n-r+1} x^{r-1} y^{n-r+1}$.\n2. **Even faster:** Swap $x$ and $y$ and simply take the $r$-th term from the beginning of $(y + x)^n$!'
  },
  {
    id: 'math-binomial-03',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Formula',
    front: 'Identify the middle term(s) of $(x + y)^n$ when $n$ is even vs when $n$ is odd.',
    back: '- **$n$ even** ($n + 1$ odd terms): ONE middle term $= T_{\\frac{n}{2} + 1} = \\binom{n}{n/2} x^{n/2} y^{n/2}$.\n- **$n$ odd** ($n + 1$ even terms): TWO middle terms $= T_{\\frac{n+1}{2}}$ and $T_{\\frac{n+3}{2}}$, having equal binomial coefficients $\\binom{n}{(n-1)/2} = \\binom{n}{(n+1)/2}$.'
  },
  {
    id: 'math-binomial-04',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Shortcut',
    front: 'What is the direct shortcut for the index $r$ of the coefficient of $x^m$ (and the term independent of $x$) in $\\left(ax^p + \\frac{b}{x^q}\\right)^n$?',
    back: 'Power of $x$ in $T_{r+1}$ is $p(n - r) - qr = np - r(p + q) = m$:\n$$r = \\frac{np - m}{p + q}$$\n\n- **Term independent of $x$** ($m = 0$): $r = \\frac{np}{p + q}$.\n- If $r$ is NOT an integer in $\\{0, 1, \\dots, n\\}$, then the coefficient of $x^m$ is **$0$**!'
  },
  {
    id: 'math-binomial-05',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Shortcut',
    front: 'How do you count the number of rational and irrational terms in $(a^{1/p} + b^{1/q})^n$ (where $a, b$ are primes or coprime non-powers)?',
    back: 'In $T_{r+1} = \\binom{n}{r} a^{(n-r)/p}\\, b^{r/q}$, the term is rational iff BOTH $\\frac{n - r}{p} \\in \\mathbb{Z}$ AND $\\frac{r}{q} \\in \\mathbb{Z}$.\n\nSteps:\n1. Find the smallest valid $r_0 \\in [0, n]$ satisfying both.\n2. Valid $r$ values increase in steps of $L = \\text{LCM}(p, q)$: $r = r_0, r_0 + L, \\dots \\le n$.\n3. Rational count $= \\left\\lfloor \\frac{n - r_0}{L} \\right\\rfloor + 1$; Irrational count $= (n + 1) - (\\text{rational count})$.'
  },
  {
    id: 'math-binomial-06',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Formula',
    front: 'What is the ratio of two consecutive terms $\\frac{T_{r+1}}{T_r}$ in $(x + y)^n$?',
    back: '$$\\frac{T_{r+1}}{T_r} = \\frac{n - r + 1}{r} \\cdot \\frac{y}{x}$$\n\n(And for consecutive binomial coefficients: $\\frac{^nC_r}{^nC_{r-1}} = \\frac{n - r + 1}{r}$.)\nEssential for finding $n$ and $r$ when 3 consecutive coefficients are in a given ratio $p : q : s$!'
  },
  {
    id: 'math-binomial-07',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Formula',
    front: 'State the exact shortcut to find the Numerically Greatest Term (NGT) in $(x + y)^n$ for given real numbers $x, y$.',
    back: 'Compute $m = \\frac{(n + 1)|y|}{|x| + |y|}$ (equivalently $\\frac{n + 1}{1 + |x/y|}$):\n- If $m \\notin \\mathbb{Z}$: unique NGT is $T_{[m] + 1}$.\n- If $m \\in \\mathbb{Z}$: **TWO** numerically equal greatest terms, $T_m$ and $T_{m+1}$!\n\n(Note: NGT compares $|T_r|$, ignoring minus signs!)'
  },
  {
    id: 'math-binomial-08',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Formula',
    front: 'State the basic sums of binomial coefficients $C_r = \\,^nC_r$: total sum, alternating sum, and even/odd indexed sums.',
    back: '- $C_0 + C_1 + C_2 + \\dots + C_n = 2^n$ (put $x = 1$ in $(1+x)^n$)\n- $C_0 - C_1 + C_2 - \\dots + (-1)^n C_n = 0$ (put $x = -1$)\n- $C_0 + C_2 + C_4 + \\dots = C_1 + C_3 + C_5 + \\dots = 2^{n-1}$'
  },
  {
    id: 'math-binomial-09',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'JEE Trap',
    front: 'Distinguish between the "sum of BINOMIAL coefficients" and the "sum of ALL coefficients" in $(2x - 3y)^n$.',
    back: '- **Sum of BINOMIAL coefficients** ($\\sum \\,^nC_r$): ALWAYS $2^n$, independent of $2$ and $-3$!\n- **Sum of ALL coefficients** (put $x = 1, y = 1$): $(2 - 3)^n = (-1)^n$.\n\nTrap: Read carefully whether the question says "binomial coefficients" or "coefficients"!'
  },
  {
    id: 'math-binomial-10',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Shortcut',
    front: 'How many terms remain after simplification in $(x + y)^n + (x - y)^n$ and $(x + y)^n - (x - y)^n$?',
    back: '- For $(x + y)^n + (x - y)^n$ (only even $r$ survive):\n  - $\\frac{n}{2} + 1$ terms if $n$ is even; $\\frac{n + 1}{2}$ terms if $n$ is odd.\n- For $(x + y)^n - (x - y)^n$ (only odd $r$ survive):\n  - $\\frac{n}{2}$ terms if $n$ is even; $\\frac{n + 1}{2}$ terms if $n$ is odd.'
  },
  {
    id: 'math-binomial-11',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Formula',
    front: 'What is the value of $\\sum_{r=0}^n r \\cdot \\,^nC_r$ and $\\sum_{r=0}^n (r + 1)\\,^nC_r$?',
    back: '- $\\sum_{r=0}^n r\\,^nC_r = n \\cdot 2^{n-1}$ (differentiate $(1+x)^n$ and set $x=1$, or use $r\\,^nC_r = n\\,^{n-1}C_{r-1}$).\n- $\\sum_{r=0}^n (r + 1)\\,^nC_r = n\\cdot 2^{n-1} + 2^n = (n + 2)2^{n-1}$.'
  },
  {
    id: 'math-binomial-12',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'JEE Trap',
    front: 'What are the values of the alternating moment sums $\\sum_{r=0}^n (-1)^r r\\,^nC_r$ and $\\sum_{r=0}^n (-1)^r r^k\\,^nC_r$?',
    back: '- $\\sum_{r=0}^n (-1)^r r\\,^nC_r = 0$ for all $n \\ge 2$ (equals $-1$ for $n = 1$).\n- General rule: $\\sum_{r=0}^n (-1)^r r^k \\,^nC_r = 0$ for ALL integers $0 \\le k < n$!\n- Boundary case $k = n$: $\\sum_{r=0}^n (-1)^r r^n \\,^nC_r = (-1)^n n!$ (classic JEE Advanced/Main gem!).'
  },
  {
    id: 'math-binomial-13',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Formula',
    front: 'What is the value of the second moment sum $\\sum_{r=0}^n r^2 \\cdot \\,^nC_r$?',
    back: 'Write $r^2 = r(r - 1) + r$:\n$$\\sum_{r=0}^n r^2\\,^nC_r = n(n - 1)2^{n-2} + n\\cdot 2^{n-1} = n(n + 1)\\, 2^{n-2}$$\n\n(Also $\\sum_{r=0}^n r^3\\,^nC_r = n^2(n + 3)\\,2^{n-3}$ for $n \\ge 3$!)'
  },
  {
    id: 'math-binomial-14',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Shortcut',
    front: 'What is the shortcut for an AP-weighted binomial sum $\\sum_{r=0}^n (a + rd)\\,^nC_r$?',
    back: '$$\\sum_{r=0}^n (a + rd)\\,^nC_r = (2a + nd)\\, 2^{n-1} = \\left(a + \\frac{nd}{2}\\right) 2^n$$\n\nProof: Reverse the sum ($r \\to n - r$) and add; every term combines to $(2a + nd)\\,^nC_r$!'
  },
  {
    id: 'math-binomial-15',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Formula',
    front: 'Evaluate $\\sum_{r=0}^n \\frac{^nC_r}{r + 1}$ and its alternating counterpart $\\sum_{r=0}^n \\frac{(-1)^r\\,^nC_r}{r + 1}$.',
    back: 'Integrate $(1 + x)^n = \\sum_{r=0}^n \\,^nC_r x^r$ from $0$ to $1$ (or use $\\frac{^nC_r}{r+1} = \\frac{^{n+1}C_{r+1}}{n+1}$):\n- $\\sum_{r=0}^n \\frac{^nC_r}{r + 1} = \\frac{2^{n+1} - 1}{n + 1}$\n- $\\sum_{r=0}^n \\frac{(-1)^r\\,^nC_r}{r + 1} = \\frac{1}{n + 1}$ (integrate $(1 - x)^n$ from $0$ to $1$!)'
  },
  {
    id: 'math-binomial-16',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Shortcut',
    front: 'How do you evaluate $\\sum_{r=0}^n \\frac{^nC_r}{r + 2}$ and $\\sum_{r=0}^n \\frac{(-1)^r\\,^nC_r}{r + 2}$?',
    back: 'Multiply $(1 \\pm x)^n$ by $x$ and integrate from $0$ to $1$:\n- $\\sum_{r=0}^n \\frac{^nC_r}{r + 2} = \\int_0^1 x(1+x)^n dx = \\frac{n \\cdot 2^{n+1} + 1}{(n + 1)(n + 2)}$\n- $\\sum_{r=0}^n \\frac{(-1)^r\\,^nC_r}{r + 2} = \\int_0^1 x(1-x)^n dx = \\frac{1}{(n + 1)(n + 2)}$'
  },
  {
    id: 'math-binomial-17',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Formula',
    front: 'State Vandermonde\'s Identity for $\\sum_{r=0}^k \\binom{m}{r}\\binom{n}{k - r}$.',
    back: '$$\\sum_{r=0}^k \\binom{m}{r}\\binom{n}{k - r} = \\binom{m + n}{k}$$\n\nProof: Compare the coefficient of $x^k$ on both sides of $(1 + x)^m (1 + x)^n = (1 + x)^{m+n}$.'
  },
  {
    id: 'math-binomial-18',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Formula',
    front: 'What are $\\sum_{r=0}^n (^nC_r)^2$ and the shifted product sum $\\sum_{r=0}^{n-k} \\,^nC_r \\cdot \\,^nC_{r+k}$?',
    back: 'Using $\\,^nC_r = \\,^nC_{n-r}$ and Vandermonde\'s identity:\n- $\\sum_{r=0}^n (^nC_r)^2 = \\binom{2n}{n} = \\frac{(2n)!}{(n!)^2}$\n- $\\sum_{r=0}^{n-k} \\,^nC_r \\,^nC_{r+k} = \\sum_{r=0}^{n-k} \\,^nC_r \\,^nC_{n-k-r} = \\binom{2n}{n - k}$'
  },
  {
    id: 'math-binomial-19',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Formula',
    front: 'Evaluate the alternating sum of squares $\\sum_{r=0}^n (-1)^r (^nC_r)^2$.',
    back: 'It is the coefficient of $x^n$ in $(1 - x)^n (1 + x)^n = (1 - x^2)^n$:\n$$\\sum_{r=0}^n (-1)^r (^nC_r)^2 = \\begin{cases} 0, & \\text{if } n \\text{ is odd} \\\\ (-1)^{n/2} \\binom{n}{n/2}, & \\text{if } n \\text{ is even} \\end{cases}$$'
  },
  {
    id: 'math-binomial-20',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Shortcut',
    front: 'Evaluate $\\sum_{r=0}^n r \\cdot (^nC_r)^2$ using the reverse-and-add shortcut.',
    back: 'Let $S = \\sum_{r=0}^n r(^nC_r)^2$. Replace $r \\to n - r$ and add:\n$$2S = n \\sum_{r=0}^n (^nC_r)^2 = n\\binom{2n}{n} \\implies S = \\frac{n}{2}\\binom{2n}{n} = n\\binom{2n - 1}{n - 1}$$'
  },
  {
    id: 'math-binomial-21',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Formula',
    front: 'State the Hockey-Stick (Christmas Stocking) Identity for $\\sum_{k=r}^n \\binom{k}{r}$.',
    back: '$$\\binom{r}{r} + \\binom{r+1}{r} + \\binom{r+2}{r} + \\dots + \\binom{n}{r} = \\binom{n + 1}{r + 1}$$\n\nProof: Replace $\\binom{r}{r}$ with $\\binom{r+1}{r+1}$ and repeatedly apply Pascal\'s rule $\\binom{k}{r+1} + \\binom{k}{r} = \\binom{k+1}{r+1}$!'
  },
  {
    id: 'math-binomial-22',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Shortcut',
    front: 'How do you evaluate the sum of every 3rd binomial coefficient $C_0 + C_3 + C_6 + \\dots$?',
    back: 'Substitute $x = 1, \\omega, \\omega^2$ into $(1 + x)^n$ and add (using $1 + \\omega^r + \\omega^{2r} = 3$ iff $3 \\mid r$):\n$$C_0 + C_3 + C_6 + \\dots = \\frac{(1+1)^n + (1+\\omega)^n + (1+\\omega^2)^n}{3} = \\frac{2^n + 2\\cos\\left(\\frac{n\\pi}{3}\\right)}{3}$$\n(Since $1 + \\omega = -\\omega^2 = e^{i\\pi/3}$ and $1 + \\omega^2 = -\\omega = e^{-i\\pi/3}$!)'
  },
  {
    id: 'math-binomial-23',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Shortcut',
    front: 'How do you evaluate the sum of every 4th binomial coefficient $C_0 + C_4 + C_8 + \\dots$?',
    back: 'Substitute $x = 1, -1, i, -i$ into $(1 + x)^n$ and add (since $1^r+(-1)^r+i^r+(-i)^r = 4$ iff $4 \\mid r$):\n$$C_0 + C_4 + C_8 + \\dots = \\frac{2^n + (1+i)^n + (1-i)^n}{4} = \\frac{2^n + 2\\cdot 2^{n/2}\\cos\\left(\\frac{n\\pi}{4}\\right)}{4}$$'
  },
  {
    id: 'math-binomial-24',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Shortcut',
    front: 'Evaluate the double binomial sums $\\sum\\sum_{0 \\le i < j \\le n} C_i C_j$ and $\\sum\\sum_{0 \\le i < j \\le n} (C_i + C_j)$.',
    back: '- $\\sum\\sum_{0 \\le i < j \\le n} C_i C_j = \\frac{1}{2}\\left[\\left(\\sum C_i\\right)^2 - \\sum C_i^2\\right] = \\frac{1}{2}\\left(2^{2n} - \\binom{2n}{n}\\right)$\n- $\\sum\\sum_{0 \\le i < j \\le n} (C_i + C_j) = n \\sum_{i=0}^n C_i = n \\cdot 2^n$ (each $C_k$ appears in $n$ unordered pairs!)'
  },
  {
    id: 'math-binomial-25',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Formula',
    front: 'State the Multinomial Theorem expansion and general term of $(x_1 + x_2 + \\dots + x_k)^n$.',
    back: '$$(x_1 + x_2 + \\dots + x_k)^n = \\sum_{r_1 + r_2 + \\dots + r_k = n} \\frac{n!}{r_1!\\, r_2! \\cdots r_k!} x_1^{r_1} x_2^{r_2} \\cdots x_k^{r_k}$$\n\nSummed over all non-negative integers $r_1, \\dots, r_k \\ge 0$ with $\\sum r_i = n$.\nSum of all multinomial coefficients $= k^n$.'
  },
  {
    id: 'math-binomial-26',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'JEE Trap',
    front: 'How many terms are in $(x_1 + x_2 + \\dots + x_k)^n$? Contrast $(x + y + z)^n$ vs $(1 + x + x^2)^n$!',
    back: '- For $k$ **independent** variables $(x_1 + \\dots + x_k)^n$: number of distinct terms $= \\binom{n + k - 1}{k - 1}$ (stars & bars!).\n  - For trinomial $(x + y + z)^n$: $\\binom{n + 2}{2} = \\frac{(n+1)(n+2)}{2}$.\n- **JEE Trap:** In $(1 + x + x^2)^n$, powers of $x$ run from $x^0$ to $x^{2n}$ and LIKE POWERS MERGE — so there are ONLY **$2n + 1$** distinct terms (NOT $\\binom{n+2}{2}$!).'
  },
  {
    id: 'math-binomial-27',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Shortcut',
    front: 'Explain the $(km \\pm 1)^n$ divisibility & remainder trick for finding the remainder when $a^N$ is divided by $m$.',
    back: 'Find a power $a^p = km \\pm 1$:\n- $(km + 1)^q = \\text{multiple of } m + 1 \\implies \\text{Rem} = 1$.\n- $(km - 1)^q = \\text{multiple of } m + (-1)^q \\implies \\text{Rem} = 1$ (if $q$ even), or $m - 1$ (if $q$ odd!).\n\n**Trap:** A remainder MUST satisfy $0 \\le R \\le m - 1$! If expansion yields $-r$, add $m$ to get $R = m - r$.'
  },
  {
    id: 'math-binomial-28',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Shortcut',
    front: 'How do you rapidly find the LAST TWO DIGITS of a large power like $7^{2027}$ or $3^{400}$ using the Binomial Theorem?',
    back: 'Last two digits $= N \\pmod{100}$. Raise base to a power ending in $1$ (e.g., $7^4 = 2401$, $3^{20} \\equiv 01$, $9^2 = 81$):\n$$(10k + 1)^m = 1 + m(10k) + \\binom{m}{2}(10k)^2 + \\dots \\equiv 10(km \\bmod 10) + 1 \\pmod{100}$$\n\nShortcut: Units digit is $1$, tens digit is simply $(k \\times m) \\bmod 10$!'
  },
  {
    id: 'math-binomial-29',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Shortcut',
    front: 'For $R = (\\sqrt{a} + b)^n = I + f$ ($I \\in \\mathbb{Z},\\; 0 < f < 1$) with $0 < \\sqrt{a} - b < 1$ and $f\' = (\\sqrt{a} - b)^n$, find the relation between $f, f\'$ and the parity of $I$.',
    back: 'Since $0 < f\' < 1$, eliminate odd powers of $\\sqrt{a}$:\n- **$n$ even:** $R + f\' = (\\sqrt{a}+b)^n + (\\sqrt{a}-b)^n = \\text{even integer} \\implies f + f\' = 1$ and **$I$ is odd**.\n- **$n$ odd:** $R - f\' = (\\sqrt{a}+b)^n - (\\sqrt{a}-b)^n = \\text{even integer} \\implies f = f\'$ and **$I$ is even**.\n\n(Note: If instead $0 < b - \\sqrt{a} < 1$ as in $(2+\\sqrt{3})^n$, then $(b+\\sqrt{a})^n + (b-\\sqrt{a})^n = \\text{even integer}$ for ALL $n \\in \\mathbb{N}$, so $f + f\' = 1$ and $I$ is ALWAYS odd!)'
  },
  {
    id: 'math-binomial-30',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Shortcut',
    front: 'For integral-fractional part problems $R = (\\sqrt{a} + b)^n = I + f$ with $a - b^2 = k$ (or $b^2 - a = k$), how do you instantaneously evaluate $R(1 - f)$ or $R \\cdot f$?',
    back: 'Multiply $R$ by its conjugate $f\' \\in (0, 1)$:\n- When $f + f\' = 1$ (so $f\' = 1 - f$): $R(1 - f) = R\\,f\' = |a - b^2|^n = k^n$.\n- When $f = f\'$: $R\\,f = R\\,f\' = (a - b^2)^n = k^n$.\n\nClassic example: For $R = (2 + \\sqrt{3})^n = I + f$, $f\' = (2 - \\sqrt{3})^n \\implies f + f\' = 1$, so $R(1 - f) = (4 - 3)^n = 1$!'
  },
  {
    id: 'math-binomial-31',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Formula',
    front: 'State the Binomial Series for ANY rational or negative index $n$ and its exact condition of validity.',
    back: '$$(1 + x)^n = 1 + nx + \\frac{n(n - 1)}{2!}x^2 + \\frac{n(n - 1)(n - 2)}{3!}x^3 + \\dots$$\n\n- **Validity:** Converges ONLY for $|x| < 1$ (infinite number of terms when $n \\notin \\mathbb{W}$).\n- General term: $T_{r+1} = \\frac{n(n-1)\\cdots(n - r + 1)}{r!} x^r$.'
  },
  {
    id: 'math-binomial-32',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Formula',
    front: 'What is the coefficient of $x^r$ in the negative binomial expansions $(1 - x)^{-n}$ and $(1 + x)^{-n}$ ($n \\in \\mathbb{N}, |x| < 1$)?',
    back: '- In $(1 - x)^{-n}$: $\\text{Coeff of } x^r = \\binom{n + r - 1}{r} = \\,^{n+r-1}C_r$\n- In $(1 + x)^{-n}$: $\\text{Coeff of } x^r = (-1)^r \\binom{n + r - 1}{r}$\n\n(Directly links Binomial Theorem to Beggar\'s Method in PnC!)'
  },
  {
    id: 'math-binomial-33',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Formula',
    front: 'Memorize the expansions of $(1 - x)^{-1}$, $(1 - x)^{-2}$, $(1 - x)^{-3}$, and $(1 + x)^{-1/2}$ ($|x| < 1$).',
    back: '- $(1 - x)^{-1} = 1 + x + x^2 + x^3 + \\dots = \\sum_{r=0}^\\infty x^r$\n- $(1 - x)^{-2} = 1 + 2x + 3x^2 + 4x^3 + \\dots = \\sum_{r=0}^\\infty (r + 1)x^r$\n- $(1 - x)^{-3} = 1 + 3x + 6x^2 + 10x^3 + \\dots = \\sum_{r=0}^\\infty \\frac{(r+1)(r+2)}{2}x^r$\n- $(1 + x)^{-1/2} = 1 - \\frac{1}{2}x + \\frac{1\\cdot 3}{2\\cdot 4}x^2 - \\frac{1\\cdot 3\\cdot 5}{2\\cdot 4\\cdot 6}x^3 + \\dots$'
  },
  {
    id: 'math-binomial-34',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'JEE Trap',
    front: 'How do you expand $(a + x)^n$ for a fractional/negative index $n$ when $|x| > |a|$ vs $|x| < |a|$?',
    back: 'You MUST factor out the LARGER magnitude term so the ratio has magnitude $< 1$!\n- If $|x| < |a|$: $(a + x)^n = a^n\\left(1 + \\frac{x}{a}\\right)^n$ (since $|x/a| < 1$).\n- If $|x| > |a|$: $(a + x)^n = x^n\\left(1 + \\frac{a}{x}\\right)^n$ (since $|a/x| < 1$).\n\nFor very small $|x| \\ll 1$: $(1 + x)^n \\approx 1 + nx$ (1st order) or $1 + nx + \\frac{n(n-1)}{2}x^2$ (2nd order).'
  },
  {
    id: 'math-binomial-35',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Concept',
    front: 'What classic inequality bounds $\\left(1 + \\frac{1}{n}\\right)^n$ for all $n \\in \\mathbb{N}$, and how does Binomial Theorem compare $(1.01)^{1000000}$ vs $10000$?',
    back: '- For all $n \\in \\mathbb{N}$: $2 \\le \\left(1 + \\frac{1}{n}\\right)^n < e \\approx 2.71828 < 3$, and it strictly increases to $e$ as $n \\to \\infty$.\n- Bernoulli / Binomial lower bound ($x > 0, n \\ge 2$): $(1 + x)^n > 1 + nx$.\n  - Example: $(1.01)^{10^6} = (1 + 0.01)^{10^6} > 1 + 10^6(0.01) = 10001 > 10000$!'
  },
  {
    id: 'math-binomial-36',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    tag: 'Shortcut',
    front: 'How do you find the coefficient of $x^k$ in a geometric sum of binomials like $\\sum_{r=0}^n (1 + x)^r$ or $\\sum_{r=0}^n (1 + x)^r (1 - x)^{n-r}$?',
    back: 'Sum the GP FIRST before extracting the coefficient!\n- $\\sum_{r=0}^n (1 + x)^r = \\frac{(1 + x)^{n+1} - 1}{x} \\implies \\text{Coeff of } x^k = \\text{Coeff of } x^{k+1} \\text{ in } (1+x)^{n+1} = \\binom{n+1}{k+1}$.\n- $\\sum_{r=0}^n (1+x)^r(1-x)^{n-r} = \\frac{(1+x)^{n+1} - (1-x)^{n+1}}{2x}$!'
  },

  // =========================================================================
  // 7. MATRICES & DETERMINANTS (36 cards)
  // =========================================================================
  {
    id: 'math-matrices-01',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'JEE Trap',
    front: 'List the 3 biggest traps in matrix multiplication ($AB$) compared to scalar multiplication.',
    back: '1. **Non-commutative:** $AB \\neq BA$ in general (even if both are square of the same order!).\n2. **Zero divisors exist:** $AB = O$ does **NOT** imply $A = O$ or $B = O$ (unless one is invertible!).\n3. **Cancellation fails:** $AB = AC$ does **NOT** imply $B = C$ unless $|A| \\neq 0$ (invertible)!\n\n(Also: $A_{m\\times n} B_{n\\times p}$ has order $m \\times p$, and multiplication IS associative: $(AB)C = A(BC)$.)'
  },
  {
    id: 'math-matrices-02',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'JEE Trap',
    front: 'Expand $(A + B)^2$ and $(A + B)(A - B)$ for square matrices $A, B$. When do standard scalar identities hold?',
    back: '- $(A + B)^2 = A^2 + AB + BA + B^2$\n- $(A + B)(A - B) = A^2 - AB + BA - B^2$\n\nThey reduce to $A^2 + 2AB + B^2$ and $A^2 - B^2$ **IFF $A$ and $B$ commute ($AB = BA$)**! (Note: $A$ always commutes with $I$ and any polynomial in $A$, so $(I + A)^n$ DOES obey the Binomial Theorem!)'
  },
  {
    id: 'math-matrices-03',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Formula',
    front: 'State all fundamental properties of the transpose $A^T$ (or $A\'$).',
    back: '- $(A^T)^T = A$\n- $(A \\pm B)^T = A^T \\pm B^T$\n- $(kA)^T = kA^T$\n- **Reversal law:** $(AB)^T = B^T A^T$ and $(ABC)^T = C^T B^T A^T$\n- $(A^n)^T = (A^T)^n$'
  },
  {
    id: 'math-matrices-04',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Concept',
    front: 'Define symmetric and skew-symmetric matrices, state the diagonal rule for skew-symmetric matrices, and write the unique decomposition of any square matrix $A$.',
    back: '- **Symmetric:** $A^T = A$ ($a_{ij} = a_{ji}$).\n- **Skew-symmetric:** $A^T = -A$ ($a_{ij} = -a_{ji} \\implies a_{ii} = 0$, all principal diagonal elements MUST be $0$!).\n- **Unique decomposition:**\n$$A = \\underbrace{\\frac{1}{2}(A + A^T)}_{\\text{Symmetric}} + \\underbrace{\\frac{1}{2}(A - A^T)}_{\\text{Skew-symmetric}}$$\n(Only the zero matrix $O$ is both symmetric and skew-symmetric.)'
  },
  {
    id: 'math-matrices-05',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'JEE Trap',
    front: 'What is the determinant $|A|$ of a skew-symmetric matrix $A$ of (i) ODD order $n$, and (ii) EVEN order $n$?',
    back: '- **Odd order $n$:** $|A| = |A^T| = |-A| = (-1)^n |A| = -|A| \\implies |A| = 0$ **ALWAYS**! (Hence an odd-order skew-symmetric matrix is NEVER invertible!)\n- **Even order $n$:** $|A|$ is NOT necessarily zero — it is always a **perfect square** (e.g., for $2\\times 2$, $\\begin{vmatrix}0 & a\\\\-a & 0\\end{vmatrix} = a^2$).'
  },
  {
    id: 'math-matrices-06',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Concept',
    front: 'If $A$ and $B$ are symmetric matrices, classify $AB + BA$, $AB - BA$, $AB$, $A^T A$, and $B^T A B$ (for arbitrary $B$).',
    back: '- $AB + BA$: always **symmetric**\n- $AB - BA$: always **skew-symmetric**\n- $AB$: symmetric **iff $AB = BA$** (they commute!)\n- $A^T A$ and $A A^T$: ALWAYS **symmetric** for ANY matrix $A$ (even rectangular!)\n- $B^T A B$: symmetric if $A$ is symmetric; skew-symmetric if $A$ is skew-symmetric!\n- Odd powers of skew-symmetric $A$ are skew-symmetric; even powers are symmetric.'
  },
  {
    id: 'math-matrices-07',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Formula',
    front: 'Define the Trace $\\text{Tr}(A)$ and state its cyclic invariance property (and trap!).',
    back: '$\\text{Tr}(A) = \\sum_{i=1}^n a_{ii}$ (sum of principal diagonal elements).\n\n- $\\text{Tr}(A \\pm B) = \\text{Tr}(A) \\pm \\text{Tr}(B)$, $\\;\\text{Tr}(kA) = k\\,\\text{Tr}(A)$, $\\;\\text{Tr}(A^T) = \\text{Tr}(A)$.\n- $\\text{Tr}(AB) = \\text{Tr}(BA)$ (whenever both products exist).\n- **Cyclic rule:** $\\text{Tr}(ABC) = \\text{Tr}(BCA) = \\text{Tr}(CAB)$ — **Trap:** NOT equal to $\\text{Tr}(ACB)$ in general!'
  },
  {
    id: 'math-matrices-08',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Concept',
    front: 'Define an Orthogonal Matrix $A$ and list its 4 key JEE properties.',
    back: 'A square matrix $A$ is **orthogonal** iff $A^T A = A A^T = I$ (i.e., $A^{-1} = A^T$).\n\nProperties:\n1. $|A| = \\pm 1$ (always invertible!)\n2. Rows (and columns) form an orthonormal set of unit vectors: each row has sum of squares $= 1$, and dot product of any two distinct rows $= 0$.\n3. $A^T$, $A^{-1}$, and product $AB$ of orthogonal matrices are orthogonal.\n4. Standard $2\\times 2$ orthogonal matrices: rotation $\\begin{pmatrix}\\cos\\theta & -\\sin\\theta\\\\\\sin\\theta & \\cos\\theta\\end{pmatrix}$ ($|A|=+1$) and reflection ($|A|=-1$).'
  },
  {
    id: 'math-matrices-09',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Concept',
    front: 'Define Idempotent, Involutory, Nilpotent, and Periodic matrices along with their determinant/trace properties.',
    back: '- **Idempotent:** $A^2 = A \\implies |A| = 0 \\text{ or } 1$ (if invertible, $A = I$); $A^n = A$ $\\forall n \\ge 1$; $(I - A)$ is also idempotent.\n- **Involutory:** $A^2 = I \\implies A^{-1} = A,\\; |A| = \\pm 1$; $(I+A)(I-A) = O$.\n- **Nilpotent** (index $k$): $A^k = O$ ($A^{k-1} \\neq O$) $\\implies |A| = 0$ and $\\text{Tr}(A) = 0$.\n- **Periodic** (period $k$): $A^{k+1} = A$ (least positive integer $k$).'
  },
  {
    id: 'math-matrices-10',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Shortcut',
    front: 'What is the $n$-th power of the $2\\times 2$ rotation matrix $R(\\theta) = \\begin{pmatrix}\\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta\\end{pmatrix}$?',
    back: 'Since $R(\\alpha)R(\\beta) = R(\\alpha + \\beta)$:\n$$[R(\\theta)]^n = R(n\\theta) = \\begin{pmatrix}\\cos(n\\theta) & -\\sin(n\\theta) \\\\ \\sin(n\\theta) & \\cos(n\\theta)\\end{pmatrix}$$\n\nAlso $[R(\\theta)]^{-1} = R(-\\theta) = [R(\\theta)]^T$ (it is orthogonal!).'
  },
  {
    id: 'math-matrices-11',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Shortcut',
    front: 'How do you instantaneously compute $A^n$ for unit upper-triangular matrices like $\\begin{pmatrix}1 & a \\\\ 0 & 1\\end{pmatrix}$ and $\\begin{pmatrix}1 & a & b \\\\ 0 & 1 & c \\\\ 0 & 0 & 1\\end{pmatrix}$?',
    back: '- $2\\times 2$: $\\begin{pmatrix}1 & a \\\\ 0 & 1\\end{pmatrix}^n = \\begin{pmatrix}1 & na \\\\ 0 & 1\\end{pmatrix}$.\n- $3\\times 3$: Write $A = I + N$ where $N$ is strictly upper triangular ($N^3 = O$!):\n$$A^n = (I + N)^n = I + nN + \\frac{n(n-1)}{2}N^2 = \\begin{pmatrix}1 & na & nb + \\frac{n(n-1)}{2}ac \\\\ 0 & 1 & nc \\\\ 0 & 0 & 1\\end{pmatrix}$$'
  },
  {
    id: 'math-matrices-12',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Formula',
    front: 'Summarize how elementary row/column operations affect the value of a determinant $\\Delta = |A|$.',
    back: '- Transpose: $|A^T| = |A|$.\n- Swap any 2 rows/cols ($R_i \\leftrightarrow R_j$): $\\Delta \\to -\\Delta$.\n- Multiply ONE row/col by $k$ ($R_i \\to kR_i$): $\\Delta \\to k\\Delta$.\n- Add multiple of another row ($R_i \\to R_i + kR_j, i \\neq j$): $\\Delta$ is **UNCHANGED**!\n- Two identical or proportional rows/cols $\\implies \\Delta = 0$.\n- Splitting: If one row is a sum of two rows, $\\Delta$ splits into the sum of two determinants.'
  },
  {
    id: 'math-matrices-13',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'JEE Trap',
    front: 'For $n \\times n$ matrices $A, B$ and scalar $k$, state the formulas for $|kA|$, $|AB|$, $|A^m|$, and $|A^{-1}|$.',
    back: '- $|kA| = k^n |A|$ (**JEE Trap:** $k$ comes out of ALL $n$ rows, so it is $k^n$, NOT $k$!)\n- $|AB| = |A||B| = |BA|$\n- $|A^m| = |A|^m$\n- $|A^{-1}| = \\frac{1}{|A|}$ ($|A| \\neq 0$)\n- **Trap:** $|A + B| \\neq |A| + |B|$ in general!'
  },
  {
    id: 'math-matrices-14',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Formula',
    front: 'What is the determinant of any diagonal, upper-triangular, or lower-triangular matrix?',
    back: 'It is simply the **product of its principal diagonal elements**:\n$$|A| = a_{11} a_{22} \\cdots a_{nn}$$\n\n(And for a block triangular matrix $\\begin{pmatrix}P & Q \\\\ O & R\\end{pmatrix}$, $|A| = |P||R|$!)'
  },
  {
    id: 'math-matrices-15',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Formula',
    front: 'Memorize the standard $3 \\times 3$ Vandermonde Determinant and its degree-3 variant.',
    back: '$$\\begin{vmatrix} 1 & 1 & 1 \\\\ a & b & c \\\\ a^2 & b^2 & c^2 \\end{vmatrix} = (a - b)(b - c)(c - a)$$\n\nDegree-3 variant:\n$$\\begin{vmatrix} 1 & 1 & 1 \\\\ a & b & c \\\\ a^3 & b^3 & c^3 \\end{vmatrix} = (a - b)(b - c)(c - a)(a + b + c)$$\nAnd with rows $a, b, c$; $a^2, b^2, c^2$; $a^3, b^3, c^3$: multiply by $abc$!'
  },
  {
    id: 'math-matrices-16',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Formula',
    front: 'Memorize the standard $3 \\times 3$ Cyclic (Circulant) Determinant $\\begin{vmatrix} a & b & c \\\\ b & c & a \\\\ c & a & b \\end{vmatrix}$.',
    back: '$$\\begin{vmatrix} a & b & c \\\\ b & c & a \\\\ c & a & b \\end{vmatrix} = -(a^3 + b^3 + c^3 - 3abc) = -\\frac{1}{2}(a + b + c)\\left[(a-b)^2 + (b-c)^2 + (c-a)^2\\right]$$\n\n**Sign insight:** If $a, b, c > 0$ are NOT all equal, this determinant is strictly **NEGATIVE**!'
  },
  {
    id: 'math-matrices-17',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Shortcut',
    front: 'What is the determinant of the $n \\times n$ symmetric matrix having $a$ on the diagonal and $b$ everywhere off the diagonal?',
    back: '$$\\det\\begin{pmatrix} a & b & \\cdots & b \\\\ b & a & \\cdots & b \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ b & b & \\cdots & a \\end{pmatrix}_{n\\times n} = \\big[a + (n - 1)b\\big](a - b)^{n - 1}$$\n\nFor $3\\times 3$: $(a + 2b)(a - b)^2$. (Derived by $C_1 \\to C_1 + C_2 + \\dots + C_n$!)'
  },
  {
    id: 'math-matrices-18',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Formula',
    front: 'How do you differentiate $\\Delta(x)$ (a $3\\times 3$ determinant of functions of $x$), and when can you push $\\sum_{r=1}^n$ inside a determinant?',
    back: '- **Differentiation:** Differentiate ONE row (or ONE column) at a time and sum the $3$ determinants:\n$$\\Delta\'(x) = \\det[R_1\', R_2, R_3] + \\det[R_1, R_2\', R_3] + \\det[R_1, R_2, R_3\']$$\n- **Summation / Integration:** You may apply $\\sum_{r=1}^n$ (or $\\int_a^b$) directly inside the determinant **ONLY IF** the index $r$ (or variable $x$) appears in **AT MOST ONE row (or ONE column)**!'
  },
  {
    id: 'math-matrices-19',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Concept',
    front: 'State the cofactor sign rule $C_{ij}$ and the crucial "wrong-row cofactor expansion" identity.',
    back: '- Cofactor: $C_{ij} = (-1)^{i+j} M_{ij}$ ($M_{ij}$ = minor of $a_{ij}$).\n- Same-row expansion: $\\sum_{j=1}^n a_{ij} C_{ij} = |A|$.\n- **Alien/Wrong-row expansion:** $\\sum_{j=1}^n a_{ij} C_{kj} = 0$ whenever $i \\neq k$! (Same holds for columns.)'
  },
  {
    id: 'math-matrices-20',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Formula',
    front: 'Define $\\text{adj}(A)$, state the fundamental adjoint identity, and give the instant $2\\times 2$ adjoint rule.',
    back: '- $\\text{adj}(A) = [C_{ij}]^T$ (TRANSPOSE of the cofactor matrix!).\n- **Fundamental identity:** $A \\cdot \\text{adj}(A) = \\text{adj}(A) \\cdot A = |A|\\,I_n$.\n- **$2\\times 2$ Shortcut:** For $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, swap diagonal ($a \\leftrightarrow d$) and negate off-diagonal ($b, c$):\n$$\\text{adj}(A) = \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$$'
  },
  {
    id: 'math-matrices-21',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Formula',
    front: 'For an $n \\times n$ matrix $A$, state the formulas for $|\\text{adj}(A)|$, $|\\text{adj}(\\text{adj}(A))|$, and $k$-times iterated $|\\text{adj}^k(A)|$.',
    back: '- $|\\text{adj}(A)| = |A|^{n - 1}$\n- $|\\text{adj}(\\text{adj}(A))| = |A|^{(n - 1)^2}$\n- $k$-times iterated: $\\big|\\text{adj}(\\text{adj}(\\cdots\\text{adj}(A)\\cdots))\\big| = |A|^{(n - 1)^k}$\n\n(For $n = 3$: $|\\text{adj}(A)| = |A|^2$, $|\\text{adj}(\\text{adj}(A))| = |A|^4$, $|\\text{adj}^3(A)| = |A|^8$! Huge JEE Main favorite!)'
  },
  {
    id: 'math-matrices-22',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Formula',
    front: 'For a non-singular $n \\times n$ matrix $A$, what is $\\text{adj}(\\text{adj}(A))$?',
    back: '$$\\text{adj}(\\text{adj}(A)) = |A|^{n - 2}\\, A$$\n\n- For $n = 3$: $\\text{adj}(\\text{adj}(A)) = |A|\\, A$.\n- For $n = 2$: $\\text{adj}(\\text{adj}(A)) = A$.'
  },
  {
    id: 'math-matrices-23',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Formula',
    front: 'List the 5 essential algebraic properties of the adjoint for $n \\times n$ matrices $A, B$.',
    back: '1. $\\text{adj}(AB) = \\text{adj}(B)\\,\\text{adj}(A)$ (reversal law!)\n2. $\\text{adj}(kA) = k^{n-1}\\,\\text{adj}(A)$ (Watch the power $n - 1$!)\n3. $\\text{adj}(A^T) = (\\text{adj}\\,A)^T$\n4. $\\text{adj}(A^m) = (\\text{adj}\\,A)^m$\n5. $\\text{adj}(A^{-1}) = (\\text{adj}\\,A)^{-1} = \\frac{A}{|A|}$ ($|A| \\neq 0$)'
  },
  {
    id: 'math-matrices-24',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Formula',
    front: 'When does $A^{-1}$ exist, what is its formula, and list its 5 algebra properties?',
    back: '$A^{-1} = \\frac{\\text{adj}(A)}{|A|}$ exists iff $|A| \\neq 0$ ($A$ is non-singular), and is unique.\n\n1. $(A^{-1})^{-1} = A$\n2. $(AB)^{-1} = B^{-1} A^{-1}$ (reversal law!)\n3. $(A^T)^{-1} = (A^{-1})^T$\n4. $(A^m)^{-1} = (A^{-1})^m$\n5. $(kA)^{-1} = \\frac{1}{k} A^{-1}$ ($k \\neq 0$)'
  },
  {
    id: 'math-matrices-25',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Shortcut',
    front: 'What is the instant power shortcut for a Rank-1 matrix $A = u v^T$ (where all rows are scalar multiples of one row)?',
    back: 'If $A = u v^T$ ($u, v$ column vectors), note $v^T u = \\text{Tr}(A)$ is a scalar, so:\n$$A^2 = (u v^T)(u v^T) = u(v^T u)v^T = \\text{Tr}(A)\\cdot A$$\n$$\\implies A^n = [\\text{Tr}(A)]^{n - 1}\\, A \\quad (\\forall n \\ge 1)$$\n\nExample: For $A = \\begin{pmatrix}1 & 1 & 1\\\\1 & 1 & 1\\\\1 & 1 & 1\\end{pmatrix}$, $\\text{Tr}(A) = 3 \\implies A^n = 3^{n-1} A$!'
  },
  {
    id: 'math-matrices-26',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Formula',
    front: 'State the Cayley-Hamilton Theorem for any $2 \\times 2$ matrix $A$.',
    back: 'Every $2 \\times 2$ matrix $A$ satisfies its own characteristic equation $\\det(A - \\lambda I) = 0$:\n$$A^2 - \\text{Tr}(A)\\, A + |A|\\, I = O$$\n\nExample: If $\\text{Tr}(A) = 0$ and $|A| = 1$, then $A^2 = -I \\implies A^4 = I$ instantly!'
  },
  {
    id: 'math-matrices-27',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Formula',
    front: 'State the Cayley-Hamilton Theorem for any $3 \\times 3$ matrix $A$.',
    back: '$$A^3 - \\text{Tr}(A)\\, A^2 + \\big(M_{11} + M_{22} + M_{33}\\big)\\, A - |A|\\, I = O$$\n\nwhere $M_{11} + M_{22} + M_{33} = \\text{Tr}(\\text{adj}\\,A) = \\frac{1}{2}\\left[(\\text{Tr}\\,A)^2 - \\text{Tr}(A^2)\\right]$ is the sum of principal $2\\times 2$ minors!'
  },
  {
    id: 'math-matrices-28',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Shortcut',
    front: 'How do you use Cayley-Hamilton to find $A^{-1}$ or evaluate high powers like $A^{50}$ without multiplying matrices?',
    back: '- **For $A^{-1}$** ($|A| \\neq 0$): Multiply the characteristic equation by $A^{-1}$ and isolate $A^{-1}$! E.g. for $2\\times 2$: $A^{-1} = \\frac{1}{|A|}[\\text{Tr}(A)\\,I - A]$.\n- **For $A^k$**: Divide polynomial $x^k$ by characteristic polynomial $p(x)$: $x^k = q(x)p(x) + r(x)$. Since $p(A) = O$, simply $A^k = r(A)$!'
  },
  {
    id: 'math-matrices-29',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Formula',
    front: 'State Cramer\'s Rule for solving a $3 \\times 3$ linear system $AX = B$ and the conditions for unique solution vs guaranteed no solution.',
    back: 'Let $D = |A|$, and $D_1, D_2, D_3$ be obtained by replacing columns $1, 2, 3$ of $D$ with $B$:\n- **Unique solution** iff $D \\neq 0$: $x = \\frac{D_1}{D},\\; y = \\frac{D_2}{D},\\; z = \\frac{D_3}{D}$.\n- **No solution (inconsistent)** if $D = 0$ AND at least one of $D_1, D_2, D_3$ is non-zero.'
  },
  {
    id: 'math-matrices-30',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'JEE Trap',
    front: 'In a $3 \\times 3$ system $AX = B$, if $D = D_1 = D_2 = D_3 = 0$, does the system ALWAYS have infinitely many solutions?',
    back: '**NO! Classic JEE Main Trap!**\nWhen $D = D_1 = D_2 = D_3 = 0$, the system can have **EITHER infinitely many solutions OR NO solution**!\n\nCounterexample: Three parallel distinct planes ($x+y+z=1$, $x+y+z=2$, $x+y+z=3$) have $D = D_1 = D_2 = D_3 = 0$, yet **ZERO solutions**! Always inspect the equations directly (eliminate one variable) to distinguish infinite vs no solution.'
  },
  {
    id: 'math-matrices-31',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Concept',
    front: 'Summarize the Matrix Method (using $\\text{adj}\\,A$) for analyzing consistency of $AX = B$.',
    back: 'Multiply by $\\text{adj}(A)$: $|A|X = (\\text{adj}\\,A)B$.\n- If $|A| \\neq 0$: **Consistent with unique solution** $X = A^{-1}B$.\n- If $|A| = 0$ and $(\\text{adj}\\,A)B \\neq O$: **Inconsistent (No solution)**.\n- If $|A| = 0$ and $(\\text{adj}\\,A)B = O$: **Either infinitely many solutions OR no solution** (must check equations!).'
  },
  {
    id: 'math-matrices-32',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Formula',
    front: 'Summarize the solution cases for a Homogeneous System of linear equations $AX = O$ ($n$ equations, $n$ unknowns).',
    back: 'A homogeneous system $AX = O$ is **ALWAYS consistent** (the trivial solution $X = O$ always works).\n- $|A| \\neq 0$: ONLY the **trivial solution** ($x = y = z = 0$).\n- $|A| = 0$: **Infinitely many non-trivial solutions**!'
  },
  {
    id: 'math-matrices-33',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Formula',
    front: 'Write the determinant formulas for the area of a triangle, collinearity of 3 points, and equation of a line through $(x_1, y_1)$ and $(x_2, y_2)$.',
    back: '- Area of $\\triangle$ with vertices $(x_1,y_1), (x_2,y_2), (x_3,y_3)$:\n$$\\Delta = \\frac{1}{2}\\left|\\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix}\\right|$$\n- Collinearity: determinant $= 0$.\n- Line through $(x_1,y_1)$ and $(x_2,y_2)$: $\\begin{vmatrix} x & y & 1 \\\\ x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\end{vmatrix} = 0$.'
  },
  {
    id: 'math-matrices-34',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Shortcut',
    front: 'If $C$ is the matrix of cofactors of $A$ ($n\\times n$), what is $|C|$? And for a real matrix $A$, what does $\\text{Tr}(A^T A) = 0$ imply?',
    back: '- Since $\\text{adj}(A) = C^T$, we have $|C| = |C^T| = |\\text{adj}(A)| = |A|^{n - 1}$.\n- For ANY real matrix $A$, $\\text{Tr}(A^T A) = \\sum_{i,j} a_{ij}^2$ (sum of squares of ALL entries of $A$!).\n  - Therefore $\\text{Tr}(A^T A) = 0 \\iff A^T A = O \\iff A = O$ (huge JEE shortcut!).'
  },
  {
    id: 'math-matrices-35',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Shortcut',
    front: 'If entries are chosen from a $k$-element set $S$ (e.g., $\\{0, 1\\}$), how many $n \\times n$ (i) total, (ii) symmetric, and (iii) skew-symmetric (for $S = \\{-1, 0, 1\\}$) matrices exist?',
    back: '- Total $n\\times n$ matrices: $k^{n^2}$\n- Symmetric $n\\times n$ matrices: $k^{\\frac{n(n+1)}{2}}$ (choose diagonal + upper triangle)\n- Skew-symmetric over $\\{-1, 0, 1\\}$: $3^{\\frac{n(n-1)}{2}}$ (diagonal forced to $0$, lower triangle forced to $-a_{ij}$!)\n- **Trap:** If $0 \\notin S$ (e.g., $S = \\{1, 2\\}$), there are **$0$** skew-symmetric matrices!'
  },
  {
    id: 'math-matrices-36',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    tag: 'Shortcut',
    front: 'If $B = P^{-1} A P$ (similar matrices; or $B = P^T A P$ when $P$ is orthogonal), what are $B^n$, $\\text{Tr}(B)$, and $|B|$?',
    back: '- $B^n = (P^{-1} A P)(P^{-1} A P)\\cdots(P^{-1} A P) = P^{-1} A^n P$!\n- If $P$ is orthogonal ($P^T = P^{-1}$) and $B = P^T A P$, then $B^n = P^T A^n P$ and $A^n = P B^n P^T$ (classic JEE Main 2020–2026 pattern!).\n- Invariants: $|B| = |A|$ and $\\text{Tr}(B) = \\text{Tr}(A)$.'
  }
];
