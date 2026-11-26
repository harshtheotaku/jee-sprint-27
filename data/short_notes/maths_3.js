// PW JEE Wallah Manzil 2027 One-Shot Style Short Notes — Mathematics Part 3 (Calculus & 3D Geometry)
// Covers: LCD, AOD, Indefinite Integration, Definite Integration, Area Under Curves, Differential Equations, 3D Geometry
// Bilingual: English (en) + Natural JEE Hindi (hi)

export const SHORT_NOTES_MATH_3 = [
  // =========================================================================
  // 1. LIMITS, CONTINUITY & DIFFERENTIABILITY (math-lcd)
  // =========================================================================
  {
    chapterId: 'math-lcd',
    subject: 'maths',
    weight: 1,
    readTime: '8 min',
    teacherStyle: 'Manzil 2027 · Maths (Tarun Sir / Anna Sir / Sachin Sir style)',
    youtubeQuery: 'Manzil 2027 Limits Continuity Differentiability JEE Wallah',
    diagrams: ['math-mod-corner'],
    en: {
      title: 'Limits, Continuity & Differentiability',
      tagline: 'Master 7 indeterminate forms, Taylor expansions, sharp-corner modulus traps, and functional equations for guaranteed 8 marks!',
      topics: [
        {
          heading: '1. Existence of Limit & Indeterminate Forms',
          points: [
            'A limit $\\lim_{x \\to a} f(x)$ exists iff $LHL = RHL = \\text{finite}$ value; the value $f(a)$ at $x = a$ does NOT matter for limits.',
            'There are $7$ indeterminate forms: $\\frac{0}{0}, \\frac{\\infty}{\\infty}, 0 \\times \\infty, \\infty - \\infty, 1^\\infty, 0^0, \\infty^0$. Never guess their value without simplifying!',
            'L\'Hôpital\'s Rule applies ONLY to $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$ forms: differentiate numerator and denominator separately until the indeterminacy vanishes.',
            'Sandwich (Squeeze) Theorem: If $g(x) \\le f(x) \\le h(x)$ near $a$ and $\\lim_{x \\to a} g(x) = \\lim_{x \\to a} h(x) = L$, then $\\lim_{x \\to a} f(x) = L$ — goldmine for GIF $[x]$ and $\\sum$ limits!'
          ]
        },
        {
          heading: '2. Standard Limits, 1^∞ Form & Taylor Series',
          points: [
            'When $x \\to 0$, $\\sin x, \\tan x, \\sin^{-1} x, \\tan^{-1} x, e^x - 1, \\ln(1+x)$ all behave like $x$ (first-order linear approximation).',
            'For the $1^\\infty$ form (when $f(x) \\to 1$ and $g(x) \\to \\infty$), directly jump to $\\lim [f(x)]^{g(x)} = e^{\\lim g(x)(f(x) - 1)}$.',
            'When L\'Hôpital gets messy (powers like $x^3, x^4$ in denominator), use Maclaurin/Taylor expansions up to the required degree of $x$ — fastest weapon in JEE Main!',
            'For $x \\to \\infty$ rational/radical limits, divide by the highest power of $x$; watch out when $x \\to -\\infty$ because $\\sqrt{x^2} = |x| = -x$!'
          ]
        },
        {
          heading: '3. Continuity & Types of Discontinuity',
          points: [
            '$f(x)$ is continuous at $x = a$ iff $\\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = f(a)$ (finite). Graph has no jump, hole, or vertical asymptote.',
            'Removable discontinuity: $\\lim_{x \\to a} f(x)$ exists finitely, but $\\neq f(a)$ (or $f(a)$ is undefined). Non-removable: Jump ($LHL \\neq RHL$), Infinite, or Oscillatory.',
            'Algebra of continuity: If $f, g$ are continuous, then $f \\pm g, fg, f/g$ ($g \\neq 0$), and $f(g(x))$ are continuous. Note: sum/product of two discontinuous functions CAN be continuous!',
            'Intermediate Value Theorem (IVT): If $f$ is continuous on $[a,b]$ and $f(a) \\cdot f(b) < 0$, then $f(x) = 0$ has at least one real root in $(a,b)$.'
          ]
        },
        {
          heading: '4. Differentiability & Modulus / GIF Corner Analysis',
          points: [
            '$f(x)$ is differentiable at $x = a$ iff $LHD = RHD = \\text{finite}$, where $f\'(a) = \\lim_{h \\to 0} \\frac{f(a+h) - f(a)}{h}$.',
            'Differentiability $\\implies$ Continuity, NEVER the converse! Classic example: $f(x) = |x|$ is continuous at $x = 0$ but non-differentiable due to a sharp corner ($LHD = -1, RHD = +1$).',
            'Never check differentiability by blindly taking $\\lim_{x \\to a} f\'(x)$ unless continuity at $x = a$ is FIRST verified!',
            'For composite/piecewise functions involving $|h(x)|$, $[x]$, $\\{x\\}$, or $\\max/\\min(f, g)$, suspect non-differentiability at roots of $h(x) = 0$, integer points, and intersection points $f(x) = g(x)$.'
          ]
        },
        {
          heading: '5. Functional Equations & Derivative Rules',
          points: [
            'Memorize standard continuous solutions: $f(x+y)=f(x)+f(y) \\implies f(x)=kx$; $f(x+y)=f(x)f(y) \\implies f(x)=a^x$; $f(xy)=f(x)+f(y) \\implies f(x)=k\\ln x$; $f(xy)=f(x)f(y) \\implies f(x)=x^n$.',
            'For arbitrary functional equations, find $f\'(x) = \\lim_{h \\to 0} \\frac{f(x+h)-f(x)}{h}$ using the given relation, or differentiate partially w.r.t. $y$ and put $y = 0$ (or $y = 1$).'
          ]
        }
      ],
      formulas: [
        { name: 'Trigonometric & ITF Limits', expr: '$\\lim_{x \\to 0} \\frac{\\sin x}{x} = \\lim_{x \\to 0} \\frac{\\tan x}{x} = \\lim_{x \\to 0} \\frac{\\sin^{-1} x}{x} = \\lim_{x \\to 0} \\frac{\\tan^{-1} x}{x} = 1$' },
        { name: 'Cosine & Exponential Limits', expr: '$\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2}, \\quad \\lim_{x \\to 0} \\frac{a^x - 1}{x} = \\ln a, \\quad \\lim_{x \\to 0} \\frac{\\ln(1+x)}{x} = 1$' },
        { name: '1^∞ Indeterminate Form', expr: '$\\lim_{x \\to a} [f(x)]^{g(x)} = e^{\\lim_{x \\to a} g(x)(f(x) - 1)} \\quad (f \\to 1,\\; g \\to \\infty)$' },
        { name: 'Sine & Cosine Series', expr: '$\\sin x = x - \\frac{x^3}{6} + \\frac{x^5}{120} - \\cdots, \\quad \\cos x = 1 - \\frac{x^2}{2} + \\frac{x^4}{24} - \\cdots$' },
        { name: 'Tan, Exp & Log Series', expr: '$\\tan x = x + \\frac{x^3}{3} + \\frac{2x^5}{15} + \\cdots, \\quad e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\cdots, \\quad \\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\cdots$' },
        { name: 'Binomial Expansion', expr: '$(1+x)^n = 1 + nx + \\frac{n(n-1)}{2!}x^2 + \\cdots \\quad (|x| < 1)$' },
        { name: 'Continuity Condition', expr: '$\\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = f(a) \\text{ (finite)}$' },
        { name: 'LHD & RHD Definition', expr: '$f\'(a^-) = \\lim_{h \\to 0^+} \\frac{f(a-h)-f(a)}{-h}, \\quad f\'(a^+) = \\lim_{h \\to 0^+} \\frac{f(a+h)-f(a)}{h}$' },
        { name: 'Product-Modulus Diff. Rule', expr: '$f(x) = g(x)|h(x)| \\text{ at simple root } h(a)=0 \\text{ is diff.} \\iff g(a) = 0$' },
        { name: 'Power-Modulus Smoothness', expr: '$|x - a|^p \\text{ is differentiable at } x = a \\iff p > 1 \\;\\; (\\text{e.g., } x|x| \\text{ is diff. with } f\'(0)=0)$' }
      ],
      tricks: [
        'Star Trick: For $f(x) = g(x)|x - a|$, do NOT expand piecewise! It is differentiable at $x = a$ iff $g(a) = 0$ (provided $g$ is continuous at $a$). Example: $(x^2 - 1)|x - 1|$ IS differentiable at $x = 1$, while $(x^2 + 1)|x - 1|$ is NOT.',
        'Star Trick: In JEE limits like $\\lim_{x \\to 0} \\frac{a\\sin x - bx + cx^3}{x^5} = L$, expand $\\sin x$ up to $x^5$, equate coefficients of $x^1$ and $x^3$ to $0$, and equate the $x^5$ coefficient to $L$ — solves in 20 seconds!',
        'Star Trick: For $\\lim_{x \\to a} \\frac{f(x)}{g(x)} = L$ (finite) with $g(a) = 0$, you MUST have $f(a) = 0$ first! Always extract the free equation $f(a) = 0$ before differentiating.',
        'Star Trick: To check differentiability of $\\max(f(x), g(x))$ or $\\min(f(x), g(x))$, draw a quick rough sketch! Every point where the curves cross transversely creates a sharp corner (non-differentiable), whereas a tangent touch stays smooth.'
      ],
      pyqFocus: [
        'NTA Favorite #1: Unknown parameters $(a, b, c)$ in $\\lim_{x \\to 0} \\frac{\\text{trig/exp/log}}{x^3} = L$ — almost every JEE Main shift has one direct Taylor series question!',
        'NTA Favorite #2: Counting points of non-differentiability of $|x^2 - 3x + 2| + \\cos|x| + [x]$ in an interval — remember $\\cos|x| = \\cos x$ is ALWAYS differentiable everywhere (classic trap!).',
        'NTA Trap: Checking $LHD = RHD$ by differentiating piecewise branches without checking continuity first! If $LHL \\neq RHL$, the function is automatically non-differentiable even if $f\'(a^-) = f\'(a^+)$.'
      ]
    },
    hi: {
      title: 'सीमा, सांतत्य एवं अवकलनीयता (Limits, Continuity & Differentiability)',
      tagline: '7 अनिर्धार्य रूप, टेलर प्रसार, मॉड्यूलस कॉर्नर ट्रिक्स और फलन समीकरणों से पक्के 8 अंक सुनिश्चित करें!',
      topics: [
        {
          heading: '1. सीमा का अस्तित्व एवं अनिर्धार्य रूप (Indeterminate Forms)',
          points: [
            '$\\lim_{x \\to a} f(x)$ का अस्तित्व तभी होता है जब $LHL = RHL = \\text{परिमित (finite)}$ मान हो; सीमा के लिए $x = a$ पर फलन का मान $f(a)$ मायने नहीं रखता।',
            'कुल $7$ अनिर्धार्य रूप होते हैं: $\\frac{0}{0}, \\frac{\\infty}{\\infty}, 0 \\times \\infty, \\infty - \\infty, 1^\\infty, 0^0, \\infty^0$। बिना सरल किए इनका मान कभी अनुमान न लगाएँ!',
            'एल-हॉस्पिटल नियम (L\'Hôpital\'s Rule) केवल $\\frac{0}{0}$ या $\\frac{\\infty}{\\infty}$ रूप में लगता है: अंश और हर का अलग-अलग अवकलन तब तक करें जब तक अनिर्धार्यता समाप्त न हो जाए।',
            'सैंडविच प्रमेय (Sandwich Theorem): यदि $g(x) \\le f(x) \\le h(x)$ और $\\lim_{x \\to a} g(x) = \\lim_{x \\to a} h(x) = L$, तो $\\lim_{x \\to a} f(x) = L$ — महत्तम पूर्णांक $[x]$ और योगफल $\\sum$ की सीमाओं के लिए ब्रह्मास्त्र!'
          ]
        },
        {
          heading: '2. मानक सीमाएँ, 1^∞ रूप एवं टेलर श्रेणी (Taylor Series)',
          points: [
            'जब $x \\to 0$, तो $\\sin x, \\tan x, \\sin^{-1} x, \\tan^{-1} x, e^x - 1, \\ln(1+x)$ सभी प्रथम कोटि में $x$ के समान व्यवहार करते हैं।',
            '$1^\\infty$ रूप के लिए (जब $f(x) \\to 1$ तथा $g(x) \\to \\infty$), सीधे सूत्र लगाएँ: $\\lim [f(x)]^{g(x)} = e^{\\lim g(x)(f(x) - 1)}$।',
            'जब हर में $x^3, x^4$ जैसी बड़ी घातें हों और L\'Hôpital लंबा पड़े, तो मैक्लॉरिन/टेलर प्रसार (Taylor expansion) उपयोग करें — JEE Main का सबसे तेज हथियार!',
            '$x \\to \\infty$ वाले प्रश्नों में $x$ की उच्चतम घात से भाग दें; पर $x \\to -\\infty$ होने पर सावधान रहें क्योंकि तब $\\sqrt{x^2} = |x| = -x$ होता है!'
          ]
        },
        {
          heading: '3. सांतत्य (Continuity) एवं असांतत्य के प्रकार',
          points: [
            '$f(x)$ बिंदु $x = a$ पर संतत है यदि और केवल यदि $\\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = f(a)$ (परिमित)। ग्राफ बिना पेन उठाए बनना चाहिए।',
            'निराकरणीय असांतत्य (Removable): $\\lim_{x \\to a} f(x)$ परिमित हो पर $f(a)$ के बराबर न हो। अनिराकरणीय: जंप ($LHL \\neq RHL$), अनंत, या दोलनी (Oscillatory)।',
            'यदि $f, g$ संतत हैं, तो $f \\pm g, fg, f/g$ ($g \\neq 0$), और $f(g(x))$ भी संतत होंगे। ध्यान दें: दो असंतत फलनों का योग या गुणनफल संतत हो सकता है!',
            'मध्यवर्ती मान प्रमेय (IVT): यदि $f$ अंतराल $[a,b]$ पर संतत है और $f(a) \\cdot f(b) < 0$, तो $(a,b)$ में $f(x) = 0$ का कम से कम एक वास्तविक मूल अवश्य होगा।'
          ]
        },
        {
          heading: '4. अवकलनीयता (Differentiability) एवं मॉड्यूलस/GIF के नुकीले कोने',
          points: [
            '$f(x)$ बिंदु $x = a$ पर अवकलनीय है यदि और केवल यदि $LHD = RHD = \\text{परिमित}$, जहाँ $f\'(a) = \\lim_{h \\to 0} \\frac{f(a+h) - f(a)}{h}$।',
            'अवकलनीयता $\\implies$ सांतत्य, पर इसका विलोम सत्य नहीं है! जैसे $f(x) = |x|$ बिंदु $x = 0$ पर संतत है, पर नुकीले कोने (sharp corner) के कारण अवकलनीय नहीं है ($LHD = -1, RHD = +1$)।',
            'पहले सांतत्य की जाँच किए बिना सीधे $\\lim_{x \\to a} f\'(x)$ से अवकलनीयता कभी न जाँचें!',
            '$|h(x)|$, $[x]$, $\\{x\\}$, या $\\max/\\min(f, g)$ वाले फलनों में संदिग्ध बिंदु $h(x) = 0$ के मूल, पूर्णांक बिंदु, और प्रतिच्छेदन बिंदु $f(x) = g(x)$ होते हैं।'
          ]
        },
        {
          heading: '5. फलन समीकरण (Functional Equations) एवं अवकलन नियम',
          points: [
            'मानक संतत हल याद रखें: $f(x+y)=f(x)+f(y) \\implies f(x)=kx$; $f(x+y)=f(x)f(y) \\implies f(x)=a^x$; $f(xy)=f(x)+f(y) \\implies f(x)=k\\ln x$; $f(xy)=f(x)f(y) \\implies f(x)=x^n$।',
            'किसी भी फलन समीकरण के लिए परिभाषा $f\'(x) = \\lim_{h \\to 0} \\frac{f(x+h)-f(x)}{h}$ लगाएँ या $y$ के सापेक्ष आंशिक अवकलन करके $y = 0$ (या $1$) रख दें।'
          ]
        }
      ],
      formulas: [
        { name: 'त्रिकोणमितीय एवं ITF सीमाएँ', expr: '$\\lim_{x \\to 0} \\frac{\\sin x}{x} = \\lim_{x \\to 0} \\frac{\\tan x}{x} = \\lim_{x \\to 0} \\frac{\\sin^{-1} x}{x} = \\lim_{x \\to 0} \\frac{\\tan^{-1} x}{x} = 1$' },
        { name: 'कोसाइन एवं घातांकीय सीमाएँ', expr: '$\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2}, \\quad \\lim_{x \\to 0} \\frac{a^x - 1}{x} = \\ln a, \\quad \\lim_{x \\to 0} \\frac{\\ln(1+x)}{x} = 1$' },
        { name: '1^∞ अनिर्धार्य रूप', expr: '$\\lim_{x \\to a} [f(x)]^{g(x)} = e^{\\lim_{x \\to a} g(x)(f(x) - 1)} \\quad (f \\to 1,\\; g \\to \\infty)$' },
        { name: 'साइन एवं कोसाइन श्रेणी', expr: '$\\sin x = x - \\frac{x^3}{6} + \\frac{x^5}{120} - \\cdots, \\quad \\cos x = 1 - \\frac{x^2}{2} + \\frac{x^4}{24} - \\cdots$' },
        { name: 'टैन, एक्सपोनेंशियल व लॉग श्रेणी', expr: '$\\tan x = x + \\frac{x^3}{3} + \\frac{2x^5}{15} + \\cdots, \\quad e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\cdots, \\quad \\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\cdots$' },
        { name: 'द्विपद प्रसार (Binomial)', expr: '$(1+x)^n = 1 + nx + \\frac{n(n-1)}{2!}x^2 + \\cdots \\quad (|x| < 1)$' },
        { name: 'सांतत्य की शर्त', expr: '$\\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = f(a) \\text{ (परिमित)}$' },
        { name: 'LHD एवं RHD परिभाषा', expr: '$f\'(a^-) = \\lim_{h \\to 0^+} \\frac{f(a-h)-f(a)}{-h}, \\quad f\'(a^+) = \\lim_{h \\to 0^+} \\frac{f(a+h)-f(a)}{h}$' },
        { name: 'गुणनफल-मॉड्यूलस अवकलनीयता नियम', expr: '$f(x) = g(x)|h(x)| \\text{ सरल मूल } h(a)=0 \\text{ पर अवकलनीय है} \\iff g(a) = 0$' },
        { name: 'मॉड्यूलस की घात नियम', expr: '$|x - a|^p \\text{ बिंदु } x = a \\text{ पर अवकलनीय है} \\iff p > 1 \\;\\; (\\text{जैसे } x|x| \\text{ अवकलनीय है, } f\'(0)=0)$' }
      ],
      tricks: [
        'स्टार ट्रिक: $f(x) = g(x)|x - a|$ को तोड़ने की जरूरत नहीं! यदि $g$ बिंदु $a$ पर संतत है, तो $f(x)$ बिंदु $x = a$ पर अवकलनीय होगा $\\iff g(a) = 0$। जैसे $(x^2 - 1)|x - 1|$ बिंदु $x=1$ पर अवकलनीय है, पर $(x^2 + 1)|x - 1|$ नहीं।',
        'स्टार ट्रिक: $\\lim_{x \\to 0} \\frac{a\\sin x - bx + cx^3}{x^5} = L$ जैसे प्रश्नों में $\\sin x$ का $x^5$ तक प्रसार लिखें, $x^1$ और $x^3$ के गुणांक $0$ के बराबर करें, और $x^5$ का गुणांक $L$ के बराबर — 20 सेकंड में उत्तर!',
        'स्टार ट्रिक: यदि $\\lim_{x \\to a} \\frac{f(x)}{g(x)} = L$ (परिमित) और $g(a) = 0$ हो, तो अवकलन से पहले $f(a) = 0$ अवश्य लिखें — एक समीकरण फ्री में मिल जाएगा!',
        'स्टार ट्रिक: $\\max(f(x), g(x))$ या $\\min(f(x), g(x))$ की अवकलनीयता के लिए रफ ग्राफ बनाएँ! जहाँ दोनों वक्र एक-दूसरे को काटते हैं वहाँ नुकीला कोना (अवकलनीय नहीं) बनता है, जबकि स्पर्श करने पर ग्राफ स्मूथ रहता है।'
      ],
      pyqFocus: [
        'NTA फेवरेट #1: $\\lim_{x \\to 0} \\frac{\\text{trig/exp/log}}{x^3} = L$ में अज्ञात $(a, b, c)$ निकालना — लगभग हर शिफ्ट में टेलर श्रेणी का एक सीधा सवाल आता है!',
        'NTA फेवरेट #2: किसी अंतराल में $|x^2 - 3x + 2| + \\cos|x| + [x]$ के अनवकलनीय बिंदुओं की संख्या — याद रखें $\\cos|x| = \\cos x$ हमेशा हर जगह अवकलनीय होता है (क्लासिक ट्रैप!)।',
        'NTA ट्रैप: सांतत्य जाँचे बिना सीधे शाखाओं का अवकलन करके $f\'(a^-) = f\'(a^+)$ देखना! यदि $LHL \\neq RHL$ है तो फलन स्वतः अनवकलनीय होगा।'
      ]
    }
  },

  // =========================================================================
  // 2. APPLICATION OF DERIVATIVES (math-aod)
  // =========================================================================
  {
    chapterId: 'math-aod',
    subject: 'maths',
    weight: 2,
    readTime: '7 min',
    teacherStyle: 'Manzil 2027 · Maths (Tarun Sir / Anna Sir / Sachin Sir style)',
    youtubeQuery: 'Manzil 2027 Application of Derivatives Monotonicity Maxima Minima JEE Wallah',
    diagrams: [],
    en: {
      title: 'Application of Derivatives (Monotonicity, Maxima)',
      tagline: 'Predict graph shape, prove inequalities, count real roots of cubics, and nail optimization problems with zero guesswork!',
      topics: [
        {
          heading: '1. Rate of Change of Quantities',
          points: [
            'Instantaneous rate of change of $y$ w.r.t. $x$ is $\\frac{dy}{dx}$. For time-dependent geometry problems, link variables via chain rule: $\\frac{dV}{dt} = \\frac{dV}{dr} \\cdot \\frac{dr}{dt}$.',
            'Always watch the sign: increasing quantity $\\implies$ positive rate, decreasing quantity (like ladder sliding down or water leaking) $\\implies$ negative rate.',
            'NTA Syllabus Note: Tangents & Normals and Rolle\'s/LMVT were removed from JEE Main syllabus — focus 100% on Rate of Change, Monotonicity, and Maxima/Minima!'
          ]
        },
        {
          heading: '2. Monotonicity (Increasing & Decreasing Functions)',
          points: [
            '$f(x)$ is strictly increasing on $(a,b)$ if $f\'(x) > 0$ (or $f\'(x) \\ge 0$ with equality only at isolated points, like $x^3$ at $x=0$).',
            '$f(x)$ is strictly decreasing on $(a,b)$ if $f\'(x) < 0$ (or $f\'(x) \\le 0$ with equality only at isolated points).',
            'To compare two weird numbers like $e^\\pi$ vs $\\pi^e$, build a helper function $f(x) = \\frac{\\ln x}{x}$, check its monotonicity, and compare directly!',
            'To prove an inequality $g(x) > h(x)$ for $x > a$, define $F(x) = g(x) - h(x)$, show $F(a) \\ge 0$ and $F\'(x) > 0$ for $x > a$.'
          ]
        },
        {
          heading: '3. Local Maxima, Local Minima & Critical Points',
          points: [
            'Critical points are points in the domain where either $f\'(x) = 0$ OR $f\'(x)$ does NOT exist (sharp corners like $|x|$ or vertical tangents like $x^{2/3}$).',
            'First Derivative Test: Moving left to right across $c$, if $f\'(x)$ changes sign $+ \\to -$ then Local Maximum; $- \\to +$ then Local Minimum; no sign change $\\implies$ neither.',
            'Second Derivative Test (only when $f\'(c) = 0$): $f\'\'(c) < 0 \\implies$ Local Max; $f\'\'(c) > 0 \\implies$ Local Min; $f\'\'(c) = 0 \\implies$ test fails (use First Derivative or Higher Derivative test).',
            'Discontinuous/endpoint local extrema: A point $c$ is a local max if $f(c) \\ge f(c-h)$ and $f(c) \\ge f(c+h)$ — derivative does NOT need to exist!'
          ]
        },
        {
          heading: '4. Global Extrema, Concavity & Cubic Root Analysis',
          points: [
            'Global (Absolute) Maxima/Minima on a closed interval $[a, b]$: Evaluate $f(x)$ at ALL critical points inside $(a,b)$ AND at endpoints $a, b$ — largest is global max, smallest is global min.',
            'Concavity: $f\'\'(x) > 0 \\implies$ concave upward (holds water); $f\'\'(x) < 0 \\implies$ concave downward. Point where concavity changes sign is a Point of Inflection.',
            'Cubic $f(x) = ax^3 + bx^2 + cx + d$ with local extrema at $\\alpha, \\beta$ (roots of $f\'(x) = 0$): has $3$ distinct real roots $\\iff f(\\alpha) \\cdot f(\\beta) < 0$; repeated root $\\iff f(\\alpha) \\cdot f(\\beta) = 0$; $1$ real root $\\iff f(\\alpha) \\cdot f(\\beta) > 0$.'
          ]
        },
        {
          heading: '5. Geometrical Optimization (Mensuration Maxima/Minima)',
          points: [
            'Express the target quantity (Area, Volume, Surface Area) in terms of ONE single variable using the given constraint, then set derivative $= 0$.',
            'Standard results to recognize instantly: largest rectangle in a circle is a square; largest rectangle in ellipse $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$ has area $2ab$; largest triangle in a circle is equilateral.'
          ]
        }
      ],
      formulas: [
        { name: 'Chain Rule for Rates', expr: '$\\frac{dy}{dt} = \\frac{dy}{dx} \\cdot \\frac{dx}{dt}$' },
        { name: 'Monotonicity Test', expr: '$f\'(x) \\ge 0 \\text{ (isolated zeros)} \\implies \\text{Strictly } \\uparrow, \\quad f\'(x) \\le 0 \\implies \\text{Strictly } \\downarrow$' },
        { name: 'Second Derivative Test', expr: '$f\'(c) = 0,\\; f\'\'(c) < 0 \\implies \\text{Local Max}; \\quad f\'(c) = 0,\\; f\'\'(c) > 0 \\implies \\text{Local Min}$' },
        { name: 'Global Extrema on [a,b]', expr: '$\\max_{[a,b]} f = \\max\\{f(a), f(b), f(c_1), \\dots, f(c_k)\\}, \\quad c_i \\in (a,b)$' },
        { name: 'Concavity & Inflection', expr: '$f\'\'(x) > 0 \\text{ (Concave Up)}, \\quad f\'\'(x) < 0 \\text{ (Concave Down)}, \\quad f\'\' \\text{ changes sign} \\implies \\text{Inflection}$' },
        { name: 'Cubic 3 Real Roots Rule', expr: '$f(x)=ax^3+bx^2+cx+d \\text{ has 3 distinct real roots} \\iff f(\\alpha)\\cdot f(\\beta) < 0 \\; (f\'(\\alpha)=f\'(\\beta)=0)$' },
        { name: 'Golden Inequalities', expr: '$e^x \\ge 1 + x \\; (\\forall x), \\quad \\sin x < x < \\tan x \\;\\; x \\in \\left(0, \\frac{\\pi}{2}\\right), \\quad \\frac{x}{1+x} < \\ln(1+x) < x \\; (x > 0)$' },
        { name: 'Classic e vs π Function', expr: '$f(x) = \\frac{\\ln x}{x} \\text{ has Global Max at } x = e \\implies e^\\pi > \\pi^e$' },
        { name: 'Right Cone in Sphere (Max Vol)', expr: '$h = \\frac{4R}{3}, \\quad V_{\\text{cone}} = \\frac{8}{27} V_{\\text{sphere}}$' },
        { name: 'Right Cylinder in Sphere (Max Vol)', expr: '$h = \\frac{2R}{\\sqrt{3}}, \\quad V_{\\text{cyl}} = \\frac{1}{\\sqrt{3}} V_{\\text{sphere}}$' }
      ],
      tricks: [
        'Star Trick: Never forget NON-DIFFERENTIABLE critical points! For $f(x) = |x - 2| + |x - 5|$ or $(x-1)^{2/3}$, $f\'(x) = 0$ may have zero solutions, yet the global minimum sits right at a sharp corner!',
        'Star Trick: To maximize/minimize $\\sqrt{g(x)}$ (like shortest distance from a point to a curve), ALWAYS differentiate $g(x)$ instead of $\\sqrt{g(x)}$ — same critical points, zero messy square roots!',
        'Star Trick: For a sum of moduli $f(x) = \\sum_{i=1}^n |x - a_i|$ with $a_1 \\le a_2 \\le \\dots \\le a_n$, the global minimum ALWAYS occurs at the MEDIAN of $a_1, \\dots, a_n$ — instant 5-second answer!',
        'Star Trick: For an even-degree polynomial with positive leading coefficient, if $f(x) = k$ needs $m$ real roots, sketch the rough graph using signs of $f\'(x)$ and slide the horizontal line $y = k$ up and down!'
      ],
      pyqFocus: [
        'NTA Favorite #1: Finding the number of real roots of $x^3 - 3x + k = 0$ or $e^x = kx$ using monotonicity & local extrema values — appears almost every year!',
        'NTA Favorite #2: Global maximum/minimum of piecewise or trigonometric functions on a closed interval $[a, b]$ — students frequently lose 4 marks by forgetting to check endpoints $f(a), f(b)$.',
        'NTA Trap: Concluding that a function is strictly increasing on $\\mathbb{R} \\setminus \\{0\\}$ just because $f\'(x) > 0$ there! Example: $f(x) = -\\frac{1}{x}$ has $f\'(x) = \\frac{1}{x^2} > 0$, yet $f(-1) = 1 > f(1) = -1$ (monotonicity holds only on connected intervals!).'
      ]
    },
    hi: {
      title: 'अवकलज के अनुप्रयोग (एकदिष्टता, उच्चिष्ठ एवं निम्निष्ठ)',
      tagline: 'ग्राफ का आकार पहचानें, असमिकाएँ सिद्ध करें, त्रिघात के मूल गिनें और ऑप्टिमाइजेशन सवाल चुटकियों में हल करें!',
      topics: [
        {
          heading: '1. राशियों के परिवर्तन की दर (Rate of Change)',
          points: [
            '$x$ के सापेक्ष $y$ के परिवर्तन की तात्क्षणिक दर $\\frac{dy}{dx}$ होती है। समय से जुड़े ज्यामितीय प्रश्नों में श्रृंखला नियम लगाएँ: $\\frac{dV}{dt} = \\frac{dV}{dr} \\cdot \\frac{dr}{dt}$।',
            'चिह्न का विशेष ध्यान रखें: बढ़ती हुई राशि की दर धनात्मक ($+$) और घटती हुई राशि (जैसे फिसलती सीढ़ी या रिसता पानी) की दर ऋणात्मक ($-$) होती है।',
            'NTA सिलेबस नोट: स्पर्श रेखा-अभिलंब (Tangents/Normals) तथा रोले/LMVT प्रमेय JEE Main सिलेबस से हट चुके हैं — पूरा फोकस परिवर्तन दर, एकदिष्टता और उच्चिष्ठ-निम्निष्ठ पर रखें!'
          ]
        },
        {
          heading: '2. एकदिष्टता (वर्धमान एवं ह्रासमान फलन)',
          points: [
            'यदि $(a,b)$ पर $f\'(x) > 0$ (या $f\'(x) \\ge 0$ जहाँ शून्य केवल विलगित बिंदुओं पर हो, जैसे $x^3$), तो $f(x)$ निरंतर वर्धमान (Strictly Increasing) होता है।',
            'यदि $(a,b)$ पर $f\'(x) < 0$ (या $f\'(x) \\le 0$ केवल विलगित शून्यों के साथ), तो $f(x)$ निरंतर ह्रासमान (Strictly Decreasing) होता है।',
            '$e^\\pi$ और $\\pi^e$ जैसी संख्याओं की तुलना करने के लिए सहायक फलन $f(x) = \\frac{\\ln x}{x}$ बनाएँ और उसकी एकदिष्टता से सीधे तुलना करें!',
            '$x > a$ के लिए असमिका $g(x) > h(x)$ सिद्ध करने हेतु $F(x) = g(x) - h(x)$ मानें तथा $F(a) \\ge 0$ और $F\'(x) > 0$ दिखाएँ।'
          ]
        },
        {
          heading: '3. स्थानीय उच्चिष्ठ, स्थानीय निम्निष्ठ एवं क्रांतिक बिंदु',
          points: [
            'क्रांतिक बिंदु (Critical Points) प्रांत के वे बिंदु हैं जहाँ $f\'(x) = 0$ हो या $f\'(x)$ का अस्तित्व न हो (नुकीले कोने जैसे $|x|$ या ऊर्ध्वाधर स्पर्श रेखा जैसे $x^{2/3}$)।',
            'प्रथम अवकलज परीक्षण: $c$ के बाएँ से दाएँ जाने पर यदि $f\'(x)$ का चिह्न $+ \\to -$ बदले तो स्थानीय उच्चिष्ठ; $- \\to +$ बदले तो स्थानीय निम्निष्ठ; चिह्न न बदले तो न उच्चिष्ठ न निम्निष्ठ।',
            'द्वितीय अवकलज परीक्षण (केवल जब $f\'(c) = 0$): $f\'\'(c) < 0 \\implies$ स्थानीय उच्चिष्ठ; $f\'\'(c) > 0 \\implies$ स्थानीय निम्निष्ठ; $f\'\'(c) = 0 \\implies$ परीक्षण असफल।',
            'असंतत या कोने वाले बिंदुओं पर परिभाषा याद रखें: $f(c) \\ge f(c \\pm h) \\implies$ स्थानीय उच्चिष्ठ, चाहे वहाँ अवकलज मौजूद न हो!'
          ]
        },
        {
          heading: '4. निरपेक्ष उच्चिष्ठ-निम्निष्ठ, अवतलता एवं त्रिघात के मूल',
          points: [
            'बंद अंतराल $[a, b]$ पर निरपेक्ष (Global) उच्चिष्ठ/निम्निष्ठ के लिए $(a,b)$ के सभी क्रांतिक बिंदुओं के साथ-साथ सिरों $x = a$ और $x = b$ पर भी मान निकालें — सबसे बड़ा ग्लोबल मैक्स और सबसे छोटा ग्लोबल मिन होगा।',
            'अवतलता (Concavity): $f\'\'(x) > 0 \\implies$ ऊपर की ओर अवतल (Concave Up); $f\'\'(x) < 0 \\implies$ नीचे की ओर अवतल। जहाँ $f\'\'$ चिह्न बदले वह नति परिवर्तन बिंदु (Point of Inflection) होता है।',
            'त्रिघात $f(x) = ax^3 + bx^2 + cx + d$ (जहाँ $f\'(\\alpha) = f\'(\\beta) = 0$): $3$ भिन्न वास्तविक मूल $\\iff f(\\alpha)f(\\beta) < 0$; समान मूल $\\iff f(\\alpha)f(\\beta) = 0$; $1$ वास्तविक मूल $\\iff f(\\alpha)f(\\beta) > 0$।'
          ]
        },
        {
          heading: '5. ज्यामितीय ऑप्टिमाइजेशन (क्षेत्रमिति के उच्चिष्ठ-निम्निष्ठ)',
          points: [
            'दिए गए प्रतिबंध (Constraint) की मदद से क्षेत्रफल या आयतन को केवल एक चर (Single variable) में बदलें और अवकलज को $0$ के बराबर रखें।',
            'मानक परिणाम याद रखें: वृत्त के अंदर अधिकतम क्षेत्रफल का आयत वर्ग होता है; दीर्घवृत्त $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$ में अधिकतम आयत का क्षेत्रफल $2ab$ होता है; वृत्त में अधिकतम त्रिभुज समबाहु होता है।'
          ]
        }
      ],
      formulas: [
        { name: 'परिवर्तन दर (श्रृंखला नियम)', expr: '$\\frac{dy}{dt} = \\frac{dy}{dx} \\cdot \\frac{dx}{dt}$' },
        { name: 'एकदिष्टता परीक्षण', expr: '$f\'(x) \\ge 0 \\text{ (विलगित शून्य)} \\implies \\text{निरंतर } \\uparrow, \\quad f\'(x) \\le 0 \\implies \\text{निरंतर } \\downarrow$' },
        { name: 'द्वितीय अवकलज परीक्षण', expr: '$f\'(c) = 0,\\; f\'\'(c) < 0 \\implies \\text{स्थानीय उच्चिष्ठ}; \\quad f\'(c) = 0,\\; f\'\'(c) > 0 \\implies \\text{स्थानीय निम्निष्ठ}$' },
        { name: '[a,b] पर निरपेक्ष मान', expr: '$\\max_{[a,b]} f = \\max\\{f(a), f(b), f(c_1), \\dots, f(c_k)\\}, \\quad c_i \\in (a,b)$' },
        { name: 'अवतलता एवं नति परिवर्तन', expr: '$f\'\'(x) > 0 \\text{ (ऊपर अवतल)}, \\quad f\'\'(x) < 0 \\text{ (नीचे अवतल)}, \\quad f\'\' \\text{ चिह्न बदले} \\implies \\text{नति परिवर्तन}$' },
        { name: 'त्रिघात के 3 वास्तविक मूल', expr: '$f(x)=ax^3+bx^2+cx+d \\text{ के 3 भिन्न वास्तविक मूल} \\iff f(\\alpha)\\cdot f(\\beta) < 0 \\; (f\'(\\alpha)=f\'(\\beta)=0)$' },
        { name: 'स्वर्णिम असमिकाएँ', expr: '$e^x \\ge 1 + x \\; (\\forall x), \\quad \\sin x < x < \\tan x \\;\\; x \\in \\left(0, \\frac{\\pi}{2}\\right), \\quad \\frac{x}{1+x} < \\ln(1+x) < x \\; (x > 0)$' },
        { name: 'प्रसिद्ध e बनाम π फलन', expr: '$f(x) = \\frac{\\ln x}{x} \\text{ का निरपेक्ष उच्चिष्ठ } x = e \\text{ पर} \\implies e^\\pi > \\pi^e$' },
        { name: 'गोले में अधिकतम आयतन का शंकु', expr: '$h = \\frac{4R}{3}, \\quad V_{\\text{cone}} = \\frac{8}{27} V_{\\text{sphere}}$' },
        { name: 'गोले में अधिकतम आयतन का बेलन', expr: '$h = \\frac{2R}{\\sqrt{3}}, \\quad V_{\\text{cyl}} = \\frac{1}{\\sqrt{3}} V_{\\text{sphere}}$' }
      ],
      tricks: [
        'स्टार ट्रिक: अनवकलनीय क्रांतिक बिंदुओं को कभी न भूलें! $f(x) = |x - 2| + |x - 5|$ या $(x-1)^{2/3}$ में $f\'(x) = 0$ का कोई हल नहीं होता, पर निरपेक्ष निम्निष्ठ सीधे नुकीले कोने पर मिलता है!',
        'स्टार ट्रिक: यदि $\\sqrt{g(x)}$ (जैसे बिंदु से वक्र की न्यूनतम दूरी) को अधिकतम/न्यूनतम करना हो, तो हमेशा $g(x)$ का अवकलन करें — क्रांतिक बिंदु वही रहेंगे और वर्गमूल का झंझट खत्म!',
        'स्टार ट्रिक: मॉड्यूलस के योग $f(x) = \\sum_{i=1}^n |x - a_i|$ ($a_1 \\le a_2 \\le \\dots \\le a_n$) का निरपेक्ष निम्निष्ठ हमेशा माध्यिका (MEDIAN) पर मिलता है — 5 सेकंड में उत्तर!',
        'स्टार ट्रिक: $f(x) = k$ के वास्तविक मूलों की संख्या निकालने के लिए $f\'(x)$ के चिह्नों से रफ ग्राफ बनाएँ और क्षैतिज रेखा $y = k$ को ऊपर-नीचे खिसकाकर प्रतिच्छेदन गिन लें!'
      ],
      pyqFocus: [
        'NTA फेवरेट #1: एकदिष्टता और स्थानीय उच्चिष्ठ/निम्निष्ठ की मदद से $x^3 - 3x + k = 0$ या $e^x = kx$ के वास्तविक मूलों की संख्या निकालना — लगभग हर वर्ष पूछा जाता है!',
        'NTA फेवरेट #2: बंद अंतराल $[a, b]$ पर खंडशः (piecewise) या त्रिकोणमितीय फलनों का निरपेक्ष उच्चिष्ठ/निम्निष्ठ — छात्र अक्सर सिरों $f(a), f(b)$ को जाँचना भूलकर 4 अंक गँवा देते हैं।',
        'NTA ट्रैप: $\\mathbb{R} \\setminus \\{0\\}$ पर $f\'(x) > 0$ देखकर फलन को पूरे प्रांत पर वर्धमान मान लेना! जैसे $f(x) = -\\frac{1}{x}$ में $f\'(x) = \\frac{1}{x^2} > 0$ है, फिर भी $f(-1) = 1 > f(1) = -1$ (एकदिष्टता केवल जुड़े हुए अंतरालों पर लागू होती है!)।'
      ]
    }
  },

  // =========================================================================
  // 3. INDEFINITE INTEGRATION (math-indef)
  // =========================================================================
  {
    chapterId: 'math-indef',
    subject: 'maths',
    weight: 3,
    readTime: '8 min',
    teacherStyle: 'Manzil 2027 · Maths (Tarun Sir / Anna Sir / Sachin Sir style)',
    youtubeQuery: 'Manzil 2027 Indefinite Integration JEE Wallah',
    diagrams: [],
    en: {
      title: 'Indefinite Integration',
      tagline: 'Pattern recognition is everything! Master substitution, ILATE, algebraic twins, and exact derivative spotting to crack Definite & DE too.',
      topics: [
        {
          heading: '1. Core Philosophy & Substitution Method',
          points: [
            'Integration is reverse differentiation: $\\int f(x)\\,dx = F(x) + C \\iff F\'(x) = f(x)$. In MCQs, differentiating the options can immediately verify your answer!',
            'Substitution Rule: Spot an inner function $g(x)$ whose derivative $g\'(x)\\,dx$ is sitting right there in the numerator — put $g(x) = t$.',
            'Power-pulling trick for $\\int \\frac{dx}{x(x^n + 1)}$: multiply and divide by $x^{n-1}$ and put $x^n = t$, OR pull $x^n$ out from the bracket and put $1 + x^{-n} = t$.',
            'For $\\int \\frac{dx}{(x-a)^p (x-b)^q}$ where $p + q = 2$ (like $\\sqrt{(x-a)^3(x-b)}$), pull out $(x-b)^2$ and substitute $t = \\frac{x-a}{x-b}$!'
          ]
        },
        {
          heading: '2. Quadratic & Trigonometric Standard Forms',
          points: [
            'For $\\int \\frac{px + q}{ax^2 + bx + c}\\,dx$ or $\\int \\frac{px + q}{\\sqrt{ax^2 + bx + c}}\\,dx$: write $px + q = A \\cdot (2ax + b) + B$, split into $\\frac{f\'}{f}$ (or $\\frac{f\'}{\\sqrt{f}}$) plus a pure complete-the-square form!',
            'For $\\int \\frac{dx}{a + b\\sin x}$, $\\int \\frac{dx}{a + b\\cos x}$, or $\\int \\frac{dx}{a\\sin x + b\\cos x + c}$: use half-angle tangent substitution $\\tan(x/2) = t \\implies dx = \\frac{2\\,dt}{1+t^2}$.',
            'For $\\int \\frac{dx}{a\\sin^2 x + b\\cos^2 x + c}$: divide numerator & denominator by $\\cos^2 x$, write $\\sec^2 x = 1 + \\tan^2 x$ in denominator, and put $\\tan x = t$.',
            'For $\\int \\frac{p\\sin x + q\\cos x}{a\\sin x + b\\cos x}\\,dx$: write Numerator $= A(\\text{Denominator}) + B(\\text{Derivative of Denominator})$!'
          ]
        },
        {
          heading: '3. Integration by Parts (ILATE) & Cancellation Formats',
          points: [
            'ILATE priority order for choosing first function $u$: Inverse trig $>$ Logarithmic $>$ Algebraic $>$ Trigonometric $>$ Exponential.',
            'Super-important format #1: $\\int e^x [f(x) + f\'(x)]\\,dx = e^x f(x) + C$. Also generalized: $\\int e^{kx}[k f(x) + f\'(x)]\\,dx = e^{kx}f(x) + C$.',
            'Super-important format #2: $\\int [f(x) + x f\'(x)]\\,dx = x f(x) + C$ — appears heavily when $\\ln x$ or $\\tan^{-1} x$ sits inside a messy sum!',
            'When integrating $\\ln x$ or $\\tan^{-1} x$ alone, take $v = 1$ as the second function!'
          ]
        },
        {
          heading: '4. Algebraic Twins, Partial Fractions & Irrational Forms',
          points: [
            'Algebraic Twins: $\\int \\frac{x^2 + 1}{x^4 + kx^2 + 1}\\,dx$ and $\\int \\frac{x^2 - 1}{x^4 + kx^2 + 1}\\,dx$. Divide top & bottom by $x^2$: if top is $1 + \\frac{1}{x^2}$, put $t = x - \\frac{1}{x}$; if top is $1 - \\frac{1}{x^2}$, put $t = x + \\frac{1}{x}$!',
            'For $\\int \\frac{1}{x^4 + 1}\\,dx$ or $\\int \\frac{x^2}{x^4 + 1}\\,dx$: rewrite numerator as $\\frac{1}{2}[(x^2+1) \\mp (x^2-1)]$ to split into two Algebraic Twins!',
            'Partial Fractions (proper rational functions, $\\deg N < \\deg D$): use the Heaviside Cover-Up Method for distinct linear factors to find coefficients mentally in 5 seconds.',
            'Irrational standard substitutions: $\\frac{1}{L\\sqrt{Q}} \\to L = \\frac{1}{t}$; $\\frac{1}{Q_1\\sqrt{Q_2}}$ (pure quadratics $ax^2+b$) $\\to x = \\frac{1}{t}$ (or pull $x^2$ out).'
          ]
        }
      ],
      formulas: [
        { name: 'Log & Root Substitutions', expr: '$\\int \\frac{f\'(x)}{f(x)}\\,dx = \\ln|f(x)| + C, \\quad \\int \\frac{f\'(x)}{\\sqrt{f(x)}}\\,dx = 2\\sqrt{f(x)} + C$' },
        { name: 'Inverse Tan & Log Quadratics', expr: '$\\int \\frac{dx}{x^2 + a^2} = \\frac{1}{a}\\tan^{-1}\\left(\\frac{x}{a}\\right) + C, \\quad \\int \\frac{dx}{x^2 - a^2} = \\frac{1}{2a}\\ln\\left|\\frac{x-a}{x+a}\\right| + C$' },
        { name: 'Root Quadratic Forms', expr: '$\\int \\frac{dx}{\\sqrt{a^2 - x^2}} = \\sin^{-1}\\left(\\frac{x}{a}\\right) + C, \\quad \\int \\frac{dx}{\\sqrt{x^2 \\pm a^2}} = \\ln\\left|x + \\sqrt{x^2 \\pm a^2}\\right| + C$' },
        { name: 'Standard Area Root Forms', expr: '$\\int \\sqrt{a^2 - x^2}\\,dx = \\frac{x}{2}\\sqrt{a^2 - x^2} + \\frac{a^2}{2}\\sin^{-1}\\left(\\frac{x}{a}\\right) + C$' },
        { name: 'Hyperbolic Root Form', expr: '$\\int \\sqrt{x^2 \\pm a^2}\\,dx = \\frac{x}{2}\\sqrt{x^2 \\pm a^2} \\pm \\frac{a^2}{2}\\ln\\left|x + \\sqrt{x^2 \\pm a^2}\\right| + C$' },
        { name: 'Integration by Parts', expr: '$\\int u\\,v\\,dx = u\\int v\\,dx - \\int \\left(\\frac{du}{dx} \\int v\\,dx\\right)dx$' },
        { name: 'e^x Master Cancellation', expr: '$\\int e^x[f(x) + f\'(x)]\\,dx = e^x f(x) + C$' },
        { name: 'x·f(x) Master Cancellation', expr: '$\\int [f(x) + x f\'(x)]\\,dx = x f(x) + C$' },
        { name: 'e^(ax) Trig Formulas', expr: '$\\int e^{ax}\\sin(bx)\\,dx = \\frac{e^{ax}}{a^2+b^2}(a\\sin bx - b\\cos bx) + C, \\quad \\int e^{ax}\\cos(bx)\\,dx = \\frac{e^{ax}}{a^2+b^2}(a\\cos bx + b\\sin bx) + C$' },
        { name: 'Sec & Cosec Integrals', expr: '$\\int \\sec x\\,dx = \\ln|\\sec x + \\tan x| + C, \\quad \\int \\csc x\\,dx = \\ln|\\csc x - \\cot x| + C$' }
      ],
      tricks: [
        'Star Trick: For $\\int \\frac{dx}{(x-a)^p(x-b)^q}$ with $p + q = 2$, NEVER expand! Just pull out $(x-b)^2$ from denominator and put $t = \\frac{x-a}{x-b}$ — converts instantly to $\\int t^{-p}\\,dt$!',
        'Star Trick: In JEE Main, whenever you see $\\int e^{g(x)}(\\dots)\\,dx$, suspect $\\int e^t[f(t)+f\'(t)]\\,dt$ or direct product derivative $\\frac{d}{dx}[e^{g(x)} h(x)]$ — check if the coefficient of $e^{g(x)}$ is $g\'(x)h(x) + h\'(x)$!',
        'Star Trick: For $\\int \\frac{dx}{x^m(ax^n + b)^p}$, pull the highest power $x^n$ out of the bracket! If $\\frac{m + np - 1}{n}$ is an integer, putting $a + bx^{-n} = t$ kills the integral in 2 lines.',
        'Star Trick: When NTA asks $I = \\int f(x)\\,dx = g(x) + C$ and asks for $g(1)$ or an unknown constant in $g(x)$, just DIFFERENTIATE the given RHS $g(x)$ and compare directly with the integrand $f(x)$ — zero integration required!'
      ],
      pyqFocus: [
        'NTA Favorite #1: $\\int \\frac{dx}{(x-a)^{3/4}(x-b)^{5/4}}$ or power-pulling $\\int \\frac{x^{n-1}}{(x^n+1)^k}\\,dx$ — the single most repeated indefinite pattern in 2022–2025 JEE Main!',
        'NTA Favorite #2: Hidden $e^x[f(x)+f\'(x)]$ or $\\frac{d}{dx}[f(x)\\cdot g(x)]$ patterns disguised with $\\sin x, \\cos x, \\ln x$ — always check if the integrand is an exact derivative of a product or quotient.',
        'NTA Trap: Losing the modulus sign inside $\\ln|x|$ or forgetting that $\\int \\frac{dx}{a^2-x^2} = \\frac{1}{2a}\\ln\\left|\\frac{a+x}{a-x}\\right|$ (NOT $\\frac{x-a}{x+a}$), which flips the sign of initial-condition constants!'
      ]
    },
    hi: {
      title: 'अनिश्चित समाकलन (Indefinite Integration)',
      tagline: 'पैटर्न पहचानना ही असली कुंजी है! प्रतिस्थापन, ILATE, अलजेब्राइक ट्विन्स और सीधा अवकलज पहचानना सीखें।',
      topics: [
        {
          heading: '1. मूल अवधारणा एवं प्रतिस्थापन विधि (Substitution)',
          points: [
            'समाकलन अवकलन की विपरीत प्रक्रिया है: $\\int f(x)\\,dx = F(x) + C \\iff F\'(x) = f(x)$। बहुविकल्पीय प्रश्नों में विकल्पों का अवकलन करके भी उत्तर तुरंत जाँचा जा सकता है!',
            'प्रतिस्थापन नियम: प्रश्न में ऐसा फलन $g(x)$ खोजें जिसका अवकलज $g\'(x)\\,dx$ अंश में मौजूद हो — सीधे $g(x) = t$ रख दें।',
            '$\\int \\frac{dx}{x(x^n + 1)}$ के लिए पावर-पुलिंग ट्रिक: कोष्ठक से $x^n$ बाहर निकालें और $1 + x^{-n} = t$ मानें (या अंश-हर में $x^{n-1}$ से गुणा करें)।',
            '$\\int \\frac{dx}{(x-a)^p (x-b)^q}$ जहाँ $p + q = 2$ हो, हर से $(x-b)^2$ बाहर निकालकर $t = \\frac{x-a}{x-b}$ प्रतिस्थापित करें!'
          ]
        },
        {
          heading: '2. द्विघात एवं त्रिकोणमितीय मानक रूप',
          points: [
            '$\\int \\frac{px + q}{ax^2 + bx + c}\\,dx$ या $\\int \\frac{px + q}{\\sqrt{ax^2 + bx + c}}\\,dx$ के लिए: $px + q = A(2ax + b) + B$ लिखकर दो भागों में तोड़ें — एक $\\frac{f\'}{f}$ (या $\\frac{f\'}{\\sqrt{f}}$) और दूसरा पूर्ण वर्ग रूप!',
            '$\\int \\frac{dx}{a + b\\sin x}$, $\\int \\frac{dx}{a + b\\cos x}$, या $\\int \\frac{dx}{a\\sin x + b\\cos x + c}$ में अर्ध-कोण प्रतिस्थापन $\\tan(x/2) = t \\implies dx = \\frac{2\\,dt}{1+t^2}$ लगाएँ।',
            '$\\int \\frac{dx}{a\\sin^2 x + b\\cos^2 x + c}$ में अंश व हर को $\\cos^2 x$ से भाग दें, हर में $\\sec^2 x = 1 + \\tan^2 x$ रखें और $\\tan x = t$ मानें।',
            '$\\int \\frac{p\\sin x + q\\cos x}{a\\sin x + b\\cos x}\\,dx$ में अंश $= A(\\text{हर}) + B(\\text{हर का अवकलज})$ लिखें!'
          ]
        },
        {
          heading: '3. खंडशः समाकलन (ILATE) एवं कैंसिलेशन रूप',
          points: [
            'प्रथम फलन $u$ चुनने का ILATE क्रम: Inverse trig $>$ Logarithmic $>$ Algebraic $>$ Trigonometric $>$ Exponential।',
            'सुपर-इम्पॉर्टेंट रूप #1: $\\int e^x [f(x) + f\'(x)]\\,dx = e^x f(x) + C$ तथा सामान्य रूप $\\int e^{kx}[k f(x) + f\'(x)]\\,dx = e^{kx}f(x) + C$।',
            'सुपर-इम्पॉर्टेंट रूप #2: $\\int [f(x) + x f\'(x)]\\,dx = x f(x) + C$ — जब $\\ln x$ या $\\tan^{-1} x$ योग के अंदर हों तब खूब आता है!',
            'अकेले $\\ln x$ या $\\tan^{-1} x$ का समाकलन करते समय दूसरे फलन के रूप में $v = 1$ मानें!'
          ]
        },
        {
          heading: '4. अलजेब्राइक ट्विन्स, आंशिक भिन्न एवं अपरिमेय रूप',
          points: [
            'अलजेब्राइक ट्विन्स: $\\int \\frac{x^2 \\pm 1}{x^4 + kx^2 + 1}\\,dx$ में अंश व हर को $x^2$ से भाग दें। यदि अंश $1 + \\frac{1}{x^2}$ है तो $t = x - \\frac{1}{x}$ और यदि $1 - \\frac{1}{x^2}$ है तो $t = x + \\frac{1}{x}$ रखें!',
            '$\\int \\frac{1}{x^4 + 1}\\,dx$ या $\\int \\frac{x^2}{x^4 + 1}\\,dx$ के लिए अंश को $\\frac{1}{2}[(x^2+1) \\mp (x^2-1)]$ लिखकर दो ट्विन्स में बाँट लें!',
            'आंशिक भिन्न (Partial Fractions, जब अंश की घात $<$ हर की घात): भिन्न रैखिक गुणनखंडों के लिए हेवीसाइड कवर-अप विधि से 5 सेकंड में गुणांक निकालें।',
            'अपरिमेय मानक प्रतिस्थापन: $\\frac{1}{L\\sqrt{Q}} \\to L = \\frac{1}{t}$; $\\frac{1}{Q_1\\sqrt{Q_2}}$ (शुद्ध द्विघात $ax^2+b$) $\\to x = \\frac{1}{t}$।'
          ]
        }
      ],
      formulas: [
        { name: 'लॉग एवं वर्गमूल प्रतिस्थापन', expr: '$\\int \\frac{f\'(x)}{f(x)}\\,dx = \\ln|f(x)| + C, \\quad \\int \\frac{f\'(x)}{\\sqrt{f(x)}}\\,dx = 2\\sqrt{f(x)} + C$' },
        { name: 'टैन-इनवर्स एवं लॉग द्विघात', expr: '$\\int \\frac{dx}{x^2 + a^2} = \\frac{1}{a}\\tan^{-1}\\left(\\frac{x}{a}\\right) + C, \\quad \\int \\frac{dx}{x^2 - a^2} = \\frac{1}{2a}\\ln\\left|\\frac{x-a}{x+a}\\right| + C$' },
        { name: 'वर्गमूल द्विघात रूप', expr: '$\\int \\frac{dx}{\\sqrt{a^2 - x^2}} = \\sin^{-1}\\left(\\frac{x}{a}\\right) + C, \\quad \\int \\frac{dx}{\\sqrt{x^2 \\pm a^2}} = \\ln\\left|x + \\sqrt{x^2 \\pm a^2}\\right| + C$' },
        { name: 'मानक क्षेत्रफल वर्गमूल रूप', expr: '$\\int \\sqrt{a^2 - x^2}\\,dx = \\frac{x}{2}\\sqrt{a^2 - x^2} + \\frac{a^2}{2}\\sin^{-1}\\left(\\frac{x}{a}\\right) + C$' },
        { name: 'हाइपरबॉलिक वर्गमूल रूप', expr: '$\\int \\sqrt{x^2 \\pm a^2}\\,dx = \\frac{x}{2}\\sqrt{x^2 \\pm a^2} \\pm \\frac{a^2}{2}\\ln\\left|x + \\sqrt{x^2 \\pm a^2}\\right| + C$' },
        { name: 'खंडशः समाकलन (By Parts)', expr: '$\\int u\\,v\\,dx = u\\int v\\,dx - \\int \\left(\\frac{du}{dx} \\int v\\,dx\\right)dx$' },
        { name: 'e^x मास्टर कैंसिलेशन', expr: '$\\int e^x[f(x) + f\'(x)]\\,dx = e^x f(x) + C$' },
        { name: 'x·f(x) मास्टर कैंसिलेशन', expr: '$\\int [f(x) + x f\'(x)]\\,dx = x f(x) + C$' },
        { name: 'e^(ax) त्रिकोणमितीय सूत्र', expr: '$\\int e^{ax}\\sin(bx)\\,dx = \\frac{e^{ax}}{a^2+b^2}(a\\sin bx - b\\cos bx) + C, \\quad \\int e^{ax}\\cos(bx)\\,dx = \\frac{e^{ax}}{a^2+b^2}(a\\cos bx + b\\sin bx) + C$' },
        { name: 'Sec एवं Cosec समाकलन', expr: '$\\int \\sec x\\,dx = \\ln|\\sec x + \\tan x| + C, \\quad \\int \\csc x\\,dx = \\ln|\\csc x - \\cot x| + C$' }
      ],
      tricks: [
        'स्टार ट्रिक: $\\int \\frac{dx}{(x-a)^p(x-b)^q}$ जहाँ $p + q = 2$ हो, कभी विस्तार न करें! हर से $(x-b)^2$ बाहर निकालें और $t = \\frac{x-a}{x-b}$ रख दें — तुरंत $\\int t^{-p}\\,dt$ बन जाएगा!',
        'स्टार ट्रिक: जब भी $\\int e^{g(x)}(\\dots)\\,dx$ दिखे, तो तुरंत जाँचें कि क्या अंदर का पद $g\'(x)h(x) + h\'(x)$ रूप का है — सीधे $e^{g(x)}h(x) + C$ उत्तर आएगा!',
        'स्टार ट्रिक: $\\int \\frac{dx}{x^m(ax^n + b)^p}$ में कोष्ठक से उच्चतम घात $x^n$ बाहर निकालें! यदि $\\frac{m + np - 1}{n}$ पूर्णांक हो, तो $a + bx^{-n} = t$ रखने से 2 लाइन में हल हो जाता है।',
        'स्टार ट्रिक: जब NTA दे कि $\\int f(x)\\,dx = g(x) + C$ और $g(x)$ में कोई अज्ञात नियतांक पूछे, तो समाकलन करने के बजाय सीधे दाएँ पक्ष $g(x)$ का अवकलन करके $f(x)$ से तुलना करें!'
      ],
      pyqFocus: [
        'NTA फेवरेट #1: $\\int \\frac{dx}{(x-a)^{3/4}(x-b)^{5/4}}$ और पावर-पुलिंग $\\int \\frac{x^{n-1}}{(x^n+1)^k}\\,dx$ — 2022 से 2025 JEE Main में सबसे अधिक बार दोहराया गया पैटर्न!',
        'NTA फेवरेट #2: $\\sin x, \\cos x, \\ln x$ के भीतर छिपा $e^x[f(x)+f\'(x)]$ या गुणनफल का सीधा अवकलज $\\frac{d}{dx}[f(x)g(x)]$।',
        'NTA ट्रैप: $\\ln|x|$ में मॉड्यूलस भूलना या $\\int \\frac{dx}{a^2-x^2} = \\frac{1}{2a}\\ln\\left|\\frac{a+x}{a-x}\\right|$ को गलती से $\\frac{x-a}{x+a}$ लिख देना, जिससे नियतांक $C$ का चिह्न उल्टा हो जाता है!'
      ]
    }
  },

  // =========================================================================
  // 4. DEFINITE INTEGRATION (math-def)
  // =========================================================================
  {
    chapterId: 'math-def',
    subject: 'maths',
    weight: 1,
    readTime: '8 min',
    teacherStyle: 'Manzil 2027 · Maths (Tarun Sir / Anna Sir / Sachin Sir style)',
    youtubeQuery: 'Manzil 2027 Definite Integration JEE Wallah',
    diagrams: [],
    en: {
      title: 'Definite Integration',
      tagline: 'King\'s Property, Queen\'s Property, Newton-Leibniz, Walli\'s Formula & GIF splitting — the highest ROI calculus chapter in JEE Main!',
      topics: [
        {
          heading: '1. Fundamental Theorem, Splitting & Substitution',
          points: [
            '$\\int_a^b f(x)\\,dx = F(b) - F(a)$ is a fixed number independent of the dummy variable. Swapping limits flips the sign: $\\int_a^b f(x)\\,dx = -\\int_b^a f(x)\\,dx$.',
            'ALWAYS change limits when substituting $t = g(x)$! Warning: $g(x)$ must be continuous & monotonic on $[a,b]$ — if not (e.g., $t = \\sin x$ on $[0, \\pi]$), split the interval first!',
            'For Modulus $|h(x)|$, GIF $[x]$, or fractional part $\\{x\\}$: split the integral at every point where the expression inside $|\\cdot|$ hits $0$ or the inside of $[\\cdot]$ hits an integer.'
          ]
        },
        {
          heading: '2. King\'s, Queen\'s, Even-Odd & Periodic Properties',
          points: [
            'King\'s Property (90% of JEE problems!): $I = \\int_a^b f(x)\\,dx = \\int_a^b f(a+b-x)\\,dx$. Add the two equations ($2I$) to kill ugly factors like $x$, $1+e^x$, or $\\sin x + \\cos x$!',
            'Even-Odd Property on $[-a, a]$: $\\int_{-a}^a f(x)\\,dx = \\int_0^a [f(x) + f(-x)]\\,dx$ — equals $0$ if $f$ is odd, and $2\\int_0^a f(x)\\,dx$ if $f$ is even.',
            'Queen\'s Property on $[0, 2a]$: $\\int_0^{2a} f(x)\\,dx = \\int_0^a [f(x) + f(2a-x)]\\,dx$. If $f(2a-x) = f(x)$, halve the limit and double; if $f(2a-x) = -f(x)$, integral is $0$!',
            'Periodic Functions (period $T$): $\\int_0^{nT} f(x)\\,dx = n\\int_0^T f(x)\\,dx$ and $\\int_a^{a+nT} f(x)\\,dx = n\\int_0^T f(x)\\,dx$ (shift-invariant over full periods!).'
          ]
        },
        {
          heading: '3. Newton-Leibniz Rule (Differentiation Under Integral)',
          points: [
            'If $F(x) = \\int_{g(x)}^{h(x)} f(t)\\,dt$, then $F\'(x) = f(h(x))\\cdot h\'(x) - f(g(x))\\cdot g\'(x)$. Note: $x$ must NOT be inside $f(t)$; if it is, pull $x$ outside or substitute first!',
            'Used massively in two NTA favorites: (i) $\\frac{0}{0}$ limits with integrals (apply L\'Hôpital + Leibniz!), and (ii) integral equations like $f(x) = x^2 + \\int_0^x t f(t)\\,dt$ (differentiate both sides to turn into a Differential Equation!).'
          ]
        },
        {
          heading: '4. Walli\'s Formula, Standard Values & Limit as a Sum',
          points: [
            'Walli\'s Formula evaluates $\\int_0^{\\pi/2} \\sin^m x \\cos^n x\\,dx$ in 10 seconds without any reduction formula — just remember to multiply by $\\frac{\\pi}{2}$ ONLY when BOTH $m$ and $n$ are even!',
            'Limit as a Sum: Convert $\\lim_{n\\to\\infty} \\frac{1}{n} \\sum_{r=an}^{bn} f\\left(\\frac{r}{n}\\right)$ into $\\int_a^b f(x)\\,dx$ by setting $\\frac{r}{n} \\to x$, $\\frac{1}{n} \\to dx$, lower limit $= \\lim \\frac{r_{\\min}}{n}$, upper limit $= \\lim \\frac{r_{\\max}}{n}$.',
            'Estimation & Inequalities: If $m \\le f(x) \\le M$ on $[a,b]$, then $m(b-a) \\le \\int_a^b f(x)\\,dx \\le M(b-a)$; and $\\left|\\int_a^b f(x)\\,dx\\right| \\le \\int_a^b |f(x)|\\,dx$.'
          ]
        }
      ],
      formulas: [
        { name: 'King\'s Property', expr: '$\\int_a^b f(x)\\,dx = \\int_a^b f(a+b-x)\\,dx$' },
        { name: 'King\'s Instant Corollary', expr: '$\\int_a^b \\frac{f(x)}{f(x) + f(a+b-x)}\\,dx = \\frac{b-a}{2}$' },
        { name: 'Even-Odd & Symmetric Form', expr: '$\\int_{-a}^a f(x)\\,dx = \\int_0^a [f(x)+f(-x)]\\,dx, \\quad \\int_{-a}^a \\frac{g_{\\text{even}}(x)}{1 + b^{h_{\\text{odd}}(x)}}\\,dx = \\int_0^a g_{\\text{even}}(x)\\,dx$' },
        { name: 'Queen\'s Property', expr: '$\\int_0^{2a} f(x)\\,dx = \\int_0^a [f(x) + f(2a-x)]\\,dx$' },
        { name: 'Periodic Property', expr: '$f(x+T)=f(x) \\implies \\int_{a}^{a+nT} f(x)\\,dx = n\\int_0^T f(x)\\,dx$' },
        { name: 'Newton-Leibniz Rule', expr: '$\\frac{d}{dx}\\int_{g(x)}^{h(x)} f(t)\\,dt = f(h(x))\\cdot h\'(x) - f(g(x))\\cdot g\'(x)$' },
        { name: 'Walli\'s Formula', expr: '$\\int_0^{\\pi/2} \\sin^m x \\cos^n x\\,dx = \\frac{[(m-1)(m-3)\\cdots][(n-1)(n-3)\\cdots]}{(m+n)(m+n-2)\\cdots} \\cdot K \\;\\; \\left(K = \\frac{\\pi}{2} \\text{ if } m,n \\text{ both even, else } 1\\right)$' },
        { name: 'Must-Know Log Integrals', expr: '$\\int_0^{\\pi/2} \\ln(\\sin x)\\,dx = \\int_0^{\\pi/2} \\ln(\\cos x)\\,dx = -\\frac{\\pi}{2}\\ln 2, \\quad \\int_0^{\\pi/4} \\ln(1+\\tan x)\\,dx = \\frac{\\pi}{8}\\ln 2$' },
        { name: 'Limit of a Sum', expr: '$\\lim_{n\\to\\infty} \\frac{1}{n}\\sum_{r=\\alpha(n)}^{\\beta(n)} f\\left(\\frac{r}{n}\\right) = \\int_a^b f(x)\\,dx \\quad \\left(a=\\lim\\frac{\\alpha(n)}{n},\\; b=\\lim\\frac{\\beta(n)}{n}\\right)$' },
        { name: 'Integral Bounds Inequality', expr: '$m \\le f(x) \\le M \\text{ on } [a,b] \\implies m(b-a) \\le \\int_a^b f(x)\\,dx \\le M(b-a)$' }
      ],
      tricks: [
        'Star Trick: Whenever you see $\\int_{-a}^a \\frac{f(x)}{1 + k^{g(x)}}\\,dx$ where $f$ is EVEN and $g$ is ODD (like $\\frac{\\cos x}{1+e^x}$ or $\\frac{x^2}{1+2^{\\sin x}}$), directly drop the $1 + k^{g(x)}$ denominator and change limits to $\\int_0^a f(x)\\,dx$ — saves 2 full minutes!',
        'Star Trick: For $\\int_0^n \\{x\\}\\,dx$ (fractional part), each unit interval $[k, k+1]$ gives area $\\frac{1}{2}$, so $\\int_0^n \\{x\\}\\,dx = \\frac{n}{2}$! And for $[x]$ on $[0, n]$: $\\int_0^n [x]\\,dx = 0 + 1 + 2 + \\dots + (n-1) = \\frac{n(n-1)}{2}$.',
        'Star Trick: When an integral has $\\int_0^a x f(\\sin x)\\,dx$, apply King\'s Property immediately to kick $x$ out: $\\int_0^\\pi x f(\\sin x)\\,dx = \\frac{\\pi}{2} \\int_0^\\pi f(\\sin x)\\,dx = \\pi \\int_0^{\\pi/2} f(\\sin x)\\,dx$.',
        'Star Trick: In integral equations like $f(x) = g(x) + \\int_0^1 (x+t) f(t)\\,dt$ (with CONSTANT limits!), do NOT differentiate — denote $c_1 = \\int_0^1 f(t)\\,dt$ and $c_2 = \\int_0^1 t f(t)\\,dt$ as constants, substitute $f(x)$ back into $c_1, c_2$, and solve 2 linear equations!'
      ],
      pyqFocus: [
        'NTA Favorite #1: $\\int_a^b \\frac{f(x)}{1+e^{g(x)}}\\,dx$ and King\'s Property + Queen\'s Property combinations — virtually 1 guaranteed question per shift!',
        'NTA Favorite #2: GIF $[x^2]$ or $[\\sqrt{x}]$ or $|\\sin x - \\cos x|$ integrals — split at exact integer/zero transitions carefully (for $[x^2]$ on $[0,2]$, split at $1, \\sqrt{2}, \\sqrt{3}, 2$!).',
        'NTA Trap: Using $t = x^2$ on $[-1, 2]$ directly gives $\\int_1^4$ which is WRONG because $x^2$ is not monotonic on $[-1,2]$! Always split at $x = 0$ (or separate even/odd parts first).'
      ]
    },
    hi: {
      title: 'निश्चित समाकलन (Definite Integration)',
      tagline: 'किंग प्रॉपर्टी, क्वीन प्रॉपर्टी, न्यूटन-लेबनीज़, वॉली सूत्र और GIF विभाजन — JEE Main कैलकुलस का सबसे अधिक अंक देने वाला अध्याय!',
      topics: [
        {
          heading: '1. मूलभूत प्रमेय, अंतराल विभाजन एवं प्रतिस्थापन',
          points: [
            '$\\int_a^b f(x)\\,dx = F(b) - F(a)$ एक निश्चित संख्या होती है जो चर के नाम पर निर्भर नहीं करती। सीमाएँ बदलने पर चिह्न बदल जाता है: $\\int_a^b f(x)\\,dx = -\\int_b^a f(x)\\,dx$।',
            '$t = g(x)$ प्रतिस्थापन करते समय सीमाएँ अवश्य बदलें! सावधानी: $[a,b]$ पर $g(x)$ संतत व एकदिष्ट होना चाहिए — अन्यथा पहले अंतराल को तोड़ें!',
            'मॉड्यूलस $|h(x)|$, महत्तम पूर्णांक $[x]$, या भिन्नात्मक भाग $\\{x\\}$ के लिए: जहाँ $|\\cdot|$ के अंदर $0$ बने या $[\\cdot]$ के अंदर पूर्णांक आए, हर उस बिंदु पर समाकलन को तोड़ें।'
          ]
        },
        {
          heading: '2. किंग, क्वीन, सम-विषम एवं आवर्ती गुणधर्म',
          points: [
            'किंग प्रॉपर्टी (90% JEE प्रश्नों की जान!): $I = \\int_a^b f(x)\\,dx = \\int_a^b f(a+b-x)\\,dx$। दोनों समीकरणों को जोड़कर ($2I$) कठिन पद जैसे $x$, $1+e^x$, या $\\sin x + \\cos x$ तुरंत खत्म करें!',
            '$[-a, a]$ पर सम-विषम गुणधर्म: $\\int_{-a}^a f(x)\\,dx = \\int_0^a [f(x) + f(-x)]\\,dx$ — यदि $f$ विषम है तो $0$, यदि सम है तो $2\\int_0^a f(x)\\,dx$।',
            '$[0, 2a]$ पर क्वीन प्रॉपर्टी: $\\int_0^{2a} f(x)\\,dx = \\int_0^a [f(x) + f(2a-x)]\\,dx$। यदि $f(2a-x) = f(x)$ तो सीमा आधी और आगे $2$; यदि $f(2a-x) = -f(x)$ तो उत्तर सीधा $0$!',
            'आवर्ती फलन (आवर्तकाल $T$): $\\int_0^{nT} f(x)\\,dx = n\\int_0^T f(x)\\,dx$ तथा $\\int_a^{a+nT} f(x)\\,dx = n\\int_0^T f(x)\\,dx$।'
          ]
        },
        {
          heading: '3. न्यूटन-लेबनीज़ नियम (समाकलन के अंदर अवकलन)',
          points: [
            'यदि $F(x) = \\int_{g(x)}^{h(x)} f(t)\\,dt$, तो $F\'(x) = f(h(x))\\cdot h\'(x) - f(g(x))\\cdot g\'(x)$। ध्यान दें: $f(t)$ के अंदर $x$ नहीं होना चाहिए; यदि हो तो पहले बाहर निकालें या प्रतिस्थापन करें!',
            'NTA के दो सबसे प्रिय उपयोग: (i) समाकलन वाली $\\frac{0}{0}$ सीमाएँ (L\'Hôpital + Leibniz लगाएँ!), और (ii) समाकल समीकरण जैसे $f(x) = x^2 + \\int_0^x t f(t)\\,dt$ (दोनों ओर अवकलन करके अवकल समीकरण बनाएँ!)।'
          ]
        },
        {
          heading: '4. वॉली सूत्र, मानक मान एवं योग की सीमा',
          points: [
            'वॉली सूत्र (Walli\'s Formula) $\\int_0^{\\pi/2} \\sin^m x \\cos^n x\\,dx$ को 10 सेकंड में हल करता है — बस याद रखें कि $\\frac{\\pi}{2}$ से गुणा केवल तभी करना है जब $m$ और $n$ दोनों सम (even) हों!',
            'योग की सीमा (Limit as a Sum): $\\lim_{n\\to\\infty} \\frac{1}{n} \\sum_{r=an}^{bn} f\\left(\\frac{r}{n}\\right)$ को $\\int_a^b f(x)\\,dx$ में बदलें जहाँ $\\frac{r}{n} \\to x$, $\\frac{1}{n} \\to dx$, निचली सीमा $= \\lim \\frac{r_{\\min}}{n}$, ऊपरी सीमा $= \\lim \\frac{r_{\\max}}{n}$।',
            'असमिका एवं आकलन: यदि $[a,b]$ पर $m \\le f(x) \\le M$, तो $m(b-a) \\le \\int_a^b f(x)\\,dx \\le M(b-a)$; तथा $\\left|\\int_a^b f(x)\\,dx\\right| \\le \\int_a^b |f(x)|\\,dx$।'
          ]
        }
      ],
      formulas: [
        { name: 'किंग प्रॉपर्टी (King\'s Property)', expr: '$\\int_a^b f(x)\\,dx = \\int_a^b f(a+b-x)\\,dx$' },
        { name: 'किंग का सीधा परिणाम', expr: '$\\int_a^b \\frac{f(x)}{f(x) + f(a+b-x)}\\,dx = \\frac{b-a}{2}$' },
        { name: 'सम-विषम एवं सममित रूप', expr: '$\\int_{-a}^a f(x)\\,dx = \\int_0^a [f(x)+f(-x)]\\,dx, \\quad \\int_{-a}^a \\frac{g_{\\text{even}}(x)}{1 + b^{h_{\\text{odd}}(x)}}\\,dx = \\int_0^a g_{\\text{even}}(x)\\,dx$' },
        { name: 'क्वीन प्रॉपर्टी (Queen\'s Property)', expr: '$\\int_0^{2a} f(x)\\,dx = \\int_0^a [f(x) + f(2a-x)]\\,dx$' },
        { name: 'आवर्ती गुणधर्म', expr: '$f(x+T)=f(x) \\implies \\int_{a}^{a+nT} f(x)\\,dx = n\\int_0^T f(x)\\,dx$' },
        { name: 'न्यूटन-लेबनीज़ नियम', expr: '$\\frac{d}{dx}\\int_{g(x)}^{h(x)} f(t)\\,dt = f(h(x))\\cdot h\'(x) - f(g(x))\\cdot g\'(x)$' },
        { name: 'वॉली सूत्र (Walli\'s Formula)', expr: '$\\int_0^{\\pi/2} \\sin^m x \\cos^n x\\,dx = \\frac{[(m-1)(m-3)\\cdots][(n-1)(n-3)\\cdots]}{(m+n)(m+n-2)\\cdots} \\cdot K \\;\\; \\left(K = \\frac{\\pi}{2} \\text{ यदि } m,n \\text{ दोनों सम, अन्यथा } 1\\right)$' },
        { name: 'अति-महत्वपूर्ण लॉग समाकलन', expr: '$\\int_0^{\\pi/2} \\ln(\\sin x)\\,dx = \\int_0^{\\pi/2} \\ln(\\cos x)\\,dx = -\\frac{\\pi}{2}\\ln 2, \\quad \\int_0^{\\pi/4} \\ln(1+\\tan x)\\,dx = \\frac{\\pi}{8}\\ln 2$' },
        { name: 'योग की सीमा (Limit of Sum)', expr: '$\\lim_{n\\to\\infty} \\frac{1}{n}\\sum_{r=\\alpha(n)}^{\\beta(n)} f\\left(\\frac{r}{n}\\right) = \\int_a^b f(x)\\,dx \\quad \\left(a=\\lim\\frac{\\alpha(n)}{n},\\; b=\\lim\\frac{\\beta(n)}{n}\\right)$' },
        { name: 'समाकलन सीमा असमिका', expr: '$m \\le f(x) \\le M \\text{ पर } [a,b] \\implies m(b-a) \\le \\int_a^b f(x)\\,dx \\le M(b-a)$' }
      ],
      tricks: [
        'स्टार ट्रिक: जब भी $\\int_{-a}^a \\frac{f(x)}{1 + k^{g(x)}}\\,dx$ दिखे जहाँ $f$ सम (EVEN) और $g$ विषम (ODD) हो (जैसे $\\frac{\\cos x}{1+e^x}$), तो सीधे हर $1 + k^{g(x)}$ हटाएँ और सीमा $\\int_0^a f(x)\\,dx$ कर दें — पूरे 2 मिनट बचेंगे!',
        'स्टार ट्रिक: भिन्नात्मक भाग के लिए $\\int_0^n \\{x\\}\\,dx = \\frac{n}{2}$ तथा महत्तम पूर्णांक के लिए $\\int_0^n [x]\\,dx = 0 + 1 + \\dots + (n-1) = \\frac{n(n-1)}{2}$ सीधे याद रखें!',
        'स्टार ट्रिक: $\\int_0^\\pi x f(\\sin x)\\,dx$ में किंग प्रॉपर्टी से तुरंत $x$ बाहर निकालें: $\\int_0^\\pi x f(\\sin x)\\,dx = \\frac{\\pi}{2}\\int_0^\\pi f(\\sin x)\\,dx = \\pi\\int_0^{\\pi/2} f(\\sin x)\\,dx$।',
        'स्टार ट्रिक: नियत सीमा वाले समाकल समीकरण $f(x) = g(x) + \\int_0^1 (x+t) f(t)\\,dt$ में अवकलन न करें! $c_1 = \\int_0^1 f(t)\\,dt$ और $c_2 = \\int_0^1 t f(t)\\,dt$ मानकर दो रैखिक समीकरण हल करें!'
      ],
      pyqFocus: [
        'NTA फेवरेट #1: $\\int_a^b \\frac{f(x)}{1+e^{g(x)}}\\,dx$ और किंग + क्वीन प्रॉपर्टी का संयोजन — लगभग हर शिफ्ट में 1 प्रश्न पक्का!',
        'NTA फेवरेट #2: $[x^2]$, $[\\sqrt{x}]$ या $|\\sin x - \\cos x|$ के समाकलन — विभाजन बिंदु ध्यान से निकालें ($[0,2]$ पर $[x^2]$ को $1, \\sqrt{2}, \\sqrt{3}, 2$ पर तोड़ना होता है!)।',
        'NTA ट्रैप: $[-1, 2]$ पर सीधे $t = x^2$ रखकर $\\int_1^4$ लिखना गलत है क्योंकि $[-1,2]$ पर $x^2$ एकदिष्ट नहीं है! हमेशा $x = 0$ पर पहले तोड़ें।'
      ]
    }
  },

  // =========================================================================
  // 5. AREA UNDER CURVES (math-area)
  // =========================================================================
  {
    chapterId: 'math-area',
    subject: 'maths',
    weight: 2,
    readTime: '6 min',
    teacherStyle: 'Manzil 2027 · Maths (Tarun Sir / Anna Sir / Sachin Sir style)',
    youtubeQuery: 'Manzil 2027 Area Under Curves JEE Wallah',
    diagrams: ['math-area-parabolas'],
    en: {
      title: 'Area Under Curves',
      tagline: 'Sketch fast, pick the smarter strip (dx vs dy), and unleash Parabola/Ellipse shortcuts for an easy 4-mark bumper!',
      topics: [
        {
          heading: '1. Area Always Positive & Strip Selection (dx vs dy)',
          points: [
            'Geometrical area is ALWAYS positive! If $y = f(x)$ dips below the x-axis, take $\\int_a^b |f(x)|\\,dx$ (split at every x-intercept!).',
            'Vertical Strip ($dx$): $A = \\int_a^b (y_{\\text{upper}} - y_{\\text{lower}})\\,dx$ — best when curves are written as $y = f(x)$ and top/bottom curves stay consistent.',
            'Horizontal Strip ($dy$): $A = \\int_c^d (x_{\\text{right}} - x_{\\text{left}})\\,dy$ — massive time-saver for $y^2 = 4ax$ bounded by a line $x = my + c$ (avoids splitting into 2 integrals!).'
          ]
        },
        {
          heading: '2. Quick Curve Sketching for JEE Main Regions',
          points: [
            'Always find: (i) Intersection points of curves, (ii) Symmetry (even $x \\to -x$: y-axis symmetry; even $y \\to -y$: x-axis symmetry; both: 4-quadrant symmetry!), and (iii) Inequality shading ($y \\le f(x)$ = below curve; $y \\ge f(x)$ = above curve).',
            'Modulus regions: $|x| + |y| \\le a$ is a square (rhombus) of diagonal $2a$ and area $2a^2$; $\\max(|x|, |y|) \\le a$ is a square of side $2a$ and area $4a^2$.',
            'When a region is given as $\\{(x,y): y^2 \\le 4x,\\; x + y \\le 3,\\; y \\ge 0\\}$, trace each boundary and shade the common intersection carefully before integrating.'
          ]
        },
        {
          heading: '3. High-Speed Parabola, Circle & Ellipse Area Formulas',
          points: [
            'Two standard parabolas $y^2 = 4ax$ and $x^2 = 4by$ enclose area $A = \\frac{16ab}{3}$ (and the two curves divide the bounding rectangle $4a^{1/3}b^{2/3} \\times 4a^{2/3}b^{1/3}$ into 3 EQUAL areas!).',
            'Parabola $y^2 = 4ax$ and line $y = mx$ enclose area $A = \\frac{8a^2}{3m^3}$ (for $x^2 = 4ay$ and $y = mx$, $A = \\frac{8a^2 m^3}{3}$).',
            'Parabola $y = ax^2 + bx + c$ and ANY line $y = mx + k$ intersecting at $x = \\alpha, \\beta$: enclosed area is directly $A = \\frac{|a|}{6}|\\beta - \\alpha|^3$ — works for ALL quadratic-line intersections!',
            'Ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$: total area $= \\pi ab$; smaller region cut by chord $\\frac{x}{a} + \\frac{y}{b} = 1$ has area $\\frac{ab}{4}(\\pi - 2)$.'
          ]
        },
        {
          heading: '4. Shifting of Origin, Scaling & Inverse Function Symmetry',
          points: [
            'Shifting origin $(x, y) \\to (x - h, y - k)$ NEVER changes area! Example: area bounded by $(y - 2)^2 = 4(x + 3)$ and $(x + 3)^2 = 4(y - 2)$ is identical to $y^2 = 4x$ & $x^2 = 4y$, i.e. $\\frac{16}{3}$!',
            'Inverse Function Identity: For a strictly increasing bijection $f$, $\\int_a^b f(x)\\,dx + \\int_{f(a)}^{f(b)} f^{-1}(y)\\,dy = b f(b) - a f(a)$ (sum of two L-shaped strips equals outer rectangle minus inner rectangle!).',
            'Always combine geometry + calculus: if part of the region is a triangle, rectangle, or circular sector ($\\frac{1}{2}r^2\\theta$), use elementary geometry instead of integrating $\\sqrt{r^2 - x^2}$!'
          ]
        }
      ],
      formulas: [
        { name: 'Vertical & Horizontal Strip', expr: '$A = \\int_a^b (y_{\\text{upper}} - y_{\\text{lower}})\\,dx = \\int_c^d (x_{\\text{right}} - x_{\\text{left}})\\,dy$' },
        { name: 'Two Standard Parabolas', expr: '$\\text{Area between } y^2 = 4ax \\text{ and } x^2 = 4by \\implies A = \\frac{16ab}{3}$' },
        { name: 'Parabola & Origin Line', expr: '$\\text{Area between } y^2 = 4ax \\text{ and } y = mx \\implies A = \\frac{8a^2}{3m^3}$' },
        { name: 'Universal Quadratic-Line Rule', expr: '$\\text{Area between } y = ax^2+bx+c \\text{ and } y = mx+k \\text{ (roots } \\alpha, \\beta\\text{)} \\implies A = \\frac{|a|}{6}|\\beta - \\alpha|^3$' },
        { name: 'Archimedes 2/3 Parabola Rule', expr: '$\\text{Parabolic segment area} = \\frac{2}{3} \\times (\\text{Area of bounding rectangle/parallelogram})$' },
        { name: 'Ellipse & Quadrant Chord', expr: '$A_{\\text{ellipse}} = \\pi ab, \\quad \\text{Smaller region with } \\frac{x}{a}+\\frac{y}{b}=1 \\text{ is } \\frac{ab}{4}(\\pi - 2)$' },
        { name: 'Sine/Cosine Arch Area', expr: '$\\int_0^{\\pi/b} a\\sin(bx)\\,dx = \\frac{2a}{b} \\quad (\\text{one arch of } \\sin x \\text{ has area } 2)$' },
        { name: 'Modulus Diamond & Square', expr: '$\\text{Area}(|x|+|y| \\le a) = 2a^2, \\quad \\text{Area}(|px|+|qy| \\le r) = \\frac{2r^2}{|pq|}$' },
        { name: 'Inverse Function Area Rule', expr: '$\\int_a^b f(x)\\,dx + \\int_{f(a)}^{f(b)} f^{-1}(y)\\,dy = b\\,f(b) - a\\,f(a)$' }
      ],
      tricks: [
        'Star Trick: For ANY parabola $y = ax^2 + bx + c$ and ANY straight line $y = mx + k$, solve $ax^2 + (b-m)x + (c-k) = 0$ to get discriminant $D$ (or roots $\\alpha, \\beta$). Area is IMMEDIATELY $\\frac{|a|}{6}|\\beta - \\alpha|^3 = \\frac{D^{3/2}}{6a^2}$ — zero integration!',
        'Star Trick: Same universal trick works for horizontal parabola $x = ay^2 + by + c$ and line $x = my + k$: solve for $y$-roots $\\gamma, \\delta$, then Area $= \\frac{|a|}{6}|\\delta - \\gamma|^3$!',
        'Star Trick: Whenever a circle $x^2 + y^2 = r^2$ meets a line or parabola, split the region into a circular sector ($\\frac{1}{2}r^2\\theta$) + triangle + parabola piece — avoids nasty $\\sin^{-1}$ limits 90% of the time!',
        'Star Trick: If a region is defined by $\\max(f(x), g(x)) \\le y \\le \\min(p(x), q(x))$, find all pairwise intersections, plot a 10-second sketch, and integrate piece by piece — never miss the upper/lower switch!'
      ],
      pyqFocus: [
        'NTA Favorite #1: Set-builder regions like $\\{(x,y) : y^2 \\le 4x,\\; x^2 + y^2 \\le 5\\}$ or $\\{(x,y) : |x - 1| \\le y \\le \\sqrt{5 - x^2}\\}$ — appears in almost every JEE Main paper!',
        'NTA Favorite #2: Area bounded by $y = \\max(x^2, |x|)$ or $y = \\min(\\sin x, \\cos x)$ — draw the curves cleanly and exploit symmetry to cut work in half.',
        'NTA Trap: Reading $y^2 \\le 4x$ as ONLY the upper branch $y \\le 2\\sqrt{x}$ and forgetting the lower branch $y \\ge -2\\sqrt{x}$! Always check whether $y \\ge 0$ is specified in the question.'
      ]
    },
    hi: {
      title: 'वक्रों से घिरा क्षेत्रफल (Area Under Curves)',
      tagline: 'तेज़ स्केच बनाएँ, सही पट्टी (dx या dy) चुनें और परवलय/दीर्घवृत्त के शॉर्टकट से आसान 4 अंक बटोरें!',
      topics: [
        {
          heading: '1. क्षेत्रफल सदैव धनात्मक एवं पट्टी का चुनाव (dx बनाम dy)',
          points: [
            'ज्यामितीय क्षेत्रफल हमेशा धनात्मक होता है! यदि वक्र $y = f(x)$ x-अक्ष के नीचे जाता है, तो $\\int_a^b |f(x)|\\,dx$ लें (हर x-अंतःखंड पर समाकलन तोड़ें!)।',
            'ऊर्ध्वाधर पट्टी ($dx$): $A = \\int_a^b (y_{\\text{ऊपरी}} - y_{\\text{निचला}})\\,dx$ — जब वक्र $y = f(x)$ रूप में हों।',
            'क्षैतिज पट्टी ($dy$): $A = \\int_c^d (x_{\\text{दायाँ}} - x_{\\text{बायाँ}})\\,dy$ — परवलय $y^2 = 4ax$ और रेखा $x = my + c$ के बीच क्षेत्रफल के लिए बहुत समय बचाता है!'
          ]
        },
        {
          heading: '2. JEE Main क्षेत्रों के लिए त्वरित ग्राफ स्केचिंग',
          points: [
            'हमेशा तीन बातें निकालें: (i) वक्रों के प्रतिच्छेदन बिंदु, (ii) सममिति ($x \\to -x$ पर सम: y-अक्ष के परितः सममिति; $y \\to -y$ पर सम: x-अक्ष के परितः सममिति), और (iii) असमिका छायांकन ($y \\le f(x)$: वक्र के नीचे; $y \\ge f(x)$: वक्र के ऊपर)।',
            'मॉड्यूलस क्षेत्र: $|x| + |y| \\le a$ एक वर्ग (समचतुर्भुज) है जिसका विकर्ण $2a$ और क्षेत्रफल $2a^2$ होता है; $\\max(|x|, |y|) \\le a$ का क्षेत्रफल $4a^2$ होता है।',
            'जब समुच्चय रूप $\\{(x,y): y^2 \\le 4x,\\; x + y \\le 3,\\; y \\ge 0\\}$ दिया हो, तो हर सीमा खींचकर उभयनिष्ठ क्षेत्र को सावधानी से पहचानें।'
          ]
        },
        {
          heading: '3. परवलय, वृत्त एवं दीर्घवृत्त के सुपर-फास्ट शॉर्टकट',
          points: [
            'दो मानक परवलयों $y^2 = 4ax$ और $x^2 = 4by$ के बीच घिरा क्षेत्रफल $A = \\frac{16ab}{3}$ होता है।',
            'परवलय $y^2 = 4ax$ और रेखा $y = mx$ के बीच का क्षेत्रफल $A = \\frac{8a^2}{3m^3}$ (तथा $x^2 = 4ay$ व $y = mx$ के बीच $A = \\frac{8a^2 m^3}{3}$) होता है।',
            'किसी भी परवलय $y = ax^2 + bx + c$ और किसी भी रेखा $y = mx + k$ (प्रतिच्छेदन $x = \\alpha, \\beta$) के बीच क्षेत्रफल सीधे $A = \\frac{|a|}{6}|\\beta - \\alpha|^3$ होता है!',
            'दीर्घवृत्त $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ का कुल क्षेत्रफल $= \\pi ab$; जीवा $\\frac{x}{a} + \\frac{y}{b} = 1$ द्वारा कटे छोटे भाग का क्षेत्रफल $= \\frac{ab}{4}(\\pi - 2)$।'
          ]
        },
        {
          heading: '4. मूलबिंदु विस्थापन एवं प्रतिलोम फलन सममिति',
          points: [
            'मूलबिंदु विस्थापन $(x, y) \\to (x - h, y - k)$ से क्षेत्रफल कभी नहीं बदलता! जैसे $(y - 2)^2 = 4(x + 3)$ और $(x + 3)^2 = 4(y - 2)$ का क्षेत्रफल वही $\\frac{16}{3}$ होगा!',
            'प्रतिलोम फलन नियम: निरंतर वर्धमान एकैकी आच्छादक फलन $f$ के लिए $\\int_a^b f(x)\\,dx + \\int_{f(a)}^{f(b)} f^{-1}(y)\\,dy = b f(b) - a f(a)$।',
            'ज्यामिति + कैलकुलस मिलाकर हल करें: यदि क्षेत्र का कोई हिस्सा त्रिभुज, आयत या वृत्त-खंड (sector $\\frac{1}{2}r^2\\theta$) है, तो $\\sqrt{r^2-x^2}$ का समाकलन करने के बजाय सीधे ज्यामिति सूत्र लगाएँ!'
          ]
        }
      ],
      formulas: [
        { name: 'ऊर्ध्वाधर एवं क्षैतिज पट्टी', expr: '$A = \\int_a^b (y_{\\text{ऊपरी}} - y_{\\text{निचला}})\\,dx = \\int_c^d (x_{\\text{दायाँ}} - x_{\\text{बायाँ}})\\,dy$' },
        { name: 'दो मानक परवलयों के बीच क्षेत्रफल', expr: '$y^2 = 4ax \\text{ तथा } x^2 = 4by \\text{ के बीच} \\implies A = \\frac{16ab}{3}$' },
        { name: 'परवलय एवं मूलबिंदु से रेखा', expr: '$y^2 = 4ax \\text{ तथा } y = mx \\text{ के बीच} \\implies A = \\frac{8a^2}{3m^3}$' },
        { name: 'सार्वत्रिक द्विघात-रेखा सूत्र', expr: '$y = ax^2+bx+c \\text{ व } y = mx+k \\text{ (मूल } \\alpha, \\beta\\text{)} \\implies A = \\frac{|a|}{6}|\\beta - \\alpha|^3$' },
        { name: 'आर्किमिडीज़ 2/3 परवलय नियम', expr: '$\\text{परवलय खंड क्षेत्रफल} = \\frac{2}{3} \\times (\\text{परिबद्ध आयत/समांतर चतुर्भुज का क्षेत्रफल})$' },
        { name: 'दीर्घवृत्त एवं चतुर्थांश जीवा', expr: '$A_{\\text{ellipse}} = \\pi ab, \\quad \\frac{x}{a}+\\frac{y}{b}=1 \\text{ के साथ छोटा भाग} = \\frac{ab}{4}(\\pi - 2)$' },
        { name: 'साइन/कोसाइन आर्च क्षेत्रफल', expr: '$\\int_0^{\\pi/b} a\\sin(bx)\\,dx = \\frac{2a}{b} \\quad (\\sin x \\text{ के एक आर्च का क्षेत्रफल } 2)$' },
        { name: 'मॉड्यूलस समचतुर्भुज क्षेत्रफल', expr: '$\\text{क्षेत्रफल}(|x|+|y| \\le a) = 2a^2, \\quad \\text{क्षेत्रफल}(|px|+|qy| \\le r) = \\frac{2r^2}{|pq|}$' },
        { name: 'प्रतिलोम फलन क्षेत्रफल नियम', expr: '$\\int_a^b f(x)\\,dx + \\int_{f(a)}^{f(b)} f^{-1}(y)\\,dy = b\\,f(b) - a\\,f(a)$' }
      ],
      tricks: [
        'स्टार ट्रिक: किसी भी परवलय $y = ax^2 + bx + c$ और रेखा $y = mx + k$ के लिए समीकरण $ax^2 + (b-m)x + (c-k) = 0$ का विविक्तकर $D$ (या मूल $\\alpha, \\beta$) निकालें। क्षेत्रफल सीधा $\\frac{|a|}{6}|\\beta - \\alpha|^3 = \\frac{D^{3/2}}{6a^2}$ — बिना समाकलन!',
        'स्टार ट्रिक: यही सूत्र क्षैतिज परवलय $x = ay^2 + by + c$ और रेखा $x = my + k$ पर भी चलता है: $y$ के मूल $\\gamma, \\delta$ निकालें, क्षेत्रफल $= \\frac{|a|}{6}|\\delta - \\gamma|^3$!',
        'स्टार ट्रिक: जब वृत्त $x^2 + y^2 = r^2$ किसी रेखा या परवलय से मिले, तो क्षेत्र को वृत्त-खंड ($\\frac{1}{2}r^2\\theta$) + त्रिभुज + परवलय भाग में बाँट लें — कठिन $\\sin^{-1}$ गणना से बच जाएँगे!',
        'स्टार ट्रिक: $\\max(f(x), g(x)) \\le y \\le \\min(p(x), q(x))$ वाले प्रश्नों में सभी प्रतिच्छेदन निकालकर 10 सेकंड में रफ ग्राफ बनाएँ और खंडवार समाकलन करें।'
      ],
      pyqFocus: [
        'NTA फेवरेट #1: समुच्चय रूप के क्षेत्र जैसे $\\{(x,y) : y^2 \\le 4x,\\; x^2 + y^2 \\le 5\\}$ या $\\{(x,y) : |x - 1| \\le y \\le \\sqrt{5 - x^2}\\}$ — लगभग हर JEE Main पेपर में आता है!',
        'NTA फेवरेट #2: $y = \\max(x^2, |x|)$ या $y = \\min(\\sin x, \\cos x)$ से घिरा क्षेत्रफल — साफ ग्राफ बनाएँ और सममिति का उपयोग कर गणना आधी करें।',
        'NTA ट्रैप: $y^2 \\le 4x$ को केवल ऊपरी शाखा $y \\le 2\\sqrt{x}$ समझ लेना और निचली शाखा $y \\ge -2\\sqrt{x}$ भूल जाना! हमेशा जाँचें कि प्रश्न में $y \\ge 0$ लिखा है या नहीं।'
      ]
    }
  },

  // =========================================================================
  // 6. DIFFERENTIAL EQUATIONS (math-de)
  // =========================================================================
  {
    chapterId: 'math-de',
    subject: 'maths',
    weight: 1,
    readTime: '7 min',
    teacherStyle: 'Manzil 2027 · Maths (Tarun Sir / Anna Sir / Sachin Sir style)',
    youtubeQuery: 'Manzil 2027 Differential Equations JEE Wallah',
    diagrams: [],
    en: {
      title: 'Differential Equations',
      tagline: 'Linear DE (IF), Linear in x, Bernoulli, Homogeneous & Exact Inspection — one of the most scoring and predictable chapters in JEE Main!',
      topics: [
        {
          heading: '1. Order & Degree of a Differential Equation',
          points: [
            'Order = order of the highest derivative present in the equation (ALWAYS defined!).',
            'Degree = highest power of the highest-order derivative AFTER clearing all fractional powers/radicals of derivatives, provided the DE is a polynomial in derivatives.',
            'If a derivative sits inside $\\sin(y\')$, $e^{y\'\'}$, $\\ln(y\')$, etc., and cannot be algebraically freed into a polynomial in derivatives, then Degree is NOT DEFINED!'
          ]
        },
        {
          heading: '2. Variable Separable & Homogeneous Equations',
          points: [
            'Variable Separable: Rearrange into $f(y)\\,dy = g(x)\\,dx$ and integrate both sides immediately.',
            'Reducible to Separable: For $\\frac{dy}{dx} = f(ax + by + c)$, put $t = ax + by + c \\implies \\frac{dt}{dx} = a + b\\frac{dy}{dx}$.',
            'Homogeneous DE: Every term has the same total degree in $x$ and $y$, i.e., $\\frac{dy}{dx} = f\\left(\\frac{y}{x}\\right)$. Put $y = vx \\implies \\frac{dy}{dx} = v + x\\frac{dv}{dx}$ (or $x = vy$ if $\\frac{dx}{dy} = f(x/y)$ is cleaner).'
          ]
        },
        {
          heading: '3. Linear DE (Both y-Linear & x-Linear) & Bernoulli',
          points: [
            'Linear in $y$: $\\frac{dy}{dx} + P(x)y = Q(x)$ (make coefficient of $\\frac{dy}{dx}$ equal to $1$ first!). Integrating Factor $\\text{IF} = e^{\\int P(x)\\,dx}$, solution: $y(\\text{IF}) = \\int Q(x)(\\text{IF})\\,dx + C$.',
            'Linear in $x$ (NTA\'s #1 favorite disguise!): If the DE looks non-linear in $y$, FLIP it to $\\frac{dx}{dy} + P(y)x = Q(y)$! Then $\\text{IF} = e^{\\int P(y)\\,dy}$ and $x(\\text{IF}) = \\int Q(y)(\\text{IF})\\,dy + C$.',
            'Bernoulli\'s Equation: $\\frac{dy}{dx} + P(x)y = Q(x)y^n$. Divide the entire equation by $y^n$ and substitute $v = y^{1-n}$ to convert instantly into a Linear DE!',
            'Generalized Linear Form: $f\'(y)\\frac{dy}{dx} + P(x)f(y) = Q(x) \\implies$ put $v = f(y)$! Example: $\\cos y \\frac{dy}{dx} + P(x)\\sin y = Q(x)$.'
          ]
        },
        {
          heading: '4. Exact Differential Inspection & Orthogonal Trajectories',
          points: [
            'Many scary JEE Main DEs collapse in 2 lines when you group $(x\\,dy \\pm y\\,dx)$ into exact differentials like $d(xy)$, $d(y/x)$, $d(\\tan^{-1}(y/x))$, or $d(\\ln(y/x))$!',
            'Initial Value Problems (IVP): After finding the general solution with $+C$, plug in the given point $y(x_0) = y_0$ IMMEDIATELY to lock $C$, then compute the asked value $y(x_1)$.',
            'Orthogonal Trajectories: Given a family of curves $F(x, y, c) = 0$, form its DE, replace $\\frac{dy}{dx}$ by $-\\frac{dx}{dy}$, and solve the new DE!'
          ]
        }
      ],
      formulas: [
        { name: 'Linear DE in y', expr: '$\\frac{dy}{dx} + P(x)y = Q(x) \\implies \\text{IF} = e^{\\int P(x)\\,dx}, \\quad y(\\text{IF}) = \\int Q(x)(\\text{IF})\\,dx + C$' },
        { name: 'Linear DE in x', expr: '$\\frac{dx}{dy} + P(y)x = Q(y) \\implies \\text{IF} = e^{\\int P(y)\\,dy}, \\quad x(\\text{IF}) = \\int Q(y)(\\text{IF})\\,dy + C$' },
        { name: 'Bernoulli Substitution', expr: '$\\frac{dy}{dx} + P(x)y = Q(x)y^n \\xrightarrow{\\div y^n,\\; v = y^{1-n}} \\frac{dv}{dx} + (1-n)P(x)v = (1-n)Q(x)$' },
        { name: 'Homogeneous Substitution', expr: '$\\frac{dy}{dx} = f\\left(\\frac{y}{x}\\right) \\xrightarrow{y = vx} v + x\\frac{dv}{dx} = f(v) \\implies \\int \\frac{dv}{f(v)-v} = \\ln|x| + C$' },
        { name: 'Exact Form: Product', expr: '$x\\,dy + y\\,dx = d(xy), \\quad x\\,dx + y\\,dy = \\frac{1}{2}d(x^2 + y^2)$' },
        { name: 'Exact Form: Quotients', expr: '$\\frac{x\\,dy - y\\,dx}{x^2} = d\\left(\\frac{y}{x}\\right), \\quad \\frac{y\\,dx - x\\,dy}{y^2} = d\\left(\\frac{x}{y}\\right)$' },
        { name: 'Exact Form: Angle & Log', expr: '$\\frac{x\\,dy - y\\,dx}{x^2 + y^2} = d\\left(\\tan^{-1}\\frac{y}{x}\\right), \\quad \\frac{x\\,dy - y\\,dx}{xy} = d\\left(\\ln\\frac{y}{x}\\right)$' },
        { name: 'Exact Form: Difference of Squares', expr: '$\\frac{x\\,dy - y\\,dx}{x^2 - y^2} = \\frac{1}{2}d\\left(\\ln\\left|\\frac{x+y}{x-y}\\right|\\right)$' },
        { name: 'Polar Substitution Pair', expr: '$x = r\\cos\\theta,\\; y = r\\sin\\theta \\implies x\\,dx + y\\,dy = r\\,dr, \\quad x\\,dy - y\\,dx = r^2\\,d\\theta$' }
      ],
      tricks: [
        'Star Trick: Whenever a JEE Main DE is NOT linear in $y$ (e.g., $(x + 2y^3)\\frac{dy}{dx} = y$), IMMEDIATELY take the reciprocal to check $\\frac{dx}{dy}$! Over 40% of NTA Linear DE questions are secretly linear in $x$!',
        'Star Trick: Always remember $e^{\\ln f(x)} = f(x)$ and $e^{-\\ln f(x)} = \\frac{1}{f(x)}$ while simplifying Integrating Factors — NEVER leave $\\text{IF}$ unsimplified inside the integral!',
        'Star Trick: Whenever you spot $(x\\,dy - y\\,dx)$ anywhere in the equation, try dividing by $x^2$, $y^2$, $xy$, or $x^2+y^2$ (whichever matches the remaining terms) — converts a 15-line homogeneous problem into a 2-line exact integral!',
        'Star Trick: In physical/word problems (population growth, radioactive decay, Newton\'s cooling, tangent-intercept curve geometry), translate carefully: slope $= \\frac{dy}{dx}$, x-intercept of tangent $= x - \\frac{y}{y\'}$, y-intercept of tangent $= y - xy\'$.'
      ],
      pyqFocus: [
        'NTA Favorite #1: Linear DE (either $\\frac{dy}{dx}+Py=Q$ or flipped $\\frac{dx}{dy}+Px=Q$) with an initial condition $y(a)=b$, asking for $y(c)$ — appears in almost EVERY single JEE Main shift!',
        'NTA Favorite #2: Bernoulli / reducible linear forms like $x\\frac{dy}{dx} + 2y = x^2 \\ln x$ or $\\sec^2 y \\frac{dy}{dx} + P(x)\\tan y = Q(x)$ — spot the hidden $f\'(y)y\'$ immediately.',
        'NTA Trap: Forgetting to divide by the coefficient of $\\frac{dy}{dx}$ BEFORE computing $\\text{IF} = e^{\\int P(x)\\,dx}$! In $(1+x^2)\\frac{dy}{dx} + 2xy = \\cos x$, $P(x)$ is $\\frac{2x}{1+x^2}$ (NOT $2x$) — actually notice the LHS is already $d[(1+x^2)y]$!'
      ]
    },
    hi: {
      title: 'अवकल समीकरण (Differential Equations)',
      tagline: 'रैखिक अवकल समीकरण (IF), x में रैखिक, बर्नोली, समघातीय एवं यथातथ निरीक्षण — JEE Main का सबसे आसान व पक्का स्कोरिंग अध्याय!',
      topics: [
        {
          heading: '1. अवकल समीकरण की कोटि (Order) एवं घात (Degree)',
          points: [
            'कोटि (Order) = समीकरण में उपस्थित उच्चतम अवकलज की कोटि (यह हमेशा परिभाषित होती है!)।',
            'घात (Degree) = अवकलजों की सभी भिन्नात्मक घातें/करणी हटाने के बाद उच्चतम कोटि के अवकलज की अधिकतम घात, बशर्ते समीकरण अवकलजों में बहुपद हो।',
            'यदि कोई अवकलज $\\sin(y\')$, $e^{y\'\'}$, $\\ln(y\')$ आदि के भीतर फँसा हो और बहुपद रूप न बन सके, तो घात अपरिभाषित (Not Defined) होती है!'
          ]
        },
        {
          heading: '2. चर पृथक्करणीय एवं समघातीय अवकल समीकरण',
          points: [
            'चर पृथक्करणीय (Variable Separable): समीकरण को $f(y)\\,dy = g(x)\\,dx$ रूप में व्यवस्थित करें और दोनों ओर समाकलन कर दें।',
            'पृथक्करणीय में समानयन: $\\frac{dy}{dx} = f(ax + by + c)$ के लिए $t = ax + by + c \\implies \\frac{dt}{dx} = a + b\\frac{dy}{dx}$ रखें।',
            'समघातीय अवकल समीकरण (Homogeneous DE): जब $\\frac{dy}{dx} = f\\left(\\frac{y}{x}\\right)$ हो, तो $y = vx \\implies \\frac{dy}{dx} = v + x\\frac{dv}{dx}$ रखें (या यदि $\\frac{dx}{dy} = f(x/y)$ सरल दिखे तो $x = vy$ रखें)।'
          ]
        },
        {
          heading: '3. रैखिक अवकल समीकरण (y तथा x दोनों में) एवं बर्नोली',
          points: [
            '$y$ में रैखिक: $\\frac{dy}{dx} + P(x)y = Q(x)$ (पहले $\\frac{dy}{dx}$ का गुणांक $1$ बनाएँ!)। समाकलन गुणांक $\\text{IF} = e^{\\int P(x)\\,dx}$, हल: $y(\\text{IF}) = \\int Q(x)(\\text{IF})\\,dx + C$।',
            '$x$ में रैखिक (NTA का #1 छिपा पैटर्न!): यदि समीकरण $y$ में रैखिक न दिखे, तो तुरंत पलटकर $\\frac{dx}{dy} + P(y)x = Q(y)$ जाँचें! तब $\\text{IF} = e^{\\int P(y)\\,dy}$ और $x(\\text{IF}) = \\int Q(y)(\\text{IF})\\,dy + C$।',
            'बर्नोली समीकरण: $\\frac{dy}{dx} + P(x)y = Q(x)y^n$। पूरे समीकरण को $y^n$ से भाग दें और $v = y^{1-n}$ रखकर तुरंत रैखिक बना लें!',
            'व्यापक रैखिक रूप: $f\'(y)\\frac{dy}{dx} + P(x)f(y) = Q(x) \\implies v = f(y)$ प्रतिस्थापित करें!'
          ]
        },
        {
          heading: '4. यथातथ अवकल निरीक्षण (Exact Inspection) एवं लंबकोणीय संछेदी',
          points: [
            'JEE Main के कई भारी दिखने वाले समीकरण $(x\\,dy \\pm y\\,dx)$ को $d(xy)$, $d(y/x)$, $d(\\tan^{-1}(y/x))$, या $d(\\ln(y/x))$ में समूहित करते ही 2 लाइन में हल हो जाते हैं!',
            'प्रारंभिक मान प्रश्न (IVP): व्यापक हल $+C$ के साथ मिलते ही दिया गया बिंदु $y(x_0) = y_0$ रखकर तुरंत $C$ निकालें और फिर पूछा गया मान $y(x_1)$ ज्ञात करें।',
            'लंबकोणीय संछेदी (Orthogonal Trajectories): वक्र कुल का अवकल समीकरण बनाकर $\\frac{dy}{dx}$ के स्थान पर $-\\frac{dx}{dy}$ रखें और हल करें!'
          ]
        }
      ],
      formulas: [
        { name: 'y में रैखिक अवकल समीकरण', expr: '$\\frac{dy}{dx} + P(x)y = Q(x) \\implies \\text{IF} = e^{\\int P(x)\\,dx}, \\quad y(\\text{IF}) = \\int Q(x)(\\text{IF})\\,dx + C$' },
        { name: 'x में रैखिक अवकल समीकरण', expr: '$\\frac{dx}{dy} + P(y)x = Q(y) \\implies \\text{IF} = e^{\\int P(y)\\,dy}, \\quad x(\\text{IF}) = \\int Q(y)(\\text{IF})\\,dy + C$' },
        { name: 'बर्नोली प्रतिस्थापन', expr: '$\\frac{dy}{dx} + P(x)y = Q(x)y^n \\xrightarrow{\\div y^n,\\; v = y^{1-n}} \\frac{dv}{dx} + (1-n)P(x)v = (1-n)Q(x)$' },
        { name: 'समघातीय प्रतिस्थापन', expr: '$\\frac{dy}{dx} = f\\left(\\frac{y}{x}\\right) \\xrightarrow{y = vx} v + x\\frac{dv}{dx} = f(v) \\implies \\int \\frac{dv}{f(v)-v} = \\ln|x| + C$' },
        { name: 'यथातथ रूप: गुणनफल व वर्ग', expr: '$x\\,dy + y\\,dx = d(xy), \\quad x\\,dx + y\\,dy = \\frac{1}{2}d(x^2 + y^2)$' },
        { name: 'यथातथ रूप: भागफल', expr: '$\\frac{x\\,dy - y\\,dx}{x^2} = d\\left(\\frac{y}{x}\\right), \\quad \\frac{y\\,dx - x\\,dy}{y^2} = d\\left(\\frac{x}{y}\\right)$' },
        { name: 'यथातथ रूप: कोण एवं लॉग', expr: '$\\frac{x\\,dy - y\\,dx}{x^2 + y^2} = d\\left(\\tan^{-1}\\frac{y}{x}\\right), \\quad \\frac{x\\,dy - y\\,dx}{xy} = d\\left(\\ln\\frac{y}{x}\\right)$' },
        { name: 'यथातथ रूप: वर्गों का अंतर', expr: '$\\frac{x\\,dy - y\\,dx}{x^2 - y^2} = \\frac{1}{2}d\\left(\\ln\\left|\\frac{x+y}{x-y}\\right|\\right)$' },
        { name: 'ध्रुवीय प्रतिस्थापन युग्म', expr: '$x = r\\cos\\theta,\\; y = r\\sin\\theta \\implies x\\,dx + y\\,dy = r\\,dr, \\quad x\\,dy - y\\,dx = r^2\\,d\\theta$' }
      ],
      tricks: [
        'स्टार ट्रिक: जब कोई JEE Main अवकल समीकरण $y$ में रैखिक न दिखे (जैसे $(x + 2y^3)\\frac{dy}{dx} = y$), तो तुरंत व्युत्क्रम लेकर $\\frac{dx}{dy}$ जाँचें! 40% से अधिक NTA प्रश्न चुपके से $x$ में रैखिक होते हैं!',
        'स्टार ट्रिक: $\\text{IF}$ निकालते समय हमेशा $e^{\\ln f(x)} = f(x)$ और $e^{-\\ln f(x)} = \\frac{1}{f(x)}$ से सरल करें — अधूरे $\\text{IF}$ को कभी समाकलन में न रखें!',
        'स्टार ट्रिक: कहीं भी $(x\\,dy - y\\,dx)$ दिखते ही $x^2$, $y^2$, $xy$, या $x^2+y^2$ से भाग देकर देखें — 15 लाइन का समघातीय सवाल 2 लाइन में खत्म हो जाएगा!',
        'स्टार ट्रिक: ज्यामितीय/शाब्दिक प्रश्नों में सीधे याद रखें: प्रवणता $= \\frac{dy}{dx}$, स्पर्श रेखा का x-अंतःखंड $= x - \\frac{y}{y\'}$, y-अंतःखंड $= y - xy\'$।'
      ],
      pyqFocus: [
        'NTA फेवरेट #1: प्रारंभिक शर्त $y(a)=b$ के साथ रैखिक अवकल समीकरण ($\\frac{dy}{dx}+Py=Q$ या $\\frac{dx}{dy}+Px=Q$) हल कर $y(c)$ निकालना — लगभग हर शिफ्ट में पक्का!',
        'NTA फेवरेट #2: बर्नोली या समानयन रूप जैसे $\\sec^2 y \\frac{dy}{dx} + P(x)\\tan y = Q(x)$ — छिपा हुआ $f\'(y)y\'$ तुरंत पहचानें।',
        'NTA ट्रैप: $\\text{IF} = e^{\\int P(x)\\,dx}$ निकालने से पहले $\\frac{dy}{dx}$ के गुणांक से भाग देना भूल जाना! जैसे $(1+x^2)\\frac{dy}{dx} + 2xy = \\cos x$ में $P(x) = \\frac{2x}{1+x^2}$ है ($2x$ नहीं) — वैसे बायाँ पक्ष सीधा $d[(1+x^2)y]$ है!'
      ]
    }
  },

  // =========================================================================
  // 7. 3D GEOMETRY (math-3d)
  // =========================================================================
  {
    chapterId: 'math-3d',
    subject: 'maths',
    weight: 1,
    readTime: '7 min',
    teacherStyle: 'Manzil 2027 · Maths (Tarun Sir / Anna Sir / Sachin Sir style)',
    youtubeQuery: 'Manzil 2027 3D Geometry Lines Shortest Distance Image JEE Wallah',
    diagrams: ['math-skew-lines'],
    en: {
      title: '3D Geometry (Lines, Shortest Distance, Image)',
      tagline: '2 to 3 guaranteed questions every shift! Since Planes were removed by NTA, master 3D Lines, Foot/Image & Skew Shortest Distance to perfection.',
      topics: [
        {
          heading: '1. Direction Cosines (DCs) & Direction Ratios (DRs)',
          points: [
            'If a line makes angles $\\alpha, \\beta, \\gamma$ with positive $x, y, z$ axes, its Direction Cosines are $l = \\cos\\alpha, m = \\cos\\beta, n = \\cos\\gamma$, always satisfying $l^2 + m^2 + n^2 = 1$ (and $\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2$).',
            'Direction Ratios $(a, b, c)$ are any non-zero numbers proportional to $(l, m, n)$: $l = \\pm\\frac{a}{\\sqrt{a^2+b^2+c^2}}$, etc. DRs of segment joining $P(x_1,y_1,z_1)$ and $Q(x_2,y_2,z_2)$ are $(x_2-x_1, y_2-y_1, z_2-z_1)$.',
            'Projection of segment $PQ$ on a line with DCs $(l, m, n)$ is $|l(x_2-x_1) + m(y_2-y_1) + n(z_2-z_1)|$.'
          ]
        },
        {
          heading: '2. Equations of a Straight Line in 3D & Angle Between Lines',
          points: [
            'Vector form: $\\vec{r} = \\vec{a} + \\lambda\\vec{b}$ (passes through $\\vec{a}$, parallel to $\\vec{b}$). Cartesian standard form: $\\frac{x - x_1}{a} = \\frac{y - y_1}{b} = \\frac{z - z_1}{c} = \\lambda$.',
            'CRITICAL CHECK: Before reading DRs $(a, b, c)$, make sure coefficients of $x, y, z$ in the numerators are $+1$! Example: $\\frac{1 - x}{2} = \\frac{2y - 3}{4} = \\frac{z}{5} \\implies \\frac{x - 1}{-2} = \\frac{y - 3/2}{2} = \\frac{z}{5}$, so DRs are $(-2, 2, 5)$!',
            'General point on a line (most used tool in 3D!): $M(x_1 + a\\lambda,\\; y_1 + b\\lambda,\\; z_1 + c\\lambda)$.',
            'Angle $\\theta$ between two lines with DRs $\\vec{b}_1, \\vec{b}_2$: $\\cos\\theta = \\left|\\frac{\\vec{b}_1 \\cdot \\vec{b}_2}{|\\vec{b}_1||\\vec{b}_2|}\\right|$. Perpendicular $\\iff \\vec{b}_1 \\cdot \\vec{b}_2 = 0$; Parallel $\\iff \\vec{b}_1 \\times \\vec{b}_2 = \\vec{0}$.'
          ]
        },
        {
          heading: '3. Foot of Perpendicular, Image & Distance of a Point from a Line',
          points: [
            'To find Foot of Perpendicular $M$ from $P(\\alpha, \\beta, \\gamma)$ onto $\\frac{x-x_1}{a} = \\frac{y-y_1}{b} = \\frac{z-z_1}{c} = \\lambda$: write general point $M(x_1+a\\lambda, y_1+b\\lambda, z_1+c\\lambda)$ and impose $\\overrightarrow{PM} \\cdot \\vec{b} = 0$!',
            'One-shot formula for parameter $\\lambda$ of Foot $M$: $\\lambda = \\frac{a(\\alpha - x_1) + b(\\beta - y_1) + c(\\gamma - z_1)}{a^2 + b^2 + c^2}$. Plug $\\lambda$ back into $M$!',
            'Image (Reflection) $P\'$ of $P$ in the line: Since $M$ is the midpoint of $PP\'$, directly compute $P\' = 2M - P$! Perpendicular distance $= |\\overrightarrow{PM}| = \\frac{|(\\vec{p} - \\vec{a}) \\times \\vec{b}|}{|\\vec{b}|}$.'
          ]
        },
        {
          heading: '4. Skew Lines, Shortest Distance (SD) & Coplanarity',
          points: [
            'Two lines in 3D can be: (i) Parallel, (ii) Intersecting, or (iii) Skew (neither parallel nor intersecting — lie in different planes).',
            'Shortest Distance between Skew Lines $\\vec{r} = \\vec{a}_1 + \\lambda\\vec{b}_1$ and $\\vec{r} = \\vec{a}_2 + \\mu\\vec{b}_2$ lies along their common normal $\\vec{b}_1 \\times \\vec{b}_2$: $d = \\left|\\frac{(\\vec{a}_2 - \\vec{a}_1) \\cdot (\\vec{b}_1 \\times \\vec{b}_2)}{|\\vec{b}_1 \\times \\vec{b}_2|}\\right|$.',
            'Two non-parallel lines intersect (are coplanar) $\\iff$ Shortest Distance $= 0 \\iff [\\vec{a}_2 - \\vec{a}_1 \\;\\; \\vec{b}_1 \\;\\; \\vec{b}_2] = 0$.',
            'Distance between Parallel Lines $\\vec{r} = \\vec{a}_1 + \\lambda\\vec{b}$ and $\\vec{r} = \\vec{a}_2 + \\mu\\vec{b}$: $d = \\frac{|(\\vec{a}_2 - \\vec{a}_1) \\times \\vec{b}|}{|\\vec{b}|}$ (NEVER use the skew formula here because $\\vec{b}_1 \\times \\vec{b}_2 = \\vec{0}$!).'
          ]
        },
        {
          heading: '5. Endpoints of Line of Shortest Distance & Intersecting Line',
          points: [
            'To find the exact endpoints $P \\in L_1$ and $Q \\in L_2$ of the shortest distance segment: take general points $P(\\lambda)$ and $Q(\\mu)$, write $\\overrightarrow{PQ}$, and solve the 2 linear equations $\\overrightarrow{PQ} \\cdot \\vec{b}_1 = 0$ and $\\overrightarrow{PQ} \\cdot \\vec{b}_2 = 0$!',
            'To find a line through point $A$ intersecting both skew lines $L_1$ and $L_2$: take $P(\\lambda) \\in L_1$ and $Q(\\mu) \\in L_2$ and make $\\overrightarrow{AP}$ parallel to $\\overrightarrow{AQ}$ (collinearity condition!).'
          ]
        }
      ],
      formulas: [
        { name: 'Direction Cosines Identity', expr: '$l^2 + m^2 + n^2 = 1, \\quad \\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2$' },
        { name: 'Line Equations (Vector & Cartesian)', expr: '$\\vec{r} = \\vec{a} + \\lambda\\vec{b}, \\quad \\frac{x - x_1}{a} = \\frac{y - y_1}{b} = \\frac{z - z_1}{c} = \\lambda$' },
        { name: 'Angle Between Two Lines', expr: '$\\cos\\theta = \\left|\\frac{\\vec{b}_1 \\cdot \\vec{b}_2}{|\\vec{b}_1||\\vec{b}_2|}\\right| = \\left|\\frac{a_1a_2 + b_1b_2 + c_1c_2}{\\sqrt{a_1^2+b_1^2+c_1^2}\\sqrt{a_2^2+b_2^2+c_2^2}}\\right|$' },
        { name: 'Foot of Perpendicular Parameter', expr: '$\\lambda = \\frac{a(\\alpha - x_1) + b(\\beta - y_1) + c(\\gamma - z_1)}{a^2 + b^2 + c^2}, \\quad M = (x_1+a\\lambda,\\; y_1+b\\lambda,\\; z_1+c\\lambda)$' },
        { name: 'Image of Point in a Line', expr: '$P\' = 2M - P = (2x_M - \\alpha,\\; 2y_M - \\beta,\\; 2z_M - \\gamma)$' },
        { name: 'Point to Line Distance', expr: '$d = \\frac{|(\\vec{p} - \\vec{a}) \\times \\vec{b}|}{|\\vec{b}|} = \\sqrt{|\\vec{p} - \\vec{a}|^2 - \\left(\\frac{(\\vec{p} - \\vec{a})\\cdot\\vec{b}}{|\\vec{b}|}\\right)^2}$' },
        { name: 'Shortest Distance (Skew Lines)', expr: '$d = \\left|\\frac{(\\vec{a}_2 - \\vec{a}_1) \\cdot (\\vec{b}_1 \\times \\vec{b}_2)}{|\\vec{b}_1 \\times \\vec{b}_2|}\\right|$' },
        { name: 'Coplanarity / Intersection Test', expr: '$\\begin{vmatrix} x_2-x_1 & y_2-y_1 & z_2-z_1 \\\\ a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\end{vmatrix} = 0 \\quad (\\text{for non-parallel lines})$' },
        { name: 'Distance Between Parallel Lines', expr: '$d = \\frac{|(\\vec{a}_2 - \\vec{a}_1) \\times \\vec{b}|}{|\\vec{b}|}$' },
        { name: 'Angle of Cube Diagonals', expr: '$\\text{Between two main diagonals: } \\cos\\theta = \\frac{1}{3}; \\quad \\text{Main diag \\& edge: } \\cos\\theta = \\frac{1}{\\sqrt{3}}$' }
      ],
      tricks: [
        'Star Trick: Memorize the one-line Foot parameter $\\lambda = \\frac{(\\vec{p} - \\vec{a}) \\cdot \\vec{b}}{|\\vec{b}|^2}$! It gives Foot $M = \\vec{a} + \\lambda\\vec{b}$, Image $P\' = 2M - P$, and distance $|\\overrightarrow{PM}|$ in under 45 seconds with zero algebra errors!',
        'Star Trick: ALWAYS check if $\\vec{b}_1 \\parallel \\vec{b}_2$ BEFORE applying the Shortest Distance determinant! If $\\vec{b}_1, \\vec{b}_2$ are proportional, the lines are PARALLEL and you must use $\\frac{|(\\vec{a}_2 - \\vec{a}_1) \\times \\vec{b}|}{|\\vec{b}|}$.',
        'Star Trick: To check if two lines intersect AND find their intersection point simultaneously, equate general points $P(\\lambda) = Q(\\mu)$ for $x$ and $y$, solve for $(\\lambda, \\mu)$, and verify if they satisfy the $z$-coordinate!',
        'Star Trick: If a line is given in non-standard form like $x = ay + b,\\; z = cy + d$, immediately isolate $y$ to get $\\frac{x - b}{a} = \\frac{y - 0}{1} = \\frac{z - d}{c}$ — DRs are simply $(a, 1, c)$!'
      ],
      pyqFocus: [
        'NTA Favorite #1: Shortest Distance between two skew lines with an unknown parameter $k$ (given $d = \\dots$, find $k$) — literally 1 question in almost EVERY 2024 & 2025 JEE Main shift!',
        'NTA Favorite #2: Image $P\'$ or Foot of Perpendicular $M$ of a point in a line, followed by finding distance of $P\'$ from origin or another point/line, or area of $\\triangle PQR$.',
        'NTA Trap: Reading DRs directly from $\\frac{2x - 1}{3} = \\frac{3 - y}{4} = \\frac{z + 1}{2}$ as $(3, 4, 2)$ instead of dividing by $x, y, z$ coefficients to get $\\left(\\frac{3}{2}, -4, 2\\right) \\parallel (3, -8, 4)$!'
      ]
    },
    hi: {
      title: 'त्रिविमीय ज्यामिति (रेखाएँ, न्यूनतम दूरी एवं प्रतिबिंब)',
      tagline: 'हर शिफ्ट में 2 से 3 पक्के प्रश्न! NTA द्वारा समतल (Planes) हटाए जाने के बाद 3D रेखाएँ, लंबपाद/प्रतिबिंब और विषमतलीय न्यूनतम दूरी में 100% महारत हासिल करें।',
      topics: [
        {
          heading: '1. दिक्-कोज्याएँ (DCs) एवं दिक्-अनुपात (DRs)',
          points: [
            'यदि कोई रेखा धनात्मक $x, y, z$ अक्षों से $\\alpha, \\beta, \\gamma$ कोण बनाए, तो दिक्-कोज्याएँ $l = \\cos\\alpha, m = \\cos\\beta, n = \\cos\\gamma$ होती हैं तथा सदैव $l^2 + m^2 + n^2 = 1$ (व $\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2$) होता है।',
            'दिक्-अनुपात $(a, b, c)$ वे अशून्य संख्याएँ हैं जो $(l, m, n)$ के समानुपाती हों: $l = \\pm\\frac{a}{\\sqrt{a^2+b^2+c^2}}$। दो बिंदुओं $P(x_1,y_1,z_1)$ व $Q(x_2,y_2,z_2)$ को मिलाने वाली रेखा के DRs $(x_2-x_1, y_2-y_1, z_2-z_1)$ होते हैं।',
            'दिक्-कोज्या $(l, m, n)$ वाली रेखा पर रेखाखंड $PQ$ का प्रक्षेप $= |l(x_2-x_1) + m(y_2-y_1) + n(z_2-z_1)|$।'
          ]
        },
        {
          heading: '2. 3D में सरल रेखा का समीकरण एवं दो रेखाओं के बीच कोण',
          points: [
            'सदिश रूप: $\\vec{r} = \\vec{a} + \\lambda\\vec{b}$ ($\\vec{a}$ से गुजरती हुई और $\\vec{b}$ के समांतर)। कार्तीय मानक रूप: $\\frac{x - x_1}{a} = \\frac{y - y_1}{b} = \\frac{z - z_1}{c} = \\lambda$।',
            'जरूरी सावधानी: DRs $(a, b, c)$ पढ़ने से पहले अंश में $x, y, z$ के गुणांक हमेशा $+1$ बनाएँ! जैसे $\\frac{1 - x}{2} = \\frac{2y - 3}{4} = \\frac{z}{5} \\implies \\frac{x - 1}{-2} = \\frac{y - 3/2}{2} = \\frac{z}{5}$, अतः DRs $(-2, 2, 5)$ होंगे!',
            'रेखा पर व्यापक बिंदु (3D का सबसे उपयोगी हथियार!): $M(x_1 + a\\lambda,\\; y_1 + b\\lambda,\\; z_1 + c\\lambda)$।',
            'दो रेखाओं के बीच कोण $\\theta$: $\\cos\\theta = \\left|\\frac{\\vec{b}_1 \\cdot \\vec{b}_2}{|\\vec{b}_1||\\vec{b}_2|}\\right|$। लंबवत $\\iff \\vec{b}_1 \\cdot \\vec{b}_2 = 0$; समांतर $\\iff \\vec{b}_1 \\times \\vec{b}_2 = \\vec{0}$।'
          ]
        },
        {
          heading: '3. लंबपाद (Foot), प्रतिबिंब (Image) एवं बिंदु से रेखा की दूरी',
          points: [
            'बिंदु $P(\\alpha, \\beta, \\gamma)$ से रेखा $\\frac{x-x_1}{a} = \\frac{y-y_1}{b} = \\frac{z-z_1}{c} = \\lambda$ पर लंबपाद $M$ निकालने के लिए: व्यापक बिंदु $M(x_1+a\\lambda, y_1+b\\lambda, z_1+c\\lambda)$ मानें और $\\overrightarrow{PM} \\cdot \\vec{b} = 0$ लगाएँ!',
            'लंबपाद $M$ के प्राचल $\\lambda$ का सीधा सूत्र: $\\lambda = \\frac{a(\\alpha - x_1) + b(\\beta - y_1) + c(\\gamma - z_1)}{a^2 + b^2 + c^2}$। इसे $M$ में रखते ही लंबपाद मिल जाएगा!',
            'रेखा में बिंदु $P$ का प्रतिबिंब $P\'$: चूँकि $M$, $PP\'$ का मध्यबिंदु है, इसलिए सीधा $P\' = 2M - P$! लंबवत दूरी $= |\\overrightarrow{PM}| = \\frac{|(\\vec{p} - \\vec{a}) \\times \\vec{b}|}{|\\vec{b}|}$।'
          ]
        },
        {
          heading: '4. विषमतलीय रेखाएँ, न्यूनतम दूरी (SD) एवं समतलीयता',
          points: [
            '3D में दो रेखाएँ हो सकती हैं: (i) समांतर, (ii) प्रतिच्छेदी, या (iii) विषमतलीय (Skew — न समांतर न प्रतिच्छेदी, अलग समतलों में)।',
            'विषमतलीय रेखाओं $\\vec{r} = \\vec{a}_1 + \\lambda\\vec{b}_1$ व $\\vec{r} = \\vec{a}_2 + \\mu\\vec{b}_2$ की न्यूनतम दूरी उभयनिष्ठ अभिलंब $\\vec{b}_1 \\times \\vec{b}_2$ के अनुदिश होती है: $d = \\left|\\frac{(\\vec{a}_2 - \\vec{a}_1) \\cdot (\\vec{b}_1 \\times \\vec{b}_2)}{|\\vec{b}_1 \\times \\vec{b}_2|}\\right|$।',
            'दो असमांतर रेखाएँ प्रतिच्छेदी (समतलीय) होंगी $\\iff$ न्यूनतम दूरी $= 0 \\iff [\\vec{a}_2 - \\vec{a}_1 \\;\\; \\vec{b}_1 \\;\\; \\vec{b}_2] = 0$।',
            'समांतर रेखाओं $\\vec{r} = \\vec{a}_1 + \\lambda\\vec{b}$ व $\\vec{r} = \\vec{a}_2 + \\mu\\vec{b}$ के बीच दूरी: $d = \\frac{|(\\vec{a}_2 - \\vec{a}_1) \\times \\vec{b}|}{|\\vec{b}|}$ (यहाँ विषमतलीय सूत्र न लगाएँ क्योंकि $\\vec{b}_1 \\times \\vec{b}_2 = \\vec{0}$ होगा!)।'
          ]
        },
        {
          heading: '5. न्यूनतम दूरी रेखा के सिरे एवं दोनों रेखाओं को काटती रेखा',
          points: [
            'न्यूनतम दूरी खंड के सटीक सिरे $P \\in L_1$ व $Q \\in L_2$ निकालने के लिए: व्यापक बिंदु $P(\\lambda)$ व $Q(\\mu)$ लें और दो रैखिक समीकरण $\\overrightarrow{PQ} \\cdot \\vec{b}_1 = 0$ तथा $\\overrightarrow{PQ} \\cdot \\vec{b}_2 = 0$ हल करें!',
            'बिंदु $A$ से गुजरने वाली और दोनों विषमतलीय रेखाओं $L_1, L_2$ को काटने वाली रेखा के लिए: $P(\\lambda) \\in L_1$ व $Q(\\mu) \\in L_2$ लेकर $\\overrightarrow{AP} \\parallel \\overrightarrow{AQ}$ (संरेखता की शर्त) लगाएँ!'
          ]
        }
      ],
      formulas: [
        { name: 'दिक्-कोज्या सर्वसमिका', expr: '$l^2 + m^2 + n^2 = 1, \\quad \\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2$' },
        { name: 'रेखा का समीकरण (सदिश व कार्तीय)', expr: '$\\vec{r} = \\vec{a} + \\lambda\\vec{b}, \\quad \\frac{x - x_1}{a} = \\frac{y - y_1}{b} = \\frac{z - z_1}{c} = \\lambda$' },
        { name: 'दो रेखाओं के बीच कोण', expr: '$\\cos\\theta = \\left|\\frac{\\vec{b}_1 \\cdot \\vec{b}_2}{|\\vec{b}_1||\\vec{b}_2|}\\right| = \\left|\\frac{a_1a_2 + b_1b_2 + c_1c_2}{\\sqrt{a_1^2+b_1^2+c_1^2}\\sqrt{a_2^2+b_2^2+c_2^2}}\\right|$' },
        { name: 'लंबपाद प्राचल सूत्र', expr: '$\\lambda = \\frac{a(\\alpha - x_1) + b(\\beta - y_1) + c(\\gamma - z_1)}{a^2 + b^2 + c^2}, \\quad M = (x_1+a\\lambda,\\; y_1+b\\lambda,\\; z_1+c\\lambda)$' },
        { name: 'रेखा में बिंदु का प्रतिबिंब', expr: '$P\' = 2M - P = (2x_M - \\alpha,\\; 2y_M - \\beta,\\; 2z_M - \\gamma)$' },
        { name: 'बिंदु से रेखा की दूरी', expr: '$d = \\frac{|(\\vec{p} - \\vec{a}) \\times \\vec{b}|}{|\\vec{b}|} = \\sqrt{|\\vec{p} - \\vec{a}|^2 - \\left(\\frac{(\\vec{p} - \\vec{a})\\cdot\\vec{b}}{|\\vec{b}|}\\right)^2}$' },
        { name: 'न्यूनतम दूरी (विषमतलीय रेखाएँ)', expr: '$d = \\left|\\frac{(\\vec{a}_2 - \\vec{a}_1) \\cdot (\\vec{b}_1 \\times \\vec{b}_2)}{|\\vec{b}_1 \\times \\vec{b}_2|}\\right|$' },
        { name: 'समतलीयता / प्रतिच्छेदन शर्त', expr: '$\\begin{vmatrix} x_2-x_1 & y_2-y_1 & z_2-z_1 \\\\ a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\end{vmatrix} = 0 \\quad (\\text{असमांतर रेखाओं हेतु})$' },
        { name: 'समांतर रेखाओं के बीच दूरी', expr: '$d = \\frac{|(\\vec{a}_2 - \\vec{a}_1) \\times \\vec{b}|}{|\\vec{b}|}$' },
        { name: 'घन के विकर्णों के बीच कोण', expr: '$\\text{दो मुख्य विकर्णों के बीच: } \\cos\\theta = \\frac{1}{3}; \\quad \\text{मुख्य विकर्ण व भुजा: } \\cos\\theta = \\frac{1}{\\sqrt{3}}$' }
      ],
      tricks: [
        'स्टार ट्रिक: एक लाइन का लंबपाद प्राचल $\\lambda = \\frac{(\\vec{p} - \\vec{a}) \\cdot \\vec{b}}{|\\vec{b}|^2}$ रट लें! इससे 45 सेकंड में बिना किसी गलती के लंबपाद $M = \\vec{a} + \\lambda\\vec{b}$, प्रतिबिंब $P\' = 2M - P$ और दूरी $|\\overrightarrow{PM}|$ तीनों मिल जाते हैं!',
        'स्टार ट्रिक: न्यूनतम दूरी सारणिक लगाने से पहले हमेशा जाँचें कि कहीं $\\vec{b}_1 \\parallel \\vec{b}_2$ तो नहीं! यदि $\\vec{b}_1, \\vec{b}_2$ समानुपाती हों, तो रेखाएँ समांतर हैं और सूत्र $\\frac{|(\\vec{a}_2 - \\vec{a}_1) \\times \\vec{b}|}{|\\vec{b}|}$ लगेगा।',
        'स्टार ट्रिक: दो रेखाओं का प्रतिच्छेदन जाँचने और प्रतिच्छेदन बिंदु एक साथ निकालने के लिए $P(\\lambda) = Q(\\mu)$ से $x$ और $y$ समीकरण हल कर $(\\lambda, \\mu)$ निकालें, फिर देखें कि क्या वे $z$ समीकरण को संतुष्ट करते हैं!',
        'स्टार ट्रिक: यदि रेखा $x = ay + b,\\; z = cy + d$ रूप में दी हो, तो तुरंत $y$ को अलग करके $\\frac{x - b}{a} = \\frac{y - 0}{1} = \\frac{z - d}{c}$ लिखें — DRs सीधे $(a, 1, c)$ होंगे!'
      ],
      pyqFocus: [
        'NTA फेवरेट #1: अज्ञात $k$ वाली दो विषमतलीय रेखाओं की न्यूनतम दूरी $d$ देकर $k$ पूछना — 2024 और 2025 JEE Main की लगभग हर शिफ्ट में 1 प्रश्न आया है!',
        'NTA फेवरेट #2: रेखा में किसी बिंदु का लंबपाद $M$ या प्रतिबिंब $P\'$ निकालकर मूलबिंदु/अन्य बिंदु से दूरी या $\\triangle PQR$ का क्षेत्रफल पूछना।',
        'NTA ट्रैप: $\\frac{2x - 1}{3} = \\frac{3 - y}{4} = \\frac{z + 1}{2}$ के DRs सीधे $(3, 4, 2)$ पढ़ लेना, जबकि $x, y, z$ के गुणांकों से भाग देने पर सही DRs $\\left(\\frac{3}{2}, -4, 2\\right) \\parallel (3, -8, 4)$ होते हैं!'
      ]
    }
  }
];
