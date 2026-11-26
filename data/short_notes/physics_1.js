// PW JEE Wallah Manzil 2027 One-Shot Style Short Notes — Physics Part 1 (Mechanics)
// Chapters 1 to 8: Units & Dimensions through Properties of Solids & Fluids (Bilingual EN + HI)

export const SHORT_NOTES_PHY_1 = [
  // ==================== 1. UNITS, DIMENSIONS & ERRORS ====================
  {
    chapterId: 'phy-units',
    subject: 'physics',
    weight: 1,
    readTime: '7 min',
    teacherStyle: 'Manzil 2027 · Physics (Saleem Sir / Rahul Sir style)',
    youtubeQuery: 'Manzil 2027 Units and Dimensions JEE Wallah',
    diagrams: ['phy-vernier'],
    en: {
      title: 'Units, Dimensions & Errors',
      tagline: 'Guaranteed 4–8 marks every shift — dimensional homogeneity, error propagation & Vernier/Screw gauge.',
      topics: [
        {
          heading: '1. Fundamental Quantities & Dimensional Analysis',
          points: [
            '7 SI base quantities: Mass $[M]$, Length $[L]$, Time $[T]$, Current $[A]$, Temperature $[K]$, Amount of substance $[\\text{mol}]$, Luminous intensity $[\\text{cd}]$. Plane angle (rad) and solid angle (sr) are supplementary dimensionless units.',
            'Principle of Homogeneity: Only quantities with the exact same dimensions can be added, subtracted, or equated. Arguments of $\\sin$, $\\cos$, $\\log$, $e^x$ are always dimensionless $[M^0L^0T^0]$.',
            'Unit Conversion: $n_1 u_1 = n_2 u_2 \\implies n_2 = n_1 \\left(\\frac{M_1}{M_2}\\right)^a \\left(\\frac{L_1}{L_2}\\right)^b \\left(\\frac{T_1}{T_2}\\right)^c$.',
            'Limitations: Cannot find dimensionless numerical constants (like $\\frac{1}{2}$, $2\\pi$), cannot handle sums of terms ($s = ut + \\frac{1}{2}at^2$), and fails when more than 3 independent variables govern a mechanical relation.'
          ]
        },
        {
          heading: '2. High-Yield Dimensional Formulas for JEE Main',
          points: [
            'Mechanics: Force $[MLT^{-2}]$, Energy/Work/Torque $[ML^2T^{-2}]$, Power $[ML^2T^{-3}]$, Pressure/Stress/Modulus $[ML^{-1}T^{-2}]$, Surface Tension $[MT^{-2}]$, Coefficient of Viscosity $\\eta = [ML^{-1}T^{-1}]$.',
            'Gravitation & Thermal: Universal constant $G = [M^{-1}L^3T^{-2}]$, Stefan constant $\\sigma = [MT^{-3}K^{-4}]$, Boltzmann constant $k_B = [ML^2T^{-2}K^{-1}]$, Thermal conductivity $K = [MLT^{-3}K^{-1}]$.',
            'Electromagnetism: Charge $[AT]$, Potential $V = [ML^2T^{-3}A^{-1}]$, Resistance $R = [ML^2T^{-3}A^{-2}]$, Capacitance $C = [M^{-1}L^{-2}T^4A^2]$, Inductance $L = [ML^2T^{-2}A^{-2}]$.',
            'EM Constants: Magnetic field $B = [MT^{-2}A^{-1}]$, Permittivity $\\varepsilon_0 = [M^{-1}L^{-3}T^4A^2]$, Permeability $\\mu_0 = [MLT^{-2}A^{-2}]$, Planck constant $h = [ML^2T^{-1}]$ (same as angular momentum).'
          ]
        },
        {
          heading: '3. Significant Figures & Rounding-Off',
          points: [
            'All non-zero digits and zeros between non-zero digits are significant. Trailing zeros after a decimal point are significant ($2.300$ has 4 SF); trailing zeros without a decimal point are NOT ($2300$ has 2 SF).',
            'Leading zeros are never significant ($0.00450$ has 3 SF). Changing units or powers of 10 never alters the number of significant figures.',
            'Addition/Subtraction: Round result to the least number of decimal places. Multiplication/Division: Round result to the least number of significant figures.',
            'Rounding digit $5$: If followed by non-zero, round up; if exact $5$, round to the nearest even digit ($2.35 \\to 2.4$, $2.25 \\to 2.2$).'
          ]
        },
        {
          heading: '4. Errors & Propagation of Uncertainties',
          points: [
            'Mean value $\\bar{a} = \\frac{1}{n}\\sum a_i$; Mean absolute error $\\Delta a_{\\text{mean}} = \\frac{1}{n}\\sum |a_i - \\bar{a}|$; Relative error $= \\frac{\\Delta a}{a}$; Percentage error $= \\frac{\\Delta a}{a}\\times 100\\%$.',
            'Addition/Subtraction ($Z = A \\pm B$): Absolute errors ALWAYS add: $\\Delta Z = \\Delta A + \\Delta B$.',
            'Multiplication/Division/Powers ($Z = \\frac{A^p B^q}{C^r}$): Relative errors add with absolute magnitudes of exponents: $\\frac{\\Delta Z}{Z} = |p|\\frac{\\Delta A}{A} + |q|\\frac{\\Delta B}{B} + |r|\\frac{\\Delta C}{C}$.',
            'If least count is not explicitly stated, take the uncertainty as $1$ unit in the last displayed decimal place (e.g., $2.45\\text{ cm} \\implies \\Delta x = 0.01\\text{ cm}$).'
          ]
        },
        {
          heading: '5. Vernier Calipers & Screw Gauge',
          points: [
            'Vernier Calipers Least Count: $\\text{LC} = 1\\text{ MSD} - 1\\text{ VSD}$. If $N\\text{ VSD} = (N-1)\\text{ MSD}$, then $\\text{LC} = \\frac{1\\text{ MSD}}{N}$.',
            'Vernier Reading: $\\text{Measured} = \\text{MSR} + (\\text{VSR} \\times \\text{LC})$. True Reading $= \\text{Measured} - (\\text{Zero Error with sign})$.',
            'Screw Gauge: $\\text{Pitch} = \\frac{\\text{Distance moved}}{\\text{No. of rotations}}$; $\\text{LC} = \\frac{\\text{Pitch}}{\\text{Total CSD}}$.',
            'Zero Error Sign: Positive zero error (zero of Vernier is right of main zero, or circular zero is below reference line) is SUBTRACTED; negative zero error is ADDED.'
          ]
        }
      ],
      formulas: [
        { name: 'Unit Conversion', expr: '$n_2 = n_1 \\left(\\frac{M_1}{M_2}\\right)^a \\left(\\frac{L_1}{L_2}\\right)^b \\left(\\frac{T_1}{T_2}\\right)^c$' },
        { name: 'Speed of Light Identity', expr: '$c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} = \\frac{E}{B} = [LT^{-1}]$' },
        { name: 'Time Constants Trio', expr: '$[RC] = \\left[\\frac{L}{R}\\right] = [\\sqrt{LC}] = [T]$' },
        { name: 'Energy Density & Pressure', expr: '$\\left[\\frac{1}{2}\\varepsilon_0 E^2\\right] = \\left[\\frac{B^2}{2\\mu_0}\\right] = [\\text{Pressure}] = [ML^{-1}T^{-2}]$' },
        { name: 'Error in Sum/Difference', expr: '$Z = A \\pm B \\implies \\Delta Z = \\Delta A + \\Delta B$' },
        { name: 'Error in Power Formula', expr: '$Z = \\frac{A^p B^q}{C^r} \\implies \\frac{\\Delta Z}{Z} = |p|\\frac{\\Delta A}{A} + |q|\\frac{\\Delta B}{B} + |r|\\frac{\\Delta C}{C}$' },
        { name: 'General Vernier LC', expr: '$\\text{LC} = 1\\text{ MSD} - 1\\text{ VSD} = \\left(1 - \\frac{m}{n}\\right)\\text{MSD}$' },
        { name: 'Screw Gauge LC', expr: '$\\text{LC} = \\frac{\\text{Pitch}}{\\text{Number of circular scale divisions}}$' },
        { name: 'True Instrument Reading', expr: '$\\text{True Reading} = \\text{MSR} + (\\text{Coinciding div} \\times \\text{LC}) - (\\text{Zero Error})$' }
      ],
      tricks: [
        'Star Trick — Instant EM Dimensions: Never memorize $\\varepsilon_0, \\mu_0, R, L, C$ raw! Derive in 5 sec using $E = \\frac{1}{2}CV^2 = \\frac{1}{2}LI^2 = I^2Rt$ and $c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = \\frac{E}{B}$.',
        'Star Trick — Time Constant Trio: Whenever you see $RC$, $L/R$, or $\\sqrt{LC}$ in a JEE Match-the-Column question, instantly tick $[T]$ without calculation!',
        'Star Trick — Option Elimination: In new-system dimension questions (e.g., taking $F, V, T$ as base units), plug $[F]=[MLT^{-2}], [V]=[LT^{-1}]$ into the options — faster than solving 3 linear equations.',
        'Star Trick — Zero Error Mnemonic: "P-S" (Positive Subtract) and "N-A" (Negative Add). Always subtract zero error algebraically with its sign!'
      ],
      pyqFocus: [
        'NTA loves Match-the-Column on identical dimensions: $(h, L_{\\text{ang}})$, $(P, \\frac{1}{2}\\varepsilon_0 E^2, \\frac{B^2}{2\\mu_0}, Y)$, $(\\text{Torque}, \\text{Work})$, $(\\text{Impulse}, \\text{Momentum})$.',
        'Classic Trap in Percentage Error: For $g = \\frac{4\\pi^2 l}{T^2}$, students subtract $2\\frac{\\Delta T}{T}$ instead of adding! Maximum error ALWAYS adds all terms: $\\frac{\\Delta g}{g} = \\frac{\\Delta l}{l} + 2\\frac{\\Delta T}{T}$.',
        'Non-standard Vernier PYQ: NTA frequently sets $n\\text{ VSD} = (n-2)\\text{ MSD}$ or $(n+1)\\text{ MSD}$. Always use the fundamental formula $\\text{LC} = |1\\text{ MSD} - 1\\text{ VSD}|$, never blindly apply $\\frac{\\text{MSD}}{N}$.'
      ]
    },
    hi: {
      title: 'मात्रक, विमाएँ एवं त्रुटियाँ (Units, Dimensions & Errors)',
      tagline: 'हर शिफ्ट में पक्के 4–8 अंक — विमीय विश्लेषण, त्रुटि संचरण और वर्नियर/स्क्रू गेज।',
      topics: [
        {
          heading: '1. मूल राशियाँ एवं विमीय विश्लेषण (Dimensional Analysis)',
          points: [
            '7 SI मूल राशियाँ: द्रव्यमान $[M]$, लंबाई $[L]$, समय $[T]$, विद्युत धारा $[A]$, ताप $[K]$, पदार्थ की मात्रा $[\\text{mol}]$, ज्योति तीव्रता $[\\text{cd}]$। समतल कोण (rad) व घन कोण (sr) पूरक विमाहीन मात्रक हैं।',
            'विमीय समांगता का सिद्धांत (Homogeneity): केवल समान विमा वाली राशियाँ ही जोड़ी, घटाई या बराबर की जा सकती हैं। $\\sin$, $\\cos$, $\\log$, $e^x$ के कोणांक सदैव विमाहीन $[M^0L^0T^0]$ होते हैं।',
            'मात्रक रूपांतरण: $n_1 u_1 = n_2 u_2 \\implies n_2 = n_1 \\left(\\frac{M_1}{M_2}\\right)^a \\left(\\frac{L_1}{L_2}\\right)^b \\left(\\frac{T_1}{T_2}\\right)^c$।',
            'सीमाएँ: विमाहीन नियतांक ($\\frac{1}{2}, 2\\pi$) ज्ञात नहीं कर सकते, योगफल वाले सूत्र ($s = ut + \\frac{1}{2}at^2$) नहीं बना सकते, तथा यांत्रिकी में 3 से अधिक स्वतंत्र चरों पर यह विधि विफल हो जाती है।'
          ]
        },
        {
          heading: '2. JEE Main के लिए सर्वाधिक उपयोगी विमीय सूत्र',
          points: [
            'यांत्रिकी: बल $[MLT^{-2}]$, ऊर्जा/कार्य/बल-आघूर्ण $[ML^2T^{-2}]$, शक्ति $[ML^2T^{-3}]$, दाब/प्रतिबल/प्रत्यास्थता गुणांक $[ML^{-1}T^{-2}]$, पृष्ठ तनाव $[MT^{-2}]$, श्यानता गुणांक $\\eta = [ML^{-1}T^{-1}]$।',
            'गुरुत्वाकर्षण एवं ऊष्मा: सार्वत्रिक नियतांक $G = [M^{-1}L^3T^{-2}]$, स्टीफन नियतांक $\\sigma = [MT^{-3}K^{-4}]$, बोल्ट्ज़मैन नियतांक $k_B = [ML^2T^{-2}K^{-1}]$, ऊष्मा चालकता $K = [MLT^{-3}K^{-1}]$।',
            'विद्युतचुंबकत्व: आवेश $[AT]$, विभव $V = [ML^2T^{-3}A^{-1}]$, प्रतिरोध $R = [ML^2T^{-3}A^{-2}]$, धारिता $C = [M^{-1}L^{-2}T^4A^2]$, प्रेरकत्व $L = [ML^2T^{-2}A^{-2}]$।',
            'EM नियतांक: चुंबकीय क्षेत्र $B = [MT^{-2}A^{-1}]$, विद्युतशीलता $\\varepsilon_0 = [M^{-1}L^{-3}T^4A^2]$, चुंबकशीलता $\\mu_0 = [MLT^{-2}A^{-2}]$, प्लांक नियतांक $h = [ML^2T^{-1}]$ (कोणीय संवेग के समान)।'
          ]
        },
        {
          heading: '3. सार्थक अंक एवं पूर्णांकन (Significant Figures)',
          points: [
            'सभी अशून्य अंक और अशून्य अंकों के बीच के शून्य सार्थक होते हैं। दशमलव के बाद अंत के शून्य सार्थक हैं ($2.300$ में 4 SF), किंतु बिना दशमलव वाले अंत के शून्य सार्थक नहीं ($2300$ में 2 SF)।',
            'प्रारंभिक शून्य कभी सार्थक नहीं होते ($0.00450$ में 3 SF)। मात्रक या 10 की घात बदलने से सार्थक अंक नहीं बदलते।',
            'जोड़/घटाव में उत्तर को न्यूनतम दशमलव स्थानों तक और गुणा/भाग में न्यूनतम सार्थक अंकों तक पूर्णांकित करते हैं।',
            'अंक $5$ का पूर्णांकन: यदि 5 के बाद अशून्य अंक हो तो बढ़ाएँ; यदि ठीक 5 हो तो निकटतम सम (even) अंक पर पूर्णांकित करें ($2.35 \\to 2.4$, $2.25 \\to 2.2$)।'
          ]
        },
        {
          heading: '4. त्रुटियाँ एवं त्रुटि संचरण (Error Propagation)',
          points: [
            'माध्य मान $\\bar{a} = \\frac{1}{n}\\sum a_i$; माध्य निरपेक्ष त्रुटि $\\Delta a_{\\text{mean}} = \\frac{1}{n}\\sum |a_i - \\bar{a}|$; आपेक्षिक त्रुटि $= \\frac{\\Delta a}{a}$; प्रतिशत त्रुटि $= \\frac{\\Delta a}{a}\\times 100\\%$।',
            'योग/अंतर ($Z = A \\pm B$): निरपेक्ष त्रुटियाँ हमेशा जुड़ती हैं: $\\Delta Z = \\Delta A + \\Delta B$।',
            'गुणा/भाग/घात ($Z = \\frac{A^p B^q}{C^r}$): घातों के परिमाण के साथ आपेक्षिक त्रुटियाँ जुड़ती हैं: $\\frac{\\Delta Z}{Z} = |p|\\frac{\\Delta A}{A} + |q|\\frac{\\Delta B}{B} + |r|\\frac{\\Delta C}{C}$।',
            'यदि अल्पतमांक न दिया हो, तो अंतिम दशमलव स्थान पर $1$ इकाई त्रुटि मानें (जैसे $2.45\\text{ cm} \\implies \\Delta x = 0.01\\text{ cm}$)।'
          ]
        },
        {
          heading: '5. वर्नियर कैलिपर्स एवं स्क्रू गेज (Vernier & Screw Gauge)',
          points: [
            'वर्नियर अल्पतमांक (Least Count): $\\text{LC} = 1\\text{ MSD} - 1\\text{ VSD}$। यदि $N\\text{ VSD} = (N-1)\\text{ MSD}$, तो $\\text{LC} = \\frac{1\\text{ MSD}}{N}$।',
            'वर्नियर पाठ्यांक: $\\text{मापित मान} = \\text{MSR} + (\\text{VSR} \\times \\text{LC})$। सही पाठ्यांक $= \\text{मापित मान} - (\\text{चिह्न सहित शून्यांक त्रुटि})$।',
            'स्क्रू गेज: $\\text{पिच} = \\frac{\\text{तय दूरी}}{\\text{चक्करों की संख्या}}$; $\\text{LC} = \\frac{\\text{पिच}}{\\text{कुल वृत्तीय पैमाना भाग}}$।',
            'शून्यांक त्रुटि चिह्न: धनात्मक शून्यांक त्रुटि को घटाया जाता है और ऋणात्मक शून्यांक त्रुटि को जोड़ा जाता है।'
          ]
        }
      ],
      formulas: [
        { name: 'मात्रक रूपांतरण (Unit Conversion)', expr: '$n_2 = n_1 \\left(\\frac{M_1}{M_2}\\right)^a \\left(\\frac{L_1}{L_2}\\right)^b \\left(\\frac{T_1}{T_2}\\right)^c$' },
        { name: 'प्रकाश की चाल संबंध (Speed of Light)', expr: '$c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} = \\frac{E}{B} = [LT^{-1}]$' },
        { name: 'समय नियतांक त्रयी (Time Constants)', expr: '$[RC] = \\left[\\frac{L}{R}\\right] = [\\sqrt{LC}] = [T]$' },
        { name: 'ऊर्जा घनत्व व दाब (Energy Density)', expr: '$\\left[\\frac{1}{2}\\varepsilon_0 E^2\\right] = \\left[\\frac{B^2}{2\\mu_0}\\right] = [\\text{Pressure}] = [ML^{-1}T^{-2}]$' },
        { name: 'योग/अंतर में त्रुटि (Sum/Diff Error)', expr: '$Z = A \\pm B \\implies \\Delta Z = \\Delta A + \\Delta B$' },
        { name: 'घात सूत्र में त्रुटि (Power Rule Error)', expr: '$Z = \\frac{A^p B^q}{C^r} \\implies \\frac{\\Delta Z}{Z} = |p|\\frac{\\Delta A}{A} + |q|\\frac{\\Delta B}{B} + |r|\\frac{\\Delta C}{C}$' },
        { name: 'व्यापक वर्नियर अल्पतमांक (Vernier LC)', expr: '$\\text{LC} = 1\\text{ MSD} - 1\\text{ VSD} = \\left(1 - \\frac{m}{n}\\right)\\text{MSD}$' },
        { name: 'स्क्रू गेज अल्पतमांक (Screw Gauge LC)', expr: '$\\text{LC} = \\frac{\\text{Pitch}}{\\text{Number of circular scale divisions}}$' },
        { name: 'सही पाठ्यांक (True Reading)', expr: '$\\text{True Reading} = \\text{MSR} + (\\text{Coinciding div} \\times \\text{LC}) - (\\text{Zero Error})$' }
      ],
      tricks: [
        'स्टार ट्रिक — तुरंत EM विमाएँ: $\\varepsilon_0, \\mu_0, R, L, C$ को रटें नहीं! $E = \\frac{1}{2}CV^2 = \\frac{1}{2}LI^2 = I^2Rt$ और $c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = \\frac{E}{B}$ से 5 सेकंड में निकालें।',
        'स्टार ट्रिक — समय नियतांक त्रयी: JEE मिलान प्रश्न में जहाँ भी $RC$, $L/R$, या $\\sqrt{LC}$ दिखे, बिना हल किए सीधे $[T]$ टिक करें!',
        'स्टार ट्रिक — विकल्प विलोपन: जब $F, V, T$ को मूल मात्रक मानकर विमा पूछी जाए, तो समीकरण हल करने के बजाय विकल्पों में $[F]=[MLT^{-2}], [V]=[LT^{-1}]$ रखकर जाँचें।',
        'स्टार ट्रिक — शून्यांक त्रुटि मंत्र: "धनात्मक घटाओ, ऋणात्मक जोड़ो" — सदैव चिह्न सहित शून्यांक त्रुटि को मापित मान में से घटाएँ!'
      ],
      pyqFocus: [
        'NTA बार-बार समान विमा वाले जोड़ों का मिलान पूछता है: $(h, L_{\\text{ang}})$, $(P, \\frac{1}{2}\\varepsilon_0 E^2, \\frac{B^2}{2\\mu_0}, Y)$, (बल-आघूर्ण, कार्य), (आवेग, संवेग)।',
        'प्रतिशत त्रुटि का क्लासिक जाल: $g = \\frac{4\\pi^2 l}{T^2}$ में छात्र $2\\frac{\\Delta T}{T}$ घटाने की गलती करते हैं। अधिकतम त्रुटि में सभी पद जुड़ते हैं: $\\frac{\\Delta g}{g} = \\frac{\\Delta l}{l} + 2\\frac{\\Delta T}{T}$।',
        'गैर-मानक वर्नियर PYQ: NTA अक्सर $n\\text{ VSD} = (n-2)\\text{ MSD}$ देता है। कभी सीधे $\\frac{\\text{MSD}}{N}$ न लगाएँ, हमेशा मूल सूत्र $\\text{LC} = |1\\text{ MSD} - 1\\text{ VSD}|$ प्रयोग करें।'
      ]
    }
  },

  // ==================== 2. KINEMATICS (1D, 2D & RELATIVE) ====================
  {
    chapterId: 'phy-kinematics',
    subject: 'physics',
    weight: 2,
    readTime: '9 min',
    teacherStyle: 'Manzil 2027 · Physics (Saleem Sir / Rahul Sir style)',
    youtubeQuery: 'Manzil 2027 Kinematics One Shot JEE Wallah',
    diagrams: ['phy-vt-graph', 'phy-projectile'],
    en: {
      title: 'Kinematics (1D, 2D & Relative)',
      tagline: 'Calculus motion, graph conversions, projectile shortcuts & river-rain relative problems.',
      topics: [
        {
          heading: '1. 1D Motion, Average Quantities & Calculus',
          points: [
            'Distance $\\ge |\\text{Displacement}|$; equality holds only for unidirectional straight-line motion without reversal.',
            'Average speed $= \\frac{\\text{Total distance}}{\\text{Total time}}$. For equal distances at speeds $v_1, v_2$: $v_{\\text{avg}} = \\frac{2v_1 v_2}{v_1 + v_2}$ (harmonic mean). For equal times: $v_{\\text{avg}} = \\frac{v_1 + v_2}{2}$ (arithmetic mean).',
            'Instantaneous Calculus: $v = \\frac{dx}{dt}$, $a = \\frac{dv}{dt} = \\frac{d^2x}{dt^2} = v\\frac{dv}{dx}$. Integrate to go backwards: $\\Delta x = \\int v\\,dt$ and $\\Delta v = \\int a\\,dt$.',
            'Speed increases when $\\vec{v} \\cdot \\vec{a} > 0$ (same direction) and decreases when $\\vec{v} \\cdot \\vec{a} < 0$ (opposite direction).'
          ]
        },
        {
          heading: '2. Uniform Acceleration & Motion Under Gravity',
          points: [
            'Valid ONLY when $\\vec{a} = \\text{constant}$: $v = u + at$, $s = ut + \\frac{1}{2}at^2$, $v^2 = u^2 + 2as$, $s = \\left(\\frac{u+v}{2}\\right)t$.',
            'Displacement in the $n^{\\text{th}}$ second: $s_n = u + \\frac{a}{2}(2n - 1)$. Note: $s_n$ has dimensions of length (not velocity) because $\\Delta t = 1\\text{ s}$ is hidden inside.',
            'Free Fall from rest ($u = 0$): Distances covered in successive equal time intervals are in Galileo\'s odd-number ratio $1 : 3 : 5 : 7 : \\dots$.',
            'Vertical Throw upward with $u$: $H_{\\max} = \\frac{u^2}{2g}$, $T = \\frac{2u}{g}$. If air drag $a_d$ acts, $t_{\\text{ascent}} < t_{\\text{descent}}$ because $a_{\\text{up}} = g + a_d > a_{\\text{down}} = g - a_d$.'
          ]
        },
        {
          heading: '3. Kinematics Graphs ($x$-$t$, $v$-$t$, $a$-$t$)',
          points: [
            'Slope of $x$-$t$ graph gives velocity $v$; curvature ($d^2x/dt^2$) gives sign of acceleration (concave up $\\implies a > 0$, concave down $\\implies a < 0$).',
            'Slope of $v$-$t$ graph gives acceleration $a$. Signed area under $v$-$t$ gives displacement; sum of absolute areas $|\\text{Area}|$ gives total distance.',
            'Area under $a$-$t$ graph gives change in velocity $\\Delta v = v_f - v_i$. Area under $a$-$x$ graph gives $\\frac{v_f^2 - v_i^2}{2}$.',
            'Impossible graphs: Vertical line in $x$-$t$ or $v$-$t$ (infinite velocity/acceleration), double-valued $x(t)$ at one instant, or decreasing distance/speed-vs-time where distance falls.'
          ]
        },
        {
          heading: '4. Projectile Motion (Ground & Inclined Plane)',
          points: [
            'Resolve along horizontal ($a_x = 0, v_x = u\\cos\\theta = \\text{const}$) and vertical ($a_y = -g, v_y = u\\sin\\theta - gt$). At the top: $v = u\\cos\\theta$ and $\\vec{v} \\perp \\vec{a}$.',
            'Ground-to-ground: $T = \\frac{2u\\sin\\theta}{g}$, $H = \\frac{u^2\\sin^2\\theta}{2g}$, $R = \\frac{u^2\\sin 2\\theta}{g}$. Max range at $\\theta = 45^\\circ$ is $R_{\\max} = \\frac{u^2}{g}$.',
            'Equation of Trajectory: $y = x\\tan\\theta - \\frac{gx^2}{2u^2\\cos^2\\theta} = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)$ — super useful for finding $R$ and $\\theta$ directly!',
            'Inclined Plane (angle $\\beta$, launch at $\\alpha$ above incline): $T = \\frac{2u\\sin\\alpha}{g\\cos\\beta}$, $R_{\\text{up/down}} = \\frac{u^2}{g\\cos^2\\beta}[\\sin(2\\alpha \\pm \\beta) \\mp \\sin\\beta]$, $R_{\\max} = \\frac{u^2}{g(1 \\pm \\sin\\beta)}$.'
          ]
        },
        {
          heading: '5. Relative Motion (River-Boat & Rain-Man)',
          points: [
            'Relative vector rule: $\\vec{v}_{AB} = \\vec{v}_A - \\vec{v}_B$, $\\vec{a}_{AB} = \\vec{a}_A - \\vec{a}_B$. Two projectiles in air have $\\vec{a}_{AB} = 0$, so their relative path is always a straight line!',
            'River-Boat (width $d$, river speed $v_r$, swimmer speed in still water $v_{sr}$): Shortest time $t_{\\min} = \\frac{d}{v_{sr}}$ (head perpendicular to bank; drift $= v_r t_{\\min}$).',
            'Shortest path (zero drift, needs $v_{sr} > v_r$): Head upstream at $\\sin\\theta = \\frac{v_r}{v_{sr}}$ from perpendicular; time $t = \\frac{d}{\\sqrt{v_{sr}^2 - v_r^2}}$.',
            'Rain-Man: $\\vec{v}_{rm} = \\vec{v}_r - \\vec{v}_m$. Hold umbrella opposite to $\\vec{v}_{rm}$. Minimum distance between two uniform-velocity particles = perpendicular distance from one to the relative velocity line.'
          ]
        }
      ],
      formulas: [
        { name: 'Calculus Velocity & Accel.', expr: '$v = \\frac{dx}{dt}, \\quad a = \\frac{dv}{dt} = v\\frac{dv}{dx}$' },
        { name: 'Stopping Distance', expr: '$s_{\\text{stop}} = \\frac{u^2}{2a} \\propto u^2$' },
        { name: 'nth Second Displacement', expr: '$s_n = u + \\frac{a}{2}(2n - 1)$' },
        { name: 'Projectile Time & Height', expr: '$T = \\frac{2u\\sin\\theta}{g}, \\quad H = \\frac{u^2\\sin^2\\theta}{2g}$' },
        { name: 'Projectile Horizontal Range', expr: '$R = \\frac{u^2\\sin 2\\theta}{g} = \\frac{2u_x u_y}{g}$' },
        { name: 'Trajectory Equation', expr: '$y = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)$' },
        { name: 'Range–Height Golden Link', expr: '$R\\tan\\theta = 4H$' },
        { name: 'Inclined Plane Max Range', expr: '$R_{\\max} = \\frac{u^2}{g(1 \\pm \\sin\\beta)} \\text{ (+ up, - down)}$' },
        { name: 'River Shortest Time', expr: '$t_{\\min} = \\frac{d}{v_{sr}}, \\quad \\text{Drift} = v_r \\frac{d}{v_{sr}}$' },
        { name: 'River Zero-Drift Crossing', expr: '$\\sin\\theta = \\frac{v_r}{v_{sr}}, \\quad t = \\frac{d}{\\sqrt{v_{sr}^2 - v_r^2}}$' }
      ],
      tricks: [
        'Star Trick — $R\\tan\\theta = 4H$: Whenever JEE gives a ratio of Range to Max Height (e.g., $R = 4H$ or $R = \\sqrt{3}H$), plug directly into $R\\tan\\theta = 4H$ for instant $\\theta$!',
        'Star Trick — Complementary Angles: Launch angles $\\theta$ and $90^\\circ - \\theta$ give the SAME range $R$, with $T_1 T_2 = \\frac{2R}{g}$, $H_1 + H_2 = \\frac{u^2}{2g}$, and $R = 4\\sqrt{H_1 H_2}$.',
        'Star Trick — $t = \\alpha x^2 + \\beta x$ Retardation: Differentiating gives $v = \\frac{1}{2\\alpha x + \\beta}$ and acceleration $a = -2\\alpha v^3$ (repeated 5+ times in JEE Main!).',
        'Star Trick — Two Balls in Air: Since both experience $\\vec{g}$ downward, $\\vec{a}_{\\text{rel}} = 0$. To check collision or separation, just treat them as moving at constant relative velocity!'
      ],
      pyqFocus: [
        'NTA frequently asks distance vs displacement when $v(t)$ changes sign (e.g. $x = t^3 - 6t^2 + 9t$). Always find roots of $v = 0$ first, split the interval, and sum $|\\Delta x|$!',
        'Projectile crossing same height $h$ at times $t_1$ and $t_2$: Remember $t_1 + t_2 = T = \\frac{2u\\sin\\theta}{g}$ and $h = \\frac{1}{2}g t_1 t_2$.',
        'River-boat trap: If $v_{sr} < v_r$, zero drift is IMPOSSIBLE; minimum drift occurs when $\\sin\\theta = \\frac{v_{sr}}{v_r}$ (flipped ratio!) giving $x_{\\min} = d\\frac{\\sqrt{v_r^2 - v_{sr}^2}}{v_{sr}}$.'
      ]
    },
    hi: {
      title: 'गतिकी — 1D, 2D एवं सापेक्ष गति (Kinematics)',
      tagline: 'कलन आधारित गति, ग्राफ रूपांतरण, प्रक्षेप्य गति के शॉर्टकट व नदी-नाव/वर्षा-मनुष्य प्रश्न।',
      topics: [
        {
          heading: '1. एकविमीय गति, औसत राशियाँ एवं कलन (1D & Calculus)',
          points: [
            'दूरी $\\ge |\\text{विस्थापन}|$; बराबरी केवल तभी होती है जब कण बिना दिशा बदले एक सीधी रेखा में चले।',
            'औसत चाल $= \\frac{\\text{कुल दूरी}}{\\text{कुल समय}}$। समान दूरियों के लिए $v_{\\text{avg}} = \\frac{2v_1 v_2}{v_1 + v_2}$ (हरात्मक माध्य) और समान समय अंतरालों के लिए $v_{\\text{avg}} = \\frac{v_1 + v_2}{2}$ (समांतर माध्य)।',
            'तात्क्षणिक कलन: $v = \\frac{dx}{dt}$, $a = \\frac{dv}{dt} = \\frac{d^2x}{dt^2} = v\\frac{dv}{dx}$। विपरीत जाने हेतु समाकलन करें: $\\Delta x = \\int v\\,dt$ तथा $\\Delta v = \\int a\\,dt$।',
            'जब $\\vec{v} \\cdot \\vec{a} > 0$ (समान दिशा) हो तो चाल बढ़ती है और $\\vec{v} \\cdot \\vec{a} < 0$ (विपरीत दिशा) पर चाल घटती है।'
          ]
        },
        {
          heading: '2. एकसमान त्वरित गति एवं गुरुत्व के अधीन गति',
          points: [
            'केवल नियत त्वरण ($\\vec{a} = \\text{const}$) के लिए मान्य: $v = u + at$, $s = ut + \\frac{1}{2}at^2$, $v^2 = u^2 + 2as$, $s = \\left(\\frac{u+v}{2}\\right)t$।',
            '$n$-वें सेकंड में विस्थापन: $s_n = u + \\frac{a}{2}(2n - 1)$। ध्यान दें: इसकी विमा लंबाई $[L]$ होती है क्योंकि इसमें $\\Delta t = 1\\text{ s}$ छिपा है।',
            'विराम से मुक्त पतन ($u = 0$): क्रमिक समान समय अंतरालों में तय दूरियाँ गैलीलियो के विषम अनुपात $1 : 3 : 5 : 7 : \\dots$ में होती हैं।',
            'ऊर्ध्वाधर प्रक्षेपण: $H_{\\max} = \\frac{u^2}{2g}$, $T = \\frac{2u}{g}$। वायु प्रतिरोध $a_d$ होने पर $t_{\\text{चढ़ना}} < t_{\\text{उतरना}}$ क्योंकि $a_{\\text{ऊपर}} = g + a_d > a_{\\text{नीचे}} = g - a_d$।'
          ]
        },
        {
          heading: '3. गतिकी के ग्राफ ($x$-$t$, $v$-$t$, $a$-$t$)',
          points: [
            '$x$-$t$ ग्राफ की ढाल वेग $v$ देती है और वक्रता त्वरण का चिह्न (ऊपर की ओर अवतल $\\implies a > 0$, नीचे की ओर $\\implies a < 0$) बताती है।',
            '$v$-$t$ ग्राफ की ढाल त्वरण $a$ देती है। चिह्न सहित क्षेत्रफल विस्थापन और निरपेक्ष क्षेत्रफलों का योग कुल दूरी देता है।',
            '$a$-$t$ ग्राफ का क्षेत्रफल वेग परिवर्तन $\\Delta v = v_f - v_i$ देता है। $a$-$x$ ग्राफ का क्षेत्रफल $\\frac{v_f^2 - v_i^2}{2}$ देता है।',
            'असंभव ग्राफ: $x$-$t$ या $v$-$t$ में ऊर्ध्वाधर रेखा (अनंत वेग/त्वरण), एक समय पर दो स्थितियाँ, या समय के साथ दूरी का घटना।'
          ]
        },
        {
          heading: '4. प्रक्षेप्य गति (Projectile Motion — समतल व नत तल)',
          points: [
            'क्षैतिज घटक ($a_x = 0, v_x = u\\cos\\theta = \\text{नियत}$) व ऊर्ध्वाधर घटक ($a_y = -g, v_y = u\\sin\\theta - gt$) अलग करें। उच्चतम बिंदु पर $v = u\\cos\\theta$ और $\\vec{v} \\perp \\vec{a}$।',
            'क्षैतिज से प्रक्षेपण: $T = \\frac{2u\\sin\\theta}{g}$, $H = \\frac{u^2\\sin^2\\theta}{2g}$, $R = \\frac{u^2\\sin 2\\theta}{g}$। अधिकतम परास $\\theta = 45^\\circ$ पर $R_{\\max} = \\frac{u^2}{g}$।',
            'प्रक्षेप-पथ समीकरण: $y = x\\tan\\theta - \\frac{gx^2}{2u^2\\cos^2\\theta} = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)$ — इससे $R$ व $\\theta$ सीधे निकलते हैं!',
            'नत तल (कोण $\\beta$, तल से $\\alpha$ कोण पर प्रक्षेपण): $T = \\frac{2u\\sin\\alpha}{g\\cos\\beta}$, $R_{\\max} = \\frac{u^2}{g(1 \\pm \\sin\\beta)}$ (+ ऊपर, - नीचे)।'
          ]
        },
        {
          heading: '5. सापेक्ष गति (नदी-नाव व वर्षा-मनुष्य समस्याएँ)',
          points: [
            'सापेक्ष सदिश नियम: $\\vec{v}_{AB} = \\vec{v}_A - \\vec{v}_B$, $\\vec{a}_{AB} = \\vec{a}_A - \\vec{a}_B$। हवा में दो प्रक्षेप्यों के बीच $\\vec{a}_{AB} = 0$ होता है, अतः उनका सापेक्ष पथ सदैव सीधी रेखा होता है!',
            'नदी-नाव (चौड़ाई $d$, नदी वेग $v_r$, शांत जल में तैराक वेग $v_{sr}$): न्यूनतम समय $t_{\\min} = \\frac{d}{v_{sr}}$ (किनारे के लंबवत तैरें; बहाव/drift $= v_r t_{\\min}$)।',
            'न्यूनतम पथ (शून्य बहाव, शर्त $v_{sr} > v_r$): धारा के विपरीत लंब से $\\sin\\theta = \\frac{v_r}{v_{sr}}$ कोण पर तैरें; समय $t = \\frac{d}{\\sqrt{v_{sr}^2 - v_r^2}}$।',
            'वर्षा-मनुष्य: $\\vec{v}_{rm} = \\vec{v}_r - \\vec{v}_m$। छाता $\\vec{v}_{rm}$ के ठीक विपरीत दिशा में रखें। दो एकसमान वेग वाले कणों की न्यूनतम दूरी = एक कण से दूसरे के सापेक्ष वेग रेखा पर लंब दूरी।'
          ]
        }
      ],
      formulas: [
        { name: 'कलन वेग व त्वरण (Calculus)', expr: '$v = \\frac{dx}{dt}, \\quad a = \\frac{dv}{dt} = v\\frac{dv}{dx}$' },
        { name: 'रुकने की दूरी (Stopping Distance)', expr: '$s_{\\text{stop}} = \\frac{u^2}{2a} \\propto u^2$' },
        { name: 'n-वें सेकंड में विस्थापन (nth Sec)', expr: '$s_n = u + \\frac{a}{2}(2n - 1)$' },
        { name: 'उड्डयन काल व ऊँचाई (T & H)', expr: '$T = \\frac{2u\\sin\\theta}{g}, \\quad H = \\frac{u^2\\sin^2\\theta}{2g}$' },
        { name: 'क्षैतिज परास (Horizontal Range)', expr: '$R = \\frac{u^2\\sin 2\\theta}{g} = \\frac{2u_x u_y}{g}$' },
        { name: 'प्रक्षेप-पथ समीकरण (Trajectory)', expr: '$y = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)$' },
        { name: 'परास–ऊँचाई स्वर्ण सूत्र (R–H Link)', expr: '$R\\tan\\theta = 4H$' },
        { name: 'नत तल अधिकतम परास (Incline Max R)', expr: '$R_{\\max} = \\frac{u^2}{g(1 \\pm \\sin\\beta)} \\text{ (+ ऊपर, - नीचे)}$' },
        { name: 'नदी न्यूनतम समय (Shortest Time)', expr: '$t_{\\min} = \\frac{d}{v_{sr}}, \\quad \\text{Drift} = v_r \\frac{d}{v_{sr}}$' },
        { name: 'शून्य बहाव पार करना (Zero Drift)', expr: '$\\sin\\theta = \\frac{v_r}{v_{sr}}, \\quad t = \\frac{d}{\\sqrt{v_{sr}^2 - v_r^2}}$' }
      ],
      tricks: [
        'स्टार ट्रिक — $R\\tan\\theta = 4H$: जब भी JEE में परास व अधिकतम ऊँचाई का अनुपात दिया हो (जैसे $R = 4H$ या $R = \\sqrt{3}H$), सीधे $R\\tan\\theta = 4H$ से तुरंत $\\theta$ निकालें!',
        'स्टार ट्रिक — पूरक कोण (Complementary Angles): $\\theta$ और $90^\\circ - \\theta$ पर परास $R$ समान होती है, साथ ही $T_1 T_2 = \\frac{2R}{g}$, $H_1 + H_2 = \\frac{u^2}{2g}$ और $R = 4\\sqrt{H_1 H_2}$ होता है।',
        'स्टार ट्रिक — $t = \\alpha x^2 + \\beta x$ मंदन: अवकलन करने पर $v = \\frac{1}{2\\alpha x + \\beta}$ तथा त्वरण $a = -2\\alpha v^3$ आता है (JEE Main में 5+ बार पूछा गया!)।',
        'स्टार ट्रिक — हवा में दो गेंदें: दोनों पर समान $\\vec{g}$ लगता है, अतः $\\vec{a}_{\\text{rel}} = 0$। टक्कर या दूरी के लिए उन्हें नियत सापेक्ष वेग से चलता मानें!'
      ],
      pyqFocus: [
        'NTA बार-बार दूरी बनाम विस्थापन पूछता है जब $v(t)$ का चिह्न बदलता है (जैसे $x = t^3 - 6t^2 + 9t$)। पहले $v = 0$ के मूल निकालें, फिर अंतराल तोड़कर $|\\Delta x|$ जोड़ें।',
        'समान ऊँचाई $h$ को समय $t_1$ व $t_2$ पर पार करने वाला प्रक्षेप्य: याद रखें $t_1 + t_2 = T = \\frac{2u\\sin\\theta}{g}$ और $h = \\frac{1}{2}g t_1 t_2$।',
        'नदी-नाव का जाल: यदि $v_{sr} < v_r$ हो, तो शून्य बहाव असंभव है; न्यूनतम बहाव $\\sin\\theta = \\frac{v_{sr}}{v_r}$ पर मिलता है और $x_{\\min} = d\\frac{\\sqrt{v_r^2 - v_{sr}^2}}{v_{sr}}$।'
      ]
    }
  },

  // ==================== 3. LAWS OF MOTION & FRICTION ====================
  {
    chapterId: 'phy-nlm',
    subject: 'physics',
    weight: 2,
    readTime: '9 min',
    teacherStyle: 'Manzil 2027 · Physics (Saleem Sir / Rahul Sir style)',
    youtubeQuery: 'Manzil 2027 Laws of Motion and Friction JEE Wallah',
    diagrams: ['phy-incline-fbd', 'phy-friction-graph'],
    en: {
      title: 'Laws of Motion & Friction',
      tagline: 'FBD mastery, pulley constraints, spring cutting, pseudo force & two-block friction.',
      topics: [
        {
          heading: '1. Newton\'s Laws, Impulse & Equilibrium',
          points: [
            '2nd Law: $\\vec{F}_{\\text{net}} = \\frac{d\\vec{p}}{dt} = m\\vec{a}$ (for constant mass). Impulse $\\vec{J} = \\int \\vec{F}\\,dt = \\Delta\\vec{p} = \\text{Area under } F\\text{-}t\\text{ graph}$.',
            '3rd Law: Action and reaction are equal, opposite, simultaneous, and ALWAYS act on two DIFFERENT bodies (so they never cancel in one body\'s FBD).',
            'Equilibrium ($\\sum \\vec{F} = 0$): For three concurrent coplanar forces in equilibrium, apply Lami\'s Theorem: $\\frac{F_1}{\\sin\\alpha} = \\frac{F_2}{\\sin\\beta} = \\frac{F_3}{\\sin\\gamma}$.',
            'Normal reaction $N$ is always perpendicular to the contact surface; tension $T$ in an ideal massless string always pulls away from the body and is uniform throughout.'
          ]
        },
        {
          heading: '2. Pulley Systems & Constraint Relations',
          points: [
            'Atwood Machine ($m_1 > m_2$): $a = \\left(\\frac{m_1 - m_2}{m_1 + m_2}\\right)g$ and $T = \\frac{2m_1 m_2}{m_1 + m_2}g$. Force on pulley axle $= 2T$.',
            'String Constraint (Virtual Work Method): For ideal inextensible strings, $\\sum \\vec{T} \\cdot \\vec{v} = 0$ and $\\sum \\vec{T} \\cdot \\vec{a} = 0$ (sum over all blocks).',
            'Movable Pulley Rule: Acceleration of pulley is the average of accelerations of the two string ends: $\\vec{a}_p = \\frac{\\vec{a}_1 + \\vec{a}_2}{2}$.',
            'Wedge Constraint: Components of velocity/acceleration of two bodies in contact, perpendicular to the contact surface, must be equal ($v_{1\\perp} = v_{2\\perp}$).'
          ]
        },
        {
          heading: '3. Springs, String Cutting & Apparent Weight',
          points: [
            'Spring Force: $F_s = -kx$. Series springs: $\\frac{1}{k_{\\text{eq}}} = \\frac{1}{k_1} + \\frac{1}{k_2}$. Parallel springs: $k_{\\text{eq}} = k_1 + k_2$. Cutting a spring of length $L$ into parts obeys $kL = \\text{constant}$.',
            'Cutting Rule: Tension in an ideal string changes INSTANTANEOUSLY when cut, whereas spring force $kx$ CANNOT change abruptly (needs finite time to change length).',
            'Weighing machine reads Normal reaction $N$ (in kgf $= N/g$); spring balance reads Tension $T$.',
            'Accelerating Lift: Moving with acceleration $a$ upward $\\implies N = m(g + a)$; downward $\\implies N = m(g - a)$; free fall ($a = g$) $\\implies N = 0$ (weightlessness).'
          ]
        },
        {
          heading: '4. Non-Inertial Frames & Pseudo Force',
          points: [
            'Newton\'s laws hold directly only in inertial frames ($\\vec{a}_{\\text{frame}} = 0$). In a frame accelerating at $\\vec{a}_0$, add a Pseudo Force $\\vec{F}_{\\text{pseudo}} = -m\\vec{a}_0$ to the FBD.',
            'Smooth Wedge of angle $\\theta$: Horizontal acceleration needed to keep a block stationary on the wedge is $a = g\\tan\\theta$; normal force becomes $N = \\frac{mg}{\\cos\\theta}$.',
            'Pendulum in accelerating car ($a$ horizontal): Equilibrium angle with vertical is $\\tan\\theta = \\frac{a}{g}$, and effective gravity is $g_{\\text{eff}} = \\sqrt{g^2 + a^2}$.'
          ]
        },
        {
          heading: '5. Friction (Static, Limiting, Kinetic & Two-Block)',
          points: [
            'Static friction $f_s$ is self-adjusting: $0 \\le f_s \\le f_{s,\\max} = \\mu_s N$. Kinetic friction is constant: $f_k = \\mu_k N$ (usually $\\mu_k < \\mu_s$), opposing relative motion.',
            'Angle of Friction $\\lambda$: $\\tan\\lambda = \\mu_s$. Angle of Repose $\\theta_r$ (incline angle where block just slides): $\\tan\\theta_r = \\mu_s$.',
            'Smooth vs Rough Incline: Sliding down rough incline $a = g(\\sin\\theta - \\mu\\cos\\theta)$; sliding up $a = -g(\\sin\\theta + \\mu\\cos\\theta)$.',
            'Two-Block System: First assume both move together with $a_c = \\frac{F}{m_1 + m_2}$. Find required friction $f_{\\text{req}}$. If $f_{\\text{req}} \\le \\mu_s N$, they move together; else they slip with $f_k = \\mu_k N$.'
          ]
        }
      ],
      formulas: [
        { name: 'Newton 2nd Law & Impulse', expr: '$\\vec{F}_{\\text{net}} = \\frac{d\\vec{p}}{dt}, \\quad \\vec{J} = \\int \\vec{F}\\,dt = \\Delta\\vec{p}$' },
        { name: 'Lami\'s Theorem', expr: '$\\frac{F_1}{\\sin\\alpha} = \\frac{F_2}{\\sin\\beta} = \\frac{F_3}{\\sin\\gamma}$' },
        { name: 'Atwood Machine', expr: '$a = \\left(\\frac{m_1 - m_2}{m_1 + m_2}\\right)g, \\quad T = \\frac{2m_1 m_2}{m_1 + m_2}g$' },
        { name: 'String Power Constraint', expr: '$\\sum \\vec{T} \\cdot \\vec{v} = 0, \\quad \\sum \\vec{T} \\cdot \\vec{a} = 0$' },
        { name: 'Spring Cutting Law', expr: '$k_1 L_1 = k_2 L_2 = k L = \\text{constant}$' },
        { name: 'Pseudo Force', expr: '$\\vec{F}_{\\text{pseudo}} = -m\\vec{a}_{\\text{frame}}$' },
        { name: 'Friction Bounds', expr: '$0 \\le f_s \\le \\mu_s N, \\quad f_k = \\mu_k N$' },
        { name: 'Angle of Friction & Repose', expr: '$\\tan\\lambda = \\tan\\theta_r = \\mu_s$' },
        { name: 'Min Force to Pull Block', expr: '$F_{\\min} = \\frac{\\mu mg}{\\sqrt{1 + \\mu^2}} = mg\\sin\\lambda \\text{ at } \\theta = \\tan^{-1}\\mu$' },
        { name: 'Rough Incline Acceleration', expr: '$a_{\\text{down}} = g(\\sin\\theta - \\mu\\cos\\theta), \\quad a_{\\text{up}} = -g(\\sin\\theta + \\mu\\cos\\theta)$' }
      ],
      tricks: [
        'Star Trick — System Formula: For connected blocks moving with the same magnitude of acceleration, skip individual FBDs and write $a = \\frac{F_{\\text{supporting}} - F_{\\text{opposing}}}{M_{\\text{total}}}$ in 3 seconds!',
        'Star Trick — Instant Spring vs String Cut: Just after a string is cut, keep ALL spring forces at their pre-cut equilibrium values, set the cut string tension to $0$, and compute $a = F_{\\text{net}}/m$.',
        'Star Trick — Min Force to Pull: Pulling at angle $\\theta = \\tan^{-1}\\mu$ beats horizontal pulling! $F_{\\min} = \\frac{\\mu mg}{\\sqrt{1+\\mu^2}}$. Conversely, pushing at angle $\\theta$ becomes impossible if $\\cot\\theta \\le \\mu$ (self-locking!).',
        'Star Trick — Two-Block Max Acceleration: Find $a_{\\max}$ of the block driven ONLY by friction ($a_{\\max} = \\frac{f_{\\max}}{m_{\\text{driven}}}$). Then max force for no slipping is simply $F_{\\max} = (m_1 + m_2)a_{\\max}$!'
      ],
      pyqFocus: [
        'Biggest NTA Trap: Students blindly substitute $f = \\mu N$ even when the block is at rest! Always compare driving force against $\\mu_s N$ first; if driving force $< \\mu_s N$, then $f = F_{\\text{driving}}$ and $a = 0$.',
        'Block held against a vertical wall by horizontal force $F$: Here Normal $N = F$ (NOT $mg$!), so the block stays stuck if $\\mu F \\ge mg$.',
        'Chain hanging off a rough table: Maximum fraction hanging without slipping is $\\frac{x}{L} = \\frac{\\mu}{1 + \\mu}$ — super repeated 1-line JEE Main numerical!'
      ]
    },
    hi: {
      title: 'गति के नियम एवं घर्षण (Laws of Motion & Friction)',
      tagline: 'FBD महारत, घिरनी प्रतिबंध, स्प्रिंग काटना, छद्म बल और दो-ब्लॉक घर्षण समस्याएँ।',
      topics: [
        {
          heading: '1. न्यूटन के नियम, आवेग एवं साम्यावस्था',
          points: [
            'द्वितीय नियम: $\\vec{F}_{\\text{net}} = \\frac{d\\vec{p}}{dt} = m\\vec{a}$ (नियत द्रव्यमान हेतु)। आवेग $\\vec{J} = \\int \\vec{F}\\,dt = \\Delta\\vec{p} = F\\text{-}t$ ग्राफ का क्षेत्रफल।',
            'तृतीय नियम: क्रिया व प्रतिक्रिया बराबर, विपरीत, एक साथ और हमेशा दो अलग-अलग वस्तुओं पर लगते हैं (इसलिए एक ही FBD में कभी निरस्त नहीं होते)।',
            'साम्यावस्था ($\\sum \\vec{F} = 0$): तीन समतलीय संगामी बलों हेतु लामी का प्रमेय (Lami\'s Theorem): $\\frac{F_1}{\\sin\\alpha} = \\frac{F_2}{\\sin\\beta} = \\frac{F_3}{\\sin\\gamma}$।',
            'अभिलंब प्रतिक्रिया $N$ सदैव संपर्क तल के लंबवत होती है; आदर्श भारहीन डोरी में तनाव $T$ सदैव वस्तु से दूर खींचता है और पूरी डोरी में समान रहता है।'
          ]
        },
        {
          heading: '2. घिरनी तंत्र एवं प्रतिबंध संबंध (Pulley & Constraints)',
          points: [
            'एटवुड मशीन ($m_1 > m_2$): $a = \\left(\\frac{m_1 - m_2}{m_1 + m_2}\\right)g$ तथा $T = \\frac{2m_1 m_2}{m_1 + m_2}g$। घिरनी धुरी पर बल $= 2T$।',
            'डोरी प्रतिबंध (आभासी कार्य विधि): आदर्श अवितान्य डोरी हेतु सभी ब्लॉकों पर $\\sum \\vec{T} \\cdot \\vec{v} = 0$ तथा $\\sum \\vec{T} \\cdot \\vec{a} = 0$।',
            'चल घिरनी नियम: घिरनी का त्वरण डोरी के दोनों सिरों के त्वरण का औसत होता है: $\\vec{a}_p = \\frac{\\vec{a}_1 + \\vec{a}_2}{2}$।',
            'वेज प्रतिबंध (Wedge Constraint): संपर्क में स्थित दो पिंडों के संपर्क तल के लंबवत वेग/त्वरण घटक बराबर होते हैं ($v_{1\\perp} = v_{2\\perp}$)।'
          ]
        },
        {
          heading: '3. स्प्रिंग, डोरी काटना एवं आभासी भार',
          points: [
            'स्प्रिंग बल: $F_s = -kx$। श्रेणीक्रम में $\\frac{1}{k_{\\text{eq}}} = \\frac{1}{k_1} + \\frac{1}{k_2}$ तथा समांतर क्रम में $k_{\\text{eq}} = k_1 + k_2$। स्प्रिंग काटने पर $kL = \\text{नियत}$।',
            'काटने का नियम: डोरी काटते ही तनाव तुरंत बदल (शून्य हो) जाता है, किंतु स्प्रिंग बल $kx$ अचानक नहीं बदल सकता।',
            'तुला (Weighing Machine) अभिलंब प्रतिक्रिया $N$ (kgf $= N/g$ में) और कमानीदार तुला तनाव $T$ पढ़ती है।',
            'त्वरित लिफ्ट: ऊपर त्वरण $a \\implies N = m(g + a)$; नीचे त्वरण $a \\implies N = m(g - a)$; मुक्त पतन ($a = g$) $\\implies N = 0$ (भारहीनता)।'
          ]
        },
        {
          heading: '4. अजड़त्वीय निर्देश तंत्र एवं छद्म बल (Pseudo Force)',
          points: [
            'न्यूटन के नियम सीधे केवल जड़त्वीय तंत्र में लागू होते हैं। $\\vec{a}_0$ त्वरण वाले तंत्र में FBD पर छद्म बल $\\vec{F}_{\\text{pseudo}} = -m\\vec{a}_0$ लगाएँ।',
            'चिकना नत तल (कोण $\\theta$): ब्लॉक को तल पर स्थिर रखने हेतु आवश्यक क्षैतिज त्वरण $a = g\\tan\\theta$ तथा $N = \\frac{mg}{\\cos\\theta}$।',
            'त्वरित कार में लोलक (क्षैतिज त्वरण $a$): ऊर्ध्वाधर से साम्य कोण $\\tan\\theta = \\frac{a}{g}$ और प्रभावी गुरुत्व $g_{\\text{eff}} = \\sqrt{g^2 + a^2}$।'
          ]
        },
        {
          heading: '5. घर्षण — स्थैतिक, सीमांत, गतिक एवं दो-ब्लॉक तंत्र',
          points: [
            'स्थैतिक घर्षण $f_s$ स्वतः समायोजित होता है: $0 \\le f_s \\le f_{s,\\max} = \\mu_s N$। गतिक घर्षण नियत $f_k = \\mu_k N$ ($\\mu_k < \\mu_s$) होता है और सापेक्ष गति का विरोध करता है।',
            'घर्षण कोण $\\lambda$: $\\tan\\lambda = \\mu_s$। विराम कोण (Angle of Repose) $\\theta_r$: $\\tan\\theta_r = \\mu_s$।',
            'खुरदरे नत तल पर: नीचे फिसलते समय $a = g(\\sin\\theta - \\mu\\cos\\theta)$; ऊपर जाते समय $a = -g(\\sin\\theta + \\mu\\cos\\theta)$।',
            'दो-ब्लॉक समस्या: पहले मानें दोनों साथ चलते हैं ($a_c = \\frac{F}{m_1 + m_2}$) व आवश्यक घर्षण $f_{\\text{req}}$ निकालें। यदि $f_{\\text{req}} \\le \\mu_s N$ तो साथ चलेंगे, अन्यथा फिसलन होगी ($f_k = \\mu_k N$)।'
          ]
        }
      ],
      formulas: [
        { name: 'द्वितीय नियम व आवेग (2nd Law)', expr: '$\\vec{F}_{\\text{net}} = \\frac{d\\vec{p}}{dt}, \\quad \\vec{J} = \\int \\vec{F}\\,dt = \\Delta\\vec{p}$' },
        { name: 'लामी का प्रमेय (Lami\'s Theorem)', expr: '$\\frac{F_1}{\\sin\\alpha} = \\frac{F_2}{\\sin\\beta} = \\frac{F_3}{\\sin\\gamma}$' },
        { name: 'एटवुड मशीन (Atwood Machine)', expr: '$a = \\left(\\frac{m_1 - m_2}{m_1 + m_2}\\right)g, \\quad T = \\frac{2m_1 m_2}{m_1 + m_2}g$' },
        { name: 'डोरी शक्ति प्रतिबंध (Constraint)', expr: '$\\sum \\vec{T} \\cdot \\vec{v} = 0, \\quad \\sum \\vec{T} \\cdot \\vec{a} = 0$' },
        { name: 'स्प्रिंग काटने का नियम (Spring Cut)', expr: '$k_1 L_1 = k_2 L_2 = k L = \\text{constant}$' },
        { name: 'छद्म बल (Pseudo Force)', expr: '$\\vec{F}_{\\text{pseudo}} = -m\\vec{a}_{\\text{frame}}$' },
        { name: 'घर्षण सीमाएँ (Friction Bounds)', expr: '$0 \\le f_s \\le \\mu_s N, \\quad f_k = \\mu_k N$' },
        { name: 'घर्षण व विराम कोण (Repose)', expr: '$\\tan\\lambda = \\tan\\theta_r = \\mu_s$' },
        { name: 'न्यूनतम खींचने का बल (Min Pull)', expr: '$F_{\\min} = \\frac{\\mu mg}{\\sqrt{1 + \\mu^2}} = mg\\sin\\lambda \\text{ at } \\theta = \\tan^{-1}\\mu$' },
        { name: 'खुरदरे नत तल पर त्वरण (Rough Incline)', expr: '$a_{\\text{down}} = g(\\sin\\theta - \\mu\\cos\\theta), \\quad a_{\\text{up}} = -g(\\sin\\theta + \\mu\\cos\\theta)$' }
      ],
      tricks: [
        'स्टार ट्रिक — सिस्टम शॉर्टकट: समान परिमाण के त्वरण से जुड़े ब्लॉकों के लिए अलग FBD छोड़ें और 3 सेकंड में लिखें: $a = \\frac{F_{\\text{सहायक}} - F_{\\text{विरोधी}}}{M_{\\text{कुल}}}$!',
        'स्टार ट्रिक — डोरी बनाम स्प्रिंग काटना: डोरी काटते ही सभी स्प्रिंग बलों को पहले जैसा ही रखें, कटी डोरी का तनाव $0$ करें और तुरंत $a = F_{\\text{net}}/m$ निकालें।',
        'स्टार ट्रिक — न्यूनतम बल: क्षैतिज से $\\theta = \\tan^{-1}\\mu$ पर खींचना सबसे आसान है ($F_{\\min} = \\frac{\\mu mg}{\\sqrt{1+\\mu^2}}$)। वहीं धक्का देते समय यदि $\\cot\\theta \\le \\mu$ हो तो ब्लॉक कभी नहीं खिसकेगा (सेल्फ-लॉकिंग)!',
        'स्टार ट्रिक — दो-ब्लॉक अधिकतम बल: जिस ब्लॉक को केवल घर्षण चला रहा है उसका $a_{\\max} = \\frac{f_{\\max}}{m_{\\text{driven}}}$ निकालें; बिना फिसलन अधिकतम बल सीधे $F_{\\max} = (m_1 + m_2)a_{\\max}$ होगा!'
      ],
      pyqFocus: [
        'सबसे बड़ा NTA जाल: छात्र विराम अवस्था में भी सीधे $f = \\mu N$ रख देते हैं! पहले चालक बल की तुलना $\\mu_s N$ से करें; यदि चालक बल $< \\mu_s N$ है, तो $f = F_{\\text{चालक}}$ और $a = 0$।',
        'ऊर्ध्वाधर दीवार से सटा ब्लॉक (क्षैतिज बल $F$ द्वारा): यहाँ अभिलंब प्रतिक्रिया $N = F$ होती है ($mg$ नहीं!), अतः ब्लॉक रुकने की शर्त $\\mu F \\ge mg$ है।',
        'खुरदरी मेज से लटकती जंजीर: बिना फिसले लटकने वाला अधिकतम अंश $\\frac{x}{L} = \\frac{\\mu}{1 + \\mu}$ — JEE Main का बहुत बार दोहराया गया 1-लाइन प्रश्न!'
      ]
    }
  },

  // ==================== 4. WORK, ENERGY, POWER & CIRCULAR ====================
  {
    chapterId: 'phy-wep',
    subject: 'physics',
    weight: 2,
    readTime: '9 min',
    teacherStyle: 'Manzil 2027 · Physics (Saleem Sir / Rahul Sir style)',
    youtubeQuery: 'Manzil 2027 Work Energy Power Circular Motion JEE Wallah',
    diagrams: [],
    en: {
      title: 'Work, Energy, Power & Circular',
      tagline: 'Work-Energy Theorem, potential energy curves, constant power scaling & vertical circles.',
      topics: [
        {
          heading: '1. Work Done by Constant & Variable Forces',
          points: [
            'Constant force: $W = \\vec{F} \\cdot \\vec{s} = Fs\\cos\\theta$. Variable force: $W = \\int \\vec{F} \\cdot d\\vec{r} = \\int (F_x dx + F_y dy + F_z dz)$.',
            'Work equals the signed Area under the $F$-$x$ curve. Work is frame-dependent because displacement $d\\vec{r}$ depends on the observer\'s frame.',
            'Work done by spring force from elongation $x_i$ to $x_f$: $W_s = -\\frac{1}{2}k(x_f^2 - x_i^2)$. Note: work by internal tension in an ideal pulley-string system sums to zero.',
            'Work done by static friction can be positive, negative, or zero (depending on frame), though total work by static friction on a pair of non-slipping surfaces is ALWAYS zero.'
          ]
        },
        {
          heading: '2. Work-Energy Theorem (WET)',
          points: [
            'Universal Mechanics Weapon: $W_{\\text{all forces}} = W_c + W_{nc} + W_{\\text{ext}} + W_{\\text{pseudo}} = \\Delta K = K_f - K_i$.',
            'Valid for ALL forces (conservative, friction, air drag, external) and in ALL frames (just include pseudo-force work in non-inertial frames!).',
            'If only conservative forces do work ($W_{nc} = W_{\\text{ext}} = 0$), Mechanical Energy is conserved: $K_i + U_i = K_f + U_f$.',
            'When non-conservative forces like friction act: $W_{nc} = \\Delta E_{\\text{mech}} = (K_f + U_f) - (K_i + U_i)$.'
          ]
        },
        {
          heading: '3. Conservative Forces, Potential Energy & Equilibrium',
          points: [
            'Conservative force work is path-independent and zero over any closed loop ($\\oint \\vec{F}\\cdot d\\vec{r} = 0$). Relation: $W_c = -\\Delta U$.',
            'Force from Potential Energy: $\\vec{F} = -\\nabla U = -\\left(\\frac{\\partial U}{\\partial x}\\hat{i} + \\frac{\\partial U}{\\partial y}\\hat{j} + \\frac{\\partial U}{\\partial z}\\hat{k}\\right)$. In 1D: $F = -\\frac{dU}{dx}$.',
            'Equilibrium occurs where $F = -\\frac{dU}{dx} = 0$:',
            'Stable equilibrium: $U$ is minimum ($\\frac{d^2U}{dx^2} > 0$). Unstable equilibrium: $U$ is maximum ($\\frac{d^2U}{dx^2} < 0$). Neutral equilibrium: $\\frac{d^2U}{dx^2} = 0$.'
          ]
        },
        {
          heading: '4. Power & Constant-Power Motion',
          points: [
            'Instantaneous Power: $P = \\frac{dW}{dt} = \\vec{F} \\cdot \\vec{v} = Fv\\cos\\theta$. Average Power: $P_{\\text{avg}} = \\frac{\\Delta W}{\\Delta t}$.',
            'Efficiency $\\eta = \\frac{P_{\\text{out}}}{P_{\\text{in}}} \\times 100\\%$. For a pump lifting water at rate $\\frac{dm}{dt}$ to height $h$ with exit speed $v$: $P = \\frac{dm}{dt}\\left(gh + \\frac{1}{2}v^2\\right)$.',
            'Body starting from rest under constant power $P$: $\\frac{1}{2}mv^2 = Pt \\implies v = \\sqrt{\\frac{2Pt}{m}} \\propto t^{1/2}$ and $x = \\sqrt{\\frac{8P}{9m}}t^{3/2} \\propto t^{3/2}$, while $a \\propto t^{-1/2}$.'
          ]
        },
        {
          heading: '5. Circular Motion (Horizontal, Banking & Vertical)',
          points: [
            'Kinematics: $v = \\omega R$, centripetal acceleration $a_c = \\frac{v^2}{R} = \\omega^2 R$ (towards centre), tangential $a_t = \\frac{dv}{dt} = \\alpha R$; net acceleration $a = \\sqrt{a_c^2 + a_t^2}$.',
            'Flat Road max safe speed: $v_{\\max} = \\sqrt{\\mu g R}$. Banked Road (smooth): $\\tan\\theta = \\frac{v^2}{Rg}$. Rough banked road max/min speeds: $v = \\sqrt{Rg\\left(\\frac{\\tan\\theta \\pm \\mu}{1 \\mp \\mu\\tan\\theta}\\right)}$.',
            'Conical Pendulum: $T\\cos\\theta = mg$, $T\\sin\\theta = m\\omega^2 L\\sin\\theta \\implies T_{\\text{time}} = 2\\pi\\sqrt{\\frac{L\\cos\\theta}{g}}$.',
            'Vertical Circle (massless string of length $R$): To complete full circle, $v_{\\text{bottom}} \\ge \\sqrt{5gR}$, $v_{\\text{mid}} \\ge \\sqrt{3gR}$, $v_{\\text{top}} \\ge \\sqrt{gR}$ (where $T_{\\text{top}} = 0$). For a rigid massless rod, $v_{\\text{bottom}} \\ge \\sqrt{4gR}$ ($v_{\\text{top}} = 0$ is enough!).'
          ]
        }
      ],
      formulas: [
        { name: 'Work-Energy Theorem', expr: '$W_{\\text{all}} = K_f - K_i = \\Delta K$' },
        { name: 'Force from Potential Energy', expr: '$\\vec{F} = -\\frac{\\partial U}{\\partial x}\\hat{i} - \\frac{\\partial U}{\\partial y}\\hat{j} - \\frac{\\partial U}{\\partial z}\\hat{k}$' },
        { name: 'Spring Potential Energy', expr: '$U_s = \\frac{1}{2}kx^2, \\quad W_s = -\\frac{1}{2}k(x_f^2 - x_i^2)$' },
        { name: 'Instantaneous Power', expr: '$P = \\frac{dW}{dt} = \\vec{F} \\cdot \\vec{v}$' },
        { name: 'Constant Power Scaling', expr: '$v = \\sqrt{\\frac{2Pt}{m}} \\propto t^{1/2}, \\quad x \\propto t^{3/2}, \\quad a \\propto t^{-1/2}$' },
        { name: 'Net Circular Acceleration', expr: '$a = \\sqrt{a_c^2 + a_t^2} = \\sqrt{\\left(\\frac{v^2}{R}\\right)^2 + \\left(\\frac{dv}{dt}\\right)^2}$' },
        { name: 'Rough Banked Road Speed', expr: '$v_{\\max/\\min} = \\sqrt{Rg\\left(\\frac{\\tan\\theta \\pm \\mu}{1 \\mp \\mu\\tan\\theta}\\right)}$' },
        { name: 'Vertical Circle Tension', expr: '$T(\\theta) = \\frac{mv^2}{R} + mg\\cos\\theta \\text{ (from bottom)}$' },
        { name: 'Tension Difference (Bottom−Top)', expr: '$T_{\\text{bottom}} - T_{\\text{top}} = 6mg$' },
        { name: 'Vertical Circle Thresholds', expr: '$v_{\\text{bot, string}} = \\sqrt{5gR}, \\quad v_{\\text{bot, rod}} = \\sqrt{4gR}$' }
      ],
      tricks: [
        'Star Trick — Vertical Circle Magic Numbers: Memorize $\\sqrt{5gR}$ (bottom), $\\sqrt{3gR}$ (horizontal), $\\sqrt{gR}$ (top) and $T_{\\text{bottom}} - T_{\\text{top}} = 6mg$ (independent of launch speed!).',
        'Star Trick — Chain Sliding off Smooth Table: If $\\frac{1}{n}$ of a uniform chain of mass $M$, length $L$ hangs over the edge, work to pull it completely back up is $W = \\frac{MgL}{2n^2}$.',
        'Star Trick — Constant Power Power-Laws: Whenever a question says "constant power $P$ from rest", immediately recall $v \\propto t^{1/2}$, $x \\propto t^{3/2}$, $v \\propto x^{1/3}$, and $F \\propto t^{-1/2}$!',
        'Star Trick — Particle Leaving Smooth Sphere: Released from the top of a smooth sphere of radius $R$, the block loses contact ($N = 0$) at angle $\\theta = \\cos^{-1}\\left(\\frac{2}{3}\\right)$ from the vertical (height $\\frac{2R}{3}$ above centre).'
      ],
      pyqFocus: [
        'NTA loves the $U(x) = \\frac{A}{x^2} - \\frac{B}{x}$ (or Lennard-Jones $U = \\frac{a}{r^{12}} - \\frac{b}{r^6}$) equilibrium distance question: set $\\frac{dU}{dx} = 0$ and verify stability via $\\frac{d^2U}{dx^2} > 0$.',
        'String vs Rod / Tube Trap: If a bead moves inside a smooth circular tube or on a massless rod, it only needs $v_{\\text{bottom}} = \\sqrt{4gR}$ to loop the loop — NOT $\\sqrt{5gR}$!',
        'Vertical Circle Oscillation vs Slack: If $v_{\\text{bottom}} \\le \\sqrt{2gR}$, the bob oscillates without going above horizontal; if $\\sqrt{2gR} < v_{\\text{bottom}} < \\sqrt{5gR}$, the string goes slack between $\\theta = 90^\\circ$ and $180^\\circ$ and follows a parabolic path.'
      ]
    },
    hi: {
      title: 'कार्य, ऊर्जा, शक्ति एवं वृत्तीय गति (WEP & Circular Motion)',
      tagline: 'कार्य-ऊर्जा प्रमेय, स्थितिज ऊर्जा वक्र, नियत शक्ति अनुपात व ऊर्ध्वाधर वृत्तीय गति।',
      topics: [
        {
          heading: '1. नियत व परिवर्ती बलों द्वारा किया गया कार्य',
          points: [
            'नियत बल: $W = \\vec{F} \\cdot \\vec{s} = Fs\\cos\\theta$। परिवर्ती बल: $W = \\int \\vec{F} \\cdot d\\vec{r} = \\int (F_x dx + F_y dy + F_z dz)$।',
            'कार्य $F$-$x$ वक्र के नीचे के चिह्न सहित क्षेत्रफल के बराबर होता है। कार्य निर्देश तंत्र पर निर्भर करता है क्योंकि विस्थापन $d\\vec{r}$ तंत्र पर निर्भर है।',
            'स्प्रिंग बल द्वारा $x_i$ से $x_f$ तक कार्य: $W_s = -\\frac{1}{2}k(x_f^2 - x_i^2)$। आदर्श घिरनी-डोरी तंत्र में आंतरिक तनाव का कुल कार्य सदैव शून्य होता है।',
            'स्थैतिक घर्षण द्वारा कार्य धनात्मक, ऋणात्मक या शून्य हो सकता है, किंतु बिना फिसलन वाली दो सतहों के युग्म पर कुल कार्य सदैव शून्य होता है।'
          ]
        },
        {
          heading: '2. कार्य-ऊर्जा प्रमेय (Work-Energy Theorem)',
          points: [
            'यांत्रिकी का ब्रह्मास्त्र: $W_{\\text{सभी बल}} = W_c + W_{nc} + W_{\\text{ext}} + W_{\\text{pseudo}} = \\Delta K = K_f - K_i$।',
            'यह सभी बलों (संरक्षी, घर्षण, बाह्य) और सभी निर्देश तंत्रों में मान्य है (अजड़त्वीय तंत्र में बस छद्म बल का कार्य शामिल करें!)।',
            'यदि केवल संरक्षी बल कार्य करें ($W_{nc} = W_{\\text{ext}} = 0$), तो यांत्रिक ऊर्जा संरक्षित रहती है: $K_i + U_i = K_f + U_f$।',
            'असंरक्षी बल (जैसे घर्षण) होने पर: $W_{nc} = \\Delta E_{\\text{mech}} = (K_f + U_f) - (K_i + U_i)$।'
          ]
        },
        {
          heading: '3. संरक्षी बल, स्थितिज ऊर्जा एवं साम्यावस्था',
          points: [
            'संरक्षी बल का कार्य पथ से स्वतंत्र तथा बंद लूप में शून्य ($\\oint \\vec{F}\\cdot d\\vec{r} = 0$) होता है। संबंध: $W_c = -\\Delta U$।',
            'स्थितिज ऊर्जा से बल: $\\vec{F} = -\\nabla U = -\\left(\\frac{\\partial U}{\\partial x}\\hat{i} + \\frac{\\partial U}{\\partial y}\\hat{j} + \\frac{\\partial U}{\\partial z}\\hat{k}\\right)$। 1D में $F = -\\frac{dU}{dx}$।',
            'साम्यावस्था बिंदु पर $F = -\\frac{dU}{dx} = 0$ होता है:',
            'स्थायी साम्य: $U$ न्यूनतम ($\\frac{d^2U}{dx^2} > 0$)। अस्थायी साम्य: $U$ अधिकतम ($\\frac{d^2U}{dx^2} < 0$)। उदासीन साम्य: $\\frac{d^2U}{dx^2} = 0$।'
          ]
        },
        {
          heading: '4. शक्ति एवं नियत-शक्ति गति (Power)',
          points: [
            'तात्क्षणिक शक्ति: $P = \\frac{dW}{dt} = \\vec{F} \\cdot \\vec{v} = Fv\\cos\\theta$। औसत शक्ति: $P_{\\text{avg}} = \\frac{\\Delta W}{\\Delta t}$।',
            'दक्षता $\\eta = \\frac{P_{\\text{out}}}{P_{\\text{in}}} \\times 100\\%$। यदि पंप $\\frac{dm}{dt}$ दर से पानी को $h$ ऊँचाई पर $v$ वेग से फेंके: $P = \\frac{dm}{dt}\\left(gh + \\frac{1}{2}v^2\\right)$।',
            'नियत शक्ति $P$ से विराम से चलने पर: $\\frac{1}{2}mv^2 = Pt \\implies v = \\sqrt{\\frac{2Pt}{m}} \\propto t^{1/2}$, $x = \\sqrt{\\frac{8P}{9m}}t^{3/2} \\propto t^{3/2}$ और $a \\propto t^{-1/2}$।'
          ]
        },
        {
          heading: '5. वृत्तीय गति (क्षैतिज, बैंकिंग व ऊर्ध्वाधर वृत्त)',
          points: [
            'गतिकी: $v = \\omega R$, अभिकेंद्रीय त्वरण $a_c = \\frac{v^2}{R} = \\omega^2 R$ (केंद्र की ओर), स्पर्शरेखीय $a_t = \\frac{dv}{dt} = \\alpha R$; कुल त्वरण $a = \\sqrt{a_c^2 + a_t^2}$।',
            'समतल मोड़ पर अधिकतम चाल: $v_{\\max} = \\sqrt{\\mu g R}$। चिकनी बैंक्ड सड़क: $\\tan\\theta = \\frac{v^2}{Rg}$। खुरदरी बैंक्ड सड़क: $v = \\sqrt{Rg\\left(\\frac{\\tan\\theta \\pm \\mu}{1 \\mp \\mu\\tan\\theta}\\right)}$।',
            'शंक्वाकार लोलक (Conical Pendulum): $T\\cos\\theta = mg$, $T\\sin\\theta = m\\omega^2 L\\sin\\theta \\implies$ आवर्तकाल $= 2\\pi\\sqrt{\\frac{L\\cos\\theta}{g}}$।',
            'ऊर्ध्वाधर वृत्त (डोरी लंबाई $R$): पूरा वृत्त करने हेतु $v_{\\text{नीचे}} \\ge \\sqrt{5gR}$, $v_{\\text{मध्य}} \\ge \\sqrt{3gR}$, $v_{\\text{शीर्ष}} \\ge \\sqrt{gR}$ ($T_{\\text{शीर्ष}} = 0$)। दृढ़ भारहीन छड़ के लिए केवल $v_{\\text{नीचे}} \\ge \\sqrt{4gR}$ पर्याप्त है!'
          ]
        }
      ],
      formulas: [
        { name: 'कार्य-ऊर्जा प्रमेय (WET)', expr: '$W_{\\text{all}} = K_f - K_i = \\Delta K$' },
        { name: 'स्थितिज ऊर्जा से बल (Force from U)', expr: '$\\vec{F} = -\\frac{\\partial U}{\\partial x}\\hat{i} - \\frac{\\partial U}{\\partial y}\\hat{j} - \\frac{\\partial U}{\\partial z}\\hat{k}$' },
        { name: 'स्प्रिंग स्थितिज ऊर्जा (Spring PE)', expr: '$U_s = \\frac{1}{2}kx^2, \\quad W_s = -\\frac{1}{2}k(x_f^2 - x_i^2)$' },
        { name: 'तात्क्षणिक शक्ति (Instantaneous Power)', expr: '$P = \\frac{dW}{dt} = \\vec{F} \\cdot \\vec{v}$' },
        { name: 'नियत शक्ति अनुपात (Constant Power)', expr: '$v = \\sqrt{\\frac{2Pt}{m}} \\propto t^{1/2}, \\quad x \\propto t^{3/2}, \\quad a \\propto t^{-1/2}$' },
        { name: 'कुल वृत्तीय त्वरण (Net Accel.)', expr: '$a = \\sqrt{a_c^2 + a_t^2} = \\sqrt{\\left(\\frac{v^2}{R}\\right)^2 + \\left(\\frac{dv}{dt}\\right)^2}$' },
        { name: 'खुरदरी बैंक्ड सड़क चाल (Banked Road)', expr: '$v_{\\max/\\min} = \\sqrt{Rg\\left(\\frac{\\tan\\theta \\pm \\mu}{1 \\mp \\mu\\tan\\theta}\\right)}$' },
        { name: 'ऊर्ध्वाधर वृत्त तनाव (Tension)', expr: '$T(\\theta) = \\frac{mv^2}{R} + mg\\cos\\theta \\text{ (नीचे से कोण)}$' },
        { name: 'तनाव अंतर (नीचे − ऊपर)', expr: '$T_{\\text{bottom}} - T_{\\text{top}} = 6mg$' },
        { name: 'ऊर्ध्वाधर वृत्त न्यूनतम चाल (Looping)', expr: '$v_{\\text{bot, string}} = \\sqrt{5gR}, \\quad v_{\\text{bot, rod}} = \\sqrt{4gR}$' }
      ],
      tricks: [
        'स्टार ट्रिक — ऊर्ध्वाधर वृत्त के जादुई मान: $\\sqrt{5gR}$ (नीचे), $\\sqrt{3gR}$ (क्षैतिज), $\\sqrt{gR}$ (शीर्ष) और $T_{\\text{bottom}} - T_{\\text{top}} = 6mg$ (प्रारंभिक चाल से स्वतंत्र!) कंठस्थ कर लें।',
        'स्टार ट्रिक — मेज से लटकती जंजीर: यदि $M$ द्रव्यमान, $L$ लंबाई की जंजीर का $\\frac{1}{n}$ भाग लटका है, तो उसे पूरा ऊपर खींचने में कार्य $W = \\frac{MgL}{2n^2}$।',
        'स्टार ट्रिक — नियत शक्ति घात नियम: "विराम से नियत शक्ति $P$" देखते ही सीधे लगाएँ: $v \\propto t^{1/2}$, $x \\propto t^{3/2}$, $v \\propto x^{1/3}$ और $F \\propto t^{-1/2}$!',
        'स्टार ट्रिक — चिकने गोले से कण का छूटना: $R$ त्रिज्या के चिकने गोले के शीर्ष से छोड़ने पर कण ऊर्ध्वाधर से $\\theta = \\cos^{-1}\\left(\\frac{2}{3}\\right)$ कोण (केंद्र से $\\frac{2R}{3}$ ऊँचाई) पर संपर्क छोड़ देता है।'
      ],
      pyqFocus: [
        'NTA बार-बार $U(x) = \\frac{A}{x^2} - \\frac{B}{x}$ या $U = \\frac{a}{r^{12}} - \\frac{b}{r^6}$ से साम्य दूरी पूछता है: सीधे $\\frac{dU}{dx} = 0$ करें और $\\frac{d^2U}{dx^2} > 0$ से स्थायित्व जाँचें।',
        'डोरी बनाम छड़/नली का जाल: यदि मनका (bead) चिकनी वृत्तीय नली या भारहीन छड़ पर घूम रहा है, तो वृत्त पूरा करने के लिए $\\sqrt{4gR}$ चाहिए — $\\sqrt{5gR}$ नहीं!',
        'ऊर्ध्वाधर वृत्त दोलन बनाम डोरी ढीली होना: $v_{\\text{नीचे}} \\le \\sqrt{2gR}$ पर दोलन होगा; $\\sqrt{2gR} < v_{\\text{नीचे}} < \\sqrt{5gR}$ होने पर $90^\\circ$ से $180^\\circ$ के बीच डोरी ढीली पड़कर परवलय पथ लेगी।'
      ]
    }
  },

  // ==================== 5. CENTRE OF MASS & COLLISIONS ====================
  {
    chapterId: 'phy-com',
    subject: 'physics',
    weight: 3,
    readTime: '8 min',
    teacherStyle: 'Manzil 2027 · Physics (Saleem Sir / Rahul Sir style)',
    youtubeQuery: 'Manzil 2027 Centre of Mass and Collisions JEE Wallah',
    diagrams: [],
    en: {
      title: 'Centre of Mass & Collisions',
      tagline: 'Standard COM table, cavity trick, momentum conservation & 1D/2D collisions.',
      topics: [
        {
          heading: '1. Centre of Mass (Discrete, Continuous & Cavity)',
          points: [
            'Discrete system: $\\vec{r}_{\\text{cm}} = \\frac{\\sum m_i \\vec{r}_i}{\\sum m_i}$. Continuous body: $\\vec{r}_{\\text{cm}} = \\frac{\\int \\vec{r}\\,dm}{\\int dm}$.',
            'Two-particle shortcut: COM divides the line joining $m_1, m_2$ internally in the inverse ratio of masses: $r_1 = \\frac{m_2 d}{m_1 + m_2}$, $r_2 = \\frac{m_1 d}{m_1 + m_2}$ (closer to heavier mass).',
            'Cavity Method: Treat the removed cavity as a NEGATIVE mass $-m_2$ superposed on the intact original body $m_1$: $\\vec{r}_{\\text{rem}} = \\frac{m_1 \\vec{r}_1 - m_2 \\vec{r}_2}{m_1 - m_2}$.',
            'For uniform 2D laminas, replace mass $m$ with Area $A$; for uniform 3D solids, replace mass $m$ with Volume $V$.'
          ]
        },
        {
          heading: '2. Standard COM Positions (Must-Memorize Table)',
          points: [
            'Semicircular Wire (Ring) of radius $R$: $y_{\\text{cm}} = \\frac{2R}{\\pi}$ from centre. Semicircular Disc: $y_{\\text{cm}} = \\frac{4R}{3\\pi}$.',
            'Circular Arc of half-angle $\\alpha$: $y_{\\text{cm}} = \\frac{R\\sin\\alpha}{\\alpha}$. Circular Sector: $y_{\\text{cm}} = \\frac{2R\\sin\\alpha}{3\\alpha}$ ($\\alpha$ in radians).',
            'Hollow Hemisphere (Shell): $y_{\\text{cm}} = \\frac{R}{2}$ from base. Solid Hemisphere: $y_{\\text{cm}} = \\frac{3R}{8}$ from base.',
            'Hollow Cone (height $h$): $y_{\\text{cm}} = \\frac{h}{3}$ from base. Solid Cone: $y_{\\text{cm}} = \\frac{h}{4}$ from base. Triangular Plate: $\\frac{h}{3}$ from base (centroid).'
          ]
        },
        {
          heading: '3. Motion of COM & Momentum Conservation',
          points: [
            'Newton\'s 2nd Law for a System: $\\vec{F}_{\\text{ext, net}} = M_{\\text{total}} \\vec{a}_{\\text{cm}}$. Internal forces (explosions, springs, mutual friction) NEVER change $\\vec{a}_{\\text{cm}}$.',
            'If $\\vec{F}_{\\text{ext}} = 0$, total linear momentum $\\vec{P} = M\\vec{v}_{\\text{cm}}$ is constant. If the system starts at rest ($\\vec{v}_{\\text{cm}} = 0$), COM stays fixed: $\\sum m_i \\Delta \\vec{r}_i = 0$.',
            'Man-Boat / Block-Wedge problem: Since $F_{\\text{ext}, x} = 0$, $m_1 \\Delta x_1 + m_2 \\Delta x_2 = 0$. If man walks distance $L$ relative to boat, boat shifts by $\\Delta x_{\\text{boat}} = \\frac{mL}{M + m}$ opposite to man.',
            'Projectile exploding in mid-air: Fragments scatter, yet their COM continues along the EXACT same original parabolic trajectory until a fragment hits the ground!'
          ]
        },
        {
          heading: '4. Head-On & Oblique Collisions',
          points: [
            'During any isolated collision, total linear momentum is ALWAYS conserved: $m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2$.',
            'Coefficient of Restitution $e = \\frac{\\text{Velocity of separation along LOI}}{\\text{Velocity of approach along LOI}} = \\frac{v_2 - v_1}{u_1 - u_2}$. Elastic: $e = 1$; Inelastic: $0 < e < 1$; Perfectly inelastic (stick): $e = 0$.',
            'Loss of Kinetic Energy in 1D collision: $\\Delta K_{\\text{loss}} = \\frac{1}{2}\\left(\\frac{m_1 m_2}{m_1 + m_2}\\right)(1 - e^2)(u_1 - u_2)^2 = \\frac{1}{2}\\mu(1 - e^2)u_{\\text{rel}}^2$.',
            'Oblique Collision: Velocity components perpendicular to the Line of Impact (LOI) remain unchanged; apply momentum conservation and $e$ ONLY along the LOI.'
          ]
        },
        {
          heading: '5. Variable Mass Systems (Rocket & Sand Belt)',
          points: [
            'Thrust Force on a variable-mass body: $\\vec{F}_{\\text{thrust}} = \\vec{v}_{\\text{rel}}\\frac{dm}{dt}$, where $\\vec{v}_{\\text{rel}}$ is velocity of entering/exiting mass relative to the body.',
            'Rocket Equation (gravity-free): $v = v_0 + u_{\\text{ex}}\\ln\\left(\\frac{m_0}{m}\\right)$. With constant gravity $g$: $v = v_0 + u_{\\text{ex}}\\ln\\left(\\frac{m_0}{m}\\right) - gt$.',
            'Sand dropping vertically onto a moving belt (speed $v$) at rate $\\frac{dm}{dt}$: External force needed to keep belt speed constant is $F = v\\frac{dm}{dt}$, and power $P = v^2\\frac{dm}{dt}$ (half goes into $\\Delta K$, half is lost as heat!).'
          ]
        }
      ],
      formulas: [
        { name: 'Centre of Mass', expr: '$\\vec{r}_{\\text{cm}} = \\frac{\\sum m_i \\vec{r}_i}{\\sum m_i} = \\frac{\\int \\vec{r}\\,dm}{M}$' },
        { name: 'Cavity COM Formula', expr: '$\\vec{r}_{\\text{rem}} = \\frac{m_1 \\vec{r}_1 - m_2 \\vec{r}_2}{m_1 - m_2}$' },
        { name: 'Key Standard COMs', expr: '$\\text{Ring: }\\frac{2R}{\\pi},\\; \\text{Disc: }\\frac{4R}{3\\pi},\\; \\text{H.Shell: }\\frac{R}{2},\\; \\text{S.Hemi: }\\frac{3R}{8},\\; \\text{S.Cone: }\\frac{h}{4}$' },
        { name: 'Man-Boat Shift', expr: '$\\Delta x_{\\text{boat}} = \\frac{m L_{\\text{rel}}}{M + m}$' },
        { name: 'Coefficient of Restitution', expr: '$e = \\frac{v_2 - v_1}{u_1 - u_2} \\quad (0 \\le e \\le 1)$' },
        { name: 'Post-Collision Velocities', expr: '$v_1 = \\frac{(m_1 - e m_2)u_1 + (1 + e)m_2 u_2}{m_1 + m_2}$' },
        { name: 'KE Loss in Collision', expr: '$\\Delta K_{\\text{loss}} = \\frac{1}{2}\\left(\\frac{m_1 m_2}{m_1 + m_2}\\right)(1 - e^2)(u_1 - u_2)^2$' },
        { name: 'Bouncing Ball (nth Bounce)', expr: '$h_n = e^{2n} H, \\quad H_{\\text{total}} = H\\left(\\frac{1 + e^2}{1 - e^2}\\right), \\quad T_{\\text{total}} = \\sqrt{\\frac{2H}{g}}\\left(\\frac{1 + e}{1 - e}\\right)$' },
        { name: 'Rocket Equation', expr: '$F_{\\text{thrust}} = u_{\\text{ex}}\\left|\\frac{dm}{dt}\\right|, \\quad v = v_0 + u_{\\text{ex}}\\ln\\left(\\frac{m_0}{m}\\right) - gt$' }
      ],
      tricks: [
        'Star Trick — Equal Mass Elastic Collision: If $m_1 = m_2$ and $e = 1$ (head-on), the bodies simply EXCHANGE their velocities ($v_1 = u_2, v_2 = u_1$)! In 2D oblique elastic collision with one at rest, they fly off at $90^\\circ$ to each other!',
        'Star Trick — Instant $v_1, v_2$ via $v_{\\text{cm}}$: Instead of memorizing messy collision formulas, find $v_{\\text{cm}} = \\frac{m_1 u_1 + m_2 u_2}{m_1 + m_2}$; then for elastic ($e=1$) collision: $v_1 = 2v_{\\text{cm}} - u_1$ and $v_2 = 2v_{\\text{cm}} - u_2$!',
        'Star Trick — Heavy vs Light Wall: A light ball hitting a massive moving wall ($M \\gg m$) at rest bounces back with $v_1 = -e u_1$; if wall moves at $V$, use $v_1 = (1 + e)V - e u_1$.',
        'Star Trick — Spring Compression Max Energy: When block $m_1$ hits stationary block $m_2$ attached to a spring, max spring compression happens when both move at common velocity $v_{\\text{cm}}$, and max spring energy equals $\\frac{1}{2}\\mu u_{\\text{rel}}^2$ (same as perfectly inelastic KE loss!).'
      ],
      pyqFocus: [
        'Disc/Sphere Cavity Shift PYQ: A circular disc of radius $R/2$ cut from the edge of a disc of radius $R$ shifts COM by $\\frac{R}{6}$ away from the cavity; for a sphere of radius $R/2$ cut from a sphere of radius $R$, COM shifts by $\\frac{R}{14}$!',
        'Ballistic Pendulum Trap: NEVER conserve mechanical energy during the bullet-block embedding! Step 1: Conserve momentum during impact ($m v = (m + M)V$). Step 2: Conserve energy during the swing ($\\frac{1}{2}(m+M)V^2 = (m+M)gh$).',
        'Wall Bounce Angle: When a ball hits a smooth horizontal floor at angle $\\theta$ to the vertical, $v_x$ stays unchanged and $v_y\' = e v_y$, so $\\tan\\theta_{\\text{rebound}} = \\frac{\\tan\\theta_{\\text{inc}}}{e}$.'
      ]
    },
    hi: {
      title: 'द्रव्यमान केंद्र एवं संघट्ट (Centre of Mass & Collisions)',
      tagline: 'मानक COM सारणी, गुहा (Cavity) ट्रिक, संवेग संरक्षण व 1D/2D टक्कर।',
      topics: [
        {
          heading: '1. द्रव्यमान केंद्र (विविक्त, सतत एवं गुहा विधि)',
          points: [
            'विविक्त तंत्र: $\\vec{r}_{\\text{cm}} = \\frac{\\sum m_i \\vec{r}_i}{\\sum m_i}$। सतत पिंड: $\\vec{r}_{\\text{cm}} = \\frac{\\int \\vec{r}\\,dm}{\\int dm}$।',
            'दो कण शॉर्टकट: COM दोनों कणों को जोड़ने वाली रेखा को द्रव्यमानों के व्युत्क्रम अनुपात में बाँटता है: $r_1 = \\frac{m_2 d}{m_1 + m_2}$, $r_2 = \\frac{m_1 d}{m_1 + m_2}$ (भारी द्रव्यमान के निकट)।',
            'गुहा विधि (Cavity Method): निकाले गए भाग को मूल पिंड पर ऋणात्मक द्रव्यमान $-m_2$ मानकर अध्यारोपित करें: $\\vec{r}_{\\text{शेष}} = \\frac{m_1 \\vec{r}_1 - m_2 \\vec{r}_2}{m_1 - m_2}$।',
            'एकसमान 2D पटल के लिए द्रव्यमान के स्थान पर क्षेत्रफल $A$ और 3D ठोस के लिए आयतन $V$ उपयोग करें।'
          ]
        },
        {
          heading: '2. मानक पिंडों के COM (अवश्य याद करें)',
          points: [
            'अर्धवृत्ताकार वलय (Ring, त्रिज्या $R$): केंद्र से $y_{\\text{cm}} = \\frac{2R}{\\pi}$। अर्धवृत्ताकार चकती (Disc): $y_{\\text{cm}} = \\frac{4R}{3\\pi}$।',
            'वृत्तीय चाप (अर्ध-कोण $\\alpha$): $y_{\\text{cm}} = \\frac{R\\sin\\alpha}{\\alpha}$। वृत्तीय त्रिज्यखंड (Sector): $y_{\\text{cm}} = \\frac{2R\\sin\\alpha}{3\\alpha}$ ($\\alpha$ रेडियन में)।',
            'खोखला अर्धगोला (Shell): आधार से $y_{\\text{cm}} = \\frac{R}{2}$। ठोस अर्धगोला: आधार से $y_{\\text{cm}} = \\frac{3R}{8}$।',
            'खोखला शंकु (ऊँचाई $h$): आधार से $y_{\\text{cm}} = \\frac{h}{3}$। ठोस शंकु: आधार से $y_{\\text{cm}} = \\frac{h}{4}$। त्रिभुजाकार पटल: आधार से $\\frac{h}{3}$ (केंद्रक)।'
          ]
        },
        {
          heading: '3. COM की गति एवं रैखिक संवेग संरक्षण',
          points: [
            'तंत्र के लिए न्यूटन का द्वितीय नियम: $\\vec{F}_{\\text{ext, net}} = M_{\\text{कुल}} \\vec{a}_{\\text{cm}}$। आंतरिक बल (विस्फोट, स्प्रिंग, पारस्परिक घर्षण) कभी $\\vec{a}_{\\text{cm}}$ नहीं बदलते।',
            'यदि $\\vec{F}_{\\text{ext}} = 0$, तो कुल रैखिक संवेग नियत रहेगा। यदि तंत्र प्रारंभ में विराम में था ($\\vec{v}_{\\text{cm}} = 0$), तो COM स्थिर रहता है: $\\sum m_i \\Delta \\vec{r}_i = 0$।',
            'आदमी-नाव समस्या: $F_{\\text{ext}, x} = 0$ होने से $m_1 \\Delta x_1 + m_2 \\Delta x_2 = 0$। यदि आदमी नाव के सापेक्ष $L$ चले, तो नाव विपरीत दिशा में $\\Delta x_{\\text{नाव}} = \\frac{mL}{M + m}$ खिसकती है।',
            'हवा में प्रक्षेप्य का विस्फोट: टुकड़े बिखर जाते हैं, किंतु उनका COM ठीक उसी मूल परवलय पथ पर चलता रहता है!'
          ]
        },
        {
          heading: '4. सम्मुख एवं तिर्यक संघट्ट (Head-on & Oblique Collisions)',
          points: [
            'किसी भी विलगित टक्कर में कुल रैखिक संवेग सदैव संरक्षित रहता है: $m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2$।',
            'प्रत्यावस्थान गुणांक (Coefficient of Restitution): $e = \\frac{v_2 - v_1}{u_1 - u_2}$ (टक्कर रेखा के अनुदिश)। प्रत्यास्थ: $e = 1$; अप्रत्यास्थ: $0 < e < 1$; पूर्णतः अप्रत्यास्थ (चिपकना): $e = 0$।',
            '1D टक्कर में गतिज ऊर्जा हानि: $\\Delta K_{\\text{loss}} = \\frac{1}{2}\\left(\\frac{m_1 m_2}{m_1 + m_2}\\right)(1 - e^2)(u_1 - u_2)^2 = \\frac{1}{2}\\mu(1 - e^2)u_{\\text{rel}}^2$।',
            'तिर्यक टक्कर (Oblique): टक्कर रेखा (LOI) के लंबवत वेग घटक अपरिवर्तित रहते हैं; संवेग संरक्षण और $e$ केवल LOI के अनुदिश लगाएँ।'
          ]
        },
        {
          heading: '5. परिवर्ती द्रव्यमान तंत्र (रॉकेट एवं रेत पट्टा)',
          points: [
            'प्रणोद बल (Thrust Force): $\\vec{F}_{\\text{thrust}} = \\vec{v}_{\\text{rel}}\\frac{dm}{dt}$, जहाँ $\\vec{v}_{\\text{rel}}$ पिंड के सापेक्ष आने/जाने वाले द्रव्यमान का वेग है।',
            'रॉकेट समीकरण (गुरुत्व रहित): $v = v_0 + u_{\\text{ex}}\\ln\\left(\\frac{m_0}{m}\\right)$। गुरुत्व $g$ सहित: $v = v_0 + u_{\\text{ex}}\\ln\\left(\\frac{m_0}{m}\\right) - gt$।',
            'नियत वेग $v$ से चलती पट्टी पर $\\frac{dm}{dt}$ दर से ऊर्ध्वाधर रेत गिरने पर: आवश्यक बाह्य बल $F = v\\frac{dm}{dt}$ तथा शक्ति $P = v^2\\frac{dm}{dt}$ (आधी ऊर्जा $\\Delta K$ में और आधी ऊष्मा में खर्च होती है!)।'
          ]
        }
      ],
      formulas: [
        { name: 'द्रव्यमान केंद्र (COM)', expr: '$\\vec{r}_{\\text{cm}} = \\frac{\\sum m_i \\vec{r}_i}{\\sum m_i} = \\frac{\\int \\vec{r}\\,dm}{M}$' },
        { name: 'गुहा COM सूत्र (Cavity)', expr: '$\\vec{r}_{\\text{rem}} = \\frac{m_1 \\vec{r}_1 - m_2 \\vec{r}_2}{m_1 - m_2}$' },
        { name: 'प्रमुख मानक COM (Standard COMs)', expr: '$\\text{Ring: }\\frac{2R}{\\pi},\\; \\text{Disc: }\\frac{4R}{3\\pi},\\; \\text{H.Shell: }\\frac{R}{2},\\; \\text{S.Hemi: }\\frac{3R}{8},\\; \\text{S.Cone: }\\frac{h}{4}$' },
        { name: 'आदमी-नाव विस्थापन (Man-Boat)', expr: '$\\Delta x_{\\text{boat}} = \\frac{m L_{\\text{rel}}}{M + m}$' },
        { name: 'प्रत्यावस्थान गुणांक (Restitution)', expr: '$e = \\frac{v_2 - v_1}{u_1 - u_2} \\quad (0 \\le e \\le 1)$' },
        { name: 'टक्कर के बाद वेग (Final Velocity)', expr: '$v_1 = \\frac{(m_1 - e m_2)u_1 + (1 + e)m_2 u_2}{m_1 + m_2}$' },
        { name: 'गतिज ऊर्जा हानि (KE Loss)', expr: '$\\Delta K_{\\text{loss}} = \\frac{1}{2}\\left(\\frac{m_1 m_2}{m_1 + m_2}\\right)(1 - e^2)(u_1 - u_2)^2$' },
        { name: 'उछलती गेंद (Bouncing Ball)', expr: '$h_n = e^{2n} H, \\quad H_{\\text{total}} = H\\left(\\frac{1 + e^2}{1 - e^2}\\right), \\quad T_{\\text{total}} = \\sqrt{\\frac{2H}{g}}\\left(\\frac{1 + e}{1 - e}\\right)$' },
        { name: 'रॉकेट समीकरण (Rocket Eq.)', expr: '$F_{\\text{thrust}} = u_{\\text{ex}}\\left|\\frac{dm}{dt}\\right|, \\quad v = v_0 + u_{\\text{ex}}\\ln\\left(\\frac{m_0}{m}\\right) - gt$' }
      ],
      tricks: [
        'स्टार ट्रिक — समान द्रव्यमान प्रत्यास्थ टक्कर: यदि $m_1 = m_2$ व $e = 1$ (सम्मुख), तो दोनों वेग आपस में बदल लेते हैं ($v_1 = u_2, v_2 = u_1$)! 2D तिर्यक टक्कर (एक विराम में) में दोनों $90^\\circ$ पर जाते हैं!',
        'स्टार ट्रिक — $v_{\\text{cm}}$ से तुरंत $v_1, v_2$: लंबे सूत्र के बजाय $v_{\\text{cm}} = \\frac{m_1 u_1 + m_2 u_2}{m_1 + m_2}$ निकालें; फिर प्रत्यास्थ ($e=1$) टक्कर में सीधे $v_1 = 2v_{\\text{cm}} - u_1$ तथा $v_2 = 2v_{\\text{cm}} - u_2$!',
        'स्टार ट्रिक — भारी दीवार से टक्कर: $M \\gg m$ वाली स्थिर दीवार से टकराकर वेग $v_1 = -e u_1$; यदि दीवार $V$ से चले तो $v_1 = (1 + e)V - e u_1$।',
        'स्टार ट्रिक — अधिकतम स्प्रिंग संपीड़न ऊर्जा: जब $m_1$ स्थिर $m_2$ (स्प्रिंग सहित) से टकराता है, तो अधिकतम संपीड़न पर दोनों $v_{\\text{cm}}$ से चलते हैं और अधिकतम स्प्रिंग ऊर्जा $= \\frac{1}{2}\\mu u_{\\text{rel}}^2$ होती है!'
      ],
      pyqFocus: [
        'चकती/गोला गुहा विस्थापन PYQ: $R$ त्रिज्या की चकती से किनारे पर $R/2$ त्रिज्या की चकती काटने पर COM $\\frac{R}{6}$ खिसकता है; ठोस गोले से $R/2$ गोला काटने पर $\\frac{R}{14}$ खिसकता है!',
        'बैलिस्टिक पेंडुलम का जाल: गोली धँसते समय यांत्रिक ऊर्जा कभी संरक्षित न करें! चरण 1: टक्कर में संवेग संरक्षण ($mv = (m+M)V$)। चरण 2: झूलते समय ऊर्जा संरक्षण ($\\frac{1}{2}(m+M)V^2 = (m+M)gh$)।',
        'फर्श से तिर्यक टकराहट: ऊर्ध्वाधर से $\\theta$ कोण पर गिरने वाली गेंद का $v_x$ नियत रहता है और $v_y\' = e v_y$, अतः $\\tan\\theta_{\\text{परावर्तन}} = \\frac{\\tan\\theta_{\\text{आपतन}}}{e}$।'
      ]
    }
  },

  // ==================== 6. ROTATIONAL MOTION ====================
  {
    chapterId: 'phy-rotation',
    subject: 'physics',
    weight: 1,
    readTime: '11 min',
    teacherStyle: 'Manzil 2027 · Physics (Saleem Sir / Rahul Sir style)',
    youtubeQuery: 'Manzil 2027 Rotational Motion One Shot JEE Wallah',
    diagrams: [],
    en: {
      title: 'Rotational Motion',
      tagline: 'MOI theorems, torque, angular momentum conservation & pure rolling on inclines.',
      topics: [
        {
          heading: '1. Moment of Inertia (MOI) & Axis Theorems',
          points: [
            'MOI about an axis: $I = \\sum m_i r_i^2 = \\int r^2\\,dm = M K^2$, where $K = \\sqrt{I/M}$ is the radius of gyration. $I$ depends on mass distribution and the chosen axis.',
            'Parallel Axis Theorem (valid for ANY 2D/3D body): $I = I_{\\text{cm}} + Md^2$, where $d$ is the perpendicular distance between the parallel axes.',
            'Perpendicular Axis Theorem (valid ONLY for flat 2D planar laminas): $I_z = I_x + I_y$, where $x, y$ lie in the plane and $z$ is perpendicular to it.',
            'Cutting/Symmetry Rule: Removing a symmetric pie-slice of a ring or disc keeps the MOI formula in terms of remaining mass identical ($I = M_{\\text{rem}} R^2$ for ring arc, $\\frac{1}{2}M_{\\text{rem}}R^2$ for disc sector).'
          ]
        },
        {
          heading: '2. Standard MOI Table & Torque Dynamics',
          points: [
            'Rod (length $L$): Centre $I = \\frac{ML^2}{12}$; End $I = \\frac{ML^2}{3}$. Rectangular plate ($a \\times b$, $\\perp$ centre): $I = \\frac{M(a^2+b^2)}{12}$.',
            'Ring/Hollow Cylinder: $I = MR^2$ (axis), $\\frac{1}{2}MR^2$ (diameter). Disc/Solid Cylinder: $I = \\frac{1}{2}MR^2$ (axis), $\\frac{1}{4}MR^2$ (diameter).',
            'Hollow Sphere: $I = \\frac{2}{3}MR^2$. Solid Sphere: $I = \\frac{2}{5}MR^2$. Solid Cone (symmetry axis): $I = \\frac{3}{10}MR^2$.',
            'Torque: $\\vec{\\tau} = \\vec{r} \\times \\vec{F} = r_{\\perp} F = I\\vec{\\alpha}$. Rotational Work $W = \\int \\tau\\,d\\theta$ and Rotational Power $P = \\tau\\omega$.'
          ]
        },
        {
          heading: '3. Angular Momentum & Its Conservation',
          points: [
            'Particle angular momentum about O: $\\vec{L} = \\vec{r} \\times \\vec{p} = m v r_{\\perp}$. Rigid body in combined motion: $\\vec{L}_O = \\vec{L}_{\\text{cm}} + \\vec{r}_{\\text{cm}} \\times M\\vec{v}_{\\text{cm}} = I_{\\text{cm}}\\vec{\\omega} + \\vec{r}_{\\text{cm}} \\times M\\vec{v}_{\\text{cm}}$.',
            'Conservation of $\\vec{L}$: $\\vec{\\tau}_{\\text{ext}} = \\frac{d\\vec{L}}{dt}$. If $\\vec{\\tau}_{\\text{ext}} = 0$ about a chosen point/axis, then $I_1\\omega_1 = I_2\\omega_2$ (e.g., ice skater, disc dropped on rotating disc).',
            'Angular Impulse: $\\vec{J}_{\\text{ang}} = \\int \\vec{\\tau}\\,dt = \\Delta\\vec{L}$. Note: In a disc-on-disc inelastic drop, $\\omega_f = \\frac{I_1\\omega_1 + I_2\\omega_2}{I_1 + I_2}$ and KE is lost: $\\Delta K = \\frac{1}{2}\\frac{I_1 I_2}{I_1 + I_2}(\\omega_1 - \\omega_2)^2$.'
          ]
        },
        {
          heading: '4. Pure Rolling (Rolling Without Slipping) & IAOR',
          points: [
            'Condition for pure rolling on stationary ground: $v_{\\text{cm}} = \\omega R$ and $a_{\\text{cm}} = \\alpha R$ (contact point has zero instantaneous velocity).',
            'Velocities on a rolling wheel: Bottom $= 0$, Centre $= v$, Top $= 2v$, any point at angle $\\theta$ from bottom has speed $v_P = 2v\\sin(\\theta/2)$.',
            'Instantaneous Axis of Rotation (IAOR) passes through the bottom contact point: $K_{\\text{total}} = \\frac{1}{2}I_{\\text{IAOR}}\\omega^2 = \\frac{1}{2}Mv^2 + \\frac{1}{2}I_{\\text{cm}}\\omega^2 = \\frac{1}{2}Mv^2\\left(1 + \\frac{K^2}{R^2}\\right)$.',
            'Pure rolling on a moving surface (velocity $v_s$): $v_{\\text{cm}} - \\omega R = v_s$.'
          ]
        },
        {
          heading: '5. Rolling on an Incline & Toppling',
          points: [
            'Rolling down a rough incline of angle $\\theta$: $a = \\frac{g\\sin\\theta}{1 + K^2/R^2}$, static friction $f = \\frac{mg\\sin\\theta}{1 + R^2/K^2}$ (acts UP the incline to provide clockwise torque!).',
            'Minimum friction coefficient for pure rolling: $\\mu_{\\min} = \\frac{\\tan\\theta}{1 + R^2/K^2}$. Final speed from height $h$: $v = \\sqrt{\\frac{2gh}{1 + K^2/R^2}}$.',
            'Toppling of a cube/block (width $b$, height $h$): Block topples before slipping if torque of pushing force overcomes restoring gravity torque before $F$ reaches $\\mu mg$. On incline, cube topples at $\\tan\\theta > \\frac{b}{h}$.'
          ]
        }
      ],
      formulas: [
        { name: 'Parallel & Perp. Axis Theorems', expr: '$I = I_{\\text{cm}} + Md^2, \\qquad I_z = I_x + I_y \\text{ (2D)}$' },
        { name: 'Standard $K^2/R^2$ Values', expr: '$\\text{Solid Sph: }\\frac{2}{5},\\; \\text{Disc: }\\frac{1}{2},\\; \\text{Hollow Sph: }\\frac{2}{3},\\; \\text{Ring: }1$' },
        { name: 'Torque & Angular Momentum', expr: '$\\vec{\\tau} = \\vec{r} \\times \\vec{F} = I\\vec{\\alpha}, \\quad \\vec{L} = \\vec{r} \\times \\vec{p} = I\\vec{\\omega}$' },
        { name: 'Combined Rigid Body $L$', expr: '$\\vec{L}_O = I_{\\text{cm}}\\vec{\\omega} + \\vec{r}_{\\text{cm}} \\times M\\vec{v}_{\\text{cm}}$' },
        { name: 'Total Rolling Kinetic Energy', expr: '$K_{\\text{total}} = \\frac{1}{2}Mv^2\\left(1 + \\frac{K^2}{R^2}\\right), \\quad \\frac{K_{\\text{rot}}}{K_{\\text{trans}}} = \\frac{K^2}{R^2}$' },
        { name: 'Pure Rolling Accel. on Incline', expr: '$a = \\frac{g\\sin\\theta}{1 + K^2/R^2}$' },
        { name: 'Static Friction in Rolling', expr: '$f = \\frac{mg\\sin\\theta}{1 + R^2/K^2}$' },
        { name: 'Min $\\mu$ for Pure Rolling', expr: '$\\mu_{\\min} = \\frac{\\tan\\theta}{1 + R^2/K^2}$' },
        { name: 'Rolling Speed from Height $h$', expr: '$v = \\sqrt{\\frac{2gh}{1 + K^2/R^2}}$' },
        { name: 'Rotational Kinematics', expr: '$\\omega = \\omega_0 + \\alpha t, \\quad \\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^2, \\quad \\omega^2 = \\omega_0^2 + 2\\alpha\\theta$' }
      ],
      tricks: [
        'Star Trick — Incline Race Order: Smaller $K^2/R^2$ wins! Memorize the winner sequence: Solid Sphere ($0.4$) > Disc/Solid Cylinder ($0.5$) > Hollow Sphere ($0.67$) > Ring/Hollow Cylinder ($1.0$). Independent of mass and radius!',
        'Star Trick — Zero Friction Rolling Height: If you pull a rolling body horizontally at height $h = \\frac{K^2}{R}$ ABOVE its centre, friction needed for pure rolling is ZERO! (For a disc, $h = R/2$; for a solid sphere, $h = 2R/5$.)',
        'Star Trick — Bullet Hitting Hinged Rod: Linear momentum is NOT conserved (hinge exerts impulsive reaction!), so ALWAYS conserve angular momentum about the HINGE: $mvx = I_{\\text{hinge}}\\omega$.',
        'Star Trick — Pure Rolling on Smooth Ground: If a ball rolls purely on a smooth horizontal floor, friction is ZERO (no tendency to slip), and it rolls forever at constant $v$ and $\\omega$.'
      ],
      pyqFocus: [
        'NTA\'s #1 Rotation Question: MOI of composite/cut bodies using Parallel + Perpendicular Axis Theorems (e.g., 4 spheres at corners of a square, disc with smaller disc removed, tangent axis of sphere $I = \\frac{7}{5}MR^2$).',
        'Friction Direction Trap: Rolling DOWN an incline with gravity only $\\implies$ friction acts UP the incline. Rolling UP an incline (released with upward velocity) $\\implies$ friction STILL acts UP the incline (to slow down $\\omega$ as $v$ decreases)!',
        'Slipping to Pure Rolling on Rough Flat Ground: A sphere thrown with $v_0$ and $\\omega_0 = 0$ reaches pure rolling when $v = \\frac{v_0}{1 + K^2/R^2}$ (for solid sphere, $v = \\frac{5}{7}v_0$; for disc, $v = \\frac{2}{3}v_0$) — instant via $\\vec{L}$ conservation about ground contact point!'
      ]
    },
    hi: {
      title: 'घूर्णन गति (Rotational Motion)',
      tagline: 'जड़त्व आघूर्ण प्रमेय, बल-आघूर्ण, कोणीय संवेग संरक्षण और नत तल पर शुद्ध लोटनी गति।',
      topics: [
        {
          heading: '1. जड़त्व आघूर्ण (MOI) एवं अक्ष प्रमेय',
          points: [
            'किसी अक्ष के परितः जड़त्व आघूर्ण: $I = \\sum m_i r_i^2 = \\int r^2\\,dm = M K^2$, जहाँ $K = \\sqrt{I/M}$ घूर्णन त्रिज्या (radius of gyration) है।',
            'समांतर अक्ष प्रमेय (किसी भी 2D/3D पिंड हेतु मान्य): $I = I_{\\text{cm}} + Md^2$, जहाँ $d$ दोनों समांतर अक्षों के बीच लंब दूरी है।',
            'लंबवत अक्ष प्रमेय (केवल समतल 2D पटल हेतु मान्य): $I_z = I_x + I_y$, जहाँ $x, y$ तल में और $z$ तल के लंबवत है।',
            'सममिति नियम: वलय या चकती का कोई सममित त्रिज्यखंड काटने पर शेष द्रव्यमान $M_{\\text{rem}}$ के रूप में MOI सूत्र वही रहता है ($M_{\\text{rem}}R^2$ वलय चाप हेतु, $\\frac{1}{2}M_{\\text{rem}}R^2$ चकती खंड हेतु)।'
          ]
        },
        {
          heading: '2. मानक MOI सारणी एवं बल-आघूर्ण गतिकी',
          points: [
            'छड़ (लंबाई $L$): केंद्र से $I = \\frac{ML^2}{12}$; सिरे से $I = \\frac{ML^2}{3}$। आयताकार पटल ($a \\times b$, केंद्र लंबवत): $I = \\frac{M(a^2+b^2)}{12}$।',
            'वलय/खोखला बेलन: $I = MR^2$ (अक्ष), $\\frac{1}{2}MR^2$ (व्यास)। चकती/ठोस बेलन: $I = \\frac{1}{2}MR^2$ (अक्ष), $\\frac{1}{4}MR^2$ (व्यास)।',
            'खोखला गोला: $I = \\frac{2}{3}MR^2$। ठोस गोला: $I = \\frac{2}{5}MR^2$। ठोस शंकु (सममिति अक्ष): $I = \\frac{3}{10}MR^2$।',
            'बल-आघूर्ण: $\\vec{\\tau} = \\vec{r} \\times \\vec{F} = r_{\\perp} F = I\\vec{\\alpha}$। घूर्णन कार्य $W = \\int \\tau\\,d\\theta$ तथा घूर्णन शक्ति $P = \\tau\\omega$।'
          ]
        },
        {
          heading: '3. कोणीय संवेग एवं इसका संरक्षण',
          points: [
            'कण का कोणीय संवेग: $\\vec{L} = \\vec{r} \\times \\vec{p} = m v r_{\\perp}$। संयुक्त गति में दृढ़ पिंड: $\\vec{L}_O = I_{\\text{cm}}\\vec{\\omega} + \\vec{r}_{\\text{cm}} \\times M\\vec{v}_{\\text{cm}}$।',
            'कोणीय संवेग संरक्षण: $\\vec{\\tau}_{\\text{ext}} = \\frac{d\\vec{L}}{dt}$। यदि किसी बिंदु/अक्ष के परितः $\\vec{\\tau}_{\\text{ext}} = 0$, तो $I_1\\omega_1 = I_2\\omega_2$।',
            'कोणीय आवेग: $\\vec{J}_{\\text{ang}} = \\int \\vec{\\tau}\\,dt = \\Delta\\vec{L}$। घूमती चकती पर दूसरी चकती रखने पर $\\omega_f = \\frac{I_1\\omega_1 + I_2\\omega_2}{I_1 + I_2}$ तथा ऊर्जा हानि $\\Delta K = \\frac{1}{2}\\frac{I_1 I_2}{I_1 + I_2}(\\omega_1 - \\omega_2)^2$।'
          ]
        },
        {
          heading: '4. शुद्ध लोटनी गति (Pure Rolling) एवं IAOR',
          points: [
            'स्थिर सतह पर शुद्ध लोटनी शर्त: $v_{\\text{cm}} = \\omega R$ तथा $a_{\\text{cm}} = \\alpha R$ (संपर्क बिंदु का तात्क्षणिक वेग शून्य होता है)।',
            'लुढ़कते पहिए पर वेग: तल $= 0$, केंद्र $= v$, शीर्ष $= 2v$; तल से $\\theta$ कोण पर स्थित बिंदु की चाल $v_P = 2v\\sin(\\theta/2)$।',
            'तात्क्षणिक घूर्णन अक्ष (IAOR) निचले संपर्क बिंदु से गुजरता है: $K_{\\text{कुल}} = \\frac{1}{2}I_{\\text{IAOR}}\\omega^2 = \\frac{1}{2}Mv^2\\left(1 + \\frac{K^2}{R^2}\\right)$।',
            '$v_s$ वेग से चलती सतह पर शुद्ध लोटनी शर्त: $v_{\\text{cm}} - \\omega R = v_s$।'
          ]
        },
        {
          heading: '5. नत तल पर लोटनी गति एवं उलटना (Toppling)',
          points: [
            '$\\theta$ नत तल पर नीचे लुढ़कना: $a = \\frac{g\\sin\\theta}{1 + K^2/R^2}$, स्थैतिक घर्षण $f = \\frac{mg\\sin\\theta}{1 + R^2/K^2}$ (तल के ऊपर की ओर लगता है!)।',
            'शुद्ध लोटनी हेतु न्यूनतम घर्षण गुणांक: $\\mu_{\\min} = \\frac{\\tan\\theta}{1 + R^2/K^2}$। $h$ ऊँचाई से नीचे पहुँचने पर चाल: $v = \\sqrt{\\frac{2gh}{1 + K^2/R^2}}$।',
            'घन/ब्लॉक का उलटना (Toppling): यदि बाह्य बल का बल-आघूर्ण गुरुत्व के प्रत्यानयन बल-आघूर्ण से पहले अधिक हो जाए तो ब्लॉक फिसलने से पहले उलट जाएगा। नत तल पर $\\tan\\theta > \\frac{b}{h}$ पर उलटता है।'
          ]
        }
      ],
      formulas: [
        { name: 'समांतर व लंबवत अक्ष प्रमेय (Axis Theorems)', expr: '$I = I_{\\text{cm}} + Md^2, \\qquad I_z = I_x + I_y \\text{ (2D)}$' },
        { name: 'मानक $K^2/R^2$ मान (Shape Factor)', expr: '$\\text{Solid Sph: }\\frac{2}{5},\\; \\text{Disc: }\\frac{1}{2},\\; \\text{Hollow Sph: }\\frac{2}{3},\\; \\text{Ring: }1$' },
        { name: 'बल-आघूर्ण व कोणीय संवेग (Torque & L)', expr: '$\\vec{\\tau} = \\vec{r} \\times \\vec{F} = I\\vec{\\alpha}, \\quad \\vec{L} = \\vec{r} \\times \\vec{p} = I\\vec{\\omega}$' },
        { name: 'संयुक्त गति कोणीय संवेग (Total L)', expr: '$\\vec{L}_O = I_{\\text{cm}}\\vec{\\omega} + \\vec{r}_{\\text{cm}} \\times M\\vec{v}_{\\text{cm}}$' },
        { name: 'कुल लोटनी गतिज ऊर्जा (Rolling KE)', expr: '$K_{\\text{total}} = \\frac{1}{2}Mv^2\\left(1 + \\frac{K^2}{R^2}\\right), \\quad \\frac{K_{\\text{rot}}}{K_{\\text{trans}}} = \\frac{K^2}{R^2}$' },
        { name: 'नत तल पर लोटनी त्वरण (Incline Accel.)', expr: '$a = \\frac{g\\sin\\theta}{1 + K^2/R^2}$' },
        { name: 'लोटनी में स्थैतिक घर्षण (Rolling Friction)', expr: '$f = \\frac{mg\\sin\\theta}{1 + R^2/K^2}$' },
        { name: 'न्यूनतम घर्षण गुणांक (Min Mu)', expr: '$\\mu_{\\min} = \\frac{\\tan\\theta}{1 + R^2/K^2}$' },
        { name: 'h ऊँचाई से लोटनी चाल (Final Speed)', expr: '$v = \\sqrt{\\frac{2gh}{1 + K^2/R^2}}$' },
        { name: 'घूर्णन गतिकी समीकरण (Kinematics)', expr: '$\\omega = \\omega_0 + \\alpha t, \\quad \\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^2, \\quad \\omega^2 = \\omega_0^2 + 2\\alpha\\theta$' }
      ],
      tricks: [
        'स्टार ट्रिक — नत तल दौड़ का विजेता क्रम: जिसका $K^2/R^2$ कम, वह जीतेगा! क्रम याद रखें: ठोस गोला ($0.4$) > चकती/ठोस बेलन ($0.5$) > खोखला गोला ($0.67$) > वलय/खोखला बेलन ($1.0$) — द्रव्यमान व त्रिज्या से स्वतंत्र!',
        'स्टार ट्रिक — शून्य घर्षण ऊँचाई: केंद्र से $h = \\frac{K^2}{R}$ ऊँचाई पर क्षैतिज बल लगाने से बिना घर्षण शुद्ध लोटनी होती है (चकती हेतु $R/2$, ठोस गोले हेतु $2R/5$)।',
        'स्टार ट्रिक — कीलकित छड़ से गोली की टक्कर: रैखिक संवेग संरक्षित नहीं होता (कब्जे पर आवेगी बल लगता है!), अतः सदैव कब्जे (hinge) के परितः कोणीय संवेग संरक्षित करें: $mvx = I_{\\text{hinge}}\\omega$।',
        'स्टार ट्रिक — चिकनी समतल सतह पर शुद्ध लोटनी: यदि पहिया चिकनी क्षैतिज सतह पर पहले से शुद्ध लुढ़क रहा है, तो घर्षण शून्य होता है और वह सदा नियत $v, \\omega$ से लुढ़कता रहेगा।'
      ],
      pyqFocus: [
        'NTA का #1 घूर्णन प्रश्न: समांतर व लंबवत अक्ष प्रमेय से संयुक्त/कटे हुए पिंडों का MOI (जैसे वर्ग के कोनों पर 4 गोले, कटी हुई चकती, गोले की स्पर्श रेखा के परितः $I = \\frac{7}{5}MR^2$)।',
        'घर्षण दिशा का जाल: नत तल पर नीचे लुढ़कते समय घर्षण ऊपर की ओर लगता है। ऊपर की ओर लुढ़कते समय भी घर्षण ऊपर की ओर ही लगता है (ताकि $v$ के साथ $\\omega$ भी घटे)!',
        'खुरदरे फर्श पर फिसलन से शुद्ध लोटनी: $v_0$ वेग व $\\omega_0 = 0$ से फेंके गए गोले की शुद्ध लोटनी चाल $v = \\frac{v_0}{1 + K^2/R^2}$ (ठोस गोला $\\frac{5}{7}v_0$, चकती $\\frac{2}{3}v_0$) — संपर्क बिंदु के परितः $L$ संरक्षण से तुरंत हल!'
      ]
    }
  },

  // ==================== 7. GRAVITATION ====================
  {
    chapterId: 'phy-gravitation',
    subject: 'physics',
    weight: 1,
    readTime: '8 min',
    teacherStyle: 'Manzil 2027 · Physics (Saleem Sir / Rahul Sir style)',
    youtubeQuery: 'Manzil 2027 Gravitation One Shot JEE Wallah',
    diagrams: ['phy-g-variation'],
    en: {
      title: 'Gravitation',
      tagline: 'Super scoring 4–8 marks — variation of g, escape/orbital speeds & Kepler\'s laws.',
      topics: [
        {
          heading: '1. Newton\'s Law & Gravitational Field Intensity ($E$)',
          points: [
            'Newton\'s Law: $F = \\frac{Gm_1 m_2}{r^2}$ (always attractive, central, conservative, independent of medium), with $G = 6.67 \\times 10^{-11}\\text{ N m}^2\\text{kg}^{-2}$.',
            'Gravitational Field $\\vec{E} = \\frac{\\vec{F}}{m}$. Outside any spherical mass ($r \\ge R$): $E = \\frac{GM}{r^2}$ (acts as if entire mass is at the centre).',
            'Hollow Spherical Shell: Inside ($r < R$), $E = 0$ everywhere! At surface $E = \\frac{GM}{R^2}$.',
            'Solid Uniform Sphere: Inside ($r < R$), $E = \\frac{GMr}{R^3} = \\frac{4}{3}\\pi G\\rho r \\propto r$. Uniform Ring (axis): $E = \\frac{GMx}{(R^2 + x^2)^{3/2}}$ (max at $x = \\pm R/\\sqrt{2}$).'
          ]
        },
        {
          heading: '2. Variation of Acceleration due to Gravity ($g$)',
          points: [
            'Surface value: $g = \\frac{GM}{R^2} = \\frac{4}{3}\\pi G\\rho R \\approx 9.8\\text{ m/s}^2$.',
            'Altitude $h$: Exact $g_h = g\\left(\\frac{R}{R + h}\\right)^2$. For $h \\ll R$: $g_h \\approx g\\left(1 - \\frac{2h}{R}\\right)$.',
            'Depth $d$: Exact for uniform Earth $g_d = g\\left(1 - \\frac{d}{R}\\right)$. At the centre ($d = R$), $g = 0$ (weight is zero, mass unchanged).',
            'Earth\'s Rotation (latitude $\\lambda$): $g\' = g - R\\omega^2\\cos^2\\lambda$. Effect is maximum at equator ($\\lambda = 0^\\circ$) and zero at poles ($\\lambda = 90^\\circ$). Also $g_{\\text{pole}} > g_{\\text{eq}}$ due to equatorial bulge.'
          ]
        },
        {
          heading: '3. Gravitational Potential ($V$) & Potential Energy ($U$)',
          points: [
            'Potential $V = \\frac{U}{m} = -\\int_\\infty^r \\vec{E}\\cdot d\\vec{r}$ (always negative, zero at $\\infty$). Point mass: $V = -\\frac{GM}{r}$, two-mass system: $U = -\\frac{Gm_1 m_2}{r}$.',
            'Hollow Shell: Outside $V = -\\frac{GM}{r}$; Inside ($r \\le R$) $V = -\\frac{GM}{R} = \\text{constant}$!',
            'Solid Uniform Sphere: Inside $V = -\\frac{GM}{2R^3}(3R^2 - r^2)$. At centre $V_{\\text{centre}} = -\\frac{3GM}{2R} = 1.5 V_{\\text{surface}}$.',
            'Work done to lift a mass $m$ from Earth\'s surface to height $h$: $\\Delta U = \\frac{mgh}{1 + h/R}$ (reduces to $mgh$ when $h \\ll R$, and $\\frac{mgR}{2}$ when $h = R$).'
          ]
        },
        {
          heading: '4. Escape Velocity & Satellite Motion',
          points: [
            'Escape Velocity (minimum speed to reach $\\infty$ with zero speed): $v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR} = R\\sqrt{\\frac{8}{3}\\pi G\\rho} \\approx 11.2\\text{ km/s}$ (independent of projectile mass & launch angle!).',
            'Circular Orbit (radius $r = R + h$): Orbital speed $v_o = \\sqrt{\\frac{GM}{r}}$. Near Earth ($h \\ll R$): $v_o = \\sqrt{gR} \\approx 7.9\\text{ km/s}$ and $v_e = \\sqrt{2} v_o$.',
            'Satellite Energies: $K = +\\frac{GMm}{2r}$, $U = -\\frac{GMm}{r}$, Total Energy $E = K + U = -\\frac{GMm}{2r} = -K = \\frac{U}{2}$. Binding Energy $= -E = +\\frac{GMm}{2r}$.',
            'Geostationary Satellite: Equatorial plane, West-to-East, $T = 24\\text{ hr}$, $h \\approx 36,000\\text{ km}$ ($r \\approx 6.6 R_E$). Inside any orbiting satellite, astronauts experience weightlessness ($N = 0$).'
          ]
        },
        {
          heading: '5. Kepler\'s Laws & Elliptical Orbits',
          points: [
            '1st Law (Orbits): Every planet orbits the Sun in an ellipse with the Sun at one focus.',
            '2nd Law (Areas): Areal velocity $\\frac{dA}{dt} = \\frac{L}{2m} = \\text{constant}$ (direct consequence of angular momentum conservation since gravity is central!).',
            '3rd Law (Periods): $T^2 = \\frac{4\\pi^2}{GM} a^3 \\implies T^2 \\propto a^3$, where $a = \\frac{r_{\\max} + r_{\\min}}{2}$ is the semi-major axis.',
            'Elliptical Orbit Speeds: $r_{\\min} v_{\\max} = r_{\\max} v_{\\min}$ with $r_{\\min} = a(1-e)$ and $r_{\\max} = a(1+e)$, so $\\frac{v_{\\max}}{v_{\\min}} = \\frac{1+e}{1-e}$. Total Energy $E = -\\frac{GMm}{2a}$.'
          ]
        }
      ],
      formulas: [
        { name: 'Variation of $g$ (Exact)', expr: '$g_h = g\\left(\\frac{R}{R+h}\\right)^2, \\quad g_d = g\\left(1 - \\frac{d}{R}\\right)$' },
        { name: 'Rotation Effect on $g$', expr: '$g\' = g - R\\omega^2\\cos^2\\lambda$' },
        { name: 'Solid Sphere Inside $E$ & $V$', expr: '$E = \\frac{GMr}{R^3}, \\quad V = -\\frac{GM}{2R^3}(3R^2 - r^2)$' },
        { name: 'Exact Potential Energy Gain', expr: '$\\Delta U = \\frac{mgh}{1 + h/R}$' },
        { name: 'Escape & Orbital Velocity', expr: '$v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR}, \\quad v_o = \\sqrt{\\frac{GM}{r}}$' },
        { name: 'Satellite Energy Trio', expr: '$E = -K = \\frac{U}{2} = -\\frac{GMm}{2r}$' },
        { name: 'Energy to Change Orbit', expr: '$\\Delta E = \\frac{GMm}{2}\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right)$' },
        { name: 'Kepler\'s 2nd & 3rd Laws', expr: '$\\frac{dA}{dt} = \\frac{L}{2m} = \\text{const}, \\quad T^2 = \\frac{4\\pi^2}{GM}a^3$' },
        { name: 'Elliptical Orbit Speed Ratio', expr: '$\\frac{v_{\\max}}{v_{\\min}} = \\frac{r_{\\max}}{r_{\\min}} = \\frac{1+e}{1-e}$' },
        { name: 'Interstellar Speed ($v > v_e$)', expr: '$v_{\\infty} = \\sqrt{v^2 - v_e^2}$' }
      ],
      tricks: [
        'Star Trick — Height vs Depth Equality: For small $h \\ll R$, $g_h = g_d \\implies d = 2h$! (Watch out: if $h$ is large like $h = R$, use the exact formula!)',
        'Star Trick — Thrown with Fraction of $v_e$: If launched vertically at $v = k v_e$ ($k < 1$), max height reached is $h = \\frac{k^2 R}{1 - k^2}$ in 2 seconds! (For $v = v_e/2$, $k = 1/2 \\implies h = R/3$.)',
        'Star Trick — Spherical Cavity Inside Earth: Gravitational field inside a spherical cavity carved out of a uniform solid sphere is UNIFORM everywhere: $\\vec{E} = \\frac{4}{3}\\pi G\\rho\\,\\vec{O_{\\text{cavity}} O_{\\text{sphere}}}$!',
        'Star Trick — Tunnel Through Earth: A particle dropped in ANY smooth straight tunnel through Earth (even a chord not passing through centre!) executes SHM with exact period $T = 2\\pi\\sqrt{\\frac{R}{g}} \\approx 84.6\\text{ min}$!'
      ],
      pyqFocus: [
        'Binomial Trap on $g_h$: NTA often asks for height where $g$ drops to $g/4$ or $36\\%$ of surface $g$. NEVER use $1 - 2h/R$ here — use exact $\\left(\\frac{R}{R+h}\\right)^2$ ($g/4 \\implies h = R$)!',
        'If a satellite drops to a LOWER orbit due to slight atmospheric drag, its total energy $E$ decreases (more negative), potential energy $U$ decreases, BUT its kinetic energy $K$ and orbital speed $v_o$ INCREASE!',
        'Weightlessness at Equator: Earth\'s rotation speed needed for objects at equator to feel zero weight is $\\omega = \\sqrt{g/R} \\approx 17\\,\\omega_{\\text{present}}$ (day length $\\approx 84.6\\text{ min}$).'
      ]
    },
    hi: {
      title: 'गुरुत्वाकर्षण (Gravitation)',
      tagline: 'आसान 4–8 अंक — g का परिवर्तन, पलायन/कक्षीय वेग और केप्लर के नियम।',
      topics: [
        {
          heading: '1. न्यूटन का नियम एवं गुरुत्वीय क्षेत्र तीव्रता ($E$)',
          points: [
            'न्यूटन का नियम: $F = \\frac{Gm_1 m_2}{r^2}$ (सदैव आकर्षक, केंद्रीय, संरक्षी, माध्यम से स्वतंत्र), जहाँ $G = 6.67 \\times 10^{-11}\\text{ N m}^2\\text{kg}^{-2}$।',
            'गुरुत्वीय क्षेत्र $\\vec{E} = \\frac{\\vec{F}}{m}$। किसी भी गोलाकार द्रव्यमान के बाहर ($r \\ge R$): $E = \\frac{GM}{r^2}$ (संपूर्ण द्रव्यमान केंद्र पर केंद्रित मानें)।',
            'खोखला गोलीय कोश (Hollow Shell): अंदर ($r < R$) प्रत्येक बिंदु पर $E = 0$! सतह पर $E = \\frac{GM}{R^2}$।',
            'ठोस एकसमान गोला: अंदर ($r < R$) $E = \\frac{GMr}{R^3} = \\frac{4}{3}\\pi G\\rho r \\propto r$। एकसमान वलय के अक्ष पर $E = \\frac{GMx}{(R^2 + x^2)^{3/2}}$ (अधिकतम $x = \\pm R/\\sqrt{2}$ पर)।'
          ]
        },
        {
          heading: '2. गुरुत्वीय त्वरण ($g$) में परिवर्तन',
          points: [
            'सतह पर मान: $g = \\frac{GM}{R^2} = \\frac{4}{3}\\pi G\\rho R \\approx 9.8\\text{ m/s}^2$।',
            'ऊँचाई $h$ पर: सटीक सूत्र $g_h = g\\left(\\frac{R}{R + h}\\right)^2$। यदि $h \\ll R$: $g_h \\approx g\\left(1 - \\frac{2h}{R}\\right)$।',
            'गहराई $d$ पर: एकसमान पृथ्वी हेतु सटीक सूत्र $g_d = g\\left(1 - \\frac{d}{R}\\right)$। केंद्र पर ($d = R$) $g = 0$ (भार शून्य, द्रव्यमान अपरिवर्तित)।',
            'पृथ्वी के घूर्णन (अक्षांश $\\lambda$) का प्रभाव: $g\' = g - R\\omega^2\\cos^2\\lambda$। भूमध्य रेखा ($\\lambda = 0^\\circ$) पर अधिकतम कमी और ध्रुवों ($\\lambda = 90^\\circ$) पर शून्य प्रभाव।'
          ]
        },
        {
          heading: '3. गुरुत्वीय विभव ($V$) एवं स्थितिज ऊर्जा ($U$)',
          points: [
            'विभव $V = \\frac{U}{m} = -\\int_\\infty^r \\vec{E}\\cdot d\\vec{r}$ (सदैव ऋणात्मक, अनंत पर शून्य)। बिंदु द्रव्यमान: $V = -\\frac{GM}{r}$, दो द्रव्यमान: $U = -\\frac{Gm_1 m_2}{r}$।',
            'खोखला कोश: बाहर $V = -\\frac{GM}{r}$; अंदर ($r \\le R$) $V = -\\frac{GM}{R} = \\text{नियत}$!',
            'ठोस एकसमान गोला: अंदर $V = -\\frac{GM}{2R^3}(3R^2 - r^2)$। केंद्र पर $V_{\\text{केंद्र}} = -\\frac{3GM}{2R} = 1.5 V_{\\text{सतह}}$।',
            'सतह से $h$ ऊँचाई तक द्रव्यमान $m$ उठाने में कार्य: $\\Delta U = \\frac{mgh}{1 + h/R}$ ($h \\ll R$ पर $mgh$, तथा $h = R$ पर $\\frac{mgR}{2}$)।'
          ]
        },
        {
          heading: '4. पलायन वेग एवं उपग्रह गति (Escape & Satellite)',
          points: [
            'पलायन वेग: $v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR} = R\\sqrt{\\frac{8}{3}\\pi G\\rho} \\approx 11.2\\text{ km/s}$ (पिंड के द्रव्यमान व प्रक्षेपण कोण से स्वतंत्र!)।',
            'वृत्तीय कक्षा ($r = R + h$): कक्षीय वेग $v_o = \\sqrt{\\frac{GM}{r}}$। पृथ्वी के निकट ($h \\ll R$): $v_o = \\sqrt{gR} \\approx 7.9\\text{ km/s}$ तथा $v_e = \\sqrt{2} v_o$।',
            'उपग्रह की ऊर्जाएँ: $K = +\\frac{GMm}{2r}$, $U = -\\frac{GMm}{r}$, कुल ऊर्जा $E = -\\frac{GMm}{2r} = -K = \\frac{U}{2}$। बंधन ऊर्जा $= -E = +\\frac{GMm}{2r}$।',
            'भू-स्थिर उपग्रह (Geostationary): विषुवतीय तल, पश्चिम से पूर्व, $T = 24\\text{ घंटे}$, $h \\approx 36,000\\text{ km}$। कक्षा में प्रत्येक उपग्रह के भीतर भारहीनता ($N = 0$) होती है।'
          ]
        },
        {
          heading: '5. केप्लर के नियम एवं दीर्घवृत्तीय कक्षाएँ',
          points: [
            'प्रथम नियम (कक्षाएँ): प्रत्येक ग्रह सूर्य के चारों ओर दीर्घवृत्तीय कक्षा में घूमता है और सूर्य एक नाभि पर होता है।',
            'द्वितीय नियम (क्षेत्रफल): क्षेत्रीय वेग $\\frac{dA}{dt} = \\frac{L}{2m} = \\text{नियत}$ (केंद्रीय बल के कारण कोणीय संवेग संरक्षण का सीधा परिणाम!)।',
            'तृतीय नियम (आवर्तकाल): $T^2 = \\frac{4\\pi^2}{GM} a^3 \\implies T^2 \\propto a^3$, जहाँ $a = \\frac{r_{\\max} + r_{\\min}}{2}$ अर्ध-दीर्घ अक्ष है।',
            'दीर्घवृत्तीय कक्षा चाल: $r_{\\min} v_{\\max} = r_{\\max} v_{\\min}$, अतः $\\frac{v_{\\max}}{v_{\\min}} = \\frac{1+e}{1-e}$। कुल ऊर्जा $E = -\\frac{GMm}{2a}$।'
          ]
        }
      ],
      formulas: [
        { name: 'g का सटीक परिवर्तन (Exact g)', expr: '$g_h = g\\left(\\frac{R}{R+h}\\right)^2, \\quad g_d = g\\left(1 - \\frac{d}{R}\\right)$' },
        { name: 'घूर्णन का g पर प्रभाव (Rotation)', expr: '$g\' = g - R\\omega^2\\cos^2\\lambda$' },
        { name: 'ठोस गोले के भीतर E व V', expr: '$E = \\frac{GMr}{R^3}, \\quad V = -\\frac{GM}{2R^3}(3R^2 - r^2)$' },
        { name: 'स्थितिज ऊर्जा वृद्धि (Exact PE Gain)', expr: '$\\Delta U = \\frac{mgh}{1 + h/R}$' },
        { name: 'पलायन व कक्षीय वेग (Escape & Orbital)', expr: '$v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR}, \\quad v_o = \\sqrt{\\frac{GM}{r}}$' },
        { name: 'उपग्रह ऊर्जा त्रयी (Energy Trio)', expr: '$E = -K = \\frac{U}{2} = -\\frac{GMm}{2r}$' },
        { name: 'कक्षा बदलने हेतु ऊर्जा (Orbit Shift)', expr: '$\\Delta E = \\frac{GMm}{2}\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right)$' },
        { name: 'केप्लर के द्वितीय व तृतीय नियम', expr: '$\\frac{dA}{dt} = \\frac{L}{2m} = \\text{const}, \\quad T^2 = \\frac{4\\pi^2}{GM}a^3$' },
        { name: 'दीर्घवृत्तीय चाल अनुपात (Ellipse Ratio)', expr: '$\\frac{v_{\\max}}{v_{\\min}} = \\frac{r_{\\max}}{r_{\\min}} = \\frac{1+e}{1-e}$' },
        { name: 'अंतरतारकीय चाल ($v > v_e$)', expr: '$v_{\\infty} = \\sqrt{v^2 - v_e^2}$' }
      ],
      tricks: [
        'स्टार ट्रिक — ऊँचाई बनाम गहराई समानता: छोटी ऊँचाई ($h \\ll R$) के लिए $g_h = g_d \\implies d = 2h$! (सावधान: $h$ बड़ा हो तो सटीक सूत्र लगाएँ!)',
        'स्टार ट्रिक — $v_e$ के अंश से प्रक्षेपण: यदि $v = k v_e$ ($k < 1$) से ऊपर फेंका जाए, तो अधिकतम ऊँचाई 2 सेकंड में: $h = \\frac{k^2 R}{1 - k^2}$ ($v = v_e/2 \\implies h = R/3$)।',
        'स्टार ट्रिक — पृथ्वी के भीतर गोलीय गुहा: एकसमान ठोस गोले के भीतर बनी गोलीय गुहा में हर जगह गुरुत्वीय क्षेत्र एकसमान (नियत) होता है: $\\vec{E} = \\frac{4}{3}\\pi G\\rho\\,\\vec{O_{\\text{cavity}} O_{\\text{sphere}}}$!',
        'स्टार ट्रिक — पृथ्वी के आर-पार सुरंग: पृथ्वी में किसी भी सीधी चिकनी सुरंग (चाहे जीवा ही क्यों न हो!) में गिराया गया कण SHM करता है, आवर्तकाल सदैव $T = 2\\pi\\sqrt{\\frac{R}{g}} \\approx 84.6\\text{ min}$!'
      ],
      pyqFocus: [
        '$g_h$ में द्विपद जाल: जब NTA पूछे कि $g$ किस ऊँचाई पर $g/4$ या $36\\%$ हो जाएगा, तो कभी $1 - 2h/R$ न लगाएँ — सटीक $\\left(\\frac{R}{R+h}\\right)^2$ लगाएँ ($g/4 \\implies h = R$)!',
        'वायु प्रतिरोध से उपग्रह के निचली कक्षा में गिरने पर कुल ऊर्जा $E$ व $U$ घटती है (अधिक ऋणात्मक), परंतु गतिज ऊर्जा $K$ और कक्षीय चाल $v_o$ बढ़ जाती है!',
        'भूमध्य रेखा पर भारहीनता: पृथ्वी को अपनी वर्तमान कोणीय चाल का लगभग $17$ गुना ($\\omega = \\sqrt{g/R}$, दिन $\\approx 84.6\\text{ min}$) तेज घूमना होगा।'
      ]
    }
  },

  // ==================== 8. PROPERTIES OF SOLIDS & FLUIDS ====================
  {
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    weight: 1,
    readTime: '10 min',
    teacherStyle: 'Manzil 2027 · Physics (Saleem Sir / Rahul Sir style)',
    youtubeQuery: 'Manzil 2027 Mechanical Properties of Solids and Fluids JEE Wallah',
    diagrams: ['phy-stress-strain'],
    en: {
      title: 'Properties of Solids & Fluids',
      tagline: 'High-ROI formulas — Hooke\'s law, Bernoulli, Stokes terminal speed & capillarity.',
      topics: [
        {
          heading: '1. Elasticity, Stress-Strain Curve & Elastic Energy',
          points: [
            'Stress $= \\frac{F_{\\text{restoring}}}{A}$, Strain $= \\frac{\\Delta L}{L}$. Within proportional limit (Hooke\'s law): Stress $\\propto$ Strain. Slope of Stress-Strain curve gives Young\'s modulus $Y$.',
            'Three Moduli: Young\'s $Y = \\frac{FL}{A\\Delta L}$; Bulk $B = -\\frac{\\Delta P}{\\Delta V / V}$ (Compressibility $= 1/B$); Shear $\\eta = \\frac{F/A}{\\phi}$. Poisson\'s ratio $\\sigma = -\\frac{\\Delta r/r}{\\Delta L/L}$ (theoretical $-1 < \\sigma < 0.5$, real solids $0 < \\sigma < 0.5$).',
            'Elastic Potential Energy Density: $u = \\frac{1}{2}\\times\\text{Stress}\\times\\text{Strain} = \\frac{1}{2}Y(\\text{Strain})^2 = \\frac{(\\text{Stress})^2}{2Y}$ (Area under stress-strain curve).',
            'Thermal Stress (clamped rod heated by $\\Delta T$): $\\text{Stress} = Y\\alpha\\Delta T$, Force $F = YA\\alpha\\Delta T$ (independent of length $L$!).'
          ]
        },
        {
          heading: '2. Fluid Statics, Pascal\'s Law & Buoyancy',
          points: [
            'Hydrostatic Pressure at depth $h$: $P = P_0 + \\rho g h$. Same horizontal level in a single continuous static fluid has equal pressure (Pascal\'s law: $\\frac{F_1}{A_1} = \\frac{F_2}{A_2}$).',
            'Accelerating Fluid: Horizontal acceleration $a \\implies$ free surface tilts backward at $\\tan\\theta = \\frac{a}{g}$. Vertical acceleration $a$ upward $\\implies P = P_0 + \\rho(g + a)h$.',
            'Archimedes Principle: Buoyant force $F_B = \\rho_{\\text{liq}} V_{\\text{sub}} g$ (acts at centre of buoyancy). Apparent weight $W_{\\text{app}} = W\\left(1 - \\frac{\\rho_{\\text{liq}}}{\\rho_{\\text{body}}}\\right)$.',
            'Floating Body: Weight $= F_B \\implies$ fraction submerged $= \\frac{V_{\\text{sub}}}{V} = \\frac{\\rho_{\\text{body}}}{\\rho_{\\text{liq}}}$ (independent of $g$!).'
          ]
        },
        {
          heading: '3. Fluid Dynamics: Continuity, Bernoulli & Efflux',
          points: [
            'Equation of Continuity (incompressible steady flow): $A_1 v_1 = A_2 v_2 = Q$ (volume flow rate). Narrower pipe $\\implies$ faster flow $\\implies$ lower pressure.',
            'Bernoulli\'s Theorem (ideal, non-viscous, irrotational): $P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{constant}$ (conservation of mechanical energy per unit volume!).',
            'Venturimeter flow speed: $v_1 = A_2\\sqrt{\\frac{2gh}{A_1^2 - A_2^2}}$. Magnus effect (spinning ball) & aerodynamic lift work on pressure difference $\\Delta P = \\frac{1}{2}\\rho(v_2^2 - v_1^2)$.',
            'Torricelli\'s Law (small orifice at depth $h$ in tank of height $H$): Efflux speed $v = \\sqrt{2gh}$, horizontal range $R = 2\\sqrt{h(H - h)}$ (maximum $R_{\\max} = H$ at $h = H/2$).'
          ]
        },
        {
          heading: '4. Viscosity, Stokes\' Law & Terminal Velocity',
          points: [
            'Newton\'s Law of Viscosity: $F = -\\eta A\\frac{dv}{dy}$. SI unit of $\\eta$: $\\text{Pa}\\cdot\\text{s} = \\text{N s m}^{-2} = 10\\text{ Poise}$. Liquid viscosity decreases with temperature; gas viscosity increases!',
            'Stokes\' Law (sphere of radius $r$ moving at speed $v$): Viscous drag $F_v = 6\\pi\\eta r v$.',
            'Terminal Velocity ($F_v + F_B = mg$): $v_T = \\frac{2r^2(\\rho - \\sigma)g}{9\\eta} \\propto r^2$. If $\\sigma > \\rho$ (air bubble in water), $v_T$ is upward!',
            'Reynolds Number: $R_e = \\frac{\\rho v D}{\\eta}$ ($< 1000$ laminar, $> 2000$ turbulent). Poiseuille\'s flow rate: $Q = \\frac{\\pi \\Delta P r^4}{8\\eta L}$ (hydraulic resistance $R_H = \\frac{8\\eta L}{\\pi r^4}$).'
          ]
        },
        {
          heading: '5. Surface Tension, Excess Pressure & Capillarity',
          points: [
            'Surface Tension $T = \\frac{F}{L} = \\frac{\\Delta U}{\\Delta A}$ (work done per unit increase in free surface area). Decreases with temperature and vanishes at critical temperature.',
            'Excess Pressure inside curved surface: Liquid drop or air bubble in liquid (1 free surface): $\\Delta P = \\frac{2T}{R}$. Soap bubble in air (2 free surfaces): $\\Delta P = \\frac{4T}{R}$.',
            'Contact Angle $\\theta$: Acute ($< 90^\\circ$) $\\implies$ adhesive $>$ cohesive $\\implies$ wets glass, concave meniscus, capillary RISE. Obtuse ($> 90^\\circ$, e.g. Hg-glass) $\\implies$ convex meniscus, capillary FALL.',
            'Capillary Rise (Jurin\'s Law): $h = \\frac{2T\\cos\\theta}{\\rho g r} = \\frac{2T}{\\rho g R_{\\text{meniscus}}}$, so $hr = \\text{constant}$ for a given liquid-tube pair.'
          ]
        }
      ],
      formulas: [
        { name: 'Young\'s Modulus & Wire Spring', expr: '$Y = \\frac{FL}{A\\Delta L}, \\quad k_{\\text{wire}} = \\frac{YA}{L}$' },
        { name: 'Elongation Under Own Weight', expr: '$\\Delta L_{\\text{self}} = \\frac{MgL}{2YA} = \\frac{\\rho g L^2}{2Y}$' },
        { name: 'Elastic Energy Density', expr: '$u = \\frac{1}{2}Y\\varepsilon^2 = \\frac{\\sigma^2}{2Y}$' },
        { name: 'Bernoulli\'s Equation', expr: '$P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{constant}$' },
        { name: 'Torricelli Efflux & Range', expr: '$v = \\sqrt{2gh}, \\quad R = 2\\sqrt{h(H - h)}$' },
        { name: 'Stokes\' Drag & Terminal Speed', expr: '$F_v = 6\\pi\\eta r v, \\quad v_T = \\frac{2r^2(\\rho - \\sigma)g}{9\\eta}$' },
        { name: 'Excess Pressure (Drop vs Bubble)', expr: '$\\Delta P_{\\text{drop}} = \\frac{2T}{R}, \\quad \\Delta P_{\\text{soap}} = \\frac{4T}{R}$' },
        { name: 'Capillary Rise (Jurin\'s Law)', expr: '$h = \\frac{2T\\cos\\theta}{\\rho g r}$' },
        { name: 'Merging $n$ Identical Drops', expr: '$R = n^{1/3}r, \\quad v_T\' = n^{2/3}v_T, \\quad \\Delta U = 4\\pi R^2 T(n^{1/3} - 1)$' },
        { name: 'Two Soap Bubbles Coalescing', expr: '$R = \\sqrt{R_1^2 + R_2^2} \\text{ (vacuum)}, \\quad R_{\\text{common}} = \\frac{R_1 R_2}{R_2 - R_1}$' }
      ],
      tricks: [
        'Star Trick — Wire as a Spring: Treat any elastic wire as a spring with $k = \\frac{YA}{L}$! Series/parallel wires follow standard spring rules, and self-weight elongation is simply half of end-load elongation: $\\Delta L = \\frac{MgL}{2YA}$.',
        'Star Trick — Merging $n$ Drops Shortcut: Volume stays constant $\\implies R = n^{1/3}r$. Instantly get: Terminal speed $v_T\' = n^{2/3}v_T$, surface energy released $\\Delta E = 4\\pi r^2 T(n - n^{2/3})$, temperature rise $\\Delta\\theta = \\frac{3T}{\\rho s}\\left(\\frac{1}{r} - \\frac{1}{R}\\right)$!',
        'Star Trick — Soap Bubble Work Trap: Always multiply by $2$ for soap bubbles (2 free surfaces)! Blowing radius $R_1 \\to R_2$ takes $W = 8\\pi T(R_2^2 - R_1^2)$, NOT $4\\pi T(R_2^2 - R_1^2)$.',
        'Star Trick — Floating Ice Melting Rule: Pure ice melts $\\implies$ water level UNCHANGED. Ice with heavy stone (sinks) $\\implies$ level FALLS. Ice with floating cork $\\implies$ level UNCHANGED!'
      ],
      pyqFocus: [
        'Capillary Tube of Insufficient Length ($l < h$): Liquid NEVER overflows! Instead, the meniscus flattens (contact angle increases to $\\theta\'$) so that $hR = l R\'$ is maintained: $\\cos\\theta\' = \\frac{l}{h}\\cos\\theta$.',
        'Breaking Stress Trap: Breaking stress is a material property — independent of length and cross-sectional area! Breaking FORCE $= \\text{Breaking Stress} \\times A$ scales with $r^2$, independent of length.',
        'Large Hole in Tank (Non-negligible $a/A$): When hole area $a$ is comparable to tank area $A$, Torricelli speed modifies to $v = \\sqrt{\\frac{2gh}{1 - (a/A)^2}}$ — a favorite NTA integer-type twist!'
      ]
    },
    hi: {
      title: 'ठोसों एवं तरलों के गुणधर्म (Properties of Solids & Fluids)',
      tagline: 'उच्च-लाभ सूत्र — हुक का नियम, बर्नोली, स्टोक्स सीमांत वेग और केशिकत्व।',
      topics: [
        {
          heading: '1. प्रत्यास्थता, प्रतिबल-विकृति वक्र एवं प्रत्यास्थ ऊर्जा',
          points: [
            'प्रतिबल $= \\frac{F_{\\text{प्रत्यानयन}}}{A}$, विकृति $= \\frac{\\Delta L}{L}$। समानुपातिकता सीमा में (हुक का नियम): प्रतिबल $\\propto$ विकृति। प्रतिबल-विकृति वक्र की ढाल यंग गुणांक $Y$ देती है।',
            'तीन गुणांक: यंग $Y = \\frac{FL}{A\\Delta L}$; आयतन $B = -\\frac{\\Delta P}{\\Delta V / V}$ (संपीड्यता $= 1/B$); अपरूपण $\\eta = \\frac{F/A}{\\phi}$। प्वासों अनुपात $\\sigma = -\\frac{\\Delta r/r}{\\Delta L/L}$ (व्यावहारिक ठोसों में $0 < \\sigma < 0.5$)।',
            'प्रत्यास्थ स्थितिज ऊर्जा घनत्व: $u = \\frac{1}{2}\\times\\text{प्रतिबल}\\times\\text{विकृति} = \\frac{1}{2}Y(\\text{विकृति})^2 = \\frac{(\\text{प्रतिबल})^2}{2Y}$ (वक्र के नीचे का क्षेत्रफल)।',
            'ऊष्मीय प्रतिबल (कसकर बँधी छड़ को $\\Delta T$ गर्म करने पर): प्रतिबल $= Y\\alpha\\Delta T$, बल $F = YA\\alpha\\Delta T$ (लंबाई $L$ से स्वतंत्र!)।'
          ]
        },
        {
          heading: '2. तरल स्थैतिकी, पास्कल का नियम एवं उत्प्लावन',
          points: [
            '$h$ गहराई पर द्रवस्थैतिक दाब: $P = P_0 + \\rho g h$। एक ही सतत स्थिर द्रव में समान क्षैतिज स्तर पर दाब बराबर होता है (पास्कल नियम: $\\frac{F_1}{A_1} = \\frac{F_2}{A_2}$)।',
            'त्वरित द्रव: क्षैतिज त्वरण $a \\implies$ मुक्त सतह पीछे की ओर $\\tan\\theta = \\frac{a}{g}$ कोण पर झुकती है। ऊपर त्वरण $a \\implies P = P_0 + \\rho(g + a)h$।',
            'आर्किमिडीज सिद्धांत: उत्प्लावन बल $F_B = \\rho_{\\text{द्रव}} V_{\\text{डूबा}} g$। आभासी भार $W_{\\text{app}} = W\\left(1 - \\frac{\\rho_{\\text{द्रव}}}{\\rho_{\\text{पिंड}}}\\right)$।',
            'तैरता पिंड: भार $= F_B \\implies$ डूबा हुआ अंश $= \\frac{V_{\\text{डूबा}}}{V} = \\frac{\\rho_{\\text{पिंड}}}{\\rho_{\\text{द्रव}}}$ ($g$ से स्वतंत्र!)।'
          ]
        },
        {
          heading: '3. तरल गतिकी: सातत्य, बर्नोली एवं बहिःस्राव',
          points: [
            'सातत्य समीकरण (असंपीड्य स्थायी प्रवाह): $A_1 v_1 = A_2 v_2 = Q$ (आयतन प्रवाह दर)। संकरा पाइप $\\implies$ अधिक वेग $\\implies$ कम दाब।',
            'बर्नोली प्रमेय (आदर्श, अश्यान द्रव): $P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{नियत}$ (एकांक आयतन की यांत्रिक ऊर्जा संरक्षण!)।',
            'वेंचुरीमीटर वेग: $v_1 = A_2\\sqrt{\\frac{2gh}{A_1^2 - A_2^2}}$। मैग्नस प्रभाव (घूमती गेंद) व हवाई जहाज उत्थापन $\\Delta P = \\frac{1}{2}\\rho(v_2^2 - v_1^2)$ पर कार्य करते हैं।',
            'टोरीसेली नियम ($H$ ऊँचाई के टैंक में $h$ गहराई पर छोटा छिद्र): बहिःस्राव वेग $v = \\sqrt{2gh}$, क्षैतिज परास $R = 2\\sqrt{h(H - h)}$ (अधिकतम $R_{\\max} = H$, $h = H/2$ पर)।'
          ]
        },
        {
          heading: '4. श्यानता, स्टोक्स नियम एवं सीमांत वेग',
          points: [
            'न्यूटन का श्यानता नियम: $F = -\\eta A\\frac{dv}{dy}$। $\\eta$ का SI मात्रक $\\text{Pa}\\cdot\\text{s} = 10\\text{ प्वाइज}$। ताप बढ़ने पर द्रवों की श्यानता घटती है, पर गैसों की बढ़ती है!',
            'स्टोक्स नियम ($r$ त्रिज्या के गोले पर): श्यान कर्षण बल $F_v = 6\\pi\\eta r v$।',
            'सीमांत वेग ($F_v + F_B = mg$): $v_T = \\frac{2r^2(\\rho - \\sigma)g}{9\\eta} \\propto r^2$। यदि $\\sigma > \\rho$ (जल में वायु बुलबुला), तो $v_T$ ऊपर की ओर होता है!',
            'रेनॉल्ड्स संख्या: $R_e = \\frac{\\rho v D}{\\eta}$ ($< 1000$ धारारेखीय, $> 2000$ विक्षुब्ध)। प्वाइज्युले प्रवाह दर: $Q = \\frac{\\pi \\Delta P r^4}{8\\eta L}$।'
          ]
        },
        {
          heading: '5. पृष्ठ तनाव, आधिक्य दाब एवं केशिकत्व (Capillarity)',
          points: [
            'पृष्ठ तनाव $T = \\frac{F}{L} = \\frac{\\Delta U}{\\Delta A}$ (एकांक मुक्त क्षेत्रफल वृद्धि में कार्य)। ताप बढ़ने पर घटता है और क्रांतिक ताप पर शून्य हो जाता है।',
            'आधिक्य दाब (Excess Pressure): द्रव बूँद या द्रव में वायु बुलबुला (1 मुक्त सतह): $\\Delta P = \\frac{2T}{R}$। हवा में साबुन का बुलबुला (2 मुक्त सतहें): $\\Delta P = \\frac{4T}{R}$।',
            'संपर्क कोण $\\theta$: न्यूनकोण ($< 90^\\circ$) $\\implies$ आसंजक $>$ ससंजक $\\implies$ अवतल मेनिस्कस, केशिका उन्नयन। अधिककोण ($> 90^\\circ$, पारा-काँच) $\\implies$ उत्तल मेनिस्कस, अवनमन।',
            'केशिका उन्नयन (ज्यूरिन नियम): $h = \\frac{2T\\cos\\theta}{\\rho g r} = \\frac{2T}{\\rho g R_{\\text{मेनिस्कस}}}$, अतः किसी द्रव-नली हेतु $hr = \\text{नियत}$।'
          ]
        }
      ],
      formulas: [
        { name: 'यंग गुणांक व तार स्प्रिंग (Young\'s)', expr: '$Y = \\frac{FL}{A\\Delta L}, \\quad k_{\\text{wire}} = \\frac{YA}{L}$' },
        { name: 'स्वयं के भार से विस्तार (Self Weight)', expr: '$\\Delta L_{\\text{self}} = \\frac{MgL}{2YA} = \\frac{\\rho g L^2}{2Y}$' },
        { name: 'प्रत्यास्थ ऊर्जा घनत्व (Energy Density)', expr: '$u = \\frac{1}{2}Y\\varepsilon^2 = \\frac{\\sigma^2}{2Y}$' },
        { name: 'बर्नोली समीकरण (Bernoulli Eq.)', expr: '$P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{constant}$' },
        { name: 'टोरीसेली वेग व परास (Torricelli)', expr: '$v = \\sqrt{2gh}, \\quad R = 2\\sqrt{h(H - h)}$' },
        { name: 'स्टोक्स बल व सीमांत वेग (Terminal v)', expr: '$F_v = 6\\pi\\eta r v, \\quad v_T = \\frac{2r^2(\\rho - \\sigma)g}{9\\eta}$' },
        { name: 'आधिक्य दाब (बूँद बनाम बुलबुला)', expr: '$\\Delta P_{\\text{drop}} = \\frac{2T}{R}, \\quad \\Delta P_{\\text{soap}} = \\frac{4T}{R}$' },
        { name: 'केशिका उन्नयन (Capillary Rise)', expr: '$h = \\frac{2T\\cos\\theta}{\\rho g r}$' },
        { name: 'n बूँदों का संलयन (Merging Drops)', expr: '$R = n^{1/3}r, \\quad v_T\' = n^{2/3}v_T, \\quad \\Delta U = 4\\pi R^2 T(n^{1/3} - 1)$' },
        { name: 'दो साबुन बुलबुलों का मिलना (Coalesce)', expr: '$R = \\sqrt{R_1^2 + R_2^2} \\text{ (निर्वात)}, \\quad R_{\\text{common}} = \\frac{R_1 R_2}{R_2 - R_1}$' }
      ],
      tricks: [
        'स्टार ट्रिक — तार को स्प्रिंग मानें: किसी भी प्रत्यास्थ तार को $k = \\frac{YA}{L}$ वाला स्प्रिंग मानें! श्रेणी/समांतर तार स्प्रिंग नियम से हल होंगे, और स्वयं के भार से विस्तार सीधे आधा होता है: $\\Delta L = \\frac{MgL}{2YA}$।',
        'स्टार ट्रिक — $n$ बूँदें मिलाने का शॉर्टकट: आयतन नियत $\\implies R = n^{1/3}r$। तुरंत निकालें: सीमांत वेग $v_T\' = n^{2/3}v_T$, मुक्त ऊर्जा $\\Delta E = 4\\pi r^2 T(n - n^{2/3})$, ताप वृद्धि $\\Delta\\theta = \\frac{3T}{\\rho s}\\left(\\frac{1}{r} - \\frac{1}{R}\\right)$!',
        'स्टार ट्रिक — साबुन बुलबुला कार्य जाल: साबुन के बुलबुले की 2 मुक्त सतहें होती हैं! त्रिज्या $R_1 \\to R_2$ करने में कार्य $W = 8\\pi T(R_2^2 - R_1^2)$ (न कि $4\\pi T$) होता है।',
        'स्टार ट्रिक — तैरती बर्फ पिघलना: शुद्ध बर्फ पिघले $\\implies$ जल स्तर अपरिवर्तित। पत्थर वाली बर्फ (डूबने वाला) $\\implies$ स्तर गिरेगा। कॉर्क वाली बर्फ (तैरने वाला) $\\implies$ स्तर अपरिवर्तित!'
      ],
      pyqFocus: [
        'अपर्याप्त लंबाई की केशिका नली ($l < h$): द्रव कभी बाहर नहीं छलकता! बल्कि मेनिस्कस चपटा होकर वक्रता त्रिज्या बढ़ा लेता है ताकि $hR = l R\'$ बना रहे: $\\cos\\theta\' = \\frac{l}{h}\\cos\\theta$।',
        'भंजक प्रतिबल का जाल: भंजक प्रतिबल पदार्थ का गुण है — यह लंबाई व क्षेत्रफल से स्वतंत्र है! जबकि भंजक बल $= \\text{भंजक प्रतिबल} \\times A \\propto r^2$ (लंबाई से स्वतंत्र)।',
        'टैंक में बड़ा छिद्र (जब $a/A$ नगण्य न हो): टोरीसेली वेग बदलकर $v = \\sqrt{\\frac{2gh}{1 - (a/A)^2}}$ हो जाता है — NTA का पसंदीदा पूर्णांक-प्रकार प्रश्न!'
      ]
    }
  }
];
