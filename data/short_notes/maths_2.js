// PW JEE Wallah Manzil 2027 One-Shot Short Notes — Mathematics Part 2 (7 Chapters)
// Bilingual (English + Natural JEE Hindi) with KaTeX LaTeX & verified diagram keys.

export const SHORT_NOTES_MATH_2 = [
  // ==================== 1. PROBABILITY ====================
  {
    chapterId: 'math-prob',
    subject: 'maths',
    weight: 1,
    readTime: '6 min',
    teacherStyle: 'Manzil 2027 · Maths (Sachin Sir / Ashish Sir style)',
    youtubeQuery: 'Manzil 2027 Probability JEE Wallah',
    diagrams: [],
    en: {
      title: 'Probability',
      tagline: 'Master Bayes\' Theorem, Conditional Probability & Binomial Distribution — guaranteed 4–8 marks!',
      topics: [
        {
          heading: '1. Sample Space, Classical Probability & Algebra of Events',
          points: [
            'For equally likely outcomes, $P(E) = \\frac{n(E)}{n(S)}$ with $0 \\le P(E) \\le 1$ and $P(E\') = 1 - P(E)$.',
            'Addition Theorem: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$. If $A, B$ are mutually exclusive ($A \\cap B = \\emptyset$), then $P(A \\cup B) = P(A) + P(B)$.',
            'De Morgan\'s Laws: $P(A\' \\cap B\') = P((A \\cup B)\') = 1 - P(A \\cup B)$ and $P(A\' \\cup B\') = 1 - P(A \\cap B)$.',
            'Exactly one of $A, B$ occurs: $P(A \\cap B\') + P(A\' \\cap B) = P(A) + P(B) - 2P(A \\cap B)$.',
            'Odds in favour of $E$ $= \\frac{P(E)}{P(E\')}$; Odds against $E$ $= \\frac{P(E\')}{P(E)}$.'
          ]
        },
        {
          heading: '2. Conditional Probability & Independent Events',
          points: [
            'Conditional probability $P(A|B) = \\frac{P(A \\cap B)}{P(B)}$ ($P(B) > 0$). Think of $B$ as your new, reduced sample space!',
            'Multiplication rule: $P(A \\cap B) = P(A)\\,P(B|A) = P(B)\\,P(A|B)$; extends cleanly to $P(A \\cap B \\cap C) = P(A)\\,P(B|A)\\,P(C|A \\cap B)$.',
            'Independent events: $A$ and $B$ are independent iff $P(A \\cap B) = P(A)\\,P(B)$, meaning $P(A|B) = P(A)$.',
            'If $A, B$ are independent, then $(A, B\')$, $(A\', B)$, and $(A\', B\')$ are automatically independent too.',
            'Trap alert: Three events $A, B, C$ are mutually independent ONLY if pairwise independence holds AND $P(A \\cap B \\cap C) = P(A)P(B)P(C)$.'
          ]
        },
        {
          heading: '3. Total Probability & Bayes\' Theorem (Highest Yield!)',
          points: [
            'If $E_1, E_2, \\dots, E_n$ form a partition (mutually exclusive & exhaustive), then $P(A) = \\sum_{i=1}^{n} P(E_i)\\,P(A|E_i)$ (Law of Total Probability).',
            'Bayes\' Theorem finds "reverse probability" (cause given observed effect): $P(E_k|A) = \\frac{P(E_k)\\,P(A|E_k)}{\\sum_{i=1}^{n} P(E_i)\\,P(A|E_i)}$.',
            'Always draw a quick 2-level tree diagram: Level 1 = choosing bag/coin/machine ($E_i$), Level 2 = observed event ($A$) given $E_i$.',
            'Standard JEE themes: ball transferred from Urn 1 to Urn 2, biased vs fair coin picked randomly, and truth-telling / false-positive medical tests.'
          ]
        },
        {
          heading: '4. Discrete Random Variable, Mean & Variance',
          points: [
            'A probability distribution lists values $x_i$ with probabilities $p_i \\ge 0$ satisfying $\\sum p_i = 1$.',
            'Mean (Expected value): $\\mu = E(X) = \\sum x_i p_i$.',
            'Variance: $\\sigma^2 = \\text{Var}(X) = E(X^2) - [E(X)]^2 = \\sum x_i^2 p_i - \\mu^2$, and $\\text{SD} = \\sqrt{\\text{Var}(X)}$.',
            'Linearity shortcuts: $E(aX + b) = aE(X) + b$ and $\\text{Var}(aX + b) = a^2\\,\\text{Var}(X)$.'
          ]
        },
        {
          heading: '5. Binomial Distribution (Bernoulli Trials)',
          points: [
            'Applies to $n$ independent identical trials with success probability $p$ and failure probability $q = 1 - p$.',
            'Probability of exactly $r$ successes: $P(X = r) = {^nC_r}\\, p^r q^{n-r}$ for $r = 0, 1, \\dots, n$.',
            'Mean $\\mu = np$ and Variance $\\sigma^2 = npq$. Notice that $\\text{Mean} > \\text{Variance}$ ALWAYS (since $0 < q < 1$).',
            'Most probable value (mode) $r$: find $(n+1)p$. If integer, both $r = (n+1)p$ and $r - 1$ are modes; else $r = \\lfloor (n+1)p \\rfloor$.'
          ]
        }
      ],
      formulas: [
        { name: 'Addition Theorem (2 Events)', expr: '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$' },
        { name: 'Addition Theorem (3 Events)', expr: '$P(A \\cup B \\cup C) = \\sum P(A) - \\sum P(A \\cap B) + P(A \\cap B \\cap C)$' },
        { name: 'Conditional Probability', expr: '$P(A|B) = \\frac{P(A \\cap B)}{P(B)}, \\quad P(B) > 0$' },
        { name: 'At Least One (Independent)', expr: '$P(\\text{at least one}) = 1 - P(A_1\')P(A_2\')\\cdots P(A_n\')$' },
        { name: 'Total Probability Theorem', expr: '$P(A) = \\sum_{i=1}^{n} P(E_i)\\,P(A|E_i)$' },
        { name: 'Bayes\' Theorem', expr: '$P(E_k|A) = \\frac{P(E_k)\\,P(A|E_k)}{\\sum_{i=1}^{n} P(E_i)\\,P(A|E_i)}$' },
        { name: 'Mean & Variance of RV', expr: '$\\mu = \\sum x_i p_i, \\quad \\sigma^2 = \\sum x_i^2 p_i - \\mu^2$' },
        { name: 'Binomial PMF', expr: '$P(X = r) = {^nC_r}\\,p^r q^{n-r}, \\quad q = 1 - p$' },
        { name: 'Binomial Mean & Variance', expr: '$\\mu = np, \\quad \\sigma^2 = npq \\implies q = \\frac{\\sigma^2}{\\mu}$' },
        { name: 'Alternating Turns (A Starts)', expr: '$P(A \\text{ wins}) = \\frac{p_A}{1 - q_A q_B}$' }
      ],
      tricks: [
        'Star Trick: For alternating-turn games ($A$ starts, success probs $p_A, p_B$), skip summing the infinite GP — directly use $P(A \\text{ wins}) = \\frac{p_A}{1 - q_A q_B}$!',
        'Star Trick: In Binomial problems giving Mean $\\mu$ and Variance $\\sigma^2$ (or $\\mu + \\sigma^2$), instantly divide $q = \\frac{\\sigma^2}{\\mu}$, get $p = 1 - q$, then $n = \\frac{\\mu}{p}$.',
        'Star Trick: In Bayes\' Theorem, write branch weights $w_i = P(E_i)P(A|E_i)$ and cancel any common denominator before summing — $P(E_k|A) = \\frac{w_k}{\\sum w_i}$ cuts arithmetic errors to zero!',
        'Star Trick: For "at least one" or "problem is solved", ALWAYS use complement $1 - P(\\text{none succeeds})$ — turns 7 cases into 1 multiplication!'
      ],
      pyqFocus: [
        'Bayes\' Theorem with 2–3 urns (including ball transfer from Box 1 to Box 2) and truth-speaking / die-reporting puzzles appear almost every second JEE Main shift.',
        'Binomial distribution numerical questions: finding $n, p$ from mean + variance equations and then computing $P(X \\le 2)$ or $P(X \\ge 1)$.',
        'Common NTA trap: Confusing "mutually exclusive" ($P(A \\cap B) = 0$) with "independent" ($P(A \\cap B) = P(A)P(B)$) — two non-zero probability events can NEVER be both!'
      ]
    },
    hi: {
      title: 'प्रायिकता (Probability)',
      tagline: 'बेज़ प्रमेय (Bayes\' Theorem), सप्रतिबंध प्रायिकता और द्विपद बंटन में महारत — 4–8 अंक पक्के!',
      topics: [
        {
          heading: '1. प्रतिदर्श समष्टि (Sample Space) और घटनाओं का बीजगणित',
          points: [
            'समसंभावी परिणामों के लिए $P(E) = \\frac{n(E)}{n(S)}$, जहाँ $0 \\le P(E) \\le 1$ और पूरक घटना $P(E\') = 1 - P(E)$।',
            'योग प्रमेय: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$। यदि $A, B$ परस्पर अपवर्जी ($A \\cap B = \\emptyset$) हों, तो $P(A \\cup B) = P(A) + P(B)$।',
            'डी-मॉर्गन नियम: $P(A\' \\cap B\') = 1 - P(A \\cup B)$ तथा $P(A\' \\cup B\') = 1 - P(A \\cap B)$।',
            'ठीक एक घटना घटित होने की प्रायिकता: $P(A \\cap B\') + P(A\' \\cap B) = P(A) + P(B) - 2P(A \\cap B)$।',
            'अनुकूल संयोगानुपात (Odds in favour) $= \\frac{P(E)}{P(E\')}$; प्रतिकूल संयोगानुपात (Odds against) $= \\frac{P(E\')}{P(E)}$।'
          ]
        },
        {
          heading: '2. सप्रतिबंध प्रायिकता (Conditional Probability) और स्वतंत्र घटनाएँ',
          points: [
            'सप्रतिबंध प्रायिकता: $P(A|B) = \\frac{P(A \\cap B)}{P(B)}$ ($P(B) > 0$)। इसे ऐसे समझें कि अब घटना $B$ ही आपकी नई प्रतिदर्श समष्टि है!',
            'गुणन नियम: $P(A \\cap B) = P(A)\\,P(B|A) = P(B)\\,P(A|B)$ तथा $P(A \\cap B \\cap C) = P(A)\\,P(B|A)\\,P(C|A \\cap B)$।',
            'स्वतंत्र घटनाएँ (Independent Events): $P(A \\cap B) = P(A)\\,P(B)$, अर्थात $P(A|B) = P(A)$।',
            'यदि $A, B$ स्वतंत्र हों, तो $(A, B\')$, $(A\', B)$ और $(A\', B\')$ भी स्वतः स्वतंत्र होते हैं।',
            'सावधानी: तीन घटनाएँ $A, B, C$ परस्पर स्वतंत्र तभी होंगी जब युग्मशः स्वतंत्रता के साथ $P(A \\cap B \\cap C) = P(A)P(B)P(C)$ भी संतुष्ट हो।'
          ]
        },
        {
          heading: '3. संपूर्ण प्रायिकता और बेज़ प्रमेय (Bayes\' Theorem — सबसे महत्वपूर्ण!)',
          points: [
            'यदि $E_1, E_2, \\dots, E_n$ प्रतिदर्श समष्टि का विभाजन करें, तो संपूर्ण प्रायिकता $P(A) = \\sum_{i=1}^{n} P(E_i)\\,P(A|E_i)$।',
            'बेज़ प्रमेय ("उल्टी प्रायिकता" — परिणाम ज्ञात होने पर कारण की प्रायिकता): $P(E_k|A) = \\frac{P(E_k)\\,P(A|E_k)}{\\sum_{i=1}^{n} P(E_i)\\,P(A|E_i)}$।',
            'हमेशा 2-स्तरीय ट्री डायग्राम (Tree Diagram) बनाएँ: स्तर 1 = थैला/सिक्का चुनना ($E_i$), स्तर 2 = प्रेक्षित घटना ($A$)।',
            'प्रमुख JEE प्रश्न: एक थैले से दूसरे थैले में गेंद स्थानांतरित करना, पक्षपाती बनाम निष्पक्ष सिक्का, और सच बोलने वाले व्यक्ति के सवाल।'
          ]
        },
        {
          heading: '4. असतत यादृच्छिक चर (Random Variable), माध्य और प्रसरण',
          points: [
            'प्रायिकता बंटन में सभी $p_i \\ge 0$ और $\\sum p_i = 1$ होना अनिवार्य है।',
            'माध्य (प्रत्याशा): $\\mu = E(X) = \\sum x_i p_i$।',
            'प्रसरण (Variance): $\\sigma^2 = \\text{Var}(X) = E(X^2) - [E(X)]^2 = \\sum x_i^2 p_i - \\mu^2$ और मानक विचलन $\\text{SD} = \\sqrt{\\text{Var}(X)}$।',
            'रैखिक गुणधर्म: $E(aX + b) = aE(X) + b$ तथा $\\text{Var}(aX + b) = a^2\\,\\text{Var}(X)$।'
          ]
        },
        {
          heading: '5. द्विपद बंटन (Binomial Distribution — बर्नौली परीक्षण)',
          points: [
            '$n$ स्वतंत्र और एकसमान परीक्षणों में सफलता की प्रायिकता $p$ और असफलता की $q = 1 - p$ हो।',
            'ठीक $r$ सफलताओं की प्रायिकता: $P(X = r) = {^nC_r}\\,p^r q^{n-r}$, ($r = 0, 1, \\dots, n$)।',
            'माध्य $\\mu = np$ और प्रसरण $\\sigma^2 = npq$। ध्यान दें कि हमेशा माध्य $>$ प्रसरण ($\\mu > \\sigma^2$, क्योंकि $0 < q < 1$) होता है।',
            'सर्वाधिक संभावित मान (बहुलक) $r$: $(n+1)p$ निकालें; यदि यह पूर्णांक हो तो $(n+1)p$ और $(n+1)p - 1$ दोनों बहुलक हैं, अन्यथा $\\lfloor (n+1)p \\rfloor$।'
          ]
        }
      ],
      formulas: [
        { name: 'योग प्रमेय (2 घटनाएँ)', expr: '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$' },
        { name: 'योग प्रमेय (3 घटनाएँ)', expr: '$P(A \\cup B \\cup C) = \\sum P(A) - \\sum P(A \\cap B) + P(A \\cap B \\cap C)$' },
        { name: 'सप्रतिबंध प्रायिकता', expr: '$P(A|B) = \\frac{P(A \\cap B)}{P(B)}, \\quad P(B) > 0$' },
        { name: 'कम से कम एक घटना (स्वतंत्र)', expr: '$P(\\text{at least one}) = 1 - P(A_1\')P(A_2\')\\cdots P(A_n\')$' },
        { name: 'संपूर्ण प्रायिकता प्रमेय', expr: '$P(A) = \\sum_{i=1}^{n} P(E_i)\\,P(A|E_i)$' },
        { name: 'बेज़ प्रमेय (Bayes\' Theorem)', expr: '$P(E_k|A) = \\frac{P(E_k)\\,P(A|E_k)}{\\sum_{i=1}^{n} P(E_i)\\,P(A|E_i)}$' },
        { name: 'यादृच्छिक चर का माध्य व प्रसरण', expr: '$\\mu = \\sum x_i p_i, \\quad \\sigma^2 = \\sum x_i^2 p_i - \\mu^2$' },
        { name: 'द्विपद प्रायिकता सूत्र', expr: '$P(X = r) = {^nC_r}\\,p^r q^{n-r}, \\quad q = 1 - p$' },
        { name: 'द्विपद माध्य व प्रसरण', expr: '$\\mu = np, \\quad \\sigma^2 = npq \\implies q = \\frac{\\sigma^2}{\\mu}$' },
        { name: 'बारी-बारी खेल (A शुरू करे)', expr: '$P(A \\text{ wins}) = \\frac{p_A}{1 - q_A q_B}$' }
      ],
      tricks: [
        'स्टार ट्रिक: बारी-बारी वाले खेल में (जब $A$ पहले खेले, सफलता प्रायिकता $p_A, p_B$), अनंत GP जोड़ने के बजाय सीधे $P(A \\text{ wins}) = \\frac{p_A}{1 - q_A q_B}$ लगाएँ!',
        'स्टार ट्रिक: द्विपद बंटन में जब माध्य $\\mu$ और प्रसरण $\\sigma^2$ दिए हों, तो तुरंत $q = \\frac{\\sigma^2}{\\mu}$, $p = 1 - q$ और $n = \\frac{\\mu}{p}$ निकाल लें।',
        'स्टार ट्रिक: बेज़ प्रमेय में $w_i = P(E_i)P(A|E_i)$ लिखकर समान हर (denominator) काट दें — फिर $P(E_k|A) = \\frac{w_k}{\\sum w_i}$ से गणना बेहद आसान हो जाती है!',
        'स्टार ट्रिक: "कम से कम एक" या "प्रश्न हल हो जाए" वाले सवालों में हमेशा पूरक सूत्र $1 - P(\\text{none})$ का उपयोग करें!'
      ],
      pyqFocus: [
        '2–3 थैलों (गेंद स्थानांतरण सहित) और सच बोलने वाले प्रश्नों पर आधारित बेज़ प्रमेय लगभग हर दूसरी JEE Main शिफ्ट में पूछा जाता है।',
        'द्विपद बंटन में माध्य और प्रसरण से $n, p$ निकालकर $P(X \\le 2)$ या $P(X \\ge 1)$ ज्ञात करने वाले न्यूमेरिकल प्रश्न।',
        'NTA ट्रैप: "परस्पर अपवर्जी" ($P(A \\cap B)=0$) और "स्वतंत्र" ($P(A \\cap B)=P(A)P(B)$) को एक न समझें — अशून्य प्रायिकता वाली दो घटनाएँ कभी दोनों एक साथ नहीं हो सकतीं!'
      ]
    }
  },

  // ==================== 2. STATISTICS ====================
  {
    chapterId: 'math-stats',
    subject: 'maths',
    weight: 1,
    readTime: '5 min',
    teacherStyle: 'Manzil 2027 · Maths (Sachin Sir / Ashish Sir style)',
    youtubeQuery: 'Manzil 2027 Statistics JEE Wallah',
    diagrams: ['math-normal-dist'],
    en: {
      title: 'Statistics (Mean, Variance & SD)',
      tagline: '1 guaranteed 4-mark question in every JEE Main shift — pure formula & algebra speed game!',
      topics: [
        {
          heading: '1. Measures of Central Tendency (Mean, Median, Mode)',
          points: [
            'Arithmetic Mean: $\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n} x_i$ (ungrouped) and $\\bar{x} = \\frac{\\sum f_i x_i}{\\sum f_i}$ (frequency data). Key property: $\\sum (x_i - \\bar{x}) = 0$.',
            'Median ($M$): middle term after sorting data in ascending order — $\\left(\\frac{n+1}{2}\\right)^{\\text{th}}$ term for odd $n$, average of $\\left(\\frac{n}{2}\\right)^{\\text{th}}$ and $\\left(\\frac{n}{2}+1\\right)^{\\text{th}}$ terms for even $n$.',
            'For grouped continuous data: $M = L + \\left(\\frac{N/2 - cf}{f}\\right)h$, where $L$ is lower limit of median class and $cf$ is cumulative frequency preceding it.',
            'Mode = most frequent value; empirical relation for moderately skewed data: $\\text{Mode} \\approx 3\\,\\text{Median} - 2\\,\\text{Mean}$.'
          ]
        },
        {
          heading: '2. Mean Deviation (MD) About Mean & Median',
          points: [
            'Mean Deviation about a value $A$: $\\text{MD}(A) = \\frac{1}{n}\\sum_{i=1}^{n} |x_i - A|$ (or $\\frac{1}{N}\\sum f_i |x_i - A|$ for frequency tables).',
            'Minimum Property (JEE Classic): The sum $\\sum_{i=1}^{n} |x_i - A|$ — and hence $\\text{MD}(A)$ — is MINIMUM when $A = \\text{Median}$!',
            'Mean Deviation ignores sign via modulus, so it is unaffected by adding a constant $b$, and scales by $|a|$ when data is multiplied by $a$.'
          ]
        },
        {
          heading: '3. Variance ($\\sigma^2$), Standard Deviation ($\\sigma$) & CV',
          points: [
            'Variance measures squared spread around the mean: $\\sigma^2 = \\frac{1}{n}\\sum_{i=1}^{n}(x_i - \\bar{x})^2 = \\frac{1}{n}\\sum_{i=1}^{n} x_i^2 - (\\bar{x})^2$.',
            'Standard Deviation: $\\sigma = \\sqrt{\\sigma^2} \\ge 0$. Note that $\\sigma = 0$ iff all observations are identical.',
            'Minimum Property: $\\sum_{i=1}^{n}(x_i - A)^2$ is MINIMUM when $A = \\bar{x}$ (Arithmetic Mean)!',
            'Coefficient of Variation: $\\text{CV} = \\frac{\\sigma}{\\bar{x}} \\times 100$. Smaller CV means more consistent (less variable) dataset.'
          ]
        },
        {
          heading: '4. Change of Origin & Scale + Combined Variance (NTA Favourite!)',
          points: [
            'If every observation transforms as $y_i = ax_i + b$: New Mean $\\bar{y} = a\\bar{x} + b$, New SD $\\sigma_y = |a|\\sigma_x$, New Variance $\\sigma_y^2 = a^2\\sigma_x^2$.',
            'Crucial insight: Adding or subtracting a constant $b$ (change of origin) NEVER changes Variance, SD, or Mean Deviation!',
            'Combined Mean of two groups $(n_1, \\bar{x}_1, \\sigma_1^2)$ and $(n_2, \\bar{x}_2, \\sigma_2^2)$: $\\bar{x}_{12} = \\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}$.',
            'Combined Variance: $\\sigma_{12}^2 = \\frac{n_1(\\sigma_1^2 + d_1^2) + n_2(\\sigma_2^2 + d_2^2)}{n_1 + n_2}$, where $d_1 = \\bar{x}_1 - \\bar{x}_{12}$ and $d_2 = \\bar{x}_2 - \\bar{x}_{12}$.'
          ]
        }
      ],
      formulas: [
        { name: 'Arithmetic Mean', expr: '$\\bar{x} = \\frac{\\sum_{i=1}^{n} x_i}{n} \\quad \\text{or} \\quad \\frac{\\sum f_i x_i}{\\sum f_i}$' },
        { name: 'Variance (Computational Form)', expr: '$\\sigma^2 = \\frac{1}{n}\\sum_{i=1}^{n} x_i^2 - (\\bar{x})^2$' },
        { name: 'Standard Deviation & CV', expr: '$\\sigma = \\sqrt{\\sigma^2}, \\quad \\text{CV} = \\frac{\\sigma}{\\bar{x}} \\times 100$' },
        { name: 'Mean Deviation about A', expr: '$\\text{MD}(A) = \\frac{1}{n}\\sum_{i=1}^{n} |x_i - A| \\quad (\\text{min at } A = \\text{Median})$' },
        { name: 'Linear Transformation (y = ax + b)', expr: '$\\bar{y} = a\\bar{x} + b, \\quad \\sigma_y = |a|\\sigma_x, \\quad \\sigma_y^2 = a^2\\sigma_x^2$' },
        { name: 'Combined Mean', expr: '$\\bar{x}_{12} = \\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}$' },
        { name: 'Combined Variance', expr: '$\\sigma_{12}^2 = \\frac{n_1(\\sigma_1^2 + d_1^2) + n_2(\\sigma_2^2 + d_2^2)}{n_1 + n_2}, \\quad d_i = \\bar{x}_i - \\bar{x}_{12}$' },
        { name: 'Variance of First n Natural Numbers', expr: '$\\sigma^2(1, 2, \\dots, n) = \\frac{n^2 - 1}{12}$' },
        { name: 'Variance of Any n-Term AP', expr: '$\\sigma^2(a, a+d, \\dots, a+(n-1)d) = \\frac{n^2 - 1}{12}\\,d^2$' }
      ],
      tricks: [
        'Star Trick: Any $n$-term Arithmetic Progression with common difference $d$ has $\\sigma^2 = \\frac{n^2 - 1}{12}d^2$ — completely independent of first term $a$! Cracks odd/even/AP variance PYQs in 5 seconds!',
        'Star Trick: For "wrong observation corrected" PYQs, update $\\sum x_{\\text{new}} = \\sum x_{\\text{old}} - x_{\\text{wrong}} + x_{\\text{right}}$ and $\\sum x_{\\text{new}}^2 = \\sum x_{\\text{old}}^2 - x_{\\text{wrong}}^2 + x_{\\text{right}}^2$, then apply $\\sigma_{\\text{new}}^2 = \\frac{\\sum x_{\\text{new}}^2}{n} - \\bar{x}_{\\text{new}}^2$.',
        'Star Trick: For "2 missing observations $a, b$" PYQs, get $a + b$ from $\\sum x_i = n\\bar{x}$ and $a^2 + b^2$ from $\\sum x_i^2 = n(\\sigma^2 + \\bar{x}^2)$, then use $(a - b)^2 = 2(a^2 + b^2) - (a + b)^2$!',
        'Star Trick: When given large numbers like $201, 204, 207, 210$, subtract $200$ from every value first — Variance and SD stay 100% unchanged and arithmetic becomes tiny!'
      ],
      pyqFocus: [
        'Finding 2 missing observations ($a, b$) or correcting wrongly read / omitted observations using $\\sum x_i$ and $\\sum x_i^2$ — the single most repeated JEE Main Statistics pattern.',
        'Combined variance of two subgroups (e.g., boys & girls, or splitting $n$ observations into two sets) using $\\sigma_{12}^2 = \\frac{n_1(\\sigma_1^2+d_1^2)+n_2(\\sigma_2^2+d_2^2)}{n_1+n_2}$.',
        'Common NTA trap: Forgetting to square $a$ in $\\sigma_y^2 = a^2\\sigma_x^2$ (or forgetting $|a|$ when $a < 0$ in SD: $\\sigma_y = |a|\\sigma_x > 0$!).'
      ]
    },
    hi: {
      title: 'सांख्यिकी (माध्य, प्रसरण और मानक विचलन)',
      tagline: 'हर JEE Main शिफ्ट में 1 पक्का 4-अंक का सवाल — शुद्ध सूत्र और तेज गणना का खेल!',
      topics: [
        {
          heading: '1. केंद्रीय प्रवृत्ति की माप (माध्य, माध्यिका, बहुलक)',
          points: [
            'समांतर माध्य (Mean): $\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n} x_i$ (अवर्गीकृत) और $\\bar{x} = \\frac{\\sum f_i x_i}{\\sum f_i}$ (बारंबारता बंटन)। मुख्य गुण: $\\sum (x_i - \\bar{x}) = 0$।',
            'माध्यिका (Median $M$): आँकड़ों को आरोही क्रम में सजाकर बीच का मान — विषम $n$ के लिए $\\left(\\frac{n+1}{2}\\right)$वाँ पद, सम $n$ के लिए मध्य दो पदों का औसत।',
            'वर्गीकृत सतत आँकड़ों के लिए: $M = L + \\left(\\frac{N/2 - cf}{f}\\right)h$, जहाँ $L$ माध्यिका वर्ग की निम्न सीमा और $cf$ पूर्व संचयी बारंबारता है।',
            'बहुलक (Mode) = सर्वाधिक बारंबारता वाला मान; आनुभविक संबंध: बहुलक $\\approx 3\\times$ माध्यिका $-\\;2\\times$ माध्य ($\\text{Mode} \\approx 3\\,\\text{Median} - 2\\,\\text{Mean}$)।'
          ]
        },
        {
          heading: '2. माध्य विचलन (Mean Deviation — माध्य व माध्यिका के सापेक्ष)',
          points: [
            'किसी मान $A$ के सापेक्ष माध्य विचलन: $\\text{MD}(A) = \\frac{1}{n}\\sum_{i=1}^{n} |x_i - A|$ (या बारंबारता के लिए $\\frac{1}{N}\\sum f_i |x_i - A|$)।',
            'न्यूनतम गुणधर्म (JEE फेवरेट): $\\sum_{i=1}^{n} |x_i - A|$ और $\\text{MD}(A)$ का मान न्यूनतम तब होता है जब $A =$ माध्यिका ($\\text{Median}$) हो!',
            'आँकड़ों में अचर $b$ जोड़ने से MD नहीं बदलता, जबकि $a$ से गुणा करने पर MD $|a|$ गुना हो जाता है।'
          ]
        },
        {
          heading: '3. प्रसरण ($\\sigma^2$), मानक विचलन ($\\sigma$) और विचरण गुणांक (CV)',
          points: [
            'प्रसरण (Variance): $\\sigma^2 = \\frac{1}{n}\\sum_{i=1}^{n}(x_i - \\bar{x})^2 = \\frac{1}{n}\\sum_{i=1}^{n} x_i^2 - (\\bar{x})^2$।',
            'मानक विचलन (Standard Deviation): $\\sigma = \\sqrt{\\sigma^2} \\ge 0$। यदि सभी प्रेक्षण समान हों तो $\\sigma = 0$।',
            'न्यूनतम गुणधर्म: $\\sum_{i=1}^{n}(x_i - A)^2$ का मान न्यूनतम तब होता है जब $A = \\bar{x}$ (माध्य) हो!',
            'विचरण गुणांक: $\\text{CV} = \\frac{\\sigma}{\\bar{x}} \\times 100$। कम CV का अर्थ है अधिक संगत (consistent) आँकड़े।'
          ]
        },
        {
          heading: '4. मूल-बिंदु व पैमाना परिवर्तन तथा संयुक्त प्रसरण (NTA फेवरेट!)',
          points: [
            'यदि प्रत्येक प्रेक्षण $y_i = ax_i + b$ हो: नया माध्य $\\bar{y} = a\\bar{x} + b$, नया SD $\\sigma_y = |a|\\sigma_x$, और नया प्रसरण $\\sigma_y^2 = a^2\\sigma_x^2$।',
            'अहम बात: कोई अचर $b$ जोड़ने या घटाने से प्रसरण, SD और MD में कोई परिवर्तन नहीं होता!',
            'दो समूहों $(n_1, \\bar{x}_1, \\sigma_1^2)$ व $(n_2, \\bar{x}_2, \\sigma_2^2)$ का संयुक्त माध्य: $\\bar{x}_{12} = \\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}$।',
            'संयुक्त प्रसरण: $\\sigma_{12}^2 = \\frac{n_1(\\sigma_1^2 + d_1^2) + n_2(\\sigma_2^2 + d_2^2)}{n_1 + n_2}$, जहाँ $d_1 = \\bar{x}_1 - \\bar{x}_{12}$ और $d_2 = \\bar{x}_2 - \\bar{x}_{12}$।'
          ]
        }
      ],
      formulas: [
        { name: 'समांतर माध्य (Mean)', expr: '$\\bar{x} = \\frac{\\sum_{i=1}^{n} x_i}{n} \\quad \\text{or} \\quad \\frac{\\sum f_i x_i}{\\sum f_i}$' },
        { name: 'प्रसरण (गणना सूत्र)', expr: '$\\sigma^2 = \\frac{1}{n}\\sum_{i=1}^{n} x_i^2 - (\\bar{x})^2$' },
        { name: 'मानक विचलन व विचरण गुणांक', expr: '$\\sigma = \\sqrt{\\sigma^2}, \\quad \\text{CV} = \\frac{\\sigma}{\\bar{x}} \\times 100$' },
        { name: 'A के सापेक्ष माध्य विचलन', expr: '$\\text{MD}(A) = \\frac{1}{n}\\sum_{i=1}^{n} |x_i - A| \\quad (\\text{min at } A = \\text{Median})$' },
        { name: 'रैखिक रूपांतरण (y = ax + b)', expr: '$\\bar{y} = a\\bar{x} + b, \\quad \\sigma_y = |a|\\sigma_x, \\quad \\sigma_y^2 = a^2\\sigma_x^2$' },
        { name: 'संयुक्त माध्य', expr: '$\\bar{x}_{12} = \\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}$' },
        { name: 'संयुक्त प्रसरण', expr: '$\\sigma_{12}^2 = \\frac{n_1(\\sigma_1^2 + d_1^2) + n_2(\\sigma_2^2 + d_2^2)}{n_1 + n_2}, \\quad d_i = \\bar{x}_i - \\bar{x}_{12}$' },
        { name: 'प्रथम n प्राकृत संख्याओं का प्रसरण', expr: '$\\sigma^2(1, 2, \\dots, n) = \\frac{n^2 - 1}{12}$' },
        { name: 'किसी n-पद वाली AP का प्रसरण', expr: '$\\sigma^2(a, a+d, \\dots, a+(n-1)d) = \\frac{n^2 - 1}{12}\\,d^2$' }
      ],
      tricks: [
        'स्टार ट्रिक: सार्वअंतर $d$ वाली किसी भी $n$-पद AP का प्रसरण $\\sigma^2 = \\frac{n^2 - 1}{12}d^2$ होता है — प्रथम पद $a$ पर बिल्कुल निर्भर नहीं! सम/विषम संख्याओं के सवाल 5 सेकंड में हल!',
        'स्टार ट्रिक: "गलत प्रेक्षण सुधार" वाले सवालों में $\\sum x_{\\text{new}} = \\sum x_{\\text{old}} - x_{\\text{wrong}} + x_{\\text{right}}$ और $\\sum x_{\\text{new}}^2 = \\sum x_{\\text{old}}^2 - x_{\\text{wrong}}^2 + x_{\\text{right}}^2$ निकालकर सीधे नया प्रसरण ज्ञात करें।',
        'स्टार ट्रिक: "2 अज्ञात प्रेक्षण $a, b$" वाले सवालों में $\\sum x_i = n\\bar{x}$ से $a+b$ और $\\sum x_i^2 = n(\\sigma^2 + \\bar{x}^2)$ से $a^2+b^2$ पाएँ, फिर $(a-b)^2 = 2(a^2+b^2)-(a+b)^2$ लगाएँ!',
        'स्टार ट्रिक: बड़ी संख्याएँ ($201, 204, 207, 210$) दिखें तो सबमें से $200$ घटा दें — प्रसरण और SD बिल्कुल नहीं बदलेंगे और गणना छोटी हो जाएगी!'
      ],
      pyqFocus: [
        '$\\sum x_i$ और $\\sum x_i^2$ की मदद से 2 अज्ञात प्रेक्षण ($a, b$) निकालना या गलत पढ़े गए प्रेक्षण को सुधारना — JEE Main सांख्यिकी का सबसे प्रमुख पैटर्न।',
        'दो उप-समूहों का संयुक्त प्रसरण निकालना ($\\sigma_{12}^2 = \\frac{n_1(\\sigma_1^2+d_1^2)+n_2(\\sigma_2^2+d_2^2)}{n_1+n_2}$)।',
        'NTA ट्रैप: $\\sigma_y^2 = a^2\\sigma_x^2$ में $a^2$ भूलना या $a < 0$ होने पर SD को ऋणात्मक लिख देना (ध्यान रखें: $\\sigma_y = |a|\\sigma_x > 0$ हमेशा धनात्मक होता है!)।'
      ]
    }
  },

  // ==================== 3. TRIGONOMETRY & ITF ====================
  {
    chapterId: 'math-trig',
    subject: 'maths',
    weight: 2,
    readTime: '7 min',
    teacherStyle: 'Manzil 2027 · Maths (Sachin Sir / Ashish Sir style)',
    youtubeQuery: 'Manzil 2027 Trigonometry Inverse Trig JEE Wallah',
    diagrams: ['math-itf-graphs'],
    en: {
      title: 'Trigonometry & Inverse Trig Functions',
      tagline: 'The backbone of entire JEE Calculus & Coordinate Geometry — nail identities, equations & ITF principal branches!',
      topics: [
        {
          heading: '1. Compound, Multiple & Transformation Identities',
          points: [
            'Compound angles: $\\sin(A \\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B$; $\\cos(A \\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B$; $\\tan(A \\pm B) = \\frac{\\tan A \\pm \\tan B}{1 \\mp \\tan A\\tan B}$.',
            'Double angles: $\\sin 2\\theta = 2\\sin\\theta\\cos\\theta = \\frac{2\\tan\\theta}{1+\\tan^2\\theta}$; $\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta = \\frac{1-\\tan^2\\theta}{1+\\tan^2\\theta}$.',
            'Triple angles: $\\sin 3\\theta = 3\\sin\\theta - 4\\sin^3\\theta$ and $\\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta$.',
            'C–D formulas: $\\sin C + \\sin D = 2\\sin\\frac{C+D}{2}\\cos\\frac{C-D}{2}$, $\\cos C + \\cos D = 2\\cos\\frac{C+D}{2}\\cos\\frac{C-D}{2}$, $\\cos C - \\cos D = -2\\sin\\frac{C+D}{2}\\sin\\frac{C-D}{2}$.',
            'Must-know angles: $\\sin 18^\\circ = \\cos 72^\\circ = \\frac{\\sqrt{5}-1}{4}$, $\\cos 36^\\circ = \\sin 54^\\circ = \\frac{\\sqrt{5}+1}{4}$, $\\tan 15^\\circ = 2 - \\sqrt{3}$, $\\tan 75^\\circ = 2 + \\sqrt{3}$.'
          ]
        },
        {
          heading: '2. Range, Extremes & Standard Series',
          points: [
            'For any real $\\theta$, $-\\sqrt{a^2+b^2} \\le a\\sin\\theta + b\\cos\\theta \\le \\sqrt{a^2+b^2}$.',
            'Cosine product series: $\\cos\\theta\\cos 2\\theta\\cos 4\\theta\\cdots\\cos(2^{n-1}\\theta) = \\frac{\\sin(2^n\\theta)}{2^n\\sin\\theta}$ (multiply & divide by $2\\sin\\theta$).',
            'Magic $60^\\circ \\pm \\theta$ identities: $\\sin\\theta\\sin(60^\\circ-\\theta)\\sin(60^\\circ+\\theta) = \\frac{1}{4}\\sin 3\\theta$, $\\cos\\theta\\cos(60^\\circ-\\theta)\\cos(60^\\circ+\\theta) = \\frac{1}{4}\\cos 3\\theta$, $\\tan\\theta\\tan(60^\\circ-\\theta)\\tan(60^\\circ+\\theta) = \\tan 3\\theta$.',
            'Conditional identity: If $A + B + C = \\pi$, then $\\tan A + \\tan B + \\tan C = \\tan A\\tan B\\tan C$.'
          ]
        },
        {
          heading: '3. Trigonometric Equations (General & Principal Solutions)',
          points: [
            '$\\sin\\theta = \\sin\\alpha \\implies \\theta = n\\pi + (-1)^n\\alpha$; $\\cos\\theta = \\cos\\alpha \\implies \\theta = 2n\\pi \\pm \\alpha$; $\\tan\\theta = \\tan\\alpha \\implies \\theta = n\\pi + \\alpha$ ($n \\in \\mathbb{Z}$).',
            'Squared shortcut: $\\sin^2\\theta = \\sin^2\\alpha$, $\\cos^2\\theta = \\cos^2\\alpha$, or $\\tan^2\\theta = \\tan^2\\alpha$ ALL give the same solution $\\theta = n\\pi \\pm \\alpha$!',
            'Golden rule: NEVER cancel a variable factor like $\\sin x$ (you lose roots!), and ALWAYS check final roots in the original equation if you squared or used $\\tan x / \\sec x$ (avoid $\\cos x = 0$).'
          ]
        },
        {
          heading: '4. ITF Principal Value Branches & Fundamental Properties',
          points: [
            'Strict Principal Ranges (memorize cold!): $\\sin^{-1}x \\in [-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$, $\\tan^{-1}x \\in (-\\frac{\\pi}{2}, \\frac{\\pi}{2})$, $\\csc^{-1}x \\in [-\\frac{\\pi}{2}, \\frac{\\pi}{2}] \\setminus \\{0\\}$.',
            '$\\cos^{-1}x \\in [0, \\pi]$, $\\cot^{-1}x \\in (0, \\pi)$, $\\sec^{-1}x \\in [0, \\pi] \\setminus \\{\\frac{\\pi}{2}\\}$. Notice: $\\cos^{-1}, \\cot^{-1}, \\sec^{-1}$ are NEVER negative!',
            'Negative argument rule: $\\sin^{-1}(-x) = -\\sin^{-1}x$, $\\tan^{-1}(-x) = -\\tan^{-1}x$, $\\csc^{-1}(-x) = -\\csc^{-1}x$; whereas $\\cos^{-1}(-x) = \\pi - \\cos^{-1}x$, $\\cot^{-1}(-x) = \\pi - \\cot^{-1}x$, $\\sec^{-1}(-x) = \\pi - \\sec^{-1}x$.',
            'Complementary pairs: $\\sin^{-1}x + \\cos^{-1}x = \\frac{\\pi}{2}$ ($|x|\\le 1$), $\\tan^{-1}x + \\cot^{-1}x = \\frac{\\pi}{2}$ ($x \\in \\mathbb{R}$), $\\sec^{-1}x + \\csc^{-1}x = \\frac{\\pi}{2}$ ($|x|\\ge 1$).'
          ]
        },
        {
          heading: '5. ITF Sum Formulas, Graphs & Telescoping Series',
          points: [
            '$\\tan^{-1}x + \\tan^{-1}y = \\tan^{-1}\\!\\left(\\frac{x+y}{1-xy}\\right)$ if $xy < 1$; ADD $\\pi$ if $x > 0, y > 0, xy > 1$; SUBTRACT $\\pi$ if $x < 0, y < 0, xy > 1$.',
            '$\\tan^{-1}x - \\tan^{-1}y = \\tan^{-1}\\!\\left(\\frac{x-y}{1+xy}\\right)$ whenever $xy > -1$ (works for ALL positive $x, y$!).',
            'Reciprocal identity: $\\tan^{-1}\\!\\left(\\frac{1}{x}\\right) = \\cot^{-1}x$ if $x > 0$, but equals $\\cot^{-1}x - \\pi$ if $x < 0$!',
            'Telescoping ITF series: Express each term as $\\tan^{-1}\\!\\left(\\frac{b_r - a_r}{1 + a_r b_r}\\right) = \\tan^{-1}b_r - \\tan^{-1}a_r$ so adjacent terms cancel cleanly.'
          ]
        }
      ],
      formulas: [
        { name: 'Double Angle (Cosine)', expr: '$\\cos 2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta = \\frac{1 - \\tan^2\\theta}{1 + \\tan^2\\theta}$' },
        { name: 'Triple Angle Identities', expr: '$\\sin 3\\theta = 3\\sin\\theta - 4\\sin^3\\theta, \\quad \\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta$' },
        { name: 'Magic 60° ± θ Trio', expr: '$\\sin\\theta\\sin(60^\\circ-\\theta)\\sin(60^\\circ+\\theta) = \\frac{1}{4}\\sin 3\\theta$' },
        { name: 'Range of a sinθ + b cosθ', expr: '$-\\sqrt{a^2 + b^2} \\le a\\sin\\theta + b\\cos\\theta \\le \\sqrt{a^2 + b^2}$' },
        { name: 'Cosine Product Series', expr: '$\\prod_{k=0}^{n-1} \\cos(2^k\\theta) = \\frac{\\sin(2^n\\theta)}{2^n\\sin\\theta}$' },
        { name: 'General Solutions', expr: '$\\sin\\theta=\\sin\\alpha \\Rightarrow n\\pi+(-1)^n\\alpha; \\; \\cos\\theta=\\cos\\alpha \\Rightarrow 2n\\pi\\pm\\alpha$' },
        { name: 'Complementary ITF Identities', expr: '$\\sin^{-1}x + \\cos^{-1}x = \\frac{\\pi}{2}, \\quad \\tan^{-1}x + \\cot^{-1}x = \\frac{\\pi}{2}$' },
        { name: 'Sum of Two arctan (x, y > 0)', expr: '$\\tan^{-1}x + \\tan^{-1}y = \\begin{cases} \\tan^{-1}\\frac{x+y}{1-xy}, & xy < 1 \\\\ \\pi + \\tan^{-1}\\frac{x+y}{1-xy}, & xy > 1 \\end{cases}$' },
        { name: 'Difference of Two arctan', expr: '$\\tan^{-1}x - \\tan^{-1}y = \\tan^{-1}\\!\\left(\\frac{x - y}{1 + xy}\\right) \\quad (xy > -1)$' },
        { name: '2 arctan x Master Formula', expr: '$2\\tan^{-1}x = \\sin^{-1}\\!\\left(\\frac{2x}{1+x^2}\\right) = \\cos^{-1}\\!\\left(\\frac{1-x^2}{1+x^2}\\right) = \\tan^{-1}\\!\\left(\\frac{2x}{1-x^2}\\right) \\; (0 \\le x < 1)$' }
      ],
      tricks: [
        'Star Trick: For products like $\\sin 20^\\circ\\sin 40^\\circ\\sin 80^\\circ$ or $\\cos 10^\\circ\\cos 50^\\circ\\cos 70^\\circ$, immediately spot $\\theta, 60^\\circ-\\theta, 60^\\circ+\\theta$ and write $\\frac{1}{4}\\sin 3\\theta$ (or $\\frac{1}{4}\\cos 3\\theta$) in 3 seconds!',
        'Star Trick: In telescoping $\\sum \\tan^{-1}\\!\\left(\\frac{1}{1 + r(r+1)}\\right)$ or $\\sum \\tan^{-1}\\!\\left(\\frac{2}{r^2}\\right)$, ALWAYS force the denominator into $1 + a_r b_r$ and check if numerator $= b_r - a_r$!',
        'Star Trick: For $\\sin^{-1}(\\sin k)$ (e.g., $\\sin^{-1}(\\sin 5)$), shift $k$ by multiples of $\\pi$ into $[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$: since $2\\pi \\approx 6.28$ is closest to $5$, $\\sin^{-1}(\\sin 5) = 5 - 2\\pi$ (same sign slope at even $\\pi$, flipped at odd $\\pi$)!',
        'Star Trick: Convert $\\sin^{-1}x$ or $\\cos^{-1}x$ ($x>0$) to $\\tan^{-1}$ using a right triangle before combining — keeps algebra 2x faster and cleaner!'
      ],
      pyqFocus: [
        'Counting exact number of solutions of a trigonometric equation in a given interval like $[0, 2\\pi]$ or $[-2\\pi, 2\\pi]$ (often mixed with quadratic in $\\sin x$ or $\\cos x$).',
        'Evaluating telescoping ITF series $\\sum_{r=1}^{n} \\tan^{-1}(\\dots)$ and simplifying $\\sin(\\cos^{-1}a + \\tan^{-1}b)$ expressions.',
        'Common NTA trap: Forgetting the $+\\pi$ correction when $xy > 1$ in $\\tan^{-1}x + \\tan^{-1}y$, or writing $\\sin^{-1}(\\sin 10) = 10$ instead of $3\\pi - 10$!'
      ]
    },
    hi: {
      title: 'त्रिकोणमिति एवं प्रतिलोम त्रिकोणमितीय फलन (Trigonometry & ITF)',
      tagline: 'संपूर्ण JEE कैलकुलस और निर्देशांक ज्यामिति की नींव — सर्वसमिकाएँ, समीकरण और ITF की मुख्य शाखाएँ पक्की करें!',
      topics: [
        {
          heading: '1. संयुक्त, अपवर्त्य (Multiple) और रूपांतरण सर्वसमिकाएँ',
          points: [
            'संयुक्त कोण: $\\sin(A \\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B$; $\\cos(A \\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B$; $\\tan(A \\pm B) = \\frac{\\tan A \\pm \\tan B}{1 \\mp \\tan A\\tan B}$।',
            'द्विगुण कोण: $\\sin 2\\theta = 2\\sin\\theta\\cos\\theta = \\frac{2\\tan\\theta}{1+\\tan^2\\theta}$; $\\cos 2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta = \\frac{1-\\tan^2\\theta}{1+\\tan^2\\theta}$।',
            'त्रिगुण कोण: $\\sin 3\\theta = 3\\sin\\theta - 4\\sin^3\\theta$ तथा $\\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta$।',
            'C–D सूत्र: $\\sin C + \\sin D = 2\\sin\\frac{C+D}{2}\\cos\\frac{C-D}{2}$, $\\cos C + \\cos D = 2\\cos\\frac{C+D}{2}\\cos\\frac{C-D}{2}$, $\\cos C - \\cos D = -2\\sin\\frac{C+D}{2}\\sin\\frac{C-D}{2}$।',
            'मानक मान: $\\sin 18^\\circ = \\frac{\\sqrt{5}-1}{4}$, $\\cos 36^\\circ = \\frac{\\sqrt{5}+1}{4}$, $\\tan 15^\\circ = 2 - \\sqrt{3}$, $\\tan 75^\\circ = 2 + \\sqrt{3}$।'
          ]
        },
        {
          heading: '2. परिसर (Range), चरम मान और मानक श्रेणियाँ',
          points: [
            'किसी भी वास्तविक $\\theta$ के लिए $-\\sqrt{a^2+b^2} \\le a\\sin\\theta + b\\cos\\theta \\le \\sqrt{a^2+b^2}$।',
            'कोसाइन गुणनफल श्रेणी: $\\cos\\theta\\cos 2\\theta\\cos 4\\theta\\cdots\\cos(2^{n-1}\\theta) = \\frac{\\sin(2^n\\theta)}{2^n\\sin\\theta}$।',
            'जादुई $60^\\circ \\pm \\theta$ सर्वसमिकाएँ: $\\sin\\theta\\sin(60^\\circ-\\theta)\\sin(60^\\circ+\\theta) = \\frac{1}{4}\\sin 3\\theta$, $\\cos$ के लिए $\\frac{1}{4}\\cos 3\\theta$ और $\\tan$ के लिए $\\tan 3\\theta$।',
            'यदि $A + B + C = \\pi$ हो, तो $\\tan A + \\tan B + \\tan C = \\tan A\\tan B\\tan C$।'
          ]
        },
        {
          heading: '3. त्रिकोणमितीय समीकरण (व्यापक और मुख्य हल)',
          points: [
            '$\\sin\\theta = \\sin\\alpha \\implies \\theta = n\\pi + (-1)^n\\alpha$; $\\cos\\theta = \\cos\\alpha \\implies \\theta = 2n\\pi \\pm \\alpha$; $\\tan\\theta = \\tan\\alpha \\implies \\theta = n\\pi + \\alpha$ ($n \\in \\mathbb{Z}$)।',
            'वर्ग शॉर्टकट: $\\sin^2\\theta = \\sin^2\\alpha$, $\\cos^2\\theta = \\cos^2\\alpha$ या $\\tan^2\\theta = \\tan^2\\alpha$ — तीनों का एक ही व्यापक हल $\\theta = n\\pi \\pm \\alpha$ होता है!',
            'स्वर्ण नियम: कभी भी चर पद (जैसे $\\sin x$) को दोनों तरफ से काटें नहीं (मूल छूट जाते हैं!), और वर्ग करने या $\\tan x$ होने पर अंतिम मूलों की प्रांत में जाँच अवश्य करें।'
          ]
        },
        {
          heading: '4. ITF की मुख्य मान शाखाएँ (Principal Branches) और गुणधर्म',
          points: [
            'मुख्य परिसर (बिल्कुल रट लें!): $\\sin^{-1}x \\in [-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$, $\\tan^{-1}x \\in (-\\frac{\\pi}{2}, \\frac{\\pi}{2})$, $\\csc^{-1}x \\in [-\\frac{\\pi}{2}, \\frac{\\pi}{2}] \\setminus \\{0\\}$।',
            '$\\cos^{-1}x \\in [0, \\pi]$, $\\cot^{-1}x \\in (0, \\pi)$, $\\sec^{-1}x \\in [0, \\pi] \\setminus \\{\\frac{\\pi}{2}\\}$। ये तीनों कभी ऋणात्मक नहीं होते!',
            'ऋणात्मक इनपुट नियम: $\\sin^{-1}(-x) = -\\sin^{-1}x$, $\\tan^{-1}(-x) = -\\tan^{-1}x$; जबकि $\\cos^{-1}(-x) = \\pi - \\cos^{-1}x$, $\\cot^{-1}(-x) = \\pi - \\cot^{-1}x$, $\\sec^{-1}(-x) = \\pi - \\sec^{-1}x$।',
            'पूरक युग्म: $\\sin^{-1}x + \\cos^{-1}x = \\frac{\\pi}{2}$, $\\tan^{-1}x + \\cot^{-1}x = \\frac{\\pi}{2}$, $\\sec^{-1}x + \\csc^{-1}x = \\frac{\\pi}{2}$।'
          ]
        },
        {
          heading: '5. ITF योग सूत्र, ग्राफ और टेलीस्कोपिंग श्रेणी',
          points: [
            '$\\tan^{-1}x + \\tan^{-1}y = \\tan^{-1}\\!\\left(\\frac{x+y}{1-xy}\\right)$ यदि $xy < 1$; यदि $x, y > 0$ व $xy > 1$ हो तो $+\\pi$ जोड़ें; यदि $x, y < 0$ व $xy > 1$ हो तो $-\\pi$ घटाएँ।',
            '$\\tan^{-1}x - \\tan^{-1}y = \\tan^{-1}\\!\\left(\\frac{x-y}{1+xy}\\right)$ जब $xy > -1$ (सभी धनात्मक $x, y$ के लिए सीधा लागू!)।',
            'व्युत्क्रम गुण: $x > 0$ के लिए $\\tan^{-1}(1/x) = \\cot^{-1}x$, पर $x < 0$ के लिए $\\cot^{-1}x - \\pi$ होता है!',
            'टेलीस्कोपिंग श्रेणी: प्रत्येक पद को $\\tan^{-1}\\!\\left(\\frac{b_r - a_r}{1 + a_r b_r}\\right) = \\tan^{-1}b_r - \\tan^{-1}a_r$ में तोड़ें ताकि बीच के सभी पद कट जाएँ।'
          ]
        }
      ],
      formulas: [
        { name: 'द्विगुण कोण (Cosine)', expr: '$\\cos 2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta = \\frac{1 - \\tan^2\\theta}{1 + \\tan^2\\theta}$' },
        { name: 'त्रिगुण कोण सर्वसमिकाएँ', expr: '$\\sin 3\\theta = 3\\sin\\theta - 4\\sin^3\\theta, \\quad \\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta$' },
        { name: 'जादुई 60° ± θ सूत्र', expr: '$\\sin\\theta\\sin(60^\\circ-\\theta)\\sin(60^\\circ+\\theta) = \\frac{1}{4}\\sin 3\\theta$' },
        { name: 'a sinθ + b cosθ का परिसर', expr: '$-\\sqrt{a^2 + b^2} \\le a\\sin\\theta + b\\cos\\theta \\le \\sqrt{a^2 + b^2}$' },
        { name: 'कोसाइन गुणनफल श्रेणी', expr: '$\\prod_{k=0}^{n-1} \\cos(2^k\\theta) = \\frac{\\sin(2^n\\theta)}{2^n\\sin\\theta}$' },
        { name: 'व्यापक हल (General Solutions)', expr: '$\\sin\\theta=\\sin\\alpha \\Rightarrow n\\pi+(-1)^n\\alpha; \\; \\cos\\theta=\\cos\\alpha \\Rightarrow 2n\\pi\\pm\\alpha$' },
        { name: 'पूरक ITF सर्वसमिकाएँ', expr: '$\\sin^{-1}x + \\cos^{-1}x = \\frac{\\pi}{2}, \\quad \\tan^{-1}x + \\cot^{-1}x = \\frac{\\pi}{2}$' },
        { name: 'दो arctan का योग (x, y > 0)', expr: '$\\tan^{-1}x + \\tan^{-1}y = \\begin{cases} \\tan^{-1}\\frac{x+y}{1-xy}, & xy < 1 \\\\ \\pi + \\tan^{-1}\\frac{x+y}{1-xy}, & xy > 1 \\end{cases}$' },
        { name: 'दो arctan का अंतर', expr: '$\\tan^{-1}x - \\tan^{-1}y = \\tan^{-1}\\!\\left(\\frac{x - y}{1 + xy}\\right) \\quad (xy > -1)$' },
        { name: '2 arctan x महा-सूत्र', expr: '$2\\tan^{-1}x = \\sin^{-1}\\!\\left(\\frac{2x}{1+x^2}\\right) = \\cos^{-1}\\!\\left(\\frac{1-x^2}{1+x^2}\\right) = \\tan^{-1}\\!\\left(\\frac{2x}{1-x^2}\\right) \\; (0 \\le x < 1)$' }
      ],
      tricks: [
        'स्टार ट्रिक: $\\sin 20^\\circ\\sin 40^\\circ\\sin 80^\\circ$ जैसे गुणनफल में तुरंत $\\theta, 60^\\circ-\\theta, 60^\\circ+\\theta$ पहचानें और 3 सेकंड में $\\frac{1}{4}\\sin 3\\theta$ लिखें!',
        'स्टार ट्रिक: $\\sum \\tan^{-1}(\\dots)$ श्रेणी में हर को $1 + a_r b_r$ के रूप में लिखें और जाँचें कि अंश $b_r - a_r$ बन रहा है — पूरी श्रेणी टेलीस्कोप हो जाएगी!',
        'स्टार ट्रिक: $\\sin^{-1}(\\sin 5)$ जैसे मान के लिए निकटतम $\\pi$ का गुणज चुनें: $2\\pi \\approx 6.28$ निकट है, अतः $\\sin^{-1}(\\sin 5) = 5 - 2\\pi$ (सम $\\pi$ पर ढाल $+1$, विषम $\\pi$ पर $-1$)!',
        'स्टार ट्रिक: धनात्मक $x$ के लिए समकोण त्रिभुज बनाकर $\\sin^{-1}, \\cos^{-1}$ को पहले $\\tan^{-1}$ में बदल लें — गणना दोगुनी तेज हो जाती है!'
      ],
      pyqFocus: [
        'दिए गए अंतराल जैसे $[0, 2\\pi]$ या $[-2\\pi, 2\\pi]$ में त्रिकोणमितीय समीकरण के हलों की सटीक संख्या गिनना।',
        'टेलीस्कोपिंग ITF श्रेणी $\\sum_{r=1}^{n} \\tan^{-1}(\\dots)$ का योग और $\\sin(\\cos^{-1}a + \\tan^{-1}b)$ का मान निकालना।',
        'NTA ट्रैप: $\\tan^{-1}x + \\tan^{-1}y$ में $xy > 1$ होने पर $+\\pi$ जोड़ना भूल जाना, या $\\sin^{-1}(\\sin 10) = 10$ लिख देना (सही उत्तर $3\\pi - 10$ है!)।'
      ]
    }
  },

  // ==================== 4. STRAIGHT LINES ====================
  {
    chapterId: 'math-lines',
    subject: 'maths',
    weight: 2,
    readTime: '6 min',
    teacherStyle: 'Manzil 2027 · Maths (Sachin Sir / Ashish Sir style)',
    youtubeQuery: 'Manzil 2027 Straight Lines JEE Wallah',
    diagrams: [],
    en: {
      title: 'Straight Lines',
      tagline: 'Triangle centres, Foot & Image, Parametric form & Reflection — master Coordinate Geometry\'s launchpad!',
      topics: [
        {
          heading: '1. Coordinates, Section Formula & Triangle Centres',
          points: [
            'Internal/External section formula: $P = \\left(\\frac{mx_2 \\pm nx_1}{m \\pm n}, \\frac{my_2 \\pm ny_1}{m \\pm n}\\right)$.',
            'Centroid $G = \\left(\\frac{x_1+x_2+x_3}{3}, \\frac{y_1+y_2+y_3}{3}\\right)$; Incentre $I = \\left(\\frac{ax_1+bx_2+cx_3}{a+b+c}, \\frac{ay_1+by_2+cy_3}{a+b+c}\\right)$ where $a, b, c$ are opposite side lengths.',
            'Circumcentre $O$ (equidistant from vertices) & Orthocentre $H$ (intersection of altitudes).',
            'Euler Line Property (Super-hit!): $H, G, O$ are ALWAYS collinear and $G$ divides $HO$ internally in ratio $2 : 1$, so $G = \\frac{H + 2O}{3}$!'
          ]
        },
        {
          heading: '2. All Standard Forms of a Straight Line',
          points: [
            'Slope $m = \\tan\\theta = \\frac{y_2 - y_1}{x_2 - x_1}$; Slope-intercept $y = mx + c$; Point-slope $y - y_1 = m(x - x_1)$.',
            'Intercept form: $\\frac{x}{a} + \\frac{y}{b} = 1$ (area with axes $= \\frac{1}{2}|ab|$); Normal form: $x\\cos\\alpha + y\\sin\\alpha = p$ ($p > 0$).',
            'Parametric (Distance) form: $\\frac{x - x_1}{\\cos\\theta} = \\frac{y - y_1}{\\sin\\theta} = r \\implies (x_1 + r\\cos\\theta,\\; y_1 + r\\sin\\theta)$ gives the point at signed distance $r$ along inclination $\\theta$.'
          ]
        },
        {
          heading: '3. Angles, Distances, Foot of Perpendicular & Mirror Image',
          points: [
            'Angle $\\theta$ between lines of slopes $m_1, m_2$: $\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|$. Parallel: $m_1 = m_2$; Perpendicular: $m_1 m_2 = -1$.',
            'Perpendicular distance of $(x_1, y_1)$ from $ax + by + c = 0$: $d = \\frac{|ax_1 + by_1 + c|}{\\sqrt{a^2 + b^2}}$.',
            'Distance between parallel lines $ax + by + c_1 = 0$ and $ax + by + c_2 = 0$: $d = \\frac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}}$ (make $a, b$ identical first!).',
            'Foot of perpendicular $(h, k)$: $\\frac{h - x_1}{a} = \\frac{k - y_1}{b} = -\\frac{ax_1 + by_1 + c}{a^2 + b^2}$; Mirror Image $(x_2, y_2)$: put factor $-2$ on RHS!'
          ]
        },
        {
          heading: '4. Angle Bisectors & Family of Concurrent Lines',
          points: [
            'Bisectors of $L_1 = 0$ and $L_2 = 0$: $\\frac{a_1x + b_1y + c_1}{\\sqrt{a_1^2 + b_1^2}} = \\pm \\frac{a_2x + b_2y + c_2}{\\sqrt{a_2^2 + b_2^2}}$. Note: the two bisectors are always perpendicular!',
            'Origin & Acute/Obtuse test: First make $c_1 > 0, c_2 > 0$. Then $+$ gives the origin-containing bisector. Also check $a_1a_2 + b_1b_2$: if $> 0$, $+$ is OBTUSE and $-$ is ACUTE (reverse if $< 0$).',
            'Family of lines through intersection of $L_1 = 0$ and $L_2 = 0$: $L_1 + \\lambda L_2 = 0$. Three lines are concurrent if $\\det(a_i, b_i, c_i) = 0$.'
          ]
        },
        {
          heading: '5. Pair of Straight Lines & Reflection of Light',
          points: [
            'Homogeneous 2nd degree $ax^2 + 2hxy + by^2 = 0$ represents two lines through the origin with $m_1 + m_2 = -\\frac{2h}{b}$ and $m_1 m_2 = \\frac{a}{b}$.',
            'Angle between pair: $\\tan\\theta = \\frac{2\\sqrt{h^2 - ab}}{|a + b|}$. Lines are perpendicular iff $a + b = 0$; coincident iff $h^2 = ab$.',
            'Angle bisectors of $ax^2 + 2hxy + by^2 = 0$: $\\frac{x^2 - y^2}{a - b} = \\frac{xy}{h}$.',
            'Ray reflection principle: The reflected ray passes through the mirror image of the source point in the mirror line!'
          ]
        }
      ],
      formulas: [
        { name: 'Euler Line Relation', expr: '$G = \\frac{H + 2O}{3} \\quad (HG : GO = 2 : 1)$' },
        { name: 'Parametric Form of Line', expr: '$(x, y) = (x_1 + r\\cos\\theta,\\; y_1 + r\\sin\\theta)$' },
        { name: 'Angle Between Two Lines', expr: '$\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|$' },
        { name: 'Point-to-Line & Parallel Distance', expr: '$d = \\frac{|ax_1 + by_1 + c|}{\\sqrt{a^2 + b^2}}, \\quad d_{\\parallel} = \\frac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}}$' },
        { name: 'Foot (k=1) & Image (k=2)', expr: '$\\frac{x - x_1}{a} = \\frac{y - y_1}{b} = -\\frac{k(ax_1 + by_1 + c)}{a^2 + b^2}$' },
        { name: 'Angle Bisectors', expr: '$\\frac{a_1x + b_1y + c_1}{\\sqrt{a_1^2 + b_1^2}} = \\pm \\frac{a_2x + b_2y + c_2}{\\sqrt{a_2^2 + b_2^2}}$' },
        { name: 'Area of Parallelogram (4 Lines)', expr: '$\\text{Area} = \\frac{|(c_1 - c_2)(d_1 - d_2)|}{|m_1 - m_2|}$' },
        { name: 'Pair of Lines Angle', expr: '$\\tan\\theta = \\frac{2\\sqrt{h^2 - ab}}{|a + b|} \\quad (\\perp \\iff a + b = 0)$' },
        { name: 'Angle Bisectors of Pair of Lines', expr: '$\\frac{x^2 - y^2}{a - b} = \\frac{xy}{h}$' }
      ],
      tricks: [
        'Star Trick: One formula rules both Foot & Image — $\\frac{x-x_1}{a} = \\frac{y-y_1}{b} = -\\frac{k(ax_1+by_1+c)}{a^2+b^2}$: plug $k = 1$ for Foot of $\\perp$ and $k = 2$ for Mirror Image!',
        'Star Trick: In ANY right-angled triangle, Orthocentre $H =$ right-angle vertex and Circumcentre $O =$ midpoint of hypotenuse — spot $m_1 m_2 = -1$ first and save 3 minutes!',
        'Star Trick: For a variable line $ax + by + c = 0$ with linear condition $pa + qb + rc = 0$ ($r \\ne 0$), divide by $r$: every line passes through the fixed point $\\left(\\frac{p}{r}, \\frac{q}{r}\\right)$!',
        'Star Trick: For distance of point $P(x_1, y_1)$ to a curve/line measured along angle $\\theta$, ALWAYS substitute $(x_1 + r\\cos\\theta, y_1 + r\\sin\\theta)$ directly into the target equation!'
      ],
      pyqFocus: [
        'Finding Orthocentre / Circumcentre of a triangle (and using Euler line $H + 2O = 3G$ or right-angle check).',
        'Image of a point / line in another line and light-ray reflection between two mirrors.',
        'Common NTA trap: Applying parallel-line distance $\\frac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}}$ BEFORE making the coefficients of $x$ and $y$ identical in both equations (e.g., $3x + 4y = 5$ vs $6x + 8y = 15$)!'
      ]
    },
    hi: {
      title: 'सरल रेखाएँ (Straight Lines)',
      tagline: 'त्रिभुज के केंद्र, लंब-पाद व प्रतिबिंब, प्राचलिक रूप और परावर्तन — निर्देशांक ज्यामिति की मजबूत नींव!',
      topics: [
        {
          heading: '1. निर्देशांक, विभाजन सूत्र और त्रिभुज के केंद्र',
          points: [
            'आंतरिक/बाह्य विभाजन सूत्र: $P = \\left(\\frac{mx_2 \\pm nx_1}{m \\pm n}, \\frac{my_2 \\pm ny_1}{m \\pm n}\\right)$।',
            'केंद्रक $G = \\left(\\frac{x_1+x_2+x_3}{3}, \\frac{y_1+y_2+y_3}{3}\\right)$; अंतःकेंद्र $I = \\left(\\frac{ax_1+bx_2+cx_3}{a+b+c}, \\frac{ay_1+by_2+cy_3}{a+b+c}\\right)$।',
            'परिकेंद्र $O$ (शीर्षों से समदूरस्थ) और लंबकेंद्र $H$ (शीर्षलंबों का प्रतिच्छेद बिंदु)।',
            'ऑयलर रेखा गुणधर्म (सुपरहिट!): $H, G, O$ सदैव संरेख होते हैं और $G$, $HO$ को $2 : 1$ में बाँटता है, अर्थात $G = \\frac{H + 2O}{3}$!'
          ]
        },
        {
          heading: '2. सरल रेखा के सभी मानक रूप',
          points: [
            'ढाल $m = \\tan\\theta = \\frac{y_2 - y_1}{x_2 - x_1}$; ढाल-अंतःखंड रूप $y = mx + c$; बिंदु-ढाल रूप $y - y_1 = m(x - x_1)$।',
            'अंतःखंड रूप: $\\frac{x}{a} + \\frac{y}{b} = 1$ (अक्षों के साथ क्षेत्रफल $= \\frac{1}{2}|ab|$); अभिलंब रूप: $x\\cos\\alpha + y\\sin\\alpha = p$ ($p > 0$)।',
            'प्राचलिक (दूरी) रूप: $\\frac{x - x_1}{\\cos\\theta} = \\frac{y - y_1}{\\sin\\theta} = r \\implies (x_1 + r\\cos\\theta,\\; y_1 + r\\sin\\theta)$ कोण $\\theta$ की दिशा में $r$ दूरी पर बिंदु देता है।'
          ]
        },
        {
          heading: '3. कोण, दूरी, लंब-पाद (Foot) और दर्पण प्रतिबिंब (Image)',
          points: [
            'दो रेखाओं के बीच का कोण: $\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|$। समांतर: $m_1 = m_2$; लंबवत: $m_1 m_2 = -1$।',
            'बिंदु $(x_1, y_1)$ की रेखा $ax + by + c = 0$ से लंबवत दूरी: $d = \\frac{|ax_1 + by_1 + c|}{\\sqrt{a^2 + b^2}}$।',
            'समांतर रेखाओं के बीच की दूरी: $d = \\frac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}}$ (पहले $x, y$ के गुणांक समान करें!)।',
            'लंब-पाद $(h, k)$: $\\frac{h - x_1}{a} = \\frac{k - y_1}{b} = -\\frac{ax_1 + by_1 + c}{a^2 + b^2}$; प्रतिबिंब के लिए दाएँ पक्ष में $-2$ से गुणा करें!'
          ]
        },
        {
          heading: '4. कोण समद्विभाजक और संगामी रेखाओं का कुल',
          points: [
            'कोण समद्विभाजक: $\\frac{a_1x + b_1y + c_1}{\\sqrt{a_1^2 + b_1^2}} = \\pm \\frac{a_2x + b_2y + c_2}{\\sqrt{a_2^2 + b_2^2}}$। दोनों समद्विभाजक सदैव परस्पर लंबवत होते हैं!',
            'न्यूनकोण/अधिककोण नियम: पहले $c_1 > 0, c_2 > 0$ करें। तब $+$ मूल-बिंदु वाला समद्विभाजक देता है; और यदि $a_1a_2 + b_1b_2 > 0$ हो तो $+$ अधिककोण तथा $-$ न्यूनकोण समद्विभाजक होगा।',
            '$L_1 = 0$ व $L_2 = 0$ के प्रतिच्छेद से जाने वाला रेखा कुल: $L_1 + \\lambda L_2 = 0$। तीन रेखाएँ संगामी होंगी यदि $\\det(a_i, b_i, c_i) = 0$।'
          ]
        },
        {
          heading: '5. सरल रेखा युग्म (Pair of Lines) और प्रकाश परावर्तन',
          points: [
            'समघात द्विघात समीकरण $ax^2 + 2hxy + by^2 = 0$ मूल-बिंदु से जाने वाली दो रेखाएँ दर्शाता है: $m_1 + m_2 = -\\frac{2h}{b}$, $m_1 m_2 = \\frac{a}{b}$।',
            'इनके बीच का कोण: $\\tan\\theta = \\frac{2\\sqrt{h^2 - ab}}{|a + b|}$। लंबवत $\\iff a + b = 0$; संपाती $\\iff h^2 = ab$।',
            'रेखा युग्म के कोण समद्विभाजक: $\\frac{x^2 - y^2}{a - b} = \\frac{xy}{h}$।',
            'परावर्तन सिद्धांत: परावर्तित किरण सदैव दर्पण रेखा में स्रोत बिंदु के प्रतिबिंब से होकर गुजरती है!'
          ]
        }
      ],
      formulas: [
        { name: 'ऑयलर रेखा संबंध', expr: '$G = \\frac{H + 2O}{3} \\quad (HG : GO = 2 : 1)$' },
        { name: 'रेखा का प्राचलिक रूप', expr: '$(x, y) = (x_1 + r\\cos\\theta,\\; y_1 + r\\sin\\theta)$' },
        { name: 'दो रेखाओं के बीच का कोण', expr: '$\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|$' },
        { name: 'बिंदु व समांतर रेखाओं की दूरी', expr: '$d = \\frac{|ax_1 + by_1 + c|}{\\sqrt{a^2 + b^2}}, \\quad d_{\\parallel} = \\frac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}}$' },
        { name: 'लंब-पाद (k=1) व प्रतिबिंब (k=2)', expr: '$\\frac{x - x_1}{a} = \\frac{y - y_1}{b} = -\\frac{k(ax_1 + by_1 + c)}{a^2 + b^2}$' },
        { name: 'कोण समद्विभाजक', expr: '$\\frac{a_1x + b_1y + c_1}{\\sqrt{a_1^2 + b_1^2}} = \\pm \\frac{a_2x + b_2y + c_2}{\\sqrt{a_2^2 + b_2^2}}$' },
        { name: 'समांतर चतुर्भुज का क्षेत्रफल', expr: '$\\text{Area} = \\frac{|(c_1 - c_2)(d_1 - d_2)|}{|m_1 - m_2|}$' },
        { name: 'रेखा युग्म के बीच कोण', expr: '$\\tan\\theta = \\frac{2\\sqrt{h^2 - ab}}{|a + b|} \\quad (\\perp \\iff a + b = 0)$' },
        { name: 'रेखा युग्म के कोण समद्विभाजक', expr: '$\\frac{x^2 - y^2}{a - b} = \\frac{xy}{h}$' }
      ],
      tricks: [
        'स्टार ट्रिक: एक ही सूत्र से लंब-पाद और प्रतिबिंब दोनों — $\\frac{x-x_1}{a} = \\frac{y-y_1}{b} = -\\frac{k(ax_1+by_1+c)}{a^2+b^2}$: लंब-पाद के लिए $k=1$, प्रतिबिंब के लिए $k=2$ रखें!',
        'स्टार ट्रिक: किसी भी समकोण त्रिभुज में लंबकेंद्र $H =$ समकोण वाला शीर्ष और परिकेंद्र $O =$ कर्ण का मध्यबिंदु होता है — पहले $m_1m_2 = -1$ जाँचकर 3 मिनट बचाएँ!',
        'स्टार ट्रिक: यदि $ax + by + c = 0$ के लिए $pa + qb + rc = 0$ दिया हो, तो $r$ से भाग दें — हर रेखा निश्चित बिंदु $\\left(\\frac{p}{r}, \\frac{q}{r}\\right)$ से गुजरती है!',
        'स्टार ट्रिक: कोण $\\theta$ की दिशा में किसी वक्र/रेखा तक की दूरी निकालनी हो तो सीधे $(x_1 + r\\cos\\theta, y_1 + r\\sin\\theta)$ उस समीकरण में रख दें!'
      ],
      pyqFocus: [
        'त्रिभुज का लंबकेंद्र/परिकेंद्र निकालना और ऑयलर रेखा $H + 2O = 3G$ या समकोण त्रिभुज शॉर्टकट का प्रयोग।',
        'रेखा में बिंदु/रेखा का प्रतिबिंब और दो दर्पणों के बीच प्रकाश किरण का परावर्तन।',
        'NTA ट्रैप: समांतर रेखाओं की दूरी $\\frac{|c_1-c_2|}{\\sqrt{a^2+b^2}}$ लगाने से पहले दोनों रेखाओं में $x$ व $y$ के गुणांक बराबर करना न भूलें (जैसे $3x+4y=5$ और $6x+8y=15$)!'
      ]
    }
  },

  // ==================== 5. CIRCLES ====================
  {
    chapterId: 'math-circles',
    subject: 'maths',
    weight: 2,
    readTime: '7 min',
    teacherStyle: 'Manzil 2027 · Maths (Sachin Sir / Ashish Sir style)',
    youtubeQuery: 'Manzil 2027 Circles JEE Wallah',
    diagrams: [],
    en: {
      title: 'Circles',
      tagline: 'Think geometrically! $p = r$, common tangents, orthogonal circles & $S + \\lambda L = 0$ solve 90% of PYQs!',
      topics: [
        {
          heading: '1. Equations of a Circle, Intercepts & Parametric Form',
          points: [
            'Centre-radius form: $(x - h)^2 + (y - k)^2 = r^2$. General form: $x^2 + y^2 + 2gx + 2fy + c = 0$ has centre $(-g, -f)$ and radius $r = \\sqrt{g^2 + f^2 - c}$ (real iff $g^2 + f^2 - c > 0$).',
            'Diametric form with ends $(x_1, y_1), (x_2, y_2)$: $(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0$.',
            'Intercepts cut on axes: $x$-intercept $= 2\\sqrt{g^2 - c}$ (touches $x$-axis iff $g^2 = c$); $y$-intercept $= 2\\sqrt{f^2 - c}$ (touches $y$-axis iff $f^2 = c$).',
            'Parametric point on $(x-h)^2 + (y-k)^2 = r^2$: $(h + r\\cos\\theta,\\; k + r\\sin\\theta)$.'
          ]
        },
        {
          heading: '2. Position of Point & Line-Circle Interaction',
          points: [
            'Plug $P(x_1, y_1)$ into $S$: $S_1 > 0$ (outside), $S_1 = 0$ (on), $S_1 < 0$ (inside).',
            'Shortest & Farthest distance of point $P$ from a circle of centre $C$ and radius $r$: $|CP - r|$ and $CP + r$ (both lie along line $CP$!).',
            'Let $p$ be perpendicular distance from centre $C$ to line $L$: $p < r \\implies$ secant (chord length $= 2\\sqrt{r^2 - p^2}$); $p = r \\implies$ tangent; $p > r \\implies$ no intersection.'
          ]
        },
        {
          heading: '3. Tangents, Normals, Director Circle & Pair of Tangents',
          points: [
            'Tangent at $(x_1, y_1)$ ON the circle: $T = 0$, i.e., $xx_1 + yy_1 + g(x+x_1) + f(y+y_1) + c = 0$.',
            'Slope form of tangent to $x^2 + y^2 = r^2$: $y = mx \\pm r\\sqrt{1 + m^2}$. Every normal to a circle passes through its centre!',
            'From external point $P(x_1, y_1)$: Length of tangent $L = \\sqrt{S_1}$; Pair of tangents $SS_1 = T^2$; Area of quad $PACB = r\\sqrt{S_1}$.',
            'Director circle (locus of intersection of $\\perp$ tangents): concentric circle with radius $\\sqrt{2}\\,r$ (for $x^2+y^2=r^2$, it is $x^2+y^2 = 2r^2$).'
          ]
        },
        {
          heading: '4. Chord of Contact, Midpoint Chord & Family of Circles',
          points: [
            'Chord of contact of tangents from external point $P(x_1, y_1)$: $T = 0$.',
            'Chord with given midpoint $M(x_1, y_1)$: $T = S_1$ (never solve quadratics for midpoint chords!).',
            'Family of circles: through intersection of $S_1, S_2$ is $S_1 + \\lambda S_2 = 0$ ($\\lambda \\ne -1$); through circle $S$ and line $L$ is $S + \\lambda L = 0$.',
            'Circle touching line $L = 0$ at point $(x_1, y_1)$: $(x - x_1)^2 + (y - y_1)^2 + \\lambda L = 0$ (point-circle + $\\lambda L$!).'
          ]
        },
        {
          heading: '5. Two Circles: Common Tangents, Radical Axis & Orthogonality',
          points: [
            'Let $d = C_1 C_2$. Number of common tangents: $d > r_1+r_2 \\to 4$; $d = r_1+r_2 \\to 3$ (external touch); $|r_1-r_2| < d < r_1+r_2 \\to 2$; $d = |r_1-r_2| \\to 1$ (internal touch); $d < |r_1-r_2| \\to 0$.',
            'Length of Direct Common Tangent (DCT) $= \\sqrt{d^2 - (r_1 - r_2)^2}$; Transverse Common Tangent (TCT) $= \\sqrt{d^2 - (r_1 + r_2)^2}$.',
            'Radical axis (and common chord when circles intersect): $S_1 - S_2 = 0$ (ensure $x^2, y^2$ coefficients are $1$!). Always $\\perp$ to $C_1 C_2$.',
            'Two circles intersect orthogonally ($\\theta = 90^\\circ$) iff $2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$ (equivalently $d^2 = r_1^2 + r_2^2$).'
          ]
        }
      ],
      formulas: [
        { name: 'Centre & Radius', expr: '$C(-g, -f), \\quad r = \\sqrt{g^2 + f^2 - c}$' },
        { name: 'Intercepts on Axes', expr: '$L_x = 2\\sqrt{g^2 - c}, \\quad L_y = 2\\sqrt{f^2 - c}$' },
        { name: 'Diametric Form', expr: '$(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0$' },
        { name: 'Tangency & Chord Length', expr: '$p = r \\text{ (tangent)}, \\quad \\text{Chord} = 2\\sqrt{r^2 - p^2}$' },
        { name: 'Tangent Length & Quad Area', expr: '$L = \\sqrt{S_1}, \\quad \\text{Area}(PACB) = r\\sqrt{S_1}$' },
        { name: 'Chord of Contact & Midpoint Chord', expr: '$\\text{CoC}: T = 0, \\quad \\text{Midpoint Chord}: T = S_1$' },
        { name: 'Director Circle', expr: '$(x - h)^2 + (y - k)^2 = 2r^2$' },
        { name: 'DCT & TCT Lengths', expr: '$L_{\\text{DCT}} = \\sqrt{d^2 - (r_1 - r_2)^2}, \\quad L_{\\text{TCT}} = \\sqrt{d^2 - (r_1 + r_2)^2}$' },
        { name: 'Radical Axis / Common Chord', expr: '$S_1 - S_2 = 0 \\quad (\\text{coeff of } x^2, y^2 = 1)$' },
        { name: 'Orthogonality Condition', expr: '$2g_1 g_2 + 2f_1 f_2 = c_1 + c_2 \\iff d^2 = r_1^2 + r_2^2$' }
      ],
      tricks: [
        'Star Trick: NEVER use quadratic $D = 0$ for tangency of a line to a circle — just set perpendicular distance from centre $p = r$! Cuts solving time by 70%.',
        'Star Trick: Circle touching a given line $L = 0$ at a known point $(x_1, y_1)$? Skip $(g, f, c)$ and directly write $(x - x_1)^2 + (y - y_1)^2 + \\lambda L = 0$ — only ONE unknown $\\lambda$!',
        'Star Trick: For tangents $PA, PB$ from external point $P$ (length $L = \\sqrt{S_1}$), the circumcircle of $\\triangle PAB$ (and $\\triangle CAB$) ALWAYS has $PC$ as diameter, and $\\tan(\\theta/2) = \\frac{r}{L}$!',
        'Star Trick: Length of common chord of two circles? Find radical axis $L: S_1 - S_2 = 0$, compute distance $p$ of $C_1$ from $L$, and plug into $2\\sqrt{r_1^2 - p^2}$ — zero intersection points needed!'
      ],
      pyqFocus: [
        'Two circles touching externally/internally or intersecting orthogonally — finding radius, centre locus, or number of common tangents.',
        'Circle touching coordinate axes / given lines and family of circles $S + \\lambda L = 0$ or $(x-x_1)^2 + (y-y_1)^2 + \\lambda L = 0$.',
        'Common NTA trap: Computing $S_1 - S_2 = 0$ or $2g_1g_2 + 2f_1f_2 = c_1 + c_2$ without first dividing both circle equations to make the coefficients of $x^2$ and $y^2$ equal to $1$!'
      ]
    },
    hi: {
      title: 'वृत्त (Circles)',
      tagline: 'ज्यामितीय सोच अपनाएँ! $p = r$, उभयनिष्ठ स्पर्श रेखाएँ, लांबिक वृत्त और $S + \\lambda L = 0$ से 90% PYQ हल!',
      topics: [
        {
          heading: '1. वृत्त के समीकरण, अक्षों पर अंतःखंड और प्राचलिक रूप',
          points: [
            'केंद्र-त्रिज्या रूप: $(x - h)^2 + (y - k)^2 = r^2$। व्यापक रूप $x^2 + y^2 + 2gx + 2fy + c = 0$ का केंद्र $(-g, -f)$ और त्रिज्या $r = \\sqrt{g^2 + f^2 - c}$ ($g^2+f^2-c > 0$ पर वास्तविक)।',
            'व्यास रूप (सिरे $(x_1, y_1), (x_2, y_2)$): $(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0$।',
            'अक्षों पर अंतःखंड: $x$-अंतःखंड $= 2\\sqrt{g^2 - c}$ ($x$-अक्ष को स्पर्श $\\iff g^2 = c$); $y$-अंतःखंड $= 2\\sqrt{f^2 - c}$ ($y$-अक्ष को स्पर्श $\\iff f^2 = c$)।',
            'प्राचलिक बिंदु: $(h + r\\cos\\theta,\\; k + r\\sin\\theta)$।'
          ]
        },
        {
          heading: '2. बिंदु की स्थिति और रेखा-वृत्त संबंध',
          points: [
            'बिंदु $P(x_1, y_1)$ के लिए $S_1 > 0$ (बाहर), $S_1 = 0$ (ऊपर), $S_1 < 0$ (अंदर)।',
            'बिंदु $P$ से वृत्त की न्यूनतम व अधिकतम दूरी: $|CP - r|$ तथा $CP + r$ (दोनों रेखा $CP$ पर स्थित!)।',
            'यदि केंद्र $C$ से रेखा $L$ की लंबवत दूरी $p$ हो: $p < r \\implies$ छेदक (जीवा लंबाई $= 2\\sqrt{r^2 - p^2}$); $p = r \\implies$ स्पर्श रेखा; $p > r \\implies$ कोई प्रतिच्छेद नहीं।'
          ]
        },
        {
          heading: '3. स्पर्श रेखा, अभिलंब, नियामक वृत्त और स्पर्श रेखा युग्म',
          points: [
            'वृत्त पर स्थित बिंदु $(x_1, y_1)$ पर स्पर्श रेखा: $T = 0$, अर्थात $xx_1 + yy_1 + g(x+x_1) + f(y+y_1) + c = 0$।',
            '$x^2 + y^2 = r^2$ की ढाल रूप स्पर्श रेखा: $y = mx \\pm r\\sqrt{1 + m^2}$। वृत्त का प्रत्येक अभिलंब केंद्र से गुजरता है!',
            'बाह्य बिंदु $P(x_1, y_1)$ से: स्पर्श रेखा की लंबाई $L = \\sqrt{S_1}$; स्पर्श रेखा युग्म $SS_1 = T^2$; चतुर्भुज $PACB$ का क्षेत्रफल $= r\\sqrt{S_1}$।',
            'नियामक वृत्त (Director Circle — लंबवत स्पर्श रेखाओं के प्रतिच्छेद का बिंदुपथ): संकेंद्रीय वृत्त जिसकी त्रिज्या $\\sqrt{2}\\,r$ हो।'
          ]
        },
        {
          heading: '4. स्पर्श जीवा, मध्यबिंदु जीवा और वृत्तों का कुल',
          points: [
            'बाह्य बिंदु $P(x_1, y_1)$ से खींची स्पर्श रेखाओं की स्पर्श जीवा (Chord of Contact): $T = 0$।',
            'दिए गए मध्यबिंदु $M(x_1, y_1)$ वाली जीवा का समीकरण: $T = S_1$।',
            'वृत्तों का कुल: दो वृत्तों के प्रतिच्छेद से $S_1 + \\lambda S_2 = 0$ ($\\lambda \\ne -1$); वृत्त व रेखा से $S + \\lambda L = 0$।',
            'रेखा $L = 0$ को बिंदु $(x_1, y_1)$ पर स्पर्श करने वाला वृत्त: $(x - x_1)^2 + (y - y_1)^2 + \\lambda L = 0$।'
          ]
        },
        {
          heading: '5. दो वृत्त: उभयनिष्ठ स्पर्श रेखाएँ, मूलाक्ष और लांबिकता',
          points: [
            'माना $d = C_1 C_2$। उभयनिष्ठ स्पर्श रेखाओं की संख्या: $d > r_1+r_2 \\to 4$; $d = r_1+r_2 \\to 3$ (बाह्य स्पर्श); $|r_1-r_2| < d < r_1+r_2 \\to 2$; $d = |r_1-r_2| \\to 1$ (आंतरिक स्पर्श); $d < |r_1-r_2| \\to 0$।',
            'अनुस्पर्शी (DCT) की लंबाई $= \\sqrt{d^2 - (r_1 - r_2)^2}$; तिर्यक स्पर्शी (TCT) की लंबाई $= \\sqrt{d^2 - (r_1 + r_2)^2}$।',
            'मूलाक्ष (Radical Axis) और उभयनिष्ठ जीवा: $S_1 - S_2 = 0$ ($x^2, y^2$ के गुणांक $1$ करके!) — सदैव $C_1 C_2$ के लंबवत।',
            'लांबिकता (Orthogonality) की शर्त: $2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$ (या $d^2 = r_1^2 + r_2^2$)।'
          ]
        }
      ],
      formulas: [
        { name: 'केंद्र और त्रिज्या', expr: '$C(-g, -f), \\quad r = \\sqrt{g^2 + f^2 - c}$' },
        { name: 'अक्षों पर अंतःखंड', expr: '$L_x = 2\\sqrt{g^2 - c}, \\quad L_y = 2\\sqrt{f^2 - c}$' },
        { name: 'व्यास रूप समीकरण', expr: '$(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0$' },
        { name: 'स्पर्श शर्त व जीवा लंबाई', expr: '$p = r \\text{ (tangent)}, \\quad \\text{Chord} = 2\\sqrt{r^2 - p^2}$' },
        { name: 'स्पर्श लंबाई व चतुर्भुज क्षेत्रफल', expr: '$L = \\sqrt{S_1}, \\quad \\text{Area}(PACB) = r\\sqrt{S_1}$' },
        { name: 'स्पर्श जीवा व मध्यबिंदु जीवा', expr: '$\\text{CoC}: T = 0, \\quad \\text{Midpoint Chord}: T = S_1$' },
        { name: 'नियामक वृत्त (Director Circle)', expr: '$(x - h)^2 + (y - k)^2 = 2r^2$' },
        { name: 'DCT और TCT की लंबाई', expr: '$L_{\\text{DCT}} = \\sqrt{d^2 - (r_1 - r_2)^2}, \\quad L_{\\text{TCT}} = \\sqrt{d^2 - (r_1 + r_2)^2}$' },
        { name: 'मूलाक्ष / उभयनिष्ठ जीवा', expr: '$S_1 - S_2 = 0 \\quad (\\text{coeff of } x^2, y^2 = 1)$' },
        { name: 'लांबिकता की शर्त', expr: '$2g_1 g_2 + 2f_1 f_2 = c_1 + c_2 \\iff d^2 = r_1^2 + r_2^2$' }
      ],
      tricks: [
        'स्टार ट्रिक: वृत्त की स्पर्श रेखा के लिए कभी $D = 0$ न लगाएँ — सीधे केंद्र से लंबवत दूरी $p = r$ करें! समय 70% बचेगा।',
        'स्टार ट्रिक: यदि वृत्त किसी रेखा $L = 0$ को ज्ञात बिंदु $(x_1, y_1)$ पर स्पर्श करे, तो सीधे $(x - x_1)^2 + (y - y_1)^2 + \\lambda L = 0$ लिखें — केवल 1 अज्ञात $\\lambda$!',
        'स्टार ट्रिक: बाह्य बिंदु $P$ से स्पर्श रेखाएँ $PA, PB$ हों (लंबाई $L = \\sqrt{S_1}$), तो $\\triangle PAB$ के परिवृत्त का व्यास सदैव $PC$ होता है और $\\tan(\\theta/2) = \\frac{r}{L}$!',
        'स्टार ट्रिक: उभयनिष्ठ जीवा की लंबाई के लिए प्रतिच्छेद बिंदु न निकालें — $L: S_1 - S_2 = 0$ लिखें, केंद्र $C_1$ से दूरी $p$ निकालें और $2\\sqrt{r_1^2 - p^2}$ लगाएँ!'
      ],
      pyqFocus: [
        'दो वृत्तों का बाह्य/आंतरिक स्पर्श, लांबिक प्रतिच्छेद, उभयनिष्ठ स्पर्श रेखाओं की संख्या और केंद्र का बिंदुपथ।',
        'अक्षों या दी गई रेखाओं को स्पर्श करने वाले वृत्त तथा $S + \\lambda L = 0$ / $(x-x_1)^2+(y-y_1)^2+\\lambda L=0$ का उपयोग।',
        'NTA ट्रैप: $S_1 - S_2 = 0$ या $2g_1g_2 + 2f_1f_2 = c_1 + c_2$ लगाने से पहले दोनों वृत्तों में $x^2, y^2$ के गुणांक को $1$ बनाना न भूलें!'
      ]
    }
  },

  // ==================== 6. CONIC SECTIONS ====================
  {
    chapterId: 'math-conics',
    subject: 'maths',
    weight: 1,
    readTime: '8 min',
    teacherStyle: 'Manzil 2027 · Maths (Sachin Sir / Ashish Sir style)',
    youtubeQuery: 'Manzil 2027 Conic Sections Parabola Ellipse Hyperbola JEE Wallah',
    diagrams: ['math-parabola', 'math-ellipse', 'math-hyperbola'],
    en: {
      title: 'Conic Sections (Parabola, Ellipse & Hyperbola)',
      tagline: 'One unified comparison table + sign-flip trick ($b^2 \\to -b^2$) = master all 3 conics in 8 minutes!',
      topics: [
        {
          heading: '1. Unified Focus–Directrix Definition & Eccentricity ($e$)',
          points: [
            'A conic is the locus of point $P$ such that $PS = e \\cdot PM$ (distance to Focus $S$ $=$ $e \\times$ distance to Directrix).',
            'Classification by eccentricity: Circle ($e = 0$), Parabola ($e = 1$), Ellipse ($0 < e < 1$), Hyperbola ($e > 1$), Rectangular Hyperbola ($e = \\sqrt{2}$).',
            'For ANY shifted conic, shift axes via $X = x - h,\\; Y = y - k$, apply standard results in $(X, Y)$, then shift back!'
          ]
        },
        {
          heading: '2. Parabola ($y^2 = 4ax$) & Focal Chord Magic',
          points: [
            'Vertex $(0,0)$, Focus $S(a, 0)$, Directrix $x = -a$, Latus Rectum $\\text{LR} = 4a$ with endpoints $(a, \\pm 2a)$.',
            'Parametric point $P(at^2, 2at)$; Focal distance $PS = x_1 + a = a(1 + t^2)$.',
            'Focal chord joining $t_1, t_2$: MUST satisfy $t_1 t_2 = -1$! Length of focal chord $= a(t_1 - t_2)^2 = a\\left(t + \\frac{1}{t}\\right)^2 = 4a\\csc^2\\alpha$ (minimum length $= 4a = \\text{LR}$!).',
            'Harmonic mean property: $\\frac{1}{SP} + \\frac{1}{SQ} = \\frac{1}{a}$. Also, the circle on any focal chord as diameter ALWAYS touches the directrix!'
          ]
        },
        {
          heading: '3. Ellipse ($\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, $a > b$)',
          points: [
            'Eccentricity: $e = \\sqrt{1 - \\frac{b^2}{a^2}} \\iff b^2 = a^2(1 - e^2)$. Major axis $= 2a$, Minor axis $= 2b$.',
            'Foci $(\\pm ae, 0)$, Directrices $x = \\pm \\frac{a}{e}$, Latus Rectum $\\text{LR} = \\frac{2b^2}{a}$. (For vertical ellipse $b > a$, simply swap $a \\leftrightarrow b$!).',
            'Focal distances of $P(x_1, y_1)$: $PS = a - ex_1$ and $PS\' = a + ex_1 \\implies PS + PS\' = 2a$ (constant sum!).',
            'Parametric point: $(a\\cos\\theta, b\\sin\\theta)$, where $\\theta$ is the eccentric angle on auxiliary circle $x^2 + y^2 = a^2$.'
          ]
        },
        {
          heading: '4. Hyperbola ($\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$) & Rectangular Hyperbola',
          points: [
            'Eccentricity: $e = \\sqrt{1 + \\frac{b^2}{a^2}} \\iff b^2 = a^2(e^2 - 1)$. Transverse axis $= 2a$, Conjugate axis $= 2b$.',
            'Foci $(\\pm ae, 0)$, Directrices $x = \\pm \\frac{a}{e}$, Latus Rectum $\\text{LR} = \\frac{2b^2}{a}$, Parametric point $(a\\sec\\theta, b\\tan\\theta)$.',
            'Constant focal difference: $|PS - PS\'| = 2a$. Asymptotes: $y = \\pm \\frac{b}{a}x$ (angle between them $= 2\\tan^{-1}\\frac{b}{a}$).',
            'Conjugate hyperbola $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = -1$ obeys $\\frac{1}{e_1^2} + \\frac{1}{e_2^2} = 1$. Rectangular hyperbola $xy = c^2$ has $e = \\sqrt{2}$ and parametric point $(ct, c/t)$.'
          ]
        },
        {
          heading: '5. Cross-Conic Chords, Tangents & Reflection Properties',
          points: [
            'Midpoint chord equation $T = S_1$ works IDENTICALLY for Circle, Parabola, Ellipse & Hyperbola!',
            'Slope tangents: Parabola $y = mx + \\frac{a}{m}$; Ellipse $y = mx \\pm \\sqrt{a^2 m^2 + b^2}$; Hyperbola $y = mx \\pm \\sqrt{a^2 m^2 - b^2}$.',
            'Director circles (locus of $\\perp$ tangents): Parabola $\\to$ directrix $x = -a$; Ellipse $\\to x^2 + y^2 = a^2 + b^2$; Hyperbola $\\to x^2 + y^2 = a^2 - b^2$ ($a > b$).',
            'Optical Reflection: Parabola reflects focal rays parallel to its axis; Ellipse reflects rays from one focus straight to the other focus; Product of $\\perp$ from foci to any tangent of ellipse/hyperbola $= b^2$.'
          ]
        }
      ],
      formulas: [
        { name: 'Focus–Directrix Definition', expr: '$PS = e \\cdot PM$' },
        { name: 'Parabola Focal Chord', expr: '$t_1 t_2 = -1, \\quad \\text{Length} = a\\left(t + \\frac{1}{t}\\right)^2 = 4a\\csc^2\\alpha$' },
        { name: 'Focal Harmonic Mean (Parabola)', expr: '$\\frac{1}{SP} + \\frac{1}{SQ} = \\frac{1}{a}$' },
        { name: 'Ellipse Eccentricity & LR', expr: '$b^2 = a^2(1 - e^2), \\quad \\text{LR} = \\frac{2b^2}{a}, \\quad PS + PS\' = 2a$' },
        { name: 'Hyperbola Eccentricity & LR', expr: '$b^2 = a^2(e^2 - 1), \\quad \\text{LR} = \\frac{2b^2}{a}, \\quad |PS - PS\'| = 2a$' },
        { name: 'Conjugate Hyperbola Relation', expr: '$\\frac{1}{e_1^2} + \\frac{1}{e_2^2} = 1$' },
        { name: 'Slope Tangents (All 3 Conics)', expr: '$y = mx + \\frac{a}{m}; \\quad y = mx \\pm \\sqrt{a^2m^2 + b^2}; \\quad y = mx \\pm \\sqrt{a^2m^2 - b^2}$' },
        { name: 'Chord with Midpoint (x₁, y₁)', expr: '$T = S_1 \\quad (\\text{valid for all conics!})$' },
        { name: 'Director Circles', expr: '$x = -a \\;(\\text{Par}); \\quad x^2+y^2 = a^2+b^2 \\;(\\text{Ell}); \\quad x^2+y^2 = a^2-b^2 \\;(\\text{Hyp})$' },
        { name: 'Focal Perp Product on Tangent', expr: '$p_1 p_2 = b^2 \\quad (\\text{Ellipse \\& Hyperbola})$' }
      ],
      tricks: [
        'Star Trick: The $b^2 \\to -b^2$ Sign Flip — replace $b^2$ by $-b^2$ in ANY standard ellipse formula (eccentricity, tangent $c^2 = a^2m^2+b^2$, director circle $x^2+y^2 = a^2+b^2$) to get the hyperbola formula instantly!',
        'Star Trick: Confocal Ellipse & Hyperbola (same foci: $a_E e_E = a_H e_H$) ALWAYS cut each other orthogonally ($90^\\circ$)! Instant 4-mark shortcut!',
        'Star Trick: In ANY conic, semi-latus rectum $l$ is the harmonic mean of focal chord segments: $\\frac{1}{SP} + \\frac{1}{SQ} = \\frac{2}{l}$ (for ellipse/hyperbola $l = \\frac{b^2}{a}$; for parabola $l = 2a$).',
        'Star Trick: Shortest distance between a non-intersecting line $L$ and a parabola/ellipse ALWAYS occurs at the point where the tangent to the conic is PARALLEL to line $L$ (equate $\\frac{dy}{dx} = m_L$)!'
      ],
      pyqFocus: [
        'Ellipse + Hyperbola combo PYQs: same foci ($a_1 e_1 = a_2 e_2$), finding $e_1, e_2$, latus rectum, and area of triangles formed by foci & vertices.',
        'Parabola focal chord ($t_1 t_2 = -1$, length, harmonic mean), shifted parabola vertex/focus/LR, and shortest distance from a line or circle to a parabola.',
        'Common NTA trap: Assuming $a > b$ blindly in an ellipse $\\frac{x^2}{A} + \\frac{y^2}{B} = 1$ — ALWAYS check which denominator is larger before writing $e = \\sqrt{1 - \\frac{\\text{smaller}}{\\text{larger}}}$ and $\\text{LR} = \\frac{2 \\times \\text{smaller}}{\\sqrt{\\text{larger}}}$!'
      ]
    },
    hi: {
      title: 'शांकव परिच्छेद (परवलय, दीर्घवृत्त एवं अतिपरवलय)',
      tagline: 'एक तुलना तालिका + चिह्न-परिवर्तन ट्रिक ($b^2 \\to -b^2$) = तीनों शांकव 8 मिनट में पक्के!',
      topics: [
        {
          heading: '1. नाभि-नियता परिभाषा और उत्केंद्रता ($e$)',
          points: [
            'शांकव उस बिंदु $P$ का बिंदुपथ है जिसके लिए $PS = e \\cdot PM$ (नाभि से दूरी $= e \\times$ नियता से दूरी)।',
            'उत्केंद्रता से वर्गीकरण: वृत्त ($e = 0$), परवलय ($e = 1$), दीर्घवृत्त ($0 < e < 1$), अतिपरवलय ($e > 1$), आयतीय अतिपरवलय ($e = \\sqrt{2}$)।',
            'स्थानांतरित शांकव के लिए हमेशा $X = x - h, Y = y - k$ मानकर मानक सूत्र लगाएँ और अंत में वापस बदलें!'
          ]
        },
        {
          heading: '2. परवलय ($y^2 = 4ax$) और नाभीय जीवा के जादुई गुण',
          points: [
            'शीर्ष $(0,0)$, नाभि $S(a, 0)$, नियता $x = -a$, नाभिलंब $\\text{LR} = 4a$ जिसके सिरे $(a, \\pm 2a)$ हैं।',
            'प्राचलिक बिंदु $P(at^2, 2at)$; नाभीय दूरी $PS = x_1 + a = a(1 + t^2)$।',
            'नाभीय जीवा (सिरे $t_1, t_2$): सदैव $t_1 t_2 = -1$! लंबाई $= a(t_1 - t_2)^2 = a\\left(t + \\frac{1}{t}\\right)^2 = 4a\\csc^2\\alpha$ (न्यूनतम लंबाई $= 4a = \\text{LR}$!)।',
            'हरात्मक माध्य गुण: $\\frac{1}{SP} + \\frac{1}{SQ} = \\frac{1}{a}$। साथ ही, किसी भी नाभीय जीवा को व्यास मानकर खींचा वृत्त सदैव नियता को स्पर्श करता है!'
          ]
        },
        {
          heading: '3. दीर्घवृत्त ($\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, $a > b$)',
          points: [
            'उत्केंद्रता: $e = \\sqrt{1 - \\frac{b^2}{a^2}} \\iff b^2 = a^2(1 - e^2)$। दीर्घ अक्ष $= 2a$, लघु अक्ष $= 2b$।',
            'नाभियाँ $(\\pm ae, 0)$, नियताएँ $x = \\pm \\frac{a}{e}$, नाभिलंब $\\text{LR} = \\frac{2b^2}{a}$। (ऊर्ध्वाधर दीर्घवृत्त $b > a$ में बस $a \\leftrightarrow b$ बदल दें!)।',
            'नाभीय दूरियाँ: $PS = a - ex_1$ और $PS\' = a + ex_1 \\implies PS + PS\' = 2a$ (अचर योग!)।',
            'प्राचलिक बिंदु: $(a\\cos\\theta, b\\sin\\theta)$, जहाँ $\\theta$ सहायक वृत्त $x^2 + y^2 = a^2$ पर उत्केंद्र कोण है।'
          ]
        },
        {
          heading: '4. अतिपरवलय ($\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$) और आयतीय अतिपरवलय',
          points: [
            'उत्केंद्रता: $e = \\sqrt{1 + \\frac{b^2}{a^2}} \\iff b^2 = a^2(e^2 - 1)$। अनुप्रस्थ अक्ष $= 2a$, संयुग्मी अक्ष $= 2b$।',
            'नाभियाँ $(\\pm ae, 0)$, नियताएँ $x = \\pm \\frac{a}{e}$, नाभिलंब $\\text{LR} = \\frac{2b^2}{a}$, प्राचलिक बिंदु $(a\\sec\\theta, b\\tan\\theta)$।',
            'अचर नाभीय अंतर: $|PS - PS\'| = 2a$। अनंतस्पर्शी (Asymptotes): $y = \\pm \\frac{b}{a}x$।',
            'संयुग्मी अतिपरवलय $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = -1$ के लिए $\\frac{1}{e_1^2} + \\frac{1}{e_2^2} = 1$। आयतीय अतिपरवलय $xy = c^2$ में $e = \\sqrt{2}$ व प्राचलिक बिंदु $(ct, c/t)$।'
          ]
        },
        {
          heading: '5. सभी शांकवों के लिए जीवा, स्पर्श रेखा और परावर्तन गुण',
          points: [
            'मध्यबिंदु जीवा का समीकरण $T = S_1$ वृत्त, परवलय, दीर्घवृत्त और अतिपरवलय — चारों पर एकसमान लागू होता है!',
            'ढाल रूप स्पर्श रेखाएँ: परवलय $y = mx + \\frac{a}{m}$; दीर्घवृत्त $y = mx \\pm \\sqrt{a^2m^2 + b^2}$; अतिपरवलय $y = mx \\pm \\sqrt{a^2m^2 - b^2}$।',
            'नियामक वृत्त (Director Circle): परवलय $\\to$ नियता $x = -a$; दीर्घवृत्त $\\to x^2 + y^2 = a^2 + b^2$; अतिपरवलय $\\to x^2 + y^2 = a^2 - b^2$ ($a > b$)।',
            'परावर्तन गुण: परवलय की नाभि से निकली किरण अक्ष के समांतर हो जाती है; दीर्घवृत्त की एक नाभि से निकली किरण दूसरी नाभि पर पहुँचती है; दोनों नाभियों से स्पर्श रेखा पर लंबों का गुणनफल $= b^2$।'
          ]
        }
      ],
      formulas: [
        { name: 'नाभि-नियता परिभाषा', expr: '$PS = e \\cdot PM$' },
        { name: 'परवलय की नाभीय जीवा', expr: '$t_1 t_2 = -1, \\quad \\text{Length} = a\\left(t + \\frac{1}{t}\\right)^2 = 4a\\csc^2\\alpha$' },
        { name: 'नाभीय खंडों का हरात्मक माध्य', expr: '$\\frac{1}{SP} + \\frac{1}{SQ} = \\frac{1}{a}$' },
        { name: 'दीर्घवृत्त उत्केंद्रता व LR', expr: '$b^2 = a^2(1 - e^2), \\quad \\text{LR} = \\frac{2b^2}{a}, \\quad PS + PS\' = 2a$' },
        { name: 'अतिपरवलय उत्केंद्रता व LR', expr: '$b^2 = a^2(e^2 - 1), \\quad \\text{LR} = \\frac{2b^2}{a}, \\quad |PS - PS\'| = 2a$' },
        { name: 'संयुग्मी अतिपरवलय संबंध', expr: '$\\frac{1}{e_1^2} + \\frac{1}{e_2^2} = 1$' },
        { name: 'ढाल स्पर्श रेखाएँ (तीनों शांकव)', expr: '$y = mx + \\frac{a}{m}; \\quad y = mx \\pm \\sqrt{a^2m^2 + b^2}; \\quad y = mx \\pm \\sqrt{a^2m^2 - b^2}$' },
        { name: 'मध्यबिंदु जीवा (सभी शांकव)', expr: '$T = S_1 \\quad (\\text{valid for all conics!})$' },
        { name: 'नियामक वृत्त (Director Circles)', expr: '$x = -a \\;(\\text{Par}); \\quad x^2+y^2 = a^2+b^2 \\;(\\text{Ell}); \\quad x^2+y^2 = a^2-b^2 \\;(\\text{Hyp})$' },
        { name: 'नाभीय लंबों का गुणनफल', expr: '$p_1 p_2 = b^2 \\quad (\\text{Ellipse \\& Hyperbola})$' }
      ],
      tricks: [
        'स्टार ट्रिक: $b^2 \\to -b^2$ चिह्न-परिवर्तन — दीर्घवृत्त के किसी भी मानक सूत्र (उत्केंद्रता, स्पर्श शर्त $c^2 = a^2m^2+b^2$, नियामक वृत्त) में $b^2$ को $-b^2$ रखते ही अतिपरवलय का सूत्र मिल जाता है!',
        'स्टार ट्रिक: संनाभि (Confocal) दीर्घवृत्त और अतिपरवलय (समान नाभियाँ: $a_E e_E = a_H e_H$) सदैव एक-दूसरे को लंबवत ($90^\\circ$ पर) काटते हैं!',
        'स्टार ट्रिक: किसी भी शांकव में अर्ध-नाभिलंब $l$ नाभीय जीवा के खंडों का हरात्मक माध्य होता है: $\\frac{1}{SP} + \\frac{1}{SQ} = \\frac{2}{l}$।',
        'स्टार ट्रिक: किसी रेखा $L$ और परवलय/दीर्घवृत्त के बीच न्यूनतम दूरी सदैव उस बिंदु पर होती है जहाँ वक्र की स्पर्श रेखा $L$ के समांतर हो ($\\frac{dy}{dx} = m_L$ करें)!'
      ],
      pyqFocus: [
        'दीर्घवृत्त + अतिपरवलय संयुक्त प्रश्न: समान नाभियाँ ($a_1 e_1 = a_2 e_2$), उत्केंद्रता, नाभिलंब और त्रिभुज क्षेत्रफल निकालना।',
        'परवलय की नाभीय जीवा ($t_1 t_2 = -1$), स्थानांतरित परवलय का शीर्ष/नाभि, तथा रेखा/वृत्त से न्यूनतम दूरी।',
        'NTA ट्रैप: दीर्घवृत्त $\\frac{x^2}{A} + \\frac{y^2}{B} = 1$ में बिना जाँचे $a > b$ न मानें — हमेशा बड़ा हर पहचानें और $e = \\sqrt{1 - \\frac{\\text{smaller}}{\\text{larger}}}$ लगाएँ!'
      ]
    }
  },

  // ==================== 7. VECTOR ALGEBRA ====================
  {
    chapterId: 'math-vectors',
    subject: 'maths',
    weight: 1,
    readTime: '7 min',
    teacherStyle: 'Manzil 2027 · Maths (Sachin Sir / Ashish Sir style)',
    youtubeQuery: 'Manzil 2027 Vector Algebra JEE Wallah',
    diagrams: ['math-box-product'],
    en: {
      title: 'Vector Algebra',
      tagline: 'Highest-ROI JEE Maths chapter! Master Projections, Box Product, VTP & Vector Equations for effortless 4–8 marks!',
      topics: [
        {
          heading: '1. Fundamentals, Section Formula & Angle Bisectors',
          points: [
            'Position vector $\\vec{r} = x\\hat{i} + y\\hat{j} + z\\hat{k}$, magnitude $|\\vec{r}| = \\sqrt{x^2+y^2+z^2}$, unit vector $\\hat{a} = \\frac{\\vec{a}}{|\\vec{a}|}$.',
            'Section formula: $\\vec{r} = \\frac{m\\vec{b} \\pm n\\vec{a}}{m \\pm n}$. Centroid of $\\triangle ABC$: $\\frac{\\vec{a}+\\vec{b}+\\vec{c}}{3}$; Incentre: $\\frac{a\\vec{a}+b\\vec{b}+c\\vec{c}}{a+b+c}$.',
            'Angle bisector vectors between $\\vec{a}$ and $\\vec{b}$: internal $= \\lambda(\\hat{a} + \\hat{b})$, external $= \\lambda(\\hat{a} - \\hat{b})$ (ALWAYS use unit vectors $\\hat{a}, \\hat{b}$, never $\\vec{a} + \\vec{b}$ unless $|\\vec{a}| = |\\vec{b}|$!).',
            'Three points $A, B, C$ are collinear iff $x\\vec{a} + y\\vec{b} + z\\vec{c} = \\vec{0}$ with $x + y + z = 0$ (not all zero).'
          ]
        },
        {
          heading: '2. Dot Product (Scalar Product) & Projections',
          points: [
            '$\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta = a_1 b_1 + a_2 b_2 + a_3 b_3$. Perpendicular iff $\\vec{a}\\cdot\\vec{b} = 0$; Acute iff $> 0$; Obtuse iff $< 0$.',
            'Scalar projection of $\\vec{a}$ on $\\vec{b} = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$ (signed length!).',
            'Vector projection (component of $\\vec{a}$ parallel to $\\vec{b}$) $= \\left(\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\right)\\vec{b}$; Component perpendicular to $\\vec{b} = \\vec{a} - \\left(\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\right)\\vec{b}$.',
            'Work done $W = \\vec{F}\\cdot\\vec{d}$. Also $|\\vec{a} \\pm \\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 \\pm 2\\vec{a}\\cdot\\vec{b}$.'
          ]
        },
        {
          heading: '3. Cross Product (Vector Product), Areas & Lagrange\'s Identity',
          points: [
            '$\\vec{a}\\times\\vec{b} = (|\\vec{a}||\\vec{b}|\\sin\\theta)\\hat{n}$ (perpendicular to both $\\vec{a}, \\vec{b}$); anti-commutative $\\vec{b}\\times\\vec{a} = -(\\vec{a}\\times\\vec{b})$; Parallel iff $\\vec{a}\\times\\vec{b} = \\vec{0}$.',
            'Area of parallelogram $= |\\vec{a}\\times\\vec{b}|$ (adjacent sides) $= \\frac{1}{2}|\\vec{d}_1\\times\\vec{d}_2|$ (diagonals).',
            'Area of $\\triangle ABC = \\frac{1}{2}|\\overrightarrow{AB}\\times\\overrightarrow{AC}| = \\frac{1}{2}|\\vec{a}\\times\\vec{b} + \\vec{b}\\times\\vec{c} + \\vec{c}\\times\\vec{a}|$.',
            'Lagrange\'s Identity (JEE Gold!): $|\\vec{a}\\times\\vec{b}|^2 + (\\vec{a}\\cdot\\vec{b})^2 = |\\vec{a}|^2 |\\vec{b}|^2$.'
          ]
        },
        {
          heading: '4. Scalar Triple Product (Box Product $[\\vec{a}\\;\\vec{b}\\;\\vec{c}]$)',
          points: [
            '$[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = (\\vec{a}\\times\\vec{b})\\cdot\\vec{c} = \\det(\\vec{a}, \\vec{b}, \\vec{c})$. Cyclic order keeps sign same; swapping any two vectors flips sign.',
            'Volume of parallelepiped $= |[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|$; Volume of tetrahedron $= \\frac{1}{6}|[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|$.',
            'Coplanarity test: Three vectors $\\vec{a}, \\vec{b}, \\vec{c}$ are coplanar iff $[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = 0$.',
            'Must-memorize Box identities: $[\\vec{a}+\\vec{b}\\;\\;\\vec{b}+\\vec{c}\\;\\;\\vec{c}+\\vec{a}] = 2[\\vec{a}\\;\\vec{b}\\;\\vec{c}]$, $[\\vec{a}-\\vec{b}\\;\\;\\vec{b}-\\vec{c}\\;\\;\\vec{c}-\\vec{a}] = 0$, $[\\vec{a}\\times\\vec{b}\\;\\;\\vec{b}\\times\\vec{c}\\;\\;\\vec{c}\\times\\vec{a}] = [\\vec{a}\\;\\vec{b}\\;\\vec{c}]^2$.'
          ]
        },
        {
          heading: '5. Vector Triple Product (VTP) & Solving Vector Equations',
          points: [
            'VTP formula: $\\vec{a}\\times(\\vec{b}\\times\\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}$. Geometrically, it lies in the plane of $\\vec{b}, \\vec{c}$ and is $\\perp$ to $\\vec{a}$!',
            'Reverse bracket: $(\\vec{a}\\times\\vec{b})\\times\\vec{c} = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{b}\\cdot\\vec{c})\\vec{a}$. (Always dot outer vector with FAR vector first, minus outer with NEAR!)',
            'Scalar quadruple product: $(\\vec{a}\\times\\vec{b})\\cdot(\\vec{c}\\times\\vec{d}) = (\\vec{a}\\cdot\\vec{c})(\\vec{b}\\cdot\\vec{d}) - (\\vec{a}\\cdot\\vec{d})(\\vec{b}\\cdot\\vec{c})$.',
            'Solving vector equations: $\\vec{r}\\times\\vec{b} = \\vec{c}\\times\\vec{b} \\iff (\\vec{r}-\\vec{c})\\times\\vec{b} = \\vec{0} \\implies \\vec{r} = \\vec{c} + \\lambda\\vec{b}$ — then dot with the second condition to nail $\\lambda$!'
          ]
        }
      ],
      formulas: [
        { name: 'Scalar & Vector Projection', expr: '$\\text{Scalar} = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}, \\quad \\text{Vector} = \\left(\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\right)\\vec{b}$' },
        { name: 'Angle Bisector Vector', expr: '$\\vec{r} = \\lambda(\\hat{a} \\pm \\hat{b})$' },
        { name: 'Lagrange\'s Identity', expr: '$|\\vec{a}\\times\\vec{b}|^2 + (\\vec{a}\\cdot\\vec{b})^2 = |\\vec{a}|^2 |\\vec{b}|^2$' },
        { name: 'Areas (Triangle & Parallelogram)', expr: '$\\Delta = \\frac{1}{2}|\\vec{a}\\times\\vec{b}|, \\quad \\text{Parallelogram} = |\\vec{a}\\times\\vec{b}| = \\frac{1}{2}|\\vec{d}_1\\times\\vec{d}_2|$' },
        { name: 'Volumes via Box Product', expr: '$V_{\\text{para}} = |[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|, \\quad V_{\\text{tetra}} = \\frac{1}{6}|[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|$' },
        { name: 'Standard Box Identities', expr: '$[\\vec{a}+\\vec{b}\\;\\;\\vec{b}+\\vec{c}\\;\\;\\vec{c}+\\vec{a}] = 2[\\vec{a}\\;\\vec{b}\\;\\vec{c}], \\quad [\\vec{a}\\times\\vec{b}\\;\\;\\vec{b}\\times\\vec{c}\\;\\;\\vec{c}\\times\\vec{a}] = [\\vec{a}\\;\\vec{b}\\;\\vec{c}]^2$' },
        { name: 'Vector Triple Product (VTP)', expr: '$\\vec{a}\\times(\\vec{b}\\times\\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}$' },
        { name: 'Scalar Quadruple Product', expr: '$(\\vec{a}\\times\\vec{b})\\cdot(\\vec{c}\\times\\vec{d}) = (\\vec{a}\\cdot\\vec{c})(\\vec{b}\\cdot\\vec{d}) - (\\vec{a}\\cdot\\vec{d})(\\vec{b}\\cdot\\vec{c})$' },
        { name: 'Vector Equation Shortcut', expr: '$\\vec{r}\\times\\vec{b} = \\vec{c}\\times\\vec{b} \\implies \\vec{r} = \\vec{c} + \\lambda\\vec{b}$' },
        { name: '3-Vector Expansion Identity', expr: '$|\\vec{a}+\\vec{b}+\\vec{c}|^2 = |\\vec{a}|^2+|\\vec{b}|^2+|\\vec{c}|^2 + 2(\\vec{a}\\cdot\\vec{b}+\\vec{b}\\cdot\\vec{c}+\\vec{c}\\cdot\\vec{a})$' }
      ],
      tricks: [
        'Star Trick: For $\\vec{r}\\times\\vec{b} = \\vec{c}\\times\\vec{b}$ with $\\vec{r}\\cdot\\vec{a} = k$, NEVER assume $\\vec{r} = x\\hat{i}+y\\hat{j}+z\\hat{k}$! Instantly write $\\vec{r} = \\vec{c} + \\lambda\\vec{b}$ and dot with $\\vec{a}$ to get $\\lambda = \\frac{k - \\vec{c}\\cdot\\vec{a}}{\\vec{b}\\cdot\\vec{a}}$ in 20 seconds!',
        'Star Trick: VTP memory code "1–3–2 minus 1–2–3": $\\vec{1}\\times(\\vec{2}\\times\\vec{3}) = (\\vec{1}\\cdot\\vec{3})\\vec{2} - (\\vec{1}\\cdot\\vec{2})\\vec{3}$ (outer dots FAR first, then NEAR!).',
        'Star Trick: Whenever $|\\vec{a}|, |\\vec{b}|, |\\vec{c}|$ and $\\vec{a}+\\vec{b}+\\vec{c} = \\vec{0}$ appear, IMMEDIATELY square $|\\vec{a}+\\vec{b}+\\vec{c}|^2 = 0$ to unlock $\\sum \\vec{a}\\cdot\\vec{b}$!',
        'Star Trick: If $\\vec{u}, \\vec{v}, \\vec{w}$ are linear combinations of $\\vec{a}, \\vec{b}, \\vec{c}$, then $[\\vec{u}\\;\\vec{v}\\;\\vec{w}] = (\\text{coeff det}) \\cdot [\\vec{a}\\;\\vec{b}\\;\\vec{c}]$ — zero cross products needed!'
      ],
      pyqFocus: [
        'Solving vector equations ($\\vec{r}\\times\\vec{a} = \\vec{b}\\times\\vec{a}$ and $\\vec{r}\\cdot\\vec{c} = d$) to find $|\\vec{r}|^2$, $\\vec{r}\\cdot\\vec{p}$, or projection of $\\vec{r}$ — appears in almost EVERY JEE Main shift!',
        'Vector Triple Product ($\\vec{a}\\times(\\vec{b}\\times\\vec{c})$) combined with Lagrange\'s identity and angle/projection calculations.',
        'Common NTA trap: Writing angle bisector as $\\vec{a} + \\vec{b}$ instead of $\\hat{a} + \\hat{b}$ when $|\\vec{a}| \\ne |\\vec{b}|$, or forgetting the $\\frac{1}{2}$ factor in parallelogram area using diagonals $\\frac{1}{2}|\\vec{d}_1\\times\\vec{d}_2|$!'
      ]
    },
    hi: {
      title: 'सदिश बीजगणित (Vector Algebra)',
      tagline: 'JEE Maths का सर्वाधिक स्कोरिंग अध्याय! प्रक्षेप, बॉक्स गुणनफल, VTP और सदिश समीकरण से आसानी से 4–8 अंक पाएँ!',
      topics: [
        {
          heading: '1. मूलभूत बातें, विभाजन सूत्र और कोण समद्विभाजक',
          points: [
            'स्थिति सदिश $\\vec{r} = x\\hat{i} + y\\hat{j} + z\\hat{k}$, परिमाण $|\\vec{r}| = \\sqrt{x^2+y^2+z^2}$, इकाई सदिश $\\hat{a} = \\frac{\\vec{a}}{|\\vec{a}|}$।',
            'विभाजन सूत्र: $\\vec{r} = \\frac{m\\vec{b} \\pm n\\vec{a}}{m \\pm n}$। $\\triangle ABC$ का केंद्रक $\\frac{\\vec{a}+\\vec{b}+\\vec{c}}{3}$; अंतःकेंद्र $\\frac{a\\vec{a}+b\\vec{b}+c\\vec{c}}{a+b+c}$।',
            '$\\vec{a}$ और $\\vec{b}$ का कोण समद्विभाजक सदिश: आंतरिक $= \\lambda(\\hat{a} + \\hat{b})$, बाह्य $= \\lambda(\\hat{a} - \\hat{b})$ (हमेशा इकाई सदिश $\\hat{a}, \\hat{b}$ लें!)।',
            'तीन बिंदु $A, B, C$ संरेख होंगे यदि $x\\vec{a} + y\\vec{b} + z\\vec{c} = \\vec{0}$ जहाँ $x + y + z = 0$ (सभी शून्य न हों)।'
          ]
        },
        {
          heading: '2. अदिश गुणनफल (Dot Product) और प्रक्षेप (Projection)',
          points: [
            '$\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta = a_1 b_1 + a_2 b_2 + a_3 b_3$। लंबवत $\\iff \\vec{a}\\cdot\\vec{b} = 0$; न्यूनकोण $\\iff > 0$; अधिककोण $\\iff < 0$।',
            '$\\vec{a}$ का $\\vec{b}$ पर अदिश प्रक्षेप $= \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$।',
            'सदिश प्रक्षेप ($\\vec{b}$ के अनुदिश घटक) $= \\left(\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\right)\\vec{b}$; $\\vec{b}$ के लंबवत घटक $= \\vec{a} - \\left(\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\right)\\vec{b}$।',
            'किया गया कार्य $W = \\vec{F}\\cdot\\vec{d}$ तथा $|\\vec{a} \\pm \\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 \\pm 2\\vec{a}\\cdot\\vec{b}$।'
          ]
        },
        {
          heading: '3. सदिश गुणनफल (Cross Product), क्षेत्रफल और लग्रांज सर्वसमिका',
          points: [
            '$\\vec{a}\\times\\vec{b} = (|\\vec{a}||\\vec{b}|\\sin\\theta)\\hat{n}$; प्रति-क्रमविनिमेय $\\vec{b}\\times\\vec{a} = -(\\vec{a}\\times\\vec{b})$; समांतर $\\iff \\vec{a}\\times\\vec{b} = \\vec{0}$।',
            'समांतर चतुर्भुज का क्षेत्रफल $= |\\vec{a}\\times\\vec{b}|$ (आसन्न भुजाएँ) $= \\frac{1}{2}|\\vec{d}_1\\times\\vec{d}_2|$ (विकर्ण)।',
            '$\\triangle ABC$ का क्षेत्रफल $= \\frac{1}{2}|\\overrightarrow{AB}\\times\\overrightarrow{AC}| = \\frac{1}{2}|\\vec{a}\\times\\vec{b} + \\vec{b}\\times\\vec{c} + \\vec{c}\\times\\vec{a}|$।',
            'लग्रांज सर्वसमिका (JEE गोल्ड!): $|\\vec{a}\\times\\vec{b}|^2 + (\\vec{a}\\cdot\\vec{b})^2 = |\\vec{a}|^2 |\\vec{b}|^2$।'
          ]
        },
        {
          heading: '4. अदिश त्रिक गुणनफल (बॉक्स गुणनफल $[\\vec{a}\\;\\vec{b}\\;\\vec{c}]$)',
          points: [
            '$[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = (\\vec{a}\\times\\vec{b})\\cdot\\vec{c} = \\det(\\vec{a}, \\vec{b}, \\vec{c})$। चक्रीय क्रम में चिह्न समान रहता है; किन्हीं दो को बदलने पर चिह्न उलट जाता है।',
            'समांतर षट्फलक का आयतन $= |[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|$; चतुष्फलक (Tetrahedron) का आयतन $= \\frac{1}{6}|[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|$।',
            'समतलीयता (Coplanarity): तीन सदिश समतलीय होते हैं $\\iff [\\vec{a}\\;\\vec{b}\\;\\vec{c}] = 0$।',
            'मानक बॉक्स सर्वसमिकाएँ: $[\\vec{a}+\\vec{b}\\;\\;\\vec{b}+\\vec{c}\\;\\;\\vec{c}+\\vec{a}] = 2[\\vec{a}\\;\\vec{b}\\;\\vec{c}]$, $[\\vec{a}-\\vec{b}\\;\\;\\vec{b}-\\vec{c}\\;\\;\\vec{c}-\\vec{a}] = 0$, $[\\vec{a}\\times\\vec{b}\\;\\;\\vec{b}\\times\\vec{c}\\;\\;\\vec{c}\\times\\vec{a}] = [\\vec{a}\\;\\vec{b}\\;\\vec{c}]^2$।'
          ]
        },
        {
          heading: '5. सदिश त्रिक गुणनफल (VTP) और सदिश समीकरण हल करना',
          points: [
            'VTP सूत्र: $\\vec{a}\\times(\\vec{b}\\times\\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}$। यह सदिश $\\vec{b}, \\vec{c}$ के तल में होता है और $\\vec{a}$ के लंबवत होता है!',
            'विपरीत कोष्ठक: $(\\vec{a}\\times\\vec{b})\\times\\vec{c} = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{b}\\cdot\\vec{c})\\vec{a}$ (पहले बाहरी का दूर वाले से डॉट, फिर पास वाले से!)।',
            'अदिश चतुष्क गुणनफल: $(\\vec{a}\\times\\vec{b})\\cdot(\\vec{c}\\times\\vec{d}) = (\\vec{a}\\cdot\\vec{c})(\\vec{b}\\cdot\\vec{d}) - (\\vec{a}\\cdot\\vec{d})(\\vec{b}\\cdot\\vec{c})$।',
            'सदिश समीकरण हल करना: $\\vec{r}\\times\\vec{b} = \\vec{c}\\times\\vec{b} \\implies \\vec{r} = \\vec{c} + \\lambda\\vec{b}$ — फिर दूसरी शर्त से डॉट लेकर $\\lambda$ तुरंत निकालें!'
          ]
        }
      ],
      formulas: [
        { name: 'अदिश व सदिश प्रक्षेप', expr: '$\\text{Scalar} = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}, \\quad \\text{Vector} = \\left(\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\right)\\vec{b}$' },
        { name: 'कोण समद्विभाजक सदिश', expr: '$\\vec{r} = \\lambda(\\hat{a} \\pm \\hat{b})$' },
        { name: 'लग्रांज सर्वसमिका', expr: '$|\\vec{a}\\times\\vec{b}|^2 + (\\vec{a}\\cdot\\vec{b})^2 = |\\vec{a}|^2 |\\vec{b}|^2$' },
        { name: 'क्षेत्रफल (त्रिभुज व समांतर चतुर्भुज)', expr: '$\\Delta = \\frac{1}{2}|\\vec{a}\\times\\vec{b}|, \\quad \\text{Parallelogram} = |\\vec{a}\\times\\vec{b}| = \\frac{1}{2}|\\vec{d}_1\\times\\vec{d}_2|$' },
        { name: 'बॉक्स गुणनफल से आयतन', expr: '$V_{\\text{para}} = |[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|, \\quad V_{\\text{tetra}} = \\frac{1}{6}|[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|$' },
        { name: 'मानक बॉक्स सर्वसमिकाएँ', expr: '$[\\vec{a}+\\vec{b}\\;\\;\\vec{b}+\\vec{c}\\;\\;\\vec{c}+\\vec{a}] = 2[\\vec{a}\\;\\vec{b}\\;\\vec{c}], \\quad [\\vec{a}\\times\\vec{b}\\;\\;\\vec{b}\\times\\vec{c}\\;\\;\\vec{c}\\times\\vec{a}] = [\\vec{a}\\;\\vec{b}\\;\\vec{c}]^2$' },
        { name: 'सदिश त्रिक गुणनफल (VTP)', expr: '$\\vec{a}\\times(\\vec{b}\\times\\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}$' },
        { name: 'अदिश चतुष्क गुणनफल', expr: '$(\\vec{a}\\times\\vec{b})\\cdot(\\vec{c}\\times\\vec{d}) = (\\vec{a}\\cdot\\vec{c})(\\vec{b}\\cdot\\vec{d}) - (\\vec{a}\\cdot\\vec{d})(\\vec{b}\\cdot\\vec{c})$' },
        { name: 'सदिश समीकरण शॉर्टकट', expr: '$\\vec{r}\\times\\vec{b} = \\vec{c}\\times\\vec{b} \\implies \\vec{r} = \\vec{c} + \\lambda\\vec{b}$' },
        { name: 'तीन सदिशों का वर्ग विस्तार', expr: '$|\\vec{a}+\\vec{b}+\\vec{c}|^2 = |\\vec{a}|^2+|\\vec{b}|^2+|\\vec{c}|^2 + 2(\\vec{a}\\cdot\\vec{b}+\\vec{b}\\cdot\\vec{c}+\\vec{c}\\cdot\\vec{a})$' }
      ],
      tricks: [
        'स्टार ट्रिक: $\\vec{r}\\times\\vec{b} = \\vec{c}\\times\\vec{b}$ और $\\vec{r}\\cdot\\vec{a} = k$ होने पर कभी $x\\hat{i}+y\\hat{j}+z\\hat{k}$ न मानें! सीधे $\\vec{r} = \\vec{c} + \\lambda\\vec{b}$ लिखकर $\\vec{a}$ से डॉट लें — 20 सेकंड में उत्तर!',
        'स्टार ट्रिक: VTP याद रखने का कोड "1–3–2 माइनस 1–2–3": $\\vec{1}\\times(\\vec{2}\\times\\vec{3}) = (\\vec{1}\\cdot\\vec{3})\\vec{2} - (\\vec{1}\\cdot\\vec{2})\\vec{3}$ (पहले दूर वाले से डॉट, फिर पास वाले से!)।',
        'स्टार ट्रिक: जब भी $|\\vec{a}|, |\\vec{b}|, |\\vec{c}|$ और $\\vec{a}+\\vec{b}+\\vec{c} = \\vec{0}$ दिए हों, तुरंत $|\\vec{a}+\\vec{b}+\\vec{c}|^2 = 0$ करें — $\\sum \\vec{a}\\cdot\\vec{b}$ फौरन मिल जाएगा!',
        'स्टार ट्रिक: यदि $\\vec{u}, \\vec{v}, \\vec{w}$, सदिश $\\vec{a}, \\vec{b}, \\vec{c}$ के रैखिक संयोग हों, तो $[\\vec{u}\\;\\vec{v}\\;\\vec{w}] = (\\text{coeff det}) \\cdot [\\vec{a}\\;\\vec{b}\\;\\vec{c}]$ (गुणांक सारणिक से गुणा) — बिना क्रॉस प्रोडक्ट के सीधा हल!'
      ],
      pyqFocus: [
        'सदिश समीकरण ($\\vec{r}\\times\\vec{a} = \\vec{b}\\times\\vec{a}$ व $\\vec{r}\\cdot\\vec{c} = d$) हल करके $|\\vec{r}|^2$ या प्रक्षेप निकालना — लगभग हर JEE Main शिफ्ट में पूछा जाता है!',
        'सदिश त्रिक गुणनफल (VTP) को लग्रांज सर्वसमिका और कोण/प्रक्षेप के साथ मिलाकर पूछे जाने वाले प्रश्न।',
        'NTA ट्रैप: $|\\vec{a}| \\ne |\\vec{b}|$ होने पर भी कोण समद्विभाजक को $\\hat{a}+\\hat{b}$ के बजाय $\\vec{a}+\\vec{b}$ लिख देना, या विकर्णों वाले क्षेत्रफल $\\frac{1}{2}|\\vec{d}_1\\times\\vec{d}_2|$ में $\\frac{1}{2}$ भूल जाना!'
      ]
    }
  }
];
