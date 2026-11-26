// Manzil 2027 One-Shot Short Notes — Physics Part 3 (Electrodynamics II, Optics, Modern & Practical)
// Bilingual (English + Natural JEE Hindi) with KaTeX-compatible LaTeX

export const SHORT_NOTES_PHY_3 = [
  // =========================================================================
  // 1. ELECTROMAGNETIC INDUCTION (EMI)
  // =========================================================================
  {
    chapterId: 'phy-emi',
    subject: 'physics',
    weight: 2,
    readTime: '7 min',
    teacherStyle: 'Manzil 2027 · Physics (Saleem Sir / Varun Sir style)',
    youtubeQuery: 'Manzil 2027 Electromagnetic Induction JEE Wallah',
    diagrams: [],
    en: {
      title: 'Electromagnetic Induction (EMI)',
      tagline: 'Flux change creates EMF — Master Lenz Law, Motional EMF, Inductors & LR Circuits!',
      topics: [
        {
          heading: '1. Magnetic Flux, Faraday\'s Laws & Lenz\'s Law',
          points: [
            'Magnetic flux through a surface is $\\Phi_B = \\int \\vec{B} \\cdot d\\vec{A}$; for uniform field $\\Phi_B = BA\\cos\\theta$ (where $\\theta$ is angle between $\\vec{B}$ and area normal $\\vec{A}$, SI unit: Weber, $1\\text{ Wb} = 1\\text{ T}\\cdot\\text{m}^2$).',
            'Faraday\'s Law: Induced EMF equals the negative rate of change of magnetic flux, $\\varepsilon = -N\\frac{d\\Phi_B}{dt}$. Flux can change by varying $B$, area $A$, or orientation $\\theta$.',
            'Lenz\'s Law (Conservation of Energy): The induced current always flows in a direction that opposes the cause (change in flux) producing it — never blindly oppose $\\vec{B}$ itself!',
            'Induced charge $q = \\int i\\,dt = \\frac{N|\\Delta\\Phi_B|}{R}$ depends ONLY on total flux change and total resistance $R$ — completely independent of how fast or slow the flux changes.'
          ]
        },
        {
          heading: '2. Motional EMF, Rotating Rod & Rail-Gun Dynamics',
          points: [
            'A conductor moving with velocity $\\vec{v}$ in magnetic field $\\vec{B}$ develops motional EMF $\\varepsilon = \\int (\\vec{v} \\times \\vec{B}) \\cdot d\\vec{l}$. For mutually perpendicular $B, l, v$: $\\varepsilon = Blv$.',
            'Polarity shortcut: Use $(\\vec{v} \\times \\vec{B})$ — the direction of $\\vec{v} \\times \\vec{B}$ points toward the POSITIVE (higher potential) terminal of the moving rod.',
            'Rod of length $l$ rotating with angular velocity $\\omega$ about one end in perpendicular uniform $B$: $\\varepsilon = \\frac{1}{2}B\\omega l^2$. For a rotating Faraday disc of radius $R$, EMF between center and rim is $\\varepsilon = \\frac{1}{2}B\\omega R^2$.',
            'Sliding rod on rails under gravity/constant force $F$: magnetic braking force $F_B = \\frac{B^2 l^2 v}{R}$ opposes motion, giving terminal velocity $v_T = \\frac{F R}{B^2 l^2}$ (for vertical fall, $v_T = \\frac{mgR}{B^2 l^2}$).'
          ]
        },
        {
          heading: '3. Induced Electric Field (Time-Varying Magnetic Field)',
          points: [
            'A time-varying magnetic field creates a non-conservative, closed-loop induced electric field $\\vec{E}_{\\text{in}}$ governed by $\\oint \\vec{E}_{\\text{in}} \\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}$.',
            'Unlike electrostatic field, work done by $\\vec{E}_{\\text{in}}$ in a closed loop is NON-ZERO and potential difference between two points is path-dependent.',
            'For a long cylindrical region of radius $R$ with uniform $\\frac{dB}{dt}$: inside ($r \\le R$), $E_{\\text{in}} = \\frac{r}{2}\\left|\\frac{dB}{dt}\\right| \\propto r$; outside ($r > R$), $E_{\\text{in}} = \\frac{R^2}{2r}\\left|\\frac{dB}{dt}\\right| \\propto \\frac{1}{r}$.'
          ]
        },
        {
          heading: '4. Self Inductance, Mutual Inductance & Magnetic Energy',
          points: [
            'Self inductance $L = \\frac{N\\Phi}{i}$ (unit: Henry, $\\text{H}$), opposes current change via back EMF $\\varepsilon = -L\\frac{di}{dt}$. For a long solenoid: $L = \\mu_0 n^2 A l = \\frac{\\mu_0 N^2 A}{l}$.',
            'Magnetic energy stored in an inductor is $U = \\frac{1}{2}Li^2$, and magnetic energy density in space is $u_B = \\frac{B^2}{2\\mu_0}$.',
            'Mutual inductance $M$: flux in coil 2 due to $i_1$ in coil 1 is $\\Phi_2 = M i_1$ and $\\varepsilon_2 = -M\\frac{di_1}{dt}$. For coaxial solenoids: $M = \\mu_0 n_1 n_2 \\pi r_{\\text{inner}}^2 l$. Always $M = k\\sqrt{L_1 L_2}$ where $0 \\le k \\le 1$.',
            'Combinations: Series without coupling $L_{\\text{eq}} = L_1 + L_2$; with mutual coupling $L_{\\text{eq}} = L_1 + L_2 \\pm 2M$ ($+$ if fluxes add, $-$ if fluxes oppose). Parallel without coupling: $\\frac{1}{L_{\\text{eq}}} = \\frac{1}{L_1} + \\frac{1}{L_2}$.'
          ]
        },
        {
          heading: '5. LR Circuits (Growth & Decay) & AC Generator',
          points: [
            'Current growth in series LR circuit with battery $E$: $i(t) = i_0\\left(1 - e^{-t/\\tau}\\right)$, where steady current $i_0 = \\frac{E}{R}$ and inductive time constant $\\tau = \\frac{L}{R}$.',
            'Current decay (battery removed & shorted): $i(t) = i_0 e^{-t/\\tau}$. After $t = \\tau$, growing current reaches $63.2\\%$ of $i_0$ and decaying current falls to $36.8\\%$ of $i_0$.',
            'Switching rule: Just after closing switch ($t = 0^+$), an uncharged inductor acts as an OPEN circuit ($i = 0$); at steady state ($t \\to \\infty$), an ideal inductor acts as a SHORT circuit (zero resistance wire).',
            'AC Generator: Rotating coil of $N$ turns, area $A$ at angular speed $\\omega$ in uniform $B$ gives $\\varepsilon = NBA\\omega\\sin(\\omega t) = \\varepsilon_0\\sin(\\omega t)$.'
          ]
        }
      ],
      formulas: [
        { name: 'Faraday\'s Law of EMI', expr: '$\\varepsilon = -N\\frac{d\\Phi_B}{dt}, \\quad \\Phi_B = BA\\cos\\theta$' },
        { name: 'Total Induced Charge', expr: '$q = \\frac{N|\\Delta\\Phi_B|}{R_{\\text{total}}}$' },
        { name: 'Motional EMF (Straight Rod)', expr: '$\\varepsilon = (\\vec{v} \\times \\vec{B}) \\cdot \\vec{l} = Blv\\sin\\theta$' },
        { name: 'Rotating Rod / Faraday Disc', expr: '$\\varepsilon = \\frac{1}{2}B\\omega l^2$' },
        { name: 'Induced Electric Field (Cylinder)', expr: '$E_{\\text{in}} = \\frac{r}{2}\\left|\\frac{dB}{dt}\\right|\\,(r\\le R), \\quad \\frac{R^2}{2r}\\left|\\frac{dB}{dt}\\right|\\,(r>R)$' },
        { name: 'Self Inductance of Solenoid', expr: '$L = \\mu_0 n^2 A l = \\frac{\\mu_0 N^2 A}{l}$' },
        { name: 'Magnetic Energy & Density', expr: '$U = \\frac{1}{2}Li^2, \\quad u_B = \\frac{B^2}{2\\mu_0}$' },
        { name: 'Mutual Inductance & Coupling', expr: '$M = k\\sqrt{L_1 L_2}, \\quad M_{\\text{coaxial}} = \\mu_0 n_1 n_2 \\pi r_{\\text{inner}}^2 l$' },
        { name: 'Series Inductors with Coupling', expr: '$L_{\\text{eq}} = L_1 + L_2 \\pm 2M$' },
        { name: 'LR Growth, Decay & Time Constant', expr: '$i = i_0(1 - e^{-t/\\tau}), \\quad i = i_0 e^{-t/\\tau}, \\quad \\tau = \\frac{L}{R}$' }
      ],
      tricks: [
        'Star Trick: Curved Wire Effective Length — For ANY arbitrary curved wire moving in a uniform magnetic field, replace the curve by a straight vector $\\vec{l}_{\\text{eff}}$ directly joining its two endpoints! For a closed loop translating in uniform $B$, $\\vec{l}_{\\text{eff}} = 0 \\implies \\varepsilon_{\\text{net}} = 0$.',
        'Star Trick: Induced Charge Shortcut — Whenever JEE asks for total charge flown through a loop or galvanometer, IGNORE speed, acceleration, and time! Simply compute $q = \\frac{|\\Phi_f - \\Phi_i|}{R}$.',
        'Star Trick: $t = 0$ Open, $t = \\infty$ Short — In multi-branch RL circuits, immediately replace every inductor with an OPEN wire at $t = 0^+$ and a ZERO-resistance wire at $t \\to \\infty$ to get branch currents in 10 seconds!',
        'Star Trick: Rotating Rod About Off-Center Pivot — If a rod rotates about an interior point dividing it into lengths $a$ and $b$, the EMF between the two ends is simply $\\varepsilon = \\frac{1}{2}B\\omega|a^2 - b^2|$ (if pivoted at midpoint, net end-to-end EMF is ZERO!).'
      ],
      pyqFocus: [
        'NTA Favorite: Calculating total induced charge when a square/circular coil is rotated by $90^\\circ$ or $180^\\circ$ ($\\Delta\\Phi = 2NBA$ for $180^\\circ$ flip — students often forget the factor of 2!).',
        'High-Frequency Trap: In a rod rotating in uniform $B$, JEE often gives $v$ of the tip instead of $\\omega$ — remember $\\varepsilon = \\frac{1}{2}B\\omega l^2 = \\frac{1}{2}Blv_{\\text{tip}}$, NOT $Blv_{\\text{tip}}$.',
        'Repeated Pattern: Finding current through battery at $t = 0^+$ and $t \\to \\infty$ in a complex LR resistor network, and computing mutual inductance of a small inner loop placed inside a big square/circular loop ($M = \\Phi_{\\text{small}}/i_{\\text{big}}$).'
      ]
    },
    hi: {
      title: 'विद्युत-चुंबकीय प्रेरण (Electromagnetic Induction)',
      tagline: 'फ्लक्स बदला तो EMF बना — लेंज़ नियम, गतिक EMF, प्रेरक और LR परिपथ पक्का करें!',
      topics: [
        {
          heading: '1. चुंबकीय फ्लक्स, फैराडे के नियम और लेंज़ का नियम',
          points: [
            'किसी सतह से गुजरने वाला चुंबकीय फ्लक्स $\\Phi_B = \\int \\vec{B} \\cdot d\\vec{A}$; एकसमान क्षेत्र में $\\Phi_B = BA\\cos\\theta$ ($\\theta$, $\\vec{B}$ और क्षेत्रफल सदिश $\\vec{A}$ के बीच का कोण है; SI मात्रक: वेबर, $1\\text{ Wb} = 1\\text{ T}\\cdot\\text{m}^2$)।',
            'फैराडे का नियम: प्रेरित विद्युत वाहक बल (Induced EMF) चुंबकीय फ्लक्स में परिवर्तन की ऋणात्मक दर के बराबर होता है, $\\varepsilon = -N\\frac{d\\Phi_B}{dt}$। फ्लक्स $B$, क्षेत्रफल $A$, या कोण $\\theta$ बदलकर बदला जा सकता है।',
            'लेंज़ का नियम (ऊर्जा संरक्षण): प्रेरित धारा की दिशा सदैव उस कारण (फ्लक्स परिवर्तन) का विरोध करती है जिससे वह उत्पन्न हुई है — सीधे $\\vec{B}$ का नहीं, बल्कि $\\Delta\\Phi$ का विरोध होता है!',
            'प्रेरित आवेश $q = \\int i\\,dt = \\frac{N|\\Delta\\Phi_B|}{R}$ केवल कुल फ्लक्स परिवर्तन और कुल प्रतिरोध $R$ पर निर्भर करता है — यह समय या गति पर बिल्कुल निर्भर नहीं करता।'
          ]
        },
        {
          heading: '2. गतिक EMF (Motional EMF), घूर्णन छड़ और रेल-गन गतिकी',
          points: [
            'चुंबकीय क्षेत्र $\\vec{B}$ में वेग $\\vec{v}$ से चलते चालक में गतिक EMF $\\varepsilon = \\int (\\vec{v} \\times \\vec{B}) \\cdot d\\vec{l}$ होता है। परस्पर लंबवत $B, l, v$ के लिए $\\varepsilon = Blv$।',
            'ध्रुवता शॉर्टकट: $(\\vec{v} \\times \\vec{B})$ की दिशा हमेशा छड़ के धनात्मक (उच्च विभव) सिरे की ओर संकेत करती है।',
            'एक सिरे के परितः कोणीय वेग $\\omega$ से घूमती लंबाई $l$ की छड़ में $\\varepsilon = \\frac{1}{2}B\\omega l^2$। त्रिज्या $R$ की घूमती फैराडे चकती (disc) के केंद्र व परिधि के बीच $\\varepsilon = \\frac{1}{2}B\\omega R^2$।',
            'रेलों पर फिसलती छड़ पर चुंबकीय अवमंदन बल $F_B = \\frac{B^2 l^2 v}{R}$ गति का विरोध करता है, जिससे सीमांत वेग $v_T = \\frac{F R}{B^2 l^2}$ (ऊर्ध्वाधर गिरने पर $v_T = \\frac{mgR}{B^2 l^2}$) मिलता है।'
          ]
        },
        {
          heading: '3. प्रेरित विद्युत क्षेत्र (समय के साथ परिवर्ती चुंबकीय क्षेत्र)',
          points: [
            'समय के साथ बदलता चुंबकीय क्षेत्र एक असंरक्षी (non-conservative), बंद लूप वाला प्रेरित विद्युत क्षेत्र $\\vec{E}_{\\text{in}}$ उत्पन्न करता है: $\\oint \\vec{E}_{\\text{in}} \\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}$।',
            'स्थिरवैद्युत क्षेत्र के विपरीत, $\\vec{E}_{\\text{in}}$ द्वारा बंद पथ में किया गया कार्य अशून्य होता है और विभवांतर पथ पर निर्भर करता है।',
            'त्रिज्या $R$ के बेलनाकार क्षेत्र में एकसमान $\\frac{dB}{dt}$ के लिए: अंदर ($r \\le R$) $E_{\\text{in}} = \\frac{r}{2}\\left|\\frac{dB}{dt}\\right| \\propto r$; बाहर ($r > R$) $E_{\\text{in}} = \\frac{R^2}{2r}\\left|\\frac{dB}{dt}\\right| \\propto \\frac{1}{r}$।'
          ]
        },
        {
          heading: '4. स्वप्रेरण, अन्योन्य प्रेरण और चुंबकीय ऊर्जा',
          points: [
            'स्वप्रेरकत्व (Self Inductance) $L = \\frac{N\\Phi}{i}$ (मात्रक: हेनरी, $\\text{H}$), पश्च EMF $\\varepsilon = -L\\frac{di}{dt}$ द्वारा धारा परिवर्तन का विरोध करता है। लंबी परिनालिका के लिए $L = \\mu_0 n^2 A l = \\frac{\\mu_0 N^2 A}{l}$।',
            'प्रेरक में संचित चुंबकीय ऊर्जा $U = \\frac{1}{2}Li^2$ तथा चुंबकीय ऊर्जा घनत्व $u_B = \\frac{B^2}{2\\mu_0}$ होता है।',
            'अन्योन्य प्रेरकत्व (Mutual Inductance) $M$: कुंडली 1 में धारा $i_1$ के कारण कुंडली 2 में फ्लक्स $\\Phi_2 = Mi_1$ तथा $\\varepsilon_2 = -M\\frac{di_1}{dt}$। समाक्षीय परिनालिकाओं के लिए $M = \\mu_0 n_1 n_2 \\pi r_{\\text{inner}}^2 l$। सदैव $M = k\\sqrt{L_1 L_2}$ ($0 \\le k \\le 1$)।',
            'संयोजन: बिना युग्मन श्रेणीक्रम में $L_{\\text{eq}} = L_1 + L_2$; अन्योन्य युग्मन के साथ $L_{\\text{eq}} = L_1 + L_2 \\pm 2M$। बिना युग्मन समांतर क्रम में $\\frac{1}{L_{\\text{eq}}} = \\frac{1}{L_1} + \\frac{1}{L_2}$।'
          ]
        },
        {
          heading: '5. LR परिपथ (धारा वृद्धि व क्षय) तथा AC जनित्र',
          points: [
            'बैटरी $E$ के साथ श्रेणी LR परिपथ में धारा वृद्धि: $i(t) = i_0\\left(1 - e^{-t/\\tau}\\right)$, जहाँ स्थायी धारा $i_0 = \\frac{E}{R}$ और कालांक (time constant) $\\tau = \\frac{L}{R}$ है।',
            'धारा क्षय (बैटरी हटाकर लघुपथित करने पर): $i(t) = i_0 e^{-t/\\tau}$। $t = \\tau$ पर बढ़ती धारा $i_0$ का $63.2\\%$ तथा घटती धारा $36.8\\%$ हो जाती है।',
            'स्विचिंग नियम: स्विच बंद करते ही ($t = 0^+$) प्रेरक खुले परिपथ (OPEN circuit, $i=0$) की तरह और स्थायी अवस्था ($t \\to \\infty$) में आदर्श प्रेरक लघुपथ (SHORT circuit, शून्य प्रतिरोध) की तरह व्यवहार करता है।',
            'AC जनित्र (Generator): एकसमान $B$ में कोणीय वेग $\\omega$ से घूमती $N$ फेरों व क्षेत्रफल $A$ की कुंडली में प्रेरित EMF $\\varepsilon = NBA\\omega\\sin(\\omega t)$ होता है।'
          ]
        }
      ],
      formulas: [
        { name: 'फैराडे का प्रेरण नियम', expr: '$\\varepsilon = -N\\frac{d\\Phi_B}{dt}, \\quad \\Phi_B = BA\\cos\\theta$' },
        { name: 'कुल प्रेरित आवेश', expr: '$q = \\frac{N|\\Delta\\Phi_B|}{R_{\\text{total}}}$' },
        { name: 'गतिक EMF (सीधी छड़)', expr: '$\\varepsilon = (\\vec{v} \\times \\vec{B}) \\cdot \\vec{l} = Blv\\sin\\theta$' },
        { name: 'घूर्णन छड़ / फैराडे चकती', expr: '$\\varepsilon = \\frac{1}{2}B\\omega l^2$' },
        { name: 'प्रेरित विद्युत क्षेत्र (बेलन)', expr: '$E_{\\text{in}} = \\frac{r}{2}\\left|\\frac{dB}{dt}\\right|\\,(r\\le R), \\quad \\frac{R^2}{2r}\\left|\\frac{dB}{dt}\\right|\\,(r>R)$' },
        { name: 'परिनालिका का स्वप्रेरकत्व', expr: '$L = \\mu_0 n^2 A l = \\frac{\\mu_0 N^2 A}{l}$' },
        { name: 'चुंबकीय ऊर्जा व ऊर्जा घनत्व', expr: '$U = \\frac{1}{2}Li^2, \\quad u_B = \\frac{B^2}{2\\mu_0}$' },
        { name: 'अन्योन्य प्रेरकत्व व युग्मन', expr: '$M = k\\sqrt{L_1 L_2}, \\quad M_{\\text{coaxial}} = \\mu_0 n_1 n_2 \\pi r_{\\text{inner}}^2 l$' },
        { name: 'युग्मित श्रेणी प्रेरक', expr: '$L_{\\text{eq}} = L_1 + L_2 \\pm 2M$' },
        { name: 'LR धारा वृद्धि, क्षय व कालांक', expr: '$i = i_0(1 - e^{-t/\\tau}), \\quad i = i_0 e^{-t/\\tau}, \\quad \\tau = \\frac{L}{R}$' }
      ],
      tricks: [
        'स्टार ट्रिक: मुड़े तार की प्रभावी लंबाई — एकसमान चुंबकीय क्षेत्र में चलते किसी भी टेढ़े-मेढ़े तार को उसके दोनों सिरों को जोड़ने वाले सीधे सदिश $\\vec{l}_{\\text{eff}}$ से बदल दें! बंद लूप के लिए $\\vec{l}_{\\text{eff}} = 0 \\implies \\varepsilon_{\\text{net}} = 0$।',
        'स्टार ट्रिक: प्रेरित आवेश शॉर्टकट — जब भी प्रवाहित कुल आवेश पूछा जाए, वेग या समय को भूल जाएँ! सीधे $q = \\frac{|\\Phi_f - \\Phi_i|}{R}$ लगाएँ।',
        'स्टार ट्रिक: $t = 0$ खुला, $t = \\infty$ बंद तार — जटिल RL परिपथ में $t = 0^+$ पर हर प्रेरक को खुला तार (OPEN) और $t \\to \\infty$ पर सीधा तार (SHORT) मानकर 10 सेकंड में धारा निकालें!',
        'स्टार ट्रिक: बीच में कीलित घूर्णन छड़ — यदि छड़ अपने किसी आंतरिक बिंदु (भाग $a$ व $b$) के परितः घूमे, तो दोनों सिरों के बीच नेट EMF $\\varepsilon = \\frac{1}{2}B\\omega|a^2 - b^2|$ होगा (मध्यबिंदु पर कीलित होने पर नेट EMF शून्य!)।'
      ],
      pyqFocus: [
        'NTA फेवरेट: कुंडली को $90^\\circ$ या $180^\\circ$ घुमाने पर प्रेरित आवेश निकालना ($180^\\circ$ पलटने पर $\\Delta\\Phi = 2NBA$ होता है — छात्र अक्सर $2$ का गुणक भूल जाते हैं!)।',
        'कॉमन ट्रैप: घूमती छड़ के सिरे का वेग $v_{\\text{tip}}$ देने पर $\\varepsilon = \\frac{1}{2}Blv_{\\text{tip}}$ होता है, न कि $Blv_{\\text{tip}}$।',
        'बार-बार आने वाला पैटर्न: LR नेटवर्क में $t = 0^+$ व $t \\to \\infty$ पर बैटरी से धारा, तथा बड़े लूप के केंद्र पर रखे छोटे लूप का अन्योन्य प्रेरकत्व ($M = \\Phi_{\\text{small}}/i_{\\text{big}}$)।'
      ]
    }
  },

  // =========================================================================
  // 2. ALTERNATING CURRENT & EM WAVES
  // =========================================================================
  {
    chapterId: 'phy-ac',
    subject: 'physics',
    weight: 1,
    readTime: '7 min',
    teacherStyle: 'Manzil 2027 · Physics (Saleem Sir / Varun Sir style)',
    youtubeQuery: 'Manzil 2027 Alternating Current EM Waves JEE Wallah',
    diagrams: ['phy-lcr-resonance'],
    en: {
      title: 'Alternating Current & EM Waves',
      tagline: 'Guaranteed 2 easy questions — Master Phasors, LCR Resonance, Power Factor & EM Waves!',
      topics: [
        {
          heading: '1. AC Fundamentals: Average & RMS Values',
          points: [
            'Sinusoidal AC: $i = i_0\\sin(\\omega t + \\phi)$. Average over a FULL cycle is ZERO; average over a HALF cycle is $i_{\\text{avg}} = \\frac{2i_0}{\\pi} \\approx 0.637\\,i_0$.',
            'RMS (Root Mean Square) value represents equivalent DC producing the same heat: $i_{\\text{rms}} = \\frac{i_0}{\\sqrt{2}} \\approx 0.707\\,i_0$. AC ammeters and voltmeters always read RMS values!',
            'Mixed AC + DC / Harmonics: For $i = i_1 + i_2\\sin\\omega t + i_3\\cos(2\\omega t)$, RMS is $i_{\\text{rms}} = \\sqrt{i_1^2 + \\frac{i_2^2}{2} + \\frac{i_3^2}{2}}$ (orthogonal terms add in squares).'
          ]
        },
        {
          heading: '2. Pure R, L, C & Series LCR Phasor Analysis',
          points: [
            'Inductive reactance $X_L = \\omega L = 2\\pi f L$ (blocks high frequency, passes DC); Capacitive reactance $X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi f C}$ (blocks DC, passes high frequency).',
            'Phase relationship: In pure $R$, $V$ and $I$ are in phase ($\\phi = 0$); in pure $L$, $V$ leads $I$ by $90^\\circ$; in pure $C$, $I$ leads $V$ by $90^\\circ$.',
            'Series LCR Impedance: $Z = \\sqrt{R^2 + (X_L - X_C)^2}$, phase angle $\\tan\\phi = \\frac{X_L - X_C}{R}$, and source voltage $V = \\sqrt{V_R^2 + (V_L - V_C)^2}$.'
          ]
        },
        {
          heading: '3. Resonance, Quality Factor (Q) & Power in AC',
          points: [
            'Series Resonance occurs when $X_L = X_C \\implies \\omega_0 = \\frac{1}{\\sqrt{LC}}$, $f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$. At resonance: $Z_{\\min} = R$, current is MAXIMUM, $\\phi = 0$, $\\cos\\phi = 1$, and $V_L = V_C$ cancel out.',
            'Quality Factor (Sharpness of Resonance): $Q = \\frac{\\omega_0}{\\Delta\\omega} = \\frac{\\omega_0 L}{R} = \\frac{1}{\\omega_0 C R} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$, where bandwidth $\\Delta\\omega = \\frac{R}{L}$ (half-power points where $I = I_{\\max}/\\sqrt{2}$).',
            'Average Power: $P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi = I_{\\text{rms}}^2 R$, where power factor $\\cos\\phi = \\frac{R}{Z}$. Pure $L$ or $C$ consumes ZERO average power (wattless current $= I_{\\text{rms}}\\sin\\phi$).'
          ]
        },
        {
          heading: '4. Transformers & LC Oscillations',
          points: [
            'Ideal Transformer (works ONLY on AC, never DC!): $\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s}$. Step-up: $N_s > N_p$; Step-down: $N_s < N_p$.',
            'Real transformer efficiency $\\eta = \\frac{P_{\\text{out}}}{P_{\\text{in}}} = \\frac{V_s I_s}{V_p I_p}$. Energy losses: Eddy currents (reduced by laminated soft-iron core), Hysteresis (soft iron), Copper loss ($I^2 R$), Flux leakage.',
            'Undamped LC Oscillations: Energy oscillates between capacitor ($\\frac{q^2}{2C}$) and inductor ($\\frac{1}{2}Li^2$) with angular frequency $\\omega = \\frac{1}{\\sqrt{LC}}$ and $i_{\\max} = \\omega q_{\\max}$.'
          ]
        },
        {
          heading: '5. Maxwell\'s Displacement Current & Electromagnetic Waves',
          points: [
            'Displacement current $I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt}$ makes Ampere-Maxwell law $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0(I_c + I_d)$ continuous inside a charging capacitor ($I_d = I_c$).',
            'EM Wave properties: Transverse waves with $\\vec{E} \\perp \\vec{B} \\perp \\vec{c}$, in SAME phase, propagation direction along $\\vec{E} \\times \\vec{B}$, speed in vacuum $c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = \\frac{E_0}{B_0}$, in medium $v = \\frac{c}{\\sqrt{\\mu_r\\varepsilon_r}}$.',
            'Energy & Momentum: Average electric and magnetic energy densities are EQUAL: $u_E = u_B = \\frac{1}{4}\\varepsilon_0 E_0^2$, total $u_{\\text{avg}} = \\frac{1}{2}\\varepsilon_0 E_0^2 = \\frac{B_0^2}{2\\mu_0}$. Intensity $I = u_{\\text{avg}} c$. Radiation pressure $P = \\frac{I}{c}$ (absorbed) and $\\frac{2I}{c}$ (perfectly reflected).',
            'EM Spectrum (decreasing $\\lambda$, increasing $\\nu$): Radio $\\to$ Micro $\\to$ Infrared $\\to$ Visible $\\to$ UV $\\to$ X-rays $\\to$ Gamma rays.'
          ]
        }
      ],
      formulas: [
        { name: 'RMS of Mixed AC + DC', expr: '$i_{\\text{rms}} = \\sqrt{i_{\\text{dc}}^2 + \\frac{i_1^2}{2} + \\frac{i_2^2}{2}}$' },
        { name: 'Reactance & Impedance', expr: '$X_L = \\omega L, \\quad X_C = \\frac{1}{\\omega C}, \\quad Z = \\sqrt{R^2 + (X_L - X_C)^2}$' },
        { name: 'Series LCR Voltage & Phase', expr: '$V = \\sqrt{V_R^2 + (V_L - V_C)^2}, \\quad \\tan\\phi = \\frac{X_L - X_C}{R}$' },
        { name: 'Resonance Frequency & Q-Factor', expr: '$\\omega_0 = \\frac{1}{\\sqrt{LC}}, \\quad Q = \\frac{\\omega_0 L}{R} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$' },
        { name: 'Average Power & Power Factor', expr: '$P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi, \\quad \\cos\\phi = \\frac{R}{Z}$' },
        { name: 'Transformer Relation & Efficiency', expr: '$\\frac{V_s}{V_p} = \\frac{N_s}{N_p}, \\quad \\eta = \\frac{V_s I_s}{V_p I_p}$' },
        { name: 'Displacement Current', expr: '$I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt} = C\\frac{dV}{dt}$' },
        { name: 'EM Wave Speed & Field Ratio', expr: '$c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = \\frac{E_0}{B_0}, \\quad v = \\frac{c}{\\sqrt{\\mu_r\\varepsilon_r}}$' },
        { name: 'EM Energy Density & Intensity', expr: '$u_{\\text{avg}} = \\frac{1}{2}\\varepsilon_0 E_0^2 = \\frac{B_0^2}{2\\mu_0}, \\quad I = u_{\\text{avg}} c$' },
        { name: 'Radiation Pressure', expr: '$P_{\\text{abs}} = \\frac{I}{c}, \\quad P_{\\text{ref}} = \\frac{2I}{c}$' }
      ],
      tricks: [
        'Star Trick: "CIVIL" Phase Mnemonic — In **C**, **I** leads **V**; in **L**, **V** leads **I**! Zero confusion in phasor diagrams.',
        'Star Trick: Voltmeter Trap in LCR — Never do $V = V_R + V_L + V_C$ algebraically! Always use $V = \\sqrt{V_R^2 + (V_L - V_C)^2}$. At resonance, $V_L$ and $V_C$ can individually be LARGER than the supply voltage $V$ ($V_L = V_C = Q\\cdot V$)!',
        'Star Trick: EM Wave Vector Equation — Given $\\vec{E} = E_0\\sin(kx - \\omega t)\\hat{j}$, instantly get propagation $\\hat{c} = +\\hat{i}$, then $\\hat{B} = \\hat{c} \\times \\hat{E} = \\hat{i} \\times \\hat{j} = +\\hat{k}$, and $B_0 = E_0/c$ — solved in 5 seconds!',
        'Star Trick: EM Spectrum Order "RMI VUXG" — **R**adio, **M**icro, **I**nfrared, **V**isible, **U**V, **X**-rays, **G**amma (left to right: wavelength $\\downarrow$, frequency $\\uparrow$, energy $\\uparrow$).'
      ],
      pyqFocus: [
        'NTA Favorite: Given $\\vec{E}$ equation of an EM wave, find $\\vec{B}$ vector equation, wavelength $\\lambda = 2\\pi/k$, frequency $\\nu = \\omega/(2\\pi)$, and average intensity $I$.',
        'High-Frequency Question: Series LCR circuit with voltmeter readings across $R, L, C$, or finding change in power factor / resonant frequency when $L$ or $C$ is altered.',
        'Easy Bonus PYQ: Match the following for EM spectrum uses/sources (Microwaves $\\to$ radar/oven, IR $\\to$ remote/greenhouse, UV $\\to$ LASIK/water purifier, Gamma $\\to$ nuclear decay).'
      ]
    },
    hi: {
      title: 'प्रत्यावर्ती धारा एवं विद्युत-चुंबकीय तरंगें (AC & EM Waves)',
      tagline: 'पक्के 2 आसान प्रश्न — फेज़र, LCR अनुनाद, शक्ति गुणांक और EM तरंगें मिनटों में!',
      topics: [
        {
          heading: '1. प्रत्यावर्ती धारा (AC) के मूल सिद्धांत: औसत और RMS मान',
          points: [
            'ज्यावक्रीय AC: $i = i_0\\sin(\\omega t + \\phi)$। पूर्ण चक्र का औसत शून्य होता है; अर्ध चक्र का औसत $i_{\\text{avg}} = \\frac{2i_0}{\\pi} \\approx 0.637\\,i_0$ होता है।',
            'वर्ग माध्य मूल (RMS) मान समान ऊष्मा उत्पन्न करने वाली DC के बराबर होता है: $i_{\\text{rms}} = \\frac{i_0}{\\sqrt{2}} \\approx 0.707\\,i_0$। AC अमीटर व वोल्टमीटर सदैव RMS मान मापते हैं!',
            'मिश्रित AC + DC: $i = i_1 + i_2\\sin\\omega t + i_3\\cos(2\\omega t)$ के लिए $i_{\\text{rms}} = \\sqrt{i_1^2 + \\frac{i_2^2}{2} + \\frac{i_3^2}{2}}$।'
          ]
        },
        {
          heading: '2. शुद्ध R, L, C एवं श्रेणी LCR परिपथ का फेज़र विश्लेषण',
          points: [
            'प्रेरणिक प्रतिघात $X_L = \\omega L = 2\\pi f L$ (उच्च आवृत्ति रोकता है, DC जाने देता है); धारितीय प्रतिघात $X_C = \\frac{1}{\\omega C}$ (DC रोकता है, उच्च आवृत्ति जाने देता है)।',
            'कला संबंध: शुद्ध $R$ में $V$ व $I$ समान कला में ($\\phi = 0$); शुद्ध $L$ में $V$, $I$ से $90^\\circ$ अग्रगामी; शुद्ध $C$ में $I$, $V$ से $90^\\circ$ अग्रगामी।',
            'श्रेणी LCR प्रतिबाधा (Impedance): $Z = \\sqrt{R^2 + (X_L - X_C)^2}$, कलांतर $\\tan\\phi = \\frac{X_L - X_C}{R}$, तथा स्रोत वोल्टता $V = \\sqrt{V_R^2 + (V_L - V_C)^2}$।'
          ]
        },
        {
          heading: '3. अनुनाद (Resonance), विशेषता गुणांक (Q) एवं AC में शक्ति',
          points: [
            'श्रेणी अनुनाद तब होता है जब $X_L = X_C \\implies \\omega_0 = \\frac{1}{\\sqrt{LC}}$, $f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$। अनुनाद पर $Z_{\\min} = R$, धारा अधिकतम, $\\phi = 0$, $\\cos\\phi = 1$, तथा $V_L = V_C$ परस्पर निरस्त हो जाते हैं।',
            'विशेषता गुणांक (Q-Factor): $Q = \\frac{\\omega_0}{\\Delta\\omega} = \\frac{\\omega_0 L}{R} = \\frac{1}{\\omega_0 C R} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$, जहाँ बैंड-चौड़ाई $\\Delta\\omega = \\frac{R}{L}$ है।',
            'औसत शक्ति: $P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi = I_{\\text{rms}}^2 R$, जहाँ शक्ति गुणांक $\\cos\\phi = \\frac{R}{Z}$। शुद्ध $L$ या $C$ में औसत शक्ति क्षय शून्य होता है (वाटहीन धारा $= I_{\\text{rms}}\\sin\\phi$)।'
          ]
        },
        {
          heading: '4. ट्रांसफॉर्मर एवं LC दोलन',
          points: [
            'आदर्श ट्रांसफॉर्मर (केवल AC पर कार्य करता है, DC पर कभी नहीं!): $\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s}$। उच्चायी (Step-up): $N_s > N_p$; अपचायी (Step-down): $N_s < N_p$।',
            'वास्तविक ट्रांसफॉर्मर की दक्षता $\\eta = \\frac{P_{\\text{out}}}{P_{\\text{in}}} = \\frac{V_s I_s}{V_p I_p}$। ऊर्जा हानियाँ: भँवर धारा हानि (पटलित क्रोड द्वारा कम), शैथिल्य हानि (नर्म लोहा), ताम्र हानि ($I^2R$), फ्लक्स क्षरण।',
            'अवमंदन-रहित LC दोलन: ऊर्जा संधारित्र ($\\frac{q^2}{2C}$) और प्रेरक ($\\frac{1}{2}Li^2$) के बीच कोणीय आवृत्ति $\\omega = \\frac{1}{\\sqrt{LC}}$ से दोलन करती है; $i_{\\max} = \\omega q_{\\max}$।'
          ]
        },
        {
          heading: '5. मैक्सवेल की विस्थापन धारा एवं विद्युत-चुंबकीय तरंगें (EM Waves)',
          points: [
            'विस्थापन धारा $I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt}$ एम्पीयर-मैक्सवेल नियम $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0(I_c + I_d)$ को आवेशित होते संधारित्र के अंदर संतत बनाती है ($I_d = I_c$)।',
            'EM तरंग के गुण: अनुप्रस्थ तरंगें जिनमें $\\vec{E} \\perp \\vec{B} \\perp \\vec{c}$, दोनों समान कला में, संचरण दिशा $\\vec{E} \\times \\vec{B}$ के अनुदिश; निर्वात में चाल $c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = \\frac{E_0}{B_0}$, माध्यम में $v = \\frac{c}{\\sqrt{\\mu_r\\varepsilon_r}}$।',
            'ऊर्जा व संवेग: औसत विद्युत व चुंबकीय ऊर्जा घनत्व बराबर होते हैं ($u_E = u_B = \\frac{1}{4}\\varepsilon_0 E_0^2$), कुल $u_{\\text{avg}} = \\frac{1}{2}\\varepsilon_0 E_0^2 = \\frac{B_0^2}{2\\mu_0}$। तीव्रता $I = u_{\\text{avg}}c$। विकिरण दाब $P = \\frac{I}{c}$ (अवशोषण) व $\\frac{2I}{c}$ (पूर्ण परावर्तन)।',
            'EM स्पेक्ट्रम ($\\lambda$ घटते, $\\nu$ बढ़ते क्रम में): रेडियो $\\to$ सूक्ष्म (Micro) $\\to$ अवरक्त (IR) $\\to$ दृश्य (Visible) $\\to$ पराबैंगनी (UV) $\\to$ X-किरणें $\\to$ गामा किरणें।'
          ]
        }
      ],
      formulas: [
        { name: 'मिश्रित AC + DC का RMS मान', expr: '$i_{\\text{rms}} = \\sqrt{i_{\\text{dc}}^2 + \\frac{i_1^2}{2} + \\frac{i_2^2}{2}}$' },
        { name: 'प्रतिघात एवं प्रतिबाधा', expr: '$X_L = \\omega L, \\quad X_C = \\frac{1}{\\omega C}, \\quad Z = \\sqrt{R^2 + (X_L - X_C)^2}$' },
        { name: 'श्रेणी LCR वोल्टता व कलांतर', expr: '$V = \\sqrt{V_R^2 + (V_L - V_C)^2}, \\quad \\tan\\phi = \\frac{X_L - X_C}{R}$' },
        { name: 'अनुनादी आवृत्ति व Q-गुणांक', expr: '$\\omega_0 = \\frac{1}{\\sqrt{LC}}, \\quad Q = \\frac{\\omega_0 L}{R} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$' },
        { name: 'औसत शक्ति एवं शक्ति गुणांक', expr: '$P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi, \\quad \\cos\\phi = \\frac{R}{Z}$' },
        { name: 'ट्रांसफॉर्मर अनुपात व दक्षता', expr: '$\\frac{V_s}{V_p} = \\frac{N_s}{N_p}, \\quad \\eta = \\frac{V_s I_s}{V_p I_p}$' },
        { name: 'विस्थापन धारा (Displacement Current)', expr: '$I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt} = C\\frac{dV}{dt}$' },
        { name: 'EM तरंग की चाल व क्षेत्र अनुपात', expr: '$c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = \\frac{E_0}{B_0}, \\quad v = \\frac{c}{\\sqrt{\\mu_r\\varepsilon_r}}$' },
        { name: 'EM ऊर्जा घनत्व व तीव्रता', expr: '$u_{\\text{avg}} = \\frac{1}{2}\\varepsilon_0 E_0^2 = \\frac{B_0^2}{2\\mu_0}, \\quad I = u_{\\text{avg}} c$' },
        { name: 'विकिरण दाब (Radiation Pressure)', expr: '$P_{\\text{abs}} = \\frac{I}{c}, \\quad P_{\\text{ref}} = \\frac{2I}{c}$' }
      ],
      tricks: [
        'स्टार ट्रिक: "CIVIL" कला नियम — **C** में **I**, **V** से आगे रहता है; **L** में **V**, **I** से आगे रहता है! फेज़र में कभी गलती नहीं होगी।',
        'स्टार ट्रिक: LCR वोल्टमीटर ट्रैप — कभी भी $V = V_R + V_L + V_C$ सीधा न जोड़ें! हमेशा $V = \\sqrt{V_R^2 + (V_L - V_C)^2}$ लगाएँ। अनुनाद पर $V_L$ और $V_C$ स्रोत वोल्टता $V$ से भी बड़े ($Q\\cdot V$) हो सकते हैं!',
        'स्टार ट्रिक: EM तरंग सदिश समीकरण — यदि $\\vec{E} = E_0\\sin(kx - \\omega t)\\hat{j}$ दिया है, तो तुरंत संचरण $\\hat{c} = +\\hat{i}$, फिर $\\hat{B} = \\hat{c}\\times\\hat{E} = +\\hat{k}$ और $B_0 = E_0/c$ निकालें — 5 सेकंड में उत्तर!',
        'स्टार ट्रिक: EM स्पेक्ट्रम क्रम "RMI VUXG" — रेडियो, माइक्रो, इंफ्रारेड, विजिबल, अल्ट्रावायलेट, X-रे, गामा (बाएँ से दाएँ: तरंगदैर्घ्य घटती है, आवृत्ति व ऊर्जा बढ़ती है)।'
      ],
      pyqFocus: [
        'NTA फेवरेट: दिए गए $\\vec{E}$ समीकरण से $\\vec{B}$ का सदिश समीकरण, तरंगदैर्घ्य $\\lambda = 2\\pi/k$, आवृत्ति $\\nu = \\omega/(2\\pi)$ और औसत तीव्रता $I$ निकालना।',
        'बार-बार पूछा जाने वाला प्रश्न: श्रेणी LCR में $R, L, C$ के सिरों पर वोल्टमीटर पाठ्यांक, या $L, C$ बदलने पर शक्ति गुणांक व अनुनादी आवृत्ति में परिवर्तन।',
        'आसान बोनस PYQ: EM स्पेक्ट्रम के उपयोग/स्रोत का मिलान (माइक्रोवेव $\\to$ रडार, IR $\\to$ रिमोट/ग्रीनहाउस, UV $\\to$ LASIK/जल शोधन, गामा $\\to$ नाभिकीय क्षय)।'
      ]
    }
  },

  // =========================================================================
  // 3. RAY OPTICS & OPTICAL INSTRUMENTS
  // =========================================================================
  {
    chapterId: 'phy-ray-optics',
    subject: 'physics',
    weight: 1,
    readTime: '8 min',
    teacherStyle: 'Manzil 2027 · Physics (Saleem Sir / Varun Sir style)',
    youtubeQuery: 'Manzil 2027 Ray Optics JEE Wallah',
    diagrams: ['phy-prism-deviation'],
    en: {
      title: 'Ray Optics & Optical Instruments',
      tagline: 'High-weightage scoring unit — Sign Convention, TIR, Lenses, Prism & Microscopes!',
      topics: [
        {
          heading: '1. Reflection at Plane & Spherical Mirrors',
          points: [
            'Plane Mirror: Deviation $\\delta = 180^\\circ - 2i$. Rotating mirror by $\\theta$ (incident ray fixed) rotates reflected ray by $2\\theta$. Number of images between two mirrors at angle $\\theta$: if $n = 360^\\circ/\\theta$ is even, $N = n - 1$; if odd, $N = n - 1$ (symmetric) or $n$ (asymmetric).',
            'Spherical Mirror Formula (Paraxial rays): $\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$ where $f = R/2$. Transverse magnification $m = -\\frac{v}{u} = \\frac{f}{f - u} = \\frac{f - v}{f}$.',
            'Sign Convention: Measure all distances from pole; direction of INCIDENT light is $+ve$. Concave mirror: $f < 0$; Convex mirror: $f > 0$.',
            'Image Velocity (along principal axis, mirror at rest): $v_I = -m^2 v_O$ (opposite to object!). With moving mirror: $(v_I - v_M) = -m^2(v_O - v_M)$.'
          ]
        },
        {
          heading: '2. Refraction, Apparent Depth & Total Internal Reflection (TIR)',
          points: [
            'Snell\'s Law: $n_1\\sin i = n_2\\sin r$ (frequency $\\nu$ stays constant; $v = c/n$, $\\lambda = \\lambda_0/n$).',
            'Apparent Depth (near normal view): $d_{\\text{app}} = \\frac{d_{\\text{real}}}{n_{\\text{rel}}}$; shift through a slab of thickness $t$ and index $\\mu$ in air is $s = t\\left(1 - \\frac{1}{\\mu}\\right)$ toward the slab.',
            'Total Internal Reflection (TIR): Occurs ONLY when light goes from DENSER to RARER medium and $i > i_c$, where critical angle $\\sin i_c = \\frac{n_{\\text{rarer}}}{n_{\\text{denser}}}$.',
            'Circle of Illuminance (fish looking up from depth $h$ in water of index $\\mu$): cone half-angle $= i_c$, radius of bright circle $R = h\\tan i_c = \\frac{h}{\\sqrt{\\mu^2 - 1}}$.'
          ]
        },
        {
          heading: '3. Spherical Refraction, Thin Lenses & Silvered Lenses',
          points: [
            'Single Spherical Surface: $\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}$ (light travels from $n_1$ to $n_2$), magnification $m = \\frac{n_1 v}{n_2 u}$.',
            'Lens Maker\'s Formula: $\\frac{1}{f} = \\left(\\frac{n_L}{n_m} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$. Note: If $n_m > n_L$, a convex lens behaves as diverging!',
            'Thin Lens Formula: $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$, $m = \\frac{v}{u} = \\frac{f}{f + u}$. Power $P = \\frac{1}{f(\\text{in m})}$ (Dioptre, D). Combined lenses in contact: $P = P_1 + P_2$; separated by $d$: $P = P_1 + P_2 - dP_1 P_2$.',
            'Silvered Lens behaves like a mirror with equivalent power $P_{\\text{eq}} = 2P_L + P_m$, i.e., $\\frac{1}{f_{\\text{eq}}} = \\frac{1}{f_m} - \\frac{2}{f_L}$ (using proper sign of $f_m$ and $f_L$).'
          ]
        },
        {
          heading: '4. Prism, Minimum Deviation & Dispersion',
          points: [
            'Prism Geometry: $A = r_1 + r_2$ and deviation $\\delta = i + e - A$.',
            'Minimum Deviation ($\\delta_m$): Occurs symmetrically when $i = e$ and $r_1 = r_2 = A/2$ (ray inside is parallel to base for equilateral/isosceles prism). Prism formula: $\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin(A/2)}$.',
            'Condition for No Emergence (TIR at second face for ALL incident angles): $A > 2i_c$. For grazing emergence at $i = 90^\\circ$, $r_1 = i_c$.',
            'Thin Prism ($A \\le 10^\\circ$): $\\delta = (\\mu - 1)A$. Angular dispersion $\\theta = (\\mu_v - \\mu_r)A$; dispersive power $\\omega = \\frac{\\mu_v - \\mu_r}{\\mu_y - 1}$ (depends ONLY on prism material, NOT on $A$!).'
          ]
        },
        {
          heading: '5. Optical Instruments (Microscope & Telescope)',
          points: [
            'Simple Microscope (Magnifying Glass): $M = \\frac{D}{f}$ (relaxed eye, image at $\\infty$); $M = 1 + \\frac{D}{f}$ (strained eye, image at $D = 25\\text{ cm}$).',
            'Compound Microscope: $M = m_o \\times m_e$. Relaxed eye: $M = -\\frac{v_o}{u_o}\\frac{D}{f_e} \\approx -\\frac{L}{f_o}\\frac{D}{f_e}$ with tube length $L_{\\text{tube}} = v_o + f_e$. Near point: $M = -\\frac{v_o}{u_o}\\left(1 + \\frac{D}{f_e}\\right)$.',
            'Astronomical Telescope (Refracting): Normal adjustment (relaxed eye): $M = -\\frac{f_o}{f_e}$, tube length $L = f_o + f_e$. Near point: $M = -\\frac{f_o}{f_e}\\left(1 + \\frac{f_e}{D}\\right)$, $L = f_o + u_e$.'
          ]
        }
      ],
      formulas: [
        { name: 'Spherical Mirror & Magnification', expr: '$\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}, \\quad m = -\\frac{v}{u} = \\frac{f}{f-u}$' },
        { name: 'Longitudinal Image Velocity', expr: '$v_I - v_M = -m^2(v_O - v_M)$' },
        { name: 'Apparent Shift by Glass Slab', expr: '$s = t\\left(1 - \\frac{1}{\\mu}\\right)$' },
        { name: 'Critical Angle & Illuminance Radius', expr: '$\\sin i_c = \\frac{n_r}{n_d}, \\quad R = \\frac{h}{\\sqrt{\\mu^2 - 1}}$' },
        { name: 'Spherical Surface Refraction', expr: '$\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}$' },
        { name: 'Lens Maker\'s Formula', expr: '$\\frac{1}{f} = \\left(\\frac{n_L}{n_m} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$' },
        { name: 'Silvered Lens Equivalent Focus', expr: '$\\frac{1}{f_{\\text{eq}}} = \\frac{1}{f_m} - \\frac{2}{f_L}$' },
        { name: 'Prism Minimum Deviation', expr: '$\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin(A/2)}$' },
        { name: 'Thin Prism & Dispersive Power', expr: '$\\delta = (\\mu - 1)A, \\quad \\omega = \\frac{\\mu_v - \\mu_r}{\\mu_y - 1}$' },
        { name: 'Telescope & Microscope (Relaxed)', expr: '$M_{\\text{tel}} = \\frac{f_o}{f_e}\\,(L=f_o+f_e), \\quad M_{\\text{mic}} = \\frac{v_o}{u_o}\\frac{D}{f_e}$' }
      ],
      tricks: [
        'Star Trick: Lens Cutting Rule — Cut a symmetric equiconvex lens VERTICALLY (along principal axis plane): each plano-convex half gets $f \\to 2f$ (power halves!). Cut HORIZONTALLY (along principal axis): focal length stays SAME ($f$), only image brightness halves!',
        'Star Trick: Displacement Method (Screen & Object fixed at distance $D > 4f$) — Two lens positions separated by $d$ form sharp images of sizes $I_1, I_2$: instantly use $f = \\frac{D^2 - d^2}{4D}$ and true object size $O = \\sqrt{I_1 I_2}$!',
        'Star Trick: Equiconvex Lens in Water — For glass ($\\mu = 1.5$) in air, $f_{\\text{air}} = R$. Immersed in water ($\\mu = 4/3$), focal length becomes $4\\times$ ($f_{\\text{water}} = 4 f_{\\text{air}}$)!',
        'Star Trick: Newton\'s Formula Shortcut — If object & image distances $x_1, x_2$ are measured from the FOCUS (not pole/optical center), simply use $x_1 x_2 = f^2$ for both mirrors and lenses!'
      ],
      pyqFocus: [
        'NTA Favorite: Combination of two lenses (or lens + plane mirror / silvered plano-convex lens) dipped in liquid — watch the medium refractive index $n_m$ in Lens Maker\'s formula!',
        'High-Frequency Question: Prism with $A = 60^\\circ$ or $90^\\circ$ asking for minimum deviation, $\\mu$, or TIR condition at the second face ($r_2 > i_c$).',
        'Repeated Pattern: Direct formula numericals on Compound Microscope tube length ($L = v_o + u_e$) and Telescope magnifying power ($M = f_o/f_e$, $L = f_o + f_e$).'
      ]
    },
    hi: {
      title: 'किरण प्रकाशिकी एवं प्रकाशिक यंत्र (Ray Optics)',
      tagline: 'उच्च भारांक वाला स्कोरिंग अध्याय — चिह्न परिपाटी, TIR, लेंस, प्रिज्म और सूक्ष्मदर्शी!',
      topics: [
        {
          heading: '1. समतल एवं गोलीय दर्पण से परावर्तन',
          points: [
            'समतल दर्पण: विचलन $\\delta = 180^\\circ - 2i$। दर्पण को $\\theta$ घुमाने पर (आपतित किरण स्थिर) परावर्तित किरण $2\\theta$ घूम जाती है। कोण $\\theta$ पर रखे दो दर्पणों के बीच प्रतिबिंबों की संख्या: यदि $n = 360^\\circ/\\theta$ सम है तो $N = n - 1$; विषम होने पर $n - 1$ (सममित) या $n$ (असममित)।',
            'गोलीय दर्पण सूत्र (उपाक्षीय किरणें): $\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$ ($f = R/2$)। अनुप्रस्थ आवर्धन $m = -\\frac{v}{u} = \\frac{f}{f - u} = \\frac{f - v}{f}$।',
            'चिह्न परिपाटी: सभी दूरियाँ ध्रुव से मापें; आपतित प्रकाश की दिशा धनात्मक ($+ve$)। अवतल दर्पण: $f < 0$; उत्तल दर्पण: $f > 0$।',
            'प्रतिबिंब का वेग (मुख्य अक्ष के अनुदिश): स्थिर दर्पण के लिए $v_I = -m^2 v_O$ (वस्तु के विपरीत दिशा में!); गतिशील दर्पण के लिए $(v_I - v_M) = -m^2(v_O - v_M)$।'
          ]
        },
        {
          heading: '2. अपवर्तन, आभासी गहराई एवं पूर्ण आंतरिक परावर्तन (TIR)',
          points: [
            'स्नेल का नियम: $n_1\\sin i = n_2\\sin r$ (आवृत्ति $\\nu$ अपरिवर्तित रहती है; $v = c/n$, $\\lambda = \\lambda_0/n$)।',
            'आभासी गहराई (अभिलंबवत देखने पर): $d_{\\text{app}} = \\frac{d_{\\text{real}}}{n_{\\text{rel}}}$; वायु में मोटाई $t$ व अपवर्तनांक $\\mu$ की स्लैब से विस्थापन $s = t\\left(1 - \\frac{1}{\\mu}\\right)$ स्लैब की ओर होता है।',
            'पूर्ण आंतरिक परावर्तन (TIR): केवल तभी होता है जब प्रकाश सघन से विरल माध्यम में जाए और $i > i_c$, जहाँ क्रांतिक कोण $\\sin i_c = \\frac{n_{\\text{rarer}}}{n_{\\text{denser}}}$।',
            'प्रदीप्ति वृत्त (Circle of Illuminance): $\\mu$ अपवर्तनांक के जल में गहराई $h$ से ऊपर देखने पर चमकीले वृत्त की त्रिज्या $R = h\\tan i_c = \\frac{h}{\\sqrt{\\mu^2 - 1}}$।'
          ]
        },
        {
          heading: '3. गोलीय पृष्ठ पर अपवर्तन, पतले लेंस और रजतित (Silvered) लेंस',
          points: [
            'एकल गोलीय पृष्ठ: $\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}$ (प्रकाश $n_1$ से $n_2$ में जाता है), आवर्धन $m = \\frac{n_1 v}{n_2 u}$।',
            'लेंस निर्माता सूत्र: $\\frac{1}{f} = \\left(\\frac{n_L}{n_m} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$। ध्यान दें: यदि $n_m > n_L$ हो, तो उत्तल लेंस अपसारी बन जाता है!',
            'पतला लेंस सूत्र: $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$, $m = \\frac{v}{u} = \\frac{f}{f + u}$। क्षमता $P = \\frac{1}{f(\\text{m})}$ (डायोप्टर, D)। संपर्क में संयोजन: $P = P_1 + P_2$; दूरी $d$ पर: $P = P_1 + P_2 - dP_1 P_2$।',
            'रजतित लेंस दर्पण की भाँति कार्य करता है जिसकी तुल्य फोकस दूरी $\\frac{1}{f_{\\text{eq}}} = \\frac{1}{f_m} - \\frac{2}{f_L}$ (सही चिह्न सहित $f_m$ व $f_L$ रखें)।'
          ]
        },
        {
          heading: '4. प्रिज्म, न्यूनतम विचलन एवं वर्ण विक्षेपण',
          points: [
            'प्रिज्म ज्यामिति: $A = r_1 + r_2$ तथा विचलन कोण $\\delta = i + e - A$।',
            'न्यूनतम विचलन ($\\delta_m$): सममित स्थिति में $i = e$ तथा $r_1 = r_2 = A/2$ (अंदर किरण आधार के समांतर होती है)। प्रिज्म सूत्र: $\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin(A/2)}$।',
            'निर्गत न होने की शर्त (सभी आपतन कोणों के लिए दूसरे पृष्ठ पर TIR): $A > 2i_c$।',
            'पतला प्रिज्म ($A \\le 10^\\circ$): $\\delta = (\\mu - 1)A$। कोणीय विक्षेपण $\\theta = (\\mu_v - \\mu_r)A$; विक्षेपण क्षमता $\\omega = \\frac{\\mu_v - \\mu_r}{\\mu_y - 1}$ (केवल प्रिज्म के पदार्थ पर निर्भर करती है, $A$ पर नहीं!)।'
          ]
        },
        {
          heading: '5. प्रकाशिक यंत्र (सूक्ष्मदर्शी एवं दूरदर्शी)',
          points: [
            'सरल सूक्ष्मदर्शी: श्रांत नेत्र (प्रतिबिंब $\\infty$ पर) के लिए $M = \\frac{D}{f}$; स्पष्ट दृष्टि की न्यूनतम दूरी ($D = 25\\text{ cm}$) के लिए $M = 1 + \\frac{D}{f}$।',
            'संयुक्त सूक्ष्मदर्शी: $M = m_o \\times m_e$। श्रांत नेत्र: $M = -\\frac{v_o}{u_o}\\frac{D}{f_e} \\approx -\\frac{L}{f_o}\\frac{D}{f_e}$ तथा नली की लंबाई $L_{\\text{tube}} = v_o + f_e$। निकट बिंदु पर: $M = -\\frac{v_o}{u_o}\\left(1 + \\frac{D}{f_e}\\right)$।',
            'खगोलीय दूरदर्शी (अपवर्ती): सामान्य समायोजन (श्रांत नेत्र): $M = -\\frac{f_o}{f_e}$, लंबाई $L = f_o + f_e$। निकट बिंदु पर: $M = -\\frac{f_o}{f_e}\\left(1 + \\frac{f_e}{D}\\right)$, $L = f_o + u_e$।'
          ]
        }
      ],
      formulas: [
        { name: 'गोलीय दर्पण सूत्र व आवर्धन', expr: '$\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}, \\quad m = -\\frac{v}{u} = \\frac{f}{f-u}$' },
        { name: 'अनुदैर्घ्य प्रतिबिंब वेग', expr: '$v_I - v_M = -m^2(v_O - v_M)$' },
        { name: 'काँच की स्लैब से आभासी विस्थापन', expr: '$s = t\\left(1 - \\frac{1}{\\mu}\\right)$' },
        { name: 'क्रांतिक कोण व प्रदीप्ति वृत्त त्रिज्या', expr: '$\\sin i_c = \\frac{n_r}{n_d}, \\quad R = \\frac{h}{\\sqrt{\\mu^2 - 1}}$' },
        { name: 'गोलीय पृष्ठ पर अपवर्तन', expr: '$\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}$' },
        { name: 'लेंस निर्माता सूत्र', expr: '$\\frac{1}{f} = \\left(\\frac{n_L}{n_m} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$' },
        { name: 'रजतित लेंस की तुल्य फोकस दूरी', expr: '$\\frac{1}{f_{\\text{eq}}} = \\frac{1}{f_m} - \\frac{2}{f_L}$' },
        { name: 'प्रिज्म न्यूनतम विचलन सूत्र', expr: '$\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin(A/2)}$' },
        { name: 'पतला प्रिज्म व विक्षेपण क्षमता', expr: '$\\delta = (\\mu - 1)A, \\quad \\omega = \\frac{\\mu_v - \\mu_r}{\\mu_y - 1}$' },
        { name: 'दूरदर्शी व सूक्ष्मदर्शी (श्रांत नेत्र)', expr: '$M_{\\text{tel}} = \\frac{f_o}{f_e}\\,(L=f_o+f_e), \\quad M_{\\text{mic}} = \\frac{v_o}{u_o}\\frac{D}{f_e}$' }
      ],
      tricks: [
        'स्टार ट्रिक: लेंस काटने का नियम — समउत्तल लेंस को ऊर्ध्वाधर काटें तो प्रत्येक भाग की फोकस दूरी $f \\to 2f$ (क्षमता आधी!)। क्षैतिज (मुख्य अक्ष के अनुदिश) काटें तो $f$ समान रहती है, केवल प्रतिबिंब की चमक आधी होती है!',
        'स्टार ट्रिक: विस्थापन विधि (Displacement Method) — वस्तु व पर्दे के बीच दूरी $D > 4f$ और लेंस की दो स्थितियों का अंतर $d$ हो, तो सीधे $f = \\frac{D^2 - d^2}{4D}$ और वस्तु का आकार $O = \\sqrt{I_1 I_2}$ लगाएँ!',
        'स्टार ट्रिक: जल में काँच का लेंस — वायु में काँच ($\\mu = 1.5$) के समउत्तल लेंस के लिए $f_{\\text{air}} = R$। जल ($\\mu = 4/3$) में डुबोने पर फोकस दूरी $4$ गुनी ($f_{\\text{water}} = 4 f_{\\text{air}}$) हो जाती है!',
        'स्टार ट्रिक: न्यूटन का सूत्र शॉर्टकट — यदि वस्तु व प्रतिबिंब की दूरियाँ $x_1, x_2$ फोकस से मापी गई हों, तो दर्पण व लेंस दोनों के लिए सीधा $x_1 x_2 = f^2$ लगाएँ!'
      ],
      pyqFocus: [
        'NTA फेवरेट: दो लेंसों का संयोजन या द्रव में डुबोया गया रजतित समतलोत्तल लेंस — लेंस निर्माता सूत्र में माध्यम का अपवर्तनांक $n_m$ ध्यान से रखें!',
        'बार-बार आने वाला प्रश्न: $A = 60^\\circ$ या $90^\\circ$ प्रिज्म में न्यूनतम विचलन, अपवर्तनांक $\\mu$ या दूसरे पृष्ठ पर TIR ($r_2 > i_c$) की शर्त।',
        'सीधा सूत्र PYQ: संयुक्त सूक्ष्मदर्शी की नली लंबाई ($L = v_o + u_e$) और दूरदर्शी की आवर्धन क्षमता ($M = f_o/f_e$, $L = f_o + f_e$) पर अंकित प्रश्न।'
      ]
    }
  },

  // =========================================================================
  // 4. WAVE OPTICS (YDSE, DIFFRACTION, POLARIZATION)
  // =========================================================================
  {
    chapterId: 'phy-wave-optics',
    subject: 'physics',
    weight: 2,
    readTime: '6 min',
    teacherStyle: 'Manzil 2027 · Physics (Saleem Sir / Varun Sir style)',
    youtubeQuery: 'Manzil 2027 Wave Optics JEE Wallah',
    diagrams: ['phy-ydse-diagram'],
    en: {
      title: 'Wave Optics (YDSE, Diffraction & Polarization)',
      tagline: 'Super compact formula chapter — Master YDSE Shifts, Single-Slit Diffraction & Malus Law!',
      topics: [
        {
          heading: '1. Huygens\' Principle & Coherent Interference',
          points: [
            'Wavefront is the locus of all points vibrating in the SAME phase; light rays are always perpendicular to wavefronts. Point source $\\to$ spherical; line source $\\to$ cylindrical; distant source $\\to$ plane.',
            'Coherent sources emit waves of same frequency with a CONSTANT phase difference $\\phi$. Phase-path link: $\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta x$.',
            'Resultant Intensity: $I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi$. For equal sources ($I_1 = I_2 = I_0$): $I = 4I_0\\cos^2(\\phi/2)$, with $I_{\\max} = 4I_0$ and $I_{\\min} = 0$.',
            'Intensity Ratio: $\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{I_1} + \\sqrt{I_2}}{\\sqrt{I_1} - \\sqrt{I_2}}\\right)^2 = \\left(\\frac{a_1 + a_2}{a_1 - a_2}\\right)^2$, and slit width $w \\propto I \\propto a^2$.'
          ]
        },
        {
          heading: '2. Young\'s Double Slit Experiment (YDSE)',
          points: [
            'Path difference at screen point $y$ ($D \\gg d$): $\\Delta x = d\\sin\\theta \\approx \\frac{yd}{D}$.',
            'Constructive (Bright fringe): $\\Delta x = n\\lambda \\implies y_n = \\frac{n\\lambda D}{d}$ ($n = 0, \\pm 1, \\pm 2, \\dots$). Destructive (Dark fringe): $\\Delta x = (2n - 1)\\frac{\\lambda}{2} \\implies y_n = (2n-1)\\frac{\\lambda D}{2d}$.',
            'Fringe Width (equal for bright & dark): $\\beta = \\frac{\\lambda D}{d}$; Angular fringe width $\\theta = \\frac{\\beta}{D} = \\frac{\\lambda}{d}$ (independent of screen distance $D$!).',
            'Total maxima on an infinitely large screen: since $|\\sin\\theta| \\le 1 \\implies |n| \\le d/\\lambda$, maximum possible bright fringes $= 2\\lfloor d/\\lambda \\rfloor + 1$.'
          ]
        },
        {
          heading: '3. YDSE Variations: Liquid Medium, Thin Slab & White Light',
          points: [
            'Entire apparatus dipped in liquid of refractive index $\\mu$: $\\lambda\' = \\frac{\\lambda}{\\mu}$, so fringe width shrinks to $\\beta\' = \\frac{\\beta}{\\mu}$.',
            'Thin transparent slab (thickness $t$, index $\\mu$) placed in front of one slit: adds optical path $(\\mu - 1)t$! Entire pattern shifts TOWARD that slit by $\\Delta y = (\\mu - 1)t\\frac{D}{d} = (\\mu - 1)t\\frac{\\beta}{\\lambda}$; fringe width $\\beta$ stays UNCHANGED!',
            'Number of fringes shifted past center: $N = \\frac{(\\mu - 1)t}{\\lambda}$.',
            'White Light YDSE: Central fringe ($\\Delta x = 0$) is WHITE; nearest fringes are violet/red; missing wavelengths directly in front of one slit ($y = d/2$) satisfy $\\lambda = \\frac{d^2}{(2n - 1)D}$.'
          ]
        },
        {
          heading: '4. Single-Slit Fraunhofer Diffraction',
          points: [
            'Diffraction (bending of light around obstacles of size $\\sim \\lambda$) for slit width $a$ gives MINIMA at $a\\sin\\theta = n\\lambda$ ($n = 1, 2, 3, \\dots$).',
            'Secondary MAXIMA occur approximately at $a\\sin\\theta = (2n + 1)\\frac{\\lambda}{2}$ with rapidly decreasing intensities ($I_0 : I_0/22 : I_0/61$).',
            'Central Maximum Width: Angular width $= \\frac{2\\lambda}{a}$; linear width $W_0 = \\frac{2\\lambda D}{a}$ — exactly TWICE the width of any secondary maximum ($\\frac{\\lambda D}{a}$).',
            'Fresnel Distance $Z_F = \\frac{a^2}{\\lambda}$: distance up to which ray optics (rectilinear propagation) remains a good approximation.'
          ]
        },
        {
          heading: '5. Polarization: Malus\'s Law & Brewster\'s Law',
          points: [
            'Polarization proves light is a TRANSVERSE wave (longitudinal sound waves cannot be polarized).',
            'Unpolarized light of intensity $I_0$ passing through an ideal polarizer becomes plane-polarized with intensity $I_1 = \\frac{I_0}{2}$ (ALWAYS half, regardless of polarizer orientation!).',
            'Malus\'s Law: Plane-polarized light of intensity $I_1$ passing through an analyzer at angle $\\theta$ to its pass axis emerges with $I = I_1\\cos^2\\theta$.',
            'Brewster\'s Law (Polarization by Reflection): At polarizing angle $i_B$ where $\\tan i_B = \\mu$, the reflected ray is 100% linearly polarized (perpendicular to plane of incidence) and reflected $\\perp$ refracted ray ($i_B + r = 90^\\circ$).'
          ]
        }
      ],
      formulas: [
        { name: 'Resultant Interference Intensity', expr: '$I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi = 4I_0\\cos^2(\\phi/2)$' },
        { name: 'Max to Min Intensity Ratio', expr: '$\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{I_1} + \\sqrt{I_2}}{\\sqrt{I_1} - \\sqrt{I_2}}\\right)^2 = \\left(\\frac{a_1 + a_2}{a_1 - a_2}\\right)^2$' },
        { name: 'Phase & Path Difference Link', expr: '$\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta x$' },
        { name: 'YDSE Fringe Width & Angular Width', expr: '$\\beta = \\frac{\\lambda D}{d}, \\quad \\theta = \\frac{\\lambda}{d}$' },
        { name: 'Slab Shift & Fringes Shifted', expr: '$\\Delta y = (\\mu - 1)t\\frac{D}{d}, \\quad N = \\frac{(\\mu - 1)t}{\\lambda}$' },
        { name: 'Single-Slit Diffraction Minima', expr: '$a\\sin\\theta = n\\lambda \\quad (n = 1, 2, 3, \\dots)$' },
        { name: 'Central Maximum Linear Width', expr: '$W_0 = \\frac{2\\lambda D}{a}$' },
        { name: 'Fresnel Distance', expr: '$Z_F = \\frac{a^2}{\\lambda}$' },
        { name: 'Malus\'s Law (Polarized Light)', expr: '$I = I_1\\cos^2\\theta \\quad \\left(I_1 = \\frac{I_0}{2}\\text{ for unpolarized}\\right)$' },
        { name: 'Brewster\'s Law', expr: '$\\tan i_B = \\mu, \\quad i_B + r = 90^\\circ$' }
      ],
      tricks: [
        'Star Trick: YDSE vs Diffraction Condition Flip — In YDSE, $d\\sin\\theta = n\\lambda$ gives MAXIMA; in Single-Slit Diffraction, $a\\sin\\theta = n\\lambda$ gives MINIMA! Never mix them up!',
        'Star Trick: Two Wavelengths Coinciding in YDSE — For bright fringes of $\\lambda_1$ and $\\lambda_2$ to coincide for the first time, set $n_1\\lambda_1 = n_2\\lambda_2$ in lowest integer ratio; minimum distance is simply $y = n_1\\frac{\\lambda_1 D}{d}$!',
        'Star Trick: 3-Polaroid Chain Shortcut — Unpolarized light $I_0$ passes through $P_1, P_2, P_3$ with angles $\\theta_1$ (between $P_1, P_2$) and $\\theta_2$ (between $P_2, P_3$): output is ALWAYS $I_{\\text{out}} = \\frac{I_0}{2}\\cos^2\\theta_1\\cos^2\\theta_2$! (If $P_1 \\perp P_3$, max output occurs at $\\theta_1 = 45^\\circ \\implies I_0/8$.)',
        'Star Trick: Slit Width & Intensity — If one slit in YDSE is made $4\\times$ wider, $I_1/I_2 = 4 \\implies a_1/a_2 = 2 \\implies I_{\\max}/I_{\\min} = (2+1)^2/(2-1)^2 = 9:1$ instantly!'
      ],
      pyqFocus: [
        'NTA Favorite: 3 polaroids placed in series with the middle polaroid rotated by $30^\\circ, 45^\\circ,$ or $60^\\circ$ — students frequently forget the initial $I_0/2$ factor from the first polarizer!',
        'High-Frequency Question: YDSE with a thin mica/glass slab placed over one slit (finding thickness $t$ for shift of $N$ fringes) or ratio of intensity at path difference $\\lambda/3$ or $\\lambda/4$ ($I = I_{\\max}/4$ and $I_{\\max}/2$).',
        'Repeated Pattern: Comparing YDSE fringe width with Single-Slit central maximum width (e.g., finding how many YDSE bright fringes lie inside the central diffraction maximum: $2d/a$).'
      ]
    },
    hi: {
      title: 'तरंग प्रकाशिकी (YDSE, विवर्तन और ध्रुवण)',
      tagline: 'सुपर-कॉम्पैक्ट सूत्र अध्याय — YDSE विस्थापन, एकल-स्लिट विवर्तन और मैलस नियम!',
      topics: [
        {
          heading: '1. हाइगेन्स का सिद्धांत एवं कला-संबद्ध व्यतिकरण (Interference)',
          points: [
            'तरंगाग्र (Wavefront) समान कला में कंपन करने वाले सभी बिंदुओं का बिंदुपथ है; प्रकाश किरणें सदैव तरंगाग्र के लंबवत होती हैं। बिंदु स्रोत $\\to$ गोलीय; रेखीय स्रोत $\\to$ बेलनाकार; दूरस्थ स्रोत $\\to$ समतल।',
            'कला-संबद्ध (Coherent) स्रोत समान आवृत्ति व नियत कलांतर $\\phi$ की तरंगें उत्सर्जित करते हैं। कलांतर-पथांतर संबंध: $\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta x$।',
            'परिणामी तीव्रता: $I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi$। समान स्रोतों ($I_1 = I_2 = I_0$) के लिए $I = 4I_0\\cos^2(\\phi/2)$, जिसमें $I_{\\max} = 4I_0$ व $I_{\\min} = 0$।',
            'तीव्रता अनुपात: $\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{I_1} + \\sqrt{I_2}}{\\sqrt{I_1} - \\sqrt{I_2}}\\right)^2 = \\left(\\frac{a_1 + a_2}{a_1 - a_2}\\right)^2$, और स्लिट चौड़ाई $w \\propto I \\propto a^2$।'
          ]
        },
        {
          heading: '2. यंग का द्वि-स्लिट प्रयोग (YDSE)',
          points: [
            'पर्दे पर बिंदु $y$ ($D \\gg d$) पर पथांतर: $\\Delta x = d\\sin\\theta \\approx \\frac{yd}{D}$।',
            'संपोषी (दीप्त फ्रिंज): $\\Delta x = n\\lambda \\implies y_n = \\frac{n\\lambda D}{d}$ ($n = 0, \\pm 1, \\pm 2, \\dots$)। विनाशी (अदीप्त फ्रिंज): $\\Delta x = (2n - 1)\\frac{\\lambda}{2} \\implies y_n = (2n-1)\\frac{\\lambda D}{2d}$।',
            'फ्रिंज चौड़ाई (दीप्त व अदीप्त दोनों के लिए समान): $\\beta = \\frac{\\lambda D}{d}$; कोणीय फ्रिंज चौड़ाई $\\theta = \\frac{\\beta}{D} = \\frac{\\lambda}{d}$ (पर्दे की दूरी $D$ से स्वतंत्र!)।',
            'अनंत बड़े पर्दे पर कुल उच्चिष्ठ: $|\\sin\\theta| \\le 1 \\implies |n| \\le d/\\lambda$, अतः अधिकतम दीप्त फ्रिंज $= 2\\lfloor d/\\lambda \\rfloor + 1$।'
          ]
        },
        {
          heading: '3. YDSE के विशेष रूप: द्रव माध्यम, पतली पट्टिका और श्वेत प्रकाश',
          points: [
            'संपूर्ण उपकरण को $\\mu$ अपवर्तनांक के द्रव में डुबोने पर: $\\lambda\' = \\frac{\\lambda}{\\mu}$, अतः फ्रिंज चौड़ाई घटकर $\\beta\' = \\frac{\\beta}{\\mu}$ हो जाती है।',
            'एक स्लिट के सामने पतली पारदर्शी पट्टिका (मोटाई $t$, अपवर्तनांक $\\mu$) रखने पर प्रकाशिक पथ में $(\\mu - 1)t$ की वृद्धि होती है! पूरा पैटर्न उसी स्लिट की ओर $\\Delta y = (\\mu - 1)t\\frac{D}{d} = (\\mu - 1)t\\frac{\\beta}{\\lambda}$ खिसक जाता है; $\\beta$ अपरिवर्तित रहता है!',
            'केंद्र से खिसकी फ्रिंजों की संख्या: $N = \\frac{(\\mu - 1)t}{\\lambda}$।',
            'श्वेत प्रकाश YDSE: केंद्रीय फ्रिंज ($\\Delta x = 0$) श्वेत होती है; एक स्लिट के ठीक सामने ($y = d/2$) लुप्त तरंगदैर्घ्य $\\lambda = \\frac{d^2}{(2n - 1)D}$ होती हैं।'
          ]
        },
        {
          heading: '4. एकल-स्लिट फ्रॉनहॉफर विवर्तन (Single-Slit Diffraction)',
          points: [
            'चौड़ाई $a$ की एकल स्लिट से विवर्तन (अवरोध के किनारों से प्रकाश का मुड़ना) में निम्निष्ठ (MINIMA) $a\\sin\\theta = n\\lambda$ ($n = 1, 2, 3, \\dots$) पर मिलते हैं।',
            'द्वितीयक उच्चिष्ठ (Secondary Maxima) लगभग $a\\sin\\theta = (2n + 1)\\frac{\\lambda}{2}$ पर घटती तीव्रता के साथ मिलते हैं।',
            'केंद्रीय उच्चिष्ठ की चौड़ाई: कोणीय चौड़ाई $= \\frac{2\\lambda}{a}$; रेखीय चौड़ाई $W_0 = \\frac{2\\lambda D}{a}$ — किसी भी द्वितीयक उच्चिष्ठ ($\\frac{\\lambda D}{a}$) की ठीक दोगुनी।',
            'फ्रेनेल दूरी (Fresnel Distance) $Z_F = \\frac{a^2}{\\lambda}$: वह दूरी जहाँ तक किरण प्रकाशिकी (सरल रेखीय संचरण) मान्य रहती है।'
          ]
        },
        {
          heading: '5. ध्रुवण (Polarization): मैलस का नियम एवं ब्रूस्टर का नियम',
          points: [
            'ध्रुवण सिद्ध करता है कि प्रकाश एक अनुप्रस्थ (Transverse) तरंग है (अनुदैर्घ्य ध्वनि तरंगों का ध्रुवण नहीं हो सकता)।',
            'तीव्रता $I_0$ का अध्रुवित प्रकाश जब पहले आदर्श ध्रुवक से गुजरता है, तो वह समतल-ध्रुवित होकर तीव्रता $I_1 = \\frac{I_0}{2}$ का हो जाता है (ध्रुवक के कोण से स्वतंत्र!)।',
            'मैलस का नियम: तीव्रता $I_1$ का समतल-ध्रुवित प्रकाश जब अपनी अक्ष से $\\theta$ कोण पर रखे विश्लेषक (Analyzer) से गुजरता है, तो निर्गत तीव्रता $I = I_1\\cos^2\\theta$ होती है।',
            'ब्रूस्टर का नियम (परावर्तन द्वारा ध्रुवण): ध्रुवण कोण $i_B$ पर जहाँ $\\tan i_B = \\mu$, परावर्तित किरण 100% समतल-ध्रुवित होती है तथा परावर्तित व अपवर्तित किरणें परस्पर लंबवत ($i_B + r = 90^\\circ$) होती हैं।'
          ]
        }
      ],
      formulas: [
        { name: 'परिणामी व्यतिकरण तीव्रता', expr: '$I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi = 4I_0\\cos^2(\\phi/2)$' },
        { name: 'अधिकतम व न्यूनतम तीव्रता अनुपात', expr: '$\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{I_1} + \\sqrt{I_2}}{\\sqrt{I_1} - \\sqrt{I_2}}\\right)^2 = \\left(\\frac{a_1 + a_2}{a_1 - a_2}\\right)^2$' },
        { name: 'कलांतर व पथांतर संबंध', expr: '$\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta x$' },
        { name: 'YDSE फ्रिंज चौड़ाई व कोणीय चौड़ाई', expr: '$\\beta = \\frac{\\lambda D}{d}, \\quad \\theta = \\frac{\\lambda}{d}$' },
        { name: 'पट्टिका विस्थापन व खिसकी फ्रिंजें', expr: '$\\Delta y = (\\mu - 1)t\\frac{D}{d}, \\quad N = \\frac{(\\mu - 1)t}{\\lambda}$' },
        { name: 'एकल-स्लिट विवर्तन निम्निष्ठ', expr: '$a\\sin\\theta = n\\lambda \\quad (n = 1, 2, 3, \\dots)$' },
        { name: 'केंद्रीय उच्चिष्ठ की रेखीय चौड़ाई', expr: '$W_0 = \\frac{2\\lambda D}{a}$' },
        { name: 'फ्रेनेल दूरी (Fresnel Distance)', expr: '$Z_F = \\frac{a^2}{\\lambda}$' },
        { name: 'मैलस का नियम (ध्रुवित प्रकाश)', expr: '$I = I_1\\cos^2\\theta \\quad \\left(\\text{अध्रुवित के लिए } I_1 = \\frac{I_0}{2}\\right)$' },
        { name: 'ब्रूस्टर का नियम', expr: '$\\tan i_B = \\mu, \\quad i_B + r = 90^\\circ$' }
      ],
      tricks: [
        'स्टार ट्रिक: YDSE बनाम विवर्तन का उलटा नियम — YDSE में $d\\sin\\theta = n\\lambda$ उच्चिष्ठ (MAXIMA) देता है, जबकि एकल-स्लिट विवर्तन में $a\\sin\\theta = n\\lambda$ निम्निष्ठ (MINIMA) देता है! इन्हें कभी न मिलाएँ!',
        'स्टार ट्रिक: दो तरंगदैर्घ्यों का संपात — $\\lambda_1$ व $\\lambda_2$ की दीप्त फ्रिंजें पहली बार जहाँ मिलें, वहाँ $n_1\\lambda_1 = n_2\\lambda_2$ को न्यूनतम पूर्णांक अनुपात में रखें; न्यूनतम दूरी $y = n_1\\frac{\\lambda_1 D}{d}$!',
        'स्टार ट्रिक: 3-ध्रुवक शृंखला शॉर्टकट — अध्रुवित प्रकाश $I_0$ यदि $P_1, P_2, P_3$ (बीच के कोण $\\theta_1, \\theta_2$) से गुजरे, तो निर्गत तीव्रता सदैव $I_{\\text{out}} = \\frac{I_0}{2}\\cos^2\\theta_1\\cos^2\\theta_2$! ($P_1 \\perp P_3$ पर अधिकतम निर्गत $\\theta_1 = 45^\\circ$ पर $I_0/8$।)',
        'स्टार ट्रिक: स्लिट चौड़ाई व तीव्रता — यदि एक स्लिट की चौड़ाई $4$ गुनी कर दें, तो $I_1/I_2 = 4 \\implies a_1/a_2 = 2 \\implies I_{\\max}/I_{\\min} = (2+1)^2/(2-1)^2 = 9:1$ तुरंत पाएँ!'
      ],
      pyqFocus: [
        'NTA फेवरेट: श्रेणीक्रम में रखे 3 ध्रुवक जहाँ बीच के ध्रुवक को $30^\\circ, 45^\\circ$ या $60^\\circ$ घुमाया जाए — छात्र पहले ध्रुवक का $I_0/2$ गुणक अक्सर भूल जाते हैं!',
        'बार-बार आने वाला प्रश्न: एक स्लिट पर अभ्रक/काँच की पट्टिका रखने से $N$ फ्रिंज विस्थापन, या $\\lambda/3$ व $\\lambda/4$ पथांतर पर तीव्रता अनुपात ($I_{\\max}/4$ और $I_{\\max}/2$) निकालना।',
        'रिपीटेड पैटर्न: YDSE फ्रिंज चौड़ाई की तुलना एकल-स्लिट केंद्रीय उच्चिष्ठ की चौड़ाई से करना (केंद्रीय विवर्तन उच्चिष्ठ में आने वाली YDSE दीप्त फ्रिंजों की संख्या $= 2d/a$)।'
      ]
    }
  },

  // =========================================================================
  // 5. MODERN PHYSICS (DUAL NATURE, ATOMS, NUCLEI)
  // =========================================================================
  {
    chapterId: 'phy-modern',
    subject: 'physics',
    weight: 1,
    readTime: '9 min',
    teacherStyle: 'Manzil 2027 · Physics (Saleem Sir / Varun Sir style)',
    youtubeQuery: 'Manzil 2027 Modern Physics JEE Wallah',
    diagrams: ['phy-photoelectric-graph', 'phy-be-nucleon'],
    en: {
      title: 'Modern Physics (Dual Nature, Atoms & Nuclei)',
      tagline: 'KING of JEE Main ROI (3-4 Qs!) — Photoelectric, de Broglie, Bohr Atom & Nuclear Physics!',
      topics: [
        {
          heading: '1. Photoelectric Effect & Photon Theory',
          points: [
            'Photon energy $E = h\\nu = \\frac{hc}{\\lambda}$, momentum $p = \\frac{h}{\\lambda} = \\frac{E}{c}$, rest mass $= 0$. Golden JEE value: $hc \\approx 12400\\text{ eV}\\cdot\\text{Å} = 1240\\text{ eV}\\cdot\\text{nm}$.',
            'Einstein\'s Photoelectric Equation: $K_{\\max} = eV_0 = h\\nu - \\phi_0 = h(\\nu - \\nu_0) = hc\\left(\\frac{1}{\\lambda} - \\frac{1}{\\lambda_0}\\right)$, where $\\phi_0$ is work function and $V_0$ is stopping potential.',
            'Key Graphs: Saturation photocurrent $\\propto$ Intensity (at constant $\\nu$). Stopping potential $V_0$ and $K_{\\max}$ depend ONLY on frequency $\\nu$ and metal $\\phi_0$ (independent of intensity!).',
            'Slope of $V_0$ vs $\\nu$ graph is $\\frac{h}{e}$ (UNIVERSAL constant for all metals!); y-intercept is $-\\frac{\\phi_0}{e}$ and x-intercept is threshold frequency $\\nu_0$.'
          ]
        },
        {
          heading: '2. Matter Waves (de Broglie Wavelength)',
          points: [
            'de Broglie hypothesis: Every moving particle has wavelength $\\lambda = \\frac{h}{p} = \\frac{h}{mv} = \\frac{h}{\\sqrt{2mK}}$.',
            'Charged particle of mass $m$, charge $q$ accelerated from rest through potential $V$: $\\lambda = \\frac{h}{\\sqrt{2mqV}}$.',
            'Must-know JEE shortcuts: Electron $\\lambda_e \\approx \\frac{12.27}{\\sqrt{V}}\\text{ Å}$; Proton $\\lambda_p \\approx \\frac{0.286}{\\sqrt{V}}\\text{ Å}$; $\\alpha$-particle $\\lambda_\\alpha \\approx \\frac{0.101}{\\sqrt{V}}\\text{ Å}$.',
            'Thermal particle at temperature $T$ (e.g., thermal neutron): $K = \\frac{3}{2}k_B T \\implies \\lambda = \\frac{h}{\\sqrt{3mk_B T}}$.'
          ]
        },
        {
          heading: '3. Bohr\'s Atomic Model & Hydrogen-Like Spectrum',
          points: [
            'Bohr Quantization (valid for single-electron species $\\text{H}, \\text{He}^+, \\text{Li}^{2+}$): $L = mvr = \\frac{nh}{2\\pi}$ and $2\\pi r_n = n\\lambda_{\\text{de Broglie}}$.',
            'Orbit parameters: $r_n = 0.529\\frac{n^2}{Z}\\text{ Å}$, $v_n = 2.18\\times 10^6\\frac{Z}{n}\\text{ m/s} = \\frac{c}{137}\\frac{Z}{n}$, $E_n = -13.6\\frac{Z^2}{n^2}\\text{ eV}$, Time period $T_n \\propto \\frac{n^3}{Z^2}$.',
            'Energy relation in any Bohr orbit: Kinetic $K = -E$, Potential $U = 2E$, so $K : U : E = 1 : (-2) : (-1)$.',
            'Hydrogen Spectrum: $\\frac{1}{\\lambda} = R Z^2\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)$ with $R \\approx 1.097\\times 10^7\\text{ m}^{-1}$. Series: Lyman ($n_1=1$, UV), Balmer ($n_1=2$, Visible), Paschen ($n_1=3$, IR), Brackett ($n_1=4$, IR), Pfund ($n_1=5$, IR). Max spectral lines from $n \\to 1$ is $\\frac{n(n-1)}{2}$.'
          ]
        },
        {
          heading: '4. Nuclear Properties, Mass Defect & Binding Energy',
          points: [
            'Nuclear radius $R = R_0 A^{1/3}$ ($R_0 \\approx 1.2\\text{ fm}$). Volume $\\propto A$, so NUCLEAR DENSITY $\\rho \\approx 2.3\\times 10^{17}\\text{ kg/m}^3$ is CONSTANT (independent of mass number $A$!).',
            'Mass Defect $\\Delta m = [Z m_p + (A - Z)m_n] - M_{\\text{nuc}}$. Binding Energy $BE = \\Delta m\\cdot c^2 = \\Delta m(\\text{in u}) \\times 931.5\\text{ MeV}$.',
            'Binding Energy per nucleon ($BE/A$) measures nuclear stability — peaks around $^{56}\\text{Fe}$ ($\\approx 8.8\\text{ MeV}$). Both fission of heavy nuclei and fusion of light nuclei move toward higher $BE/A$ and release energy.',
            '$Q$-Value of Nuclear Reaction: $Q = (m_{\\text{reactants}} - m_{\\text{products}})c^2 = BE_{\\text{products}} - BE_{\\text{reactants}}$ ($Q > 0$ exothermic, $Q < 0$ endothermic).'
          ]
        },
        {
          heading: '5. Nuclear Reactions, Fission, Fusion & Decay Laws',
          points: [
            'Alpha decay ($^4_2\\text{He}$): $A \\to A - 4$, $Z \\to Z - 2$. $\\beta^-$ decay ($e^- + \\bar{\\nu}$): $A$ same, $Z \\to Z + 1$. $\\beta^+$ decay ($e^+ + \\nu$): $A$ same, $Z \\to Z - 1$. $\\gamma$ decay: $A, Z$ unchanged.',
            'Conservation of linear momentum in spontaneous decay from rest: $p_1 = p_2 \\implies \\frac{K_1}{K_2} = \\frac{m_2}{m_1}$, so lighter particle (like $\\alpha$) takes MOST of the $Q$-value: $K_\\alpha = \\frac{A - 4}{A}Q$.',
            'Radioactive Decay (basics): $N = N_0 e^{-\\lambda t} = N_0\\left(\\frac{1}{2}\\right)^{t/T_{1/2}}$, activity $A = \\lambda N$, half-life $T_{1/2} = \\frac{\\ln 2}{\\lambda} = 0.693\\tau$ where mean life $\\tau = \\frac{1}{\\lambda}$.'
          ]
        }
      ],
      formulas: [
        { name: 'Photon Energy Shortcut', expr: '$E(\\text{eV}) = \\frac{12400}{\\lambda(\\text{Å})} = \\frac{1240}{\\lambda(\\text{nm})}$' },
        { name: 'Einstein Photoelectric Equation', expr: '$K_{\\max} = eV_0 = h\\nu - \\phi_0 = hc\\left(\\frac{1}{\\lambda} - \\frac{1}{\\lambda_0}\\right)$' },
        { name: 'de Broglie Wavelength & Electron', expr: '$\\lambda = \\frac{h}{\\sqrt{2mK}} = \\frac{h}{\\sqrt{2mqV}}, \\quad \\lambda_e \\approx \\frac{12.27}{\\sqrt{V}}\\text{ Å}$' },
        { name: 'Bohr Orbit Radius, Speed & Energy', expr: '$r_n = 0.529\\frac{n^2}{Z}\\text{ Å}, \\quad v_n = \\frac{c}{137}\\frac{Z}{n}, \\quad E_n = -13.6\\frac{Z^2}{n^2}\\text{ eV}$' },
        { name: 'Bohr Virial Energy Relation', expr: '$K = -E = -\\frac{U}{2}$' },
        { name: 'Rydberg Formula & Spectral Lines', expr: '$\\frac{1}{\\lambda} = R Z^2\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right), \\quad N_{\\text{lines}} = \\frac{(n_2-n_1)(n_2-n_1+1)}{2}$' },
        { name: 'Nuclear Radius & Constant Density', expr: '$R = R_0 A^{1/3}, \\quad \\rho = \\text{const} \\approx 2.3\\times 10^{17}\\text{ kg/m}^3$' },
        { name: 'Binding Energy ($1\\text{ u} = 931.5\\text{ MeV}$)', expr: '$BE = \\Delta m\\cdot 931.5\\text{ MeV}$' },
        { name: 'Reaction Q-Value (Mass vs BE)', expr: '$Q = (m_R - m_P)c^2 = BE_P - BE_R$' },
        { name: 'Radioactive Decay & Half-Life', expr: '$N = N_0 e^{-\\lambda t} = N_0\\left(\\frac{1}{2}\\right)^{t/T_{1/2}}, \\quad T_{1/2} = \\frac{\\ln 2}{\\lambda}$' }
      ],
      tricks: [
        'Star Trick: Memorize H-Atom Energy Ladder — $E_1 = -13.6, E_2 = -3.4, E_3 = -1.51, E_4 = -0.85, E_5 = -0.54\\text{ eV}$! Key jumps: $2\\to 1 = 10.2\\text{ eV}$, $3\\to 1 = 12.09\\text{ eV}$, $4\\to 1 = 12.75\\text{ eV}$, $3\\to 2 = 1.89\\text{ eV}$ ($H_\\alpha$). Saves 2 full minutes!',
        'Star Trick: $Q$-Value Sign Rule — For MASS, it is "Reactants $-$ Products" ($m_R - m_P$); for BINDING ENERGY, it FLIPS to "Products $-$ Reactants" ($BE_P - BE_R$)! Never flip these!',
        'Star Trick: Equal Energy / Equal Potential de Broglie Ratios — Same $K$: $\\lambda \\propto \\frac{1}{\\sqrt{m}}$ (so $\\lambda_p / \\lambda_\\alpha = 2$). Same accelerating $V$: $\\lambda \\propto \\frac{1}{\\sqrt{mq}}$ (so $\\lambda_p / \\lambda_\\alpha = \\sqrt{4\\times 2} = 2\\sqrt{2}$)!',
        'Star Trick: Series Limit Shortcut — Longest wavelength (first line) of any series is $n_1 + 1 \\to n_1$; shortest wavelength (series limit) is $\\infty \\to n_1$ giving $\\lambda_{\\min} = \\frac{n_1^2}{R Z^2}$!'
      ],
      pyqFocus: [
        'NTA Favorite: Ratio of de Broglie wavelengths of proton, deuteron, and $\\alpha$-particle accelerated through the SAME potential $V$ or having the SAME kinetic energy $K$.',
        'High-Frequency Question: Photoelectric numericals with two wavelengths $\\lambda_1, \\lambda_2$ giving stopping potentials $V_1, V_2$ (subtracting removes $\\phi_0$: $e(V_1 - V_2) = hc(\\frac{1}{\\lambda_1} - \\frac{1}{\\lambda_2})$!).',
        'Guaranteed PYQ: Ratio of nuclear radii $R_1/R_2 = (A_1/A_2)^{1/3}$, ratio of nuclear densities (ALWAYS $1:1$!), and $Q$-value from $BE/A$ values.'
      ]
    },
    hi: {
      title: 'आधुनिक भौतिकी (द्वैत प्रकृति, परमाणु एवं नाभिक)',
      tagline: 'JEE Main का सबसे बड़ा ROI राजा (3-4 प्रश्न!) — प्रकाश-विद्युत, डी-ब्रॉग्ली, बोहर और नाभिक!',
      topics: [
        {
          heading: '1. प्रकाश-विद्युत प्रभाव (Photoelectric Effect) एवं फोटॉन सिद्धांत',
          points: [
            'फोटॉन की ऊर्जा $E = h\\nu = \\frac{hc}{\\lambda}$, संवेग $p = \\frac{h}{\\lambda} = \\frac{E}{c}$, विराम द्रव्यमान $= 0$। गोल्डन JEE मान: $hc \\approx 12400\\text{ eV}\\cdot\\text{Å} = 1240\\text{ eV}\\cdot\\text{nm}$।',
            'आइंस्टीन का प्रकाश-विद्युत समीकरण: $K_{\\max} = eV_0 = h\\nu - \\phi_0 = h(\\nu - \\nu_0) = hc\\left(\\frac{1}{\\lambda} - \\frac{1}{\\lambda_0}\\right)$, जहाँ $\\phi_0$ कार्यफलन व $V_0$ निरोधी विभव है।',
            'मुख्य ग्राफ: संतृप्त प्रकाश-विद्युत धारा $\\propto$ तीव्रता (नियत $\\nu$ पर)। निरोधी विभव $V_0$ तथा $K_{\\max}$ केवल आवृत्ति $\\nu$ व धातु $\\phi_0$ पर निर्भर करते हैं (तीव्रता से स्वतंत्र!)।',
            '$V_0$ बनाम $\\nu$ ग्राफ की ढाल $\\frac{h}{e}$ (सभी धातुओं के लिए सार्वत्रिक नियतांक!); y-अंतःखंड $-\\frac{\\phi_0}{e}$ और x-अंतःखंड देहली आवृत्ति $\\nu_0$ है।'
          ]
        },
        {
          heading: '2. द्रव्य तरंगें (डी-ब्रॉग्ली तरंगदैर्घ्य)',
          points: [
            'डी-ब्रॉग्ली परिकल्पना: प्रत्येक गतिशील कण से संबद्ध तरंगदैर्घ्य $\\lambda = \\frac{h}{p} = \\frac{h}{mv} = \\frac{h}{\\sqrt{2mK}}$।',
            'विभवांतर $V$ से विराम से त्वरित आवेशित कण (द्रव्यमान $m$, आवेश $q$) के लिए $\\lambda = \\frac{h}{\\sqrt{2mqV}}$।',
            'याद रखने योग्य JEE शॉर्टकट: इलेक्ट्रॉन $\\lambda_e \\approx \\frac{12.27}{\\sqrt{V}}\\text{ Å}$; प्रोटॉन $\\lambda_p \\approx \\frac{0.286}{\\sqrt{V}}\\text{ Å}$; $\\alpha$-कण $\\lambda_\\alpha \\approx \\frac{0.101}{\\sqrt{V}}\\text{ Å}$।',
            'ताप $T$ पर तापीय कण (जैसे तापीय न्यूट्रॉन): $K = \\frac{3}{2}k_B T \\implies \\lambda = \\frac{h}{\\sqrt{3mk_B T}}$।'
          ]
        },
        {
          heading: '3. बोहर का परमाणु मॉडल एवं हाइड्रोजन स्पेक्ट्रम',
          points: [
            'बोहर क्वांटीकरण (एकल-इलेक्ट्रॉन तंत्र $\\text{H}, \\text{He}^+, \\text{Li}^{2+}$ के लिए मान्य): $L = mvr = \\frac{nh}{2\\pi}$ और $2\\pi r_n = n\\lambda_{\\text{de Broglie}}$।',
            'कक्षा प्राचल: $r_n = 0.529\\frac{n^2}{Z}\\text{ Å}$, $v_n = 2.18\\times 10^6\\frac{Z}{n}\\text{ m/s} = \\frac{c}{137}\\frac{Z}{n}$, $E_n = -13.6\\frac{Z^2}{n^2}\\text{ eV}$, आवर्तकाल $T_n \\propto \\frac{n^3}{Z^2}$।',
            'बोहर कक्षा में ऊर्जा संबंध: गतिज ऊर्जा $K = -E$, स्थितिज ऊर्जा $U = 2E$, अतः $K : U : E = 1 : (-2) : (-1)$।',
            'हाइड्रोजन स्पेक्ट्रम: $\\frac{1}{\\lambda} = R Z^2\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)$, $R \\approx 1.097\\times 10^7\\text{ m}^{-1}$। श्रेणियाँ: लाइमन ($n_1=1$, UV), बामर ($n_1=2$, दृश्य), पाशन ($n_1=3$, IR), ब्रैकेट ($n_1=4$, IR), फंड ($n_1=5$, IR)। $n \\to 1$ में अधिकतम रेखाएँ $= \\frac{n(n-1)}{2}$।'
          ]
        },
        {
          heading: '4. नाभिकीय गुण, द्रव्यमान क्षति एवं बंधन ऊर्जा (Binding Energy)',
          points: [
            'नाभिकीय त्रिज्या $R = R_0 A^{1/3}$ ($R_0 \\approx 1.2\\text{ fm}$)। आयतन $\\propto A$, अतः नाभिकीय घनत्व $\\rho \\approx 2.3\\times 10^{17}\\text{ kg/m}^3$ नियत होता है (द्रव्यमान संख्या $A$ से स्वतंत्र!)।',
            'द्रव्यमान क्षति $\\Delta m = [Z m_p + (A - Z)m_n] - M_{\\text{nuc}}$। बंधन ऊर्जा $BE = \\Delta m\\cdot c^2 = \\Delta m(\\text{u में}) \\times 931.5\\text{ MeV}$।',
            'प्रति न्यूक्लिऑन बंधन ऊर्जा ($BE/A$) नाभिकीय स्थायित्व दर्शाती है — $^{56}\\text{Fe}$ ($\\approx 8.8\\text{ MeV}$) पर अधिकतम। भारी नाभिक का विखंडन व हल्के नाभिकों का संलयन दोनों $BE/A$ बढ़ाकर ऊर्जा मुक्त करते हैं।',
            'नाभिकीय अभिक्रिया का $Q$-मान: $Q = (m_{\\text{अभिकारक}} - m_{\\text{उत्पाद}})c^2 = BE_{\\text{उत्पाद}} - BE_{\\text{अभिकारक}}$ ($Q > 0$ ऊष्माक्षेपी, $Q < 0$ ऊष्माशोषी)।'
          ]
        },
        {
          heading: '5. नाभिकीय अभिक्रियाएँ, विखंडन, संलयन व रेडियोधर्मिता',
          points: [
            'अल्फा क्षय ($^4_2\\text{He}$): $A \\to A - 4$, $Z \\to Z - 2$। $\\beta^-$ क्षय ($e^- + \\bar{\\nu}$): $A$ समान, $Z \\to Z + 1$। $\\beta^+$ क्षय ($e^+ + \\nu$): $A$ समान, $Z \\to Z - 1$। $\\gamma$ क्षय: $A, Z$ अपरिवर्तित।',
            'विराम से स्वतः क्षय में संवेग संरक्षण: $p_1 = p_2 \\implies \\frac{K_1}{K_2} = \\frac{m_2}{m_1}$, अतः हल्का कण ($\\alpha$) अधिकांश ऊर्जा ले जाता है: $K_\\alpha = \\frac{A - 4}{A}Q$।',
            'रेडियोधर्मी क्षय (मूल बातें): $N = N_0 e^{-\\lambda t} = N_0\\left(\\frac{1}{2}\\right)^{t/T_{1/2}}$, सक्रियता $A = \\lambda N$, अर्ध-आयु $T_{1/2} = \\frac{\\ln 2}{\\lambda} = 0.693\\tau$ जहाँ माध्य आयु $\\tau = \\frac{1}{\\lambda}$।'
          ]
        }
      ],
      formulas: [
        { name: 'फोटॉन ऊर्जा शॉर्टकट', expr: '$E(\\text{eV}) = \\frac{12400}{\\lambda(\\text{Å})} = \\frac{1240}{\\lambda(\\text{nm})}$' },
        { name: 'आइंस्टीन प्रकाश-विद्युत समीकरण', expr: '$K_{\\max} = eV_0 = h\\nu - \\phi_0 = hc\\left(\\frac{1}{\\lambda} - \\frac{1}{\\lambda_0}\\right)$' },
        { name: 'डी-ब्रॉग्ली तरंगदैर्घ्य व इलेक्ट्रॉन', expr: '$\\lambda = \\frac{h}{\\sqrt{2mK}} = \\frac{h}{\\sqrt{2mqV}}, \\quad \\lambda_e \\approx \\frac{12.27}{\\sqrt{V}}\\text{ Å}$' },
        { name: 'बोहर कक्षा त्रिज्या, वेग व ऊर्जा', expr: '$r_n = 0.529\\frac{n^2}{Z}\\text{ Å}, \\quad v_n = \\frac{c}{137}\\frac{Z}{n}, \\quad E_n = -13.6\\frac{Z^2}{n^2}\\text{ eV}$' },
        { name: 'बोहर ऊर्जा संबंध', expr: '$K = -E = -\\frac{U}{2}$' },
        { name: 'रिडबर्ग सूत्र व स्पेक्ट्रमी रेखाएँ', expr: '$\\frac{1}{\\lambda} = R Z^2\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right), \\quad N_{\\text{lines}} = \\frac{(n_2-n_1)(n_2-n_1+1)}{2}$' },
        { name: 'नाभिकीय त्रिज्या व नियत घनत्व', expr: '$R = R_0 A^{1/3}, \\quad \\rho = \\text{नियत} \\approx 2.3\\times 10^{17}\\text{ kg/m}^3$' },
        { name: 'बंधन ऊर्जा ($1\\text{ u} = 931.5\\text{ MeV}$)', expr: '$BE = \\Delta m\\cdot 931.5\\text{ MeV}$' },
        { name: 'अभिक्रिया का Q-मान (द्रव्यमान बनाम BE)', expr: '$Q = (m_R - m_P)c^2 = BE_P - BE_R$' },
        { name: 'रेडियोधर्मी क्षय व अर्ध-आयु', expr: '$N = N_0 e^{-\\lambda t} = N_0\\left(\\frac{1}{2}\\right)^{t/T_{1/2}}, \\quad T_{1/2} = \\frac{\\ln 2}{\\lambda}$' }
      ],
      tricks: [
        'स्टार ट्रिक: H-परमाणु की ऊर्जा सीढ़ी रट लें — $E_1 = -13.6, E_2 = -3.4, E_3 = -1.51, E_4 = -0.85, E_5 = -0.54\\text{ eV}$! मुख्य अंतर: $2\\to 1 = 10.2\\text{ eV}$, $3\\to 1 = 12.09\\text{ eV}$, $4\\to 1 = 12.75\\text{ eV}$, $3\\to 2 = 1.89\\text{ eV}$ ($H_\\alpha$)। पूरे 2 मिनट बचेंगे!',
        'स्टार ट्रिक: $Q$-मान चिह्न नियम — द्रव्यमान के लिए "अभिकारक $-$ उत्पाद" ($m_R - m_P$); लेकिन बंधन ऊर्जा (BE) के लिए उलटकर "उत्पाद $-$ अभिकारक" ($BE_P - BE_R$)! कभी उलटा न करें!',
        'स्टार ट्रिक: डी-ब्रॉग्ली अनुपात शॉर्टकट — समान गतिज ऊर्जा $K$ पर $\\lambda \\propto \\frac{1}{\\sqrt{m}}$ ($\\lambda_p/\\lambda_\\alpha = 2$)। समान विभवांतर $V$ पर $\\lambda \\propto \\frac{1}{\\sqrt{mq}}$ ($\\lambda_p/\\lambda_\\alpha = \\sqrt{4\\times 2} = 2\\sqrt{2}$)!',
        'स्टार ट्रिक: श्रेणी सीमा (Series Limit) — किसी श्रेणी की सबसे लंबी तरंगदैर्घ्य $n_1+1 \\to n_1$ और सबसे छोटी तरंगदैर्घ्य (श्रेणी सीमा) $\\infty \\to n_1$ यानी $\\lambda_{\\min} = \\frac{n_1^2}{R Z^2}$ होती है!'
      ],
      pyqFocus: [
        'NTA फेवरेट: समान विभवांतर $V$ या समान गतिज ऊर्जा $K$ वाले प्रोटॉन, ड्यूटेरॉन और $\\alpha$-कण के डी-ब्रॉग्ली तरंगदैर्घ्यों का अनुपात।',
        'बार-बार आने वाला प्रश्न: दो तरंगदैर्घ्यों $\\lambda_1, \\lambda_2$ पर निरोधी विभव $V_1, V_2$ देकर $\\phi_0$ या $h$ निकालना (घटाने पर $\\phi_0$ कट जाता है: $e(V_1-V_2) = hc(\\frac{1}{\\lambda_1}-\\frac{1}{\\lambda_2})$!)।',
        'पक्का PYQ: नाभिकीय त्रिज्याओं का अनुपात $R_1/R_2 = (A_1/A_2)^{1/3}$, घनत्व का अनुपात (सदैव $1:1$!), तथा $BE/A$ से $Q$-मान की गणना।'
      ]
    }
  },

  // =========================================================================
  // 6. SEMICONDUCTORS & LOGIC GATES
  // =========================================================================
  {
    chapterId: 'phy-semiconductors',
    subject: 'physics',
    weight: 1,
    readTime: '6 min',
    teacherStyle: 'Manzil 2027 · Physics (Saleem Sir / Varun Sir style)',
    youtubeQuery: 'Manzil 2027 Semiconductors Logic Gates JEE Wallah',
    diagrams: ['phy-diode-iv', 'phy-logic-gates'],
    en: {
      title: 'Semiconductors & Logic Gates',
      tagline: '100% Confirmed 1-2 Free Questions — Diodes, Zener Regulators & Boolean Logic Gates!',
      topics: [
        {
          heading: '1. Energy Bands, Intrinsic & Extrinsic Semiconductors',
          points: [
            'Forbidden Energy Gap $E_g$: Metals ($E_g \\approx 0$), Semiconductors ($E_g < 3\\text{ eV}$; Si $= 1.1\\text{ eV}$, Ge $= 0.7\\text{ eV}$), Insulators ($E_g > 3\\text{ eV}$). Unlike metals, semiconductor resistance DECREASES as temperature increases (negative temperature coefficient $\\alpha < 0$).',
            'Intrinsic (Pure) Semiconductor: $n_e = n_h = n_i$. At $0\\text{ K}$, it acts as a perfect insulator. Mass-Action Law (valid for both intrinsic & extrinsic): $n_e n_h = n_i^2$.',
            'n-type Semiconductor: Doped with pentavalent Group-15 donors (P, As, Sb); majority = electrons ($n_e \\gg n_h$). p-type: Doped with trivalent Group-13 acceptors (B, Al, Ga, In); majority = holes ($n_h \\gg n_e$).',
            'Crucial Conceptual Fact: Both n-type and p-type semiconductors are ELECTRICALLY NEUTRAL as a whole!'
          ]
        },
        {
          heading: '2. p-n Junction Diode & Biasing Characteristics',
          points: [
            'At junction, diffusion of majority carriers creates a Depletion Region (immobile $+ve$ donor ions on n-side, $-ve$ acceptor ions on p-side) and Barrier Potential $V_B$ (Si $\\approx 0.7\\text{ V}$, Ge $\\approx 0.3\\text{ V}$).',
            'Forward Bias ($p$ connected to higher potential, $n$ to lower): Depletion width & barrier potential DECREASE; conducts heavily above knee voltage. Ideal forward-biased diode = SHORT circuit ($R = 0$).',
            'Reverse Bias ($p$ connected to lower potential, $n$ to higher): Depletion width & barrier INCREASE; only tiny reverse saturation current (due to minority carriers, depends on $T$) flows. Ideal reverse-biased diode = OPEN circuit ($R = \\infty$).'
          ]
        },
        {
          heading: '3. Rectifiers & Special Purpose Diodes',
          points: [
            'Half-Wave Rectifier (1 diode): Output ripple frequency $= f_{\\text{in}}$; max efficiency $\\approx 40.6\\%$. Full-Wave Rectifier (2 diodes center-tap or 4-diode bridge): Output ripple frequency $= 2f_{\\text{in}}$; max efficiency $\\approx 81.2\\%$.',
            'Zener Diode: Heavily doped p-n junction designed to operate in REVERSE BREAKDOWN region as a Voltage Regulator. Series current $I_S = \\frac{V_{\\text{in}} - V_Z}{R_S} = I_Z + I_L$, where load current $I_L = \\frac{V_Z}{R_L}$.',
            'Optoelectronic Diodes: Photodiode operates in REVERSE bias (light $\\uparrow \\implies$ reverse current $\\uparrow$); LED operates in FORWARD bias (emits light with $\\lambda \\le hc/E_g$, uses GaAs/GaAsP); Solar Cell requires NO external bias (works in 4th quadrant of I-V curve).'
          ]
        },
        {
          heading: '4. Logic Gates (Basic, Universal & Exclusive)',
          points: [
            'Basic Gates: NOT ($Y = \\bar{A}$), OR ($Y = A + B$, HIGH if any input is 1), AND ($Y = A\\cdot B$, HIGH only if all inputs are 1).',
            'Universal Gates (can build ANY other gate!): NAND ($Y = \\overline{A\\cdot B}$, LOW only when both inputs are 1) and NOR ($Y = \\overline{A + B}$, HIGH only when both inputs are 0).',
            'Exclusive Gates: XOR ($Y = A\\oplus B = A\\bar{B} + \\bar{A}B$, HIGH when inputs are DIFFERENT) and XNOR ($Y = \\overline{A\\oplus B} = AB + \\bar{A}\\bar{B}$, HIGH when inputs are SAME).',
            'Shorted-input universal gate: Connecting both inputs of NAND or NOR together turns it into a NOT gate!'
          ]
        },
        {
          heading: '5. Boolean Algebra & De Morgan\'s Laws',
          points: [
            'De Morgan\'s Laws: $\\overline{A + B} = \\bar{A}\\cdot\\bar{B}$ and $\\overline{A\\cdot B} = \\bar{A} + \\bar{B}$ (essential for simplifying any multi-gate diagram!).',
            'Useful Identities: $A + 0 = A$, $A + 1 = 1$, $A\\cdot 0 = 0$, $A\\cdot 1 = A$, $A + A = A$, $A\\cdot A = A$, $A + \\bar{A} = 1$, $A\\cdot\\bar{A} = 0$, $\\overline{\\bar{A}} = A$, and Absorption $A + AB = A$.',
            'Gate Equivalence: NAND with inverted inputs ($\\overline{\\bar{A}\\cdot\\bar{B}}$) = OR gate; NOR with inverted inputs ($\\overline{\\bar{A} + \\bar{B}}$) = AND gate!'
          ]
        }
      ],
      formulas: [
        { name: 'Mass-Action Law', expr: '$n_e n_h = n_i^2$' },
        { name: 'Semiconductor Conductivity', expr: '$\\sigma = e(n_e\\mu_e + n_h\\mu_h)$' },
        { name: 'Dynamic Resistance of Diode', expr: '$r_d = \\frac{\\Delta V}{\\Delta I}$' },
        { name: 'Zener Voltage Regulator', expr: '$I_S = \\frac{V_{\\text{in}} - V_Z}{R_S} = I_Z + I_L, \\quad I_L = \\frac{V_Z}{R_L}$' },
        { name: 'Full-Wave Ripple Frequency', expr: '$f_{\\text{ripple, FWR}} = 2 f_{\\text{in}}, \\quad f_{\\text{ripple, HWR}} = f_{\\text{in}}$' },
        { name: 'LED Emission Wavelength', expr: '$\\lambda \\le \\frac{hc}{E_g}$' },
        { name: 'De Morgan\'s First Law', expr: '$\\overline{A + B} = \\bar{A}\\cdot\\bar{B}$' },
        { name: 'De Morgan\'s Second Law', expr: '$\\overline{A\\cdot B} = \\bar{A} + \\bar{B}$' },
        { name: 'XOR & XNOR Boolean Forms', expr: '$A\\oplus B = A\\bar{B} + \\bar{A}B, \\quad \\overline{A\\oplus B} = AB + \\bar{A}\\bar{B}$' }
      ],
      tricks: [
        'Star Trick: Truth-Table Plug-In for Logic Gates — Don\'t panic over big 5-gate circuits! Just plug the 4 input pairs $(0,0), (0,1), (1,0), (1,1)$ directly through the gates and match the output column with options — 100% accuracy in 15 seconds!',
        'Star Trick: De Morgan\'s "Break the Line, Change the Sign" — To simplify $\\overline{A + B}$, break the top bar into $\\bar{A}$ and $\\bar{B}$, and flip $+$ to $\\cdot$ (and vice versa). Works on ANY nested bar!',
        'Star Trick: Zener Breakdown Check — Before assuming $V_{\\text{out}} = V_Z$, mentally REMOVE the Zener diode and find open-circuit voltage $V_{\\text{oc}} = V_{\\text{in}}\\frac{R_L}{R_S + R_L}$. Zener regulates ONLY if $V_{\\text{oc}} \\ge V_Z$; otherwise $I_Z = 0$ and $V_{\\text{out}} = V_{\\text{oc}}$!',
        'Star Trick: Opto-Diode Bias Memory — **P**hotodiode = **R**everse, **L**ED = **F**orward, **S**olar Cell = **N**o bias (4th quadrant). Never get trapped in statement-based NTA questions!'
      ],
      pyqFocus: [
        'NTA Guaranteed Question: Almost EVERY JEE Main shift has 1 direct Logic Gate circuit question (identifying equivalent gate or output waveform from input $A, B$ pulses).',
        'High-Frequency Numerical: Zener diode voltage regulator asking for Zener current $I_Z$ or power dissipated in Zener ($P_Z = V_Z I_Z$) — always check $V_{\\text{oc}} \\ge V_Z$ first!',
        'Common Circuit Trap: Multi-diode resistor network where one diode is reverse-biased (remove that branch!) and another is forward-biased (replace by $0\\text{ V}$ or $0.7\\text{ V}$ battery).'
      ]
    },
    hi: {
      title: 'अर्धचालक एवं लॉजिक गेट्स (Semiconductors & Logic Gates)',
      tagline: '100% पक्के 1-2 आसान प्रश्न — डायोड, ज़ेनर नियामक और बूलियन लॉजिक गेट्स!',
      topics: [
        {
          heading: '1. ऊर्जा बैंड, नैज (Intrinsic) एवं बाह्य (Extrinsic) अर्धचालक',
          points: [
            'वर्जित ऊर्जा अंतराल $E_g$: धातु ($E_g \\approx 0$), अर्धचालक ($E_g < 3\\text{ eV}$; Si $= 1.1\\text{ eV}$, Ge $= 0.7\\text{ eV}$), कुचालक ($E_g > 3\\text{ eV}$)। धातुओं के विपरीत, ताप बढ़ने पर अर्धचालक का प्रतिरोध घटता है (ऋणात्मक ताप गुणांक $\\alpha < 0$)।',
            'नैज (शुद्ध) अर्धचालक: $n_e = n_h = n_i$। $0\\text{ K}$ पर यह पूर्ण कुचालक होता है। द्रव्य-क्रिया नियम (सभी अर्धचालकों के लिए मान्य): $n_e n_h = n_i^2$।',
            'n-प्रकार अर्धचालक: पंचसंयोजी दाता अशुद्धि (P, As, Sb) मिलाने पर; बहुसंख्यक = इलेक्ट्रॉन ($n_e \\gg n_h$)। p-प्रकार: त्रिसंयोजी ग्राही अशुद्धि (B, Al, Ga, In); बहुसंख्यक = कोटर/होल ($n_h \\gg n_e$)।',
            'महत्वपूर्ण तथ्य: n-प्रकार तथा p-प्रकार दोनों अर्धचालक समग्र रूप से विद्युत-उदासीन (ELECTRICALLY NEUTRAL) होते हैं!'
          ]
        },
        {
          heading: '2. p-n संधि डायोड एवं बायसिंग अभिलक्षण',
          points: [
            'संधि पर बहुसंख्यक आवेश वाहकों के विसरण से अवक्षय परत (Depletion Layer) व विभव प्राचीर $V_B$ (Si $\\approx 0.7\\text{ V}$, Ge $\\approx 0.3\\text{ V}$) बनती है।',
            'अग्र बायस (Forward Bias: $p$ उच्च विभव से, $n$ निम्न से): अवक्षय परत व विभव प्राचीर घटती है; धारा आसानी से बहती है। आदर्श अग्र डायोड = लघुपथ (SHORT circuit, $R = 0$)।',
            'पश्च बायस (Reverse Bias: $p$ निम्न विभव से, $n$ उच्च से): अवक्षय परत व प्राचीर बढ़ती है; केवल अति सूक्ष्म संतृप्त धारा (अल्पसंख्यक वाहकों से, ताप पर निर्भर) बहती है। आदर्श पश्च डायोड = खुला परिपथ (OPEN circuit, $R = \\infty$)।'
          ]
        },
        {
          heading: '3. दिष्टकारी (Rectifiers) एवं विशेष प्रयोजन डायोड',
          points: [
            'अर्ध-तरंग दिष्टकारी (1 डायोड): निर्गत ऊर्मिका आवृत्ति $= f_{\\text{in}}$, अधिकतम दक्षता $\\approx 40.6\\%$। पूर्ण-तरंग दिष्टकारी (2 या 4 डायोड): निर्गत ऊर्मिका आवृत्ति $= 2f_{\\text{in}}$, अधिकतम दक्षता $\\approx 81.2\\%$।',
            'ज़ेनर डायोड: अत्यधिक अपमिश्रित p-n संधि जो पश्च भंजन (Reverse Breakdown) क्षेत्र में वोल्टता नियामक की तरह कार्य करती है। श्रेणी धारा $I_S = \\frac{V_{\\text{in}} - V_Z}{R_S} = I_Z + I_L$, जहाँ लोड धारा $I_L = \\frac{V_Z}{R_L}$।',
            'प्रकाशीय डायोड: फोटोडायोड पश्च बायस में (प्रकाश $\\uparrow \\implies$ पश्च धारा $\\uparrow$); LED अग्र बायस में ($\\lambda \\le hc/E_g$); सौर सेल बिना किसी बाह्य बायस के (I-V वक्र के चतुर्थ चतुर्थांश में) कार्य करता है।'
          ]
        },
        {
          heading: '4. लॉजिक गेट्स (मूल, सार्वत्रिक एवं विशेष गेट्स)',
          points: [
            'मूल गेट्स: NOT ($Y = \\bar{A}$), OR ($Y = A + B$, कोई भी इनपुट 1 हो तो 1), AND ($Y = A\\cdot B$, सभी इनपुट 1 हों तभी 1)।',
            'सार्वत्रिक (Universal) गेट्स (इनसे कोई भी गेट बनाया जा सकता है!): NAND ($Y = \\overline{A\\cdot B}$, दोनों 1 हों तभी 0) तथा NOR ($Y = \\overline{A + B}$, दोनों 0 हों तभी 1)।',
            'विशेष गेट्स: XOR ($Y = A\\oplus B = A\\bar{B} + \\bar{A}B$, इनपुट भिन्न होने पर 1) और XNOR ($Y = \\overline{A\\oplus B} = AB + \\bar{A}\\bar{B}$, इनपुट समान होने पर 1)।',
            'NAND या NOR के दोनों इनपुट आपस में जोड़ देने पर वह NOT गेट बन जाता है!'
          ]
        },
        {
          heading: '5. बूलियन बीजगणित एवं डी-मॉर्गन के नियम',
          points: [
            'डी-मॉर्गन के नियम: $\\overline{A + B} = \\bar{A}\\cdot\\bar{B}$ तथा $\\overline{A\\cdot B} = \\bar{A} + \\bar{B}$ (किसी भी जटिल गेट परिपथ को सरल बनाने के लिए रामबाण!)।',
            'उपयोगी सर्वसमिकाएँ: $A + 0 = A$, $A + 1 = 1$, $A\\cdot 0 = 0$, $A\\cdot 1 = A$, $A + A = A$, $A\\cdot A = A$, $A + \\bar{A} = 1$, $A\\cdot\\bar{A} = 0$, $\\overline{\\bar{A}} = A$, तथा $A + AB = A$।',
            'तुल्यता नियम: उलटे इनपुट वाला NAND ($\\overline{\\bar{A}\\cdot\\bar{B}}$) = OR गेट; उलटे इनपुट वाला NOR ($\\overline{\\bar{A} + \\bar{B}}$) = AND गेट!'
          ]
        }
      ],
      formulas: [
        { name: 'द्रव्य-क्रिया नियम (Mass-Action Law)', expr: '$n_e n_h = n_i^2$' },
        { name: 'अर्धचालक की चालकता', expr: '$\\sigma = e(n_e\\mu_e + n_h\\mu_h)$' },
        { name: 'डायोड का गतिक प्रतिरोध', expr: '$r_d = \\frac{\\Delta V}{\\Delta I}$' },
        { name: 'ज़ेनर वोल्टता नियामक समीकरण', expr: '$I_S = \\frac{V_{\\text{in}} - V_Z}{R_S} = I_Z + I_L, \\quad I_L = \\frac{V_Z}{R_L}$' },
        { name: 'दिष्टकारी ऊर्मिका आवृत्ति', expr: '$f_{\\text{ripple, FWR}} = 2 f_{\\text{in}}, \\quad f_{\\text{ripple, HWR}} = f_{\\text{in}}$' },
        { name: 'LED उत्सर्जन तरंगदैर्घ्य', expr: '$\\lambda \\le \\frac{hc}{E_g}$' },
        { name: 'डी-मॉर्गन का प्रथम नियम', expr: '$\\overline{A + B} = \\bar{A}\\cdot\\bar{B}$' },
        { name: 'डी-मॉर्गन का द्वितीय नियम', expr: '$\\overline{A\\cdot B} = \\bar{A} + \\bar{B}$' },
        { name: 'XOR एवं XNOR बूलियन रूप', expr: '$A\\oplus B = A\\bar{B} + \\bar{A}B, \\quad \\overline{A\\oplus B} = AB + \\bar{A}\\bar{B}$' }
      ],
      tricks: [
        'स्टार ट्रिक: लॉजिक गेट्स के लिए सत्यता सारणी (Truth-Table) ट्रिक — बड़े 5-गेट परिपथ से न घबराएँ! सीधे चार जोड़े $(0,0), (0,1), (1,0), (1,1)$ रखकर आउटपुट निकालें और विकल्पों से मिलाएँ — 15 सेकंड में 100% सही!',
        'स्टार ट्रिक: डी-मॉर्गन "लाइन तोड़ो, चिह्न बदलो" — $\\overline{A+B}$ में ऊपर की बार तोड़कर $\\bar{A}$ व $\\bar{B}$ करें और $+$ को $\\cdot$ में बदल दें (और विपरीत भी)।',
        'स्टार ट्रिक: ज़ेनर भंजन जाँच — $V_{\\text{out}} = V_Z$ मानने से पहले मन में ज़ेनर हटाकर खुला-परिपथ वोल्टेज $V_{\\text{oc}} = V_{\\text{in}}\\frac{R_L}{R_S + R_L}$ निकालें। ज़ेनर तभी नियमन करेगा जब $V_{\\text{oc}} \\ge V_Z$ हो; वरना $I_Z = 0$ और $V_{\\text{out}} = V_{\\text{oc}}$!',
        'स्टार ट्रिक: प्रकाशीय डायोड बायस याद रखें — फोटोडायोड = पश्च (Reverse), LED = अग्र (Forward), सौर सेल = कोई बायस नहीं (4था चतुर्थांश)!'
      ],
      pyqFocus: [
        'NTA का पक्का प्रश्न: लगभग हर JEE Main शिफ्ट में लॉजिक गेट परिपथ या इनपुट तरंगरूप से आउटपुट पहचानने पर 1 सीधा प्रश्न आता है।',
        'बार-बार आने वाला आंकिक: ज़ेनर डायोड परिपथ में ज़ेनर धारा $I_Z$ या शक्ति क्षय ($P_Z = V_Z I_Z$) निकालना — हमेशा पहले $V_{\\text{oc}} \\ge V_Z$ जाँचें!',
        'परिपथ ट्रैप: बहु-डायोड नेटवर्क में पश्च-बायस डायोड वाली शाखा को हटा दें और अग्र-बायस डायोड को $0\\text{ V}$ या $0.7\\text{ V}$ बैटरी से बदल दें।'
      ]
    }
  },

  // =========================================================================
  // 7. EXPERIMENTAL PHYSICS (VERNIER, SCREW GAUGE & LAB SKILLS)
  // =========================================================================
  {
    chapterId: 'phy-experimental',
    subject: 'physics',
    weight: 2,
    readTime: '6 min',
    teacherStyle: 'Manzil 2027 · Physics (Saleem Sir / Varun Sir style)',
    youtubeQuery: 'Manzil 2027 Experimental Physics Vernier Screw Gauge JEE Wallah',
    diagrams: ['phy-vernier'],
    en: {
      title: 'Experimental Physics (Vernier, Screw Gauge & Lab)',
      tagline: 'Zero-effort 4 marks in NTA\'s updated syllabus — Instruments, Zero Error & Core Labs!',
      topics: [
        {
          heading: '1. Vernier Callipers: Least Count & Reading',
          points: [
            'Least Count (LC) is the smallest length measurable: $\\text{LC} = 1\\text{ MSD} - 1\\text{ VSD}$.',
            'Standard Vernier: $N$ VSD coincide with $(N - 1)$ MSD $\\implies \\text{LC} = \\frac{1\\text{ MSD}}{N}$ (typically $1\\text{ MSD} = 1\\text{ mm}, N = 10 \\implies \\text{LC} = 0.1\\text{ mm} = 0.01\\text{ cm}$).',
            'General Non-Standard Vernier: If $a\\text{ VSD} = b\\text{ MSD}$ ($a > b$), then $\\text{LC} = \\left(1 - \\frac{b}{a}\\right)\\text{MSD}$. (If $a < b$, take $m\\text{ MSD} - 1\\text{ VSD}$ using smallest integer $m$ where $m\\text{ MSD} > 1\\text{ VSD}$.)',
            'True Reading $= \\text{MSR} + (\\text{VSR} \\times \\text{LC}) - (\\text{Zero Error with sign})$. Positive ZE: Vernier zero is to the RIGHT of main zero; Negative ZE: Vernier zero is to the LEFT of main zero ($-(N - n)\\times\\text{LC}$).'
          ]
        },
        {
          heading: '2. Screw Gauge (Micrometer) & Zero Error',
          points: [
            'Pitch $= \\frac{\\text{Linear distance moved}}{\\text{Number of full rotations}}$; Least Count $\\text{LC} = \\frac{\\text{Pitch}}{\\text{Total circular scale divisions } (N)}$ (standard: $0.5\\text{ mm}/50$ or $1\\text{ mm}/100 = 0.01\\text{ mm}$).',
            'Observed Reading $= \\text{MSR} + (\\text{CSR} \\times \\text{LC})$; True Reading $= \\text{Observed Reading} - (\\text{Zero Error with sign})$.',
            'Positive Zero Error: When jaws touch, circular zero lies BELOW the reference line by $n$ divisions $\\implies \\text{ZE} = +n \\times \\text{LC}$.',
            'Negative Zero Error: Circular zero lies ABOVE the reference line; if $n$-th division coincides with reference line, $\\text{ZE} = -(N - n) \\times \\text{LC}$ (Backlash error is avoided by rotating screw in one direction only).'
          ]
        },
        {
          heading: '3. Mechanics Lab Experiments (Pendulum, Searle\'s & Viscosity)',
          points: [
            'Simple Pendulum: $T = 2\\pi\\sqrt{\\frac{L}{g}} \\implies g = \\frac{4\\pi^2 L}{T^2}$. Relative error: $\\frac{\\Delta g}{g} = \\frac{\\Delta L}{L} + 2\\frac{\\Delta T}{T} = \\frac{\\Delta L}{L} + 2\\frac{\\Delta t}{t}$ (measuring $n$ oscillations reduces $\\Delta T = \\Delta t/n$).',
            'Searle\'s Apparatus (Young\'s Modulus): $Y = \\frac{4MgL}{\\pi d^2 l} \\implies \\frac{\\Delta Y}{Y} = \\frac{\\Delta L}{L} + 2\\frac{\\Delta d}{d} + \\frac{\\Delta l}{l}$ (reference wire compensates for thermal expansion & support yielding).',
            'Capillary Rise (Surface Tension): $T = \\frac{r\\rho g}{2}\\left(h + \\frac{r}{3}\\right) \\approx \\frac{rh\\rho g}{2}$. Stokes\' Viscosity (terminal velocity $v_T$): $\\eta = \\frac{2r^2(\\rho - \\sigma)g}{9v_T}$.'
          ]
        },
        {
          heading: '4. Electrical & Optical Lab Experiments',
          points: [
            'Metre Bridge (Wheatstone principle): $\\frac{R}{S} = \\frac{l}{100 - l}$. Fractional error $\\frac{\\Delta R}{R} = \\frac{100\\,\\Delta l}{l(100 - l)}$ is MINIMUM when null point is at midpoint $l = 50\\text{ cm}$! End correction $\\alpha, \\beta$ adds to $l$ and $(100-l)$.',
            'Galvanometer Half-Deflection Method: Shunt $S$ halves deflection $\\implies G = \\frac{RS}{R - S}$ (for $R \\gg S$, $G \\approx S$). Figure of merit $k = \\frac{E}{(R + G)\\theta}$.',
            'Resonance Column Tube (Speed of Sound): First resonance $l_1 + e = \\frac{\\lambda}{4}$, second resonance $l_2 + e = \\frac{3\\lambda}{4} \\implies v = 2f(l_2 - l_1)$ and end correction $e = \\frac{l_2 - 3l_1}{2} \\approx 0.6 r$.',
            'Optical Bench ($u$-$v$ method): $\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}$ (lens) or $\\frac{1}{v} + \\frac{1}{u}$ (mirror); max fractional error $\\frac{\\Delta f}{f} = f\\left(\\frac{\\Delta u}{u^2} + \\frac{\\Delta v}{v^2}\\right)$.'
          ]
        },
        {
          heading: '5. Error Propagation & Significant Figures',
          points: [
            'Addition/Subtraction ($Z = A \\pm B$): Maximum absolute error ALWAYS ADDS, $\\Delta Z = \\Delta A + \\Delta B$.',
            'Product/Quotient/Power ($Z = \\frac{A^a B^b}{C^c}$): Maximum fractional error $\\frac{\\Delta Z}{Z} = a\\frac{\\Delta A}{A} + b\\frac{\\Delta B}{B} + c\\frac{\\Delta C}{C}$.',
            'Significant Figures: In add/sub, keep LEAST decimal places; in mul/div, keep LEAST significant figures. Trailing zeros after a decimal point (e.g., $2.500$) ARE significant.'
          ]
        }
      ],
      formulas: [
        { name: 'Vernier Least Count (General)', expr: '$\\text{LC} = 1\\text{ MSD} - 1\\text{ VSD} = \\left(1 - \\frac{b}{a}\\right)\\text{MSD}$' },
        { name: 'Vernier True Reading', expr: '$R_{\\text{true}} = \\text{MSR} + (\\text{VSR}\\times\\text{LC}) - \\text{ZE}$' },
        { name: 'Screw Gauge LC & Reading', expr: '$\\text{LC} = \\frac{\\text{Pitch}}{N}, \\quad R_{\\text{true}} = \\text{MSR} + (\\text{CSR}\\times\\text{LC}) - \\text{ZE}$' },
        { name: 'Negative Zero Error Formula', expr: '$\\text{ZE}_{\\text{neg}} = -(N - n)\\times\\text{LC}$' },
        { name: 'Simple Pendulum Error in g', expr: '$\\frac{\\Delta g}{g} = \\frac{\\Delta L}{L} + 2\\frac{\\Delta T}{T}$' },
        { name: 'Searle\'s Apparatus Error in Y', expr: '$\\frac{\\Delta Y}{Y} = \\frac{\\Delta L}{L} + 2\\frac{\\Delta d}{d} + \\frac{\\Delta l}{l}$' },
        { name: 'Metre Bridge & Error Formula', expr: '$\\frac{R}{S} = \\frac{l}{100 - l}, \\quad \\frac{\\Delta R}{R} = \\frac{100\\,\\Delta l}{l(100 - l)}$' },
        { name: 'Half-Deflection Galvanometer', expr: '$G = \\frac{RS}{R - S}, \\quad k = \\frac{E}{(R + G)\\theta}$' },
        { name: 'Resonance Tube Speed & End Correction', expr: '$v = 2f(l_2 - l_1), \\quad e = \\frac{l_2 - 3l_1}{2}$' },
        { name: 'Focal Length Fractional Error', expr: '$\\frac{\\Delta f}{f} = f\\left(\\frac{\\Delta u}{u^2} + \\frac{\\Delta v}{v^2}\\right)$' }
      ],
      tricks: [
        'Star Trick: Zero Error Golden Mantra — ALWAYS use **True Reading = Observed Reading $-$ (Zero Error with sign)**! Positive ZE gets subtracted; Negative ZE gets ADDED (because minus of minus is plus)!',
        'Star Trick: Negative Zero Error Trap — If a 50-division screw gauge shows the 46th division on the reference line with zero ABOVE the line, $\\text{ZE} = -(50 - 46)\\times\\text{LC} = -4\\times\\text{LC}$, NOT $-46\\times\\text{LC}$!',
        'Star Trick: Non-Standard Vernier LC — Whenever JEE gives $20\\text{ VSD} = 19\\text{ MSD}$ or $10\\text{ VSD} = 8\\text{ MSD}$, skip textbook formulas and plug straight into $\\text{LC} = \\left(1 - \\frac{b}{a}\\right)\\text{MSD}$!',
        'Star Trick: Metre Bridge Minimum Error — Null point at $l = 50\\text{ cm}$ maximizes $l(100 - l)$, hence ALWAYS minimizes percentage error in unknown resistance $R$!'
      ],
      pyqFocus: [
        'NTA Guaranteed Pattern: Vernier Callipers or Screw Gauge numerical with a POSITIVE or NEGATIVE zero error — double-check units ($\\text{mm}$ vs $\\text{cm}$) before marking the integer answer!',
        'High-Frequency Question: Resonance column tube finding speed of sound $v = 2f(l_2 - l_1)$ and end correction $e = (l_2 - 3l_1)/2$ (note that $l_2$ is NOT exactly $3l_1$ because of $e$!).',
        'Repeated Lab PYQ: Galvanometer resistance by half-deflection ($G = \\frac{RS}{R-S}$) and percentage error in $g$ (pendulum) or $Y$ (Searle\'s wire, where diameter $d$ has factor $2$).'
      ]
    },
    hi: {
      title: 'प्रायोगिक भौतिकी (वर्नियर, स्क्रू गेज एवं प्रयोगशाला)',
      tagline: 'नए NTA सिलेबस के मुफ़्त 4 अंक — यंत्र, शून्यांक त्रुटि और प्रमुख प्रयोग!',
      topics: [
        {
          heading: '1. वर्नियर कैलिपर्स: अल्पतमांक (Least Count) एवं पाठ्यांक',
          points: [
            'अल्पतमांक (LC) मापी जा सकने वाली न्यूनतम लंबाई है: $\\text{LC} = 1\\text{ MSD} - 1\\text{ VSD}$।',
            'मानक वर्नियर: $N$ VSD, $(N - 1)$ MSD के बराबर होते हैं $\\implies \\text{LC} = \\frac{1\\text{ MSD}}{N}$ (सामान्यतः $1\\text{ MSD} = 1\\text{ mm}, N = 10 \\implies \\text{LC} = 0.1\\text{ mm} = 0.01\\text{ cm}$)।',
            'अमानक (Non-Standard) वर्नियर: यदि $a\\text{ VSD} = b\\text{ MSD}$ ($a > b$), तो $\\text{LC} = \\left(1 - \\frac{b}{a}\\right)\\text{MSD}$।',
            'शुद्ध पाठ्यांक $= \\text{MSR} + (\\text{VSR} \\times \\text{LC}) - (\\text{चिह्न सहित शून्यांक त्रुटि})$। धनात्मक ZE: वर्नियर का शून्य मुख्य शून्य के दाईं ओर; ऋणात्मक ZE: बाईं ओर ($-(N - n)\\times\\text{LC}$)।'
          ]
        },
        {
          heading: '2. स्क्रू गेज (माइक्रोमीटर) एवं शून्यांक त्रुटि',
          points: [
            'चूड़ी अंतराल (Pitch) $= \\frac{\\text{तय रेखीय दूरी}}{\\text{पूर्ण घूर्णनों की संख्या}}$; अल्पतमांक $\\text{LC} = \\frac{\\text{Pitch}}{\\text{वृत्तीय पैमाने के कुल भाग } (N)}$ (मानक: $0.01\\text{ mm}$)।',
            'प्रेक्षित पाठ्यांक $= \\text{MSR} + (\\text{CSR} \\times \\text{LC})$; शुद्ध पाठ्यांक $= \\text{प्रेक्षित पाठ्यांक} - (\\text{चिह्न सहित शून्यांक त्रुटि})$।',
            'धनात्मक शून्यांक त्रुटि: जबड़े मिलाने पर वृत्तीय शून्य संदर्भ रेखा के नीचे $n$ भाग पर हो $\\implies \\text{ZE} = +n \\times \\text{LC}$।',
            'ऋणात्मक शून्यांक त्रुटि: वृत्तीय शून्य संदर्भ रेखा के ऊपर हो; यदि $n$-वाँ भाग संदर्भ रेखा से मिले, तो $\\text{ZE} = -(N - n) \\times \\text{LC}$ (पिछट त्रुटि / Backlash error से बचने के लिए पेंच एक ही दिशा में घुमाएँ)।'
          ]
        },
        {
          heading: '3. यांत्रिकी प्रयोग (सरल लोलक, सर्ल उपकरण एवं श्यानता)',
          points: [
            'सरल लोलक: $T = 2\\pi\\sqrt{\\frac{L}{g}} \\implies g = \\frac{4\\pi^2 L}{T^2}$। सापेक्ष त्रुटि: $\\frac{\\Delta g}{g} = \\frac{\\Delta L}{L} + 2\\frac{\\Delta T}{T} = \\frac{\\Delta L}{L} + 2\\frac{\\Delta t}{t}$।',
            'सर्ल उपकरण (यंग प्रत्यास्थता गुणांक): $Y = \\frac{4MgL}{\\pi d^2 l} \\implies \\frac{\\Delta Y}{Y} = \\frac{\\Delta L}{L} + 2\\frac{\\Delta d}{d} + \\frac{\\Delta l}{l}$ (संदर्भ तार तापीय प्रसार के प्रभाव को निरस्त करता है)।',
            'केशिका उन्नयन (पृष्ठ तनाव): $T = \\frac{r\\rho g}{2}\\left(h + \\frac{r}{3}\\right) \\approx \\frac{rh\\rho g}{2}$। स्टोक्स श्यानता (सीमांत वेग $v_T$): $\\eta = \\frac{2r^2(\\rho - \\sigma)g}{9v_T}$।'
          ]
        },
        {
          heading: '4. विद्युत एवं प्रकाशिकी प्रयोग',
          points: [
            'मीटर सेतु (व्हीटस्टोन सिद्धांत): $\\frac{R}{S} = \\frac{l}{100 - l}$। भिन्नात्मक त्रुटि $\\frac{\\Delta R}{R} = \\frac{100\\,\\Delta l}{l(100 - l)}$ मध्यबिंदु $l = 50\\text{ cm}$ पर न्यूनतम होती है!',
            'गैल्वेनोमीटर अर्ध-विक्षेप विधि (Half-Deflection): शंट $S$ से विक्षेप आधा होने पर $G = \\frac{RS}{R - S}$ ($R \\gg S$ पर $G \\approx S$)। दक्षतांक (Figure of merit) $k = \\frac{E}{(R + G)\\theta}$।',
            'अनुनाद नली (ध्वनि की चाल): प्रथम अनुनाद $l_1 + e = \\frac{\\lambda}{4}$, द्वितीय अनुनाद $l_2 + e = \\frac{3\\lambda}{4} \\implies v = 2f(l_2 - l_1)$ तथा अंत्य संशोधन $e = \\frac{l_2 - 3l_1}{2} \\approx 0.6 r$।',
            'प्रकाशिक बेंच ($u$-$v$ विधि): फोकस दूरी में अधिकतम भिन्नात्मक त्रुटि $\\frac{\\Delta f}{f} = f\\left(\\frac{\\Delta u}{u^2} + \\frac{\\Delta v}{v^2}\\right)$।'
          ]
        },
        {
          heading: '5. त्रुटि संचरण एवं सार्थक अंक (Significant Figures)',
          points: [
            'जोड़/घटाव ($Z = A \\pm B$): अधिकतम निरपेक्ष त्रुटियाँ सदैव जुड़ती हैं, $\\Delta Z = \\Delta A + \\Delta B$।',
            'गुणा/भाग/घात ($Z = \\frac{A^a B^b}{C^c}$): अधिकतम भिन्नात्मक त्रुटि $\\frac{\\Delta Z}{Z} = a\\frac{\\Delta A}{A} + b\\frac{\\Delta B}{B} + c\\frac{\\Delta C}{C}$।',
            'सार्थक अंक: जोड़/घटाव में न्यूनतम दशमलव स्थान रखें; गुणा/भाग में न्यूनतम सार्थक अंक रखें। दशमलव के बाद के अंतिम शून्य (जैसे $2.500$) सार्थक होते हैं।'
          ]
        }
      ],
      formulas: [
        { name: 'वर्नियर अल्पतमांक (सामान्य सूत्र)', expr: '$\\text{LC} = 1\\text{ MSD} - 1\\text{ VSD} = \\left(1 - \\frac{b}{a}\\right)\\text{MSD}$' },
        { name: 'वर्नियर शुद्ध पाठ्यांक', expr: '$R_{\\text{true}} = \\text{MSR} + (\\text{VSR}\\times\\text{LC}) - \\text{ZE}$' },
        { name: 'स्क्रू गेज LC व पाठ्यांक', expr: '$\\text{LC} = \\frac{\\text{Pitch}}{N}, \\quad R_{\\text{true}} = \\text{MSR} + (\\text{CSR}\\times\\text{LC}) - \\text{ZE}$' },
        { name: 'ऋणात्मक शून्यांक त्रुटि सूत्र', expr: '$\\text{ZE}_{\\text{neg}} = -(N - n)\\times\\text{LC}$' },
        { name: 'सरल लोलक में g की त्रुटि', expr: '$\\frac{\\Delta g}{g} = \\frac{\\Delta L}{L} + 2\\frac{\\Delta T}{T}$' },
        { name: 'सर्ल उपकरण में Y की त्रुटि', expr: '$\\frac{\\Delta Y}{Y} = \\frac{\\Delta L}{L} + 2\\frac{\\Delta d}{d} + \\frac{\\Delta l}{l}$' },
        { name: 'मीटर सेतु व त्रुटि सूत्र', expr: '$\\frac{R}{S} = \\frac{l}{100 - l}, \\quad \\frac{\\Delta R}{R} = \\frac{100\\,\\Delta l}{l(100 - l)}$' },
        { name: 'अर्ध-विक्षेप गैल्वेनोमीटर', expr: '$G = \\frac{RS}{R - S}, \\quad k = \\frac{E}{(R + G)\\theta}$' },
        { name: 'अनुनाद नली: चाल व अंत्य संशोधन', expr: '$v = 2f(l_2 - l_1), \\quad e = \\frac{l_2 - 3l_1}{2}$' },
        { name: 'फोकस दूरी में भिन्नात्मक त्रुटि', expr: '$\\frac{\\Delta f}{f} = f\\left(\\frac{\\Delta u}{u^2} + \\frac{\\Delta v}{v^2}\\right)$' }
      ],
      tricks: [
        'स्टार ट्रिक: शून्यांक त्रुटि का महामंत्र — हमेशा **शुद्ध पाठ्यांक = प्रेक्षित पाठ्यांक $-$ (चिह्न सहित शून्यांक त्रुटि)** लगाएँ! धनात्मक ZE घटती है और ऋणात्मक ZE जुड़ती है!',
        'स्टार ट्रिक: ऋणात्मक ZE ट्रैप — यदि 50-भाग वाले स्क्रू गेज में शून्य रेखा के ऊपर हो और 46वाँ भाग रेखा से मिले, तो $\\text{ZE} = -(50 - 46)\\times\\text{LC} = -4\\times\\text{LC}$ होगा, न कि $-46\\times\\text{LC}$!',
        'स्टार ट्रिक: अमानक वर्नियर LC — जब भी $20\\text{ VSD} = 19\\text{ MSD}$ या $10\\text{ VSD} = 8\\text{ MSD}$ दिया हो, सीधे $\\text{LC} = \\left(1 - \\frac{b}{a}\\right)\\text{MSD}$ लगाएँ!',
        'स्टार ट्रिक: मीटर सेतु न्यूनतम त्रुटि — $l = 50\\text{ cm}$ पर शून्य विक्षेप बिंदु $l(100-l)$ को अधिकतम करता है, इसलिए अज्ञात प्रतिरोध $R$ में प्रतिशत त्रुटि सदैव न्यूनतम होती है!'
      ],
      pyqFocus: [
        'NTA का पक्का पैटर्न: धनात्मक या ऋणात्मक शून्यांक त्रुटि के साथ वर्नियर या स्क्रू गेज का आंकिक प्रश्न — उत्तर भरने से पहले मात्रक ($\\text{mm}$ बनाम $\\text{cm}$) ज़रूर जाँचें!',
        'बार-बार आने वाला प्रश्न: अनुनाद नली से ध्वनि की चाल $v = 2f(l_2 - l_1)$ व अंत्य संशोधन $e = (l_2 - 3l_1)/2$ निकालना ($e$ के कारण $l_2$ ठीक $3l_1$ नहीं होता!)।',
        'रिपीटेड लैब PYQ: अर्ध-विक्षेप विधि से गैल्वेनोमीटर प्रतिरोध ($G = \\frac{RS}{R-S}$) तथा सरल लोलक ($g$) या सर्ल तार ($Y$, व्यास $d$ पर घात $2$) में प्रतिशत त्रुटि।'
      ]
    }
  }
];
