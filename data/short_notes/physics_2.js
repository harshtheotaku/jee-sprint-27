// PW JEE Wallah Manzil 2027 One-Shot Style Short Notes — Physics Part 2 (EN + HI)
// Chapters: Thermal Physics/KTG/Thermo, SHM, Waves & Sound, Electrostatics, Capacitors, Current Electricity, Magnetism

export const SHORT_NOTES_PHY_2 = [
  // =========================================================================
  // 1. THERMAL PHYSICS, KTG & THERMODYNAMICS
  // =========================================================================
  {
    chapterId: 'phy-thermo',
    subject: 'physics',
    weight: 1,
    readTime: '7 min',
    teacherStyle: 'Manzil 2027 · Physics (Saleem Sir / Rahul Sir style)',
    youtubeQuery: 'Manzil 2027 Thermodynamics KTG JEE Wallah',
    diagrams: ['phy-pv-processes'],
    en: {
      title: 'Thermal Physics, KTG & Thermodynamics',
      tagline: 'Guaranteed 2–3 Qs every shift! Direct formulas + graph reading = instant +12 marks.',
      topics: [
        {
          heading: '1. Thermal Expansion & Calorimetry',
          points: [
            'Solids expand on heating: $\\Delta L = L_0 \\alpha \\Delta T$, $\\Delta A = A_0 \\beta \\Delta T$, $\\Delta V = V_0 \\gamma \\Delta T$, where isotropic ratio is $\\alpha : \\beta : \\gamma = 1 : 2 : 3$.',
            'Thermal Stress when expansion is prevented: $\\sigma = Y\\alpha\\Delta T$ (independent of length $L$!). Pendulum clock fractional error: $\\frac{\\Delta t}{t} = \\frac{1}{2}\\alpha\\Delta T$ (loses time in summer, gains in winter).',
            'Apparent liquid expansion in a vessel: $\\gamma_{\\text{app}} = \\gamma_{\\text{liquid}} - \\gamma_{\\text{vessel}}$; density varies as $\\rho\' \\approx \\rho(1 - \\gamma\\Delta T)$.',
            'Calorimetry Principle: Heat lost by hot body $=$ Heat gained by cold body ($Q_{\\text{lost}} = Q_{\\text{gained}}$). Sensible heat $Q = ms\\Delta T$ changes temperature; latent heat $Q = mL$ changes phase at constant $T$.',
            'For ice-water-steam mixing: always convert everything to a common reference (usually $0^\\circ\\text{C}$ water) to find final temperature and leftover ice/steam cleanly.'
          ]
        },
        {
          heading: '2. Heat Transfer: Conduction & Radiation',
          points: [
            'Steady-state Conduction (Fourier\'s Law): Heat current $H = \\frac{dQ}{dt} = \\frac{kA\\Delta T}{L} = \\frac{\\Delta T}{R_{\\text{th}}}$, where Thermal Resistance $R_{\\text{th}} = \\frac{L}{kA}$.',
            'Series rods have same heat current ($R_{\\text{eq}} = R_1 + R_2$); parallel rods have same $\\Delta T$ ($\\frac{1}{R_{\\text{eq}}} = \\frac{1}{R_1} + \\frac{1}{R_2}$).',
            'Stefan-Boltzmann Law: Emissive power $P = e\\sigma A T^4$ ($T$ strictly in Kelvin!). Net radiation loss in surroundings at $T_0$: $P_{\\text{net}} = e\\sigma A(T^4 - T_0^4)$.',
            'Wien\'s Displacement Law: $\\lambda_m T = b \\approx 2.898\\times 10^{-3}\\text{ m}\\cdot\\text{K}$. Hotter star glows bluer (smaller $\\lambda_m$).',
            'Newton\'s Law of Cooling (small $\\Delta T$): $-\\frac{dT}{dt} = K(T - T_0)$. JEE numerical form: $\\frac{T_1 - T_2}{t} = K\\left(\\frac{T_1 + T_2}{2} - T_0\\right)$.'
          ]
        },
        {
          heading: '3. Kinetic Theory of Gases (KTG)',
          points: [
            'Ideal Gas Law: $PV = nRT = Nk_BT$ and $PM = \\rho RT$. Pressure from molecular collisions: $P = \\frac{1}{3}\\rho v_{\\text{rms}}^2 = \\frac{2}{3}\\left(\\frac{K_{\\text{trans}}}{V}\\right)$.',
            'Three Speeds (always $v_{\\text{mp}} < v_{\\text{avg}} < v_{\\text{rms}}$): $v_{\\text{mp}} = \\sqrt{\\frac{2RT}{M}}$, $v_{\\text{avg}} = \\sqrt{\\frac{8RT}{\\pi M}}$, $v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$. Ratio $\\approx 1 : 1.128 : 1.224$.',
            'Mean Free Path: $\\lambda = \\frac{1}{\\sqrt{2}\\pi d^2 n_v} = \\frac{k_B T}{\\sqrt{2}\\pi d^2 P}$, where $d$ is molecular diameter and $n_v = N/V$ is number density.',
            'Degrees of Freedom ($f$) & Equipartition: Each quadratic energy mode carries $\\frac{1}{2}k_BT$ per molecule. Monoatomic $f=3$ ($\\gamma=5/3$); rigid Diatomic $f=5$ ($\\gamma=7/5$); non-linear Polyatomic $f=6$ ($\\gamma=4/3$).',
            'Internal Energy $U = \\frac{f}{2}nRT$ depends ONLY on $T$ for an ideal gas. Molar specific heats: $C_V = \\frac{f}{2}R$, $C_P = C_V + R$, $\\gamma = 1 + \\frac{2}{f}$.'
          ]
        },
        {
          heading: '4. First Law & Thermodynamic Processes',
          points: [
            'First Law (Physics Convention): $\\Delta Q = \\Delta U + W$, where $\\Delta U = nC_V\\Delta T$ ALWAYS (state function) and $W = \\int P\\,dV$ is signed area under $P\\text{-}V$ curve ($+\\text{ve}$ in expansion).',
            'Isochoric ($V=\\text{const}$): $W = 0$, $\\Delta Q = \\Delta U = nC_V\\Delta T$. Isobaric ($P=\\text{const}$): $W = P\\Delta V = nR\\Delta T$, $\\Delta Q = nC_P\\Delta T$.',
            'Isothermal ($T=\\text{const}, PV=\\text{const}$): $\\Delta U = 0$, $\\Delta Q = W = nRT\\ln\\left(\\frac{V_2}{V_1}\\right) = nRT\\ln\\left(\\frac{P_1}{P_2}\\right)$.',
            'Adiabatic ($\\Delta Q = 0, PV^\\gamma = \\text{const}, TV^{\\gamma-1} = \\text{const}$): $W = -\\Delta U = \\frac{P_1V_1 - P_2V_2}{\\gamma - 1} = \\frac{nR(T_1 - T_2)}{\\gamma - 1}$.',
            'Cyclic Process: $\\Delta U_{\\text{cycle}} = 0 \\implies Q_{\\text{net}} = W_{\\text{net}} = \\text{Area of } P\\text{-}V \\text{ loop}$ ($+\\text{ve}$ if clockwise, $-\\text{ve}$ if anticlockwise).'
          ]
        },
        {
          heading: '5. Second Law, Carnot Engine & Refrigerator',
          points: [
            'Heat Engine Efficiency: $\\eta = \\frac{W}{Q_1} = 1 - \\frac{Q_2}{Q_1}$. No engine operating between $T_1$ (source) and $T_2$ (sink) can beat Carnot efficiency $\\eta_{\\text{Carnot}} = 1 - \\frac{T_2}{T_1}$.',
            'Refrigerator / Heat Pump COP: $\\beta = \\frac{Q_2}{W} = \\frac{Q_2}{Q_1 - Q_2} = \\frac{T_2}{T_1 - T_2}$ (for ideal Carnot refrigerator).',
            'Quick Link between $\\eta$ and $\\beta$ for same reservoirs: $\\beta = \\frac{1 - \\eta}{\\eta}$ (and Heat Pump $\\text{COP}_{\\text{HP}} = \\beta + 1 = \\frac{1}{\\eta}$).',
            'Entropy change: $\\Delta S = \\int \\frac{dQ_{\\text{rev}}}{T} = nC_V\\ln\\frac{T_2}{T_1} + nR\\ln\\frac{V_2}{V_1}$. For any reversible cycle, $\\Delta S_{\\text{cycle}} = 0$.'
          ]
        }
      ],
      formulas: [
        { name: 'Thermal Resistance & Conduction', expr: '$\\frac{dQ}{dt} = \\frac{kA\\Delta T}{L} = \\frac{\\Delta T}{R_{\\text{th}}}, \\quad R_{\\text{th}} = \\frac{L}{kA}$' },
        { name: 'Stefan-Boltzmann & Wien\'s Law', expr: '$P_{\\text{net}} = e\\sigma A(T^4 - T_0^4), \\quad \\lambda_m T = b$' },
        { name: 'Newton\'s Law of Cooling', expr: '$\\frac{T_1 - T_2}{t} = K\\left(\\frac{T_1 + T_2}{2} - T_0\\right)$' },
        { name: 'KTG Pressure & RMS Speed', expr: '$P = \\frac{1}{3}\\rho v_{\\text{rms}}^2, \\quad v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$' },
        { name: 'Degrees of Freedom & Mayer\'s Relation', expr: '$U = \\frac{f}{2}nRT, \\quad C_V = \\frac{f}{2}R, \\quad C_P - C_V = R, \\quad \\gamma = 1 + \\frac{2}{f}$' },
        { name: 'Gas Mixture Equivalent $\\gamma$', expr: '$C_{V,\\text{mix}} = \\frac{n_1 C_{V1} + n_2 C_{V2}}{n_1 + n_2}, \\quad \\frac{n_1 + n_2}{\\gamma_{\\text{mix}} - 1} = \\frac{n_1}{\\gamma_1 - 1} + \\frac{n_2}{\\gamma_2 - 1}$' },
        { name: 'First Law of Thermodynamics', expr: '$\\Delta Q = \\Delta U + W, \\quad \\Delta U = nC_V\\Delta T, \\quad W = \\int P\\,dV$' },
        { name: 'Polytropic Process ($PV^x = \\text{const}$)', expr: '$C = C_V + \\frac{R}{1 - x}, \\quad W = \\frac{nR(T_1 - T_2)}{x - 1}$' },
        { name: 'Isothermal & Adiabatic Work', expr: '$W_{\\text{iso}} = nRT\\ln\\frac{V_2}{V_1}, \\quad W_{\\text{ad}} = \\frac{P_1V_1 - P_2V_2}{\\gamma - 1}$' },
        { name: 'Carnot Engine & Refrigerator', expr: '$\\eta = 1 - \\frac{T_2}{T_1}, \\quad \\beta = \\frac{T_2}{T_1 - T_2} = \\frac{1 - \\eta}{\\eta}$' }
      ],
      tricks: [
        'Star Trick: Polytropic Master Formula $C = C_V + \\frac{R}{1 - x}$ for $PV^x = c$ kills every weird process! Put $x=0$ (isobaric $\\to C_P$), $x=1$ (isothermal $\\to \\infty$), $x=\\gamma$ (adiabatic $\\to 0$), $x=\\infty$ (isochoric $\\to C_V$).',
        'Star Trick: Expansion vs Compression Work Ranking — from same initial state to same final volume: in EXPANSION $W_{\\text{isobaric}} > W_{\\text{isothermal}} > W_{\\text{adiabatic}}$, while in COMPRESSION the adiabatic curve rises steepest so $|W_{\\text{adiabatic}}| > |W_{\\text{isothermal}}| > |W_{\\text{isobaric}}|$!',
        'Star Trick: Thermal Circuit = Electrical Circuit! Replace $V \\to T$, $I \\to \\frac{dQ}{dt}$, and $R \\to \\frac{L}{kA}$. All Wheatstone bridges, junction temperatures, and series/parallel rod problems solve in 10 seconds.',
        'Star Trick: Adiabatic Slope Check — on a $P\\text{-}V$ graph, $\\left|\\frac{dP}{dV}\\right|_{\\text{ad}} = \\gamma\\left|\\frac{dP}{dV}\\right|_{\\text{iso}}$. Since $\\gamma > 1$, the adiabatic curve is ALWAYS steeper than the isothermal curve.'
      ],
      pyqFocus: [
        'Sign Convention Trap: Physics uses $\\Delta Q = \\Delta U + W$ ($W > 0$ for expansion), whereas Chemistry uses $\\Delta U = q + w$ ($w < 0$ for expansion). Double-check which subject section you are solving!',
        'Kelvin Mandate: In Carnot $\\eta = 1 - T_2/T_1$, Stefan\'s $T^4$, Wien\'s $\\lambda_m T = b$, and KTG $v_{\\text{rms}} \\propto \\sqrt{T}$, NEVER plug Celsius — always add $273$ first.',
        'NTA Favorite: Calculating $\\gamma_{\\text{mix}}$ of monoatomic + diatomic gases and finding $\\Delta U$, $W$, $\\Delta Q$ directly from triangular/rectangular $P\\text{-}V$ or $P\\text{-}T$ cyclic graphs (watch out if axes are swapped to $V\\text{-}P$!).'
      ]
    },
    hi: {
      title: 'ऊष्मीय भौतिकी, अणुगति सिद्धांत एवं ऊष्मागतिकी',
      tagline: 'हर शिफ्ट में 2–3 पक्के सवाल! सीधे फॉर्मूले + ग्राफ पढ़ना = पक्के +12 नंबर।',
      topics: [
        {
          heading: '1. ऊष्मीय प्रसार एवं कैलोरीमिति (Thermal Expansion & Calorimetry)',
          points: [
            'गर्म करने पर ठोस का प्रसार: $\\Delta L = L_0 \\alpha \\Delta T$, $\\Delta A = A_0 \\beta \\Delta T$, $\\Delta V = V_0 \\gamma \\Delta T$, समदैशिक (isotropic) ठोस के लिए $\\alpha : \\beta : \\gamma = 1 : 2 : 3$।',
            'यदि प्रसार रोका जाए तो ऊष्मीय प्रतिबल (Thermal Stress): $\\sigma = Y\\alpha\\Delta T$ (लंबाई $L$ से स्वतंत्र!)। लोलक घड़ी की समय त्रुटि: $\\frac{\\Delta t}{t} = \\frac{1}{2}\\alpha\\Delta T$ (गर्मी में सुस्त, सर्दी में तेज)।',
            'बर्तन में द्रव का आभासी प्रसार: $\\gamma_{\\text{app}} = \\gamma_{\\text{liquid}} - \\gamma_{\\text{vessel}}$; घनत्व में परिवर्तन $\\rho\' \\approx \\rho(1 - \\gamma\\Delta T)$।',
            'कैलोरीमिति सिद्धांत: गर्म वस्तु द्वारा दी गई ऊष्मा $=$ ठंडी वस्तु द्वारा ली गई ऊष्मा ($Q_{\\text{lost}} = Q_{\\text{gained}}$)। ताप बदलने के लिए $Q = ms\\Delta T$ और अवस्था बदलने के लिए गुप्त ऊष्मा $Q = mL$।',
            'बर्फ-पानी-भाप मिश्रण के सवालों में सबको पहले एक मानक अवस्था (जैसे $0^\\circ\\text{C}$ का पानी) पर ले जाएँ, इससे अंतिम ताप और बची बर्फ तुरंत निकल आती है।'
          ]
        },
        {
          heading: '2. ऊष्मा संचरण: चालन एवं विकिरण (Conduction & Radiation)',
          points: [
            'स्थायी अवस्था में चालन (फूरियर नियम): ऊष्मा धारा $H = \\frac{dQ}{dt} = \\frac{kA\\Delta T}{L} = \\frac{\\Delta T}{R_{\\text{th}}}$, जहाँ ऊष्मीय प्रतिरोध $R_{\\text{th}} = \\frac{L}{kA}$।',
            'श्रेणीक्रम (Series) छड़ों में ऊष्मा धारा समान ($R_{\\text{eq}} = R_1 + R_2$); समानांतर (Parallel) में $\\Delta T$ समान ($\\frac{1}{R_{\\text{eq}}} = \\frac{1}{R_1} + \\frac{1}{R_2}$)।',
            'स्टीफन-बोल्ट्ज़मान नियम: उत्सर्जित शक्ति $P = e\\sigma A T^4$ ($T$ हमेशा केल्विन में!)। $T_0$ परिवेश में कुल विकिरण हानि: $P_{\\text{net}} = e\\sigma A(T^4 - T_0^4)$।',
            'वीन का विस्थापन नियम (Wien\'s Law): $\\lambda_m T = b \\approx 2.898\\times 10^{-3}\\text{ m}\\cdot\\text{K}$। अधिक गर्म तारा नीला दिखता है (कम $\\lambda_m$)।',
            'न्यूटन का शीतलन नियम (छोटे $\\Delta T$ के लिए): $-\\frac{dT}{dt} = K(T - T_0)$। JEE न्यूमेरिकल रूप: $\\frac{T_1 - T_2}{t} = K\\left(\\frac{T_1 + T_2}{2} - T_0\\right)$।'
          ]
        },
        {
          heading: '3. गैसों का अणुगति सिद्धांत (KTG)',
          points: [
            'आदर्श गैस समीकरण: $PV = nRT = Nk_BT$ एवं $PM = \\rho RT$। आणविक टक्कर से दाब: $P = \\frac{1}{3}\\rho v_{\\text{rms}}^2 = \\frac{2}{3}\\left(\\frac{K_{\\text{trans}}}{V}\\right)$।',
            'तीन चालें (हमेशा $v_{\\text{mp}} < v_{\\text{avg}} < v_{\\text{rms}}$): $v_{\\text{mp}} = \\sqrt{\\frac{2RT}{M}}$, $v_{\\text{avg}} = \\sqrt{\\frac{8RT}{\\pi M}}$, $v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$। अनुपात $\\approx 1 : 1.128 : 1.224$।',
            'माध्य मुक्त पथ (Mean Free Path): $\\lambda = \\frac{1}{\\sqrt{2}\\pi d^2 n_v} = \\frac{k_B T}{\\sqrt{2}\\pi d^2 P}$, जहाँ $d$ अणु का व्यास और $n_v = N/V$ संख्या घनत्व है।',
            'स्वातंत्र्य कोटि ($f$) व ऊर्जा समविभाजन: प्रत्येक कोटि में $\\frac{1}{2}k_BT$ ऊर्जा। एकपरमाणुक $f=3$ ($\\gamma=5/3$); दृढ़ द्विपरमाणुक $f=5$ ($\\gamma=7/5$); अरेखीय बहुपरमाणुक $f=6$ ($\\gamma=4/3$)।',
            'आंतरिक ऊर्जा $U = \\frac{f}{2}nRT$ आदर्श गैस के लिए केवल ताप $T$ पर निर्भर है। $C_V = \\frac{f}{2}R$, $C_P = C_V + R$, $\\gamma = 1 + \\frac{2}{f}$।'
          ]
        },
        {
          heading: '4. प्रथम नियम एवं ऊष्मागतिक प्रक्रम (1st Law & Processes)',
          points: [
            'प्रथम नियम (Physics चिह्न परिपाटी): $\\Delta Q = \\Delta U + W$, जहाँ $\\Delta U = nC_V\\Delta T$ हमेशा सत्य है और $W = \\int P\\,dV$ ($P\\text{-}V$ ग्राफ का क्षेत्रफल, प्रसार में $+\\text{ve}$)।',
            'समआयतनिक ($V=\\text{const}$): $W = 0$, $\\Delta Q = \\Delta U = nC_V\\Delta T$। समदाबी ($P=\\text{const}$): $W = P\\Delta V = nR\\Delta T$, $\\Delta Q = nC_P\\Delta T$।',
            'समतापी ($T=\\text{const}, PV=\\text{const}$): $\\Delta U = 0$, $\\Delta Q = W = nRT\\ln\\left(\\frac{V_2}{V_1}\\right) = nRT\\ln\\left(\\frac{P_1}{P_2}\\right)$।',
            'रुद्धोष्म (Adiabatic, $\\Delta Q = 0, PV^\\gamma = \\text{const}$): $W = -\\Delta U = \\frac{P_1V_1 - P_2V_2}{\\gamma - 1} = \\frac{nR(T_1 - T_2)}{\\gamma - 1}$।',
            'चक्रीय प्रक्रम (Cyclic): $\\Delta U_{\\text{cycle}} = 0 \\implies Q_{\\text{net}} = W_{\\text{net}} = P\\text{-}V$ लूप का क्षेत्रफल (दक्षिणावर्त $= +\\text{ve}$, वामावर्त $= -\\text{ve}$)।'
          ]
        },
        {
          heading: '5. द्वितीय नियम, कार्नो इंजन एवं प्रशीतक (Carnot Engine & Fridge)',
          points: [
            'ऊष्मा इंजन की दक्षता: $\\eta = \\frac{W}{Q_1} = 1 - \\frac{Q_2}{Q_1}$। $T_1$ (स्रोत) और $T_2$ (सिंक) के बीच अधिकतम दक्षता कार्नो की होती है: $\\eta_{\\text{Carnot}} = 1 - \\frac{T_2}{T_1}$।',
            'प्रशीतक (Refrigerator) का निष्पादन गुणांक (COP): $\\beta = \\frac{Q_2}{W} = \\frac{Q_2}{Q_1 - Q_2} = \\frac{T_2}{T_1 - T_2}$।',
            'समान तापों के बीच $\\eta$ और $\\beta$ का सीधा संबंध: $\\beta = \\frac{1 - \\eta}{\\eta}$ (और हीट पंप $\\text{COP}_{\\text{HP}} = \\beta + 1 = \\frac{1}{\\eta}$)।',
            'एन्ट्रॉपी परिवर्तन: $\\Delta S = \\int \\frac{dQ_{\\text{rev}}}{T} = nC_V\\ln\\frac{T_2}{T_1} + nR\\ln\\frac{V_2}{V_1}$। किसी उत्क्रमणीय चक्र के लिए $\\Delta S_{\\text{cycle}} = 0$।'
          ]
        }
      ],
      formulas: [
        { name: 'ऊष्मीय प्रतिरोध व चालन', expr: '$\\frac{dQ}{dt} = \\frac{kA\\Delta T}{L} = \\frac{\\Delta T}{R_{\\text{th}}}, \\quad R_{\\text{th}} = \\frac{L}{kA}$' },
        { name: 'स्टीफन-बोल्ट्ज़मान व वीन नियम', expr: '$P_{\\text{net}} = e\\sigma A(T^4 - T_0^4), \\quad \\lambda_m T = b$' },
        { name: 'न्यूटन का शीतलन नियम', expr: '$\\frac{T_1 - T_2}{t} = K\\left(\\frac{T_1 + T_2}{2} - T_0\\right)$' },
        { name: 'KTG दाब व RMS चाल', expr: '$P = \\frac{1}{3}\\rho v_{\\text{rms}}^2, \\quad v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$' },
        { name: 'स्वातंत्र्य कोटि व मेयर संबंध', expr: '$U = \\frac{f}{2}nRT, \\quad C_V = \\frac{f}{2}R, \\quad C_P - C_V = R, \\quad \\gamma = 1 + \\frac{2}{f}$' },
        { name: 'गैस मिश्रण का तुल्य $\\gamma$', expr: '$C_{V,\\text{mix}} = \\frac{n_1 C_{V1} + n_2 C_{V2}}{n_1 + n_2}, \\quad \\frac{n_1 + n_2}{\\gamma_{\\text{mix}} - 1} = \\frac{n_1}{\\gamma_1 - 1} + \\frac{n_2}{\\gamma_2 - 1}$' },
        { name: 'ऊष्मागतिकी का प्रथम नियम', expr: '$\\Delta Q = \\Delta U + W, \\quad \\Delta U = nC_V\\Delta T, \\quad W = \\int P\\,dV$' },
        { name: 'पॉलिट्रोपिक प्रक्रम ($PV^x = \\text{const}$)', expr: '$C = C_V + \\frac{R}{1 - x}, \\quad W = \\frac{nR(T_1 - T_2)}{x - 1}$' },
        { name: 'समतापी व रुद्धोष्म कार्य', expr: '$W_{\\text{iso}} = nRT\\ln\\frac{V_2}{V_1}, \\quad W_{\\text{ad}} = \\frac{P_1V_1 - P_2V_2}{\\gamma - 1}$' },
        { name: 'कार्नो इंजन व प्रशीतक', expr: '$\\eta = 1 - \\frac{T_2}{T_1}, \\quad \\beta = \\frac{T_2}{T_1 - T_2} = \\frac{1 - \\eta}{\\eta}$' }
      ],
      tricks: [
        'स्टार ट्रिक: पॉलिट्रोपिक मास्टर फॉर्मूला $C = C_V + \\frac{R}{1 - x}$ ($PV^x = c$) से हर प्रक्रम हल हो जाता है! $x=0$ (समदाबी $\\to C_P$), $x=1$ (समतापी $\\to \\infty$), $x=\\gamma$ (रुद्धोष्म $\\to 0$), $x=\\infty$ (समआयतनिक $\\to C_V$) रखें।',
        'स्टार ट्रिक: प्रसार बनाम संपीडन कार्य — समान प्रारंभिक अवस्था से समान अंतिम आयतन तक: प्रसार (Expansion) में $W_{\\text{isobaric}} > W_{\\text{isothermal}} > W_{\\text{adiabatic}}$, जबकि संपीडन (Compression) में रुद्धोष्म वक्र सबसे तीव्र चढ़ता है इसलिए $|W_{\\text{adiabatic}}| > |W_{\\text{isothermal}}| > |W_{\\text{isobaric}}|$।',
        'स्टार ट्रिक: ऊष्मीय परिपथ = विद्युत परिपथ! बस $V \\to T$, $I \\to \\frac{dQ}{dt}$ और $R \\to \\frac{L}{kA}$ मान लें। संधि-ताप (junction temperature) व व्हीटस्टोन छड़ों के सवाल 10 सेकंड में बनेंगे।',
        'स्टार ट्रिक: ढाल (Slope) तुलना — $P\\text{-}V$ ग्राफ पर $\\left|\\frac{dP}{dV}\\right|_{\\text{ad}} = \\gamma\\left|\\frac{dP}{dV}\\right|_{\\text{iso}}$। चूँकि $\\gamma > 1$, रुद्धोष्म वक्र हमेशा समतापी से अधिक ढालू (steeper) होता है।'
      ],
      pyqFocus: [
        'चिह्न परिपाटी का जाल: Physics में $\\Delta Q = \\Delta U + W$ (प्रसार में $W > 0$), जबकि Chemistry में $\\Delta U = q + w$ (प्रसार में $w < 0$) होता है — परीक्षा में दोनों को कभी न मिलाएँ!',
        'केल्विन अनिवार्य: कार्नो $\\eta = 1 - T_2/T_1$, स्टीफन $T^4$, वीन $\\lambda_m T = b$ और KTG में $T$ कभी सेल्सियस में न रखें, हमेशा $+273$ जोड़ें।',
        'NTA पसंदीदा पैटर्न: एकपरमाणुक + द्विपरमाणुक गैस मिश्रण का $\\gamma_{\\text{mix}}$ निकालना तथा त्रिभुज/आयत वाले $P\\text{-}V$ या $P\\text{-}T$ चक्रीय ग्राफ से $\\Delta U, W, \\Delta Q$ निकालना (ध्यान दें यदि अक्ष $V\\text{-}P$ में पलटे हों!)।'
      ]
    }
  },

  // =========================================================================
  // 2. OSCILLATIONS (SHM)
  // =========================================================================
  {
    chapterId: 'phy-shm',
    subject: 'physics',
    weight: 2,
    readTime: '6 min',
    teacherStyle: 'Manzil 2027 · Physics (Saleem Sir / Rajwant Sir style)',
    youtubeQuery: 'Manzil 2027 SHM Oscillations JEE Wallah',
    diagrams: ['phy-shm-energy'],
    en: {
      title: 'Oscillations (Simple Harmonic Motion)',
      tagline: 'Phasor circle + spring-pendulum time periods = 1–2 super-clean questions every shift.',
      topics: [
        {
          heading: '1. Kinematics & Equation of SHM',
          points: [
            'Defining condition of linear SHM: restoring force $F = -kx$ and acceleration $a = \\frac{d^2x}{dt^2} = -\\omega^2 x$, where $\\omega = \\sqrt{\\frac{k}{m}} = \\frac{2\\pi}{T} = 2\\pi f$.',
            'General displacement: $x(t) = A\\sin(\\omega t + \\phi)$, velocity $v(t) = A\\omega\\cos(\\omega t + \\phi)$, acceleration $a(t) = -A\\omega^2\\sin(\\omega t + \\phi)$.',
            'Velocity vs position: $v = \\pm\\omega\\sqrt{A^2 - x^2}$ (an ellipse in $v\\text{-}x$ plane). Maximum speed $v_{\\max} = A\\omega$ at mean ($x=0$); max acceleration $a_{\\max} = A\\omega^2$ at extremes ($x=\\pm A$).',
            'Phase relations: $v$ leads $x$ by $\\frac{\\pi}{2}$, $a$ leads $v$ by $\\frac{\\pi}{2}$, and $a$ is opposite to $x$ (phase difference $\\pi$).'
          ]
        },
        {
          heading: '2. Energy in SHM',
          points: [
            'Kinetic Energy: $K = \\frac{1}{2}m\\omega^2(A^2 - x^2) = \\frac{1}{2}kA^2\\cos^2(\\omega t + \\phi)$. Potential Energy (with $U_0 = 0$ at mean): $U = \\frac{1}{2}kx^2 = \\frac{1}{2}kA^2\\sin^2(\\omega t + \\phi)$.',
            'Total Mechanical Energy $E = K + U = \\frac{1}{2}kA^2 = \\frac{1}{2}m\\omega^2 A^2$ stays constant and is proportional to $A^2 f^2$.',
            'Time averages over one full cycle: $\\langle K \\rangle_t = \\langle U \\rangle_t = \\frac{E}{2}$ (if $U_0 = 0$). Space average over $x \\in [-A, A]$: $\\langle U \\rangle_x = \\frac{E}{3}$, $\\langle K \\rangle_x = \\frac{2E}{3}$.',
            'Both $K$ and $U$ oscillate with frequency $2f$ (time period $T/2$), since $\\sin^2(\\omega t) = \\frac{1 - \\cos(2\\omega t)}{2}$.'
          ]
        },
        {
          heading: '3. Spring-Block Systems & Combinations',
          points: [
            'Single spring-mass: $T = 2\\pi\\sqrt{\\frac{m}{k}}$. Works identically on horizontal, vertical, or smooth inclined planes — gravity only shifts the equilibrium position!',
            'Series springs (same tension): $\\frac{1}{k_{\\text{eq}}} = \\frac{1}{k_1} + \\frac{1}{k_2}$. Parallel springs (same extension): $k_{\\text{eq}} = k_1 + k_2$.',
            'Cutting a spring of stiffness $k$ and length $l$: $k \\cdot l = \\text{constant}$. Cutting into $n$ equal pieces gives each piece stiffness $nk$.',
            'Two-block system connected by a spring: $T = 2\\pi\\sqrt{\\frac{\\mu}{k}}$, where reduced mass $\\mu = \\frac{m_1 m_2}{m_1 + m_2}$. Heavy spring of mass $m_s$: $T = 2\\pi\\sqrt{\\frac{m + m_s/3}{k}}$.'
          ]
        },
        {
          heading: '4. Pendulums & Angular SHM',
          points: [
            'Simple Pendulum (small $\\theta$): $T = 2\\pi\\sqrt{\\frac{l}{g_{\\text{eff}}}}$. In an accelerating frame/lift or uniform electric field: $\\vec{g}_{\\text{eff}} = \\vec{g} - \\vec{a}_0 + \\frac{q\\vec{E}}{m}$.',
            'Very long pendulum (comparable to Earth radius $R_e$): $T = 2\\pi\\sqrt{\\frac{1}{g\\left(\\frac{1}{l} + \\frac{1}{R_e}\\right)}}$. For $l \\to \\infty$, $T_{\\max} = 2\\pi\\sqrt{\\frac{R_e}{g}} \\approx 84.6\\text{ min}$.',
            'Seconds pendulum has $T = 2\\text{ s}$ ($l \\approx 1\\text{ m}$ on Earth). Floating cylinder of submerged depth $h$ in liquid: $T = 2\\pi\\sqrt{\\frac{h}{g}}$.',
            'Physical (Compound) Pendulum: $T = 2\\pi\\sqrt{\\frac{I}{mgd}}$, where $I = I_{\\text{cm}} + md^2$ about pivot and $d$ is pivot-to-COM distance. Torsional pendulum: $T = 2\\pi\\sqrt{\\frac{I}{C}}$.'
          ]
        },
        {
          heading: '5. Superposition, Damped & Forced Oscillations',
          points: [
            'Two collinear SHMs of same $\\omega$: $x = A_1\\sin\\omega t + A_2\\sin(\\omega t + \\phi)$ gives SHM with $A_{\\text{net}} = \\sqrt{A_1^2 + A_2^2 + 2A_1A_2\\cos\\phi}$ and $\\tan\\delta = \\frac{A_2\\sin\\phi}{A_1 + A_2\\cos\\phi}$.',
            'Two perpendicular SHMs of same $\\omega$: $\\phi = 0, \\pi \\implies$ straight line; $\\phi = \\frac{\\pi}{2}$ with $A_1 = A_2 \\implies$ circle; general $\\phi \\implies$ ellipse.',
            'Damped SHM ($F_d = -bv$): Amplitude decays exponentially $A(t) = A_0 e^{-bt/(2m)}$ and energy decays as $E(t) = E_0 e^{-bt/m}$.',
            'Forced SHM & Resonance: Sharp maximum amplitude occurs when driving frequency equals natural frequency ($\\omega_d = \\omega_0$).'
          ]
        }
      ],
      formulas: [
        { name: 'SHM Velocity & Acceleration', expr: '$v = \\pm\\omega\\sqrt{A^2 - x^2}, \\quad a = -\\omega^2 x, \\quad v_{\\max} = A\\omega, \\quad a_{\\max} = A\\omega^2$' },
        { name: 'Amplitude from Two States', expr: '$\\omega = \\sqrt{\\frac{v_1^2 - v_2^2}{x_2^2 - x_1^2}}, \\quad A = \\sqrt{\\frac{v_1^2 x_2^2 - v_2^2 x_1^2}{v_1^2 - v_2^2}}$' },
        { name: 'SHM Kinetic, Potential & Total Energy', expr: '$K = \\frac{1}{2}k(A^2 - x^2), \\quad U = \\frac{1}{2}kx^2, \\quad E = \\frac{1}{2}kA^2$' },
        { name: 'Spring-Block & Reduced Mass', expr: '$T = 2\\pi\\sqrt{\\frac{m}{k}}, \\quad T_{\\text{2-body}} = 2\\pi\\sqrt{\\frac{\\mu}{k}}, \\quad \\mu = \\frac{m_1 m_2}{m_1 + m_2}$' },
        { name: 'Spring Cutting & Combinations', expr: '$k_1 l_1 = k_2 l_2, \\quad k_{\\text{par}} = k_1 + k_2, \\quad \\frac{1}{k_{\\text{ser}}} = \\frac{1}{k_1} + \\frac{1}{k_2}$' },
        { name: 'Simple & Infinite-Length Pendulum', expr: '$T = 2\\pi\\sqrt{\\frac{l}{g_{\\text{eff}}}}, \\quad T_{\\text{long}} = 2\\pi\\sqrt{\\frac{1}{g(1/l + 1/R_e)}}$' },
        { name: 'Physical & Torsional Pendulum', expr: '$T_{\\text{phys}} = 2\\pi\\sqrt{\\frac{I_{\\text{cm}} + md^2}{mgd}}, \\quad T_{\\text{tor}} = 2\\pi\\sqrt{\\frac{I}{C}}$' },
        { name: 'Collinear SHM Superposition', expr: '$A_{\\text{net}} = \\sqrt{A_1^2 + A_2^2 + 2A_1 A_2 \\cos\\phi}$' },
        { name: 'Damped Amplitude & Energy Decay', expr: '$A(t) = A_0 e^{-bt/(2m)}, \\quad E(t) = E_0 e^{-bt/m}$' }
      ],
      tricks: [
        'Star Trick: Phasor Circle Time Shortcuts! From mean $x=0$ to $x=A/2$ takes $T/12$ (angle $30^\\circ$); from $A/2$ to $A$ takes $T/6$ (angle $60^\\circ$); from $0$ to $A/\\sqrt{2}$ takes $T/8$ ($45^\\circ$). Never integrate!',
        'Star Trick: Energy Match Points — $K = U = E/2$ occurs at $x = \\pm\\frac{A}{\\sqrt{2}}$; $U = \\frac{E}{4}$ ($K = 3U$) at $x = \\pm\\frac{A}{2}$; $K = \\frac{E}{4}$ ($U = 3K$) at $x = \\pm\\frac{\\sqrt{3}A}{2}$.',
        'Star Trick: Constant Force Rule — adding ANY constant force (gravity, uniform electric field, constant wind) ONLY shifts the mean position by $\\Delta x = F_0/k$; the time period $T$ remains 100% UNCHANGED!',
        'Star Trick: Pulley-Spring Shortcut — if tension in the spring is $T_s$ and tension on the block is $n T_s$, then $k_{\\text{eff}} = n^2 k$ (or if block tension is $T_s/n$, $k_{\\text{eff}} = k/n^2$). Instant $T$ for any pulley-spring rig!'
      ],
      pyqFocus: [
        'Classic Trap: Frequency of Kinetic Energy $K(t)$ and Potential Energy $U(t)$ is $2f$ (double the SHM frequency), NOT $f$! Total energy $E$ has frequency $0$ (constant).',
        'Time Trap: Students guess $x=0 \\to A/2$ takes $T/8$, which is WRONG! Speed is higher near mean, so $0 \\to A/2$ takes only $T/12$, while $A/2 \\to A$ takes $T/6$ (twice as long).',
        'Physical Pendulum Minimum $T$: $T = 2\\pi\\sqrt{\\frac{k_g^2 + d^2}{gd}}$ is minimum when pivot distance $d = k_g$ (radius of gyration), giving $T_{\\min} = 2\\pi\\sqrt{\\frac{2k_g}{g}}$.'
      ]
    },
    hi: {
      title: 'दोलन (सरल आवर्त गति - SHM)',
      tagline: 'फेज़र वृत्त + स्प्रिंग-लोलक आवर्तकाल = हर शिफ्ट में 1–2 आसान व सटीक सवाल।',
      topics: [
        {
          heading: '1. सरल आवर्त गति की गतिकी एवं समीकरण (Kinematics of SHM)',
          points: [
            'रेखीय SHM की मूल शर्त: प्रत्यानयन बल $F = -kx$ तथा त्वरण $a = \\frac{d^2x}{dt^2} = -\\omega^2 x$, जहाँ $\\omega = \\sqrt{\\frac{k}{m}} = \\frac{2\\pi}{T} = 2\\pi f$।',
            'व्यापक विस्थापन: $x(t) = A\\sin(\\omega t + \\phi)$, वेग $v(t) = A\\omega\\cos(\\omega t + \\phi)$, त्वरण $a(t) = -A\\omega^2\\sin(\\omega t + \\phi)$।',
            'वेग व स्थिति संबंध: $v = \\pm\\omega\\sqrt{A^2 - x^2}$ ($v\\text{-}x$ ग्राफ दीर्घवृत्त होता है)। अधिकतम चाल $v_{\\max} = A\\omega$ माध्य स्थिति ($x=0$) पर और अधिकतम त्वरण $a_{\\max} = A\\omega^2$ चरम ($x=\\pm A$) पर।',
            'कला संबंध (Phase): वेग $v$, विस्थापन $x$ से $\\frac{\\pi}{2}$ आगे होता है; त्वरण $a$, वेग $v$ से $\\frac{\\pi}{2}$ आगे तथा $x$ के विपरीत (कलांतर $\\pi$) होता है।'
          ]
        },
        {
          heading: '2. SHM में ऊर्जा (Energy in SHM)',
          points: [
            'गतिज ऊर्जा: $K = \\frac{1}{2}m\\omega^2(A^2 - x^2) = \\frac{1}{2}kA^2\\cos^2(\\omega t + \\phi)$। स्थितिज ऊर्जा ($x=0$ पर $U_0=0$): $U = \\frac{1}{2}kx^2 = \\frac{1}{2}kA^2\\sin^2(\\omega t + \\phi)$।',
            'कुल यांत्रिक ऊर्जा $E = K + U = \\frac{1}{2}kA^2 = \\frac{1}{2}m\\omega^2 A^2$ नियत रहती है और $A^2 f^2$ के समानुपाती है।',
            'एक पूर्ण चक्र का समय-औसत: $\\langle K \\rangle_t = \\langle U \\rangle_t = \\frac{E}{2}$। स्थिति-औसत ($x \\in [-A, A]$): $\\langle U \\rangle_x = \\frac{E}{3}$, $\\langle K \\rangle_x = \\frac{2E}{3}$।',
            '$K$ और $U$ दोनों $2f$ आवृत्ति (आवर्तकाल $T/2$) से दोलन करते हैं, क्योंकि $\\sin^2(\\omega t) = \\frac{1 - \\cos(2\\omega t)}{2}$।'
          ]
        },
        {
          heading: '3. स्प्रिंग-ब्लॉक निकाय एवं संयोजन (Spring-Block Systems)',
          points: [
            'एकल स्प्रिंग-द्रव्यमान: $T = 2\\pi\\sqrt{\\frac{m}{k}}$। क्षैतिज, ऊर्ध्वाधर या चिकने आनत तल पर आवर्तकाल समान रहता है — गुरुत्व केवल माध्य स्थिति खिसकाता है!',
            'श्रेणीक्रम स्प्रिंग (समान तनाव): $\\frac{1}{k_{\\text{eq}}} = \\frac{1}{k_1} + \\frac{1}{k_2}$। समानांतर स्प्रिंग (समान खिंचाव): $k_{\\text{eq}} = k_1 + k_2$।',
            'स्प्रिंग को काटना: $k \\cdot l = \\text{नियत}$। यदि $k$ बल-नियतांक की स्प्रिंग को $n$ बराबर टुकड़ों में काटें तो हर टुकड़े का नियतांक $nk$ होगा।',
            'दो-ब्लॉक स्प्रिंग निकाय: $T = 2\\pi\\sqrt{\\frac{\\mu}{k}}$, जहाँ समानीत द्रव्यमान $\\mu = \\frac{m_1 m_2}{m_1 + m_2}$। $m_s$ द्रव्यमान वाली भारी स्प्रिंग के लिए $T = 2\\pi\\sqrt{\\frac{m + m_s/3}{k}}$।'
          ]
        },
        {
          heading: '4. लोलक एवं कोणीय SHM (Pendulums & Angular SHM)',
          points: [
            'सरल लोलक (छोटे $\\theta$ के लिए): $T = 2\\pi\\sqrt{\\frac{l}{g_{\\text{eff}}}}$। त्वरित लिफ्ट/गाड़ी या एकसमान विद्युत क्षेत्र में $\\vec{g}_{\\text{eff}} = \\vec{g} - \\vec{a}_0 + \\frac{q\\vec{E}}{m}$।',
            'अत्यधिक लंबा लोलक ($l$ पृथ्वी की त्रिज्या $R_e$ के तुलनीय): $T = 2\\pi\\sqrt{\\frac{1}{g\\left(\\frac{1}{l} + \\frac{1}{R_e}\\right)}}$। $l \\to \\infty$ पर $T_{\\max} = 2\\pi\\sqrt{\\frac{R_e}{g}} \\approx 84.6\\text{ मिनट}$।',
            'सेकंड लोलक का $T = 2\\text{ s}$ ($l \\approx 1\\text{ m}$ पृथ्वी पर)। द्रव में $h$ गहराई तक डूबे तैरते बेलन का $T = 2\\pi\\sqrt{\\frac{h}{g}}$।',
            'भौतिक (पिंड) लोलक: $T = 2\\pi\\sqrt{\\frac{I}{mgd}}$, जहाँ $I = I_{\\text{cm}} + md^2$। मरोड़ी (Torsional) लोलक: $T = 2\\pi\\sqrt{\\frac{I}{C}}$।'
          ]
        },
        {
          heading: '5. अध्यारोपण, अवमंदित एवं प्रणोदित दोलन (Superposition & Damping)',
          points: [
            'समान $\\omega$ वाले दो संरेखीय SHM का योग: $A_{\\text{net}} = \\sqrt{A_1^2 + A_2^2 + 2A_1A_2\\cos\\phi}$ तथा $\\tan\\delta = \\frac{A_2\\sin\\phi}{A_1 + A_2\\cos\\phi}$।',
            'समान $\\omega$ के दो लंबवत SHM: $\\phi = 0, \\pi \\implies$ सरल रेखा; $\\phi = \\frac{\\pi}{2}$ व $A_1=A_2 \\implies$ वृत्त; सामान्य $\\phi \\implies$ दीर्घवृत्त।',
            'अवमंदित (Damped) SHM ($F_d = -bv$): आयाम घातांकीय रूप से घटता है $A(t) = A_0 e^{-bt/(2m)}$ तथा ऊर्जा $E(t) = E_0 e^{-bt/m}$।',
            'प्रणोदित दोलन व अनुनाद (Resonance): जब बाह्य आवृत्ति प्राकृतिक आवृत्ति के बराबर हो ($\\omega_d = \\omega_0$), तब आयाम अधिकतम होता है।'
          ]
        }
      ],
      formulas: [
        { name: 'SHM वेग व त्वरण', expr: '$v = \\pm\\omega\\sqrt{A^2 - x^2}, \\quad a = -\\omega^2 x, \\quad v_{\\max} = A\\omega, \\quad a_{\\max} = A\\omega^2$' },
        { name: 'दो स्थितियों से $\\omega$ व आयाम $A$', expr: '$\\omega = \\sqrt{\\frac{v_1^2 - v_2^2}{x_2^2 - x_1^2}}, \\quad A = \\sqrt{\\frac{v_1^2 x_2^2 - v_2^2 x_1^2}{v_1^2 - v_2^2}}$' },
        { name: 'SHM गतिज, स्थितिज व कुल ऊर्जा', expr: '$K = \\frac{1}{2}k(A^2 - x^2), \\quad U = \\frac{1}{2}kx^2, \\quad E = \\frac{1}{2}kA^2$' },
        { name: 'स्प्रिंग-ब्लॉक व समानीत द्रव्यमान', expr: '$T = 2\\pi\\sqrt{\\frac{m}{k}}, \\quad T_{\\text{2-body}} = 2\\pi\\sqrt{\\frac{\\mu}{k}}, \\quad \\mu = \\frac{m_1 m_2}{m_1 + m_2}$' },
        { name: 'स्प्रिंग काटना व संयोजन', expr: '$k_1 l_1 = k_2 l_2, \\quad k_{\\text{par}} = k_1 + k_2, \\quad \\frac{1}{k_{\\text{ser}}} = \\frac{1}{k_1} + \\frac{1}{k_2}$' },
        { name: 'सरल व अनंत-लंबाई लोलक', expr: '$T = 2\\pi\\sqrt{\\frac{l}{g_{\\text{eff}}}}, \\quad T_{\\text{long}} = 2\\pi\\sqrt{\\frac{1}{g(1/l + 1/R_e)}}$' },
        { name: 'भौतिक व मरोड़ी लोलक', expr: '$T_{\\text{phys}} = 2\\pi\\sqrt{\\frac{I_{\\text{cm}} + md^2}{mgd}}, \\quad T_{\\text{tor}} = 2\\pi\\sqrt{\\frac{I}{C}}$' },
        { name: 'संरेखीय SHM अध्यारोपण', expr: '$A_{\\text{net}} = \\sqrt{A_1^2 + A_2^2 + 2A_1 A_2 \\cos\\phi}$' },
        { name: 'अवमंदित आयाम व ऊर्जा क्षय', expr: '$A(t) = A_0 e^{-bt/(2m)}, \\quad E(t) = E_0 e^{-bt/m}$' }
      ],
      tricks: [
        'स्टार ट्रिक: फेज़र वृत्त समय शॉर्टकट! माध्य $x=0$ से $x=A/2$ का समय $T/12$ ($30^\\circ$); $A/2$ से $A$ का समय $T/6$ ($60^\\circ$); $0$ से $A/\\sqrt{2}$ का समय $T/8$ ($45^\\circ$)। समाकलन की जरूरत ही नहीं!',
        'स्टार ट्रिक: ऊर्जा मिलान बिंदु — $K = U = E/2$ हमेशा $x = \\pm\\frac{A}{\\sqrt{2}}$ पर; $U = E/4$ ($K=3U$) $x = \\pm\\frac{A}{2}$ पर; और $K = E/4$ ($U=3K$) $x = \\pm\\frac{\\sqrt{3}A}{2}$ पर होता है।',
        'स्टार ट्रिक: नियत बल नियम — कोई भी नियत बल (गुरुत्व, एकसमान विद्युत क्षेत्र) लगाने से केवल माध्य स्थिति $\\Delta x = F_0/k$ खिसकती है, आवर्तकाल $T$ में 0% बदलाव आता है!',
        'स्टार ट्रिक: पुली-स्प्रिंग शॉर्टकट — यदि स्प्रिंग में तनाव $T_s$ और ब्लॉक पर तनाव $n T_s$ हो तो $k_{\\text{eff}} = n^2 k$ (और यदि ब्लॉक पर $T_s/n$ हो तो $k_{\\text{eff}} = k/n^2$) — जटिल पुली सवाल 5 सेकंड में हल!'
      ],
      pyqFocus: [
        'प्रमुख जाल: गतिज ऊर्जा $K(t)$ और स्थितिज ऊर्जा $U(t)$ के दोलन की आवृत्ति $2f$ होती है, $f$ नहीं! कुल ऊर्जा $E$ की आवृत्ति $0$ (नियत) है।',
        'समय का जाल: $x=0$ से $A/2$ जाने में $T/8$ नहीं, $T/12$ लगता है क्योंकि माध्य के पास चाल अधिक होती है; $A/2$ से $A$ तक $T/6$ (दोगुना समय) लगता है।',
        'भौतिक लोलक का न्यूनतम $T$: $T = 2\\pi\\sqrt{\\frac{k_g^2 + d^2}{gd}}$ तब न्यूनतम होता है जब $d = k_g$ (घूर्णन त्रिज्या), जिससे $T_{\\min} = 2\\pi\\sqrt{\\frac{2k_g}{g}}$ मिलता है।'
      ]
    }
  },

  // =========================================================================
  // 3. WAVES & SOUND
  // =========================================================================
  {
    chapterId: 'phy-waves',
    subject: 'physics',
    weight: 3,
    readTime: '6 min',
    teacherStyle: 'Manzil 2027 · Physics (Saleem Sir / Rajwant Sir style)',
    youtubeQuery: 'Manzil 2027 Waves Sound JEE Wallah',
    diagrams: ['phy-standing-wave'],
    en: {
      title: 'Waves & Sound',
      tagline: 'High-accuracy scoring unit: organ pipes, string harmonics, beats & Doppler give free marks.',
      topics: [
        {
          heading: '1. Travelling Wave Kinematics & Intensity',
          points: [
            'Plane progressive wave along $+x$: $y(x,t) = A\\sin(\\omega t - kx + \\phi)$, where wave number $k = \\frac{2\\pi}{\\lambda}$, angular frequency $\\omega = 2\\pi f$, and wave speed $v = f\\lambda = \\frac{\\omega}{k}$.',
            'General 1D wave equation: $\\frac{\\partial^2 y}{\\partial t^2} = v^2\\frac{\\partial^2 y}{\\partial x^2}$. Particle velocity $v_p = \\frac{\\partial y}{\\partial t} = -v\\frac{\\partial y}{\\partial x} = -v \\times (\\text{slope})$.',
            'Phase difference vs path and time differences: $\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta x = \\frac{2\\pi}{T}\\Delta t$.',
            'Average Power on string: $P = 2\\pi^2 f^2 A^2 \\mu v$. Sound/wave Intensity: $I = 2\\pi^2 f^2 A^2 \\rho v = \\frac{p_0^2}{2\\rho v} \\propto A^2 f^2$.'
          ]
        },
        {
          heading: '2. Speed of Transverse & Longitudinal (Sound) Waves',
          points: [
            'Transverse wave on a stretched string: $v = \\sqrt{\\frac{T}{\\mu}}$, where $T$ is tension and $\\mu = \\frac{m}{L} = \\rho A$ is mass per unit length.',
            'Sound wave in fluid: $v = \\sqrt{\\frac{B}{\\rho}}$; in solid rod: $v = \\sqrt{\\frac{Y}{\\rho}}$.',
            'Laplace Correction in ideal gas (adiabatic): $v = \\sqrt{\\frac{\\gamma P}{\\rho}} = \\sqrt{\\frac{\\gamma RT}{M}}$.',
            'Dependencies of sound speed in gas: (1) Independent of pressure $P$ at constant $T$; (2) $v \\propto \\sqrt{T}$ (Kelvin); (3) Increases with humidity (moist air has lower average $M$ than dry air).'
          ]
        },
        {
          heading: '3. Superposition, Interference & Beats',
          points: [
            'Two coherent waves of same $f$: $A_{\\text{net}} = \\sqrt{A_1^2 + A_2^2 + 2A_1A_2\\cos\\Delta\\phi}$ and $I_{\\text{net}} = I_1 + I_2 + 2\\sqrt{I_1I_2}\\cos\\Delta\\phi$.',
            'Constructive interference ($I_{\\max} = (\\sqrt{I_1}+\\sqrt{I_2})^2$): $\\Delta\\phi = 2n\\pi$, $\\Delta x = n\\lambda$. Destructive ($I_{\\min} = (\\sqrt{I_1}-\\sqrt{I_2})^2$): $\\Delta\\phi = (2n-1)\\pi$, $\\Delta x = (2n-1)\\frac{\\lambda}{2}$.',
            'Beats (two close frequencies $f_1, f_2$): Beat frequency $f_{\\text{beat}} = |f_1 - f_2|$ (audible up to $\\sim 10\\text{ Hz}$). Time between successive loud sounds is $\\frac{1}{|f_1 - f_2|}$.',
            'Tuning Fork Rules: Loading with wax increases inertia $\\implies f \\downarrow$; filing prongs reduces mass $\\implies f \\uparrow$.'
          ]
        },
        {
          heading: '4. Standing Waves: Strings & Organ Pipes',
          points: [
            'Standing wave equation: $y = 2A\\sin(kx)\\cos(\\omega t)$. Adjacent Node–Node distance $= \\frac{\\lambda}{2}$; Node–Antinode $= \\frac{\\lambda}{4}$. Net energy transfer across a node is zero.',
            'String fixed at both ends (Sonometer): $f_n = \\frac{nv}{2L} = \\frac{n}{2L}\\sqrt{\\frac{T}{\\mu}}$ ($n = 1, 2, 3, \\dots$ — all harmonics present).',
            'Open Organ Pipe (antinodes at both ends): $f_n = \\frac{nv}{2L}$ ($n = 1, 2, 3, \\dots$ — all harmonics). Closed Organ Pipe (node at closed end): $f_n = \\frac{(2n-1)v}{4L}$ ($n = 1, 2, 3, \\dots$ — ONLY odd harmonics $1:3:5$).',
            'End Correction ($e \\approx 0.6r$): Open pipe $L_{\\text{eff}} = L + 2e$; Closed pipe $L_{\\text{eff}} = L + e$. Resonance tube: $l_2 - l_1 = \\frac{\\lambda}{2} \\implies v = 2f(l_2 - l_1)$ and $e = \\frac{l_2 - 3l_1}{2}$.'
          ]
        },
        {
          heading: '5. Sound Loudness (dB) & Doppler Effect',
          points: [
            'Sound Level in decibels: $\\beta = 10\\log_{10}\\left(\\frac{I}{I_0}\\right)$, where $I_0 = 10^{-12}\\text{ W/m}^2$. Difference: $\\beta_2 - \\beta_1 = 10\\log_{10}\\left(\\frac{I_2}{I_1}\\right)$.',
            'Doppler Effect (line-of-sight velocities $v_o, v_s$): $f\' = f\\left(\\frac{v \\pm v_o}{v \\mp v_s}\\right)$. Approach increases $f\'$; recession decreases $f\'$.',
            'If wind blows at speed $v_w$ along source-to-observer, replace $v$ with $v + v_w$ (or $v - v_w$ against).',
            'Reflection from a moving wall: treat wall first as an observer receiving $f_1$, then as a source emitting $f_1$ back to the listener.'
          ]
        }
      ],
      formulas: [
        { name: 'Progressive Wave & Particle Velocity', expr: '$y = A\\sin(\\omega t - kx + \\phi), \\quad v = \\frac{\\omega}{k} = f\\lambda, \\quad v_p = -v\\frac{\\partial y}{\\partial x}$' },
        { name: 'Speed on String & Sound in Gas', expr: '$v_{\\text{str}} = \\sqrt{\\frac{T}{\\mu}}, \\quad v_{\\text{sound}} = \\sqrt{\\frac{\\gamma P}{\\rho}} = \\sqrt{\\frac{\\gamma RT}{M}}$' },
        { name: 'Wave Intensity & Pressure Amplitude', expr: '$I = 2\\pi^2 f^2 A^2 \\rho v = \\frac{p_0^2}{2\\rho v}$' },
        { name: 'Interference Intensity Ratio', expr: '$I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\Delta\\phi, \\quad \\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{I_1}+\\sqrt{I_2}}{\\sqrt{I_1}-\\sqrt{I_2}}\\right)^2$' },
        { name: 'Beats Frequency', expr: '$f_{\\text{beat}} = |f_1 - f_2|$' },
        { name: 'String & Open Organ Pipe Harmonics', expr: '$f_n = \\frac{nv}{2L}, \\quad n = 1, 2, 3, \\dots \\quad (\\text{all harmonics})$' },
        { name: 'Closed Organ Pipe Harmonics', expr: '$f_n = \\frac{(2n-1)v}{4L}, \\quad n = 1, 2, 3, \\dots \\quad (\\text{odd harmonics only})$' },
        { name: 'Resonance Tube Speed & End Correction', expr: '$v = 2f(l_2 - l_1), \\quad e = \\frac{l_2 - 3l_1}{2}$' },
        { name: 'Decibel Sound Level', expr: '$\\beta = 10\\log_{10}\\left(\\frac{I}{I_0}\\right), \\quad I_0 = 10^{-12}\\text{ W/m}^2$' },
        { name: 'Doppler Effect Formula', expr: '$f\' = f\\left(\\frac{v \\pm v_o}{v \\mp v_s}\\right)$' }
      ],
      tricks: [
        'Star Trick: Wave Direction in 1 Second — check signs of $\\omega t$ and $kx$ inside $\\sin(\\dots)$. OPPOSITE signs ($\\omega t - kx$ or $kx - \\omega t$) $\\implies$ wave moves along $+x$; SAME signs ($\\omega t + kx$) $\\implies$ moves along $-x$.',
        'Star Trick: Doppler Mnemonic — "Observer On Top ($v_o$), Source Sits Below ($v_s$)". Choose $+$/$-$ by pure intuition: if moving TOWARDS each other, pick the sign that makes $f\'$ BIGGER!',
        'Star Trick: Closed vs Open Pipe Link — if an open pipe of length $L$ is dipped halfway ($L/2$) into water, it becomes a closed pipe of length $L/2$, so $f_{\\text{closed}} = \\frac{v}{4(L/2)} = \\frac{v}{2L} = f_{\\text{open}}$ — fundamental frequency stays IDENTICAL!',
        'Star Trick: Decibel Mental Math — $+3\\text{ dB} \\implies I \\times 2$; $+6\\text{ dB} \\implies I \\times 4$; $+10\\text{ dB} \\implies I \\times 10$; $+20\\text{ dB} \\implies I \\times 100$. Saves log calculations!'
      ],
      pyqFocus: [
        'Overtone vs Harmonic Trap: In a closed organ pipe, 1st overtone = 3rd harmonic ($3f_0$), and 2nd overtone = 5th harmonic ($5f_0$). In an open pipe/string, $n$-th overtone = $(n+1)$-th harmonic.',
        'Phase Reflection Rule: Reflection from a rigid/fixed boundary adds a $\\pi$ phase shift (crest becomes trough); reflection from a free/open end causes ZERO phase shift.',
        'Resonance Tube Favorite: NTA gives 1st and 2nd resonant lengths $l_1, l_2$ (with $l_2 \\neq 3l_1$ due to end correction) and asks for $v = 2f(l_2 - l_1)$ or the pipe radius $r = e/0.6$.'
      ]
    },
    hi: {
      title: 'तरंगें एवं ध्वनि (Waves & Sound)',
      tagline: 'उच्च सटीकता वाला अध्याय: ऑर्गन पाइप, डोरी संनादी, विस्पंद व डॉप्लर से सीधे नंबर।',
      topics: [
        {
          heading: '1. प्रगामी तरंग की गतिकी एवं तीव्रता (Travelling Wave)',
          points: [
            '$+x$ दिशा में समतल प्रगामी तरंग: $y(x,t) = A\\sin(\\omega t - kx + \\phi)$, जहाँ तरंग संख्या $k = \\frac{2\\pi}{\\lambda}$, कोणीय आवृत्ति $\\omega = 2\\pi f$ तथा तरंग चाल $v = f\\lambda = \\frac{\\omega}{k}$।',
            'व्यापक तरंग समीकरण: $\\frac{\\partial^2 y}{\\partial t^2} = v^2\\frac{\\partial^2 y}{\\partial x^2}$। कण का वेग $v_p = \\frac{\\partial y}{\\partial t} = -v\\frac{\\partial y}{\\partial x} = -v \\times (\\text{ढाल})$।',
            'कलांतर, पथांतर व समयांतर संबंध: $\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta x = \\frac{2\\pi}{T}\\Delta t$।',
            'डोरी में औसत शक्ति: $P = 2\\pi^2 f^2 A^2 \\mu v$। तरंग/ध्वनि तीव्रता: $I = 2\\pi^2 f^2 A^2 \\rho v = \\frac{p_0^2}{2\\rho v} \\propto A^2 f^2$।'
          ]
        },
        {
          heading: '2. अनुप्रस्थ एवं ध्वनि तरंगों की चाल (Speed of Waves)',
          points: [
            'तनी डोरी में अनुप्रस्थ तरंग की चाल: $v = \\sqrt{\\frac{T}{\\mu}}$, जहाँ $T$ तनाव और $\\mu = \\frac{m}{L} = \\rho A$ एकांक लंबाई का द्रव्यमान है।',
            'तरल में ध्वनि चाल: $v = \\sqrt{\\frac{B}{\\rho}}$; ठोस छड़ में: $v = \\sqrt{\\frac{Y}{\\rho}}$।',
            'आदर्श गैस में लाप्लास संशोधन (रुद्धोष्म): $v = \\sqrt{\\frac{\\gamma P}{\\rho}} = \\sqrt{\\frac{\\gamma RT}{M}}$।',
            'गैस में ध्वनि चाल पर प्रभाव: (1) नियत ताप पर दाब $P$ से स्वतंत्र; (2) $v \\propto \\sqrt{T}$ (केल्विन); (3) आर्द्रता बढ़ने से चाल बढ़ती है (नम हवा का अणुभार $M$ कम होता है)।'
          ]
        },
        {
          heading: '3. अध्यारोपण, व्यतिकरण एवं विस्पंद (Interference & Beats)',
          points: [
            'समान $f$ की दो कला-संबद्ध तरंगें: $A_{\\text{net}} = \\sqrt{A_1^2 + A_2^2 + 2A_1A_2\\cos\\Delta\\phi}$ व $I_{\\text{net}} = I_1 + I_2 + 2\\sqrt{I_1I_2}\\cos\\Delta\\phi$।',
            'संपोषी व्यतिकरण ($I_{\\max} = (\\sqrt{I_1}+\\sqrt{I_2})^2$): $\\Delta\\phi = 2n\\pi$, $\\Delta x = n\\lambda$। विनाशी ($I_{\\min} = (\\sqrt{I_1}-\\sqrt{I_2})^2$): $\\Delta\\phi = (2n-1)\\pi$, $\\Delta x = (2n-1)\\frac{\\lambda}{2}$।',
            'विस्पंद (Beats): निकट आवृत्तियों $f_1, f_2$ के लिए विस्पंद आवृत्ति $f_{\\text{beat}} = |f_1 - f_2|$ (लगभग $10\\text{ Hz}$ तक सुनाई देती है)।',
            'स्वरित्र द्विभुज (Tuning Fork) नियम: मोम लगाने से जड़त्व बढ़ता है $\\implies f \\downarrow$; रेती से घिसने (filing) पर द्रव्यमान घटता है $\\implies f \\uparrow$।'
          ]
        },
        {
          heading: '4. अप्रगामी तरंगें: डोरी व ऑर्गन पाइप (Standing Waves)',
          points: [
            'अप्रगामी तरंग: $y = 2A\\sin(kx)\\cos(\\omega t)$। दो क्रमागत निस्पंदों (Nodes) की दूरी $= \\frac{\\lambda}{2}$; निस्पंद–प्रस्पंद दूरी $= \\frac{\\lambda}{4}$। निस्पंद से ऊर्जा प्रवाह शून्य होता है।',
            'दोनों सिरों से बंधी डोरी (सोनोमीटर): $f_n = \\frac{nv}{2L} = \\frac{n}{2L}\\sqrt{\\frac{T}{\\mu}}$ ($n = 1, 2, 3, \\dots$ — सभी संनादी उपस्थित)।',
            'खुला ऑर्गन पाइप: $f_n = \\frac{nv}{2L}$ (सभी संनादी)। बंद ऑर्गन पाइप: $f_n = \\frac{(2n-1)v}{4L}$ (केवल विषम संनादी $1:3:5$)।',
            'अंत्य संशोधन (End Correction, $e \\approx 0.6r$): खुला पाइप $L_{\\text{eff}} = L + 2e$; बंद पाइप $L_{\\text{eff}} = L + e$। अनुनाद नली: $v = 2f(l_2 - l_1)$ व $e = \\frac{l_2 - 3l_1}{2}$।'
          ]
        },
        {
          heading: '5. ध्वनि प्रबलता (डेसीबल) एवं डॉप्लर प्रभाव (dB & Doppler)',
          points: [
            'डेसीबल में ध्वनि स्तर: $\\beta = 10\\log_{10}\\left(\\frac{I}{I_0}\\right)$, जहाँ $I_0 = 10^{-12}\\text{ W/m}^2$। अंतर: $\\beta_2 - \\beta_1 = 10\\log_{10}\\left(\\frac{I_2}{I_1}\\right)$।',
            'डॉप्लर प्रभाव: $f\' = f\\left(\\frac{v \\pm v_o}{v \\mp v_s}\\right)$। पास आने पर $f\'$ बढ़ता है, दूर जाने पर घटता है।',
            'यदि हवा $v_w$ चाल से स्रोत से श्रोता की ओर बह रही हो तो $v$ की जगह $v + v_w$ (विपरीत में $v - v_w$) रखें।',
            'गतिमान दीवार से परावर्तन: पहले दीवार को श्रोता मानकर $f_1$ निकालें, फिर दीवार को $f_1$ उत्सर्जित करने वाला स्रोत मानें।'
          ]
        }
      ],
      formulas: [
        { name: 'प्रगामी तरंग व कण वेग', expr: '$y = A\\sin(\\omega t - kx + \\phi), \\quad v = \\frac{\\omega}{k} = f\\lambda, \\quad v_p = -v\\frac{\\partial y}{\\partial x}$' },
        { name: 'डोरी व गैस में तरंग चाल', expr: '$v_{\\text{str}} = \\sqrt{\\frac{T}{\\mu}}, \\quad v_{\\text{sound}} = \\sqrt{\\frac{\\gamma P}{\\rho}} = \\sqrt{\\frac{\\gamma RT}{M}}$' },
        { name: 'तरंग तीव्रता व दाब आयाम', expr: '$I = 2\\pi^2 f^2 A^2 \\rho v = \\frac{p_0^2}{2\\rho v}$' },
        { name: 'व्यतिकरण तीव्रता अनुपात', expr: '$I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\Delta\\phi, \\quad \\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{I_1}+\\sqrt{I_2}}{\\sqrt{I_1}-\\sqrt{I_2}}\\right)^2$' },
        { name: 'विस्पंद आवृत्ति', expr: '$f_{\\text{beat}} = |f_1 - f_2|$' },
        { name: 'डोरी व खुले ऑर्गन पाइप के संनादी', expr: '$f_n = \\frac{nv}{2L}, \\quad n = 1, 2, 3, \\dots \\quad (\\text{सभी संनादी})$' },
        { name: 'बंद ऑर्गन पाइप के संनादी', expr: '$f_n = \\frac{(2n-1)v}{4L}, \\quad n = 1, 2, 3, \\dots \\quad (\\text{केवल विषम})$' },
        { name: 'अनुनाद नली चाल व अंत्य संशोधन', expr: '$v = 2f(l_2 - l_1), \\quad e = \\frac{l_2 - 3l_1}{2}$' },
        { name: 'डेसीबल ध्वनि स्तर', expr: '$\\beta = 10\\log_{10}\\left(\\frac{I}{I_0}\\right), \\quad I_0 = 10^{-12}\\text{ W/m}^2$' },
        { name: 'डॉप्लर प्रभाव सूत्र', expr: '$f\' = f\\left(\\frac{v \\pm v_o}{v \\mp v_s}\\right)$' }
      ],
      tricks: [
        'स्टार ट्रिक: 1 सेकंड में तरंग दिशा पहचानें — $\\sin(\\dots)$ में $\\omega t$ और $kx$ के चिह्न देखें: विपरीत चिह्न ($\\omega t - kx$) $\\implies +x$ दिशा; समान चिह्न ($\\omega t + kx$) $\\implies -x$ दिशा।',
        'स्टार ट्रिक: डॉप्लर याद रखने का तरीका — "Observer ऊपर ($v_o$), Source नीचे ($v_s$)"। यदि दोनों पास आ रहे हैं तो वह चिह्न चुनें जिससे $f\'$ बड़ा बने!',
        'स्टार ट्रिक: खुला बनाम बंद पाइप लिंक — यदि $L$ लंबाई का खुला पाइप पानी में आधा ($L/2$) डुबो दिया जाए, तो वह $L/2$ का बंद पाइप बनता है: $f_{\\text{closed}} = \\frac{v}{4(L/2)} = \\frac{v}{2L} = f_{\\text{open}}$ — मूल आवृत्ति बिल्कुल नहीं बदलती!',
        'स्टार ट्रिक: डेसीबल शॉर्टकट — $+3\\text{ dB} \\implies I \\times 2$; $+6\\text{ dB} \\implies I \\times 4$; $+10\\text{ dB} \\implies I \\times 10$; $+20\\text{ dB} \\implies I \\times 100$। लॉग निकालने की जरूरत नहीं!'
      ],
      pyqFocus: [
        'अधिस्वरक (Overtone) बनाम संनादी (Harmonic) जाल: बंद पाइप में प्रथम अधिस्वरक = तृतीय संनादी ($3f_0$) और द्वितीय अधिस्वरक = पाँचवाँ संनादी ($5f_0$) होता है। खुले पाइप/डोरी में $n$-वाँ अधिस्वरक = $(n+1)$-वाँ संनादी।',
        'परावर्तन कलांतर: दृढ़ (fixed) सिरे से परावर्तन पर $\\pi$ का कलांतर आता है; मुक्त (free) सिरे से परावर्तन पर $0$ कलांतर।',
        'अनुनाद नली पैटर्न: NTA $l_1$ और $l_2$ देकर ($l_2 \\neq 3l_1$) सीधे $v = 2f(l_2 - l_1)$ या नली की त्रिज्या $r = e/0.6$ पूछता है।'
      ]
    }
  },

  // =========================================================================
  // 4. ELECTROSTATICS
  // =========================================================================
  {
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    weight: 1,
    readTime: '7 min',
    teacherStyle: 'Manzil 2027 · Physics (Saleem Sir / Rajwant Sir style)',
    youtubeQuery: 'Manzil 2027 Electrostatics JEE Wallah',
    diagrams: ['phy-sphere-ev'],
    en: {
      title: 'Electrostatics',
      tagline: 'Core Class 12 pillar (2 Qs/shift): master Gauss symmetry, spheres, dipoles & conductors.',
      topics: [
        {
          heading: '1. Coulomb\'s Law & Electric Field of Continuous Bodies',
          points: [
            'Coulomb\'s Law: $\\vec{F} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2}\\hat{r}$ ($k = 9\\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$). In a uniform dielectric of constant $K$, force reduces to $F/K$.',
            'Null point (zero net $E$) between charges $q_1, q_2$ separated by $d$: lies INSIDE (closer to smaller $|q|$) for like charges at $x = \\frac{d}{1 + \\sqrt{q_2/q_1}}$; lies OUTSIDE (near smaller $|q|$) for unlike charges.',
            'Standard fields: Infinite line $E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}$; Infinite thin sheet $E = \\frac{\\sigma}{2\\varepsilon_0}$ (independent of $r$); Charged ring axis $E = \\frac{kQx}{(R^2 + x^2)^{3/2}}$ (max at $x = \\pm R/\\sqrt{2}$).',
            'Circular arc of angle $\\theta$ at center: $E = \\frac{2k\\lambda\\sin(\\theta/2)}{R}$. Infinite charged disc axis: $E = \\frac{\\sigma}{2\\varepsilon_0}\\left(1 - \\frac{x}{\\sqrt{R^2 + x^2}}\\right)$.'
          ]
        },
        {
          heading: '2. Gauss\'s Law & Spherical Charge Distributions',
          points: [
            'Gauss\'s Law: $\\Phi = \\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{in}}}{\\varepsilon_0}$. Flux depends ONLY on enclosed charge $q_{\\text{in}}$, NOT on surface shape or outside charges (though $\\vec{E}$ depends on ALL charges).',
            'Hollow / Conducting Sphere ($R, Q$): Inside ($r < R$): $E = 0$, $V = \\frac{kQ}{R}$ (constant). Outside ($r \\ge R$): $E = \\frac{kQ}{r^2}$, $V = \\frac{kQ}{r}$.',
            'Uniform Solid Non-Conducting Sphere ($R, Q, \\rho$): Inside ($r < R$): $E = \\frac{kQr}{R^3} = \\frac{\\rho r}{3\\varepsilon_0} \\propto r$, and $V = \\frac{kQ}{2R^3}(3R^2 - r^2)$.',
            'Self-energy of spheres: Hollow conducting shell $U_{\\text{self}} = \\frac{kQ^2}{2R}$; Uniform solid insulating sphere $U_{\\text{self}} = \\frac{3kQ^2}{5R}$.'
          ]
        },
        {
          heading: '3. Electric Potential, Potential Energy & Equipotentials',
          points: [
            'Potential & Field relation: $\\Delta V = V_B - V_A = -\\int_A^B \\vec{E}\\cdot d\\vec{r}$ and $\\vec{E} = -\\nabla V = -\\left(\\frac{\\partial V}{\\partial x}\\hat{i} + \\frac{\\partial V}{\\partial y}\\hat{j} + \\frac{\\partial V}{\\partial z}\\hat{k}\\right)$.',
            'Electric field ALWAYS points from higher potential to lower potential and is perpendicular to every equipotential surface.',
            'System Potential Energy: $U = \\sum_{i<j}\\frac{kq_i q_j}{r_{ij}}$ (count all $\\frac{n(n-1)}{2}$ pairs). External slow work: $W_{\\text{ext}} = \\Delta U = q(V_f - V_i)$; field work $W_{\\text{elec}} = -\\Delta U$.',
            'Charge conservation + energy conservation solves particle release / closest approach questions immediately: $\\frac{1}{2}mv^2 = \\frac{kq_1 q_2}{r_{\\min}}$.'
          ]
        },
        {
          heading: '4. Electric Dipole',
          points: [
            'Dipole moment $\\vec{p} = q\\vec{d}$ directed from $-q$ to $+q$. Axial field $E_{\\text{ax}} = \\frac{2kp}{r^3}$ (parallel to $\\vec{p}$); Equatorial field $E_{\\text{eq}} = \\frac{kp}{r^3}$ (antiparallel to $\\vec{p}$).',
            'At general point $(r, \\theta)$: $V = \\frac{kp\\cos\\theta}{r^2}$ and $E = \\frac{kp}{r^3}\\sqrt{1 + 3\\cos^2\\theta}$, making angle $\\alpha$ with $\\vec{r}$ where $\\tan\\alpha = \\frac{1}{2}\\tan\\theta$.',
            'In uniform $\\vec{E}$: Net force $\\vec{F} = 0$, Torque $\\vec{\\tau} = \\vec{p}\\times\\vec{E}$, Potential Energy $U = -\\vec{p}\\cdot\\vec{E} = -pE\\cos\\theta$. Work to rotate $\\theta_1 \\to \\theta_2$: $W_{\\text{ext}} = pE(\\cos\\theta_1 - \\cos\\theta_2)$.',
            'Stable equilibrium at $\\theta = 0^\\circ$ ($U = -pE$); unstable at $\\theta = 180^\\circ$ ($U = +pE$). Small oscillation period: $T = 2\\pi\\sqrt{\\frac{I}{pE}}$. In non-uniform $\\vec{E}$: $F = p\\frac{dE}{dr}$.'
          ]
        },
        {
          heading: '5. Conductors, Concentric Shells & Electrostatic Pressure',
          points: [
            'Inside any conductor in electrostatic equilibrium: $\\vec{E}_{\\text{in}} = 0$, $V = \\text{constant}$ throughout, excess charge sits strictly on outer surface, and just outside $E = \\frac{\\sigma}{\\varepsilon_0}\\hat{n}$.',
            'Concentric conducting shells: facing surfaces carry equal and opposite charges ($q_{\\text{inner}} = -q_{\\text{enclosed}}$); total charge on outermost surface equals algebraic sum of all charges.',
            'Earthing (Grounding) a conductor sets its potential $V = 0$ (NOT necessarily its charge $q = 0$!).',
            'Electrostatic pressure on a charged conducting surface: $P = \\frac{\\sigma^2}{2\\varepsilon_0} = \\frac{1}{2}\\varepsilon_0 E^2$ (always directed outward, trying to expand a soap bubble).'
          ]
        }
      ],
      formulas: [
        { name: 'Coulomb\'s Law & Electric Field', expr: '$F = \\frac{kq_1 q_2}{r^2}, \\quad E = \\frac{F}{q_0}, \\quad k = \\frac{1}{4\\pi\\varepsilon_0} = 9\\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$' },
        { name: 'Standard Continuous Fields', expr: '$E_{\\text{line}} = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}, \\quad E_{\\text{sheet}} = \\frac{\\sigma}{2\\varepsilon_0}, \\quad E_{\\text{ring}} = \\frac{kQx}{(R^2 + x^2)^{3/2}}$' },
        { name: 'Gauss\'s Law', expr: '$\\Phi = \\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{in}}}{\\varepsilon_0}$' },
        { name: 'Solid Insulating Sphere ($r < R$)', expr: '$E_{\\text{in}} = \\frac{kQr}{R^3} = \\frac{\\rho r}{3\\varepsilon_0}, \\quad V_{\\text{in}} = \\frac{kQ}{2R^3}(3R^2 - r^2)$' },
        { name: 'Field–Potential Relation', expr: '$\\vec{E} = -\\left(\\frac{\\partial V}{\\partial x}\\hat{i} + \\frac{\\partial V}{\\partial y}\\hat{j} + \\frac{\\partial V}{\\partial z}\\hat{k}\\right), \\quad \\Delta V = -\\int \\vec{E}\\cdot d\\vec{r}$' },
        { name: 'Dipole Field & Potential', expr: '$E_{\\text{ax}} = \\frac{2kp}{r^3}, \\quad E_{\\text{eq}} = \\frac{kp}{r^3}, \\quad V = \\frac{kp\\cos\\theta}{r^2}$' },
        { name: 'Dipole Torque, Energy & Work', expr: '$\\vec{\\tau} = \\vec{p}\\times\\vec{E}, \\quad U = -\\vec{p}\\cdot\\vec{E}, \\quad W_{\\text{ext}} = pE(\\cos\\theta_1 - \\cos\\theta_2)$' },
        { name: 'Self-Energy of Charged Spheres', expr: '$U_{\\text{shell}} = \\frac{kQ^2}{2R}, \\quad U_{\\text{solid}} = \\frac{3kQ^2}{5R}$' },
        { name: 'Conductor Surface Field & Pressure', expr: '$E_{\\text{out}} = \\frac{\\sigma}{\\varepsilon_0}, \\quad P_{\\text{elec}} = \\frac{\\sigma^2}{2\\varepsilon_0} = \\frac{1}{2}\\varepsilon_0 E^2$' },
        { name: 'Spherical Cavity Field (Insulator)', expr: '$\\vec{E}_{\\text{cavity}} = \\frac{\\rho\\vec{d}}{3\\varepsilon_0} \\quad (\\text{uniform! } \\vec{d} = \\vec{O}_s\\vec{O}_c)$' }
      ],
      tricks: [
        'Star Trick: Cube Flux Table — Charge at cube center: $\\frac{q}{6\\varepsilon_0}$ per face; at face center: $\\frac{q}{2\\varepsilon_0}$ total through cube; at edge center: $\\frac{q}{4\\varepsilon_0}$ total; at corner: $\\frac{q}{8\\varepsilon_0}$ total through cube & $\\frac{q}{24\\varepsilon_0}$ through each of the 3 non-adjacent faces!',
        'Star Trick: Cavity Superposition Trick — a spherical cavity inside a uniform solid sphere ($+\\rho$) is equivalent to a full sphere ($+\\rho$) PLUS a small overlapping sphere ($-\\rho$). Result: $\\vec{E}_{\\text{cavity}} = \\frac{\\rho\\vec{d}}{3\\varepsilon_0}$ is 100% UNIFORM inside the cavity!',
        'Star Trick: Ring Peak Field — $E_{\\text{ring}}$ is maximum at $x = \\pm\\frac{R}{\\sqrt{2}}$ with value $E_{\\max} = \\frac{2kQ}{3\\sqrt{3}R^2}$. NTA asks this position directly every single year!',
        'Star Trick: Spherical Droplets Merging — when $N$ identical droplets of potential $V_0$ merge into one big drop, $R = N^{1/3}r$, $Q = Nq$, so $V_{\\text{big}} = N^{2/3}V_0$ and $E_{\\text{surface}} = N^{1/3}E_0$.'
      ],
      pyqFocus: [
        'Solid Sphere Center Potential Trap: Inside a solid insulating sphere, $E_{\\text{center}} = 0$ but $V_{\\text{center}} = \\frac{3kQ}{2R} = 1.5 V_{\\text{surface}}$ — NEVER mark $V_{\\text{center}} = 0$!',
        'Work Sign Trap: Check whether the question asks work done BY EXTERNAL AGENT ($W_{\\text{ext}} = +\\Delta U$) or work done BY ELECTROSTATIC FORCE ($W_{\\text{elec}} = -\\Delta U$).',
        'Earthing Trap: Grounding the inner or outer concentric shell makes its POTENTIAL zero ($V = 0$), NOT its charge zero — write $V_{\\text{earthed}} = \\sum \\frac{kq_i}{r_i} = 0$ and solve for the induced charge.'
      ]
    },
    hi: {
      title: 'स्थिरवैद्युतिकी (Electrostatics)',
      tagline: 'कक्षा 12 का आधार स्तंभ (2 सवाल/शिफ्ट): गॉस सममिति, गोले, द्विध्रुव व चालक पक्के करें।',
      topics: [
        {
          heading: '1. कूलॉम नियम एवं सतत आवेशों का विद्युत क्षेत्र (Coulomb & E-Field)',
          points: [
            'कूलॉम का नियम: $\\vec{F} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2}\\hat{r}$ ($k = 9\\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$)। परावैद्युतांक $K$ वाले माध्यम में बल $F/K$ हो जाता है।',
            'उदासीन बिंदु (Null Point, $E_{\\text{net}}=0$): समान प्रकृति के आवेशों में बीच में (छोटे $|q|$ के पास) $x = \\frac{d}{1+\\sqrt{q_2/q_1}}$ पर; विपरीत आवेशों में बाहर छोटे $|q|$ के पास।',
            'मानक विद्युत क्षेत्र: अनंत तार $E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}$; अनंत पतली चादर $E = \\frac{\\sigma}{2\\varepsilon_0}$; आवेशित वलय अक्ष $E = \\frac{kQx}{(R^2+x^2)^{3/2}}$ ($x=\\pm R/\\sqrt{2}$ पर अधिकतम)।',
            'वृत्ताकार चाप (कोण $\\theta$) के केंद्र पर: $E = \\frac{2k\\lambda\\sin(\\theta/2)}{R}$। चकती (Disc) अक्ष पर: $E = \\frac{\\sigma}{2\\varepsilon_0}\\left(1 - \\frac{x}{\\sqrt{R^2 + x^2}}\\right)$।'
          ]
        },
        {
          heading: '2. गॉस का नियम एवं गोलीय आवेश वितरण (Gauss\'s Law & Spheres)',
          points: [
            'गॉस का नियम: $\\Phi = \\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{in}}}{\\varepsilon_0}$। फ्लक्स केवल बंद पृष्ठ के भीतर आवेश $q_{\\text{in}}$ पर निर्भर है, आकार या बाहरी आवेश पर नहीं (परंतु $\\vec{E}$ सभी आवेशों पर निर्भर है)।',
            'खोखला / चालक गोला ($R, Q$): भीतर ($r < R$): $E = 0$, $V = \\frac{kQ}{R}$ (नियत)। बाहर ($r \\ge R$): $E = \\frac{kQ}{r^2}$, $V = \\frac{kQ}{r}$।',
            'एकसमान ठोस अचालक गोला ($R, Q, \\rho$): भीतर ($r < R$): $E = \\frac{kQr}{R^3} = \\frac{\\rho r}{3\\varepsilon_0} \\propto r$, तथा $V = \\frac{kQ}{2R^3}(3R^2 - r^2)$।',
            'गोले की स्व-ऊर्जा (Self-Energy): खोखला चालक कोश $U_{\\text{self}} = \\frac{kQ^2}{2R}$; ठोस अचालक गोला $U_{\\text{self}} = \\frac{3kQ^2}{5R}$।'
          ]
        },
        {
          heading: '3. विद्युत विभव, स्थितिज ऊर्जा एवं समविभव पृष्ठ (Potential & Energy)',
          points: [
            'विभव व क्षेत्र संबंध: $\\Delta V = V_B - V_A = -\\int_A^B \\vec{E}\\cdot d\\vec{r}$ तथा $\\vec{E} = -\\nabla V = -\\left(\\frac{\\partial V}{\\partial x}\\hat{i} + \\frac{\\partial V}{\\partial y}\\hat{j} + \\frac{\\partial V}{\\partial z}\\hat{k}\\right)$।',
            'विद्युत क्षेत्र हमेशा उच्च विभव से निम्न विभव की ओर होता है और समविभव पृष्ठ (Equipotential) के सदैव लंबवत होता है।',
            'निकाय की स्थितिज ऊर्जा: $U = \\sum_{i<j}\\frac{kq_i q_j}{r_{ij}}$ (कुल $\\frac{n(n-1)}{2}$ जोड़े)। बाह्य कार्य $W_{\\text{ext}} = \\Delta U = q(V_f - V_i)$; विद्युत बल कार्य $W_{\\text{elec}} = -\\Delta U$।',
            'निकटतम पहुँच (Closest approach) व वेग के सवाल ऊर्जा संरक्षण से तुरंत हल होते हैं: $\\frac{1}{2}mv^2 = \\frac{kq_1 q_2}{r_{\\min}}$।'
          ]
        },
        {
          heading: '4. विद्युत द्विध्रुव (Electric Dipole)',
          points: [
            'द्विध्रुव आघूर्ण $\\vec{p} = q\\vec{d}$ ($-q$ से $+q$ की ओर)। अक्षीय क्षेत्र $E_{\\text{ax}} = \\frac{2kp}{r^3}$ ($\\vec{p}$ के समानांतर); निरक्षीय $E_{\\text{eq}} = \\frac{kp}{r^3}$ ($\\vec{p}$ के विपरीत)।',
            'सामान्य बिंदु $(r, \\theta)$ पर: $V = \\frac{kp\\cos\\theta}{r^2}$ व $E = \\frac{kp}{r^3}\\sqrt{1+3\\cos^2\\theta}$, जहाँ $\\vec{r}$ से कोण $\\tan\\alpha = \\frac{1}{2}\\tan\\theta$।',
            'एकसमान $\\vec{E}$ में: कुल बल $\\vec{F} = 0$, बल आघूर्ण $\\vec{\\tau} = \\vec{p}\\times\\vec{E}$, स्थितिज ऊर्जा $U = -\\vec{p}\\cdot\\vec{E} = -pE\\cos\\theta$। घुमाने में कार्य $W_{\\text{ext}} = pE(\\cos\\theta_1 - \\cos\\theta_2)$।',
            '$\\theta = 0^\\circ$ स्थायी साम्य ($U=-pE$), $\\theta = 180^\\circ$ अस्थायी साम्य ($U=+pE$)। छोटे दोलन का $T = 2\\pi\\sqrt{\\frac{I}{pE}}$। असमान $\\vec{E}$ में बल $F = p\\frac{dE}{dr}$।'
          ]
        },
        {
          heading: '5. चालक, संकेंद्रीय कोश एवं स्थिरवैद्युत दाब (Conductors & Shells)',
          points: [
            'स्थिरवैद्युत साम्य में चालक के भीतर: $\\vec{E}_{\\text{in}} = 0$, पूरे चालक में $V$ नियत, अतिरिक्त आवेश बाहरी सतह पर, तथा सतह के ठीक बाहर $E = \\frac{\\sigma}{\\varepsilon_0}\\hat{n}$।',
            'संकेंद्रीय चालक कोश: आमने-सामने की सतहों पर बराबर व विपरीत आवेश ($q_{\\text{inner}} = -q_{\\text{enclosed}}$); सबसे बाहरी सतह पर कुल आवेशों का बीजगणितीय योग।',
            'भूसंपर्कन (Earthing) करने से चालक का विभव $V = 0$ होता है (आवश्यक नहीं कि आवेश $q = 0$ हो!)।',
            'आवेशित चालक सतह पर स्थिरवैद्युत दाब: $P = \\frac{\\sigma^2}{2\\varepsilon_0} = \\frac{1}{2}\\varepsilon_0 E^2$ (हमेशा बाहर की ओर, साबुन के बुलबुले को फैलाता है)।'
          ]
        }
      ],
      formulas: [
        { name: 'कूलॉम नियम व विद्युत क्षेत्र', expr: '$F = \\frac{kq_1 q_2}{r^2}, \\quad E = \\frac{F}{q_0}, \\quad k = \\frac{1}{4\\pi\\varepsilon_0} = 9\\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$' },
        { name: 'मानक सतत विद्युत क्षेत्र', expr: '$E_{\\text{line}} = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}, \\quad E_{\\text{sheet}} = \\frac{\\sigma}{2\\varepsilon_0}, \\quad E_{\\text{ring}} = \\frac{kQx}{(R^2 + x^2)^{3/2}}$' },
        { name: 'गॉस का नियम', expr: '$\\Phi = \\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{in}}}{\\varepsilon_0}$' },
        { name: 'ठोस अचालक गोले के भीतर ($r < R$)', expr: '$E_{\\text{in}} = \\frac{kQr}{R^3} = \\frac{\\rho r}{3\\varepsilon_0}, \\quad V_{\\text{in}} = \\frac{kQ}{2R^3}(3R^2 - r^2)$' },
        { name: 'क्षेत्र–विभव संबंध', expr: '$\\vec{E} = -\\left(\\frac{\\partial V}{\\partial x}\\hat{i} + \\frac{\\partial V}{\\partial y}\\hat{j} + \\frac{\\partial V}{\\partial z}\\hat{k}\\right), \\quad \\Delta V = -\\int \\vec{E}\\cdot d\\vec{r}$' },
        { name: 'द्विध्रुव क्षेत्र व विभव', expr: '$E_{\\text{ax}} = \\frac{2kp}{r^3}, \\quad E_{\\text{eq}} = \\frac{kp}{r^3}, \\quad V = \\frac{kp\\cos\\theta}{r^2}$' },
        { name: 'द्विध्रुव आघूर्ण, ऊर्जा व कार्य', expr: '$\\vec{\\tau} = \\vec{p}\\times\\vec{E}, \\quad U = -\\vec{p}\\cdot\\vec{E}, \\quad W_{\\text{ext}} = pE(\\cos\\theta_1 - \\cos\\theta_2)$' },
        { name: 'आवेशित गोलों की स्व-ऊर्जा', expr: '$U_{\\text{shell}} = \\frac{kQ^2}{2R}, \\quad U_{\\text{solid}} = \\frac{3kQ^2}{5R}$' },
        { name: 'चालक सतह क्षेत्र व दाब', expr: '$E_{\\text{out}} = \\frac{\\sigma}{\\varepsilon_0}, \\quad P_{\\text{elec}} = \\frac{\\sigma^2}{2\\varepsilon_0} = \\frac{1}{2}\\varepsilon_0 E^2$' },
        { name: 'गोलीय गुहा (Cavity) में क्षेत्र', expr: '$\\vec{E}_{\\text{cavity}} = \\frac{\\rho\\vec{d}}{3\\varepsilon_0} \\quad (\\text{एकसमान! } \\vec{d} = \\vec{O}_s\\vec{O}_c)$' }
      ],
      tricks: [
        'स्टार ट्रिक: घन फ्लक्स तालिका — घन के केंद्र पर आवेश: हर फलक से $\\frac{q}{6\\varepsilon_0}$; फलक केंद्र पर: कुल $\\frac{q}{2\\varepsilon_0}$; किनारे पर: कुल $\\frac{q}{4\\varepsilon_0}$; कोने पर: घन से कुल $\\frac{q}{8\\varepsilon_0}$ और 3 असन्निकट फलकों में से प्रत्येक से $\\frac{q}{24\\varepsilon_0}$!',
        'स्टार ट्रिक: गुहा (Cavity) अध्यारोपण ट्रिक — ठोस गोले ($+\\rho$) के भीतर गोलीय गुहा = पूरा गोला ($+\\rho$) + छोटा गोला ($-\\rho$)। इससे गुहा के अंदर $\\vec{E}_{\\text{cavity}} = \\frac{\\rho\\vec{d}}{3\\varepsilon_0}$ पूर्णतः एकसमान मिलता है!',
        'स्टार ट्रिक: वलय अधिकतम क्षेत्र — $E_{\\text{ring}}$ हमेशा $x = \\pm\\frac{R}{\\sqrt{2}}$ पर अधिकतम ($\\frac{2kQ}{3\\sqrt{3}R^2}$) होता है। NTA यह स्थिति सीधे पूछता है!',
        'स्टार ट्रिक: बूँदों का मिलना — यदि $V_0$ विभव वाली $N$ समान बूँदें मिलकर एक बड़ी बूँद बनाएँ तो $R = N^{1/3}r$, $Q = Nq$, जिससे $V_{\\text{big}} = N^{2/3}V_0$ और $E_{\\text{surface}} = N^{1/3}E_0$।'
      ],
      pyqFocus: [
        'ठोस गोले के केंद्र का जाल: अचालक ठोस गोले के केंद्र पर $E_{\\text{center}} = 0$ होता है, लेकिन $V_{\\text{center}} = \\frac{3kQ}{2R} = 1.5 V_{\\text{surface}}$ होता है — कभी $V=0$ न लगाएँ!',
        'कार्य के चिह्न का जाल: ध्यान से पढ़ें कि प्रश्न बाह्य कारक का कार्य ($W_{\\text{ext}} = +\\Delta U$) पूछ रहा है या विद्युत बल का कार्य ($W_{\\text{elec}} = -\\Delta U$)।',
        'भूसंपर्कन (Earthing) जाल: किसी कोश को भूसंपर्कित करने पर उसका विभव $V = 0$ होता है, आवेश $0$ नहीं — सीधे $V_{\\text{earthed}} = \\sum \\frac{kq_i}{r_i} = 0$ लिखकर प्रेरित आवेश निकालें।'
      ]
    }
  },

  // =========================================================================
  // 5. CAPACITORS
  // =========================================================================
  {
    chapterId: 'phy-capacitors',
    subject: 'physics',
    weight: 2,
    readTime: '6 min',
    teacherStyle: 'Manzil 2027 · Physics (Saleem Sir / Rajwant Sir style)',
    youtubeQuery: 'Manzil 2027 Capacitors JEE Wallah',
    diagrams: ['phy-rc-charging'],
    en: {
      title: 'Capacitors & RC Circuits',
      tagline: 'Dielectric slabs + heat loss + RC transient states = 1–2 guaranteed direct questions!',
      topics: [
        {
          heading: '1. Capacitance of Standard Geometries',
          points: [
            'Definition: $C = \\frac{Q}{V}$ depends ONLY on geometry and medium (independent of $Q$ and $V$).',
            'Parallel Plate Capacitor: $C = \\frac{\\varepsilon_0 A}{d}$, electric field between plates $E = \\frac{\\sigma}{\\varepsilon_0} = \\frac{V}{d}$.',
            'Isolated sphere: $C = 4\\pi\\varepsilon_0 R$. Spherical capacitor (inner $a$, outer $b$ earthed): $C = \\frac{4\\pi\\varepsilon_0 ab}{b - a}$. Cylindrical capacitor: $C = \\frac{2\\pi\\varepsilon_0 L}{\\ln(b/a)}$.',
            'Force of attraction between parallel plates: $F = \\frac{Q^2}{2\\varepsilon_0 A} = \\frac{1}{2}QE = \\frac{CV^2}{2d}$ (note the factor of $1/2$ because one plate creates only $\\frac{\\sigma}{2\\varepsilon_0}$!).'
          ]
        },
        {
          heading: '2. Combinations & Circuit Analysis',
          points: [
            'Series (same charge $Q$): $\\frac{1}{C_{\\text{eq}}} = \\frac{1}{C_1} + \\frac{1}{C_2} + \\dots$, voltage divides inversely: $V_1 = \\frac{C_2}{C_1 + C_2}V$.',
            'Parallel (same voltage $V$): $C_{\\text{eq}} = C_1 + C_2 + \\dots$, charge divides directly: $Q_1 = \\frac{C_1}{C_1 + C_2}Q$.',
            'For complex multi-battery circuits: assign node potentials $x$, apply Charge Conservation ($\\sum q_i = 0$) on every isolated island of plates not connected to any battery.',
            'Balanced Wheatstone bridge ($\\frac{C_1}{C_2} = \\frac{C_3}{C_4}$): middle capacitor carries zero charge and can be removed.'
          ]
        },
        {
          heading: '3. Energy Stored, Battery Work & Charge Sharing',
          points: [
            'Stored Electrostatic Energy: $U = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C} = \\frac{1}{2}QV$. Energy density in electric field: $u = \\frac{1}{2}\\varepsilon_0 E^2$ (with dielectric: $\\frac{1}{2}K\\varepsilon_0 E^2$).',
            'Work done by a battery supplying charge $\\Delta Q$ through its $+\\text{ve}$ terminal: $W_{\\text{bat}} = \\Delta Q \\cdot V$. Heat dissipated in circuit: $H = W_{\\text{bat}} + U_i - U_f$.',
            'Connecting two charged capacitors ($C_1, V_1$) and ($C_2, V_2$) in parallel: Common potential $V_c = \\frac{C_1 V_1 + C_2 V_2}{C_1 + C_2}$ (use $-$ sign if opposite polarities are joined).',
            'Heat lost during charge redistribution: $\\Delta H = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 - V_2)^2$ (replace with $(V_1 + V_2)^2$ for opposite polarity!).'
          ]
        },
        {
          heading: '4. Dielectrics in Capacitors',
          points: [
            'Inserting dielectric ($K$) induces bound surface charge $q_b = q\\left(1 - \\frac{1}{K}\\right)$ and lowers internal field $E = \\frac{E_0}{K}$.',
            'Partial dielectric slab of thickness $t$ and constant $K$: $C = \\frac{\\varepsilon_0 A}{d - t + t/K}$. For a conducting (metal) slab ($K \\to \\infty$): $C = \\frac{\\varepsilon_0 A}{d - t}$.',
            'Multiple slabs: split along thickness (same $Q$) $\\implies$ SERIES ($C = \\frac{\\varepsilon_0 A}{\\sum t_i/K_i}$); split along plate area (same $V$) $\\implies$ PARALLEL ($C = \\frac{\\varepsilon_0}{d}\\sum K_i A_i$).',
            'Battery Connected ($V = \\text{const}$): $C \\to KC$, $Q \\to KQ$, $E \\to E$, $U \\to KU$. Battery Disconnected ($Q = \\text{const}$): $C \\to KC$, $V \\to V/K$, $E \\to E/K$, $U \\to U/K$.'
          ]
        },
        {
          heading: '5. RC Charging & Discharging Circuits',
          points: [
            'Time constant $\\tau = R_{\\text{eq}}C$, where $R_{\\text{eq}}$ is Thevenin resistance across the capacitor with all ideal batteries shorted.',
            'Charging from $0$: $q(t) = q_0(1 - e^{-t/\\tau})$, $V_C(t) = V_0(1 - e^{-t/\\tau})$, $I(t) = I_0 e^{-t/\\tau}$ ($q_0 = CV_0, I_0 = V_0/R$). At $t = \\tau$, capacitor reaches $63.2\\%$ of $q_0$.',
            'Discharging from $q_0$: $q(t) = q_0 e^{-t/\\tau}$, $I(t) = I_0 e^{-t/\\tau}$. At $t = \\tau$, charge drops to $36.8\\%$ of $q_0$. Half-life: $t_{1/2} = \\tau\\ln 2 \\approx 0.693\\tau$.',
            'Boundary States: At $t = 0^+$ an uncharged capacitor acts as a SHORT CIRCUIT (zero resistance wire); at $t \\to \\infty$ (steady state) it acts as an OPEN CIRCUIT (zero current in its branch).'
          ]
        }
      ],
      formulas: [
        { name: 'Standard Capacitances', expr: '$C_{\\text{pp}} = \\frac{\\varepsilon_0 A}{d}, \\quad C_{\\text{sph}} = \\frac{4\\pi\\varepsilon_0 ab}{b - a}, \\quad C_{\\text{cyl}} = \\frac{2\\pi\\varepsilon_0 L}{\\ln(b/a)}$' },
        { name: 'Force Between Plates', expr: '$F = \\frac{Q^2}{2\\varepsilon_0 A} = \\frac{1}{2}QE = \\frac{CV^2}{2d}$' },
        { name: 'Energy & Energy Density', expr: '$U = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C} = \\frac{1}{2}QV, \\quad u = \\frac{1}{2}K\\varepsilon_0 E^2$' },
        { name: 'Common Potential & Heat Loss', expr: '$V_c = \\frac{C_1 V_1 \\pm C_2 V_2}{C_1 + C_2}, \\quad \\Delta H = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 \\mp V_2)^2$' },
        { name: 'Dielectric Slab & Bound Charge', expr: '$C = \\frac{\\varepsilon_0 A}{d - t + t/K}, \\quad q_b = q\\left(1 - \\frac{1}{K}\\right)$' },
        { name: 'Dielectric Series & Parallel Splits', expr: '$C_{\\text{ser}} = \\frac{\\varepsilon_0 A}{\\frac{t_1}{K_1} + \\frac{t_2}{K_2}}, \\quad C_{\\text{par}} = \\frac{\\varepsilon_0}{d}(K_1 A_1 + K_2 A_2)$' },
        { name: 'RC Charging Equations', expr: '$q(t) = q_0\\left(1 - e^{-t/\\tau}\\right), \\quad I(t) = \\frac{V_0}{R}e^{-t/\\tau}, \\quad \\tau = R_{\\text{eq}}C$' },
        { name: 'RC Discharging & Half-Life', expr: '$q(t) = q_0 e^{-t/\\tau}, \\quad t_{1/2} = \\tau\\ln 2 \\approx 0.693\\,RC$' },
        { name: 'General Heat Dissipated', expr: '$H = W_{\\text{bat}} + U_{\\text{initial}} - U_{\\text{final}}, \\quad W_{\\text{bat}} = \\Delta Q \\cdot V$' }
      ],
      tricks: [
        'Star Trick: RC $t=0$ & $t=\\infty$ Rule — at $t=0^+$ replace every uncharged capacitor by a PLAIN WIRE; at $t=\\infty$ DELETE every capacitor branch. Solves 80% of JEE RC current questions without writing a single exponential!',
        'Star Trick: Equivalent Air-Gap Trick — any dielectric slab of thickness $t$ and constant $K$ simply shrinks its effective air thickness to $t_{\\text{eff}} = t/K$. Works even for multiple slabs or a metal slab ($t/\\infty = 0$)!',
        'Star Trick: Connected vs Disconnected Formula Check — Battery CONNECTED $\\implies$ use $U = \\frac{1}{2}CV^2$ ($V$ constant, so $U \\propto C$); Battery DISCONNECTED $\\implies$ use $U = \\frac{Q^2}{2C}$ ($Q$ constant, so $U \\propto 1/C$). Zero confusion!',
        'Star Trick: Multi-Plate Capacitor ($N$ parallel plates) — number every gap $1, 2, \\dots, N-1$ as individual capacitors $C_0 = \\frac{\\varepsilon_0 A}{d}$ connected between adjacent plate potentials, then reduce series/parallel!'
      ],
      pyqFocus: [
        'Battery Connected vs Disconnected Trap: ALWAYS underline this phrase in the question! Inserting a dielectric INCREASES stored energy ($KU$) if battery stays connected, but DECREASES it ($U/K$) if disconnected.',
        '50% Heat Loss Fact: When an uncharged capacitor is charged by a DC battery through ANY resistance $R$, battery does work $CV^2$, capacitor stores $\\frac{1}{2}CV^2$, and exactly $\\frac{1}{2}CV^2$ (50%) is ALWAYS lost as heat — independent of $R$!',
        'Force Factor of 2 Trap: Force between plates is $\\frac{Q^2}{2\\varepsilon_0 A}$, NOT $\\frac{Q^2}{\\varepsilon_0 A}$, because a plate does not exert force on itself.'
      ]
    },
    hi: {
      title: 'संधारित्र एवं RC परिपथ (Capacitors & RC Circuits)',
      tagline: 'परावैद्युत पट्टिका + ऊष्मा हानि + RC क्षणिक अवस्था = 1–2 पक्के सीधे सवाल!',
      topics: [
        {
          heading: '1. मानक ज्यामितियों की धारिता (Capacitance of Geometries)',
          points: [
            'परिभाषा: $C = \\frac{Q}{V}$ केवल ज्यामिति व माध्यम पर निर्भर है ($Q$ और $V$ से स्वतंत्र)।',
            'समानांतर प्लेट संधारित्र: $C = \\frac{\\varepsilon_0 A}{d}$, प्लेटों के बीच विद्युत क्षेत्र $E = \\frac{\\sigma}{\\varepsilon_0} = \\frac{V}{d}$।',
            'विलगित गोला: $C = 4\\pi\\varepsilon_0 R$। गोलीय संधारित्र ($a, b$ बाहरी भूसंपर्कित): $C = \\frac{4\\pi\\varepsilon_0 ab}{b - a}$। बेलनाकार: $C = \\frac{2\\pi\\varepsilon_0 L}{\\ln(b/a)}$।',
            'समानांतर प्लेटों के बीच आकर्षण बल: $F = \\frac{Q^2}{2\\varepsilon_0 A} = \\frac{1}{2}QE = \\frac{CV^2}{2d}$ ($1/2$ का गुणक क्योंकि एक प्लेट का क्षेत्र $\\frac{\\sigma}{2\\varepsilon_0}$ है!)।'
          ]
        },
        {
          heading: '2. संयोजन एवं परिपथ विश्लेषण (Combinations & Circuits)',
          points: [
            'श्रेणीक्रम (समान आवेश $Q$): $\\frac{1}{C_{\\text{eq}}} = \\frac{1}{C_1} + \\frac{1}{C_2} + \\dots$, विभव व्युत्क्रमानुपाती बँटता है: $V_1 = \\frac{C_2}{C_1 + C_2}V$।',
            'समानांतर (समान विभव $V$): $C_{\\text{eq}} = C_1 + C_2 + \\dots$, आवेश समानुपाती बँटता है: $Q_1 = \\frac{C_1}{C_1 + C_2}Q$।',
            'जटिल परिपथ में नोड विभव $x$ मानें और बैटरी से अलग हर विलगित प्लेट समूह (isolated island) पर आवेश संरक्षण ($\\sum q_i = 0$) लगाएँ।',
            'संतुलित व्हीटस्टोन सेतु ($\\frac{C_1}{C_2} = \\frac{C_3}{C_4}$) में बीच के संधारित्र पर आवेश शून्य होता है।'
          ]
        },
        {
          heading: '3. संचित ऊर्जा, बैटरी कार्य एवं आवेश पुनर्वितरण (Energy & Sharing)',
          points: [
            'संचित ऊर्जा: $U = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C} = \\frac{1}{2}QV$। ऊर्जा घनत्व: $u = \\frac{1}{2}\\varepsilon_0 E^2$ (परावैद्युत में $\\frac{1}{2}K\\varepsilon_0 E^2$)।',
            'बैटरी के $+\\text{ve}$ सिरे से $\\Delta Q$ आवेश देने में कार्य: $W_{\\text{bat}} = \\Delta Q \\cdot V$। परिपथ में ऊष्मा हानि: $H = W_{\\text{bat}} + U_i - U_f$।',
            'दो आवेशित संधारित्र ($C_1, V_1$) व ($C_2, V_2$) जोड़ने पर उभयनिष्ठ विभव: $V_c = \\frac{C_1 V_1 + C_2 V_2}{C_1 + C_2}$ (विपरीत ध्रुवता में $-$ चिह्न)।',
            'आवेश पुनर्वितरण में ऊष्मा हानि: $\\Delta H = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 - V_2)^2$ (विपरीत ध्रुवता में $(V_1 + V_2)^2$)।'
          ]
        },
        {
          heading: '4. संधारित्र में परावैद्युत (Dielectrics)',
          points: [
            'परावैद्युत ($K$) डालने पर प्रेरित बद्ध आवेश $q_b = q\\left(1 - \\frac{1}{K}\\right)$ और भीतर क्षेत्र घटकर $E = \\frac{E_0}{K}$ हो जाता है।',
            '$t$ मोटाई की परावैद्युत पट्टिका: $C = \\frac{\\varepsilon_0 A}{d - t + t/K}$। धातु/चालक पट्टिका ($K \\to \\infty$) के लिए: $C = \\frac{\\varepsilon_0 A}{d - t}$।',
            'एकाधिक पट्टिकाएँ: मोटाई के अनुदिश विभाजन $\\implies$ श्रेणीक्रम ($C = \\frac{\\varepsilon_0 A}{\\sum t_i/K_i}$); क्षेत्रफल के अनुदिश विभाजन $\\implies$ समानांतर ($C = \\frac{\\varepsilon_0}{d}\\sum K_i A_i$)।',
            'बैटरी जुड़ी रहे ($V$ नियत): $C \\to KC, Q \\to KQ, E \\to E, U \\to KU$। बैटरी हटाने पर ($Q$ नियत): $C \\to KC, V \\to V/K, E \\to E/K, U \\to U/K$।'
          ]
        },
        {
          heading: '5. RC आवेशन एवं निरावेशन परिपथ (RC Circuits)',
          points: [
            'काल नियतांक $\\tau = R_{\\text{eq}}C$, जहाँ $R_{\\text{eq}}$ सभी आदर्श बैटरियों को लघुपथित (short) करके संधारित्र के सिरों के बीच तुल्य प्रतिरोध है।',
            'आवेशन (Charging): $q(t) = q_0(1 - e^{-t/\\tau})$, $V_C(t) = V_0(1 - e^{-t/\\tau})$, $I(t) = I_0 e^{-t/\\tau}$। $t = \\tau$ पर $63.2\\%$ आवेशित होता है।',
            'निरावेशन (Discharging): $q(t) = q_0 e^{-t/\\tau}$, $I(t) = I_0 e^{-t/\\tau}$। $t = \\tau$ पर $36.8\\%$ शेष रहता है। अर्ध-आयु $t_{1/2} = \\tau\\ln 2 \\approx 0.693\\tau$।',
            'सीमा अवस्थाएँ: $t = 0^+$ पर अनावेशित संधारित्र लघुपथ (सीधा तार) और $t \\to \\infty$ (स्थायी अवस्था) पर खुला परिपथ (शून्य धारा) बन जाता है।'
          ]
        }
      ],
      formulas: [
        { name: 'मानक धारिताएँ', expr: '$C_{\\text{pp}} = \\frac{\\varepsilon_0 A}{d}, \\quad C_{\\text{sph}} = \\frac{4\\pi\\varepsilon_0 ab}{b - a}, \\quad C_{\\text{cyl}} = \\frac{2\\pi\\varepsilon_0 L}{\\ln(b/a)}$' },
        { name: 'प्लेटों के बीच आकर्षण बल', expr: '$F = \\frac{Q^2}{2\\varepsilon_0 A} = \\frac{1}{2}QE = \\frac{CV^2}{2d}$' },
        { name: 'संचित ऊर्जा व ऊर्जा घनत्व', expr: '$U = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C} = \\frac{1}{2}QV, \\quad u = \\frac{1}{2}K\\varepsilon_0 E^2$' },
        { name: 'उभयनिष्ठ विभव व ऊष्मा हानि', expr: '$V_c = \\frac{C_1 V_1 \\pm C_2 V_2}{C_1 + C_2}, \\quad \\Delta H = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 \\mp V_2)^2$' },
        { name: 'परावैद्युत पट्टिका व प्रेरित आवेश', expr: '$C = \\frac{\\varepsilon_0 A}{d - t + t/K}, \\quad q_b = q\\left(1 - \\frac{1}{K}\\right)$' },
        { name: 'परावैद्युत श्रेणी व समानांतर विभाजन', expr: '$C_{\\text{ser}} = \\frac{\\varepsilon_0 A}{\\frac{t_1}{K_1} + \\frac{t_2}{K_2}}, \\quad C_{\\text{par}} = \\frac{\\varepsilon_0}{d}(K_1 A_1 + K_2 A_2)$' },
        { name: 'RC आवेशन समीकरण', expr: '$q(t) = q_0\\left(1 - e^{-t/\\tau}\\right), \\quad I(t) = \\frac{V_0}{R}e^{-t/\\tau}, \\quad \\tau = R_{\\text{eq}}C$' },
        { name: 'RC निरावेशन व अर्ध-आयु', expr: '$q(t) = q_0 e^{-t/\\tau}, \\quad t_{1/2} = \\tau\\ln 2 \\approx 0.693\\,RC$' },
        { name: 'व्यापक ऊष्मा हानि', expr: '$H = W_{\\text{bat}} + U_{\\text{initial}} - U_{\\text{final}}, \\quad W_{\\text{bat}} = \\Delta Q \\cdot V$' }
      ],
      tricks: [
        'स्टार ट्रिक: RC का $t=0$ व $t=\\infty$ नियम — $t=0^+$ पर अनावेशित संधारित्र को सीधा तार मान लें और $t=\\infty$ पर संधारित्र शाखा हटा दें। JEE के 80% RC धारा सवाल बिना $e^{-t/\\tau}$ के हल हो जाते हैं!',
        'स्टार ट्रिक: तुल्य वायु-अंतराल ट्रिक — $t$ मोटाई व $K$ परावैद्युतांक की पट्टिका प्रभावी वायु दूरी को $t/K$ बना देती है। धातु पट्टिका में $t/\\infty = 0$!',
        'स्टार ट्रिक: बैटरी जुड़ी बनाम हटी — बैटरी जुड़ी हो ($V$ नियत) तो $U = \\frac{1}{2}CV^2$ ($U \\propto C$) देखें; बैटरी हटी हो ($Q$ नियत) तो $U = \\frac{Q^2}{2C}$ ($U \\propto 1/C$) देखें। कभी भ्रम नहीं होगा!',
        'स्टार ट्रिक: बहु-प्लेट संधारित्र ($N$ प्लेटें) — हर खाली स्थान $1, 2, \\dots, N-1$ को एक संधारित्र $C_0 = \\frac{\\varepsilon_0 A}{d}$ मानकर पास की प्लेटों के विभव के बीच जोड़ें और श्रेणी/समानांतर हल करें!'
      ],
      pyqFocus: [
        'बैटरी जुड़ी/हटी का जाल: प्रश्न में इस शब्द को जरूर रेखांकित करें! परावैद्युत डालने पर बैटरी जुड़ी होने से ऊर्जा बढ़ती ($KU$) है, जबकि हटी होने से घटती ($U/K$) है।',
        '50% ऊष्मा हानि तथ्य: किसी भी प्रतिरोध $R$ के जरिए अनावेशित संधारित्र को DC बैटरी से आवेशित करने पर बैटरी कार्य $CV^2$ का ठीक $50\\%$ ($\\frac{1}{2}CV^2$) हमेशा ऊष्मा में नष्ट होता है ($R$ से स्वतंत्र!)।',
        'बल में $2$ का गुणक: प्लेटों के बीच बल $\\frac{Q^2}{2\\varepsilon_0 A}$ होता है, $\\frac{Q^2}{\\varepsilon_0 A}$ नहीं, क्योंकि प्लेट स्वयं पर बल नहीं लगाती।'
      ]
    }
  },

  // =========================================================================
  // 6. CURRENT ELECTRICITY
  // =========================================================================
  {
    chapterId: 'phy-current',
    subject: 'physics',
    weight: 1,
    readTime: '7 min',
    teacherStyle: 'Manzil 2027 · Physics (Saleem Sir / Rajwant Sir style)',
    youtubeQuery: 'Manzil 2027 Current Electricity JEE Wallah',
    diagrams: ['phy-wheatstone'],
    en: {
      title: 'Current Electricity',
      tagline: 'Easiest 2–3 Qs in JEE Main! Master Nodal Analysis, Meter Bridge & Galvanometer conversions.',
      topics: [
        {
          heading: '1. Drift Velocity & Microscopic Ohm\'s Law',
          points: [
            'Current $I = \\frac{dq}{dt} = neAv_d$, where drift velocity $v_d = \\frac{eE\\tau}{m}$ (typically $\\sim 10^{-4}\\text{ m/s}$!) and mobility $\\mu = \\frac{v_d}{E} = \\frac{e\\tau}{m}$.',
            'Microscopic Ohm\'s Law: $\\vec{J} = \\sigma\\vec{E}$ where $J = \\frac{I}{A}$ and resistivity $\\rho = \\frac{1}{\\sigma} = \\frac{m}{ne^2\\tau}$.',
            'Temperature effect: $R_T = R_0(1 + \\alpha\\Delta T)$. In metals, $T \\uparrow \\implies \\tau \\downarrow \\implies \\rho \\uparrow$ ($\\alpha > 0$). In semiconductors, $n \\uparrow$ exponentially $\\implies \\rho \\downarrow$ ($\\alpha < 0$).',
            'Alloys like Manganin/Constantan have very small $\\alpha \\approx 0$, so they are used for standard resistors and meter-bridge wires.'
          ]
        },
        {
          heading: '2. Resistance, Wire Stretching & Equivalent Networks',
          points: [
            'Resistance $R = \\rho\\frac{l}{A}$. If a wire is stretched keeping volume $V = Al$ constant: $R = \\rho\\frac{l^2}{V} = \\rho\\frac{V}{A^2} \\implies R \\propto l^2 \\propto \\frac{1}{A^2} \\propto \\frac{1}{r^4}$.',
            'Series: $R_{\\text{eq}} = \\sum R_i$ (same $I$, $V \\propto R$). Parallel: $\\frac{1}{R_{\\text{eq}}} = \\sum \\frac{1}{R_i}$ (same $V$, $I \\propto \\frac{1}{R}$).',
            'Symmetry shortcuts for complex resistor networks: (1) Mirror symmetry ($\\perp$ to $AB$) — points on symmetry plane have equal potential; (2) Folding symmetry (along $AB$) — overlapping branches are in parallel.',
            'Balanced Wheatstone Bridge: if $\\frac{P}{Q} = \\frac{R}{S}$, middle branch carries ZERO current and can be removed or shorted.'
          ]
        },
        {
          heading: '3. Kirchhoff\'s Laws, Cells & Power',
          points: [
            'KCL ($\\sum I = 0$ at any junction) $\\equiv$ Conservation of Charge. KVL ($\\sum \\Delta V = 0$ around any closed loop) $\\equiv$ Conservation of Energy.',
            'Cell Terminal Voltage: Discharging $V = E - Ir$; Charging $V = E + Ir$; Open circuit ($I=0$) $V = E$. Short-circuit current $I_{\\text{sc}} = E/r$.',
            'Cells in Parallel (different EMFs): $E_{\\text{eq}} = \\frac{\\sum (E_i/r_i)}{\\sum (1/r_i)}$ and $\\frac{1}{r_{\\text{eq}}} = \\sum \\frac{1}{r_i}$ (use $-E_i$ if polarity is reversed).',
            'Power & Maximum Power Transfer: $P = VI = I^2R = \\frac{V^2}{R}$. Power in external load $R$ is maximum when $R = r_{\\text{int}}$, giving $P_{\\max} = \\frac{E^2}{4r}$ at $50\\%$ efficiency.'
          ]
        },
        {
          heading: '4. Electrical Measuring Instruments',
          points: [
            'Galvanometer ($G$, full-scale current $I_g$) to Ammeter (range $I$): connect a LOW shunt resistance $S = \\frac{I_g G}{I - I_g}$ in PARALLEL. Net resistance $R_A = \\frac{GS}{G+S} < S$.',
            'Galvanometer to Voltmeter (range $V$): connect a HIGH resistance $R = \\frac{V}{I_g} - G$ in SERIES. Net resistance $R_V = G + R$.',
            'Ideal Ammeter has $R_A = 0$ (connected in series); Ideal Voltmeter has $R_V = \\infty$ (connected in parallel).',
            'Non-ideal meter reading error: simply treat the ammeter as resistor $R_A$ and voltmeter as resistor $R_V$ in the circuit and compute the actual current/voltage across it.'
          ]
        },
        {
          heading: '5. Meter Bridge & Bulb Rating Circuits',
          points: [
            'Meter Bridge (100 cm uniform wire, Wheatstone principle): at null point $l$ cm from left, $\\frac{R}{S} = \\frac{l}{100 - l}$. Maximum precision is at $l = 50\\text{ cm}$.',
            'With end corrections $\\alpha, \\beta$ (in cm) at the two ends: $\\frac{R}{S} = \\frac{l + \\alpha}{(100 - l) + \\beta}$.',
            'Bulb Rating ($P_0, V_0$): Filament resistance $R = \\frac{V_0^2}{P_0}$ (higher wattage = LOWER resistance!).',
            'Brightness = Actual Power consumed: in SERIES ($P = I^2R \\propto R$), LOWER wattage bulb glows brighter; in PARALLEL ($P = V^2/R \\propto 1/R$), HIGHER wattage bulb glows brighter.'
          ]
        }
      ],
      formulas: [
        { name: 'Drift Velocity & Resistivity', expr: '$I = neAv_d, \\quad v_d = \\frac{eE\\tau}{m}, \\quad \\rho = \\frac{m}{ne^2\\tau}, \\quad \\vec{J} = \\sigma\\vec{E}$' },
        { name: 'Wire Stretching (Constant Volume)', expr: '$R = \\rho\\frac{l}{A} \\implies R \\propto l^2 \\propto \\frac{1}{A^2} \\propto \\frac{1}{r^4}$' },
        { name: 'Temperature Dependence of Resistance', expr: '$R_T = R_0(1 + \\alpha\\Delta T), \\quad \\alpha_{\\text{eq,ser}} = \\frac{R_1\\alpha_1 + R_2\\alpha_2}{R_1 + R_2}$' },
        { name: 'Terminal Voltage & Parallel Cells', expr: '$V = E \\mp Ir, \\quad E_{\\text{eq}} = \\frac{\\sum (E_i/r_i)}{\\sum (1/r_i)}, \\quad \\frac{1}{r_{\\text{eq}}} = \\sum \\frac{1}{r_i}$' },
        { name: 'Joule Heating & Maximum Power', expr: '$P = I^2R = \\frac{V^2}{R}, \\quad P_{\\max} = \\frac{E^2}{4r} \\text{ at } R = r$' },
        { name: 'Galvanometer to Ammeter (Shunt)', expr: '$S = \\frac{I_g G}{I - I_g} = \\frac{G}{n - 1} \\quad \\left(n = \\frac{I}{I_g}\\right)$' },
        { name: 'Galvanometer to Voltmeter (Series)', expr: '$R = \\frac{V}{I_g} - G = (n - 1)G \\quad \\left(n = \\frac{V}{I_g G}\\right)$' },
        { name: 'Wheatstone & Meter Bridge', expr: '$\\frac{P}{Q} = \\frac{R}{S}, \\quad \\frac{R}{S} = \\frac{l}{100 - l}$' },
        { name: 'Bulb Resistance & Series/Parallel Power', expr: '$R_b = \\frac{V_0^2}{P_0}, \\quad \\frac{1}{P_{\\text{ser}}} = \\frac{1}{P_1} + \\frac{1}{P_2}, \\quad P_{\\text{par}} = P_1 + P_2$' },
        { name: 'Current & Voltage Divider', expr: '$I_1 = \\frac{R_2}{R_1 + R_2}I, \\quad V_1 = \\frac{R_1}{R_1 + R_2}V$' }
      ],
      tricks: [
        'Star Trick: Nodal (Point-Potential) Method beats KVL loops 10-to-1! Pick one reference node as $0\\text{ V}$, mark unknown node as $x$, write $\\sum \\frac{x - V_i}{R_i} = 0$, and solve in ONE linear equation.',
        'Star Trick: Small vs Large Wire Stretching — for small % change ($< 5\\%$), use $\\frac{\\Delta R}{R} \\approx 2\\frac{\\Delta l}{l} \\approx -4\\frac{\\Delta r}{r}$. For large % change (e.g., $+100\\%$ length), ALWAYS use exact ratio $\\frac{R_2}{R_1} = \\left(\\frac{l_2}{l_1}\\right)^2$!',
        'Star Trick: Ammeter/Voltmeter $n$-Factor Shortcut — to increase ammeter range $n$ times, put $S = \\frac{G}{n-1}$ in parallel; to increase voltmeter range $n$ times, put $R = (n-1)G$ in series!',
        'Star Trick: Bulb Fusing Check — in series, the LOWER wattage bulb has higher $R$ and drops MORE voltage, so it blows first if supply exceeds rating. Check actual $I_{\\text{circuit}} > I_{\\text{rated}} = \\frac{P_0}{V_0}$!'
      ],
      pyqFocus: [
        'Charging Cell Trap: While discharging $V = E - Ir$, but if a stronger battery forces current INTO the positive terminal (charging), $V = E + Ir > E$!',
        'Stretching Approximation Trap: If length increases by $10\\%$, $l_2 = 1.1 l_1 \\implies R_2 = 1.21 R_1$ ($21\\%$ increase, NOT $20\\%$). Never use $2\\Delta l/l$ when change is $\\ge 10\\%$!',
        'NTA Favorite: Meter bridge null point shifts when an unknown resistance is shunted in parallel, or when $R$ and $S$ are interchanged ($l$ becomes $100 - l$).'
      ]
    },
    hi: {
      title: 'विद्युत धारा (Current Electricity)',
      tagline: 'JEE Main के सबसे आसान 2–3 सवाल! नोडल विधि, मीटर सेतु व गैल्वेनोमीटर रूपांतरण पक्का करें।',
      topics: [
        {
          heading: '1. अपवाह वेग एवं सूक्ष्म ओम नियम (Drift Velocity & Ohm\'s Law)',
          points: [
            'विद्युत धारा $I = \\frac{dq}{dt} = neAv_d$, जहाँ अपवाह वेग $v_d = \\frac{eE\\tau}{m}$ ($\\sim 10^{-4}\\text{ m/s}$) तथा गतिशीलता $\\mu = \\frac{v_d}{E} = \\frac{e\\tau}{m}$।',
            'सूक्ष्म ओम नियम: $\\vec{J} = \\sigma\\vec{E}$, जहाँ $J = \\frac{I}{A}$ और प्रतिरोधकता $\\rho = \\frac{1}{\\sigma} = \\frac{m}{ne^2\\tau}$।',
            'ताप प्रभाव: $R_T = R_0(1 + \\alpha\\Delta T)$। धातुओं में $T \\uparrow \\implies \\tau \\downarrow \\implies \\rho \\uparrow$ ($\\alpha > 0$); अर्धचालकों में $n$ तेजी से बढ़ता है $\\implies \\rho \\downarrow$ ($\\alpha < 0$)।',
            'मैंगनिन व कॉन्स्टेंटन मिश्रधातुओं का $\\alpha \\approx 0$ होता है, इसलिए मानक प्रतिरोध व मीटर-सेतु तार इन्हीं के बनते हैं।'
          ]
        },
        {
          heading: '2. प्रतिरोध, तार खींचना एवं तुल्य परिपथ (Resistance & Symmetry)',
          points: [
            'प्रतिरोध $R = \\rho\\frac{l}{A}$। नियत आयतन $V = Al$ पर तार खींचने से: $R = \\rho\\frac{l^2}{V} \\implies R \\propto l^2 \\propto \\frac{1}{A^2} \\propto \\frac{1}{r^4}$।',
            'श्रेणीक्रम: $R_{\\text{eq}} = \\sum R_i$ (समान $I$, $V \\propto R$)। समानांतर: $\\frac{1}{R_{\\text{eq}}} = \\sum \\frac{1}{R_i}$ (समान $V$, $I \\propto \\frac{1}{R}$)।',
            'जटिल परिपथ में सममिति (Symmetry): (1) दर्पण सममिति ($AB$ के लंबवत समतल पर समान विभव); (2) फोल्डिंग सममिति ($AB$ के अनुदिश समानांतर शाखाएँ)।',
            'संतुलित व्हीटस्टोन सेतु: $\\frac{P}{Q} = \\frac{R}{S}$ होने पर बीच की शाखा में धारा शून्य होती है।'
          ]
        },
        {
          heading: '3. किरचॉफ के नियम, सेल एवं विद्युत शक्ति (KCL/KVL, Cells & Power)',
          points: [
            'KCL ($\\sum I = 0$) $=$ आवेश संरक्षण। KVL ($\\sum \\Delta V = 0$) $=$ ऊर्जा संरक्षण।',
            'सेल का टर्मिनल विभवांतर: निरावेशन में $V = E - Ir$; आवेशन में $V = E + Ir$; खुले परिपथ में $V = E$। लघुपथ धारा $I_{\\text{sc}} = E/r$।',
            'समानांतर सेल (भिन्न EMF): $E_{\\text{eq}} = \\frac{\\sum (E_i/r_i)}{\\sum (1/r_i)}$ तथा $\\frac{1}{r_{\\text{eq}}} = \\sum \\frac{1}{r_i}$ (उल्टी ध्रुवता में $-E_i$)।',
            'अधिकतम शक्ति स्थानांतरण प्रमेय: बाह्य लोड $R$ में शक्ति $P = I^2R = \\frac{V^2}{R}$ तब अधिकतम होती है जब $R = r_{\\text{int}}$, मान $P_{\\max} = \\frac{E^2}{4r}$ (दक्षता $50\\%$)।'
          ]
        },
        {
          heading: '4. विद्युत मापन यंत्र (Measuring Instruments)',
          points: [
            'गैल्वेनोमीटर ($G, I_g$) से अमीटर (परास $I$): समानांतर में निम्न शंट प्रतिरोध $S = \\frac{I_g G}{I - I_g}$ जोड़ें। कुल प्रतिरोध $R_A = \\frac{GS}{G+S} < S$।',
            'गैल्वेनोमीटर से वोल्टमीटर (परास $V$): श्रेणीक्रम में उच्च प्रतिरोध $R = \\frac{V}{I_g} - G$ जोड़ें। कुल प्रतिरोध $R_V = G + R$।',
            'आदर्श अमीटर का $R_A = 0$ (श्रेणी में जुड़ता है); आदर्श वोल्टमीटर का $R_V = \\infty$ (समानांतर में जुड़ता है)।',
            'अनादर्श मीटर के पाठ्यांक में अमीटर को $R_A$ और वोल्टमीटर को $R_V$ प्रतिरोध मानकर वास्तविक धारा/वोल्टेज निकालें।'
          ]
        },
        {
          heading: '5. मीटर सेतु एवं बल्ब परिपथ (Meter Bridge & Bulbs)',
          points: [
            'मीटर सेतु (100 cm एकसमान तार): शून्य विक्षेप बिंदु $l$ cm पर $\\frac{R}{S} = \\frac{l}{100 - l}$। सर्वाधिक शुद्धता $l = 50\\text{ cm}$ पर होती है।',
            'अंत्य त्रुटियों $\\alpha, \\beta$ सहित: $\\frac{R}{S} = \\frac{l + \\alpha}{(100 - l) + \\beta}$।',
            'बल्ब रेटिंग ($P_0, V_0$): तंतु का प्रतिरोध $R = \\frac{V_0^2}{P_0}$ (अधिक वाट $=$ कम प्रतिरोध!)।',
            'चमक $=$ वास्तविक खपत शक्ति: श्रेणीक्रम ($P = I^2R \\propto R$) में कम वाट का बल्ब तेज जलता है; समानांतर ($P = V^2/R \\propto 1/R$) में अधिक वाट का बल्ब तेज जलता है।'
          ]
        }
      ],
      formulas: [
        { name: 'अपवाह वेग व प्रतिरोधकता', expr: '$I = neAv_d, \\quad v_d = \\frac{eE\\tau}{m}, \\quad \\rho = \\frac{m}{ne^2\\tau}, \\quad \\vec{J} = \\sigma\\vec{E}$' },
        { name: 'तार खींचना (नियत आयतन)', expr: '$R = \\rho\\frac{l}{A} \\implies R \\propto l^2 \\propto \\frac{1}{A^2} \\propto \\frac{1}{r^4}$' },
        { name: 'प्रतिरोध पर ताप प्रभाव', expr: '$R_T = R_0(1 + \\alpha\\Delta T), \\quad \\alpha_{\\text{eq,ser}} = \\frac{R_1\\alpha_1 + R_2\\alpha_2}{R_1 + R_2}$' },
        { name: 'टर्मिनल विभव व समानांतर सेल', expr: '$V = E \\mp Ir, \\quad E_{\\text{eq}} = \\frac{\\sum (E_i/r_i)}{\\sum (1/r_i)}, \\quad \\frac{1}{r_{\\text{eq}}} = \\sum \\frac{1}{r_i}$' },
        { name: 'जूल ऊष्मन व अधिकतम शक्ति', expr: '$P = I^2R = \\frac{V^2}{R}, \\quad P_{\\max} = \\frac{E^2}{4r} \\text{ जब } R = r$' },
        { name: 'गैल्वेनोमीटर से अमीटर (शंट)', expr: '$S = \\frac{I_g G}{I - I_g} = \\frac{G}{n - 1} \\quad \\left(n = \\frac{I}{I_g}\\right)$' },
        { name: 'गैल्वेनोमीटर से वोल्टमीटर', expr: '$R = \\frac{V}{I_g} - G = (n - 1)G \\quad \\left(n = \\frac{V}{I_g G}\\right)$' },
        { name: 'व्हीटस्टोन व मीटर सेतु', expr: '$\\frac{P}{Q} = \\frac{R}{S}, \\quad \\frac{R}{S} = \\frac{l}{100 - l}$' },
        { name: 'बल्ब प्रतिरोध व संयोजन शक्ति', expr: '$R_b = \\frac{V_0^2}{P_0}, \\quad \\frac{1}{P_{\\text{ser}}} = \\frac{1}{P_1} + \\frac{1}{P_2}, \\quad P_{\\text{par}} = P_1 + P_2$' },
        { name: 'धारा व वोल्टेज विभाजक', expr: '$I_1 = \\frac{R_2}{R_1 + R_2}I, \\quad V_1 = \\frac{R_1}{R_1 + R_2}V$' }
      ],
      tricks: [
        'स्टार ट्रिक: नोडल (बिंदु-विभव) विधि KVL लूप से 10 गुना तेज है! एक बिंदु को $0\\text{ V}$ मानें, अज्ञात संधि को $x$ मानकर एक समीकरण $\\sum \\frac{x - V_i}{R_i} = 0$ लिखें और तुरंत उत्तर पाएँ।',
        'स्टार ट्रिक: छोटा बनाम बड़ा तार खिंचाव — छोटे बदलाव ($< 5\\%$) के लिए $\\frac{\\Delta R}{R} \\approx 2\\frac{\\Delta l}{l} \\approx -4\\frac{\\Delta r}{r}$, लेकिन बड़े बदलाव (जैसे $+100\\%$ लंबाई) में हमेशा सटीक $\\frac{R_2}{R_1} = \\left(\\frac{l_2}{l_1}\\right)^2$ लगाएँ!',
        'स्टार ट्रिक: $n$-गुना परास शॉर्टकट — अमीटर परास $n$ गुना करने हेतु समानांतर शंट $S = \\frac{G}{n-1}$; वोल्टमीटर परास $n$ गुना करने हेतु श्रेणी प्रतिरोध $R = (n-1)G$!',
        'स्टार ट्रिक: बल्ब फ्यूज होने की जाँच — श्रेणीक्रम में कम वाट वाले बल्ब का प्रतिरोध अधिक होने से उस पर अधिक वोल्टेज गिरता है और वही पहले फ्यूज होता है ($I > I_{\\text{rated}} = P_0/V_0$)।'
      ],
      pyqFocus: [
        'सेल आवेशन जाल: निरावेशन में $V = E - Ir$, पर यदि दूसरी बड़ी बैटरी इसके धन सिरे में धारा भेजे (चार्जिंग) तो $V = E + Ir > E$ होता है!',
        'खिंचाव सन्निकटन जाल: लंबाई $10\\%$ बढ़ने पर $l_2 = 1.1 l_1 \\implies R_2 = 1.21 R_1$ ($21\\%$ वृद्धि, $20\\%$ नहीं!)। $\\ge 10\\%$ पर कभी रेखीय सन्निकटन न लगाएँ।',
        'NTA पसंदीदा पैटर्न: मीटर सेतु में $S$ के समानांतर शंट जोड़ने पर शून्य बिंदु का खिसकना या $R$ व $S$ आपस में बदलने पर $l \\to 100 - l$ होना।'
      ]
    }
  },

  // =========================================================================
  // 7. MOVING CHARGES & MAGNETISM
  // =========================================================================
  {
    chapterId: 'phy-magnetism',
    subject: 'physics',
    weight: 1,
    readTime: '7 min',
    teacherStyle: 'Manzil 2027 · Physics (Saleem Sir / Rajwant Sir style)',
    youtubeQuery: 'Manzil 2027 Moving Charges Magnetism JEE Wallah',
    diagrams: [],
    en: {
      title: 'Moving Charges & Magnetism',
      tagline: 'Super high-yield 2 Qs/shift: Biot-Savart shapes, Lorentz trajectories, forces & dipoles.',
      topics: [
        {
          heading: '1. Biot-Savart Law & Standard Magnetic Fields',
          points: [
            'Biot-Savart Law: $d\\vec{B} = \\frac{\\mu_0}{4\\pi}\\frac{I(d\\vec{l}\\times\\vec{r})}{r^3}$, where $\\frac{\\mu_0}{4\\pi} = 10^{-7}\\text{ T}\\cdot\\text{m/A}$. Moving point charge: $\\vec{B} = \\frac{\\mu_0}{4\\pi}\\frac{q(\\vec{v}\\times\\vec{r})}{r^3}$.',
            'Finite straight wire at perpendicular distance $d$: $B = \\frac{\\mu_0 I}{4\\pi d}(\\sin\\theta_1 + \\sin\\theta_2)$. Infinite wire: $B = \\frac{\\mu_0 I}{2\\pi d}$; Semi-infinite (end point): $B = \\frac{\\mu_0 I}{4\\pi d}$.',
            'Circular arc subtending angle $\\theta$ (radians) at center: $B = \\frac{\\mu_0 I\\theta}{4\\pi R}$. Full circular coil ($N$ turns): $B_{\\text{center}} = \\frac{\\mu_0 NI}{2R}$.',
            'Axis of circular loop at distance $x$: $B = \\frac{\\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}$. For $x \\gg R$, $B \\approx \\frac{\\mu_0}{4\\pi}\\frac{2M}{x^3}$ (acts like a magnetic dipole!).'
          ]
        },
        {
          heading: '2. Ampere\'s Circuital Law, Solenoid & Cylindrical Wire',
          points: [
            'Ampere\'s Law: $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{enclosed}}$. Best for symmetric currents (long cylinder, solenoid, toroid, infinite sheet).',
            'Long Solenoid ($n = N/L$ turns/m): Inside $B = \\mu_0 n I$ (uniform); at the exact end $B_{\\text{end}} = \\frac{1}{2}\\mu_0 n I$. Toroid of mean radius $r$: $B = \\frac{\\mu_0 N I}{2\\pi r}$.',
            'Thick Cylindrical Wire (radius $R$, uniform current $I$): Inside ($r < R$): $B = \\frac{\\mu_0 I r}{2\\pi R^2} \\propto r$; Outside ($r \\ge R$): $B = \\frac{\\mu_0 I}{2\\pi r} \\propto \\frac{1}{r}$. Hollow pipe: $B_{\\text{in}} = 0$.',
            'Infinite current sheet (surface current per unit width $K$): $B = \\frac{\\mu_0 K}{2}$ (uniform, independent of distance).'
          ]
        },
        {
          heading: '3. Lorentz Force & Trajectory of Charged Particles',
          points: [
            'Lorentz Force: $\\vec{F} = q\\vec{E} + q(\\vec{v}\\times\\vec{B})$. Magnetic force $\\vec{F}_m \\perp \\vec{v}$, so it does ZERO work and NEVER changes speed or kinetic energy!',
            'Circular motion ($\\vec{v} \\perp \\vec{B}$): Radius $R = \\frac{mv}{qB} = \\frac{p}{qB} = \\frac{\\sqrt{2mK}}{qB} = \\frac{\\sqrt{2mqV}}{qB}$. Time period $T = \\frac{2\\pi m}{qB}$ (independent of $v$ and $R$!).',
            'Helical path ($\\vec{v}$ at angle $\\theta$ to $\\vec{B}$): Radius $R = \\frac{mv\\sin\\theta}{qB}$, Time period $T = \\frac{2\\pi m}{qB}$, Pitch $p = (v\\cos\\theta)\\cdot T = \\frac{2\\pi mv\\cos\\theta}{qB}$.',
            'Velocity Selector (crossed $\\vec{E} \\perp \\vec{B}$): undeflected speed $v = \\frac{E}{B}$. Cyclotron resonance frequency: $f = \\frac{qB}{2\\pi m}$.'
          ]
        },
        {
          heading: '4. Magnetic Force on Currents & Parallel Wires',
          points: [
            'Force on any current-carrying wire in uniform $\\vec{B}$: $\\vec{F} = I(\\vec{L}_{\\text{eff}}\\times\\vec{B})$, where $\\vec{L}_{\\text{eff}}$ is the straight displacement vector from entry to exit.',
            'Net magnetic force on ANY closed current loop in a uniform magnetic field is ALWAYS ZERO ($\\vec{L}_{\\text{eff}} = 0$).',
            'Force per unit length between two long parallel wires: $\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}$. Currents in SAME direction ATTRACT; OPPOSITE directions REPEL.'
          ]
        },
        {
          heading: '5. Magnetic Dipole, Torque & Moving Coil Galvanometer',
          points: [
            'Magnetic Dipole Moment of a current loop: $\\vec{M} = N I \\vec{A}$ (direction by right-hand curl rule).',
            'In uniform $\\vec{B}$: Torque $\\vec{\\tau} = \\vec{M}\\times\\vec{B}$ ($\\tau = NIAB\\sin\\theta$, where $\\theta$ is angle between $\\vec{A}$ and $\\vec{B}$), Potential Energy $U = -\\vec{M}\\cdot\\vec{B}$.',
            'Gyromagnetic Ratio for any uniformly charged body ($q, m$) rotating with angular momentum $L$: $\\frac{M}{L} = \\frac{q}{2m}$ (independent of shape!).',
            'Moving Coil Galvanometer (radial magnetic field): $NIAB = C\\theta$. Current sensitivity $S_I = \\frac{\\theta}{I} = \\frac{NAB}{C}$; Voltage sensitivity $S_V = \\frac{\\theta}{V} = \\frac{NAB}{CR}$.'
          ]
        }
      ],
      formulas: [
        { name: 'Straight Wire & Circular Arc', expr: '$B_{\\text{wire}} = \\frac{\\mu_0 I}{4\\pi d}(\\sin\\theta_1 + \\sin\\theta_2), \\quad B_{\\text{arc}} = \\frac{\\mu_0 I\\theta}{4\\pi R}$' },
        { name: 'Circular Loop Axis & Solenoid', expr: '$B_{\\text{axis}} = \\frac{\\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}, \\quad B_{\\text{sol}} = \\mu_0 n I$' },
        { name: 'Ampere\'s Law & Solid Wire', expr: '$\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{in}}, \\quad B_{\\text{in}} = \\frac{\\mu_0 I r}{2\\pi R^2}, \\quad B_{\\text{out}} = \\frac{\\mu_0 I}{2\\pi r}$' },
        { name: 'Lorentz Force & Velocity Selector', expr: '$\\vec{F} = q(\\vec{E} + \\vec{v}\\times\\vec{B}), \\quad v_{\\text{undeflected}} = \\frac{E}{B}$' },
        { name: 'Circular Motion Radius & Period', expr: '$R = \\frac{mv}{qB} = \\frac{\\sqrt{2mK}}{qB} = \\frac{\\sqrt{2mqV}}{qB}, \\quad T = \\frac{2\\pi m}{qB}$' },
        { name: 'Helical Path Radius & Pitch', expr: '$R = \\frac{mv\\sin\\theta}{qB}, \\quad p = \\frac{2\\pi m v\\cos\\theta}{qB}$' },
        { name: 'Force on Wire & Parallel Conductors', expr: '$\\vec{F} = I(\\vec{L}_{\\text{eff}}\\times\\vec{B}), \\quad \\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}$' },
        { name: 'Magnetic Dipole Torque & Energy', expr: '$\\vec{M} = N I \\vec{A}, \\quad \\vec{\\tau} = \\vec{M}\\times\\vec{B}, \\quad U = -\\vec{M}\\cdot\\vec{B}$' },
        { name: 'Gyromagnetic Ratio (Spinning Charge)', expr: '$\\frac{M}{L} = \\frac{q}{2m} \\implies M = \\frac{q}{2m} I_{\\text{mom}}\\omega$' },
        { name: 'Moving Coil Galvanometer', expr: '$NIAB = C\\theta, \\quad S_I = \\frac{NAB}{C}, \\quad S_V = \\frac{NAB}{CR}$' }
      ],
      tricks: [
        'Star Trick: Displacement Vector Shortcut — for ANY bizarre zig-zag or semicircular wire in uniform $\\vec{B}$, ignore its shape! Replace it by a single straight vector $\\vec{L}_{\\text{eff}}$ from start to end and apply $\\vec{F} = I(\\vec{L}_{\\text{eff}}\\times\\vec{B})$.',
        'Star Trick: Gyromagnetic Ratio $\\frac{M}{L} = \\frac{q}{2m}$ — need magnetic moment of a spinning ring, disc, or solid sphere? Just plug $L = I_{\\text{mom}}\\omega$: disc ($\\frac{1}{2}mR^2\\omega$) $\\implies M = \\frac{1}{4}q\\omega R^2$; solid sphere ($\\frac{2}{5}mR^2\\omega$) $\\implies M = \\frac{1}{5}q\\omega R^2$!',
        'Star Trick: Proton ($p$), Deuteron ($d$), Alpha ($\\alpha$) Radius Ratios — Same $K$: $R \\propto \\frac{\\sqrt{m}}{q} \\implies R_p : R_d : R_\\alpha = 1 : \\sqrt{2} : 1$! Same accelerating voltage $V$: $R \\propto \\sqrt{\\frac{m}{q}} \\implies 1 : \\sqrt{2} : \\sqrt{2}$!',
        'Star Trick: Magnetic Field Slab Deflection — if a charge enters a uniform $B$-slab of width $d$ perpendicularly: if $d < R$, deflection angle satisfies $\\sin\\theta = \\frac{d}{R}$; if $d \\ge R$, it executes a semicircle and exits back ($180^\\circ$ deflection)!'
      ],
      pyqFocus: [
        'Solenoid End Trap: Inside a long solenoid $B = \\mu_0 n I$, but AT EITHER END $B = \\frac{1}{2}\\mu_0 n I$ (half!). Always read whether the point is at the center or the end.',
        'Galvanometer Sensitivity Trap: Doubling the number of turns $N$ doubles current sensitivity $S_I = \\frac{NAB}{C}$, but wire resistance $R$ also doubles, so voltage sensitivity $S_V = \\frac{NAB}{CR}$ remains UNCHANGED!',
        'Angle $\\theta$ in Torque Trap: In $\\tau = NIAB\\sin\\theta$, $\\theta$ is the angle between area vector $\\vec{A}$ and $\\vec{B}$. If the question gives angle $\\alpha$ with the PLANE of the coil, use $\\tau = NIAB\\cos\\alpha$!'
      ]
    },
    hi: {
      title: 'गतिमान आवेश एवं चुंबकत्व (Moving Charges & Magnetism)',
      tagline: 'हर शिफ्ट में 2 पक्के सवाल: बायो-सावर्त आकृतियाँ, लॉरेंट्ज़ पथ, बल व चुंबकीय द्विध्रुव।',
      topics: [
        {
          heading: '1. बायो-सावर्त नियम एवं मानक चुंबकीय क्षेत्र (Biot-Savart Law)',
          points: [
            'बायो-सावर्त नियम: $d\\vec{B} = \\frac{\\mu_0}{4\\pi}\\frac{I(d\\vec{l}\\times\\vec{r})}{r^3}$ ($\\frac{\\mu_0}{4\\pi} = 10^{-7}\\text{ T}\\cdot\\text{m/A}$)। गतिमान आवेश के लिए $\\vec{B} = \\frac{\\mu_0}{4\\pi}\\frac{q(\\vec{v}\\times\\vec{r})}{r^3}$।',
            'सीधे तार से लंबवत दूरी $d$ पर: $B = \\frac{\\mu_0 I}{4\\pi d}(\\sin\\theta_1 + \\sin\\theta_2)$। अनंत तार: $\\frac{\\mu_0 I}{2\\pi d}$; अर्ध-अनंत (सिरे पर): $\\frac{\\mu_0 I}{4\\pi d}$।',
            'केंद्र पर $\\theta$ (रेडियन) कोण बनाने वाला वृत्ताकार चाप: $B = \\frac{\\mu_0 I\\theta}{4\\pi R}$। पूर्ण कुंडली ($N$ फेरे): $B_{\\text{center}} = \\frac{\\mu_0 NI}{2R}$।',
            'वृत्ताकार लूप की अक्ष पर दूरी $x$ पर: $B = \\frac{\\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}$। $x \\gg R$ पर $B \\approx \\frac{\\mu_0}{4\\pi}\\frac{2M}{x^3}$।'
          ]
        },
        {
          heading: '2. ऐम्पियर परिपथीय नियम, परिनालिका एवं बेलनाकार तार (Ampere\'s Law)',
          points: [
            'ऐम्पियर का नियम: $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{enclosed}}$। सममित धाराओं (बेलन, परिनालिका, टोरॉइड, अनंत चादर) के लिए सर्वोत्तम।',
            'लंबी परिनालिका ($n = N/L$ फेरे/m): भीतर $B = \\mu_0 n I$ (एकसमान); सिरे पर $B_{\\text{end}} = \\frac{1}{2}\\mu_0 n I$। टोरॉइड: $B = \\frac{\\mu_0 N I}{2\\pi r}$।',
            'मोटा बेलनाकार तार (त्रिज्या $R$, धारा $I$): भीतर ($r < R$) $B = \\frac{\\mu_0 I r}{2\\pi R^2} \\propto r$; बाहर ($r \\ge R$) $B = \\frac{\\mu_0 I}{2\\pi r} \\propto \\frac{1}{r}$। खोखले पाइप के भीतर $B = 0$।',
            'अनंत धारा चादर (प्रति एकांक चौड़ाई धारा $K$): $B = \\frac{\\mu_0 K}{2}$ (दूरी से स्वतंत्र एकसमान क्षेत्र)।'
          ]
        },
        {
          heading: '3. लॉरेंट्ज़ बल एवं आवेशित कण की गति (Lorentz Force & Motion)',
          points: [
            'लॉरेंट्ज़ बल: $\\vec{F} = q\\vec{E} + q(\\vec{v}\\times\\vec{B})$। चुंबकीय बल $\\vec{F}_m \\perp \\vec{v}$ होने से यह शून्य कार्य करता है — चाल व गतिज ऊर्जा कभी नहीं बदलती!',
            'वृत्तीय गति ($\\vec{v} \\perp \\vec{B}$): त्रिज्या $R = \\frac{mv}{qB} = \\frac{\\sqrt{2mK}}{qB} = \\frac{\\sqrt{2mqV}}{qB}$। आवर्तकाल $T = \\frac{2\\pi m}{qB}$ ($v$ और $R$ से स्वतंत्र!)।',
            'कुंडलिनी (Helical) पथ ($\\vec{v}$ व $\\vec{B}$ के बीच कोण $\\theta$): $R = \\frac{mv\\sin\\theta}{qB}$, $T = \\frac{2\\pi m}{qB}$, चूड़ी अंतराल (Pitch) $p = (v\\cos\\theta)T = \\frac{2\\pi mv\\cos\\theta}{qB}$।',
            'वेग चयनक (Velocity Selector, $\\vec{E} \\perp \\vec{B}$): अविचलित चाल $v = \\frac{E}{B}$। साइक्लोट्रॉन आवृत्ति: $f = \\frac{qB}{2\\pi m}$।'
          ]
        },
        {
          heading: '4. धारावाही चालक पर बल एवं समानांतर तार (Force on Currents)',
          points: [
            'एकसमान $\\vec{B}$ में किसी भी धारावाही तार पर बल: $\\vec{F} = I(\\vec{L}_{\\text{eff}}\\times\\vec{B})$, जहाँ $\\vec{L}_{\\text{eff}}$ प्रारंभ से अंत तक सीधा विस्थापन सदिश है।',
            'एकसमान चुंबकीय क्षेत्र में किसी भी बंद धारा लूप पर कुल चुंबकीय बल सदैव शून्य होता है ($\\vec{L}_{\\text{eff}} = 0$)।',
            'दो समानांतर तारों के बीच प्रति एकांक लंबाई बल: $\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}$। समान दिशा की धाराएँ आकर्षित करती हैं; विपरीत धाराएँ प्रतिकर्षित करती हैं।'
          ]
        },
        {
          heading: '5. चुंबकीय द्विध्रुव, बल आघूर्ण एवं चल-कुंडली गैल्वेनोमीटर',
          points: [
            'धारा लूप का चुंबकीय द्विध्रुव आघूर्ण: $\\vec{M} = N I \\vec{A}$ (दाएँ हाथ के नियम से दिशा)।',
            'एकसमान $\\vec{B}$ में: बल आघूर्ण $\\vec{\\tau} = \\vec{M}\\times\\vec{B}$ ($\\tau = NIAB\\sin\\theta$, जहाँ $\\theta$, $\\vec{A}$ व $\\vec{B}$ का कोण है), स्थितिज ऊर्जा $U = -\\vec{M}\\cdot\\vec{B}$।',
            'घूर्णन करते एकसमान आवेशित पिंड ($q, m$) का जाइरोमैग्नेटिक अनुपात: $\\frac{M}{L} = \\frac{q}{2m}$ (आकृति से स्वतंत्र!)।',
            'चल-कुंडली गैल्वेनोमीटर (त्रिज्यीय क्षेत्र): $NIAB = C\\theta$। धारा सुग्राहिता $S_I = \\frac{NAB}{C}$; वोल्टेज सुग्राहिता $S_V = \\frac{NAB}{CR}$।'
          ]
        }
      ],
      formulas: [
        { name: 'सीधा तार व वृत्ताकार चाप', expr: '$B_{\\text{wire}} = \\frac{\\mu_0 I}{4\\pi d}(\\sin\\theta_1 + \\sin\\theta_2), \\quad B_{\\text{arc}} = \\frac{\\mu_0 I\\theta}{4\\pi R}$' },
        { name: 'वृत्ताकार लूप अक्ष व परिनालिका', expr: '$B_{\\text{axis}} = \\frac{\\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}, \\quad B_{\\text{sol}} = \\mu_0 n I$' },
        { name: 'ऐम्पियर नियम व ठोस तार', expr: '$\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{in}}, \\quad B_{\\text{in}} = \\frac{\\mu_0 I r}{2\\pi R^2}, \\quad B_{\\text{out}} = \\frac{\\mu_0 I}{2\\pi r}$' },
        { name: 'लॉरेंट्ज़ बल व वेग चयनक', expr: '$\\vec{F} = q(\\vec{E} + \\vec{v}\\times\\vec{B}), \\quad v_{\\text{undeflected}} = \\frac{E}{B}$' },
        { name: 'वृत्तीय पथ त्रिज्या व आवर्तकाल', expr: '$R = \\frac{mv}{qB} = \\frac{\\sqrt{2mK}}{qB} = \\frac{\\sqrt{2mqV}}{qB}, \\quad T = \\frac{2\\pi m}{qB}$' },
        { name: 'कुंडलिनी पथ त्रिज्या व पिच', expr: '$R = \\frac{mv\\sin\\theta}{qB}, \\quad p = \\frac{2\\pi m v\\cos\\theta}{qB}$' },
        { name: 'धारावाही तार व समानांतर तारों पर बल', expr: '$\\vec{F} = I(\\vec{L}_{\\text{eff}}\\times\\vec{B}), \\quad \\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}$' },
        { name: 'चुंबकीय द्विध्रुव आघूर्ण व ऊर्जा', expr: '$\\vec{M} = N I \\vec{A}, \\quad \\vec{\\tau} = \\vec{M}\\times\\vec{B}, \\quad U = -\\vec{M}\\cdot\\vec{B}$' },
        { name: 'जाइरोमैग्नेटिक अनुपात (घूर्णन आवेश)', expr: '$\\frac{M}{L} = \\frac{q}{2m} \\implies M = \\frac{q}{2m} I_{\\text{mom}}\\omega$' },
        { name: 'चल-कुंडली गैल्वेनोमीटर', expr: '$NIAB = C\\theta, \\quad S_I = \\frac{NAB}{C}, \\quad S_V = \\frac{NAB}{CR}$' }
      ],
      tricks: [
        'स्टार ट्रिक: विस्थापन सदिश शॉर्टकट — एकसमान $\\vec{B}$ में किसी भी टेढ़े-मेढ़े या अर्धवृत्ताकार तार की आकृति भूल जाएँ! प्रारंभ से अंत तक सीधा सदिश $\\vec{L}_{\\text{eff}}$ खींचें और $\\vec{F} = I(\\vec{L}_{\\text{eff}}\\times\\vec{B})$ लगाएँ।',
        'स्टार ट्रिक: जाइरोमैग्नेटिक अनुपात $\\frac{M}{L} = \\frac{q}{2m}$ — घूमती चकती ($L = \\frac{1}{2}mR^2\\omega$) का $M = \\frac{1}{4}q\\omega R^2$; ठोस गोले ($L = \\frac{2}{5}mR^2\\omega$) का $M = \\frac{1}{5}q\\omega R^2$ — सीधे 2 सेकंड में!',
        'स्टार ट्रिक: प्रोटॉन ($p$), ड्यूटेरॉन ($d$), अल्फा ($\\alpha$) त्रिज्या अनुपात — समान $K$ पर $R \\propto \\frac{\\sqrt{m}}{q} \\implies 1 : \\sqrt{2} : 1$; समान विभवांतर $V$ पर $R \\propto \\sqrt{\\frac{m}{q}} \\implies 1 : \\sqrt{2} : \\sqrt{2}$!',
        'स्टार ट्रिक: चुंबकीय पट्टी में विक्षेपण — यदि कण $d$ चौड़ाई के एकसमान $B$-क्षेत्र में लंबवत प्रवेश करे: $d < R$ पर विचलन कोण $\\sin\\theta = \\frac{d}{R}$; और $d \\ge R$ पर वह अर्धवृत्त बनाकर $180^\\circ$ वापस लौट जाता है!'
      ],
      pyqFocus: [
        'परिनालिका के सिरे का जाल: लंबी परिनालिका के भीतर $B = \\mu_0 n I$, लेकिन सिरे पर ठीक आधा $B = \\frac{1}{2}\\mu_0 n I$ होता है — केंद्र या सिरा ध्यान से पढ़ें।',
        'गैल्वेनोमीटर सुग्राहिता जाल: फेरों की संख्या $N$ दोगुनी करने पर धारा सुग्राहिता $S_I = \\frac{NAB}{C}$ दोगुनी होती है, लेकिन तार का प्रतिरोध $R$ भी दोगुना हो जाता है इसलिए वोल्टेज सुग्राहिता $S_V = \\frac{NAB}{CR}$ अपरिवर्तित रहती है!',
        'कोण $\\theta$ का जाल: $\\tau = NIAB\\sin\\theta$ में $\\theta$ क्षेत्रफल सदिश $\\vec{A}$ व $\\vec{B}$ के बीच का कोण है। यदि कुंडली के तल (plane) से कोण $\\alpha$ दिया हो तो $\\tau = NIAB\\cos\\alpha$ लगाएँ!'
      ]
    }
  }
];
