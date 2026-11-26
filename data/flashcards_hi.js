// JEE Main 2027 — 315 उच्च-गुणवत्ता वाले हिन्दी फ्लैशकार्ड्स (सभी 63 अध्यायों × 5 कार्ड)
// शुद्ध, सरल एवं परीक्षा-उपयोगी JEE हिन्दी + KaTeX LaTeX सूत्र

export const HINDI_FLASHCARDS = [
  // ==================== भौतिक विज्ञान (PHYSICS — 22 अध्याय × 5 = 110 कार्ड) ====================

  // 1. phy-units: मात्रक, विमाएँ एवं त्रुटियाँ
  {
    id: 'hi-phy-units-01',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'मात्रक, विमाएँ एवं त्रुटियाँ',
    tag: 'Formula',
    front: 'यदि $Z = \\frac{A^a B^b}{C^c}$ हो, तो $Z$ में अधिकतम प्रतिशत त्रुटि (Maximum Percentage Error) का सूत्र क्या होता है?',
    back: '$\\frac{\\Delta Z}{Z} \\times 100\\% = a\\left(\\frac{\\Delta A}{A}\\times 100\\%\\right) + b\\left(\\frac{\\Delta B}{B}\\times 100\\%\\right) + c\\left(\\frac{\\Delta C}{C}\\times 100\\%\\right)$\n\nध्यान दें: हर (Denominator) में $C^c$ होने पर भी त्रुटियाँ हमेशा जुड़ती (+) हैं, कभी घटती नहीं!'
  },
  {
    id: 'hi-phy-units-02',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'मात्रक, विमाएँ एवं त्रुटियाँ',
    tag: 'JEE Trap',
    front: 'किन महत्वपूर्ण भौतिक राशियों के जोड़ों की विमाएँ (Dimensions) समान होती हैं? (JEE के 4 सबसे लोकप्रिय जोड़े)',
    back: '1. प्लांक नियतांक $h$ तथा कोणीय संवेग $L$: $[ML^2T^{-1}]$\n2. बल आघूर्ण (Torque) $\\tau$, कार्य $W$ एवं ऊर्जा $E$: $[ML^2T^{-2}]$\n3. दाब $P$, प्रतिबल (Stress), यंग गुणांक $Y$ एवं ऊर्जा घनत्व $\\frac{1}{2}\\varepsilon_0 E^2$: $[ML^{-1}T^{-2}]$\n4. $RC$, $L/R$ एवं $\\sqrt{LC}$: समय $[T]$।'
  },
  {
    id: 'hi-phy-units-03',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'मात्रक, विमाएँ एवं त्रुटियाँ',
    tag: 'Formula',
    front: 'निर्वात की विद्युतशीलता ($\\varepsilon_0$), चुंबकशीलता ($\\mu_0$) तथा $\\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}$ की विमाएँ क्या हैं?',
    back: '• $[\\varepsilon_0] = [M^{-1}L^{-3}T^4A^2]$\n• $[\\mu_0] = [MLT^{-2}A^{-2}]$\n• $\\left[\\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}\\right] = [c] = [LT^{-1}]$ (प्रकाश की चाल)\n• $[\\sqrt{\\mu_0/\\varepsilon_0}] = [R]$ (विद्युत प्रतिरोध, मुक्त आकाश की प्रतिबाधा $\\approx 377\\,\\Omega$)।'
  },
  {
    id: 'hi-phy-units-04',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'मात्रक, विमाएँ एवं त्रुटियाँ',
    tag: 'Concept',
    front: 'विमीय समांगता के सिद्धांत (Principle of Homogeneity) के अनुसार $\\sin(\\theta)$, $e^x$ और $\\ln(x)$ के अंदर की राशि की विमा क्या होती है?',
    back: 'त्रिकोणमितीय, चरघातांकी ($e^x$) तथा लघुगणकीय ($\\ln x$) फलनों के अंदर की पूरी राशि **विमाहीन (Dimensionless)** $[M^0L^0T^0]$ होनी चाहिए।\n\nउदाहरण: $y = A\\sin(\\omega t - kx)$ में $[\\omega t] = [kx] = [M^0L^0T^0] \\Rightarrow [\\omega] = [T^{-1}]$ तथा $[k] = [L^{-1}]$।'
  },
  {
    id: 'hi-phy-units-05',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'मात्रक, विमाएँ एवं त्रुटियाँ',
    tag: 'NCERT Fact',
    front: 'सार्थक अंकों (Significant Figures) में जोड़-घटाव और गुणा-भाग का अलग-अलग नियम क्या है?',
    back: '• **जोड़ / घटाव**: उत्तर में दशमलव के बाद उतने ही अंक रखते हैं जितने सबसे कम दशमलव स्थान वाली संख्या में हों।\n• **गुणा / भाग**: उत्तर में कुल उतने ही सार्थक अंक रखते हैं जितने सबसे कम सार्थक अंकों वाली संख्या में हों।\n\nउदाहरण: $2.1 + 1.345 = 3.4$ (1 दशमलव स्थान); $2.1 \\times 1.345 = 2.8$ (2 सार्थक अंक)।'
  },

  // 2. phy-kinematics: गतिकी (1D, 2D एवं सापेक्ष गति)
  {
    id: 'hi-phy-kinematics-01',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'गतिकी (1D, 2D एवं सापेक्ष गति)',
    tag: 'Graph',
    front: 'वेग-समय ($v\\text{-}t$) ग्राफ की प्रवणता (Slope) और क्षेत्रफल (Area) क्या दर्शाते हैं? दूरी और विस्थापन में क्या अंतर है?',
    back: '• $v\\text{-}t$ ग्राफ की **प्रवणता (Slope)** $= \\frac{dv}{dt} = a$ (तात्क्षणिक त्वरण)।\n• **चिह्न सहित क्षेत्रफल (Signed Area)** $= \\Delta x$ (विस्थापन)।\n• **कुल धनात्मक क्षेत्रफल** $= \\int |v|\\,dt =$ कुल तय की गई दूरी (Distance)।',
    diagram: 'phy-vt-graph'
  },
  {
    id: 'hi-phy-kinematics-02',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'गतिकी (1D, 2D एवं सापेक्ष गति)',
    tag: 'Diagram',
    front: 'प्रक्षेप्य गति (Projectile Motion) में उड्डयन काल $T$, अधिकतम ऊँचाई $H$, परास $R$ तथा $R$ और $H$ के बीच का शॉर्टकट संबंध क्या है?',
    back: '$T = \\frac{2u\\sin\\theta}{g}$, $\\quad H = \\frac{u^2\\sin^2\\theta}{2g}$, $\\quad R = \\frac{u^2\\sin 2\\theta}{g}$\n\n**JEE शॉर्टकट**: $R\\tan\\theta = 4H$ (अतः $R = H$ जब $\\tan\\theta = 4$)।\nउच्चतम बिंदु पर वेग $v = u\\cos\\theta$ (क्षैतिज) तथा त्वरण $g$ (ऊर्ध्वाधर नीचे) परस्पर लंबवत होते हैं।',
    diagram: 'phy-projectile'
  },
  {
    id: 'hi-phy-kinematics-03',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'गतिकी (1D, 2D एवं सापेक्ष गति)',
    tag: 'Formula',
    front: 'प्रक्षेप्य पथ का समीकरण (Equation of Trajectory) परास $R$ के रूप में क्या होता है?',
    back: '$y = x\\tan\\theta - \\frac{gx^2}{2u^2\\cos^2\\theta} = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)$\n\n**ट्रिक**: यदि किसी कण का पथ $y = ax - bx^2$ दिया हो, तो सीधे तुलना करें: $\\tan\\theta = a$ और परास $R = \\frac{a}{b}$!'
  },
  {
    id: 'hi-phy-kinematics-04',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'गतिकी (1D, 2D एवं सापेक्ष गति)',
    tag: 'Shortcut',
    front: 'नदी-तैराक समस्या (River-Boat Problem) में (i) न्यूनतम समय में पार करने और (ii) न्यूनतम पथ (सीधे सामने पहुँचने) की शर्तें क्या हैं?',
    back: 'माना नदी की चौड़ाई $d$, नदी की चाल $v_r$, तथा स्थिर जल में नाव की चाल $v_b$ है:\n1. **न्यूनतम समय**: धारा के लंबवत तैरें ($\\theta = 0^\\circ$); $t_{\\min} = \\frac{d}{v_b}$, बहाव (Drift) $= v_r \\cdot t_{\\min}$।\n2. **न्यूनतम पथ (शून्य बहाव)**: धारा के विपरीत कोण $\\sin\\theta = \\frac{v_r}{v_b}$ पर तैरें (केवल तभी संभव जब $v_b > v_r$); समय $t = \\frac{d}{\\sqrt{v_b^2 - v_r^2}}$।'
  },
  {
    id: 'hi-phy-kinematics-05',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'गतिकी (1D, 2D एवं सापेक्ष गति)',
    tag: 'JEE Trap',
    front: 'समान त्वरण से विरामावस्था से गति करने वाले कण द्वारा $n$-वें सेकंड में तय दूरी ($S_n$) तथा गैलीलियो का विषम संख्या नियम क्या है?',
    back: '$S_n = u + \\frac{a}{2}(2n - 1)$\n\nयदि $u = 0$ और $a$ नियत हो, तो क्रमिक समान समय अंतरालों में तय दूरियों का अनुपात $1 : 3 : 5 : 7 : \\dots$ होता है।\n**सावधानी**: $S_n$ का सूत्र विस्थापन देता है; यदि बीच में वेग शून्य होकर दिशा बदले तो दूरी के लिए पथ तोड़ना पड़ता है!'
  },

  // 3. phy-nlm: गति के नियम एवं घर्षण
  {
    id: 'hi-phy-nlm-01',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'गति के नियम एवं घर्षण',
    tag: 'Graph',
    front: 'स्थैतिक घर्षण ($f_s$) और गतिक घर्षण ($f_k$) में क्या अंतर है? आरोपित बल $F$ के साथ घर्षण $f$ का ग्राफ कैसा होता है?',
    back: '• **स्थैतिक घर्षण** स्वतः समायोज्य (Self-adjusting) होता है: $f_s = F_{\\text{applied}}$ जब तक $F \\le \\mu_s N$।\n• अधिकतम मान (सीमांत घर्षण): $f_{\\lim} = \\mu_s N$।\n• गति शुरू होते ही घर्षण थोड़ा घटकर नियत **गतिक घर्षण** $f_k = \\mu_k N$ हो जाता है ($\\mu_k < \\mu_s$)।',
    diagram: 'phy-friction-graph'
  },
  {
    id: 'hi-phy-nlm-02',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'गति के नियम एवं घर्षण',
    tag: 'Diagram',
    front: 'खुरदरे आनत तल (Rough Incline, कोण $\\theta$) पर रखे गुटके के लिए विश्राम कोण (Angle of Repose) और नीचे फिसलने का त्वरण क्या होता है?',
    back: '• अभिलंब प्रतिक्रिया $N = mg\\cos\\theta$, नीचे की ओर घटक $= mg\\sin\\theta$।\n• **विश्राम कोण**: $\\tan\\theta_r = \\mu_s$ (इस कोण पर गुटका फिसलना शुरू करता है)।\n• यदि $\\theta > \\theta_r$, तो नीचे फिसलने का त्वरण: $a = g(\\sin\\theta - \\mu_k\\cos\\theta)$।',
    diagram: 'phy-incline-fbd'
  },
  {
    id: 'hi-phy-nlm-03',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'गति के नियम एवं घर्षण',
    tag: 'Shortcut',
    front: 'किसी गुटके को खुरदरी क्षैतिज सतह पर खींचने के लिए आवश्यक **न्यूनतम बल** $F_{\\min}$ कितना होता है और किस कोण पर लगाना चाहिए?',
    back: '$F_{\\min} = \\frac{\\mu mg}{\\sqrt{1 + \\mu^2}} = mg\\sin\\lambda$\n\nयह बल क्षैतिज से ऊपर की ओर घर्षण कोण $\\theta = \\lambda = \\tan^{-1}(\\mu)$ पर लगाना चाहिए। (खींचना धकेलने से आसान होता है क्योंकि खींचने से $N$ घटता है।)'
  },
  {
    id: 'hi-phy-nlm-04',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'गति के नियम एवं घर्षण',
    tag: 'Concept',
    front: 'छद्म बल (Pseudo Force) कब लगाया जाता है और लिफ्ट में खड़े व्यक्ति का आभासी भार $N$ कैसे बदलता है?',
    back: 'अजड़त्वीय फ्रेम (त्वरण $\\vec{a}_0$) से गति का विश्लेषण करने पर निकाय पर $\\vec{F}_{\\text{pseudo}} = -m\\vec{a}_0$ लगाते हैं।\n• लिफ्ट ऊपर की ओर $a$ से त्वरित: $N = m(g + a)$।\n• लिफ्ट नीचे की ओर $a$ से त्वरित: $N = m(g - a)$।\n• मुक्त पतन ($a = g$ नीचे): $N = 0$ (भारहीनता)।'
  },
  {
    id: 'hi-phy-nlm-05',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'गति के नियम एवं घर्षण',
    tag: 'JEE Trap',
    front: 'स्प्रिंग को काटने (Spring Cutting) और डोरी को काटने (String Cutting) के ठीक बाद बल में क्या अंतर आता है?',
    back: '• **डोरी (String)** में तनाव $T$ तुरंत (Instantaneously) बदल सकता है या शून्य हो सकता है।\n• **स्प्रिंग (Spring)** में बल $kx$ तुरंत नहीं बदलता (क्योंकि द्रव्यमान तुरंत विस्थापित नहीं हो सकता), अतः काटने के ठीक बाद अन्य स्प्रिंग का बल पूर्ववत रहता है!\n• यदि $k$ नियतांक की स्प्रिंग को $n$ बराबर भागों में काटें, तो प्रत्येक भाग का नियतांक $nk$ हो जाता है।'
  },

  // 4. phy-wep: कार्य, ऊर्जा, शक्ति एवं वृत्तीय गति
  {
    id: 'hi-phy-wep-01',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'कार्य, ऊर्जा, शक्ति एवं वृत्तीय गति',
    tag: 'Concept',
    front: 'कार्य-ऊर्जा प्रमेय (Work-Energy Theorem) का सबसे सामान्य रूप क्या है? यह किन बलों के लिए लागू होता है?',
    back: '$W_{\\text{all}} = W_{\\text{conservative}} + W_{\\text{non-conservative}} + W_{\\text{external}} + W_{\\text{pseudo}} = \\Delta K = K_f - K_i$\n\n**विशेषता**: यह संरक्षी, असंरक्षी, बाह्य और छद्म — सभी बलों के लिए हमेशा सत्य है (अजड़त्वीय फ्रेम में भी, बशर्ते छद्म बल का कार्य जोड़ा जाए)!'
  },
  {
    id: 'hi-phy-wep-02',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'कार्य, ऊर्जा, शक्ति एवं वृत्तीय गति',
    tag: 'Formula',
    front: 'संरक्षी बल (Conservative Force) और स्थितिज ऊर्जा $U(x,y,z)$ में क्या संबंध है? स्थायी एवं अस्थायी साम्य की शर्तें क्या हैं?',
    back: '$\\vec{F} = -\\nabla U = -\\left(\\frac{\\partial U}{\\partial x}\\hat{i} + \\frac{\\partial U}{\\partial y}\\hat{j} + \\frac{\\partial U}{\\partial z}\\hat{k}\\right)$\n\nसाम्यावस्था पर $F = -\\frac{dU}{dx} = 0$:\n• **स्थायी साम्य (Stable)**: $\\frac{d^2U}{dx^2} > 0$ ($U$ न्यूनतम)।\n• **अस्थायी साम्य (Unstable)**: $\\frac{d^2U}{dx^2} < 0$ ($U$ अधिकतम)।'
  },
  {
    id: 'hi-phy-wep-03',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'कार्य, ऊर्जा, शक्ति एवं वृत्तीय गति',
    tag: 'Formula',
    front: 'ऊर्ध्वाधर वृत्तीय गति (Vertical Circular Motion — डोरी से बंधा कण, त्रिज्या $R$) को पूरा करने के लिए निम्नतम, क्षैतिज व उच्चतम बिंदुओं पर न्यूनतम वेग क्या हैं?',
    back: '• निम्नतम बिंदु पर: $v_{\\text{bottom}} = \\sqrt{5gR}$ (तनाव $T_{\\text{bottom}} = 6mg$)\n• क्षैतिज बिंदु पर: $v_{\\text{mid}} = \\sqrt{3gR}$ ($T = 3mg$)\n• उच्चतम बिंदु पर: $v_{\\text{top}} = \\sqrt{gR}$ ($T_{\\text{top}} = 0$)\n\n**ट्रिक**: उच्चतम और निम्नतम बिंदु के तनाव का अंतर हमेशा $T_{\\text{bottom}} - T_{\\text{top}} = 6mg$ होता है!\n(हल्की छड़/पाइप के लिए $v_{\\text{bottom, min}} = \\sqrt{4gR}$)।'
  },
  {
    id: 'hi-phy-wep-04',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'कार्य, ऊर्जा, शक्ति एवं वृत्तीय गति',
    tag: 'Formula',
    front: 'बैंकिंग वाली खुरदरी वृत्ताकार सड़क (त्रिज्या $R$, कोण $\\theta$, घर्षण $\\mu$) पर सुरक्षित अधिकतम चाल $v_{\\max}$ का सूत्र क्या है?',
    back: '$v_{\\max} = \\sqrt{Rg\\left(\\frac{\\tan\\theta + \\mu}{1 - \\mu\\tan\\theta}\\right)}$\n\n• घर्षण रहित ($\\mu = 0$): $v_{\\text{ideal}} = \\sqrt{Rg\\tan\\theta}$।\n• समतल सड़क ($\\theta = 0$): $v_{\\max} = \\sqrt{\\mu Rg}$।'
  },
  {
    id: 'hi-phy-wep-05',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'कार्य, ऊर्जा, शक्ति एवं वृत्तीय गति',
    tag: 'Shortcut',
    front: 'यदि कोई मशीन नियत शक्ति (Constant Power) $P$ से द्रव्यमान $m$ को विरामावस्था से गति दे, तो वेग $v(t)$ और दूरी $x(t)$ समय $t$ पर कैसे निर्भर करते हैं?',
    back: 'चूँकि $P = \\frac{dK}{dt} = \\text{नियत} \\Rightarrow \\frac{1}{2}mv^2 = Pt$:\n• $v = \\sqrt{\\frac{2Pt}{m}} \\propto t^{1/2}$\n• $x = \\int v\\,dt = \\frac{2}{3}\\sqrt{\\frac{2P}{m}}\\,t^{3/2} \\propto t^{3/2}$\n• त्वरण $a = \\frac{dv}{dt} \\propto t^{-1/2}$।'
  },

  // 5. phy-com: द्रव्यमान केंद्र एवं संघट्ट (टक्कर)
  {
    id: 'hi-phy-com-01',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'द्रव्यमान केंद्र एवं संघट्ट (टक्कर)',
    tag: 'Formula',
    front: 'मानक सममित पिंडों (अर्धवृत्ताकार वलय, चकती, खोखला अर्धगोला, ठोस अर्धगोला, ठोस शंकु) के द्रव्यमान केंद्र (COM) की आधार से ऊँचाई क्या है?',
    back: '• अर्धवृत्ताकार वलय (Ring): $\\frac{2R}{\\pi}$\n• अर्धवृत्ताकार चकती (Disc): $\\frac{4R}{3\\pi}$\n• खोखला अर्धगोला (Hollow Hemisphere): $\\frac{R}{2}$\n• ठोस अर्धगोला (Solid Hemisphere): $\\frac{3R}{8}$\n• ठोस शंकु (Solid Cone, ऊँचाई $h$): $\\frac{h}{4}$ (खोखले शंकु के लिए $\\frac{h}{3}$)।'
  },
  {
    id: 'hi-phy-com-02',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'द्रव्यमान केंद्र एवं संघट्ट (टक्कर)',
    tag: 'Formula',
    front: 'गुहिका समस्या (Cavity Problem) में काटे गए भाग के बाद बचे हुए पिंड का द्रव्यमान केंद्र कैसे निकालते हैं?',
    back: 'काटे गए भाग को **ऋणात्मक द्रव्यमान** ($-m_2$) मानकर सूत्र लगाएँ:\n$$\\vec{r}_{\\text{com}} = \\frac{m_1 \\vec{r}_1 - m_2 \\vec{r}_2}{m_1 - m_2}$$\nजहाँ $m_1$ पूरे पिंड का द्रव्यमान (केंद्र $\\vec{r}_1$) और $m_2$ निकाले गए भाग का द्रव्यमान (केंद्र $\\vec{r}_2$) है।'
  },
  {
    id: 'hi-phy-com-03',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'द्रव्यमान केंद्र एवं संघट्ट (टक्कर)',
    tag: 'Formula',
    front: 'एकविमीय संघट्ट (1D Collision) में प्रत्यवस्थान गुणांक $e$ की परिभाषा और टक्कर में गतिज ऊर्जा हानि ($\\Delta K_{\\text{loss}}$) का सूत्र क्या है?',
    back: '$e = \\frac{v_2 - v_1}{u_1 - u_2}$ (पृथक्करण वेग / उपगमन वेग)\n\n• प्रत्यास्थ (Elastic): $e = 1$; पूर्ण अप्रत्यास्थ: $e = 0$।\n• **ऊर्जा हानि**: $\\Delta K_{\\text{loss}} = \\frac{1}{2}\\left(\\frac{m_1 m_2}{m_1 + m_2}\\right)(u_1 - u_2)^2 (1 - e^2)$।\n(ध्यान दें: प्रत्येक टक्कर में रैखिक संवेग हमेशा संरक्षित रहता है!)'
  },
  {
    id: 'hi-phy-com-04',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'द्रव्यमान केंद्र एवं संघट्ट (टक्कर)',
    tag: 'Shortcut',
    front: 'दो समान द्रव्यमानों ($m_1 = m_2 = m$) के बीच (i) सम्मुख प्रत्यास्थ टक्कर और (ii) तिर्यक (Oblique) प्रत्यास्थ टक्कर (एक कण स्थिर) में क्या होता है?',
    back: '1. **सम्मुख (Head-on) प्रत्यास्थ टक्कर**: दोनों कण अपने वेग आपस में **बदल (Exchange)** लेते हैं ($v_1 = u_2, v_2 = u_1$)।\n2. **तिर्यक (Oblique) प्रत्यास्थ टक्कर** (जब $u_2 = 0$): टक्कर के बाद दोनों कणों के वेगों के बीच का कोण ठीक **$90^\\circ$** होता है!'
  },
  {
    id: 'hi-phy-com-05',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'द्रव्यमान केंद्र एवं संघट्ट (टक्कर)',
    tag: 'Formula',
    front: 'यदि कोई गेंद ऊँचाई $h$ से फर्श पर गिरे (प्रत्यवस्थान गुणांक $e$), तो $n$-वीं उछाल के बाद ऊँचाई $h_n$ और रुकने तक तय कुल दूरी क्या होगी?',
    back: '• $n$-वीं उछाल के बाद वेग: $v_n = e^n v_0$, ऊँचाई: $h_n = e^{2n} h$।\n• कुल तय दूरी: $H_{\\text{total}} = h\\left(\\frac{1 + e^2}{1 - e^2}\\right)$।\n• कुल समय: $T_{\\text{total}} = \\sqrt{\\frac{2h}{g}}\\left(\\frac{1 + e}{1 - e}\\right)$।'
  },

  // 6. phy-rotation: घूर्णन गति
  {
    id: 'hi-phy-rotation-01',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'घूर्णन गति',
    tag: 'Formula',
    front: 'समांतर अक्ष प्रमेय (Parallel Axis Theorem) और लंबवत अक्ष प्रमेय (Perpendicular Axis Theorem) क्या हैं? उनकी शर्तें क्या हैं?',
    back: '• **समांतर अक्ष प्रमेय** (किसी भी 3D/2D पिंड के लिए): $I = I_{\\text{cm}} + Md^2$ (जहाँ $I_{\\text{cm}}$ द्रव्यमान केंद्र से गुजरने वाली समांतर अक्ष के परितः है)।\n• **लंबवत अक्ष प्रमेय** (केवल समतलीय/2D पटल के लिए): $I_z = I_x + I_y$ (जहाँ $x, y$ पटल के तल में और $z$ तल के लंबवत है)।'
  },
  {
    id: 'hi-phy-rotation-02',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'घूर्णन गति',
    tag: 'Shortcut',
    front: 'आनत तल (कोण $\\theta$) पर बिना फिसले लुढ़कने (Pure Rolling) वाले पिंड का त्वरण $a$, आवश्यक घर्षण $f$ तथा न्यूनतम घर्षण गुणांक $\\mu_{\\min}$ क्या होता है?',
    back: 'माना घूर्णन त्रिज्या $k$ है और $c = \\frac{I_{\\text{cm}}}{MR^2} = \\frac{k^2}{R^2}$:\n• त्वरण: $a = \\frac{g\\sin\\theta}{1 + c}$\n• घर्षण बल: $f = \\frac{mg\\sin\\theta}{1 + 1/c}$\n• न्यूनतम घर्षण गुणांक: $\\mu_{\\min} = \\frac{\\tan\\theta}{1 + 1/c}$\n\n**क्रम ($a$ घटता हुआ)**: ठोस गोला ($c=\\frac{2}{5}$) $>$ खोखला गोला ($\\frac{2}{3}$) $>$ चकती/ठोस बेलन ($\\frac{1}{2}$) $>$ वलय/खोखला बेलन ($1$) — ध्यान दें: ठोस गोला सबसे पहले नीचे पहुँचता है, फिर चकती, फिर खोखला गोला, सबसे अंत में वलय!'
  },
  {
    id: 'hi-phy-rotation-03',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'घूर्णन गति',
    tag: 'Formula',
    front: 'शुद्ध लोटनिक गति (Pure Rolling) में कुल गतिज ऊर्जा $K_{\\text{total}}$ तथा घूर्णन व स्थानांतरीय ऊर्जा का अनुपात क्या होता है?',
    back: 'शुद्ध लोटन में $v_{\\text{cm}} = \\omega R$:\n$$K_{\\text{total}} = \\frac{1}{2}Mv_{\\text{cm}}^2\\left(1 + \\frac{k^2}{R^2}\\right)$$\n• स्थानांतरीय ($K_T$) : घूर्णन ($K_R$) $= 1 : \\frac{k^2}{R^2}$।\n• संपर्क बिंदु का वेग $= 0$, उच्चतम बिंदु का वेग $= 2v_{\\text{cm}}$।'
  },
  {
    id: 'hi-phy-rotation-04',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'घूर्णन गति',
    tag: 'Concept',
    front: 'किसी सामान्य गतिशील दृढ़ पिंड का किसी बिंदु $O$ के सापेक्ष कोणीय संवेग $\\vec{L}_O$ क्या होता है और कोणीय संवेग कब संरक्षित रहता है?',
    back: '$\\vec{L}_O = I_{\\text{cm}}\\vec{\\omega} + M(\\vec{r}_{\\text{cm}} \\times \\vec{v}_{\\text{cm}})$\n\nयदि किसी निश्चित बिंदु $O$ के परितः कुल बाह्य बल आघूर्ण $\\vec{\\tau}_{\\text{ext}, O} = 0$ हो, तो $\\vec{L}_O$ संरक्षित रहता है (भले ही रैखिक संवेग संरक्षित न हो, जैसे कीलित छड़ से टक्कर में कील के परितः $\\vec{L}$ संरक्षित रहता है)!'
  },
  {
    id: 'hi-phy-rotation-05',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'घूर्णन गति',
    tag: 'JEE Trap',
    front: 'तात्क्षणिक घूर्णन अक्ष (IAOR) के परितः जड़त्व आघूर्ण और मानक पिंडों के $I_{\\text{cm}}$ के सबसे महत्वपूर्ण सूत्र क्या हैं?',
    back: '• छड़ (केंद्र से $\\perp$): $\\frac{ML^2}{12}$; सिरे से: $\\frac{ML^2}{3}$\n• वलय: $MR^2$ (व्यास: $\\frac{MR^2}{2}$)\n• चकती / ठोस बेलन: $\\frac{MR^2}{2}$ (व्यास: $\\frac{MR^2}{4}$)\n• ठोस गोला: $\\frac{2}{5}MR^2$; खोखला गोला: $\\frac{2}{3}MR^2$\n• आयताकार पटल ($a \\times b$, केंद्र से $\\perp$): $\\frac{M(a^2+b^2)}{12}$।'
  },

  // 7. phy-gravitation: गुरुत्वाकर्षण
  {
    id: 'hi-phy-gravitation-01',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'गुरुत्वाकर्षण',
    tag: 'Graph',
    front: 'पृथ्वी के केंद्र से दूरी $r$ के साथ गुरुत्वीय त्वरण $g(r)$ कैसे बदलता है? ऊँचाई $h$ और गहराई $d$ ($\\ll R$) के सूत्र क्या हैं?',
    back: '• अंदर ($r < R$): $g(r) = g_s \\frac{r}{R} \\propto r$ (रैखिक)\n• बाहर ($r > R$): $g(r) = g_s \\frac{R^2}{r^2} \\propto \\frac{1}{r^2}$\n• छोटी ऊँचाई ($h \\ll R$): $g_h \\approx g\\left(1 - \\frac{2h}{R}\\right)$\n• गहराई $d$ (किसी भी $d$ के लिए सटीक): $g_d = g\\left(1 - \\frac{d}{R}\\right)$।\n**ट्रिक**: समान कमी के लिए $d = 2h$!',
    diagram: 'phy-g-variation'
  },
  {
    id: 'hi-phy-gravitation-02',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'गुरुत्वाकर्षण',
    tag: 'Formula',
    front: 'पलायन वेग ($v_e$) और पृथ्वी की सतह के निकट उपग्रह के कक्षीय वेग ($v_o$) का सूत्र एवं अनुपात क्या है?',
    back: '• कक्षीय वेग: $v_o = \\sqrt{\\frac{GM}{r}}$ (सतह के निकट $v_o = \\sqrt{gR} \\approx 7.9\\text{ km/s}$)\n• पलायन वेग: $v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR} \\approx 11.2\\text{ km/s}$\n• संबंध: $v_e = \\sqrt{2}\\,v_o$ (अर्थात् कक्षीय चाल को $41.4\\%$ बढ़ाने पर उपग्रह पलायन कर जाएगा)।'
  },
  {
    id: 'hi-phy-gravitation-03',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'गुरुत्वाकर्षण',
    tag: 'Formula',
    front: 'वृत्ताकार कक्षा (त्रिज्या $r$) में परिक्रमा करते उपग्रह की गतिज ऊर्जा $K$, स्थितिज ऊर्जा $U$, कुल ऊर्जा $E$ और बंधन ऊर्जा (BE) के सूत्र क्या हैं?',
    back: '• $K = +\\frac{GMm}{2r}$\n• $U = -\\frac{GMm}{r}$\n• $E = K + U = -\\frac{GMm}{2r}$\n• $\\text{BE} = -E = +\\frac{GMm}{2r}$\n\n**संबंध**: $K = -E = -\\frac{U}{2}$ (बोहर परमाणु मॉडल के बिल्कुल समान!)'
  },
  {
    id: 'hi-phy-gravitation-04',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'गुरुत्वाकर्षण',
    tag: 'Concept',
    front: 'केपलर के तीनों नियम (Kepler’s Laws) क्या हैं? द्वितीय नियम किस संरक्षण सिद्धांत पर आधारित है?',
    back: '1. **कक्षा का नियम**: प्रत्येक ग्रह सूर्य के चारों ओर दीर्घवृत्ताकार कक्षा में घूमता है तथा सूर्य एक नाभि (Focus) पर होता है।\n2. **क्षेत्रफल का नियम**: $\\frac{dA}{dt} = \\frac{L}{2m} = \\text{नियत}$ (**कोणीय संवेग संरक्षण** पर आधारित; उपसौर पर वेग अधिकतम, अपसौर पर न्यूनतम: $v_{\\max} r_{\\min} = v_{\\min} r_{\\max}$)।\n3. **आवर्तकाल का नियम**: $T^2 = \\frac{4\\pi^2}{GM}a^3 \\Rightarrow T^2 \\propto a^3$।'
  },
  {
    id: 'hi-phy-gravitation-05',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'गुरुत्वाकर्षण',
    tag: 'JEE Trap',
    front: 'एकसमान ठोस गोले के अंदर केंद्र ($r=0$) तथा सतह ($r=R$) पर गुरुत्वीय विभव $V$ का मान क्या होता है? खोखले गोले के अंदर $E$ और $V$ क्या होते हैं?',
    back: '• **ठोस गोला**: अंदर $V(r) = -\\frac{GM}{2R^3}(3R^2 - r^2)$; केंद्र पर $V(0) = -\\frac{3GM}{2R} = 1.5\\,V_{\\text{surface}}$।\n• **खोखला गोला (Shell)**: अंदर हर बिंदु पर गुरुत्वीय क्षेत्र $E_{\\text{in}} = 0$ और विभव नियत $V_{\\text{in}} = -\\frac{GM}{R}$ होता है।'
  },

  // 8. phy-solids-fluids: ठोस एवं तरल के यांत्रिक गुण
  {
    id: 'hi-phy-solids-01',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'ठोस एवं तरल के यांत्रिक गुण',
    tag: 'Graph',
    front: 'प्रतिबल-विकृति (Stress-Strain) वक्र की प्रवणता और क्षेत्रफल क्या देते हैं? प्रत्यास्थ स्थितिज ऊर्जा घनत्व का सूत्र क्या है?',
    back: '• रेखीय भाग की **प्रवणता** $= Y$ (यंग गुणांक)।\n• वक्र के नीचे का **क्षेत्रफल** $= u = \\frac{1}{2} \\times \\text{प्रतिबल} \\times \\text{विकृति} = \\frac{1}{2}Y\\varepsilon^2 = \\frac{\\sigma^2}{2Y}$ (प्रति एकांक आयतन प्रत्यास्थ स्थितिज ऊर्जा)।\n• स्वयं के भार से $L$ लंबाई के तार में प्रसार: $\\Delta L = \\frac{MgL}{2AY} = \\frac{\\rho g L^2}{2Y}$।',
    diagram: 'phy-stress-strain'
  },
  {
    id: 'hi-phy-solids-02',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'ठोस एवं तरल के यांत्रिक गुण',
    tag: 'Formula',
    front: 'बरनौली का प्रमेय (Bernoulli’s Theorem) और टॉरिसेली का बहिःस्राव वेग (Efflux Velocity) सूत्र क्या है?',
    back: '• **बरनौली समीकरण** (असंपीड्य, अश्यान, धारा-रेखीय प्रवाह): $P + \\frac{1}{2}\\rho v^2 + \\rho gh = \\text{नियत}$।\n• **टॉरिसेली वेग**: मुक्त सतह से गहराई $h$ पर छोटे छिद्र से निकलने का वेग $v = \\sqrt{2gh}$।\n• यदि टैंक की कुल ऊँचाई $H$ है, तो क्षैतिज परास $R = 2\\sqrt{h(H-h)}$, जो $h = H/2$ पर अधिकतम ($R_{\\max} = H$) होता है।'
  },
  {
    id: 'hi-phy-solids-03',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'ठोस एवं तरल के यांत्रिक गुण',
    tag: 'Formula',
    front: 'द्रव बूँद और साबुन के बुलबुले के अंदर आधिक्य दाब ($\\Delta P$) तथा $n$ छोटी बूँदों के मिलकर बड़ी बूँद बनाने पर मुक्त ऊर्जा क्या होती है?',
    back: '• द्रव की बूँद (1 मुक्त पृष्ठ): $\\Delta P = \\frac{2T}{R}$\n• साबुन का बुलबुला (2 मुक्त पृष्ठ): $\\Delta P = \\frac{4T}{R}$\n• $n$ छोटी बूँदें (त्रिज्या $r$) मिलकर 1 बड़ी बूँद (त्रिज्या $R = n^{1/3}r$) बनाती हैं:\nमुक्त पृष्ठ ऊर्जा $= 4\\pi R^2 T(n^{1/3} - 1) = 4\\pi r^2 T(n - n^{2/3})$ (अतः ताप बढ़ता है)!'
  },
  {
    id: 'hi-phy-solids-04',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'ठोस एवं तरल के यांत्रिक गुण',
    tag: 'Formula',
    front: 'केशिका उन्नयन (Capillary Rise) का सूत्र (Jurin’s Law) क्या है और यदि नली की लंबाई $l < h$ हो तो क्या होता है?',
    back: '$h = \\frac{2T\\cos\\theta}{\\rho g r} \\Rightarrow hr = \\text{नियत}$\n\n• **JEE Trap**: यदि केशिका की उपलब्ध लंबाई $l < h$ हो, तो द्रव बाहर नहीं बहता (No overflow)! बल्कि नवचंद्रक की वक्रता त्रिज्या $R$ बढ़कर $R\' = \\frac{Rh}{l}$ हो जाती है और संपर्क कोण बढ़ जाता है।'
  },
  {
    id: 'hi-phy-solids-05',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'ठोस एवं तरल के यांत्रिक गुण',
    tag: 'Formula',
    front: 'स्टोक्स का नियम (Stokes’ Law) और श्यान द्रव में गिरते गोले का सीमांत वेग (Terminal Velocity $v_T$) क्या होता है?',
    back: '• श्यान बल: $F_v = 6\\pi\\eta r v$\n• सीमांत वेग: $v_T = \\frac{2}{9}\\frac{r^2(\\rho - \\sigma)g}{\\eta} \\propto r^2$\n\nजहाँ $\\rho$ गोले का घनत्व और $\\sigma$ द्रव का घनत्व है। यदि $n$ बूँदें मिलकर बड़ी बूँद बनाएँ ($R = n^{1/3}r$), तो नया सीमांत वेग $v_T\' = n^{2/3} v_T$ हो जाता है।'
  },

  // 9. phy-thermo: ऊष्मीय भौतिकी, KTG एवं ऊष्मागतिकी
  {
    id: 'hi-phy-thermo-01',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'ऊष्मीय भौतिकी, KTG एवं ऊष्मागतिकी',
    tag: 'Graph',
    front: '$P\\text{-}V$ आरेख पर समतापी (Isothermal) और रुद्धोष्म (Adiabatic) वक्रों की प्रवणता में क्या संबंध है?',
    back: '• समतापी प्रवणता: $\\left(\\frac{dP}{dV}\\right)_{\\text{iso}} = -\\frac{P}{V}$\n• रुद्धोष्म प्रवणता: $\\left(\\frac{dP}{dV}\\right)_{\\text{adia}} = -\\gamma\\frac{P}{V}$\n\nअतः रुद्धोष्म वक्र समतापी से $\\gamma$ गुना अधिक तीव्र (Steeper) होता है! प्रसार में $W_{\\text{isobaric}} > W_{\\text{isothermal}} > W_{\\text{adiabatic}}$।',
    diagram: 'phy-pv-processes'
  },
  {
    id: 'hi-phy-thermo-02',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'ऊष्मीय भौतिकी, KTG एवं ऊष्मागतिकी',
    tag: 'Shortcut',
    front: 'किसी भी बहुघातीय प्रक्रम (Polytropic Process) $PV^x = \\text{नियत}$ के लिए मोलर विशिष्ट ऊष्मा $C$ और किए गए कार्य $W$ का सार्वत्रिक सूत्र क्या है?',
    back: '• $C = C_V + \\frac{R}{1 - x} = \\frac{R}{\\gamma - 1} + \\frac{R}{1 - x}$\n• कार्य: $W = \\frac{P_1 V_1 - P_2 V_2}{x - 1} = \\frac{nR(T_1 - T_2)}{x - 1}$ ($x \\neq 1$)\n\nउदाहरण: रुद्धोष्म ($x = \\gamma$) के लिए $C = 0$; समदाबी ($x = 0$) के लिए $C = C_V + R = C_P$।'
  },
  {
    id: 'hi-phy-thermo-03',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'ऊष्मीय भौतिकी, KTG एवं ऊष्मागतिकी',
    tag: 'Formula',
    front: 'गैस अणुओं की $v_{\\text{rms}}$, $v_{\\text{avg}}$ और $v_{\\text{mp}}$ चालों के सूत्र एवं अनुपात क्या हैं? स्वतंत्रता की कोटि $f$ से $\\gamma$ कैसे मिलता है?',
    back: '• $v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$, $\\quad v_{\\text{avg}} = \\sqrt{\\frac{8RT}{\\pi M}}$, $\\quad v_{\\text{mp}} = \\sqrt{\\frac{2RT}{M}}$\n• क्रम: $v_{\\text{rms}} > v_{\\text{avg}} > v_{\\text{mp}}$ ($1.73 : 1.60 : 1.41$)\n• $\\gamma = 1 + \\frac{2}{f}$ (एकपरमाणुक $f=3 \\Rightarrow \\gamma=\\frac{5}{3}$; द्विपरमाणुक $f=5 \\Rightarrow \\gamma=\\frac{7}{5}$)।\n• गैस मिश्रण के लिए: $\\frac{n_1+n_2}{\\gamma_{\\text{mix}}-1} = \\frac{n_1}{\\gamma_1-1} + \\frac{n_2}{\\gamma_2-1}$।'
  },
  {
    id: 'hi-phy-thermo-04',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'ऊष्मीय भौतिकी, KTG एवं ऊष्मागतिकी',
    tag: 'Formula',
    front: 'कार्नो ऊष्मा इंजन की दक्षता $\\eta$ तथा प्रशीतक (Refrigerator) के निष्पादन गुणांक $\\beta$ के सूत्र क्या हैं?',
    back: '• ऊष्मा इंजन दक्षता: $\\eta = \\frac{W}{Q_1} = 1 - \\frac{Q_2}{Q_1} = 1 - \\frac{T_2}{T_1}$ (ताप हमेशा **केल्विन** में!)\n• प्रशीतक COP: $\\beta = \\frac{Q_2}{W} = \\frac{T_2}{T_1 - T_2} = \\frac{1 - \\eta}{\\eta}$\n(ध्यान दें: ऊष्मा पंप का $\\text{COP} = \\beta + 1 = \\frac{1}{\\eta}$)।'
  },
  {
    id: 'hi-phy-thermo-05',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'ऊष्मीय भौतिकी, KTG एवं ऊष्मागतिकी',
    tag: 'Formula',
    front: 'ऊष्मा चालन (Conduction), स्टीफन-बोल्ट्ज़मान नियम और न्यूटन के शीतलन नियम (औसत रूप) के सूत्र क्या हैं?',
    back: '• चालन ऊष्मा धारा: $H = \\frac{dQ}{dt} = \\frac{kA\\Delta T}{L}$, ऊष्मीय प्रतिरोध $R_{\\text{th}} = \\frac{L}{kA}$।\n• स्टीफन नियम: $P = e\\sigma A(T^4 - T_0^4)$ और वीन विस्थापन नियम $\\lambda_m T = b \\approx 2.898\\times 10^{-3}\\text{ m}\\cdot\\text{K}$।\n• न्यूटन शीतलन (JEE के लिए सर्वोत्तम रूप): $\\frac{T_1 - T_2}{t} = K\\left(\\frac{T_1 + T_2}{2} - T_0\\right)$।'
  },

  // 10. phy-shm: दोलन (सरल आवर्त गति - SHM)
  {
    id: 'hi-phy-shm-01',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'दोलन (सरल आवर्त गति - SHM)',
    tag: 'Graph',
    front: 'SHM में गतिज ऊर्जा $K(x)$ और स्थितिज ऊर्जा $U(x)$ के सूत्र क्या हैं? किस विस्थापन $x$ पर $K = U$ होता है?',
    back: '• $U(x) = \\frac{1}{2}m\\omega^2 x^2$, $\\quad K(x) = \\frac{1}{2}m\\omega^2(A^2 - x^2)$\n• कुल ऊर्जा $E = \\frac{1}{2}m\\omega^2 A^2$ (नियत)।\n• $K = U = \\frac{E}{2}$ तब होता है जब $x = \\pm\\frac{A}{\\sqrt{2}}$!\n• **JEE Trap**: $K$ और $U$ के दोलन की आवृत्ति SHM की आवृत्ति $f$ की **दोगुनी ($2f$)** होती है।',
    diagram: 'phy-shm-energy'
  },
  {
    id: 'hi-phy-shm-02',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'दोलन (सरल आवर्त गति - SHM)',
    tag: 'Shortcut',
    front: 'SHM में $x = 0$ से $x = A/2$ और $x = A/2$ से $x = A$ तक जाने में कितना समय लगता है? (फेजर शॉर्टकट)',
    back: 'फेजर वृत्त पर $x = A\\sin(\\omega t)$ से:\n• $0 \\to A/2$: कला कोण $= 30^\\circ = \\frac{\\pi}{6} \\Rightarrow t = \\frac{T}{12}$\n• $A/2 \\to A$: कला कोण $= 60^\\circ = \\frac{\\pi}{3} \\Rightarrow t = \\frac{T}{6}$\n• $0 \\to A/\\sqrt{2}$: $t = \\frac{T}{8}$।\n(मध्य स्थिति के पास चाल तेज होती है, इसलिए पहला आधा आयाम दोगुनी जल्दी तय होता है!)'
  },
  {
    id: 'hi-phy-shm-03',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'दोलन (सरल आवर्त गति - SHM)',
    tag: 'Formula',
    front: 'सरल लोलक (Simple Pendulum) का आवर्तकाल (i) त्वरित वाहन में और (ii) बहुत लंबी डोरी ($L \\sim R_e$) के लिए क्या होता है?',
    back: '• सामान्य: $T = 2\\pi\\sqrt{\\frac{L}{g_{\\text{eff}}}}$, जहाँ $\\vec{g}_{\\text{eff}} = \\vec{g} - \\vec{a}$ (क्षैतिज त्वरण $a$ वाली कार में $g_{\\text{eff}} = \\sqrt{g^2 + a^2}$)।\n• बहुत लंबी डोरी ($L \\sim R_e$): $T = 2\\pi\\sqrt{\\frac{1}{g\\left(\\frac{1}{L} + \\frac{1}{R_e}\\right)}}$।\n• अनंत लंबाई ($L \\to \\infty$): $T = 2\\pi\\sqrt{\\frac{R_e}{g}} \\approx 84.6\\text{ मिनट}$!'
  },
  {
    id: 'hi-phy-shm-04',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'दोलन (सरल आवर्त गति - SHM)',
    tag: 'Formula',
    front: 'भौतिक लोलक (Physical Pendulum) और दो द्रव्यमानों $m_1, m_2$ से जुड़ी स्प्रिंग का आवर्तकाल क्या होता है?',
    back: '• **भौतिक लोलक**: $T = 2\\pi\\sqrt{\\frac{I}{mgd}}$ (जहाँ $I$ निलंबन बिंदु के परितः जड़त्व आघूर्ण और $d$ केंद्र की दूरी है)।\n• **द्वि-पिंड स्प्रिंग निकाय**: $T = 2\\pi\\sqrt{\\frac{\\mu}{k}}$, जहाँ समानीत द्रव्यमान $\\mu = \\frac{m_1 m_2}{m_1 + m_2}$।\n• श्रेणी स्प्रिंग: $\\frac{1}{k_{\\text{eq}}} = \\frac{1}{k_1} + \\frac{1}{k_2}$; समांतर स्प्रिंग: $k_{\\text{eq}} = k_1 + k_2$।'
  },
  {
    id: 'hi-phy-shm-05',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'दोलन (सरल आवर्त गति - SHM)',
    tag: 'Formula',
    front: 'यदि किसी कण के वेग और विस्थापन के दो मान $(v_1, x_1)$ और $(v_2, x_2)$ दिए हों, तो SHM का कोणीय वेग $\\omega$ और आयाम $A$ कैसे निकालें?',
    back: '$v^2 = \\omega^2(A^2 - x^2)$ से सीधे:\n$$\\omega = \\sqrt{\\frac{v_1^2 - v_2^2}{x_2^2 - x_1^2}}, \\qquad A = \\sqrt{\\frac{v_1^2 x_2^2 - v_2^2 x_1^2}{v_1^2 - v_2^2}}$$\nसाथ ही $v_{\\max} = \\omega A$ और $a_{\\max} = \\omega^2 A \\Rightarrow A = \\frac{v_{\\max}^2}{a_{\\max}}$, $\\omega = \\frac{a_{\\max}}{v_{\\max}}$।'
  },

  // 11. phy-waves: तरंगें एवं ध्वनि
  {
    id: 'hi-phy-waves-01',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'तरंगें एवं ध्वनि',
    tag: 'Diagram',
    front: 'अप्रगामी तरंग (Standing Wave) $y = 2A\\sin(kx)\\cos(\\omega t)$ में निस्पंद (Nodes) और प्रस्पंद (Antinodes) के बीच दूरी कितनी होती है?',
    back: '• दो क्रमागत निस्पंदों (N–N) या प्रस्पंदों (A–A) के बीच की दूरी $= \\frac{\\lambda}{2}$।\n• निकटतम निस्पंद और प्रस्पंद (N–A) के बीच की दूरी $= \\frac{\\lambda}{4}$।\n• एक ही लूप के सभी कण **समान कला** में, और बगल के लूप के कण **विपरीत कला ($\\pi$)** में कंपन करते हैं।',
    diagram: 'phy-standing-wave'
  },
  {
    id: 'hi-phy-waves-02',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'तरंगें एवं ध्वनि',
    tag: 'Formula',
    front: 'तनी डोरी में तरंग वेग और गैस में ध्वनि के वेग (लाप्लास संशोधन) के सूत्र क्या हैं?',
    back: '• तनी डोरी में अनुप्रस्थ तरंग: $v = \\sqrt{\\frac{T}{\\mu}}$ (जहाँ $\\mu = \\text{द्रव्यमान / लंबाई} = \\rho A$)।\n• गैस में ध्वनि (रुद्धोष्म): $v = \\sqrt{\\frac{\\gamma P}{\\rho}} = \\sqrt{\\frac{\\gamma RT}{M}}$।\n• **JEE Trap**: नियत ताप पर दाब बदलने से गैस में ध्वनि की चाल **नहीं बदलती**, पर आर्द्रता बढ़ने से चाल **बढ़ती** है (घनत्व घटता है)!'
  },
  {
    id: 'hi-phy-waves-03',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'तरंगें एवं ध्वनि',
    tag: 'Formula',
    front: 'खुले ऑर्गन पाइप (Open) और बंद ऑर्गन पाइप (Closed) की मूल आवृत्ति और संनादी (Harmonics) में क्या अंतर है?',
    back: '• **खुला पाइप (दोनों सिरे खुले)**: $f_n = \\frac{nv}{2L}$ ($n = 1, 2, 3, \\dots$ — **सभी** सम व विषम संनादी)।\n• **बंद पाइप (एक सिरा बंद)**: $f_n = \\frac{(2n-1)v}{4L}$ (**केवल विषम** संनादी $1:3:5:\\dots$)।\n• **अंत्य संशोधन (End Correction)**: $e \\approx 0.6r$ (बंद पाइप में $L_{\\text{eff}} = L + e$, खुले में $L + 2e$)।'
  },
  {
    id: 'hi-phy-waves-04',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'तरंगें एवं ध्वनि',
    tag: 'Concept',
    front: 'विस्पंद (Beats) में मोम लगाने (Waxing) और रेती से घिसने (Filing) पर स्वरित्र द्विभुज की आवृत्ति पर क्या प्रभाव पड़ता है?',
    back: '• विस्पंद आवृत्ति $f_{\\text{beat}} = |f_1 - f_2|$ (अधिकतम श्रव्य $\\approx 10\\text{ Hz}$)।\n• **मोम लगाने (Waxing / Loading)** पर द्रव्यमान बढ़ता है $\\Rightarrow$ आवृत्ति **घटती ($\\downarrow$)** है।\n• **घिसने (Filing)** पर द्रव्यमान घटता है $\\Rightarrow$ आवृत्ति **बढ़ती ($\\uparrow$)** है।'
  },
  {
    id: 'hi-phy-waves-05',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'तरंगें एवं ध्वनि',
    tag: 'Formula',
    front: 'ध्वनि की प्रबलता (Loudness in dB) का सूत्र क्या है? यदि तीव्रता $100$ गुना हो जाए, तो डेसीबल स्तर कितना बढ़ेगा?',
    back: '$\\beta = 10\\log_{10}\\left(\\frac{I}{I_0}\\right)\\text{ dB}$, जहाँ $I_0 = 10^{-12}\\text{ W/m}^2$।\n\n$\\Delta\\beta = 10\\log_{10}\\left(\\frac{I_2}{I_1}\\right)$।\n• तीव्रता $10$ गुना $\\Rightarrow +10\\text{ dB}$\n• तीव्रता $100$ गुना $\\Rightarrow +20\\text{ dB}$\n• तीव्रता $2$ गुना $\\Rightarrow +3\\text{ dB}$।'
  },

  // 12. phy-electrostatics: स्थिरवैद्युतिकी (Electrostatics)
  {
    id: 'hi-phy-electro-01',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'स्थिरवैद्युतिकी (Electrostatics)',
    tag: 'Graph',
    front: 'एकसमान आवेशित अचालक ठोस गोले (त्रिज्या $R$, आवेश $Q$) के अंदर व बाहर विद्युत क्षेत्र $E(r)$ और विभव $V(r)$ के सूत्र क्या हैं?',
    back: '• अंदर ($r < R$): $E = \\frac{kQr}{R^3} = \\frac{\\rho r}{3\\varepsilon_0}$, $\\quad V = \\frac{kQ}{2R^3}(3R^2 - r^2)$।\n• केंद्र पर: $E(0) = 0$, $V(0) = \\frac{3}{2}\\frac{kQ}{R} = 1.5\\,V_{\\text{surface}}$।\n• बाहर ($r \\ge R$): $E = \\frac{kQ}{r^2}$, $V = \\frac{kQ}{r}$।\n• चालक गोले के अंदर $E = 0$ और $V = \\frac{kQ}{R}$ (नियत)।',
    diagram: 'phy-sphere-ev'
  },
  {
    id: 'hi-phy-electro-02',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'स्थिरवैद्युतिकी (Electrostatics)',
    tag: 'Formula',
    front: 'विद्युत द्विध्रुव (Dipole, $\\vec{p}$) के कारण सामान्य बिंदु $(r, \\theta)$ पर विभव $V$, क्षेत्र $E$ तथा समरूप क्षेत्र में बल आघूर्ण $\\vec{\\tau}$ व ऊर्जा $U$ क्या हैं?',
    back: '• विभव: $V = \\frac{kp\\cos\\theta}{r^2}$ (निरक्षीय पर $0$)\n• क्षेत्र: $E = \\frac{kp}{r^3}\\sqrt{1 + 3\\cos^2\\theta}$ (अक्षीय: $\\frac{2kp}{r^3}$, निरक्षीय: $\\frac{kp}{r^3}$)\n• समरूप $\\vec{E}$ में: $\\vec{F}_{\\text{net}} = 0$, $\\vec{\\tau} = \\vec{p} \\times \\vec{E}$, $U = -\\vec{p}\\cdot\\vec{E}$।\n• $\\theta_1 \\to \\theta_2$ घुमाने में कार्य: $W = pE(\\cos\\theta_1 - \\cos\\theta_2)$।'
  },
  {
    id: 'hi-phy-electro-03',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'स्थिरवैद्युतिकी (Electrostatics)',
    tag: 'Shortcut',
    front: 'घन (Cube) के (i) केंद्र पर, (ii) फलक के केंद्र पर, (iii) किनारे के मध्य पर और (iv) कोने पर आवेश $q$ रखने से घन से गुजरने वाला कुल फ्लक्स कितना होता है?',
    back: 'गॉस प्रमेय ($\\Phi = \\frac{q_{\\text{in}}}{\\varepsilon_0}$) और सममिति से:\n1. केंद्र पर: कुल $\\frac{q}{\\varepsilon_0}$ (प्रति फलक $\\frac{q}{6\\varepsilon_0}$)\n2. फलक के केंद्र पर: कुल $\\frac{q}{2\\varepsilon_0}$\n3. किनारे के मध्य पर: कुल $\\frac{q}{4\\varepsilon_0}$\n4. कोने पर: कुल $\\frac{q}{8\\varepsilon_0}$ (कोने से दूर वाले 3 फलकों में से प्रत्येक से $\\frac{q}{24\\varepsilon_0}$, सटे हुए 3 फलकों से $0$)!'
  },
  {
    id: 'hi-phy-electro-04',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'स्थिरवैद्युतिकी (Electrostatics)',
    tag: 'Formula',
    front: 'आवेशित वलय (त्रिज्या $R$) के अक्ष पर विद्युत क्षेत्र का सूत्र क्या है और यह किस दूरी $x$ पर अधिकतम होता है?',
    back: '$E(x) = \\frac{kQx}{(R^2 + x^2)^{3/2}}$\n\n• यह $x = \\pm\\frac{R}{\\sqrt{2}}$ पर अधिकतम होता है: $E_{\\max} = \\frac{2kQ}{3\\sqrt{3}R^2}$।\n• केंद्र पर $E = 0$, पर विभव अधिकतम $V(0) = \\frac{kQ}{R}$ होता है।'
  },
  {
    id: 'hi-phy-electro-05',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'स्थिरवैद्युतिकी (Electrostatics)',
    tag: 'Formula',
    front: 'अनंत रैखिक आवेश ($\\lambda$), अनंत अचालक शीट ($\\sigma$) तथा चालक सतह के ठीक बाहर विद्युत क्षेत्र के सूत्र क्या हैं?',
    back: '• अनंत तार: $E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r} = \\frac{2k\\lambda}{r}$\n• अनंत अचालक पतली शीट: $E = \\frac{\\sigma}{2\\varepsilon_0}$\n• चालक की सतह के ठीक बाहर: $E = \\frac{\\sigma}{\\varepsilon_0}$ (स्थिरवैद्युत दाब $= \\frac{\\sigma^2}{2\\varepsilon_0} = \\frac{1}{2}\\varepsilon_0 E^2$)।'
  },

  // 13. phy-capacitors: संधारित्र (Capacitors)
  {
    id: 'hi-phy-cap-01',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'संधारित्र (Capacitors)',
    tag: 'JEE Trap',
    front: 'समांतर प्लेट संधारित्र में परावैद्युत ($K$) डालने पर (i) बैटरी जुड़ी रहने पर और (ii) बैटरी हटा लेने पर $C, Q, V, E, U$ कैसे बदलते हैं?',
    back: '• **बैटरी जुड़ी रहे ($V$ नियत)**: $C \\to KC$, $Q \\to KQ$, $E$ नियत, $U \\to KU$ (बैटरी अतिरिक्त ऊर्जा देती है)।\n• **बैटरी हटा ली जाए ($Q$ नियत)**: $C \\to KC$, $V \\to V/K$, $E \\to E/K$, $U \\to U/K$ (निकाय की ऊर्जा घटती है क्योंकि परावैद्युत अंदर खिंचता है)।'
  },
  {
    id: 'hi-phy-cap-02',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'संधारित्र (Capacitors)',
    tag: 'Graph',
    front: 'RC आवेशन (Charging) परिपथ में समय नियतांक $\\tau = RC$ पर आवेश $q(t)$ और धारा $I(t)$ के मान क्या होते हैं?',
    back: '$q(t) = q_0(1 - e^{-t/RC})$, $\\quad I(t) = I_0 e^{-t/RC}$ (जहाँ $q_0 = CV$, $I_0 = V/R$)\n\n• $t = \\tau = RC$ पर: आवेश अपने अधिकतम मान का **$63.2\\%$** हो जाता है और धारा घटकर **$36.8\\%$** रह जाती है।\n• **ट्रिक**: $t = 0$ पर अनावेशित संधारित्र **शॉर्ट सर्किट** (तार) की तरह और $t \\to \\infty$ पर **ओपन सर्किट** (टूटा तार) की तरह व्यवहार करता है!',
    diagram: 'phy-rc-charging'
  },
  {
    id: 'hi-phy-cap-03',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'संधारित्र (Capacitors)',
    tag: 'Formula',
    front: 'आंशिक रूप से भरे परावैद्युत (मोटाई $t$, परावैद्युतांक $K$) वाले समांतर प्लेट संधारित्र की धारिता $C$ का सूत्र क्या है?',
    back: '$C = \\frac{\\varepsilon_0 A}{d - t + \\frac{t}{K}}$\n\n• यदि चालक (धातु) की पट्टी ($K = \\infty$) डालें: $C = \\frac{\\varepsilon_0 A}{d - t}$।\n• यदि अनेक पट्टियाँ मोटाई के साथ श्रेणी में हों: $C = \\frac{\\varepsilon_0 A}{\\sum (t_i/K_i)}$।'
  },
  {
    id: 'hi-phy-cap-04',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'संधारित्र (Capacitors)',
    tag: 'Formula',
    front: 'दो आवेशित संधारित्रों $(C_1, V_1)$ और $(C_2, V_2)$ को समांतर क्रम में जोड़ने पर उभयनिष्ठ विभव $V_{\\text{common}}$ और ऊष्मा हानि $\\Delta H$ का सूत्र क्या है?',
    back: '• उभयनिष्ठ विभव: $V_c = \\frac{C_1 V_1 \\pm C_2 V_2}{C_1 + C_2}$ (समान ध्रुवता पर $+$, विपरीत पर $-$)\n• ऊष्मा हानि: $\\Delta H = \\frac{1}{2}\\left(\\frac{C_1 C_2}{C_1 + C_2}\\right)(V_1 \\mp V_2)^2$\n\n(समान ध्रुवता पर $(V_1 - V_2)^2$, विपरीत ध्रुवता पर $(V_1 + V_2)^2$)।'
  },
  {
    id: 'hi-phy-cap-05',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'संधारित्र (Capacitors)',
    tag: 'Formula',
    front: 'संधारित्र की प्लेटों के बीच आकर्षण बल $F$ तथा गोलीय व बेलनाकार संधारित्र की धारिता के सूत्र क्या हैं?',
    back: '• प्लेटों के बीच बल: $F = \\frac{Q^2}{2A\\varepsilon_0} = \\frac{1}{2}\\varepsilon_0 E^2 A$ (**ध्यान दें**: केवल एक प्लेट के क्षेत्र $\\frac{E}{2}$ से गुणा करते हैं, $QE$ नहीं!)\n• गोलीय संधारित्र ($a, b$): $C = \\frac{4\\pi\\varepsilon_0 ab}{b - a}$\n• बेलनाकार संधारित्र (लंबाई $L$): $C = \\frac{2\\pi\\varepsilon_0 L}{\\ln(b/a)}$।'
  },

  // 14. phy-current: विद्युत धारा (Current Electricity)
  {
    id: 'hi-phy-current-01',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'विद्युत धारा (Current Electricity)',
    tag: 'Diagram',
    front: 'संतुलित व्हीटस्टोन सेतु (Wheatstone Bridge) और मीटर सेतु (Meter Bridge) का सिद्धांत क्या है?',
    back: 'जब $\\frac{P}{Q} = \\frac{R}{S}$ हो, तो गैल्वेनोमीटर भुजा में धारा $I_G = 0$ होती है और बीच के प्रतिरोध को हटाया जा सकता है।\n• मीटर सेतु में यदि संतुलन लंबाई $l\\text{ cm}$ हो, तो $\\frac{R}{S} = \\frac{l}{100 - l}$।\n• अंत्य त्रुटि कम करने के लिए $l \\approx 50\\text{ cm}$ पर मापन सर्वोत्तम होता है।',
    diagram: 'phy-wheatstone'
  },
  {
    id: 'hi-phy-current-02',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'विद्युत धारा (Current Electricity)',
    tag: 'Formula',
    front: 'गैल्वेनोमीटर ($G, I_g$) को (i) अमीटर (परास $I$) और (ii) वोल्टमीटर (परास $V$) में कैसे बदलते हैं?',
    back: '• **अमीटर**: समांतर क्रम में छोटा शंट प्रतिरोध $S = \\frac{I_g G}{I - I_g}$ जोड़ें (आदर्श अमीटर का प्रतिरोध $= 0$)।\n• **वोल्टमीटर**: श्रेणी क्रम में उच्च प्रतिरोध $R = \\frac{V}{I_g} - G$ जोड़ें (आदर्श वोल्टमीटर का प्रतिरोध $= \\infty$)।'
  },
  {
    id: 'hi-phy-current-03',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'विद्युत धारा (Current Electricity)',
    tag: 'Shortcut',
    front: 'किसी तार को खींचकर उसकी लंबाई $n$ गुनी कर दी जाए (आयतन नियत), तो नया प्रतिरोध कितना होगा? छोटे प्रतिशत बदलाव ($<5\\%$) के लिए शॉर्टकट क्या है?',
    back: 'चूँकि आयतन $AL = \\text{नियत}$:\n• $R = \\rho\\frac{L}{A} = \\rho\\frac{L^2}{V} \\propto L^2 \\propto \\frac{1}{A^2} \\propto \\frac{1}{r^4}$।\n• लंबाई $n$ गुनी $\\Rightarrow R\' = n^2 R$।\n• छोटे बदलाव ($\\le 5\\%$) के लिए: $\\frac{\\Delta R}{R} \\approx 2\\frac{\\Delta L}{L} = -4\\frac{\\Delta r}{r}$ (जैसे $1\\%$ लंबाई बढ़ने पर $R$ में $2\\%$ वृद्धि)।'
  },
  {
    id: 'hi-phy-current-04',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'विद्युत धारा (Current Electricity)',
    tag: 'Formula',
    front: 'समांतर क्रम में जुड़े असमान सेलों $(E_1, r_1)$ व $(E_2, r_2)$ का तुल्य विद्युत वाहक बल $E_{\\text{eq}}$ और आंतरिक प्रतिरोध $r_{\\text{eq}}$ क्या होता है?',
    back: '$$E_{\\text{eq}} = \\frac{\\frac{E_1}{r_1} + \\frac{E_2}{r_2}}{\\frac{1}{r_1} + \\frac{1}{r_2}} = \\frac{E_1 r_2 + E_2 r_1}{r_1 + r_2}, \\qquad \\frac{1}{r_{\\text{eq}}} = \\frac{1}{r_1} + \\frac{1}{r_2}$$\n• **अधिकतम शक्ति स्थानांतरण प्रमेय**: बाह्य प्रतिरोध $R$ में शक्ति तब अधिकतम होती है जब $R = r_{\\text{eq}}$, और $P_{\\max} = \\frac{E_{\\text{eq}}^2}{4r_{\\text{eq}}}$।'
  },
  {
    id: 'hi-phy-current-05',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'विद्युत धारा (Current Electricity)',
    tag: 'JEE Trap',
    front: 'अपवाह वेग ($v_d$), धारा घनत्व ($J$) तथा दो बल्बों ($60\\text{ W}$ व $100\\text{ W}, 220\\text{ V}$) को श्रेणी और समांतर में जोड़ने पर कौन अधिक चमकेगा?',
    back: '• $I = n e A v_d$, $\\quad J = \\sigma E$, $\\quad v_d = \\frac{eE\\tau}{m}$, $\\quad \\rho = \\frac{m}{ne^2\\tau}$।\n• बल्ब का प्रतिरोध $R = \\frac{V^2}{P_{\\text{rated}}}$ (कम वाट = अधिक प्रतिरोध!)।\n• **श्रेणी क्रम** ($I$ समान, $P = I^2R$): **$60\\text{ W}$** बल्ब अधिक चमकेगा!\n• **समांतर क्रम** ($V$ समान, $P = V^2/R$): **$100\\text{ W}$** बल्ब अधिक चमकेगा।'
  },

  // 15. phy-magnetism: गतिमान आवेश एवं चुंबकत्व
  {
    id: 'hi-phy-mag-01',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'गतिमान आवेश एवं चुंबकत्व',
    tag: 'Formula',
    front: 'बायो-सावर्ट नियम से (i) परिमित तार, (ii) वृत्ताकार चाप (कोण $\\theta$), और (iii) वृत्ताकार लूप के अक्ष पर चुंबकीय क्षेत्र $B$ के सूत्र क्या हैं?',
    back: '1. परिमित तार (दूरी $d$, कोण $\\theta_1, \\theta_2$): $B = \\frac{\\mu_0 I}{4\\pi d}(\\sin\\theta_1 + \\sin\\theta_2)$ (अनंत तार: $\\frac{\\mu_0 I}{2\\pi d}$)।\n2. वृत्ताकार चाप (त्रिज्या $R$, कोण $\\theta$ रेडियन में): $B = \\frac{\\mu_0 I \\theta}{4\\pi R}$ (पूरा वृत्त: $\\frac{\\mu_0 I}{2R}$)।\n3. लूप के अक्ष पर दूरी $x$ पर: $B = \\frac{\\mu_0 I R^2}{2(R^2 + x^2)^{3/2}}$।'
  },
  {
    id: 'hi-phy-mag-02',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'गतिमान आवेश एवं चुंबकत्व',
    tag: 'Formula',
    front: 'समरूप चुंबकीय क्षेत्र $B$ में लंबवत प्रवेश करने वाले आवेश $q$ (द्रव्यमान $m$, चाल $v$) के वृत्ताकार पथ की त्रिज्या $R$, आवर्तकाल $T$ और कुंडलिनी (Helix) की पिच क्या होती है?',
    back: '• त्रिज्या: $R = \\frac{mv}{qB} = \\frac{p}{qB} = \\frac{\\sqrt{2mK}}{qB} = \\frac{\\sqrt{2mqV}}{qB}$\n• आवर्तकाल: $T = \\frac{2\\pi m}{qB}$ (**वेग $v$ और त्रिज्या $R$ से पूर्णतः स्वतंत्र!**)\n• यदि कोण $\\theta$ पर प्रवेश करे (कुंडलिनी पथ): $R = \\frac{mv\\sin\\theta}{qB}$, पिच $p = (v\\cos\\theta)T = \\frac{2\\pi mv\\cos\\theta}{qB}$।'
  },
  {
    id: 'hi-phy-mag-03',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'गतिमान आवेश एवं चुंबकत्व',
    tag: 'Formula',
    front: 'दो समांतर धारावाही तारों के बीच प्रति एकांक लंबाई बल तथा धारावाही लूप पर बल आघूर्ण $\\vec{\\tau}$ का सूत्र क्या है?',
    back: '• समांतर तारों में प्रति एकांक लंबाई बल: $\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}$ (**समान दिशा** की धाराएँ **आकर्षित** करती हैं, विपरीत दिशा की प्रतिकर्षित!)।\n• चुंबकीय द्विध्रुव आघूर्ण: $\\vec{M} = N I \\vec{A}$।\n• बल आघूर्ण: $\\vec{\\tau} = \\vec{M} \\times \\vec{B}$; स्थितिज ऊर्जा: $U = -\\vec{M}\\cdot\\vec{B}$।'
  },
  {
    id: 'hi-phy-mag-04',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'गतिमान आवेश एवं चुंबकत्व',
    tag: 'Formula',
    front: 'लंबे परिनालिका (Solenoid), टोरॉइड तथा ठोस धारावाही बेलन (त्रिज्या $R$) के अंदर व बाहर चुंबकीय क्षेत्र $B$ के सूत्र क्या हैं?',
    back: '• लंबी परिनालिका के अंदर: $B = \\mu_0 n I$ (सिरे पर ठीक आधा: $\\frac{1}{2}\\mu_0 n I$)।\n• टोरॉइड के क्रोड में: $B = \\frac{\\mu_0 N I}{2\\pi r}$।\n• ठोस बेलन (धारा $I$): अंदर ($r < R$) $B = \\frac{\\mu_0 I r}{2\\pi R^2} \\propto r$; बाहर ($r > R$) $B = \\frac{\\mu_0 I}{2\\pi r} \\propto \\frac{1}{r}$।'
  },
  {
    id: 'hi-phy-mag-05',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'गतिमान आवेश एवं चुंबकत्व',
    tag: 'NCERT Fact',
    front: 'प्रतिचुंबकीय (Diamagnetic), अनुचुंबकीय (Paramagnetic) और लौहचुंबकीय (Ferromagnetic) पदार्थों की चुंबकीय प्रवृत्ति ($\\chi$) और ताप पर निर्भरता क्या है?',
    back: '• **प्रतिचुंबकीय**: $-1 \\le \\chi < 0$, $\\mu_r < 1$, **ताप से स्वतंत्र** (उदा. $\\text{Bi, Cu, H}_2\\text{O}$)।\n• **अनुचुंबकीय**: $\\chi$ छोटा धनात्मक, क्यूरी नियम $\\chi = \\frac{C}{T}$ (उदा. $\\text{Al, O}_2, \\text{Na}$)।\n• **लौहचुंबकीय**: $\\chi \\gg 1$, क्यूरी ताप $T_c$ के ऊपर अनुचुंबकीय बन जाता है: $\\chi = \\frac{C}{T - T_c}$ (उदा. $\\text{Fe, Co, Ni}$)।'
  },

  // 16. phy-emi: विद्युत चुंबकीय प्रेरण (EMI)
  {
    id: 'hi-phy-emi-01',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'विद्युत चुंबकीय प्रेरण (EMI)',
    tag: 'Formula',
    front: 'फैराडे का नियम और किसी बंद कुंडली (प्रतिरोध $R$) में फ्लक्स परिवर्तन $\\Delta\\Phi$ से प्रवाहित प्रेरित आवेश $q$ का सूत्र क्या है?',
    back: '• प्रेरित विद्युत वाहक बल: $\\varepsilon = -N\\frac{d\\Phi}{dt}$ (ऋण चिह्न लेंज़ का नियम दर्शाता है जो **ऊर्जा संरक्षण** पर आधारित है)।\n• प्रेरित आवेश: $q = \\frac{N|\\Delta\\Phi|}{R}$\n\n**JEE Trap**: प्रेरित आवेश $q$ इस बात से **पूर्णतः स्वतंत्र** है कि फ्लक्स कितनी तेजी या धीरे बदला (समय $\\Delta t$ पर निर्भर नहीं करता)!'
  },
  {
    id: 'hi-phy-emi-02',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'विद्युत चुंबकीय प्रेरण (EMI)',
    tag: 'Formula',
    front: 'गतिक विद्युत वाहक बल (Motional EMF) (i) सीधी गतिमान छड़ और (ii) एक सिरे के परितः घूमती छड़/चकती के लिए क्या होता है?',
    back: '• स्थानांतरीय गति: $\\varepsilon = (\\vec{v} \\times \\vec{B})\\cdot\\vec{L}$ (यदि $\\vec{v}, \\vec{B}, \\vec{L}$ परस्पर लंबवत हों, तो $\\varepsilon = Bvl$)।\n• कोणीय वेग $\\omega$ से घूमती लंबाई $L$ की छड़ (या त्रिज्या $R$ की फैराडे चकती): $\\varepsilon = \\frac{1}{2}B\\omega L^2$।\n• ध्रुवता की दिशा: $\\vec{v} \\times \\vec{B}$ धनात्मक (उच्च विभव) सिरे की ओर संकेत करता है।'
  },
  {
    id: 'hi-phy-emi-03',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'विद्युत चुंबकीय प्रेरण (EMI)',
    tag: 'Formula',
    front: 'स्वप्रेरण गुणांक $L$ (परिनालिका के लिए), अन्योन्य प्रेरण $M$, तथा प्रेरक में संचित चुंबकीय ऊर्जा और ऊर्जा घनत्व के सूत्र क्या हैं?',
    back: '• परिनालिका का स्वप्रेरण: $L = \\mu_0 n^2 A l = \\frac{\\mu_0 N^2 A}{l}$\n• दो समाक्षीय परिनालिकाओं का अन्योन्य प्रेरण: $M = \\frac{\\mu_0 N_1 N_2 A_{\\text{inner}}}{l}$ और युग्मन गुणांक $M = k\\sqrt{L_1 L_2}$ ($0 \\le k \\le 1$)।\n• संचित ऊर्जा: $U = \\frac{1}{2}LI^2$; चुंबकीय ऊर्जा घनत्व: $u_B = \\frac{B^2}{2\\mu_0}$।'
  },
  {
    id: 'hi-phy-emi-04',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'विद्युत चुंबकीय प्रेरण (EMI)',
    tag: 'Formula',
    front: 'LR परिपथ में धारा की वृद्धि (Growth) और क्षय (Decay) के समीकरण तथा समय नियतांक $\\tau$ क्या हैं?',
    back: '• समय नियतांक: $\\tau = \\frac{L}{R}$\n• धारा वृद्धि: $I(t) = I_0(1 - e^{-t/\\tau})$, जहाँ $I_0 = \\frac{E}{R}$ ($t = \\tau$ पर $63.2\\%$)\n• धारा क्षय: $I(t) = I_0 e^{-t/\\tau}$\n• **ट्रिक**: $t = 0$ पर प्रेरक **ओपन सर्किट** (अनंत प्रतिरोध) और $t \\to \\infty$ पर **शॉर्ट सर्किट** (शून्य प्रतिरोध) बन जाता है!'
  },
  {
    id: 'hi-phy-emi-05',
    chapterId: 'phy-emi',
    subject: 'physics',
    chapter: 'विद्युत चुंबकीय प्रेरण (EMI)',
    tag: 'Concept',
    front: 'समय के साथ बदलते चुंबकीय क्षेत्र $B(t)$ से बेलनाकार क्षेत्र (त्रिज्या $R$) के अंदर और बाहर प्रेरित विद्युत क्षेत्र $E_{\\text{ind}}$ कितना होता है?',
    back: 'फैराडे के समाकल नियम $\\oint \\vec{E}\\cdot d\\vec{l} = -\\frac{d\\Phi}{dt}$ से:\n• अंदर ($r < R$): $E_{\\text{ind}} = \\frac{r}{2}\\left|\\frac{dB}{dt}\\right| \\propto r$\n• बाहर ($r > R$): $E_{\\text{ind}} = \\frac{R^2}{2r}\\left|\\frac{dB}{dt}\\right| \\propto \\frac{1}{r}$\n\n**मुख्य तथ्य**: प्रेरित विद्युत क्षेत्र **असंरक्षी (Non-conservative)** होता है और बंद वृत्ताकार लूप बनाता है!'
  },

  // 17. phy-ac: प्रत्यावर्ती धारा एवं विद्युत चुंबकीय तरंगें
  {
    id: 'hi-phy-ac-01',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'प्रत्यावर्ती धारा एवं विद्युत चुंबकीय तरंगें',
    tag: 'Graph',
    front: 'श्रेणी LCR परिपथ में प्रतिबाधा $Z$, अनुनाद आवृत्ति $\\omega_0$, बैंडविड्थ $\\Delta\\omega$ और गुणता कारक (Q-factor) के सूत्र क्या हैं?',
    back: '• प्रतिबाधा: $Z = \\sqrt{R^2 + (X_L - X_C)^2}$, कलांतर $\\tan\\phi = \\frac{X_L - X_C}{R}$।\n• अनुनाद ($X_L = X_C$): $\\omega_0 = \\frac{1}{\\sqrt{LC}}$, $Z_{\\min} = R$, $I_{\\max} = \\frac{V_0}{R}$, $\\cos\\phi = 1$।\n• बैंडविड्थ $\\Delta\\omega = \\frac{R}{L}$, गुणता कारक $Q = \\frac{\\omega_0 L}{R} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$।',
    diagram: 'phy-lcr-resonance'
  },
  {
    id: 'hi-phy-ac-02',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'प्रत्यावर्ती धारा एवं विद्युत चुंबकीय तरंगें',
    tag: 'Shortcut',
    front: 'मिश्रित धारा $I(t) = I_1 + I_2\\sin\\omega t + I_3\\cos(2\\omega t)$ का RMS मान कैसे निकालें?',
    back: 'लंबकोणीय आवृत्तियों (DC + अलग-अलग हार्मोनिक्स) के लिए:\n$$I_{\\text{rms}} = \\sqrt{I_{\\text{dc}}^2 + \\frac{I_2^2}{2} + \\frac{I_3^2}{2}}$$\n• शुद्ध ज्यावक्रीय AC के लिए: $I_{\\text{rms}} = \\frac{I_0}{\\sqrt{2}}$ और अर्ध-चक्र का औसत मान $I_{\\text{avg}} = \\frac{2I_0}{\\pi} \\approx 0.637\\,I_0$।'
  },
  {
    id: 'hi-phy-ac-03',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'प्रत्यावर्ती धारा एवं विद्युत चुंबकीय तरंगें',
    tag: 'Formula',
    front: 'AC परिपथ में औसत शक्ति $P_{\\text{avg}}$, शक्ति गुणांक (Power Factor) और वाटहीन धारा (Wattless Current) क्या हैं?',
    back: '• औसत शक्ति: $P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi$ (जहाँ शक्ति गुणांक $\\cos\\phi = \\frac{R}{Z}$)।\n• शुद्ध प्रेरक ($L$) या शुद्ध संधारित्र ($C$) में $\\phi = \\pm 90^\\circ \\Rightarrow P_{\\text{avg}} = 0$।\n• वाटहीन धारा का RMS मान $= I_{\\text{rms}}\\sin\\phi$।'
  },
  {
    id: 'hi-phy-ac-04',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'प्रत्यावर्ती धारा एवं विद्युत चुंबकीय तरंगें',
    tag: 'Formula',
    front: 'विद्युत चुंबकीय तरंगों (EM Waves) में $E_0, B_0, c$, संचरण दिशा, विकिरण दाब और औसत तीव्रता $I$ के संबंध क्या हैं?',
    back: '• $\\frac{E_0}{B_0} = c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}$ (माध्यम में $v = \\frac{c}{\\sqrt{\\mu_r\\varepsilon_r}}$)।\n• संचरण की दिशा $= \\hat{E} \\times \\hat{B}$ ($\\vec{E}$ और $\\vec{B}$ हमेशा **समान कला** में होते हैं!)।\n• औसत तीव्रता: $I = \\frac{1}{2}\\varepsilon_0 E_0^2 c = \\varepsilon_0 E_{\\text{rms}}^2 c$ (विद्युत व चुंबकीय ऊर्जा घनत्व बराबर होते हैं)।\n• विकिरण दाब: पूर्ण अवशोषक सतह पर $P = \\frac{I}{c}$, पूर्ण परावर्तक पर $P = \\frac{2I}{c}$।'
  },
  {
    id: 'hi-phy-ac-05',
    chapterId: 'phy-ac',
    subject: 'physics',
    chapter: 'प्रत्यावर्ती धारा एवं विद्युत चुंबकीय तरंगें',
    tag: 'NCERT Fact',
    front: 'विस्थापन धारा (Displacement Current) का सूत्र तथा EM स्पेक्ट्रम का बढ़ती तरंगदैर्घ्य ($\\lambda$) के क्रम में सही अनुक्रम क्या है?',
    back: '• मैक्सवेल की विस्थापन धारा: $I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt}$ (संधारित्र के अंदर $I_d = I_c$)।\n• **बढ़ती $\\lambda$ (घटती आवृत्ति $\\nu$) का क्रम**:\nगामा ($\\gamma$) $<$ एक्स-किरणें (X-rays) $<$ पराबैंगनी (UV) $<$ दृश्य (Visible: $400\\text{–}700\\text{ nm}$) $<$ अवरक्त (IR) $<$ सूक्ष्मतरंगें (Microwaves) $<$ रेडियो तरंगें।'
  },

  // 18. phy-ray-optics: किरण प्रकाशिकी एवं प्रकाशिक यंत्र
  {
    id: 'hi-phy-ray-01',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'किरण प्रकाशिकी एवं प्रकाशिक यंत्र',
    tag: 'Graph',
    front: 'प्रिज्म में न्यूनतम विचलन ($\\delta_{\\min}$) की शर्तें और प्रिज्म अपवर्तनांक सूत्र क्या हैं? पतले प्रिज्म के लिए विचलन कितना होता है?',
    back: '• न्यूनतम विचलन पर: $i = e$ तथा $r_1 = r_2 = \\frac{A}{2}$।\n• अपवर्तनांक: $\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_{\\min}}{2}\\right)}{\\sin(A/2)}$।\n• पतला प्रिज्म ($A < 10^\\circ$): $\\delta = (\\mu - 1)A$।\n• निर्गत किरण न होने की शर्त (No emergence): $A > 2i_c$, जहाँ $\\sin i_c = \\frac{1}{\\mu}$।',
    diagram: 'phy-prism-deviation'
  },
  {
    id: 'hi-phy-ray-02',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'किरण प्रकाशिकी एवं प्रकाशिक यंत्र',
    tag: 'Formula',
    front: 'लेंस मेकर सूत्र (Lens Maker’s Formula) और किसी लेंस को द्रव ($\\mu_l$) में डुबोने पर फोकस दूरी कैसे बदलती है?',
    back: '$$\\frac{1}{f} = \\left(\\frac{\\mu_g}{\\mu_m} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$$\n• यदि $\\mu_l < \\mu_g$: $f$ बढ़ती है (प्रकृति समान रहती है)।\n• यदि $\\mu_l = \\mu_g$: $f = \\infty$ (लेंस अदृश्य/समतल काँच जैसा)।\n• यदि $\\mu_l > \\mu_g$: फोकस दूरी का चिह्न बदल जाता है (उत्तल लेंस अवतल जैसा व्यवहार करता है!)।'
  },
  {
    id: 'hi-phy-ray-03',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'किरण प्रकाशिकी एवं प्रकाशिक यंत्र',
    tag: 'Shortcut',
    front: 'संपर्क में रखे दो लेंसों तथा एक समतल या गोलीय सतह पर रजतित (Silvered) लेंस की तुल्य फोकस दूरी का शॉर्टकट क्या है?',
    back: '• संपर्क में रखे लेंस: $\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2}$ ($d$ दूरी पर: $\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} - \\frac{d}{f_1 f_2}$)।\n• **रजतित लेंस (दर्पण जैसा व्यवहार)**:\n$$P_{\\text{eq}} = 2P_L + P_M \\implies \\frac{1}{F_{\\text{eq}}} = \\frac{1}{f_M} - \\frac{2}{f_L}$$\n(जहाँ चिह्न परिपाटी सहित $f_L$ और $f_M$ रखें, जैसे उत्तल लेंस $+f_L$, अवतल दर्पण $-R/2$)!'
  },
  {
    id: 'hi-phy-ray-04',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'किरण प्रकाशिकी एवं प्रकाशिक यंत्र',
    tag: 'Formula',
    front: 'गोलीय सतह पर अपवर्तन का सूत्र तथा सघन से विरल माध्यम देखने पर आभासी गहराई (Apparent Depth) का सूत्र क्या है?',
    back: '• गोलीय सतह पर अपवर्तन: $\\frac{\\mu_2}{v} - \\frac{\\mu_1}{u} = \\frac{\\mu_2 - \\mu_1}{R}$।\n• काँच की पट्टी (मोटाई $t$, अपवर्तनांक $\\mu$) से सामान्य विस्थापन (Normal Shift): $\\Delta x = t\\left(1 - \\frac{1}{\\mu}\\right)$ (आपतित किरण की दिशा में)।\n• पूर्ण आंतरिक परावर्तन (TIR): सघन से विरल माध्यम में $i > i_c = \\sin^{-1}(\\mu_r/\\mu_d)$।'
  },
  {
    id: 'hi-phy-ray-05',
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    chapter: 'किरण प्रकाशिकी एवं प्रकाशिक यंत्र',
    tag: 'Formula',
    front: 'संयुक्त सूक्ष्मदर्शी (Compound Microscope) और खगोलीय दूरदर्शी (Astronomical Telescope) की आवर्धन क्षमता और नली की लंबाई क्या है?',
    back: '• **संयुक्त सूक्ष्मदर्शी**: सामान्य समायोजन (अनंत पर प्रतिबिंब) $M = -\\frac{v_o}{u_o}\\cdot\\frac{D}{f_e} \\approx -\\frac{L}{f_o}\\frac{D}{f_e}$; $D$ पर $M = -\\frac{v_o}{u_o}\\left(1 + \\frac{D}{f_e}\\right)$।\n• **खगोलीय दूरदर्शी**: अनंत पर $M = -\\frac{f_o}{f_e}$, लंबाई $L = f_o + f_e$; $D$ पर $M = -\\frac{f_o}{f_e}\\left(1 + \\frac{f_e}{D}\\right)$।'
  },

  // 19. phy-wave-optics: तरंग प्रकाशिकी (YDSE, विवर्तन, ध्रुवण)
  {
    id: 'hi-phy-waveopt-01',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'तरंग प्रकाशिकी (YDSE, विवर्तन, ध्रुवण)',
    tag: 'Diagram',
    front: 'यंग के द्वि-स्लिट प्रयोग (YDSE) में फ्रिंज चौड़ाई $\\beta$, परिणामी तीव्रता $I(\\phi)$ तथा स्लिट के सामने पट्टी रखने पर फ्रिंज विस्थापन क्या होता है?',
    back: '• फ्रिंज चौड़ाई: $\\beta = \\frac{\\lambda D}{d}$ (द्रव $\\mu$ में डुबोने पर $\\beta\' = \\frac{\\beta}{\\mu}$)।\n• तीव्रता: $I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi$; यदि $I_1 = I_2 = I_0$, तो $I = 4I_0\\cos^2(\\phi/2)$।\n• एक स्लिट के सामने पट्टी ($t, \\mu$) रखने पर केंद्रीय उच्चिष्ठ पट्टी की ओर $\\Delta y = \\frac{(\\mu - 1)tD}{d} = \\frac{(\\mu - 1)t}{\\lambda}\\beta$ खिसक जाता है!',
    diagram: 'phy-ydse-diagram'
  },
  {
    id: 'hi-phy-waveopt-02',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'तरंग प्रकाशिकी (YDSE, विवर्तन, ध्रुवण)',
    tag: 'JEE Trap',
    front: 'YDSE में अधिकतम व न्यूनतम तीव्रता का अनुपात तथा अधिकतम संभावित उच्चिष्ठों (Maxima) की संख्या कैसे निकालते हैं?',
    back: '• $\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{I_1} + \\sqrt{I_2}}{\\sqrt{I_1} - \\sqrt{I_2}}\\right)^2 = \\left(\\frac{a_1 + a_2}{a_1 - a_2}\\right)^2$।\n• कुल उच्चिष्ठ: चूँकि $|d\\sin\\theta| \\le d$, अतः $|n\\lambda| \\le d \\Rightarrow n_{\\max} = \\lfloor d/\\lambda \\rfloor$।\nकुल उच्चिष्ठ $= 2n_{\\max} + 1$ (यदि $d/\\lambda$ पूर्णांक हो, तो $\\theta = \\pm 90^\\circ$ पर्दे पर नहीं बनते, तब $2n_{\\max} - 1$)!'
  },
  {
    id: 'hi-phy-waveopt-03',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'तरंग प्रकाशिकी (YDSE, विवर्तन, ध्रुवण)',
    tag: 'Concept',
    front: 'एकल स्लिट विवर्तन (Single-Slit Diffraction, चौड़ाई $a$) में निम्निष्ठ (Minima) की शर्त और केंद्रीय उच्चिष्ठ की चौड़ाई क्या है?',
    back: '• निम्निष्ठ की शर्त: $a\\sin\\theta = n\\lambda$ ($n = \\pm 1, \\pm 2, \\dots$) — **ध्यान दें**: यह YDSE के उच्चिष्ठ की शर्त जैसी दिखती है!\n• द्वितीयक उच्चिष्ठ: $a\\sin\\theta \\approx (2n+1)\\frac{\\lambda}{2}$।\n• केंद्रीय उच्चिष्ठ की कोणीय चौड़ाई $= \\frac{2\\lambda}{a}$ और रेखीय चौड़ाई $= \\frac{2\\lambda D}{a}$ (अन्य उच्चिष्ठों से **दोगुनी**!)।'
  },
  {
    id: 'hi-phy-waveopt-04',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'तरंग प्रकाशिकी (YDSE, विवर्तन, ध्रुवण)',
    tag: 'Formula',
    front: 'ध्रुवण (Polarization) में मैलस का नियम (Malus’s Law) और ब्रूस्टर का नियम (Brewster’s Law) क्या हैं?',
    back: '• **अध्रुवित प्रकाश** पहले ध्रुवक से गुजरने पर तीव्रता ठीक आधी हो जाती है: $I_1 = \\frac{I_0}{2}$।\n• **मैलस का नियम**: दूसरे ध्रुवक (कोण $\\theta$) के बाद $I_2 = I_1\\cos^2\\theta$।\n• **ब्रूस्टर का नियम**: ध्रुवण कोण $i_p$ पर $\\tan i_p = \\mu$, और परावर्तित व अपवर्तित किरणें परस्पर लंबवत ($i_p + r = 90^\\circ$) होती हैं!'
  },
  {
    id: 'hi-phy-waveopt-05',
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    chapter: 'तरंग प्रकाशिकी (YDSE, विवर्तन, ध्रुवण)',
    tag: 'Formula',
    front: 'रैले की विभेदन सीमा (Rayleigh’s Criterion) के अनुसार सूक्ष्मदर्शी और दूरदर्शी की विभेदन क्षमता (Resolving Power) क्या होती है?',
    back: '• दूरदर्शी की विभेदन सीमा: $\\Delta\\theta = \\frac{1.22\\lambda}{D}$, विभेदन क्षमता $\\text{RP} = \\frac{D}{1.22\\lambda}$।\n• सूक्ष्मदर्शी की विभेदन सीमा: $d_{\\min} = \\frac{\\lambda}{2\\mu\\sin\\theta}$, विभेदन क्षमता $\\text{RP} = \\frac{2\\mu\\sin\\theta}{\\lambda}$।\n• कलांतर और पथांतर संबंध: $\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta x$।'
  },

  // 20. phy-modern: आधुनिक भौतिकी (द्वैत प्रकृति, परमाणु, नाभिक)
  {
    id: 'hi-phy-modern-01',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'आधुनिक भौतिकी (द्वैत प्रकृति, परमाणु, नाभिक)',
    tag: 'Graph',
    front: 'आइंस्टीन का प्रकाश-विद्युत समीकरण (Photoelectric Equation) क्या है? $K_{\\max}$ बनाम $\\nu$ ग्राफ की प्रवणता क्या दर्शाती है?',
    back: '$K_{\\max} = eV_0 = h\\nu - \\phi_0 = \\frac{hc}{\\lambda} - \\phi_0$ (जहाँ $hc \\approx 12400\\text{ eV}\\cdot\\text{\\AA} = 1240\\text{ eV}\\cdot\\text{nm}$)\n\n• $K_{\\max}$ बनाम $\\nu$ ग्राफ की प्रवणता $= h$ (**सभी धातुओं के लिए समान!**), $V_0$ बनाम $\\nu$ की प्रवणता $= h/e$।\n• तीव्रता बढ़ाने से **संतृप्त धारा** बढ़ती है, निरोधी विभव $V_0$ पर कोई प्रभाव नहीं पड़ता!',
    diagram: 'phy-photoelectric-graph'
  },
  {
    id: 'hi-phy-modern-02',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'आधुनिक भौतिकी (द्वैत प्रकृति, परमाणु, नाभिक)',
    tag: 'Formula',
    front: 'डी-ब्रॉग्ली तरंगदैर्घ्य ($\\lambda$) के सभी मानक सूत्र (विशेषकर विभवांतर $V$ से त्वरित इलेक्ट्रॉन के लिए) क्या हैं?',
    back: '$\\lambda = \\frac{h}{p} = \\frac{h}{mv} = \\frac{h}{\\sqrt{2mK}} = \\frac{h}{\\sqrt{2mqV}}$\n\n• **इलेक्ट्रॉन के लिए शॉर्टकट**: $\\lambda_e \\approx \\frac{12.27}{\\sqrt{V}}\\text{ \\AA}$।\n• ताप $T$ पर तापीय न्यूट्रॉन/गैस अणु: $\\lambda = \\frac{h}{\\sqrt{3mk_B T}}$।'
  },
  {
    id: 'hi-phy-modern-03',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'आधुनिक भौतिकी (द्वैत प्रकृति, परमाणु, नाभिक)',
    tag: 'Formula',
    front: 'बोहर मॉडल में हाइड्रोजन-सदृश परमाणु के लिए त्रिज्या $r_n$, वेग $v_n$, ऊर्जा $E_n$ और स्पेक्ट्रमी रेखाओं की अधिकतम संख्या का सूत्र क्या है?',
    back: '• $r_n = 0.529\\frac{n^2}{Z}\\text{ \\AA}$, $\\quad v_n = 2.18\\times 10^6\\frac{Z}{n}\\text{ m/s}$, $\\quad E_n = -13.6\\frac{Z^2}{n^2}\\text{ eV}$\n• $\\frac{1}{\\lambda} = RZ^2\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)$ (लाइमन $n_1=1$ UV, बामर $n_1=2$ दृश्य, पाश्चन $n_1=3$ IR)।\n• कक्षा $n$ से मूल अवस्था तक अधिकतम उत्सर्जित रेखाएँ $= \\frac{n(n-1)}{2}$।'
  },
  {
    id: 'hi-phy-modern-04',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'आधुनिक भौतिकी (द्वैत प्रकृति, परमाणु, नाभिक)',
    tag: 'Graph',
    front: 'नाभिकीय त्रिज्या $R$, घनत्व, तथा प्रति न्यूक्लिऑन बंधन ऊर्जा ($BE/A$) वक्र के मुख्य निष्कर्ष क्या हैं?',
    back: '• त्रिज्या: $R = R_0 A^{1/3}$ ($R_0 \\approx 1.2\\text{ fm}$); नाभिकीय **घनत्व** $A$ से **पूर्णतः स्वतंत्र** ($\\approx 2.3\\times 10^{17}\\text{ kg/m}^3$) होता है!\n• $BE/A$ का मान $^{56}\\text{Fe}$ के लिए अधिकतम ($\\approx 8.8\\text{ MeV}$) होता है।\n• $Q$-मान $= (\\Delta m)c^2 = \\text{BE}_{\\text{products}} - \\text{BE}_{\\text{reactants}}$ ($1\\text{ u} \\approx 931.5\\text{ MeV}$)।',
    diagram: 'phy-be-nucleon'
  },
  {
    id: 'hi-phy-modern-05',
    chapterId: 'phy-modern',
    subject: 'physics',
    chapter: 'आधुनिक भौतिकी (द्वैत प्रकृति, परमाणु, नाभिक)',
    tag: 'JEE Trap',
    front: '$\\alpha$, $\\beta^-$ और $\\beta^+$ क्षय में परमाण्विक द्रव्यमान (Atomic Masses) से $Q$-मान के सूत्र में क्या बड़ा JEE Trap है?',
    back: '• $\\alpha$-क्षय और $\\beta^-$-क्षय में इलेक्ट्रॉन द्रव्यमान आपस में कट जाते हैं: $Q = [M(X) - M(Y) - M(^4\\text{He})]c^2$ तथा $Q_{\\beta^-} = [M(X) - M(Y)]c^2$।\n• **$\\beta^+$-क्षय (पॉजिट्रॉन उत्सर्जन) में $2m_e$ घटाना अनिवार्य है**:\n$$Q_{\\beta^+} = [M(X) - M(Y) - 2m_e]c^2$$\n• K-इलेक्ट्रॉन प्रग्रहण में $2m_e$ नहीं घटता!'
  },

  // 21. phy-semiconductors: अर्धचालक एवं लॉजिक गेट्स
  {
    id: 'hi-phy-semi-01',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'अर्धचालक एवं लॉजिक गेट्स',
    tag: 'Graph',
    front: 'p-n संधि डायोड के अग्रदिशिक (Forward) और पश्चदिशिक (Reverse) बायस अभिलाक्षणिक तथा जेनर डायोड वोल्टता नियंत्रक का सिद्धांत क्या है?',
    back: '• अग्रदिशिक बायस: अवक्षय परत की चौड़ाई घटती है, देहली वोल्टता $V_k \\approx 0.7\\text{ V}$ (Si), $0.3\\text{ V}$ (Ge), धारा $\\text{mA}$ में।\n• पश्चदिशिक बायस: अवक्षय परत बढ़ती है, धारा $\\mu\\text{A}$ में।\n• **जेनर डायोड**: सदैव **पश्चदिशिक बायस** में भंजन क्षेत्र ($V_Z$) में कार्य करता है; $I_S = I_Z + I_L$, जहाँ $I_L = \\frac{V_Z}{R_L}$ और $I_S = \\frac{V_{\\text{in}} - V_Z}{R_S}$।',
    diagram: 'phy-diode-iv'
  },
  {
    id: 'hi-phy-semi-02',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'अर्धचालक एवं लॉजिक गेट्स',
    tag: 'Diagram',
    front: 'सार्वत्रिक गेट (Universal Gates) कौन से हैं? डी-मॉर्गन प्रमेय और XOR गेट का बूलियन व्यंजक क्या है?',
    back: '• **सार्वत्रिक गेट**: **NAND** ($\\overline{A\\cdot B}$) और **NOR** ($\\overline{A+B}$) — इनसे कोई भी लॉजिक गेट बनाया जा सकता है!\n• **डी-मॉर्गन प्रमेय**: $\\overline{A + B} = \\bar{A}\\cdot\\bar{B}$ तथा $\\overline{A\\cdot B} = \\bar{A} + \\bar{B}$।\n• **XOR गेट**: $Y = A\\oplus B = \\bar{A}B + A\\bar{B}$ (आउटपुट $1$ जब दोनों इनपुट भिन्न हों)।',
    diagram: 'phy-logic-gates'
  },
  {
    id: 'hi-phy-semi-03',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'अर्धचालक एवं लॉजिक गेट्स',
    tag: 'Formula',
    front: 'अर्धचालक में द्रव्य-अनुपाती क्रिया नियम (Mass Action Law) और चालकता $\\sigma$ का सूत्र क्या है?',
    back: '• $n_e \\cdot n_h = n_i^2$ (ताप नियत होने पर डोपिंग के बाद भी सत्य!)\n• चालकता: $\\sigma = e(n_e \\mu_e + n_h \\mu_h)$।\n• **n-प्रकार**: पंचसंयोजी अशुद्धि (P, As, Sb), बहुसंख्यक इलेक्ट्रॉन ($n_e \\gg n_h$)।\n• **p-प्रकार**: त्रिसंयोजी अशुद्धि (B, Al, In), बहुसंख्यक कोटर/होल ($n_h \\gg n_e$)।\n• दोनों प्रकार के अर्धचालक विद्युत रूप से **उदासीन** होते हैं!'
  },
  {
    id: 'hi-phy-semi-04',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'अर्धचालक एवं लॉजिक गेट्स',
    tag: 'NCERT Fact',
    front: 'अर्ध-तरंग दिष्टकारी (Half-wave) और पूर्ण-तरंग दिष्टकारी (Full-wave Rectifier) में निर्गत उर्मिका आवृत्ति (Ripple Frequency) कितनी होती है?',
    back: 'यदि निवेशी AC की आवृत्ति $f$ (जैसे $50\\text{ Hz}$) है:\n• **अर्ध-तरंग दिष्टकारी**: निर्गत आवृत्ति $= f$ ($50\\text{ Hz}$)।\n• **पूर्ण-तरंग दिष्टकारी**: निर्गत आवृत्ति $= 2f$ ($100\\text{ Hz}$)।\n• फोटोडायोड पश्चदिशिक बायस में, LED अग्रदिशिक बायस में, और सोलर सेल बिना किसी बाह्य बायस के (चतुर्थ चतुर्थांश में) कार्य करता है।'
  },
  {
    id: 'hi-phy-semi-05',
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    chapter: 'अर्धचालक एवं लॉजिक गेट्स',
    tag: 'Shortcut',
    front: 'NAND या NOR गेट के दोनों इनपुट आपस में जोड़ देने पर कौन सा गेट बनता है? बबल्ड (Bubbled) OR और बबल्ड AND किसके बराबर होते हैं?',
    back: '• NAND या NOR के दोनों इनपुट जोड़ने पर **NOT गेट** बनता है।\n• बबल्ड OR ($\\bar{A} + \\bar{B}$) $= \\overline{A\\cdot B} =$ **NAND गेट**।\n• बबल्ड AND ($\\bar{A}\\cdot\\bar{B}$) $= \\overline{A+B} =$ **NOR गेट**।\n• (JEE में लॉजिक गेट सर्किट को हल करने का सबसे तेज तरीका: $(A,B) = (0,0),(0,1),(1,0),(1,1)$ डालकर सत्य सारणी जाँचें!)'
  },

  // 22. phy-experimental: प्रायोगिक भौतिकी (वर्नियर, स्क्रू गेज)
  {
    id: 'hi-phy-exp-01',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'प्रायोगिक भौतिकी (वर्नियर, स्क्रू गेज)',
    tag: 'Diagram',
    front: 'वर्नियर कैलिपर्स का अल्पतमांक (Least Count) और शून्य त्रुटि (Zero Error) के साथ शुद्ध पाठ्यांक का सूत्र क्या है?',
    back: 'यदि $n\\text{ VSD} = m\\text{ MSD}$ (सामान्यतः $m = n - 1$):\n• $\\text{LC} = 1\\text{ MSD} - 1\\text{ VSD} = \\left(1 - \\frac{m}{n}\\right)\\text{MSD}$\n• **शुद्ध पाठ्यांक** $= \\text{MSR} + (\\text{VSR} \\times \\text{LC}) - (\\text{Zero Error})$\n\n**ध्यान दें**: शून्य त्रुटि हमेशा **चिह्न सहित घटाई** जाती है (धनात्मक ZE घटती है, ऋणात्मक ZE जुड़ जाती है)!',
    diagram: 'phy-vernier'
  },
  {
    id: 'hi-phy-exp-02',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'प्रायोगिक भौतिकी (वर्नियर, स्क्रू गेज)',
    tag: 'Formula',
    front: 'स्क्रू गेज (Screw Gauge) का पिच (Pitch), अल्पतमांक (LC) और ऋणात्मक शून्य त्रुटि की गणना कैसे करते हैं?',
    back: '• $\\text{Pitch} = \\frac{\\text{रैखिक दूरी}}{\\text{चक्करों की संख्या}}$, $\\quad \\text{LC} = \\frac{\\text{Pitch}}{\\text{वृत्तीय पैमाने पर कुल भाग } N}$।\n• यदि वृत्तीय पैमाने का शून्य संदर्भ रेखा से **नीचे** है $\\Rightarrow$ धनात्मक ZE $= +k \\times \\text{LC}$।\n• यदि शून्य संदर्भ रेखा से **ऊपर** है और $k$-वाँ भाग मिलता है $\\Rightarrow$ ऋणात्मक ZE $= -(N - k) \\times \\text{LC}$।'
  },
  {
    id: 'hi-phy-exp-03',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'प्रायोगिक भौतिकी (वर्नियर, स्क्रू गेज)',
    tag: 'Formula',
    front: 'अनुनाद नली (Resonance Column) प्रयोग में दो क्रमागत अनुनाद लंबाइयों $l_1, l_2$ से ध्वनि की चाल $v$ और अंत्य संशोधन $e$ कैसे निकालते हैं?',
    back: 'चूँकि $l_1 + e = \\frac{\\lambda}{4}$ और $l_2 + e = \\frac{3\\lambda}{4}$:\n• $\\lambda = 2(l_2 - l_1) \\implies v = 2f(l_2 - l_1)$ (अंत्य त्रुटि स्वतः कट जाती है!)\n• अंत्य संशोधन: $e = \\frac{l_2 - 3l_1}{2}$।'
  },
  {
    id: 'hi-phy-exp-04',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'प्रायोगिक भौतिकी (वर्नियर, स्क्रू गेज)',
    tag: 'Formula',
    front: 'अर्ध-विक्षेप विधि (Half-Deflection Method) से गैल्वेनोमीटर का प्रतिरोध $G$ और दक्षतांक (Figure of Merit $k$) कैसे ज्ञात करते हैं?',
    back: '• $G = \\frac{R S}{R - S}$ (जब $R \\gg S$, तब लगभग $G \\approx S$, जहाँ $R$ उच्च श्रेणी प्रतिरोध और $S$ शंट प्रतिरोध है)।\n• दक्षतांक $k = \\frac{E}{(R + G)\\theta}$ (प्रति भाग धारा, मात्रक $\\text{A/div}$)।'
  },
  {
    id: 'hi-phy-exp-05',
    chapterId: 'phy-experimental',
    subject: 'physics',
    chapter: 'प्रायोगिक भौतिकी (वर्नियर, स्क्रू गेज)',
    tag: 'Formula',
    front: 'सार्ल प्रयोग (Searle’s Apparatus) में $Y$ की प्रतिशत त्रुटि तथा सरल लोलक से $g$ के मापन में प्रतिशत त्रुटि का सूत्र क्या है?',
    back: '• सार्ल प्रयोग ($Y = \\frac{4MgL}{\\pi d^2 \\Delta l}$): $\\frac{\\Delta Y}{Y} = \\frac{\\Delta L}{L} + 2\\frac{\\Delta d}{d} + \\frac{\\Delta(\\Delta l)}{\\Delta l}$ (व्यास $d$ के मापन में त्रुटि दोगुनी प्रभावित करती है!)।\n• सरल लोलक ($g = \\frac{4\\pi^2 L}{T^2}$): $\\frac{\\Delta g}{g} = \\frac{\\Delta L}{L} + 2\\frac{\\Delta T}{T} = \\frac{\\Delta L}{L} + 2\\frac{\\Delta t}{t}$ ($n$ दोलनों का कुल समय $t$ लेने पर $\\frac{\\Delta T}{T} = \\frac{\\Delta t}{t}$)।'
  },

  // ==================== रसायन विज्ञान (CHEMISTRY — 20 अध्याय × 5 = 100 कार्ड) ====================

  // 23. chem-mole: मोल संकल्पना एवं रससमीकरणमिति
  {
    id: 'hi-chem-mole-01',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'मोल संकल्पना एवं रससमीकरणमिति',
    tag: 'Formula',
    front: 'मोलरता ($M$), मोललता ($m$) और विलयन के घनत्व ($d\\text{ g/mL}$) के बीच सीधा संबंध क्या है? कौन ताप पर निर्भर नहीं करता?',
    back: '• मोललता ($m$) और मोल प्रभाज ($\\chi$) **ताप से स्वतंत्र** होते हैं (क्योंकि इनमें आयतन नहीं होता), जबकि मोलरता ($M$) और नॉर्मलता ($N$) ताप बढ़ने पर घटते हैं।\n• सीधा सूत्र: $m = \\frac{1000 M}{1000 d - M \\cdot M_{\\text{solute}}}$\n• यदि $w/w\\%$ और घनत्व $d$ दिया हो: $M = \\frac{10 \\times (\\% w/w) \\times d}{M_{\\text{solute}}}$।'
  },
  {
    id: 'hi-chem-mole-02',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'मोल संकल्पना एवं रससमीकरणमिति',
    tag: 'Shortcut',
    front: 'अभिक्रिया $aA + bB \\to cC$ में सीमांत अभिकर्मक (Limiting Reagent) पहचानने की सबसे तेज ट्रिक और POAC सिद्धांत क्या है?',
    back: '• **सीमांत अभिकर्मक**: प्रत्येक अभिकारक के लिए $\\frac{\\text{दिए गए मोल}}{\\text{रससमीकरणमितीय गुणांक}}$ निकालें — जिसका अनुपात **सबसे कम** हो, वही सीमांत अभिकर्मक है!\n• **POAC (परमाणु संरक्षण सिद्धांत)**: रासायनिक समीकरण संतुलित किए बिना, अभिकारक में किसी तत्व के कुल मोल परमाणु $=$ उत्पाद में उस तत्व के कुल मोल परमाणु।'
  },
  {
    id: 'hi-chem-mole-03',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'मोल संकल्पना एवं रससमीकरणमिति',
    tag: 'Formula',
    front: 'अनुमापन (Titration) में $n$-कारक (Valency Factor) के लिए $\\text{KMnO}_4$ (अम्लीय/उदासीन/क्षारीय) और $\\text{K}_2\\text{Cr}_2\\text{O}_7$ के मान क्या होते हैं?',
    back: '• $\\text{KMnO}_4$ (अम्लीय माध्यम, $\\text{Mn}^{7+} \\to \\text{Mn}^{2+}$): **$n = 5$**\n• $\\text{KMnO}_4$ (उदासीन/दुर्बल क्षारीय, $\\text{Mn}^{7+} \\to \\text{MnO}_2$): **$n = 3$**\n• $\\text{KMnO}_4$ (प्रबल क्षारीय, $\\text{Mn}^{7+} \\to \\text{MnO}_4^{2-}$): **$n = 1$**\n• $\\text{K}_2\\text{Cr}_2\\text{O}_7$ (अम्लीय, $\\text{Cr}_2\\text{O}_7^{2-} \\to 2\\text{Cr}^{3+}$): **$n = 6$**\n• ऑक्सैलेट ($\\text{C}_2\\text{O}_4^{2-} \\to 2\\text{CO}_2$): $n = 2$; $\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$: $n = 1$।'
  },
  {
    id: 'hi-chem-mole-04',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'मोल संकल्पना एवं रससमीकरणमिति',
    tag: 'Formula',
    front: '$\\text{H}_2\\text{O}_2$ की आयतन सांद्रता (Volume Strength) तथा ओलियम (Oleum, जैसे $109\\%$) की लेबलिंग के शॉर्टकट सूत्र क्या हैं?',
    back: '• **$\\text{H}_2\\text{O}_2$**: $\\text{Volume Strength } (V) = 11.2 \\times M = 5.6 \\times N$ (या आधुनिक STP $22.7\\text{ L}$ पर $11.35 \\times M$)।\n• **ओलियम ($100 + x\\%$ लेबल)**: $x\\text{ g}$ जल $80\\text{ g SO}_3$ के साथ अभिक्रिया करने के अनुपात में होता है, अतः मुक्त $\\text{SO}_3$ का प्रतिशत $= \\frac{80}{18} \\times x = \\frac{40}{9}x\\%$ (जैसे $109\\%$ ओलियम में $40\\%$ मुक्त $\\text{SO}_3$)!'
  },
  {
    id: 'hi-chem-mole-05',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'मोल संकल्पना एवं रससमीकरणमिति',
    tag: 'Concept',
    front: 'असमानुपातन अभिक्रिया (Disproportionation Reaction) में तुल्यांकी भार ($E$) कैसे निकालते हैं?',
    back: 'जब एक ही पदार्थ का ऑक्सीकरण ($n_1$) और अपचयन ($n_2$) दोनों हों, तो कुल $n$-कारक:\n$$\\frac{1}{n_{\\text{net}}} = \\frac{1}{n_1} + \\frac{1}{n_2} \\implies E = \\frac{M}{n_1} + \\frac{M}{n_2}$$\nउदाहरण: $\\text{P}_4 + \\text{OH}^- \\to \\text{PH}_3 + \\text{H}_2\\text{PO}_2^-$ में $n_1 = 4, n_2 = 12 \\Rightarrow n_{\\text{net}} = 3$।'
  },

  // 24. chem-atomic: परमाणु संरचना
  {
    id: 'hi-chem-atomic-01',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'परमाणु संरचना',
    tag: 'Graph',
    front: 'किसी कक्षक ($n, l$) के लिए त्रिज्यीय नोड (Radial Nodes), कोणीय नोड (Angular Nodes) और कुल नोडों की संख्या के सूत्र क्या हैं?',
    back: '• त्रिज्यीय (गोलीय) नोड $= n - l - 1$\n• कोणीय (तलीय/शंक्वाकार) नोड $= l$\n• कुल नोड $= n - 1$\n\nउदाहरण: $3s$ ($n=3, l=0$) में $2$ त्रिज्यीय नोड व $0$ कोणीय नोड; $3d_{z^2}$ में $0$ त्रिज्यीय नोड और $2$ शंक्वाकार नोडल पृष्ठ (कोई नोडल तल नहीं!) होते हैं।',
    diagram: 'chem-radial-nodes'
  },
  {
    id: 'hi-chem-atomic-02',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'परमाणु संरचना',
    tag: 'Formula',
    front: 'हाइजेनबर्ग का अनिश्चितता सिद्धांत (Heisenberg’s Uncertainty Principle) और कक्षीय कोणीय संवेग के सूत्र क्या हैं?',
    back: '• हाइजेनबर्ग सिद्धांत: $\\Delta x \\cdot \\Delta p \\ge \\frac{h}{4\\pi}$ या $\\Delta x \\cdot \\Delta v \\ge \\frac{h}{4\\pi m}$।\n• कक्षीय कोणीय संवेग (Orbital Angular Momentum): $L = \\sqrt{l(l+1)}\\frac{h}{2\\pi}$ ($s$-कक्षक के लिए $l=0 \\Rightarrow L=0$!)।\n• प्रचक्रण कोणीय संवेग (Spin): $S = \\sqrt{s(s+1)}\\frac{h}{2\\pi}$।'
  },
  {
    id: 'hi-chem-atomic-03',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'परमाणु संरचना',
    tag: 'Formula',
    front: 'बोहर मॉडल में इलेक्ट्रॉन के आवर्तकाल $T_n$, आवृत्ति $f_n$ और बोहर कक्षा में डी-ब्रॉग्ली तरंगों की संख्या कैसे निर्भर करती है?',
    back: '• $r_n \\propto \\frac{n^2}{Z}$, $v_n \\propto \\frac{Z}{n}$, अतः आवर्तकाल $T_n = \\frac{2\\pi r_n}{v_n} \\propto \\frac{n^3}{Z^2}$ और आवृत्ति $f_n \\propto \\frac{Z^2}{n^3}$।\n• $n$-वीं बोहर कक्षा की परिधि में बनने वाली पूर्ण डी-ब्रॉग्ली तरंगों की संख्या ठीक $n$ होती है: $2\\pi r_n = n\\lambda$।'
  },
  {
    id: 'hi-chem-atomic-04',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'परमाणु संरचना',
    tag: 'NCERT Fact',
    front: 'चारों क्वांटम संख्याओं ($n, l, m_l, m_s$) के मान्य मान क्या हैं? किस नियम का उल्लंघन होने पर कौन-सा सिद्धांत टूटता है?',
    back: '• $n = 1, 2, 3, \\dots$; $\\quad l = 0$ से $(n-1)$; $\\quad m_l = -l$ से $+l$; $\\quad m_s = \\pm\\frac{1}{2}$।\n• **पाउली अपवर्जन नियम**: एक परमाणु के दो इलेक्ट्रॉनों की चारों क्वांटम संख्याएँ समान नहीं हो सकतीं (एक कक्षक में अधिकतम $2$ विपरीत प्रचक्रण के $e^-$)।\n• **हुंड नियम**: समभ्रंश कक्षकों में पहले एक-एक समांतर प्रचक्रण के $e^-$ भरे जाते हैं।\n• **आफबाऊ नियम** ($(n+l)$ नियम): कम $(n+l)$ वाला कक्षक पहले भरता है; समान होने पर कम $n$ वाला।'
  },
  {
    id: 'hi-chem-atomic-05',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'परमाणु संरचना',
    tag: 'JEE Trap',
    front: 'हाइड्रोजन परमाणु (एक-इलेक्ट्रॉन तंत्र) बनाम बहु-इलेक्ट्रॉन परमाणु में उपकोशों ($3s, 3p, 3d$) की ऊर्जा का क्रम क्या होता है?',
    back: '• **हाइड्रोजन (एक-इलेक्ट्रॉन तंत्र)** में ऊर्जा **केवल $n$** पर निर्भर करती है: $3s = 3p = 3d$ (समभ्रंश!)।\n• **बहु-इलेक्ट्रॉन परमाणु** में ऊर्जा $(n+l)$ पर निर्भर करती है: $3s < 3p < 3d$।\n• प्रचक्रण-मात्र चुंबकीय आघूर्ण: $\\mu = \\sqrt{n(n+2)}\\text{ BM}$ (जहाँ $n =$ अयुग्मित इलेक्ट्रॉनों की संख्या)।'
  },

  // 25. chem-thermo: रासायनिक ऊष्मागतिकी एवं ऊष्मारसायन
  {
    id: 'hi-chem-thermo-01',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'रासायनिक ऊष्मागतिकी एवं ऊष्मारसायन',
    tag: 'JEE Trap',
    front: 'रसायन विज्ञान में प्रथम नियम का चिह्न परिपाटी (IUPAC) क्या है? $\\Delta H$ और $\\Delta U$ के बीच संबंध क्या है?',
    back: '• रसायन विज्ञान (IUPAC): $\\Delta U = q + w$, जहाँ निकाय **पर** किया गया कार्य $+w$ और निकाय **द्वारा** किया गया कार्य $-w = -P_{\\text{ext}}\\Delta V$ होता है!\n• उत्क्रमणीय समतापी प्रसार कार्य: $w_{\\text{rev}} = -2.303\\,nRT\\log_{10}\\left(\\frac{V_2}{V_1}\\right)$।\n• $\\Delta H = \\Delta U + \\Delta n_g RT$ (जहाँ $\\Delta n_g =$ केवल **गैसीय** उत्पादों के मोल $-$ गैसीय अभिकारकों के मोल)।'
  },
  {
    id: 'hi-chem-thermo-02',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'रासायनिक ऊष्मागतिकी एवं ऊष्मारसायन',
    tag: 'Formula',
    front: 'गिब्स मुक्त ऊर्जा ($\\Delta G$) के आधार पर स्वतः प्रवर्तिता (Spontaneity) की शर्तें और $\\Delta G^\\circ$ व $K_{\\text{eq}}$ का संबंध क्या है?',
    back: '$\\Delta G = \\Delta H - T\\Delta S$\n\n• $\\Delta G < 0$: स्वतः प्रवर्तित (Spontaneous); $\\Delta G = 0$: साम्य; $\\Delta G > 0$: अस्वतः।\n• यदि $\\Delta H < 0, \\Delta S > 0$: सभी तापों पर स्वतः।\n• यदि $\\Delta H > 0, \\Delta S > 0$: उच्च ताप पर स्वतः ($T > \\Delta H/\\Delta S$)।\n• $\\Delta G^\\circ = -RT\\ln K = -2.303\\,RT\\log_{10} K$।'
  },
  {
    id: 'hi-chem-thermo-03',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'रासायनिक ऊष्मागतिकी एवं ऊष्मारसायन',
    tag: 'Formula',
    front: 'आदर्श गैस के लिए एन्ट्रॉपी परिवर्तन ($\\Delta S$) का सामान्य सूत्र क्या है? रुद्धोष्म मुक्त प्रसार ($P_{\\text{ext}} = 0$) में $q, w, \\Delta U, \\Delta T, \\Delta S$ क्या होते हैं?',
    back: '• $\\Delta S = nC_V\\ln\\left(\\frac{T_2}{T_1}\\right) + nR\\ln\\left(\\frac{V_2}{V_1}\\right) = nC_P\\ln\\left(\\frac{T_2}{T_1}\\right) - nR\\ln\\left(\\frac{P_2}{P_1}\\right)$।\n• **आदर्श गैस का रुद्धोष्म मुक्त प्रसार** ($P_{\\text{ext}} = 0$): $q = 0$, $w = 0$, $\\Delta U = 0$, $\\Delta T = 0$, $\\Delta H = 0$, **किंतु** $\\Delta S_{\\text{sys}} = nR\\ln\\left(\\frac{V_2}{V_1}\\right) > 0$ (अनुत्क्रमणीय होने के कारण)!'
  },
  {
    id: 'hi-chem-thermo-04',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'रासायनिक ऊष्मागतिकी एवं ऊष्मारसायन',
    tag: 'Formula',
    front: 'बंध एन्थैल्पी (Bond Enthalpy), संभवन एन्थैल्पी ($\\Delta_f H^\\circ$) और दहन एन्थैल्पी ($\\Delta_c H^\\circ$) से अभिक्रिया एन्थैल्पी ($\\Delta_r H^\\circ$) के तीन अलग सूत्र क्या हैं?',
    back: '1. संभवन से: $\\Delta_r H^\\circ = \\sum \\Delta_f H^\\circ(\\text{Products}) - \\sum \\Delta_f H^\\circ(\\text{Reactants})$\n2. दहन से: $\\Delta_r H^\\circ = \\sum \\Delta_c H^\\circ(\\text{Reactants}) - \\sum \\Delta_c H^\\circ(\\text{Products})$\n3. बंध ऊर्जा से (केवल गैसों के लिए): $\\Delta_r H^\\circ = \\sum \\text{BE}(\\text{Reactants}) - \\sum \\text{BE}(\\text{Products})$\n\n**ट्रिक**: केवल संभवन में (उत्पाद $-$ अभिकारक) होता है; दहन व बंध ऊर्जा में (अभिकारक $-$ उत्पाद)!'
  },
  {
    id: 'hi-chem-thermo-05',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'रासायनिक ऊष्मागतिकी एवं ऊष्मारसायन',
    tag: 'NCERT Fact',
    front: 'उदासीनीकरण एन्थैल्पी ($\\Delta_{\\text{neut}} H^\\circ$) प्रबल अम्ल-क्षार के लिए कितनी होती है? $\\text{HF}$ एक अपवाद क्यों है?',
    back: '• किसी भी प्रबल अम्ल + प्रबल क्षार ($1\\text{ eq}$) के लिए $\\Delta_{\\text{neut}} H^\\circ = -57.1\\text{ kJ/mol}$ ($-13.7\\text{ kcal/mol}$) नियत होता है।\n• दुर्बल अम्ल/क्षार में परिमाण $57.1\\text{ kJ}$ से **कम** होता है (कुछ ऊष्मा आयनन में खर्च होती है)।\n• **अपवाद**: दुर्बल अम्ल **$\\text{HF}$** के लिए परिमाण $57.1\\text{ kJ}$ से **अधिक** ($\\approx -68.6\\text{ kJ/mol}$) होता है क्योंकि $\\text{F}^-$ आयन की जलयोजन एन्थैल्पी अत्यधिक ऋणात्मक होती है!'
  },

  // 26. chem-equilibrium: रासायनिक एवं आयनिक साम्यावस्था
  {
    id: 'hi-chem-eq-01',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'रासायनिक एवं आयनिक साम्यावस्था',
    tag: 'Graph',
    front: 'प्रबल अम्ल–प्रबल क्षार और दुर्बल अम्ल–प्रबल क्षार अनुमापन (Titration) में तुल्यता बिंदु (Equivalence Point) पर pH और उपयुक्त सूचक क्या हैं?',
    back: '• **SA + SB**: तुल्यता बिंदु पर $\\text{pH} = 7$ (कोई भी सूचक: फीनॉल्फ्थेलिन या मेथिल ऑरेंज)।\n• **WA + SB** (जैसे $\\text{CH}_3\\text{COOH} + \\text{NaOH}$): तुल्यता पर लवण जल-अपघटन से **$\\text{pH} > 7$** $\\Rightarrow$ **फीनॉल्फ्थेलिन** ($\\text{pH } 8.2\\text{–}10$) उपयुक्त!\n• **SA + WB** (जैसे $\\text{HCl} + \\text{NH}_4\\text{OH}$): तुल्यता पर **$\\text{pH} < 7$** $\\Rightarrow$ **मेथिल ऑरेंज** ($\\text{pH } 3.1\\text{–}4.4$) उपयुक्त!',
    diagram: 'chem-titration'
  },
  {
    id: 'hi-chem-eq-02',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'रासायनिक एवं आयनिक साम्यावस्था',
    tag: 'Formula',
    front: 'बफर विलयन के लिए हेंडरसन-हैसलबाल्क समीकरण तथा तीन प्रकार के लवण जल-अपघटन (Salt Hydrolysis) के pH सूत्र क्या हैं?',
    back: '• अम्लीय बफर: $\\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{Salt}]}{[\\text{Acid}]}$; क्षारीय बफर: $\\text{pOH} = \\text{p}K_b + \\log\\frac{[\\text{Salt}]}{[\\text{Base}]}$।\n• लवण जल-अपघटन ($25^\\circ\\text{C}$ पर):\n  1. WA + SB: $\\text{pH} = 7 + \\frac{1}{2}(\\text{p}K_a + \\log c)$\n  2. SA + WB: $\\text{pH} = 7 - \\frac{1}{2}(\\text{p}K_b + \\log c)$\n  3. WA + WB: $\\text{pH} = 7 + \\frac{1}{2}(\\text{p}K_a - \\text{p}K_b)$ (सांद्रता $c$ से स्वतंत्र!)'
  },
  {
    id: 'hi-chem-eq-03',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'रासायनिक एवं आयनिक साम्यावस्था',
    tag: 'Formula',
    front: 'अल्प विलेय लवण $A_x B_y$ के लिए विलेयता गुणनफल ($K_{sp}$) और विलेयता ($s$) का संबंध तथा अवक्षेपण (Precipitation) की शर्त क्या है?',
    back: '$K_{sp} = x^x y^y s^{x+y}$\n• $AB$ ($\\text{AgCl}$): $s^2$; $\\quad AB_2$ ($\\text{PbCl}_2$): $4s^3$; $\\quad AB_3$ ($\\text{Fe(OH)}_3$): $27s^4$; $\\quad A_2B_3$: $108s^5$।\n• **अवक्षेपण की शर्त**: यदि आयनिक गुणनफल $Q_{sp} > K_{sp}$, तो अवक्षेप बनेगा!\n• सम-आयन प्रभाव (Common Ion Effect) से अल्प विलेय लवण की विलेयता **घटती** है।'
  },
  {
    id: 'hi-chem-eq-04',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'रासायनिक एवं आयनिक साम्यावस्था',
    tag: 'Concept',
    front: 'ला-शातेलिए के सिद्धांत (Le Chatelier’s Principle) के अनुसार साम्य पर अक्रिय गैस (Inert Gas) मिलाने का क्या प्रभाव पड़ता है?',
    back: '• **नियत आयतन ($V$ नियत)** पर अक्रिय गैस मिलाने से आंशिक दाब नहीं बदलते $\\Rightarrow$ साम्य पर **कोई प्रभाव नहीं**!\n• **नियत दाब ($P$ नियत)** पर अक्रिय गैस मिलाने से आयतन बढ़ता है $\\Rightarrow$ साम्य उस दिशा में खिसकता है जिधर **गैसीय मोलों की संख्या अधिक** हो ($\\Delta n_g > 0$ तो अग्र दिशा में)!'
  },
  {
    id: 'hi-chem-eq-05',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'रासायनिक एवं आयनिक साम्यावस्था',
    tag: 'Formula',
    front: '$K_p$ व $K_c$ में संबंध, वाष्प घनत्व ($D, d$) से वियोजन की मात्रा $\\alpha$, और वांट-हॉफ समीकरण क्या हैं?',
    back: '• $K_p = K_c(RT)^{\\Delta n_g}$ (केवल ताप बदलने पर ही $K$ बदलता है!)।\n• वियोजन मात्रा: $\\alpha = \\frac{D - d}{(n - 1)d}$ (जहाँ $D$ सैद्धांतिक व $d$ प्रेक्षित वाष्प घनत्व, $n =$ उत्पादों के कुल मोल)।\n• वांट-हॉफ समीकरण: $\\log\\frac{K_2}{K_1} = \\frac{\\Delta H^\\circ}{2.303 R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)$।'
  },

  // 27. chem-solutions: विलयन एवं अणुसंख्य गुणधर्म
  {
    id: 'hi-chem-sol-01',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'विलयन एवं अणुसंख्य गुणधर्म',
    tag: 'Graph',
    front: 'राउल्ट के नियम से धनात्मक और ऋणात्मक विचलन में स्थिरक्वाथी मिश्रण (Azeotrope) और NCERT उदाहरण क्या हैं?',
    back: '• **धनात्मक विचलन** ($A\\text{–}B$ आकर्षण कमजोर, $\\Delta H_{\\text{mix}} > 0, \\Delta V_{\\text{mix}} > 0$): **न्यूनतम क्वथनांकी स्थिरक्वाथी** (उदा. $\\text{C}_2\\text{H}_5\\text{OH} + \\text{H}_2\\text{O}$, एसीटोन $+ \\text{CS}_2$)।\n• **ऋणात्मक विचलन** ($A\\text{–}B$ आकर्षण प्रबल, $\\Delta H_{\\text{mix}} < 0, \\Delta V_{\\text{mix}} < 0$): **अधिकतम क्वथनांकी स्थिरक्वाथी** (उदा. $\\text{HNO}_3 + \\text{H}_2\\text{O}$, क्लोरोफॉर्म + एसीटोन)।',
    diagram: 'chem-raoult-dev'
  },
  {
    id: 'hi-chem-sol-02',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'विलयन एवं अणुसंख्य गुणधर्म',
    tag: 'Formula',
    front: 'चारों अणुसंख्य गुणधर्मों (Colligative Properties) के सूत्र वांट-हॉफ कारक ($i$) सहित लिखिए।',
    back: '1. वाष्प दाब का आपेक्षिक अवनमन: $\\frac{P^\\circ - P_s}{P^\\circ} = \\frac{i n_2}{i n_2 + n_1}$\n2. क्वथनांक उन्नयन: $\\Delta T_b = i K_b m$\n3. हिमांक अवनमन: $\\Delta T_f = i K_f m$\n4. परासरण दाब: $\\pi = i C R T$ (बृहदणुओं/प्रोटीन का मोलर द्रव्यमान निकालने की सर्वोत्तम विधि!)'
  },
  {
    id: 'hi-chem-sol-03',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'विलयन एवं अणुसंख्य गुणधर्म',
    tag: 'Formula',
    front: 'वांट-हॉफ कारक ($i$) का वियोजन ($\\alpha$) और संगुणन ($\\alpha$) के लिए सूत्र क्या है? बेंजीन में ऐसीटिक अम्ल के लिए $i$ कितना होता है?',
    back: '• **वियोजन** (1 अणु $\\to n$ आयन): $i = 1 + (n - 1)\\alpha$ (जैसे $\\text{Al}_2(\\text{SO}_4)_3$ पूर्ण वियोजन पर $i = 5$)।\n• **संगुणन** ($n$ अणु $\\to 1$ अणु): $i = 1 - \\alpha\\left(1 - \\frac{1}{n}\\right)$।\n• बेंजीन में ऐसीटिक अम्ल (द्वितयन/dimerization, $n=2$): पूर्ण संगुणन पर $i = 0.5$ और प्रेक्षित मोलर द्रव्यमान $= 120$ (सामान्य $60$ का दोगुना)!'
  },
  {
    id: 'hi-chem-sol-04',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'विलयन एवं अणुसंख्य गुणधर्म',
    tag: 'Formula',
    front: 'वाष्पशील द्रवों के आदर्श विलयन में वाष्प प्रावस्था का मोल प्रभाज ($y_A$) तथा हेनरी का नियम क्या है?',
    back: '• कुल वाष्प दाब: $P_{\\text{total}} = P_A^\\circ x_A + P_B^\\circ x_B$।\n• वाष्प प्रावस्था में मोल प्रभाज: $y_A = \\frac{P_A}{P_{\\text{total}}} = \\frac{P_A^\\circ x_A}{P_{\\text{total}}}$ (अधिक वाष्पशील घटक वाष्प में अधिक होता है!)।\n• **हेनरी नियम**: $p = K_H x$ (उच्च $K_H \\Rightarrow$ कम गैस विलेयता; ताप बढ़ने पर $K_H$ बढ़ता है अतः विलेयता घटती है)।'
  },
  {
    id: 'hi-chem-sol-05',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'विलयन एवं अणुसंख्य गुणधर्म',
    tag: 'Formula',
    front: 'मोलल उन्नयन स्थिरांक ($K_b$) और मोलल अवनमन स्थिरांक ($K_f$) के ऊष्मागतिकी सूत्र क्या हैं?',
    back: '$K_b = \\frac{R T_b^2 M_1}{1000\\,\\Delta_{\\text{vap}} H} = \\frac{R T_b^2}{1000\\,L_v}$, $\\qquad K_f = \\frac{R T_f^2 M_1}{1000\\,\\Delta_{\\text{fus}} H} = \\frac{R T_f^2}{1000\\,L_f}$\n\n(जल के लिए $K_b = 0.52\\text{ K}\\cdot\\text{kg/mol}$ और $K_f = 1.86\\text{ K}\\cdot\\text{kg/mol}$; ये केवल **विलायक** की प्रकृति पर निर्भर करते हैं!)'
  },

  // 28. chem-electro: वैद्युत रसायन एवं रेडॉक्स
  {
    id: 'hi-chem-elec-01',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'वैद्युत रसायन एवं रेडॉक्स',
    tag: 'Graph',
    front: 'मोलर चालकता ($\\Lambda_m$) का तनुता के साथ परिवर्तन और दुर्बल वैद्युत अपघट्य के लिए कोलराउश का नियम (Kohlrausch’s Law) क्या है?',
    back: '• प्रबल अपघट्य (डेबाई-हकेल-ऑन्सागर): $\\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{c}$ (रेखीय ग्राफ)।\n• दुर्बल अपघट्य: तनुता पर $\\alpha$ तेजी से बढ़ने से $\\Lambda_m$ तीव्रता से बढ़ता है (सीधे बहिर्वेशन संभव नहीं)।\n• **कोलराउश नियम**: $\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH}) = \\Lambda_m^\\circ(\\text{CH}_3\\text{COONa}) + \\Lambda_m^\\circ(\\text{HCl}) - \\Lambda_m^\\circ(\\text{NaCl})$।\n• $\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^\\circ}$, $\\quad K_a = \\frac{c\\alpha^2}{1 - \\alpha}$।',
    diagram: 'chem-kohlrausch'
  },
  {
    id: 'hi-chem-elec-02',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'वैद्युत रसायन एवं रेडॉक्स',
    tag: 'Formula',
    front: 'नर्नस्ट समीकरण (Nernst Equation — $298\\text{ K}$ पर) और दो अर्ध-अभिक्रियाओं को जोड़कर तीसरी का $E^\\circ$ निकालने का सही तरीका क्या है?',
    back: '• नर्नस्ट समीकरण ($298\\text{ K}$): $E_{\\text{cell}} = E_{\\text{cell}}^\\circ - \\frac{0.0591}{n}\\log_{10} Q$।\n• साम्यावस्था पर ($E_{\\text{cell}} = 0$): $E_{\\text{cell}}^\\circ = \\frac{0.0591}{n}\\log_{10} K_c$।\n• **JEE Trap**: $E^\\circ$ एक गहन गुण (Intensive) है — सीधे जोड़-घटाव न करें! हमेशा $\\Delta G^\\circ = -nFE^\\circ$ से जोड़ें:\n$$n_3 E_3^\\circ = n_1 E_1^\\circ + n_2 E_2^\\circ$$'
  },
  {
    id: 'hi-chem-elec-03',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'वैद्युत रसायन एवं रेडॉक्स',
    tag: 'Formula',
    front: 'फैराडे के वैद्युत अपघटन नियम और विशिष्ट चालकता ($\\kappa$) व मोलर चालकता ($\\Lambda_m$) के सूत्र क्या हैं?',
    back: '• फैराडे का प्रथम नियम: $w = ZIt = \\frac{E}{96500}It = \\frac{M}{nF}Q$ ($1\\text{ F} \\approx 96500\\text{ C}$)।\n• द्वितीय नियम: श्रेणी में जुड़े सेलों में $\\frac{w_1}{E_1} = \\frac{w_2}{E_2}$।\n• चालकता: $\\kappa = \\frac{1}{R}\\cdot\\frac{l}{A} = G \\cdot G^*$ ($G^* =$ सेल स्थिरांक); $\\quad \\Lambda_m = \\frac{\\kappa \\times 1000}{M}\\text{ S cm}^2\\text{ mol}^{-1}$।'
  },
  {
    id: 'hi-chem-elec-04',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'वैद्युत रसायन एवं रेडॉक्स',
    tag: 'JEE Trap',
    front: 'जलीय $\\text{NaCl}$, तनु $\\text{H}_2\\text{SO}_4$ तथा $\\text{CuSO}_4$ (Pt vs Cu इलेक्ट्रोड) के वैद्युत अपघटन के उत्पाद क्या होते हैं?',
    back: '• जलीय $\\text{NaCl}$ (अक्रिय इलेक्ट्रोड): कैथोड पर $\\text{H}_2$ (न कि $\\text{Na}$), एनोड पर $\\text{Cl}_2$ (अधिविभव/Overpotential के कारण $\\text{O}_2$ की जगह $\\text{Cl}_2$!), विलयन में $\\text{NaOH}$ बचता है।\n• $\\text{CuSO}_4$ (Pt इलेक्ट्रोड): कैथोड पर $\\text{Cu}$, एनोड पर $\\text{O}_2$।\n• $\\text{CuSO}_4$ (Cu इलेक्ट्रोड): कैथोड पर $\\text{Cu}$ जमा होता है, एनोड का $\\text{Cu}$ घुलता है।'
  },
  {
    id: 'hi-chem-elec-05',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'वैद्युत रसायन एवं रेडॉक्स',
    tag: 'NCERT Fact',
    front: 'शीशा संचायक सेल (Lead Storage Battery) और $\\text{H}_2\\text{–O}_2$ ईंधन सेल की मुख्य अभिक्रियाएँ और ऊष्मागतिकी गुण क्या हैं?',
    back: '• **शीशा संचायक (निरावेशन)**: एनोड $\\text{Pb}$, कैथोड $\\text{PbO}_2$, वैद्युत अपघट्य $38\\%\\text{ H}_2\\text{SO}_4$। कुल अभिक्रिया: $\\text{Pb} + \\text{PbO}_2 + 2\\text{H}_2\\text{SO}_4 \\to 2\\text{PbSO}_4 + 2\\text{H}_2\\text{O}$ ($\\text{H}_2\\text{SO}_4$ का घनत्व घटता है)।\n• **ऊष्मागतिकी संबंध**: $\\Delta S = nF\\left(\\frac{\\partial E}{\\partial T}\\right)_P$ तथा $\\Delta H = -nFE + nFT\\left(\\frac{\\partial E}{\\partial T}\\right)_P$।'
  },

  // 29. chem-kinetics: रासायनिक बलगतिकी
  {
    id: 'hi-chem-kin-01',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'रासायनिक बलगतिकी',
    tag: 'Graph',
    front: 'शून्य कोटि और प्रथम कोटि अभिक्रियाओं के समाकलित वेग समीकरण, अर्ध-आयु ($t_{1/2}$) और वेग स्थिरांक ($k$) के मात्रक क्या हैं?',
    back: '• **शून्य कोटि**: $[A]_t = [A]_0 - kt$, $\\quad t_{1/2} = \\frac{[A]_0}{2k}$, $\\quad t_{100\\%} = \\frac{[A]_0}{k}$, मात्रक: $\\text{mol L}^{-1}\\text{s}^{-1}$।\n• **प्रथम कोटि**: $k = \\frac{2.303}{t}\\log_{10}\\frac{[A]_0}{[A]_t}$, $\\quad t_{1/2} = \\frac{0.693}{k}$ (प्रारंभिक सांद्रता से **स्वतंत्र**!), मात्रक: $\\text{s}^{-1}$।\n• $n$-वीं कोटि के लिए: $t_{1/2} \\propto [A]_0^{1-n}$।',
    diagram: 'chem-kinetics-orders'
  },
  {
    id: 'hi-chem-kin-02',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'रासायनिक बलगतिकी',
    tag: 'Graph',
    front: 'आर्हेनियस समीकरण (Arrhenius Equation) क्या है? $\\ln k$ बनाम $1/T$ और $\\log_{10} k$ बनाम $1/T$ की प्रवणता में क्या अंतर है?',
    back: '$k = A e^{-E_a/RT} \\implies \\ln k = \\ln A - \\frac{E_a}{R}\\left(\\frac{1}{T}\\right)$\n• $\\ln k$ vs $\\frac{1}{T}$ की प्रवणता $= -\\frac{E_a}{R}$।\n• $\\log_{10} k$ vs $\\frac{1}{T}$ की प्रवणता $= -\\frac{E_a}{2.303 R}$ (**JEE में अक्सर $2.303$ छूट जाता है!**)।\n• दो तापों पर: $\\log_{10}\\frac{k_2}{k_1} = \\frac{E_a}{2.303 R}\\left(\\frac{T_2 - T_1}{T_1 T_2}\\right)$।',
    diagram: 'chem-arrhenius'
  },
  {
    id: 'hi-chem-kin-03',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'रासायनिक बलगतिकी',
    tag: 'Shortcut',
    front: 'प्रथम कोटि अभिक्रिया के लिए $t_{75\\%}, t_{87.5\\%}, t_{90\\%}, t_{99\\%}, t_{99.9\\%}$ के अर्ध-आयु ($t_{1/2}$) के साथ गोल्डन शॉर्टकट क्या हैं?',
    back: '• $t_{75\\%} = 2\\,t_{1/2}$\n• $t_{87.5\\%} = 3\\,t_{1/2}$\n• $t_{90\\%} \\approx 3.32\\,t_{1/2}$\n• $t_{99\\%} = 2\\,t_{90\\%} \\approx 6.64\\,t_{1/2}$\n• $t_{99.9\\%} = 3\\,t_{90\\%} \\approx 10\\,t_{1/2}$!\n(ये मान हर साल JEE Main में सीधे न्यूमेरिकल में 2 मिनट बचाते हैं!)'
  },
  {
    id: 'hi-chem-kin-04',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'रासायनिक बलगतिकी',
    tag: 'Formula',
    front: 'गैसीय प्रथम कोटि अभिक्रिया $A(g) \\to B(g) + C(g)$ में कुल दाब $P_t$ (प्रारंभिक दाब $P_i$) के पदों में वेग स्थिरांक $k$ का सूत्र क्या है?',
    back: 'समय $t$ पर $P_A = P_i - x$ और कुल दाब $P_t = (P_i - x) + x + x = P_i + x \\Rightarrow x = P_t - P_i$:\n$$P_A = 2P_i - P_t \\implies k = \\frac{2.303}{t}\\log_{10}\\left(\\frac{P_i}{2P_i - P_t}\\right)$$\n(सामान्य $A \\to n\\text{ गैस}$ के लिए: $P_A = \\frac{nP_i - P_t}{n - 1}$)।'
  },
  {
    id: 'hi-chem-kin-05',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'रासायनिक बलगतिकी',
    tag: 'Formula',
    front: 'समांतर प्रथम कोटि अभिक्रिया ($A \\xrightarrow{k_1} B$ तथा $A \\xrightarrow{k_2} C$) में प्रभावी $k_{\\text{eff}}$, $t_{1/2}$ और उत्पाद अनुपात $[B]/[C]$ क्या होते हैं?',
    back: '• $k_{\\text{eff}} = k_1 + k_2$, $\\quad \\frac{1}{t_{1/2,\\text{eff}}} = \\frac{1}{t_1} + \\frac{1}{t_2}$।\n• उत्पाद अनुपात: $\\frac{[B]}{[C]} = \\frac{k_1}{k_2}$ (प्रतिशत $B = \\frac{k_1}{k_1 + k_2}\\times 100\\%$)।\n• प्रभावी सक्रियण ऊर्जा: $E_{a,\\text{eff}} = \\frac{k_1 E_{a1} + k_2 E_{a2}}{k_1 + k_2}$।'
  },

  // 30. chem-periodic: आवर्त सारणी एवं आवर्तिता
  {
    id: 'hi-chem-per-01',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'आवर्त सारणी एवं आवर्तिता',
    tag: 'JEE Trap',
    front: 'आयनन एन्थैल्पी ($\\text{IE}_1$) के दूसरे व तीसरे आवर्त में प्रसिद्ध अपवाद कौन-से हैं और क्यों?',
    back: '• **द्वितीय आवर्त**: $\\text{Li} < \\mathbf{B < Be} < \\text{C} < \\mathbf{O < N} < \\text{F} < \\text{Ne}$\n  ($\\text{Be}$ में पूर्ण $2s^2$ तथा $\\text{N}$ में अर्धपूरित $2p^3$ के कारण अधिक स्थायी!)\n• **तृतीय आवर्त**: $\\text{Na} < \\mathbf{Al < Mg} < \\text{Si} < \\mathbf{S < P} < \\text{Cl} < \\text{Ar}$।\n• **$\\text{IE}_2$ में**: $\\text{O}^+ (2p^3)$ अधिक स्थायी होने से $\\text{IE}_2(\\text{O}) > \\text{IE}_2(\\text{N})$ और $\\text{IE}_2(\\text{O}) > \\text{IE}_2(\\text{F})$!'
  },
  {
    id: 'hi-chem-per-02',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'आवर्त सारणी एवं आवर्तिता',
    tag: 'JEE Trap',
    front: 'इलेक्ट्रॉन लब्धि एन्थैल्पी ($\\Delta_{eg}H$) का सबसे बड़ा अपवाद वर्ग 17 और वर्ग 16 में क्या है?',
    back: '• **वर्ग 17** (ऋणात्मक परिमाण का क्रम): $\\mathbf{Cl > F > Br > I}$ ($\\text{Cl}$ की इलेक्ट्रॉन बंधुता पूरी आवर्त सारणी में सर्वाधिक! $\\text{F}$ का छोटा $2p$ कक्षक आने वाले $e^-$ को प्रतिकर्षित करता है)।\n• **वर्ग 16**: $\\mathbf{S > Se > Te > Po > O}$ (**ऑक्सीजन वर्ग 16 में सबसे कम**!)।\n• उत्कृष्ट गैसों, $\\text{Be, Mg, N}$ की $\\Delta_{eg}H_1$ **धनात्मक (ऊष्माशोषी)** होती है!'
  },
  {
    id: 'hi-chem-per-03',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'आवर्त सारणी एवं आवर्तिता',
    tag: 'NCERT Fact',
    front: 'उभयधर्मी (Amphoteric) और उदासीन (Neutral) ऑक्साइड कौन से हैं? (NCERT की अनिवार्य सूची)',
    back: '• **उदासीन ऑक्साइड (केवल 3 याद रखें)**: $\\text{CO}, \\text{NO}, \\text{N}_2\\text{O}$।\n• **उभयधर्मी ऑक्साइड**: $\\text{BeO}, \\text{Al}_2\\text{O}_3, \\text{Ga}_2\\text{O}_3, \\text{ZnO}, \\text{SnO}, \\text{SnO}_2, \\text{PbO}, \\text{PbO}_2, \\text{As}_2\\text{O}_3, \\text{Sb}_2\\text{O}_3, \\text{Cr}_2\\text{O}_3, \\text{V}_2\\text{O}_5$।\n• **ट्रिक**: धातु ऑक्साइड क्षारीय, अधातु ऑक्साइड अम्लीय; उच्च ऑक्सीकरण अवस्था ($\\text{Mn}_2\\text{O}_7, \\text{CrO}_3$) सदैव अम्लीय!'
  },
  {
    id: 'hi-chem-per-04',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'आवर्त सारणी एवं आवर्तिता',
    tag: 'Concept',
    front: 'समइलेक्ट्रॉनिक (Isoelectronic) स्पीशीज़ की आयनिक त्रिज्या का क्रम तथा लैंथेनॉयड संकुचन का सबसे बड़ा प्रभाव क्या है?',
    back: '• समइलेक्ट्रॉनिक स्पीशीज़ में जितना अधिक $Z$ (या कम ऋणावेश / अधिक धनावेश), उतनी **छोटी त्रिज्या**:\n  $\\text{N}^{3-} > \\text{O}^{2-} > \\text{F}^- > \\text{Na}^+ > \\text{Mg}^{2+} > \\text{Al}^{3+}$।\n• **लैंथेनॉयड संकुचन**: $4f$ इलेक्ट्रॉनों के दुर्बल परिरक्षण के कारण $4d$ और $5d$ श्रेणी के तत्वों के आकार लगभग बराबर हो जाते हैं (जैसे $\\text{Zr} \\approx \\text{Hf}$, $\\text{Nb} \\approx \\text{Ta}$)।\n• वर्ग 13 त्रिज्या अपवाद: $\\text{B} < \\mathbf{Ga < Al} < \\text{In} < \\text{Tl}$ ($d$-संकुचन)!'
  },
  {
    id: 'hi-chem-per-05',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'आवर्त सारणी एवं आवर्तिता',
    tag: 'NCERT Fact',
    front: 'परमाणु क्रमांक $Z > 100$ के तत्वों का IUPAC नामकरण नियम और विकर्ण संबंध (Diagonal Relationship) के तीन प्रमुख जोड़े क्या हैं?',
    back: '• IUPAC अंक: $0=\\text{nil}, 1=\\text{un}, 2=\\text{bi}, 3=\\text{tri}, 4=\\text{quad}, 5=\\text{pent}, 6=\\text{hex}, 7=\\text{sept}, 8=\\text{oct}, 9=\\text{enn}$ + अंत में `-ium` (उदा. $Z=119$: Ununennium, $\\text{Uue}$)।\n• **विकर्ण संबंध** (समान आयनिक विभव $q/r$ के कारण): $(\\text{Li} - \\text{Mg})$, $(\\text{Be} - \\text{Al})$, $(\\text{B} - \\text{Si})$।'
  },

  // 31. chem-bonding: रासायनिक आबंधन एवं MOT
  {
    id: 'hi-chem-bond-01',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'रासायनिक आबंधन एवं MOT',
    tag: 'Diagram',
    front: 'VSEPR सिद्धांत में त्रिकोणीय द्विपिरामिडीय (TBP, $sp^3d$) ज्यामिति में एकाकी युग्म (Lone Pair) कहाँ रखे जाते हैं और क्यों? प्रमुख आकृतियाँ बताएँ।',
    back: '• TBP में प्रतिकर्षण कम करने के लिए एकाकी युग्म हमेशा **निरक्षीय (Equatorial)** स्थिति में जाते हैं ($90^\\circ$ प्रतिकर्षण कम होते हैं; अधिक विद्युतऋणात्मक परमाणु अक्षीय स्थिति में — **बेंट नियम**)।\n• $sp^3d$: 0 LP $\\to$ TBP ($\\text{PCl}_5$), 1 LP $\\to$ सी-सॉ ($\\text{SF}_4$), 2 LP $\\to$ T-आकृति ($\\text{ClF}_3$), 3 LP $\\to$ रैखिक ($\\text{XeF}_2, \\text{I}_3^-$)।\n• $sp^3d^2$: 2 LP (विपरीत/trans) $\\to$ वर्ग समतलीय ($\\text{XeF}_4, \\text{ICl}_4^-$)।',
    diagram: 'chem-vsepr-shapes'
  },
  {
    id: 'hi-chem-bond-02',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'रासायनिक आबंधन एवं MOT',
    tag: 'Graph',
    front: 'आण्विक कक्षक सिद्धांत (MOT) में $8$ से $20$ इलेक्ट्रॉनों के लिए आबंध कोटि (Bond Order) की शॉर्टकट ट्रिक और अनुचुंबकीय स्पीशीज़ कौन-सी हैं?',
    back: '• **14 $e^-$ त्रिभुज ट्रिक**: $14\\,e^-$ ($\\text{N}_2, \\text{CO}, \\text{CN}^-, \\text{NO}^+$) पर **$\\text{BO} = 3$**; हर $1\\,e^-$ कम या ज्यादा करने पर BO में **$0.5$** की कमी होती है! ($15\\,e^- \\to 2.5$, $16\\,e^- \\to 2$, $17\\,e^- \\to 1.5$, $18\\,e^- \\to 1$)।\n• **अनुचुंबकीय (Paramagnetic)**: सभी विषम $e^-$ स्पीशीज़ + सम $e^-$ में **$\\mathbf{B_2}$ ($10\\,e^-$)** और **$\\mathbf{O_2}$ ($16\\,e^-$)**!\n• **JEE Trap**: $\\text{C}_2$ ($12\\,e^-$) प्रतिचुंबकीय है और इसके दोनों बंध **$\\pi$-बंध** हैं!',
    diagram: 'chem-mot-bo'
  },
  {
    id: 'hi-chem-bond-03',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'रासायनिक आबंधन एवं MOT',
    tag: 'JEE Trap',
    front: 'द्विध्रुव आघूर्ण ($\\mu$) के प्रमुख JEE अपवाद: $\\text{NH}_3$ बनाम $\\text{NF}_3$, तथा $\\text{CH}_3\\text{Cl}$ बनाम $\\text{CH}_3\\text{F}$ का क्रम क्या है?',
    back: '• **$\\mu(\\text{NH}_3) > \\mu(\\text{NF}_3)$**: $\\text{NH}_3$ में एकाकी युग्म व $\\text{N–H}$ बंध द्विध्रुव एक ही दिशा में जुड़ते हैं, जबकि $\\text{NF}_3$ में विपरीत दिशा में आंशिक रूप से कटते हैं।\n• **$\\mu(\\text{CH}_3\\text{Cl}) > \\mu(\\text{CH}_3\\text{F}) > \\mu(\\text{CH}_3\\text{Br}) > \\mu(\\text{CH}_3\\text{I})$**: $\\text{C–Cl}$ की बड़ी बंध लंबाई $d$ आवेश अंतर पर भारी पड़ती है।\n• सममित अणु ($\\text{BF}_3, \\text{CCl}_4, \\text{SF}_6, \\text{XeF}_4, \\text{PCl}_5, \\text{CO}_2$) का $\\mu = 0$।'
  },
  {
    id: 'hi-chem-bond-04',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'रासायनिक आबंधन एवं MOT',
    tag: 'Concept',
    front: 'फाजांस के नियम (Fajan’s Rules) और पश्च-आबंधन (Back Bonding) के प्रमुख उदाहरण क्या हैं?',
    back: '• **फाजांस नियम (सहसंयोजक लक्षण $\\uparrow$)**: छोटा धनायन, बड़ा ऋणायन, अधिक आवेश, तथा छद्म-अक्रिय गैस विन्यास ($18\\,e^-$, जैसे $\\text{Cu}^+, \\text{Ag}^+$) $\\Rightarrow$ अधिक ध्रुवण $\\Rightarrow$ कम गलनांक व जल में कम विलेयता।\n• **पश्च-आबंधन ($p\\pi\\text{–}p\\pi$)**: $\\text{BF}_3$ की लुईस अम्लता $\\text{BI}_3 > \\text{BBr}_3 > \\text{BCl}_3 > \\text{BF}_3$ (क्योंकि $2p\\text{–}2p$ अतिव्यापन $\\text{BF}_3$ में सबसे प्रबल!)।\n• $\\text{N(SiH}_3)_3$ ($p\\pi\\text{–}d\\pi$ के कारण **समतलीय**, $sp^2$) जबकि $\\text{N(CH}_3)_3$ पिरामिडीय ($sp^3$) होता है!'
  },
  {
    id: 'hi-chem-bond-05',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'रासायनिक आबंधन एवं MOT',
    tag: 'Concept',
    front: 'हाइड्रोजन आबंधन (H-bonding) के कारण $\\text{HF}, \\text{H}_2\\text{O}, \\text{NH}_3$ के क्वथनांक और ऑर्थो- बनाम पैरा-नाइट्रोफीनॉल के वाष्पशीलता का क्रम क्या है?',
    back: '• अंतरा-अणुक (Intermolecular) H-बंध से क्वथनांक बढ़ता है:\n  वर्ग 16: $\\mathbf{H_2O} > \\text{H}_2\\text{Te} > \\text{H}_2\\text{Se} > \\text{H}_2\\text{S}$\n  वर्ग 17: $\\mathbf{HF} > \\text{HI} > \\text{HBr} > \\text{HCl}$\n  वर्ग 15: $\\text{SbH}_3 > \\mathbf{NH_3} > \\text{AsH}_3 > \\text{PH}_3$ (ध्यान दें: $\\text{SbH}_3$ का क्वथनांक $\\text{NH}_3$ से भी अधिक!)।\n• **ऑर्थो-नाइट्रोफीनॉल** में अंतः-अणुक H-बंध होने से यह **भाप-वाष्पशील (Steam Volatile)** है, जबकि पैरा-नाइट्रोफीनॉल में अंतरा-अणुक H-बंध से क्वथनांक अधिक होता है।'
  },

  // 32. chem-pblock: p-ब्लॉक के तत्व
  {
    id: 'hi-chem-pblk-01',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-ब्लॉक के तत्व',
    tag: 'Concept',
    front: 'अक्रिय युग्म प्रभाव (Inert Pair Effect) क्या है? इसके कारण $\\text{Tl}^{3+}, \\text{Pb}^{4+}, \\text{Bi}^{5+}$ की ऑक्सीकारक प्रवृत्ति कैसी होती है?',
    back: 'वर्ग में नीचे जाने पर $ns^2$ इलेक्ट्रॉनों के आबंधन में भाग न लेने की प्रवृत्ति (दुर्बल $d/f$ परिरक्षण के कारण) **अक्रिय युग्म प्रभाव** कहलाती है।\n• स्थायित्व क्रम: $\\text{Tl}^+ > \\text{Tl}^{3+}$, $\\quad \\text{Pb}^{2+} > \\text{Pb}^{4+}$, $\\quad \\text{Bi}^{3+} > \\text{Bi}^{5+}$।\n• अतः $\\text{Tl}^{3+}, \\text{PbO}_2 (\\text{Pb}^{4+}), \\text{Bi}^{5+}$ **प्रबल ऑक्सीकारक** हैं, जबकि $\\text{Sn}^{2+}$ प्रबल अपचायक है!\n• $\\text{PbI}_4$ अस्तित्व में नहीं होता क्योंकि $\\text{Pb}^{4+}$, $\\text{I}^-$ को $\\text{I}_2$ में ऑक्सीकृत कर देता है।'
  },
  {
    id: 'hi-chem-pblk-02',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-ब्लॉक के तत्व',
    tag: 'NCERT Fact',
    front: 'डाइबोरेन ($\\text{B}_2\\text{H}_6$) और बोरिक अम्ल ($\\text{H}_3\\text{BO}_3$) की संरचना व अम्लीय प्रकृति के सबसे महत्वपूर्ण NCERT तथ्य क्या हैं?',
    back: '• **डाइबोरेन ($\\text{B}_2\\text{H}_6$)**: $4$ अंतस्थ $\\text{B–H}$ ($2c\\text{–}2e^-$) एक ही तल में तथा $2$ सेतु $\\text{B–H–B}$ (**केला बंध / $3c\\text{–}2e^-$**) तल के ऊपर-नीचे; दोनों B परमाणु **$sp^3$** संकरित होते हैं।\n• **बोरिक अम्ल ($\\text{H}_3\\text{BO}_3$)**: यह प्रोटॉन दाता नहीं, बल्कि **दुर्बल एकक्षारीय लुईस अम्ल** है ($\\text{B(OH)}_3 + 2\\text{H}_2\\text{O} \\rightleftharpoons [\\text{B(OH)}_4]^- + \\text{H}_3\\text{O}^+$)!'
  },
  {
    id: 'hi-chem-pblk-03',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-ब्लॉक के तत्व',
    tag: 'NCERT Fact',
    front: 'फॉस्फोरस के ऑक्सोअम्लों ($\\text{H}_3\\text{PO}_2, \\text{H}_3\\text{PO}_3, \\text{H}_3\\text{PO}_4$) की क्षारकता (Basicity) और अपचायक गुण का क्रम क्या है?',
    back: 'याद रखें: केवल $\\text{P–OH}$ बंध के H अम्लीय होते हैं, $\\text{P–H}$ बंध अपचायक गुण देते हैं!\n• $\\text{H}_3\\text{PO}_2$ (हाइपोफॉस्फोरस): $1\\text{ (P–OH)}$, $2\\text{ (P–H)}$ $\\Rightarrow$ **एकक्षारीय**, प्रबलतम अपचायक!\n• $\\text{H}_3\\text{PO}_3$ (ऑर्थोफॉस्फोरस): $2\\text{ (P–OH)}$, $1\\text{ (P–H)}$ $\\Rightarrow$ **द्विक्षारीय**, गर्म करने पर असमानुपातन ($\\text{H}_3\\text{PO}_4 + \\text{PH}_3$)।\n• $\\text{H}_3\\text{PO}_4$: $3\\text{ (P–OH)}$, $0\\text{ (P–H)}$ $\\Rightarrow$ **त्रिक्षारीय**, अपचायक नहीं।'
  },
  {
    id: 'hi-chem-pblk-04',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-ब्लॉक के तत्व',
    tag: 'NCERT Fact',
    front: 'सल्फर के किस ऑक्सोअम्ल में $\\text{O–O}$ परॉक्साइड बंध, $\\text{S–S}$ बंध और $\\text{S–O–S}$ बंध होता है?',
    back: '• **$\\text{O–O}$ परॉक्साइड बंध**: कैरो अम्ल ($\\text{H}_2\\text{SO}_5$) तथा मार्शल अम्ल ($\\text{H}_2\\text{S}_2\\text{O}_8$) — दोनों में S की ऑक्सीकरण अवस्था **$+6$** होती है (न कि $+8/+7$!)।\n• **$\\text{S–O–S}$ बंध**: ओलियम / पाइरोसल्फ्यूरिक अम्ल ($\\text{H}_2\\text{S}_2\\text{O}_7$)।\n• **$\\text{S–S}$ बंध**: थायोसल्फ्यूरिक अम्ल ($\\text{H}_2\\text{S}_2\\text{O}_3$), डाइथायोनिक अम्ल ($\\text{H}_2\\text{S}_2\\text{O}_6$) और $\\text{S}_4\\text{O}_6^{2-}$।'
  },
  {
    id: 'hi-chem-pblk-05',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-ब्लॉक के तत्व',
    tag: 'NCERT Fact',
    front: 'हैलोजन की बंध वियोजन एन्थैल्पी, $\\text{Cl}_2 + \\text{NaOH}$ अभिक्रियाएँ, तथा जीनॉन फ्लोराइड्स ($\\text{XeF}_2, \\text{XeF}_4, \\text{XeF}_6$) का जल-अपघटन क्या है?',
    back: '• बंध वियोजन ऊर्जा: $\\mathbf{Cl_2 > Br_2 > F_2 > I_2}$ ($\\text{F}_2$ में एकाकी युग्म प्रतिकर्षण के कारण यह $\\text{Br}_2$ से भी कम!)।\n• $\\text{Cl}_2 +$ ठंडा तनु $\\text{NaOH} \\to \\text{NaCl} + \\text{NaOCl}$; गर्म सांद्र $\\text{NaOH} \\to \\text{NaCl} + \\text{NaClO}_3$।\n• जीनॉन जल-अपघटन: $\\text{XeF}_6 + 3\\text{H}_2\\text{O} \\to \\text{XeO}_3$ (पिरामिडीय, विस्फोटक) $+ 6\\text{HF}$; आंशिक जल-अपघटन से $\\text{XeOF}_4$ (वर्ग पिरामिडीय) और $\\text{XeO}_2\\text{F}_2$ (सी-सॉ) बनते हैं।'
  },

  // 33. chem-dfblock: d एवं f-ब्लॉक के तत्व
  {
    id: 'hi-chem-df-01',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd एवं f-ब्लॉक के तत्व',
    tag: 'NCERT Fact',
    front: '$3d$ श्रेणी में किन तत्वों के इलेक्ट्रॉनिक विन्यास अपवाद हैं और $E^\\circ(M^{2+}/M)$ केवल किस तत्व के लिए धनात्मक होता है?',
    back: '• विन्यास अपवाद: $\\text{Cr}\\,(Z=24): [\\text{Ar}]3d^5 4s^1$ और $\\text{Cu}\\,(Z=29): [\\text{Ar}]3d^{10} 4s^1$ (अधिक विनिमय ऊर्जा एवं सममिति)।\n• पूरी $3d$ श्रेणी में **केवल कॉपर ($\\text{Cu}$)** का $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0.34\\text{ V}$ धनात्मक होता है (उच्च कणन व आयनन एन्थैल्पी की भरपाई जलयोजन एन्थैल्पी नहीं कर पाती), इसलिए $\\text{Cu}$ तनु अम्लों से $\\text{H}_2$ मुक्त नहीं करता!'
  },
  {
    id: 'hi-chem-df-02',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd एवं f-ब्लॉक के तत्व',
    tag: 'Reaction',
    front: '$\\text{KMnO}_4$ की $\\text{I}^-$ (आयोडाइड) के साथ (i) अम्लीय माध्यम और (ii) उदासीन/दुर्बल क्षारीय माध्यम में उत्पाद क्या बनते हैं? (प्रसिद्ध JEE प्रश्न!)',
    back: '• **अम्लीय माध्यम** में: $\\text{MnO}_4^- + \\text{I}^- \\xrightarrow{\\text{H}^+} \\text{Mn}^{2+} + \\mathbf{I_2}$ (आयोडीन मुक्त होती है)।\n• **उदासीन / दुर्बल क्षारीय माध्यम** में: $\\text{MnO}_4^- + \\text{I}^- \\xrightarrow{\\text{H}_2\\text{O}} \\text{MnO}_2 + \\mathbf{IO_3^-}$ (आयोडेट बनता है!)।\n• क्षारीय माध्यम में $\\text{S}_2\\text{O}_3^{2-} \\to \\text{SO}_4^{2-}$ में ऑक्सीकृत होता है।'
  },
  {
    id: 'hi-chem-df-03',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd एवं f-ब्लॉक के तत्व',
    tag: 'Concept',
    front: 'क्रोमेट ($\\text{CrO}_4^{2-}$) और डाइक्रोमेट ($\\text{Cr}_2\\text{O}_7^{2-}$) का pH-आधारित अंतररूपांतरण तथा इनकी संरचना व रंग का कारण क्या है?',
    back: '$$2\\text{CrO}_4^{2-}\\text{ (पीला)} + 2\\text{H}^+ \\rightleftharpoons \\text{Cr}_2\\text{O}_7^{2-}\\text{ (नारंगी)} + \\text{H}_2\\text{O}$$\n• अम्ल डालने पर **नारंगी**, क्षार डालने पर **पीला**!\n• $\\text{Cr}_2\\text{O}_7^{2-}$ में $6$ समतुल्य अंतस्थ $\\text{Cr–O}$ बंध और $1$ सेतु $\\text{Cr–O–Cr}$ बंध ($126^\\circ$) होता है।\n• $\\text{MnO}_4^-$ (बैंगनी), $\\text{CrO}_4^{2-}, \\text{Cr}_2\\text{O}_7^{2-}$ सभी $d^0$ होने के बावजूद **आवेश स्थानांतरण (LMCT)** के कारण गहरे रंग के होते हैं!'
  },
  {
    id: 'hi-chem-df-04',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd एवं f-ब्लॉक के तत्व',
    tag: 'NCERT Fact',
    front: 'लैंथेनॉयड्स ($4f$) की सामान्य ऑक्सीकरण अवस्था क्या है? कौन से प्रमुख आयन $+2$ और $+4$ अवस्था दर्शाते हैं और क्यों?',
    back: '• सबसे सामान्य ऑक्सीकरण अवस्था: **$+3$**।\n• **$+4$ अवस्था**: $\\text{Ce}^{4+}$ ($4f^0$, प्रबल ऑक्सीकारक, $E^\\circ = +1.74\\text{ V}$) और $\\text{Tb}^{4+}$ ($4f^7$)।\n• **$+2$ अवस्था**: $\\text{Eu}^{2+}$ ($4f^7$, प्रबल अपचायक) और $\\text{Yb}^{2+}$ ($4f^{14}$)।\n• क्षारीयता क्रम: लैंथेनॉयड संकुचन के कारण $\\text{La(OH)}_3$ सर्वाधिक क्षारीय तथा $\\text{Lu(OH)}_3$ न्यूनतम क्षारीय होता है।\n• **मिश धातु (Mischmetall)**: $\\sim 95\\%$ लैंथेनॉयड $+ \\sim 5\\%$ Fe।'
  },
  {
    id: 'hi-chem-df-05',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd एवं f-ब्लॉक के तत्व',
    tag: 'JEE Trap',
    front: '$\\text{Cr}^{2+}$ और $\\text{Mn}^{3+}$ दोनों का $3d^4$ विन्यास है, फिर भी $\\text{Cr}^{2+}$ अपचायक और $\\text{Mn}^{3+}$ ऑक्सीकारक क्यों है?',
    back: '• $\\text{Cr}^{2+} (d^4) \\to \\text{Cr}^{3+} (d^3)$: जल में अष्टफलकीय $t_{2g}^3$ अर्धपूरित होने के कारण $\\text{Cr}^{3+}$ अत्यधिक स्थायी है $\\Rightarrow \\text{Cr}^{2+}$ **प्रबल अपचायक** है।\n• $\\text{Mn}^{3+} (d^4) \\to \\text{Mn}^{2+} (d^5)$: $d^5$ अर्धपूरित विन्यास अत्यधिक स्थायी होने के कारण $\\text{Mn}^{3+}$ **प्रबल ऑक्सीकारक** है।\n• $\\text{Zn, Cd, Hg}$ ($d^{10}$ पूर्ण पूरित) को संक्रमण तत्व नहीं माना जाता।'
  },

  // 34. chem-coordination: उपसहसंयोजन यौगिक
  {
    id: 'hi-chem-coord-01',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'उपसहसंयोजन यौगिक',
    tag: 'Diagram',
    front: 'क्रिस्टल क्षेत्र विपाटन (CFT) में अष्टफलकीय ($\\Delta_o$) और चतुष्फलकीय ($\\Delta_t$) विपाटन ऊर्जाओं का संबंध तथा CFSE का सूत्र क्या है?',
    back: '• अष्टफलकीय: $t_{2g}$ ($-0.4\\Delta_o$ नीचे), $e_g$ ($+0.6\\Delta_o$ ऊपर); $\\text{CFSE} = (-0.4 n_{t_{2g}} + 0.6 n_{e_g})\\Delta_o + n_p P$।\n• चतुष्फलकीय (विपरीत): $e$ ($-0.6\\Delta_t$ नीचे), $t_2$ ($+0.4\\Delta_t$ ऊपर); $\\Delta_t = \\frac{4}{9}\\Delta_o$ (अतः चतुष्फलकीय संकुल लगभग सदैव **उच्च प्रचक्रण / High Spin** होते हैं!)।',
    diagram: 'chem-cft-splitting'
  },
  {
    id: 'hi-chem-coord-02',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'उपसहसंयोजन यौगिक',
    tag: 'NCERT Fact',
    front: 'स्पेक्ट्रमी रासायनिक श्रेणी (Spectrochemical Series) के प्रमुख दुर्बल व प्रबल क्षेत्र लिगैंड्स कौन-से हैं? $\\text{Co}^{3+}$ के साथ कौन-सा अपवाद होता है?',
    back: '• **बढ़ती प्रबलता**: $\\text{I}^- < \\text{Br}^- < \\text{SCN}^- < \\text{Cl}^- < \\text{S}^{2-} < \\text{F}^- < \\text{OH}^- < \\text{C}_2\\text{O}_4^{2-} < \\text{H}_2\\text{O} < \\text{NCS}^- < \\text{edta}^{4-} < \\text{NH}_3 < \\text{en} < \\text{CN}^- < \\text{CO}$।\n• **JEE Trap ($\\text{Co}^{3+}$)**: $\\text{Co}^{3+}$ ($3d^6$) के साथ $\\text{H}_2\\text{O}$ और $\\text{C}_2\\text{O}_4^{2-}$ भी **प्रबल क्षेत्र** (युग्मन कराते हैं, प्रतिचुंबकीय $d^2sp^3$!) की तरह कार्य करते हैं; केवल $[\\text{CoF}_6]^{3-}$ उच्च प्रचक्रण ($sp^3d^2$, $4$ अयुग्मित $e^-$) होता है!'
  },
  {
    id: 'hi-chem-coord-03',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'उपसहसंयोजन यौगिक',
    tag: 'JEE Trap',
    front: 'निकल ($\\text{Ni}^{2+}, d^8$) के प्रमुख संकुलों $[\\text{Ni(CO)}_4]$, $[\\text{Ni(CN)}_4]^{2-}$ और $[\\text{NiCl}_4]^{2-}$ के संकरण, ज्यामिति और चुंबकत्व की तुलना करें।',
    back: '• $[\\text{Ni(CO)}_4]$ ($\\text{Ni}^0, 3d^{10}$): **$sp^3$**, चतुष्फलकीय, **प्रतिचुंबकीय** ($n=0$)।\n• $[\\text{Ni(CN)}_4]^{2-}$ ($\\text{Ni}^{2+}, d^8$, प्रबल लिगैंड): **$dsp^2$**, वर्ग समतलीय, **प्रतिचुंबकीय** ($n=0$)।\n• $[\\text{NiCl}_4]^{2-}$ ($\\text{Ni}^{2+}, d^8$, दुर्बल लिगैंड): **$sp^3$**, चतुष्फलकीय, **अनुचुंबकीय** ($n=2, \\mu = 2.83\\text{ BM}$)।'
  },
  {
    id: 'hi-chem-coord-04',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'उपसहसंयोजन यौगिक',
    tag: 'Shortcut',
    front: 'अष्टफलकीय संकुलों में ज्यामितीय (GI) और प्रकाशिक (OI) समावयवता की सबसे तेज संख्या-सारणी क्या है?',
    back: '• $MA_4B_2$: 2 GI (cis/trans), 0 OI।\n• $MA_3B_3$: 2 GI (**fac** एवं **mer**), 0 OI।\n• $[M(AA)_3]$ (जैसे $[\\text{Co(en)}_3]^{3+}$): 0 GI, **2 OI** ($d, l$)।\n• $[M(AA)_2B_2]$ (जैसे $[\\text{Co(en)}_2\\text{Cl}_2]^+$): 2 GI (cis प्रकाशिक सक्रिय $\\to d,l$; trans प्रकाशिक अक्रिय) $\\Rightarrow$ कुल **3 त्रिविम समावयवी**।\n• $Mabcdef$: **15 GI** और कुल **30 त्रिविम समावयवी**!'
  },
  {
    id: 'hi-chem-coord-05',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'उपसहसंयोजन यौगिक',
    tag: 'Concept',
    front: 'धातु कार्बोनिल में सहक्रियाशील आबंधन (Synergic Bonding) का $\\text{C–O}$ तथा $\\text{M–C}$ बंध लंबाई पर क्या प्रभाव पड़ता है?',
    back: 'धातु के भरे $d$-कक्षक से $\\text{CO}$ के रिक्त $\\pi^*$ (प्रतिआबंधी) कक्षक में पश्च-दान ($\\pi$-back bonding) होता है:\n• इससे **$\\text{M–C}$ बंध प्रबल (छोटा)** होता है और **$\\text{C–O}$ बंध दुर्बल (लंबा)** हो जाता है!\n• धातु पर ऋणावेश बढ़ने से पश्च-आबंधन बढ़ता है $\\Rightarrow$ $\\text{C–O}$ बंध कोटि क्रम: $[\\text{Mn(CO)}_6]^+ > [\\text{Cr(CO)}_6] > [\\text{V(CO)}_6]^-$।'
  },

  // 35. chem-salt: प्रायोगिक रसायन एवं लवण विश्लेषण
  {
    id: 'hi-chem-salt-01',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'प्रायोगिक रसायन एवं लवण विश्लेषण',
    tag: 'NCERT Fact',
    front: 'धनायन गुणात्मक विश्लेषण (Cation Salt Analysis) के वर्ग I से VI तक के समूह अभिकर्मक (Group Reagents) कौन-से हैं?',
    back: '• **वर्ग I** ($\\text{Pb}^{2+}, \\text{Ag}^+, \\text{Hg}_2^{2+}$): तनु $\\text{HCl}$ (क्लोराइड अवक्षेप)।\n• **वर्ग II** ($\\text{Pb}^{2+}, \\text{Cu}^{2+}, \\text{Cd}^{2+}, \\text{Bi}^{3+}, \\text{As}^{3+}, \\text{Sb}^{3+}, \\text{Sn}^{2+}$): तनु $\\text{HCl} + \\text{H}_2\\text{S}$ (सल्फाइड)।\n• **वर्ग III** ($\\text{Fe}^{3+}, \\text{Al}^{3+}, \\text{Cr}^{3+}$): $\\text{NH}_4\\text{Cl} + \\text{NH}_4\\text{OH}$ (हाइड्रॉक्साइड)।\n• **वर्ग IV** ($\\text{Zn}^{2+}, \\text{Mn}^{2+}, \\text{Co}^{2+}, \\text{Ni}^{2+}$): $\\text{NH}_4\\text{OH} + \\text{H}_2\\text{S}$।\n• **वर्ग V** ($\\text{Ba}^{2+}, \\text{Sr}^{2+}, \\text{Ca}^{2+}$): $\\text{NH}_4\\text{Cl} + \\text{NH}_4\\text{OH} + (\\text{NH}_4)_2\\text{CO}_3$।'
  },
  {
    id: 'hi-chem-salt-02',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'प्रायोगिक रसायन एवं लवण विश्लेषण',
    tag: 'Reaction',
    front: 'ब्राउन रिंग परीक्षण ($\\text{NO}_3^-$) और क्रोमिल क्लोराइड परीक्षण ($\\text{Cl}^-$) के संकुल सूत्र व अपवाद क्या हैं?',
    back: '• **ब्राउन रिंग** ($\\text{NO}_3^-$ + ताजा $\\text{FeSO}_4$ + सांद्र $\\text{H}_2\\text{SO}_4$): संकुल **$[\\text{Fe(H}_2\\text{O)}_5\\text{NO}]^{2+}$** (इसमें $\\text{Fe}$ की ऑक्सीकरण अवस्था **$+1$** और $\\text{NO}^+$ होता है; $3$ अयुग्मित $e^-$!)।\n• **क्रोमिल क्लोराइड** ($\\text{Cl}^- + \\text{K}_2\\text{Cr}_2\\text{O}_7 +$ सांद्र $\\text{H}_2\\text{SO}_4$): नारंगी-लाल वाष्प **$\\text{CrO}_2\\text{Cl}_2$** बनती है।\n• **अपवाद**: सहसंयोजक क्लोराइड जैसे $\\text{AgCl}, \\text{PbCl}_2, \\text{HgCl}_2, \\text{Hg}_2\\text{Cl}_2$ यह परीक्षण **नहीं** देते!'
  },
  {
    id: 'hi-chem-salt-03',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'प्रायोगिक रसायन एवं लवण विश्लेषण',
    tag: 'NCERT Fact',
    front: 'प्रमुख धनायनों के पुष्टिकारक रंगीन परीक्षण ($\\text{Fe}^{3+}, \\text{Ni}^{2+}, \\text{Cu}^{2+}, \\text{NH}_4^+$) कौन-से हैं?',
    back: '• $\\text{Fe}^{3+} + \\text{K}_4[\\text{Fe(CN)}_6] \\to \\text{Fe}_4[\\text{Fe(CN)}_6]_3$ (**प्रशियन नीला**); $\\text{Fe}^{3+} + \\text{SCN}^- \\to [\\text{Fe(SCN)(H}_2\\text{O)}_5]^{2+}$ (**रक्त जैसा लाल**)।\n• $\\text{Ni}^{2+} + \\text{DMG} + \\text{NH}_4\\text{OH} \\to [\\text{Ni(DMG)}_2]$ (**चमकदार गुलाबी-लाल** अवक्षेप)।\n• $\\text{Cu}^{2+} + \\text{K}_4[\\text{Fe(CN)}_6] \\to \\text{Cu}_2[\\text{Fe(CN)}_6]$ (**चॉकलेट भूरा**); आधिक्य $\\text{NH}_3$ में गहरा नीला $[\\text{Cu(NH}_3)_4]^{2+}$।\n• $\\text{NH}_4^+ +$ नेस्लर अभिकर्मक ($\\text{K}_2\\text{HgI}_4 + \\text{KOH}$) $\\to$ **भूरा अवक्षेप** (मिलन के क्षार का आयोडाइड)।'
  },
  {
    id: 'hi-chem-salt-04',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'प्रायोगिक रसायन एवं लवण विश्लेषण',
    tag: 'NCERT Fact',
    front: 'ज्वाला परीक्षण (Flame Test) के रंग तथा सल्फाइड अवक्षेपों ($\\text{ZnS}, \\text{MnS}, \\text{CdS}, \\text{Sb}_2\\text{S}_3$) के विशेष रंग क्या हैं?',
    back: '• **ज्वाला रंग**: $\\text{Ca}^{2+}$ (ईंट जैसा लाल), $\\text{Sr}^{2+}$ (किरमिजी लाल), $\\text{Ba}^{2+}$ (सेब जैसा हरा), $\\text{Cu}^{2+}$ (नीला-हरा), $\\text{Na}^+$ (सुनहरा पीला), $\\text{K}^+$ (बैंगनी/lilac)।\n• **रंगीन सल्फाइड**: $\\text{ZnS}$ (सफेद), $\\text{MnS}$ (हल्का गुलाबी/बफ), $\\text{CdS}$ व $\\text{As}_2\\text{S}_3$ (पीला), $\\text{Sb}_2\\text{S}_3$ (नारंगी), $\\text{CuS}, \\text{PbS}, \\text{NiS}, \\text{CoS}$ (काला)।'
  },
  {
    id: 'hi-chem-salt-05',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'प्रायोगिक रसायन एवं लवण विश्लेषण',
    tag: 'Reaction',
    front: 'लैसैन निष्कर्ष (Lassaigne’s Test) में नाइट्रोजन, सल्फर और दोनों ($\\text{N} + \\text{S}$) एक साथ होने पर क्या बनता है?',
    back: '• केवल $\\text{N}$: $\\text{NaCN} + \\text{FeSO}_4 + \\text{FeCl}_3 \\to \\text{Fe}_4[\\text{Fe(CN)}_6]_3$ (**प्रशियन नीला**)।\n• केवल $\\text{S}$: $\\text{Na}_2\\text{S} + \\text{Na}_2[\\text{Fe(CN)}_5\\text{NO}]$ (सोडियम नाइट्रोप्रुसाइड) $\\to \\text{Na}_4[\\text{Fe(CN)}_5\\text{NOS}]$ (**बैंगनी रंग**)।\n• **$\\text{N}$ और $\\text{S}$ दोनों साथ हों** (जैसे थायोयूरिया): $\\text{NaSCN}$ बनता है जो $\\text{Fe}^{3+}$ के साथ **रक्त-लाल रंग** $[\\text{Fe(SCN)}]^{2+}$ देता है! (आधिक्य $\\text{Na}$ लेने पर $\\text{NaSCN}$ टूटकर $\\text{NaCN} + \\text{Na}_2\\text{S}$ दे देता है।)'
  },

  // 36. chem-goc: सामान्य कार्बनिक रसायन (GOC) एवं समावयवता
  {
    id: 'hi-chem-goc-01',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'सामान्य कार्बनिक रसायन (GOC) एवं समावयवता',
    tag: 'Concept',
    front: 'हकल नियम (Huckel’s Rule) के अनुसार ऐरोमैटिक, प्रति-ऐरोमैटिक (Anti-aromatic) और अनैरोमैटिक यौगिकों की पहचान कैसे करें?',
    back: 'चक्रीय, समतलीय तथा पूर्ण संयुग्मित तंत्र के लिए:\n• **ऐरोमैटिक**: $(4n + 2)\\,\\pi\\,e^-$ ($2, 6, 10, 14\\dots$) — अत्यधिक स्थायी (उदा. बेंजीन, साइक्लोप्रोपेनाइल धनायन, साइक्लोपेंटाडाईनाइल ऋणायन, ट्रोपिलियम धनायन, पिरोल, फ्यूरान)।\n• **प्रति-ऐरोमैटिक**: $4n\\,\\pi\\,e^-$ ($4, 8, 12\\dots$) — अत्यधिक अस्थायी (उदा. साइक्लोब्यूटाडाईन, साइक्लोपेंटाडाईनाइल धनायन)।\n• **अनैरोमैटिक**: असमतलीय या असंतत संयुग्मन (उदा. साइक्लोऑक्टाटेट्राईन — टब आकृति!)।'
  },
  {
    id: 'hi-chem-goc-02',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'सामान्य कार्बनिक रसायन (GOC) एवं समावयवता',
    tag: 'JEE Trap',
    front: 'कार्बधनायन (Carbocation) के स्थायित्व का सबसे बड़ा अपवाद और पुनर्विन्यास (Rearrangement) का क्रम क्या है?',
    back: '• सामान्य क्रम: अनुनाद $>$ अतिसंयुग्मन ($\\alpha$-H) $>$ प्रेरणिक ($+I$)।\n• **असाधारण स्थायित्व**: साइक्लोप्रोपिलमेथिल कार्बधनायन $(\\text{c-Pr})_3\\text{C}^+$ ($\\text{dancing resonance}$ के कारण बेंजाइल और ट्राइफेनिलमेथिल से भी अधिक स्थायी!) तथा ट्रोपिलियम धनायन।\n• **हाइड्राइड/मेथिल शिफ्ट** में प्रवासन प्रवृत्ति: $\\text{H} > \\text{Ph} > 3^\\circ > 2^\\circ > 1^\\circ$ (वलय प्रसार $3\\to 4, 4\\to 5, 5\\to 6$ सदस्यी वलय के लिए अत्यधिक अनुकूल)।'
  },
  {
    id: 'hi-chem-goc-03',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'सामान्य कार्बनिक रसायन (GOC) एवं समावयवता',
    tag: 'JEE Trap',
    front: 'अम्लीय सामर्थ्य के 3 सबसे प्रसिद्ध JEE क्रम: (i) ऑर्थो-प्रभाव (बेंजोइक अम्ल), (ii) नाइट्रोफीनॉल, और (iii) $\\text{NaHCO}_3$ परीक्षण कौन देता है?',
    back: '• **ऑर्थो-प्रभाव (SIR)**: लगभग हर ऑर्थो-प्रतिस्थापित बेंजोइक अम्ल, बेंजोइक अम्ल से प्रबल होता है ($o\\text{-टॉलुइक} > \\text{बेंजोइक} > m > p$)।\n• **नाइट्रोफीनॉल अम्लता**: $\\mathbf{p\\text{-नाइट्रो} > o\\text{-नाइट्रो} > m\\text{-नाइट्रो} > \\text{फीनॉल}}$ ($o$-नाइट्रो में अंतः-अणुक H-बंध $\\text{H}^+$ निकलने को थोड़ा रोकता है!)।\n• **$\\text{NaHCO}_3$ से $\\text{CO}_2$ गैस**: वे सभी अम्ल जो $\\text{H}_2\\text{CO}_3$ से प्रबल हैं — कार्बोक्सिलिक अम्ल, सल्फोनिक अम्ल, पिक्रिक अम्ल, स्क्वैरिक अम्ल (सामान्य फीनॉल **नहीं** देता!)।'
  },
  {
    id: 'hi-chem-goc-04',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'सामान्य कार्बनिक रसायन (GOC) एवं समावयवता',
    tag: 'Shortcut',
    front: 'त्रिविम समावयवियों (Stereoisomers) की संख्या का सूत्र (असममित तथा सममित अणुओं के लिए) और मेसो यौगिक की शर्त क्या है?',
    back: 'यदि किरल केंद्र $= n$:\n• **असममित अणु**: कुल त्रिविम समावयवी $= 2^n$ (सभी प्रकाशिक सक्रिय)।\n• **सममित अणु ($n$ सम)**: सक्रिय $a = 2^{n-1}$, मेसो $m = 2^{(n/2)-1}$, कुल $= a + m$।\n• **सममित अणु ($n$ विषम)**: $a = 2^{n-1} - 2^{(n-1)/2}$, $m = 2^{(n-1)/2}$, कुल $= 2^{n-1}$।\n• **मेसो यौगिक**: किरल केंद्र हों + सममिति तल (POS) या केंद्र (COS) हो $\\Rightarrow$ आंतरिक प्रतिकार से प्रकाशिक अक्रिय!'
  },
  {
    id: 'hi-chem-goc-05',
    chapterId: 'chem-goc',
    subject: 'chemistry',
    chapter: 'सामान्य कार्बनिक रसायन (GOC) एवं समावयवता',
    tag: 'Concept',
    front: 'चलावयवता (Tautomerism) में ईनॉल (Enol) सामग्री कब अधिकतम होती है? संरूपण (Conformation) में गौश (Gauche) रूप कब स्टैगर्ड से अधिक स्थायी होता है?',
    back: '• **ईनॉल सामग्री $\\uparrow$**: सक्रिय मेथिलीन ($\\beta$-डाइकीटोन जैसे एसिटाइलएसीटोन में $\\sim 76\\%$ ईनॉल — संयुग्मन + अंतः-अणुक H-बंध) तथा जहाँ ईनॉल **ऐरोमैटिक** हो (फीनॉल $\\sim 100\\%$ ईनॉल!)।\n• **गौश प्रभाव**: एथिलीन ग्लाइकॉल ($\\text{HO–CH}_2\\text{–CH}_2\\text{–OH}$) व $2$-फ्लोरोएथेनॉल में अंतः-अणुक H-बंध के कारण **गौश (Gauche)** संरूपण एंटी (Anti) से अधिक स्थायी होता है!'
  },

  // 37. chem-hydrocarbons: हाइड्रोकार्बन
  {
    id: 'hi-chem-hc-01',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'हाइड्रोकार्बन',
    tag: 'Reaction',
    front: 'ऐल्कीन के जलयोजन की तीनों विधियों — (1) $\\text{H}_3\\text{O}^+$, (2) ऑक्सीमर्क्यूरेशन-डिमर्क्यूरेशन (OMDM), (3) हाइड्रोबोरेशन-ऑक्सीकरण (HBO) की तुलना करें।',
    back: '1. **अम्ल-उत्प्रेरित ($\\text{H}_2\\text{O/H}^+$)**: मार्कोवनिकोफ योग, **कार्बधनायन पुनर्विन्यास होता है**!\n2. **OMDM ($\\text{Hg(OAc)}_2/\\text{H}_2\\text{O}; \\text{NaBH}_4$)**: मार्कोवनिकोफ योग, **कोई पुनर्विन्यास नहीं**!\n3. **HBO ($\\text{BH}_3/\\text{THF}; \\text{H}_2\\text{O}_2/\\text{OH}^-$)**: **प्रति-मार्कोवनिकोफ** योग, **सिन-योग (Syn)**, कोई पुनर्विन्यास नहीं!'
  },
  {
    id: 'hi-chem-hc-02',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'हाइड्रोकार्बन',
    tag: 'Reaction',
    front: 'ओजोनी अपघटन (Ozonolysis) में अपचायक ($\\text{Zn/H}_2\\text{O}$) बनाम ऑक्सीकारक ($\\text{H}_2\\text{O}_2$) उत्पाद बनाने की सबसे तेज ट्रिक क्या है?',
    back: '• **ट्रिक**: $\\text{C=C}$ द्विबंध को बीच से काटें और दोनों सिरों पर $=\\text{O}$ लगा दें!\n• **अपचायक ($\\text{O}_3, \\text{Zn/H}_2\\text{O}$ या $\\text{Me}_2\\text{S}$)**: ऐल्डिहाइड व कीटोन वहीं रुक जाते हैं।\n• **ऑक्सीकारक ($\\text{O}_3, \\text{H}_2\\text{O}_2$)**: बना हुआ ऐल्डिहाइड आगे ऑक्सीकृत होकर **कार्बोक्सिलिक अम्ल** बना देता है (और $\\text{HCHO} \\to \\text{CO}_2 + \\text{H}_2\\text{O}$)।'
  },
  {
    id: 'hi-chem-hc-03',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'हाइड्रोकार्बन',
    tag: 'Reaction',
    front: 'ऐल्काइन के आंशिक अपचयन से cis-ऐल्कीन और trans-ऐल्कीन कैसे बनाते हैं? तथा ऐल्काइन के जलयोजन का उत्पाद क्या होता है?',
    back: '• **cis-ऐल्कीन**: लिंड्लार उत्प्रेरक ($\\text{H}_2, \\text{Pd/BaSO}_4 + \\text{क्विनोलीन/S}$) — सिन-योग।\n• **trans-ऐल्कीन**: बर्च अपचयन ($\\text{Na/द्रव NH}_3$) — एंटी-योग।\n• **ऐल्काइन जलयोजन** ($\\text{HgSO}_4/\\text{H}_2\\text{SO}_4$): $\\text{HC}\\equiv\\text{CH} \\to \\text{CH}_3\\text{CHO}$ (केवल एथाइन ऐल्डिहाइड देता है, बाकी सभी ऐल्काइन **कीटोन** देते हैं!)।'
  },
  {
    id: 'hi-chem-hc-04',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'हाइड्रोकार्बन',
    tag: 'JEE Trap',
    front: 'इलेक्ट्रॉनरागी ऐरोमैटिक प्रतिस्थापन (EAS) में हैलोजन ($\\text{-Cl, -Br}$) विशेष क्यों हैं? फ्रीडेल-क्राफ्ट्स अभिक्रिया किन यौगिकों के साथ **नहीं** होती?',
    back: '• **हैलोजन ($-\\text{X}$)**: प्रबल $-I$ के कारण **विसक्रियक (Deactivating)** हैं, किंतु $+M$ के कारण **ऑर्थो-पैरा निर्देशी** होते हैं!\n• **फ्रीडेल-क्राफ्ट्स नहीं होती**:\n  1. प्रबल विसक्रियित वलय (जैसे **नाइट्रोबेंजीन**, $\\text{-CN, -SO}_3\\text{H}$) के साथ।\n  2. **ऐनिलीन** के साथ (क्योंकि $-\\text{NH}_2$ लुईस अम्ल $\\text{AlCl}_3$ के साथ लवण बनाकर प्रबल विसक्रियक $-\\text{NH}_2^+\\text{AlCl}_3^-$ बन जाता है!)।\n• फ्रीडेल-क्राफ्ट्स ऐल्किलीकरण में कार्बधनायन पुनर्विन्यास होता है, ऐसिलीकरण में **नहीं**!'
  },
  {
    id: 'hi-chem-hc-05',
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    chapter: 'हाइड्रोकार्बन',
    tag: 'JEE Trap',
    front: 'खराश (परॉक्साइड) प्रभाव केवल किस $\\text{HX}$ के साथ काम करता है? तथा $\\text{Br}_2/\\text{CCl}_4$ व तनु ठंडे $\\text{KMnO}_4$ (बेयर अभिकर्मक) की त्रिविम रसायन क्या है?',
    back: '• **परॉक्साइड प्रभाव (प्रति-मार्कोवनिकोफ मुक्त मूलक योग)**: **केवल $\\text{HBr}$** के साथ काम करता है ($\\text{HCl}$ या $\\text{HI}$ के साथ नहीं — ऊष्मागतिकी कारण से!)।\n• $\\text{Br}_2/\\text{CCl}_4$: **एंटी-योग** (cis-2-ब्यूटीन $\\to$ रेसेमिक मिश्रण; trans-2-ब्यूटीन $\\to$ मेसो)।\n• ठंडा तनु क्षारीय $\\text{KMnO}_4$ (बेयर) या $\\text{OsO}_4$: **सिन-डाइहाइड्रॉक्सिलीकरण** (cis $\\to$ मेसो; trans $\\to$ रेसेमिक — ट्रिक: **CAR / TAM** vs **CSM / TAR**)।'
  },

  // 38. chem-haloalkanes: हैलोऐल्केन एवं हैलोऐरीन
  {
    id: 'hi-chem-halo-01',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'हैलोऐल्केन एवं हैलोऐरीन',
    tag: 'Graph',
    front: '$\\text{S}_\\text{N}1$ और $\\text{S}_\\text{N}2$ अभिक्रियाओं के वेग नियम, क्रियाशीलता क्रम, विलायक और त्रिविम रसायन की तुलना करें।',
    back: '• **$\\text{S}_\\text{N}1$** (2 चरण, कार्बधनायन मध्यवर्ती): वेग $= k[\\text{RX}]$; क्रम $3^\\circ > 2^\\circ > 1^\\circ$ (ऐलिल/बेंजाइल बहुत तेज); ध्रुवीय प्रोटिक विलायक; **रेसेमीकरण** (+ आंशिक प्रतिलोमन)।\n• **$\\text{S}_\\text{N}2$** (1 चरण, 1 संक्रमण अवस्था): वेग $= k[\\text{RX}][\\text{Nu}^-]$; क्रम $\\text{CH}_3\\text{X} > 1^\\circ > 2^\\circ \\gg 3^\\circ$; ध्रुवीय अप्रोटिक विलायक (DMSO, DMF, एसीटोन); **100% वाल्डेन प्रतिलोमन (Inversion)**।',
    diagram: 'chem-sn1-sn2'
  },
  {
    id: 'hi-chem-halo-02',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'हैलोऐल्केन एवं हैलोऐरीन',
    tag: 'Reaction',
    front: 'उभयदंती नाभिकरागियों ($\\text{KCN}$ बनाम $\\text{AgCN}$, तथा $\\text{KNO}_2$ बनाम $\\text{AgNO}_2$) के साथ $\\text{R–X}$ के मुख्य उत्पाद क्या बनते हैं?',
    back: '• $\\text{R–X} + \\text{KCN}$ (आयनिक) $\\to \\mathbf{R\\text{–}CN}$ (ऐल्किल सायनाइड, C से आक्रमण)\n• $\\text{R–X} + \\text{AgCN}$ (सहसंयोजक) $\\to \\mathbf{R\\text{–}NC}$ (आइसोसायनाइड, N के एकाकी युग्म से आक्रमण)\n• $\\text{R–X} + \\text{KNO}_2 \\to \\mathbf{R\\text{–}O\\text{–}N=O}$ (ऐल्किल नाइट्राइट)\n• $\\text{R–X} + \\text{AgNO}_2 \\to \\mathbf{R\\text{–}NO_2}$ (नाइट्रोऐल्केन)।'
  },
  {
    id: 'hi-chem-halo-03',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'हैलोऐल्केन एवं हैलोऐरीन',
    tag: 'Reaction',
    front: 'फिंकेलस्टाइन, स्वार्ट्स, डार्जेन ($\\text{SOCl}_2$) और वुर्ट्ज-फिटिग अभिक्रियाओं के अभिकर्मक व विशेषताएँ क्या हैं?',
    back: '• **फिंकेलस्टाइन**: $\\text{R–Cl/Br} + \\text{NaI} \\xrightarrow{\\text{शुष्क एसीटोन}} \\text{R–I} + \\text{NaCl}\\downarrow$ ($\\text{S}_\\text{N}2$)।\n• **स्वार्ट्स**: $\\text{R–Br/Cl} + \\text{AgF / Hg}_2\\text{F}_2 / \\text{SbF}_3 \\to \\text{R–F}$।\n• **डार्जेन**: $\\text{R–OH} + \\text{SOCl}_2 \\to \\text{R–Cl} + \\text{SO}_2\\uparrow + \\text{HCl}\\uparrow$ (बिना पिरिडीन के $\\text{S}_\\text{N}i$ **धारण**, पिरिडीन की उपस्थिति में $\\text{S}_\\text{N}2$ **प्रतिलोमन**!)।'
  },
  {
    id: 'hi-chem-halo-04',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'हैलोऐल्केन एवं हैलोऐरीन',
    tag: 'Concept',
    front: '$\\text{E2}$ विलोपन में सेट्जेफ (Saytzeff) और हॉफमैन (Hofmann) उत्पाद कब-कब मुख्य उत्पाद बनते हैं?',
    back: '• **सेट्जेफ (अधिक प्रतिस्थापित ऐल्कीन)**: छोटे क्षार ($\\text{alc. KOH, EtO}^-$) + अच्छे अवशिष्ट समूह ($\\text{-I, -Br, -Cl}$) के साथ।\n• **हॉफमैन (कम प्रतिस्थापित ऐल्कीन)**:\n  1. स्थूल क्षार (जैसे $t\\text{-BuO}^-\\text{K}^+$) का उपयोग हो, या\n  2. खराब अवशिष्ट समूह (जैसे **$\\text{-F}$**, $-\\text{NR}_3^+$, $-\\text{SR}_2^+$) जुड़ा हो!\n• E2 हमेशा **एंटी-पेरिप्लेनर** विलोपन होता है।'
  },
  {
    id: 'hi-chem-halo-05',
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    chapter: 'हैलोऐल्केन एवं हैलोऐरीन',
    tag: 'JEE Trap',
    front: 'हैलोऐरीन (जैसे क्लोरोबेंजीन) नाभिकरागी प्रतिस्थापन के प्रति कम क्रियाशील क्यों हैं? यह $\\text{S}_\\text{N}\\text{Ar}$ कब आसानी से देते हैं?',
    back: '• कारण: अनुनाद से $\\text{C–Cl}$ में आंशिक द्विबंध लक्षण, $sp^2$ कार्बन, और फेनिल धनायन का अस्थायी होना।\n• **$\\text{S}_\\text{N}\\text{Ar}$ (योग-विलोपन)**: ऑर्थो या पैरा स्थिति पर इलेक्ट्रॉन आकर्षी समूह ($\\text{-NO}_2$) लगाने पर क्रियाशीलता तेजी से बढ़ती है (2,4,6-ट्राइनाइट्रोक्लोरोबेंजीन गुनगुने जल से ही पिक्रिक अम्ल दे देता है!), और हैलोजन क्रम उलट जाता है: **$\\text{Ar–F} > \\text{Ar–Cl} > \\text{Ar–Br} > \\text{Ar–I}$**!'
  },

  // 39. chem-alcohols: ऐल्कोहॉल, फीनॉल एवं ईथर
  {
    id: 'hi-chem-alc-01',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'ऐल्कोहॉल, फीनॉल एवं ईथर',
    tag: 'Reaction',
    front: 'विलियमसन ईथर संश्लेषण (Williamson Synthesis) में $t$-ब्यूटिल मेथिल ईथर बनाने के लिए सही अभिकारक जोड़ा कौन-सा होना चाहिए?',
    back: 'विलियमसन संश्लेषण एक **$\\text{S}_\\text{N}2$** अभिक्रिया है, अतः **हैलाइड हमेशा $1^\\circ$ (या $\\text{CH}_3\\text{X}$)** होना चाहिए और ऐल्कॉक्साइड $3^\\circ$ हो सकता है!\n• सही जोड़ा: $(CH_3)_3\\text{C–O}^-\\text{Na}^+ + \\text{CH}_3\\text{Br} \\to (CH_3)_3\\text{C–O–CH}_3$।\n• यदि $(CH_3)_3\\text{C–Br} + \\text{CH}_3\\text{O}^-$ लिया तो E2 विलोपन से **आइसोब्यूटीन (ऐल्कीन)** बन जाएगा!'
  },
  {
    id: 'hi-chem-alc-02',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'ऐल्कोहॉल, फीनॉल एवं ईथर',
    tag: 'JEE Trap',
    front: 'असममित ईथर ($\\text{R–O–R}\'$) की $\\text{HI}$ (1 समतुल्य) के साथ विदलन क्रियाविधि $\\text{S}_\\text{N}1$ कब और $\\text{S}_\\text{N}2$ कब होती है?',
    back: '• यदि दोनों समूह $1^\\circ/2^\\circ$ हों $\\Rightarrow$ **$\\text{S}_\\text{N}2$**: $\\text{I}^-$ **छोटे** ऐल्किल समूह पर आक्रमण करता है (जैसे $\\text{CH}_3\\text{OC}_2\\text{H}_5 + \\text{HI} \\to \\text{CH}_3\\text{I} + \\text{C}_2\\text{H}_5\\text{OH}$)।\n• यदि कोई एक समूह **$3^\\circ$, बेंजाइल या ऐलिल** हो $\\Rightarrow$ **$\\text{S}_\\text{N}1$**: स्थायी कार्बधनायन बनता है और $\\text{I}^-$ **बड़े ($3^\\circ$/बेंजाइल)** समूह से जुड़ता है!\n• ऐनिसोल ($\\text{Ph–O–CH}_3$) + $\\text{HI}$ सदैव **फीनॉल $+ \\text{CH}_3\\text{I}$** देता है (क्योंकि $\\text{Ph–O}$ बंध में आंशिक द्विबंध होता है)!'
  },
  {
    id: 'hi-chem-alc-03',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'ऐल्कोहॉल, फीनॉल एवं ईथर',
    tag: 'Reaction',
    front: 'राइमर-टीमैन (Reimer-Tiemann) और कोल्बे (Kolbe’s) अभिक्रियाओं के अभिकर्मक, मध्यवर्ती और मुख्य उत्पाद क्या हैं?',
    back: '• **राइमर-टीमैन**: फीनॉल $+ \\text{CHCl}_3 + \\text{aq. NaOH} \\to$ **सैलिसिलैल्डिहाइड** ($o$-हाइड्रॉक्सीबेंजैल्डिहाइड मुख्य)। इसका इलेक्ट्रॉनरागी मध्यवर्ती उदासीन **डाइक्लोरोकार्बीन ($:\\text{CCl}_2$)** है! ($\\text{CCl}_4$ लेने पर सैलिसिलिक अम्ल बनता है।)\n• **कोल्बे अभिक्रिया**: सोडियम फीनॉक्साइड $+ \\text{CO}_2$ (दाब) $\\xrightarrow{\\text{H}^+}$ **सैलिसिलिक अम्ल** (एस्पिरिन का पूर्ववर्ती)।'
  },
  {
    id: 'hi-chem-alc-04',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'ऐल्कोहॉल, फीनॉल एवं ईथर',
    tag: 'NCERT Fact',
    front: 'ल्यूकास परीक्षण (Lucas Test) से $1^\\circ, 2^\\circ, 3^\\circ$ ऐल्कोहॉल की पहचान कैसे करें? तथा PCC, $\\text{CrO}_3$, $\\text{MnO}_2$ के ऑक्सीकरण में क्या अंतर है?',
    back: '• **ल्यूकास अभिकर्मक** (सांद्र $\\text{HCl} +$ निर्जल $\\text{ZnCl}_2$, कार्बधनायन क्रियाविधि): $3^\\circ$/बेंजाइल/ऐलिल तुरंत धुँधलापन; $2^\\circ$ $\\sim 5$ मिनट में; $1^\\circ$ कमरे के ताप पर कोई अभिक्रिया नहीं।\n• **PCC / PDC / $\\text{Cu}, 573\\text{ K}$**: $1^\\circ$ ऐल्कोहॉल को **ऐल्डिहाइड** पर ही रोक देते हैं (जोन्स अभिकर्मक $\\text{CrO}_3/\\text{H}_2\\text{SO}_4$ सीधे अम्ल बनाता है)।\n• **$\\text{MnO}_2$**: केवल ऐलिलिक और बेंजाइलिक ऐल्कोहॉल का चयनात्मक ऑक्सीकरण करता है!'
  },
  {
    id: 'hi-chem-alc-05',
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    chapter: 'ऐल्कोहॉल, फीनॉल एवं ईथर',
    tag: 'Reaction',
    front: 'क्यूमीन विधि से फीनॉल का औद्योगिक निर्माण तथा फीनॉल की $\\text{Br}_2/\\text{H}_2\\text{O}$ बनाम $\\text{Br}_2/\\text{CS}_2$ से अभिक्रिया के उत्पाद क्या हैं?',
    back: '• **क्यूमीन विधि**: आइसोप्रोपिलबेंजीन $+ \\text{O}_2 \\to$ क्यूमीन हाइड्रोपरॉक्साइड $\\xrightarrow{\\text{H}^+/\\text{H}_2\\text{O}}$ **फीनॉल + एसीटोन**।\n• फीनॉल $+ \\text{Br}_2/\\text{H}_2\\text{O}$ (ध्रुवीय माध्यम में फीनॉक्साइड बनता है): **2,4,6-ट्राइब्रोमोफीनॉल** का **सफेद अवक्षेप**!\n• फीनॉल $+ \\text{Br}_2/\\text{CS}_2$ ($273\\text{ K}$): केवल मोनोब्रोमीनीकरण ($p$-ब्रोमोफीनॉल मुख्य)।'
  },

  // 40. chem-carbonyls: ऐल्डिहाइड, कीटोन एवं कार्बोक्सिलिक अम्ल
  {
    id: 'hi-chem-carb-01',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'ऐल्डिहाइड, कीटोन एवं कार्बोक्सिलिक अम्ल',
    tag: 'Reaction',
    front: 'ऐल्डोल संघनन (Aldol) और कैनिज़ारो (Cannizzaro) अभिक्रिया की अनिवार्य शर्तें क्या हैं? अंतः-अणुक व क्रॉस्ड कैनिज़ारो में किसका ऑक्सीकरण होता है?',
    back: '• **ऐल्डोल**: कम से कम एक **$\\alpha$-हाइड्रोजन** अनिवार्य (तनु $\\text{NaOH}$ $\\to \\beta$-हाइड्रॉक्सी कार्बोनिल; गर्म करने पर $\\alpha,\\beta$-असंतृप्त कार्बोनिल)।\n• **कैनिज़ारो**: **कोई $\\alpha$-H न हो** (जैसे $\\text{HCHO}, \\text{PhCHO}, (\\text{CH}_3)_3\\text{CCHO}$) + सांद्र $\\text{NaOH}$ $\\to$ असमानुपातन (1 अम्ल लवण + 1 ऐल्कोहॉल)।\n• **क्रॉस्ड कैनिज़ारो** ($\\text{HCHO} + \\text{PhCHO}$): अधिक क्रियाशील **$\\text{HCHO}$** का सदैव **ऑक्सीकरण ($\\text{HCOO}^-$)** और $\\text{PhCHO}$ का अपचयन ($\\text{PhCH}_2\\text{OH}$) होता है!'
  },
  {
    id: 'hi-chem-carb-02',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'ऐल्डिहाइड, कीटोन एवं कार्बोक्सिलिक अम्ल',
    tag: 'Reaction',
    front: 'आयोडोफॉर्म परीक्षण ($\\text{I}_2 + \\text{NaOH}$, पीला अवक्षेप $\\text{CHI}_3$) कौन से यौगिक देते हैं और कौन से **नहीं** देते?',
    back: '• **देने वाले**: जिनमें $\\text{CH}_3\\text{–CO–}$ (जैसे एसीटोन, एसीटैल्डिहाइड, एसीटोफीनोन) या $\\text{CH}_3\\text{–CH(OH)–}$ (जैसे एथेनॉल, आइसोप्रोपिल ऐल्कोहॉल) समूह हो।\n• **JEE Trap (नहीं देते)**: मेथेनॉल, फॉर्मैल्डिहाइड, प्रोपेन-1-ऑल, **एस्टर ($\\text{CH}_3\\text{COOR}$), ऐसीटिक अम्ल, ऐसीटामाइड** (इनमें $-\\text{OR}/-\\text{NH}_2$ के अनुनाद के कारण नहीं होता)!'
  },
  {
    id: 'hi-chem-carb-03',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'ऐल्डिहाइड, कीटोन एवं कार्बोक्सिलिक अम्ल',
    tag: 'NCERT Fact',
    front: 'टॉलेन अभिकर्मक (रजत दर्पण) और फेहलिंग विलयन (लाल-भूरा $\\text{Cu}_2\\text{O}$) के परीक्षण में क्या महत्वपूर्ण अंतर है?',
    back: '• **टॉलेन अभिकर्मक** ($[\\text{Ag(NH}_3)_2]^+$): ऐलिफैटिक व ऐरोमैटिक **दोनों** ऐल्डिहाइड, फॉर्मिक अम्ल ($\\text{HCOOH}$), $\\alpha$-हाइड्रॉक्सी कीटोन (फ्रक्टोज़ सहित) और हेमीऐसीटल (ग्लूकोज़) देते हैं।\n• **फेहलिंग विलयन**: केवल ऐलिफैटिक ऐल्डिहाइड देते हैं — **बेंजैल्डिहाइड ($\\text{PhCHO}$) फेहलिंग परीक्षण नहीं देता**!'
  },
  {
    id: 'hi-chem-carb-04',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'ऐल्डिहाइड, कीटोन एवं कार्बोक्सिलिक अम्ल',
    tag: 'Reaction',
    front: 'क्लीमेंसन ($\\text{Zn-Hg/HCl}$) और वोल्फ-किश्नर ($\\text{NH}_2\\text{NH}_2/\\text{KOH}$) अपचयन दोनों $>\\text{C=O} \\to >\\text{CH}_2$ करते हैं — कब किसे चुनें?',
    back: '• **क्लीमेंसन (अम्लीय माध्यम)**: यदि अणु में क्षार-संवेदनशील समूह (जैसे एस्टर, हैलाइड) हों; **किंतु** $-\\text{OH}$ या ऐल्कीन होने पर बचें (अम्ल निर्जलीकरण/पुनर्विन्यास करा देगा)।\n• **वोल्फ-किश्नर (क्षारीय माध्यम)**: यदि अणु में अम्ल-संवेदनशील समूह ($-\\text{OH}$, ऐसीटल, ऐल्कीन) हों।\n• (दोनों संवेदनशील हों तो मोजिंगो अपचयन: $\\text{HSCH}_2\\text{CH}_2\\text{SH}$ + रैने Ni)।'
  },
  {
    id: 'hi-chem-carb-05',
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    chapter: 'ऐल्डिहाइड, कीटोन एवं कार्बोक्सिलिक अम्ल',
    tag: 'Reaction',
    front: 'हेल-वोल्हार्ड-जेलिंस्की (HVZ), रोज़ेनमुंड, स्टीफन और डीकार्बोक्सिलीकरण ($\\beta$-कीटो अम्ल) अभिक्रियाएँ क्या हैं?',
    back: '• **HVZ**: $\\alpha$-H युक्त कार्बोक्सिलिक अम्ल $+ \\text{X}_2 / \\text{लाल P} \\to \\alpha$-हैलोकार्बोक्सिलिक अम्ल।\n• **रोज़ेनमुंड**: $\\text{RCOCl} + \\text{H}_2 \\xrightarrow{\\text{Pd/BaSO}_4} \\text{RCHO}$ (फॉर्मैल्डिहाइड इससे नहीं बनता)।\n• **स्टीफन**: $\\text{RCN} + \\text{SnCl}_2/\\text{HCl}; \\text{H}_3\\text{O}^+ \\to \\text{RCHO}$ (या $\\text{DIBAL-H}$ से सीधे एस्टर/नाइट्राइल $\\to$ ऐल्डिहाइड)।\n• **$\\beta$-कीटो अम्ल** व मैलोनिक अम्ल केवल हल्का गर्म करने ($\\Delta$) से ही $\\text{CO}_2$ त्याग देते हैं (चक्रीय 6-सदस्यी TS)!'
  },

  // 41. chem-amines: ऐमीन एवं डाइऐजोनियम लवण
  {
    id: 'hi-chem-amin-01',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'ऐमीन एवं डाइऐजोनियम लवण',
    tag: 'JEE Trap',
    front: 'ऐलिफैटिक ऐमीनों की क्षारीयता का क्रम (i) गैसीय अवस्था में, (ii) जलीय मेथिल ऐमीन में, और (iii) जलीय एथिल ऐमीन में क्या होता है?',
    back: '• **गैसीय अवस्था** (केवल $+I$): $3^\\circ > 2^\\circ > 1^\\circ > \\text{NH}_3$।\n• **जलीय मेथिल ऐमीन** ($\\text{R = CH}_3$): **$\\mathbf{2^\\circ > 1^\\circ > 3^\\circ > NH_3}$** (याद रखने का कोड: **213**!)।\n• **जलीय एथिल ऐमीन** ($\\text{R = C}_2\\text{H}_5$): **$\\mathbf{2^\\circ > 3^\\circ > 1^\\circ > NH_3}$** (कोड: **231**!)।\n(जलीय विलयन में $+I$, जलयोजन ऊर्जा और त्रिविम बाधा — तीनों का संयुक्त प्रभाव काम करता है!)'
  },
  {
    id: 'hi-chem-amin-02',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'ऐमीन एवं डाइऐजोनियम लवण',
    tag: 'Reaction',
    front: 'हॉफमैन ब्रोमामाइड निम्नीकरण (HBD) और गैब्रियल थैलिमाइड संश्लेषण की प्रमुख विशेषताएँ और सीमाएँ क्या हैं?',
    back: '• **हॉफमैन ब्रोमामाइड**: $\\text{RCONH}_2 + \\text{Br}_2 + 4\\text{NaOH} \\to \\text{R–NH}_2$ (**1 कार्बन कम!**)। मध्यवर्ती **आइसोसायनेट** ($\\text{R–N=C=O}$) बनता है और किरल R समूह का विन्यास **पूर्णतः धारित (Retention)** रहता है!\n• **गैब्रियल थैलिमाइड**: केवल **शुद्ध $1^\\circ$ ऐलिफैटिक ऐमीन** बनाने के लिए ($\\text{S}_\\text{N}2$) — इससे **ऐनिलीन ($\\text{ArNH}_2$) नहीं बन सकता** क्योंकि ऐरिल हैलाइड $\\text{S}_\\text{N}2$ नहीं देते!'
  },
  {
    id: 'hi-chem-amin-03',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'ऐमीन एवं डाइऐजोनियम लवण',
    tag: 'NCERT Fact',
    front: 'हिंसबर्ग परीक्षण ($\\text{PhSO}_2\\text{Cl}$) और कार्बिलऐमीन परीक्षण से $1^\\circ, 2^\\circ, 3^\\circ$ ऐमीनों में विभेद कैसे करते हैं?',
    back: '• **हिंसबर्ग अभिकर्मक** (बेंजीनसल्फोनिल क्लोराइड):\n  - $1^\\circ$ ऐमीन: सल्फोनामाइड बनता है जो **क्षार ($\\text{KOH}$) में विलेय** है (अम्लीय $\\text{N–H}$ के कारण)।\n  - $2^\\circ$ ऐमीन: सल्फोनामाइड बनता है जो **क्षार में अविलेय** है।\n  - $3^\\circ$ ऐमीन: कोई अभिक्रिया नहीं!\n• **कार्बिलऐमीन परीक्षण** ($\\text{CHCl}_3 + \\text{alc. KOH}$): **केवल $1^\\circ$ ऐमीन** (ऐलिफैटिक व ऐरोमैटिक दोनों) दुर्गंधयुक्त आइसोसायनाइड ($\\text{R–NC}$) देते हैं!'
  },
  {
    id: 'hi-chem-amin-04',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'ऐमीन एवं डाइऐजोनियम लवण',
    tag: 'Reaction',
    front: 'बेंजीनडाइऐजोनियम क्लोराइड ($\\text{PhN}_2^+\\text{Cl}^-$) की 6 सुपर-महत्वपूर्ण अभिक्रियाएँ (सैंडमायर, बाल्ज़-शीमान, $\\text{H}_3\\text{PO}_2$, युग्मन) क्या हैं?',
    back: '• $\\text{CuCl/HCl}$ या $\\text{CuBr/HBr}$ या $\\text{CuCN}$ (सैंडमायर) $\\to \\text{PhCl}, \\text{PhBr}, \\text{PhCN}$।\n• $\\text{KI}$ (केवल हिलाने से) $\\to \\text{PhI}$; $\\quad \\text{HBF}_4, \\Delta$ (बाल्ज़-शीमान) $\\to \\text{PhF}$।\n• $\\text{H}_3\\text{PO}_2 + \\text{H}_2\\text{O}$ या $\\text{C}_2\\text{H}_5\\text{OH} \\to$ **बेंजीन** ($\\text{C}_6\\text{H}_6$)!; गुनगुना $\\text{H}_2\\text{O} \\to$ फीनॉल।\n• **युग्मन (Coupling)**: फीनॉल के साथ (दुर्बल क्षारीय pH 9–10) $\\to$ **नारंगी रंजक**; ऐनिलीन के साथ (दुर्बल अम्लीय pH 4–5) $\\to$ **पीला रंजक**!'
  },
  {
    id: 'hi-chem-amin-05',
    chapterId: 'chem-amines',
    subject: 'chemistry',
    chapter: 'ऐमीन एवं डाइऐजोनियम लवण',
    tag: 'JEE Trap',
    front: 'ऐनिलीन के सीधे नाइट्रीकरण (सांद्र $\\text{HNO}_3 + \\text{H}_2\\text{SO}_4$) में $47\\%$ मेटा-नाइट्रोऐनिलीन क्यों बनता है? इसे कैसे रोकते हैं?',
    back: 'प्रबल अम्लीय माध्यम में ऐनिलीन प्रोटॉनीकृत होकर **ऐनिलीनियम आयन ($\\text{Ph–NH}_3^+$)** बना लेता है, जो प्रबल $-I$ (मेटा-निर्देशी) समूह है! अतः उत्पाद: $51\\%$ पैरा, **$47\\%$ मेटा**, $2\\%$ ऑर्थो!\n• **रोकने की विधि**: पहले ऐसीटिक ऐनहाइड्राइड से $-\\text{NH}_2$ का **संरक्षण (ऐसीटिलीकरण)** करके ऐसीटैनिलाइड ($\\text{PhNHCOCH}_3$) बनाएँ $\\to$ नाइट्रीकरण $\\to$ जल-अपघटन $\\Rightarrow p$-नाइट्रोऐनिलीन मुख्य उत्पाद!'
  },

  // 42. chem-biomolecules: जैव अणु एवं शोधन विधियाँ
  {
    id: 'hi-chem-bio-01',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'जैव अणु एवं शोधन विधियाँ',
    tag: 'NCERT Fact',
    front: 'अपचायक (Reducing) और अनपचायक (Non-reducing) शर्करा में क्या अंतर है? सुक्रोज़, माल्टोज़ व लैक्टोज़ की इकाइयाँ और बंध क्या हैं?',
    back: '• **अपचायक शर्करा** (मुक्त हेमीऐसीटल समूह, टॉलेन/फेहलिंग $+$): सभी मोनोसैकेराइड + **माल्टोज़** ($\\alpha$-D-ग्लूकोज़ + $\\alpha$-D-ग्लूकोज़, $\\text{C1–C4}$) + **लैक्टोज़** ($\\beta$-D-गैलेक्टोज़ + $\\beta$-D-ग्लूकोज़, $\\text{C1–C4}$)।\n• **अनपचायक शर्करा**: **सुक्रोज़** ($\\alpha$-D-ग्लूकोज़ $\\text{C1}$ + $\\beta$-D-फ्रक्टोज़ $\\text{C2}$ ग्लाइकोसाइडिक बंध — कोई मुक्त हेमीऐसीटल नहीं, परिवर्ती ध्रुवण घूर्णन भी नहीं दर्शाता!)।'
  },
  {
    id: 'hi-chem-bio-02',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'जैव अणु एवं शोधन विधियाँ',
    tag: 'NCERT Fact',
    front: 'ग्लूकोज़ की $\\text{Br}_2/\\text{H}_2\\text{O}$, सांद्र $\\text{HNO}_3$, $\\text{HI/\\Delta}$ तथा $3\\text{ PhNHNH}_2$ (ओसाज़ोन) से अभिक्रियाओं के उत्पाद क्या हैं?',
    back: '• $\\text{Br}_2/\\text{H}_2\\text{O}$ (दुर्बल ऑक्सीकारक): **ग्लूकोनिक अम्ल** (केवल $-\\text{CHO} \\to -\\text{COOH}$)।\n• सांद्र $\\text{HNO}_3$ (प्रबल ऑक्सीकारक): **सैकेरिक (ग्लूकेरिक) अम्ल** (दोनों सिरे $-\\text{COOH}$)।\n• $\\text{HI}, \\Delta$: **$n$-हेक्सेन** (6 कार्बन की सीधी श्रृंखला सिद्ध करता है)।\n• आधिक्य फेनिलहाइड्रेज़ीन: ग्लूकोज़, मैनोज़ और फ्रक्टोज़ तीनों **समान ओसाज़ोन** बनाते हैं (क्योंकि C3–C6 विन्यास समान है)!'
  },
  {
    id: 'hi-chem-bio-03',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'जैव अणु एवं शोधन विधियाँ',
    tag: 'NCERT Fact',
    front: 'ऐमीनो अम्लों के प्रमुख NCERT तथ्य: एकमात्र प्रकाशिक अक्रिय ऐमीनो अम्ल, समविभव बिंदु ($\\text{pI}$), और आवश्यक ऐमीनो अम्ल की ट्रिक क्या है?',
    back: '• एकमात्र **अकिरल (प्रकाशिक अक्रिय)** ऐमीनो अम्ल: **ग्लाइसीन** ($\\text{H}_2\\text{N–CH}_2\\text{–COOH}$)।\n• सभी प्राकृतिक ऐमीनो अम्ल **L-विन्यास** के होते हैं और ज्विटर आयन के रूप में रहते हैं। उदासीन के लिए $\\text{pI} = \\frac{\\text{p}K_{a1} + \\text{p}K_{a2}}{2}$।\n• **10 आवश्यक ऐमीनो अम्ल ट्रिक** (`PVT TIM HALL`): Phe, Val, Thr, Trp, Ile, Met, His, Arg, Leu, Lys (याद रखें: Trp, His, Arg में विषमचक्रीय/क्षारीय समूह होते हैं)।'
  },
  {
    id: 'hi-chem-bio-04',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'जैव अणु एवं शोधन विधियाँ',
    tag: 'NCERT Fact',
    front: 'DNA बनाम RNA के क्षारक (Bases), शर्करा, तथा जल-विलेय बनाम वसा-विलेय विटामिन और उनकी कमी के रोग क्या हैं?',
    back: '• **DNA**: $\\beta$-D-2-डीऑक्सीराइबोज़; क्षारक **A, G, C, T** ($A=T$ दो H-बंध, $G\\equiv C$ तीन H-बंध)।\n• **RNA**: $\\beta$-D-राइबोज़; क्षारक **A, G, C, U** (थाइमीन की जगह यूरैसिल)।\n• **वसा-विलेय विटामिन**: **A, D, E, K** (यकृत में संचित); **जल-विलेय**: **B समूह एवं C** (अपवाद: **विटामिन $\\text{B}_{12}$** जिसमें **कोबाल्ट (Co)** होता है और यह शरीर में संचित हो सकता है!)।'
  },
  {
    id: 'hi-chem-bio-05',
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    chapter: 'जैव अणु एवं शोधन विधियाँ',
    tag: 'NCERT Fact',
    front: 'कार्बनिक यौगिकों के शोधन (आसवन विधियाँ) और मात्रात्मक विश्लेषण (ड्यूमा, केल्डाल और कैरियस विधियाँ) के मुख्य बिंदु क्या हैं?',
    back: '• **भाप आसवन**: जल में अमिश्रणीय व भाप-वाष्पशील (जैसे ऐनिलीन, $o$-नाइट्रोफीनॉल)।\n• **कम दाब पर आसवन**: ग्लिसरॉल (क्वथनांक से पहले अपघटित होने वाले द्रव)।\n• **केल्डाल विधि** ($\\text{N}\\%$): नाइट्रो ($-\\text{NO}_2$), ऐज़ो ($-\\text{N=N}-$), और वलय-नाइट्रोजन (पिरिडीन) यौगिकों पर **लागू नहीं होती**!\n• **ड्यूमा विधि** ($\\text{N}_2$ गैस) सभी N-यौगिकों के लिए; **कैरियस विधि**: हैलोजन ($\\text{AgX}$), सल्फर ($\\text{BaSO}_4$) के लिए।'
  },

  // ==================== गणित (MATHEMATICS — 21 अध्याय × 5 = 105 कार्ड) ====================

  // 43. math-sets: समुच्चय, संबंध एवं फलन
  {
    id: 'hi-math-sets-01',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'समुच्चय, संबंध एवं फलन',
    tag: 'Formula',
    front: '$n$ अवयवों वाले समुच्चय $A$ पर कुल संबंधों, स्वतुल्य (Reflexive), सममित (Symmetric) और प्रतिसममित संबंधों की संख्या के सूत्र क्या हैं?',
    back: '• कुल संबंध $= 2^{n^2}$\n• स्वतुल्य (Reflexive) संबंध $= 2^{n^2 - n}$\n• सममित (Symmetric) संबंध $= 2^{n(n+1)/2}$\n• स्वतुल्य तथा सममित दोनों $= 2^{n(n-1)/2}$\n• प्रतिसममित (Antisymmetric) $= 2^n \\cdot 3^{n(n-1)/2}$।'
  },
  {
    id: 'hi-math-sets-02',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'समुच्चय, संबंध एवं फलन',
    tag: 'Formula',
    front: 'समुच्चय $A$ ($m$ अवयव) से समुच्चय $B$ ($n$ अवयव) तक कुल फलन, एकैकी (One-One) तथा आच्छादक (Onto) फलनों की संख्या क्या होती है?',
    back: '• कुल फलन $= n^m$\n• एकैकी (Injective): ${}^nP_m = \\frac{n!}{(n-m)!}$ (यदि $m \\le n$, अन्यथा $0$)\n• आच्छादक (Surjective, $m \\ge n$): $\\sum_{r=0}^{n} (-1)^r \\binom{n}{r}(n - r)^m$\n• एकैकी-आच्छादक (Bijective, $m = n$): $n!$।'
  },
  {
    id: 'hi-math-sets-03',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'समुच्चय, संबंध एवं फलन',
    tag: 'Shortcut',
    front: 'चार मानक फलनीय समीकरणों (Functional Equations) के सीधे हल (JEE का सबसे बड़ा शॉर्टकट) क्या हैं?',
    back: '1. $f(x+y) = f(x) + f(y) \\implies f(x) = kx$\n2. $f(x+y) = f(x)f(y) \\implies f(x) = a^x$\n3. $f(xy) = f(x) + f(y) \\implies f(x) = k\\ln x$\n4. $f(xy) = f(x)f(y) \\implies f(x) = x^n$\n5. **बहुपद समीकरण**: $f(x)f(1/x) = f(x) + f(1/x) \\implies f(x) = 1 \\pm x^n$!'
  },
  {
    id: 'hi-math-sets-04',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'समुच्चय, संबंध एवं फलन',
    tag: 'Concept',
    front: 'महत्तम पूर्णांक फलन ($[x]$) और भिन्नात्मक भाग फलन ($\\{x\\}$) के सबसे महत्वपूर्ण गुणधर्म कौन-से हैं?',
    back: '• $x = [x] + \\{x\\}$, जहाँ $0 \\le \\{x\\} < 1$ (आवर्त $= 1$)।\n• $[x] + [-x] = \\begin{cases} 0 & x \\in \\mathbb{Z} \\\\ -1 & x \\notin \\mathbb{Z} \\end{cases}$\n• $\\{x\\} + \\{-x\\} = \\begin{cases} 0 & x \\in \\mathbb{Z} \\\\ 1 & x \\notin \\mathbb{Z} \\end{cases}$\n• **हरमाइट सर्वसमिका**: $[x] + \\left[x + \\frac{1}{n}\\right] + \\dots + \\left[x + \\frac{n-1}{n}\\right] = [nx]$।'
  },
  {
    id: 'hi-math-sets-05',
    chapterId: 'math-sets',
    subject: 'maths',
    chapter: 'समुच्चय, संबंध एवं फलन',
    tag: 'JEE Trap',
    front: 'आवर्ती फलनों (Periodic Functions) के आवर्तकाल के मानक नियम और $\\sin^n x + \\cos^n x$ के विशेष आवर्त क्या हैं?',
    back: '• यदि $f(x)$ का आवर्त $T$ है, तो $f(ax + b)$ का आवर्त $\\frac{T}{|a|}$ होता है।\n• $|\\sin x|, |\\cos x|, |\\tan x|, \\sin^2 x, \\cos^2 x$ का आवर्त **$\\pi$** होता है।\n• **JEE Trap**: $|\\sin x| + |\\cos x|$ तथा $\\sin^4 x + \\cos^4 x$ का आवर्त **$\\frac{\\pi}{2}$** होता है (सामान्य LCM नियम से $\\pi$ आता है, जो मूल आवर्त नहीं है!)।'
  },

  // 44. math-quadratic: द्विघात समीकरण
  {
    id: 'hi-math-quad-01',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'द्विघात समीकरण',
    tag: 'Concept',
    front: 'मूलों की स्थिति (Location of Roots) के लिए $f(x) = ax^2 + bx + c$ ($a > 0$) में (i) दोनों मूल $k$ से बड़े, और (ii) $k$ दोनों मूलों के बीच होने की शर्तें क्या हैं?',
    back: '1. **दोनों मूल $k$ से बड़े**: $D \\ge 0$, $\\quad f(k) > 0$, $\\quad -\\frac{b}{2a} > k$।\n2. **$k$ दोनों मूलों के बीच हो**: केवल **$a\\cdot f(k) < 0$** (इसमें $D > 0$ स्वतः संतुष्ट हो जाता है!)।\n3. **दोनों मूल $(k_1, k_2)$ के बीच**: $D \\ge 0$, $a f(k_1) > 0$, $a f(k_2) > 0$, $k_1 < -\\frac{b}{2a} < k_2$।'
  },
  {
    id: 'hi-math-quad-02',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'द्विघात समीकरण',
    tag: 'Shortcut',
    front: 'न्यूटन का सूत्र (Newton’s Formula for Power Sums): यदि $ax^2 + bx + c = 0$ के मूल $\\alpha, \\beta$ हों और $S_n = \\alpha^n \\pm \\beta^n$, तो पुनरावृत्ति संबंध क्या होता है?',
    back: '$$a S_n + b S_{n-1} + c S_{n-2} = 0$$\n\n**JEE मेन का सबसे लोकप्रिय प्रश्न**: जैसे $\\frac{a S_{10} + c S_8}{b S_9} = -1$ सीधे 5 सेकंड में आ जाता है, बिना $\\alpha, \\beta$ निकाले!'
  },
  {
    id: 'hi-math-quad-03',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'द्विघात समीकरण',
    tag: 'Formula',
    front: 'दो द्विघात समीकरणों $a_1x^2+b_1x+c_1=0$ और $a_2x^2+b_2x+c_2=0$ में (i) ठीक 1 उभयनिष्ठ मूल और (ii) दोनों उभयनिष्ठ मूल की शर्तें क्या हैं?',
    back: '• **दोनों मूल उभयनिष्ठ**: $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$ (यदि एक मूल काल्पनिक या अपरिमेय $p+\\sqrt{q}$ उभयनिष्ठ हो और गुणांक वास्तविक/परिमेय हों, तो **दोनों** मूल उभयनिष्ठ होते हैं!)।\n• **एक उभयनिष्ठ मूल**: $(a_1b_2 - a_2b_1)(b_1c_2 - b_2c_1) = (c_1a_2 - c_2a_1)^2$।'
  },
  {
    id: 'hi-math-quad-04',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'द्विघात समीकरण',
    tag: 'Formula',
    front: 'द्विघात व्यंजक $f(x) = ax^2 + bx + c$ ($a \\neq 0$) का परिसर (Range) और हमेशा धनात्मक ($f(x) > 0\\,\\forall x \\in \\mathbb{R}$) होने की शर्त क्या है?',
    back: '• शीर्ष (Vertex): $\\left(-\\frac{b}{2a}, -\\frac{D}{4a}\\right)$।\n• यदि $a > 0$: न्यूनतम मान $-\\frac{D}{4a}$ (परिसर $\\left[-\\frac{D}{4a}, \\infty\\right)$)।\n• यदि $a < 0$: अधिकतम मान $-\\frac{D}{4a}$ (परिसर $\\left(-\\infty, -\\frac{D}{4a}\\right]$)।\n• $f(x) > 0\\,\\forall x \\in \\mathbb{R} \\iff \\mathbf{a > 0 \\text{ और } D < 0}$।'
  },
  {
    id: 'hi-math-quad-05',
    chapterId: 'math-quadratic',
    subject: 'maths',
    chapter: 'द्विघात समीकरण',
    tag: 'Formula',
    front: 'त्रिघात समीकरण $ax^3 + bx^2 + cx + d = 0$ के मूलों $\\alpha, \\beta, \\gamma$ के लिए विएटा (Vieta) के सूत्र तथा मूलों का अंतर $|\\alpha - \\beta|$ क्या होता है?',
    back: '• त्रिघात समीकरण में: $\\sum\\alpha = -\\frac{b}{a}$, $\\quad \\sum\\alpha\\beta = \\frac{c}{a}$, $\\quad \\alpha\\beta\\gamma = -\\frac{d}{a}$।\n• द्विघात समीकरण $ax^2 + bx + c = 0$ के मूलों का अंतर: $|\\alpha - \\beta| = \\frac{\\sqrt{D}}{|a|}$।'
  },

  // 45. math-complex: सम्मिश्र संख्याएँ
  {
    id: 'hi-math-comp-01',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'सम्मिश्र संख्याएँ',
    tag: 'Diagram',
    front: 'आर्गंड तल में घूर्णन प्रमेय (Rotation Theorem / Coni’s Formula) और संयुग्मी-मापांक के मुख्य गुणधर्म क्या हैं?',
    back: '• **घूर्णन प्रमेय**: यदि सदिश $(z_2 - z_0)$ को वामावर्त कोण $\\alpha$ घुमाने पर $(z_1 - z_0)$ मिले, तो:\n  $$\\frac{z_1 - z_0}{z_2 - z_0} = \\frac{|z_1 - z_0|}{|z_2 - z_0|} e^{i\\alpha}$$\n• $z\\bar{z} = |z|^2$; $\\quad |z_1 + z_2|^2 + |z_1 - z_2|^2 = 2(|z_1|^2 + |z_2|^2)$ (समांतर चतुर्भुज नियम)।\n• त्रिभुज असमिका: $||z_1| - |z_2|| \\le |z_1 \\pm z_2| \\le |z_1| + |z_2|$।',
    diagram: 'math-argand-plane'
  },
  {
    id: 'hi-math-comp-02',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'सम्मिश्र संख्याएँ',
    tag: 'Formula',
    front: 'इकाई के घनमूल ($1, \\omega, \\omega^2$) के 5 अनिवार्य गुणधर्म और समबाहु त्रिभुज की सम्मिश्र शर्त क्या है?',
    back: '• $\\omega = \\frac{-1 + i\\sqrt{3}}{2} = e^{i2\\pi/3}$, $\\quad \\omega^3 = 1$, $\\quad 1 + \\omega + \\omega^2 = 0$, $\\quad \\bar{\\omega} = \\omega^2$।\n• $1 + \\omega^n + \\omega^{2n} = 3$ (यदि $3 \\mid n$), अन्यथा $0$।\n• **समबाहु त्रिभुज** ($z_1, z_2, z_3$): $z_1^2 + z_2^2 + z_3^2 = z_1 z_2 + z_2 z_3 + z_3 z_1$ या $\\frac{1}{z_1-z_2} + \\frac{1}{z_2-z_3} + \\frac{1}{z_3-z_1} = 0$।'
  },
  {
    id: 'hi-math-comp-03',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'सम्मिश्र संख्याएँ',
    tag: 'Concept',
    front: 'आर्गंड तल में $z$ का बिंदुपथ (Locus) तुरंत कैसे पहचानें: (1) $|z - z_1| = |z - z_2|$, (2) $\\left|\\frac{z-z_1}{z-z_2}\\right| = k$, (3) $\\arg\\left(\\frac{z-z_1}{z-z_2}\\right) = \\pm\\frac{\\pi}{2}$?',
    back: '1. $|z - z_1| = |z - z_2|$: $z_1, z_2$ को मिलाने वाले रेखाखंड का **लंब समद्विभाजक**।\n2. $\\left|\\frac{z-z_1}{z-z_2}\\right| = k$ ($k \\neq 1$): **अपोलोनियस वृत्त**।\n3. $\\arg\\left(\\frac{z-z_1}{z-z_2}\\right) = \\pm\\frac{\\pi}{2}$: $z_1, z_2$ को व्यास मानने वाला **अर्धवृत्त** (बिना $z_1, z_2$ के)।\n4. $|z - z_1| + |z - z_2| = 2a$: **दीर्घवृत्त** (यदि $2a > |z_1 - z_2|$), या रेखाखंड (यदि $2a = |z_1 - z_2|$)।'
  },
  {
    id: 'hi-math-comp-04',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'सम्मिश्र संख्याएँ',
    tag: 'JEE Trap',
    front: 'कोणांक (Argument) के नियम में मुख्य कोणांक ($\\text{Arg } z \\in (-\\pi, \\pi]$) का समायोजन और $z + \\frac{1}{z}$ के अधिकतम/न्यूनतम मान कैसे निकालें?',
    back: '• $\\text{Arg}(z_1 z_2) = \\text{Arg}(z_1) + \\text{Arg}(z_2) + 2k\\pi$ ($k \\in \\{-1, 0, 1\\}$ ताकि मान $(-\\pi, \\pi]$ में रहे!)।\n• यदि $|z - z_0| \\le r$ हो, तो $|z - z_1|_{\\max} = |z_0 - z_1| + r$ और $|z - z_1|_{\\min} = \\max(0, |z_0 - z_1| - r)$।\n• **ट्रिक**: यदि $\\left|z + \\frac{a}{z}\\right| = b$ हो, तो $|z|_{\\max, \\min} = \\frac{\\sqrt{b^2 + 4|a|} \\pm b}{2}$!'
  },
  {
    id: 'hi-math-comp-05',
    chapterId: 'math-complex',
    subject: 'maths',
    chapter: 'सम्मिश्र संख्याएँ',
    tag: 'Formula',
    front: 'इकाई के $n$-वें मूलों ($1, \\alpha, \\alpha^2, \\dots, \\alpha^{n-1}$) का योग, गुणनफल और ज्यामितीय अर्थ क्या होता है?',
    back: '• मूल: $\\alpha_k = e^{i2\\pi k/n}$ ($k = 0, 1, \\dots, n-1$), जो इकाई वृत्त पर एक **सम $n$-भुज** बनाते हैं।\n• योग $= 0$, गुणनफल $= (-1)^{n-1}$।\n• गुणनखंड सर्वसमिका: $z^n - 1 = (z-1)(z-\\alpha)\\dots(z-\\alpha^{n-1}) \\implies (1-\\alpha)(1-\\alpha^2)\\dots(1-\\alpha^{n-1}) = n$।'
  },

  // 46. math-seq: अनुक्रम एवं श्रेणी (AP, GP, AGP)
  {
    id: 'hi-math-seq-01',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'अनुक्रम एवं श्रेणी (AP, GP, AGP)',
    tag: 'Formula',
    front: 'AM-GM-HM असमिका (धनात्मक वास्तविक संख्याओं के लिए) और भारित (Weighted) AM-GM क्या है? समता कब होती है?',
    back: 'किसी भी $a_1, a_2, \\dots, a_n > 0$ के लिए:\n$$\\text{AM} \\ge \\text{GM} \\ge \\text{HM} \\implies \\frac{\\sum a_i}{n} \\ge \\left(\\prod a_i\\right)^{1/n} \\ge \\frac{n}{\\sum (1/a_i)}$$\n• समता ($=$) तभी होती है जब $a_1 = a_2 = \\dots = a_n$।\n• दो संख्याओं के लिए: $G^2 = A \\cdot H$।'
  },
  {
    id: 'hi-math-seq-02',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'अनुक्रम एवं श्रेणी (AP, GP, AGP)',
    tag: 'Formula',
    front: 'अनंत समांतर-गुणोत्तर श्रेणी (AGP) $a + (a+d)r + (a+2d)r^2 + \\dots$ ($|r| < 1$) का सीधा योग सूत्र क्या है?',
    back: '$$S_\\infty = \\frac{a}{1 - r} + \\frac{dr}{(1 - r)^2} \\qquad (|r| < 1)$$\n(विधि: $S$ में $r$ से गुणा करके एक पद खिसकाकर घटाएँ: $(1-r)S = a + dr + dr^2 + \\dots$!)'
  },
  {
    id: 'hi-math-seq-03',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'अनुक्रम एवं श्रेणी (AP, GP, AGP)',
    tag: 'Shortcut',
    front: 'टेलीस्कोपिक श्रेणी (Method of Differences — $V_n$ विधि) के तीन सबसे महत्वपूर्ण JEE शॉर्टकट कौन-से हैं?',
    back: '1. $\\sum_{r=1}^{n} r(r+1)\\dots(r+k-1) = \\frac{n(n+1)\\dots(n+k)}{k+1}$\n2. $\\sum_{r=1}^{n} \\frac{1}{r(r+1)\\dots(r+k)} = \\frac{1}{k}\\left[\\frac{1}{k!} - \\frac{1}{(n+1)\\dots(n+k)}\\right]$\n3. $\\sum_{r=1}^{n} r\\cdot r! = (n+1)! - 1$ (क्योंकि $r\\cdot r! = (r+1)! - r!$)!'
  },
  {
    id: 'hi-math-seq-04',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'अनुक्रम एवं श्रेणी (AP, GP, AGP)',
    tag: 'Shortcut',
    front: 'यदि दो AP के $n$ पदों के योग का अनुपात $\\frac{S_n}{S\'_n}$ दिया हो, तो उनके $m$-वें पदों का अनुपात $\\frac{T_m}{T\'_m}$ कैसे निकालें?',
    back: 'सीधे $n$ की जगह **$(2m - 1)$** रख दें!\n$$\\frac{T_m}{T\'_m} = \\left.\\frac{S_n}{S\'_n}\\right|_{n = 2m - 1}$$\n• साथ ही यदि किसी अनुक्रम का योग $S_n = An^2 + Bn$ हो, तो वह AP है जिसका प्रथम पद $a = A + B$ और सार्व अंतर $d = 2A$ होता है!'
  },
  {
    id: 'hi-math-seq-05',
    chapterId: 'math-seq',
    subject: 'maths',
    chapter: 'अनुक्रम एवं श्रेणी (AP, GP, AGP)',
    tag: 'Formula',
    front: 'प्रथम $n$ प्राकृत संख्याओं के योग, वर्गों के योग और घनों के योग के सूत्र क्या हैं?',
    back: '• $\\sum_{r=1}^{n} r = \\frac{n(n+1)}{2}$\n• $\\sum_{r=1}^{n} r^2 = \\frac{n(n+1)(2n+1)}{6}$\n• $\\sum_{r=1}^{n} r^3 = \\left[\\frac{n(n+1)}{2}\\right]^2$\n• दो AP ($d_1, d_2$) के उभयनिष्ठ पद भी एक AP बनाते हैं जिसका सार्व अंतर $= \\text{LCM}(d_1, d_2)$ होता है!'
  },

  // 47. math-pnc: क्रमचय एवं संचय (P&C)
  {
    id: 'hi-math-pnc-01',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'क्रमचय एवं संचय (P&C)',
    tag: 'Formula',
    front: 'भिखारी विधि (Stars and Bars / Multinomial): $x_1 + x_2 + \\dots + x_r = n$ के (i) ऋणेतर पूर्णांक ($x_i \\ge 0$) और (ii) धनात्मक पूर्णांक ($x_i \\ge 1$) हलों की संख्या क्या है?',
    back: '• ऋणेतर पूर्णांक हल ($x_i \\ge 0$): **${}^{n+r-1}C_{r-1}$**\n• धनात्मक पूर्णांक हल ($x_i \\ge 1$): **${}^{n-1}C_{r-1}$**\n• असमिका $x_1 + x_2 + \\dots + x_r \\le n$ ($x_i \\ge 0$) के लिए एक अतिरिक्त चर $x_{r+1} \\ge 0$ जोड़ें $\\Rightarrow$ **${}^{n+r}C_r$**!'
  },
  {
    id: 'hi-math-pnc-02',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'क्रमचय एवं संचय (P&C)',
    tag: 'Formula',
    front: 'विस्थापन (Derangement $D_n$): $n$ पत्रों को $n$ लिफाफों में इस प्रकार रखने के तरीके कि कोई भी पत्र सही लिफाफे में न जाए, का सूत्र और छोटे मान क्या हैं?',
    back: '$$D_n = n!\\left(1 - \\frac{1}{1!} + \\frac{1}{2!} - \\frac{1}{3!} + \\dots + \\frac{(-1)^n}{n!}\\right)$$\n• मान याद रखें (समय बचाता है!): $D_1 = 0$, $D_2 = 1$, $D_3 = 2$, $D_4 = 9$, $D_5 = 44$, $D_6 = 265$।'
  },
  {
    id: 'hi-math-pnc-03',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'क्रमचय एवं संचय (P&C)',
    tag: 'Formula',
    front: 'भाजकों की संख्या (Divisors): यदि $N = p_1^{a_1} p_2^{a_2} \\dots p_k^{a_k}$ हो, तो कुल भाजक, भाजकों का योग और $n!$ में अभाज्य $p$ की उच्चतम घात क्या होती है?',
    back: '• कुल भाजक $= (a_1+1)(a_2+1)\\dots(a_k+1)$।\n• भाजकों का योग $= \\prod_{i=1}^{k} \\frac{p_i^{a_i+1} - 1}{p_i - 1}$।\n• **लेजेंड्रे सूत्र** ($n!$ में अभाज्य $p$ की घात): $E_p(n!) = \\left[\\frac{n}{p}\\right] + \\left[\\frac{n}{p^2}\\right] + \\left[\\frac{n}{p^3}\\right] + \\dots$ (अंत में शून्यों की संख्या $= E_5(n!)$)।'
  },
  {
    id: 'hi-math-pnc-04',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'क्रमचय एवं संचय (P&C)',
    tag: 'JEE Trap',
    front: 'समूहन (Grouping) में $mn$ भिन्न वस्तुओं को $m$ बराबर समूहों में बाँटने और $m$ व्यक्तियों में वितरित करने के तरीकों में क्या अंतर है?',
    back: '• केवल $m$ बराबर (अनाम) समूह बनाना: $\\frac{(mn)!}{(n!)^m \\cdot \\mathbf{m!}}$ (समान आकार के समूहों के लिए $m!$ से भाग देना न भूलें!)।\n• $m$ भिन्न व्यक्तियों में वितरित करना: $\\frac{(mn)!}{(n!)^m}$ (अर्थात् $m!$ से गुणा)।\n• वृत्तीय क्रमचय: $(n-1)!$; हार/माला (यदि दक्षिणावर्त-वामावर्त समान हों): $\\frac{(n-1)!}{2}$।'
  },
  {
    id: 'hi-math-pnc-05',
    chapterId: 'math-pnc',
    subject: 'maths',
    chapter: 'क्रमचय एवं संचय (P&C)',
    tag: 'Shortcut',
    front: 'शब्दकोश क्रम (Dictionary Rank) और गैप विधि (Gap Method) के JEE शॉर्टकट नियम क्या हैं?',
    back: '• **शब्दकोश रैंक**: अक्षरों को वर्णमाला क्रम ($1, 2, 3\\dots$) में क्रमांकित करें; प्रत्येक अक्षर के दाईं ओर उससे छोटे अक्षरों की संख्या गिनें, क्रमशः $(n-1)!, (n-2)!, \\dots, 0!$ से गुणा कर जोड़ें (पुनरावृत्ति होने पर समान अक्षरों के फैक्टोरियल से भाग दें), और अंत में **$+1$** जोड़ें!\n• **गैप विधि**: यदि $k$ वस्तुएँ कभी साथ न आएँ, तो पहले शेष $m$ वस्तुएँ बैठाएँ ($m!$), फिर बने $(m+1)$ रिक्त स्थानों में $k$ वस्तुएँ चुनकर बैठाएँ (${}^{m+1}P_k$)।'
  },

  // 48. math-binomial: द्विपद प्रमेय
  {
    id: 'hi-math-bin-01',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'द्विपद प्रमेय',
    tag: 'Formula',
    front: 'द्विपद गुणांकों की 5 सबसे महत्वपूर्ण सर्वसमिकाएँ (योग, वर्गों का योग और वेंडरमॉन्ड सर्वसमिका) क्या हैं?',
    back: '• $\\sum_{r=0}^n C_r = 2^n$; $\\quad C_0 + C_2 + C_4 + \\dots = C_1 + C_3 + \\dots = 2^{n-1}$\n• $\\sum_{r=0}^n r C_r = n 2^{n-1}$; $\\quad \\sum_{r=0}^n \\frac{C_r}{r+1} = \\frac{2^{n+1}-1}{n+1}$\n• $\\sum_{r=0}^n C_r^2 = {}^{2n}C_n$\n• **वेंडरमॉन्ड सर्वसमिका**: $\\sum_{r=0}^k {}^mC_r \\cdot {}^nC_{k-r} = {}^{m+n}C_k$\n• हॉकी-स्टिक नियम: ${}^rC_r + {}^{r+1}C_r + \\dots + {}^nC_r = {}^{n+1}C_{r+1}$।'
  },
  {
    id: 'hi-math-bin-02',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'द्विपद प्रमेय',
    tag: 'Shortcut',
    front: '$\\left(ax^p + \\frac{b}{x^q}\\right)^n$ के प्रसार में $x^k$ का गुणांक (या $x$ से स्वतंत्र पद) सीधे निकालने का शॉर्टकट क्या है?',
    back: 'व्यापक पद $T_{r+1} = {}^nC_r a^{n-r} b^r x^{np - r(p+q)}$:\n$$r = \\frac{np - k}{p + q}$$\n• $x$ से स्वतंत्र पद के लिए $k = 0 \\implies r = \\frac{np}{p+q}$।\n• यदि $r$ ऋणेतर पूर्णांक ($0 \\le r \\le n$) नहीं आता, तो वह पद मौजूद ही नहीं होता (गुणांक $= 0$)!'
  },
  {
    id: 'hi-math-bin-03',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'द्विपद प्रमेय',
    tag: 'Formula',
    front: 'बहुपद प्रसार $(x_1 + x_2 + \\dots + x_k)^n$ का व्यापक पद और कुल भिन्न पदों की संख्या कितनी होती है?',
    back: '• व्यापक पद: $\\frac{n!}{r_1! r_2! \\dots r_k!} x_1^{r_1} x_2^{r_2} \\dots x_k^{r_k}$, जहाँ $r_1 + r_2 + \\dots + r_k = n$।\n• कुल पदों की संख्या $= {}^{n + k - 1}C_{k - 1}$।\n(उदाहरण: $(a + b + c)^n$ में $\\frac{(n+1)(n+2)}{2}$ पद होते हैं।)'
  },
  {
    id: 'hi-math-bin-04',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'द्विपद प्रमेय',
    tag: 'Formula',
    front: 'ऋणात्मक पूर्णांक घात $(1 - x)^{-n}$ के प्रसार में $x^r$ का गुणांक और शेषफल प्रमेय (Remainder Problem) की ट्रिक क्या है?',
    back: '• $(1 - x)^{-n} = \\sum_{r=0}^{\\infty} {}^{n+r-1}C_r\\,x^r$ ($|x| < 1$); विशेषकर $(1-x)^{-1} = 1 + x + x^2 + \\dots$, $(1-x)^{-2} = 1 + 2x + 3x^2 + \\dots$।\n• **शेषफल ट्रिक**: $a^n$ को $d$ से भाग देने के लिए $a^k$ को $(md \\pm 1)$ के रूप में लिखें! (उदा. $2^{3n} = 8^n = (7+1)^n \\equiv 1 \\pmod 7$)।'
  },
  {
    id: 'hi-math-bin-05',
    chapterId: 'math-binomial',
    subject: 'maths',
    chapter: 'द्विपद प्रमेय',
    tag: 'Concept',
    front: 'द्विपद प्रसार $(a + b)^n$ में संख्यात्मक रूप से सबसे बड़ा पद (Numerically Greatest Term) और पूर्णांक/भिन्नात्मक भाग ट्रिक क्या है?',
    back: '• **महत्तम पद**: $m = \\frac{(n+1)|b|}{|a| + |b|}$ निकालें।\n  - यदि $m$ पूर्णांक नहीं है $\\Rightarrow$ केवल $T_{[m]+1}$ सबसे बड़ा।\n  - यदि $m$ पूर्णांक है $\\Rightarrow T_m$ और $T_{m+1}$ दोनों बराबर व सबसे बड़े।\n• **पूर्णांक + भिन्नात्मक भाग**: यदि $(a + \\sqrt{b})^n = I + f$ ($0 < f < 1$) और $0 < a - \\sqrt{b} < 1$, तो $f\' = (a - \\sqrt{b})^n$ लें; फिर $(I + f) \\pm f\' =$ सम पूर्णांक!'
  },

  // 49. math-matrices: आव्यूह एवं सारणिक
  {
    id: 'hi-math-mat-01',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'आव्यूह एवं सारणिक',
    tag: 'Formula',
    front: '$n \\times n$ व्युत्क्रमणीय आव्यूह $A$ के सहखंडज ($\\operatorname{adj} A$) के 5 सुपर-हिट सारणिक सूत्र (हर शिफ्ट में पूछे जाते हैं!) क्या हैं?',
    back: '1. $|kA| = k^n |A|$\n2. $|\\operatorname{adj} A| = |A|^{n-1}$\n3. $|\\operatorname{adj}(\\operatorname{adj} A)| = |A|^{(n-1)^2}$ ($k$ बार $\\operatorname{adj}$ करने पर $|A|^{(n-1)^k}$!)\n4. $\\operatorname{adj}(\\operatorname{adj} A) = |A|^{n-2} A$\n5. $\\operatorname{adj}(AB) = (\\operatorname{adj} B)(\\operatorname{adj} A)$, $\\quad \\operatorname{adj}(kA) = k^{n-1}\\operatorname{adj} A$।'
  },
  {
    id: 'hi-math-mat-02',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'आव्यूह एवं सारणिक',
    tag: 'Shortcut',
    front: 'केली-हैमिल्टन प्रमेय (Cayley-Hamilton Theorem) क्या है और $2 \\times 2$ व $3 \\times 3$ आव्यूह का अभिलाक्षणिक समीकरण कैसे लिखें?',
    back: 'प्रत्येक वर्ग आव्यूह $A$ अपने स्वयं के अभिलाक्षणिक समीकरण $|A - \\lambda I| = 0$ को संतुष्ट करता है!\n• **$2 \\times 2$ के लिए शॉर्टकट**: $A^2 - (\\operatorname{tr} A)A + |A|I = O$।\n• **$3 \\times 3$ के लिए**: $A^3 - (\\operatorname{tr} A)A^2 + (\\text{मुख्य उपसारणिकों का योग})A - |A|I = O$।\n(इससे $A^{-1}$ और उच्च घातें $A^5, A^6$ सेकंडों में निकल आती हैं!)'
  },
  {
    id: 'hi-math-mat-03',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'आव्यूह एवं सारणिक',
    tag: 'Concept',
    front: 'रैखिक समीकरण निकाय $AX = B$ के लिए क्रेमर नियम (Cramer’s Rule) से अद्वितीय, अनंत और कोई हल न होने की शर्तें क्या हैं?',
    back: '• $\\Delta \\neq 0$: **अद्वितीय हल** (संगत)।\n• $\\Delta = 0$ और $\\Delta_x, \\Delta_y, \\Delta_z$ में से कम से कम एक $\\neq 0$: **कोई हल नहीं** (असंगत)।\n• $\\Delta = \\Delta_x = \\Delta_y = \\Delta_z = 0$: सामान्यतः **अनंत हल** (किंतु यदि तीनों समतल समांतर हों तो कोई हल नहीं — जाँच आवश्यक!)।\n• समघात निकाय $AX = O$ के अतुच्छ (Non-trivial) हल की शर्त: **$|A| = 0$**।'
  },
  {
    id: 'hi-math-mat-04',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'आव्यूह एवं सारणिक',
    tag: 'JEE Trap',
    front: 'विषम सममित आव्यूह (Skew-Symmetric, $A^T = -A$) और लंबकोणीय आव्यूह (Orthogonal, $A^T A = I$) के महत्वपूर्ण गुणधर्म क्या हैं?',
    back: '• विषम सममित आव्यूह के मुख्य विकर्ण के सभी अवयव **$0$** होते हैं।\n• **विषम कोटि ($n = 3, 5\\dots$)** के विषम सममित आव्यूह का सारणिक सदैव **$0$** होता है (सम कोटि पर पूर्ण वर्ग होता है!)।\n• लंबकोणीय आव्यूह ($A^{-1} = A^T$) के लिए **$|A| = \\pm 1$**।\n• किसी भी वर्ग आव्यूह $A$ को अद्वितीय रूप से $\\frac{1}{2}(A + A^T)$ (सममित) $+ \\frac{1}{2}(A - A^T)$ (विषम सममित) के योग में लिखा जा सकता है।'
  },
  {
    id: 'hi-math-mat-05',
    chapterId: 'math-matrices',
    subject: 'maths',
    chapter: 'आव्यूह एवं सारणिक',
    tag: 'Formula',
    front: 'विशेष आव्यूहों (Idempotent $A^2=A$, Involutory $A^2=I$, Nilpotent $A^k=O$) के गुण तथा सारणिक का अवकलन नियम क्या है?',
    back: '• यदि $A^2 = A$ (वर्गसम): $(I + A)^n = I + (2^n - 1)A$।\n• यदि $AB = BA$ हो तभी $(A + B)^n$ पर द्विपद प्रमेय लगता है (अन्यथा नहीं!)।\n• यदि $A$ एक $3\\times 3$ आव्यूह है जिसका $n$-वाँ घात निकालना है और $A = I + B$ जहाँ $B^2 = O$ या $B^3 = O$, तो द्विपद प्रसार केवल 2–3 पदों में समाप्त हो जाता है!\n• सारणिक का अवकलन: एक समय में **एक पंक्ति (या एक स्तंभ)** का अवकलन करके तीनों सारणिकों को जोड़ते हैं।'
  },

  // 50. math-prob: प्रायिकता
  {
    id: 'hi-math-prob-01',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'प्रायिकता',
    tag: 'Formula',
    front: 'बेज़ प्रमेय (Bayes’ Theorem) और संपूर्ण प्रायिकता प्रमेय (Total Probability) के सूत्र क्या हैं?',
    back: 'यदि $E_1, E_2, \\dots, E_n$ परस्पर अपवर्जी व निःशेष घटनाएँ हैं:\n• संपूर्ण प्रायिकता: $P(A) = \\sum_{i=1}^n P(E_i)P(A|E_i)$\n• बेज़ प्रमेय: $P(E_k|A) = \\frac{P(E_k)P(A|E_k)}{\\sum_{i=1}^n P(E_i)P(A|E_i)}$\n(ट्रिक: जो घटना **हो चुकी** है वह हर में, और जिसका कारण पूछा है वह अंश में!)'
  },
  {
    id: 'hi-math-prob-02',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'प्रायिकता',
    tag: 'Formula',
    front: 'द्विपद बंटन (Binomial Distribution $B(n, p)$) का माध्य, प्रसरण और मानक विचलन क्या हैं? क्या प्रसरण कभी माध्य से बड़ा हो सकता है?',
    back: '• $P(X = r) = {}^nC_r\\,p^r q^{n-r}$ (जहाँ $q = 1 - p$)\n• माध्य (Mean) $\\mu = np$\n• प्रसरण (Variance) $\\sigma^2 = npq$\n• **JEE Trap**: चूँकि $0 < q < 1$, द्विपद बंटन में **माध्य सदैव प्रसरण से बड़ा** ($\\mu > \\sigma^2$) होता है! और $q = \\frac{\\text{Variance}}{\\text{Mean}}$।'
  },
  {
    id: 'hi-math-prob-03',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'प्रायिकता',
    tag: 'JEE Trap',
    front: 'स्वतंत्र घटनाओं (Independent Events) और परस्पर अपवर्जी घटनाओं (Mutually Exclusive) में क्या अंतर है?',
    back: '• **परस्पर अपवर्जी**: $P(A \\cap B) = 0$ (एक साथ नहीं घट सकतीं)।\n• **स्वतंत्र**: $P(A \\cap B) = P(A)\\cdot P(B)$ (एक के घटने से दूसरे की प्रायिकता नहीं बदलती)।\n• **JEE Trap**: यदि $P(A) > 0, P(B) > 0$, तो वे कभी एक साथ स्वतंत्र और परस्पर अपवर्जी **नहीं** हो सकतीं!\n• यदि $A, B$ स्वतंत्र हैं, तो $(A, \\bar{B})$, $(\\bar{A}, B)$ और $(\\bar{A}, \\bar{B})$ भी स्वतंत्र होते हैं।'
  },
  {
    id: 'hi-math-prob-04',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'प्रायिकता',
    tag: 'Formula',
    front: 'तीन घटनाओं $A, B, C$ में (i) कम से कम एक, (ii) ठीक एक, और (iii) ठीक दो के घटित होने की प्रायिकता के सूत्र क्या हैं?',
    back: '• कम से कम एक: $P(A \\cup B \\cup C) = \\sum P(A) - \\sum P(A\\cap B) + P(A\\cap B\\cap C)$।\n• ठीक एक: $\\sum P(A) - 2\\sum P(A\\cap B) + 3P(A\\cap B\\cap C)$।\n• ठीक दो: $\\sum P(A\\cap B) - 3P(A\\cap B\\cap C)$।'
  },
  {
    id: 'hi-math-prob-05',
    chapterId: 'math-prob',
    subject: 'maths',
    chapter: 'प्रायिकता',
    tag: 'Formula',
    front: 'यादृच्छिक चर $X$ के प्रायिकता बंटन में माध्य $E(X)$ और प्रसरण $\\operatorname{Var}(X)$ के सूत्र क्या हैं?',
    back: '• $\\sum p_i = 1$\n• माध्य $E(X) = \\sum x_i p_i$\n• प्रसरण $\\operatorname{Var}(X) = E(X^2) - [E(X)]^2 = \\sum x_i^2 p_i - \\left(\\sum x_i p_i\\right)^2$\n• रूपांतरण नियम: $E(aX + b) = aE(X) + b$, $\\quad \\operatorname{Var}(aX + b) = a^2\\operatorname{Var}(X)$।'
  },

  // 51. math-stats: सांख्यिकी (माध्य, प्रसरण, मानक विचलन)
  {
    id: 'hi-math-stat-01',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'सांख्यिकी (माध्य, प्रसरण, मानक विचलन)',
    tag: 'Graph',
    front: 'प्रसरण ($\\sigma^2$) का सबसे उपयोगी गणना सूत्र तथा मूल बिंदु (Origin) व पैमाने (Scale) में परिवर्तन का $\\bar{x}$ और $\\sigma^2$ पर क्या प्रभाव पड़ता है?',
    back: '• प्रसरण: $\\sigma^2 = \\frac{\\sum x_i^2}{n} - (\\bar{x})^2$\n• यदि प्रत्येक प्रेक्षण को $y_i = ax_i + b$ से बदलें:\n  - नया माध्य: $\\bar{y} = a\\bar{x} + b$\n  - नया मानक विचलन: $\\sigma_y = |a|\\sigma_x$\n  - नया प्रसरण: $\\sigma_y^2 = a^2\\sigma_x^2$ (अचर $b$ जोड़ने-घटाने से $\\sigma^2$ **नहीं बदलता**!)।',
    diagram: 'math-normal-dist'
  },
  {
    id: 'hi-math-stat-02',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'सांख्यिकी (माध्य, प्रसरण, मानक विचलन)',
    tag: 'Formula',
    front: 'दो समूहों $(n_1, \\bar{x}_1, \\sigma_1^2)$ और $(n_2, \\bar{x}_2, \\sigma_2^2)$ को मिलाने पर संयुक्त माध्य ($\\bar{x}$) और संयुक्त प्रसरण ($\\sigma^2$) का सूत्र क्या है?',
    back: '• संयुक्त माध्य: $\\bar{x} = \\frac{n_1 \\bar{x}_1 + n_2 \\bar{x}_2}{n_1 + n_2}$\n• संयुक्त प्रसरण: $\\sigma^2 = \\frac{n_1(\\sigma_1^2 + d_1^2) + n_2(\\sigma_2^2 + d_2^2)}{n_1 + n_2}$, जहाँ $d_1 = \\bar{x}_1 - \\bar{x}$ और $d_2 = \\bar{x}_2 - \\bar{x}$।\n• **शॉर्टकट**: $\\sigma^2 = \\frac{n_1\\sigma_1^2 + n_2\\sigma_2^2}{n_1+n_2} + \\frac{n_1 n_2}{(n_1+n_2)^2}(\\bar{x}_1 - \\bar{x}_2)^2$!'
  },
  {
    id: 'hi-math-stat-03',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'सांख्यिकी (माध्य, प्रसरण, मानक विचलन)',
    tag: 'Shortcut',
    front: 'प्रथम $n$ प्राकृत संख्याओं ($1, 2, \\dots, n$) तथा $n$ पदों की AP ($a, a+d, \\dots$) का प्रसरण ($\\sigma^2$) सीधे क्या होता है?',
    back: '• प्रथम $n$ प्राकृत संख्याएँ: $\\bar{x} = \\frac{n+1}{2}$, $\\quad \\sigma^2 = \\frac{n^2 - 1}{12}$।\n• किसी भी $n$ पदों की AP (सार्व अंतर $d$): $\\sigma^2 = \\frac{n^2 - 1}{12}\\cdot d^2$!\n(जैसे प्रथम $n$ विषम या सम संख्याओं में $d = 2 \\Rightarrow \\sigma^2 = \\frac{n^2 - 1}{3}$ — 3 सेकंड में उत्तर!)'
  },
  {
    id: 'hi-math-stat-04',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'सांख्यिकी (माध्य, प्रसरण, मानक विचलन)',
    tag: 'Concept',
    front: 'माध्य विचलन (Mean Deviation) किसके सापेक्ष न्यूनतम होता है और वर्ग विचलनों का योग $\\sum (x_i - a)^2$ किस $a$ पर न्यूनतम होता है?',
    back: '• निरपेक्ष विचलनों का योग $\\sum |x_i - a|$ (अर्थात् माध्य विचलन) **माध्यिका (Median)** पर न्यूनतम होता है!\n• वर्ग विचलनों का योग $\\sum (x_i - a)^2$ **माध्य ($a = \\bar{x}$)** पर न्यूनतम होता है: $\\sum (x_i - a)^2 = n\\sigma^2 + n(\\bar{x} - a)^2$।'
  },
  {
    id: 'hi-math-stat-05',
    chapterId: 'math-stats',
    subject: 'maths',
    chapter: 'सांख्यिकी (माध्य, प्रसरण, मानक विचलन)',
    tag: 'Shortcut',
    front: 'गलत प्रेक्षण सुधारने (Wrong Observation Correction) के प्रश्नों में सही $\\bar{x}$ और सही $\\sigma^2$ कैसे निकालते हैं?',
    back: '1. पहले गलत डेटा से $\\sum x_{\\text{wrong}} = n\\bar{x}$ और $\\sum x_{\\text{wrong}}^2 = n(\\sigma^2 + \\bar{x}^2)$ निकालें।\n2. सही योग $= \\sum x_{\\text{wrong}} - (\\text{गलत मान}) + (\\text{सही मान})$।\n3. सही वर्गों का योग $= \\sum x_{\\text{wrong}}^2 - (\\text{गलत})^2 + (\\text{सही})^2$।\n4. अब सही $\\bar{x}_{\\text{new}}$ और $\\sigma_{\\text{new}}^2 = \\frac{\\sum x_{\\text{new}}^2}{n} - (\\bar{x}_{\\text{new}})^2$ निकालें!'
  },

  // 52. math-trig: त्रिकोणमिति एवं प्रतिलोम त्रिकोणमितीय फलन
  {
    id: 'hi-math-trig-01',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'त्रिकोणमिति एवं प्रतिलोम त्रिकोणमितीय फलन',
    tag: 'Graph',
    front: 'प्रमुख प्रतिलोम त्रिकोणमितीय फलनों ($\\sin^{-1}x, \\cos^{-1}x, \\tan^{-1}x$) के मुख्य मान परिसर (Range) और पूरक सर्वसमिकाएँ क्या हैं?',
    back: '• $\\sin^{-1}x \\in \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, $\\quad \\cos^{-1}x \\in [0, \\pi]$, $\\quad \\tan^{-1}x \\in \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$।\n• पूरक सूत्र: $\\sin^{-1}x + \\cos^{-1}x = \\frac{\\pi}{2}$ ($|x|\\le 1$); $\\tan^{-1}x + \\cot^{-1}x = \\frac{\\pi}{2}$ ($x \\in \\mathbb{R}$)।\n• ऋणात्मक तर्क: $\\cos^{-1}(-x) = \\pi - \\cos^{-1}x$, $\\cot^{-1}(-x) = \\pi - \\cot^{-1}x$, जबकि $\\sin^{-1}(-x) = -\\sin^{-1}x$, $\\tan^{-1}(-x) = -\\tan^{-1}x$।',
    diagram: 'math-itf-graphs'
  },
  {
    id: 'hi-math-trig-02',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'त्रिकोणमिति एवं प्रतिलोम त्रिकोणमितीय फलन',
    tag: 'JEE Trap',
    front: '$\\tan^{-1}x + \\tan^{-1}y$ का पूरा टुकड़ों में (Piecewise) सूत्र क्या है? छात्र कहाँ गलती करते हैं?',
    back: 'यदि $x > 0, y > 0$:\n$$\\tan^{-1}x + \\tan^{-1}y = \\begin{cases} \\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right) & xy < 1 \\\\ \\pi + \\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right) & xy > 1 \\\\ \\frac{\\pi}{2} & xy = 1 \\end{cases}$$\n**JEE Trap**: जब $xy > 1$ हो तो **$+\\pi$ जोड़ना अनिवार्य** है, अन्यथा उत्तर ऋणात्मक आ जाएगा!'
  },
  {
    id: 'hi-math-trig-03',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'त्रिकोणमिति एवं प्रतिलोम त्रिकोणमितीय फलन',
    tag: 'Shortcut',
    front: 'त्रिकोणमितीय गुणनफलों के 3 सबसे प्रसिद्ध JEE शॉर्टकट ($\\sin(60^\\circ-\\theta)\\sin\\theta\\sin(60^\\circ+\\theta)$ और $\\cos$ गुणनफल श्रेणी) क्या हैं?',
    back: '1. $\\sin\\theta\\sin(60^\\circ-\\theta)\\sin(60^\\circ+\\theta) = \\frac{1}{4}\\sin 3\\theta$\n2. $\\cos\\theta\\cos(60^\\circ-\\theta)\\cos(60^\\circ+\\theta) = \\frac{1}{4}\\cos 3\\theta$\n3. $\\tan\\theta\\tan(60^\\circ-\\theta)\\tan(60^\\circ+\\theta) = \\tan 3\\theta$\n4. **डबल-कोण गुणनफल**: $\\cos\\theta\\cos 2\\theta\\cos 4\\theta\\dots\\cos(2^{n-1}\\theta) = \\frac{\\sin(2^n\\theta)}{2^n\\sin\\theta}$!'
  },
  {
    id: 'hi-math-trig-04',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'त्रिकोणमिति एवं प्रतिलोम त्रिकोणमितीय फलन',
    tag: 'Formula',
    front: 'व्यंजक $a\\sin\\theta + b\\cos\\theta$ का परिसर (Range) और कोणों $15^\\circ, 18^\\circ, 36^\\circ$ के मान क्या होते हैं?',
    back: '• $-\\sqrt{a^2 + b^2} \\le a\\sin\\theta + b\\cos\\theta \\le \\sqrt{a^2 + b^2}$।\n• $\\sin 15^\\circ = \\frac{\\sqrt{3}-1}{2\\sqrt{2}}$, $\\quad \\tan 15^\\circ = 2 - \\sqrt{3}$, $\\quad \\tan 75^\\circ = 2 + \\sqrt{3}$।\n• $\\sin 18^\\circ = \\frac{\\sqrt{5}-1}{4} = \\cos 72^\\circ$; $\\quad \\cos 36^\\circ = \\frac{\\sqrt{5}+1}{4} = \\sin 54^\\circ$।'
  },
  {
    id: 'hi-math-trig-05',
    chapterId: 'math-trig',
    subject: 'maths',
    chapter: 'त्रिकोणमिति एवं प्रतिलोम त्रिकोणमितीय फलन',
    tag: 'JEE Trap',
    front: '$\\sin^{-1}(\\sin x)$ और $\\cos^{-1}(\\cos x)$ का मान तब कैसे निकालते हैं जब $x$ मुख्य परिसर से बाहर हो (जैसे $\\sin^{-1}(\\sin 10)$)?',
    back: '$\\sin^{-1}(\\sin x) = x$ केवल $x \\in [-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$ में सत्य है!\n• सामान्य $x$ के लिए $x$ के सबसे नजदीक $\\pi$ का गुणज $k\\pi$ देखें:\n  - $\\sin^{-1}(\\sin 10)$: $3\\pi \\approx 9.42$, अतः $10 \\in [\\frac{5\\pi}{2}, \\frac{7\\pi}{2}]$ (ढाल $-1$) $\\implies 3\\pi - 10$!\n  - $\\cos^{-1}(\\cos 10)$: $3\\pi \\approx 9.42 < 10 < 4\\pi \\implies 4\\pi - 10$ (जो $[0, \\pi]$ में है!)।'
  },

  // 53. math-lines: सरल रेखाएँ
  {
    id: 'hi-math-lines-01',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'सरल रेखाएँ',
    tag: 'Formula',
    front: 'बिंदु $(x_1, y_1)$ से रेखा $ax + by + c = 0$ पर (i) लंबवत दूरी, (ii) लंबपाद (Foot) और (iii) प्रतिबिंब (Image) के सीधे सूत्र क्या हैं?',
    back: '• लंबवत दूरी: $p = \\frac{|ax_1 + by_1 + c|}{\\sqrt{a^2 + b^2}}$ (समांतर रेखाओं के बीच $\\frac{|c_1 - c_2|}{\\sqrt{a^2+b^2}}$)।\n• **लंबपाद $(h, k)$**: $\\frac{h - x_1}{a} = \\frac{k - y_1}{b} = -\\frac{ax_1 + by_1 + c}{a^2 + b^2}$\n• **प्रतिबिंब $(h, k)$**: $\\frac{h - x_1}{a} = \\frac{k - y_1}{b} = -\\frac{2(ax_1 + by_1 + c)}{a^2 + b^2}$।'
  },
  {
    id: 'hi-math-lines-02',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'सरल रेखाएँ',
    tag: 'Concept',
    front: 'त्रिभुज के चारों केंद्रों — केंद्रक ($G$), परिकेंद्र ($O$), लंबकेंद्र ($H$), अंतःकेंद्र ($I$) — के बीच ऑयलर रेखा संबंध क्या है? समकोण त्रिभुज में $O$ और $H$ कहाँ होते हैं?',
    back: '• **ऑयलर रेखा**: $H, G, O$ संरेख होते हैं और केंद्रक $G$ रेखाखंड $HO$ को **$2 : 1$** के अनुपात में बाँटता है ($HG : GO = 2 : 1$)!\n• **समकोण त्रिभुज** में: लंबकेंद्र $H =$ **समकोण वाला शीर्ष**, तथा परिकेंद्र $O =$ **कर्ण का मध्य-बिंदु**!\n• अंतःकेंद्र: $I = \\left(\\frac{ax_1+bx_2+cx_3}{a+b+c}, \\frac{ay_1+by_2+cy_3}{a+b+c}\\right)$।'
  },
  {
    id: 'hi-math-lines-03',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'सरल रेखाएँ',
    tag: 'Formula',
    front: 'दो रेखाओं $a_1x+b_1y+c_1=0$ और $a_2x+b_2y+c_2=0$ के न्यूनकोण और अधिककोण समद्विभाजक कैसे पहचानते हैं?',
    back: 'पहले दोनों समीकरणों में $c_1 > 0$ और $c_2 > 0$ बनाएँ। फिर $a_1a_2 + b_1b_2$ का चिह्न देखें:\n• यदि $a_1a_2 + b_1b_2 > 0$: `$+$` चिह्न **अधिककोण** और `$-$ ` चिह्न **न्यूनकोण** समद्विभाजक देता है।\n• यदि $a_1a_2 + b_1b_2 < 0$: `$+$` चिह्न **न्यूनकोण** और `$-$` चिह्न **अधिककोण** समद्विभाजक देता है।\n(सदैव `$+$` चिह्न मूलबिंदु $(0,0)$ को समाहित करने वाला समद्विभाजक देता है!)'
  },
  {
    id: 'hi-math-lines-04',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'सरल रेखाएँ',
    tag: 'Formula',
    front: 'रेखा का प्राचलिक रूप (Parametric Form) और समघात द्विघात समीकरण $ax^2 + 2hxy + by^2 = 0$ के बीच का कोण क्या होता है?',
    back: '• **प्राचलिक रूप**: $\\frac{x - x_1}{\\cos\\theta} = \\frac{y - y_1}{\\sin\\theta} = r \\implies (x_1 + r\\cos\\theta, y_1 + r\\sin\\theta)$ ($r$ चिह्न सहित दूरी है — प्रतिच्छेदन दूरियों के लिए सर्वोत्तम!)।\n• रेखा युग्म $ax^2 + 2hxy + by^2 = 0$: $\\tan\\theta = \\left|\\frac{2\\sqrt{h^2 - ab}}{a + b}\\right|$; लंबवत शर्त **$a + b = 0$**; संपाती शर्त **$h^2 = ab$**।'
  },
  {
    id: 'hi-math-lines-05',
    chapterId: 'math-lines',
    subject: 'maths',
    chapter: 'सरल रेखाएँ',
    tag: 'Shortcut',
    front: 'रेखा कुल (Family of Lines) $L_1 + \\lambda L_2 = 0$ और किसी समांतर चतुर्भुज के क्षेत्रफल का रेखाओं से सीधा सूत्र क्या है?',
    back: '• यदि $ax + by + c = 0$ में $pa + qb + rc = 0$ दिया हो, तो रेखा सदैव एक स्थिर बिंदु $\\left(\\frac{p}{r}, \\frac{q}{r}\\right)$ से गुजरती है!\n• यदि समांतर चतुर्भुज की भुजाएँ $y = m_1x + c_1, y = m_1x + d_1$ तथा $y = m_2x + c_2, y = m_2x + d_2$ हों, तो क्षेत्रफल $= \\left|\\frac{(c_1 - d_1)(c_2 - d_2)}{m_1 - m_2}\\right|$।'
  },

  // 54. math-circles: वृत्त (Circles)
  {
    id: 'hi-math-cir-01',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'वृत्त (Circles)',
    tag: 'Formula',
    front: 'वृत्त $S: x^2 + y^2 + 2gx + 2fy + c = 0$ द्वारा अक्षों पर काटे गए अंतःखंड, स्पर्शरेखा की लंबाई तथा नियामक वृत्त (Director Circle) क्या हैं?',
    back: '• केंद्र $(-g, -f)$, त्रिज्या $r = \\sqrt{g^2 + f^2 - c}$।\n• $x$-अक्ष पर अंतःखंड $= 2\\sqrt{g^2 - c}$; $y$-अक्ष पर $= 2\\sqrt{f^2 - c}$।\n• बाह्य बिंदु $P(x_1, y_1)$ से स्पर्शरेखा की लंबाई $L = \\sqrt{S_1}$; तथा दोनों स्पर्शरेखाओं व जीवा से बने त्रिभुज का क्षेत्रफल $= \\frac{r L^3}{r^2 + L^2}$।\n• **नियामक वृत्त** (लंबवत स्पर्शरेखाओं का बिंदुपथ): $(x-h)^2 + (y-k)^2 = 2r^2$।'
  },
  {
    id: 'hi-math-cir-02',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'वृत्त (Circles)',
    tag: 'Formula',
    front: 'दो वृत्तों के बीच उभयनिष्ठ स्पर्शरेखाओं की संख्या (5 स्थितियाँ) और दो वृत्तों के लंबकोणीय (Orthogonal) होने की शर्त क्या है?',
    back: 'माना केंद्रों के बीच दूरी $d = C_1 C_2$:\n• $d > r_1 + r_2$: 4 स्पर्शरेखाएँ; $\\quad d = r_1 + r_2$ (बाह्य स्पर्श): 3\n• $|r_1 - r_2| < d < r_1 + r_2$: 2; $\\quad d = |r_1 - r_2|$ (अंतः स्पर्श): 1; $\\quad d < |r_1 - r_2|$: 0।\n• **लंबकोणीय वृत्त शर्त**: **$2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$** (या $d^2 = r_1^2 + r_2^2$)!'
  },
  {
    id: 'hi-math-cir-03',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'वृत्त (Circles)',
    tag: 'Shortcut',
    front: 'शांकवों व वृत्त में $T = 0$, $T = S_1$, और $S S_1 = T^2$ किन-किन रेखाओं के समीकरण देते हैं?',
    back: '• **$T = 0$**: वृत्त पर स्थित बिंदु पर स्पर्शरेखा, या बाह्य बिंदु से **स्पर्श जीवा (Chord of Contact)**।\n• **$T = S_1$**: वह जीवा जिसका **मध्य-बिंदु $(x_1, y_1)$** है!\n• **$S S_1 = T^2$**: बाह्य बिंदु $(x_1, y_1)$ से खींची गई **स्पर्शरेखा युग्म** का संयुक्त समीकरण।\n• दो वृत्तों की मूलाक्ष (Radical Axis) / उभयनिष्ठ जीवा: **$S_1 - S_2 = 0$** (जब $x^2, y^2$ गुणांक $1$ हों)।'
  },
  {
    id: 'hi-math-cir-04',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'वृत्त (Circles)',
    tag: 'Formula',
    front: 'किसी रेखा $L = 0$ को बिंदु $(x_1, y_1)$ पर स्पर्श करने वाले वृत्त कुल (Family of Circles) और व्यास रूप (Diameter Form) के समीकरण क्या हैं?',
    back: '• बिंदु $(x_1, y_1)$ पर रेखा $L = 0$ को स्पर्श करने वाला वृत्त कुल:\n  $$(x - x_1)^2 + (y - y_1)^2 + \\lambda L = 0$$\n• दो वृत्तों के प्रतिच्छेदन से जाने वाला वृत्त कुल: $S_1 + \\lambda S_2 = 0$ ($\\lambda \\neq -1$)।\n• व्यास रूप (सिरे $(x_1,y_1), (x_2,y_2)$): $(x-x_1)(x-x_2) + (y-y_1)(y-y_2) = 0$।'
  },
  {
    id: 'hi-math-cir-05',
    chapterId: 'math-circles',
    subject: 'maths',
    chapter: 'वृत्त (Circles)',
    tag: 'Formula',
    front: 'दो वृत्तों की अनुप्रस्थ (TCT) और उभयनिष्ठ सीधी स्पर्शरेखा (DCT) की लंबाई के सूत्र क्या हैं?',
    back: '• सीधी उभयनिष्ठ स्पर्शरेखा (Direct Common Tangent): $L_{\\text{DCT}} = \\sqrt{d^2 - (r_1 - r_2)^2}$\n• तिर्यक उभयनिष्ठ स्पर्शरेखा (Transverse Common Tangent): $L_{\\text{TCT}} = \\sqrt{d^2 - (r_1 + r_2)^2}$\n• वृत्त $x^2 + y^2 = r^2$ पर ढाल $m$ की स्पर्शरेखा: $y = mx \\pm r\\sqrt{1 + m^2}$।'
  },

  // 55. math-conics: शंकु परिच्छेद (परवलय, दीर्घवृत्त, अतिपरवलय)
  {
    id: 'hi-math-con-01',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'शंकु परिच्छेद (परवलय, दीर्घवृत्त, अतिपरवलय)',
    tag: 'Diagram',
    front: 'परवलय $y^2 = 4ax$ की नाभीय जीवा (Focal Chord) के सिरों $t_1, t_2$ का संबंध, लंबाई तथा $m$-ढाल की स्पर्शरेखा व अभिलंब क्या हैं?',
    back: '• प्राचलिक बिंदु $(at^2, 2at)$; नाभीय दूरी $= x + a = a(1 + t^2)$।\n• **नाभीय जीवा**: **$t_1 t_2 = -1$**; लंबाई $= a(t_1 - t_2)^2 = a\\left(t + \\frac{1}{t}\\right)^2 = 4a\\csc^2\\alpha \\ge 4a$।\n• स्पर्शरेखा (ढाल $m$): $y = mx + \\frac{a}{m}$ (स्पर्श बिंदु $(\\frac{a}{m^2}, \\frac{2a}{m})$); नियामक वृत्त = नियता $x = -a$।\n• अभिलंब: $y = mx - 2am - am^3$।',
    diagram: 'math-parabola'
  },
  {
    id: 'hi-math-con-02',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'शंकु परिच्छेद (परवलय, दीर्घवृत्त, अतिपरवलय)',
    tag: 'Diagram',
    front: 'दीर्घवृत्त $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ ($a > b$) की उत्केंद्रता $e$, नाभिलंब जीवा, नाभीय दूरियाँ तथा स्पर्शरेखा की शर्त क्या है?',
    back: '• $b^2 = a^2(1 - e^2)$, नाभियाँ $(\\pm ae, 0)$, नियताएँ $x = \\pm\\frac{a}{e}$, नाभिलंब (LR) $= \\frac{2b^2}{a}$।\n• नाभीय दूरियाँ: $PS = a - ex$, $PS\' = a + ex \\implies PS + PS\' = 2a$।\n• स्पर्शरेखा (ढाल $m$): $y = mx \\pm \\sqrt{a^2m^2 + b^2}$; नियामक वृत्त: $x^2 + y^2 = a^2 + b^2$।\n• सहायक वृत्त (Auxiliary Circle): $x^2 + y^2 = a^2$ (दोनों नाभियों से किसी स्पर्शरेखा पर लंबों का गुणनफल सदैव **$b^2$** होता है!)।',
    diagram: 'math-ellipse'
  },
  {
    id: 'hi-math-con-03',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'शंकु परिच्छेद (परवलय, दीर्घवृत्त, अतिपरवलय)',
    tag: 'Diagram',
    front: 'अतिपरवलय $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ की उत्केंद्रता, संयुग्मी अतिपरवलय के साथ संबंध, अनंतस्पर्शी तथा आयतीय अतिपरवलय ($xy = c^2$) के गुण क्या हैं?',
    back: '• $b^2 = a^2(e^2 - 1)$, $|PS - PS\'| = 2a$, LR $= \\frac{2b^2}{a}$, अनंतस्पर्शी $y = \\pm\\frac{b}{a}x$।\n• संयुग्मी अतिपरवलय ($e_2$) के साथ संबंध: **$\\frac{1}{e_1^2} + \\frac{1}{e_2^2} = 1$**।\n• स्पर्शरेखा: $y = mx \\pm \\sqrt{a^2m^2 - b^2}$; नियामक वृत्त: $x^2 + y^2 = a^2 - b^2$ (तभी जब $a > b$)।\n• आयतीय अतिपरवलय ($a = b$): उत्केंद्रता **$e = \\sqrt{2}$** (सदैव!)।',
    diagram: 'math-hyperbola'
  },
  {
    id: 'hi-math-con-04',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'शंकु परिच्छेद (परवलय, दीर्घवृत्त, अतिपरवलय)',
    tag: 'Shortcut',
    front: 'परवलय $y^2 = 4ax$ पर बिंदु $t_1$ और $t_2$ की स्पर्शरेखाओं का प्रतिच्छेदन बिंदु और अभिलंब $t_1$ के पुनः मिलने का बिंदु ($t_2$) क्या है?',
    back: '• $t_1$ व $t_2$ पर स्पर्शरेखाओं का प्रतिच्छेदन बिंदु: **$(a t_1 t_2,\\; a(t_1 + t_2))$** (अर्थात् भुजों का GM, कोटियों का AM!)।\n• यदि $t_1$ पर खींचा गया अभिलंब परवलय को पुनः $t_2$ पर मिले: **$t_2 = -t_1 - \\frac{2}{t_1}$** (न्यूनतम $|t_2| = 2\\sqrt{2}$ जब $t_1 = \\pm\\sqrt{2}$)।\n• किसी बिंदु से परवलय पर अधिकतम 3 अभिलंब खींचे जा सकते हैं: $m_1 + m_2 + m_3 = 0$।'
  },
  {
    id: 'hi-math-con-05',
    chapterId: 'math-conics',
    subject: 'maths',
    chapter: 'शंकु परिच्छेद (परवलय, दीर्घवृत्त, अतिपरवलय)',
    tag: 'Concept',
    front: 'शांकवों का परावर्तन गुणधर्म (Reflection Property) क्या है, जिस पर JEE में बार-बार सीधे प्रश्न बनते हैं?',
    back: '• **परवलय**: अक्ष के समांतर आने वाली किरण परावर्तन के बाद **नाभि (Focus)** से गुजरती है।\n• **दीर्घवृत्त**: एक नाभि $S$ से निकलने वाली किरण परावर्तन के बाद दूसरी नाभि $S\'$ से गुजरती है (अभिलंब $\\angle SPS\'$ को अंतः समद्विभाजित करता है)।\n• **अतिपरवलय**: एक नाभि की ओर निर्देशित किरण परावर्तन के बाद दूसरी नाभि से आती प्रतीत होती है।\n• समान नाभियों (Confocal) वाले दीर्घवृत्त और अतिपरवलय एक-दूसरे को सदैव **समकोण ($90^\\circ$)** पर काटते हैं!'
  },

  // 56. math-lcd: सीमा, सांतत्य एवं अवकलनीयता
  {
    id: 'hi-math-lcd-01',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'सीमा, सांतत्य एवं अवकलनीयता',
    tag: 'Graph',
    front: 'मापांक फलन $|x|$ और $x|x|$ की $x = 0$ पर सांतत्य व अवकलनीयता में क्या अंतर है? और उत्पाद $f(x)\\cdot g(x)$ कब अवकलनीय होता है?',
    back: '• $|x|$ बिंदु $x = 0$ पर संतत है किंतु तीखे कोने (Sharp Corner) के कारण **अवकलनीय नहीं** है ($\\text{LHD} = -1 \\neq \\text{RHD} = +1$)।\n• $x|x|$ बिंदु $x = 0$ पर **अवकलनीय है** ($f\'(0) = 0$)!\n• **JEE शॉर्टकट**: यदि $f(x)$ किसी बिंदु $a$ पर अवकलनीय है और $g(x)$ संतत किंतु अ-अवकलनीय है (जैसे $|x-a|$), तो $f(x)g(x)$ बिंदु $x = a$ पर तभी अवकलनीय होगा जब **$f(a) = 0$** हो!',
    diagram: 'math-mod-corner'
  },
  {
    id: 'hi-math-lcd-02',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'सीमा, सांतत्य एवं अवकलनीयता',
    tag: 'Shortcut',
    front: 'अनिश्चित रूप $1^\\infty$ को हल करने का सुपर-शॉर्टकट और मानक टेलर प्रसार (Series Expansions) क्या हैं?',
    back: '• **$1^\\infty$ रूप**: यदि $\\lim_{x\\to a} f(x) = 1$ और $\\lim_{x\\to a} g(x) = \\infty$, तो:\n  $$\\lim_{x\\to a} [f(x)]^{g(x)} = e^{\\lim_{x\\to a} (f(x) - 1)\\,g(x)}$$\n• **टेलर प्रसार ($x \\to 0$)** (L’Hopital से भी तेज!):\n  $\\sin x = x - \\frac{x^3}{6} + \\dots$, $\\quad \\cos x = 1 - \\frac{x^2}{2} + \\frac{x^4}{24}$, $\\quad \\tan x = x + \\frac{x^3}{3}$,\n  $e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!}$, $\\quad \\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3}$।'
  },
  {
    id: 'hi-math-lcd-03',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'सीमा, सांतत्य एवं अवकलनीयता',
    tag: 'Formula',
    front: 'न्यूटन-लाइब्निट्ज़ नियम (Leibniz Rule) से समाकल की सीमाओं में $x$ होने पर अवकलन कैसे करते हैं?',
    back: '$$\\frac{d}{dx}\\int_{g(x)}^{h(x)} f(t)\\,dt = f(h(x))\\cdot h\'(x) - f(g(x))\\cdot g\'(x)$$\n(JEE में $\\frac{0}{0}$ रूप की समाकल सीमाओं पर L’Hopital नियम के साथ हर वर्ष पूछा जाता है!)'
  },
  {
    id: 'hi-math-lcd-04',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'सीमा, सांतत्य एवं अवकलनीयता',
    tag: 'JEE Trap',
    front: 'सैंडविच प्रमेय (Sandwich Theorem) और $\\lim_{x\\to 0} x^n \\sin(1/x)$ के $x = 0$ पर सांतत्य व अवकलनीयता की शर्तें क्या हैं?',
    back: 'फलन $f(x) = x^n \\sin(1/x)$ ($x \\neq 0$), $f(0) = 0$ के लिए:\n• **संतत**: $n > 0$ पर।\n• **अवकलनीय**: $n > 1$ पर ($f\'(0) = 0$)।\n• **$f\'(x)$ भी संतत**: $n > 2$ पर!\n• (यही नियम $x^n \\cos(1/x)$ के लिए भी सत्य है।)'
  },
  {
    id: 'hi-math-lcd-05',
    chapterId: 'math-lcd',
    subject: 'maths',
    chapter: 'सीमा, सांतत्य एवं अवकलनीयता',
    tag: 'Concept',
    front: 'असंततता के प्रकार और $[f(x)]$ या $\\max(f(x), g(x))$ के अ-अवकलनीयता बिंदु तेजी से कैसे गिनें?',
    back: '• $[f(x)]$ उन बिंदुओं पर असंतत हो सकता है जहाँ $f(x)$ कोई **पूर्णांक** मान ले (किंतु स्थानीय उच्छिष्ठ/निम्निष्ठ पर जाँच जरूरी!)।\n• $\\max(f(x), g(x))$ और $\\min(f(x), g(x))$ दो संतत फलनों के लिए सदैव **संतत** होते हैं, और केवल उन्हीं **प्रतिच्छेदन बिंदुओं** पर अ-अवकलनीय होते हैं जहाँ दोनों वक्र अलग-अलग ढाल ($f\' \\neq g\'$) से एक-दूसरे को काटते हैं!'
  },

  // 57. math-aod: अवकलज के अनुप्रयोग (AOD)
  {
    id: 'hi-math-aod-01',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'अवकलज के अनुप्रयोग (AOD)',
    tag: 'Concept',
    front: 'रोल का प्रमेय (Rolle’s Theorem) और लैग्रांज का माध्य मान प्रमेय (LMVT) क्या हैं? बहुपद के वास्तविक मूलों की संख्या कैसे सीमित करते हैं?',
    back: '• **LMVT** ($[a,b]$ में संतत, $(a,b)$ में अवकलनीय): $\\exists\\, c \\in (a,b)$ ताकि $f\'(c) = \\frac{f(b) - f(a)}{b - a}$।\n• **रोल प्रमेय**: यदि $f(a) = f(b)$ भी हो, तो $f\'(c) = 0$ का कम से कम एक मूल $(a, b)$ में होगा!\n• **निष्कर्ष**: $f(x) = 0$ के किन्हीं भी दो वास्तविक मूलों के बीच $f\'(x) = 0$ का कम से कम एक मूल अवश्य होता है।'
  },
  {
    id: 'hi-math-aod-02',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'अवकलज के अनुप्रयोग (AOD)',
    tag: 'Concept',
    front: 'एकदिष्टता (Monotonicity) में निरंतर वर्धमान (Strictly Increasing) की शर्त क्या है? क्या $f\'(x) = 0$ कुछ बिंदुओं पर संभव है?',
    back: '• **JEE Trap**: $f(x)$ निरंतर वर्धमान होता है यदि $f\'(x) \\ge 0$ हो और $f\'(x) = 0$ किसी **अंतराल** में नहीं, केवल **अलग-अलग बिंदुओं** पर हो (उदा. $f(x) = x^3$ में $f\'(0) = 0$, फिर भी यह $\\mathbb{R}$ पर निरंतर वर्धमान है!)।\n• त्रिघात $ax^3 + bx^2 + cx + d$ के एकैकी (सदैव एकदिष्ट) होने की शर्त: $f\'(x) = 0$ का **$D \\le 0 \\iff b^2 \\le 3ac$**!'
  },
  {
    id: 'hi-math-aod-03',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'अवकलज के अनुप्रयोग (AOD)',
    tag: 'Concept',
    front: 'स्थानीय उच्चिष्ठ/निम्निष्ठ (Local Extrema) और नति परिवर्तन बिंदु (Point of Inflection) की पहचान कैसे करें? क्रांतिक बिंदु (Critical Points) कौन से होते हैं?',
    back: '• **क्रांतिक बिंदु**: वे सभी बिंदु जहाँ $f\'(x) = 0$ **या** $f\'(x)$ अपरिभाषित हो (जैसे $|x|$ का $x=0$ पर निम्निष्ठ है!)।\n• प्रथम अवकलज परीक्षण: $f\'(x)$ का चिह्न $+\\to -$ (उच्चिष्ठ), $-\\to +$ (निम्निष्ठ), न बदले तो नति परिवर्तन बिंदु।\n• उच्च कोटि परीक्षण: यदि पहला अशून्य अवकलज $f^{(n)}(c) \\neq 0$ है, तो सम $n$ पर चरम मान ($<0$ उच्चिष्ठ, $>0$ निम्निष्ठ) और विषम $n$ पर नति परिवर्तन बिंदु!'
  },
  {
    id: 'hi-math-aod-04',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'अवकलज के अनुप्रयोग (AOD)',
    tag: 'Shortcut',
    front: 'मानक अधिकतम-न्यूनतम (Optimization) के 3 सुपर-शॉर्टकट परिणाम (गोले में बेलन/शंकु, $x^{1/x}$, और $e^\\pi$ बनाम $\\pi^e$) क्या हैं?',
    back: '1. $f(x) = \\frac{\\ln x}{x}$ का अधिकतम मान $x = e$ पर होता है $\\implies \\mathbf{e^\\pi > \\pi^e}$ और $x^{1/x}$ भी $x = e$ पर अधिकतम!\n2. त्रिज्या $R$ के गोले के अंदर अधिकतम आयतन का **बेलन**: ऊँचाई $h = \\frac{2R}{\\sqrt{3}}$; **शंकु**: ऊँचाई $h = \\frac{4R}{3}$, आयतन $= \\frac{8}{27}\\times$ गोले का आयतन!\n3. दो वक्रों के बीच **न्यूनतम दूरी** सदैव उनके **उभयनिष्ठ अभिलंब (Common Normal)** के अनुदिश होती है!'
  },
  {
    id: 'hi-math-aod-05',
    chapterId: 'math-aod',
    subject: 'maths',
    chapter: 'अवकलज के अनुप्रयोग (AOD)',
    tag: 'Formula',
    front: 'त्रिघात समीकरण $x^3 + px + q = 0$ के ठीक 3 भिन्न वास्तविक मूल होने की शर्त (AOD से) क्या है?',
    back: '$f(x) = x^3 + px + q \\Rightarrow f\'(x) = 3x^2 + p = 0$ के दो वास्तविक मूल ($p < 0$) होने चाहिए और दोनों चरम मानों का गुणनफल $f(x_1)\\cdot f(x_2) < 0$ होना चाहिए:\n$$\\mathbf{4p^3 + 27q^2 < 0}$$\n• यदि $4p^3 + 27q^2 = 0$: एक पुनरावृत्त वास्तविक मूल।\n• यदि $4p^3 + 27q^2 > 0$: केवल 1 वास्तविक मूल।'
  },

  // 58. math-indef: अनिश्चित समाकलन
  {
    id: 'hi-math-indef-01',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'अनिश्चित समाकलन',
    tag: 'Shortcut',
    front: 'खंडशः समाकलन (Integration by Parts) के दो सबसे प्रसिद्ध JEE शॉर्टकट रूप ($e^x[f(x)+f\'(x)]$ और $f(x)+xf\'(x)$) क्या हैं?',
    back: '1. $\\int e^x\\,[f(x) + f\'(x)]\\,dx = e^x f(x) + C$\n   (सामान्य रूप: $\\int e^{kx}[k f(x) + f\'(x)]\\,dx = e^{kx} f(x) + C$)\n2. $\\int [f(x) + x f\'(x)]\\,dx = x f(x) + C$\n• **ILATE क्रम** (प्रथम फलन चयन): Inverse, Logarithmic, Algebraic, Trigonometric, Exponential।'
  },
  {
    id: 'hi-math-indef-02',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'अनिश्चित समाकलन',
    tag: 'Formula',
    front: 'तीन विशेष मानक समाकल ($\\int \\frac{dx}{x^2+a^2}$, $\\int \\frac{dx}{x^2-a^2}$, $\\int \\frac{dx}{\\sqrt{x^2\\pm a^2}}$ और $\\int \\sqrt{a^2-x^2}\\,dx$) क्या हैं?',
    back: '• $\\int \\frac{dx}{x^2 + a^2} = \\frac{1}{a}\\tan^{-1}\\left(\\frac{x}{a}\\right) + C$\n• $\\int \\frac{dx}{x^2 - a^2} = \\frac{1}{2a}\\ln\\left|\\frac{x-a}{x+a}\\right| + C$\n• $\\int \\frac{dx}{\\sqrt{x^2 \\pm a^2}} = \\ln\\left|x + \\sqrt{x^2 \\pm a^2}\\right| + C$\n• $\\int \\sqrt{a^2 - x^2}\\,dx = \\frac{x}{2}\\sqrt{a^2 - x^2} + \\frac{a^2}{2}\\sin^{-1}\\left(\\frac{x}{a}\\right) + C$।'
  },
  {
    id: 'hi-math-indef-03',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'अनिश्चित समाकलन',
    tag: 'Shortcut',
    front: 'अपरिमेय व द्विघात जुड़वाँ रूप $\\int \\frac{x^2 \\pm 1}{x^4 + kx^2 + 1}\\,dx$ को हल करने की मानक ट्रिक क्या है?',
    back: 'अंश और हर दोनों को **$x^2$** से भाग दें:\n• यदि अंश में $1 + \\frac{1}{x^2}$ बने $\\Rightarrow$ प्रतिस्थापन $t = x - \\frac{1}{x}$ रखें (हर में $x^2 + \\frac{1}{x^2} = t^2 + 2$)!\n• यदि अंश में $1 - \\frac{1}{x^2}$ बने $\\Rightarrow$ प्रतिस्थापन $t = x + \\frac{1}{x}$ रखें (हर में $x^2 + \\frac{1}{x^2} = t^2 - 2$)!'
  },
  {
    id: 'hi-math-indef-04',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'अनिश्चित समाकलन',
    tag: 'Formula',
    front: '$\\int e^{ax}\\sin(bx)\\,dx$ और $\\int e^{ax}\\cos(bx)\\,dx$ के सीधे याद रखने योग्य सूत्र क्या हैं?',
    back: '• $\\int e^{ax}\\sin(bx)\\,dx = \\frac{e^{ax}}{a^2 + b^2}[a\\sin(bx) - b\\cos(bx)] + C$\n• $\\int e^{ax}\\cos(bx)\\,dx = \\frac{e^{ax}}{a^2 + b^2}[a\\cos(bx) + b\\sin(bx)] + C$\n• विशेष समाकल: $\\int \\sec x\\,dx = \\ln|\\sec x + \\tan x| + C = \\ln\\left|\\tan\\left(\\frac{\\pi}{4} + \\frac{x}{2}\\right)\\right| + C$।'
  },
  {
    id: 'hi-math-indef-05',
    chapterId: 'math-indef',
    subject: 'maths',
    chapter: 'अनिश्चित समाकलन',
    tag: 'Shortcut',
    front: 'उच्च घात वाले अपरिमेय समाकल $\\int \\frac{dx}{x^n(1 + x^n)^{1/n}}$ या $\\int \\frac{dx}{(px+q)\\sqrt{ax^2+bx+c}}$ के मानक प्रतिस्थापन क्या हैं?',
    back: '• कोष्ठक से $x$ की **उच्चतम घात बाहर** निकालें (जैसे $(1 + x^n)^{1/n} = x(x^{-n} + 1)^{1/n}$), फिर $x^{-n} + 1 = t$ रखें!\n• $\\int \\frac{dx}{(px+q)\\sqrt{ax^2+bx+c}}$ में **$px + q = \\frac{1}{t}$** रखें।\n• $\\int \\frac{dx}{(ax^2+b)\\sqrt{cx^2+d}}$ में पहले $x = \\frac{1}{t}$ रखें (फिर अंदर वाला रूट $= u$)!'
  },

  // 59. math-def: निश्चित समाकलन
  {
    id: 'hi-math-def-01',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'निश्चित समाकलन',
    tag: 'Shortcut',
    front: 'निश्चित समाकलन का **किंग नियम (King’s Property)** और **क्वीन नियम (Queen’s Property)** क्या हैं? इनका सबसे प्रसिद्ध परिणाम क्या है?',
    back: '• **किंग नियम**: $\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx$\n  - सुपर परिणाम: $\\int_a^b \\frac{f(x)}{f(x) + f(a+b-x)}\\,dx = \\frac{b - a}{2}$ (जैसे $\\int_0^{\\pi/2} \\frac{\\sin^n x}{\\sin^n x + \\cos^n x}\\,dx = \\frac{\\pi}{4}$!)।\n• **क्वीन नियम**: $\\int_0^{2a} f(x)\\,dx = \\begin{cases} 2\\int_0^a f(x)\\,dx & f(2a-x) = f(x) \\\\ 0 & f(2a-x) = -f(x) \\end{cases}$।'
  },
  {
    id: 'hi-math-def-02',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'निश्चित समाकलन',
    tag: 'Shortcut',
    front: 'वालिस सूत्र (Wallis’ Formula): $\\int_0^{\\pi/2} \\sin^m x \\cos^n x\\,dx$ का सबसे तेज शॉर्टकट क्या है?',
    back: '$$\\int_0^{\\pi/2} \\sin^m x \\cos^n x\\,dx = \\frac{[(m-1)(m-3)\\dots][(n-1)(n-3)\\dots]}{(m+n)(m+n-2)\\dots} \\times K$$\nजहाँ यदि **$m$ और $n$ दोनों सम** हों तो $K = \\frac{\\pi}{2}$, अन्यथा $K = 1$!\n(उदाहरण: $\\int_0^{\\pi/2} \\sin^4 x \\cos^2 x\\,dx = \\frac{(3\\cdot 1)(1)}{6\\cdot 4\\cdot 2}\\cdot\\frac{\\pi}{2} = \\frac{\\pi}{32}$।)'
  },
  {
    id: 'hi-math-def-03',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'निश्चित समाकलन',
    tag: 'Formula',
    front: 'योग की सीमा के रूप में निश्चित समाकल (Limit of a Sum) को कैसे बदलते हैं?',
    back: '$$\\lim_{n\\to\\infty} \\frac{1}{n} \\sum_{r=a}^{b} f\\left(\\frac{r}{n}\\right) = \\int_{\\alpha}^{\\beta} f(x)\\,dx$$\nप्रतिस्थापन नियम: $\\frac{r}{n} \\to x$, $\\quad \\frac{1}{n} \\to dx$, $\\quad$ निचली सीमा $\\alpha = \\lim_{n\\to\\infty}\\frac{a}{n}$, $\\quad$ ऊपरी सीमा $\\beta = \\lim_{n\\to\\infty}\\frac{b}{n}$!'
  },
  {
    id: 'hi-math-def-04',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'निश्चित समाकलन',
    tag: 'Formula',
    front: 'आवर्ती फलनों (Periodic $f(x+T)=f(x)$) तथा सम/विषम गुणधर्म ($\\int_{-a}^a \\frac{f(x)}{1 + b^x}\\,dx$) के शॉर्टकट क्या हैं?',
    back: '• आवर्ती गुणधर्म: $\\int_0^{nT} f(x)\\,dx = n\\int_0^T f(x)\\,dx$, तथा $\\int_{a+nT}^{b+nT} f(x)\\,dx = \\int_a^b f(x)\\,dx$।\n• **अति-लोकप्रिय JEE सूत्र**: यदि $f(x)$ **सम फलन** ($f(-x) = f(x)$) हो, तो किसी भी $b > 0$ के लिए:\n  $$\\int_{-a}^{a} \\frac{f(x)}{1 + b^x}\\,dx = \\int_0^a f(x)\\,dx$$ (आधार $b$ से पूर्णतः स्वतंत्र!)'
  },
  {
    id: 'hi-math-def-05',
    chapterId: 'math-def',
    subject: 'maths',
    chapter: 'निश्चित समाकलन',
    tag: 'Formula',
    front: 'दो अति-मानक निश्चित समाकल $\\int_0^{\\pi/2} \\ln(\\sin x)\\,dx$ और $\\int_0^\\pi x f(\\sin x)\\,dx$ के सीधे मान क्या हैं?',
    back: '• $\\int_0^{\\pi/2} \\ln(\\sin x)\\,dx = \\int_0^{\\pi/2} \\ln(\\cos x)\\,dx = \\mathbf{-\\frac{\\pi}{2}\\ln 2}$\n• $\\int_0^{\\pi} x f(\\sin x)\\,dx = \\frac{\\pi}{2}\\int_0^{\\pi} f(\\sin x)\\,dx = \\pi\\int_0^{\\pi/2} f(\\sin x)\\,dx$ (किंग नियम से $x$ गायब हो जाता है!)।\n• $\\int_0^{\\pi/2} \\ln(\\tan x)\\,dx = 0$।'
  },

  // 60. math-area: वक्रों से घिरा क्षेत्रफल
  {
    id: 'hi-math-area-01',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'वक्रों से घिरा क्षेत्रफल',
    tag: 'Diagram',
    front: 'दो परवलयों $y^2 = 4ax$ और $x^2 = 4by$ के बीच घिरा क्षेत्रफल तथा परवलय व रेखा $y = mx$ के बीच का क्षेत्रफल क्या होता है?',
    back: '• $y^2 = 4ax$ और $x^2 = 4by$ के बीच घिरा क्षेत्रफल $= \\mathbf{\\frac{16ab}{3}}$!\n• परवलय $y^2 = 4ax$ और रेखा $y = mx$ के बीच का क्षेत्रफल $= \\mathbf{\\frac{8a^2}{3m^3}}$।\n• परवलय $y^2 = 4ax$ और उसके नाभिलंब ($x = a$) के बीच का क्षेत्रफल $= \\frac{8a^2}{3}$।',
    diagram: 'math-area-parabolas'
  },
  {
    id: 'hi-math-area-02',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'वक्रों से घिरा क्षेत्रफल',
    tag: 'Shortcut',
    front: 'आर्किमिडीज शॉर्टकट: किसी भी परवलय $y = ax^2 + bx + c$ और किसी रेखा $y = mx + k$ के बीच घिरे क्षेत्रफल का 2-सेकंड का सूत्र क्या है?',
    back: 'यदि दोनों के प्रतिच्छेदन बिंदुओं के $x$-निर्देशांक $\\alpha$ और $\\beta$ हों ($ax^2 + (b-m)x + (c-k) = 0$ के मूल):\n$$\\text{Area} = \\frac{|a|}{6}|\\beta - \\alpha|^3 = \\frac{D^{3/2}}{6a^2}$$\n• आयत नियम: परवलय का चाप अपने परिगत आयत के क्षेत्रफल का ठीक **$\\frac{2}{3}$** घेरता है!'
  },
  {
    id: 'hi-math-area-03',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'वक्रों से घिरा क्षेत्रफल',
    tag: 'Formula',
    front: 'दीर्घवृत्त $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ का कुल क्षेत्रफल और प्रथम चतुर्थांश में $\\frac{x}{a} + \\frac{y}{b} = 1$ से कटे लघु खंड का क्षेत्रफल क्या है?',
    back: '• दीर्घवृत्त का कुल क्षेत्रफल $= \\pi ab$ (प्रथम चतुर्थांश $= \\frac{\\pi ab}{4}$)।\n• दीर्घवृत्त व जीवा $\\frac{x}{a} + \\frac{y}{b} = 1$ के बीच लघु क्षेत्रफल $= \\frac{\\pi ab}{4} - \\frac{ab}{2} = \\frac{ab}{4}(\\pi - 2)$।\n• **$|x|/a + |y|/b = 1$** (समचतुर्भुज) का कुल क्षेत्रफल $= 2ab$।'
  },
  {
    id: 'hi-math-area-04',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'वक्रों से घिरा क्षेत्रफल',
    tag: 'Shortcut',
    front: 'साइन/कोसाइन चाप $y = \\sin x$ ($0$ से $\\pi$) का क्षेत्रफल तथा प्रतिलोम फलन $y = f^{-1}(x)$ का क्षेत्रफल कैसे निकालें?',
    back: '• $\\int_0^\\pi \\sin x\\,dx = \\mathbf{2}$ (प्रत्येक अर्ध-चाप का क्षेत्रफल $= 2$; $y = A\\sin(\\omega x)$ के एक चाप का $= \\frac{2A}{\\omega}$)।\n• **प्रतिलोम फलन सर्वसमिका**: यदि $f(a) = c$ और $f(b) = d$ (एकदिष्ट), तो:\n  $$\\int_a^b f(x)\\,dx + \\int_c^d f^{-1}(y)\\,dy = bd - ac$$ (आयत क्षेत्रफल का अंतर — समाकलन किए बिना उत्तर!)'
  },
  {
    id: 'hi-math-area-05',
    chapterId: 'math-area',
    subject: 'maths',
    chapter: 'वक्रों से घिरा क्षेत्रफल',
    tag: 'JEE Trap',
    front: 'असमिका-आधारित क्षेत्रफल प्रश्नों (जैसे $\\{(x,y): y^2 \\le 4x,\\; x+y \\le 3,\\; y \\ge 0\\}$) को हल करने का सुरक्षित तरीका क्या है?',
    back: '1. पहले सभी सीमा वक्रों के **प्रतिच्छेदन बिंदु** निकालें।\n2. एक परीक्षण बिंदु (जैसे $(1, 1)$) डालकर प्रत्येक असमिका की सही दिशा छायांकित करें।\n3. यदि ऊपर-नीचे के वक्र बदलते हों (ऊर्ध्वाधर पट्टी में 2 भाग बनते हों), तो **क्षैतिज पट्टी ($dy$)** का प्रयोग करें: $\\int_{y_1}^{y_2} (x_{\\text{right}} - x_{\\text{left}})\\,dy$ — इससे एक ही समाकल में काम हो जाता है!'
  },

  // 61. math-de: अवकल समीकरण
  {
    id: 'hi-math-de-01',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'अवकल समीकरण',
    tag: 'Formula',
    front: 'रैखिक अवकल समीकरण $\\frac{dy}{dx} + P(x)y = Q(x)$ का समाकलन गुणक (IF) और व्यापक हल क्या होता है?',
    back: '• समाकलन गुणक: $\\text{IF} = e^{\\int P(x)\\,dx}$\n• व्यापक हल: $y \\cdot (\\text{IF}) = \\int Q(x) \\cdot (\\text{IF})\\,dx + C$\n• यदि $x$ में रैखिक हो ($\\frac{dx}{dy} + P(y)x = Q(y)$): $\\text{IF} = e^{\\int P(y)\\,dy}$ और $x\\cdot(\\text{IF}) = \\int Q(y)(\\text{IF})\\,dy + C$।\n• **बर्नौली समीकरण** ($\\frac{dy}{dx} + Py = Qy^n$): $y^n$ से भाग दें और $y^{1-n} = t$ रखें!'
  },
  {
    id: 'hi-math-de-02',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'अवकल समीकरण',
    tag: 'Shortcut',
    front: 'यथार्थ अवकल (Exact Differentials) के 6 सबसे लोकप्रिय JEE रूप कौन-से हैं जो देखते ही समाकलित हो जाते हैं?',
    back: '1. $x\\,dy + y\\,dx = d(xy)$\n2. $\\frac{x\\,dy - y\\,dx}{x^2} = d\\left(\\frac{y}{x}\\right)$\n3. $\\frac{y\\,dx - x\\,dy}{y^2} = d\\left(\\frac{x}{y}\\right)$\n4. $\\frac{x\\,dy - y\\,dx}{x^2 + y^2} = d\\left(\\tan^{-1}\\frac{y}{x}\\right)$\n5. $\\frac{x\\,dy - y\\,dx}{xy} = d\\left(\\ln\\frac{y}{x}\\right)$\n6. $\\frac{x\\,dx + y\\,dy}{x^2 + y^2} = \\frac{1}{2}d(\\ln(x^2+y^2))$।'
  },
  {
    id: 'hi-math-de-03',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'अवकल समीकरण',
    tag: 'JEE Trap',
    front: 'अवकल समीकरण की कोटि (Order) और घात (Degree) की परिभाषा क्या है? घात कब परिभाषित **नहीं** होती?',
    back: '• **कोटि (Order)**: उपस्थित उच्चतम अवकलज की कोटि (सदैव परिभाषित)।\n• **घात (Degree)**: भिन्नात्मक व ऋणात्मक घातों से मुक्त करने के बाद, यदि समीकरण अवकलजों में **बहुपद** हो, तो उच्चतम कोटि अवकलज की अधिकतम घात।\n• **अपवाद**: यदि कोई अवकलज $\\sin(y\')$, $e^{y\'}$, या $\\ln(y\'\')$ के अंदर फँसा हो (और हटाया न जा सके), तो घात **अपरिभाषित (Not Defined)** होती है!'
  },
  {
    id: 'hi-math-de-04',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'अवकल समीकरण',
    tag: 'Concept',
    front: 'समघात (Homogeneous) अवकल समीकरण $\\frac{dy}{dx} = f(y/x)$ और लंबकोणीय संछेदी (Orthogonal Trajectory) निकालने की विधि क्या है?',
    back: '• **समघात**: $y = vx \\implies \\frac{dy}{dx} = v + x\\frac{dv}{dx}$ रखें — चर तुरंत पृथक हो जाते हैं!\n• **लंबकोणीय संछेदी (Orthogonal Trajectory)**:\n  1. दिए गए वक्र कुल का अवकल समीकरण बनाएँ (स्वेच्छ अचर हटाकर)।\n  2. $\\frac{dy}{dx}$ को **$-\\frac{dx}{dy}$** से प्रतिस्थापित करें।\n  3. नया अवकल समीकरण हल करें!'
  },
  {
    id: 'hi-math-de-05',
    chapterId: 'math-de',
    subject: 'maths',
    chapter: 'अवकल समीकरण',
    tag: 'Formula',
    front: 'किसी वक्र कुल में स्वतंत्र स्वेच्छ अचरों की संख्या और अवकल समीकरण की कोटि में क्या संबंध है? (सावधानी सहित)',
    back: 'अवकल समीकरण की कोटि $=$ **स्वतंत्र** स्वेच्छ अचरों की संख्या!\n• **JEE Trap**: $y = c_1 e^{x + c_2} = (c_1 e^{c_2}) e^x = C e^x$ में केवल **1** स्वतंत्र अचर है (कोटि = 1, न कि 2!)।\n• इसी प्रकार $y = c_1\\cos(x + c_2) + c_3 e^{x + c_4}$ में केवल **3** स्वतंत्र अचर हैं ($c_1, c_2$, तथा $c_3 e^{c_4}$)।'
  },

  // 62. math-vectors: सदिश बीजगणित
  {
    id: 'hi-math-vec-01',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'सदिश बीजगणित',
    tag: 'Diagram',
    front: 'अदिश त्रिक गुणनफल (Scalar Triple Product $[\\vec{a}\\;\\vec{b}\\;\\vec{c}]$) का ज्यामितीय अर्थ, समतलीयता की शर्त और गुणधर्म क्या हैं?',
    back: '• $[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = (\\vec{a}\\times\\vec{b})\\cdot\\vec{c}$ = समांतर षट्फलक (Parallelepiped) का आयतन।\n• चतुष्फलक (Tetrahedron) का आयतन $= \\frac{1}{6}|[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|$।\n• तीन सदिशों के **समतलीय (Coplanar)** होने की शर्त: $[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = 0$।\n• महत्वपूर्ण परिणाम: $[\\vec{a}+\\vec{b}\\;\\;\\vec{b}+\\vec{c}\\;\\;\\vec{c}+\\vec{a}] = 2[\\vec{a}\\;\\vec{b}\\;\\vec{c}]$, और $[\\vec{a}\\times\\vec{b}\\;\\;\\vec{b}\\times\\vec{c}\\;\\;\\vec{c}\\times\\vec{a}] = [\\vec{a}\\;\\vec{b}\\;\\vec{c}]^2$!',
    diagram: 'math-box-product'
  },
  {
    id: 'hi-math-vec-02',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'सदिश बीजगणित',
    tag: 'Formula',
    front: 'सदिश त्रिक गुणनफल (Vector Triple Product) $\\vec{a}\\times(\\vec{b}\\times\\vec{c})$ और $(\\vec{a}\\times\\vec{b})\\times\\vec{c}$ के सूत्र (1-3-2 नियम) क्या हैं?',
    back: '• $\\vec{a}\\times(\\vec{b}\\times\\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}$ (यह $\\vec{b}$ व $\\vec{c}$ के तल में और $\\vec{a}$ के लंबवत होता है!)\n• $(\\vec{a}\\times\\vec{b})\\times\\vec{c} = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{b}\\cdot\\vec{c})\\vec{a}$।\n• **ट्रिक**: बाहर वाले सदिश का दूर वाले से डॉट $\\times$ पास वाला $-$ पास वाले से डॉट $\\times$ दूर वाला!'
  },
  {
    id: 'hi-math-vec-03',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'सदिश बीजगणित',
    tag: 'Formula',
    front: 'लैग्रांज सर्वसमिका (Lagrange’s Identity) और सदिश $\\vec{a}$ का $\\vec{b}$ पर प्रक्षेप (Projection) सदिश क्या होता है?',
    back: '• **लैग्रांज सर्वसमिका**: $|\\vec{a}\\times\\vec{b}|^2 + (\\vec{a}\\cdot\\vec{b})^2 = |\\vec{a}|^2 |\\vec{b}|^2$।\n• $\\vec{a}$ का $\\vec{b}$ पर अदिश प्रक्षेप $= \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$; प्रक्षेप सदिश $= \\left(\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\right)\\vec{b}$।\n• त्रिभुज क्षेत्रफल $= \\frac{1}{2}|\\vec{a}\\times\\vec{b}|$; समांतर चतुर्भुज (विकर्ण $\\vec{d}_1, \\vec{d}_2$) $= \\frac{1}{2}|\\vec{d}_1\\times\\vec{d}_2|$।'
  },
  {
    id: 'hi-math-vec-04',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'सदिश बीजगणित',
    tag: 'Shortcut',
    front: 'किसी सदिश $\\vec{r}$ के लिए $(\\vec{r}\\cdot\\hat{i})\\hat{i} + (\\vec{r}\\cdot\\hat{j})\\hat{j} + (\\vec{r}\\cdot\\hat{k})\\hat{k}$ और $\\hat{i}\\times(\\vec{r}\\times\\hat{i}) + \\hat{j}\\times(\\vec{r}\\times\\hat{j}) + \\hat{k}\\times(\\vec{r}\\times\\hat{k})$ के सीधे मान क्या होते हैं?',
    back: '• $(\\vec{r}\\cdot\\hat{i})\\hat{i} + (\\vec{r}\\cdot\\hat{j})\\hat{j} + (\\vec{r}\\cdot\\hat{k})\\hat{k} = \\vec{r}$\n• $\\hat{i}\\times(\\vec{r}\\times\\hat{i}) + \\hat{j}\\times(\\vec{r}\\times\\hat{j}) + \\hat{k}\\times(\\vec{r}\\times\\hat{k}) = 2\\vec{r}$\n• $|\\vec{r}\\times\\hat{i}|^2 + |\\vec{r}\\times\\hat{j}|^2 + |\\vec{r}\\times\\hat{k}|^2 = 2|\\vec{r}|^2$!'
  },
  {
    id: 'hi-math-vec-05',
    chapterId: 'math-vectors',
    subject: 'maths',
    chapter: 'सदिश बीजगणित',
    tag: 'Concept',
    front: 'दो सदिशों $\\vec{a}$ और $\\vec{b}$ के कोण समद्विभाजक सदिश तथा सदिश समीकरण $\\vec{r}\\times\\vec{a} = \\vec{b}\\times\\vec{a}$ का हल क्या होता है?',
    back: '• **कोण समद्विभाजक**: $\\vec{d} = \\lambda(\\hat{a} \\pm \\hat{b})$ (**ध्यान दें**: सीधे $\\vec{a} + \\vec{b}$ नहीं, पहले **इकाई सदिश** $\\hat{a}, \\hat{b}$ बनाएँ!)।\n• यदि $\\vec{r}\\times\\vec{a} = \\vec{b}\\times\\vec{a} \\implies (\\vec{r} - \\vec{b})\\times\\vec{a} = \\vec{0} \\implies \\vec{r} = \\vec{b} + \\lambda\\vec{a}$ (जहाँ $\\lambda$ अदिश है जिसे दूसरी शर्त से निकालते हैं!)।'
  },

  // 63. math-3d: त्रिविमीय ज्यामिति (3D Geometry)
  {
    id: 'hi-math-3d-01',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: 'त्रिविमीय ज्यामिति (3D Geometry)',
    tag: 'Diagram',
    front: 'दो विषमतलीय रेखाओं (Skew Lines) $\\vec{r} = \\vec{a}_1 + \\lambda\\vec{b}_1$ और $\\vec{r} = \\vec{a}_2 + \\mu\\vec{b}_2$ के बीच न्यूनतम दूरी (Shortest Distance) का सूत्र क्या है?',
    back: '• **विषमतलीय रेखाएँ**: $d = \\left|\\frac{(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{b}_1 \\times \\vec{b}_2)}{|\\vec{b}_1 \\times \\vec{b}_2|}\\right|$\n• प्रतिच्छेदी / समतलीय रेखाओं की शर्त: $(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{b}_1 \\times \\vec{b}_2) = 0$ ($d = 0$)।\n• **समांतर रेखाएँ** ($\\vec{b}_1 = \\vec{b}_2 = \\vec{b}$): $d = \\frac{|(\\vec{a}_2 - \\vec{a}_1) \\times \\vec{b}|}{|\\vec{b}|}$।',
    diagram: 'math-skew-lines'
  },
  {
    id: 'hi-math-3d-02',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: 'त्रिविमीय ज्यामिति (3D Geometry)',
    tag: 'Shortcut',
    front: '3D में बिंदु $P(x_0, y_0, z_0)$ से रेखा $\\frac{x-x_1}{a} = \\frac{y-y_1}{b} = \\frac{z-z_1}{c}$ पर लंबपाद (Foot), प्रतिबिंब (Image) और दूरी निकालने की सबसे तेज विधि क्या है?',
    back: '1. रेखा पर कोई सामान्य बिंदु $Q(x_1 + a\\lambda,\\; y_1 + b\\lambda,\\; z_1 + c\\lambda)$ मानें।\n2. $\\overrightarrow{PQ} \\perp \\vec{b}$ लगाएँ: $a(x_Q - x_0) + b(y_Q - y_0) + c(z_Q - z_0) = 0$ से तुरंत $\\lambda$ मिल जाएगा!\n3. $Q$ ही **लंबपाद** है; दूरी $= |\\overrightarrow{PQ}|$; और **प्रतिबिंब** $P\' = 2Q - P$!'
  },
  {
    id: 'hi-math-3d-03',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: 'त्रिविमीय ज्यामिति (3D Geometry)',
    tag: 'Formula',
    front: 'दिक्-कोज्याओं ($l, m, n$) के मूल संबंध तथा घन (Cube) के किन्हीं दो विकर्णों के बीच का कोण क्या होता है?',
    back: '• $l^2 + m^2 + n^2 = 1 \\implies \\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$ तथा $\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2$।\n• घन के दो मुख्य विकर्णों के बीच का कोण: $\\cos\\theta = \\frac{1}{3} \\implies \\theta = \\cos^{-1}\\left(\\frac{1}{3}\\right)$।\n• यदि कोई रेखा घन के चारों विकर्णों से कोण $\\alpha, \\beta, \\gamma, \\delta$ बनाए: $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma + \\cos^2\\delta = \\frac{4}{3}$!'
  },
  {
    id: 'hi-math-3d-04',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: 'त्रिविमीय ज्यामिति (3D Geometry)',
    tag: 'JEE Trap',
    front: 'किसी रेखा के सममित समीकरण को पढ़ते समय सबसे आम JEE Trap क्या है? रेखाखंड $PQ$ का रेखा $(l, m, n)$ पर प्रक्षेप क्या होता है?',
    back: '• **JEE Trap**: $\\frac{2x - 4}{3} = \\frac{3 - y}{5} = \\frac{z + 1}{2}$ के दिक्-अनुपात $(3, 5, 2)$ **नहीं** हैं! पहले $x, y, z$ के गुणांक **$+1$** बनाएँ:\n  $\\frac{x - 2}{3/2} = \\frac{y - 3}{-5} = \\frac{z + 1}{2} \\Rightarrow \\text{DRs} = (3, -10, 4)$!\n• प्रक्षेप की लंबाई $= |l(x_2 - x_1) + m(y_2 - y_1) + n(z_2 - z_1)|$।'
  },
  {
    id: 'hi-math-3d-05',
    chapterId: 'math-3d',
    subject: 'maths',
    chapter: 'त्रिविमीय ज्यामिति (3D Geometry)',
    tag: 'Shortcut',
    front: 'दो विषमतलीय रेखाओं $L_1, L_2$ की न्यूनतम दूरी वाली उभयनिष्ठ लंब रेखा के सिरे ($P \\in L_1, Q \\in L_2$) कैसे निकालते हैं?',
    back: '1. $L_1$ पर सामान्य बिंदु $P(\\lambda)$ और $L_2$ पर $Q(\\mu)$ लें।\n2. $\\overrightarrow{PQ}$ दोनों दिशा सदिशों $\\vec{b}_1$ और $\\vec{b}_2$ के लंबवत है:\n   $$\\overrightarrow{PQ}\\cdot\\vec{b}_1 = 0 \\quad \\text{तथा} \\quad \\overrightarrow{PQ}\\cdot\\vec{b}_2 = 0$$\n3. इन दो रैखिक समीकरणों को हल कर $\\lambda, \\mu$ निकालें $\\Rightarrow$ तुरंत बिंदु $P, Q$, न्यूनतम दूरी $|PQ|$, और उभयनिष्ठ लंब रेखा का समीकरण मिल जाता है!'
  }
];
