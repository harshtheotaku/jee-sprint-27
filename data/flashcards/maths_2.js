export const MATHS_FC_2 = [
  // ==================== 1. PROBABILITY (36 cards) ====================
  {
    id: 'math-prob-01',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Concept',
    front: 'State the classical definition of probability and the three fundamental Kolmogorov axioms.',
    back: 'For equally likely outcomes: $P(E) = \\frac{n(E)}{n(S)}$.\n\nAxioms:\n1. $0 \\le P(E) \\le 1$\n2. $P(S) = 1$ and $P(\\emptyset) = 0$\n3. If $A \\cap B = \\emptyset$, $P(A \\cup B) = P(A) + P(B)$.'
  },
  {
    id: 'math-prob-02',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Formula',
    front: 'How are "odds in favour" and "odds against" an event $E$ defined, and how do you recover $P(E)$ from odds $a:b$?',
    back: 'Odds in favour $= \\frac{P(E)}{P(E\')}$; Odds against $= \\frac{P(E\')}{P(E)}$.\n\nIf odds in favour are $a:b$, then $P(E) = \\frac{a}{a+b}$.\nIf odds against are $a:b$, then $P(E) = \\frac{b}{a+b}$.'
  },
  {
    id: 'math-prob-03',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Shortcut',
    front: 'What is the fastest strategy to compute $P(\\text{at least one success})$ in JEE problems?',
    back: 'Use the complementary event:\n$P(\\text{at least one}) = 1 - P(\\text{none})$.\n\nAlways check if counting "none" is simpler than summing $1, 2, \\dots, n$ cases!'
  },
  {
    id: 'math-prob-04',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Formula',
    front: 'State the Addition Theorem of probability for two events $A$ and $B$. When does it simplify to $P(A) + P(B)$?',
    back: '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.\n\nIt simplifies to $P(A \\cup B) = P(A) + P(B)$ if and only if $A$ and $B$ are mutually exclusive ($A \\cap B = \\emptyset$).'
  },
  {
    id: 'math-prob-05',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Formula',
    front: 'State the Addition Theorem (Inclusion-Exclusion) for three events $A, B, C$.',
    back: '$P(A \\cup B \\cup C) = P(A) + P(B) + P(C) - P(A \\cap B) - P(B \\cap C) - P(C \\cap A) + P(A \\cap B \\cap C)$.'
  },
  {
    id: 'math-prob-06',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Formula',
    front: 'Write formulas for $P(\\text{exactly one of } A, B)$ and $P(\\text{at most one of } A, B)$.',
    back: '$P(\\text{exactly one}) = P(A) + P(B) - 2P(A \\cap B) = P(A \\cup B) - P(A \\cap B)$.\n\n$P(\\text{at most one}) = 1 - P(A \\cap B)$.'
  },
  {
    id: 'math-prob-07',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Formula',
    front: 'For three events $A, B, C$, write $P(\\text{exactly one})$, $P(\\text{exactly two})$, and $P(\\text{at least two})$.',
    back: 'Let $S_1 = \\sum P(A)$, $S_2 = \\sum P(A \\cap B)$, $S_3 = P(A \\cap B \\cap C)$:\n• $P(\\text{exactly one}) = S_1 - 2S_2 + 3S_3$\n• $P(\\text{exactly two}) = S_2 - 3S_3$\n• $P(\\text{at least two}) = S_2 - 2S_3$.'
  },
  {
    id: 'math-prob-08',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Formula',
    front: 'How do De Morgan\'s Laws simplify $P(A\' \\cap B\')$ and $P(A\' \\cup B\')$?',
    back: '$P(A\' \\cap B\') = P((A \\cup B)\') = 1 - P(A \\cup B)$ (neither $A$ nor $B$).\n\n$P(A\' \\cup B\') = P((A \\cap B)\') = 1 - P(A \\cap B)$ (not both $A$ and $B$).'
  },
  {
    id: 'math-prob-09',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Shortcut',
    front: 'Given $P(A)$ and $P(B)$, what are the sharp minimum and maximum possible values of $P(A \\cap B)$ and $P(A \\cup B)$?',
    back: '$\\max(0,\\, P(A) + P(B) - 1) \\le P(A \\cap B) \\le \\min(P(A),\\, P(B))$.\n\n$\\max(P(A),\\, P(B)) \\le P(A \\cup B) \\le \\min(1,\\, P(A) + P(B))$.\n(Boole & Bonferroni bounds — favorite JEE Main inequality question!)'
  },
  {
    id: 'math-prob-10',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Formula',
    front: 'Define conditional probability $P(A|B)$ and state its complement and union rules.',
    back: '$P(A|B) = \\frac{P(A \\cap B)}{P(B)}$ (defined only for $P(B) > 0$).\n\n• $P(A\'|B) = 1 - P(A|B)$\n• $P((A \\cup C)|B) = P(A|B) + P(C|B) - P((A \\cap C)|B)$.\n(Conditioning on $B$ preserves all probability axioms!)'
  },
  {
    id: 'math-prob-11',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Formula',
    front: 'State the Multiplication Theorem (chain rule) of probability for 2 and 3 events.',
    back: '$P(A \\cap B) = P(A)\\,P(B|A) = P(B)\\,P(A|B)$.\n\nFor 3 events:\n$P(A \\cap B \\cap C) = P(A)\\,P(B|A)\\,P(C|A \\cap B)$.'
  },
  {
    id: 'math-prob-12',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'JEE Trap',
    front: 'JEE Trap: Can two events $A$ and $B$ with $P(A) > 0$ and $P(B) > 0$ be BOTH mutually exclusive AND independent?',
    back: 'NO — NEVER!\n\nMutually exclusive $\\implies P(A \\cap B) = 0$.\nIndependent $\\implies P(A \\cap B) = P(A)P(B) > 0$.\nContradiction! (Only possible if $P(A)=0$ or $P(B)=0$.)'
  },
  {
    id: 'math-prob-13',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Concept',
    front: 'If $A$ and $B$ are independent events, what can you say about $(A, B\')$, $(A\', B)$, and $(A\', B\')$?',
    back: 'ALL three pairs are also INDEPENDENT!\n\n• $P(A \\cap B\') = P(A)P(B\')$\n• $P(A\' \\cap B) = P(A\')P(B)$\n• $P(A\' \\cap B\') = P(A\')P(B\')$.'
  },
  {
    id: 'math-prob-14',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'JEE Trap',
    front: 'What is the difference between pairwise independence and mutual independence for three events $A, B, C$?',
    back: 'Pairwise independence requires only:\n$P(A \\cap B) = P(A)P(B)$, $P(B \\cap C) = P(B)P(C)$, $P(C \\cap A) = P(C)P(A)$.\n\nMutual independence ALSO requires:\n$P(A \\cap B \\cap C) = P(A)P(B)P(C)$.\nPairwise independence does NOT imply mutual independence!'
  },
  {
    id: 'math-prob-15',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Shortcut',
    front: 'If $n$ independent students attempt a problem with success probabilities $p_1, p_2, \\dots, p_n$, what is the probability the problem is solved?',
    back: '$P(\\text{solved}) = 1 - P(\\text{none solves it}) = 1 - (1-p_1)(1-p_2)\\cdots(1-p_n)$.\n\nAlso, $P(\\text{exactly one solves}) = \\sum_{i=1}^n p_i \\prod_{j \\ne i}(1-p_j)$.'
  },
  {
    id: 'math-prob-16',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Formula',
    front: 'State the Law of Total Probability for a partition $\\{B_1, B_2, \\dots, B_n\\}$ of sample space $S$.',
    back: 'If $B_i$ are mutually exclusive and exhaustive ($\\bigcup B_i = S$), then for any event $E$:\n$P(E) = \\sum_{i=1}^{n} P(B_i)\\,P(E|B_i)$.'
  },
  {
    id: 'math-prob-17',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Formula',
    front: 'State Bayes\' Theorem for finding the posterior probability $P(B_k | E)$ given an observed event $E$.',
    back: '$P(B_k | E) = \\frac{P(B_k)\\,P(E|B_k)}{\\sum_{i=1}^{n} P(B_i)\\,P(E|B_i)}$.\n\nTip: Use whenever the problem asks "Given that the outcome $E$ occurred, find the probability it came from cause $B_k$."'
  },
  {
    id: 'math-prob-18',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'JEE Trap',
    front: 'A man speaks truth with probability $p$. He reports that a die showed a 6. What is the probability it was actually a 6?',
    back: 'By Bayes\' theorem:\n$P(6|\\text{reports }6) = \\frac{\\frac{1}{6}\\cdot p}{\\frac{1}{6}\\cdot p + \\frac{5}{6}\\cdot(1-p)} = \\frac{p}{p + 5(1-p)}$.\n\nTrap: When lying (die $\\ne 6$), he says "6" with probability $1-p$ (in standard NCERT/JEE wording where he simply contradicts reality).'
  },
  {
    id: 'math-prob-19',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Formula',
    front: 'For a discrete random variable $X$ with PMF $p_i = P(X = x_i)$, state the validity conditions and Mean (Expectation) $E(X)$.',
    back: 'Validity: $p_i \\ge 0$ for all $i$, and $\\sum p_i = 1$.\n\nExpectation (Mean):\n$\\mu = E(X) = \\sum x_i p_i$.'
  },
  {
    id: 'math-prob-20',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Formula',
    front: 'State the computational formula for Variance $\\text{Var}(X)$ and Standard Deviation $\\sigma_X$ of a random variable $X$.',
    back: '$\\text{Var}(X) = E[(X - \\mu)^2] = E(X^2) - [E(X)]^2 = \\sum x_i^2 p_i - \\left(\\sum x_i p_i\\right)^2$.\n\nStandard deviation: $\\sigma_X = \\sqrt{\\text{Var}(X)}$.\nNote: Always $E(X^2) \\ge [E(X)]^2$ since $\\text{Var}(X) \\ge 0$.'
  },
  {
    id: 'math-prob-21',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Formula',
    front: 'How do $E(X)$, $\\text{Var}(X)$, and $\\sigma_X$ transform under a linear change $Y = aX + b$?',
    back: '• $E(aX + b) = a\\,E(X) + b$\n• $\\text{Var}(aX + b) = a^2\\,\\text{Var}(X)$\n• $\\sigma_{aX+b} = |a|\\,\\sigma_X$.\n\nAdding a constant $b$ NEVER changes variance or SD!'
  },
  {
    id: 'math-prob-22',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'JEE Trap',
    front: 'Compare $E(X + Y)$ vs $\\text{Var}(X \\pm Y)$ for two random variables $X$ and $Y$. When is independence required?',
    back: '• $E(X + Y) = E(X) + E(Y)$ holds ALWAYS (even if $X, Y$ are dependent!).\n• $\\text{Var}(X \\pm Y) = \\text{Var}(X) + \\text{Var}(Y)$ holds ONLY if $X, Y$ are independent (or uncorrelated).\nTrap: Notice the $+$ sign even for $\\text{Var}(X - Y)$!'
  },
  {
    id: 'math-prob-23',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Formula',
    front: 'Give the PMF of a Binomial distribution $X \\sim B(n, p)$ and its four Bernoulli-trial conditions.',
    back: '$P(X = r) = {}^nC_r\\, p^r q^{n-r}$, where $q = 1 - p$ and $r = 0, 1, \\dots, n$.\n\nConditions: (1) Fixed finite $n$, (2) Independent trials, (3) Only 2 outcomes (success/failure), (4) Constant success probability $p$.'
  },
  {
    id: 'math-prob-24',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'JEE Trap',
    front: 'What are the mean $\\mu$ and variance $\\sigma^2$ of $B(n, p)$? What inequality MUST always hold between them?',
    back: '$\\mu = np$, $\\sigma^2 = npq$, $\\sigma = \\sqrt{npq}$.\n\nCrucial JEE Trap: For $0 < p < 1$, ALWAYS $\\mu > \\sigma^2$ (since $q = 1-p < 1$).\nIf a question gives mean $= 4$, variance $= 5$, NO Binomial distribution exists! Also $q = \\sigma^2 / \\mu$.'
  },
  {
    id: 'math-prob-25',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Shortcut',
    front: 'How do you find the mode (most probable value of $r$) of a Binomial distribution $B(n, p)$?',
    back: 'Compute $k = (n + 1)p$:\n• If $k$ is NOT an integer: unique mode is $\\lfloor (n+1)p \\rfloor$.\n• If $k$ IS an integer: bimodal, with TWO equal maxima at $r = k$ and $r = k - 1$.'
  },
  {
    id: 'math-prob-26',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Concept',
    front: 'If $X \\sim B(n_1, p)$ and $Y \\sim B(n_2, p)$ are independent with the SAME $p$, what is the distribution of $X + Y$?',
    back: '$X + Y \\sim B(n_1 + n_2,\\, p)$.\n\nTrap: Does NOT hold if $p_1 \\ne p_2$!'
  },
  {
    id: 'math-prob-27',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Shortcut',
    front: 'Two players $A$ and $B$ alternate trials (with success probabilities $p_1, p_2$ respectively). $A$ starts first. What is $P(A \\text{ wins})$?',
    back: '$P(A \\text{ wins}) = p_1 + q_1 q_2 p_1 + (q_1 q_2)^2 p_1 + \\dots = \\frac{p_1}{1 - q_1 q_2}$.\n\nIf both have the same $p$: $P(A \\text{ wins}) = \\frac{p}{1 - q^2} = \\frac{1}{1+q}$, and $P(B \\text{ wins}) = \\frac{q}{1+q}$.'
  },
  {
    id: 'math-prob-28',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Concept',
    front: 'What is Geometric Probability, and what is the answer to the classic "meeting within $t$ minutes in a $[0, T]$ interval" problem?',
    back: 'For continuous uniform sample spaces: $P(E) = \\frac{\\text{Favourable length / area / volume}}{\\text{Total length / area / volume}}$.\n\nIf $X, Y \\in [0, T]$ independently, $P(|X - Y| \\le t) = 1 - \\left(1 - \\frac{t}{T}\\right)^2$ (area of strip inside $T \\times T$ square).'
  },
  {
    id: 'math-prob-29',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Concept',
    front: 'An urn has $W$ white and $B$ black balls. Compare drawing $k$ balls WITH replacement vs WITHOUT replacement to get $r$ white balls.',
    back: '• WITH replacement (independent, Binomial):\n$P = {}^kC_r \\left(\\frac{W}{W+B}\\right)^r \\left(\\frac{B}{W+B}\\right)^{k-r}$.\n\n• WITHOUT replacement (Hypergeometric):\n$P = \\frac{{}^WC_r \\cdot {}^BC_{k-r}}{{}^{W+B}C_k}$.'
  },
  {
    id: 'math-prob-30',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Shortcut',
    front: 'Urn 1 has $w_1$ white, $b_1$ black balls; Urn 2 has $w_2$ white, $b_2$ black. One ball is transferred unseen from Urn 1 to Urn 2, then a ball is drawn from Urn 2. Find $P(\\text{White})$.',
    back: 'By Law of Total Probability:\n$P(W_2) = P(W_1)\\frac{w_2+1}{w_2+b_2+1} + P(B_1)\\frac{w_2}{w_2+b_2+1}$\n$= \\frac{w_2 + P(W_1)}{w_2 + b_2 + 1}$.\n\nNeat shortcut: Expected white balls in Urn 2 becomes $w_2 + \\frac{w_1}{w_1+b_1}$!'
  },
  {
    id: 'math-prob-31',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Concept',
    front: 'In the Monty Hall problem (3 doors, 1 car, 2 goats), you pick Door 1 and the host intentionally opens another door showing a goat. Should you switch?',
    back: 'YES! Switching doubles your winning probability from $\\frac{1}{3}$ to $\\frac{2}{3}$.\n\nReason: Your initial pick had $P = \\frac{1}{3}$ (car) and $P = \\frac{2}{3}$ (goat). The host\'s informed reveal concentrates the entire $\\frac{2}{3}$ probability onto the single remaining unopened door.'
  },
  {
    id: 'math-prob-32',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Shortcut',
    front: 'What is the quick count of outcomes for the sum $S$ when throwing TWO fair dice ($n(S) = 36$)?',
    back: 'Number of ways to get sum $k$ ($2 \\le k \\le 12$) is:\n$6 - |k - 7|$.\n\nCounts: $1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1$ for sums $2, 3, \\dots, 12$.\nMost likely sum is $7$ ($P = \\frac{6}{36} = \\frac{1}{6}$). Symmetric: $P(S=k) = P(S=14-k)$.'
  },
  {
    id: 'math-prob-33',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Shortcut',
    front: 'For THREE fair dice ($n(S) = 216$), how do you quickly count ways to get sum $k$?',
    back: 'Use generating function / stars-and-bars with inclusion-exclusion:\nCoeff. of $x^k$ in $(x + x^2 + \\dots + x^6)^3 = x^3(1-x^6)^3(1-x)^{-3}$.\n\nSymmetry: $P(S = k) = P(S = 21 - k)$. Max probability at $k = 10$ and $11$ ($27/216 = 1/8$ each).'
  },
  {
    id: 'math-prob-34',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'JEE Trap',
    front: 'Standard 52-card deck JEE traps: How many face cards, honour cards, and red kings exist? Does "2 cards drawn at once" differ from "one by one without replacement"?',
    back: '• Face cards $= 12$ ($J, Q, K$ of 4 suits — Ace is NOT a face card!)\n• Honour cards $= 16$ ($A, J, Q, K$ of 4 suits)\n• Red Kings $= 2$ (Hearts, Diamonds).\n\nDrawing 2 cards simultaneously gives the EXACT same probabilities as drawing one-by-one without replacement (when order is ignored).'
  },
  {
    id: 'math-prob-35',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'JEE Trap',
    front: 'What is the probability of getting 53 Sundays in (a) a non-leap year, (b) a leap year, and (c) a randomly chosen year in a 400-year cycle?',
    back: '• Non-leap year ($52\\text{ wks} + 1\\text{ day}$): $P = \\frac{1}{7}$.\n• Leap year ($52\\text{ wks} + 2\\text{ consecutive days}$): $P = \\frac{2}{7}$.\n• Also in a leap year: $P(53\\text{ Sun AND }53\\text{ Mon}) = \\frac{1}{7}$; $P(53\\text{ Sun OR }53\\text{ Mon}) = \\frac{3}{7}$.\n(Trap: Century years like 1900 are NOT leap years; divisible by 400 like 2000 ARE!)'
  },
  {
    id: 'math-prob-36',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'Probability',
    tag: 'Formula',
    front: 'If $n$ distinct letters are placed randomly into $n$ addressed envelopes, what is the probability that NONE goes into its correct envelope (Derangement)?',
    back: '$P(D_n) = \\frac{D_n}{n!} = 1 - \\frac{1}{1!} + \\frac{1}{2!} - \\frac{1}{3!} + \\dots + \\frac{(-1)^n}{n!} \\approx \\frac{1}{e}$.\n\nMemorize small derangements:\n$D_1 = 0$, $D_2 = 1$, $D_3 = 2$, $D_4 = 9$, $D_5 = 44$.\n$P(\\text{at least one right}) = 1 - P(D_n)$.'
  },

  // ==================== 2. STATISTICS (MEAN, VARIANCE, SD) (36 cards) ====================
  {
    id: 'math-stats-01',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Formula',
    front: 'Write the arithmetic mean formulas for ungrouped data, discrete frequency data, and weighted data.',
    back: '• Ungrouped: $\\bar{x} = \\frac{1}{n}\\sum_{i=1}^n x_i$\n• Frequency table: $\\bar{x} = \\frac{\\sum f_i x_i}{N}$ where $N = \\sum f_i$ ($x_i$ = class mark for grouped data)\n• Weighted mean: $\\bar{x}_w = \\frac{\\sum w_i x_i}{\\sum w_i}$.'
  },
  {
    id: 'math-stats-02',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Concept',
    front: 'What is the algebraic sum of deviations of all observations from their arithmetic mean $\\bar{x}$?',
    back: '$\\sum_{i=1}^n (x_i - \\bar{x}) = 0$ (and $\\sum f_i (x_i - \\bar{x}) = 0$).\n\nUseful JEE check: Mean is the exact center of mass (balancing point) of the dataset.'
  },
  {
    id: 'math-stats-03',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Formula',
    front: 'State the Step-Deviation (Short-Cut) method for computing the mean of grouped data with equal class width $h$.',
    back: 'Choose an assumed mean $A$ and define $u_i = \\frac{x_i - A}{h}$.\n\nThen:\n$\\bar{x} = A + h\\left(\\frac{\\sum f_i u_i}{N}\\right)$.'
  },
  {
    id: 'math-stats-04',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Concept',
    front: 'How do you find the Median of $n$ ungrouped observations for odd $n$ vs even $n$?',
    back: 'Step 1: ALWAYS sort the data in ascending (or descending) order first!\n\n• If $n$ is odd: $\\text{Median} = \\left(\\frac{n+1}{2}\\right)\\text{-th term}$.\n• If $n$ is even: $\\text{Median} = \\frac{1}{2}\\left[\\left(\\frac{n}{2}\\right)\\text{-th} + \\left(\\frac{n}{2}+1\\right)\\text{-th}\\right]$.'
  },
  {
    id: 'math-stats-05',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Formula',
    front: 'State the Median formula for a continuous grouped frequency distribution. What is the inclusive-class trap?',
    back: '$\\text{Median} = l + \\left(\\frac{\\frac{N}{2} - cf}{f}\\right)h$\nwhere $l$ = lower limit of median class (first class with $cf \\ge N/2$), $cf$ = cumulative freq of PRECEDING class, $f$ = freq of median class, $h$ = class width.\n\nTrap: Convert inclusive classes (e.g. $10\\text{–}19, 20\\text{–}29$) to exclusive ($9.5\\text{–}19.5, 19.5\\text{–}29.5$) first!'
  },
  {
    id: 'math-stats-06',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Formula',
    front: 'State the Mode formula for a continuous grouped frequency distribution.',
    back: '$\\text{Mode} = l + \\left(\\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\right)h$\nwhere $f_1$ = max frequency (modal class), $f_0$ = preceding class frequency, $f_2$ = succeeding class frequency, $l$ = lower limit, $h$ = class width.'
  },
  {
    id: 'math-stats-07',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Formula',
    front: 'State Karl Pearson\'s empirical relation connecting Mean, Median, and Mode for a moderately skewed distribution.',
    back: '$\\text{Mode} = 3\\,\\text{Median} - 2\\,\\text{Mean}$\n\nEquivalently: $\\text{Mean} - \\text{Mode} = 3(\\text{Mean} - \\text{Median})$.\n(Median always lies between Mean and Mode!)'
  },
  {
    id: 'math-stats-08',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Graph',
    front: 'How are Mean, Median, and Mode ordered in (a) Symmetric, (b) Positively skewed, and (c) Negatively skewed distributions?',
    back: '• Symmetric (bell curve): $\\text{Mean} = \\text{Median} = \\text{Mode}$\n• Positively skewed (long right tail): $\\text{Mode} < \\text{Median} < \\text{Mean}$\n• Negatively skewed (long left tail): $\\text{Mean} < \\text{Median} < \\text{Mode}$.',
    diagram: 'math-normal-dist'
  },
  {
    id: 'math-stats-09',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Formula',
    front: 'Define Range and Coefficient of Range. What is the main drawback of Range as a measure of dispersion?',
    back: '$\\text{Range} = x_{\\max} - x_{\\min}$.\n$\\text{Coefficient of Range} = \\frac{x_{\\max} - x_{\\min}}{x_{\\max} + x_{\\min}}$.\n\nDrawback: Depends ONLY on the two extreme values and ignores all intermediate observations.'
  },
  {
    id: 'math-stats-10',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Formula',
    front: 'Write the formulas for Mean Deviation (MD) about the Mean $\\bar{x}$ and about the Median $M$.',
    back: '$\\text{MD}(\\bar{x}) = \\frac{1}{N}\\sum f_i |x_i - \\bar{x}|$\n\n$\\text{MD}(M) = \\frac{1}{N}\\sum f_i |x_i - M|$.\n\nFor ungrouped data, replace $f_i$ by $1$ and $N$ by $n$.'
  },
  {
    id: 'math-stats-11',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'JEE Trap',
    front: 'For which value of $A$ is the sum of absolute deviations $\\sum_{i=1}^n |x_i - A|$ (and hence Mean Deviation) MINIMUM?',
    back: 'It is MINIMUM when $A = \\text{Median}$!\n\nTherefore, ALWAYS: $\\text{MD}(\\text{Median}) \\le \\text{MD}(\\text{Mean})$.\n(If $n$ is even, any $A$ in the closed interval between the two middle sorted values minimizes it!)'
  },
  {
    id: 'math-stats-12',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Formula',
    front: 'For which value of $A$ is the sum of squared deviations $\\sum_{i=1}^n (x_i - A)^2$ MINIMUM, and what is its exact value for any $A$?',
    back: 'It is MINIMUM when $A = \\bar{x}$ (Arithmetic Mean)!\n\nParallel-axis identity:\n$\\sum_{i=1}^n (x_i - A)^2 = \\sum_{i=1}^n (x_i - \\bar{x})^2 + n(\\bar{x} - A)^2 = n\\sigma^2 + n(\\bar{x} - A)^2$.\n(Huge shortcut when deviations from an arbitrary number $A$ are given!)'
  },
  {
    id: 'math-stats-13',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Graph',
    front: 'State the definition and computational shortcut for Variance $\\sigma^2$ of $n$ observations.',
    back: '$\\sigma^2 = \\frac{1}{n}\\sum_{i=1}^n (x_i - \\bar{x})^2 = \\frac{1}{n}\\sum_{i=1}^n x_i^2 - \\bar{x}^2$.\n\nAlways use $\\frac{\\sum x_i^2}{n} - \\bar{x}^2$ in JEE calculations — much faster when $\\bar{x}$ is non-integer!',
    diagram: 'math-normal-dist'
  },
  {
    id: 'math-stats-14',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Formula',
    front: 'Write the variance formula for grouped frequency data using the step-deviation variable $u_i = \\frac{x_i - A}{h}$.',
    back: '$\\sigma_x^2 = h^2\\,\\sigma_u^2 = h^2\\left[\\frac{\\sum f_i u_i^2}{N} - \\left(\\frac{\\sum f_i u_i}{N}\\right)^2\\right]$.\n\nNotice $A$ disappears completely because variance is independent of change of origin!'
  },
  {
    id: 'math-stats-15',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Concept',
    front: 'Define Standard Deviation $\\sigma$. When is $\\sigma^2 = 0$?',
    back: '$\\sigma = \\sqrt{\\text{Var}(X)} \\ge 0$ (has the SAME units as $x_i$, unlike variance which has squared units).\n\n$\\sigma^2 = 0 \\iff$ ALL observations are IDENTICAL ($x_1 = x_2 = \\dots = x_n = \\bar{x}$).'
  },
  {
    id: 'math-stats-16',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Formula',
    front: 'What are the Mean and Variance of the first $n$ natural numbers $1, 2, 3, \\dots, n$?',
    back: '• Mean: $\\bar{x} = \\frac{n+1}{2}$\n• Variance: $\\sigma^2 = \\frac{n^2 - 1}{12}$\n• SD: $\\sigma = \\sqrt{\\frac{n^2 - 1}{12}}$.\n\n(Derived via $\\frac{1}{n}\\cdot\\frac{n(n+1)(2n+1)}{6} - \\left(\\frac{n+1}{2}\\right)^2$.)'
  },
  {
    id: 'math-stats-17',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Shortcut',
    front: 'What is the Variance of ANY $n$-term Arithmetic Progression $a, a+d, a+2d, \\dots, a+(n-1)d$?',
    back: '$\\sigma^2 = d^2\\left(\\frac{n^2 - 1}{12}\\right)$ and $\\sigma = |d|\\sqrt{\\frac{n^2 - 1}{12}}$.\n\nNotice it is completely INDEPENDENT of the first term $a$! (Because $x_k = (a - d) + d\\cdot k$.)'
  },
  {
    id: 'math-stats-18',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Shortcut',
    front: 'What are the Mean and Variance of (a) the first $n$ odd natural numbers, and (b) the first $n$ even natural numbers?',
    back: 'Both are APs with common difference $d = 2$!\n\n• First $n$ odd ($1, 3, \\dots, 2n-1$): $\\bar{x} = n$, $\\sigma^2 = \\frac{n^2 - 1}{3}$.\n• First $n$ even ($2, 4, \\dots, 2n$): $\\bar{x} = n+1$, $\\sigma^2 = \\frac{n^2 - 1}{3}$.\nBoth have the EXACT same variance!'
  },
  {
    id: 'math-stats-19',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Shortcut',
    front: 'What are the Mean and Variance of the $2n + 1$ consecutive integers $-n, -(n-1), \\dots, 0, \\dots, n-1, n$?',
    back: '• Mean: $\\bar{x} = 0$ (by symmetry)\n• Variance: $\\sigma^2 = \\frac{(2n+1)^2 - 1}{12} = \\frac{4n^2 + 4n}{12} = \\frac{n(n+1)}{3}$.'
  },
  {
    id: 'math-stats-20',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Shortcut',
    front: 'Find the Mean and Variance when observations $x_r = r$ ($r = 0, 1, \\dots, n$) occur with binomial frequencies $f_r = {}^nC_r$.',
    back: 'Total frequency $N = \\sum {}^nC_r = 2^n$, so $p_r = {}^nC_r (1/2)^n$ — which is $B(n, 1/2)$!\n\n• Mean: $\\bar{x} = \\frac{n}{2}$\n• Variance: $\\sigma^2 = \\frac{n}{4}$.\n(Instant 5-second JEE Main shortcut!)'
  },
  {
    id: 'math-stats-21',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Formula',
    front: 'Define Coefficient of Variation (CV). What does a LOWER CV signify when comparing two datasets?',
    back: '$\\text{CV} = \\frac{\\sigma}{\\bar{x}} \\times 100$ (dimensionless percentage, defined for $\\bar{x} \\ne 0$).\n\nA LOWER CV means LESS relative variability (i.e., MORE consistent / uniform / stable data).'
  },
  {
    id: 'math-stats-22',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Concept',
    front: 'Effect of Change of Origin: If every observation $x_i$ is shifted to $y_i = x_i + b$, how do Mean, Median, Mode, Range, MD, Variance, and SD change?',
    back: '• Measures of position (Mean, Median, Mode): ALL shift by $+b$.\n• Measures of dispersion (Range, MD, Variance, SD): ALL stay COMPLETELY UNCHANGED!\n(Adding/subtracting a constant only slides the distribution without stretching it.)'
  },
  {
    id: 'math-stats-23',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'JEE Trap',
    front: 'Effect of Change of Origin & Scale: If $y_i = ax_i + b$ ($a \\ne 0$), write the new Mean, Variance, SD, and MD. Watch the sign of $a$!',
    back: '• $\\bar{y} = a\\bar{x} + b$\n• $\\sigma_y^2 = a^2\\,\\sigma_x^2$\n• $\\sigma_y = |a|\\,\\sigma_x$ (NEVER $a\\sigma_x$ if $a < 0$!)\n• $\\text{MD}_y = |a|\\,\\text{MD}_x$.'
  },
  {
    id: 'math-stats-24',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Formula',
    front: 'State the Combined Mean formula for two groups of sizes $n_1, n_2$ with means $\\bar{x}_1, \\bar{x}_2$.',
    back: '$\\bar{x} = \\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}$.\n\nNote: $n_1(\\bar{x}_1 - \\bar{x}) + n_2(\\bar{x}_2 - \\bar{x}) = 0$.'
  },
  {
    id: 'math-stats-25',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Formula',
    front: 'State the Combined Variance formula for two groups $(n_1, \\bar{x}_1, \\sigma_1^2)$ and $(n_2, \\bar{x}_2, \\sigma_2^2)$.',
    back: '$\\sigma^2 = \\frac{n_1(\\sigma_1^2 + d_1^2) + n_2(\\sigma_2^2 + d_2^2)}{n_1 + n_2}$,\nwhere $d_1 = \\bar{x}_1 - \\bar{x}$ and $d_2 = \\bar{x}_2 - \\bar{x}$.'
  },
  {
    id: 'math-stats-26',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Shortcut',
    front: 'Write the direct "difference-of-means" form of Combined Variance (no need to compute $\\bar{x}$ first!), and its special case when $n_1 = n_2$.',
    back: '$\\sigma^2 = \\frac{n_1\\sigma_1^2 + n_2\\sigma_2^2}{n_1 + n_2} + \\frac{n_1 n_2}{(n_1 + n_2)^2}(\\bar{x}_1 - \\bar{x}_2)^2$.\n\nWhen $n_1 = n_2$:\n$\\sigma^2 = \\frac{\\sigma_1^2 + \\sigma_2^2}{2} + \\frac{(\\bar{x}_1 - \\bar{x}_2)^2}{4}$.'
  },
  {
    id: 'math-stats-27',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Shortcut',
    front: 'An observation $x_{\\text{old}}$ was wrongly recorded instead of $x_{\\text{new}}$ among $n$ data points. How do you compute the corrected Mean and Variance?',
    back: '1. Recover incorrect sums: $\\sum x_{\\text{inc}} = n\\bar{x}$ and $\\sum x_{\\text{inc}}^2 = n(\\sigma^2 + \\bar{x}^2)$.\n2. Update:\n$\\sum x_{\\text{corr}} = \\sum x_{\\text{inc}} - x_{\\text{old}} + x_{\\text{new}}$\n$\\sum x_{\\text{corr}}^2 = \\sum x_{\\text{inc}}^2 - x_{\\text{old}}^2 + x_{\\text{new}}^2$.\n3. Recompute $\\bar{x}_{\\text{corr}} = \\frac{\\sum x_{\\text{corr}}}{n}$ and $\\sigma_{\\text{corr}}^2 = \\frac{\\sum x_{\\text{corr}}^2}{n} - \\bar{x}_{\\text{corr}}^2$.'
  },
  {
    id: 'math-stats-28',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'JEE Trap',
    front: 'If one observation EQUAL to the mean $\\bar{x}$ is REMOVED from $n$ observations (variance $\\sigma^2$), how do the new Mean and Variance behave?',
    back: '• New Mean $= \\bar{x}$ (unchanged!).\n• $\\sum(x_i - \\bar{x})^2$ is unchanged (since $(\\bar{x}-\\bar{x})^2 = 0$), but divisor drops from $n$ to $n-1$!\n• So $\\sigma_{\\text{new}}^2 = \\frac{n}{n-1}\\sigma^2 > \\sigma^2$ (variance INCREASES!).'
  },
  {
    id: 'math-stats-29',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Shortcut',
    front: 'If a new observation $x_{n+1} = \\bar{x}$ is ADDED to $n$ observations with mean $\\bar{x}$ and variance $\\sigma^2$, what is the new variance?',
    back: 'New Mean stays $\\bar{x}$, and $\\sum(x_i - \\bar{x})^2$ stays $n\\sigma^2$, while count becomes $n+1$:\n\n$\\sigma_{\\text{new}}^2 = \\frac{n}{n+1}\\sigma^2$ (variance DECREASES!).'
  },
  {
    id: 'math-stats-30',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Shortcut',
    front: 'How is the sum of ALL pairwise squared differences $\\sum_{1 \\le i < j \\le n} (x_i - x_j)^2$ related to the variance $\\sigma^2$?',
    back: '$\\sum_{1 \\le i < j \\le n} (x_i - x_j)^2 = n^2 \\sigma^2$,\n\nand over all ordered pairs:\n$\\sum_{i=1}^n \\sum_{j=1}^n (x_i - x_j)^2 = 2n^2 \\sigma^2$.\n(Directly solves JEE Main problems asking $\\sum_{i<j}(x_i-x_j)^2$!)'
  },
  {
    id: 'math-stats-31',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Shortcut',
    front: 'If all observations $x_i$ lie in the closed interval $[a, b]$, what is the MAXIMUM possible variance (Popoviciu\'s inequality)?',
    back: '$\\sigma^2 \\le \\frac{(b - a)^2}{4}$, i.e., $\\sigma \\le \\frac{b - a}{2}$.\n\nEquality holds (for even $n$) when half the observations equal $a$ and half equal $b$.'
  },
  {
    id: 'math-stats-32',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Shortcut',
    front: 'Given $n-2$ known observations plus two unknowns $a, b$, along with the overall mean $\\bar{x}$ and variance $\\sigma^2$, what is the fastest way to find $a$ and $b$?',
    back: '1. From $n\\bar{x} = \\sum x_{\\text{known}} + (a+b)$, get $a + b$.\n2. From $n(\\sigma^2 + \\bar{x}^2) = \\sum x_{\\text{known}}^2 + (a^2 + b^2)$, get $a^2 + b^2$.\n3. Use $(a - b)^2 = 2(a^2 + b^2) - (a + b)^2$ to find $|a - b|$ immediately!'
  },
  {
    id: 'math-stats-33',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Concept',
    front: 'What inequality ALWAYS holds between Mean Deviation about mean $\\text{MD}(\\bar{x})$ and Standard Deviation $\\sigma$?',
    back: '$\\text{MD}(\\text{Median}) \\le \\text{MD}(\\bar{x}) \\le \\sigma$.\n\nProof: By Cauchy-Schwarz, $\\left(\\frac{1}{n}\\sum |x_i - \\bar{x}|\\right)^2 \\le \\frac{1}{n}\\sum (x_i - \\bar{x})^2 = \\sigma^2$.'
  },
  {
    id: 'math-stats-34',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'JEE Trap',
    front: 'JEE Trap: In JEE Main Statistics, do you divide $\\sum (x_i - \\bar{x})^2$ by $n$ or by $(n - 1)$?',
    back: 'ALWAYS divide by $n$ (NCERT / population variance convention):\n$\\sigma^2 = \\frac{1}{n}\\sum_{i=1}^n (x_i - \\bar{x})^2$.\n\nNever use $n - 1$ unless the problem explicitly asks for "unbiased sample variance."'
  },
  {
    id: 'math-stats-35',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'Shortcut',
    front: 'In a JEE problem, you are given $\\sum_{i=1}^n (x_i - a) = P$ and $\\sum_{i=1}^n (x_i - a)^2 = Q$. How do you find $\\bar{x}$ and $\\sigma^2$ in 2 lines?',
    back: 'Let $d_i = x_i - a$. Since variance is origin-invariant:\n• $\\bar{x} = a + \\frac{P}{n}$\n• $\\sigma^2 = \\frac{Q}{n} - \\left(\\frac{P}{n}\\right)^2$.\n\nNo need to expand $(x_i - a)^2$!'
  },
  {
    id: 'math-stats-36',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'Statistics (Mean, Variance, SD)',
    tag: 'NCERT Fact',
    front: 'What is the Variance of the first $n$ observations if each equals either $a$ or $b$, with $k$ occurrences of $a$ and $(n - k)$ of $b$?',
    back: 'Using the combined-variance shortcut with $\\sigma_1^2 = \\sigma_2^2 = 0$:\n\n$\\sigma^2 = \\frac{k(n - k)}{n^2}(a - b)^2$.\n\nCheck: If $k = n/2$, $\\sigma^2 = \\frac{(a-b)^2}{4}$ (Popoviciu max!).'
  },

  // ==================== 3. TRIGONOMETRY & INVERSE TRIG FUNCTIONS (36 cards) ====================
  {
    id: 'math-trig-01',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'JEE Trap',
    front: 'Relate radians and degrees, arc length, and sector area. Which is larger: $\\sin 1^\\circ$ or $\\sin 1$?',
    back: '$\\pi\\text{ rad} = 180^\\circ \\implies 1\\text{ rad} \\approx 57.3^\\circ$.\nArc length $l = r\\theta$; Sector area $= \\frac{1}{2}r^2\\theta$ ($\\theta$ in radians!).\n\nTrap: $\\sin 1$ means $\\sin(1\\text{ rad}) \\approx \\sin 57.3^\\circ \\approx 0.841$, which is MUCH larger than $\\sin 1^\\circ \\approx 0.0175$!'
  },
  {
    id: 'math-trig-02',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'Concept',
    front: 'State the ASTC quadrant sign rule and the allied-angle reduction rule for $\\left(\\frac{n\\pi}{2} \\pm \\theta\\right)$.',
    back: 'ASTC (positive functions): Q1 All, Q2 $\\sin/\\csc$, Q3 $\\tan/\\cot$, Q4 $\\cos/\\sec$.\n\nReduction for $\\frac{n\\pi}{2} \\pm \\theta$:\n• Even $n$ ($\\pi, 2\\pi$): function stays SAME.\n• Odd $n$ ($\\frac{\\pi}{2}, \\frac{3\\pi}{2}$): swaps to CO-FUNCTION ($\\sin \\leftrightarrow \\cos$, $\\tan \\leftrightarrow \\cot$, $\\sec \\leftrightarrow \\csc$).\n• Sign = sign of the ORIGINAL function in that quadrant.'
  },
  {
    id: 'math-trig-03',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'Shortcut',
    front: 'If $\\sec\\theta + \\tan\\theta = k$, what are $\\sec\\theta - \\tan\\theta$, $\\sec\\theta$, and $\\tan\\theta$?',
    back: 'Since $\\sec^2\\theta - \\tan^2\\theta = 1$:\n• $\\sec\\theta - \\tan\\theta = \\frac{1}{k}$\n• $\\sec\\theta = \\frac{1}{2}\\left(k + \\frac{1}{k}\\right)$\n• $\\tan\\theta = \\frac{1}{2}\\left(k - \\frac{1}{k}\\right)$.\n\nIdentical trick holds for $\\csc\\theta \\pm \\cot\\theta$!'
  },
  {
    id: 'math-trig-04',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'Formula',
    front: 'State the compound-angle identities for $\\sin(A\\pm B)$, $\\cos(A\\pm B)$, $\\tan(A\\pm B)$ and the product identity $\\sin(A+B)\\sin(A-B)$.',
    back: '• $\\sin(A \\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B$\n• $\\cos(A \\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B$\n• $\\tan(A \\pm B) = \\frac{\\tan A \\pm \\tan B}{1 \\mp \\tan A\\tan B}$\n• $\\sin(A+B)\\sin(A-B) = \\sin^2 A - \\sin^2 B = \\cos^2 B - \\cos^2 A$\n• $\\cos(A+B)\\cos(A-B) = \\cos^2 A - \\sin^2 B$.'
  },
  {
    id: 'math-trig-05',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'Formula',
    front: 'Write all forms of $\\sin 2\\theta$, $\\cos 2\\theta$, and $\\tan 2\\theta$, including the $\\tan\\theta$-substitution forms.',
    back: 'Let $t = \\tan\\theta$:\n• $\\sin 2\\theta = 2\\sin\\theta\\cos\\theta = \\frac{2t}{1 + t^2}$\n• $\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta = \\frac{1 - t^2}{1 + t^2}$\n• $\\tan 2\\theta = \\frac{2t}{1 - t^2}$.'
  },
  {
    id: 'math-trig-06',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'JEE Trap',
    front: 'Write the half-angle identities for $1 \\pm \\cos 2\\theta$ and the sign trap in $\\sqrt{1 \\pm \\sin 2\\theta}$.',
    back: '• $1 + \\cos 2\\theta = 2\\cos^2\\theta$, $\\;1 - \\cos 2\\theta = 2\\sin^2\\theta$\n• $\\frac{1 - \\cos 2\\theta}{\\sin 2\\theta} = \\tan\\theta$, $\\;\\frac{1 + \\cos 2\\theta}{\\sin 2\\theta} = \\cot\\theta$.\n\nTrap: $\\sqrt{1 + \\sin 2\\theta} = |\\sin\\theta + \\cos\\theta|$ and $\\sqrt{1 - \\sin 2\\theta} = |\\sin\\theta - \\cos\\theta|$ — ALWAYS put modulus and check quadrant!'
  },
  {
    id: 'math-trig-07',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'Formula',
    front: 'State the triple-angle identities for $\\sin 3\\theta$, $\\cos 3\\theta$, and $\\tan 3\\theta$.',
    back: '• $\\sin 3\\theta = 3\\sin\\theta - 4\\sin^3\\theta$\n• $\\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta$\n• $\\tan 3\\theta = \\frac{3\\tan\\theta - \\tan^3\\theta}{1 - 3\\tan^2\\theta}$.'
  },
  {
    id: 'math-trig-08',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'Formula',
    front: 'State all four Product-to-Sum identities. Which one has a reversed sign trap?',
    back: '• $2\\sin A\\cos B = \\sin(A+B) + \\sin(A-B)$\n• $2\\cos A\\sin B = \\sin(A+B) - \\sin(A-B)$\n• $2\\cos A\\cos B = \\cos(A+B) + \\cos(A-B)$\n• $2\\sin A\\sin B = \\cos(A-B) - \\cos(A+B)$ (TRAP: $(A-B)$ comes FIRST!).'
  },
  {
    id: 'math-trig-09',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'Formula',
    front: 'State all four Sum-to-Product (C-D) identities. Watch the $\\cos C - \\cos D$ trap!',
    back: '• $\\sin C + \\sin D = 2\\sin\\frac{C+D}{2}\\cos\\frac{C-D}{2}$\n• $\\sin C - \\sin D = 2\\cos\\frac{C+D}{2}\\sin\\frac{C-D}{2}$\n• $\\cos C + \\cos D = 2\\cos\\frac{C+D}{2}\\cos\\frac{C-D}{2}$\n• $\\cos C - \\cos D = 2\\sin\\frac{C+D}{2}\\sin\\frac{D-C}{2} = -2\\sin\\frac{C+D}{2}\\sin\\frac{C-D}{2}$.'
  },
  {
    id: 'math-trig-10',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'NCERT Fact',
    front: 'Memorize exact values of $\\sin 15^\\circ$, $\\cos 15^\\circ$, $\\tan 15^\\circ$, and $\\tan 75^\\circ$.',
    back: '• $\\sin 15^\\circ = \\cos 75^\\circ = \\frac{\\sqrt{3} - 1}{2\\sqrt{2}}$\n• $\\cos 15^\\circ = \\sin 75^\\circ = \\frac{\\sqrt{3} + 1}{2\\sqrt{2}}$\n• $\\tan 15^\\circ = \\cot 75^\\circ = 2 - \\sqrt{3}$\n• $\\tan 75^\\circ = \\cot 15^\\circ = 2 + \\sqrt{3}$.'
  },
  {
    id: 'math-trig-11',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'NCERT Fact',
    front: 'Memorize exact values of $\\tan 22.5^\\circ$, $\\cot 22.5^\\circ$, $\\sin 22.5^\\circ$, and $\\cos 22.5^\\circ$.',
    back: '• $\\tan 22.5^\\circ = \\cot 67.5^\\circ = \\sqrt{2} - 1$\n• $\\cot 22.5^\\circ = \\tan 67.5^\\circ = \\sqrt{2} + 1$\n• $\\sin 22.5^\\circ = \\frac{\\sqrt{2 - \\sqrt{2}}}{2}$, $\\;\\cos 22.5^\\circ = \\frac{\\sqrt{2 + \\sqrt{2}}}{2}$.'
  },
  {
    id: 'math-trig-12',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'NCERT Fact',
    front: 'Memorize exact values of $\\sin 18^\\circ$, $\\cos 36^\\circ$, $\\cos 18^\\circ$, and $\\sin 36^\\circ$.',
    back: '• $\\sin 18^\\circ = \\cos 72^\\circ = \\frac{\\sqrt{5} - 1}{4}$\n• $\\cos 36^\\circ = \\sin 54^\\circ = \\frac{\\sqrt{5} + 1}{4}$\n• $\\cos 18^\\circ = \\frac{\\sqrt{10 + 2\\sqrt{5}}}{4}$, $\\;\\sin 36^\\circ = \\frac{\\sqrt{10 - 2\\sqrt{5}}}{4}$.\n(Check: $\\cos 36^\\circ - \\sin 18^\\circ = \\frac{1}{2}$ and $\\cos 36^\\circ \\sin 18^\\circ = \\frac{1}{4}$!)'
  },
  {
    id: 'math-trig-13',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'Shortcut',
    front: 'State the classic $60^\\circ \\pm \\theta$ triple-product identities for $\\sin$, $\\cos$, and $\\tan$.',
    back: '• $\\sin\\theta\\sin(60^\\circ - \\theta)\\sin(60^\\circ + \\theta) = \\frac{1}{4}\\sin 3\\theta$\n• $\\cos\\theta\\cos(60^\\circ - \\theta)\\cos(60^\\circ + \\theta) = \\frac{1}{4}\\cos 3\\theta$\n• $\\tan\\theta\\tan(60^\\circ - \\theta)\\tan(60^\\circ + \\theta) = \\tan 3\\theta$.\n\nNotice NO $\\frac{1}{4}$ in the $\\tan$ formula!'
  },
  {
    id: 'math-trig-14',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'Shortcut',
    front: 'State the telescoping cosine product formula for $\\cos\\theta\\cos 2\\theta\\cos 4\\theta\\cdots\\cos(2^{n-1}\\theta)$.',
    back: '$\\cos\\theta\\cos 2\\theta\\cos 4\\theta\\cdots\\cos(2^{n-1}\\theta) = \\frac{\\sin(2^n\\theta)}{2^n\\sin\\theta}$ ($\\sin\\theta \\ne 0$).\n\nProof: Multiply and divide by $2\\sin\\theta$ and collapse repeatedly using $2\\sin\\alpha\\cos\\alpha = \\sin 2\\alpha$.'
  },
  {
    id: 'math-trig-15',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'Formula',
    front: 'State the sum of $n$ sines or cosines whose angles are in AP: $\\alpha, \\alpha+\\beta, \\dots, \\alpha+(n-1)\\beta$.',
    back: '$\\sum_{k=0}^{n-1}\\sin(\\alpha + k\\beta) = \\frac{\\sin(n\\beta/2)}{\\sin(\\beta/2)}\\sin\\left(\\alpha + \\frac{n-1}{2}\\beta\\right)$.\n\n$\\sum_{k=0}^{n-1}\\cos(\\alpha + k\\beta) = \\frac{\\sin(n\\beta/2)}{\\sin(\\beta/2)}\\cos\\left(\\alpha + \\frac{n-1}{2}\\beta\\right)$.\n(Last angle factor = average of first and last angles!)'
  },
  {
    id: 'math-trig-16',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'Formula',
    front: 'In any triangle ($A + B + C = \\pi$), state the key conditional tangent & cotangent identities.',
    back: '• $\\tan A + \\tan B + \\tan C = \\tan A\\tan B\\tan C$\n• $\\cot A\\cot B + \\cot B\\cot C + \\cot C\\cot A = 1$\n• $\\tan\\frac{A}{2}\\tan\\frac{B}{2} + \\tan\\frac{B}{2}\\tan\\frac{C}{2} + \\tan\\frac{C}{2}\\tan\\frac{A}{2} = 1$\n• $\\cot\\frac{A}{2} + \\cot\\frac{B}{2} + \\cot\\frac{C}{2} = \\cot\\frac{A}{2}\\cot\\frac{B}{2}\\cot\\frac{C}{2}$.'
  },
  {
    id: 'math-trig-17',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'Shortcut',
    front: 'What identity holds whenever $A + B = \\frac{\\pi}{4}$ (or $\\frac{5\\pi}{4}$)? What if $A + B = \\frac{3\\pi}{4}$?',
    back: '• If $A + B = 45^\\circ$: $(1 + \\tan A)(1 + \\tan B) = 2$ (and $(\\cot A - 1)(\\cot B - 1) = 2$).\n• If $A + B = 135^\\circ$: $(1 - \\tan A)(1 - \\tan B) = 2$.\n\nClassic JEE pairing trick for $\\prod_{k=1}^{44}(1 + \\tan k^\\circ) = 2^{22}$!'
  },
  {
    id: 'math-trig-18',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'Formula',
    front: 'What are the maximum and minimum values of $f(\\theta) = a\\sin\\theta + b\\cos\\theta + c$?',
    back: '$c - \\sqrt{a^2 + b^2} \\le a\\sin\\theta + b\\cos\\theta + c \\le c + \\sqrt{a^2 + b^2}$.\n\nMethod: Rewrite $a\\sin\\theta + b\\cos\\theta = \\sqrt{a^2+b^2}\\sin(\\theta + \\phi)$ where $\\tan\\phi = b/a$.'
  },
  {
    id: 'math-trig-19',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'Shortcut',
    front: 'Give the range of (a) $a\\sin^2\\theta + b\\cos^2\\theta$, and (b) minimum value of $a\\tan^2\\theta + b\\cot^2\\theta$ ($a, b > 0$).',
    back: '• $a\\sin^2\\theta + b\\cos^2\\theta \\in [\\min(a, b),\\; \\max(a, b)]$.\n• By AM-GM: $a\\tan^2\\theta + b\\cot^2\\theta \\ge 2\\sqrt{ab}$ (equality at $\\tan^2\\theta = \\sqrt{b/a}$).\n• Also $a\\sec^2\\theta + b\\csc^2\\theta \\ge (\\sqrt{a} + \\sqrt{b})^2$!'
  },
  {
    id: 'math-trig-20',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'Formula',
    front: 'State the general solutions of $\\sin\\theta = \\sin\\alpha$, $\\cos\\theta = \\cos\\alpha$, and $\\tan\\theta = \\tan\\alpha$ ($n \\in \\mathbb{Z}$).',
    back: '• $\\sin\\theta = \\sin\\alpha \\implies \\theta = n\\pi + (-1)^n\\alpha$\n• $\\cos\\theta = \\cos\\alpha \\implies \\theta = 2n\\pi \\pm \\alpha$\n• $\\tan\\theta = \\tan\\alpha \\implies \\theta = n\\pi + \\alpha$.\n\nSpecial zeros: $\\sin\\theta = 0 \\implies n\\pi$; $\\cos\\theta = 0 \\implies (2n+1)\\frac{\\pi}{2}$.'
  },
  {
    id: 'math-trig-21',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'Shortcut',
    front: 'What is the unified general solution of $\\sin^2\\theta = \\sin^2\\alpha$, $\\cos^2\\theta = \\cos^2\\alpha$, and $\\tan^2\\theta = \\tan^2\\alpha$?',
    back: 'ALL THREE have the exact same general solution:\n\n$\\theta = n\\pi \\pm \\alpha$, $\\;n \\in \\mathbb{Z}$.'
  },
  {
    id: 'math-trig-22',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'JEE Trap',
    front: 'List the 3 biggest traps when counting solutions of a trigonometric equation in an interval like $[0, 2\\pi]$.',
    back: '1. NEVER divide both sides by $\\sin\\theta$ or $\\cos\\theta$ — factor instead, or you lose roots!\n2. Squaring introduces extraneous roots — ALWAYS plug back into the original equation.\n3. Exclude points where $\\tan\\theta, \\sec\\theta$ ($\\cos\\theta=0$) or $\\cot\\theta, \\csc\\theta$ ($\\sin\\theta=0$) are undefined.'
  },
  {
    id: 'math-trig-23',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'Graph',
    front: 'Give the Domain and Principal Value Branch (Range) of $\\sin^{-1}x$, $\\tan^{-1}x$, and $\\csc^{-1}x$.',
    back: 'Group 1 (centered around $0$, all ODD functions):\n• $\\sin^{-1}x$: Domain $[-1, 1]$, Range $[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$\n• $\\tan^{-1}x$: Domain $\\mathbb{R}$, Range $(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$\n• $\\csc^{-1}x$: Domain $(-\\infty, -1] \\cup [1, \\infty)$, Range $[-\\frac{\\pi}{2}, \\frac{\\pi}{2}] \\setminus \\{0\\}$.',
    diagram: 'math-itf-graphs'
  },
  {
    id: 'math-trig-24',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'NCERT Fact',
    front: 'Give the Domain and Principal Value Branch (Range) of $\\cos^{-1}x$, $\\cot^{-1}x$, and $\\sec^{-1}x$.',
    back: 'Group 2 (non-negative $[0, \\pi]$ family):\n• $\\cos^{-1}x$: Domain $[-1, 1]$, Range $[0, \\pi]$\n• $\\cot^{-1}x$: Domain $\\mathbb{R}$, Range $(0, \\pi)$\n• $\\sec^{-1}x$: Domain $(-\\infty, -1] \\cup [1, \\infty)$, Range $[0, \\pi] \\setminus \\{\\frac{\\pi}{2}\\}$.'
  },
  {
    id: 'math-trig-25',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'JEE Trap',
    front: 'How do all 6 inverse trigonometric functions behave for negative arguments $(-x)$?',
    back: 'Group 1 (ODD — pull minus outside):\n$\\sin^{-1}(-x) = -\\sin^{-1}x$, $\\;\\tan^{-1}(-x) = -\\tan^{-1}x$, $\\;\\csc^{-1}(-x) = -\\csc^{-1}x$.\n\nGroup 2 ($\\pi -$ rule — NEVER pull minus out!):\n$\\cos^{-1}(-x) = \\pi - \\cos^{-1}x$, $\\;\\cot^{-1}(-x) = \\pi - \\cot^{-1}x$, $\\;\\sec^{-1}(-x) = \\pi - \\sec^{-1}x$.'
  },
  {
    id: 'math-trig-26',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'JEE Trap',
    front: 'State the reciprocal ITF identities. What is the classic JEE trap in $\\tan^{-1}(1/x)$ when $x < 0$?',
    back: '• $\\sin^{-1}(1/x) = \\csc^{-1}x$ and $\\cos^{-1}(1/x) = \\sec^{-1}x$ for $|x| \\ge 1$.\n• For $\\tan^{-1}(1/x)$:\n  $= \\cot^{-1}x$ if $x > 0$,\n  $= \\cot^{-1}x - \\pi$ if $x < 0$!\n\n(Because for $x < 0$, $\\tan^{-1}(1/x) \\in (-\\frac{\\pi}{2}, 0)$ while $\\cot^{-1}x \\in (\\frac{\\pi}{2}, \\pi)$!)'
  },
  {
    id: 'math-trig-27',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'Formula',
    front: 'State the three complementary ITF sum identities along with their exact domains.',
    back: '• $\\sin^{-1}x + \\cos^{-1}x = \\frac{\\pi}{2}$, $\\;\\forall x \\in [-1, 1]$\n• $\\tan^{-1}x + \\cot^{-1}x = \\frac{\\pi}{2}$, $\\;\\forall x \\in \\mathbb{R}$\n• $\\sec^{-1}x + \\csc^{-1}x = \\frac{\\pi}{2}$, $\\;\\forall |x| \\ge 1$.'
  },
  {
    id: 'math-trig-28',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'JEE Trap',
    front: 'Write ALL THREE cases of $\\tan^{-1}x + \\tan^{-1}y$ (and the boundary $xy = 1$).',
    back: '$\\tan^{-1}x + \\tan^{-1}y =$\n1. $\\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right)$ if $xy < 1$\n2. $\\pi + \\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right)$ if $xy > 1$ and $x > 0$ ($y > 0$)\n3. $-\\pi + \\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right)$ if $xy > 1$ and $x < 0$ ($y < 0$).\n\nIf $xy = 1$: equals $+\\frac{\\pi}{2}$ (for $x>0$) or $-\\frac{\\pi}{2}$ (for $x<0$).'
  },
  {
    id: 'math-trig-29',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'Formula',
    front: 'Write the exact cases for $\\tan^{-1}x - \\tan^{-1}y$.',
    back: '$\\tan^{-1}x - \\tan^{-1}y =$\n• $\\tan^{-1}\\left(\\frac{x-y}{1+xy}\\right)$ if $xy > -1$\n• $\\pi + \\tan^{-1}\\left(\\frac{x-y}{1+xy}\\right)$ if $xy < -1$ and $x > 0$\n• $-\\pi + \\tan^{-1}\\left(\\frac{x-y}{1+xy}\\right)$ if $xy < -1$ and $x < 0$.\n\nTip: Just substitute $y \\to -y$ in the $\\tan^{-1}x + \\tan^{-1}y$ rule!'
  },
  {
    id: 'math-trig-30',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'Graph',
    front: 'How do you evaluate $\\sin^{-1}(\\sin x)$ for ANY real $x$ (e.g. $\\sin^{-1}(\\sin 5)$)?',
    back: 'Graph is a periodic sawtooth wave in $[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$ (period $2\\pi$):\n• On $[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$: $y = x$\n• On $[\\frac{\\pi}{2}, \\frac{3\\pi}{2}]$: $y = \\pi - x$\n• On $[\\frac{3\\pi}{2}, \\frac{5\\pi}{2}]$: $y = x - 2\\pi$.\n\nExample: $5 \\in [\\frac{3\\pi}{2}, \\frac{5\\pi}{2}] \\approx [4.71, 7.85] \\implies \\sin^{-1}(\\sin 5) = 5 - 2\\pi$.'
  },
  {
    id: 'math-trig-31',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'Graph',
    front: 'How do you evaluate $\\cos^{-1}(\\cos x)$ for ANY real $x$ (e.g. $\\cos^{-1}(\\cos 10)$)?',
    back: 'Graph is an EVEN triangle wave in $[0, \\pi]$ (period $2\\pi$):\n• On $[2n\\pi,\\, (2n+1)\\pi]$: $y = x - 2n\\pi$\n• On $[(2n-1)\\pi,\\, 2n\\pi]$: $y = 2n\\pi - x$.\n\nExample: $10 \\in [3\\pi, 4\\pi] \\approx [9.42, 12.56] \\implies \\cos^{-1}(\\cos 10) = 4\\pi - 10$.'
  },
  {
    id: 'math-trig-32',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'JEE Trap',
    front: 'Contrast $\\tan^{-1}(\\tan x)$ with $\\tan(\\tan^{-1}x)$, and $\\sin^{-1}(\\sin x)$ with $\\sin(\\sin^{-1}x)$.',
    back: '• $\\sin(\\sin^{-1}x) = x$ ONLY on $x \\in [-1, 1]$; $\\tan(\\tan^{-1}x) = x$ for ALL $x \\in \\mathbb{R}$.\n• $\\tan^{-1}(\\tan x) = x - n\\pi$ (period $\\pi$, discontinuous at odd multiples of $\\frac{\\pi}{2}$), choosing integer $n$ so $x - n\\pi \\in (-\\frac{\\pi}{2}, \\frac{\\pi}{2})$.\nExample: $\\tan^{-1}(\\tan 4) = 4 - \\pi$.'
  },
  {
    id: 'math-trig-33',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'Formula',
    front: 'Give ALL THREE branches of $\\tan^{-1}\\left(\\frac{2x}{1 - x^2}\\right)$ in terms of $2\\tan^{-1}x$.',
    back: '$\\tan^{-1}\\left(\\frac{2x}{1 - x^2}\\right) =$\n• $2\\tan^{-1}x$ if $|x| < 1$\n• $2\\tan^{-1}x - \\pi$ if $x > 1$\n• $2\\tan^{-1}x + \\pi$ if $x < -1$.\n\nCheck: At $x > 1$, $2\\tan^{-1}x \\in (\\frac{\\pi}{2}, \\pi)$, so subtract $\\pi$ to land in $(-\\frac{\\pi}{2}, 0)$!'
  },
  {
    id: 'math-trig-34',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'Formula',
    front: 'Give ALL THREE branches of $\\sin^{-1}\\left(\\frac{2x}{1 + x^2}\\right)$ in terms of $2\\tan^{-1}x$.',
    back: '$\\sin^{-1}\\left(\\frac{2x}{1 + x^2}\\right) =$\n• $2\\tan^{-1}x$ if $|x| \\le 1$\n• $\\pi - 2\\tan^{-1}x$ if $x > 1$\n• $-\\pi - 2\\tan^{-1}x$ if $x < -1$.\n\nDerivative jumps from $+\\frac{2}{1+x^2}$ to $-\\frac{2}{1+x^2}$ at $x = \\pm 1$ (non-differentiable at $x = \\pm 1$!).'
  },
  {
    id: 'math-trig-35',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'JEE Trap',
    front: 'Give BOTH branches of $\\cos^{-1}\\left(\\frac{1 - x^2}{1 + x^2}\\right)$ in terms of $2\\tan^{-1}x$.',
    back: '$\\cos^{-1}\\left(\\frac{1 - x^2}{1 + x^2}\\right) =$\n• $+2\\tan^{-1}x$ if $x \\ge 0$\n• $-2\\tan^{-1}x$ if $x < 0$.\n\nCompact form: $2\\tan^{-1}|x|$ (an EVEN function, sharp corner at $x = 0$!).'
  },
  {
    id: 'math-trig-36',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'Trigonometry & Inverse Trig Functions',
    tag: 'Shortcut',
    front: 'How do you telescope a JEE $\\tan^{-1}$ series like $\\sum_{r=1}^n \\tan^{-1}\\left(\\frac{1}{1 + r + r^2}\\right)$?',
    back: 'Rewrite the denominator as $1 + a_r b_r$ and the numerator as $b_r - a_r$:\n$\\frac{1}{1 + r(r+1)} = \\frac{(r+1) - r}{1 + r(r+1)}$\n$\\implies T_r = \\tan^{-1}(r+1) - \\tan^{-1}(r)$.\n\nSum $= \\tan^{-1}(n+1) - \\tan^{-1}(1) = \\tan^{-1}\\left(\\frac{n}{n+2}\\right)$.\nAs $n \\to \\infty$, sum $= \\frac{\\pi}{2} - \\frac{\\pi}{4} = \\frac{\\pi}{4}$!'
  },

  // ==================== 4. STRAIGHT LINES (36 cards) ====================
  {
    id: 'math-lines-01',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Formula',
    front: 'Write the distance formula and the internal/external section formula for a point dividing $A(x_1, y_1)$ and $B(x_2, y_2)$ in ratio $m:n$.',
    back: 'Distance: $AB = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.\n\nInternal ($m:n$): $\\left(\\frac{mx_2 + nx_1}{m+n},\\; \\frac{my_2 + ny_1}{m+n}\\right)$.\nExternal ($m:n$): $\\left(\\frac{mx_2 - nx_1}{m-n},\\; \\frac{my_2 - ny_1}{m-n}\\right)$.'
  },
  {
    id: 'math-lines-02',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Formula',
    front: 'Write the coordinates of the Centroid $G$, Incenter $I$, and Excenter $I_1$ (opposite $A$) of $\\triangle ABC$ with side lengths $a, b, c$.',
    back: '• Centroid $G = \\left(\\frac{x_1+x_2+x_3}{3},\\; \\frac{y_1+y_2+y_3}{3}\\right)$\n• Incenter $I = \\left(\\frac{ax_1+bx_2+cx_3}{a+b+c},\\; \\frac{ay_1+by_2+cy_3}{a+b+c}\\right)$\n• Excenter $I_1 = \\left(\\frac{-ax_1+bx_2+cx_3}{-a+b+c},\\; \\frac{-ay_1+by_2+cy_3}{-a+b+c}\\right)$.'
  },
  {
    id: 'math-lines-03',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Shortcut',
    front: 'How do you find the Circumcenter $O$ and Orthocenter $H$ of a RIGHT-ANGLED triangle instantly?',
    back: 'For a right-angled triangle:\n• Orthocenter $H$ = the RIGHT-ANGLE VERTEX itself!\n• Circumcenter $O$ = the MIDPOINT of the hypotenuse!\n\nAlways check if $m_1 m_2 = -1$ (or Pythagoras holds) before doing lengthy altitude/bisector algebra!'
  },
  {
    id: 'math-lines-04',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Formula',
    front: 'State the Euler Line relation between Orthocenter $H$, Centroid $G$, and Circumcenter $O$ of any triangle.',
    back: '$H, G, O$ are ALWAYS collinear, and $G$ divides segment $HO$ internally in the ratio $2 : 1$ ($HG : GO = 2 : 1$).\n\nVector/coordinate shortcut:\n$H + 2O = 3G \\implies H = 3G - 2O$.'
  },
  {
    id: 'math-lines-05',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Concept',
    front: 'What is special about $G, I, O, H$ in an equilateral triangle? And can an equilateral triangle have ALL integer coordinates in 2D?',
    back: '• In an equilateral triangle, $G = I = O = H$ (all four centers coincide!).\n• NO equilateral triangle in $\\mathbb{R}^2$ can have all three vertices as rational/integer points! (Area $= \\frac{\\sqrt{3}}{4}a^2$ is irrational, whereas shoelace area of integer vertices is half-integer.)'
  },
  {
    id: 'math-lines-06',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Formula',
    front: 'State the determinant (shoelace) formula for the area of a triangle with vertices $(x_1, y_1), (x_2, y_2), (x_3, y_3)$, and the collinearity condition.',
    back: '$\\Delta = \\frac{1}{2}\\left|\\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix}\\right| = \\frac{1}{2}|x_1(y_2-y_3) + x_2(y_3-y_1) + x_3(y_1-y_2)|$.\n\nCollinear iff $\\Delta = 0$.\nShortcut when one vertex is $(0,0)$: $\\Delta = \\frac{1}{2}|x_1 y_2 - x_2 y_1|$.'
  },
  {
    id: 'math-lines-07',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Formula',
    front: 'Write the angle $\\theta$ between two lines of slopes $m_1, m_2$, and the slopes of lines making angle $\\alpha$ with a line of slope $m$.',
    back: 'Acute angle: $\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|$.\nParallel: $m_1 = m_2$; Perpendicular: $m_1 m_2 = -1$.\n\nSlopes of two lines inclined at angle $\\alpha$ to slope $m$:\n$m\' = \\frac{m \\pm \\tan\\alpha}{1 \\mp m\\tan\\alpha}$.'
  },
  {
    id: 'math-lines-08',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Formula',
    front: 'List the three basic forms of a straight line: Slope-Intercept, Point-Slope, and Two-Point forms.',
    back: '• Slope-Intercept: $y = mx + c$\n• Point-Slope: $y - y_1 = m(x - x_1)$\n• Two-Point: $y - y_1 = \\frac{y_2 - y_1}{x_2 - x_1}(x - x_1)$.\n\nGeneral form $ax + by + c = 0$ has slope $m = -a/b$ ($b \\ne 0$).'
  },
  {
    id: 'math-lines-09',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Shortcut',
    front: 'Write the Intercept form of a line and the shortcut if $(h, k)$ is the midpoint of the segment intercepted between the coordinate axes.',
    back: 'Intercept form: $\\frac{x}{a} + \\frac{y}{b} = 1$ (area with axes $= \\frac{1}{2}|ab|$).\n\nIf $(h, k)$ is the midpoint between the axes, $a = 2h, b = 2k$, so the line is:\n$\\frac{x}{h} + \\frac{y}{k} = 2$.'
  },
  {
    id: 'math-lines-10',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Formula',
    front: 'State the Normal form of a straight line and how to convert $ax + by + c = 0$ into Normal form.',
    back: 'Normal form: $x\\cos\\alpha + y\\sin\\alpha = p$, where $p > 0$ is perpendicular distance from $(0,0)$ and $\\alpha \\in [0, 2\\pi)$ is the angle of the normal with $+x$-axis.\n\nConversion: Move $c$ to RHS so RHS $> 0$, then divide by $\\sqrt{a^2 + b^2}$.'
  },
  {
    id: 'math-lines-11',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Shortcut',
    front: 'Write the Parametric (Symmetric) form of a line through $(x_1, y_1)$ at inclination $\\theta$. When is it the fastest JEE tool?',
    back: '$\\frac{x - x_1}{\\cos\\theta} = \\frac{y - y_1}{\\sin\\theta} = r \\implies (x, y) = (x_1 + r\\cos\\theta,\\; y_1 + r\\sin\\theta)$.\n\nHere $|r|$ is the EXACT distance from $(x_1, y_1)$!\nUse whenever a problem asks for the distance from a point to a curve/line measured ALONG a given direction $\\theta$.'
  },
  {
    id: 'math-lines-12',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Formula',
    front: 'Give the perpendicular distance from point $(x_1, y_1)$ to line $ax + by + c = 0$, and the distance between two parallel lines.',
    back: '• Point to line: $d = \\frac{|ax_1 + by_1 + c|}{\\sqrt{a^2 + b^2}}$.\n• Parallel lines $ax + by + c_1 = 0$ and $ax + by + c_2 = 0$: $d = \\frac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}}$.\n\nJEE Trap: Ensure coefficients $a$ and $b$ are IDENTICAL in both parallel equations before subtracting $c_1, c_2$!'
  },
  {
    id: 'math-lines-13',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Shortcut',
    front: 'What is the area of the parallelogram formed by two pairs of parallel lines $a_1x+b_1y+c_1=0$, $a_1x+b_1y+d_1=0$ and $a_2x+b_2y+c_2=0$, $a_2x+b_2y+d_2=0$?',
    back: '$\\text{Area} = \\frac{|(c_1 - d_1)(c_2 - d_2)|}{|a_1 b_2 - a_2 b_1|} = \\frac{p_1 p_2}{\\sin\\theta}$.\n\nFor $y = m_1 x + c_1, y = m_1 x + d_1$ and $y = m_2 x + c_2, y = m_2 x + d_2$:\n$\\text{Area} = \\frac{|(c_1 - d_1)(c_2 - d_2)|}{|m_1 - m_2|}$.'
  },
  {
    id: 'math-lines-14',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Shortcut',
    front: 'How do you check whether $P(x_1, y_1)$ and $Q(x_2, y_2)$ lie on the SAME or OPPOSITE sides of $L(x, y) = ax + by + c = 0$, and find the ratio in which $L$ divides $PQ$?',
    back: '• Same side iff $L(x_1, y_1)\\cdot L(x_2, y_2) > 0$.\n• Opposite sides iff $L(x_1, y_1)\\cdot L(x_2, y_2) < 0$.\n\nRatio in which $L = 0$ divides segment $PQ$:\n$m : n = -\\frac{L(x_1, y_1)}{L(x_2, y_2)}$ (positive $\\implies$ internal, negative $\\implies$ external!).'
  },
  {
    id: 'math-lines-15',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'JEE Trap',
    front: 'State the determinant condition for three lines $a_i x + b_i y + c_i = 0$ ($i=1,2,3$) to be concurrent. What is the converse trap?',
    back: 'Necessary condition: $\\begin{vmatrix} a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\\\ a_3 & b_3 & c_3 \\end{vmatrix} = 0$.\n\nJEE Trap: Determinant $= 0$ is NOT sufficient by itself — it also vanishes when all three lines are PARALLEL! Always verify at least two lines aren\'t parallel.'
  },
  {
    id: 'math-lines-16',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Shortcut',
    front: 'Write the family of lines through the intersection of $L_1 = 0$ and $L_2 = 0$. If $ax + by + c = 0$ satisfies $pa + qb + rc = 0$ ($r \\ne 0$), what fixed point does it pass through?',
    back: 'Family: $L_1 + \\lambda L_2 = 0$ ($\\lambda \\in \\mathbb{R}$).\n\nReverse fixed-point shortcut: Divide $pa + qb + rc = 0$ by $r$:\n$a\\left(\\frac{p}{r}\\right) + b\\left(\\frac{q}{r}\\right) + c = 0$.\nComparing with $ax + by + c = 0$, EVERY such line passes through the fixed point $\\left(\\frac{p}{r},\\; \\frac{q}{r}\\right)$!'
  },
  {
    id: 'math-lines-17',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Formula',
    front: 'Write the direct formula for the Foot of the Perpendicular $(h, k)$ from $(x_1, y_1)$ to the line $ax + by + c = 0$.',
    back: '$\\frac{h - x_1}{a} = \\frac{k - y_1}{b} = -\\frac{ax_1 + by_1 + c}{a^2 + b^2}$.\n\n(No need to find perpendicular line equation and solve two simultaneous equations!)'
  },
  {
    id: 'math-lines-18',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Formula',
    front: 'Write the direct formula for the Image (Reflection) $(h, k)$ of $(x_1, y_1)$ across the line $ax + by + c = 0$.',
    back: '$\\frac{h - x_1}{a} = \\frac{k - y_1}{b} = -2\\left(\\frac{ax_1 + by_1 + c}{a^2 + b^2}\\right)$.\n\nNotice it is identical to the foot formula, just with a factor of $2$!'
  },
  {
    id: 'math-lines-19',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Shortcut',
    front: 'State the instant reflections of $(x, y)$ across $x$-axis, $y$-axis, $y = x$, $y = -x$, and $y = x + c$.',
    back: '• Across $x$-axis: $(x, -y)$\n• Across $y$-axis: $(-x, y)$\n• Across $y = x$: $(y, x)$\n• Across $y = -x$: $(-y, -x)$\n• Across $y = x + c$: $(y - c,\\; x + c)$ (just solve for $x$ and $y$ in the line equation!).'
  },
  {
    id: 'math-lines-20',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Shortcut',
    front: 'Two points $A, B$ lie on the SAME side of a line $L$. How do you find $P \\in L$ that minimizes $PA + PB$ (and solves optical ray reflection)?',
    back: 'Reflect $A$ across line $L$ to get $A\'$:\n• Minimum value of $PA + PB = A\'B$.\n• Optimal point $P$ is the intersection of segment $A\'B$ with $L$.\n• Reflected ray passes through $A\'$ and $B$!\n\n(Bonus: To MAXIMIZE $|PA - PB|$ when $A, B$ are on the same side, take $P = AB \\cap L$, giving $\\max |PA - PB| = AB$.)'
  },
  {
    id: 'math-lines-21',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Formula',
    front: 'Write the equations of the two Angle Bisectors between $a_1x + b_1y + c_1 = 0$ and $a_2x + b_2y + c_2 = 0$.',
    back: '$\\frac{a_1 x + b_1 y + c_1}{\\sqrt{a_1^2 + b_1^2}} = \\pm\\frac{a_2 x + b_2 y + c_2}{\\sqrt{a_2^2 + b_2^2}}$.\n\nNote: The two angle bisectors are ALWAYS perpendicular to each other!'
  },
  {
    id: 'math-lines-22',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Shortcut',
    front: 'How do you identify the ORIGIN-CONTAINING angle bisector between $a_1x+b_1y+c_1=0$ and $a_2x+b_2y+c_2=0$?',
    back: 'Step 1: Rewrite both lines so that $c_1 > 0$ and $c_2 > 0$.\nStep 2: Take the POSITIVE ($+$) sign:\n$\\frac{a_1x+b_1y+c_1}{\\sqrt{a_1^2+b_1^2}} = +\\frac{a_2x+b_2y+c_2}{\\sqrt{a_2^2+b_2^2}}$\ngives the bisector of the angle containing $(0, 0)$!'
  },
  {
    id: 'math-lines-23',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'JEE Trap',
    front: 'How do you identify the ACUTE vs OBTUSE angle bisector between $L_1$ and $L_2$?',
    back: 'Step 1: Make $c_1 > 0$ and $c_2 > 0$.\nStep 2: Check the sign of $a_1 a_2 + b_1 b_2$:\n• If $a_1 a_2 + b_1 b_2 > 0$: $(+)$ gives OBTUSE bisector, $(-)$ gives ACUTE bisector.\n• If $a_1 a_2 + b_1 b_2 < 0$: $(+)$ gives ACUTE bisector, $(-)$ gives OBTUSE bisector.\n\n(Mnemonic: Same sign as $a_1 a_2 + b_1 b_2$ always picks OBTUSE!)'
  },
  {
    id: 'math-lines-24',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Concept',
    front: 'How do you find which angle bisector contains an arbitrary point $P(\\alpha, \\beta)$ (not just the origin)?',
    back: 'Evaluate $L_1(\\alpha, \\beta)$ and $L_2(\\alpha, \\beta)$:\n• If $L_1(\\alpha, \\beta)\\cdot L_2(\\alpha, \\beta) > 0$: the $(+)$ bisector contains $P$.\n• If $L_1(\\alpha, \\beta)\\cdot L_2(\\alpha, \\beta) < 0$: the $(-)$ bisector contains $P$.'
  },
  {
    id: 'math-lines-25',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Formula',
    front: 'For the homogeneous pair of straight lines through the origin $ax^2 + 2hxy + by^2 = 0$, what are the sum and product of slopes $m_1, m_2$?',
    back: 'Dividing by $x^2$ gives $bm^2 + 2hm + a = 0$, so:\n• $m_1 + m_2 = -\\frac{2h}{b}$\n• $m_1 m_2 = \\frac{a}{b}$.'
  },
  {
    id: 'math-lines-26',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Concept',
    front: 'State the conditions on $ax^2 + 2hxy + by^2 = 0$ for the two lines to be (a) real & distinct, (b) coincident, (c) imaginary, and (d) perpendicular.',
    back: '• Real & distinct: $h^2 > ab$\n• Coincident: $h^2 = ab$\n• Imaginary (meeting only at $(0,0)$): $h^2 < ab$\n• Perpendicular: $a + b = 0$ (sum of coefficients of $x^2$ and $y^2$ is zero!).'
  },
  {
    id: 'math-lines-27',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Formula',
    front: 'What is the acute angle $\\theta$ between the pair of lines $ax^2 + 2hxy + by^2 = 0$?',
    back: '$\\tan\\theta = \\frac{2\\sqrt{h^2 - ab}}{|a + b|}$.\n\nCheck: $h^2 = ab \\implies \\theta = 0$ (coincident); $a + b = 0 \\implies \\theta = 90^\\circ$ (perpendicular).'
  },
  {
    id: 'math-lines-28',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Formula',
    front: 'Write the combined equation of the Angle Bisectors of the homogeneous pair of lines $ax^2 + 2hxy + by^2 = 0$.',
    back: '$\\frac{x^2 - y^2}{a - b} = \\frac{xy}{h}$\n\ni.e., $h(x^2 - y^2) = (a - b)xy$.\n(Notice coeff of $x^2 +$ coeff of $y^2 = h - h = 0$, confirming the bisectors are perpendicular!)'
  },
  {
    id: 'math-lines-29',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Formula',
    front: 'When does the general 2nd-degree equation $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ represent a pair of real straight lines?',
    back: '$\\Delta = \\begin{vmatrix} a & h & g \\\\ h & b & f \\\\ g & f & c \\end{vmatrix} = abc + 2fgh - af^2 - bg^2 - ch^2 = 0$\nAND $h^2 \\ge ab$.\n\n(Angle between them is still $\\tan\\theta = \\frac{2\\sqrt{h^2 - ab}}{|a + b|}$!)'
  },
  {
    id: 'math-lines-30',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Shortcut',
    front: 'How do you find (a) the point of intersection of a general pair of lines $S(x, y) = 0$, and (b) the distance between them if they are parallel?',
    back: '• Point of intersection: Solve $\\frac{\\partial S}{\\partial x} = 0$ and $\\frac{\\partial S}{\\partial y} = 0$, i.e. $ax + hy + g = 0$ and $hx + by + f = 0$.\n• Parallel lines ($h^2 = ab$ and $af^2 = bg^2$): distance $d = 2\\sqrt{\\frac{g^2 - ac}{a(a + b)}} = 2\\sqrt{\\frac{f^2 - bc}{b(a + b)}}$.'
  },
  {
    id: 'math-lines-31',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Shortcut',
    front: 'Explain the Homogenization trick to find the pair of lines joining the origin to the intersection points of conic $S = 0$ and line $lx + my = n$.',
    back: 'Write $1 = \\frac{lx + my}{n}$ and multiply degree-1 terms by $1$ and degree-0 term by $1^2$:\n$ax^2 + 2hxy + by^2 + (2gx + 2fy)\\left(\\frac{lx+my}{n}\\right) + c\\left(\\frac{lx+my}{n}\\right)^2 = 0$.\n\nIf the chord subtends $90^\\circ$ at the origin, simply set $(\\text{coeff of } x^2) + (\\text{coeff of } y^2) = 0$!'
  },
  {
    id: 'math-lines-32',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Formula',
    front: 'State the coordinate transformation for Shifting (Translation) of origin to $(h, k)$. What properties remain invariant?',
    back: '$x = X + h$, $\\;y = Y + k$ (so $X = x - h$, $Y = y - k$).\n\nInvariant: Distances, areas, angles, slopes, and degree-2 coefficients $(a, h, b)$.\nUsed to eliminate first-degree $(x, y)$ terms from curves.'
  },
  {
    id: 'math-lines-33',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Formula',
    front: 'State the coordinate transformation for Rotation of axes counterclockwise by angle $\\theta$, and the angle to remove the $xy$-term from $ax^2+2hxy+by^2$.',
    back: '$x = X\\cos\\theta - Y\\sin\\theta$, $\\;y = X\\sin\\theta + Y\\cos\\theta$.\n\nTo eliminate the $XY$ cross-term:\n$\\tan 2\\theta = \\frac{2h}{a - b}$ (if $a = b$, choose $\\theta = \\frac{\\pi}{4}$!).'
  },
  {
    id: 'math-lines-34',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Shortcut',
    front: 'What is the area of the quadrilateral (rhombus/square) enclosed by $|ax| + |by| = c$ ($a, b, c > 0$)?',
    back: 'Vertices are $(\\pm c/a, 0)$ and $(0, \\pm c/b)$, forming a rhombus of area:\n$\\text{Area} = \\frac{2c^2}{ab}$.\n\nSpecial case $|x| + |y| = a$: square of side $a\\sqrt{2}$ and area $2a^2$.'
  },
  {
    id: 'math-lines-35',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Shortcut',
    front: 'Given vertices of a triangle $(0,0)$, $(x_1, y_1)$, $(x_2, y_2)$, how do you find the Orthocenter $H(h, k)$ quickly?',
    back: 'Since $OH \\perp AB$ and $AH \\perp OB$:\n$h(x_1 - x_2) + k(y_1 - y_2) = 0$ and $(h - x_1)x_2 + (k - y_1)y_2 = 0$.\n\nDirect formula: $\\frac{h}{y_1 - y_2} = \\frac{k}{x_2 - x_1} = \\frac{x_1 x_2 + y_1 y_2}{x_1 y_2 - x_2 y_1}$.'
  },
  {
    id: 'math-lines-36',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'Straight Lines',
    tag: 'Concept',
    front: 'What is the locus of a point $P$ such that (a) $PA = PB$, (b) $\\text{Area}(\\triangle PAB) = k$, (c) $PA^2 - PB^2 = k$?',
    back: '• $PA = PB$: Perpendicular bisector of segment $AB$.\n• $\\text{Area}(\\triangle PAB) = k$: Pair of lines parallel to $AB$ at distance $\\frac{2k}{AB}$.\n• $PA^2 - PB^2 = k$: A straight line PERPENDICULAR to $AB$.'
  },

  // ==================== 5. CIRCLES (36 cards) ====================
  {
    id: 'math-circles-01',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Formula',
    front: 'State the standard and general equations of a circle, with center and radius.',
    back: '• Standard: $(x - h)^2 + (y - k)^2 = r^2$ — center $(h, k)$, radius $r$.\n• General: $x^2 + y^2 + 2gx + 2fy + c = 0$ — center $(-g, -f)$, radius $r = \\sqrt{g^2 + f^2 - c}$.'
  },
  {
    id: 'math-circles-02',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Concept',
    front: 'When does $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ represent a circle, and when is it real, a point circle, or imaginary?',
    back: 'Circle condition: $a = b \\ne 0$ and $h = 0$ (NO $xy$ term, equal $x^2$ and $y^2$ coeffs!).\n\nAfter dividing by $a$:\n• $g^2 + f^2 - c > 0 \\implies$ real circle\n• $g^2 + f^2 - c = 0 \\implies$ point circle\n• $g^2 + f^2 - c < 0 \\implies$ imaginary (virtual) circle.'
  },
  {
    id: 'math-circles-03',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Formula',
    front: 'Write the Diametric form of a circle with endpoints of a diameter at $A(x_1, y_1)$ and $B(x_2, y_2)$.',
    back: '$(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0$.\n\nGeometric meaning: Angle in a semicircle is $90^\\circ$, so $\\vec{PA}\\cdot\\vec{PB} = 0$!'
  },
  {
    id: 'math-circles-04',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Formula',
    front: 'Write the parametric form of $(x - h)^2 + (y - k)^2 = r^2$ and the chord joining $\\theta = \\alpha$ and $\\theta = \\beta$ on $x^2 + y^2 = r^2$.',
    back: 'Parametric point: $(h + r\\cos\\theta,\\; k + r\\sin\\theta)$, $\\;\\theta \\in [0, 2\\pi)$.\n\nChord joining $\\alpha, \\beta$ on $x^2 + y^2 = r^2$:\n$x\\cos\\frac{\\alpha + \\beta}{2} + y\\sin\\frac{\\alpha + \\beta}{2} = r\\cos\\frac{\\alpha - \\beta}{2}$.'
  },
  {
    id: 'math-circles-05',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Formula',
    front: 'What are the lengths of the intercepts cut by $x^2 + y^2 + 2gx + 2fy + c = 0$ on the $x$-axis and $y$-axis?',
    back: '• $x$-intercept $= 2\\sqrt{g^2 - c}$ (exists if $g^2 \\ge c$)\n• $y$-intercept $= 2\\sqrt{f^2 - c}$ (exists if $f^2 \\ge c$).\n\nTrap: Ensure coefficients of $x^2, y^2$ are 1 first!'
  },
  {
    id: 'math-circles-06',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Concept',
    front: 'State the conditions for $x^2 + y^2 + 2gx + 2fy + c = 0$ to touch (a) $x$-axis, (b) $y$-axis, and (c) BOTH coordinate axes.',
    back: '• Touches $x$-axis: $g^2 = c$ (radius $r = |f|$)\n• Touches $y$-axis: $f^2 = c$ (radius $r = |g|$)\n• Touches BOTH axes: $g^2 = f^2 = c$ (center $(\\pm r, \\pm r)$, 4 possible circles of radius $r$!).'
  },
  {
    id: 'math-circles-07',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Concept',
    front: 'Define the Power of a point $P(x_1, y_1)$ with respect to circle $S \\equiv x^2 + y^2 + 2gx + 2fy + c = 0$. What does the sign of $S_1$ tell you?',
    back: 'Power of $P$ $= S_1 = x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c = PC^2 - r^2$.\n\n• $S_1 > 0 \\implies P$ is OUTSIDE the circle\n• $S_1 = 0 \\implies P$ is ON the circle\n• $S_1 < 0 \\implies P$ is INSIDE the circle.\nFor any secant through $P$ cutting circle at $A, B$: $PA \\cdot PB = |S_1|$ (constant!).'
  },
  {
    id: 'math-circles-08',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Shortcut',
    front: 'What are the minimum and maximum distances of a point $P$ from a circle of center $C$ and radius $r$?',
    back: '• Minimum distance $= |PC - r|$\n• Maximum distance $= PC + r$.\n\nBoth nearest and farthest points on the circle lie on the line joining $P$ and center $C$!'
  },
  {
    id: 'math-circles-09',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'JEE Trap',
    front: 'What is the length of the tangent from external point $P(x_1, y_1)$ to $S = 0$? What is the #1 JEE calculation trap here?',
    back: '$L = \\sqrt{S_1} = \\sqrt{x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c}$.\n\n#1 JEE Trap: If the circle is written as $2x^2 + 2y^2 + \\dots = 0$, you MUST divide by $2$ so that coeffs of $x^2, y^2$ are $1$ before computing $\\sqrt{S_1}$!'
  },
  {
    id: 'math-circles-10',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Concept',
    front: 'How do you classify the position of a line $L = 0$ relative to a circle (center $C$, radius $r$) using perpendicular distance $p$?',
    back: '• $p < r \\implies$ line is a SECANT (2 distinct points)\n• $p = r \\implies$ line is a TANGENT (1 point)\n• $p > r \\implies$ line does NOT meet the circle.\n\nAlways prefer $p = r$ over $\\Delta = 0$ for circle tangency — it\'s 3x faster!'
  },
  {
    id: 'math-circles-11',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Formula',
    front: 'What is the length of a chord of a circle of radius $r$ at perpendicular distance $d$ from the center?',
    back: '$\\text{Length of chord} = 2\\sqrt{r^2 - d^2}$.\n\n(Diameter is the longest chord, $d = 0 \\implies 2r$.)'
  },
  {
    id: 'math-circles-12',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Formula',
    front: 'Write the tangent equation $T = 0$ at a point $(x_1, y_1)$ ON the circle $x^2 + y^2 + 2gx + 2fy + c = 0$.',
    back: '$T \\equiv xx_1 + yy_1 + g(x + x_1) + f(y + y_1) + c = 0$.\n\nReplacement rule: $x^2 \\to xx_1$, $y^2 \\to yy_1$, $2x \\to x+x_1$, $2y \\to y+y_1$.'
  },
  {
    id: 'math-circles-13',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Formula',
    front: 'Write the slope form of the tangent to $x^2 + y^2 = r^2$ and to $(x - h)^2 + (y - k)^2 = r^2$, with point of contact.',
    back: '• For $x^2 + y^2 = r^2$: $y = mx \\pm r\\sqrt{1 + m^2}$; tangency condition $c^2 = r^2(1 + m^2)$; point of contact $\\left(\\mp\\frac{mr}{\\sqrt{1+m^2}},\\; \\pm\\frac{r}{\\sqrt{1+m^2}}\\right)$.\n• Shifted: $(y - k) = m(x - h) \\pm r\\sqrt{1 + m^2}$.'
  },
  {
    id: 'math-circles-14',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Concept',
    front: 'What is the defining geometric property of ANY normal to a circle, and its equation at $(x_1, y_1)$?',
    back: 'Every normal to a circle ALWAYS passes through its CENTER $(-g, -f)$!\n\nEquation at $(x_1, y_1)$: $\\frac{x - x_1}{x_1 + g} = \\frac{y - y_1}{y_1 + f}$ (for $x^2 + y^2 = r^2$: $\\frac{x}{x_1} = \\frac{y}{y_1}$).'
  },
  {
    id: 'math-circles-15',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Formula',
    front: 'What is the Director Circle of a circle $(x - h)^2 + (y - k)^2 = r^2$?',
    back: 'Locus of intersection of two PERPENDICULAR tangents:\n$(x - h)^2 + (y - k)^2 = 2r^2$.\n\nIt is concentric with radius $\\sqrt{2}\\,r$! (General angle $\\alpha$ between tangents gives concentric circle of radius $r\\csc(\\alpha/2)$.)'
  },
  {
    id: 'math-circles-16',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Formula',
    front: 'Write the combined equation of the Pair of Tangents from an external point $(x_1, y_1)$ to $S = 0$, and the angle $2\\theta$ between them.',
    back: 'Pair of tangents: $SS_1 = T^2$.\n\nHalf-angle $\\theta$ between tangents:\n$\\tan\\theta = \\frac{r}{\\sqrt{S_1}} = \\frac{r}{L}$ (so $\\tan 2\\theta = \\frac{2rL}{L^2 - r^2}$).'
  },
  {
    id: 'math-circles-17',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Shortcut',
    front: 'Tangents $PA, PB$ (each of length $L = \\sqrt{S_1}$) are drawn from $P$ to a circle (center $C$, radius $r$). Give: (a) Area of quad $PACB$, (b) Length of chord of contact $AB$, (c) Area of $\\triangle PAB$.',
    back: '• $\\text{Area}(PACB) = rL$\n• Chord of contact $AB = \\frac{2rL}{\\sqrt{r^2 + L^2}}$\n• $\\text{Area}(\\triangle PAB) = \\frac{r L^3}{r^2 + L^2}$.\n\n(Memorizing these saves 3 minutes in JEE Main!)'
  },
  {
    id: 'math-circles-18',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Shortcut',
    front: 'What is the circumcircle of $\\triangle PAB$ (and quadrilateral $PACB$), where $PA, PB$ are tangents from $P$ to a circle with center $C$?',
    back: 'Since $\\angle PAC = \\angle PBC = 90^\\circ$, points $P, A, C, B$ are CONCYCLIC and the circumcircle has segment $PC$ as its DIAMETER!\n\nEquation: $(x - x_1)(x + g) + (y - y_1)(y + f) = 0$.'
  },
  {
    id: 'math-circles-19',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'JEE Trap',
    front: 'What does $T = 0$ represent depending on whether $P(x_1, y_1)$ is ON, OUTSIDE, or INSIDE the circle $S = 0$?',
    back: '• $P$ ON circle ($S_1 = 0$): $T = 0$ is the TANGENT at $P$.\n• $P$ OUTSIDE circle ($S_1 > 0$): $T = 0$ is the CHORD OF CONTACT $AB$.\n• $P$ INSIDE circle ($S_1 < 0$): $T = 0$ is the POLAR of $P$ (does not intersect the circle).'
  },
  {
    id: 'math-circles-20',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Formula',
    front: 'Write the equation of the chord of $S = 0$ whose MIDPOINT is $(x_1, y_1)$. Which chord through an interior point $P$ is the SHORTEST?',
    back: 'Chord with midpoint $(x_1, y_1)$: $T = S_1$.\n\nThe SHORTEST chord through an interior point $P$ is the one BISECTED at $P$ (perpendicular to $CP$), with length $2\\sqrt{r^2 - CP^2} = 2\\sqrt{-S_1}$!'
  },
  {
    id: 'math-circles-21',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Concept',
    front: 'Let $d = C_1 C_2$ be the distance between centers of two circles (radii $r_1, r_2$). State the number of common tangents for all 5 relative positions!',
    back: '1. $d > r_1 + r_2$ (disjoint externally): **4** common tangents (2 DCT, 2 TCT)\n2. $d = r_1 + r_2$ (touch externally): **3** CTs (2 DCT, 1 TCT)\n3. $|r_1 - r_2| < d < r_1 + r_2$ (intersect): **2** CTs (2 DCT)\n4. $d = |r_1 - r_2|$ (touch internally): **1** CT (1 DCT)\n5. $d < |r_1 - r_2|$ (one inside other): **0** CTs.'
  },
  {
    id: 'math-circles-22',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Shortcut',
    front: 'Where do Direct Common Tangents (DCTs) and Transverse Common Tangents (TCTs) intersect the line of centers $C_1 C_2$?',
    back: '• DCTs meet at the EXTERNAL center of similitude, dividing $C_1 C_2$ EXTERNALLY in the ratio $r_1 : r_2$.\n• TCTs meet at the INTERNAL center of similitude, dividing $C_1 C_2$ INTERNALLY in the ratio $r_1 : r_2$.\n\n(If $r_1 = r_2$, DCTs are parallel!)'
  },
  {
    id: 'math-circles-23',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Formula',
    front: 'Write the formulas for the lengths of the Direct Common Tangent (DCT) and Transverse Common Tangent (TCT) between two circles.',
    back: '• $L_{\\text{DCT}} = \\sqrt{d^2 - (r_1 - r_2)^2}$ (real if $d \\ge |r_1 - r_2|$)\n• $L_{\\text{TCT}} = \\sqrt{d^2 - (r_1 + r_2)^2}$ (real if $d \\ge r_1 + r_2$).\n\nNotice: $L_{\\text{DCT}}^2 - L_{\\text{TCT}}^2 = 4 r_1 r_2$! If circles touch externally ($d = r_1+r_2$), $L_{\\text{DCT}} = 2\\sqrt{r_1 r_2}$.'
  },
  {
    id: 'math-circles-24',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Formula',
    front: 'What is the angle of intersection $\\theta$ between two intersecting circles of radii $r_1, r_2$ and center distance $d$?',
    back: '$\\cos\\theta = \\left|\\frac{r_1^2 + r_2^2 - d^2}{2r_1 r_2}\\right|$.\n\n(Angle between tangents at a point of intersection = angle between the two radii at that point!)'
  },
  {
    id: 'math-circles-25',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Formula',
    front: 'State the condition for two circles $S_1 = 0$ and $S_2 = 0$ to intersect ORTHOGONALLY ($\\theta = 90^\\circ$).',
    back: '$2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$\n\nEquivalently: $r_1^2 + r_2^2 = d^2$ (Pythagoras on $C_1 P C_2$).\nTrap: Ensure coefficients of $x^2, y^2$ are $1$ in both circles first!'
  },
  {
    id: 'math-circles-26',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Formula',
    front: 'How do you find the Common Chord of two intersecting circles $S_1 = 0, S_2 = 0$, and its length?',
    back: 'Common chord equation: $S_1 - S_2 = 0$ (after making $x^2, y^2$ coeffs equal to $1$!).\n\nLength of common chord $= 2\\sqrt{r_1^2 - p_1^2}$, where $p_1$ is perpendicular distance from $C_1$ to line $S_1 - S_2 = 0$.\n(If circles are orthogonal: length $= \\frac{2r_1 r_2}{\\sqrt{r_1^2 + r_2^2}}$!)'
  },
  {
    id: 'math-circles-27',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Shortcut',
    front: 'What is the condition that circle $S_1 = 0$ BISECTS the circumference of circle $S_2 = 0$?',
    back: 'The common chord $S_1 - S_2 = 0$ MUST be a diameter of $S_2$, so it passes through the CENTER $(-g_2, -f_2)$ of $S_2$!\n\nAlgebraic condition:\n$2g_2(g_1 - g_2) + 2f_2(f_1 - f_2) = c_1 - c_2$.'
  },
  {
    id: 'math-circles-28',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Concept',
    front: 'Define the Radical Axis of two circles $S_1 = 0, S_2 = 0$ and state its 3 key properties.',
    back: 'Locus of points from which lengths of tangents to both circles are equal: $S_1 - S_2 = 0$.\n\nProperties:\n1. Always PERPENDICULAR to the line joining centers $C_1 C_2$.\n2. Always BISECTS every common tangent.\n3. Does NOT exist for concentric circles ($S_1 - S_2 = c_1 - c_2 = 0$ gives no line).'
  },
  {
    id: 'math-circles-29',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Concept',
    front: 'What is the Radical Center of three circles whose centers are non-collinear? How does it give a circle orthogonal to all three?',
    back: 'The pairwise radical axes $S_1 - S_2 = 0$, $S_2 - S_3 = 0$, $S_3 - S_1 = 0$ are CONCURRENT at the Radical Center $R$.\n\nIf $R$ lies outside the circles, the circle centered at $R$ with radius $L = \\sqrt{S_1(R)}$ intersects ALL THREE circles ORTHOGONALLY!'
  },
  {
    id: 'math-circles-30',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Formula',
    front: 'Write the Family of Circles passing through the intersection of (a) circle $S = 0$ and line $L = 0$, and (b) two circles $S_1 = 0, S_2 = 0$.',
    back: '• Circle & line: $S + \\lambda L = 0$ ($\\lambda \\in \\mathbb{R}$).\n• Two circles: $S_1 + \\lambda S_2 = 0$ ($\\lambda \\ne -1$; at $\\lambda = -1$ it degenerates to the radical axis $S_1 - S_2 = 0$!).'
  },
  {
    id: 'math-circles-31',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Shortcut',
    front: 'Write the Family of Circles (a) touching a line $L = 0$ at $(x_1, y_1)$, and (b) passing through two fixed points $A(x_1, y_1)$ and $B(x_2, y_2)$.',
    back: '• Touching $L = 0$ at $(x_1, y_1)$:\n$(x - x_1)^2 + (y - y_1)^2 + \\lambda L = 0$.\n• Through $A$ and $B$:\n$(x - x_1)(x - x_2) + (y - y_1)(y - y_2) + \\lambda L_{AB} = 0$, where $L_{AB} = 0$ is line $AB$.'
  },
  {
    id: 'math-circles-32',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Shortcut',
    front: 'When are the four intersection points of two lines $a_1x + b_1y + c_1 = 0$ and $a_2x + b_2y + c_2 = 0$ with the coordinate axes CONCYCLIC?',
    back: 'By intersecting-chords / power-of-origin theorem ($OA \\cdot OB = OC \\cdot OD$):\n\n$a_1 a_2 = b_1 b_2$!'
  },
  {
    id: 'math-circles-33',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Shortcut',
    front: 'What is the minimum-radius circle passing through the intersection points of circle $S = 0$ and line $L = 0$?',
    back: 'The circle whose CENTER lies ON the line $L = 0$ (so the common chord is a DIAMETER of the new circle!).\n\nMethod: Write $S + \\lambda L = 0$, find its center $(-g(\\lambda), -f(\\lambda))$, and plug it into $L = 0$ to solve for $\\lambda$!'
  },
  {
    id: 'math-circles-34',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Concept',
    front: 'What is the locus of a point $P$ such that $\\frac{PA}{PB} = k$ (Apollonius Circle) where $A, B$ are fixed points and $k > 0$?',
    back: '• If $k = 1$: Perpendicular bisector of $AB$ (a straight line).\n• If $k \\ne 1$: A CIRCLE whose diameter joins the points dividing $AB$ internally and externally in ratio $k : 1$.'
  },
  {
    id: 'math-circles-35',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'Shortcut',
    front: 'If a circle touches circle $S = 0$ (center $C$, radius $r$) at a known point $P(x_1, y_1)$, how do you write its equation in 1 step?',
    back: 'The tangent to $S = 0$ at $P$ is $T = 0$. Any circle touching $S = 0$ at $P$ belongs to the family:\n\n$S + \\lambda T = 0$ (equivalently $(x - x_1)^2 + (y - y_1)^2 + \\mu T = 0$).'
  },
  {
    id: 'math-circles-36',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'Circles',
    tag: 'JEE Trap',
    front: 'What is the locus of the midpoint of a chord of $x^2 + y^2 = r^2$ that subtends angle $2\\alpha$ at the center (or has fixed length $2l$)?',
    back: 'Distance from origin to midpoint $M(h, k)$ is $d = r\\cos\\alpha$ (or $\\sqrt{r^2 - l^2}$):\n\nLocus: $x^2 + y^2 = r^2\\cos^2\\alpha$ (concentric circle!).\nSpecial case $2\\alpha = 90^\\circ$: $x^2 + y^2 = \\frac{r^2}{2}$.'
  },

  // ==================== 6. CONIC SECTIONS (36 cards) ====================
  {
    id: 'math-conics-01',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Concept',
    front: 'Define a conic section using focus $S$, directrix $L$, and eccentricity $e$, and classify conics by $e$.',
    back: 'Locus of $P$ with $\\frac{PS}{PM} = e$ (constant):\n• $e = 0$: Circle (directrix at $\\infty$)\n• $0 < e < 1$: Ellipse\n• $e = 1$: Parabola\n• $e > 1$: Hyperbola\n• $e = \\sqrt{2}$: Rectangular Hyperbola.'
  },
  {
    id: 'math-conics-02',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Concept',
    front: 'For a non-degenerate 2nd-degree equation $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ ($\\Delta \\ne 0$), how do you identify the conic?',
    back: '• $a = b$ and $h = 0$: Circle\n• $h^2 < ab$: Ellipse\n• $h^2 = ab$: Parabola\n• $h^2 > ab$: Hyperbola\n• $h^2 > ab$ and $a + b = 0$: Rectangular Hyperbola.'
  },
  {
    id: 'math-conics-03',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Diagram',
    front: 'For standard parabola $y^2 = 4ax$ ($a > 0$), state Vertex, Focus, Directrix, Axis, Latus Rectum, and Parametric point.',
    back: '• Vertex: $(0, 0)$, Focus: $(a, 0)$\n• Directrix: $x = -a$, Axis: $y = 0$\n• Latus Rectum (LR) $= 4a$, endpoints $(a, \\pm 2a)$\n• Parametric point: $(at^2,\\; 2at)$, $t \\in \\mathbb{R}$.',
    diagram: 'math-parabola'
  },
  {
    id: 'math-conics-04',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Concept',
    front: 'Summarize all 4 standard parabola orientations and how to read a shifted parabola $(y - k)^2 = 4a(x - h)$.',
    back: '• $y^2 = 4ax$ (right): focus $(a, 0)$, dir $x = -a$\n• $y^2 = -4ax$ (left): focus $(-a, 0)$, dir $x = a$\n• $x^2 = 4ay$ (up): focus $(0, a)$, dir $y = -a$\n• $x^2 = -4ay$ (down): focus $(0, -a)$, dir $y = a$.\n\nFor $(y - k)^2 = 4a(x - h)$: vertex $(h, k)$, focus $(h+a, k)$, directrix $x = h - a$, LR $= |4a|$.'
  },
  {
    id: 'math-conics-05',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Formula',
    front: 'What is the focal distance of $P(x_1, y_1)$ on $y^2 = 4ax$, and how do you test if a general point lies inside or outside the parabola?',
    back: 'Focal distance $PS = PM = x_1 + a = a(1 + t^2)$.\n\nPosition test via $S_1 = y_1^2 - 4ax_1$:\n• $S_1 < 0 \\implies$ INSIDE\n• $S_1 = 0 \\implies$ ON\n• $S_1 > 0 \\implies$ OUTSIDE.'
  },
  {
    id: 'math-conics-06',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Formula',
    front: 'Write the chord joining $t_1, t_2$ on $y^2 = 4ax$ and the condition for it to be a FOCAL CHORD.',
    back: 'Chord: $2x - (t_1 + t_2)y + 2at_1 t_2 = 0$.\n\nPasses through focus $(a, 0) \\iff$:\n$t_1 t_2 = -1$ (so the other end of a focal chord from $t$ is ALWAYS $-1/t$!).'
  },
  {
    id: 'math-conics-07',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Shortcut',
    front: 'State the three classic Focal Chord shortcuts for $y^2 = 4ax$ (length in $t$, length in inclination $\\theta$, and Harmonic Mean property).',
    back: '• Length $= a\\left(t + \\frac{1}{t}\\right)^2 \\ge 4a$ (minimum focal chord = Latus Rectum!)\n• Length at angle $\\theta$ to axis $= 4a\\csc^2\\theta$\n• Harmonic Mean: $\\frac{1}{SP} + \\frac{1}{SQ} = \\frac{1}{a}$ (semi-LR $2a$ is the HM of focal segments $SP$ and $SQ$!).'
  },
  {
    id: 'math-conics-08',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Formula',
    front: 'Write all 3 forms of the tangent to $y^2 = 4ax$ (point, parametric, slope) and the tangency condition for $y = mx + c$.',
    back: '• Point $(x_1, y_1)$: $yy_1 = 2a(x + x_1)$\n• Parametric $t$: $ty = x + at^2$ (slope $m = 1/t$)\n• Slope $m$: $y = mx + \\frac{a}{m}$, point of contact $\\left(\\frac{a}{m^2},\\; \\frac{2a}{m}\\right)$.\n\nTangency condition for $y = mx + c$: $c = \\frac{a}{m}$! (For $x^2 = 4ay$: $c = -am^2$.)'
  },
  {
    id: 'math-conics-09',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Shortcut',
    front: 'Where do tangents at $t_1$ and $t_2$ on $y^2 = 4ax$ intersect? What happens if $t_1, t_2$ are ends of a focal chord?',
    back: 'Intersection point: $(at_1 t_2,\\; a(t_1 + t_2))$ — GM of $x$-coords, AM of $y$-coords!\n\nIf $t_1 t_2 = -1$ (focal chord): tangents intersect at $(-a,\\; a(t_1+t_2))$, which lies ON the DIRECTRIX $x = -a$, and meet at $90^\\circ$!'
  },
  {
    id: 'math-conics-10',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Concept',
    front: 'State the Director Circle and two famous Circle-Tangency properties of the parabola $y^2 = 4ax$.',
    back: '1. Director Circle of a parabola is its DIRECTRIX ($x = -a$).\n2. Circle drawn on ANY FOCAL CHORD as diameter touches the DIRECTRIX ($x = -a$).\n3. Circle drawn on ANY FOCAL RADIUS $SP$ as diameter touches the TANGENT AT VERTEX ($x = 0$).'
  },
  {
    id: 'math-conics-11',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Formula',
    front: 'Write the parametric & slope forms of the normal to $y^2 = 4ax$, the co-normal sum rule, and the re-intersection parameter $t_2$.',
    back: '• Parametric $t$: $y + tx = 2at + at^3$\n• Slope $m$ ($m = -t$): $y = mx - 2am - am^3$, foot $(am^2, -2am)$.\n• Co-normal points (3 normals from $(h, k)$): $t_1 + t_2 + t_3 = 0$ (sum of ordinates $= 0$!).\n• Normal at $t_1$ cuts parabola again at $t_2 = -t_1 - \\frac{2}{t_1}$ (min length at $t_1 = \\pm\\sqrt{2}$).'
  },
  {
    id: 'math-conics-12',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Concept',
    front: 'State the optical reflection property of a parabola and the foot-of-perpendicular-from-focus property.',
    back: '• Any ray parallel to the axis reflects through the FOCUS $S$ (and vice versa).\n• Foot of the perpendicular from the focus $S$ onto ANY tangent lies on the TANGENT AT VERTEX ($x = 0$), and the reflection of $S$ across any tangent lies on the DIRECTRIX ($x = -a$)!'
  },
  {
    id: 'math-conics-13',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Diagram',
    front: 'For horizontal ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ ($a > b$), state $e$, foci, directrices, axes lengths, and Latus Rectum.',
    back: '• $b^2 = a^2(1 - e^2) \\implies e = \\sqrt{1 - \\frac{b^2}{a^2}}$\n• Major axis $= 2a$, Minor axis $= 2b$\n• Foci: $(\\pm ae, 0)$, Directrices: $x = \\pm\\frac{a}{e}$\n• Latus Rectum $= \\frac{2b^2}{a}$, endpoints $(\\pm ae, \\pm b^2/a)$.',
    diagram: 'math-ellipse'
  },
  {
    id: 'math-conics-14',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'JEE Trap',
    front: 'What changes for a VERTICAL ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ when $b > a$?',
    back: 'Swap the roles of $a$ and $b$ (major axis is along $y$-axis!):\n• $a^2 = b^2(1 - e^2) \\implies e = \\sqrt{1 - \\frac{a^2}{b^2}}$\n• Foci: $(0, \\pm be)$, Directrices: $y = \\pm\\frac{b}{e}$\n• Latus Rectum $= \\frac{2a^2}{b}$.\n\nTrap: ALWAYS check which denominator is larger before plugging into formulas!'
  },
  {
    id: 'math-conics-15',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Formula',
    front: 'Give the focal distances $PS, PS\'$ and the focal-sum definition of an ellipse ($a > b$).',
    back: 'For $P(x_1, y_1)$ on $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$:\n$PS = a - ex_1$ and $PS\' = a + ex_1$.\n\nTherefore: $PS + PS\' = 2a$ (constant = length of major axis!).'
  },
  {
    id: 'math-conics-16',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'JEE Trap',
    front: 'State the Auxiliary Circle and Parametric form of ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$. Is eccentric angle $\\theta$ equal to polar angle $\\phi$?',
    back: '• Auxiliary circle: $x^2 + y^2 = a^2$ (circle on major axis as diameter).\n• Parametric point: $(a\\cos\\theta,\\; b\\sin\\theta)$.\n\nJEE Trap: Eccentric angle $\\theta$ is NOT the polar angle $\\phi$ of $P$ from the origin! Relation: $\\tan\\phi = \\frac{b}{a}\\tan\\theta$.'
  },
  {
    id: 'math-conics-17',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Formula',
    front: 'Write the chord joining eccentric angles $\\alpha$ and $\\beta$ on ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$.',
    back: '$\\frac{x}{a}\\cos\\frac{\\alpha + \\beta}{2} + \\frac{y}{b}\\sin\\frac{\\alpha + \\beta}{2} = \\cos\\frac{\\alpha - \\beta}{2}$.\n\nIf it passes through focus $(ae, 0)$: $\\tan\\frac{\\alpha}{2}\\tan\\frac{\\beta}{2} = \\frac{e - 1}{e + 1}$.'
  },
  {
    id: 'math-conics-18',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Formula',
    front: 'Write all 3 forms of the tangent to ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ and the tangency condition for $y = mx + c$.',
    back: '• Point $(x_1, y_1)$: $\\frac{xx_1}{a^2} + \\frac{yy_1}{b^2} = 1$\n• Parametric $\\theta$: $\\frac{x}{a}\\cos\\theta + \\frac{y}{b}\\sin\\theta = 1$\n• Slope $m$: $y = mx \\pm \\sqrt{a^2 m^2 + b^2}$.\n\nTangency condition: $c^2 = a^2 m^2 + b^2$!'
  },
  {
    id: 'math-conics-19',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Formula',
    front: 'What is the Director Circle of ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$?',
    back: '$x^2 + y^2 = a^2 + b^2$.\n\n(Every pair of perpendicular tangents to the ellipse intersects on this circle of radius $\\sqrt{a^2 + b^2}$.)'
  },
  {
    id: 'math-conics-20',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Formula',
    front: 'Write the point form and parametric form of the Normal to ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$.',
    back: '• Point $(x_1, y_1)$: $\\frac{a^2 x}{x_1} - \\frac{b^2 y}{y_1} = a^2 - b^2$\n• Parametric $\\theta$: $ax\\sec\\theta - by\\csc\\theta = a^2 - b^2$.\n\nCondition for $y = mx + c$ to be normal: $c^2 = \\frac{m^2(a^2 - b^2)^2}{a^2 + b^2 m^2}$.'
  },
  {
    id: 'math-conics-21',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Concept',
    front: 'State the optical reflection property and two focal-perpendicular theorems for an ellipse.',
    back: '1. Reflection: Any ray from focus $S$ reflects off the ellipse directly to the other focus $S\'$ (tangent & normal bisect $\\angle SPS\'$).\n2. Product of perpendiculars from foci $S, S\'$ to ANY tangent $= b^2$ ($p_1 p_2 = b^2$).\n3. Feet of perpendiculars from $S, S\'$ on any tangent lie on the AUXILIARY CIRCLE $x^2 + y^2 = a^2$!'
  },
  {
    id: 'math-conics-22',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Diagram',
    front: 'For standard hyperbola $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$, state $e$, foci, directrices, axes lengths, and Latus Rectum.',
    back: '• $b^2 = a^2(e^2 - 1) \\implies e = \\sqrt{1 + \\frac{b^2}{a^2}} > 1$\n• Transverse axis $= 2a$, Conjugate axis $= 2b$\n• Foci: $(\\pm ae, 0)$, Directrices: $x = \\pm\\frac{a}{e}$\n• Latus Rectum $= \\frac{2b^2}{a}$.',
    diagram: 'math-hyperbola'
  },
  {
    id: 'math-conics-23',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Formula',
    front: 'State the focal-difference property and focal radii of hyperbola $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$.',
    back: 'For any point $P(x_1, y_1)$ on the hyperbola:\n$|PS - PS\'| = 2a$ (constant = length of transverse axis!).\n\nOn the right branch ($x_1 \\ge a$): $PS = ex_1 - a$, $PS\' = ex_1 + a$.'
  },
  {
    id: 'math-conics-24',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Formula',
    front: 'Write the Parametric coordinates and Auxiliary Circle of hyperbola $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$.',
    back: '• Parametric point: $(a\\sec\\theta,\\; b\\tan\\theta)$, $\\;\\theta \\in [0, 2\\pi) \\setminus \\{\\frac{\\pi}{2}, \\frac{3\\pi}{2}\\}$.\n• Auxiliary circle: $x^2 + y^2 = a^2$ (circle on transverse axis as diameter).'
  },
  {
    id: 'math-conics-25',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Formula',
    front: 'Define the Conjugate Hyperbola of $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ and state the relation between their eccentricities $e_1$ and $e_2$.',
    back: 'Conjugate hyperbola: $-\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ (foci $(0, \\pm be_2)$, LR $= \\frac{2a^2}{b}$).\n\nFamous JEE relation:\n$\\frac{1}{e_1^2} + \\frac{1}{e_2^2} = 1$,\nand foci of both lie on the circle $x^2 + y^2 = a^2 + b^2$ (since $a^2 e_1^2 = b^2 e_2^2 = a^2 + b^2$!).'
  },
  {
    id: 'math-conics-26',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Formula',
    front: 'Write the equations of the Asymptotes of $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$, the angle between them, and the "Hyperbola + Conjugate" identity.',
    back: '• Asymptotes: $y = \\pm\\frac{b}{a}x$, combined $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 0$.\n• Angle between asymptotes: $2\\theta = 2\\tan^{-1}\\left(\\frac{b}{a}\\right) = 2\\sec^{-1}(e)$.\n• Key identity: $H + C = 2A$ (Hyperbola + Conjugate $= 2 \\times$ Asymptotes, differing only in constant term!).'
  },
  {
    id: 'math-conics-27',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'JEE Trap',
    front: 'Write all 3 forms of the tangent to hyperbola $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ and the slope restriction on $y = mx + c$.',
    back: '• Point: $\\frac{xx_1}{a^2} - \\frac{yy_1}{b^2} = 1$\n• Parametric: $\\frac{x}{a}\\sec\\theta - \\frac{y}{b}\\tan\\theta = 1$\n• Slope: $y = mx \\pm \\sqrt{a^2 m^2 - b^2}$ ($c^2 = a^2 m^2 - b^2$).\n\nTrap: Real tangent exists ONLY if $|m| > \\frac{b}{a}$ (steeper than the asymptotes!).'
  },
  {
    id: 'math-conics-28',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'JEE Trap',
    front: 'What is the Director Circle of hyperbola $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$, and when does it exist as a real circle?',
    back: '$x^2 + y^2 = a^2 - b^2$.\n\nJEE Trap:\n• Real circle ONLY if $a > b$ (i.e., $1 < e < \\sqrt{2}$).\n• Point circle $(0, 0)$ if $a = b$ ($e = \\sqrt{2}$, asymptotes are the perpendicular tangents!).\n• Imaginary (NO perpendicular tangents exist!) if $a < b$ ($e > \\sqrt{2}$).'
  },
  {
    id: 'math-conics-29',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Formula',
    front: 'Write the point form and parametric form of the Normal to hyperbola $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$.',
    back: '• Point $(x_1, y_1)$: $\\frac{a^2 x}{x_1} + \\frac{b^2 y}{y_1} = a^2 + b^2$\n• Parametric $\\theta$: $ax\\cos\\theta + by\\cot\\theta = a^2 + b^2$.\n\n(Notice every $b^2$ simply changed sign to $-b^2$ compared to the ellipse!)'
  },
  {
    id: 'math-conics-30',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Shortcut',
    front: 'State the Reflection property and the Asymptote-Triangle area theorem for hyperbola $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$.',
    back: '• Reflection: A ray aimed at focus $S$ reflects off the hyperbola directly toward the other focus $S\'$.\n• Product of perpendiculars from foci to any tangent $= b^2$, and feet lie on $x^2 + y^2 = a^2$.\n• Any tangent cuts the two asymptotes forming a triangle of CONSTANT AREA $= ab$, and the point of contact is the MIDPOINT of that segment!'
  },
  {
    id: 'math-conics-31',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Concept',
    front: 'What defines a Rectangular (Equilateral) Hyperbola, and what is its eccentricity?',
    back: 'A hyperbola whose asymptotes are PERPENDICULAR ($a = b$):\n$x^2 - y^2 = a^2$.\n\nEccentricity is ALWAYS $e = \\sqrt{2}$ (and Latus Rectum $= 2a$ = transverse axis!).'
  },
  {
    id: 'math-conics-32',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Formula',
    front: 'For the rotated rectangular hyperbola $xy = c^2$ ($c > 0$), state its parametric point, asymptotes, vertices, foci, directrices, and LR.',
    back: '• Parametric point: $\\left(ct,\\; \\frac{c}{t}\\right)$, $t \\ne 0$\n• Asymptotes: $x = 0, y = 0$ (coordinate axes!)\n• Vertices: $(\\pm c, \\pm c)$, Foci: $(\\pm c\\sqrt{2},\\; \\pm c\\sqrt{2})$\n• Directrices: $x + y = \\pm c\\sqrt{2}$, LR $= 2\\sqrt{2}\\,c$, $e = \\sqrt{2}$.'
  },
  {
    id: 'math-conics-33',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Shortcut',
    front: 'For $xy = c^2$, write the tangent at $t$, the area of the triangle it forms with the axes, and the normal re-intersection rule.',
    back: '• Tangent at $t$: $\\frac{x}{t} + yt = 2c$ (or $\\frac{x}{x_1} + \\frac{y}{y_1} = 2$).\n• Triangle with coordinate axes has CONSTANT AREA $= 2c^2$, and $P$ is the midpoint of the intercepted segment.\n• Normal at $t_1$ cuts $xy = c^2$ again at $t_2 = -\\frac{1}{t_1^3}$!\n• Bonus: Orthocenter of ANY triangle inscribed in $xy = c^2$ ALSO lies ON $xy = c^2$!'
  },
  {
    id: 'math-conics-34',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Formula',
    front: 'State the three UNIVERSAL equations ($T, S, S_1$) valid for Parabola, Ellipse, Hyperbola, AND Circle alike!',
    back: '1. Tangent at $(x_1, y_1)$ on conic / Chord of contact from outside: $T = 0$\n2. Pair of tangents from $(x_1, y_1)$: $SS_1 = T^2$\n3. Chord bisected at midpoint $(x_1, y_1)$: $T = S_1$.'
  },
  {
    id: 'math-conics-35',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Concept',
    front: 'At what angle do a confocal ellipse and a confocal hyperbola (sharing the exact same foci) ALWAYS intersect?',
    back: 'They ALWAYS intersect ORTHOGONALLY ($90^\\circ$)!\n\nProof: At intersection point $P$, the tangent to the ellipse bisects the exterior angle of $\\angle SPS\'$, while the tangent to the hyperbola bisects the interior angle of $\\angle SPS\'$ — hence perpendicular!'
  },
  {
    id: 'math-conics-36',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'Conic Sections (Parabola, Ellipse, Hyperbola)',
    tag: 'Shortcut',
    front: 'What is the universal method for finding the SHORTEST DISTANCE between two smooth non-intersecting curves (e.g. a parabola and a circle/line)?',
    back: 'The shortest distance ALWAYS lies along the COMMON NORMAL!\n\n• Curve to Line: find point $P$ on curve where tangent is PARALLEL to the line, then take perpendicular distance from $P$ to the line.\n• Curve to Circle: find normal to the curve passing through the CENTER of the circle, then subtract radius $r$!'
  },

  // ==================== 7. VECTOR ALGEBRA (36 cards) ====================
  {
    id: 'math-vectors-01',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Formula',
    front: 'For $\\vec{a} = a_1\\hat{i} + a_2\\hat{j} + a_3\\hat{k}$, write its magnitude, unit vector $\\hat{a}$, and a vector of magnitude $\\lambda$ along $\\vec{a}$.',
    back: '• Magnitude: $|\\vec{a}| = \\sqrt{a_1^2 + a_2^2 + a_3^2}$\n• Unit vector: $\\hat{a} = \\frac{\\vec{a}}{|\\vec{a}|}$\n• Vector of length $\\lambda$ parallel to $\\vec{a}$: $\\pm\\lambda\\hat{a} = \\pm\\frac{\\lambda\\vec{a}}{|\\vec{a}|}$.'
  },
  {
    id: 'math-vectors-02',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Formula',
    front: 'Define direction cosines $(l, m, n)$ of a vector making angles $\\alpha, \\beta, \\gamma$ with the axes, and state their 3 trigonometric identities.',
    back: '$l = \\cos\\alpha = \\frac{a_1}{|\\vec{a}|}$, $\\;m = \\cos\\beta = \\frac{a_2}{|\\vec{a}|}$, $\\;n = \\cos\\gamma = \\frac{a_3}{|\\vec{a}|}$.\n\nIdentities:\n1. $l^2 + m^2 + n^2 = 1$\n2. $\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2$\n3. $\\cos 2\\alpha + \\cos 2\\beta + \\cos 2\\gamma = -1$.'
  },
  {
    id: 'math-vectors-03',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Formula',
    front: 'Write $|\\vec{a} \\pm \\vec{b}|$ in terms of magnitudes and angle $\\theta$. What does $|\\vec{a} + \\vec{b}| = |\\vec{a} - \\vec{b}|$ imply?',
    back: '$|\\vec{a} \\pm \\vec{b}| = \\sqrt{|\\vec{a}|^2 + |\\vec{b}|^2 \\pm 2|\\vec{a}||\\vec{b}|\\cos\\theta}$.\n\n$|\\vec{a} + \\vec{b}| = |\\vec{a} - \\vec{b}| \\iff \\vec{a}\\cdot\\vec{b} = 0 \\iff \\vec{a} \\perp \\vec{b}$ (rectangle diagonals are equal!).\nAlso Parallelogram Law: $|\\vec{a}+\\vec{b}|^2 + |\\vec{a}-\\vec{b}|^2 = 2(|\\vec{a}|^2 + |\\vec{b}|^2)$.'
  },
  {
    id: 'math-vectors-04',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Shortcut',
    front: 'If $\\hat{a}$ and $\\hat{b}$ are UNIT vectors inclined at angle $\\theta$, write instant formulas for $|\\hat{a} + \\hat{b}|$ and $|\\hat{a} - \\hat{b}|$.',
    back: '• $|\\hat{a} + \\hat{b}| = 2\\cos\\left(\\frac{\\theta}{2}\\right)$\n• $|\\hat{a} - \\hat{b}| = 2\\sin\\left(\\frac{\\theta}{2}\\right)$.\n\n(Therefore $\\tan\\frac{\\theta}{2} = \\frac{|\\hat{a} - \\hat{b}|}{|\\hat{a} + \\hat{b}|}$! Also $|\\hat{a} + \\hat{b}| = 1 \\implies \\theta = 120^\\circ$, $|\\hat{a} - \\hat{b}| = 1 \\implies \\theta = 60^\\circ$.)'
  },
  {
    id: 'math-vectors-05',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Formula',
    front: 'Write the vector Section Formula (internal & external), Centroid, and Incenter of $\\triangle ABC$ with position vectors $\\vec{a}, \\vec{b}, \\vec{c}$.',
    back: '• Internal ($m:n$): $\\frac{m\\vec{b} + n\\vec{a}}{m + n}$; External ($m:n$): $\\frac{m\\vec{b} - n\\vec{a}}{m - n}$\n• Centroid: $\\frac{\\vec{a} + \\vec{b} + \\vec{c}}{3}$\n• Incenter: $\\frac{a\\vec{a} + b\\vec{b} + c\\vec{c}}{a + b + c}$ where $a = |\\vec{b}-\\vec{c}|, b = |\\vec{c}-\\vec{a}|, c = |\\vec{a}-\\vec{b}|$.'
  },
  {
    id: 'math-vectors-06',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Concept',
    front: 'State the linear-combination condition for 3 points $A(\\vec{a}), B(\\vec{b}), C(\\vec{c})$ to be COLLINEAR.',
    back: 'Three points are collinear iff there exist scalars $x, y, z$ (not all zero) such that:\n$x\\vec{a} + y\\vec{b} + z\\vec{c} = \\vec{0}$ AND $x + y + z = 0$.\n\nEquivalently: $\\vec{b} - \\vec{a} = \\lambda(\\vec{c} - \\vec{a})$, or $\\vec{a}\\times\\vec{b} + \\vec{b}\\times\\vec{c} + \\vec{c}\\times\\vec{a} = \\vec{0}$.'
  },
  {
    id: 'math-vectors-07',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Concept',
    front: 'State the conditions for (a) 3 vectors $\\vec{a}, \\vec{b}, \\vec{c}$ to be COPLANAR, and (b) 4 points $A, B, C, D$ to be COPLANAR.',
    back: '• 3 vectors coplanar iff $[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = 0$ (i.e. $3\\times 3$ determinant $= 0$).\n• 4 points $A(\\vec{a}), B(\\vec{b}), C(\\vec{c}), D(\\vec{d})$ coplanar iff:\n  $[\\vec{b}-\\vec{a}\\;\\;\\vec{c}-\\vec{a}\\;\\;\\vec{d}-\\vec{a}] = 0$,\n  OR $\\exists x,y,z,w$ (not all 0) with $x\\vec{a}+y\\vec{b}+z\\vec{c}+w\\vec{d} = \\vec{0}$ and $x+y+z+w = 0$.'
  },
  {
    id: 'math-vectors-08',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Concept',
    front: 'Define Linear Independence (LI) vs Linear Dependence (LD) of vectors. How many vectors can be LI in 2D and 3D?',
    back: '$\\vec{a}_1, \\dots, \\vec{a}_n$ are LI iff $x_1\\vec{a}_1 + \\dots + x_n\\vec{a}_n = \\vec{0} \\implies x_1 = \\dots = x_n = 0$.\n\n• In 2D (plane): max 2 LI vectors (any 3 coplanar vectors are ALWAYS LD).\n• In 3D (space): max 3 LI vectors ($[\\vec{a}\\;\\vec{b}\\;\\vec{c}] \\ne 0$); any 4 vectors are ALWAYS LD.'
  },
  {
    id: 'math-vectors-09',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Formula',
    front: 'Define the Dot (Scalar) Product $\\vec{a}\\cdot\\vec{b}$, angle condition, and Cauchy-Schwarz inequality.',
    back: '$\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta = a_1 b_1 + a_2 b_2 + a_3 b_3$.\n\n• Acute angle: $\\vec{a}\\cdot\\vec{b} > 0$; Obtuse: $\\vec{a}\\cdot\\vec{b} < 0$; Orthogonal: $\\vec{a}\\cdot\\vec{b} = 0$.\n• Cauchy-Schwarz: $|\\vec{a}\\cdot\\vec{b}| \\le |\\vec{a}||\\vec{b}|$.'
  },
  {
    id: 'math-vectors-10',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'JEE Trap',
    front: 'Distinguish between the SCALAR projection and VECTOR projection of $\\vec{a}$ on $\\vec{b}$. Watch the sign!',
    back: '• Scalar projection (component of $\\vec{a}$ along $\\vec{b}$): $\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|} = \\vec{a}\\cdot\\hat{b}$ (can be NEGATIVE if angle is obtuse!).\n• Vector projection of $\\vec{a}$ on $\\vec{b}$: $\\left(\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\right)\\vec{b} = (\\vec{a}\\cdot\\hat{b})\\hat{b}$.\n\nTrap: Divide by $|\\vec{b}|$ for scalar, by $|\\vec{b}|^2$ for vector (since $\\vec{b}$ adds one power!).'
  },
  {
    id: 'math-vectors-11',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Formula',
    front: 'How do you decompose vector $\\vec{a}$ into components parallel ($\\vec{a}_{\\parallel}$) and perpendicular ($\\vec{a}_{\\perp}$) to $\\vec{b}$?',
    back: '• $\\vec{a}_{\\parallel} = \\left(\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\right)\\vec{b}$\n• $\\vec{a}_{\\perp} = \\vec{a} - \\vec{a}_{\\parallel} = \\vec{a} - \\left(\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\right)\\vec{b}$.\n\nCheck: $\\vec{a}_{\\parallel} + \\vec{a}_{\\perp} = \\vec{a}$ and $\\vec{a}_{\\perp}\\cdot\\vec{b} = 0$!'
  },
  {
    id: 'math-vectors-12',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Shortcut',
    front: 'If $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$, how do you find $\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}$ instantly?',
    back: 'Square both sides:\n$|\\vec{a} + \\vec{b} + \\vec{c}|^2 = a^2 + b^2 + c^2 + 2(\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}) = 0$\n\n$\\implies \\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a} = -\\frac{a^2 + b^2 + c^2}{2}$.\n(For unit vectors: equals $-\\frac{3}{2}$, which is also the MINIMUM possible value of $\\sum \\hat{a}\\cdot\\hat{b}$!)'
  },
  {
    id: 'math-vectors-13',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'JEE Trap',
    front: 'Write the vectors along the INTERNAL and EXTERNAL angle bisectors of $\\vec{a}$ and $\\vec{b}$. What is the classic JEE trap?',
    back: '• Internal bisector: $\\lambda(\\hat{a} + \\hat{b}) = \\lambda\\left(\\frac{\\vec{a}}{|\\vec{a}|} + \\frac{\\vec{b}}{|\\vec{b}|}\\right)$\n• External bisector: $\\lambda(\\hat{a} - \\hat{b})$.\n\nJEE Trap: NEVER write $\\vec{a} + \\vec{b}$ unless $|\\vec{a}| = |\\vec{b}|$! You MUST normalize to unit vectors $\\hat{a}, \\hat{b}$ first!'
  },
  {
    id: 'math-vectors-14',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Formula',
    front: 'Define the Cross (Vector) Product $\\vec{a}\\times\\vec{b}$, its determinant form, and its anti-commutative & collinearity properties.',
    back: '$\\vec{a}\\times\\vec{b} = |\\vec{a}||\\vec{b}|\\sin\\theta\\,\\hat{n} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix}$.\n\n• $\\vec{a}\\times\\vec{b} = -(\\vec{b}\\times\\vec{a})$ (anti-commutative)\n• $\\vec{a}\\times\\vec{b} = \\vec{0} \\iff \\vec{a} \\parallel \\vec{b}$ (or either is $\\vec{0}$)\n• Unit vector $\\perp$ both $\\vec{a}, \\vec{b}$: $\\pm\\frac{\\vec{a}\\times\\vec{b}}{|\\vec{a}\\times\\vec{b}|}$.'
  },
  {
    id: 'math-vectors-15',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Formula',
    front: 'Give the vector area formulas for a triangle (a) with adjacent sides $\\vec{a}, \\vec{b}$, and (b) with vertex position vectors $\\vec{a}, \\vec{b}, \\vec{c}$.',
    back: '• Adjacent sides $\\vec{a}, \\vec{b}$: $\\text{Area} = \\frac{1}{2}|\\vec{a}\\times\\vec{b}|$.\n• Vertices $\\vec{a}, \\vec{b}, \\vec{c}$: $\\text{Area} = \\frac{1}{2}|\\vec{a}\\times\\vec{b} + \\vec{b}\\times\\vec{c} + \\vec{c}\\times\\vec{a}|$.'
  },
  {
    id: 'math-vectors-16',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Formula',
    front: 'Give the area of a parallelogram (or ANY plane quadrilateral) in terms of (a) adjacent sides $\\vec{a}, \\vec{b}$ and (b) diagonals $\\vec{d}_1, \\vec{d}_2$.',
    back: '• Parallelogram with adjacent sides $\\vec{a}, \\vec{b}$: $\\text{Area} = |\\vec{a}\\times\\vec{b}|$.\n• Parallelogram (or ANY plane quadrilateral!) with diagonals $\\vec{d}_1, \\vec{d}_2$: $\\text{Area} = \\frac{1}{2}|\\vec{d}_1 \\times \\vec{d}_2|$.\n\nTrap: Don\'t forget the $\\frac{1}{2}$ when diagonals are given!'
  },
  {
    id: 'math-vectors-17',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Formula',
    front: 'State Lagrange\'s Identity linking the cross product and dot product of two vectors $\\vec{a}, \\vec{b}$.',
    back: '$|\\vec{a}\\times\\vec{b}|^2 + (\\vec{a}\\cdot\\vec{b})^2 = |\\vec{a}|^2|\\vec{b}|^2$.\n\nDirectly from $\\sin^2\\theta + \\cos^2\\theta = 1$ — converts between dot and cross magnitudes in 1 step!'
  },
  {
    id: 'math-vectors-18',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Shortcut',
    front: 'Evaluate $|\\vec{a}\\times\\hat{i}|^2 + |\\vec{a}\\times\\hat{j}|^2 + |\\vec{a}\\times\\hat{k}|^2$ and $(\\vec{a}\\cdot\\hat{i})\\hat{i} + (\\vec{a}\\cdot\\hat{j})\\hat{j} + (\\vec{a}\\cdot\\hat{k})\\hat{k}$.',
    back: '• $|\\vec{a}\\times\\hat{i}|^2 + |\\vec{a}\\times\\hat{j}|^2 + |\\vec{a}\\times\\hat{k}|^2 = 2|\\vec{a}|^2$\n• $(\\vec{a}\\cdot\\hat{i})\\hat{i} + (\\vec{a}\\cdot\\hat{j})\\hat{j} + (\\vec{a}\\cdot\\hat{k})\\hat{k} = \\vec{a}$\n• Also $\\hat{i}\\times(\\vec{a}\\times\\hat{i}) + \\hat{j}\\times(\\vec{a}\\times\\hat{j}) + \\hat{k}\\times(\\vec{a}\\times\\hat{k}) = 2\\vec{a}$.'
  },
  {
    id: 'math-vectors-19',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Diagram',
    front: 'Define the Scalar Triple Product (Box Product) $[\\vec{a}\\;\\vec{b}\\;\\vec{c}]$ and state its determinant & cyclic properties.',
    back: '$[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = (\\vec{a}\\times\\vec{b})\\cdot\\vec{c} = \\begin{vmatrix} a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\\\ c_1 & c_2 & c_3 \\end{vmatrix}$.\n\n• Cyclic shift preserves value: $[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = [\\vec{b}\\;\\vec{c}\\;\\vec{a}] = [\\vec{c}\\;\\vec{a}\\;\\vec{b}]$.\n• Swapping any two flips sign: $[\\vec{a}\\;\\vec{c}\\;\\vec{b}] = -[\\vec{a}\\;\\vec{b}\\;\\vec{c}]$.\n• Dot and cross can be interchanged; any two equal/parallel vectors $\\implies 0$.',
    diagram: 'math-box-product'
  },
  {
    id: 'math-vectors-20',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Diagram',
    front: 'What are the volumes of a parallelepiped and a tetrahedron with coterminous edges $\\vec{a}, \\vec{b}, \\vec{c}$?',
    back: '• Volume of parallelepiped $= |[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|$\n• Volume of tetrahedron $= \\frac{1}{6}|[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|$\n• Volume of triangular prism $= \\frac{1}{2}|[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|$.\n\nIf vertices $A, B, C, D$ are given: use edges $\\vec{AB}, \\vec{AC}, \\vec{AD}$!',
    diagram: 'math-box-product'
  },
  {
    id: 'math-vectors-21',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Shortcut',
    front: 'Memorize the two high-yield Box Product identities: $[\\vec{a}+\\vec{b}\\;\\;\\vec{b}+\\vec{c}\\;\\;\\vec{c}+\\vec{a}]$ and $[\\vec{a}-\\vec{b}\\;\\;\\vec{b}-\\vec{c}\\;\\;\\vec{c}-\\vec{a}]$.',
    back: '• $[\\vec{a}+\\vec{b}\\;\\;\\vec{b}+\\vec{c}\\;\\;\\vec{c}+\\vec{a}] = 2[\\vec{a}\\;\\vec{b}\\;\\vec{c}]$\n• $[\\vec{a}-\\vec{b}\\;\\;\\vec{b}-\\vec{c}\\;\\;\\vec{c}-\\vec{a}] = 0$ (since their sum is $\\vec{0}$, they are ALWAYS coplanar!).'
  },
  {
    id: 'math-vectors-22',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Formula',
    front: 'What is the value of the cross-product box $[\\vec{a}\\times\\vec{b}\\;\\;\\vec{b}\\times\\vec{c}\\;\\;\\vec{c}\\times\\vec{a}]$?',
    back: '$[\\vec{a}\\times\\vec{b}\\;\\;\\vec{b}\\times\\vec{c}\\;\\;\\vec{c}\\times\\vec{a}] = [\\vec{a}\\;\\vec{b}\\;\\vec{c}]^2$.\n\nConsequence: $\\vec{a}\\times\\vec{b},\\; \\vec{b}\\times\\vec{c},\\; \\vec{c}\\times\\vec{a}$ are coplanar iff $\\vec{a}, \\vec{b}, \\vec{c}$ are coplanar!'
  },
  {
    id: 'math-vectors-23',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Shortcut',
    front: 'How do you find $[\\vec{a}\\;\\vec{b}\\;\\vec{c}]^2$ when you know ONLY the magnitudes and pairwise angles (dot products) of $\\vec{a}, \\vec{b}, \\vec{c}$?',
    back: 'Gram Determinant identity:\n$[\\vec{a}\\;\\vec{b}\\;\\vec{c}]^2 = \\begin{vmatrix} \\vec{a}\\cdot\\vec{a} & \\vec{a}\\cdot\\vec{b} & \\vec{a}\\cdot\\vec{c} \\\\ \\vec{b}\\cdot\\vec{a} & \\vec{b}\\cdot\\vec{b} & \\vec{b}\\cdot\\vec{c} \\\\ \\vec{c}\\cdot\\vec{a} & \\vec{c}\\cdot\\vec{b} & \\vec{c}\\cdot\\vec{c} \\end{vmatrix}$.\n\nSpecial case (3 unit vectors with equal pairwise angle $\\theta$): $|[\\hat{a}\\;\\hat{b}\\;\\hat{c}]| = (1-\\cos\\theta)\\sqrt{1 + 2\\cos\\theta}$.'
  },
  {
    id: 'math-vectors-24',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Formula',
    front: 'State the Vector Triple Product (BAC-CAB) formula for $\\vec{a}\\times(\\vec{b}\\times\\vec{c})$.',
    back: '$\\vec{a}\\times(\\vec{b}\\times\\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}$.\n\nMnemonic ("1-3-2 minus 1-2-3" / BAC-CAB): Dot the outer vector with the FAR vector first!'
  },
  {
    id: 'math-vectors-25',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'JEE Trap',
    front: 'Is the Vector Triple Product associative? Expand $(\\vec{a}\\times\\vec{b})\\times\\vec{c}$ and state the geometric meaning of $\\vec{a}\\times(\\vec{b}\\times\\vec{c})$.',
    back: 'NO — cross product is NOT associative!\n$(\\vec{a}\\times\\vec{b})\\times\\vec{c} = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{b}\\cdot\\vec{c})\\vec{a}$.\n\nGeometric meaning:\n• $\\vec{a}\\times(\\vec{b}\\times\\vec{c})$ lies in the PLANE of $\\vec{b}, \\vec{c}$ and is $\\perp \\vec{a}$.\n• $(\\vec{a}\\times\\vec{b})\\times\\vec{c}$ lies in the PLANE of $\\vec{a}, \\vec{b}$ and is $\\perp \\vec{c}$.\n(They are equal iff $\\vec{a} \\parallel \\vec{c}$ or $\\vec{b} \\perp \\vec{a}, \\vec{c}$.)'
  },
  {
    id: 'math-vectors-26',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Formula',
    front: 'State the Jacobi Identity for Vector Triple Products.',
    back: '$\\vec{a}\\times(\\vec{b}\\times\\vec{c}) + \\vec{b}\\times(\\vec{c}\\times\\vec{a}) + \\vec{c}\\times(\\vec{a}\\times\\vec{b}) = \\vec{0}$.\n\nConsequence: Those three vector triple products are ALWAYS coplanar!'
  },
  {
    id: 'math-vectors-27',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Formula',
    front: 'State the Scalar Product of Four Vectors (Binet-Cauchy identity): $(\\vec{a}\\times\\vec{b})\\cdot(\\vec{c}\\times\\vec{d})$.',
    back: '$(\\vec{a}\\times\\vec{b})\\cdot(\\vec{c}\\times\\vec{d}) = \\begin{vmatrix} \\vec{a}\\cdot\\vec{c} & \\vec{a}\\cdot\\vec{d} \\\\ \\vec{b}\\cdot\\vec{c} & \\vec{b}\\cdot\\vec{d} \\end{vmatrix} = (\\vec{a}\\cdot\\vec{c})(\\vec{b}\\cdot\\vec{d}) - (\\vec{a}\\cdot\\vec{d})(\\vec{b}\\cdot\\vec{c})$.'
  },
  {
    id: 'math-vectors-28',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Formula',
    front: 'Write both expansions of the Vector Product of Four Vectors $(\\vec{a}\\times\\vec{b})\\times(\\vec{c}\\times\\vec{d})$. What does it represent geometrically?',
    back: '$(\\vec{a}\\times\\vec{b})\\times(\\vec{c}\\times\\vec{d}) = [\\vec{a}\\;\\vec{b}\\;\\vec{d}]\\vec{c} - [\\vec{a}\\;\\vec{b}\\;\\vec{c}]\\vec{d} = [\\vec{a}\\;\\vec{c}\\;\\vec{d}]\\vec{b} - [\\vec{b}\\;\\vec{c}\\;\\vec{d}]\\vec{a}$.\n\nGeometric meaning: A vector parallel to the LINE OF INTERSECTION of the plane of $(\\vec{a}, \\vec{b})$ and the plane of $(\\vec{c}, \\vec{d})$!'
  },
  {
    id: 'math-vectors-29',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Formula',
    front: 'How do you express ANY vector $\\vec{r}$ as a linear combination of three non-coplanar vectors $\\vec{a}, \\vec{b}, \\vec{c}$?',
    back: '$\\vec{r} = \\frac{[\\vec{r}\\;\\vec{b}\\;\\vec{c}]}{[\\vec{a}\\;\\vec{b}\\;\\vec{c}]}\\vec{a} + \\frac{[\\vec{r}\\;\\vec{c}\\;\\vec{a}]}{[\\vec{a}\\;\\vec{b}\\;\\vec{c}]}\\vec{b} + \\frac{[\\vec{r}\\;\\vec{a}\\;\\vec{b}]}{[\\vec{a}\\;\\vec{b}\\;\\vec{c}]}\\vec{c}$.\n\nAlso in terms of $\\vec{b}\\times\\vec{c},\\; \\vec{c}\\times\\vec{a},\\; \\vec{a}\\times\\vec{b}$:\n$\\vec{r}[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = (\\vec{r}\\cdot\\vec{a})(\\vec{b}\\times\\vec{c}) + (\\vec{r}\\cdot\\vec{b})(\\vec{c}\\times\\vec{a}) + (\\vec{r}\\cdot\\vec{c})(\\vec{a}\\times\\vec{b})$.'
  },
  {
    id: 'math-vectors-30',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Concept',
    front: 'Define the Reciprocal System of vectors $(\\vec{a}\', \\vec{b}\', \\vec{c}\')$ for non-coplanar $\\vec{a}, \\vec{b}, \\vec{c}$ and state its 3 key properties.',
    back: '$\\vec{a}\' = \\frac{\\vec{b}\\times\\vec{c}}{[\\vec{a}\\;\\vec{b}\\;\\vec{c}]}$, $\\;\\vec{b}\' = \\frac{\\vec{c}\\times\\vec{a}}{[\\vec{a}\\;\\vec{b}\\;\\vec{c}]}$, $\\;\\vec{c}\' = \\frac{\\vec{a}\\times\\vec{b}}{[\\vec{a}\\;\\vec{b}\\;\\vec{c}]}$.\n\nProperties:\n1. $\\vec{a}\\cdot\\vec{a}\' = \\vec{b}\\cdot\\vec{b}\' = \\vec{c}\\cdot\\vec{c}\' = 1$, and all cross-dots ($\\vec{a}\\cdot\\vec{b}\'$, etc.) $= 0$.\n2. $[\\vec{a}\'\\;\\vec{b}\'\\;\\vec{c}\'] = \\frac{1}{[\\vec{a}\\;\\vec{b}\\;\\vec{c}]}$.\n3. $\\vec{a}\\times\\vec{a}\' + \\vec{b}\\times\\vec{b}\' + \\vec{c}\\times\\vec{c}\' = \\vec{0}$.'
  },
  {
    id: 'math-vectors-31',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Shortcut',
    front: 'How do you solve the vector equation $\\vec{r}\\times\\vec{a} = \\vec{b}$ ($\\vec{a} \\ne \\vec{0}$)? What compatibility condition is required?',
    back: 'Compatibility: $\\vec{a}\\cdot\\vec{b} = 0$ MUST hold (otherwise NO solution!).\n\nGeneral solution (crossing both sides with $\\vec{a}$):\n$\\vec{r} = \\frac{\\vec{a}\\times\\vec{b}}{|\\vec{a}|^2} + \\lambda\\vec{a}$, $\\;\\lambda \\in \\mathbb{R}$.'
  },
  {
    id: 'math-vectors-32',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Shortcut',
    front: 'Solve the classic JEE system of vector equations: $\\vec{r}\\times\\vec{a} = \\vec{b}$ and $\\vec{r}\\cdot\\vec{c} = d$ (where $\\vec{a}\\cdot\\vec{c} \\ne 0$).',
    back: 'Take cross product of $\\vec{r}\\times\\vec{a} = \\vec{b}$ with $\\vec{c}$ from the left:\n$\\vec{c}\\times(\\vec{r}\\times\\vec{a}) = \\vec{c}\\times\\vec{b}$\n$\\implies (\\vec{c}\\cdot\\vec{a})\\vec{r} - (\\vec{c}\\cdot\\vec{r})\\vec{a} = \\vec{c}\\times\\vec{b}$\n\n$\\implies \\vec{r} = \\frac{d\\vec{a} + \\vec{c}\\times\\vec{b}}{\\vec{a}\\cdot\\vec{c}}$!'
  },
  {
    id: 'math-vectors-33',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Shortcut',
    front: 'How do you solve $\\lambda\\vec{r} + \\vec{r}\\times\\vec{a} = \\vec{b}$ ($\\lambda \\ne 0$) for the unknown vector $\\vec{r}$?',
    back: 'Step 1: Dot with $\\vec{a}$ $\\implies \\lambda(\\vec{r}\\cdot\\vec{a}) = \\vec{a}\\cdot\\vec{b} \\implies \\vec{r}\\cdot\\vec{a} = \\frac{\\vec{a}\\cdot\\vec{b}}{\\lambda}$.\nStep 2: Cross with $\\vec{a}$ and substitute $\\vec{r}\\times\\vec{a} = \\vec{b} - \\lambda\\vec{r}$:\n\n$\\vec{r} = \\frac{\\lambda\\vec{b} + \\vec{a}\\times\\vec{b} + \\frac{\\vec{a}\\cdot\\vec{b}}{\\lambda}\\vec{a}}{\\lambda^2 + |\\vec{a}|^2}$.'
  },
  {
    id: 'math-vectors-34',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Formula',
    front: 'What is the perpendicular distance of a point $P(\\vec{p})$ from the straight line $\\vec{r} = \\vec{a} + \\lambda\\vec{b}$?',
    back: '$d = \\frac{|(\\vec{p} - \\vec{a})\\times\\vec{b}|}{|\\vec{b}|}$.\n\nEquivalently: $d = \\sqrt{|\\vec{p}-\\vec{a}|^2 - \\left(\\frac{(\\vec{p}-\\vec{a})\\cdot\\vec{b}}{|\\vec{b}|}\\right)^2}$.'
  },
  {
    id: 'math-vectors-35',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'JEE Trap',
    front: 'Write the vector formulas for Work Done by a force $\\vec{F}$ and Moment of Force (Torque) about a point $A(\\vec{a})$ when $\\vec{F}$ acts at $P(\\vec{p})$.',
    back: '• Work done moving from $A$ to $B$: $W = \\vec{F}\\cdot(\\vec{b} - \\vec{a})$ (scalar).\n• Moment (Torque) about $A$: $\\vec{\\tau} = \\vec{AP}\\times\\vec{F} = (\\vec{p} - \\vec{a})\\times\\vec{F}$ (vector).\n\nJEE Trap: Order is ALWAYS $(\\text{position} - \\text{pivot})\\times\\vec{F}$, NEVER $\\vec{F}\\times\\vec{r}$!'
  },
  {
    id: 'math-vectors-36',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'Vector Algebra',
    tag: 'Concept',
    front: 'For a tetrahedron $ABCD$ with vertices $\\vec{a}, \\vec{b}, \\vec{c}, \\vec{d}$, what is its centroid? State the opposite-edges orthogonality theorem.',
    back: '• Centroid $G = \\frac{\\vec{a} + \\vec{b} + \\vec{c} + \\vec{d}}{4}$ (joins each vertex to centroid of opposite face in ratio $3:1$!).\n• Orthogonality theorem: If TWO pairs of opposite edges are perpendicular ($\\vec{AB}\\perp\\vec{CD}$ and $\\vec{AC}\\perp\\vec{BD}$), then the THIRD pair ($\\vec{AD}\\perp\\vec{BC}$) is AUTOMATICALLY perpendicular!'
  }
];
