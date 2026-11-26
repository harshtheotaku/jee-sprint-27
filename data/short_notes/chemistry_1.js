// PW JEE Wallah Manzil 2027 One-Shot Style Short Notes — Physical Chemistry (Part 1: 7 Chapters)
// Bilingual (English + Natural JEE Hindi) with KaTeX-ready LaTeX formulas & verified diagram keys.

export const SHORT_NOTES_CHEM_1 = [
  // =========================================================================
  // 1. MOLE CONCEPT & STOICHIOMETRY
  // =========================================================================
  {
    chapterId: 'chem-mole',
    subject: 'chemistry',
    weight: 2,
    readTime: '6 min',
    teacherStyle: 'Manzil 2027 · Physical Chem (Rahul Dudi Sir style)',
    youtubeQuery: 'Manzil 2027 Mole Concept JEE Wallah',
    diagrams: [],
    en: {
      title: 'Mole Concept & Stoichiometry',
      tagline: 'The counting language of entire Physical Chemistry — master moles, LR, POAC & concentration once, score everywhere.',
      topics: [
        {
          heading: '1. Mole, Avogadro Number & Laws of Chemical Combination',
          points: [
            '1 mole of any entity contains exactly $N_A = 6.022 \\times 10^{23}$ particles (atoms, molecules, ions, or electrons).',
            'Atomic mass unit: $1\\text{ amu} = 1\\text{ u} = \\frac{1}{12}\\text{ mass of one } ^{12}\\text{C atom} = 1.66 \\times 10^{-24}\\text{ g} = \\frac{1}{N_A}\\text{ g}$.',
            'Molar volume of any ideal gas at STP ($273.15\\text{ K}, 1\\text{ atm}$) is $22.4\\text{ L}$, and at modern IUPAC STP ($273.15\\text{ K}, 1\\text{ bar}$) is $22.7\\text{ L}$.',
            'Key laws: Conservation of Mass (total mass constant), Definite Proportions (fixed mass ratio in a compound), Multiple Proportions (simple whole-number ratio when two elements form multiple compounds), and Avogadro Law ($V \\propto n$ at constant $T, P$).'
          ]
        },
        {
          heading: '2. Percentage Composition, Empirical Formula & Average Molar Mass',
          points: [
            'Mass percentage of an element $= \\frac{\\text{Mass of element in 1 mol compound}}{\\text{Molar mass of compound}} \\times 100$.',
            'Empirical formula gives the simplest whole-number ratio of atoms; Molecular Formula $= (\\text{Empirical Formula})_k$, where $k = \\frac{\\text{Molar Mass}}{\\text{Empirical Formula Mass}}$.',
            'For gases, Vapour Density $(\\text{VD}) = \\frac{M_{\\text{gas}}}{2}$ (relative to $\\text{H}_2$), so $M = 2 \\times \\text{VD}$.',
            'Average atomic mass of isotopes $= \\frac{\\sum (\\text{\\% abundance} \\times \\text{atomic mass})}{100}$; for a gas mixture, $M_{\\text{avg}} = \\frac{\\sum n_i M_i}{\\sum n_i} = \\sum x_i M_i$.'
          ]
        },
        {
          heading: '3. Stoichiometry, Limiting Reagent & POAC',
          points: [
            'Stoichiometric coefficients of a balanced reaction give the exact ratio of moles (and volumes for gases at same $T, P$), NEVER mass ratio directly.',
            'Limiting Reagent (LR) is the reactant completely consumed first; it solely decides the maximum amount of product formed.',
            'Percentage Yield $= \\frac{\\text{Actual Yield}}{\\text{Theoretical Yield}} \\times 100$; Percentage Purity $= \\frac{\\text{Mass of pure substance}}{\\text{Total sample mass}} \\times 100$.',
            'POAC (Principle of Atom Conservation): Moles of an atom before reaction $=$ Moles of that atom after reaction — lets you solve multi-step problems without balancing equations!',
            'Combustion of hydrocarbon: $\\text{C}_x\\text{H}_y + \\left(x + \\frac{y}{4}\\right)\\text{O}_2 \\to x\\,\\text{CO}_2 + \\frac{y}{2}\\text{H}_2\\text{O}$ (used directly in eudiometry).'
          ]
        },
        {
          heading: '4. Concentration Terms & Temperature Dependence',
          points: [
            'Molarity ($M$) $= \\frac{\\text{moles of solute}}{\\text{Volume of solution (L)}}$ and Normality ($N$) depend on volume, hence they DECREASE on heating (temperature-dependent).',
            'Molality ($m$) $= \\frac{\\text{moles of solute}}{\\text{Mass of solvent (kg)}}$, Mole Fraction ($x$), Mass % ($w/w$), and ppm depend only on mass, so they are TEMPERATURE-INDEPENDENT.',
            'Volume strength of $\\text{H}_2\\text{O}_2$ (e.g., "$20\\text{ V}$") means $1\\text{ L}$ of $\\text{H}_2\\text{O}_2$ solution releases $20\\text{ L}$ of $\\text{O}_2$ at STP ($M = \\frac{\\text{Vol. strength}}{11.2}$ at $1\\text{ atm}$, or $/11.35$ at $1\\text{ bar}$).',
            'Oleum ($\\text{H}_2\\text{SO}_4 + \\text{SO}_3$) labelled "$(100 + x)\\%$" means $x\\text{ g}$ of $\\text{H}_2\\text{O}$ reacts with free $\\text{SO}_3$ in $100\\text{ g}$ oleum: $\\% \\text{ free SO}_3 = \\frac{80}{18}x$.'
          ]
        },
        {
          heading: '5. Equivalent Concept & Volumetric Analysis',
          points: [
            'Equivalent weight $E = \\frac{\\text{Molar Mass}}{n\\text{-factor}}$; Number of gram equivalents $= \\frac{w}{E} = n \\times n_f = N \\times V(\\text{L})$.',
            '$n$-factor quick guide: Acid = replaceable $\\text{H}^+$ (basicity); Base = replaceable $\\text{OH}^-$ (acidity); Salt = total positive/negative charge; Redox = total $e^-$ transferred per mole.',
            'Law of Chemical Equivalence: For any reaction, equivalents of every reactant consumed equal equivalents of every product formed ($N_1 V_1 = N_2 V_2$ at equivalence point).'
          ]
        }
      ],
      formulas: [
        { name: 'Number of Moles', expr: '$n = \\frac{w}{M} = \\frac{N}{N_A} = \\frac{V_{\\text{STP}}}{22.4\\text{ L}} = \\frac{PV}{RT}$' },
        { name: 'Vapour Density & Avg Molar Mass', expr: '$M = 2 \\times \\text{VD}, \\quad M_{\\text{avg}} = \\frac{\\sum n_i M_i}{\\sum n_i}$' },
        { name: 'Molarity & Dilution / Mixing', expr: '$M = \\frac{n_2}{V(\\text{L})} = \\frac{10\\,d\\,(\\%w/w)}{M_2}, \\quad M_1 V_1 + M_2 V_2 = M_f(V_1 + V_2)$' },
        { name: 'Molality & Relation with Molarity', expr: '$m = \\frac{n_2 \\times 1000}{w_1(\\text{g})} = \\frac{1000\\,M}{1000\\,d - M\\,M_2}$' },
        { name: 'Molality & Mole Fraction Relation', expr: '$m = \\frac{x_2 \\times 1000}{x_1 \\cdot M_1} = \\frac{x_2 \\times 1000}{(1 - x_2) M_1}$' },
        { name: 'Normality & Equivalence Law', expr: '$N = M \\times n_f, \\quad E = \\frac{M}{n_f}, \\quad N_1 V_1 = N_2 V_2$' },
        { name: 'Parts Per Million (ppm)', expr: '$\\text{ppm} = \\frac{\\text{Mass of solute}}{\\text{Mass of solution}} \\times 10^6$' },
        { name: 'Hydrocarbon Combustion', expr: '$\\text{C}_x\\text{H}_y + \\left(x + \\frac{y}{4}\\right)\\text{O}_2 \\to x\\,\\text{CO}_2 + \\frac{y}{2}\\text{H}_2\\text{O}$' },
        { name: 'H2O2 Volume Strength & Oleum', expr: '$\\text{Vol. Strength} = 11.2 \\times M = 5.6 \\times N, \\quad \\%\\text{SO}_3 = \\frac{80}{18}x$' }
      ],
      tricks: [
        'Star Trick (LR in 5 seconds): Divide given moles of each reactant by its stoichiometric coefficient ($\\frac{n}{\\text{coeff}}$). The SMALLEST value is always the Limiting Reagent!',
        'Star Trick (POAC Magic): When a reaction has multiple steps (e.g., $\\text{FeS}_2 \\to \\text{SO}_2 \\to \\text{SO}_3 \\to \\text{H}_2\\text{SO}_4$), skip balancing! Just conserve the common atom: $2 \\times n(\\text{FeS}_2) = 1 \\times n(\\text{H}_2\\text{SO}_4)$.',
        'Star Trick (Molarity from % w/w): Remember the magic number 10! $M = \\frac{10 \\times d \\times (\\% w/w)}{M_{\\text{solute}}}$, where $d$ is density in $\\text{g/mL}$.',
        'Star Trick (Temperature Rule): Anything containing "Volume" ($M, N, \\%w/V, \\%V/V$) changes with temperature. Everything mass-based ($m, x, \\%w/w, \\text{ppm}$) stays rock-solid constant.'
      ],
      pyqFocus: [
        'NTA loves integer/numerical questions converting between Molarity ($M$), Molality ($m$), Mole Fraction ($x$), and Density ($d$) — watch units of $d$ ($\\text{g/mL}$ vs $\\text{kg/L}$).',
        'Limiting reagent combined with % yield or % purity (e.g., impure $\\text{CaCO}_3$ reacting with $\\text{HCl}$ to evolve $\\text{CO}_2$) is a staple every JEE Main session.',
        'Empirical formula from combustion analysis (mass of $\\text{CO}_2$ gives $\\text{C}$, mass of $\\text{H}_2\\text{O}$ gives $\\text{H}$, remainder is $\\text{O}$) appears frequently in Shift 1/2 numericals.'
      ]
    },
    hi: {
      title: 'मोल संकल्पना एवं रससमीकरणमिति (Mole Concept & Stoichiometry)',
      tagline: 'पूरी भौतिक रसायन (Physical Chemistry) की नींव — मोल, सीमांत अभिकर्मक, POAC और सांद्रता एक बार पक्का करें, हर चैप्टर में अंक पाएं।',
      topics: [
        {
          heading: '1. मोल, आवोगाद्रो संख्या एवं रासायनिक संयोजन के नियम',
          points: [
            'किसी भी पदार्थ के $1$ मोल में ठीक $N_A = 6.022 \\times 10^{23}$ कण (परमाणु, अणु, आयन या इलेक्ट्रॉन) होते हैं।',
            'परमाणु द्रव्यमान इकाई: $1\\text{ amu} = 1\\text{ u} = \\frac{1}{12} \\times (^{12}\\text{C}\\text{ के एक परमाणु का द्रव्यमान}) = 1.66 \\times 10^{-24}\\text{ g} = \\frac{1}{N_A}\\text{ g}$।',
            'किसी भी आदर्श गैस का मोलर आयतन STP ($273.15\\text{ K}, 1\\text{ atm}$) पर $22.4\\text{ L}$ तथा नए IUPAC STP ($273.15\\text{ K}, 1\\text{ bar}$) पर $22.7\\text{ L}$ होता है।',
            'प्रमुख नियम: द्रव्यमान संरक्षण नियम, स्थिर अनुपात का नियम, गुणित अनुपात का नियम (Multiple Proportions), और आवोगाद्रो नियम (स्थिर $T, P$ पर $V \\propto n$)।'
          ]
        },
        {
          heading: '2. प्रतिशत संघटन, मूलानुपाती सूत्र एवं औसत मोलर द्रव्यमान',
          points: [
            'किसी तत्व का द्रव्यमान प्रतिशत $= \\frac{1\\text{ मोल यौगिक में तत्व का द्रव्यमान}}{\\text{यौगिक का मोलर द्रव्यमान}} \\times 100$।',
            'मूलानुपाती सूत्र (Empirical Formula) परमाणुओं का सरलतम पूर्णांक अनुपात बताता है; अणुसूत्र $= (\\text{मूलानुपाती सूत्र})_k$, जहाँ $k = \\frac{\\text{मोलर द्रव्यमान}}{\\text{मूलानुपाती सूत्र द्रव्यमान}}$।',
            'गैसों के लिए वाष्प घनत्व (Vapour Density, $\\text{VD}$) $= \\frac{M_{\\text{gas}}}{2}$ ($\\text{H}_2$ के सापेक्ष), इसलिए $M = 2 \\times \\text{VD}$।',
            'समस्थानिकों का औसत परमाणु द्रव्यमान $= \\frac{\\sum (\\text{\\% प्रचुरता} \\times \\text{परमाणु द्रव्यमान})}{100}$; गैस मिश्रण के लिए $M_{\\text{avg}} = \\frac{\\sum n_i M_i}{\\sum n_i} = \\sum x_i M_i$।'
          ]
        },
        {
          heading: '3. रससमीकरणमिति (Stoichiometry), सीमांत अभिकर्मक एवं POAC',
          points: [
            'संतुलित रासायनिक समीकरण के गुणांक मोलों का अनुपात (और समान $T, P$ पर गैसों के आयतन का अनुपात) देते हैं, कभी भी सीधा द्रव्यमान अनुपात नहीं।',
            'सीमांत अभिकर्मक (Limiting Reagent, LR) वह अभिकारक है जो सबसे पहले पूरी तरह समाप्त होता है; यही बनने वाले उत्पाद की अधिकतम मात्रा तय करता है।',
            'प्रतिशत लब्धि (% Yield) $= \\frac{\\text{वास्तविक उत्पाद}}{\\text{सैद्धांतिक उत्पाद}} \\times 100$; प्रतिशत शुद्धता $= \\frac{\\text{शुद्ध पदार्थ का द्रव्यमान}}{\\text{कुल नमूने का द्रव्यमान}} \\times 100$।',
            'POAC (परमाणु संरक्षण का सिद्धांत): अभिक्रिया से पहले किसी परमाणु के मोल $=$ अभिक्रिया के बाद उस परमाणु के मोल — बिना समीकरण संतुलित किए प्रश्न हल करें!',
            'हाइड्रोकार्बन का दहन: $\\text{C}_x\\text{H}_y + \\left(x + \\frac{y}{4}\\right)\\text{O}_2 \\to x\\,\\text{CO}_2 + \\frac{y}{2}\\text{H}_2\\text{O}$ (यूडियोमिति में सीधे उपयोगी)।'
          ]
        },
        {
          heading: '4. सांद्रता के पद एवं ताप पर निर्भरता',
          points: [
            'मोलरता ($M$) $= \\frac{\\text{विलेय के मोल}}{\\text{विलयन का आयतन (L)}}$ तथा नॉर्मलता ($N$) आयतन पर निर्भर करते हैं, अतः ताप बढ़ाने पर घटते हैं (ताप-निर्भर)।',
            'मोललता ($m$) $= \\frac{\\text{विलेय के मोल}}{\\text{विलायक का द्रव्यमान (kg)}}$, मोल अंश ($x$), द्रव्यमान % ($w/w$) तथा ppm केवल द्रव्यमान पर निर्भर करते हैं, इसलिए ताप से स्वतंत्र होते हैं।',
            '$\\text{H}_2\\text{O}_2$ की आयतन सामर्थ्य (Volume strength, जैसे "$20\\text{ V}$") का अर्थ है कि $1\\text{ L}$ विलयन STP पर $20\\text{ L}$ $\\text{O}_2$ देगा ($M = \\frac{\\text{Vol. strength}}{11.2}$)।',
            'ओलियम ($\\text{H}_2\\text{SO}_4 + \\text{SO}_3$) पर "$(100 + x)\\%$" लिखा होने का अर्थ है $100\\text{ g}$ ओलियम में मुक्त $\\text{SO}_3$ से $x\\text{ g}$ जल क्रिया करता है: $\\%\\text{ मुक्त SO}_3 = \\frac{80}{18}x$।'
          ]
        },
        {
          heading: '5. तुल्यांक संकल्पना एवं आयतनात्मक विश्लेषण',
          points: [
            'तुल्यांकी भार $E = \\frac{\\text{मोलर द्रव्यमान}}{n\\text{-factor}}$; ग्राम तुल्यांकों की संख्या $= \\frac{w}{E} = n \\times n_f = N \\times V(\\text{L})$।',
            '$n$-factor संक्षेप में: अम्ल $=$ विस्थापनीय $\\text{H}^+$; क्षार $=$ विस्थापनीय $\\text{OH}^-$; लवण $=$ कुल धनावेश/ऋणावेश; रेडॉक्स $=$ प्रति मोल स्थानांतरित कुल $e^-$।',
            'रासायनिक तुल्यांक का नियम: किसी भी अभिक्रिया में सभी अभिकारकों और उत्पादों के ग्राम तुल्यांक समान होते हैं (तुल्यता बिंदु पर $N_1 V_1 = N_2 V_2$)।'
          ]
        }
      ],
      formulas: [
        { name: 'मोलों की संख्या (Moles)', expr: '$n = \\frac{w}{M} = \\frac{N}{N_A} = \\frac{V_{\\text{STP}}}{22.4\\text{ L}} = \\frac{PV}{RT}$' },
        { name: 'वाष्प घनत्व एवं औसत मोलर द्रव्यमान', expr: '$M = 2 \\times \\text{VD}, \\quad M_{\\text{avg}} = \\frac{\\sum n_i M_i}{\\sum n_i}$' },
        { name: 'मोलरता एवं तनुता / मिश्रण सूत्र', expr: '$M = \\frac{n_2}{V(\\text{L})} = \\frac{10\\,d\\,(\\%w/w)}{M_2}, \\quad M_1 V_1 + M_2 V_2 = M_f(V_1 + V_2)$' },
        { name: 'मोललता एवं मोलरता में संबंध', expr: '$m = \\frac{n_2 \\times 1000}{w_1(\\text{g})} = \\frac{1000\\,M}{1000\\,d - M\\,M_2}$' },
        { name: 'मोललता एवं मोल अंश में संबंध', expr: '$m = \\frac{x_2 \\times 1000}{x_1 \\cdot M_1} = \\frac{x_2 \\times 1000}{(1 - x_2) M_1}$' },
        { name: 'नॉर्मलता एवं तुल्यांक नियम', expr: '$N = M \\times n_f, \\quad E = \\frac{M}{n_f}, \\quad N_1 V_1 = N_2 V_2$' },
        { name: 'पार्ट्स पर मिलियन (ppm)', expr: '$\\text{ppm} = \\frac{\\text{Mass of solute}}{\\text{Mass of solution}} \\times 10^6$' },
        { name: 'हाइड्रोकार्बन दहन समीकरण', expr: '$\\text{C}_x\\text{H}_y + \\left(x + \\frac{y}{4}\\right)\\text{O}_2 \\to x\\,\\text{CO}_2 + \\frac{y}{2}\\text{H}_2\\text{O}$' },
        { name: 'H2O2 आयतन सामर्थ्य एवं ओलियम', expr: '$\\text{Vol. Strength} = 11.2 \\times M = 5.6 \\times N, \\quad \\%\\text{SO}_3 = \\frac{80}{18}x$' }
      ],
      tricks: [
        'स्टार ट्रिक (5 सेकंड में LR): प्रत्येक अभिकारक के दिए गए मोलों को उसके गुणांक से भाग दें ($\\frac{n}{\\text{coeff}}$)। जिसका मान सबसे छोटा होगा, वही सीमांत अभिकर्मक (LR) होगा!',
        'स्टार ट्रिक (POAC जादू): जब अभिक्रिया कई चरणों में हो (जैसे $\\text{FeS}_2 \\to \\text{SO}_2 \\to \\text{SO}_3 \\to \\text{H}_2\\text{SO}_4$), तो संतुलन मत करो! सीधे उभयनिष्ठ परमाणु का संरक्षण लगाओ: $2 \\times n(\\text{FeS}_2) = 1 \\times n(\\text{H}_2\\text{SO}_4)$।',
        'स्टार ट्रिक (% w/w से मोलरता): जादुई संख्या 10 याद रखें! $M = \\frac{10 \\times d \\times (\\% w/w)}{M_{\\text{solute}}}$, जहाँ घनत्व $d$, $\\text{g/mL}$ में हो।',
        'स्टार ट्रिक (ताप नियम): जिस सूत्र में "आयतन" आए ($M, N, \\%w/V$) वह ताप पर निर्भर है। जो केवल द्रव्यमान पर आधारित हो ($m, x, \\%w/w, \\text{ppm}$) वह ताप से पूर्णतः स्वतंत्र है।'
      ],
      pyqFocus: [
        'NTA को मोलरता ($M$), मोललता ($m$), मोल अंश ($x$) और घनत्व ($d$) के आपसी रूपांतरण वाले न्यूमेरिकल बेहद पसंद हैं — $d$ की इकाई ($\\text{g/mL}$ बनाम $\\text{kg/L}$) ध्यान से देखें।',
        'सीमांत अभिकर्मक (LR) के साथ % शुद्धता या % लब्धि (जैसे अशुद्ध $\\text{CaCO}_3$ + $\\text{HCl}$ से $\\text{CO}_2$ निकलना) लगभग हर सत्र में आता है।',
        'दहन विश्लेषण ($\\text{CO}_2$ से $\\text{C}$ और $\\text{H}_2\\text{O}$ से $\\text{H}$ निकालकर शेष को $\\text{O}$ मानना) से मूलानुपाती सूत्र निकालना एक क्लासिक PYQ पैटर्न है।'
      ]
    }
  },

  // =========================================================================
  // 2. ATOMIC STRUCTURE
  // =========================================================================
  {
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    weight: 1,
    readTime: '7 min',
    teacherStyle: 'Manzil 2027 · Physical Chem (Rahul Dudi Sir style)',
    youtubeQuery: 'Manzil 2027 Atomic Structure JEE Wallah',
    diagrams: ['chem-radial-nodes'],
    en: {
      title: 'Atomic Structure',
      tagline: 'Double bonus chapter — overlaps with Modern Physics! Master Bohr scaling, quantum numbers & radial node graphs.',
      topics: [
        {
          heading: '1. Electromagnetic Waves, Planck Quantum Theory & Photoelectric Effect',
          points: [
            'EM wave relation: $c = \\nu\\lambda$ ($c = 3 \\times 10^8\\text{ m/s}$); Wavenumber $\\bar{\\nu} = \\frac{1}{\\lambda}$.',
            'Planck Quantum Theory: Energy is emitted/absorbed in discrete packets (photons), $E = h\\nu = \\frac{hc}{\\lambda}$ ($h = 6.626 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$).',
            'Photoelectric Effect: Ejection occurs ONLY if $\\nu \\ge \\nu_0$ (or $\\lambda \\le \\lambda_0$). Einstein equation: $h\\nu = W_0 + K_{\\max} = h\\nu_0 + eV_0$.',
            'Increasing light intensity (at fixed $\\nu > \\nu_0$) increases ONLY the number of photoelectrons (photocurrent), NOT $K_{\\max}$ or stopping potential $V_0$.'
          ]
        },
        {
          heading: '2. Bohr Model & Hydrogen Emission Spectrum',
          points: [
            'Valid strictly for 1-electron (H-like) species: $\\text{H}, \\text{He}^+, \\text{Li}^{2+}, \\text{Be}^{3+}$. Angular momentum is quantized: $mvr = \\frac{nh}{2\\pi}$.',
            'Key scaling rules: $r_n \\propto \\frac{n^2}{Z}$, $v_n \\propto \\frac{Z}{n}$, $E_n \\propto -\\frac{Z^2}{n^2}$, Time period $T_n \\propto \\frac{n^3}{Z^2}$, Frequency $f_n \\propto \\frac{Z^2}{n^3}$.',
            'Virial energy relation: Total Energy $E = -\\text{KE} = \\frac{\\text{PE}}{2}$ (so $\\text{PE} = 2E$ and $\\text{KE} = -E$).',
            'Hydrogen Spectral Series: Lyman ($n_1=1$, UV), Balmer ($n_1=2$, Visible), Paschen ($n_1=3$, IR), Brackett ($n_1=4$, IR), Pfund ($n_1=5$, IR).',
            'Maximum emission lines for a large sample jumping from $n_2$ to $n_1$: $\\frac{(n_2 - n_1)(n_2 - n_1 + 1)}{2}$. For a SINGLE atom, max lines $= n_2 - n_1$.'
          ]
        },
        {
          heading: '3. de Broglie Dual Nature & Heisenberg Uncertainty Principle',
          points: [
            'Every moving particle has wave nature: $\\lambda = \\frac{h}{mv} = \\frac{h}{\\sqrt{2mK}} = \\frac{h}{\\sqrt{2mqV}}$. For an electron accelerated through $V$ volts, $\\lambda \\approx \\frac{12.27}{\\sqrt{V}}\\text{ \\AA}$.',
            'Bohr quantization connects directly to de Broglie standing waves: circumference $2\\pi r = n\\lambda$ (number of waves in $n$-th orbit $= n$).',
            'Heisenberg Principle: Simultaneous exact measurement of position and momentum is impossible: $\\Delta x \\cdot \\Delta p \\ge \\frac{h}{4\\pi}$ (or $\\Delta x \\cdot \\Delta v \\ge \\frac{h}{4\\pi m}$).'
          ]
        },
        {
          heading: '4. Quantum Numbers, Shapes & Nodes of Orbitals',
          points: [
            'Principal ($n = 1, 2, 3\\dots$): shell size & energy (for H-atom, energy depends ONLY on $n$). Azimuthal ($l = 0$ to $n-1$): subshell shape ($s=0, p=1, d=2, f=3$) and orbital angular momentum $= \\sqrt{l(l+1)}\\frac{h}{2\\pi}$.',
            'Magnetic ($m_l = -l$ to $+l$, total $2l+1$ values): spatial orientation. Spin ($m_s = +\\frac{1}{2}, -\\frac{1}{2}$): intrinsic spin.',
            'Nodes (zero electron probability surfaces): Radial (spherical) nodes $= n - l - 1$; Angular (planar/conical) nodes $= l$; Total nodes $= n - 1$.',
            'Orbital shapes: $s$ is non-directional spherical; $p_x, p_y, p_z$ are dumbbell along axes; $d_{xy}, d_{yz}, d_{xz}$ have lobes between axes; $d_{x^2-y^2}$ & $d_{z^2}$ have lobes along axes ($d_{z^2}$ has 2 conical nodal surfaces, 0 nodal planes!).'
          ]
        },
        {
          heading: '5. Electronic Configuration Rules & Radial Probability Curves',
          points: [
            'Aufbau / $(n+l)$ Rule (multi-electron atoms): Orbitals fill in increasing order of $(n+l)$; if tied, lower $n$ fills first (so $4s$ [$4+0=4$] fills before $3d$ [$3+2=5$]).',
            'Pauli Exclusion: No two electrons in an atom can share all 4 quantum numbers (max 2 $e^-$ per orbital with opposite spins). Hund Rule: Degenerate orbitals singly fill with parallel spins before pairing.',
            'Exceptions: $\\text{Cr}\\,(Z=24): [\\text{Ar}]3d^5 4s^1$ and $\\text{Cu}\\,(Z=29): [\\text{Ar}]3d^{10} 4s^1$ (extra stability from symmetrical distribution & maximum exchange energy).',
            'Radial graphs: $\\psi(r)$ starts non-zero at $r=0$ ONLY for $s$-orbitals and zero for $p, d, f$. Radial Probability Distribution $4\\pi r^2 R^2(r)$ ALWAYS starts from $0$ at $r=0$, touches the $r$-axis at $(n-l-1)$ radial nodes, and has $(n-l)$ peaks!'
          ]
        }
      ],
      formulas: [
        { name: 'Photon Energy Shortcut', expr: '$E(\\text{eV}) = \\frac{12400}{\\lambda(\\text{\\AA})} = \\frac{1240}{\\lambda(\\text{nm})}$' },
        { name: 'Photoelectric Equation', expr: '$h\\nu = h\\nu_0 + K_{\\max} = W_0 + eV_0$' },
        { name: 'Bohr Radius & Velocity', expr: '$r_n = 0.529\\,\\frac{n^2}{Z}\\text{ \\AA}, \\quad v_n = 2.188 \\times 10^6\\,\\frac{Z}{n}\\text{ m/s}$' },
        { name: 'Bohr Energy & Virial Relation', expr: '$E_n = -13.6\\,\\frac{Z^2}{n^2}\\text{ eV/atom}, \\quad E = -\\text{KE} = \\frac{\\text{PE}}{2}$' },
        { name: 'Rydberg Formula', expr: '$\\bar{\\nu} = \\frac{1}{\\lambda} = R_H Z^2 \\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right), \\quad R_H \\approx 1.097 \\times 10^7\\text{ m}^{-1}$' },
        { name: 'Spectral Lines (Sample)', expr: '$N_{\\max} = \\frac{(n_2 - n_1)(n_2 - n_1 + 1)}{2}$' },
        { name: 'de Broglie Wavelength', expr: '$\\lambda = \\frac{h}{mv} = \\frac{h}{\\sqrt{2mK}}, \\quad \\lambda_{e^-} \\approx \\frac{12.27}{\\sqrt{V}}\\text{ \\AA}$' },
        { name: 'Heisenberg Uncertainty', expr: '$\\Delta x \\cdot \\Delta p \\ge \\frac{h}{4\\pi} \\implies \\Delta x \\cdot \\Delta v \\ge \\frac{h}{4\\pi m}$' },
        { name: 'Nodes & Angular Momentum', expr: '$\\text{Radial} = n-l-1, \\quad \\text{Angular} = l, \\quad L = \\sqrt{l(l+1)}\\,\\frac{h}{2\\pi}$' },
        { name: 'Spin-Only Magnetic Moment', expr: '$\\mu = \\sqrt{n(n+2)}\\text{ BM} \\quad (n = \\text{unpaired } e^-)$' }
      ],
      tricks: [
        'Star Trick (Memorize H-Atom Levels): $E_1 = -13.6$, $E_2 = -3.4$, $E_3 = -1.51$, $E_4 = -0.85$, $E_5 = -0.54\\text{ eV}$. So $n=2 \\to 1$ releases $10.2\\text{ eV}$ and $n=3 \\to 2$ releases $1.89\\text{ eV}$ instantly!',
        'Star Trick (Radial Graph ID): Count the peaks in $4\\pi r^2 R^2(r)$ vs $r$! Number of peaks $= n - l$, and number of times it touches the $r$-axis (excluding $r=0, \\infty$) $=$ radial nodes $= n - l - 1$.',
        'Star Trick (H-Atom Degeneracy): For 1-electron species (H, $\\text{He}^+$), energy depends ONLY on $n$, so $3s = 3p = 3d$ (degeneracy $= n^2$). For multi-electron atoms, use $(n+l)$ rule!',
        'Star Trick (Single Atom vs Sample Trap): A sample of H-atoms excited to $n=4$ emits $\\frac{4 \\times 3}{2} = 6$ lines, but a SINGLE H-atom can emit at most $4 - 1 = 3$ photons!'
      ],
      pyqFocus: [
        'Identifying orbitals ($1s, 2s, 2p, 3s, 3p$) from $\\psi(r)$ vs $r$, $\\psi^2(r)$ vs $r$, or $4\\pi r^2 R^2(r)$ vs $r$ plots is NTA\'s #1 favorite conceptual question.',
        'Counting maximum electrons having a given combination of quantum numbers (e.g., $n=4, m_l=0, m_s=+1/2$ or $n+l=5$) appears almost every shift.',
        'Wavelength ratios between limiting lines (shortest $\\lambda$: $n_2 = \\infty$, longest $\\lambda$: $n_2 = n_1 + 1$) of Lyman and Balmer series.'
      ]
    },
    hi: {
      title: 'परमाणु संरचना (Atomic Structure)',
      tagline: 'डबल बोनस चैप्टर — मॉडर्न फिजिक्स से भी जुड़ा है! बोर मॉडल, क्वांटम संख्याएँ और त्रिज्यीय नोड ग्राफ पक्का करें।',
      topics: [
        {
          heading: '1. विद्युत चुम्बकीय तरंगें, प्लांक क्वांटम सिद्धांत एवं प्रकाश-विद्युत प्रभाव',
          points: [
            'EM तरंग संबंध: $c = \\nu\\lambda$ ($c = 3 \\times 10^8\\text{ m/s}$); तरंग संख्या $\\bar{\\nu} = \\frac{1}{\\lambda}$।',
            'प्लांक क्वांटम सिद्धांत: ऊर्जा का उत्सर्जन या अवशोषण छोटे पैकेटों (फोटॉन) के रूप में होता है, $E = h\\nu = \\frac{hc}{\\lambda}$ ($h = 6.626 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$)।',
            'प्रकाश-विद्युत प्रभाव (Photoelectric Effect): इलेक्ट्रॉन उत्सर्जन तभी होगा जब $\\nu \\ge \\nu_0$ (या $\\lambda \\le \\lambda_0$) हो। आइंस्टीन समीकरण: $h\\nu = W_0 + K_{\\max} = h\\nu_0 + eV_0$।',
            'प्रकाश की तीव्रता (Intensity) बढ़ाने पर (निश्चित $\\nu > \\nu_0$ पर) केवल उत्सर्जित इलेक्ट्रॉनों की संख्या (प्रकाश-धारा) बढ़ती है, $K_{\\max}$ या निरोधी विभव $V_0$ नहीं बदलता।'
          ]
        },
        {
          heading: '2. बोर का परमाणु मॉडल एवं हाइड्रोजन स्पेक्ट्रम',
          points: [
            'केवल 1-इलेक्ट्रॉन (H-सदृश) स्पीशीज ($\\text{H}, \\text{He}^+, \\text{Li}^{2+}, \\text{Be}^{3+}$) के लिए मान्य। कोणीय संवेग क्वांटित होता है: $mvr = \\frac{nh}{2\\pi}$।',
            'प्रमुख अनुपात नियम: $r_n \\propto \\frac{n^2}{Z}$, $v_n \\propto \\frac{Z}{n}$, $E_n \\propto -\\frac{Z^2}{n^2}$, आवर्तकाल $T_n \\propto \\frac{n^3}{Z^2}$, आवृत्ति $f_n \\propto \\frac{Z^2}{n^3}$।',
            'ऊर्जा संबंध: कुल ऊर्जा $E = -\\text{KE} = \\frac{\\text{PE}}{2}$ (अर्थात् $\\text{PE} = 2E$ और $\\text{KE} = -E$)।',
            'हाइड्रोजन स्पेक्ट्रम श्रेणियाँ: लाइमन ($n_1=1$, UV), बामर ($n_1=2$, दृश्य/Visible), पाशन ($n_1=3$, IR), ब्रैकेट ($n_1=4$, IR), फंड ($n_1=5$, IR)।',
            'अनेक परमाणुओं के नमूने के $n_2$ से $n_1$ पर आने पर अधिकतम स्पेक्ट्रमी रेखाएँ $= \\frac{(n_2 - n_1)(n_2 - n_1 + 1)}{2}$। केवल एक परमाणु के लिए अधिकतम रेखाएँ $= n_2 - n_1$।'
          ]
        },
        {
          heading: '3. डी-ब्रॉगली द्वैत प्रकृति एवं हाइजेनबर्ग अनिश्चितता सिद्धांत',
          points: [
            'प्रत्येक गतिशील कण में तरंग प्रकृति होती है: $\\lambda = \\frac{h}{mv} = \\frac{h}{\\sqrt{2mK}} = \\frac{h}{\\sqrt{2mqV}}$। $V$ वोल्ट से त्वरित इलेक्ट्रॉन के लिए $\\lambda \\approx \\frac{12.27}{\\sqrt{V}}\\text{ \\AA}$।',
            'बोर क्वांटमीकरण और डी-ब्रॉगली का संबंध: कक्षा की परिधि $2\\pi r = n\\lambda$ ($n$-वीं कक्षा में पूर्ण तरंगों की संख्या $= n$)।',
            'हाइजेनबर्ग अनिश्चितता सिद्धांत: एक साथ स्थिति और संवेग का सटीक मापन असंभव है: $\\Delta x \\cdot \\Delta p \\ge \\frac{h}{4\\pi}$ (या $\\Delta x \\cdot \\Delta v \\ge \\frac{h}{4\\pi m}$)।'
          ]
        },
        {
          heading: '4. क्वांटम संख्याएँ, कक्षकों के आकार एवं नोड्स',
          points: [
            'मुख्य ($n = 1, 2, 3\\dots$): कोश का आकार व ऊर्जा (H-परमाणु में ऊर्जा केवल $n$ पर निर्भर)। द्विगंशी ($l = 0$ से $n-1$): उपकोश का आकार ($s=0, p=1, d=2, f=3$) और कक्षीय कोणीय संवेग $= \\sqrt{l(l+1)}\\frac{h}{2\\pi}$।',
            'चुम्बकीय ($m_l = -l$ से $+l$, कुल $2l+1$ मान): अभिविन्यास। चक्रण ($m_s = +\\frac{1}{2}, -\\frac{1}{2}$): इलेक्ट्रॉन का चक्रण।',
            'नोड्स (जहाँ इलेक्ट्रॉन पाए जाने की प्रायिकता शून्य हो): त्रिज्यीय (गोलाकार) नोड्स $= n - l - 1$; कोणीय नोड्स $= l$; कुल नोड्स $= n - 1$।',
            'कक्षकों के आकार: $s$ गोलाकार (अदिशात्मक); $p$ डम्बल आकार; $d_{xy}, d_{yz}, d_{xz}$ अक्षों के बीच और $d_{x^2-y^2}, d_{z^2}$ अक्षों पर ($d_{z^2}$ में 2 शंक्वाकार नोडल सतहें होती हैं, कोई नोडल तल नहीं!)।'
          ]
        },
        {
          heading: '5. इलेक्ट्रॉनिक विन्यास के नियम एवं त्रिज्यीय प्रायिकता ग्राफ',
          points: [
            'ऑफबाऊ / $(n+l)$ नियम (बहु-इलेक्ट्रॉन परमाणु): कक्षक बढ़ते $(n+l)$ क्रम में भरते हैं; बराबर होने पर कम $n$ वाला पहले भरता है ($4s$ [$4+0=4$] पहले, $3d$ [$3+2=5$] बाद में)।',
            'पाउली अपवर्जन: किसी एक परमाणु के दो इलेक्ट्रॉनों की चारों क्वांटम संख्याएँ समान नहीं हो सकतीं। हुंड का नियम: समभ्रंश (degenerate) कक्षकों में युग्मन से पहले एक-एक इलेक्ट्रॉन समांतर चक्रण के साथ भरता है।',
            'अपवाद: $\\text{Cr}\\,(Z=24): [\\text{Ar}]3d^5 4s^1$ तथा $\\text{Cu}\\,(Z=29): [\\text{Ar}]3d^{10} 4s^1$ (सममित वितरण एवं अधिकतम विनिमय ऊर्जा के कारण अतिरिक्त स्थायित्व)।',
            'त्रिज्यीय ग्राफ: $r=0$ पर $\\psi(r)$ केवल $s$-कक्षक के लिए अशून्य होता है ($p, d, f$ के लिए शून्य)। $4\\pi r^2 R^2(r)$ हमेशा $r=0$ से शुरू होता है, $r$-अक्ष को $(n-l-1)$ बार छूता है और इसमें $(n-l)$ शिखर (peaks) होते हैं!'
          ]
        }
      ],
      formulas: [
        { name: 'फोटॉन ऊर्जा शॉर्टकट', expr: '$E(\\text{eV}) = \\frac{12400}{\\lambda(\\text{\\AA})} = \\frac{1240}{\\lambda(\\text{nm})}$' },
        { name: 'प्रकाश-विद्युत समीकरण', expr: '$h\\nu = h\\nu_0 + K_{\\max} = W_0 + eV_0$' },
        { name: 'बोर त्रिज्या एवं वेग', expr: '$r_n = 0.529\\,\\frac{n^2}{Z}\\text{ \\AA}, \\quad v_n = 2.188 \\times 10^6\\,\\frac{Z}{n}\\text{ m/s}$' },
        { name: 'बोर ऊर्जा एवं विरियल संबंध', expr: '$E_n = -13.6\\,\\frac{Z^2}{n^2}\\text{ eV/atom}, \\quad E = -\\text{KE} = \\frac{\\text{PE}}{2}$' },
        { name: 'रिडबर्ग समीकरण (Rydberg)', expr: '$\\bar{\\nu} = \\frac{1}{\\lambda} = R_H Z^2 \\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right), \\quad R_H \\approx 1.097 \\times 10^7\\text{ m}^{-1}$' },
        { name: 'स्पेक्ट्रमी रेखाओं की संख्या', expr: '$N_{\\max} = \\frac{(n_2 - n_1)(n_2 - n_1 + 1)}{2}$' },
        { name: 'डी-ब्रॉगली तरंगदैर्घ्य', expr: '$\\lambda = \\frac{h}{mv} = \\frac{h}{\\sqrt{2mK}}, \\quad \\lambda_{e^-} \\approx \\frac{12.27}{\\sqrt{V}}\\text{ \\AA}$' },
        { name: 'हाइजेनबर्ग अनिश्चितता सिद्धांत', expr: '$\\Delta x \\cdot \\Delta p \\ge \\frac{h}{4\\pi} \\implies \\Delta x \\cdot \\Delta v \\ge \\frac{h}{4\\pi m}$' },
        { name: 'नोड्स एवं कक्षीय कोणीय संवेग', expr: '$\\text{Radial} = n-l-1, \\quad \\text{Angular} = l, \\quad L = \\sqrt{l(l+1)}\\,\\frac{h}{2\\pi}$' },
        { name: 'चक्रण-मात्र चुम्बकीय आघूर्ण', expr: '$\\mu = \\sqrt{n(n+2)}\\text{ BM} \\quad (n = \\text{अयुग्मित } e^-)$' }
      ],
      tricks: [
        'स्टार ट्रिक (H-ऊर्जा स्तर याद रखें): $E_1 = -13.6$, $E_2 = -3.4$, $E_3 = -1.51$, $E_4 = -0.85$, $E_5 = -0.54\\text{ eV}$। इससे $n=2 \\to 1$ ($10.2\\text{ eV}$) और $n=3 \\to 2$ ($1.89\\text{ eV}$) तुरंत निकल जाता है!',
        'स्टार ट्रिक (ग्राफ पहचानें): $4\\pi r^2 R^2(r)$ बनाम $r$ ग्राफ में शिखरों की संख्या गिनें! शिखर $= n - l$, और $r$-अक्ष को छूने वाले बिंदु ($0$ व $\\infty$ छोड़कर) $=$ त्रिज्यीय नोड्स $= n - l - 1$।',
        'स्टार ट्रिक (H-परमाणु समभ्रंशता): 1-इलेक्ट्रॉन स्पीशीज में ऊर्जा केवल $n$ पर निर्भर करती है, अतः $3s = 3p = 3d$ (समभ्रंशता $= n^2$)। बहु-इलेक्ट्रॉन में $(n+l)$ नियम लगाएं!',
        'स्टार ट्रिक (एक परमाणु बनाम नमूना): H-परमाणुओं का नमूना $n=4$ से $\\frac{4 \\times 3}{2} = 6$ रेखाएँ देगा, लेकिन एक अकेला H-परमाणु अधिकतम $4 - 1 = 3$ फोटॉन ही उत्सर्जित कर सकता है!'
      ],
      pyqFocus: [
        '$\\psi(r)$, $\\psi^2(r)$ और $4\\pi r^2 R^2(r)$ बनाम $r$ ग्राफ से $1s, 2s, 2p, 3s, 3p$ कक्षकों की पहचान NTA का सबसे पसंदीदा प्रश्न है।',
        'दी गई क्वांटम संख्याओं (जैसे $n=4, m_l=0, m_s=+1/2$ या $n+l=5$) के लिए अधिकतम इलेक्ट्रॉनों की संख्या गिनना लगभग हर शिफ्ट में आता है।',
        'लाइमन और बामर श्रेणी की न्यूनतम ($n_2 = \\infty$) व अधिकतम ($n_2 = n_1 + 1$) तरंगदैर्घ्य के अनुपात पर आधारित प्रश्न।'
      ]
    }
  },

  // =========================================================================
  // 3. CHEMICAL THERMODYNAMICS & THERMOCHEMISTRY
  // =========================================================================
  {
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    weight: 1,
    readTime: '7 min',
    teacherStyle: 'Manzil 2027 · Physical Chem (Faisal Razaq Sir style)',
    youtubeQuery: 'Manzil 2027 Thermodynamics Chemistry JEE Wallah',
    diagrams: [],
    en: {
      title: 'Chemical Thermodynamics & Thermochemistry',
      tagline: 'Master the Chemistry sign convention, Gibbs spontaneity & Hess Law — guaranteed numerical marks with zero sign errors.',
      topics: [
        {
          heading: '1. Basic Concepts, Properties & First Law (IUPAC Convention)',
          points: [
            'Extensive properties depend on mass/amount ($V, U, H, S, G, C$); Intensive properties are independent of amount ($T, P, d, \\text{molar heat capacity } C_m, E^\\circ, \\text{pH}$). Ratio of two extensive properties is intensive!',
            'State functions depend only on initial & final states ($U, H, S, G, P, V, T$); Path functions depend on how the change occurs ($q, w$).',
            'First Law (Chemistry IUPAC): $\\Delta U = q + w$. Heat absorbed by system ($q > 0$), work done ON system / compression ($w > 0$), work done BY system / expansion ($w < 0$).',
            'For an ideal gas, internal energy $U$ and enthalpy $H$ depend ONLY on temperature ($\\Delta U = n C_V \\Delta T$ and $\\Delta H = n C_P \\Delta T$ for ANY process!).'
          ]
        },
        {
          heading: '2. Work Done in Isothermal, Adiabatic & Free Expansion',
          points: [
            'Isothermal reversible ($\\Delta T = 0 \\implies \\Delta U = 0, \\Delta H = 0$): $w = -q = -2.303\\,nRT\\log\\frac{V_2}{V_1} = -2.303\\,nRT\\log\\frac{P_1}{P_2}$.',
            'Isothermal irreversible (against constant $P_{\\text{ext}}$): $w = -P_{\\text{ext}}(V_2 - V_1)$. In vacuum (free expansion, $P_{\\text{ext}} = 0$): $w = 0, q = 0, \\Delta U = 0, \\Delta T = 0$.',
            'Adiabatic process ($q = 0$): $\\Delta U = w = n C_V (T_2 - T_1) = \\frac{P_2 V_2 - P_1 V_1}{\\gamma - 1}$. Reversible adiabatic follows $PV^\\gamma = \\text{const}$, $TV^{\\gamma-1} = \\text{const}$, $T^\\gamma P^{1-\\gamma} = \\text{const}$.',
            'Magnitude of work in expansion: $|w_{\\text{rev,iso}}| > |w_{\\text{irrev,iso}}|$ and $|w_{\\text{rev,iso}}| > |w_{\\text{rev,adia}}|$. In compression, $|w_{\\text{irrev}}| > |w_{\\text{rev}}|$!'
          ]
        },
        {
          heading: '3. Enthalpy, Heat Capacity & Kirchhoff Equation',
          points: [
            'Enthalpy $H = U + PV$; at constant pressure $q_P = \\Delta H$, at constant volume $q_V = \\Delta U$.',
            'For chemical reactions involving gases: $\\Delta H = \\Delta U + \\Delta n_g RT$, where $\\Delta n_g = (\\text{gaseous moles of products}) - (\\text{gaseous moles of reactants})$.',
            'Heat capacity relations for ideal gas: $C_P - C_V = R$, $\\gamma = \\frac{C_P}{C_V}$ (monoatomic $5/3$, diatomic $7/5$, linear polyatomic $7/5$, non-linear polyatomic $4/3$ at room $T$).',
            'Kirchhoff Equation gives temperature dependence of reaction enthalpy: $\\Delta_r H_{T_2} - \\Delta_r H_{T_1} = \\Delta_r C_P (T_2 - T_1)$.'
          ]
        },
        {
          heading: '4. Second Law, Entropy & Gibbs Free Energy (Spontaneity)',
          points: [
            'Entropy ($S$) measures randomness: $S_{\\text{gas}} > S_{\\text{liquid}} > S_{\\text{solid}}$. For reversible process, $\\Delta S = \\frac{q_{\\text{rev}}}{T}$; for phase transition, $\\Delta S_{\\text{phase}} = \\frac{\\Delta H_{\\text{phase}}}{T_{\\text{phase}}}$.',
            'Second Law: For any spontaneous process, $\\Delta S_{\\text{total}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}} > 0$ (at equilibrium, $= 0$). Third Law: Entropy of a perfectly crystalline substance is $0$ at $0\\text{ K}$.',
            'Gibbs Free Energy $G = H - TS$; at constant $T, P$, $\\Delta G = \\Delta H - T\\Delta S = -T\\Delta S_{\\text{total}}$. Spontaneous if $\\Delta G < 0$; Equilibrium if $\\Delta G = 0$; Non-spontaneous if $\\Delta G > 0$.',
            'Link to Equilibrium: $\\Delta G = \\Delta G^\\circ + RT\\ln Q$. At equilibrium ($\\Delta G = 0, Q = K$): $\\Delta G^\\circ = -RT\\ln K = -2.303\\,RT\\log K$.'
          ]
        },
        {
          heading: '5. Thermochemistry & Hess Law',
          points: [
            'Hess Law: $\\Delta H$ is a state function, so total enthalpy change is identical whether a reaction occurs in one step or several steps.',
            'Standard Enthalpy of Formation ($\\Delta_f H^\\circ$): Enthalpy change for forming 1 mole of compound from its elements in their reference states. Reference states have $\\Delta_f H^\\circ = 0$: $\\text{C(graphite)}, \\text{S(rhombic)}, \\text{P}_4(\\text{white}), \\text{Br}_2(l), \\text{I}_2(s), \\text{O}_2(g)$.',
            'Enthalpy of Neutralization of any Strong Acid + Strong Base (for 1 mol $\\text{H}_2\\text{O}$ formed) is constant: $-57.1\\text{ kJ/mol}$ ($-13.7\\text{ kcal/mol}$). If acid/base is weak, magnitude is LESS (energy spent in ionization), EXCEPT $\\text{HF}$ (more exothermic due to high hydration energy of $\\text{F}^-$!).',
            'Bond Enthalpy (valid for gaseous species): $\\Delta_r H = \\sum \\text{BE}(\\text{Reactants}) - \\sum \\text{BE}(\\text{Products})$. Resonance Energy $= \\Delta H_{\\text{obs}} - \\Delta H_{\\text{calc}}$ (or $\\Delta H_{\\text{hyd,calc}} - \\Delta H_{\\text{hyd,obs}}$).'
          ]
        }
      ],
      formulas: [
        { name: 'First Law (Chemistry Sign)', expr: '$\\Delta U = q + w, \\quad w = -\\int P_{\\text{ext}}\\,dV$' },
        { name: 'Isothermal Work (Rev & Irrev)', expr: '$w_{\\text{rev}} = -2.303\\,nRT\\log\\frac{V_2}{V_1}, \\quad w_{\\text{irrev}} = -P_{\\text{ext}}(V_2 - V_1)$' },
        { name: 'Adiabatic Work & Relations', expr: '$w = \\Delta U = nC_V\\Delta T = \\frac{P_2V_2 - P_1V_1}{\\gamma - 1}, \\quad TV^{\\gamma-1} = \\text{const}$' },
        { name: 'Enthalpy–Internal Energy Link', expr: '$\\Delta H = \\Delta U + \\Delta n_g RT \\quad (\\text{only gaseous moles!})$' },
        { name: 'Kirchhoff Equation', expr: '$\\Delta_r H_{T_2} - \\Delta_r H_{T_1} = \\Delta_r C_P (T_2 - T_1)$' },
        { name: 'Entropy Change (Ideal Gas)', expr: '$\\Delta S = nC_V\\ln\\frac{T_2}{T_1} + nR\\ln\\frac{V_2}{V_1} = nC_P\\ln\\frac{T_2}{T_1} - nR\\ln\\frac{P_2}{P_1}$' },
        { name: 'Gibbs Spontaneity Equation', expr: '$\\Delta G = \\Delta H - T\\Delta S, \\quad T_{\\text{eq}} = \\frac{\\Delta H}{\\Delta S}$' },
        { name: 'Gibbs & Equilibrium Constant', expr: '$\\Delta G^\\circ = -RT\\ln K = -2.303\\,RT\\log K$' },
        { name: 'Reaction Enthalpy (Formation & Combustion)', expr: '$\\Delta_r H^\\circ = \\sum \\Delta_f H^\\circ(P) - \\sum \\Delta_f H^\\circ(R) = \\sum \\Delta_c H^\\circ(R) - \\sum \\Delta_c H^\\circ(P)$' },
        { name: 'Enthalpy from Bond Energies', expr: '$\\Delta_r H = \\sum \\text{BE}(\\text{Reactants}) - \\sum \\text{BE}(\\text{Products})$' }
      ],
      tricks: [
        'Star Trick (Spontaneity Matrix): $\\Delta H = -, \\Delta S = + \\implies$ ALWAYS spontaneous (all $T$); $\\Delta H = +, \\Delta S = - \\implies$ NEVER spontaneous; Both $-$ $\\implies$ low $T$; Both $+$ $\\implies$ high $T$!',
        'Star Trick (P-R vs R-P Order): Only Formation ($\\Delta_f H^\\circ$) is "Products $-$ Reactants". Combustion ($\\Delta_c H^\\circ$) and Bond Energy (BE) are BOTH "Reactants $-$ Products"!',
        'Star Trick (kJ vs J Trap): In $\\Delta H = \\Delta U + \\Delta n_g RT$ and $\\Delta G = \\Delta H - T\\Delta S$, $\\Delta H$ is usually in $\\text{kJ}$ while $R$ ($8.314$) and $\\Delta S$ are in $\\text{J}$ — ALWAYS divide by $1000$!',
        'Star Trick (Intensive Test): Imagine cutting the system in half. Does the property halve? Yes $\\implies$ Extensive ($U, H, S, G, V$). No $\\implies$ Intensive ($T, P, d, C_m, E^\\circ$).'
      ],
      pyqFocus: [
        'Computing $\\Delta U$ from $\\Delta H$ (or bomb calorimeter $q_V$ to $q_P$) using $\\Delta H = \\Delta U + \\Delta n_g RT$ — watch the physical state of $\\text{H}_2\\text{O}(l)$ vs $\\text{H}_2\\text{O}(g)$!',
        'Reversible vs Irreversible isothermal/adiabatic work numericals and identifying the final temperature $T_2$ (for same final $V$ in expansion, $T_{2,\\text{irrev}} > T_{2,\\text{rev}}$ in adiabatic!).',
        'Hess Law / Bond enthalpy / Resonance energy integer questions and $\\Delta G^\\circ = -2.303RT\\log K$ calculations.'
      ]
    },
    hi: {
      title: 'रासायनिक ऊष्मागतिकी एवं ऊष्मारसायन (Thermodynamics & Thermochemistry)',
      tagline: 'रसायन विज्ञान की चिह्न परिपाटी, गिब्स स्वतःप्रवर्तिता और हेस नियम पक्का करें — बिना चिह्न की गलती के पूरे अंक।',
      topics: [
        {
          heading: '1. मूल अवधारणाएँ, गुणधर्म एवं ऊष्मागतिकी का प्रथम नियम (IUPAC)',
          points: [
            'मात्रात्मक (Extensive) गुण पदार्थ की मात्रा पर निर्भर करते हैं ($V, U, H, S, G, C$); गहन (Intensive) गुण मात्रा से स्वतंत्र होते हैं ($T, P, d, C_m, E^\\circ, \\text{pH}$)। दो मात्रात्मक गुणों का अनुपात गहन होता है!',
            'अवस्था फलन (State functions) केवल प्रारंभिक व अंतिम अवस्था पर निर्भर करते हैं ($U, H, S, G, P, V, T$); पथ फलन (Path functions) पथ पर निर्भर करते हैं ($q, w$)।',
            'प्रथम नियम (रसायन IUPAC): $\\Delta U = q + w$। निकाय द्वारा अवशोषित ऊष्मा ($q > 0$), निकाय पर कार्य / संपीडन ($w > 0$), निकाय द्वारा कार्य / प्रसार ($w < 0$)।',
            'आदर्श गैस के लिए आंतरिक ऊर्जा $U$ और एन्थैल्पी $H$ केवल ताप पर निर्भर करती हैं (किसी भी प्रक्रम में $\\Delta U = n C_V \\Delta T$ तथा $\\Delta H = n C_P \\Delta T$)।'
          ]
        },
        {
          heading: '2. समतापी, रुद्धोष्म एवं मुक्त प्रसार में कार्य',
          points: [
            'समतापी उत्क्रमणीय ($\\Delta T = 0 \\implies \\Delta U = 0, \\Delta H = 0$): $w = -q = -2.303\\,nRT\\log\\frac{V_2}{V_1} = -2.303\\,nRT\\log\\frac{P_1}{P_2}$।',
            'समतापी अनुत्क्रमणीय (स्थिर $P_{\\text{ext}}$ के विरुद्ध): $w = -P_{\\text{ext}}(V_2 - V_1)$। निर्वात में मुक्त प्रसार ($P_{\\text{ext}} = 0$): $w = 0, q = 0, \\Delta U = 0, \\Delta T = 0$।',
            'रुद्धोष्म (Adiabatic, $q = 0$): $\\Delta U = w = n C_V (T_2 - T_1) = \\frac{P_2 V_2 - P_1 V_1}{\\gamma - 1}$। उत्क्रमणीय रुद्धोष्म में $PV^\\gamma = \\text{const}$, $TV^{\\gamma-1} = \\text{const}$।',
            'प्रसार में कार्य का परिमाण: $|w_{\\text{rev,iso}}| > |w_{\\text{irrev,iso}}|$ और $|w_{\\text{rev,iso}}| > |w_{\\text{rev,adia}}|$। संपीडन में $|w_{\\text{irrev}}| > |w_{\\text{rev}}|$!'
          ]
        },
        {
          heading: '3. एन्थैल्पी, ऊष्मा धारिता एवं किरचॉफ समीकरण',
          points: [
            'एन्थैल्पी $H = U + PV$; स्थिर दाब पर ऊष्मा $q_P = \\Delta H$ तथा स्थिर आयतन पर $q_V = \\Delta U$ होती है।',
            'गैसीय अभिक्रियाओं के लिए: $\\Delta H = \\Delta U + \\Delta n_g RT$, जहाँ $\\Delta n_g = (\\text{उत्पादों के गैसीय मोल}) - (\\text{अभिकारकों के गैसीय मोल})$।',
            'आदर्श गैस के लिए $C_P - C_V = R$, $\\gamma = \\frac{C_P}{C_V}$ (एकपरमाणुक $5/3$, द्विपरमाणुक $7/5$, अरेखीय बहुपरमाणुक $4/3$)।',
            'किरचॉफ समीकरण (ताप के साथ $\\Delta_r H$ में परिवर्तन): $\\Delta_r H_{T_2} - \\Delta_r H_{T_1} = \\Delta_r C_P (T_2 - T_1)$।'
          ]
        },
        {
          heading: '4. द्वितीय नियम, एन्ट्रॉपी एवं गिब्स मुक्त ऊर्जा (स्वतःप्रवर्तिता)',
          points: [
            'एन्ट्रॉपी ($S$) अव्यवस्था की माप है: $S_{\\text{gas}} > S_{\\text{liquid}} > S_{\\text{solid}}$। उत्क्रमणीय प्रक्रम में $\\Delta S = \\frac{q_{\\text{rev}}}{T}$; प्रावस्था परिवर्तन में $\\Delta S = \\frac{\\Delta H_{\\text{phase}}}{T_{\\text{phase}}}$।',
            'द्वितीय नियम: किसी भी स्वतः प्रक्रम के लिए $\\Delta S_{\\text{total}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}} > 0$ (साम्यावस्था पर $= 0$)। तृतीय नियम: $0\\text{ K}$ पर पूर्ण क्रिस्टलीय पदार्थ की एन्ट्रॉपी $0$ होती है।',
            'गिब्स मुक्त ऊर्जा $G = H - TS$; स्थिर $T, P$ पर $\\Delta G = \\Delta H - T\\Delta S$। स्वतः प्रक्रम यदि $\\Delta G < 0$; साम्यावस्था यदि $\\Delta G = 0$; अस्वतः यदि $\\Delta G > 0$।',
            'साम्य स्थिरांक से संबंध: $\\Delta G = \\Delta G^\\circ + RT\\ln Q$। साम्यावस्था पर ($\\Delta G = 0$): $\\Delta G^\\circ = -RT\\ln K = -2.303\\,RT\\log K$।'
          ]
        },
        {
          heading: '5. ऊष्मारसायन (Thermochemistry) एवं हेस का नियम',
          points: [
            'हेस का नियम: चूँकि $\\Delta H$ अवस्था फलन है, इसलिए अभिक्रिया एक पद में हो या अनेक पदों में, कुल एन्थैल्पी परिवर्तन समान रहता है।',
            'मानक संभवन एन्थैल्पी ($\\Delta_f H^\\circ$): मानक संदर्भ अवस्था के तत्वों से 1 मोल यौगिक बनने का एन्थैल्पी परिवर्तन। संदर्भ अवस्था में $\\Delta_f H^\\circ = 0$: $\\text{C(graphite)}, \\text{S(rhombic)}, \\text{P}_4(\\text{white}), \\text{Br}_2(l), \\text{I}_2(s), \\text{O}_2(g)$।',
            'उदासीनीकरण एन्थैल्पी: किसी भी प्रबल अम्ल + प्रबल क्षार से 1 मोल $\\text{H}_2\\text{O}$ बनने पर नियत $-57.1\\text{ kJ/mol}$ ($-13.7\\text{ kcal/mol}$)। दुर्बल होने पर परिमाण कम होता है, अपवाद $\\text{HF}$ ($\\text{F}^-$ की उच्च जलयोजन ऊर्जा के कारण अधिक ऊष्माक्षेपी!)।',
            'आबंध एन्थैल्पी (गैसीय स्पीशीज हेतु): $\\Delta_r H = \\sum \\text{BE}(\\text{अभिकारक}) - \\sum \\text{BE}(\\text{उत्पाद})$। अनुनाद ऊर्जा $= \\Delta H_{\\text{obs}} - \\Delta H_{\\text{calc}}$।'
          ]
        }
      ],
      formulas: [
        { name: 'प्रथम नियम (रसायन चिह्न परिपाटी)', expr: '$\\Delta U = q + w, \\quad w = -\\int P_{\\text{ext}}\\,dV$' },
        { name: 'समतापी कार्य (उत्क्रमणीय व अनुत्क्रमणीय)', expr: '$w_{\\text{rev}} = -2.303\\,nRT\\log\\frac{V_2}{V_1}, \\quad w_{\\text{irrev}} = -P_{\\text{ext}}(V_2 - V_1)$' },
        { name: 'रुद्धोष्म कार्य एवं संबंध', expr: '$w = \\Delta U = nC_V\\Delta T = \\frac{P_2V_2 - P_1V_1}{\\gamma - 1}, \\quad TV^{\\gamma-1} = \\text{const}$' },
        { name: 'एन्थैल्पी एवं आंतरिक ऊर्जा संबंध', expr: '$\\Delta H = \\Delta U + \\Delta n_g RT \\quad (\\text{केवल गैसीय मोल!})$' },
        { name: 'किरचॉफ समीकरण (Kirchhoff)', expr: '$\\Delta_r H_{T_2} - \\Delta_r H_{T_1} = \\Delta_r C_P (T_2 - T_1)$' },
        { name: 'आदर्श गैस का एन्ट्रॉपी परिवर्तन', expr: '$\\Delta S = nC_V\\ln\\frac{T_2}{T_1} + nR\\ln\\frac{V_2}{V_1} = nC_P\\ln\\frac{T_2}{T_1} - nR\\ln\\frac{P_2}{P_1}$' },
        { name: 'गिब्स स्वतःप्रवर्तिता समीकरण', expr: '$\\Delta G = \\Delta H - T\\Delta S, \\quad T_{\\text{eq}} = \\frac{\\Delta H}{\\Delta S}$' },
        { name: 'गिब्स ऊर्जा एवं साम्य स्थिरांक', expr: '$\\Delta G^\\circ = -RT\\ln K = -2.303\\,RT\\log K$' },
        { name: 'संभवन एवं दहन से अभिक्रिया एन्थैल्पी', expr: '$\\Delta_r H^\\circ = \\sum \\Delta_f H^\\circ(P) - \\sum \\Delta_f H^\\circ(R) = \\sum \\Delta_c H^\\circ(R) - \\sum \\Delta_c H^\\circ(P)$' },
        { name: 'आबंध ऊर्जा से अभिक्रिया एन्थैल्पी', expr: '$\\Delta_r H = \\sum \\text{BE}(\\text{Reactants}) - \\sum \\text{BE}(\\text{Products})$' }
      ],
      tricks: [
        'स्टार ट्रिक (स्वतःप्रवर्तिता तालिका): $\\Delta H = -, \\Delta S = + \\implies$ हमेशा स्वतः (सभी $T$ पर); $\\Delta H = +, \\Delta S = - \\implies$ कभी नहीं; दोनों $-$ $\\implies$ कम $T$ पर; दोनों $+$ $\\implies$ अधिक $T$ पर!',
        'स्टार ट्रिक (P-R बनाम R-P क्रम): केवल संभवन ($\\Delta_f H^\\circ$) में "उत्पाद $-$ अभिकारक" होता है। दहन ($\\Delta_c H^\\circ$) और आबंध ऊर्जा (BE) दोनों में "अभिकारक $-$ उत्पाद" होता है!',
        'स्टार ट्रिक (kJ बनाम J जाल): $\\Delta H = \\Delta U + \\Delta n_g RT$ और $\\Delta G = \\Delta H - T\\Delta S$ में $\\Delta H$ अक्सर $\\text{kJ}$ में जबकि $R$ ($8.314$) और $\\Delta S$, $\\text{J}$ में होते हैं — $1000$ से भाग देना न भूलें!',
        'स्टार ट्रिक (गहन गुण पहचान): निकाय को आधा काटकर सोचें। क्या मान आधा हुआ? हाँ $\\implies$ मात्रात्मक ($U, H, S, G, V$)। नहीं $\\implies$ गहन ($T, P, d, C_m, E^\\circ$)।'
      ],
      pyqFocus: [
        'बॉम्ब कैलोरीमीटर ($q_V = \\Delta U$) से $\\Delta H = \\Delta U + \\Delta n_g RT$ निकालना — इसमें $\\text{H}_2\\text{O}(l)$ है या $\\text{H}_2\\text{O}(g)$, यह देखना सबसे जरूरी है!',
        'उत्क्रमणीय बनाम अनुत्क्रमणीय समतापी/रुद्धोष्म कार्य के न्यूमेरिकल और अंतिम ताप की तुलना (समान अंतिम आयतन तक रुद्धोष्म प्रसार में $T_{2,\\text{irrev}} > T_{2,\\text{rev}}$)।',
        'हेस नियम, आबंध एन्थैल्पी, अनुनाद ऊर्जा और $\\Delta G^\\circ = -2.303RT\\log K$ के पूर्णांक प्रश्न।'
      ]
    }
  },

  // =========================================================================
  // 4. CHEMICAL & IONIC EQUILIBRIUM
  // =========================================================================
  {
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    weight: 2,
    readTime: '8 min',
    teacherStyle: 'Manzil 2027 · Physical Chem (Faisal Razaq Sir style)',
    youtubeQuery: 'Manzil 2027 Equilibrium JEE Wallah',
    diagrams: ['chem-titration'],
    en: {
      title: 'Chemical & Ionic Equilibrium',
      tagline: 'High-weightage duo! Conquer Le Chatelier, pH shortcuts, Buffers, Salt Hydrolysis & Ksp with crystal clarity.',
      topics: [
        {
          heading: '1. Law of Mass Action, Kp–Kc & Reaction Quotient (Q)',
          points: [
            'Chemical equilibrium is dynamic ($r_f = r_b \\ne 0$); pure solids and pure liquids have active mass $= 1$ and are omitted from $K_c$ and $K_p$.',
            'Relation: $K_p = K_c (RT)^{\\Delta n_g}$ and $K_p = K_x (P_{\\text{total}})^{\\Delta n_g}$. Remember $R = 0.0821\\text{ L}\\cdot\\text{atm/mol}\\cdot\\text{K}$ (if $P$ in atm) or $0.0831$ (if $P$ in bar).',
            'Manipulation of $K$: Reverse reaction $\\implies 1/K$; Multiply reaction by $n \\implies K^n$; Add reactions $\\implies K_1 \\times K_2$.',
            'Direction of reaction: $Q < K \\implies$ forward; $Q > K \\implies$ backward; $Q = K \\implies$ equilibrium. For gaseous dissociation ($1 \\to n$ moles), $\\alpha = \\frac{D - d}{(n-1)d}$ where $D =$ theoretical VD, $d =$ observed VD.'
          ]
        },
        {
          heading: '2. Le Chatelier Principle & Temperature Effect',
          points: [
            '$K$ depends ONLY on temperature (and stoichiometry), NEVER on pressure, volume, concentration, or catalyst.',
            'Pressure increase (or volume decrease) shifts equilibrium towards FEWER gaseous moles. Adding inert gas at constant $V$ causes NO shift; at constant $P$, volume rises so it shifts towards MORE gaseous moles.',
            'Temperature increase favors the ENDOTHERMIC direction ($\\Delta H > 0 \\implies K$ increases; $\\Delta H < 0 \\implies K$ decreases) via van\'t Hoff equation.',
            'Catalyst increases $r_f$ and $r_b$ equally, helping reach equilibrium faster without shifting equilibrium position or $K$.'
          ]
        },
        {
          heading: '3. Acids, Bases, pH Scale & Ostwald Dilution Law',
          points: [
            'Bronsted-Lowry: Acid donates $\\text{H}^+$, Base accepts $\\text{H}^+$; conjugate acid-base pair differs by one $\\text{H}^+$ ($K_a \\cdot K_b = K_w$ for a conjugate pair!). Lewis Acid = $e^-$ pair acceptor ($\\text{BF}_3, \\text{AlCl}_3$); Lewis Base = $e^-$ pair donor ($\\text{NH}_3$).',
            'Auto-ionization of water: $K_w = [\\text{H}^+][\\text{OH}^-] = 10^{-14}$ at $25^\\circ\\text{C}$ ($\\text{pH} + \\text{pOH} = 14$). Since ionization is endothermic, $K_w$ INCREASES with $T$, so pure neutral water has $\\text{pH} < 7$ above $25^\\circ\\text{C}$ (still neutral!).',
            'Ostwald Dilution Law for weak acid/base: $K_a = \\frac{c\\alpha^2}{1 - \\alpha}$. If $\\alpha < 0.05$, $\\alpha \\approx \\sqrt{\\frac{K_a}{c}}$ and $[\\text{H}^+] = \\sqrt{K_a c} \\implies \\text{pH} = \\frac{1}{2}(\\text{p}K_a - \\log c)$.',
            'Very dilute strong acid trap (e.g., $10^{-8}\\text{ M HCl}$): Always include water\'s $[\\text{H}^+] = 10^{-7}\\text{ M}$! Actual $[\\text{H}^+] \\approx 1.05 \\times 10^{-7}\\text{ M} \\implies \\text{pH} \\approx 6.98$ (NEVER 8!).'
          ]
        },
        {
          heading: '4. Salt Hydrolysis, Buffer Solutions & Indicators',
          points: [
            'Salt of Strong Acid + Strong Base ($\\text{NaCl}$): No hydrolysis, $\\text{pH} = 7$.',
            'Weak Acid + Strong Base ($\\text{CH}_3\\text{COONa}$): Anionic hydrolysis, basic ($\\text{pH} > 7$), $K_h = \\frac{K_w}{K_a}$, $\\text{pH} = 7 + \\frac{1}{2}(\\text{p}K_a + \\log c)$.',
            'Strong Acid + Weak Base ($\\text{NH}_4\\text{Cl}$): Cationic hydrolysis, acidic ($\\text{pH} < 7$), $K_h = \\frac{K_w}{K_b}$, $\\text{pH} = 7 - \\frac{1}{2}(\\text{p}K_b + \\log c)$.',
            'Weak Acid + Weak Base ($\\text{CH}_3\\text{COONH}_4$): $K_h = \\frac{K_w}{K_a K_b}$, $\\text{pH} = 7 + \\frac{1}{2}(\\text{p}K_a - \\text{p}K_b)$ — INDEPENDENT of concentration $c$!',
            'Buffer resists pH change: Acidic buffer ($\\text{WA} + \\text{its salt with SB}$) uses $\\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{Salt}]}{[\\text{Acid}]}$. Max buffer capacity occurs when $[\\text{Salt}] = [\\text{Acid}]$ ($\\text{pH} = \\text{p}K_a$, effective range $\\text{p}K_a \\pm 1$). Indicator choice: Phenolphthalein ($8.3-10$) for WA+SB; Methyl orange ($3.1-4.4$) for SA+WB.'
          ]
        },
        {
          heading: '5. Solubility Product (Ksp) & Common Ion Effect',
          points: [
            'For a sparingly soluble salt $A_x B_y(s) \\rightleftharpoons x A^{y+} + y B^{x-}$, $K_{sp} = x^x y^y s^{x+y}$ ($AB: s^2$, $AB_2: 4s^3$, $AB_3: 27s^4$, $A_2B_3: 108s^5$).',
            'Precipitation criterion: Compare Ionic Product ($Q_{sp}$) with $K_{sp}$. If $Q_{sp} > K_{sp} \\implies$ precipitation occurs; $Q_{sp} < K_{sp} \\implies$ unsaturated (no ppt).',
            'Common Ion Effect: Adding a strong electrolyte with a common ion suppresses solubility $s$ drastically (while $K_{sp}$ remains constant at fixed $T$). Used in Group II ($\\text{H}_2\\text{S} + \\text{HCl}$) vs Group IV ($\\text{H}_2\\text{S} + \\text{NH}_4\\text{OH}$) sulphide separation.'
          ]
        }
      ],
      formulas: [
        { name: 'Kp, Kc & Kx Relation', expr: '$K_p = K_c (RT)^{\\Delta n_g} = K_x (P_{\\text{total}})^{\\Delta n_g}$' },
        { name: 'Dissociation from Vapour Density', expr: '$\\alpha = \\frac{D - d}{(n - 1)d} = \\frac{M_{\\text{th}} - M_{\\text{obs}}}{(n - 1) M_{\\text{obs}}}$' },
        { name: 'van\'t Hoff Equation', expr: '$\\log\\frac{K_2}{K_1} = \\frac{\\Delta H^\\circ}{2.303 R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)$' },
        { name: 'Ostwald Dilution & Weak Acid pH', expr: '$K_a = \\frac{c\\alpha^2}{1-\\alpha}, \\quad \\text{pH} = \\frac{1}{2}(\\text{p}K_a - \\log c)$' },
        { name: 'Conjugate Pair & Water pKw', expr: '$K_a \\cdot K_b = K_w, \\quad \\text{p}K_a + \\text{p}K_b = \\text{p}K_w = 14\\text{ (at } 25^\\circ\\text{C)}$' },
        { name: 'Hydrolysis: WA+SB & SA+WB', expr: '$\\text{WA+SB: pH} = 7 + \\frac{1}{2}(\\text{p}K_a + \\log c) \\;\\Big|\\; \\text{SA+WB: pH} = 7 - \\frac{1}{2}(\\text{p}K_b + \\log c)$' },
        { name: 'Hydrolysis: WA+WB (Indep. of c)', expr: '$\\text{pH} = 7 + \\frac{1}{2}(\\text{p}K_a - \\text{p}K_b)$' },
        { name: 'Henderson-Hasselbalch (Buffers)', expr: '$\\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{Salt}]}{[\\text{Acid}]}, \\quad \\text{pOH} = \\text{p}K_b + \\log\\frac{[\\text{Salt}]}{[\\text{Base}]}$' },
        { name: 'Solubility Product (AxBy)', expr: '$K_{sp} = x^x y^y s^{x+y} \\quad (AB: s^2,\\; AB_2: 4s^3,\\; A_2B_3: 108s^5)$' },
        { name: 'Common Ion Solubility (AB in c M)', expr: '$K_{sp} = s(s + c) \\approx s \\cdot c \\implies s \\approx \\frac{K_{sp}}{c}$' }
      ],
      tricks: [
        'Star Trick (Salt Hydrolysis Sign): Whoever is STRONG wins the sign! Strong Base + Weak Acid $\\implies \\text{pH} = 7 + \\frac{1}{2}(\\text{p}K_a + \\log c)$; Strong Acid + Weak Base $\\implies \\text{pH} = 7 - \\frac{1}{2}(\\text{p}K_b + \\log c)$!',
        'Star Trick (Hidden Buffer Detection): Whenever WA + SB are mixed and millimoles of WA $>$ millimoles of SB, the excess WA + formed salt make an ACIDIC BUFFER! Just plug remaining millimoles directly into Henderson\'s equation.',
        'Star Trick (Inert Gas Rule): Constant Volume = NO shift (partial pressures unchanged). Constant Pressure = Volume expands $\\implies$ shifts towards MORE gaseous moles.',
        'Star Trick (Common Ion Shortcut): For $A_x B_y$ in $c\\text{ M}$ common ion $B^{x-}$, simply replace $[B^{x-}] \\approx c$ (ignore $ys$ compared to $c$) and solve $K_{sp} = (xs)^x (c)^y$ in 10 seconds!'
      ],
      pyqFocus: [
        'Finding solubility $s$ of $\\text{AgCl}, \\text{BaSO}_4, \\text{Mg(OH)}_2, \\text{CaF}_2$ in the presence of a common ion or at a fixed pH (watch the stoichiometric power!).',
        'Buffer pH calculation after mixing weak acid + strong base (or weak base + strong acid) using millimoles ($M \\times V_{\\text{mL}}$).',
        'Calculating $K_p$ from total equilibrium pressure $P$ and degree of dissociation $\\alpha$ for $\\text{PCl}_5 \\rightleftharpoons \\text{PCl}_3 + \\text{Cl}_2$ ($K_p = \\frac{\\alpha^2 P}{1-\\alpha^2}$) and $\\text{N}_2\\text{O}_4 \\rightleftharpoons 2\\text{NO}_2$ ($K_p = \\frac{4\\alpha^2 P}{1-\\alpha^2}$).'
      ]
    },
    hi: {
      title: 'रासायनिक एवं आयनिक साम्यावस्था (Chemical & Ionic Equilibrium)',
      tagline: 'उच्च वेटेज वाला अध्याय! ला-शातेलिए, pH शॉर्टकट, बफ़र विलयन, लवण जल-अपघटन और Ksp को पूरी स्पष्टता से समझें।',
      topics: [
        {
          heading: '1. द्रव्य अनुपाती क्रिया का नियम, Kp–Kc एवं अभिक्रिया भागफल (Q)',
          points: [
            'रासायनिक साम्य गतिक (dynamic) होता है ($r_f = r_b \\ne 0$); शुद्ध ठोस और शुद्ध द्रव का सक्रिय द्रव्यमान $= 1$ होता है, अतः उन्हें $K_c$ व $K_p$ में नहीं लिखते।',
            'संबंध: $K_p = K_c (RT)^{\\Delta n_g}$ और $K_p = K_x (P_{\\text{total}})^{\\Delta n_g}$। यदि $P$ atm में है तो $R = 0.0821$ (bar में $0.0831$) लें।',
            '$K$ के नियम: अभिक्रिया उलटने पर $\\implies 1/K$; $n$ से गुणा करने पर $\\implies K^n$; अभिक्रियाएँ जोड़ने पर $\\implies K_1 \\times K_2$।',
            'दिशा: $Q < K \\implies$ अग्र (forward); $Q > K \\implies$ पश्च (backward); $Q = K \\implies$ साम्यावस्था। गैसीय वियोजन ($1 \\to n$ मोल) के लिए $\\alpha = \\frac{D - d}{(n-1)d}$।'
          ]
        },
        {
          heading: '2. ला-शातेलिए का सिद्धांत एवं ताप का प्रभाव',
          points: [
            'साम्य स्थिरांक $K$ केवल ताप (और समीकरण लिखने के तरीके) पर निर्भर करता है — दाब, आयतन, सांद्रता या उत्प्रेरक पर कभी नहीं।',
            'दाब बढ़ाने (या आयतन घटाने) पर साम्य कम गैसीय मोलों की दिशा में विस्थापित होता है। स्थिर आयतन पर अक्रिय गैस मिलाने से कोई प्रभाव नहीं; स्थिर दाब पर आयतन बढ़ने से साम्य अधिक गैसीय मोलों की ओर जाता है।',
            'ताप बढ़ाने पर साम्य ऊष्माशोषी (Endothermic) दिशा में जाता है ($\\Delta H > 0 \\implies K$ बढ़ता है; $\\Delta H < 0 \\implies K$ घटता है)।',
            'उत्प्रेरक $r_f$ और $r_b$ दोनों को समान रूप से बढ़ाता है, जिससे साम्य जल्दी आता है पर साम्य की स्थिति या $K$ नहीं बदलता।'
          ]
        },
        {
          heading: '3. अम्ल, क्षार, pH स्केल एवं ओस्टवाल्ड का तनुता नियम',
          points: [
            'ब्रॉन्स्टेड-लॉरी: अम्ल $\\text{H}^+$ दाता, क्षार $\\text{H}^+$ ग्राही; संयुग्मी युग्म में एक $\\text{H}^+$ का अंतर होता है ($K_a \\cdot K_b = K_w$)। लुईस अम्ल $= e^-$ युग्म ग्राही ($\\text{BF}_3, \\text{AlCl}_3$); लुईस क्षार $= e^-$ युग्म दाता ($\\text{NH}_3$)।',
            'जल का स्व-आयनन: $25^\\circ\\text{C}$ पर $K_w = [\\text{H}^+][\\text{OH}^-] = 10^{-14}$ ($\\text{pH} + \\text{pOH} = 14$)। यह ऊष्माशोषी है, अतः ताप बढ़ाने पर $K_w$ बढ़ता है और $25^\\circ\\text{C}$ से ऊपर शुद्ध उदासीन जल का $\\text{pH} < 7$ होता है (पर रहता उदासीन ही है!)।',
            'दुर्बल अम्ल हेतु ओस्टवाल्ड नियम: $K_a = \\frac{c\\alpha^2}{1 - \\alpha}$। यदि $\\alpha < 0.05$, तो $\\alpha \\approx \\sqrt{\\frac{K_a}{c}}$ और $\\text{pH} = \\frac{1}{2}(\\text{p}K_a - \\log c)$।',
            'अत्यंत तनु प्रबल अम्ल जाल (जैसे $10^{-8}\\text{ M HCl}$): जल का $[\\text{H}^+] = 10^{-7}\\text{ M}$ जरूर जोड़ें! सही $\\text{pH} \\approx 6.98$ (कभी $8$ नहीं!)।'
          ]
        },
        {
          heading: '4. लवण जल-अपघटन, बफ़र विलयन एवं सूचक (Indicators)',
          points: [
            'प्रबल अम्ल + प्रबल क्षार लवण ($\\text{NaCl}$): कोई जल-अपघटन नहीं, $\\text{pH} = 7$।',
            'दुर्बल अम्ल + प्रबल क्षार ($\\text{CH}_3\\text{COONa}$): ऋणायनिक जल-अपघटन, क्षारीय ($\\text{pH} > 7$), $\\text{pH} = 7 + \\frac{1}{2}(\\text{p}K_a + \\log c)$।',
            'प्रबल अम्ल + दुर्बल क्षार ($\\text{NH}_4\\text{Cl}$): धनायनिक जल-अपघटन, अम्लीय ($\\text{pH} < 7$), $\\text{pH} = 7 - \\frac{1}{2}(\\text{p}K_b + \\log c)$।',
            'दुर्बल अम्ल + दुर्बल क्षार ($\\text{CH}_3\\text{COONH}_4$): $\\text{pH} = 7 + \\frac{1}{2}(\\text{p}K_a - \\text{p}K_b)$ — सांद्रता $c$ से पूर्णतः स्वतंत्र!',
            'बफ़र विलयन pH परिवर्तन का विरोध करता है: अम्लीय बफ़र हेतु $\\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{Salt}]}{[\\text{Acid}]}$। अधिकतम बफ़र क्षमता $[\\text{Salt}] = [\\text{Acid}]$ ($\\text{pH} = \\text{p}K_a$) पर। सूचक: WA+SB के लिए फिनॉल्फ्थेलिन; SA+WB के लिए मेथिल ऑरेंज।'
          ]
        },
        {
          heading: '5. विलेयता गुणनफल (Ksp) एवं सम-आयन प्रभाव',
          points: [
            'अल्प विलेय लवण $A_x B_y(s) \\rightleftharpoons x A^{y+} + y B^{x-}$ के लिए $K_{sp} = x^x y^y s^{x+y}$ ($AB: s^2$, $AB_2: 4s^3$, $AB_3: 27s^4$, $A_2B_3: 108s^5$)।',
            'अवक्षेपण की शर्त: आयनिक गुणनफल ($Q_{sp}$) की तुलना $K_{sp}$ से करें। $Q_{sp} > K_{sp} \\implies$ अवक्षेपण होगा; $Q_{sp} < K_{sp} \\implies$ कोई अवक्षेप नहीं।',
            'सम-आयन प्रभाव (Common Ion Effect): उभयनिष्ठ आयन वाला प्रबल विद्युत-अपघट्य मिलाने पर विलेयता $s$ बहुत घट जाती है (जबकि नियत $T$ पर $K_{sp}$ अपरिवर्तित रहता है)।'
          ]
        }
      ],
      formulas: [
        { name: 'Kp, Kc एवं Kx में संबंध', expr: '$K_p = K_c (RT)^{\\Delta n_g} = K_x (P_{\\text{total}})^{\\Delta n_g}$' },
        { name: 'वाष्प घनत्व से वियोजन की मात्रा', expr: '$\\alpha = \\frac{D - d}{(n - 1)d} = \\frac{M_{\\text{th}} - M_{\\text{obs}}}{(n - 1) M_{\\text{obs}}}$' },
        { name: 'वान्ट हॉफ समीकरण (van\'t Hoff)', expr: '$\\log\\frac{K_2}{K_1} = \\frac{\\Delta H^\\circ}{2.303 R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)$' },
        { name: 'ओस्टवाल्ड नियम एवं दुर्बल अम्ल pH', expr: '$K_a = \\frac{c\\alpha^2}{1-\\alpha}, \\quad \\text{pH} = \\frac{1}{2}(\\text{p}K_a - \\log c)$' },
        { name: 'संयुग्मी युग्म एवं जल का pKw', expr: '$K_a \\cdot K_b = K_w, \\quad \\text{p}K_a + \\text{p}K_b = \\text{p}K_w = 14\\text{ (}25^\\circ\\text{C पर)}$' },
        { name: 'जल-अपघटन: WA+SB एवं SA+WB', expr: '$\\text{WA+SB: pH} = 7 + \\frac{1}{2}(\\text{p}K_a + \\log c) \\;\\Big|\\; \\text{SA+WB: pH} = 7 - \\frac{1}{2}(\\text{p}K_b + \\log c)$' },
        { name: 'जल-अपघटन: WA+WB (c से स्वतंत्र)', expr: '$\\text{pH} = 7 + \\frac{1}{2}(\\text{p}K_a - \\text{p}K_b)$' },
        { name: 'हेंडरसन-हैसलबैच समीकरण (बफ़र)', expr: '$\\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{Salt}]}{[\\text{Acid}]}, \\quad \\text{pOH} = \\text{p}K_b + \\log\\frac{[\\text{Salt}]}{[\\text{Base}]}$' },
        { name: 'विलेयता गुणनफल (AxBy)', expr: '$K_{sp} = x^x y^y s^{x+y} \\quad (AB: s^2,\\; AB_2: 4s^3,\\; A_2B_3: 108s^5)$' },
        { name: 'सम-आयन विलेयता (c M में AB)', expr: '$K_{sp} = s(s + c) \\approx s \\cdot c \\implies s \\approx \\frac{K_{sp}}{c}$' }
      ],
      tricks: [
        'स्टार ट्रिक (जल-अपघटन चिह्न): जो प्रबल (Strong) होगा, उसी की चलेगी! प्रबल क्षार (WA+SB) $\\implies 7 + \\frac{1}{2}(\\text{p}K_a + \\log c)$; प्रबल अम्ल (SA+WB) $\\implies 7 - \\frac{1}{2}(\\text{p}K_b + \\log c)$!',
        'स्टार ट्रिक (छिपा हुआ बफ़र पहचानें): जब WA + SB मिलाए जाएँ और WA के मिलीमोल $>$ SB के मिलीमोल हों, तो बचा हुआ WA + बना हुआ लवण अम्लीय बफ़र बनाते हैं! सीधे मिलीमोल हेंडरसन सूत्र में रखें।',
        'स्टार ट्रिक (अक्रिय गैस नियम): स्थिर आयतन = कोई विस्थापन नहीं। स्थिर दाब = आयतन बढ़ेगा $\\implies$ साम्य अधिक गैसीय मोलों की ओर जाएगा।',
        'स्टार ट्रिक (सम-आयन शॉर्टकट): $c\\text{ M}$ सम-आयन $B^{x-}$ में $A_x B_y$ की विलेयता के लिए $[B^{x-}] \\approx c$ मानें और सीधे $K_{sp} = (xs)^x (c)^y$ से 10 सेकंड में $s$ निकालें!'
      ],
      pyqFocus: [
        'सम-आयन या निश्चित pH पर $\\text{AgCl}, \\text{BaSO}_4, \\text{Mg(OH)}_2, \\text{CaF}_2$ की विलेयता $s$ निकालना (गुणांक की घात का ध्यान रखें!)।',
        'मिलीमोल ($M \\times V_{\\text{mL}}$) द्वारा दुर्बल अम्ल + प्रबल क्षार मिश्रण का बफ़र pH निकालना।',
        '$\\text{PCl}_5 \\rightleftharpoons \\text{PCl}_3 + \\text{Cl}_2$ ($K_p = \\frac{\\alpha^2 P}{1-\\alpha^2}$) तथा $\\text{N}_2\\text{O}_4 \\rightleftharpoons 2\\text{NO}_2$ ($K_p = \\frac{4\\alpha^2 P}{1-\\alpha^2}$) में कुल दाब $P$ से $K_p$ की गणना।'
      ]
    }
  },

  // =========================================================================
  // 5. SOLUTIONS & COLLIGATIVE PROPERTIES
  // =========================================================================
  {
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    weight: 1,
    readTime: '6 min',
    teacherStyle: 'Manzil 2027 · Physical Chem (Rahul Dudi Sir style)',
    youtubeQuery: 'Manzil 2027 Solutions JEE Wallah',
    diagrams: ['chem-raoult-dev'],
    en: {
      title: 'Solutions & Colligative Properties',
      tagline: 'Super high-ROI scoring chapter — 1 to 2 direct numericals every shift on van\'t Hoff factor, Raoult Law & Osmotic Pressure.',
      topics: [
        {
          heading: '1. Solubility of Gases & Henry Law',
          points: [
            'Henry Law: At constant temperature, partial pressure of gas in vapour phase is proportional to its mole fraction in solution: $p = K_H x$.',
            'Higher $K_H$ means LOWER solubility at the same pressure! Since gas dissolution is exothermic, $K_H$ INCREASES with temperature (aquatic species are more comfortable in cold water).',
            'Real-life NCERT applications: Carbonated drinks sealed under high $\\text{CO}_2$ pressure, Scuba divers use $\\text{He}$-diluted air tanks to prevent "bends" ($\\text{N}_2$ bubbles), and "anoxia" at high altitudes due to low $\\text{O}_2$ partial pressure.'
          ]
        },
        {
          heading: '2. Raoult Law, Ideal/Non-Ideal Solutions & Azeotropes',
          points: [
            'Raoult Law (volatile liquids): $P_A = P_A^\\circ x_A$, $P_B = P_B^\\circ x_B$, $P_{\\text{total}} = P_A^\\circ x_A + P_B^\\circ x_B$. Vapour phase mole fraction: $y_A = \\frac{P_A}{P_{\\text{total}}}$, and $\\frac{1}{P_{\\text{total}}} = \\frac{y_A}{P_A^\\circ} + \\frac{y_B}{P_B^\\circ}$.',
            'Ideal Solutions ($A\\text{–}B$ interactions $= A\\text{–}A, B\\text{–}B$): $\\Delta H_{\\text{mix}} = 0$, $\\Delta V_{\\text{mix}} = 0$, $\\Delta S_{\\text{mix}} > 0$, $\\Delta G_{\\text{mix}} < 0$. Examples: Benzene + Toluene, $n$-Hexane + $n$-Heptane, Bromoethane + Chloroethane.',
            'Positive Deviation ($A\\text{–}B < A\\text{–}A$): $P_{\\text{obs}} > P_{\\text{Raoult}}$, $\\Delta H_{\\text{mix}} > 0$, $\\Delta V_{\\text{mix}} > 0$. Forms MINIMUM-boiling azeotrope. Examples: Ethanol + Water ($95.5\\%$), Ethanol + Acetone, $\\text{CS}_2$ + Acetone.',
            'Negative Deviation ($A\\text{–}B > A\\text{–}A$, often H-bonding): $P_{\\text{obs}} < P_{\\text{Raoult}}$, $\\Delta H_{\\text{mix}} < 0$, $\\Delta V_{\\text{mix}} < 0$. Forms MAXIMUM-boiling azeotrope. Examples: $\\text{CHCl}_3$ + Acetone, $\\text{HNO}_3 + \\text{H}_2\\text{O}$ ($68\\%$), Phenol + Aniline.'
          ]
        },
        {
          heading: '3. Four Colligative Properties (Particle-Count Properties)',
          points: [
            'Colligative properties depend ONLY on the number of solute particles (not their chemical identity) for non-volatile solutes.',
            '(1) Relative Lowering of Vapour Pressure (RLVP): $\\frac{P^\\circ - P_s}{P^\\circ} = x_2$ (exact non-dilute form: $\\frac{P^\\circ - P_s}{P_s} = \\frac{n_2}{n_1}$).',
            '(2) Boiling Point Elevation: $\\Delta T_b = T_b - T_b^\\circ = K_b m$. (3) Freezing Point Depression: $\\Delta T_f = T_f^\\circ - T_f = K_f m$. Both $K_b$ and $K_f$ depend ONLY on the solvent!',
            '(4) Osmotic Pressure: $\\pi = C R T$ (best method for molar mass of polymers/proteins because measurable at room $T$ even at low $C$). Isotonic: $\\pi_1 = \\pi_2$; Reverse Osmosis ($P_{\\text{ext}} > \\pi$) desalinates sea water.'
          ]
        },
        {
          heading: '4. Abnormal Molar Mass & van\'t Hoff Factor (i)',
          points: [
            'When a solute dissociates (electrolytes like $\\text{NaCl}, \\text{K}_2\\text{SO}_4$) or associates (carboxylic acids dimerizing in benzene), particle count changes — multiply EVERY colligative formula by $i$!',
            'Definition: $i = \\frac{\\text{Observed CP}}{\\text{Calculated CP}} = \\frac{\\text{Normal (Theoretical) Molar Mass}}{\\text{Observed (Abnormal) Molar Mass}} = \\frac{\\text{Total moles after change}}{\\text{Initial moles}}$.',
            'Dissociation ($1 \\to n$ ions, e.g., $\\text{Al}_2(\\text{SO}_4)_3 \\to n=5$): $i = 1 + (n - 1)\\alpha$ ($i > 1$, observed molar mass $<$ normal).',
            'Association ($n$ molecules $\\to 1$, e.g., benzoic/acetic acid dimer in benzene, $n=2$): $i = 1 + \\left(\\frac{1}{n} - 1\\right)\\alpha = 1 - \\frac{\\alpha}{2}$ ($i < 1$, observed molar mass $>$ normal).'
          ]
        }
      ],
      formulas: [
        { name: 'Henry Law', expr: '$p = K_H \\cdot x \\quad (\\text{Higher } K_H \\implies \\text{Lower solubility})$' },
        { name: 'Raoult Law (Liquid & Vapour)', expr: '$P_{\\text{total}} = P_A^\\circ x_A + P_B^\\circ x_B, \\quad y_A = \\frac{P_A^\\circ x_A}{P_{\\text{total}}}, \\quad \\frac{1}{P_{\\text{total}}} = \\frac{y_A}{P_A^\\circ} + \\frac{y_B}{P_B^\\circ}$' },
        { name: 'Relative Lowering of Vapour Pressure', expr: '$\\frac{P^\\circ - P_s}{P^\\circ} = i\\,x_2, \\quad \\frac{P^\\circ - P_s}{P_s} = \\frac{i\\,n_2}{n_1}$' },
        { name: 'Boiling Point Elevation', expr: '$\\Delta T_b = T_b - T_b^\\circ = i\\,K_b\\,m$' },
        { name: 'Freezing Point Depression', expr: '$\\Delta T_f = T_f^\\circ - T_f = i\\,K_f\\,m$' },
        { name: 'Solvent Constants Kb & Kf', expr: '$K_b = \\frac{R M_1 (T_b^\\circ)^2}{1000\\,\\Delta_{\\text{vap}}H}, \\quad K_f = \\frac{R M_1 (T_f^\\circ)^2}{1000\\,\\Delta_{\\text{fus}}H}$' },
        { name: 'Osmotic Pressure', expr: '$\\pi = i\\,C\\,R\\,T = i\\,\\frac{w_2}{M_2 V(\\text{L})}\\,R\\,T$' },
        { name: 'van\'t Hoff Factor (General)', expr: '$i = \\frac{\\text{Observed CP}}{\\text{Calculated CP}} = \\frac{M_{\\text{normal}}}{M_{\\text{observed}}}$' },
        { name: 'i for Dissociation & Association', expr: '$i_{\\text{diss}} = 1 + (n-1)\\alpha, \\quad i_{\\text{assoc}} = 1 + \\left(\\frac{1}{n} - 1\\right)\\alpha$' }
      ],
      tricks: [
        'Star Trick (Azeotrope Boiling Point): Positive deviation = higher VP = escapes easily = MINIMUM-boiling azeotrope! Negative deviation = lower VP = harder to boil = MAXIMUM-boiling azeotrope!',
        'Star Trick (Comparing Solutions Instantly): Just compute effective concentration $C_{\\text{eff}} = i \\times M$ (or $i \\times m$). Higher $C_{\\text{eff}} \\implies$ Higher $T_b$, Higher $\\pi$, LOWER $T_f$, LOWER Vapour Pressure!',
        'Star Trick (Exact RLVP Formula): Always prefer $\\frac{P^\\circ - P_s}{P_s} = \\frac{i n_2}{n_1}$ over $\\frac{P^\\circ - P_s}{P^\\circ} \\approx \\frac{i n_2}{n_1}$ — it has ZERO approximation error even for concentrated solutions!',
        'Star Trick (Watch Complex Salts for n): $\\text{K}_4[\\text{Fe(CN)}_6]$ gives $n = 5$ ions ($4\\text{K}^+ + [\\text{Fe(CN)}_6]^{4-}$), NOT 11! And $\\text{CH}_3\\text{COOH}$ in water dissociates ($i > 1$) while in benzene it dimerizes ($i < 1$)!'
      ],
      pyqFocus: [
        'Calculating degree of dissociation $\\alpha$ or association (benzoic/acetic acid in benzene) from $\\Delta T_f$ or $\\pi$ data is the single most repeated numerical in this chapter.',
        'Finding vapour-phase mole fraction $y_A$ from liquid-phase $x_A$ (or vice versa using $1/P_{\\text{total}} = y_A/P_A^\\circ + y_B/P_B^\\circ$) via Raoult Law.',
        'NCERT statement/matching questions on Ideal vs $+\\text{ve}$ vs $-\\text{ve}$ deviations and azeotrope examples (especially $\\text{CHCl}_3 + \\text{acetone}$ H-bonding).'
      ]
    },
    hi: {
      title: 'विलयन एवं अणुसंख्य गुणधर्म (Solutions & Colligative Properties)',
      tagline: 'सुपर स्कोरिंग अध्याय — हर शिफ्ट में वान्ट हॉफ गुणांक (i), राउल्ट नियम और परासरण दाब से 1–2 सीधे प्रश्न।',
      topics: [
        {
          heading: '1. गैसों की विलेयता एवं हेनरी का नियम',
          points: [
            'हेनरी का नियम: स्थिर ताप पर वाष्प अवस्था में गैस का आंशिक दाब, विलयन में उसके मोल अंश के समानुपाती होता है: $p = K_H x$।',
            '$K_H$ जितना अधिक होगा, समान दाब पर गैस की विलेयता उतनी ही कम होगी! गैस का घुलना ऊष्माक्षेपी है, इसलिए ताप बढ़ाने पर $K_H$ बढ़ता है (जलीय जीव ठंडे पानी में अधिक सहज रहते हैं)।',
            'NCERT अनुप्रयोग: उच्च दाब पर सोडा बोतलें सील करना, गोताखोरों के टैंक में "बेंड्स" रोकने हेतु $\\text{He}$ मिलाना, तथा अधिक ऊँचाई पर कम $\\text{O}_2$ दाब से "एनॉक्सिया" (Anoxia)।'
          ]
        },
        {
          heading: '2. राउल्ट का नियम, आदर्श/अनादर्श विलयन एवं स्थिरक्वाथी मिश्रण',
          points: [
            'राउल्ट का नियम (वाष्पशील द्रव): $P_A = P_A^\\circ x_A$, $P_B = P_B^\\circ x_B$, $P_{\\text{total}} = P_A^\\circ x_A + P_B^\\circ x_B$। वाष्प अवस्था में मोल अंश: $y_A = \\frac{P_A}{P_{\\text{total}}}$ तथा $\\frac{1}{P_{\\text{total}}} = \\frac{y_A}{P_A^\\circ} + \\frac{y_B}{P_B^\\circ}$।',
            'आदर्श विलयन ($A\\text{–}B = A\\text{–}A, B\\text{–}B$): $\\Delta H_{\\text{mix}} = 0$, $\\Delta V_{\\text{mix}} = 0$, $\\Delta S_{\\text{mix}} > 0$, $\\Delta G_{\\text{mix}} < 0$। उदाहरण: बेंजीन + टॉलूईन, $n$-हेक्सेन + $n$-हेप्टेन।',
            'धनात्मक विचलन ($A\\text{–}B < A\\text{–}A$): $P_{\\text{obs}} > P_{\\text{Raoult}}$, $\\Delta H_{\\text{mix}} > 0$, $\\Delta V_{\\text{mix}} > 0$। निम्नतम क्वथनांकी स्थिरक्वाथी (Min-boiling azeotrope) बनाते हैं। उदाहरण: एथेनॉल + जल, एथेनॉल + एसीटोन, $\\text{CS}_2$ + एसीटोन।',
            'ऋणात्मक विचलन ($A\\text{–}B > A\\text{–}A$, प्रायः H-आबंध): $P_{\\text{obs}} < P_{\\text{Raoult}}$, $\\Delta H_{\\text{mix}} < 0$, $\\Delta V_{\\text{mix}} < 0$। उच्चतम क्वथनांकी स्थिरक्वाथी बनाते हैं। उदाहरण: $\\text{CHCl}_3$ + एसीटोन, $\\text{HNO}_3 + \\text{H}_2\\text{O}$, फीनॉल + एनिलीन।'
          ]
        },
        {
          heading: '3. चार अणुसंख्य गुणधर्म (Colligative Properties)',
          points: [
            'अणुसंख्य गुणधर्म केवल विलेय के कणों की संख्या पर निर्भर करते हैं, उनकी रासायनिक प्रकृति पर नहीं।',
            '(1) वाष्प दाब का आपेक्षिक अवनमन (RLVP): $\\frac{P^\\circ - P_s}{P^\\circ} = x_2$ (सटीक रूप: $\\frac{P^\\circ - P_s}{P_s} = \\frac{n_2}{n_1}$)।',
            '(2) क्वथनांक में उन्नयन: $\\Delta T_b = T_b - T_b^\\circ = K_b m$। (3) हिमांक में अवनमन: $\\Delta T_f = T_f^\\circ - T_f = K_f m$। $K_b$ और $K_f$ केवल विलायक पर निर्भर करते हैं!',
            '(4) परासरण दाब (Osmotic Pressure): $\\pi = C R T$ (बहुलक व प्रोटीन के मोलर द्रव्यमान हेतु सर्वोत्तम विधि)। समपरासारी विलयन: $\\pi_1 = \\pi_2$; प्रतिलोम परासरण ($P_{\\text{ext}} > \\pi$) से समुद्री जल शुद्ध होता है।'
          ]
        },
        {
          heading: '4. असामान्य मोलर द्रव्यमान एवं वान्ट हॉफ गुणांक (i)',
          points: [
            'जब विलेय का वियोजन ($\\text{NaCl}, \\text{K}_2\\text{SO}_4$) या संगुणन (बेंजीन में कार्बोक्सिलिक अम्लों का द्विलक बनना) होता है, तो कणों की संख्या बदलती है — सभी अणुसंख्य सूत्रों में $i$ से गुणा करें!',
            'परिभाषा: $i = \\frac{\\text{प्रेक्षित गुणधर्म}}{\\text{परिकलित गुणधर्म}} = \\frac{\\text{सामान्य मोलर द्रव्यमान}}{\\text{असामान्य (प्रेक्षित) मोलर द्रव्यमान}}$।',
            'वियोजन ($1 \\to n$ आयन, जैसे $\\text{Al}_2(\\text{SO}_4)_3 \\to n=5$): $i = 1 + (n - 1)\\alpha$ ($i > 1$, प्रेक्षित मोलर द्रव्यमान कम होता है)।',
            'संगुणन ($n$ अणु $\\to 1$, जैसे बेंजीन में बेंजोइक/एसीटिक अम्ल का द्विलक, $n=2$): $i = 1 + \\left(\\frac{1}{n} - 1\\right)\\alpha = 1 - \\frac{\\alpha}{2}$ ($i < 1$, प्रेक्षित मोलर द्रव्यमान अधिक होता है)।'
          ]
        }
      ],
      formulas: [
        { name: 'हेनरी का नियम (Henry Law)', expr: '$p = K_H \\cdot x \\quad (\\text{अधिक } K_H \\implies \\text{कम विलेयता})$' },
        { name: 'राउल्ट का नियम (द्रव व वाष्प अवस्था)', expr: '$P_{\\text{total}} = P_A^\\circ x_A + P_B^\\circ x_B, \\quad y_A = \\frac{P_A^\\circ x_A}{P_{\\text{total}}}, \\quad \\frac{1}{P_{\\text{total}}} = \\frac{y_A}{P_A^\\circ} + \\frac{y_B}{P_B^\\circ}$' },
        { name: 'वाष्प दाब का आपेक्षिक अवनमन (RLVP)', expr: '$\\frac{P^\\circ - P_s}{P^\\circ} = i\\,x_2, \\quad \\frac{P^\\circ - P_s}{P_s} = \\frac{i\\,n_2}{n_1}$' },
        { name: 'क्वथनांक में उन्नयन', expr: '$\\Delta T_b = T_b - T_b^\\circ = i\\,K_b\\,m$' },
        { name: 'हिमांक में अवनमन', expr: '$\\Delta T_f = T_f^\\circ - T_f = i\\,K_f\\,m$' },
        { name: 'विलायक स्थिरांक Kb एवं Kf', expr: '$K_b = \\frac{R M_1 (T_b^\\circ)^2}{1000\\,\\Delta_{\\text{vap}}H}, \\quad K_f = \\frac{R M_1 (T_f^\\circ)^2}{1000\\,\\Delta_{\\text{fus}}H}$' },
        { name: 'परासरण दाब (Osmotic Pressure)', expr: '$\\pi = i\\,C\\,R\\,T = i\\,\\frac{w_2}{M_2 V(\\text{L})}\\,R\\,T$' },
        { name: 'वान्ट हॉफ गुणांक (सामान्य)', expr: '$i = \\frac{\\text{Observed CP}}{\\text{Calculated CP}} = \\frac{M_{\\text{normal}}}{M_{\\text{observed}}}$' },
        { name: 'वियोजन एवं संगुणन के लिए i', expr: '$i_{\\text{diss}} = 1 + (n-1)\\alpha, \\quad i_{\\text{assoc}} = 1 + \\left(\\frac{1}{n} - 1\\right)\\alpha$' }
      ],
      tricks: [
        'स्टार ट्रिक (स्थिरक्वाथी क्वथनांक): धनात्मक विचलन = अधिक वाष्प दाब = जल्दी उबलेगा = निम्नतम क्वथनांकी स्थिरक्वाथी! ऋणात्मक विचलन = कम वाष्प दाब = उच्चतम क्वथनांकी स्थिरक्वाथी!',
        'स्टार ट्रिक (विलयनों की तुरंत तुलना): बस प्रभावी सांद्रता $C_{\\text{eff}} = i \\times M$ (या $i \\times m$) निकालें। जितना अधिक $C_{\\text{eff}} \\implies$ उतना अधिक $T_b$, अधिक $\\pi$, कम $T_f$, और कम वाष्प दाब!',
        'स्टार ट्रिक (सटीक RLVP सूत्र): हमेशा $\\frac{P^\\circ - P_s}{P_s} = \\frac{i n_2}{n_1}$ का प्रयोग करें — यह सांद्र विलयनों के लिए भी बिना किसी सन्निकटन के 100% सटीक है!',
        'स्टार ट्रिक (संकुल लवण में n): $\\text{K}_4[\\text{Fe(CN)}_6]$ में $n = 5$ आयन ($4\\text{K}^+ + [\\text{Fe(CN)}_6]^{4-}$) होते हैं, $11$ नहीं! और $\\text{CH}_3\\text{COOH}$ जल में वियोजित ($i > 1$) जबकि बेंजीन में संगुणित ($i < 1$) होता है!'
      ],
      pyqFocus: [
        '$\\Delta T_f$ या $\\pi$ के आँकड़ों से वियोजन की मात्रा $\\alpha$ या बेंजीन में बेंजोइक/एसीटिक अम्ल के संगुणन की गणना सबसे अधिक दोहराया जाने वाला प्रश्न है।',
        'राउल्ट नियम से द्रव अवस्था ($x_A$) से वाष्प अवस्था ($y_A$) का संघटन (या विपरीत $\\frac{1}{P_{\\text{total}}} = \\frac{y_A}{P_A^\\circ} + \\frac{y_B}{P_B^\\circ}$) निकालना।',
        'आदर्श बनाम धनात्मक व ऋणात्मक विचलन के NCERT उदाहरणों पर आधारित कथन/मिलान वाले प्रश्न (विशेषकर $\\text{CHCl}_3 + \\text{एसीटोन}$ का H-आबंध)।'
      ]
    }
  },

  // =========================================================================
  // 6. ELECTROCHEMISTRY & REDOX
  // =========================================================================
  {
    chapterId: 'chem-electro',
    subject: 'chemistry',
    weight: 1,
    readTime: '7 min',
    teacherStyle: 'Manzil 2027 · Physical Chem (Faisal Razaq Sir style)',
    youtubeQuery: 'Manzil 2027 Electrochemistry JEE Wallah',
    diagrams: ['chem-kohlrausch'],
    en: {
      title: 'Electrochemistry & Redox Reactions',
      tagline: 'Guaranteed 1–2 questions per shift! Nail Nernst equation, non-additive E°, Faraday laws & Kohlrausch conductivity.',
      topics: [
        {
          heading: '1. Redox Reactions, Oxidation States & n-Factor',
          points: [
            'Oxidation = loss of $e^-$ (OS increases); Reduction = gain of $e^-$ (OS decreases). Oxidizing agent gets reduced; Reducing agent gets oxidized.',
            'Disproportionation: Same element simultaneously oxidizes and reduces (e.g., $\\text{Cl}_2 + \\text{OH}^- \\to \\text{Cl}^- + \\text{ClO}^-$); its $n$-factor is $\\frac{1}{n_f} = \\frac{1}{n_{\\text{ox}}} + \\frac{1}{n_{\\text{red}}}$.',
            'Must-know redox $n$-factors: $\\text{KMnO}_4 \\to 5$ (acidic, $\\text{Mn}^{2+}$), $3$ (neutral/weakly basic, $\\text{MnO}_2$), $1$ (strongly basic, $\\text{MnO}_4^{2-}$); $\\text{K}_2\\text{Cr}_2\\text{O}_7 \\to 6$ (acidic, $\\text{Cr}^{3+}$); $\\text{C}_2\\text{O}_4^{2-} \\to 2$ ($\\text{CO}_2$); $\\text{S}_2\\text{O}_3^{2-} \\to 1$ with $\\text{I}_2$ ($\\text{S}_4\\text{O}_6^{2-}$).',
            'Special oxidation states: $\\text{CrO}_5$ ($+6$, butterfly peroxide), $\\text{H}_2\\text{SO}_5$ ($+6$), $\\text{H}_2\\text{S}_2\\text{O}_8$ ($+6$), $\\text{Fe}_3\\text{O}_4$ (avg $+8/3$), $\\text{S}_4\\text{O}_6^{2-}$ (avg $+2.5$: two $0$, two $+5$).'
          ]
        },
        {
          heading: '2. Galvanic Cell, Electrode Potentials & Electrochemical Series',
          points: [
            'Galvanic (Voltaic) cell converts chemical energy into electrical energy spontaneously ($\\Delta G < 0, E_{\\text{cell}} > 0$). Follow LOAN: Left = Oxidation = Anode = Negative terminal.',
            'Salt bridge (agar-agar + $\\text{KCl}/\\text{KNO}_3$) completes the internal circuit and maintains electrical neutrality without mixing solutions.',
            '$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode (SRP)}} - E^\\circ_{\\text{anode (SRP)}}$. Higher SRP $\\implies$ stronger oxidizing agent ($\\text{F}_2$ is strongest OA, $+2.87\\text{ V}$; $\\text{Li}$ is strongest RA, $-3.05\\text{ V}$).',
            'SHE (Standard Hydrogen Electrode) has $E^\\circ = 0.00\\text{ V}$ at all temperatures by convention. Metals with negative SRP liberate $\\text{H}_2$ gas from dilute acids.'
          ]
        },
        {
          heading: '3. Nernst Equation, Gibbs Energy & Concentration Cells',
          points: [
            'Nernst equation at $298\\text{ K}$: $E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{0.0591}{n}\\log Q$ (where $\\frac{2.303 RT}{F} = 0.0591\\text{ V}$; pure solids/liquids $= 1$ in $Q$).',
            'Thermodynamic link: $\\Delta G = -nFE_{\\text{cell}}$ and $\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}} = -2.303\\,RT\\log K_c$. At equilibrium, $E_{\\text{cell}} = 0 \\implies E^\\circ_{\\text{cell}} = \\frac{0.0591}{n}\\log K_c$.',
            '$E^\\circ$ is INTENSIVE (never add/subtract directly when $n$ differs!). Always add $\\Delta G^\\circ$: $n_3 E_3^\\circ = n_1 E_1^\\circ + n_2 E_2^\\circ$.',
            'Concentration cell ($E^\\circ_{\\text{cell}} = 0$): $E_{\\text{cell}} = \\frac{0.0591}{n}\\log\\frac{C_{\\text{cathode}}}{C_{\\text{anode}}}$ (spontaneous when $C_{\\text{cathode}} > C_{\\text{anode}}$). Hydrogen electrode ($1\\text{ bar}$): $E_{\\text{red}} = -0.0591\\,\\text{pH}$.'
          ]
        },
        {
          heading: '4. Electrolysis & Faraday Laws',
          points: [
            'In electrolytic cells, Anode is POSITIVE (oxidation) and Cathode is NEGATIVE (reduction). Products depend on preferential discharge: Cathode reduces species with HIGHER SRP; Anode oxidizes species with LOWER SRP.',
            'Overpotential exception (NCERT favorite!): Electrolysis of aq. $\\text{NaCl}$ (brine) gives $\\text{H}_2$ at cathode and $\\text{Cl}_2$ (NOT $\\text{O}_2$!) at anode due to high overpotential of $\\text{O}_2$; aq. $\\text{CuSO}_4$ with Pt gives $\\text{Cu}$ at cathode & $\\text{O}_2$ at anode.',
            'Faraday First Law: Mass deposited $w = Z Q = \\frac{E \\cdot I \\cdot t}{96500}$, where $1\\text{ F} = 96500\\text{ C/mol } e^-$. Faraday Second Law (cells in series, same $Q$): $\\frac{w_1}{E_1} = \\frac{w_2}{E_2}$.'
          ]
        },
        {
          heading: '5. Conductance, Kohlrausch Law & Commercial Cells',
          points: [
            'Conductance $G = \\frac{1}{R}$, Conductivity $\\kappa = G \\cdot G^*$ where Cell Constant $G^* = \\frac{l}{A}$ ($\\text{cm}^{-1}$). Molar conductivity $\\Lambda_m = \\frac{\\kappa \\times 1000}{M}$ ($\\text{S cm}^2\\text{ mol}^{-1}$).',
            'Dilution effect: $\\kappa$ DECREASES on dilution (fewer ions per unit volume), whereas $\\Lambda_m$ INCREASES (strong electrolytes slowly via $\\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{c}$; weak electrolytes steeply due to sharp rise in $\\alpha$).',
            'Kohlrausch Law of Independent Migration: $\\Lambda_m^\\circ(A_x B_y) = x\\lambda^\\circ_{A^{y+}} + y\\lambda^\\circ_{B^{x-}}$. Used to find $\\Lambda_m^\\circ$ of weak electrolytes (e.g., $\\text{CH}_3\\text{COOH}$), $\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^\\circ}$, $K_a = \\frac{c\\alpha^2}{1-\\alpha}$, and solubility $s = \\frac{1000\\kappa}{\\Lambda_m^\\circ}$.',
            'Cells: Mercury cell gives constant $1.35\\text{ V}$ (no ion in overall reaction); Lead storage battery uses $\\text{Pb}$ anode, $\\text{PbO}_2$ cathode, $38\\%\\text{ H}_2\\text{SO}_4$ (recharges reversibly); $\\text{H}_2\\text{–O}_2$ fuel cell has efficiency $\\eta = \\frac{\\Delta G}{\\Delta H} \\approx 70\\%$.'
          ]
        }
      ],
      formulas: [
        { name: 'Standard Cell Potential', expr: '$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} \\quad (\\text{both SRP})$' },
        { name: 'Nernst Equation (298 K)', expr: '$E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{0.0591}{n}\\log Q$' },
        { name: 'Gibbs Energy & Equilibrium K', expr: '$\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}} = -2.303\\,RT\\log K_c \\implies E^\\circ_{\\text{cell}} = \\frac{0.0591}{n}\\log K_c$' },
        { name: 'Combining Half-Cell E°', expr: '$E_3^\\circ = \\frac{n_1 E_1^\\circ + n_2 E_2^\\circ}{n_3} \\quad (\\text{from } \\Delta G_3^\\circ = \\Delta G_1^\\circ + \\Delta G_2^\\circ)$' },
        { name: 'Hydrogen Electrode & pH', expr: '$E_{\\text{H}^+/\\text{H}_2} = -0.0591\\,\\text{pH} \\quad (\\text{at } P_{\\text{H}_2} = 1\\text{ bar}, 298\\text{ K})$' },
        { name: 'Faraday Laws of Electrolysis', expr: '$w = \\frac{E \\cdot I \\cdot t}{96500} = \\frac{M \\cdot I \\cdot t}{n_f \\cdot 96500}, \\quad \\frac{w_1}{E_1} = \\frac{w_2}{E_2}$' },
        { name: 'Conductivity & Cell Constant', expr: '$\\kappa = \\frac{1}{R}\\left(\\frac{l}{A}\\right) = G \\cdot G^*$' },
        { name: 'Molar & Equivalent Conductivity', expr: '$\\Lambda_m = \\frac{\\kappa \\times 1000}{M}, \\quad \\Lambda_{\\text{eq}} = \\frac{\\kappa \\times 1000}{N} = \\frac{\\Lambda_m}{n_f}$' },
        { name: 'Onsager & Kohlrausch Law', expr: '$\\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{c}, \\quad \\Lambda_m^\\circ(A_x B_y) = x\\lambda^\\circ_+ + y\\lambda^\\circ_-$' },
        { name: 'Weak Electrolyte & Salt Ksp', expr: '$\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^\\circ}, \\quad K_a = \\frac{c\\alpha^2}{1-\\alpha}, \\quad s = \\frac{1000\\,\\kappa_{\\text{salt}}}{\\Lambda_m^\\circ}$' }
      ],
      tricks: [
        'Star Trick (LOAN): Left = Oxidation = Anode = Negative (strictly for Galvanic cells; in Electrolytic cells, Anode is still Oxidation but POSITIVE!).',
        'Star Trick (Never Add E° Directly!): Whenever asked for $E^\\circ(\\text{Cu}^+/\\text{Cu})$ from $E^\\circ(\\text{Cu}^{2+}/\\text{Cu})$ and $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}^+)$, NEVER subtract directly — always weight by $n$: $n_3 E_3^\\circ = n_1 E_1^\\circ + n_2 E_2^\\circ$!',
        'Star Trick (Faraday in 1 Line): Number of Faradays $= \\frac{I \\cdot t}{96500} =$ Moles of electrons transferred! Moles of substance deposited $= \\frac{\\text{Faradays}}{n\\text{-factor}}$ (e.g., $1\\text{ mol } \\text{Al}$ needs $3\\text{ F}$, $1\\text{ mol } \\text{O}_2$ needs $4\\text{ F}$).',
        'Star Trick (Kohlrausch Subtraction): To get $\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH})$, just match the ions: $\\Lambda_m^\\circ(\\text{CH}_3\\text{COONa}) + \\Lambda_m^\\circ(\\text{HCl}) - \\Lambda_m^\\circ(\\text{NaCl})$!'
      ],
      pyqFocus: [
        'Nernst equation numericals with $\\log_{10} K_c$ or non-unit stoichiometric powers in $Q$ (watch whether the question says $2.303RT/F = 0.059$ or $0.06$!).',
        'Kohlrausch Law calculation of $\\Lambda_m^\\circ$, $\\alpha$, $K_a$, or $K_{sp}$ of sparingly soluble salts (remember $\\kappa_{\\text{salt}} = \\kappa_{\\text{solution}} - \\kappa_{\\text{water}}$!).',
        'Redox balancing / $\\text{KMnO}_4$ & $\\text{K}_2\\text{Cr}_2\\text{O}_7$ stoichiometric coefficients and $\\Delta G^\\circ$ combination for intermediate oxidation states.'
      ]
    },
    hi: {
      title: 'विद्युत रसायन एवं रेडॉक्स अभिक्रियाएँ (Electrochemistry & Redox)',
      tagline: 'हर शिफ्ट में 1–2 पक्के प्रश्न! नर्न्स्ट समीकरण, E° का अयोगशील नियम, फैराडे नियम और कोलरॉश चालकता पर पकड़ बनाएं।',
      topics: [
        {
          heading: '1. रेडॉक्स अभिक्रियाएँ, ऑक्सीकरण संख्या एवं n-फैक्टर',
          points: [
            'ऑक्सीकरण $= e^-$ का त्याग (ऑक्सीकरण संख्या बढ़ती है); अपचयन $= e^-$ का ग्रहण (ऑक्सीकरण संख्या घटती है)। ऑक्सीकारक स्वयं अपचयित होता है और अपचायक स्वयं ऑक्सीकृत।',
            'असमानुपातन (Disproportionation): एक ही तत्व का साथ-साथ ऑक्सीकरण व अपचयन (जैसे $\\text{Cl}_2 + \\text{OH}^- \\to \\text{Cl}^- + \\text{ClO}^-$); इसका $n$-factor: $\\frac{1}{n_f} = \\frac{1}{n_{\\text{ox}}} + \\frac{1}{n_{\\text{red}}}$।',
            'अति-महत्वपूर्ण $n$-factors: $\\text{KMnO}_4 \\to 5$ (अम्लीय, $\\text{Mn}^{2+}$), $3$ (उदासीन, $\\text{MnO}_2$), $1$ (प्रबल क्षारीय, $\\text{MnO}_4^{2-}$); $\\text{K}_2\\text{Cr}_2\\text{O}_7 \\to 6$ (अम्लीय); $\\text{C}_2\\text{O}_4^{2-} \\to 2$; $\\text{I}_2$ के साथ $\\text{S}_2\\text{O}_3^{2-} \\to 1$।',
            'विशेष ऑक्सीकरण अवस्थाएँ: $\\text{CrO}_5$ ($+6$, तितली परॉक्साइड), $\\text{H}_2\\text{SO}_5$ ($+6$), $\\text{H}_2\\text{S}_2\\text{O}_8$ ($+6$), $\\text{Fe}_3\\text{O}_4$ (औसत $+8/3$), $\\text{S}_4\\text{O}_6^{2-}$ (औसत $+2.5$: दो $0$, दो $+5$)।'
          ]
        },
        {
          heading: '2. गैल्वेनिक सेल, इलेक्ट्रोड विभव एवं विद्युत रासायनिक श्रेणी',
          points: [
            'गैल्वेनिक सेल रासायनिक ऊर्जा को स्वतः विद्युत ऊर्जा में बदलता है ($\\Delta G < 0, E_{\\text{cell}} > 0$)। LOAN नियम: Left = Oxidation = Anode = Negative।',
            'लवण सेतु (Salt bridge: अगर-अगर + $\\text{KCl}/\\text{KNO}_3$) आंतरिक परिपथ पूरा करता है और विलयनों की विद्युत उदासीनता बनाए रखता है।',
            '$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode (SRP)}} - E^\\circ_{\\text{anode (SRP)}}$। उच्च SRP $\\implies$ प्रबल ऑक्सीकारक ($\\text{F}_2$ प्रबलतम ऑक्सीकारक, $+2.87\\text{ V}$; $\\text{Li}$ प्रबलतम अपचायक, $-3.05\\text{ V}$)।',
            'मानक हाइड्रोजन इलेक्ट्रोड (SHE) का $E^\\circ$ सभी तापों पर $0.00\\text{ V}$ माना गया है। ऋणात्मक SRP वाली धातुएँ तनु अम्लों से $\\text{H}_2$ गैस मुक्त करती हैं।'
          ]
        },
        {
          heading: '3. नर्न्स्ट समीकरण, गिब्स ऊर्जा एवं सांद्रता सेल',
          points: [
            '$298\\text{ K}$ पर नर्न्स्ट समीकरण: $E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{0.0591}{n}\\log Q$ ($Q$ में शुद्ध ठोस व द्रव $= 1$)।',
            'ऊष्मागतिक संबंध: $\\Delta G = -nFE_{\\text{cell}}$ तथा $\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}} = -2.303\\,RT\\log K_c$। साम्यावस्था पर $E_{\\text{cell}} = 0 \\implies E^\\circ_{\\text{cell}} = \\frac{0.0591}{n}\\log K_c$।',
            '$E^\\circ$ एक गहन (intensive) गुण है — अलग-अलग $n$ वाले अर्ध-सेलों के $E^\\circ$ को सीधे कभी न जोड़ें/घटाएं! हमेशा $\\Delta G^\\circ$ जोड़ें: $n_3 E_3^\\circ = n_1 E_1^\\circ + n_2 E_2^\\circ$।',
            'सांद्रता सेल ($E^\\circ_{\\text{cell}} = 0$): $E_{\\text{cell}} = \\frac{0.0591}{n}\\log\\frac{C_{\\text{cathode}}}{C_{\\text{anode}}}$। हाइड्रोजन इलेक्ट्रोड ($1\\text{ bar}$): $E_{\\text{red}} = -0.0591\\,\\text{pH}$।'
          ]
        },
        {
          heading: '4. विद्युत अपघटन एवं फैराडे के नियम',
          points: [
            'विद्युत अपघटनी सेल में एनोड धनात्मक (ऑक्सीकरण) और कैथोड ऋणात्मक (अपचयन) होता है। कैथोड पर उच्च SRP वाली स्पीशीज अपचयित और एनोड पर निम्न SRP वाली ऑक्सीकृत होती है।',
            'अतिविभव (Overpotential) अपवाद: जलीय $\\text{NaCl}$ के विद्युत अपघटन में कैथोड पर $\\text{H}_2$ और एनोड पर $\\text{O}_2$ के स्थान पर $\\text{Cl}_2$ गैस निकलती है; Pt इलेक्ट्रोड के साथ जलीय $\\text{CuSO}_4$ में कैथोड पर $\\text{Cu}$ व एनोड पर $\\text{O}_2$।',
            'फैराडे का प्रथम नियम: $w = Z Q = \\frac{E \\cdot I \\cdot t}{96500}$ ($1\\text{ F} = 96500\\text{ C/mol } e^-$)। द्वितीय नियम (श्रेणीक्रम में समान $Q$): $\\frac{w_1}{E_1} = \\frac{w_2}{E_2}$।'
          ]
        },
        {
          heading: '5. चालकता, कोलरॉश का नियम एवं बैटरियाँ',
          points: [
            'चालकत्व $G = \\frac{1}{R}$, चालकता $\\kappa = G \\cdot G^*$ जहाँ सेल स्थिरांक $G^* = \\frac{l}{A}$। मोलर चालकता $\\Lambda_m = \\frac{\\kappa \\times 1000}{M}$ ($\\text{S cm}^2\\text{ mol}^{-1}$)।',
            'तनुता का प्रभाव: तनु करने पर $\\kappa$ घटती है (प्रति इकाई आयतन आयन कम होते हैं), जबकि $\\Lambda_m$ बढ़ती है (प्रबल विद्युत-अपघट्य में धीरे $\\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{c}$; दुर्बल में $\\alpha$ बढ़ने से अचानक तेजी से)।',
            'कोलरॉश का नियम: $\\Lambda_m^\\circ(A_x B_y) = x\\lambda^\\circ_{A^{y+}} + y\\lambda^\\circ_{B^{x-}}$। इससे दुर्बल विद्युत-अपघट्य का $\\Lambda_m^\\circ$, $\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^\\circ}$, $K_a = \\frac{c\\alpha^2}{1-\\alpha}$ और विलेयता $s = \\frac{1000\\kappa}{\\Lambda_m^\\circ}$ निकलते हैं।',
            'व्यावसायिक सेल: मर्करी सेल नियत $1.35\\text{ V}$ देता है; सीसा संचायक बैटरी में $\\text{Pb}$ एनोड, $\\text{PbO}_2$ कैथोड, $38\\%\\text{ H}_2\\text{SO}_4$; $\\text{H}_2\\text{–O}_2$ ईंधन सेल की दक्षता $\\eta = \\frac{\\Delta G}{\\Delta H} \\approx 70\\%$।'
          ]
        }
      ],
      formulas: [
        { name: 'मानक सेल विभव', expr: '$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} \\quad (\\text{दोनों SRP})$' },
        { name: 'नर्न्स्ट समीकरण (298 K पर)', expr: '$E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{0.0591}{n}\\log Q$' },
        { name: 'गिब्स ऊर्जा एवं साम्य स्थिरांक', expr: '$\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}} = -2.303\\,RT\\log K_c \\implies E^\\circ_{\\text{cell}} = \\frac{0.0591}{n}\\log K_c$' },
        { name: 'अर्ध-सेलों का संयोजन (E° नियम)', expr: '$E_3^\\circ = \\frac{n_1 E_1^\\circ + n_2 E_2^\\circ}{n_3} \\quad (\\Delta G_3^\\circ = \\Delta G_1^\\circ + \\Delta G_2^\\circ \\text{ से})$' },
        { name: 'हाइड्रोजन इलेक्ट्रोड एवं pH', expr: '$E_{\\text{H}^+/\\text{H}_2} = -0.0591\\,\\text{pH} \\quad (P_{\\text{H}_2} = 1\\text{ bar}, 298\\text{ K पर})$' },
        { name: 'फैराडे के विद्युत अपघटन नियम', expr: '$w = \\frac{E \\cdot I \\cdot t}{96500} = \\frac{M \\cdot I \\cdot t}{n_f \\cdot 96500}, \\quad \\frac{w_1}{E_1} = \\frac{w_2}{E_2}$' },
        { name: 'चालकता एवं सेल स्थिरांक', expr: '$\\kappa = \\frac{1}{R}\\left(\\frac{l}{A}\\right) = G \\cdot G^*$' },
        { name: 'मोलर एवं तुल्यांकी चालकता', expr: '$\\Lambda_m = \\frac{\\kappa \\times 1000}{M}, \\quad \\Lambda_{\\text{eq}} = \\frac{\\kappa \\times 1000}{N} = \\frac{\\Lambda_m}{n_f}$' },
        { name: 'ऑनसेगर एवं कोलरॉश का नियम', expr: '$\\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{c}, \\quad \\Lambda_m^\\circ(A_x B_y) = x\\lambda^\\circ_+ + y\\lambda^\\circ_-$' },
        { name: 'दुर्बल अपघट्य एवं लवण Ksp', expr: '$\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^\\circ}, \\quad K_a = \\frac{c\\alpha^2}{1-\\alpha}, \\quad s = \\frac{1000\\,\\kappa_{\\text{salt}}}{\\Lambda_m^\\circ}$' }
      ],
      tricks: [
        'स्टार ट्रिक (LOAN मंत्र): गैल्वेनिक सेल में Left = Oxidation = Anode = Negative। (विद्युत अपघटनी सेल में एनोड पर ऑक्सीकरण ही होता है, लेकिन चिह्न धनात्मक होता है!)।',
        'स्टार ट्रिक (E° सीधे न जोड़ें!): $E^\\circ(\\text{Cu}^{2+}/\\text{Cu})$ व $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}^+)$ से $E^\\circ(\\text{Cu}^+/\\text{Cu})$ निकालते समय सीधे घटाना महापाप है — हमेशा $n$ से गुणा करके जोड़ें: $n_3 E_3^\\circ = n_1 E_1^\\circ + n_2 E_2^\\circ$!',
        'स्टार ट्रिक (1 लाइन में फैराडे): फैराडे की संख्या $= \\frac{I \\cdot t}{96500} =$ स्थानांतरित $e^-$ के मोल! जमा पदार्थ के मोल $= \\frac{\\text{फैराडे}}{n\\text{-factor}}$ (जैसे $1\\text{ mol Al}$ के लिए $3\\text{ F}$, $1\\text{ mol O}_2$ के लिए $4\\text{ F}$)।',
        'स्टार ट्रिक (कोलरॉश जोड़-घटाव): $\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH})$ निकालना हो तो बस आयन मिलाएं: $\\Lambda_m^\\circ(\\text{CH}_3\\text{COONa}) + \\Lambda_m^\\circ(\\text{HCl}) - \\Lambda_m^\\circ(\\text{NaCl})$!'
      ],
      pyqFocus: [
        'नर्न्स्ट समीकरण व $\\log_{10} K_c$ के न्यूमेरिकल — प्रश्न में $2.303RT/F$ का मान $0.059$ दिया है या $0.06$, यह जरूर जाँचें!',
        'कोलरॉश नियम से $\\Lambda_m^\\circ, \\alpha, K_a$ या अल्प विलेय लवण का $K_{sp}$ निकालना (ध्यान दें: $\\kappa_{\\text{salt}} = \\kappa_{\\text{solution}} - \\kappa_{\\text{water}}$!)।',
        '$\\text{KMnO}_4$ और $\\text{K}_2\\text{Cr}_2\\text{O}_7$ के रेडॉक्स संतुलन गुणांक तथा मध्यवर्ती ऑक्सीकरण अवस्था का $E^\\circ$ निकालना।'
      ]
    }
  },

  // =========================================================================
  // 7. CHEMICAL KINETICS
  // =========================================================================
  {
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    weight: 1,
    readTime: '6 min',
    teacherStyle: 'Manzil 2027 · Physical Chem (Rahul Dudi Sir style)',
    youtubeQuery: 'Manzil 2027 Chemical Kinetics JEE Wallah',
    diagrams: ['chem-kinetics-orders', 'chem-arrhenius'],
    en: {
      title: 'Chemical Kinetics',
      tagline: 'Easiest 4–8 marks in JEE Main! Memorize First-Order milestones, Arrhenius slope & order-from-units tricks.',
      topics: [
        {
          heading: '1. Rate of Reaction, Rate Law, Order & Molecularity',
          points: [
            'For $aA + bB \\to cC + dD$, Rate $= -\\frac{1}{a}\\frac{d[A]}{dt} = -\\frac{1}{b}\\frac{d[B]}{dt} = +\\frac{1}{c}\\frac{d[C]}{dt} = +\\frac{1}{d}\\frac{d[D]}{dt}$ (always positive; never confuse "rate of reaction" with "rate of disappearance of $A$"!).',
            'Rate Law: $\\text{Rate} = k[A]^x[B]^y$; Overall order $n = x + y$. Order is purely EXPERIMENTAL — can be zero, positive, negative, or fractional.',
            'Molecularity applies ONLY to elementary (single-step) reactions; it is theoretical and must be a positive integer ($1, 2, 3$; never $0$ or fractional). In complex reactions, the slowest step is the Rate Determining Step (RDS).',
            'General unit of rate constant $k$: $(\\text{mol L}^{-1})^{1-n}\\text{ s}^{-1}$ (or $\\text{atm}^{1-n}\\text{ s}^{-1}$ for gases).'
          ]
        },
        {
          heading: '2. Zero-Order & First-Order Integrated Rate Laws',
          points: [
            'Zero Order ($r = k$): $[A]_t = [A]_0 - kt$, half-life $t_{1/2} = \\frac{[A]_0}{2k}$ (proportional to $[A]_0$), and completion time $t_{100\\%} = \\frac{[A]_0}{k} = 2t_{1/2}$. Examples: Enzyme catalysis, thermal decomposition of $\\text{NH}_3$ on Pt or $\\text{HI}$ on Au at high pressure.',
            'First Order ($r = k[A]$): $k = \\frac{2.303}{t}\\log\\frac{[A]_0}{[A]_t}$, $[A]_t = [A]_0 e^{-kt}$, and $t_{1/2} = \\frac{\\ln 2}{k} = \\frac{0.693}{k}$ (INDEPENDENT of initial concentration $[A]_0$!). Never reaches 100% completion theoretically.',
            'Examples of First Order: ALL radioactive decays, decomposition of $\\text{N}_2\\text{O}_5$ and $\\text{H}_2\\text{O}_2$, hydrogenation of ethene.',
            'Pseudo-First-Order reactions: Higher-order reactions behaving as first-order because one reactant is in huge excess (e.g., acidic hydrolysis of ethyl acetate, inversion of cane sugar).'
          ]
        },
        {
          heading: '3. General n-th Order, Gas-Phase & Parallel Reactions',
          points: [
            'For any $n$-th order reaction ($n \\ne 1$): $k t = \\frac{1}{n-1}\\left(\\frac{1}{[A]_t^{n-1}} - \\frac{1}{[A]_0^{n-1}}\\right)$, and half-life scales as $t_{1/2} \\propto [A]_0^{1-n}$ (2nd order: $t_{1/2} = \\frac{1}{k[A]_0}$).',
            'Gas-phase first-order $A(g) \\to B(g) + C(g)$ with initial pressure $P_i$ and total pressure $P_t$ at time $t$: $P_A = 2P_i - P_t \\implies k = \\frac{2.303}{t}\\log\\frac{P_i}{2P_i - P_t}$.',
            'General gas-phase $A(g) \\to n\\,\\text{products}(g)$: $k = \\frac{2.303}{t}\\log\\frac{(n-1)P_i}{nP_i - P_t}$.',
            'Parallel first-order ($A \\xrightarrow{k_1} B$ and $A \\xrightarrow{k_2} C$): $k_{\\text{eff}} = k_1 + k_2$, $\\frac{[B]}{[C]} = \\frac{k_1}{k_2}$, $\\% B = \\frac{k_1}{k_1 + k_2} \\times 100$, and $E_{a,\\text{eff}} = \\frac{k_1 E_{a1} + k_2 E_{a2}}{k_1 + k_2}$.'
          ]
        },
        {
          heading: '4. Arrhenius Equation, Temperature Effect & Catalyst',
          points: [
            'Arrhenius equation: $k = A e^{-E_a/RT}$, where $A$ is frequency/pre-exponential factor (same unit as $k$) and $E_a$ is activation energy. As $T \\to \\infty$ or $E_a \\to 0$, $k \\to A$.',
            'Linear plots: $\\ln k$ vs $\\frac{1}{T}$ has slope $= -\\frac{E_a}{R}$ and intercept $= \\ln A$; $\\log_{10} k$ vs $\\frac{1}{T}$ has slope $= -\\frac{E_a}{2.303 R}$ and intercept $= \\log_{10} A$.',
            'Temperature coefficient $\\mu = \\frac{k_{T+10}}{k_T} \\approx 2\\text{ to }3$ (every $10^\\circ\\text{C}$ rise roughly doubles/triples the rate!).',
            'Catalyst provides an alternate path with LOWER $E_a$ (lowers both $E_{a,f}$ and $E_{a,b}$ by the exact same amount!). It does NOT alter $\\Delta H = E_{a,f} - E_{a,b}$, $\\Delta G$, or $K_{\\text{eq}}$.'
          ]
        },
        {
          heading: '5. Collision Theory & Maxwell–Boltzmann Distribution',
          points: [
            'Modified Collision Theory: $\\text{Rate} = P Z_{AB} e^{-E_a/RT}$, where $Z_{AB}$ is collision frequency and $P$ is steric/probability factor (accounts for proper orientation).',
            'Effective collisions require BOTH sufficient kinetic energy ($E \\ge \\text{Threshold Energy}$) AND proper spatial orientation.',
            'Maxwell–Boltzmann curve: On increasing temperature, the peak shifts right and flattens downward, while the shaded area beyond $E_a$ (fraction of molecules $e^{-E_a/RT}$) increases sharply — this is why rate jumps with $T$!'
          ]
        }
      ],
      formulas: [
        { name: 'Rate Relation & Unit of k', expr: '$r = -\\frac{1}{a}\\frac{d[A]}{dt} = +\\frac{1}{c}\\frac{d[C]}{dt}, \\quad \\text{Unit}(k) = (\\text{mol L}^{-1})^{1-n}\\text{ s}^{-1}$' },
        { name: 'Zero-Order Kinetics', expr: '$[A]_t = [A]_0 - kt, \\quad t_{1/2} = \\frac{[A]_0}{2k}, \\quad t_{100\\%} = \\frac{[A]_0}{k}$' },
        { name: 'First-Order Integrated Law', expr: '$k = \\frac{2.303}{t}\\log\\frac{[A]_0}{[A]_t}, \\quad [A]_t = [A]_0 e^{-kt}$' },
        { name: 'First-Order Half-Life & Milestones', expr: '$t_{1/2} = \\frac{0.693}{k}, \\quad t_{75\\%} = 2t_{1/2}, \\quad t_{90\\%} = 3.32\\,t_{1/2}, \\quad t_{99.9\\%} \\approx 10\\,t_{1/2}$' },
        { name: 'General n-th Order Half-Life', expr: '$t_{1/2} \\propto [A]_0^{1-n} \\implies \\frac{(t_{1/2})_1}{(t_{1/2})_2} = \\left(\\frac{a_2}{a_1}\\right)^{n-1}$' },
        { name: 'Gas-Phase First Order (A -> B+C)', expr: '$k = \\frac{2.303}{t}\\log\\frac{P_i}{2P_i - P_t}$' },
        { name: 'Arrhenius Equation (Single & Two T)', expr: '$k = A e^{-E_a/RT}, \\quad \\log\\frac{k_2}{k_1} = \\frac{E_a}{2.303 R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)$' },
        { name: 'Reaction Enthalpy & Ea', expr: '$\\Delta H = E_{a,f} - E_{a,b} \\quad (\\text{Exothermic: } E_{a,f} < E_{a,b})$' },
        { name: 'Parallel First-Order Kinetics', expr: '$k_{\\text{eff}} = k_1 + k_2, \\quad \\frac{1}{t_{1/2,\\text{eff}}} = \\frac{1}{t_1} + \\frac{1}{t_2}, \\quad E_{a,\\text{eff}} = \\frac{k_1 E_{a1} + k_2 E_{a2}}{k_1 + k_2}$' },
        { name: 'Collision Theory Rate', expr: '$k = P Z_{AB} e^{-E_a/RT}, \\quad \\text{Fraction with } E \\ge E_a = e^{-E_a/RT}$' }
      ],
      tricks: [
        'Star Trick (Golden First-Order Milestones): Memorize $t_{75\\%} = 2t_{1/2}$, $t_{87.5\\%} = 3t_{1/2}$, $t_{90\\%} = 3.32\\,t_{1/2}$, $t_{99\\%} = 6.64\\,t_{1/2} = 2t_{90\\%}$, and $t_{99.9\\%} \\approx 10\\,t_{1/2}$ — solves 50% of JEE Kinetics Qs in 10 seconds!',
        'Star Trick (Instant Order from Unit of k): Look at the power of $\\text{L}$ in $k$\'s unit! $\\text{s}^{-1} \\to$ 1st order; $\\text{mol L}^{-1}\\text{ s}^{-1} \\to$ 0th order; $\\text{L mol}^{-1}\\text{ s}^{-1} \\to$ 2nd order. General rule: $\\text{Order} = (\\text{power of L}) + 1$!',
        'Star Trick (Arrhenius Slope Trap): Check whether y-axis is $\\ln k$ (slope $= -E_a/R$) or $\\log_{10} k$ (slope $= -E_a/(2.303R)$) — missing the $2.303$ factor is the #1 JEE Main silly mistake!',
        'Star Trick (Same Fractional Decay in 1st Order): In first-order kinetics, time taken to go from $100\\% \\to 50\\%$ equals time from $80\\% \\to 40\\%$ or $20\\% \\to 10\\%$ (time for any fixed ratio $[A]_1/[A]_2$ is constant!).'
      ],
      pyqFocus: [
        'First-order completion ratios ($t_{99.9\\%}/t_{50\\%} = 10$, $t_{99\\%}/t_{90\\%} = 2$, $t_{75\\%}/t_{50\\%} = 2$) and gas-phase pressure numericals ($P_i, P_t$).',
        'Arrhenius $\\ln k$ vs $1/T$ slope/intercept problems and computing new rate constant $k_2$ when a catalyst lowers $E_a$ by $\\Delta E_a$: $\\ln\\frac{k_{\\text{cat}}}{k_{\\text{uncat}}} = \\frac{\\Delta E_a}{RT}$.',
        'Determining order $n$ using half-life data ($t_{1/2} \\propto a^{1-n}$) or initial-rate experimental tables.'
      ]
    },
    hi: {
      title: 'रासायनिक बलगतिकी (Chemical Kinetics)',
      tagline: 'JEE Main के सबसे आसान 4–8 अंक! प्रथम कोटि मील के पत्थर, आरहेनियस ढाल और k की इकाई से कोटि पहचानने की ट्रिक याद रखें।',
      topics: [
        {
          heading: '1. अभिक्रिया की दर, वेग नियम, कोटि एवं अणुसंख्यता',
          points: [
            '$aA + bB \\to cC + dD$ के लिए दर $= -\\frac{1}{a}\\frac{d[A]}{dt} = -\\frac{1}{b}\\frac{d[B]}{dt} = +\\frac{1}{c}\\frac{d[C]}{dt} = +\\frac{1}{d}\\frac{d[D]}{dt}$ (हमेशा धनात्मक; "अभिक्रिया की दर" और "$A$ के विलुप्त होने की दर" में अंतर रखें!)।',
            'वेग नियम: $\\text{Rate} = k[A]^x[B]^y$; कुल कोटि $n = x + y$। कोटि पूर्णतः प्रायोगिक है — यह शून्य, धनात्मक, ऋणात्मक या भिन्नात्मक हो सकती है।',
            'अणुसंख्यता (Molecularity) केवल प्राथमिक (एक-पदीय) अभिक्रियाओं के लिए परिभाषित है; यह सैद्धांतिक तथा सदैव धनात्मक पूर्णांक ($1, 2, 3$) होती है। जटिल अभिक्रिया में सबसे धीमा पद वेग-निर्धारक पद (RDS) होता है।',
            'वेग स्थिरांक $k$ की सामान्य इकाई: $(\\text{mol L}^{-1})^{1-n}\\text{ s}^{-1}$ (गैसों के लिए $\\text{atm}^{1-n}\\text{ s}^{-1}$)।'
          ]
        },
        {
          heading: '2. शून्य कोटि एवं प्रथम कोटि समाकलित वेग समीकरण',
          points: [
            'शून्य कोटि ($r = k$): $[A]_t = [A]_0 - kt$, अर्ध-आयु $t_{1/2} = \\frac{[A]_0}{2k}$ ($[A]_0$ के समानुपाती), पूर्णता समय $t_{100\\%} = \\frac{[A]_0}{k} = 2t_{1/2}$। उदाहरण: एंजाइम उत्प्रेरण, उच्च दाब पर Pt सतह पर $\\text{NH}_3$ का विघटन।',
            'प्रथम कोटि ($r = k[A]$): $k = \\frac{2.303}{t}\\log\\frac{[A]_0}{[A]_t}$, $[A]_t = [A]_0 e^{-kt}$, तथा $t_{1/2} = \\frac{0.693}{k}$ (प्रारंभिक सांद्रता $[A]_0$ से स्वतंत्र!)। सैद्धांतिक रूप से यह कभी 100% पूर्ण नहीं होती।',
            'प्रथम कोटि के उदाहरण: सभी रेडियोधर्मी क्षय, $\\text{N}_2\\text{O}_5$ व $\\text{H}_2\\text{O}_2$ का विघटन, एथीन का हाइड्रोजनीकरण।',
            'छद्म-प्रथम कोटि (Pseudo-First-Order): जब एक अभिकारक बहुत अधिक मात्रा में हो (जैसे एथिल एसीटेट का अम्लीय जल-अपघटन, सुक्रोज का प्रतिलोमन)।'
          ]
        },
        {
          heading: '3. सामान्य n-वीं कोटि, गैसीय एवं समांतर अभिक्रियाएँ',
          points: [
            'किसी भी $n$-वीं कोटि ($n \\ne 1$) हेतु अर्ध-आयु: $t_{1/2} \\propto [A]_0^{1-n}$ (द्वितीय कोटि के लिए $t_{1/2} = \\frac{1}{k[A]_0}$)।',
            'गैसीय प्रथम कोटि $A(g) \\to B(g) + C(g)$ (प्रारंभिक दाब $P_i$, समय $t$ पर कुल दाब $P_t$): $P_A = 2P_i - P_t \\implies k = \\frac{2.303}{t}\\log\\frac{P_i}{2P_i - P_t}$।',
            'सामान्य गैसीय रूप $A(g) \\to n\\,\\text{उत्पाद}(g)$: $k = \\frac{2.303}{t}\\log\\frac{(n-1)P_i}{nP_i - P_t}$।',
            'समांतर प्रथम कोटि ($A \\xrightarrow{k_1} B$ और $A \\xrightarrow{k_2} C$): $k_{\\text{eff}} = k_1 + k_2$, $\\frac{[B]}{[C]} = \\frac{k_1}{k_2}$, तथा $E_{a,\\text{eff}} = \\frac{k_1 E_{a1} + k_2 E_{a2}}{k_1 + k_2}$।'
          ]
        },
        {
          heading: '4. आरहेनियस समीकरण, ताप का प्रभाव एवं उत्प्रेरक',
          points: [
            'आरहेनियस समीकरण: $k = A e^{-E_a/RT}$, जहाँ $A$ आवृत्ति गुणांक (इकाई $k$ जैसी) और $E_a$ सक्रियण ऊर्जा है। $T \\to \\infty$ या $E_a \\to 0$ पर $k \\to A$।',
            'रेखीय ग्राफ: $\\ln k$ बनाम $\\frac{1}{T}$ की ढाल $= -\\frac{E_a}{R}$ व अंतःखंड $= \\ln A$; $\\log_{10} k$ बनाम $\\frac{1}{T}$ की ढाल $= -\\frac{E_a}{2.303 R}$।',
            'ताप गुणांक $\\mu = \\frac{k_{T+10}}{k_T} \\approx 2\\text{ से }3$ (प्रत्येक $10^\\circ\\text{C}$ ताप वृद्धि पर वेग लगभग दोगुना-तिगुना हो जाता है!)।',
            'उत्प्रेरक कम सक्रियण ऊर्जा ($E_a$) वाला वैकल्पिक मार्ग देता है (अग्र व पश्च दोनों की $E_a$ समान मात्रा से घटाता है)। यह $\\Delta H = E_{a,f} - E_{a,b}$, $\\Delta G$ या $K_{\\text{eq}}$ को नहीं बदलता।'
          ]
        },
        {
          heading: '5. संघट्ट सिद्धांत (Collision Theory) एवं मैक्सवेल-बोल्ट्ज़मैन वितरण',
          points: [
            'संशोधित संघट्ट सिद्धांत: $\\text{Rate} = P Z_{AB} e^{-E_a/RT}$, जहाँ $Z_{AB}$ संघट्ट आवृत्ति और $P$ त्रिविम/प्रायिकता कारक (सही अभिविन्यास हेतु) है।',
            'प्रभावी टक्कर के लिए पर्याप्त ऊर्जा ($E \\ge$ देहली ऊर्जा) तथा उचित अभिविन्यास दोनों आवश्यक हैं।',
            'मैक्सवेल-बोल्ट्ज़मैन वक्र: ताप बढ़ाने पर शिखर दाईं ओर व नीचे खिसकता है और $E_a$ से अधिक ऊर्जा वाले अणुओं का अंश ($e^{-E_a/RT}$) बहुत बढ़ जाता है — यही वेग वृद्धि का मुख्य कारण है!'
          ]
        }
      ],
      formulas: [
        { name: 'वेग संबंध एवं k की इकाई', expr: '$r = -\\frac{1}{a}\\frac{d[A]}{dt} = +\\frac{1}{c}\\frac{d[C]}{dt}, \\quad \\text{Unit}(k) = (\\text{mol L}^{-1})^{1-n}\\text{ s}^{-1}$' },
        { name: 'शून्य कोटि बलगतिकी', expr: '$[A]_t = [A]_0 - kt, \\quad t_{1/2} = \\frac{[A]_0}{2k}, \\quad t_{100\\%} = \\frac{[A]_0}{k}$' },
        { name: 'प्रथम कोटि समाकलित नियम', expr: '$k = \\frac{2.303}{t}\\log\\frac{[A]_0}{[A]_t}, \\quad [A]_t = [A]_0 e^{-kt}$' },
        { name: 'प्रथम कोटि अर्ध-आयु व मानक समय', expr: '$t_{1/2} = \\frac{0.693}{k}, \\quad t_{75\\%} = 2t_{1/2}, \\quad t_{90\\%} = 3.32\\,t_{1/2}, \\quad t_{99.9\\%} \\approx 10\\,t_{1/2}$' },
        { name: 'सामान्य n-वीं कोटि अर्ध-आयु', expr: '$t_{1/2} \\propto [A]_0^{1-n} \\implies \\frac{(t_{1/2})_1}{(t_{1/2})_2} = \\left(\\frac{a_2}{a_1}\\right)^{n-1}$' },
        { name: 'गैसीय प्रथम कोटि (A -> B+C)', expr: '$k = \\frac{2.303}{t}\\log\\frac{P_i}{2P_i - P_t}$' },
        { name: 'आरहेनियस समीकरण (एक व दो ताप)', expr: '$k = A e^{-E_a/RT}, \\quad \\log\\frac{k_2}{k_1} = \\frac{E_a}{2.303 R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)$' },
        { name: 'अभिक्रिया एन्थैल्पी एवं Ea', expr: '$\\Delta H = E_{a,f} - E_{a,b} \\quad (\\text{ऊष्माक्षेपी: } E_{a,f} < E_{a,b})$' },
        { name: 'समांतर प्रथम कोटि अभिक्रियाएँ', expr: '$k_{\\text{eff}} = k_1 + k_2, \\quad \\frac{1}{t_{1/2,\\text{eff}}} = \\frac{1}{t_1} + \\frac{1}{t_2}, \\quad E_{a,\\text{eff}} = \\frac{k_1 E_{a1} + k_2 E_{a2}}{k_1 + k_2}$' },
        { name: 'संघट्ट सिद्धांत समीकरण', expr: '$k = P Z_{AB} e^{-E_a/RT}, \\quad E \\ge E_a\\text{ वाले अणुओं का अंश} = e^{-E_a/RT}$' }
      ],
      tricks: [
        'स्टार ट्रिक (प्रथम कोटि गोल्डन टेबल): $t_{75\\%} = 2t_{1/2}$, $t_{87.5\\%} = 3t_{1/2}$, $t_{90\\%} = 3.32\\,t_{1/2}$, $t_{99\\%} = 6.64\\,t_{1/2} = 2t_{90\\%}$, तथा $t_{99.9\\%} \\approx 10\\,t_{1/2}$ — इससे 50% सवाल 10 सेकंड में हल हो जाते हैं!',
        'स्टार ट्रिक (k की इकाई से तुरंत कोटि): $\\text{L}$ की घात देखें! $\\text{s}^{-1} \\to$ प्रथम; $\\text{mol L}^{-1}\\text{ s}^{-1} \\to$ शून्य; $\\text{L mol}^{-1}\\text{ s}^{-1} \\to$ द्वितीय। सूत्र: $\\text{कोटि} = (\\text{L की घात}) + 1$!',
        'स्टार ट्रिक (आरहेनियस ढाल जाल): ध्यान दें कि y-अक्ष $\\ln k$ है (ढाल $= -E_a/R$) या $\\log_{10} k$ है (ढाल $= -E_a/(2.303R)$) — $2.303$ भूलना JEE Main की नंबर-1 गलती है!',
        'स्टार ट्रिक (समान अनुपात क्षय): प्रथम कोटि में $100\\% \\to 50\\%$ का समय $80\\% \\to 40\\%$ या $20\\% \\to 10\\%$ के बराबर होता है (किसी भी निश्चित अनुपात $[A]_1/[A]_2$ का समय नियत रहता है!)।'
      ],
      pyqFocus: [
        'प्रथम कोटि पूर्णता अनुपात ($t_{99.9\\%}/t_{50\\%} = 10$, $t_{99\\%}/t_{90\\%} = 2$, $t_{75\\%}/t_{50\\%} = 2$) और गैसीय दाब ($P_i, P_t$) के न्यूमेरिकल।',
        'आरहेनियस $\\ln k$ बनाम $1/T$ की ढाल/अंतःखंड और उत्प्रेरक द्वारा $E_a$ में $\\Delta E_a$ कमी करने पर नया वेग स्थिरांक: $\\ln\\frac{k_{\\text{cat}}}{k_{\\text{uncat}}} = \\frac{\\Delta E_a}{RT}$।',
        'अर्ध-आयु आँकड़ों ($t_{1/2} \\propto a^{1-n}$) या प्रारंभिक-वेग तालिका से अभिक्रिया की कोटि $n$ ज्ञात करना।'
      ]
    }
  }
];
