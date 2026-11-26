// PW JEE Wallah Manzil 2027 One-Shot Style Short Notes — Maths Part 1 (Algebra: 7 Chapters)
// Bilingual: English (en) + Natural JEE Hindi (hi)

export const SHORT_NOTES_MATH_1 = [
  // =========================================================================
  // 1. SETS, RELATIONS & FUNCTIONS
  // =========================================================================
  {
    chapterId: 'math-sets',
    subject: 'maths',
    weight: 1,
    readTime: '7 min',
    teacherStyle: 'Manzil 2027 · Maths (Sachin Sir / Tarun Sir / Ashish Sir style)',
    youtubeQuery: 'Manzil 2027 Sets Relations Functions JEE Wallah',
    diagrams: ['math-mod-corner'],
    en: {
      title: 'Sets, Relations & Functions',
      tagline: 'Guaranteed 1–2 easy-to-moderate questions in every shift — master equivalence counts, domain-range, and functional equations!',
      topics: [
        {
          heading: '1. Sets, Subsets & Counting Principles',
          points: [
            'If a finite set $A$ has $n$ elements, its Power Set $P(A)$ has $2^n$ subsets ($2^n - 1$ proper subsets and $2^n - 2$ non-empty proper subsets).',
            'Symmetric Difference: $A \\Delta B = (A - B) \\cup (B - A) = (A \\cup B) - (A \\cap B)$ — elements in exactly one of $A$ or $B$.',
            'De Morgan\'s Laws flip union/intersection on complement: $(A \\cup B)\' = A\' \\cap B\'$ and $(A \\cap B)\' = A\' \\cup B\'$; also $A - (B \\cup C) = (A - B) \\cap (A - C)$.',
            'Inclusion-Exclusion (2 sets): $n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$. For 3 sets, add singles, subtract pairs, add back the triple intersection $n(A \\cap B \\cap C)$.'
          ]
        },
        {
          heading: '2. Relations & Equivalence Classes',
          points: [
            'A relation $R$ from $A$ ($|A|=m$) to $B$ ($|B|=n$) is any subset of $A \\times B$; total relations $= 2^{mn}$.',
            'On a set $A$ with $n$ elements: Reflexive means $(a,a) \\in R\\; \\forall a \\in A$; Symmetric means $(a,b)\\in R \\implies (b,a)\\in R$; Transitive means $(a,b),(b,c)\\in R \\implies (a,c)\\in R$.',
            'Antisymmetric means $(a,b)\\in R$ and $(b,a)\\in R \\implies a = b$ (note: Antisymmetric is NOT the opposite of Symmetric — the identity relation is BOTH!).',
            'Equivalence Relation = Reflexive + Symmetric + Transitive. It partitions $A$ into disjoint equivalence classes $[a] = \\{x \\in A : (x,a) \\in R\\}$.'
          ]
        },
        {
          heading: '3. Domain, Range & Standard Elementary Functions',
          points: [
            'Domain checklist: Denominator $\\neq 0$; inside even root $\\ge 0$; inside $\\log_a(x)$ we need $x > 0, a > 0, a \\neq 1$; inside $\\sin^{-1}u, \\cos^{-1}u$ we need $-1 \\le u \\le 1$.',
            'Modulus $|x|$: V-shaped graph with sharp corner at $x=0$ (continuous everywhere, non-differentiable at $x=0$). Key rule: $|x| \\le a \\iff -a \\le x \\le a$ ($a \\ge 0$).',
            'Greatest Integer Function $[x]$: largest integer $\\le x$, satisfies $x - 1 < [x] \\le x$ and $[x + n] = [x] + n$ for any integer $n$.',
            'Fractional Part $\\{x\\} = x - [x]$: always lies in $[0, 1)$, periodic with period $1$, and $\\{x\\} = 0 \\iff x \\in \\mathbb{Z}$.'
          ]
        },
        {
          heading: '4. Classification: One-One, Onto, Even-Odd & Periodic',
          points: [
            'One-One (Injective): $f(x_1) = f(x_2) \\implies x_1 = x_2$. Graphically passes Horizontal Line Test; for differentiable $f$, strictly increasing or decreasing ($f\'(x) \\ge 0$ or $\\le 0$) guarantees One-One.',
            'Onto (Surjective): Range $=$ Codomain. Bijective = One-One + Onto (only bijective functions have a unique inverse!).',
            'Even: $f(-x) = f(x)$ (symmetric about $y$-axis); Odd: $f(-x) = -f(x)$ (symmetric about origin; if $0$ is in domain, $f(0)=0$). Every function splits as $\\frac{f(x)+f(-x)}{2} + \\frac{f(x)-f(-x)}{2}$.',
            'Periodic: $f(x+T) = f(x)$ with smallest $T > 0$. If $f(x)$ has period $T$, then $f(ax+b)$ has period $\\frac{T}{|a|}$. Period of $f(x) \\pm g(x)$ is usually $\\text{LCM}(T_1, T_2)$ (check for smaller period in symmetric combinations like $|\\sin x| + |\\cos x|$ which has period $\\pi/2$!).'
          ]
        },
        {
          heading: '5. Composite, Inverse & Cauchy Functional Equations',
          points: [
            'Composite $f(g(x))$ exists when $\\text{Range}(g) \\subseteq \\text{Domain}(f)$. Note $(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}$.',
            'Inverse $f^{-1}(x)$: swap $x$ and $y$, solve for $y$. Graphs of $f$ and $f^{-1}$ are mirror images in the line $y = x$, so solutions of $f(x) = f^{-1}(x)$ often lie on $y = x$ (for strictly increasing $f$, ALWAYS on $y = x$!).',
            'Standard Functional Equations (for continuous $f$): $f(x+y)=f(x)+f(y) \\implies f(x)=kx$; $f(x+y)=f(x)f(y) \\implies f(x)=a^x$; $f(xy)=f(x)+f(y) \\implies f(x)=k\\ln x$; $f(xy)=f(x)f(y) \\implies f(x)=x^n$.',
            'Polynomial Functional Equation: $f(x)\\cdot f(1/x) = f(x) + f(1/x) \\implies f(x) = 1 \\pm x^n$ (super high-frequency JEE result!).'
          ]
        }
      ],
      formulas: [
        { name: 'Inclusion-Exclusion (3 Sets)', expr: '$n(A\\cup B\\cup C) = \\sum n(A) - \\sum n(A\\cap B) + n(A\\cap B\\cap C)$' },
        { name: 'Relation Counts on $n$-Set', expr: '$\\text{Total} = 2^{n^2}, \\quad \\text{Reflexive} = 2^{n^2-n}, \\quad \\text{Symmetric} = 2^{\\frac{n(n+1)}{2}}$' },
        { name: 'Reflexive & Symmetric Relations', expr: '$\\text{Count} = 2^{\\frac{n(n-1)}{2}}, \\quad \\text{Antisymmetric} = 2^n \\cdot 3^{\\frac{n(n-1)}{2}}$' },
        { name: 'Functions & One-One ($|A|=m, |B|=n$)', expr: '$\\text{Total} = n^m, \\quad \\text{One-One} = {^nP_m}\\; (n \\ge m), \\quad \\text{Bijective} = n!\\; (m=n)$' },
        { name: 'Onto Functions (PIE Formula)', expr: '$\\text{Onto}(m \\to n) = \\sum_{r=0}^{n} (-1)^r \\binom{n}{r}(n-r)^m \\quad (m \\ge n)$' },
        { name: 'GIF Negative & Hermite Identity', expr: '$[x] + [-x] = \\begin{cases} 0, & x \\in \\mathbb{Z} \\\\ -1, & x \\notin \\mathbb{Z} \\end{cases}, \\quad \\sum_{k=0}^{n-1}\\left[x+\\frac{k}{n}\\right] = [nx]$' },
        { name: 'Standard Periods', expr: '$\\sin^n x, \\cos^n x: \\begin{cases} 2\\pi & (n\\text{ odd}) \\\\ \\pi & (n\\text{ even}) \\end{cases}, \\quad |\\sin x|, \\tan x: \\pi, \\quad \\{x\\}: 1$' },
        { name: 'Polynomial Functional Identity', expr: '$f(x)f\\!\\left(\\frac{1}{x}\\right) = f(x) + f\\!\\left(\\frac{1}{x}\\right) \\implies f(x) = 1 \\pm x^n$' },
        { name: 'Symmetric Difference & De Morgan', expr: '$A\\Delta B = (A\\cup B)-(A\\cap B), \\quad (A\\cup B)\' = A\'\\cap B\'$' }
      ],
      tricks: [
        'Star Trick: Minimum pairs to add for an Equivalence Relation — draw vertices $1,2,\\dots,n$ and connect existing pairs with edges! Each connected component of size $k$ MUST become a complete block of $k^2$ pairs (total pairs $= \\sum k_i^2$). Subtract initial pairs — 100% error-free!',
        'Star Trick: One-One vs Many-One in 5 seconds — take $f\'(x)$! If $f\'(x) \\ge 0$ or $f\'(x) \\le 0$ everywhere on the domain (with $f\'(x)=0$ only at isolated points), $f$ is strictly monotonic and guaranteed One-One.',
        'Star Trick: Functional equation with $f(x)$ and $f(1/x)$ or $f(1-x)$ — replace $x$ by $1/x$ (or $1-x$) to generate a second equation and eliminate the partner term like simultaneous linear equations!',
        'Star Trick: Range of rational quadratic $y = \\frac{ax^2+bx+c}{px^2+qx+r}$ — cross-multiply to get a quadratic in $x$, apply $D \\ge 0$ for real $x$, and ALWAYS check for a common factor $(x-\\alpha)$ that creates a missing hole in the range!'
      ],
      pyqFocus: [
        'NTA Favorite (2022–2026): Counting the minimum number of ordered pairs to add to a given relation $R$ on $\\{1,2,\\dots,n\\}$ to make it Reflexive/Symmetric/Transitive or an Equivalence Relation — use the connected-component block trick!',
        'NTA Pattern: Domain of functions combining $\\log$, $\\sqrt{\\cdot}$, $\\sin^{-1}$, and $[x]$ — solve each constraint separately and take the intersection carefully at integer endpoints.',
        'NTA Trap: For a strictly DECREASING function, $f(x) = f^{-1}(x)$ can have solutions OFF the line $y = x$ (symmetric pairs $(a,b)$ and $(b,a)$)! Only strictly INCREASING functions force all roots onto $y = x$.'
      ]
    },
    hi: {
      title: 'समुच्चय, संबंध और फलन (Sets, Relations & Functions)',
      tagline: 'हर शिफ्ट में 1–2 आसान से मध्यम पक्के सवाल — तुल्यता संबंध गिनना, प्रांत-परिसर और फलन समीकरण पर पूरी पकड़ बनाएं!',
      topics: [
        {
          heading: '1. समुच्चय (Sets), उपसमुच्चय और गणना नियम',
          points: [
            'यदि परिमित समुच्चय $A$ में $n$ अवयव हैं, तो घात समुच्चय (Power Set) $P(A)$ में $2^n$ उपसमुच्चय होते हैं ($2^n - 1$ उचित उपसमुच्चय और $2^n - 2$ अरिक्त उचित उपसमुच्चय)।',
            'सममित अंतर (Symmetric Difference): $A \\Delta B = (A - B) \\cup (B - A) = (A \\cup B) - (A \\cap B)$ — वे अवयव जो $A$ या $B$ में से ठीक एक में हों।',
            'डी मॉर्गन के नियम (De Morgan\'s Laws): $(A \\cup B)\' = A\' \\cap B\'$ तथा $(A \\cap B)\' = A\' \\cup B\'$; साथ ही $A - (B \\cup C) = (A - B) \\cap (A - C)$।',
            'समावेशन-अपवर्जन (Inclusion-Exclusion): 2 समुच्चयों के लिए $n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$। 3 समुच्चयों के लिए अकेले जोड़ें, जोड़े घटाएँ और तीनों का सर्वनिष्ठ $n(A \\cap B \\cap C)$ वापस जोड़ें।'
          ]
        },
        {
          heading: '2. संबंध (Relations) और तुल्यता वर्ग (Equivalence Classes)',
          points: [
            'समुच्चय $A$ ($|A|=m$) से $B$ ($|B|=n$) पर संबंध $A \\times B$ का कोई भी उपसमुच्चय है; कुल संबंध $= 2^{mn}$।',
            '$n$ अवयवों वाले समुच्चय $A$ पर: स्वतुल्य (Reflexive) यदि $(a,a) \\in R\\; \\forall a \\in A$; सममित (Symmetric) यदि $(a,b)\\in R \\implies (b,a)\\in R$; संक्रामक (Transitive) यदि $(a,b),(b,c)\\in R \\implies (a,c)\\in R$।',
            'प्रतिसममित (Antisymmetric): $(a,b)\\in R$ तथा $(b,a)\\in R \\implies a = b$ (ध्यान दें: प्रतिसममित, सममित का उल्टा नहीं है — तत्समक संबंध दोनों होता है!)।',
            'तुल्यता संबंध (Equivalence Relation) = स्वतुल्य + सममित + संक्रामक। यह समुच्चय $A$ को असंगत तुल्यता वर्गों $[a] = \\{x \\in A : (x,a) \\in R\\}$ में विभाजित करता है।'
          ]
        },
        {
          heading: '3. प्रांत (Domain), परिसर (Range) और मानक फलन',
          points: [
            'प्रांत जांच सूची: हर $\\neq 0$; सम मूल के अंदर $\\ge 0$; $\\log_a(x)$ के लिए $x > 0, a > 0, a \\neq 1$; $\\sin^{-1}u, \\cos^{-1}u$ के लिए $-1 \\le u \\le 1$।',
            'मापांक फलन $|x|$: $x=0$ पर तीखे कोने वाला V-आकार का ग्राफ (हर जगह संतत, पर $x=0$ पर अवकलनीय नहीं)। नियम: $|x| \\le a \\iff -a \\le x \\le a$ ($a \\ge 0$)।',
            'महत्तम पूर्णांक फलन (GIF) $[x]$: $x$ से छोटा या बराबर सबसे बड़ा पूर्णांक; $x - 1 < [x] \\le x$ तथा किसी पूर्णांक $n$ के लिए $[x + n] = [x] + n$।',
            'भिन्नात्मक भाग फलन $\\{x\\} = x - [x]$: हमेशा $[0, 1)$ में रहता है, आवर्तकाल $1$ है, और $\\{x\\} = 0 \\iff x \\in \\mathbb{Z}$।'
          ]
        },
        {
          heading: '4. फलनों का वर्गीकरण: एकैकी, आच्छादक, सम-विषम और आवर्ती',
          points: [
            'एकैकी (One-One/Injective): $f(x_1) = f(x_2) \\implies x_1 = x_2$। ग्राफ क्षैतिज रेखा परीक्षण पास करे; अवकलनीय फलन के लिए $f\'(x) \\ge 0$ या $\\le 0$ (निरंतर एकदिष्ट) हो तो पक्का एकैकी है।',
            'आच्छादक (Onto/Surjective): परिसर $=$ सहप्रांत। एकैकी आच्छादक (Bijective) = एकैकी + आच्छादक (केवल इसी का अद्वितीय प्रतिलोम मिलता है!)।',
            'सम फलन (Even): $f(-x) = f(x)$ ($y$-अक्ष के परितः सममित); विषम फलन (Odd): $f(-x) = -f(x)$ (मूलबिंदु के परितः सममित; यदि $0$ प्रांत में है तो $f(0)=0$)।',
            'आवर्ती फलन (Periodic): सबसे छोटा $T > 0$ जिसके लिए $f(x+T)=f(x)$। यदि $f(x)$ का आवर्त $T$ है तो $f(ax+b)$ का आवर्त $\\frac{T}{|a|}$ होगा। $f(x) \\pm g(x)$ का आवर्त सामान्यतः $\\text{LCM}(T_1, T_2)$ होता है (पर $|\\sin x|+|\\cos x|$ जैसे सममित संयोजन में छोटा आवर्त $\\pi/2$ जाँचें!)।'
          ]
        },
        {
          heading: '5. संयुक्त फलन, प्रतिलोम और कॉशी फलन समीकरण',
          points: [
            'संयुक्त फलन $f(g(x))$ तभी परिभाषित है जब $\\text{Range}(g) \\subseteq \\text{Domain}(f)$। नियम: $(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}$।',
            'प्रतिलोम $f^{-1}(x)$: $x$ और $y$ आपस में बदलकर $y$ निकालें। $f$ और $f^{-1}$ के ग्राफ $y = x$ रेखा में दर्पण प्रतिबिंब होते हैं; निरंतर वर्धमान फलन में $f(x)=f^{-1}(x)$ के सभी हल $y=x$ पर ही मिलते हैं।',
            'मानक फलन समीकरण (संतत $f$ के लिए): $f(x+y)=f(x)+f(y) \\implies kx$; $f(x+y)=f(x)f(y) \\implies a^x$; $f(xy)=f(x)+f(y) \\implies k\\ln x$; $f(xy)=f(x)f(y) \\implies x^n$।',
            'बहुपद फलन समीकरण: $f(x)\\cdot f(1/x) = f(x) + f(1/x) \\implies f(x) = 1 \\pm x^n$ (JEE Main का बेहद पसंदीदा परिणाम!)।'
          ]
        }
      ],
      formulas: [
        { name: 'समावेशन-अपवर्जन (3 समुच्चय)', expr: '$n(A\\cup B\\cup C) = \\sum n(A) - \\sum n(A\\cap B) + n(A\\cap B\\cap C)$' },
        { name: '$n$ अवयवों पर संबंधों की संख्या', expr: '$\\text{Total} = 2^{n^2}, \\quad \\text{Reflexive} = 2^{n^2-n}, \\quad \\text{Symmetric} = 2^{\\frac{n(n+1)}{2}}$' },
        { name: 'स्वतुल्य-सममित एवं प्रतिसममित', expr: '$\\text{Ref+Sym} = 2^{\\frac{n(n-1)}{2}}, \\quad \\text{Antisym} = 2^n \\cdot 3^{\\frac{n(n-1)}{2}}$' },
        { name: 'फलन एवं एकैकी फलन ($|A|=m, |B|=n$)', expr: '$\\text{Total} = n^m, \\quad \\text{One-One} = {^nP_m}\\; (n \\ge m), \\quad \\text{Bijective} = n!\\; (m=n)$' },
        { name: 'आच्छादक फलनों की संख्या (PIE)', expr: '$\\text{Onto}(m \\to n) = \\sum_{r=0}^{n} (-1)^r \\binom{n}{r}(n-r)^m \\quad (m \\ge n)$' },
        { name: 'GIF ऋणात्मक व हर्माइट सर्वसमिका', expr: '$[x] + [-x] = \\begin{cases} 0, & x \\in \\mathbb{Z} \\\\ -1, & x \\notin \\mathbb{Z} \\end{cases}, \\quad \\sum_{k=0}^{n-1}\\left[x+\\frac{k}{n}\\right] = [nx]$' },
        { name: 'मानक आवर्तकाल (Periods)', expr: '$\\sin^n x, \\cos^n x: \\begin{cases} 2\\pi & (n\\text{ odd}) \\\\ \\pi & (n\\text{ even}) \\end{cases}, \\quad |\\sin x|, \\tan x: \\pi, \\quad \\{x\\}: 1$' },
        { name: 'बहुपद फलन सर्वसमिका', expr: '$f(x)f\\!\\left(\\frac{1}{x}\\right) = f(x) + f\\!\\left(\\frac{1}{x}\\right) \\implies f(x) = 1 \\pm x^n$' },
        { name: 'सममित अंतर व डी मॉर्गन नियम', expr: '$A\\Delta B = (A\\cup B)-(A\\cap B), \\quad (A\\cup B)\' = A\'\\cap B\'$' }
      ],
      tricks: [
        'स्टार ट्रिक: तुल्यता संबंध (Equivalence Relation) बनाने हेतु न्यूनतम क्रमित युग्म — बिंदु $1,2,\\dots,n$ बनाकर दिए गए युग्मों को रेखाओं से जोड़ें! $k$ बिंदुओं का प्रत्येक जुड़ा समूह $k^2$ युग्म बनाएगा (कुल $= \\sum k_i^2$)। प्रारंभिक युग्म घटाएँ — बिना किसी गलती के सटीक उत्तर!',
        'स्टार ट्रिक: 5 सेकंड में एकैकी बनाम बहुएकी — $f\'(x)$ निकालें! यदि पूरे प्रांत में $f\'(x) \\ge 0$ या $f\'(x) \\le 0$ रहे (केवल अलग-अलग बिंदुओं पर $0$ हो), तो फलन पक्का एकैकी है।',
        'स्टार ट्रिक: $f(x)$ और $f(1/x)$ (या $f(1-x)$) वाले फलन समीकरण — $x$ को $1/x$ (या $1-x$) से बदलें और दोनों समीकरणों को रैखिक समीकरण की तरह हल करके सीधा $f(x)$ निकाल लें!',
        'स्टार ट्रिक: $y = \\frac{ax^2+bx+c}{px^2+qx+r}$ का परिसर — तिर्यक गुणा करके $x$ में द्विघात बनाएं और वास्तविक $x$ हेतु $D \\ge 0$ लगाएं; पर अंश-हर में उभयनिष्ठ गुणनखंड $(x-\\alpha)$ से आने वाला छूटा मान जरूर जाँचें!'
      ],
      pyqFocus: [
        'NTA पसंदीदा (2022–2026): दिए गए संबंध $R$ में न्यूनतम कितने युग्म जोड़ें कि वह स्वतुल्य/सममित/संक्रामक या तुल्यता संबंध बन जाए — जुड़ा-समूह (block) ट्रिक सीधे लगाएं!',
        'NTA पैटर्न: $\\log$, $\\sqrt{\\cdot}$, $\\sin^{-1}$ और $[x]$ को मिलाकर प्रांत (Domain) पूछना — हर शर्त अलग हल करें और पूर्णांक सीमाओं पर सावधानी से सर्वनिष्ठ (intersection) लें।',
        'NTA जाल (Trap): निरंतर ह्रासमान (strictly decreasing) फलन में $f(x) = f^{-1}(x)$ के हल $y = x$ रेखा के बाहर भी सममित युग्म $(a,b), (b,a)$ के रूप में मिल सकते हैं!'
      ]
    }
  },

  // =========================================================================
  // 2. QUADRATIC EQUATIONS
  // =========================================================================
  {
    chapterId: 'math-quadratic',
    subject: 'maths',
    weight: 2,
    readTime: '6 min',
    teacherStyle: 'Manzil 2027 · Maths (Sachin Sir / Tarun Sir / Ashish Sir style)',
    youtubeQuery: 'Manzil 2027 Quadratic Equations JEE Wallah',
    diagrams: [],
    en: {
      title: 'Quadratic Equations',
      tagline: 'Core backbone of all JEE Algebra — master Newton\'s Sums, Location of Roots, and Common Roots for quick 4 marks!',
      topics: [
        {
          heading: '1. Roots, Discriminant & Nature of Roots',
          points: [
            'For $ax^2 + bx + c = 0$ ($a \\neq 0$), roots are $x = \\frac{-b \\pm \\sqrt{D}}{2a}$ where $D = b^2 - 4ac$.',
            'If $a, b, c \\in \\mathbb{R}$: $D > 0 \\implies$ real & distinct; $D = 0 \\implies$ real & equal; $D < 0 \\implies$ non-real complex conjugates $p \\pm iq$.',
            'If $a, b, c \\in \\mathbb{Q}$: $D$ is a perfect square $\\implies$ rational roots; otherwise irrational roots ALWAYS occur in conjugate pairs $p \\pm \\sqrt{q}$.',
            'Identity Condition: If $ax^2 + bx + c = 0$ has MORE than 2 distinct roots, it is an identity $\\implies a = b = c = 0$!'
          ]
        },
        {
          heading: '2. Vieta\'s Formulas, Symmetric Expressions & Newton\'s Sums',
          points: [
            'Sum of roots $\\alpha + \\beta = -\\frac{b}{a}$, Product $\\alpha\\beta = \\frac{c}{a}$, and Difference $|\\alpha - \\beta| = \\frac{\\sqrt{D}}{|a|}$.',
            'Newton\'s Sums: Let $S_n = \\alpha^n + \\beta^n$ (or $\\alpha^n - \\beta^n$). Since $\\alpha, \\beta$ satisfy $ax^2 + bx + c = 0$, we ALWAYS get $a S_n + b S_{n-1} + c S_{n-2} = 0$!',
            'Cubic $ax^3 + bx^2 + cx + d = 0$ with roots $\\alpha, \\beta, \\gamma$: $\\sum\\alpha = -\\frac{b}{a}$, $\\sum\\alpha\\beta = \\frac{c}{a}$, $\\alpha\\beta\\gamma = -\\frac{d}{a}$.',
            'Transformation of Roots: To build the equation whose roots are $y = g(\\alpha)$, isolate $x = g^{-1}(y)$ and substitute into $f(x) = 0$ (e.g., for roots $1/\\alpha, 1/\\beta$, replace $x \\to 1/x$ giving $cx^2+bx+a=0$).'
          ]
        },
        {
          heading: '3. Common Roots of Two Quadratics',
          points: [
            'Given $a_1x^2+b_1x+c_1=0$ and $a_2x^2+b_2x+c_2=0$: Both roots are common iff $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$.',
            'Exactly one common root $\\alpha$: eliminate $\\alpha^2$ by cross-multiplication $\\frac{\\alpha^2}{b_1c_2-b_2c_1} = \\frac{\\alpha}{c_1a_2-c_2a_1} = \\frac{1}{a_1b_2-a_2b_1}$.',
            'Condition for a common root: $(c_1a_2 - c_2a_1)^2 = (a_1b_2 - a_2b_1)(b_1c_2 - b_2c_1)$.',
            'Special Case: If one quadratic has non-real (or irrational, with rational coefficients) roots and shares a root with another real (or rational) quadratic, BOTH roots MUST be common!'
          ]
        },
        {
          heading: '4. Parabola Graph & Sign of Quadratic Expression',
          points: [
            'Graph of $y = ax^2 + bx + c$ is a parabola opening upward ($a > 0$) or downward ($a < 0$) with Vertex $V\\!\\left(-\\frac{b}{2a}, -\\frac{D}{4a}\\right)$.',
            'Range on $\\mathbb{R}$: $\\left[-\\frac{D}{4a}, \\infty\\right)$ if $a > 0$, and $\\left(-\\infty, -\\frac{D}{4a}\\right]$ if $a < 0$. On $[p, q]$, check $f(p), f(q)$ and vertex (ONLY if $-\\frac{b}{2a} \\in [p, q]$).',
            'Always Positive ($ax^2+bx+c > 0\\; \\forall x \\in \\mathbb{R}$): iff $a > 0$ AND $D < 0$.',
            'Always Negative ($ax^2+bx+c < 0\\; \\forall x \\in \\mathbb{R}$): iff $a < 0$ AND $D < 0$.'
          ]
        },
        {
          heading: '5. Location of Roots (Master Condition Checklist)',
          points: [
            'Both roots $> k$: (i) $D \\ge 0$, (ii) $-\\frac{b}{2a} > k$, (iii) $a\\cdot f(k) > 0$. (For both $< k$, flip $-\\frac{b}{2a} < k$.)',
            'Number $k$ lies strictly between the roots ($\\alpha < k < \\beta$): ONLY ONE condition $a\\cdot f(k) < 0$! (No need to check $D > 0$ separately.)',
            'Both roots strictly inside $(k_1, k_2)$: (i) $D \\ge 0$, (ii) $k_1 < -\\frac{b}{2a} < k_2$, (iii) $a\\cdot f(k_1) > 0$ AND $a\\cdot f(k_2) > 0$.',
            'Exactly one root inside $(k_1, k_2)$: $f(k_1)\\cdot f(k_2) < 0$ PLUS check boundary cases $f(k_1) = 0$ or $f(k_2) = 0$ manually so the other root stays inside $(k_1, k_2)$!'
          ]
        }
      ],
      formulas: [
        { name: 'Quadratic Formula & Discriminant', expr: '$x = \\frac{-b \\pm \\sqrt{D}}{2a}, \\quad D = b^2 - 4ac$' },
        { name: 'Vieta\'s Sum, Product & Difference', expr: '$\\alpha+\\beta = -\\frac{b}{a}, \\quad \\alpha\\beta = \\frac{c}{a}, \\quad |\\alpha-\\beta| = \\frac{\\sqrt{D}}{|a|}$' },
        { name: 'Newton\'s Recurrence ($S_n = \\alpha^n \\pm \\beta^n$)', expr: '$aS_n + bS_{n-1} + cS_{n-2} = 0$' },
        { name: 'Common Root Condition', expr: '$(c_1a_2 - c_2a_1)^2 = (a_1b_2 - a_2b_1)(b_1c_2 - b_2c_1)$' },
        { name: 'Both Roots Common', expr: '$\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$' },
        { name: 'Vertex & Extreme Value', expr: '$V = \\left(-\\frac{b}{2a},\\; -\\frac{D}{4a}\\right)$' },
        { name: 'Always Positive / Always Negative', expr: '$f(x) > 0\\;\\forall x \\iff a>0, D<0; \\quad f(x) < 0\\;\\forall x \\iff a<0, D<0$' },
        { name: 'Both Roots $> k$', expr: '$D \\ge 0, \\quad -\\frac{b}{2a} > k, \\quad a\\cdot f(k) > 0$' },
        { name: '$k$ Between Roots / $k_1, k_2$ Inside Roots', expr: '$\\alpha < k < \\beta \\iff a\\cdot f(k) < 0; \\quad \\alpha < k_1 < k_2 < \\beta \\iff a\\cdot f(k_1) < 0,\\; a\\cdot f(k_2) < 0$' }
      ],
      tricks: [
        'Star Trick: Newton\'s Formula $aS_n + bS_{n-1} + cS_{n-2} = 0$ kills intimidating JEE ratios like $\\frac{S_{10} - 2S_8}{2S_9}$ in 10 seconds — never compute $\\alpha$ and $\\beta$ individually!',
        'Star Trick: Quick root spotting — if $a + b + c = 0$, then $x = 1$ is ALWAYS a root (other root $= c/a$); if $a - b + c = 0$, then $x = -1$ is ALWAYS a root (other root $= -c/a$)!',
        'Star Trick: For "$k$ lies between roots", ONLY solve $a\\cdot f(k) < 0$! Because if a parabola with $a>0$ dips below the $x$-axis at $k$, it is forced to cut the $x$-axis on both sides of $k$ ($D > 0$ is automatic!).',
        'Star Trick: Equations with $|x|$ like $x^2 - 5|x| + 6 = 0$ — rewrite $x^2 = |x|^2$, set $t = |x| \\ge 0$, solve for $t$: each positive root $t > 0$ gives TWO real roots $x = \\pm t$, $t = 0$ gives ONE root, and $t < 0$ gives ZERO roots!'
      ],
      pyqFocus: [
        'NTA Favorite: Newton\'s Sums problems ($S_n = \\alpha^n \\pm \\beta^n$ or $P_n = \\alpha^n - \\beta^n$) — appears almost every session with a tiny twist like $aS_{10} + cS_8 = -bS_9$.',
        'NTA Pattern: Number of real roots of modulus/exponential quadratics (e.g., $e^{2x} - 5e^x + 6 = 0$ or $|x-2|^2 + |x-2| - 2 = 0$) — always check positivity of $t = e^x > 0$ or $t = |x-2| \\ge 0$!',
        'NTA Trap: Whenever the leading coefficient depends on a parameter (like $(m-1)x^2 + \\dots = 0$), ALWAYS test the degenerate linear case $m = 1$ separately before applying $D < 0$ or $D \\ge 0$!'
      ]
    },
    hi: {
      title: 'द्विघात समीकरण (Quadratic Equations)',
      tagline: 'पूरे JEE बीजगणित की रीढ़ — न्यूटन सूत्र, मूलों की स्थिति (Location of Roots) और उभयनिष्ठ मूल पर महारत पाएं!',
      topics: [
        {
          heading: '1. मूल, विविक्तकर (Discriminant) और मूलों की प्रकृति',
          points: [
            '$ax^2 + bx + c = 0$ ($a \\neq 0$) के मूल $x = \\frac{-b \\pm \\sqrt{D}}{2a}$ हैं, जहाँ $D = b^2 - 4ac$।',
            'यदि $a, b, c \\in \\mathbb{R}$: $D > 0 \\implies$ वास्तविक व भिन्न; $D = 0 \\implies$ वास्तविक व समान; $D < 0 \\implies$ अवास्तविक संयुग्मी युग्म $p \\pm iq$।',
            'यदि $a, b, c \\in \\mathbb{Q}$: $D$ पूर्ण वर्ग हो तो परिमेय मूल; अन्यथा अपरिमेय मूल हमेशा संयुग्मी युग्म $p \\pm \\sqrt{q}$ में ही आते हैं।',
            'सर्वसमिका (Identity) शर्त: यदि $ax^2 + bx + c = 0$ के 2 से अधिक भिन्न मूल हैं, तो यह सर्वसमिका है $\\implies a = b = c = 0$!'
          ]
        },
        {
          heading: '2. विएटा सूत्र, सममित व्यंजक और न्यूटन योग (Newton\'s Sums)',
          points: [
            'मूलों का योग $\\alpha + \\beta = -\\frac{b}{a}$, गुणनफल $\\alpha\\beta = \\frac{c}{a}$, तथा अंतर $|\\alpha - \\beta| = \\frac{\\sqrt{D}}{|a|}$।',
            'न्यूटन सूत्र: यदि $S_n = \\alpha^n + \\beta^n$ (या $\\alpha^n - \\beta^n$), तो $\\alpha, \\beta$ समीकरण को संतुष्ट करते हैं अतः हमेशा $a S_n + b S_{n-1} + c S_{n-2} = 0$ होता है!',
            'त्रिघात $ax^3 + bx^2 + cx + d = 0$ के मूलों $\\alpha, \\beta, \\gamma$ के लिए: $\\sum\\alpha = -\\frac{b}{a}$, $\\sum\\alpha\\beta = \\frac{c}{a}$, $\\alpha\\beta\\gamma = -\\frac{d}{a}$।',
            'मूलों का रूपांतरण: $y = g(\\alpha)$ मूल वाला समीकरण पाने हेतु $x = g^{-1}(y)$ निकालकर $f(x)=0$ में रखें (जैसे $1/\\alpha, 1/\\beta$ के लिए $x \\to 1/x$ रखने पर $cx^2+bx+a=0$)।'
          ]
        },
        {
          heading: '3. दो द्विघात समीकरणों के उभयनिष्ठ मूल (Common Roots)',
          points: [
            '$a_1x^2+b_1x+c_1=0$ तथा $a_2x^2+b_2x+c_2=0$ के दोनों मूल उभयनिष्ठ होने की शर्त: $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$।',
            'ठीक एक उभयनिष्ठ मूल $\\alpha$ के लिए वज्र-गुणन (cross-multiplication): $\\frac{\\alpha^2}{b_1c_2-b_2c_1} = \\frac{\\alpha}{c_1a_2-c_2a_1} = \\frac{1}{a_1b_2-a_2b_1}$।',
            'एक उभयनिष्ठ मूल की शर्त: $(c_1a_2 - c_2a_1)^2 = (a_1b_2 - a_2b_1)(b_1c_2 - b_2c_1)$।',
            'विशेष केस: यदि एक समीकरण के मूल अवास्तविक (या परिमेय गुणांकों के साथ अपरिमेय) हैं और दूसरे वास्तविक समीकरण से एक मूल साझा है, तो दोनों मूल उभयनिष्ठ होंगे!'
          ]
        },
        {
          heading: '4. परवलय ग्राफ और द्विघात व्यंजक का चिह्न',
          points: [
            '$y = ax^2 + bx + c$ का ग्राफ परवलय (Parabola) है जो $a > 0$ पर ऊपर और $a < 0$ पर नीचे खुलता है; शीर्ष $V\\!\\left(-\\frac{b}{2a}, -\\frac{D}{4a}\\right)$।',
            '$\\mathbb{R}$ पर परिसर: $a > 0$ पर $\\left[-\\frac{D}{4a}, \\infty\\right)$ और $a < 0$ पर $\\left(-\\infty, -\\frac{D}{4a}\\right]$। अंतराल $[p,q]$ में $f(p), f(q)$ तथा शीर्ष (केवल यदि $-\\frac{b}{2a} \\in [p,q]$) जाँचें।',
            'सदैव धनात्मक ($ax^2+bx+c > 0\\; \\forall x \\in \\mathbb{R}$): तभी जब $a > 0$ तथा $D < 0$।',
            'सदैव ऋणात्मक ($ax^2+bx+c < 0\\; \\forall x \\in \\mathbb{R}$): तभी जब $a < 0$ तथा $D < 0$।'
          ]
        },
        {
          heading: '5. मूलों की स्थिति (Location of Roots — मास्टर चेकलिस्ट)',
          points: [
            'दोनों मूल $> k$: (i) $D \\ge 0$, (ii) $-\\frac{b}{2a} > k$, (iii) $a\\cdot f(k) > 0$। (दोनों $< k$ के लिए $-\\frac{b}{2a} < k$ करें।)',
            'संख्या $k$ दोनों मूलों के बीच ($\\alpha < k < \\beta$): केवल एक शर्त $a\\cdot f(k) < 0$ पर्याप्त है! ($D > 0$ अलग से जांचने की जरूरत नहीं।)',
            'दोनों मूल $(k_1, k_2)$ के अंदर: (i) $D \\ge 0$, (ii) $k_1 < -\\frac{b}{2a} < k_2$, (iii) $a\\cdot f(k_1) > 0$ तथा $a\\cdot f(k_2) > 0$।',
            'ठीक एक मूल $(k_1, k_2)$ के अंदर: $f(k_1)\\cdot f(k_2) < 0$ लगाएं और सीमा स्थितियां $f(k_1) = 0$ या $f(k_2) = 0$ अलग से जांचें!'
          ]
        }
      ],
      formulas: [
        { name: 'द्विघात सूत्र व विविक्तकर', expr: '$x = \\frac{-b \\pm \\sqrt{D}}{2a}, \\quad D = b^2 - 4ac$' },
        { name: 'विएटा का योग, गुणनफल व अंतर', expr: '$\\alpha+\\beta = -\\frac{b}{a}, \\quad \\alpha\\beta = \\frac{c}{a}, \\quad |\\alpha-\\beta| = \\frac{\\sqrt{D}}{|a|}$' },
        { name: 'न्यूटन पुनरावृत्ति सूत्र ($S_n = \\alpha^n \\pm \\beta^n$)', expr: '$aS_n + bS_{n-1} + cS_{n-2} = 0$' },
        { name: 'उभयनिष्ठ मूल की शर्त', expr: '$(c_1a_2 - c_2a_1)^2 = (a_1b_2 - a_2b_1)(b_1c_2 - b_2c_1)$' },
        { name: 'दोनों मूल उभयनिष्ठ', expr: '$\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$' },
        { name: 'शीर्ष (Vertex) व चरम मान', expr: '$V = \\left(-\\frac{b}{2a},\\; -\\frac{D}{4a}\\right)$' },
        { name: 'सदैव धनात्मक / सदैव ऋणात्मक', expr: '$f(x) > 0\\;\\forall x \\iff a>0, D<0; \\quad f(x) < 0\\;\\forall x \\iff a<0, D<0$' },
        { name: 'दोनों मूल $> k$ की शर्तें', expr: '$D \\ge 0, \\quad -\\frac{b}{2a} > k, \\quad a\\cdot f(k) > 0$' },
        { name: 'मूलों के बीच $k$ या $(k_1, k_2)$', expr: '$\\alpha < k < \\beta \\iff a\\cdot f(k) < 0; \\quad \\alpha < k_1 < k_2 < \\beta \\iff a\\cdot f(k_1) < 0,\\; a\\cdot f(k_2) < 0$' }
      ],
      tricks: [
        'स्टार ट्रिक: न्यूटन सूत्र $aS_n + bS_{n-1} + cS_{n-2} = 0$ से $\\frac{S_{10} - 2S_8}{2S_9}$ जैसे डरावने JEE अनुपात 10 सेकंड में हल हो जाते हैं — $\\alpha, \\beta$ अलग से कभी न निकालें!',
        'स्टार ट्रिक: तुरंत मूल पहचानें — यदि $a + b + c = 0$ तो $x = 1$ हमेशा एक मूल होगा (दूसरा $= c/a$); यदि $a - b + c = 0$ तो $x = -1$ हमेशा एक मूल होगा (दूसरा $= -c/a$)!',
        'स्टार ट्रिक: "$k$ मूलों के बीच है" के लिए सिर्फ $a\\cdot f(k) < 0$ हल करें — यह अपने आप $D > 0$ सुनिश्चित कर देता है और समय बचाता है!',
        'स्टार ट्रिक: $x^2 - 5|x| + 6 = 0$ जैसे मापांक समीकरण में $t = |x| \\ge 0$ मानें: हर $t > 0$ से दो वास्तविक मूल $x = \\pm t$, $t = 0$ से एक मूल, और $t < 0$ से शून्य मूल मिलते हैं!'
      ],
      pyqFocus: [
        'NTA पसंदीदा: न्यूटन योग ($S_n = \\alpha^n \\pm \\beta^n$) के सवाल लगभग हर सेशन में आते हैं — सीधा $aS_n + bS_{n-1} + cS_{n-2} = 0$ लगाएं।',
        'NTA पैटर्न: $|x|$ या $e^x$ वाले समीकरणों में वास्तविक मूलों की संख्या — $t = e^x > 0$ या $t = |x-2| \\ge 0$ की धनात्मक शर्त कभी न भूलें!',
        'NTA जाल (Trap): जब $x^2$ के गुणांक में पैरामीटर हो (जैसे $(m-1)x^2 + \\dots = 0$), तो $D$ लगाने से पहले रेखीय स्थिति $m = 1$ की अलग जांच जरूर करें!'
      ]
    }
  },

  // =========================================================================
  // 3. COMPLEX NUMBERS
  // =========================================================================
  {
    chapterId: 'math-complex',
    subject: 'maths',
    weight: 2,
    readTime: '7 min',
    teacherStyle: 'Manzil 2027 · Maths (Sachin Sir / Tarun Sir / Ashish Sir style)',
    youtubeQuery: 'Manzil 2027 Complex Numbers JEE Wallah',
    diagrams: ['math-argand-plane'],
    en: {
      title: 'Complex Numbers',
      tagline: 'Think geometrically on the Argand plane! Master modulus-argument loci, cube roots of unity, and Coni\'s rotation theorem.',
      topics: [
        {
          heading: '1. Algebra of $i$, Conjugate & Modulus Properties',
          points: [
            'Powers of $i$: $i^1=i, i^2=-1, i^3=-i, i^4=1$. Sum of ANY 4 consecutive powers of $i$ is $0$: $i^n + i^{n+1} + i^{n+2} + i^{n+3} = 0$.',
            'For $z = x + iy$: conjugate $\\bar{z} = x - iy$, modulus $|z| = \\sqrt{x^2+y^2}$, and the Golden Identity $z\\bar{z} = |z|^2$.',
            'Purely Real $\\iff z = \\bar{z}$ ($\\text{Im}(z)=0$); Purely Imaginary $\\iff z + \\bar{z} = 0$ ($\\text{Re}(z)=0$, $z \\neq 0$).',
            'Triangle Inequality: $\\big||z_1| - |z_2|\\big| \\le |z_1 \\pm z_2| \\le |z_1| + |z_2|$. Parallelogram Law: $|z_1+z_2|^2 + |z_1-z_2|^2 = 2(|z_1|^2 + |z_2|^2)$.'
          ]
        },
        {
          heading: '2. Polar Form, Euler Form & Principal Argument',
          points: [
            'Polar & Euler form: $z = r(\\cos\\theta + i\\sin\\theta) = re^{i\\theta}$ where $r = |z|$ and $\\theta = \\arg(z)$.',
            'Principal Argument $\\text{Arg}(z) \\in (-\\pi, \\pi]$. Let $\\alpha = \\tan^{-1}\\!\\left|\\frac{y}{x}\\right|$: Q1 $\\to \\alpha$, Q2 $\\to \\pi - \\alpha$, Q3 $\\to -(\\pi - \\alpha)$, Q4 $\\to -\\alpha$.',
            'Argument Rules: $\\arg(z_1 z_2) = \\arg(z_1) + \\arg(z_2) + 2k\\pi$, $\\arg(z_1/z_2) = \\arg(z_1) - \\arg(z_2) + 2k\\pi$, $\\arg(\\bar{z}) = -\\arg(z)$ (adjust $2k\\pi$ to land in $(-\\pi, \\pi]$!).',
            'Square root of $z = a + ib$: $\\sqrt{z} = \\pm\\left(\\sqrt{\\frac{|z|+a}{2}} + i\\,\\text{sgn}(b)\\sqrt{\\frac{|z|-a}{2}}\\right)$.'
          ]
        },
        {
          heading: '3. De Moivre\'s Theorem & Roots of Unity',
          points: [
            'De Moivre\'s Theorem: $(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$ for any $n \\in \\mathbb{Z}$.',
            'Cube Roots of Unity ($z^3 = 1$): $1, \\omega, \\omega^2$ where $\\omega = e^{i2\\pi/3} = \\frac{-1+i\\sqrt{3}}{2}$. Key facts: $1 + \\omega + \\omega^2 = 0$, $\\omega^3 = 1$, $\\bar{\\omega} = \\omega^2$.',
            'Handy Power Sum: $1 + \\omega^n + \\omega^{2n} = 3$ if $3 \\mid n$, and $0$ if $3 \\nmid n$. Also $a^3 + b^3 = (a+b)(a+b\\omega)(a+b\\omega^2)$.',
            '$n$-th Roots of Unity ($z^n = 1$): $1, \\alpha, \\alpha^2, \\dots, \\alpha^{n-1}$ with $\\alpha = e^{i2\\pi/n}$ form vertices of a regular $n$-gon on $|z|=1$; sum $= 0$, product $= (-1)^{n-1}$.'
          ]
        },
        {
          heading: '4. Rotation Theorem (Coni\'s Formula)',
          points: [
            'Rotating vector $\\overrightarrow{AB} = z_2 - z_1$ counterclockwise by angle $\\alpha$ onto $\\overrightarrow{AC} = z_3 - z_1$ gives $\\frac{z_3 - z_1}{z_2 - z_1} = \\frac{|z_3 - z_1|}{|z_2 - z_1|} e^{i\\alpha}$.',
            'Perpendicular vectors: $\\frac{z_3 - z_1}{z_2 - z_1}$ is purely imaginary ($\\alpha = \\pm \\pi/2$). Collinear points: purely real ($\\alpha = 0, \\pi$).',
            'Equilateral Triangle $z_1, z_2, z_3$: $z_1^2 + z_2^2 + z_3^2 = z_1z_2 + z_2z_3 + z_3z_1$, or equivalently $\\frac{1}{z_1-z_2} + \\frac{1}{z_2-z_3} + \\frac{1}{z_3-z_1} = 0$.',
            'If $z_0$ is the circumcentre of equilateral $\\triangle z_1 z_2 z_3$, then $3z_0^2 = z_1^2 + z_2^2 + z_3^2$ (and $z_0 = \\frac{z_1+z_2+z_3}{3}$).'
          ]
        },
        {
          heading: '5. Geometry & Standard Loci on the Argand Plane',
          points: [
            'Circle: $|z - z_0| = r$ (centre $z_0$, radius $r$). General form: $z\\bar{z} + \\bar{a}z + a\\bar{z} + b = 0$ ($b \\in \\mathbb{R}$) has centre $-a$ and radius $\\sqrt{|a|^2 - b}$.',
            'Perpendicular Bisector of $z_1, z_2$: $|z - z_1| = |z - z_2|$. Apollonius Circle: $\\frac{|z - z_1|}{|z - z_2|} = k$ ($k > 0, k \\neq 1$).',
            'Ellipse: $|z - z_1| + |z - z_2| = 2a$ ($2a > |z_1 - z_2|$; if equal, line segment!). Hyperbola: $\\big||z - z_1| - |z - z_2|\\big| = 2a$ ($2a < |z_1 - z_2|$).',
            'Ray: $\\arg(z - z_0) = \\alpha$ (excludes $z_0$). Circular Arc: $\\arg\\!\\left(\\frac{z - z_1}{z - z_2}\\right) = \\alpha$ (semicircle if $\\alpha = \\pm\\pi/2$, circle with diameter $z_1 z_2$ if $\\text{Re}\\!\\left(\\frac{z-z_1}{z-z_2}\\right)=0$).'
          ]
        }
      ],
      formulas: [
        { name: 'Golden Identity & Parallelogram Law', expr: '$z\\bar{z} = |z|^2, \\quad |z_1+z_2|^2 + |z_1-z_2|^2 = 2(|z_1|^2 + |z_2|^2)$' },
        { name: 'Triangle Inequality', expr: '$\\big||z_1| - |z_2|\\big| \\le |z_1 \\pm z_2| \\le |z_1| + |z_2|$' },
        { name: 'Euler Form & De Moivre', expr: '$z = re^{i\\theta} = r(\\cos\\theta + i\\sin\\theta), \\quad (e^{i\\theta})^n = e^{in\\theta}$' },
        { name: 'Cube Roots of Unity', expr: '$\\omega = \\frac{-1+i\\sqrt{3}}{2}, \\quad 1 + \\omega + \\omega^2 = 0, \\quad \\omega^3 = 1$' },
        { name: 'Square Root of $a + ib$', expr: '$\\sqrt{a+ib} = \\pm\\left(\\sqrt{\\frac{|z|+a}{2}} + i\\,\\text{sgn}(b)\\sqrt{\\frac{|z|-a}{2}}\\right)$' },
        { name: 'Rotation Theorem (Coni\'s Formula)', expr: '$\\frac{z_3 - z_1}{z_2 - z_1} = \\frac{|z_3 - z_1|}{|z_2 - z_1|} e^{i\\alpha}$' },
        { name: 'Equilateral Triangle Condition', expr: '$z_1^2 + z_2^2 + z_3^2 = z_1z_2 + z_2z_3 + z_3z_1$' },
        { name: 'General Circle in Complex Form', expr: '$z\\bar{z} + \\bar{a}z + a\\bar{z} + b = 0 \\implies \\text{Centre} = -a,\\; R = \\sqrt{|a|^2 - b}$' },
        { name: 'General Line in Complex Form', expr: '$\\bar{a}z + a\\bar{z} + b = 0 \\quad (b \\in \\mathbb{R},\\; a \\neq 0)$' },
        { name: 'Max/Min of $|z|$ from $|z + 1/z| = a$', expr: '$|z|_{\\max} = \\frac{a + \\sqrt{a^2+4}}{2}, \\quad |z|_{\\min} = \\frac{\\sqrt{a^2+4} - a}{2}$' }
      ],
      tricks: [
        'Star Trick: Max/Min of $|z - z_1|$ given $|z - z_0| \\le r$ — NEVER do calculus! Just measure distance $d = |z_1 - z_0|$ from point $z_1$ to circle centre $z_0$: Max $= d + r$, Min $= \\max(0, d - r)$ (for boundary $|z-z_0|=r$, Min $= |d - r|$)!',
        'Star Trick: Instant simplifications to memorize — $\\frac{1+i}{1-i} = i$, $\\frac{1-i}{1+i} = -i$, $(1+i)^2 = 2i$, $(1-i)^2 = -2i$, $\\frac{1+i\\sqrt{3}}{2} = -\\omega^2$, $\\frac{1-i\\sqrt{3}}{2} = -\\omega$! High-power JEE questions collapse in 2 lines!',
        'Star Trick: For equations mixing $z$ and $\\bar{z}$ (like $z^3 + \\bar{z} = 0$ or $z^2 + 2\\bar{z} = 0$), take modulus FIRST ($|z|^3 = |z| \\implies |z| = 0$ or $1$) and then substitute $z = e^{i\\theta}$ — way faster than $x + iy$!',
        'Star Trick: If $|z_1| = |z_2| = |z_3| = 1$, then $\\bar{z}_k = \\frac{1}{z_k}$! Use this to instantly prove $|z_1 + z_2 + z_3| = \\left|\\frac{1}{z_1} + \\frac{1}{z_2} + \\frac{1}{z_3}\\right|$.'
      ],
      pyqFocus: [
        'NTA Favorite: Finding max/min value of $|z - z_1|$ or $|z|^2$ when $z$ satisfies two geometric conditions (e.g., inside a circle AND in a half-plane $\\text{Re}(z) \\ge k$ or perpendicular bisector) — always draw a quick Argand sketch!',
        'NTA Pattern: Counting the number of complex solutions of $z^n + \\bar{z}^m = 0$ or $|z|^2 + \\dots = 0$ — use $z = re^{i\\theta}$ and NEVER forget $z = 0$ ($r = 0$)!',
        'NTA Trap: Principal argument $\\text{Arg}(z_1 z_2)$ is NOT blindly $\\text{Arg}(z_1) + \\text{Arg}(z_2)$ — check if the sum exceeds $\\pi$ or falls below $-\\pi$, and shift by $\\pm 2\\pi$!'
      ]
    },
    hi: {
      title: 'सम्मिश्र संख्याएँ (Complex Numbers)',
      tagline: 'आर्गंड तल पर ज्यामिति से सोचें! मापांक-कोणांक बिंदुपथ, इकाई के घनमूल और कोनी घूर्णन प्रमेय पर पूरी पकड़ बनाएं।',
      topics: [
        {
          heading: '1. $i$ का बीजगणित, संयुग्मी (Conjugate) और मापांक (Modulus)',
          points: [
            '$i$ की घातें: $i^1=i, i^2=-1, i^3=-i, i^4=1$। $i$ की किन्हीं भी 4 क्रमागत घातों का योग शून्य होता है: $i^n + i^{n+1} + i^{n+2} + i^{n+3} = 0$।',
            '$z = x + iy$ के लिए: संयुग्मी $\\bar{z} = x - iy$, मापांक $|z| = \\sqrt{x^2+y^2}$, तथा स्वर्णिम सर्वसमिका $z\\bar{z} = |z|^2$।',
            'शुद्ध वास्तविक $\\iff z = \\bar{z}$ ($\\text{Im}(z)=0$); शुद्ध काल्पनिक $\\iff z + \\bar{z} = 0$ ($\\text{Re}(z)=0$, $z \\neq 0$)।',
            'त्रिभुज असमिका: $\\big||z_1| - |z_2|\\big| \\le |z_1 \\pm z_2| \\le |z_1| + |z_2|$। समांतर चतुर्भुज नियम: $|z_1+z_2|^2 + |z_1-z_2|^2 = 2(|z_1|^2 + |z_2|^2)$।'
          ]
        },
        {
          heading: '2. ध्रुवीय रूप, ऑयलर रूप और मुख्य कोणांक (Principal Argument)',
          points: [
            'ध्रुवीय व ऑयलर रूप: $z = r(\\cos\\theta + i\\sin\\theta) = re^{i\\theta}$ जहाँ $r = |z|$ और $\\theta = \\arg(z)$।',
            'मुख्य कोणांक $\\text{Arg}(z) \\in (-\\pi, \\pi]$। यदि $\\alpha = \\tan^{-1}\\!\\left|\\frac{y}{x}\\right|$: प्रथम चतुर्थांश $\\to \\alpha$, द्वितीय $\\to \\pi-\\alpha$, तृतीय $\\to -(\\pi-\\alpha)$, चतुर्थ $\\to -\\alpha$।',
            'कोणांक नियम: $\\arg(z_1 z_2) = \\arg(z_1) + \\arg(z_2) + 2k\\pi$, $\\arg(z_1/z_2) = \\arg(z_1) - \\arg(z_2) + 2k\\pi$, $\\arg(\\bar{z}) = -\\arg(z)$ (उत्तर $(-\\pi, \\pi]$ में लाने हेतु $2k\\pi$ जोड़ें/घटाएं!)।',
            '$z = a + ib$ का वर्गमूल: $\\sqrt{z} = \\pm\\left(\\sqrt{\\frac{|z|+a}{2}} + i\\,\\text{sgn}(b)\\sqrt{\\frac{|z|-a}{2}}\\right)$।'
          ]
        },
        {
          heading: '3. डी-मॉइवर प्रमेय और इकाई के मूल (Roots of Unity)',
          points: [
            'डी-मॉइवर प्रमेय: किसी भी पूर्णांक $n$ के लिए $(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$।',
            'इकाई के घनमूल ($z^3 = 1$): $1, \\omega, \\omega^2$ जहाँ $\\omega = e^{i2\\pi/3} = \\frac{-1+i\\sqrt{3}}{2}$। मुख्य सूत्र: $1 + \\omega + \\omega^2 = 0$, $\\omega^3 = 1$, $\\bar{\\omega} = \\omega^2$।',
            'घात योग नियम: $1 + \\omega^n + \\omega^{2n} = 3$ यदि $n$, $3$ से विभाज्य हो, अन्यथा $0$। साथ ही $a^3 + b^3 = (a+b)(a+b\\omega)(a+b\\omega^2)$।',
            'इकाई के $n$-वें मूल ($z^n = 1$): $1, \\alpha, \\dots, \\alpha^{n-1}$ ($\\alpha = e^{i2\\pi/n}$) वृत्त $|z|=1$ पर सम $n$-भुज के शीर्ष हैं; योग $= 0$, गुणनफल $= (-1)^{n-1}$।'
          ]
        },
        {
          heading: '4. घूर्णन प्रमेय (Rotation Theorem / Coni\'s Formula)',
          points: [
            'सदिश $\\overrightarrow{AB} = z_2 - z_1$ को वामावर्त कोण $\\alpha$ से $\\overrightarrow{AC} = z_3 - z_1$ पर घुमाने पर: $\\frac{z_3 - z_1}{z_2 - z_1} = \\frac{|z_3 - z_1|}{|z_2 - z_1|} e^{i\\alpha}$।',
            'लंबवत सदिश: $\\frac{z_3 - z_1}{z_2 - z_1}$ शुद्ध काल्पनिक ($\\alpha = \\pm \\pi/2$)। संरेख बिंदु: शुद्ध वास्तविक ($\\alpha = 0, \\pi$)।',
            'समबाहु त्रिभुज $z_1, z_2, z_3$ की शर्त: $z_1^2 + z_2^2 + z_3^2 = z_1z_2 + z_2z_3 + z_3z_1$ या $\\frac{1}{z_1-z_2} + \\frac{1}{z_2-z_3} + \\frac{1}{z_3-z_1} = 0$।',
            'यदि समबाहु त्रिभुज का परिकेंद्र $z_0$ हो, तो $3z_0^2 = z_1^2 + z_2^2 + z_3^2$ (तथा $z_0 = \\frac{z_1+z_2+z_3}{3}$)।'
          ]
        },
        {
          heading: '5. आर्गंड तल पर ज्यामिति और मानक बिंदुपथ (Standard Loci)',
          points: [
            'वृत्त: $|z - z_0| = r$ (केंद्र $z_0$, त्रिज्या $r$)। व्यापक रूप: $z\\bar{z} + \\bar{a}z + a\\bar{z} + b = 0$ ($b \\in \\mathbb{R}$) का केंद्र $-a$ तथा त्रिज्या $\\sqrt{|a|^2 - b}$।',
            '$z_1, z_2$ का लंब-समद्विभाजक: $|z - z_1| = |z - z_2|$। अपोलोनियस वृत्त: $\\frac{|z - z_1|}{|z - z_2|} = k$ ($k > 0, k \\neq 1$)।',
            'दीर्घवृत्त (Ellipse): $|z - z_1| + |z - z_2| = 2a$ ($2a > |z_1 - z_2|$; बराबर हो तो रेखाखंड!)। अतिपरवलय (Hyperbola): $\\big||z - z_1| - |z - z_2|\\big| = 2a$ ($2a < |z_1 - z_2|$)।',
            'किरण (Ray): $\\arg(z - z_0) = \\alpha$ ($z_0$ छोड़कर)। वृत्तीय चाप: $\\arg\\!\\left(\\frac{z - z_1}{z - z_2}\\right) = \\alpha$ ($\\alpha = \\pm \\pi/2$ पर अर्धवृत्त)।'
          ]
        }
      ],
      formulas: [
        { name: 'स्वर्णिम सर्वसमिका व समांतर चतुर्भुज नियम', expr: '$z\\bar{z} = |z|^2, \\quad |z_1+z_2|^2 + |z_1-z_2|^2 = 2(|z_1|^2 + |z_2|^2)$' },
        { name: 'त्रिभुज असमिका', expr: '$\\big||z_1| - |z_2|\\big| \\le |z_1 \\pm z_2| \\le |z_1| + |z_2|$' },
        { name: 'ऑयलर रूप व डी-मॉइवर प्रमेय', expr: '$z = re^{i\\theta} = r(\\cos\\theta + i\\sin\\theta), \\quad (e^{i\\theta})^n = e^{in\\theta}$' },
        { name: 'इकाई के घनमूल', expr: '$\\omega = \\frac{-1+i\\sqrt{3}}{2}, \\quad 1 + \\omega + \\omega^2 = 0, \\quad \\omega^3 = 1$' },
        { name: '$a + ib$ का वर्गमूल', expr: '$\\sqrt{a+ib} = \\pm\\left(\\sqrt{\\frac{|z|+a}{2}} + i\\,\\text{sgn}(b)\\sqrt{\\frac{|z|-a}{2}}\\right)$' },
        { name: 'घूर्णन प्रमेय (Coni\'s Formula)', expr: '$\\frac{z_3 - z_1}{z_2 - z_1} = \\frac{|z_3 - z_1|}{|z_2 - z_1|} e^{i\\alpha}$' },
        { name: 'समबाहु त्रिभुज की शर्त', expr: '$z_1^2 + z_2^2 + z_3^2 = z_1z_2 + z_2z_3 + z_3z_1$' },
        { name: 'सम्मिश्र रूप में वृत्त का व्यापक समीकरण', expr: '$z\\bar{z} + \\bar{a}z + a\\bar{z} + b = 0 \\implies \\text{Centre} = -a,\\; R = \\sqrt{|a|^2 - b}$' },
        { name: 'सम्मिश्र रूप में सरल रेखा', expr: '$\\bar{a}z + a\\bar{z} + b = 0 \\quad (b \\in \\mathbb{R},\\; a \\neq 0)$' },
        { name: '$|z + 1/z| = a$ से $|z|$ का अधिकतम/न्यूनतम मान', expr: '$|z|_{\\max} = \\frac{a + \\sqrt{a^2+4}}{2}, \\quad |z|_{\\min} = \\frac{\\sqrt{a^2+4} - a}{2}$' }
      ],
      tricks: [
        'स्टार ट्रिक: यदि $|z - z_0| \\le r$ दिया हो और $|z - z_1|$ का अधिकतम/न्यूनतम मान पूछे — सीधा केंद्र से दूरी $d = |z_1 - z_0|$ निकालें! अधिकतम $= d + r$, न्यूनतम $= \\max(0, d - r)$ (परिधि $|z-z_0|=r$ पर न्यूनतम $= |d - r|$)!',
        'स्टार ट्रिक: रट लें — $\\frac{1+i}{1-i} = i$, $\\frac{1-i}{1+i} = -i$, $(1+i)^2 = 2i$, $(1-i)^2 = -2i$, $\\frac{1+i\\sqrt{3}}{2} = -\\omega^2$, $\\frac{1-i\\sqrt{3}}{2} = -\\omega$! बड़ी घातों वाले सवाल 2 लाइन में खत्म!',
        'स्टार ट्रिक: $z$ और $\\bar{z}$ दोनों वाले समीकरण (जैसे $z^3 + \\bar{z} = 0$) में पहले मापांक लें ($|z|^3 = |z| \\implies |z| = 0$ या $1$), फिर $z = e^{i\\theta}$ रखें — $x + iy$ से 3 गुना तेज!',
        'स्टार ट्रिक: यदि $|z_1| = |z_2| = |z_3| = 1$, तो $\\bar{z}_k = \\frac{1}{z_k}$ रखें! इससे $|z_1 + z_2 + z_3| = \\left|\\frac{1}{z_1} + \\frac{1}{z_2} + \\frac{1}{z_3}\\right|$ तुरंत सिद्ध होता है।'
      ],
      pyqFocus: [
        'NTA पसंदीदा: दो ज्यामितीय शर्तों (जैसे वृत्त और अर्ध-तल $\\text{Re}(z) \\ge k$ या लंब-समद्विभाजक) के अंतर्गत $|z - z_1|$ या $|z|^2$ का अधिकतम/न्यूनतम मान — हमेशा आर्गंड तल पर चित्र बनाएं!',
        'NTA पैटर्न: $z^n + \\bar{z}^m = 0$ जैसे समीकरणों के हलों की संख्या — ध्रुवीय रूप $z = re^{i\\theta}$ लगाएं और $z = 0$ ($r = 0$) को कभी न भूलें!',
        'NTA जाल (Trap): मुख्य कोणांक $\\text{Arg}(z_1 z_2)$ हमेशा $\\text{Arg}(z_1) + \\text{Arg}(z_2)$ नहीं होता — यदि योग $\\pi$ से ऊपर या $-\\pi$ से नीचे जाए, तो $\\pm 2\\pi$ जोड़/घटाकर $(-\\pi, \\pi]$ में लाएं!'
      ]
    }
  },

  // =========================================================================
  // 4. SEQUENCES & SERIES (AP, GP, AGP)
  // =========================================================================
  {
    chapterId: 'math-seq',
    subject: 'maths',
    weight: 1,
    readTime: '6 min',
    teacherStyle: 'Manzil 2027 · Maths (Sachin Sir / Tarun Sir / Ashish Sir style)',
    youtubeQuery: 'Manzil 2027 Sequences and Series JEE Wallah',
    diagrams: [],
    en: {
      title: 'Sequences & Series (AP, GP, AGP)',
      tagline: 'High-ROI Algebra chapter — Telescoping ($V_n$ method), AGP infinite sums, and AM-GM appear in almost every JEE Main shift!',
      topics: [
        {
          heading: '1. Arithmetic Progression (AP)',
          points: [
            'General term $T_n = a + (n-1)d$ and Sum $S_n = \\frac{n}{2}[2a + (n-1)d] = \\frac{n}{2}(a + l)$. Universal rule: $T_n = S_n - S_{n-1}$ ($n \\ge 2$), $T_1 = S_1$.',
            'If $S_n = An^2 + Bn$ (no constant term), the sequence is an AP with common difference $d = 2A$ and first term $a = A + B$.',
            'Symmetry: Sum of terms equidistant from beginning and end is constant ($T_k + T_{n-k+1} = a + l$). Pick 3 terms in AP as $a-d, a, a+d$; 4 terms as $a-3d, a-d, a+d, a+3d$.',
            'Inserting $n$ AMs $A_1, \\dots, A_n$ between $a$ and $b$: $d = \\frac{b-a}{n+1}$, and sum of all $n$ AMs $= n\\left(\\frac{a+b}{2}\\right) = nA$.'
          ]
        },
        {
          heading: '2. Geometric Progression (GP) & Harmonic Progression (HP)',
          points: [
            'General term $T_n = ar^{n-1}$; Sum $S_n = a\\frac{r^n - 1}{r - 1}$ ($r \\neq 1$). Infinite GP sum: $S_\\infty = \\frac{a}{1 - r}$ valid ONLY when $|r| < 1$.',
            'Product of terms equidistant from ends is constant ($T_k \\cdot T_{n-k+1} = a \\cdot l$). Pick 3 terms in GP as $\\frac{a}{r}, a, ar$; 4 terms as $\\frac{a}{r^3}, \\frac{a}{r}, ar, ar^3$.',
            'Inserting $n$ GMs $G_1, \\dots, G_n$ between $a, b > 0$: common ratio $r = (b/a)^{\\frac{1}{n+1}}$, and product of all $n$ GMs $= (\\sqrt{ab})^n = G^n$.',
            'Harmonic Progression (HP): non-zero terms whose reciprocals form an AP. Note: there is NO general closed formula for sum of an HP.'
          ]
        },
        {
          heading: '3. Arithmetico-Geometric Progression (AGP)',
          points: [
            'Form: $a,\\; (a+d)r,\\; (a+2d)r^2,\\; \\dots,\\; [a+(n-1)d]r^{n-1}$ (product of corresponding terms of an AP and a GP).',
            'Shift-and-Subtract Method: Write $S_n$, multiply by $r$ and shift one step right, then compute $(1-r)S_n$ — middle terms collapse into a clean GP!',
            'Infinite AGP ($|r| < 1$): $S_\\infty = \\frac{a}{1-r} + \\frac{dr}{(1-r)^2}$. Memorize this formula — it saves 2 full minutes in JEE Main!',
            'Higher AGP (e.g. $\\sum n^2 r^n$): apply the shift-and-subtract $(1-r)S$ operation TWICE!'
          ]
        },
        {
          heading: '4. Means & AM-GM-HM Inequality',
          points: [
            'For positive numbers $a, b$: $A = \\frac{a+b}{2}$, $G = \\sqrt{ab}$, $H = \\frac{2ab}{a+b}$, satisfying $G^2 = AH$ and $A \\ge G \\ge H$.',
            'General AM-GM-HM for $a_1, \\dots, a_n > 0$: $\\frac{a_1+\\dots+a_n}{n} \\ge (a_1\\cdots a_n)^{1/n} \\ge \\frac{n}{\\frac{1}{a_1}+\\dots+\\frac{1}{a_n}}$, with equality iff $a_1 = a_2 = \\dots = a_n$.',
            'Weighted AM-GM: $\\frac{w_1 a_1 + \\dots + w_n a_n}{w_1 + \\dots + w_n} \\ge (a_1^{w_1} \\cdots a_n^{w_n})^{\\frac{1}{\\sum w_i}}$ — awesome for maximizing $x^p y^q$ when $ax + by = k$!',
            'Root Mean Square (RMS): $\\sqrt{\\frac{a_1^2 + \\dots + a_n^2}{n}} \\ge \\text{AM} \\ge \\text{GM} \\ge \\text{HM}$.'
          ]
        },
        {
          heading: '5. Special Series & Telescoping ($V_n$ Method)',
          points: [
            'Standard power sums: $\\sum_{r=1}^n r = \\frac{n(n+1)}{2}$, $\\sum_{r=1}^n r^2 = \\frac{n(n+1)(2n+1)}{6}$, $\\sum_{r=1}^n r^3 = \\left[\\frac{n(n+1)}{2}\\right]^2$.',
            'Telescoping (Method of Differences): If $T_r = V_r - V_{r-1}$, then $\\sum_{r=1}^n T_r = V_n - V_0$ (all intermediate terms cancel like a folding telescope!).',
            'Classic JEE Factorization: $r^4 + r^2 + 1 = (r^2 + r + 1)(r^2 - r + 1)$, so $\\frac{2r}{r^4+r^2+1} = \\frac{1}{r^2-r+1} - \\frac{1}{r^2+r+1}$ telescopes cleanly!',
            'If successive differences of $T_n$ form an AP or GP, write $S_n$ shifted by 1 and subtract ($S_n - S_n = 0$) to extract $T_n$ directly!'
          ]
        }
      ],
      formulas: [
        { name: 'AP General Term & Sum', expr: '$T_n = a + (n-1)d, \\quad S_n = \\frac{n}{2}[2a + (n-1)d]$' },
        { name: 'GP Finite & Infinite Sum', expr: '$S_n = a\\frac{r^n - 1}{r - 1}, \\quad S_\\infty = \\frac{a}{1 - r}\\; (|r| < 1)$' },
        { name: 'Infinite AGP Sum', expr: '$S_\\infty = \\frac{a}{1 - r} + \\frac{dr}{(1 - r)^2} \\quad (|r| < 1)$' },
        { name: 'AM, GM, HM Relation', expr: '$A \\ge G \\ge H \\; (a_i > 0), \\quad G^2 = AH \\text{ (for 2 numbers)}$' },
        { name: 'Power Sums ($\\sum r, \\sum r^2, \\sum r^3$)', expr: '$\\sum r = \\frac{n(n+1)}{2}, \\; \\sum r^2 = \\frac{n(n+1)(2n+1)}{6}, \\; \\sum r^3 = \\left[\\frac{n(n+1)}{2}\\right]^2$' },
        { name: 'Inserted AMs & GMs', expr: '$\\sum_{i=1}^n A_i = n\\left(\\frac{a+b}{2}\\right), \\quad \\prod_{i=1}^n G_i = (\\sqrt{ab})^n$' },
        { name: 'Telescoping Sum', expr: '$\\sum_{r=1}^n (V_r - V_{r-1}) = V_n - V_0$' },
        { name: '$V_n$ Product of $k$ Consecutive Factors', expr: '$\\sum_{r=1}^n r(r+1)\\cdots(r+k-1) = \\frac{n(n+1)\\cdots(n+k)}{k+1}$' },
        { name: '$V_n$ Reciprocal Product', expr: '$\\sum_{r=1}^n \\frac{1}{r(r+1)\\cdots(r+k)} = \\frac{1}{k}\\left[\\frac{1}{1\\cdot 2\\cdots k} - \\frac{1}{(n+1)\\cdots(n+k)}\\right]$' },
        { name: 'Common Terms of Two APs', expr: '$d_{\\text{common}} = \\text{LCM}(d_1, d_2)$' }
      ],
      tricks: [
        'Star Trick: Ratio of AP Sums to Ratio of Terms! If $\\frac{S_n}{S\'_n} = f(n)$, then $\\frac{T_n}{T\'_n} = f(2n - 1)$ — just replace $n$ by $2n-1$! Conversely, from $\\frac{T_n}{T\'_n} = g(n)$, replace $n$ by $\\frac{n+1}{2}$ to get $\\frac{S_n}{S\'_n}$!',
        'Star Trick: Quick Telescoping Split for $\\frac{1}{(2r-1)(2r+1)(2r+3)}$ — write the numerator as $\\frac{\\text{Last factor} - \\text{First factor}}{\\text{Gap}} = \\frac{(2r+3)-(2r-1)}{4}$ and split into two consecutive terms!',
        'Star Trick: Balancing powers in AM-GM — to minimize $ax^m + \\frac{b}{x^n}$ ($x > 0$), split $ax^m$ into $n$ equal parts $\\frac{ax^m}{n}$ and $\\frac{b}{x^n}$ into $m$ equal parts $\\frac{b}{mx^n}$ so $x$ vanishes completely in the GM product!',
        'Star Trick: Remember $\\sum_{r=1}^n (2r - 1) = n^2$ (sum of first $n$ odd numbers) and $\\sum_{r=1}^n r\\cdot r! = (n+1)! - 1$ (since $r\\cdot r! = (r+1)! - r!$)! Frequently appears in NTA papers!'
      ],
      pyqFocus: [
        'NTA Favorite: Telescoping / $V_n$ series like $\\sum \\frac{1}{r(r+1)(r+2)}$, $\\sum \\frac{r}{1+r^2+r^4}$, and $\\sum \\frac{r\\cdot 2^r}{(r+2)!}$ — look for $(V_r - V_{r-1})$ immediately!',
        'NTA Pattern: Common terms of two or three APs — find the FIRST common term by listing a few terms, then generate the rest with common difference $d = \\text{LCM}(d_1, d_2)$.',
        'NTA Trap: AM-GM works ONLY for POSITIVE real numbers! Also check if equality ($a_1 = a_2 = \\dots$) is actually achievable inside the given domain before claiming the minimum!'
      ]
    },
    hi: {
      title: 'अनुक्रम और श्रेणियाँ (Sequences & Series — AP, GP, AGP)',
      tagline: 'उच्च-ROI बीजगणित अध्याय — टेलिस्कोपिंग ($V_n$ विधि), अनंत AGP योग और AM-GM लगभग हर शिफ्ट में पूछे जाते हैं!',
      topics: [
        {
          heading: '1. समांतर श्रेणी (Arithmetic Progression — AP)',
          points: [
            'व्यापक पद $T_n = a + (n-1)d$ तथा योग $S_n = \\frac{n}{2}[2a + (n-1)d] = \\frac{n}{2}(a + l)$। सार्वत्रिक नियम: $T_n = S_n - S_{n-1}$ ($n \\ge 2$), $T_1 = S_1$।',
            'यदि $S_n = An^2 + Bn$ (अचर पद नहीं), तो यह AP है जिसका सार्वअंतर $d = 2A$ तथा प्रथम पद $a = A + B$ होता है।',
            'सममिति: प्रारंभ व अंत से समान दूरी वाले पदों का योग अचर ($a+l$) रहता है। 3 पद मानें: $a-d, a, a+d$; 4 पद मानें: $a-3d, a-d, a+d, a+3d$।',
            '$a$ और $b$ के बीच $n$ समांतर माध्य (AMs) $A_1, \\dots, A_n$ डालने पर: $d = \\frac{b-a}{n+1}$ तथा सभी $n$ माध्यों का योग $= n\\left(\\frac{a+b}{2}\\right) = nA$।'
          ]
        },
        {
          heading: '2. गुणोत्तर श्रेणी (GP) और हरात्मक श्रेणी (HP)',
          points: [
            'व्यापक पद $T_n = ar^{n-1}$; योग $S_n = a\\frac{r^n - 1}{r - 1}$ ($r \\neq 1$)। अनंत GP का योग $S_\\infty = \\frac{a}{1 - r}$ केवल तब मान्य है जब $|r| < 1$।',
            'प्रारंभ व अंत से समदूरस्थ पदों का गुणनफल अचर ($a \\cdot l$) होता है। 3 पद मानें: $\\frac{a}{r}, a, ar$; 4 पद मानें: $\\frac{a}{r^3}, \\frac{a}{r}, ar, ar^3$।',
            '$a, b > 0$ के बीच $n$ गुणोत्तर माध्य (GMs) डालने पर: $r = (b/a)^{\\frac{1}{n+1}}$ तथा सभी $n$ माध्यों का गुणनफल $= (\\sqrt{ab})^n = G^n$।',
            'हरात्मक श्रेणी (HP): वे अशून्य पद जिनके व्युत्क्रम (reciprocals) AP बनाते हैं। ध्यान दें: HP के योग का कोई मानक सूत्र नहीं होता।'
          ]
        },
        {
          heading: '3. समांतर-गुणोत्तर श्रेणी (AGP)',
          points: [
            'रूप: $a,\\; (a+d)r,\\; (a+2d)r^2,\\; \\dots,\\; [a+(n-1)d]r^{n-1}$ (AP और GP के संगत पदों का गुणनफल)।',
            'खिसकाकर घटाने की विधि (Shift & Subtract): $S_n$ लिखें, $r$ से गुणा कर एक स्थान दाईं ओर खिसकाकर घटाएं — $(1-r)S_n$ में मध्य पद साफ GP बन जाते हैं!',
            'अनंत AGP ($|r| < 1$): $S_\\infty = \\frac{a}{1-r} + \\frac{dr}{(1-r)^2}$। इस सूत्र को कंठस्थ रखें — परीक्षा में सीधे 2 मिनट बचाता है!',
            'उच्च AGP (जैसे $\\sum n^2 r^n$): $(1-r)S$ की प्रक्रिया दो बार लगाएं!'
          ]
        },
        {
          heading: '4. माध्य और AM-GM-HM असमिका',
          points: [
            'धनात्मक संख्याओं $a, b$ के लिए: $A = \\frac{a+b}{2}$, $G = \\sqrt{ab}$, $H = \\frac{2ab}{a+b}$; संबंध: $G^2 = AH$ तथा $A \\ge G \\ge H$।',
            'व्यापक AM-GM-HM ($a_1, \\dots, a_n > 0$): $\\frac{a_1+\\dots+a_n}{n} \\ge (a_1\\cdots a_n)^{1/n} \\ge \\frac{n}{\\frac{1}{a_1}+\\dots+\\frac{1}{a_n}}$, समानता तभी जब $a_1 = a_2 = \\dots = a_n$।',
            'भारित (Weighted) AM-GM: $\\frac{w_1 a_1 + \\dots + w_n a_n}{\\sum w_i} \\ge (a_1^{w_1} \\cdots a_n^{w_n})^{\\frac{1}{\\sum w_i}}$ — $ax + by = k$ दिए होने पर $x^p y^q$ अधिकतम करने में अचूक!',
            'वर्ग-माध्य-मूल (RMS): $\\sqrt{\\frac{a_1^2 + \\dots + a_n^2}{n}} \\ge \\text{AM} \\ge \\text{GM} \\ge \\text{HM}$।'
          ]
        },
        {
          heading: '5. विशेष श्रेणियाँ और टेलिस्कोपिंग ($V_n$ विधि)',
          points: [
            'मानक घात योग: $\\sum_{r=1}^n r = \\frac{n(n+1)}{2}$, $\\sum_{r=1}^n r^2 = \\frac{n(n+1)(2n+1)}{6}$, $\\sum_{r=1}^n r^3 = \\left[\\frac{n(n+1)}{2}\\right]^2$।',
            'टेलिस्कोपिंग (अंतर विधि): यदि $T_r = V_r - V_{r-1}$, तो $\\sum_{r=1}^n T_r = V_n - V_0$ (बीच के सभी पद कट जाते हैं!)।',
            'क्लासिक JEE गुणनखंड: $r^4 + r^2 + 1 = (r^2 + r + 1)(r^2 - r + 1)$, अतः $\\frac{2r}{r^4+r^2+1} = \\frac{1}{r^2-r+1} - \\frac{1}{r^2+r+1}$ सीधे टेलिस्कोप होता है!',
            'यदि $T_n$ के क्रमिक अंतर AP या GP बनाएं, तो $S_n$ को एक पद खिसकाकर घटाने पर $T_n$ तुरंत निकल आता है।'
          ]
        }
      ],
      formulas: [
        { name: 'AP का व्यापक पद व योग', expr: '$T_n = a + (n-1)d, \\quad S_n = \\frac{n}{2}[2a + (n-1)d]$' },
        { name: 'GP का परिमित व अनंत योग', expr: '$S_n = a\\frac{r^n - 1}{r - 1}, \\quad S_\\infty = \\frac{a}{1 - r}\\; (|r| < 1)$' },
        { name: 'अनंत AGP का योग', expr: '$S_\\infty = \\frac{a}{1 - r} + \\frac{dr}{(1 - r)^2} \\quad (|r| < 1)$' },
        { name: 'AM, GM, HM संबंध', expr: '$A \\ge G \\ge H \\; (a_i > 0), \\quad G^2 = AH \\text{ (दो संख्याओं हेतु)}$' },
        { name: 'घात योग ($\\sum r, \\sum r^2, \\sum r^3$)', expr: '$\\sum r = \\frac{n(n+1)}{2}, \\; \\sum r^2 = \\frac{n(n+1)(2n+1)}{6}, \\; \\sum r^3 = \\left[\\frac{n(n+1)}{2}\\right]^2$' },
        { name: 'प्रविष्ट AM व GM के गुण', expr: '$\\sum_{i=1}^n A_i = n\\left(\\frac{a+b}{2}\\right), \\quad \\prod_{i=1}^n G_i = (\\sqrt{ab})^n$' },
        { name: 'टेलिस्कोपिंग योग', expr: '$\\sum_{r=1}^n (V_r - V_{r-1}) = V_n - V_0$' },
        { name: '$k$ क्रमागत गुणनखंडों का $V_n$ योग', expr: '$\\sum_{r=1}^n r(r+1)\\cdots(r+k-1) = \\frac{n(n+1)\\cdots(n+k)}{k+1}$' },
        { name: 'व्युत्क्रम गुणनखंडों का $V_n$ योग', expr: '$\\sum_{r=1}^n \\frac{1}{r(r+1)\\cdots(r+k)} = \\frac{1}{k}\\left[\\frac{1}{1\\cdot 2\\cdots k} - \\frac{1}{(n+1)\\cdots(n+k)}\\right]$' },
        { name: 'दो AP के उभयनिष्ठ पद', expr: '$d_{\\text{common}} = \\text{LCM}(d_1, d_2)$' }
      ],
      tricks: [
        'स्टार ट्रिक: AP के योगों के अनुपात से पदों का अनुपात! यदि $\\frac{S_n}{S\'_n} = f(n)$ हो, तो $\\frac{T_n}{T\'_n} = f(2n - 1)$ — बस $n$ की जगह $2n-1$ रखें! उल्टा करने हेतु $n \\to \\frac{n+1}{2}$ रखें!',
        'स्टार ट्रिक: $\\frac{1}{(2r-1)(2r+1)(2r+3)}$ को टेलिस्कोप करने हेतु अंश को $\\frac{\\text{अंतिम} - \\text{प्रथम}}{\\text{अंतर}} = \\frac{(2r+3)-(2r-1)}{4}$ लिखकर दो भागों में तोड़ दें!',
        'स्टार ट्रिक: $ax^m + \\frac{b}{x^n}$ ($x > 0$) के न्यूनतम मान हेतु $ax^m$ को $n$ बराबर हिस्सों और $\\frac{b}{x^n}$ को $m$ बराबर हिस्सों में बाँटें ताकि GM गुणनफल में $x$ पूरा कट जाए!',
        'स्टार ट्रिक: याद रखें $\\sum_{r=1}^n (2r - 1) = n^2$ (प्रथम $n$ विषम संख्याओं का योग) तथा $\\sum_{r=1}^n r\\cdot r! = (n+1)! - 1$ (क्योंकि $r\\cdot r! = (r+1)! - r!$)!'
      ],
      pyqFocus: [
        'NTA पसंदीदा: टेलिस्कोपिंग/$V_n$ श्रेणियाँ जैसे $\\sum \\frac{1}{r(r+1)(r+2)}$, $\\sum \\frac{r}{1+r^2+r^4}$, तथा $\\sum \\frac{r\\cdot 2^r}{(r+2)!}$ — तुरंत $(V_r - V_{r-1})$ रूप खोजें!',
        'NTA पैटर्न: दो या तीन AP के उभयनिष्ठ पद — पहला उभयनिष्ठ पद लिखकर खोजें, फिर सार्वअंतर $d = \\text{LCM}(d_1, d_2)$ से कुल पद गिनें।',
        'NTA जाल (Trap): AM-GM केवल धनात्मक वास्तविक संख्याओं पर लागू होता है! न्यूनतम मान लिखने से पहले जांचें कि समानता ($a_1 = a_2 = \\dots$) दिए गए प्रांत में संभव है या नहीं!'
      ]
    }
  },

  // =========================================================================
  // 5. PERMUTATIONS & COMBINATIONS
  // =========================================================================
  {
    chapterId: 'math-pnc',
    subject: 'maths',
    weight: 1,
    readTime: '7 min',
    teacherStyle: 'Manzil 2027 · Maths (Sachin Sir / Tarun Sir / Ashish Sir style)',
    youtubeQuery: 'Manzil 2027 Permutations and Combinations JEE Wallah',
    diagrams: [],
    en: {
      title: 'Permutations & Combinations',
      tagline: 'Zero formula-blindness! Master Gap/String method, Dictionary Rank, Beggar\'s method, Grouping, and Derangements.',
      topics: [
        {
          heading: '1. Fundamental Principles, Permutations & Classic Methods',
          points: [
            'Multiplication Rule (AND): sequential independent tasks multiply ($m \\times n$). Addition Rule (OR): mutually exclusive cases add ($m + n$).',
            'Arranging $r$ out of $n$ distinct objects: $^nP_r = \\frac{n!}{(n-r)!}$; with repetition allowed: $n^r$. Arranging $n$ objects with $p, q, r$ alike: $\\frac{n!}{p!q!r!}$.',
            'String (Tie) Method ("all $k$ together"): tie the $k$ objects into 1 super-object, arrange $(n-k+1)$ units, then internally permute the $k$ objects $\\implies (n-k+1)!\\cdot k!$.',
            'Gap Method ("no two of $k$ objects together"): arrange the other $m$ objects first in $m!$ ways, creating $(m+1)$ gaps; place $k$ objects in gaps in $^{m+1}P_k$ ways.'
          ]
        },
        {
          heading: '2. Combinations, Selections & Geometry Counting',
          points: [
            'Selection (order doesn\'t matter): $^nC_r = \\frac{n!}{r!(n-r)!} = {^nC_{n-r}}$. Pascal\'s Identity: $^nC_r + {^nC_{r-1}} = {^{n+1}C_r}$.',
            'Selecting AT LEAST ONE from $p$ alike of type 1, $q$ alike of type 2, and $k$ distinct items: $(p+1)(q+1)\\cdot 2^k - 1$.',
            'Geometry ($n$ points, no 3 collinear): Lines $= {^nC_2}$, Triangles $= {^nC_3}$, Diagonals of $n$-gon $= {^nC_2} - n = \\frac{n(n-3)}{2}$. If $m$ points are collinear: subtract $^mC_2 - 1$ from lines and $^mC_3$ from triangles!',
            'On an $m \\times n$ chessboard/grid ($(m+1)$ horizontal and $(n+1)$ vertical lines): Rectangles $= {^{m+1}C_2}\\cdot{^{n+1}C_2}$; Squares $= \\sum_{k=0}^{\\min(m,n)-1}(m-k)(n-k)$.'
          ]
        },
        {
          heading: '3. Circular Permutations & Dictionary Rank',
          points: [
            'Arranging $n$ distinct objects around a circular table: $(n-1)!$ ways (fixing 1 object removes rotational symmetry).',
            'Garland / Necklace (clockwise and anticlockwise look identical on flipping): $\\frac{(n-1)!}{2}$ for $n \\ge 3$.',
            'Dictionary Rank: list letters alphabetically, count words starting with strictly smaller letters at each position, divide by factorials of remaining duplicates, sum up, and add $+1$ for the word itself!'
          ]
        },
        {
          heading: '4. Distribution: Beggar\'s Method (Identical) & Grouping (Distinct)',
          points: [
            'Beggar\'s Method (Identical objects into distinct boxes): Number of non-negative integral solutions ($x_i \\ge 0$) of $x_1 + x_2 + \\dots + x_r = n$ is $^{n+r-1}C_{r-1}$.',
            'Positive integral solutions ($x_i \\ge 1$, i.e., no box empty): give 1 to each box first $\\implies {^{n-1}C_{r-1}}$.',
            'Grouping Distinct Objects: Dividing $n$ distinct objects into unequal group sizes $p, q, r$ ($p+q+r=n$) takes $\\frac{n!}{p!q!r!}$ ways; if $k$ groups have EQUAL size, divide additionally by $k!$!',
            'To then DISTRIBUTE those $m$ groups to $m$ distinct people, multiply by $m!$ (Note: dividing $3p$ distinct items equally among 3 people $= \\frac{(3p)!}{(p!)^3 3!} \\times 3! = \\frac{(3p)!}{(p!)^3}$).'
          ]
        },
        {
          heading: '5. Divisors, Prime Exponent in $n!$ & Derangements',
          points: [
            'Prime factorization $N = p_1^{\\alpha_1} p_2^{\\alpha_2} \\cdots p_k^{\\alpha_k}$: Total divisors $= (\\alpha_1+1)(\\alpha_2+1)\\cdots(\\alpha_k+1)$; Sum of divisors $= \\prod_{i=1}^k \\frac{p_i^{\\alpha_i+1}-1}{p_i-1}$.',
            'Number of ways to write $N$ as a product of two coprime factors $= 2^{k-1}$ (where $k$ is number of distinct prime factors).',
            'Legendre\'s Formula: Highest power of prime $p$ dividing $n!$ is $E_p(n!) = \\left[\\frac{n}{p}\\right] + \\left[\\frac{n}{p^2}\\right] + \\left[\\frac{n}{p^3}\\right] + \\dots$. (Trailing zeros in $n!$ $= E_5(n!)$.)',
            'Derangement $D_n$ (NO object goes to its own home): $D_n = n!\\left(1 - \\frac{1}{1!} + \\frac{1}{2!} - \\dots + \\frac{(-1)^n}{n!}\\right)$. Memorize: $D_1=0, D_2=1, D_3=2, D_4=9, D_5=44$.'
          ]
        }
      ],
      formulas: [
        { name: 'Permutations & Combinations', expr: '$^nP_r = \\frac{n!}{(n-r)!}, \\quad ^nC_r = \\frac{n!}{r!(n-r)!}$' },
        { name: 'Alike Objects & Circular Permutations', expr: '$\\text{Linear} = \\frac{n!}{p!q!r!}, \\quad \\text{Circle} = (n-1)!, \\quad \\text{Necklace} = \\frac{(n-1)!}{2}$' },
        { name: 'Beggar\'s Method ($x_1 + \\dots + x_r = n$)', expr: '$x_i \\ge 0: {^{n+r-1}C_{r-1}}, \\quad x_i \\ge 1: {^{n-1}C_{r-1}}$' },
        { name: 'Grouping into $k$ Equal Groups of Size $p$', expr: '$\\text{Groups} = \\frac{(kp)!}{(p!)^k \\cdot k!}, \\quad \\text{Distribute to } k \\text{ people} = \\frac{(kp)!}{(p!)^k}$' },
        { name: 'Derangement Formula', expr: '$D_n = n!\\sum_{k=0}^{n}\\frac{(-1)^k}{k!} \\quad (D_2=1,\\; D_3=2,\\; D_4=9,\\; D_5=44)$' },
        { name: 'Divisors of $N = \\prod p_i^{\\alpha_i}$', expr: '$\\tau(N) = \\prod (\\alpha_i + 1), \\quad \\sigma(N) = \\prod \\frac{p_i^{\\alpha_i+1} - 1}{p_i - 1}$' },
        { name: 'Legendre\'s Formula ($E_p(n!)$)', expr: '$E_p(n!) = \\left[\\frac{n}{p}\\right] + \\left[\\frac{n}{p^2}\\right] + \\left[\\frac{n}{p^3}\\right] + \\dots$' },
        { name: 'Geometry Diagonals & Grid Rectangles', expr: '$\\text{Diagonals} = \\frac{n(n-3)}{2}, \\quad \\text{Rectangles}(m\\times n) = {^{m+1}C_2}\\cdot{^{n+1}C_2}$' },
        { name: 'At Least One Selection', expr: '$(p+1)(q+1)\\cdots 2^k - 1$' },
        { name: 'Sum of All Numbers Formed by $n$ Distinct Digits', expr: '$\\text{Sum} = (n-1)!\\cdot(\\text{Sum of digits})\\cdot\\underbrace{111\\cdots 1}_{n\\text{ ones}}$' }
      ],
      tricks: [
        'Star Trick: 15-Second Dictionary Rank! Rank letters alphabetically ($1,2,\\dots$). Below each letter write the count of letters to its RIGHT with smaller rank; multiply right-to-left by $0!, 1!, 2!, \\dots$ (dividing each step by remaining duplicate factorials if any), sum all, and add $+1$!',
        'Star Trick: NEVER use "Total minus All Together" for "No two together" when $k \\ge 3$! (Because "not all 3 together" still allows 2 together!) ALWAYS use the GAP METHOD for "no two together"!',
        'Star Trick: Inequality $x_1 + x_2 + \\dots + x_r \\le n$ ($x_i \\ge 0$) — add a dummy slack variable $x_{r+1} \\ge 0$ to make $x_1 + \\dots + x_{r+1} = n \\implies {^{n+r}C_r}$ in one step!',
        'Star Trick: Divisibility by 3 (or 9) digit-formation problems — group digits by remainder mod 3 ($R_0, R_1, R_2$)! To choose digits whose sum is divisible by 3, simply check which $1$ or $2$ digits to DROP so the remaining sum stays $0 \\pmod 3$!'
      ],
      pyqFocus: [
        'NTA Favorite: Dictionary rank of a word (both without repetition like `MOTHER` and with repetition like `MANKIND` / `SMALL`) — master the right-to-left factorial shortcut!',
        'NTA Favorite: Counting $k$-digit numbers divisible by $3, 4, 5, 6, 9, 11$ or greater than a given number — ALWAYS separate the case when `0` is at the units place vs non-zero, and check if repetition is allowed!',
        'NTA Pattern: Beggar\'s method with lower AND upper bounds (e.g. $1 \\le x_1 \\le 4, x_2 \\ge 2$) — shift variables for lower bounds first, then subtract violations of upper bounds via Inclusion-Exclusion!'
      ]
    },
    hi: {
      title: 'क्रमचय और संचय (Permutations & Combinations)',
      tagline: 'रटना बंद, लॉजिक चालू! गैप/स्ट्रिंग विधि, डिक्शनरी रैंक, बैगर्स विधि, ग्रुपिंग और डीरेंजमेंट पर पूरी पकड़ बनाएं।',
      topics: [
        {
          heading: '1. मूल सिद्धांत, क्रमचय और क्लासिक विधियाँ',
          points: [
            'गुणन नियम (AND): क्रमिक स्वतंत्र कार्य गुणा होते हैं ($m \\times n$)। योग नियम (OR): परस्पर अपवर्जी विकल्प जुड़ते हैं ($m + n$)।',
            '$n$ भिन्न वस्तुओं में से $r$ को व्यवस्थित करना: $^nP_r = \\frac{n!}{(n-r)!}$; पुनरावृत्ति की अनुमति हो तो $n^r$। यदि $p, q, r$ वस्तुएं एक समान हों तो $\\frac{n!}{p!q!r!}$।',
            'स्ट्रिंग/गाँठ विधि ("सभी $k$ एक साथ हों"): उन $k$ वस्तुओं को 1 पैकेट मान लें; $(n-k+1)$ इकाइयों को जमाएं फिर अंदर $k$ को घुमाएं $\\implies (n-k+1)!\\cdot k!$।',
            'गैप विधि ("$k$ वस्तुओं में से कोई दो साथ न हों"): पहले बाकी $m$ को $m!$ तरीकों से जमाएं, जिससे $(m+1)$ खाली स्थान (gaps) बनेंगे; उनमें $k$ को $^{m+1}P_k$ तरीकों से रखें।'
          ]
        },
        {
          heading: '2. संचय (Combinations), चयन और ज्यामितीय गणना',
          points: [
            'चयन (क्रम का महत्व नहीं): $^nC_r = \\frac{n!}{r!(n-r)!} = {^nC_{n-r}}$। पास्कल सर्वसमिका: $^nC_r + {^nC_{r-1}} = {^{n+1}C_r}$।',
            '$p$ एक जैसी, $q$ दूसरी तरह की एक जैसी और $k$ भिन्न वस्तुओं में से कम-से-कम एक चुनना: $(p+1)(q+1)\\cdot 2^k - 1$।',
            'ज्यामिति ($n$ बिंदु, कोई 3 संरेख नहीं): रेखाएं $= {^nC_2}$, त्रिभुज $= {^nC_3}$, $n$-भुज के विकर्ण $= \\frac{n(n-3)}{2}$। यदि $m$ बिंदु संरेख हों तो रेखाओं में $^mC_2 - 1$ तथा त्रिभुजों में $^mC_3$ घटाएं!',
            '$m \\times n$ ग्रिड ($(m+1)$ क्षैतिज, $(n+1)$ ऊर्ध्वाधर रेखाएं) में आयत $= {^{m+1}C_2}\\cdot{^{n+1}C_2}$; वर्ग $= \\sum_{k=0}^{\\min(m,n)-1}(m-k)(n-k)$।'
          ]
        },
        {
          heading: '3. वृत्तीय क्रमचय (Circular Permutations) और डिक्शनरी रैंक',
          points: [
            '$n$ भिन्न वस्तुओं को गोल मेज पर बैठाने के तरीके: $(n-1)!$ (एक वस्तु स्थिर करने से घूर्णन सममिति हटती है)।',
            'माला या हार (पलटने पर दक्षिणावर्त और वामावर्त समान दिखते हैं): $n \\ge 3$ हेतु $\\frac{(n-1)!}{2}$।',
            'डिक्शनरी रैंक: अक्षरों को वर्णमाला क्रम में सजाएं, हर स्थान पर उससे छोटे अक्षरों से बनने वाले शब्द गिनें, दोहराव के फैक्टोरियल से भाग दें, सबको जोड़ें और अंत में $+1$ करें!'
          ]
        },
        {
          heading: '4. वितरण: बैगर्स विधि (एक समान) और ग्रुपिंग (भिन्न वस्तुएं)',
          points: [
            'बैगर्स विधि (एक समान वस्तुएं, भिन्न डिब्बे): $x_1 + x_2 + \\dots + x_r = n$ के अऋणात्मक पूर्णांक हल ($x_i \\ge 0$) $= {^{n+r-1}C_{r-1}}$।',
            'धनात्मक पूर्णांक हल ($x_i \\ge 1$, कोई डिब्बा खाली न हो): पहले हर डिब्बे को 1 दे दें $\\implies {^{n-1}C_{r-1}}$।',
            'ग्रुपिंग (भिन्न वस्तुएं): $n$ भिन्न वस्तुओं को असमान आकार $p, q, r$ ($p+q+r=n$) के समूहों में बांटना $= \\frac{n!}{p!q!r!}$; यदि $k$ समूह बराबर आकार के हों तो $k!$ से अतिरिक्त भाग दें!',
            'उन $m$ समूहों को $m$ भिन्न व्यक्तियों में बांटने हेतु $m!$ से गुणा करें (जैसे $3p$ भिन्न वस्तुएं 3 व्यक्तियों में बराबर बांटना $= \\frac{(3p)!}{(p!)^3}$)।'
          ]
        },
        {
          heading: '5. भाजक (Divisors), $n!$ में अभाज्य की घात और डीरेंजमेंट',
          points: [
            'अभाज्य गुणनखंड $N = p_1^{\\alpha_1} p_2^{\\alpha_2} \\cdots p_k^{\\alpha_k}$: कुल भाजक $= \\prod(\\alpha_i+1)$; भाजकों का योग $= \\prod \\frac{p_i^{\\alpha_i+1}-1}{p_i-1}$।',
            '$N$ को दो सह-अभाज्य (coprime) गुणनखंडों के गुणनफल के रूप में लिखने के तरीके $= 2^{k-1}$ ($k =$ भिन्न अभाज्य गुणनखंड)।',
            'लेजेंड्रे सूत्र: $n!$ में अभाज्य $p$ की अधिकतम घात $E_p(n!) = \\left[\\frac{n}{p}\\right] + \\left[\\frac{n}{p^2}\\right] + \\left[\\frac{n}{p^3}\\right] + \\dots$। ($n!$ के अंत में शून्यों की संख्या $= E_5(n!)$।)',
            'डीरेंजमेंट $D_n$ (कोई भी वस्तु अपने सही स्थान पर न जाए): $D_n = n!\\sum_{k=0}^n \\frac{(-1)^k}{k!}$। याद रखें: $D_1=0, D_2=1, D_3=2, D_4=9, D_5=44$।'
          ]
        }
      ],
      formulas: [
        { name: 'क्रमचय एवं संचय', expr: '$^nP_r = \\frac{n!}{(n-r)!}, \\quad ^nC_r = \\frac{n!}{r!(n-r)!}$' },
        { name: 'समान वस्तुएं व वृत्तीय क्रमचय', expr: '$\\text{Linear} = \\frac{n!}{p!q!r!}, \\quad \\text{Circle} = (n-1)!, \\quad \\text{Necklace} = \\frac{(n-1)!}{2}$' },
        { name: 'बैगर्स विधि ($x_1 + \\dots + x_r = n$)', expr: '$x_i \\ge 0: {^{n+r-1}C_{r-1}}, \\quad x_i \\ge 1: {^{n-1}C_{r-1}}$' },
        { name: '$p$ आकार के $k$ समान समूह (Grouping)', expr: '$\\text{Groups} = \\frac{(kp)!}{(p!)^k \\cdot k!}, \\quad \\text{Distribute to } k \\text{ people} = \\frac{(kp)!}{(p!)^k}$' },
        { name: 'डीरेंजमेंट (Derangement) सूत्र', expr: '$D_n = n!\\sum_{k=0}^{n}\\frac{(-1)^k}{k!} \\quad (D_2=1,\\; D_3=2,\\; D_4=9,\\; D_5=44)$' },
        { name: '$N = \\prod p_i^{\\alpha_i}$ के भाजक', expr: '$\\tau(N) = \\prod (\\alpha_i + 1), \\quad \\sigma(N) = \\prod \\frac{p_i^{\\alpha_i+1} - 1}{p_i - 1}$' },
        { name: 'लेजेंड्रे सूत्र ($E_p(n!)$)', expr: '$E_p(n!) = \\left[\\frac{n}{p}\\right] + \\left[\\frac{n}{p^2}\\right] + \\left[\\frac{n}{p^3}\\right] + \\dots$' },
        { name: 'विकर्ण व ग्रिड आयत', expr: '$\\text{Diagonals} = \\frac{n(n-3)}{2}, \\quad \\text{Rectangles}(m\\times n) = {^{m+1}C_2}\\cdot{^{n+1}C_2}$' },
        { name: 'कम-से-कम एक वस्तु का चयन', expr: '$(p+1)(q+1)\\cdots 2^k - 1$' },
        { name: '$n$ भिन्न अंकों से बनी सभी संख्याओं का योग', expr: '$\\text{Sum} = (n-1)!\\cdot(\\text{Sum of digits})\\cdot\\underbrace{111\\cdots 1}_{n\\text{ ones}}$' }
      ],
      tricks: [
        'स्टार ट्रिक: 15-सेकंड डिक्शनरी रैंक! अक्षरों को वर्णमाला क्रम से रैंक ($1,2,\\dots$) दें। हर अक्षर के नीचे लिखें कि उसके दाईं ओर उससे छोटी रैंक वाले कितने अक्षर हैं; दाएं से बाएं $0!, 1!, 2!, \\dots$ से गुणा करें (दोहराव होने पर फैक्टोरियल से भाग दें), सबको जोड़ें और अंत में $+1$ कर दें!',
        'स्टार ट्रिक: जब $k \\ge 3$ हो तो "कोई दो साथ न हों" के लिए कभी भी "कुल $-$ सब साथ" न लगाएं (क्योंकि उसमें 2 एक साथ वाले केस बच जाते हैं)! हमेशा गैप विधि (Gap Method) ही लगाएं!',
        'स्टार ट्रिक: असमिका $x_1 + x_2 + \\dots + x_r \\le n$ ($x_i \\ge 0$) — एक अतिरिक्त डमी चर $x_{r+1} \\ge 0$ जोड़कर $x_1 + \\dots + x_{r+1} = n$ बनाएं $\\implies$ सीधा उत्तर ${^{n+r}C_r}$!',
        'स्टार ट्रिक: 3 या 9 से विभाज्य संख्याएं बनाने में अंकों को 3 से भाग देने पर बचे शेषफल ($R_0, R_1, R_2$) के समूहों में बांट लें — तय करना बेहद आसान हो जाता है कि कौन से अंक छोड़ने हैं!'
      ],
      pyqFocus: [
        'NTA पसंदीदा: किसी शब्द की डिक्शनरी रैंक निकालना (बिना दोहराव और दोहराव दोनों के साथ) — लगभग हर सेशन में पूछा जाता है!',
        'NTA पसंदीदा: $3, 4, 5, 6, 9, 11$ से विभाज्य $k$-अंकीय संख्याओं की गिनती — इकाई स्थान पर `0` वाला केस अलग बनाएं और जाँचें कि पुनरावृत्ति मान्य है या नहीं!',
        'NTA पैटर्न: निचली व ऊपरी सीमा के साथ बैगर्स विधि (जैसे $1 \\le x_1 \\le 4, x_2 \\ge 2$) — पहले निचली सीमा हटाकर चर बदलें, फिर ऊपरी सीमा के उल्लंघन को समावेशन-अपवर्जन से घटाएं!'
      ]
    }
  },

  // =========================================================================
  // 6. BINOMIAL THEOREM
  // =========================================================================
  {
    chapterId: 'math-binomial',
    subject: 'maths',
    weight: 1,
    readTime: '6 min',
    teacherStyle: 'Manzil 2027 · Maths (Sachin Sir / Tarun Sir / Ashish Sir style)',
    youtubeQuery: 'Manzil 2027 Binomial Theorem JEE Wallah',
    diagrams: [],
    en: {
      title: 'Binomial Theorem',
      tagline: 'Guaranteed 1–2 scoring questions per shift — Remainder problems, general term shortcuts, and binomial series identities!',
      topics: [
        {
          heading: '1. Binomial Expansion, General Term & Middle Term',
          points: [
            'For $n \\in \\mathbb{N}$: $(a + b)^n = \\sum_{r=0}^n {^nC_r} a^{n-r} b^r$ has $(n + 1)$ terms. General term: $T_{r+1} = {^nC_r} a^{n-r} b^r$.',
            'Middle Term(s): If $n$ is EVEN, unique middle term is $T_{\\frac{n}{2} + 1}$. If $n$ is ODD, two middle terms $T_{\\frac{n+1}{2}}$ and $T_{\\frac{n+3}{2}}$ (with equal binomial coefficients).',
            'Term Independent of $x$: Set exponent of $x$ in $T_{r+1}$ equal to $0$ and verify $r \\in \\{0, 1, \\dots, n\\}$.',
            'Rational Terms in $(a^{1/p} + b^{1/q})^n$: Check values of $r \\in [0, n]$ such that BOTH $\\frac{n-r}{p}$ and $\\frac{r}{q}$ are integers (if $a, b$ are prime-free/coprime powers).'
          ]
        },
        {
          heading: '2. Greatest Coefficient & Numerically Greatest Term (NGT)',
          points: [
            'Greatest Binomial Coefficient $^nC_r$ occurs at the middle term: $r = \\frac{n}{2}$ ($n$ even) or $r = \\frac{n-1}{2}, \\frac{n+1}{2}$ ($n$ odd).',
            'To find the Numerically Greatest Term in $(a + x)^n$, compute $m = \\frac{(n+1)|x/a|}{1 + |x/a|}$ (from $|T_{r+1}| \\ge |T_r|$).',
            'If $m$ is NOT an integer, $T_{[m]+1}$ is the unique NGT. If $m$ IS an integer, BOTH $T_m$ and $T_{m+1}$ have the same maximum numerical value!',
            'Ratio of consecutive terms: $\\frac{T_{r+1}}{T_r} = \\frac{n - r + 1}{r}\\cdot\\frac{b}{a}$ — essential for coefficient-ratio problems.'
          ]
        },
        {
          heading: '3. Series of Binomial Coefficients ($C_r = {^nC_r}$)',
          points: [
            'Sum of all coefficients: $C_0 + C_1 + \\dots + C_n = 2^n$ (put $x=1$). Sum of even-indexed $=$ sum of odd-indexed $= 2^{n-1}$ (put $x=-1$).',
            'Multiply/Divide Rules: $r\\cdot{^nC_r} = n\\cdot{^{n-1}C_{r-1}}$ and $\\frac{^nC_r}{r+1} = \\frac{^{n+1}C_{r+1}}{n+1}$ (differentiation & integration of $(1+x)^n$!).',
            'Key Evaluated Sums: $\\sum_{r=0}^n r C_r = n 2^{n-1}$, $\\sum_{r=0}^n r^2 C_r = n(n+1)2^{n-2}$, $\\sum_{r=0}^n \\frac{C_r}{r+1} = \\frac{2^{n+1}-1}{n+1}$.',
            'Vandermonde\'s Identity (Product of two binomial coefficients): $\\sum_{r=0}^k {^mC_r}{^nC_{k-r}} = {^{m+n}C_k}$. Special case: $\\sum_{r=0}^n C_r^2 = {^{2n}C_n}$.'
          ]
        },
        {
          heading: '4. Remainder, Divisibility & Integral/Fractional Part',
          points: [
            'Remainder of $a^n$ divided by $d$: rewrite $a^k = qd \\pm 1$ so $(qd \\pm 1)^m \\equiv (\\pm 1)^m \\pmod d$. Always convert negative remainders by adding $d$!',
            'Last two digits of $a^n$ = Remainder modulo $100$ (e.g., $7^{4k} = (2401)^k = (2400+1)^k \\equiv 1 \\pmod{100}$).',
            'Integral & Fractional Part Trick: Let $I + f = (a + \\sqrt{b})^n$ ($0 < f < 1$) and $f\' = (a - \\sqrt{b})^n$ with $0 < a - \\sqrt{b} < 1$. Then $I + f + f\'$ (or $I + f - f\'$) is an EVEN INTEGER, forcing $f + f\' = 1$ (or $f = f\'$)!'
          ]
        },
        {
          heading: '5. Multinomial Theorem & Binomial for Any Index',
          points: [
            'Multinomial: $(x_1 + x_2 + \\dots + x_k)^n = \\sum_{r_1+\\dots+r_k=n} \\frac{n!}{r_1!r_2!\\cdots r_k!} x_1^{r_1} x_2^{r_2} \\cdots x_k^{r_k}$. Total distinct terms $= {^{n+k-1}C_{k-1}}$.',
            'Sum of all coefficients in any polynomial/multinomial expansion: simply put ALL variables equal to $1$!',
            'Any Index ($n \\in \\mathbb{Q}$, $|x| < 1$): $(1+x)^n = 1 + nx + \\frac{n(n-1)}{2!}x^2 + \\frac{n(n-1)(n-2)}{3!}x^3 + \\dots$ (infinite series!).',
            'Negative Integer Index (Super Useful!): $(1-x)^{-n} = \\sum_{r=0}^\\infty {^{n+r-1}C_r} x^r$ and $(1+x)^{-n} = \\sum_{r=0}^\\infty (-1)^r {^{n+r-1}C_r} x^r$.'
          ]
        }
      ],
      formulas: [
        { name: 'General Term & Ratio of Consecutive Terms', expr: '$T_{r+1} = {^nC_r}a^{n-r}b^r, \\quad \\frac{T_{r+1}}{T_r} = \\frac{n-r+1}{r}\\cdot\\frac{b}{a}$' },
        { name: 'Basic Coefficient Sums', expr: '$\\sum_{r=0}^n C_r = 2^n, \\quad C_0 + C_2 + \\dots = C_1 + C_3 + \\dots = 2^{n-1}$' },
        { name: 'Weighted Sums ($r C_r, r^2 C_r$)', expr: '$\\sum_{r=0}^n r C_r = n 2^{n-1}, \\quad \\sum_{r=0}^n r^2 C_r = n(n+1)2^{n-2}$' },
        { name: 'Denominator Sum', expr: '$\\sum_{r=0}^n \\frac{C_r}{r+1} = \\frac{2^{n+1} - 1}{n+1}, \\quad \\sum_{r=0}^n (-1)^r \\frac{C_r}{r+1} = \\frac{1}{n+1}$' },
        { name: 'Vandermonde\'s Identity & Sum of Squares', expr: '$\\sum_{r=0}^k {^mC_r}{^nC_{k-r}} = {^{m+n}C_k}, \\quad \\sum_{r=0}^n C_r^2 = {^{2n}C_n}$' },
        { name: 'Numerically Greatest Term Criterion', expr: '$m = \\frac{(n+1)|x/a|}{1 + |x/a|} \\implies \\text{NGT} = T_{[m]+1} \\text{ (or } T_m = T_{m+1} \\text{ if } m \\in \\mathbb{Z}\\text{)}$' },
        { name: 'Multinomial General Term & Count', expr: '$\\text{Coeff} = \\frac{n!}{r_1!\\cdots r_k!}, \\quad \\text{Total Terms} = {^{n+k-1}C_{k-1}}$' },
        { name: 'Negative Index Expansion ($|x| < 1$)', expr: '$(1 - x)^{-n} = \\sum_{r=0}^\\infty {^{n+r-1}C_r} x^r$' },
        { name: 'Hockey-Stick Identity', expr: '$\\sum_{r=k}^{n} {^rC_k} = {^{n+1}C_{k+1}}$' },
        { name: 'Shortcut for $r$ in $(ax^p + b/x^q)^n$', expr: '$\\text{Coeff of } x^k \\implies r = \\frac{np - k}{p + q}$' }
      ],
      tricks: [
        'Star Trick: Instant $r$ finder for $(ax^p + \\frac{b}{x^q})^n$ — to get the coefficient of $x^k$, directly compute $r = \\frac{np - k}{p + q}$! For the term independent of $x$, plug $k = 0 \\implies r = \\frac{np}{p + q}$!',
        'Star Trick: Crush binomial series WITHOUT differentiation/integration by pulling out $r\\cdot{^nC_r} = n\\cdot{^{n-1}C_{r-1}}$ and $\\frac{^nC_r}{r+1} = \\frac{^{n+1}C_{r+1}}{n+1}$!',
        'Star Trick: Remainder of $a^n \\pmod d$ — hunt for a small power $a^k$ that sits $1$ away from a multiple of $d$! E.g. $5^{99} \\pmod{13}$: $5^2 = 25 = 26 - 1 \\implies 5\\cdot(26-1)^{49} \\equiv -5 \\equiv 8 \\pmod{13}$!',
        'Star Trick: Sum of products like $\\sum_{r=0}^{n-k} C_r C_{r+k}$ — rewrite $C_{r+k} = {^nC_{n-r-k}}$ so lower indices add to constant $n-k$; by Vandermonde, the answer is instantaneously ${^{2n}C_{n-k}}$!'
      ],
      pyqFocus: [
        'NTA Favorite (80%+ shifts): Finding the remainder when expressions like $3^{2025} + 5^{2025}$ or $7^{103}$ are divided by $7, 9, 11, 17, 25, 49$ — always ensure final remainder lies in $[0, d-1]$!',
        'NTA Favorite: Finding coefficient of $x^k$ in products like $(1-x)^m(1+x+x^2)^n$ — simplify $(1-x)(1+x+x^2) = 1-x^3$ first before expanding!',
        'NTA Pattern: Binomial series sums with $r C_r$, $\\frac{C_r}{r+1}$, or Hockey-Stick / Vandermonde identities — ALWAYS check whether the series starts at $r=0$ or $r=1$ (don\'t miss the $C_0$ term!).'
      ]
    },
    hi: {
      title: 'द्विपद प्रमेय (Binomial Theorem)',
      tagline: 'हर शिफ्ट में 1–2 स्कोरिंग सवाल पक्के — शेषफल (Remainder) प्रश्न, व्यापक पद शॉर्टकट और द्विपद श्रेणी सर्वसमिकाएं!',
      topics: [
        {
          heading: '1. द्विपद प्रसार, व्यापक पद और मध्य पद',
          points: [
            '$n \\in \\mathbb{N}$ के लिए: $(a + b)^n = \\sum_{r=0}^n {^nC_r} a^{n-r} b^r$ में कुल $(n + 1)$ पद होते हैं। व्यापक पद: $T_{r+1} = {^nC_r} a^{n-r} b^r$।',
            'मध्य पद: यदि $n$ सम है तो एक मध्य पद $T_{\\frac{n}{2} + 1}$। यदि $n$ विषम है तो दो मध्य पद $T_{\\frac{n+1}{2}}$ तथा $T_{\\frac{n+3}{2}}$ (दोनों के द्विपद गुणांक समान)।',
            '$x$ से स्वतंत्र पद: $T_{r+1}$ में $x$ की घात को $0$ के बराबर रखें और जांचें कि $r \\in \\{0, 1, \\dots, n\\}$ पूर्णांक है।',
            '$(a^{1/p} + b^{1/q})^n$ में परिमेय पद: $r \\in [0, n]$ के वे मान गिनें जिन पर $\\frac{n-r}{p}$ और $\\frac{r}{q}$ दोनों पूर्णांक बनें।'
          ]
        },
        {
          heading: '2. महत्तम गुणांक और संख्यात्मक महत्तम पद (NGT)',
          points: [
            'महत्तम द्विपद गुणांक $^nC_r$ मध्य पद पर मिलता है: $n$ सम हो तो $r = \\frac{n}{2}$, $n$ विषम हो तो $r = \\frac{n-1}{2}, \\frac{n+1}{2}$।',
            '$(a + x)^n$ में संख्यात्मक महत्तम पद (NGT) हेतु $m = \\frac{(n+1)|x/a|}{1 + |x/a|}$ निकालें।',
            'यदि $m$ पूर्णांक नहीं है, तो $T_{[m]+1}$ अद्वितीय NGT है। यदि $m$ पूर्णांक है, तो $T_m$ तथा $T_{m+1}$ दोनों बराबर और महत्तम होते हैं!',
            'दो क्रमागत पदों का अनुपात: $\\frac{T_{r+1}}{T_r} = \\frac{n - r + 1}{r}\\cdot\\frac{b}{a}$ — गुणांक अनुपात वाले सवालों की कुंजी।'
          ]
        },
        {
          heading: '3. द्विपद गुणांकों की श्रेणियाँ ($C_r = {^nC_r}$)',
          points: [
            'सभी गुणांकों का योग: $C_0 + C_1 + \\dots + C_n = 2^n$ ($x=1$ रखें)। सम सूचकांक योग $=$ विषम सूचकांक योग $= 2^{n-1}$ ($x=-1$ रखें)।',
            'गुणन/भाग नियम: $r\\cdot{^nC_r} = n\\cdot{^{n-1}C_{r-1}}$ तथा $\\frac{^nC_r}{r+1} = \\frac{^{n+1}C_{r+1}}{n+1}$ (अवकलन व समाकलन से प्राप्त!)।',
            'महत्वपूर्ण योग: $\\sum_{r=0}^n r C_r = n 2^{n-1}$, $\\sum_{r=0}^n r^2 C_r = n(n+1)2^{n-2}$, $\\sum_{r=0}^n \\frac{C_r}{r+1} = \\frac{2^{n+1}-1}{n+1}$।',
            'वैंडरमोंड सर्वसमिका (Vandermonde): $\\sum_{r=0}^k {^mC_r}{^nC_{k-r}} = {^{m+n}C_k}$। विशेष रूप: $\\sum_{r=0}^n C_r^2 = {^{2n}C_n}$।'
          ]
        },
        {
          heading: '4. शेषफल (Remainder), विभाज्यता और पूर्णांक/भिन्नात्मक भाग',
          points: [
            '$a^n$ को $d$ से भाग देने पर शेषफल: $a^k = qd \\pm 1$ बनाएं ताकि $(qd \\pm 1)^m \\equiv (\\pm 1)^m \\pmod d$। यदि शेषफल ऋणात्मक आए तो $d$ जोड़कर धनात्मक बनाएं!',
            '$a^n$ के अंतिम दो अंक = $100$ से भाग देने पर शेषफल (जैसे $7^{4k} = (2400+1)^k \\equiv 1 \\pmod{100}$)।',
            'पूर्णांक व भिन्नात्मक भाग ट्रिक: $I + f = (a + \\sqrt{b})^n$ ($0<f<1$) और $f\' = (a - \\sqrt{b})^n$ ($0<a-\\sqrt{b}<1$) लें। तब $I+f+f\'$ (या $I+f-f\'$) सम पूर्णांक होता है, जिससे $f + f\' = 1$ (या $f = f\'$) मिलता है!'
          ]
        },
        {
          heading: '5. बहुपद प्रमेय (Multinomial) और किसी भी घात के लिए द्विपद',
          points: [
            'बहुपद प्रमेय: $(x_1 + \\dots + x_k)^n = \\sum_{r_1+\\dots+r_k=n} \\frac{n!}{r_1!\\cdots r_k!} x_1^{r_1}\\cdots x_k^{r_k}$। कुल भिन्न पदों की संख्या $= {^{n+k-1}C_{k-1}}$।',
            'किसी भी प्रसार में सभी गुणांकों का योग पाने के लिए सभी चरों का मान $1$ रख दें!',
            'किसी भी घात ($n \\in \\mathbb{Q}$, $|x| < 1$) के लिए: $(1+x)^n = 1 + nx + \\frac{n(n-1)}{2!}x^2 + \\dots$ (अनंत श्रेणी!)।',
            'ऋणात्मक पूर्णांक घात (बेहद उपयोगी!): $(1-x)^{-n} = \\sum_{r=0}^\\infty {^{n+r-1}C_r} x^r$ तथा $(1+x)^{-n} = \\sum_{r=0}^\\infty (-1)^r {^{n+r-1}C_r} x^r$।'
          ]
        }
      ],
      formulas: [
        { name: 'व्यापक पद व क्रमागत पदों का अनुपात', expr: '$T_{r+1} = {^nC_r}a^{n-r}b^r, \\quad \\frac{T_{r+1}}{T_r} = \\frac{n-r+1}{r}\\cdot\\frac{b}{a}$' },
        { name: 'मूल गुणांक योग', expr: '$\\sum_{r=0}^n C_r = 2^n, \\quad C_0 + C_2 + \\dots = C_1 + C_3 + \\dots = 2^{n-1}$' },
        { name: 'भारित योग ($r C_r, r^2 C_r$)', expr: '$\\sum_{r=0}^n r C_r = n 2^{n-1}, \\quad \\sum_{r=0}^n r^2 C_r = n(n+1)2^{n-2}$' },
        { name: 'हर युक्त योग', expr: '$\\sum_{r=0}^n \\frac{C_r}{r+1} = \\frac{2^{n+1} - 1}{n+1}, \\quad \\sum_{r=0}^n (-1)^r \\frac{C_r}{r+1} = \\frac{1}{n+1}$' },
        { name: 'वैंडरमोंड सर्वसमिका व वर्गों का योग', expr: '$\\sum_{r=0}^k {^mC_r}{^nC_{k-r}} = {^{m+n}C_k}, \\quad \\sum_{r=0}^n C_r^2 = {^{2n}C_n}$' },
        { name: 'संख्यात्मक महत्तम पद (NGT) कसौटी', expr: '$m = \\frac{(n+1)|x/a|}{1 + |x/a|} \\implies \\text{NGT} = T_{[m]+1} \\text{ (या } T_m = T_{m+1} \\text{ यदि } m \\in \\mathbb{Z}\\text{)}$' },
        { name: 'बहुपद प्रमेय गुणांक व पदों की संख्या', expr: '$\\text{Coeff} = \\frac{n!}{r_1!\\cdots r_k!}, \\quad \\text{Total Terms} = {^{n+k-1}C_{k-1}}$' },
        { name: 'ऋणात्मक घात प्रसार ($|x| < 1$)', expr: '$(1 - x)^{-n} = \\sum_{r=0}^\\infty {^{n+r-1}C_r} x^r$' },
        { name: 'हॉकी-स्टिक सर्वसमिका', expr: '$\\sum_{r=k}^{n} {^rC_k} = {^{n+1}C_{k+1}}$' },
        { name: '$(ax^p + b/x^q)^n$ में $r$ का शॉर्टकट', expr: '$x^k \\text{ का गुणांक} \\implies r = \\frac{np - k}{p + q}$' }
      ],
      tricks: [
        'स्टार ट्रिक: $(ax^p + \\frac{b}{x^q})^n$ में $x^k$ के गुणांक हेतु सीधा $r = \\frac{np - k}{p + q}$ लगाएं! $x$ से स्वतंत्र पद के लिए $k = 0 \\implies r = \\frac{np}{p + q}$ तुरंत मिल जाता है!',
        'स्टार ट्रिक: बिना अवकलन/समाकलन के द्विपद श्रेणी हल करें — बस $r\\cdot{^nC_r} = n\\cdot{^{n-1}C_{r-1}}$ और $\\frac{^nC_r}{r+1} = \\frac{^{n+1}C_{r+1}}{n+1}$ बाहर खींच लें!',
        'स्टार ट्रिक: $a^n \\pmod d$ शेषफल — ऐसी छोटी घात $a^k$ खोजें जो $d$ के गुणज से ठीक $\\pm 1$ दूर हो! जैसे $5^{99} \\pmod{13}$: $5^2 = 25 = 26 - 1 \\implies 5(26-1)^{49} \\equiv -5 \\equiv 8 \\pmod{13}$!',
        'स्टार ट्रिक: गुणनफल योग $\\sum_{r=0}^{n-k} C_r C_{r+k}$ में $C_{r+k} = {^nC_{n-r-k}}$ लिखें ताकि निचले सूचकांकों का योग अचर $n-k$ बने — वैंडरमोंड से सीधा उत्तर ${^{2n}C_{n-k}}$!'
      ],
      pyqFocus: [
        'NTA पसंदीदा (80%+ शिफ्ट): $3^{2025} + 5^{2025}$ या $7^{103}$ को $7, 9, 11, 17, 25, 49$ से भाग देने पर शेषफल — अंतिम उत्तर हमेशा $[0, d-1]$ के बीच रखें!',
        'NTA पसंदीदा: $(1-x)^m(1+x+x^2)^n$ में $x^k$ का गुणांक — पहले $(1-x)(1+x+x^2) = 1-x^3$ बनाकर सरल करें!',
        'NTA पैटर्न: $r C_r$, $\\frac{C_r}{r+1}$ या वैंडरमोंड श्रेणियाँ — ध्यान से देखें कि योग $r=0$ से शुरू है या $r=1$ से ($C_0$ पद छूट न जाए!)।'
      ]
    }
  },

  // =========================================================================
  // 7. MATRICES & DETERMINANTS
  // =========================================================================
  {
    chapterId: 'math-matrices',
    subject: 'maths',
    weight: 1,
    readTime: '7 min',
    teacherStyle: 'Manzil 2027 · Maths (Sachin Sir / Tarun Sir / Ashish Sir style)',
    youtubeQuery: 'Manzil 2027 Matrices and Determinants JEE Wallah',
    diagrams: [],
    en: {
      title: 'Matrices & Determinants',
      tagline: 'Guaranteed 2 Qs per shift — master Adjoint power identities, Cayley-Hamilton, Matrix powers, and Cramer\'s consistency!',
      topics: [
        {
          heading: '1. Matrix Algebra, Transpose & Special Matrices',
          points: [
            'Matrix multiplication $AB$ requires columns of $A$ $=$ rows of $B$; in general $AB \\neq BA$, and $AB = O$ does NOT imply $A=O$ or $B=O$.',
            'Trace $\\text{Tr}(A) = \\sum a_{ii}$ satisfies $\\text{Tr}(A+B) = \\text{Tr}(A) + \\text{Tr}(B)$ and $\\text{Tr}(AB) = \\text{Tr}(BA)$. Reversal law for transpose: $(AB)^T = B^T A^T$.',
            'Symmetric ($A^T = A$) & Skew-Symmetric ($A^T = -A$): every square matrix splits uniquely as $\\frac{A+A^T}{2} + \\frac{A-A^T}{2}$. For skew-symmetric $A$, all diagonal entries are $0$, and $|A| = 0$ if order $n$ is ODD!',
            'Special Matrices: Orthogonal ($A^T A = I \\implies A^{-1}=A^T, |A|=\\pm 1$), Idempotent ($A^2 = A \\implies |A|\\in\\{0,1\\}$), Involutory ($A^2 = I \\implies A^{-1}=A$), Nilpotent ($A^k = O \\implies |A|=0, \\text{Tr}(A)=0$).'
          ]
        },
        {
          heading: '2. Determinants & Key Properties',
          points: [
            'Cofactor $C_{ij} = (-1)^{i+j} M_{ij}$. Expanding along a row/column gives $|A|$; multiplying elements of one row by cofactors of ANOTHER row ALWAYS gives $0$!',
            'Row/Column operations: swapping two rows flips sign of $|A|$; multiplying one row by $k$ multiplies $|A|$ by $k$, so $|kA| = k^n |A|$ (for $n\\times n$ matrix!).',
            'Product & Transpose: $|AB| = |A||B|$ and $|A^T| = |A|$. Determinant of a triangular or diagonal matrix is simply the product of its main diagonal entries.',
            'Differentiation of a Determinant: $\\frac{d}{dx}|A(x)|$ equals the sum of $n$ determinants formed by differentiating ONE row (or column) at a time while keeping the others unchanged.'
          ]
        },
        {
          heading: '3. Adjoint & Inverse Master Identities (Order $n \\times n$)',
          points: [
            'Adjoint $\\text{adj } A = [C_{ij}]^T$ (transpose of cofactor matrix). Fundamental identity: $A(\\text{adj } A) = (\\text{adj } A)A = |A|I_n$.',
            'Inverse exists iff $A$ is non-singular ($|A| \\neq 0$): $A^{-1} = \\frac{\\text{adj } A}{|A|}$, $|A^{-1}| = \\frac{1}{|A|}$, and $(AB)^{-1} = B^{-1}A^{-1}$.',
            'Power Ladder (MOST TESTED!): $|\\text{adj } A| = |A|^{n-1}$, $|\\text{adj}(\\text{adj } A)| = |A|^{(n-1)^2}$, and in general $|\\text{adj}^k A| = |A|^{(n-1)^k}$!',
            'Matrix Identities: $\\text{adj}(\\text{adj } A) = |A|^{n-2} A$, $\\text{adj}(kA) = k^{n-1}\\text{adj } A$, $\\text{adj}(AB) = (\\text{adj } B)(\\text{adj } A)$, and $\\text{adj}(A^T) = (\\text{adj } A)^T$.'
          ]
        },
        {
          heading: '4. Cayley-Hamilton Theorem & High Powers $A^k$',
          points: [
            'Every square matrix $A$ satisfies its own characteristic equation $|A - \\lambda I| = 0$ (replace $\\lambda \\to A$ and constant $c \\to cI$).',
            'For $2\\times 2$: $A^2 - \\text{Tr}(A)\\cdot A + |A|I = O$. Gives $A^{-1} = \\frac{\\text{Tr}(A)I - A}{|A|}$ and reduces ANY $A^k$ to a linear combo $pA + qI$!',
            'For $3\\times 3$: $A^3 - \\text{Tr}(A)A^2 + (M_{11}+M_{22}+M_{33})A - |A|I = O$ (where $M_{11}+M_{22}+M_{33}$ is sum of principal $2\\times 2$ minors).',
            'Similarity Trick: If $B = P^{-1} A P$ (or $P^T A P$ for orthogonal $P$), then $B^k = P^{-1} A^k P$, $\\text{Tr}(B) = \\text{Tr}(A)$, and $|B| = |A|$!'
          ]
        },
        {
          heading: '5. System of Linear Equations ($AX = B$) & Cramer\'s Rule',
          points: [
            'Non-homogeneous $AX = B$: If $\\Delta = |A| \\neq 0$, UNIQUE solution $X = A^{-1}B$ (Cramer: $x_i = \\Delta_i/\\Delta$).',
            'If $\\Delta = 0$ and AT LEAST ONE $\\Delta_i \\neq 0$: NO solution (inconsistent).',
            'If $\\Delta = \\Delta_1 = \\Delta_2 = \\Delta_3 = 0$: Usually INFINITE solutions, EXCEPT when planes are parallel and distinct (e.g. $x+y+z=1, 2x+2y+2z=5$) $\\implies$ NO solution! Always cross-check by row reduction!',
            'Homogeneous $AX = O$: ALWAYS consistent ($X = O$ is trivial solution). Non-trivial (infinite) solutions exist iff $|A| = 0$.'
          ]
        }
      ],
      formulas: [
        { name: 'Adjoint Determinant Power Ladder', expr: '$|\\text{adj } A| = |A|^{n-1}, \\quad |\\text{adj}(\\text{adj } A)| = |A|^{(n-1)^2}, \\quad |\\text{adj}^k A| = |A|^{(n-1)^k}$' },
        { name: 'Double Adjoint & Scalar Adjoint', expr: '$\\text{adj}(\\text{adj } A) = |A|^{n-2} A, \\quad \\text{adj}(kA) = k^{n-1}\\text{adj } A$' },
        { name: 'Scalar Det & Matrix Inverse', expr: '$|kA| = k^n |A|, \\quad A^{-1} = \\frac{\\text{adj } A}{|A|}, \\quad |A^{-1}| = \\frac{1}{|A|}$' },
        { name: 'Reversal Laws', expr: '$(AB)^T = B^T A^T, \\quad (AB)^{-1} = B^{-1} A^{-1}, \\quad \\text{adj}(AB) = (\\text{adj } B)(\\text{adj } A)$' },
        { name: 'Cayley-Hamilton ($2\\times 2$)', expr: '$A^2 - \\text{Tr}(A)A + |A|I = O$' },
        { name: 'Cayley-Hamilton ($3\\times 3$)', expr: '$A^3 - \\text{Tr}(A)A^2 + (M_{11}+M_{22}+M_{33})A - |A|I = O$' },
        { name: 'Instant $2\\times 2$ Adjoint', expr: '$A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\implies \\text{adj } A = \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$' },
        { name: 'Symmetric + Skew-Symmetric Split', expr: '$A = \\frac{A + A^T}{2} + \\frac{A - A^T}{2}, \\quad |A_{\\text{skew, odd }n}| = 0$' },
        { name: 'Orthogonal & Similarity Power', expr: '$A^T A = I \\implies |A| = \\pm 1; \\quad B = P^{-1}AP \\implies B^k = P^{-1}A^k P$' },
        { name: 'Homogeneous Non-Trivial Condition', expr: '$AX = O \\text{ has non-zero solution} \\iff |A| = 0$' }
      ],
      tricks: [
        'Star Trick: $2\\times 2$ Adjoint in 1 second — SWAP the main diagonal $(a \\leftrightarrow d)$ and NEGATE the off-diagonal $(b, c \\to -b, -c)$, then divide by $(ad - bc)$ for $A^{-1}$!',
        'Star Trick: Upper-triangular matrix powers via $A = I + N$! For $A = \\begin{pmatrix}1 & a & b\\\\ 0 & 1 & c\\\\ 0 & 0 & 1\\end{pmatrix}$, notice $N^3 = O$, so Binomial expansion terminates immediately: $A^n = I + nN + \\frac{n(n-1)}{2}N^2$!',
        'Star Trick: Peeling nested adjoints like $|\\text{adj}(2\\text{adj}(3A^{-1}))|$ (order $n$) — peel strictly OUTSIDE-IN using $|\\text{adj } X| = |X|^{n-1}$ and $|cX| = c^n|X|$ one layer per line. Zero careless power errors!',
        'Star Trick: For 3-variable systems with parameters $(\\alpha, \\beta)$, use Gaussian elimination (eliminate $x$ from Eq. 2 & 3, then $y$ from Eq. 3) to get $p\\cdot z = q$! Unique: $p \\neq 0$; Infinite: $p = 0, q = 0$; No solution: $p = 0, q \\neq 0$ — 2x faster than Cramer\'s rule and 100% trap-proof!'
      ],
      pyqFocus: [
        'NTA Favorite (Almost every shift!): Consistency of 3 linear equations with parameters $(\\alpha, \\beta)$ — eliminate down to $p\\cdot z = q$ to spot unique / infinite / no-solution cleanly!',
        'NTA Favorite: Nested adjoint determinant questions ($|\\text{adj}(2A)|$, $|\\text{adj}(\\text{adj } A)|$) AND finding $A^{50}$ or $\\text{Tr}(A^{10})$ using $B = P^T A P$, $A = I + N$, or Cayley-Hamilton!',
        'NTA Trap: In $|kA| = k^n|A|$, double-check the order $n$ (usually $3$, so $k^3$, NOT $k$!). And NEVER assume $\\Delta = \\Delta_1 = \\Delta_2 = \\Delta_3 = 0$ automatically means infinite solutions — check for parallel planes!'
      ]
    },
    hi: {
      title: 'आव्यूह और सारणिक (Matrices & Determinants)',
      tagline: 'हर शिफ्ट में 2 पक्के सवाल — सहखंडज (Adjoint) घात सूत्र, केली-हैमिल्टन, आव्यूह की घातें और क्रैमर संगतता पर पूरा अधिकार!',
      topics: [
        {
          heading: '1. आव्यूह बीजगणित, परिवर्त (Transpose) और विशेष आव्यूह',
          points: [
            'आव्यूह गुणन $AB$ हेतु $A$ के स्तंभ $=$ $B$ की पंक्तियाँ; सामान्यतः $AB \\neq BA$, और $AB = O$ का अर्थ $A=O$ या $B=O$ होना जरूरी नहीं।',
            'ट्रेस $\\text{Tr}(A) = \\sum a_{ii}$: $\\text{Tr}(A+B) = \\text{Tr}(A) + \\text{Tr}(B)$ तथा $\\text{Tr}(AB) = \\text{Tr}(BA)$। परिवर्त उत्क्रमण नियम: $(AB)^T = B^T A^T$।',
            'सममित ($A^T=A$) व विषम-सममित ($A^T=-A$): हर वर्ग आव्यूह $= \\frac{A+A^T}{2} + \\frac{A-A^T}{2}$। विषम-सममित आव्यूह के सभी विकर्ण अवयव $0$ होते हैं और विषम कोटि $n$ पर $|A| = 0$!',
            'विशेष आव्यूह: लांबिक/Orthogonal ($A^T A = I \\implies A^{-1}=A^T, |A|=\\pm 1$), वर्गसम/Idempotent ($A^2 = A$), अंतर्वलनी/Involutory ($A^2 = I$), शून्यभावी/Nilpotent ($A^k = O \\implies |A|=0, \\text{Tr}(A)=0$)।'
          ]
        },
        {
          heading: '2. सारणिक (Determinants) और मुख्य गुणधर्म',
          points: [
            'सहखंड $C_{ij} = (-1)^{i+j} M_{ij}$। किसी पंक्ति के अवयवों को उसी पंक्ति के सहखंडों से गुणा कर जोड़ें तो $|A|$, और किसी अन्य पंक्ति के सहखंडों से गुणा कर जोड़ें तो सदैव $0$ मिलता है!',
            'पंक्ति/स्तंभ संक्रियाएं: दो पंक्तियाँ बदलने पर चिह्न बदलता है; एक पंक्ति में $k$ से गुणा करने पर $|A|$ में $k$ का गुणा होता है, अतः $n\\times n$ आव्यूह हेतु $|kA| = k^n |A|$!',
            'गुणन व परिवर्त: $|AB| = |A||B|$ तथा $|A^T| = |A|$। त्रिभुजाकार या विकर्ण आव्यूह का सारणिक मुख्य विकर्ण के अवयवों का गुणनफल होता है।',
            'सारणिक का अवकलन: $\\frac{d}{dx}|A(x)|$ उन $n$ सारणिकों का योग है जो एक बार में केवल एक पंक्ति (या स्तंभ) का अवकलन करके बनते हैं।'
          ]
        },
        {
          heading: '3. सहखंडज (Adjoint) और व्युत्क्रम (Inverse) मास्टर सूत्र (कोटि $n \\times n$)',
          points: [
            'सहखंडज $\\text{adj } A = [C_{ij}]^T$ (सहखंड आव्यूह का परिवर्त)। मूल सर्वसमिका: $A(\\text{adj } A) = (\\text{adj } A)A = |A|I_n$।',
            'व्युत्क्रम तभी संभव है जब $|A| \\neq 0$ (व्युत्क्रमणीय): $A^{-1} = \\frac{\\text{adj } A}{|A|}$, $|A^{-1}| = \\frac{1}{|A|}$, तथा $(AB)^{-1} = B^{-1}A^{-1}$।',
            'घात सीढ़ी (सबसे ज्यादा पूछे जाने वाले!): $|\\text{adj } A| = |A|^{n-1}$, $|\\text{adj}(\\text{adj } A)| = |A|^{(n-1)^2}$, और व्यापक रूप से $|\\text{adj}^k A| = |A|^{(n-1)^k}$!',
            'आव्यूह सर्वसमिकाएं: $\\text{adj}(\\text{adj } A) = |A|^{n-2} A$, $\\text{adj}(kA) = k^{n-1}\\text{adj } A$, $\\text{adj}(AB) = (\\text{adj } B)(\\text{adj } A)$, तथा $\\text{adj}(A^T) = (\\text{adj } A)^T$।'
          ]
        },
        {
          heading: '4. केली-हैमिल्टन प्रमेय और उच्च घातें $A^k$',
          points: [
            'हर वर्ग आव्यूह $A$ अपने अभिलाक्षणिक समीकरण $|A - \\lambda I| = 0$ को संतुष्ट करता है ($\\lambda \\to A$ और अचर $c \\to cI$ रखें)।',
            '$2\\times 2$ के लिए: $A^2 - \\text{Tr}(A)\\cdot A + |A|I = O$। इससे $A^{-1}$ तथा बड़ी घात $A^k$ सीधे $pA + qI$ रूप में निकल आती है!',
            '$3\\times 3$ के लिए: $A^3 - \\text{Tr}(A)A^2 + (M_{11}+M_{22}+M_{33})A - |A|I = O$ ($M_{11}+M_{22}+M_{33} =$ मुख्य $2\\times 2$ उपसारणिकों का योग)।',
            'समरूपता ट्रिक: यदि $B = P^{-1} A P$ (या लांबिक $P$ हेतु $P^T A P$), तो $B^k = P^{-1} A^k P$, $\\text{Tr}(B) = \\text{Tr}(A)$ तथा $|B| = |A|$!'
          ]
        },
        {
          heading: '5. रैखिक समीकरण निकाय ($AX = B$) और क्रैमर नियम',
          points: [
            'असमघात निकाय $AX = B$: यदि $\\Delta = |A| \\neq 0$, तो अद्वितीय हल $X = A^{-1}B$ (क्रैमर: $x_i = \\Delta_i/\\Delta$)।',
            'यदि $\\Delta = 0$ और कम-से-कम एक $\\Delta_i \\neq 0$: कोई हल नहीं (असंगत)।',
            'यदि $\\Delta = \\Delta_1 = \\Delta_2 = \\Delta_3 = 0$: सामान्यतः अनंत हल, पर यदि दो तल समांतर व भिन्न हों (जैसे $x+y+z=1, 2x+2y+2z=5$) तो कोई हल नहीं! पंक्ति विलोपन से जरूर जांचें!',
            'समघात निकाय $AX = O$: सदैव संगत ($X = O$ तुच्छ हल है)। अतुच्छ (अनंत) हल तभी मिलेंगे जब $|A| = 0$।'
          ]
        }
      ],
      formulas: [
        { name: 'सहखंडज सारणिक घात सीढ़ी', expr: '$|\\text{adj } A| = |A|^{n-1}, \\quad |\\text{adj}(\\text{adj } A)| = |A|^{(n-1)^2}, \\quad |\\text{adj}^k A| = |A|^{(n-1)^k}$' },
        { name: 'द्वि-सहखंडज व अदिश सहखंडज', expr: '$\\text{adj}(\\text{adj } A) = |A|^{n-2} A, \\quad \\text{adj}(kA) = k^{n-1}\\text{adj } A$' },
        { name: 'अदिश सारणिक व व्युत्क्रम', expr: '$|kA| = k^n |A|, \\quad A^{-1} = \\frac{\\text{adj } A}{|A|}, \\quad |A^{-1}| = \\frac{1}{|A|}$' },
        { name: 'उत्क्रमण नियम (Reversal Laws)', expr: '$(AB)^T = B^T A^T, \\quad (AB)^{-1} = B^{-1} A^{-1}, \\quad \\text{adj}(AB) = (\\text{adj } B)(\\text{adj } A)$' },
        { name: 'केली-हैमिल्टन ($2\\times 2$)', expr: '$A^2 - \\text{Tr}(A)A + |A|I = O$' },
        { name: 'केली-हैमिल्टन ($3\\times 3$)', expr: '$A^3 - \\text{Tr}(A)A^2 + (M_{11}+M_{22}+M_{33})A - |A|I = O$' },
        { name: 'तुरंत $2\\times 2$ सहखंडज', expr: '$A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\implies \\text{adj } A = \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$' },
        { name: 'सममित + विषम-सममित विभाजन', expr: '$A = \\frac{A + A^T}{2} + \\frac{A - A^T}{2}, \\quad |A_{\\text{skew, odd }n}| = 0$' },
        { name: 'लांबिक व समरूप आव्यूह की घात', expr: '$A^T A = I \\implies |A| = \\pm 1; \\quad B = P^{-1}AP \\implies B^k = P^{-1}A^k P$' },
        { name: 'समघात अतुच्छ हल की शर्त', expr: '$AX = O \\text{ के अशून्य हल} \\iff |A| = 0$' }
      ],
      tricks: [
        'स्टार ट्रिक: 1 सेकंड में $2\\times 2$ सहखंडज — मुख्य विकर्ण $(a \\leftrightarrow d)$ को आपस में बदलें और दूसरे विकर्ण $(b, c)$ के चिह्न पलट दें; $(ad - bc)$ से भाग देने पर सीधा $A^{-1}$ तैयार!',
        'स्टार ट्रिक: ऊपरी त्रिभुजाकार आव्यूह की घात हेतु $A = I + N$ लिखें! $3\\times 3$ में $N^3 = O$ होता है, अतः द्विपद प्रसार सिर्फ 3 पदों में खत्म: $A^n = I + nN + \\frac{n(n-1)}{2}N^2$!',
        'स्टार ट्रिक: $|\\text{adj}(2\\text{adj}(3A^{-1}))|$ जैसे प्रश्नों को हमेशा बाहर से अंदर (Outside-In) एक-एक परत खोलें ($|\\text{adj }X|=|X|^{n-1}$ और $|cX|=c^n|X|$) — घात में कभी गलती नहीं होगी!',
        'स्टार ट्रिक: $(\\alpha, \\beta)$ वाले 3-चर रैखिक निकाय में चार सारणिक निकालने के बजाय गॉस विलोपन से $p\\cdot z = q$ बनाएं! अद्वितीय: $p \\neq 0$; अनंत: $p = 0, q = 0$; कोई हल नहीं: $p = 0, q \\neq 0$ — 2 गुना तेज व जाल-मुक्त!'
      ],
      pyqFocus: [
        'NTA पसंदीदा (लगभग हर शिफ्ट में!): $(\\alpha, \\beta)$ पैरामीटर वाले 3 रैखिक समीकरणों के अनंत हल / कोई हल नहीं की शर्त — $p\\cdot z = q$ बनाकर सीधे हल करें!',
        'NTA पसंदीदा: नेस्टेड सहखंडज सारणिक ($|\\text{adj}(2A)|$, $|\\text{adj}(\\text{adj }A)|$) और $B = P^T A P$, $A = I + N$ या केली-हैमिल्टन से $A^{50}$ निकालना!',
        'NTA जाल (Trap): $|kA| = k^n |A|$ में कोटि $n$ जरूर देखें ($3\\times 3$ पर $k^3$, केवल $k$ नहीं!)। और $\\Delta = \\Delta_1 = \\Delta_2 = \\Delta_3 = 0$ देखकर आँख बंद करके अनंत हल न टिक करें — समांतर तलों की जांच करें!'
      ]
    }
  }
];
