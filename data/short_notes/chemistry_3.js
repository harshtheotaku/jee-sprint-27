// PW JEE Wallah Manzil 2027 One-Shot Style Short Notes — Organic Chemistry (7 Chapters)
// Bilingual: English (en) & Natural JEE Hindi (hi)

export const SHORT_NOTES_CHEM_3 = [
  // =========================================================================
  // 1. GOC, Electronic Effects & Isomerism
  // =========================================================================
  {
    chapterId: 'chem-goc',
    subject: 'chemistry',
    weight: 1,
    readTime: '8 min',
    teacherStyle: 'Manzil 2027 · Organic Chem (RA Sir / Rohit Agarwal style)',
    youtubeQuery: 'Manzil 2027 GOC Isomerism Organic Chemistry JEE Wallah',
    diagrams: [],
    en: {
      title: 'GOC, Electronic Effects & Isomerism',
      tagline: 'Master electronic effects, acidity-basicity orders, aromaticity & stereochemistry — the backbone of entire Organic Chemistry.',
      topics: [
        {
          heading: '1. Electronic Effects: Inductive ($I$), Mesomeric ($M$) & Hyperconjugation ($H$)',
          points: [
            'Inductive Effect ($I$): Permanent $\\sigma$-electron displacement; distance-dependent (negligible after 3 carbons). $+I$: $-\\text{O}^- > -\\text{COO}^- > 3^\\circ > 2^\\circ > 1^\\circ > -\\text{CH}_3 > -\\text{T} > -\\text{D} > -\\text{H}$. $-I$: $-\\text{NF}_3^+ > -\\text{NR}_3^+ > -\\text{SR}_2^+ > -\\text{NH}_3^+ > -\\text{NO}_2 > -\\text{SO}_3\\text{H} > -\\text{CN} > -\\text{CHO} > -\\text{COOH} > -\\text{F} > -\\text{Cl} > -\\text{Br} > -\\text{I} > -\\text{OR} > -\\text{OH}$.',
            'Mesomeric / Resonance Effect ($M/R$): Complete $\\pi$-electron or lone-pair delocalization in conjugated systems; distance-independent. $+M$: $-\\text{O}^- > -\\text{NH}_2 > -\\text{NHR} > -\\text{NR}_2 > -\\text{OH} > -\\text{OR} > -\\text{NHCOR} > -\\text{OCOR} > -\\text{Ph} > -\\text{X}$. $-M$: $-\\text{NO}_2 > -\\text{CN} > -\\text{SO}_3\\text{H} > -\\text{CHO} > -\\text{COR} > -\\text{COOR} > -\\text{COOH} > -\\text{CONH}_2$.',
            'Hyperconjugation ($H$ / No-Bond Resonance): Delocalization of $\\sigma_{\\text{C-H}}$ electrons with adjacent empty $p$-orbital (carbocation), half-filled $p$-orbital (radical), or $\\pi^*$ orbital (alkene). More $\\alpha$-H = higher stability (and lower heat of hydrogenation).',
            'Priority Order: Always check $M > H > I$. Classic Exception: Halogens ($-\\text{F}, -\\text{Cl}, -\\text{Br}, -\\text{I}$) on benzene have $-I > +M$ (overall ring-deactivating), yet $+M$ controls orientation ($o,p$-directing).',
            'SIR (Steric Inhibition of Resonance): Bulky ortho groups push a planar group ($-\\text{NO}_2, -\\text{COOH}, -\\text{NR}_2$) out of the benzene plane, cutting off resonance.'
          ]
        },
        {
          heading: '2. Aromaticity & Reactive Intermediates',
          points: [
            'Huckel Rule: Cyclic, planar, completely conjugated systems with $(4n+2)\\,\\pi e^-$ ($2, 6, 10, 14$) are Aromatic (extra stable). Cyclic, planar, conjugated with $4n\\,\\pi e^-$ ($4, 8, 12$) are Anti-aromatic (highly unstable, e.g. cyclobutadiene). Non-planar or broken conjugation = Non-aromatic (e.g. COT is tub-shaped).',
            'Quasi-aromatic ions: Cyclopropenyl cation ($2\\pi e^-$), cyclopentadienyl anion ($6\\pi e^-$), tropylium cation ($6\\pi e^-$) are aromatic; cyclopentadienyl cation ($4\\pi e^-$) is anti-aromatic.',
            'Carbocation ($6e^-$, $sp^2$, planar): Stabilized by $+M, +H, +I$. Stability: Tropylium / Cyclopropylmethyl (dancing resonance) $> \\text{Ph}_3\\text{C}^+ > \\text{Ph}_2\\text{CH}^+ > \\text{PhCH}_2^+ \\approx \\text{CH}_2=\\text{CH-CH}_2^+ \\approx 3^\\circ > 2^\\circ > 1^\\circ > \\text{CH}_3^+$. Undergoes 1,2-hydride/methyl/phenyl shift and ring expansion ($3\\to 4, 4\\to 5, 5\\to 6$) to form a more stable carbocation.',
            'Carbanion ($8e^-$, $sp^3$ or $sp^2$ if conjugated): Stabilized by $-M, -I$ and high $s$-character ($sp > sp^2 > sp^3$). Order: $\\text{CH}_3^- > 1^\\circ > 2^\\circ > 3^\\circ$. Free Radical ($7e^-$, $sp^2$): Stabilized by resonance and $+H$ ($3^\\circ > 2^\\circ > 1^\\circ > \\text{CH}_3^\\bullet$); never rearranges!',
            'Carbenes ($6e^-$, neutral divalent C): Singlet ($sp^2$, paired $e^-$, bent, stereospecific syn-addition) vs Triplet ($sp$, two unpaired $e^-$, diradical, more stable for $: \\text{CH}_2$, whereas $: \\text{CCl}_2$ is singlet due to lone-pair back-bonding).'
          ]
        },
        {
          heading: '3. Acidic & Basic Strength + Ortho Effect',
          points: [
            'Acidic Strength $\\propto K_a \\propto \\frac{1}{pK_a} \\propto$ Stability of Conjugate Base ($\\text{A}^-$). Electron-withdrawing groups ($-M, -I$) increase acidity; electron-donating groups ($+M, +I$) decrease it.',
            'Master $pK_a$ Ladder: Picric acid ($0.4$) $> \\text{RSO}_3\\text{H} > \\text{HCOOH} > \\text{PhCOOH} > \\text{CH}_3\\text{COOH} > \\text{H}_2\\text{CO}_3\\,(6.4) > \\text{PhOH}\\,(10) > \\text{H}_2\\text{O}\\,(15.7) > \\text{MeOH} > \\text{EtOH} > \\text{HC}\\equiv\\text{CH}\\,(25) > \\text{NH}_3\\,(38) > \\text{CH}_4\\,(50)$.',
            '$\\text{NaHCO}_3$ Effervescence Test: Only acids stronger than $\\text{H}_2\\text{CO}_3$ evolve $\\text{CO}_2$ gas — all carboxylic acids, sulfonic acids, picric acid, 2,4-dinitrophenol, and squaric acid pass; simple phenol FAILS!',
            'Ortho Effect in Benzoic Acids: ANY ortho substituent (whether $+M$ like $-\\text{CH}_3, -\\text{OCH}_3$ or $-M$ like $-\\text{NO}_2$) makes $o$-substituted benzoic acid STRONGER than benzoic acid due to SIR of $-\\text{COOH}$ (Exception: $o$-aminobenzoic acid is weaker!).',
            'Basic Strength $\\propto K_b \\propto$ lone-pair availability (less delocalized = more basic). Order: Amidines/Guanidine $>$ Aliphatic amines $>$ $\\text{NH}_3 >$ Aniline $>$ Pyridine $>$ Pyrrole (lone pair is part of aromatic sextet!). Ortho-substituted anilines are weaker bases due to SIP (Steric Inhibition of Protonation).'
          ]
        },
        {
          heading: '4. Structural Isomerism & Keto-Enol Tautomerism',
          points: [
            'Types of Structural Isomers: Chain (different carbon skeleton), Position (same functional group, different position), Functional (alcohol/ether, aldehyde/ketone, acid/ester, cyanide/isocyanide), Metamerism (different alkyl chains across polyvalent atom like $-\\text{O}-, -\\text{S}-, -\\text{NH}-, -\\text{CO}-$), Ring-Chain.',
            'Degree of Unsaturation ($\\text{DBE}$ / $\\text{DU}$): Each $\\pi$-bond or ring contributes $1$ to $\\text{DU}$. Useful to quickly enumerate isomers from molecular formula.',
            'Tautomerism: Dynamic equilibrium between functional isomers via $1,3$-proton shift (requires at least one acidic $\\alpha$-H at an $sp^3$ carbon adjacent to $\\text{C}=\\text{O}$).',
            'Enol Content Order: Phenols ($\\approx 100\\%$, aromaticity) $> \\beta$-diketones like acetylacetone ($\\approx 76\\%$ in non-polar solvent, intramolecular H-bonding + conjugation) $> \\beta$-ketoesters ($\\approx 8\\%$) $>$ simple aldehydes/ketones ($<1\\%$).',
            'Bridgehead $\\alpha$-H does NOT undergo tautomerism (Bredt\'s Rule: bridgehead double bond in small bicyclic rings is too strained).'
          ]
        },
        {
          heading: '5. Stereoisomerism: Geometrical, Optical & Conformational',
          points: [
            'Geometrical Isomerism (GI): Restricted rotation ($\\text{C}=\\text{C}$, $\\text{C}=\\text{N}$, $\\text{N}=\\text{N}$, cycloalkanes) with two DIFFERENT groups on each terminal atom. Assign $E/Z$ using CIP priority (higher atomic number = higher priority; $Z$ = same side, $E$ = opposite).',
            'Optical Activity: Molecule must be chiral (non-superimposable mirror image, NO Plane of Symmetry POS, NO Centre of Symmetry COS, NO Alternating Axis $S_n$). Assign $R/S$ by CIP rules (lowest priority #4 on dash: clockwise = $R$, anticlockwise = $S$; if #4 on wedge, reverse the answer!).',
            'Enantiomers (non-superimposable mirror images, identical physical properties except sign of rotation), Diastereomers (non-mirror stereoisomers, different b.p./m.p./solubility), Meso compounds (chiral centres + POS/COS, optically inactive by internal compensation), Racemic mixture ($50:50\\, d+l$, inactive by external compensation).',
            'Chiral without Chiral Centre: Substituted allenes ($ab\\text{C}=\\text{C}=\\text{C}ab$, even double bonds), spiro compounds, and ortho-tetrasubstituted biphenyls (atropisomerism).',
            'Conformations: $n$-Butane stability: Anti $>$ Gauche $>$ Partially eclipsed $>$ Fully eclipsed. Exception: $\\text{HOCH}_2\\text{CH}_2\\text{OH}$ and $\\text{FCH}_2\\text{CH}_2\\text{OH}$ have Gauche $>$ Anti (intramolecular H-bond / gauche effect). Cyclohexane: Chair $>$ Twist-boat $>$ Boat $>$ Half-chair; bulky groups strongly prefer Equatorial positions.'
          ]
        }
      ],
      formulas: [
        { name: 'Huckel Aromaticity Rule', expr: '$\\text{Aromatic} = (4n+2)\\,\\pi e^- \\quad | \\quad \\text{Anti-aromatic} = 4n\\,\\pi e^-$' },
        { name: 'Degree of Unsaturation (DBE)', expr: '$\\text{DU} = C + 1 - \\frac{H + X - N}{2}$' },
        { name: 'Electronic Effect Priority', expr: '$\\text{Aromaticity} > M\\text{ (Resonance)} > H\\text{ (Hyperconjugation)} > I\\text{ (Inductive)}$' },
        { name: 'Acidity & $pK_a$ Relation', expr: '$K_a = 10^{-pK_a}, \\quad \\text{Acidic Strength} \\propto \\text{Stability of } \\text{A}^-$' },
        { name: '$\\text{NaHCO}_3$ Test Threshold', expr: '$\\text{Effervescence of } \\text{CO}_2 \\iff pK_a(\\text{Acid}) < pK_a(\\text{H}_2\\text{CO}_3 \\approx 6.4)$' },
        { name: 'Aqueous Amine Basicity', expr: '$\\text{Me: } 2^\\circ > 1^\\circ > 3^\\circ > \\text{NH}_3 \\text{ (213)} \\quad | \\quad \\text{Et: } 2^\\circ > 3^\\circ > 1^\\circ > \\text{NH}_3 \\text{ (231)}$' },
        { name: 'Stereoisomers (Unsymmetrical, $n$ centres)', expr: '$\\text{Total} = 2^n, \\quad \\text{Optically active} = 2^n, \\quad \\text{Meso} = 0$' },
        { name: 'Stereoisomers (Symmetrical, even $n$)', expr: '$\\text{Active } (a) = 2^{n-1}, \\quad \\text{Meso } (m) = 2^{\\frac{n}{2}-1}, \\quad \\text{Total} = a + m$' },
        { name: 'Enantiomeric Excess / Optical Purity', expr: '$\\text{ee}(\\%) = \\frac{|d - l|}{d + l} \\times 100 = \\frac{\\theta_{\\text{obs}}}{\\theta_{\\text{pure}}} \\times 100$' }
      ],
      tricks: [
        'Star Trick: Dancing Resonance King — Cyclopropylmethyl carbocation ($\\text{c-Pr}_3\\text{C}^+$) is MORE stable than even triphenylmethyl carbocation ($\\text{Ph}_3\\text{C}^+$) because bent $\\sigma$-bonds overlap directly with the empty $p$-orbital!',
        'Star Trick: Ortho Effect One-Liner — In benzoic acids, ortho ALWAYS wins (stronger acid than $m, p$, and benzoic acid); in anilines, ortho ALWAYS loses (weakest base due to SIP)!',
        'Star Trick: $R/S$ in Fischer Projection — Remember "HV Flip": if priority #4 is on Vertical line, read $1\\to 2\\to 3$ directly (CW = $R$, CCW = $S$); if #4 is on Horizontal line, FLIP the result!',
        'Star Trick: Enol % Check — Look for active methylene ($-\\text{CO-CH}_2\\text{-CO}-$) or aromatic gain; if a carbonyl sits next to a bridgehead carbon, Bredt\'s rule kills tautomerism.'
      ],
      pyqFocus: [
        'NTA loves $\\text{NaHCO}_3$ effervescence traps: picric acid and 2,4-dinitrophenol evolve $\\text{CO}_2$, while phenol and $p$-nitrophenol do NOT.',
        'Conformational trap: Gauche form is more stable than Anti in ethylene glycol ($\\text{HOCH}_2\\text{CH}_2\\text{OH}$) and 2-fluoroethanol, not in $n$-butane.',
        'Stereoisomer counting & optical activity of allenes ($\\text{CH}_3\\text{CH}=\\text{C}=\\text{CHCH}_3$ is optically active despite having zero chiral carbons!).'
      ]
    },
    hi: {
      title: 'GOC, इलेक्ट्रॉनिक प्रभाव और समावयवता (Isomerism)',
      tagline: 'इलेक्ट्रॉनिक प्रभाव, अम्लता-क्षारकता क्रम, ऐरोमैटिकता और त्रिविम समावयवता — पूरी ऑर्गेनिक केमिस्ट्री की नींव।',
      topics: [
        {
          heading: '1. इलेक्ट्रॉनिक प्रभाव: प्रेरणिक ($I$), अनुनाद ($M/R$) और अतिसंयुग्मन ($H$)',
          points: [
            'प्रेरणिक प्रभाव ($I$): $\\sigma$-इलेक्ट्रॉनों का स्थायी विस्थापन; दूरी पर निर्भर (3 कार्बन के बाद नगण्य)। $+I$: $-\\text{O}^- > -\\text{COO}^- > 3^\\circ > 2^\\circ > 1^\\circ > -\\text{CH}_3 > -\\text{T} > -\\text{D} > -\\text{H}$। $-I$: $-\\text{NF}_3^+ > -\\text{NR}_3^+ > -\\text{NH}_3^+ > -\\text{NO}_2 > -\\text{SO}_3\\text{H} > -\\text{CN} > -\\text{CHO} > -\\text{COOH} > -\\text{F} > -\\text{Cl} > -\\text{Br} > -\\text{I} > -\\text{OR} > -\\text{OH}$।',
            'मेसोमेरिक / अनुनाद प्रभाव ($M/R$): संयुग्मित तंत्र में $\\pi$-इलेक्ट्रॉन या एकाकी युग्म का पूर्ण विस्थानीकरण; दूरी से स्वतंत्र। $+M$: $-\\text{O}^- > -\\text{NH}_2 > -\\text{NHR} > -\\text{NR}_2 > -\\text{OH} > -\\text{OR} > -\\text{NHCOR} > -\\text{Ph} > -\\text{X}$। $-M$: $-\\text{NO}_2 > -\\text{CN} > -\\text{SO}_3\\text{H} > -\\text{CHO} > -\\text{COR} > -\\text{COOR} > -\\text{COOH}$।',
            'अतिसंयुग्मन ($H$ / No-Bond Resonance): $\\sigma_{\\text{C-H}}$ इलेक्ट्रॉनों का समीपवर्ती रिक्त $p$-कक्षक (कार्बधनायन), अर्ध-पूर्ण $p$-कक्षक (मुक्त मूलक) या $\\pi^*$ कक्षक (एल्कीन) के साथ विस्थानीकरण। अधिक $\\alpha$-H = अधिक स्थायित्व (और कम हाइड्रोजनीकरण ऊष्मा)।',
            'वरीयता क्रम: हमेशा $M > H > I$ देखें। मुख्य अपवाद: बेंजीन पर हैलोजन ($-\\text{F}, -\\text{Cl}, -\\text{Br}, -\\text{I}$) में $-I > +M$ (वलय निष्क्रियक), पर दिशा निर्धारण $+M$ करता है ($o,p$-निर्देशक)।',
            'SIR (अनुनाद का त्रिविम अवरोध): भारी ऑर्थो समूह समतलीय समूह ($-\\text{NO}_2, -\\text{COOH}, -\\text{NR}_2$) को बेंजीन तल से बाहर घुमा देते हैं, जिससे अनुनाद रुक जाता है।'
          ]
        },
        {
          heading: '2. ऐरोमैटिकता (Aromaticity) और अभिक्रिया मध्यवर्ती',
          points: [
            'हकल नियम (Huckel Rule): चक्रीय, समतलीय, पूर्णतः संयुग्मित तंत्र जिसमें $(4n+2)\\,\\pi e^-$ ($2, 6, 10, 14$) हों → ऐरोमैटिक (अत्यधिक स्थायी)। $4n\\,\\pi e^-$ ($4, 8, 12$) हों → एंटी-ऐरोमैटिक (अत्यधिक अस्थायी)। असमतलीय या टूटा संयुग्मन → नॉन-ऐरोमैटिक (जैसे COT टब आकार)।',
            'क्वासी-ऐरोमैटिक आयन: साइक्लोप्रोपेनिल धनायन ($2\\pi e^-$), साइक्लोपेंटाडाइनिल ऋणायन ($6\\pi e^-$), ट्रोपिलियम धनायन ($6\\pi e^-$) ऐरोमैटिक हैं; साइक्लोपेंटाडाइनिल धनायन ($4\\pi e^-$) एंटी-ऐरोमैटिक है।',
            'कार्बधनायन ($6e^-$, $sp^2$, समतलीय): $+M, +H, +I$ द्वारा स्थायी। क्रम: ट्रोपिलियम / साइक्लोप्रोपिलमेथिल (डांसिंग रेजोनेंस) $> \\text{Ph}_3\\text{C}^+ > \\text{Ph}_2\\text{CH}^+ > \\text{PhCH}_2^+ \\approx \\text{Allyl}^+ \\approx 3^\\circ > 2^\\circ > 1^\\circ > \\text{CH}_3^+$। अधिक स्थायित्व के लिए 1,2-हाइड्राइड/मेथिल/फेनिल शिफ्ट तथा वलय विस्तार ($3\\to 4, 4\\to 5, 5\\to 6$) करता है।',
            'कार्बऋणायन ($8e^-$): $-M, -I$ और उच्च $s$-लक्षण ($sp > sp^2 > sp^3$) से स्थायी; क्रम $\\text{CH}_3^- > 1^\\circ > 2^\\circ > 3^\\circ$। मुक्त मूलक ($7e^-$, $sp^2$): अनुनाद व $+H$ से स्थायी ($3^\\circ > 2^\\circ > 1^\\circ$); कभी पुनर्विन्यास (rearrangement) नहीं करता!',
            'कार्बीन ($6e^-$): सिंगलेट ($sp^2$, युग्मित $e^-$, त्रिविमविशिष्ट syn-योग) बनाम ट्रिपलेट ($sp$, दो अयुग्मित $e^-$; $: \\text{CH}_2$ में ट्रिपलेट अधिक स्थायी, पर $: \\text{CCl}_2$ बैक-बॉन्डिंग से सिंगलेट)।'
          ]
        },
        {
          heading: '3. अम्लीय व क्षारीय प्रबलता तथा ऑर्थो प्रभाव',
          points: [
            'अम्लीय प्रबलता $\\propto K_a \\propto \\frac{1}{pK_a} \\propto$ संयुग्मी क्षार ($\\text{A}^-$) का स्थायित्व। इलेक्ट्रॉन-आकर्षी समूह ($-M, -I$) अम्लता बढ़ाते हैं; इलेक्ट्रॉन-दाता समूह ($+M, +I$) घटाते हैं।',
            'मुख्य $pK_a$ क्रम: पिक्रिक अम्ल ($0.4$) $> \\text{RSO}_3\\text{H} > \\text{HCOOH} > \\text{PhCOOH} > \\text{CH}_3\\text{COOH} > \\text{H}_2\\text{CO}_3\\,(6.4) > \\text{PhOH}\\,(10) > \\text{H}_2\\text{O} > \\text{MeOH} > \\text{EtOH} > \\text{HC}\\equiv\\text{CH} > \\text{NH}_3 > \\text{CH}_4$।',
            '$\\text{NaHCO}_3$ परीक्षण: केवल $\\text{H}_2\\text{CO}_3$ से प्रबल अम्ल ही $\\text{CO}_2$ गैस देते हैं — कार्बोक्सिलिक अम्ल, सल्फोनिक अम्ल, पिक्रिक अम्ल, 2,4-डाइनाइट्रोफीनॉल पास होते हैं; साधारण फीनॉल फेल!',
            'बेंजोइक अम्लों में ऑर्थो प्रभाव: कोई भी ऑर्थो समूह ($+M$ या $-M$) SIR के कारण $o$-प्रतिस्थापित बेंजोइक अम्ल को बेंजोइक अम्ल से प्रबल बनाता है (अपवाद: $o$-ऐमीनोबेंजोइक अम्ल दुर्बल है)।',
            'क्षारीय प्रबलता $\\propto$ एकाकी युग्म की उपलब्धता। क्रम: ऐमिडीन/ग्वानिडीन $>$ ऐलिफैटिक ऐमीन $> \\text{NH}_3 >$ ऐनिलीन $>$ पिरिडीन $>$ पिरोल (एकाकी युग्म ऐरोमैटिक षट्क में व्यस्त)। ऑर्थो ऐनिलीन SIP के कारण दुर्बल क्षार होते हैं।'
          ]
        },
        {
          heading: '4. संरचनात्मक समावयवता और चलावयवता (Tautomerism)',
          points: [
            'संरचनात्मक समावयवता के प्रकार: श्रृंखला (Chain), स्थिति (Position), क्रियात्मक (Functional), मध्यावयवता (Metamerism — $-\\text{O}-, -\\text{S}-, -\\text{NH}-, -\\text{CO}-$ के दोनों ओर भिन्न एल्किल), वलय-श्रृंखला (Ring-Chain)।',
            'असंतृप्ति की कोटि ($\\text{DBE/DU}$): प्रत्येक $\\pi$-बंध या वलय $1$ $\\text{DU}$ देता है। अणुसूत्र से समावयवी गिनने में अत्यंत उपयोगी।',
            'चलावयवता (कीटो-इनॉल): $1,3$-प्रोटॉन शिफ्ट द्वारा गतिशील साम्य; $\\text{C}=\\text{O}$ के पास कम से कम एक अम्लीय $sp^3$ $\\alpha$-H आवश्यक है।',
            'इनॉल प्रतिशत क्रम: फीनॉल ($\\approx 100\\%$, ऐरोमैटिकता) $> \\beta$-डाइकीटोन जैसे एसिटिलएसिटोन ($\\approx 76\\%$, अंतरा-अणुक H-बंध + संयुग्मन) $> \\beta$-कीटोएस्टर ($\\approx 8\\%$) $>$ सरल ऐल्डिहाइड/कीटोन ($<1\\%$)।',
            'ब्रिजहेड $\\alpha$-H चलावयवता नहीं दिखाता (ब्रेड्ट नियम / Bredt\'s Rule: छोटे द्विचक्रीय वलय में ब्रिजहेड द्विबंध अत्यधिक तनावग्रस्त होता है)।'
          ]
        },
        {
          heading: '5. त्रिविम समावयवता: ज्यामितीय, प्रकाशिक और संरूपण',
          points: [
            'ज्यामितीय समावयवता (GI): प्रतिबंधित घूर्णन ($\\text{C}=\\text{C}, \\text{C}=\\text{N}$, साइक्लोएल्केन) और दोनों सिरों पर भिन्न समूह। CIP नियम (उच्च परमाणु क्रमांक = उच्च वरीयता) से $E$ (विपरीत) / $Z$ (एक ही ओर) तय करें।',
            'प्रकाशिक सक्रियता: अणु कायरल होना चाहिए (अध्यारोपित न होने वाला दर्पण प्रतिबिंब; POS, COS और $S_n$ अनुपस्थित)। $R/S$ विन्यास में #4 डैश पर हो तो दक्षिणावर्त = $R$, वामावर्त = $S$; #4 वेज पर हो तो उत्तर उलट दें।',
            'प्रतिबिंबरूपी (Enantiomers — दर्पण प्रतिबिंब), विवरिम समावयवी (Diastereomers — गैर-दर्पण), मीसो यौगिक (कायरल केंद्र + POS/COS, आंतरिक प्रतिकरण से निष्क्रिय), रेसिमिक मिश्रण ($50:50\\, d+l$, बाह्य प्रतिकरण से निष्क्रिय)।',
            'बिना कायरल केंद्र के कायरलता: प्रतिस्थापित ऐलीन ($ab\\text{C}=\\text{C}=\\text{C}ab$, सम द्विबंध), स्पाइरो यौगिक और ऑर्थो-प्रतिस्थापित बाइफेनिल।',
            'संरूपण: $n$-ब्यूटेन स्थायित्व: Anti $>$ Gauche $>$ आंशिक ग्रसित $>$ पूर्ण ग्रसित। अपवाद: $\\text{HOCH}_2\\text{CH}_2\\text{OH}$ व $\\text{FCH}_2\\text{CH}_2\\text{OH}$ में H-बंध से Gauche $>$ Anti। साइक्लोहेक्सेन: Chair $>$ Twist-boat $>$ Boat $>$ Half-chair; भारी समूह Equatorial स्थिति पसंद करते हैं।'
          ]
        }
      ],
      formulas: [
        { name: 'हकल ऐरोमैटिकता नियम', expr: '$\\text{ऐरोमैटिक} = (4n+2)\\,\\pi e^- \\quad | \\quad \\text{एंटी-ऐरोमैटिक} = 4n\\,\\pi e^-$' },
        { name: 'असंतृप्ति की कोटि (DBE/DU)', expr: '$\\text{DU} = C + 1 - \\frac{H + X - N}{2}$' },
        { name: 'इलेक्ट्रॉनिक प्रभाव वरीयता', expr: '$\\text{ऐरोमैटिकता} > M\\text{ (अनुनाद)} > H\\text{ (अतिसंयुग्मन)} > I\\text{ (प्रेरणिक)}$' },
        { name: 'अम्लता व $pK_a$ संबंध', expr: '$K_a = 10^{-pK_a}, \\quad \\text{अम्लीय प्रबलता} \\propto \\text{A}^- \\text{ का स्थायित्व}$' },
        { name: '$\\text{NaHCO}_3$ परीक्षण सीमा', expr: '$\\text{CO}_2 \\text{ गैस} \\iff pK_a(\\text{अम्ल}) < pK_a(\\text{H}_2\\text{CO}_3 \\approx 6.4)$' },
        { name: 'जलीय ऐमीन क्षारकता', expr: '$\\text{Me: } 2^\\circ > 1^\\circ > 3^\\circ > \\text{NH}_3 \\text{ (213)} \\quad | \\quad \\text{Et: } 2^\\circ > 3^\\circ > 1^\\circ > \\text{NH}_3 \\text{ (231)}$' },
        { name: 'त्रिविम समावयवी (असममित, $n$ केंद्र)', expr: '$\\text{कुल} = 2^n, \\quad \\text{प्रकाशिक सक्रिय} = 2^n, \\quad \\text{मीसो} = 0$' },
        { name: 'त्रिविम समावयवी (सममित, सम $n$)', expr: '$\\text{सक्रिय } (a) = 2^{n-1}, \\quad \\text{मीसो } (m) = 2^{\\frac{n}{2}-1}, \\quad \\text{कुल} = a + m$' },
        { name: 'प्रतिबिंबरूपी आधिक्य (Optical Purity)', expr: '$\\text{ee}(\\%) = \\frac{|d - l|}{d + l} \\times 100 = \\frac{\\theta_{\\text{obs}}}{\\theta_{\\text{pure}}} \\times 100$' }
      ],
      tricks: [
        'स्टार ट्रिक: डांसिंग रेजोनेंस का बादशाह — साइक्लोप्रोपिलमेथिल कार्बधनायन ($\\text{c-Pr}_3\\text{C}^+$) ट्राइफेनिलमेथिल ($\\text{Ph}_3\\text{C}^+$) से भी अधिक स्थायी होता है क्योंकि मुड़े हुए $\\sigma$-बंध सीधे रिक्त $p$-कक्षक से अतिव्यापन करते हैं!',
        'स्टार ट्रिक: ऑर्थो प्रभाव वन-लाइनर — बेंजोइक अम्ल में ऑर्थो हमेशा जीतता है (सबसे प्रबल अम्ल); ऐनिलीन में ऑर्थो हमेशा हारता है (SIP के कारण सबसे दुर्बल क्षार)!',
        'स्टार ट्रिक: फिशर प्रक्षेपण में $R/S$ — "HV Flip" याद रखें: यदि वरीयता #4 ऊर्ध्वाधर (Vertical) रेखा पर है तो सीधा पढ़ें (CW = $R$, CCW = $S$); क्षैतिज (Horizontal) पर हो तो उत्तर उलट दें!',
        'स्टार ट्रिक: इनॉल % चेक — सक्रिय मेथिलीन ($-\\text{CO-CH}_2\\text{-CO}-$) या ऐरोमैटिक लाभ ढूँढें; ब्रिजहेड कार्बन पर ब्रेड्ट नियम चलावयवता रोक देता है।'
      ],
      pyqFocus: [
        'NTA का फेवरेट $\\text{NaHCO}_3$ ट्रैप: पिक्रिक अम्ल और 2,4-डाइनाइट्रोफीनॉल $\\text{CO}_2$ देते हैं, जबकि फीनॉल और $p$-नाइट्रोफीनॉल नहीं देते।',
        'संरूपण ट्रैप: एथिलीन ग्लाइकॉल ($\\text{HOCH}_2\\text{CH}_2\\text{OH}$) और 2-फ्लुओरोएथेनॉल में Gauche रूप Anti से अधिक स्थायी होता है।',
        'बिना कायरल कार्बन वाले ऐलीन ($\\text{CH}_3\\text{CH}=\\text{C}=\\text{CHCH}_3$) की प्रकाशिक सक्रियता और सममित अणुओं में मीसो गिनती।'
      ]
    }
  },

  // =========================================================================
  // 2. Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)
  // =========================================================================
  {
    chapterId: 'chem-hydrocarbons',
    subject: 'chemistry',
    weight: 1,
    readTime: '8 min',
    teacherStyle: 'Manzil 2027 · Organic Chem (RA Sir / Rohit Agarwal style)',
    youtubeQuery: 'Manzil 2027 Hydrocarbons Organic Chemistry JEE Wallah',
    diagrams: [],
    en: {
      title: 'Hydrocarbons (Alkanes, Alkenes, Alkynes & Benzene)',
      tagline: 'Every named preparation, hydration matrix, ozonolysis shortcut, stereochemistry rule & EAS mechanism in one glance.',
      topics: [
        {
          heading: '1. Alkanes: Preparations & Free Radical Halogenation',
          points: [
            'Wurtz Reaction: $2\\text{R-X} + 2\\text{Na} \\xrightarrow{\\text{dry ether}} \\text{R-R} + 2\\text{NaX}$. Best for symmetrical even-C alkanes; FAILS for $3^\\circ$ alkyl halides (gives elimination alkene instead) and cannot make $\\text{CH}_4$.',
            'Corey-House Synthesis: $\\text{R}_2\\text{CuLi} + \\text{R\'X} \\to \\text{R-R\'} + \\text{RCu} + \\text{LiX}$. Superior method — prepares unsymmetrical alkanes ($\\text{R\'X}$ should be $1^\\circ$ or $\\text{Me}$).',
            'Kolbe\'s Electrolysis: $2\\text{RCOONa} + 2\\text{H}_2\\text{O} \\xrightarrow{\\text{elec.}} \\text{R-R} + 2\\text{CO}_2\\text{ (Anode)} + \\text{H}_2 + 2\\text{NaOH}\\text{ (Cathode)}$; pH of solution rises with time. Soda-lime Decarboxylation: $\\text{RCOONa} + \\text{NaOH}/\\text{CaO},\\,\\Delta \\to \\text{R-H} + \\text{Na}_2\\text{CO}_3$ (1 carbon less; rate $\\propto$ carbanion stability).',
            'Free Radical Halogenation: Reactivity $\\text{F}_2 > \\text{Cl}_2 > \\text{Br}_2 > \\text{I}_2$; Selectivity is opposite! Relative $1^\\circ : 2^\\circ : 3^\\circ$ abstraction rate for $\\text{Cl}_2$ is $1 : 3.8 : 5$, whereas for $\\text{Br}_2$ it is $1 : 82 : 1600$ (bromination selectively targets $3^\\circ$/benzylic/allylic H!). Iodination is reversible (requires $\\text{HIO}_3$ or $\\text{HNO}_3$ to destroy $\\text{HI}$).',
            'Aromatization: $n$-Hexane $\\xrightarrow{\\text{Cr}_2\\text{O}_3/\\text{Al}_2\\text{O}_3,\\,773\\text{ K},\\,10\\text{-}20\\text{ atm}}$ Benzene; $n$-Heptane gives Toluene.'
          ]
        },
        {
          heading: '2. Alkenes: Preparation & Electrophilic Addition (EAR)',
          points: [
            'Elimination Routes: Dehydration of alcohols (conc. $\\text{H}_2\\text{SO}_4, \\Delta$, E1 via carbocation → rearrangement + Saytzeff major alkene); Dehydrohalogenation (alc. $\\text{KOH}$, E2 anti-periplanar → Saytzeff; bulky $t\\text{-BuOK}$ → Hofmann less-substituted alkene); Vicinal dihalide $+ \\text{Zn dust}/\\Delta \\to$ alkene.',
            'Markovnikov Addition ($\\text{HX}$): Electrophile $\\text{H}^+$ adds to form the more stable carbocation → rearrangements (1,2-H/Me shift) occur before $\\text{X}^-$ attacks.',
            'Kharasch Peroxide Effect ($\\text{HBr} + \\text{ROOR}$): Free-radical chain mechanism → Anti-Markovnikov addition (no rearrangement!). Works ONLY with $\\text{HBr}$ (both propagation steps are exothermic ONLY for $\\text{HBr}$, NOT for $\\text{HCl}$ or $\\text{HI}$!).',
            'Halogen Addition ($\\text{X}_2/\\text{CCl}_4$): Forms cyclic halonium ion intermediate → strict ANTI-addition, NO carbocation rearrangement! With $\\text{X}_2/\\text{H}_2\\text{O}$ gives halohydrin ($\\text{OH}$ on more substituted carbon).'
          ]
        },
        {
          heading: '3. Three Hydrations & Oxidations of Alkenes',
          points: [
            'Acid-Catalyzed Hydration ($\\text{H}_2\\text{O}/\\text{H}^+$): Markovnikov addition via carbocation → REARRANGEMENT occurs.',
            'Oxymercuration-Demercuration (OMDM: $1.\\,\\text{Hg(OAc)}_2/\\text{H}_2\\text{O},\\, 2.\\,\\text{NaBH}_4/\\text{OH}^-$): Cyclic mercurinium ion → Markovnikov alcohol with NO rearrangement.',
            'Hydroboration-Oxidation (HBO: $1.\\,\\text{BH}_3/\\text{THF},\\, 2.\\,\\text{H}_2\\text{O}_2/\\text{OH}^-$): Concerted 4-membered TS → Anti-Markovnikov, SYN-addition, NO rearrangement!',
            'Syn-Dihydroxylation: Cold dil. alkaline $\\text{KMnO}_4$ (Baeyer\'s reagent, decolourizes pink to brown $\\text{MnO}_2$) or $\\text{OsO}_4/\\text{NaHSO}_3$ gives vicinal cis-diol (SYN-addition).',
            'Oxidative Cleavage: Hot acidic $\\text{KMnO}_4/\\text{H}^+$ cleaves $=\\text{CH}_2 \\to \\text{CO}_2$, $=\\text{CHR} \\to \\text{RCOOH}$, $=\\text{CR}_2 \\to \\text{R}_2\\text{C}=\\text{O}$. Ozonolysis: Reductive ($\\text{O}_3$, then $\\text{Zn}/\\text{H}_2\\text{O}$ or $\\text{Me}_2\\text{S}$) gives aldehydes/ketones; Oxidative ($\\text{O}_3/\\text{H}_2\\text{O}_2$) oxidizes aldehydes further to carboxylic acids.'
          ]
        },
        {
          heading: '4. Alkynes: Terminal Acidity, Partial Reduction & Hydration',
          points: [
            'Acidic Terminal H: $sp$-hybridized C ($50\\%\\, s$-character) makes terminal alkynes ($\\text{RC}\\equiv\\text{CH}$) acidic ($pK_a \\approx 25$). Reacts with $\\text{Na}$, $\\text{NaNH}_2$, $\\text{RMgX}$; gives WHITE ppt with Tollens\' reagent ($[\\text{Ag(NH}_3)_2]^+$) and RED ppt with ammoniacal $\\text{Cu}_2\\text{Cl}_2$ — key test to distinguish terminal vs internal alkynes!',
            'Controlled Reduction to Alkenes: Lindlar\'s Catalyst ($\\text{H}_2/\\text{Pd-CaCO}_3$ or $\\text{Pd-BaSO}_4$ poisoned with S/quinoline) or P-2 catalyst ($\\text{Ni}_2\\text{B}$) gives CIS-alkene (syn-addition). Birch Reduction ($\\text{Na/liq. NH}_3$) gives TRANS-alkene (anti-addition; fails on terminal alkynes without excess Na because of salt formation).',
            'Kucherov Hydration ($\\text{HgSO}_4/\\text{dil. H}_2\\text{SO}_4$): Markovnikov addition of $\\text{H}_2\\text{O}$ via enol tautomerism. ONLY ethyne ($\\text{HC}\\equiv\\text{CH}$) gives an aldehyde ($\\text{CH}_3\\text{CHO}$); all higher alkynes give ketones!',
            'Cyclic Polymerization: $3\\,\\text{HC}\\equiv\\text{CH} \\xrightarrow{\\text{red hot Fe tube, } 873\\text{ K}}$ Benzene; propyne gives $1,3,5$-trimethylbenzene (Mesitylene).'
          ]
        },
        {
          heading: '5. Benzene & Electrophilic Aromatic Substitution (EAS)',
          points: [
            'Mechanism: Step 1 (RDS) — electrophile $E^+$ attacks $\\pi$-cloud forming resonance-stabilized Wheland $\\sigma$-complex (arenium ion, loses aromaticity). Step 2 (fast) — loss of $\\text{H}^+$ restores aromaticity. Generally NO primary kinetic isotope effect ($k_H/k_D \\approx 1$), EXCEPT Sulfonation ($k_H/k_D > 1$, reversible!).',
            'Key EAS Reactions & Electrophiles: Nitration (conc. $\\text{HNO}_3 + \\text{H}_2\\text{SO}_4$, $E^+ = \\text{NO}_2^+$); Halogenation ($\\text{X}_2/\\text{FeX}_3$, $E^+ = \\text{X}^+$); Sulfonation (fuming $\\text{H}_2\\text{SO}_4$, $E^+ = \\text{SO}_3$ neutral electrophile!).',
            'Friedel-Crafts Alkylation ($\\text{RX}/\\text{AlCl}_3$): Carbocation intermediate → REARRANGEMENT occurs! E.g. $\\text{C}_6\\text{H}_6 + \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Cl}/\\text{AlCl}_3$ gives Isopropylbenzene (Cumene) as major product; also prone to polyalkylation.',
            'Friedel-Crafts Acylation ($\\text{RCOCl}/\\text{AlCl}_3$): Resonance-stabilized acylium ion ($\\text{R-C}\\equiv\\text{O}^+$) → NO rearrangement, NO polyacylation! Best route to $n$-alkylbenzene: FC Acylation followed by Clemmensen/Wolff-Kishner reduction.',
            'Directing & Reactivity Effects: Activating ($o,p$-directing): $-\\text{O}^- > -\\text{NH}_2 > -\\text{OH} > -\\text{OR} > -\\text{NHCOR} > -\\text{R}$. Deactivating ($o,p$-directing): $-\\text{F}, -\\text{Cl}, -\\text{Br}, -\\text{I}$. Deactivating ($m$-directing): $-\\text{NR}_3^+ > -\\text{NO}_2 > -\\text{CN} > -\\text{SO}_3\\text{H} > -\\text{CHO} > -\\text{COR} > -\\text{COOH}$.'
          ]
        }
      ],
      formulas: [
        { name: 'Wurtz & Corey-House', expr: '$2\\text{RX} + 2\\text{Na} \\to \\text{R-R} \\quad | \\quad \\text{R}_2\\text{CuLi} + \\text{R\'X} \\to \\text{R-R\'}$' },
        { name: 'Alkene Hydration Triad', expr: '$\\text{H}_3\\text{O}^+\\text{ (M + Rearr.)} \\; | \\; \\text{OMDM (M, No Rearr.)} \\; | \\; \\text{HBO (Anti-M, Syn)}$' },
        { name: 'Kharasch Peroxide Rule', expr: '$\\text{RCH}=\\text{CH}_2 + \\text{HBr} \\xrightarrow{\\text{ROOR}} \\text{RCH}_2\\text{CH}_2\\text{Br}\\text{ (ONLY HBr!)}$' },
        { name: 'Reductive Ozonolysis Shortcut', expr: '$\\text{R}_2\\text{C}=\\text{CR\'}_2 \\xrightarrow{\\text{1. O}_3,\\;\\text{2. Zn/H}_2\\text{O}} \\text{R}_2\\text{C}=\\text{O} + \\text{O}=\\text{CR\'}_2$' },
        { name: 'Alkyne Stereo-Reduction', expr: '$\\text{RC}\\equiv\\text{CR} \\xrightarrow{\\text{Lindlar}} \\text{cis-Alkene} \\quad | \\quad \\xrightarrow{\\text{Na/liq. NH}_3} \\text{trans-Alkene}$' },
        { name: 'Kucherov Hydration', expr: '$\\text{RC}\\equiv\\text{CH} + \\text{H}_2\\text{O} \\xrightarrow{\\text{HgSO}_4/\\text{H}_2\\text{SO}_4} \\text{RCOCH}_3\\;(\\text{Ethyne} \\to \\text{CH}_3\\text{CHO})$' },
        { name: 'EAS Key Electrophiles', expr: '$\\text{Nitration: } \\text{NO}_2^+ \\; | \\; \\text{Sulfonation: } \\text{SO}_3 \\; | \\; \\text{FC Acylation: } \\text{R-C}\\equiv\\text{O}^+$' },
        { name: 'Birch Reduction of Benzene', expr: '$\\text{C}_6\\text{H}_6 \\xrightarrow{\\text{Na/liq. NH}_3,\\;\\text{EtOH}} 1,4\\text{-Cyclohexadiene (unconjugated!)}$' },
        { name: 'Side-Chain Oxidation of Arenes', expr: '$\\text{Ph-R (with }\\ge 1\\text{ benzylic H)} \\xrightarrow{\\text{KMnO}_4/\\text{H}^+,\\,\\Delta} \\text{PhCOOH}$' }
      ],
      tricks: [
        'Star Trick: CAR / TAS Stereochemistry Code — Cis + Anti = Racemic; Trans + Anti = Meso! Flip for Syn: Cis + Syn = Meso; Trans + Syn = Racemic (works for $\\text{Br}_2/\\text{CCl}_4$ Anti and $\\text{OsO}_4/\\text{KMnO}_4$ Syn on symmetrical alkenes!).',
        'Star Trick: Ozonolysis Scissors — Just cut every $\\text{C}=\\text{C}$ bond cleanly and cap both cut ends with $=\\text{O}$! Reverse it to reconstruct the alkene by deleting $\\text{O}$ atoms and gluing carbons back.',
        'Star Trick: No-FC Club — Benzene rings with strong $m$-directors ($-\\text{NO}_2, -\\text{CN}, -\\text{SO}_3\\text{H}, -\\text{CHO}, -\\text{COOH}$) AND $-\\text{NH}_2/-\\text{NHR}/-\\text{NR}_2$ (Lewis base forms salt with $\\text{AlCl}_3$) NEVER undergo Friedel-Crafts!',
        'Star Trick: Side-Chain Oxidation Blindspot — Hot $\\text{KMnO}_4$ turns toluene, ethylbenzene, and isopropylbenzene ALL into benzoic acid, EXCEPT $t$-butylbenzene (zero benzylic H → NO reaction!).'
      ],
      pyqFocus: [
        'Friedel-Crafts alkylation rearrangement: $n$-propyl chloride or $n$-butanol + $\\text{H}^+$ on benzene gives Cumene (isopropylbenzene), NOT $n$-propylbenzene!',
        'Kharasch peroxide effect trap: $\\text{HCl} + \\text{ROOR}$ and $\\text{HI} + \\text{ROOR}$ STILL follow Markovnikov addition — ONLY $\\text{HBr} + \\text{ROOR}$ gives Anti-Markovnikov.',
        'Stereochemistry of $\\text{Br}_2/\\text{CCl}_4$ vs cold $\\text{KMnO}_4$ on cis- and trans-2-butene, and sulfonation showing $k_H/k_D > 1$.'
      ]
    },
    hi: {
      title: 'हाइड्रोकार्बन (एल्केन, एल्कीन, एल्काइन और बेंजीन)',
      tagline: 'सारी नेम रिएक्शन्स, हाइड्रेशन मैट्रिक्स, ओजोनोलिसिस शॉर्टकट, स्टीरियोकेमिस्ट्री नियम और EAS क्रियाविधि एक साथ।',
      topics: [
        {
          heading: '1. एल्केन: निर्माण विधियाँ और मुक्त मूलक हैलोजनीकरण',
          points: [
            'वुर्ट्ज़ अभिक्रिया (Wurtz): $2\\text{R-X} + 2\\text{Na} \\xrightarrow{\\text{शुष्क ईथर}} \\text{R-R} + 2\\text{NaX}$। सममित सम-कार्बन एल्केन हेतु सर्वोत्तम; $3^\\circ$ हैलाइड पर असफल (एल्कीन बनता है) और $\\text{CH}_4$ नहीं बन सकता।',
            'कोरे-हाउस संश्लेषण (Corey-House): $\\text{R}_2\\text{CuLi} + \\text{R\'X} \\to \\text{R-R\'} + \\text{RCu} + \\text{LiX}$। असममित एल्केन बनाने की श्रेष्ठ विधि ($\\text{R\'X}$ को $1^\\circ$ या $\\text{Me}$ होना चाहिए)।',
            'कोल्बे विद्युत-अपघटन: $2\\text{RCOONa} + 2\\text{H}_2\\text{O} \\to \\text{R-R} + 2\\text{CO}_2\\text{ (एनोड)} + \\text{H}_2 + 2\\text{NaOH}\\text{ (कैथोड)}$; विलयन का pH बढ़ता है। सोडा-लाइम विकार्बोक्सिलीकरण ($\\text{NaOH}/\\text{CaO},\\,\\Delta$): $1$ कार्बन कम एल्केन (दर $\\propto$ कार्बऋणायन स्थायित्व)।',
            'मुक्त मूलक हैलोजनीकरण: क्रियाशीलता $\\text{F}_2 > \\text{Cl}_2 > \\text{Br}_2 > \\text{I}_2$; वरणात्मकता (selectivity) ठीक विपरीत! $1^\\circ : 2^\\circ : 3^\\circ$ दर $\\text{Cl}_2$ में $1:3.8:5$, जबकि $\\text{Br}_2$ में $1:82:1600$ (ब्रोमीनीकरण अत्यधिक वरणात्मक है!)। आयोडीनीकरण उत्क्रमणीय है ($\\text{HIO}_3/\\text{HNO}_3$ आवश्यक)।',
            'ऐरोमैटिकरण: $n$-हेक्सेन $\\xrightarrow{\\text{Cr}_2\\text{O}_3/\\text{Al}_2\\text{O}_3,\\,773\\text{ K}}$ बेंजीन; $n$-हेप्टेन से टॉलुईन बनता है।'
          ]
        },
        {
          heading: '2. एल्कीन: निर्माण और इलेक्ट्रॉनस्नेही योगज अभिक्रिया (EAR)',
          points: [
            'विलोपन विधियाँ: ऐल्कोहॉल निर्जलीकरण (सांद्र $\\text{H}_2\\text{SO}_4, \\Delta$, E1 कार्बधनायन → पुनर्विन्यास + सैट्ज़ेफ प्रमुख); विहाइड्रोहैलोजनीकरण (ऐल्को. $\\text{KOH}$, E2 anti-periplanar → सैट्ज़ेफ; भारी $t\\text{-BuOK}$ → हॉफमान कम-प्रतिस्थापित एल्कीन); विसिनल डाइहैलाइड $+ \\text{Zn}/\\Delta \\to$ एल्कीन।',
            'मार्कोनीकॉफ योग ($\\text{HX}$): $\\text{H}^+$ जुड़कर अधिक स्थायी कार्बधनायन बनाता है → $\\text{X}^-$ के आक्रमण से पहले 1,2-H/Me शिफ्ट संभव है।',
            'खराश परॉक्साइड प्रभाव ($\\text{HBr} + \\text{ROOR}$): मुक्त मूलक क्रियाविधि → एंटी-मार्कोनीकॉफ योग (कोई पुनर्विन्यास नहीं!)। यह केवल $\\text{HBr}$ के साथ काम करता है ($\\text{HCl}$ या $\\text{HI}$ के साथ नहीं!)।',
            'हैलोजन योग ($\\text{X}_2/\\text{CCl}_4$): चक्रीय हैलोनियम आयन मध्यवर्ती → पूर्णतः ANTI-योग, कोई पुनर्विन्यास नहीं! $\\text{X}_2/\\text{H}_2\\text{O}$ से हैलोहाइड्रिन बनता है।'
          ]
        },
        {
          heading: '3. एल्कीन के तीन जलयोजन (Hydration) और ऑक्सीकरण',
          points: [
            'अम्ल-उत्प्रेरित जलयोजन ($\\text{H}_2\\text{O}/\\text{H}^+$): कार्बधनायन द्वारा मार्कोनीकॉफ योग → पुनर्विन्यास होता है।',
            'ऑक्सीमर्क्यूरेशन-डीमर्क्यूरेशन (OMDM: $\\text{Hg(OAc)}_2/\\text{H}_2\\text{O}$, फिर $\\text{NaBH}_4$): चक्रीय मर्क्यूरिनियम आयन → मार्कोनीकॉफ ऐल्कोहॉल, कोई पुनर्विन्यास नहीं।',
            'हाइड्रोबोरेशन-ऑक्सीकरण (HBO: $\\text{BH}_3/\\text{THF}$, फिर $\\text{H}_2\\text{O}_2/\\text{OH}^-$): 4-सदस्यीय संक्रांति अवस्था → एंटी-मार्कोनीकॉफ, SYN-योग, कोई पुनर्विन्यास नहीं!',
            'सिन-डाइहाइड्रॉक्सिलीकरण: ठंडा तनु क्षारीय $\\text{KMnO}_4$ (बेयर अभिकर्मक, गुलाबी रंग उड़कर भूरा $\\text{MnO}_2$) या $\\text{OsO}_4/\\text{NaHSO}_3$ से सिस-डाइऑल (SYN-योग) मिलता है।',
            'ऑक्सीकरणात्मक विदलन: गर्म अम्लीय $\\text{KMnO}_4$ से $=\\text{CH}_2 \\to \\text{CO}_2$, $=\\text{CHR} \\to \\text{RCOOH}$, $=\\text{CR}_2 \\to \\text{R}_2\\text{C}=\\text{O}$। ओजोनोलिसिस: अपचायक ($\\text{O}_3, \\text{Zn}/\\text{H}_2\\text{O}$) से ऐल्डिहाइड/कीटोन; ऑक्सीकारक ($\\text{O}_3/\\text{H}_2\\text{O}_2$) से अम्ल/कीटोन।'
          ]
        },
        {
          heading: '4. एल्काइन: अम्लीय हाइड्रोजन, आंशिक अपचयन और जलयोजन',
          points: [
            'अंत्य एल्काइन की अम्लता: $sp$-संकरित कार्बन ($50\\%\\, s$-लक्षण) के कारण $\\text{RC}\\equiv\\text{CH}$ अम्लीय है ($pK_a \\approx 25$)। टॉलेंस अभिकर्मक ($[\\text{Ag(NH}_3)_2]^+$) के साथ सफेद अवक्षेप और अमोनियामय $\\text{Cu}_2\\text{Cl}_2$ के साथ लाल अवक्षेप देता है — अंत्य बनाम आंतरिक एल्काइन की पहचान!',
            'नियंत्रित अपचयन: लिंडलार उत्प्रेरक ($\\text{H}_2/\\text{Pd-BaSO}_4$ + S/क्विनोलिन) → सिस (CIS)-एल्कीन (सिन-योग)। बर्च अपचयन ($\\text{Na/द्रव NH}_3$) → ट्रांस (TRANS)-एल्कीन (एंटी-योग)।',
            'कुचेरोव जलयोजन ($\\text{HgSO}_4/\\text{तनु H}_2\\text{SO}_4$): इनॉल चलावयवता द्वारा मार्कोनीकॉफ जलयोजन। केवल एथाइन ($\\text{HC}\\equiv\\text{CH}$) से ऐल्डिहाइड ($\\text{CH}_3\\text{CHO}$) बनता है; अन्य सभी एल्काइन कीटोन देते हैं!',
            'चक्रीय बहुलकीकरण: $3\\,\\text{HC}\\equiv\\text{CH} \\xrightarrow{\\text{लाल तप्त Fe नली, } 873\\text{ K}}$ बेंजीन; प्रोपाइन से मेसिटिलीन बनता है।'
          ]
        },
        {
          heading: '5. बेंजीन और इलेक्ट्रॉनस्नेही ऐरोमैटिक प्रतिस्थापन (EAS)',
          points: [
            'क्रियाविधि: चरण 1 (RDS) — इलेक्ट्रॉनस्नेही $E^+$ आक्रमण कर वीलैंड $\\sigma$-संकुल (एरीनियम आयन) बनाता है। चरण 2 (तीव्र) — $\\text{H}^+$ निष्कासन से ऐरोमैटिकता पुनः प्राप्त होती है। सामान्यतः प्राथमिक समस्थानिक प्रभाव नहीं ($k_H/k_D \\approx 1$), अपवाद: सल्फोनीकरण ($k_H/k_D > 1$, उत्क्रमणीय!)।',
            'प्रमुख EAS व इलेक्ट्रॉनस्नेही: नाइट्रीकरण (सांद्र $\\text{HNO}_3 + \\text{H}_2\\text{SO}_4$, $E^+ = \\text{NO}_2^+$); हैलोजनीकरण ($\\text{X}_2/\\text{FeX}_3$); सल्फोनीकरण (सधूम $\\text{H}_2\\text{SO}_4$, उदासीन $E^+ = \\text{SO}_3$!)।',
            'फ्रीडल-क्राफ्ट ऐल्किलीकरण ($\\text{RX}/\\text{AlCl}_3$): कार्बधनायन मध्यवर्ती → पुनर्विन्यास होता है! जैसे बेंजीन $+ n$-प्रोपिल क्लोराइड से क्यूमीन (आइसोप्रोपिलबेंजीन) मुख्य उत्पाद बनता है; बहुऐल्किलीकरण की समस्या भी होती है।',
            'फ्रीडल-क्राफ्ट ऐसिलीकरण ($\\text{RCOCl}/\\text{AlCl}_3$): ऐसिलियम आयन ($\\text{R-C}\\equiv\\text{O}^+$) → कोई पुनर्विन्यास नहीं, कोई बहुऐसिलीकरण नहीं! $n$-ऐल्किलबेंजीन बनाने हेतु ऐसिलीकरण + क्लेमेंसन/वोल्फ-किश्नर अपचयन करें।',
            'दिशा व क्रियाशीलता: सक्रियक ($o,p$): $-\\text{O}^- > -\\text{NH}_2 > -\\text{OH} > -\\text{OR} > -\\text{R}$। निष्क्रियक ($o,p$): $-\\text{F}, -\\text{Cl}, -\\text{Br}, -\\text{I}$। निष्क्रियक ($m$): $-\\text{NR}_3^+ > -\\text{NO}_2 > -\\text{CN} > -\\text{SO}_3\\text{H} > -\\text{CHO} > -\\text{COOH}$।'
          ]
        }
      ],
      formulas: [
        { name: 'वुर्ट्ज़ व कोरे-हाउस', expr: '$2\\text{RX} + 2\\text{Na} \\to \\text{R-R} \\quad | \\quad \\text{R}_2\\text{CuLi} + \\text{R\'X} \\to \\text{R-R\'}$' },
        { name: 'एल्कीन जलयोजन त्रिक', expr: '$\\text{H}_3\\text{O}^+\\text{ (M + पुनर्विन्यास)} \\; | \\; \\text{OMDM (M, बिना शिफ्ट)} \\; | \\; \\text{HBO (एंटी-M, सिन)}$' },
        { name: 'खराश परॉक्साइड नियम', expr: '$\\text{RCH}=\\text{CH}_2 + \\text{HBr} \\xrightarrow{\\text{ROOR}} \\text{RCH}_2\\text{CH}_2\\text{Br}\\text{ (केवल HBr!)}$' },
        { name: 'अपचायक ओजोनोलिसिस शॉर्टकट', expr: '$\\text{R}_2\\text{C}=\\text{CR\'}_2 \\xrightarrow{\\text{1. O}_3,\\;\\text{2. Zn/H}_2\\text{O}} \\text{R}_2\\text{C}=\\text{O} + \\text{O}=\\text{CR\'}_2$' },
        { name: 'एल्काइन स्टीरियो-अपचयन', expr: '$\\text{RC}\\equiv\\text{CR} \\xrightarrow{\\text{लिंडलार}} \\text{सिस-एल्कीन} \\quad | \\quad \\xrightarrow{\\text{Na/द्रव NH}_3} \\text{ट्रांस-एल्कीन}$' },
        { name: 'कुचेरोव जलयोजन', expr: '$\\text{RC}\\equiv\\text{CH} + \\text{H}_2\\text{O} \\xrightarrow{\\text{HgSO}_4/\\text{H}_2\\text{SO}_4} \\text{RCOCH}_3\\;(\\text{एथाइन} \\to \\text{CH}_3\\text{CHO})$' },
        { name: 'EAS प्रमुख इलेक्ट्रॉनस्नेही', expr: '$\\text{नाइट्रीकरण: } \\text{NO}_2^+ \\; | \\; \\text{सल्फोनीकरण: } \\text{SO}_3 \\; | \\; \\text{ऐसिलीकरण: } \\text{R-C}\\equiv\\text{O}^+$' },
        { name: 'बेंजीन का बर्च अपचयन', expr: '$\\text{C}_6\\text{H}_6 \\xrightarrow{\\text{Na/द्रव NH}_3,\\;\\text{EtOH}} 1,4\\text{-साइक्लोहेक्साडाइन (असंयुग्मित!)}$' },
        { name: 'एरीन पार्श्व-श्रृंखला ऑक्सीकरण', expr: '$\\text{Ph-R (}\\ge 1\\text{ बेंजिलिक H)} \\xrightarrow{\\text{KMnO}_4/\\text{H}^+,\\,\\Delta} \\text{PhCOOH}$' }
      ],
      tricks: [
        'स्टार ट्रिक: CAR / TAS स्टीरियोकेमिस्ट्री कोड — Cis + Anti = Racemic; Trans + Anti = Meso! Syn के लिए उलट दें: Cis + Syn = Meso; Trans + Syn = Racemic ($\\text{Br}_2/\\text{CCl}_4$ Anti व $\\text{OsO}_4$ Syn पर तुरंत लागू)!',
        'स्टार ट्रिक: ओजोनोलिसिस कैंची — हर $\\text{C}=\\text{C}$ बंध को काटकर दोनों सिरों पर $=\\text{O}$ लगा दें! उल्टा प्रश्न आने पर दोनों $=\\text{O}$ हटाकर कार्बन जोड़ दें।',
        'स्टार ट्रिक: No-FC क्लब — प्रबल $m$-निर्देशक ($-\\text{NO}_2, -\\text{CN}, -\\text{SO}_3\\text{H}, -\\text{CHO}, -\\text{COOH}$) तथा $-\\text{NH}_2/-\\text{NR}_2$ ($\\text{AlCl}_3$ के साथ लवण बनाता है) कभी फ्रीडल-क्राफ्ट अभिक्रिया नहीं देते!',
        'स्टार ट्रिक: पार्श्व-श्रृंखला ऑक्सीकरण ट्रैप — गर्म $\\text{KMnO}_4$ टॉलुईन, एथिलबेंजीन व क्यूमीन सबको बेंजोइक अम्ल बनाता है, पर $t$-ब्यूटिलबेंजीन में बेंजिलिक H न होने से कोई अभिक्रिया नहीं होती!'
      ],
      pyqFocus: [
        'फ्रीडल-क्राफ्ट ऐल्किलीकरण में पुनर्विन्यास: $n$-प्रोपिल क्लोराइड से $n$-प्रोपिलबेंजीन नहीं बल्कि क्यूमीन (आइसोप्रोपिलबेंजीन) मुख्य उत्पाद बनता है।',
        'खराश प्रभाव ट्रैप: $\\text{HCl} + \\text{ROOR}$ और $\\text{HI} + \\text{ROOR}$ में अभी भी मार्कोनीकॉफ योग होता है — एंटी-मार्कोनीकॉफ केवल $\\text{HBr} + \\text{ROOR}$ में!',
        'सिस/ट्रांस-2-ब्यूटीन पर $\\text{Br}_2/\\text{CCl}_4$ बनाम ठंडा $\\text{KMnO}_4$ की त्रिविम रसायन और सल्फोनीकरण का $k_H/k_D > 1$ प्रभाव।'
      ]
    }
  },

  // =========================================================================
  // 3. Haloalkanes & Haloarenes
  // =========================================================================
  {
    chapterId: 'chem-haloalkanes',
    subject: 'chemistry',
    weight: 2,
    readTime: '7 min',
    teacherStyle: 'Manzil 2027 · Organic Chem (RA Sir / Rohit Agarwal style)',
    youtubeQuery: 'Manzil 2027 Haloalkanes Haloarenes JEE Wallah',
    diagrams: ['chem-sn1-sn2'],
    en: {
      title: 'Haloalkanes & Haloarenes',
      tagline: 'SN1 vs SN2, E1 vs E2, ambident nucleophiles, Darzen\'s stereochemistry & SNAr — high-accuracy scoring chapter.',
      topics: [
        {
          heading: '1. Preparation of Haloalkanes & Halogen Exchange',
          points: [
            'From Alcohols: $\\text{ROH} + \\text{HX}/\\text{ZnCl}_2$, $\\text{PCl}_3$, $\\text{PCl}_5$, or **Darzen\'s Process** ($\\text{ROH} + \\text{SOCl}_2 \\to \\text{RCl} + \\text{SO}_2\\uparrow + \\text{HCl}\\uparrow$ — cleanest method since both byproducts are gases!). Stereochemistry of $\\text{SOCl}_2$: Neat/ether gives RETENTION ($S_N i$), while $\\text{SOCl}_2 + \\text{Pyridine}$ gives INVERSION ($S_N 2$)!',
            'Finkelstein Reaction (for $\\text{R-I}$): $\\text{R-Cl/Br} + \\text{NaI} \\xrightarrow{\\text{dry acetone}} \\text{R-I} + \\text{NaCl/NaBr}\\downarrow$. Proceeds via $S_N 2$; driven forward by precipitation of $\\text{NaCl/NaBr}$ in dry acetone.',
            'Swarts Reaction (for $\\text{R-F}$): $\\text{R-Br/Cl} + \\text{AgF}$ (or $\\text{Hg}_2\\text{F}_2, \\text{CoF}_2, \\text{SbF}_3$) $\\to \\text{R-F}$. Best method for alkyl fluorides.',
            'Hunsdiecker Reaction: $\\text{RCOOAg} + \\text{Br}_2 \\xrightarrow{\\text{CCl}_4,\\,\\Delta} \\text{R-Br} + \\text{CO}_2 + \\text{AgBr}$ (1 carbon less, free-radical mechanism). Allylic/Benzylic Bromination: NBS (N-bromosuccinimide) $+ h\\nu$ supplies low-concentration $\\text{Br}_2$ for selective allylic/benzylic substitution.'
          ]
        },
        {
          heading: '2. Nucleophilic Substitution: $S_N 2$ vs $S_N 1$ Mastery',
          points: [
            '$S_N 2$ (Bimolecular): Single-step concerted backside attack via pentavalent transition state; $r = k[\\text{RX}][\\text{Nu}^-]$; $100\\%$ **Walden Inversion**; NO carbocation, NO rearrangement. Reactivity (steric control): $\\text{CH}_3\\text{X} > 1^\\circ > 2^\\circ \\gg 3^\\circ$ (neopentyl halide is ultra-slow!). Favoured by strong $\\text{Nu}^-$ and **Polar Aprotic** solvents (DMSO, DMF, acetone).',
            '$S_N 1$ (Unimolecular): Two-step via planar $sp^2$ carbocation (RDS = C-X cleavage); $r = k[\\text{RX}]$; **Racemization** (actually slight excess of inversion due to tight ion-pair shielding); rearrangement occurs! Reactivity ($C^+$ stability): Benzyl / Allyl / $3^\\circ > 2^\\circ > 1^\\circ > \\text{CH}_3\\text{X}$. Favoured by weak $\\text{Nu}^-$ and **Polar Protic** solvents ($\\text{H}_2\\text{O}, \\text{ROH}, \\text{HCOOH}$).',
            'Leaving Group Ability: $\\text{I}^- > \\text{Br}^- > \\text{Cl}^- \\gg \\text{F}^-$ (increases rate of BOTH $S_N 1$ and $S_N 2$!).',
            'Unreactive Substrates: Vinyl halides ($\\text{CH}_2=\\text{CH-X}$), Aryl halides ($\\text{Ph-X}$), and Bridgehead halides (e.g. 1-bromobicyclo[2.2.1]heptane) undergo NEITHER $S_N 1$ NOR $S_N 2$!'
          ]
        },
        {
          heading: '3. Ambident Nucleophiles & Elimination ($E2, E1, E1cb$)',
          points: [
            'Ambident Nucleophiles: $\\text{RX} + \\text{KCN}$ (ionic) $\\to \\text{R-CN}$ (alkyl cyanide, stronger C-C bond); $\\text{RX} + \\text{AgCN}$ (covalent, N lone pair free) $\\to \\text{R-NC}$ (isocyanide). Similarly, $\\text{KNO}_2 \\to \\text{R-O-N}=\\text{O}$ (alkyl nitrite) while $\\text{AgNO}_2 \\to \\text{R-NO}_2$ (nitroalkane).',
            '$E2$ Elimination: Single-step, $r = k[\\text{RX}][\\text{Base}]$, requires **Anti-periplanar** $\\beta$-H and X ($180^\\circ$ dihedral). Small strong base (alc. $\\text{KOH}, \\text{EtONa}$) with $\\text{Cl/Br/I}$ gives **Saytzeff** (more substituted) alkene; bulky base ($t\\text{-BuOK}$) or poor leaving group ($-\\text{F}, -\\text{NR}_3^+$) gives **Hofmann** (less substituted) alkene!',
            '$E1$ Elimination: Two-step via carbocation (competes with $S_N 1$ at high temp), gives Saytzeff product + rearrangements. $E1cb$: Two-step via carbanion when $\\beta$-C has strong EWG ($-\\text{NO}_2, -\\text{COR}$) and poor leaving group ($-\\text{OH}, -\\text{F}$).',
            'Substitution vs Elimination: High temperature and bulky/strong base favour Elimination ($E2$); $3^\\circ \\text{RX} + \\text{strong base}$ gives $100\\%$ $E2$ alkene (NEVER $S_N 2$!).'
          ]
        },
        {
          heading: '4. Haloarenes & Nucleophilic Aromatic Substitution ($S_N\\text{Ar}$)',
          points: [
            'Why Haloarenes Resist $S_N 1 / S_N 2$: (i) $+M$ resonance gives partial double-bond character to $\\text{C-X}$; (ii) $sp^2$-C makes $\\text{C-X}$ shorter and stronger; (iii) Phenyl cation is highly unstable; (iv) $\\pi$-cloud repels backside nucleophile attack.',
            'Dow\'s Process: $\\text{PhCl} + \\text{aq. NaOH} \\xrightarrow{623\\text{ K},\\,300\\text{ atm}} \\text{PhONa} \\xrightarrow{\\text{H}^+} \\text{PhOH}$ (proceeds via Benzyne elimination-addition mechanism at drastic temperature).',
            '$S_N\\text{Ar}$ (Addition-Elimination via Meisenheimer Complex): Presence of EWG ($-\\text{NO}_2$) at **ortho and/or para** positions dramatically activates $\\text{Ar-X}$ toward $\\text{OH}^-$ (2,4,6-trinitrochlorobenzene hydrolyzes just with warm water!). Note: meta-$\\text{NO}_2$ has negligible activating effect.',
            '$S_N\\text{Ar}$ Halide Reactivity Order: $\\text{Ar-F} > \\text{Ar-Cl} > \\text{Ar-Br} > \\text{Ar-I}$ (EXACT OPPOSITE of aliphatic $S_N 1/S_N 2$ because RDS is nucleophile attack, aided by strong $-I$ of F!).',
            'Coupling with Metals: **Wurtz-Fittig** ($\\text{Ar-X} + \\text{R-X} + 2\\text{Na}/\\text{ether} \\to \\text{Ar-R}$); **Fittig** ($2\\text{Ar-X} + 2\\text{Na} \\to \\text{Ar-Ar}$ biphenyl); **Ullmann** ($2\\text{Ar-I} + 2\\text{Cu}/\\Delta \\to \\text{Ar-Ar}$).'
          ]
        },
        {
          heading: '5. Grignard Reagents & Polyhalogen Compounds',
          points: [
            'Grignard Reagent ($\\text{RMgX}$): Prepared from $\\text{RX} + \\text{Mg}$ in dry ether (reactivity $\\text{RI} > \\text{RBr} > \\text{RCl}$). Acts as both strong nucleophile and strong base — instantly protonated by ANY active-H compound ($\\text{H}_2\\text{O}, \\text{ROH}, \\text{RNH}_2, \\text{RCOOH}, \\text{RC}\\equiv\\text{CH}$) to yield alkane $\\text{R-H}$!',
            'Chloroform ($\\text{CHCl}_3$): Slowly oxidized by air + sunlight to poisonous **Phosgene** ($\\text{COCl}_2$). Stored in dark amber bottles filled to the brim with $1\\%$ ethanol (converts any $\\text{COCl}_2$ into harmless diethyl carbonate).',
            'Iodoform ($\\text{CHI}_3$): Yellow antiseptic solid (liberates free $\\text{I}_2$). Freon-12 ($\\text{CCl}_2\\text{F}_2$): Prepared from $\\text{CCl}_4 + \\text{HF}/\\text{SbCl}_5$ (Swarts); causes ozone depletion via $\\text{Cl}^\\bullet$ radicals.',
            'DDT ($p,p\'$-Dichlorodiphenyltrichloroethane): Prepared by heating chloral ($\\text{CCl}_3\\text{CHO}$) with 2 equivalents of chlorobenzene in conc. $\\text{H}_2\\text{SO}_4$; non-biodegradable insecticide.'
          ]
        }
      ],
      formulas: [
        { name: '$S_N 2$ Rate & Substrate Order', expr: '$r = k[\\text{RX}][\\text{Nu}^-], \\quad \\text{CH}_3\\text{X} > 1^\\circ > 2^\\circ \\gg 3^\\circ\\;(\\text{Inversion})$' },
        { name: '$S_N 1$ Rate & Substrate Order', expr: '$r = k[\\text{RX}], \\quad \\text{Benzyl/Allyl}/3^\\circ > 2^\\circ > 1^\\circ\\;(\\text{Racemization})$' },
        { name: 'Finkelstein & Swarts', expr: '$\\text{R-Cl} + \\text{NaI} \\xrightarrow{\\text{acetone}} \\text{R-I} \\quad | \\quad \\text{R-Br} + \\text{AgF} \\to \\text{R-F}$' },
        { name: 'Darzen\'s Stereochemistry', expr: '$\\text{ROH} + \\text{SOCl}_2 \\xrightarrow{\\text{neat}} \\text{Retention }(S_N i) \\quad | \\quad \\xrightarrow{\\text{pyridine}} \\text{Inversion }(S_N 2)$' },
        { name: 'Ambident Nucleophiles', expr: '$\\text{RX} + \\text{KCN} \\to \\text{RCN},\\;\\text{AgCN} \\to \\text{RNC} \\; | \\; \\text{KNO}_2 \\to \\text{RONO},\\;\\text{AgNO}_2 \\to \\text{RNO}_2$' },
        { name: '$S_N\\text{Ar}$ Reactivity Order', expr: '$\\text{Ar-F} > \\text{Ar-Cl} > \\text{Ar-Br} > \\text{Ar-I}\\;(\\text{accelerated by } o,p\\text{-NO}_2)$' },
        { name: 'Wurtz-Fittig & Fittig', expr: '$\\text{ArX} + \\text{RX} + 2\\text{Na} \\to \\text{Ar-R} \\quad | \\quad 2\\text{ArX} + 2\\text{Na} \\to \\text{Ar-Ar}$' },
        { name: 'Chloroform Phosgene Oxidation', expr: '$2\\text{CHCl}_3 + \\text{O}_2 \\xrightarrow{h\\nu} 2\\text{COCl}_2\\text{ (Phosgene)} + 2\\text{HCl}$' },
        { name: 'Grignard Active-H Quench', expr: '$\\text{RMgX} + \\text{H-Z} \\to \\text{R-H} + \\text{Mg(X)Z}\\;(\\text{Z} = \\text{OH, OR, NHR, C}\\equiv\\text{CR})$' }
      ],
      tricks: [
        'Star Trick: PAPS vs PPPS Solvent Rule — Polar Aprotic (DMSO, DMF, Acetone) boosts $S_N 2$ (leaves $\\text{Nu}^-$ naked!); Polar Protic ($\\text{H}_2\\text{O}, \\text{EtOH}$) boosts $S_N 1$ (solvates both $C^+$ and $\\text{X}^-$)!',
        'Star Trick: K-Ionic / Ag-Covalent Rule — With $\\text{KCN}$ & $\\text{KNO}_2$ you get $\\text{R-CN}$ & $\\text{R-ONO}$; swap $\\text{K}$ for $\\text{Ag}$ ($\\text{AgCN}, \\text{AgNO}_2$) and attack flips to Nitrogen ($\\text{R-NC}$ & $\\text{R-NO}_2$)!',
        'Star Trick: Ar-F is Fastest in $S_N\\text{Ar}$ — Never apply aliphatic $\\text{I} > \\text{Br} > \\text{Cl} > \\text{F}$ to nitro-halobenzenes! In $S_N\\text{Ar}$, C-X bond breaking is NOT in the RDS, so $\\text{Ar-F}$ wins hands down.',
        'Star Trick: $\\text{AgNO}_3/\\text{EtOH}$ Precipitation Speed — Mirrors $S_N 1$ carbocation stability! Tropylium/Benzyl/Allyl/$3^\\circ$ halides give instant ppt; vinyl, aryl & bridgehead halides give ZERO ppt!'
      ],
      pyqFocus: [
        'NTA favorite: $\\text{AgNO}_3$ test rate order across benzyl chloride, allyl chloride, $t$-butyl chloride, chlorobenzene, and vinyl chloride.',
        'Bridgehead halides failing BOTH $S_N 1$ (cannot become planar $sp^2$) and $S_N 2$ (backside blocked by ring cage).',
        'Hofmann vs Saytzeff regioselectivity when substrate has $-\\text{F}$ leaving group or when $t\\text{-BuOK}$ is used as base.'
      ]
    },
    hi: {
      title: 'हैलोएल्केन और हैलोएरीन (Haloalkanes & Haloarenes)',
      tagline: 'SN1 बनाम SN2, E1 बनाम E2, उभयदंती नाभिकस्नेही, डार्ज़न स्टीरियोकेमिस्ट्री और SNAr — उच्च सटीकता वाला अध्याय।',
      topics: [
        {
          heading: '1. हैलोएल्केन का निर्माण और हैलोजन विनिमय',
          points: [
            'ऐल्कोहॉल से: $\\text{HX}/\\text{ZnCl}_2$, $\\text{PCl}_3$, $\\text{PCl}_5$, या **डार्ज़न अभिक्रिया** ($\\text{ROH} + \\text{SOCl}_2 \\to \\text{RCl} + \\text{SO}_2\\uparrow + \\text{HCl}\\uparrow$ — सर्वोत्तम विधि क्योंकि दोनों सह-उत्पाद गैस हैं!)। स्टीरियोकेमिस्ट्री: शुद्ध $\\text{SOCl}_2$ में धारण (Retention, $S_N i$), जबकि $\\text{SOCl}_2 + \\text{पिरिडीन}$ में प्रतिलोमन (Inversion, $S_N 2$)!',
            'फिंकेलस्टाइन अभिक्रिया ($\\text{R-I}$ हेतु): $\\text{R-Cl/Br} + \\text{NaI} \\xrightarrow{\\text{शुष्क एसीटोन}} \\text{R-I} + \\text{NaCl/NaBr}\\downarrow$। $S_N 2$ क्रियाविधि; एसीटोन में $\\text{NaCl/NaBr}$ का अवक्षेपण अभिक्रिया को आगे बढ़ाता है।',
            'स्वार्ट्स अभिक्रिया ($\\text{R-F}$ हेतु): $\\text{R-Br/Cl} + \\text{AgF}$ (या $\\text{Hg}_2\\text{F}_2, \\text{SbF}_3$) $\\to \\text{R-F}$। ऐल्किल फ्लुओराइड बनाने की श्रेष्ठ विधि।',
            'हन्सडीकर अभिक्रिया: $\\text{RCOOAg} + \\text{Br}_2 \\xrightarrow{\\text{CCl}_4,\\,\\Delta} \\text{R-Br} + \\text{CO}_2 + \\text{AgBr}$ ($1$ कार्बन कम, मुक्त मूलक)। ऐलिलिक/बेंजिलिक ब्रोमीनीकरण हेतु NBS $+ h\\nu$ उपयोग होता है।'
          ]
        },
        {
          heading: '2. नाभिकस्नेही प्रतिस्थापन: $S_N 2$ बनाम $S_N 1$',
          points: [
            '$S_N 2$ (द्विअणुक): एक-चरणीय पश्च आक्रमण, पंचसंयोजी संक्रांति अवस्था; $r = k[\\text{RX}][\\text{Nu}^-]$; $100\\%$ **वाल्डेन प्रतिलोमन (Inversion)**; कोई कार्बधनायन या पुनर्विन्यास नहीं। क्रियाशीलता (त्रिविम बाधा): $\\text{CH}_3\\text{X} > 1^\\circ > 2^\\circ \\gg 3^\\circ$ (निओपेंटिल अत्यंत धीमा!)। प्रबल $\\text{Nu}^-$ व **ध्रुवीय अप्रोटिक** विलायक (DMSO, DMF, एसीटोन) में तीव्र।',
            '$S_N 1$ (एकाणुक): दो-चरणीय, समतलीय $sp^2$ कार्बधनायन मध्यवर्ती (RDS = C-X विदलन); $r = k[\\text{RX}]$; **रेसिमीकरण** (आयन-युग्म के कारण थोड़ा अधिक प्रतिलोमन); पुनर्विन्यास संभव! क्रम: बेंजिल/ऐलिल/$3^\\circ > 2^\\circ > 1^\\circ > \\text{CH}_3\\text{X}$। दुर्बल $\\text{Nu}^-$ व **ध्रुवीय प्रोटिक** विलायक ($\\text{H}_2\\text{O}, \\text{EtOH}$) में तीव्र।',
            'अवशिष्ट समूह (Leaving Group) क्षमता: $\\text{I}^- > \\text{Br}^- > \\text{Cl}^- \\gg \\text{F}^-$ ($S_N 1$ और $S_N 2$ दोनों में दर बढ़ाती है!)।',
            'अक्रिय क्रियाधार: वाइनिल हैलाइड ($\\text{CH}_2=\\text{CH-X}$), ऐरिल हैलाइड ($\\text{Ph-X}$) और ब्रिजहेड हैलाइड न तो $S_N 1$ देते हैं और न ही $S_N 2$!'
          ]
        },
        {
          heading: '3. उभयदंती नाभिकस्नेही और विलोपन ($E2, E1, E1cb$)',
          points: [
            'उभयदंती नाभिकस्नेही (Ambident): $\\text{RX} + \\text{KCN}$ (आयनिक) $\\to \\text{R-CN}$ (सायनाइड); $\\text{RX} + \\text{AgCN}$ (सहसंयोजी) $\\to \\text{R-NC}$ (आइसोसायनाइड)। इसी प्रकार $\\text{KNO}_2 \\to \\text{R-ONO}$ (ऐल्किल नाइट्राइट) जबकि $\\text{AgNO}_2 \\to \\text{R-NO}_2$ (नाइट्रोएल्केन)।',
            '$E2$ विलोपन: एक-चरणीय, $r = k[\\text{RX}][\\text{क्षार}]$, **Anti-periplanar** $\\beta$-H व X ($180^\\circ$) आवश्यक। छोटा प्रबल क्षार (ऐल्को. $\\text{KOH}$) → **सैट्ज़ेफ** (अधिक प्रतिस्थापित) एल्कीन; भारी क्षार ($t\\text{-BuOK}$) या दुर्बल अवशिष्ट समूह ($-\\text{F}, -\\text{NR}_3^+$) → **हॉफमान** (कम प्रतिस्थापित) एल्कीन!',
            '$E1$ विलोपन: कार्बधनायन द्वारा (उच्च ताप पर $S_N 1$ से प्रतिस्पर्धा), सैट्ज़ेफ + पुनर्विन्यास। $E1cb$: $\\beta$-C पर प्रबल EWG व दुर्बल अवशिष्ट समूह ($-\\text{OH}, -\\text{F}$) होने पर कार्बऋणायन द्वारा।',
            'प्रतिस्थापन बनाम विलोपन: उच्च तापमान व भारी/प्रबल क्षार विलोपन ($E2$) को बढ़ावा देते हैं; $3^\\circ \\text{RX} + \\text{प्रबल क्षार}$ केवल $E2$ एल्कीन देता है (कभी $S_N 2$ नहीं!)।'
          ]
        },
        {
          heading: '4. हैलोएरीन और नाभिकस्नेही ऐरोमैटिक प्रतिस्थापन ($S_N\\text{Ar}$)',
          points: [
            'हैलोएरीन की कम क्रियाशीलता: (i) $+M$ अनुनाद से $\\text{C-X}$ में आंशिक द्विबंध लक्षण; (ii) $sp^2$-C से छोटा व प्रबल बंध; (iii) फेनिल धनायन अस्थायी; (iv) $\\pi$-इलेक्ट्रॉन बादल द्वारा नाभिकस्नेही का प्रतिकर्षण।',
            'डाउ प्रक्रम (Dow\'s Process): $\\text{PhCl} + \\text{NaOH} \\xrightarrow{623\\text{ K},\\,300\\text{ atm}} \\text{PhONa} \\xrightarrow{\\text{H}^+} \\text{PhOH}$ (उच्च ताप पर बेंज़ाइन क्रियाविधि से)।',
            '$S_N\\text{Ar}$ (योग-विलोपन / Meisenheimer संकुल): **ऑर्थो व पैरा** स्थिति पर $-\\text{NO}_2$ जैसे EWG की उपस्थिति क्रियाशीलता बहुत बढ़ा देती है (2,4,6-ट्राइनाइट्रोक्लोरोबेंजीन केवल गुनगुने जल से जल-अपघटित हो जाता है!)। मेटा-$-\\text{NO}_2$ का प्रभाव नगण्य है।',
            '$S_N\\text{Ar}$ हैलाइड क्रम: $\\text{Ar-F} > \\text{Ar-Cl} > \\text{Ar-Br} > \\text{Ar-I}$ (ऐलिफैटिक $S_N 1/S_N 2$ के ठीक विपरीत, क्योंकि RDS में नाभिकस्नेही आक्रमण होता है जिसे F का $-I$ आसान बनाता है!)।',
            'धातु युग्मन: **वुर्ट्ज़-फिटिग** ($\\text{ArX} + \\text{RX} + 2\\text{Na} \\to \\text{Ar-R}$); **फिटिग** ($2\\text{ArX} + 2\\text{Na} \\to \\text{बाइफेनिल}$); **उलमान** ($2\\text{ArI} + 2\\text{Cu}/\\Delta \\to \\text{बाइफेनिल}$)।'
          ]
        },
        {
          heading: '5. ग्रिग्नार्ड अभिकर्मक और पॉलीहैलोजन यौगिक',
          points: [
            'ग्रिग्नार्ड अभिकर्मक ($\\text{RMgX}$): शुष्क ईथर में $\\text{RX} + \\text{Mg}$ से बनता है (क्रियाशीलता $\\text{RI} > \\text{RBr} > \\text{RCl}$)। किसी भी सक्रिय-H यौगिक ($\\text{H}_2\\text{O}, \\text{ROH}, \\text{RNH}_2, \\text{RCOOH}, \\text{RC}\\equiv\\text{CH}$) से तुरंत अभिक्रिया कर एल्केन ($\\text{R-H}$) बनाता है!',
            'क्लोरोफॉर्म ($\\text{CHCl}_3$): वायु + सूर्यप्रकाश में ऑक्सीकृत होकर विषैली **फॉस्जीन** ($\\text{COCl}_2$) गैस बनाता है। इसलिए गहरे रंग की बोतलों में ऊपर तक भरकर $1\\%$ एथेनॉल के साथ रखा जाता है (एथेनॉल $\\text{COCl}_2$ को अविषैला डाइएथिल कार्बोनेट बना देता है)।',
            'आयोडोफॉर्म ($\\text{CHI}_3$): पीला पूतिरोधी (मुक्त $\\text{I}_2$ के कारण)। फ्रियॉन-12 ($\\text{CCl}_2\\text{F}_2$): $\\text{CCl}_4 + \\text{HF}/\\text{SbCl}_5$ से निर्मित; $\\text{Cl}^\\bullet$ मूलक द्वारा ओजोन क्षरण करता है।',
            'DDT: क्लोरल ($\\text{CCl}_3\\text{CHO}$) + 2 क्लोरोबेंजीन को सांद्र $\\text{H}_2\\text{SO}_4$ के साथ गर्म करने पर बनता है।'
          ]
        }
      ],
      formulas: [
        { name: '$S_N 2$ दर व क्रियाधार क्रम', expr: '$r = k[\\text{RX}][\\text{Nu}^-], \\quad \\text{CH}_3\\text{X} > 1^\\circ > 2^\\circ \\gg 3^\\circ\\;(\\text{प्रतिलोमन})$' },
        { name: '$S_N 1$ दर व क्रियाधार क्रम', expr: '$r = k[\\text{RX}], \\quad \\text{बेंजिल/ऐलिल}/3^\\circ > 2^\\circ > 1^\\circ\\;(\\text{रेसिमीकरण})$' },
        { name: 'फिंकेलस्टाइन व स्वार्ट्स', expr: '$\\text{R-Cl} + \\text{NaI} \\xrightarrow{\\text{एसीटोन}} \\text{R-I} \\quad | \\quad \\text{R-Br} + \\text{AgF} \\to \\text{R-F}$' },
        { name: 'डार्ज़न स्टीरियोकेमिस्ट्री', expr: '$\\text{ROH} + \\text{SOCl}_2 \\xrightarrow{\\text{शुद्ध}} \\text{धारण }(S_N i) \\quad | \\quad \\xrightarrow{\\text{पिरिडीन}} \\text{प्रतिलोमन }(S_N 2)$' },
        { name: 'उभयदंती नाभिकस्नेही', expr: '$\\text{RX} + \\text{KCN} \\to \\text{RCN},\\;\\text{AgCN} \\to \\text{RNC} \\; | \\; \\text{KNO}_2 \\to \\text{RONO},\\;\\text{AgNO}_2 \\to \\text{RNO}_2$' },
        { name: '$S_N\\text{Ar}$ क्रियाशीलता क्रम', expr: '$\\text{Ar-F} > \\text{Ar-Cl} > \\text{Ar-Br} > \\text{Ar-I}\\;(o,p\\text{-NO}_2 \\text{ से तीव्र})$' },
        { name: 'वुर्ट्ज़-फिटिग व फिटिग', expr: '$\\text{ArX} + \\text{RX} + 2\\text{Na} \\to \\text{Ar-R} \\quad | \\quad 2\\text{ArX} + 2\\text{Na} \\to \\text{Ar-Ar}$' },
        { name: 'क्लोरोफॉर्म से फॉस्जीन', expr: '$2\\text{CHCl}_3 + \\text{O}_2 \\xrightarrow{h\\nu} 2\\text{COCl}_2\\text{ (फॉस्जीन)} + 2\\text{HCl}$' },
        { name: 'ग्रिग्नार्ड सक्रिय-H अभिक्रिया', expr: '$\\text{RMgX} + \\text{H-Z} \\to \\text{R-H} + \\text{Mg(X)Z}\\;(\\text{Z} = \\text{OH, OR, NHR, C}\\equiv\\text{CR})$' }
      ],
      tricks: [
        'स्टार ट्रिक: PAPS बनाम PPPS विलायक नियम — ध्रुवीय अप्रोटिक (DMSO, DMF, एसीटोन) $S_N 2$ बढ़ाता है; ध्रुवीय प्रोटिक ($\\text{H}_2\\text{O}, \\text{EtOH}$) $S_N 1$ बढ़ाता है!',
        'स्टार ट्रिक: K-आयनिक / Ag-सहसंयोजी नियम — $\\text{KCN/KNO}_2$ से $\\text{R-CN}$ व $\\text{R-ONO}$ मिलता है; $\\text{K}$ की जगह $\\text{Ag}$ ($\\text{AgCN/AgNO}_2$) आते ही आक्रमण नाइट्रोजन से होता है ($\\text{R-NC}$ व $\\text{R-NO}_2$)!',
        'स्टार ट्रिक: $S_N\\text{Ar}$ में Ar-F सबसे तेज़ — नाइट्रो-हैलोबेंजीन में कभी $\\text{I} > \\text{Br} > \\text{Cl} > \\text{F}$ न लगाएँ! यहाँ RDS में C-X बंध नहीं टूटता, इसलिए $\\text{Ar-F}$ सबसे तीव्र है।',
        'स्टार ट्रिक: $\\text{AgNO}_3/\\text{EtOH}$ अवक्षेप गति — सीधे $S_N 1$ कार्बधनायन स्थायित्व के समानुपाती! बेंजिल/ऐलिल/$3^\\circ$ तुरंत अवक्षेप देते हैं; वाइनिल, ऐरिल व ब्रिजहेड शून्य!'
      ],
      pyqFocus: [
        'NTA फेवरेट: बेंजिल क्लोराइड, ऐलिल क्लोराइड, $t$-ब्यूटिल क्लोराइड, क्लोरोबेंजीन व वाइनिल क्लोराइड में $\\text{AgNO}_3$ परीक्षण की दर का क्रम।',
        'ब्रिजहेड हैलाइड का $S_N 1$ (समतलीय $sp^2$ असंभव) और $S_N 2$ (पश्च आक्रमण अवरुद्ध) दोनों में असफल होना।',
        '$-\\text{F}$ अवशिष्ट समूह या $t\\text{-BuOK}$ क्षार होने पर सैट्ज़ेफ के बजाय हॉफमान एल्कीन का बनना।'
      ]
    }
  },

  // =========================================================================
  // 4. Alcohols, Phenols & Ethers
  // =========================================================================
  {
    chapterId: 'chem-alcohols',
    subject: 'chemistry',
    weight: 2,
    readTime: '7 min',
    teacherStyle: 'Manzil 2027 · Organic Chem (RA Sir / Rohit Agarwal style)',
    youtubeQuery: 'Manzil 2027 Alcohols Phenols Ethers JEE Wallah',
    diagrams: [],
    en: {
      title: 'Alcohols, Phenols & Ethers',
      tagline: 'Lucas & Victor Meyer tests, PCC vs K2Cr2O7, Reimer-Tiemann, Kolbe-Schmitt, Williamson & HI ether cleavage traps.',
      topics: [
        {
          heading: '1. Preparation & Distinction Tests of Alcohols',
          points: [
            'From Carbonyls & Esters: $\\text{NaBH}_4$ (mild, selective) reduces ONLY aldehydes, ketones, and acid chlorides; $\\text{LiAlH}_4$ (strong) reduces ALL carbonyls (aldehydes, ketones, acids, esters, anhydrides, amides, nitriles). Neither reduces isolated $\\text{C}=\\text{C}$!',
            'Grignard Route: $\\text{RMgX} + \\text{HCHO} \\to 1^\\circ\\text{ alcohol}$; $+ \\text{R\'CHO} \\to 2^\\circ\\text{ alcohol}$; $+ \\text{R\'COR\'\'} \\to 3^\\circ\\text{ alcohol}$; $+ \\text{R\'COOR\'\'}$ (2 eq. $\\text{RMgX}$) $\\to 3^\\circ\\text{ alcohol}$; $+ \\text{ethylene oxide} \\to 1^\\circ\\text{ alcohol}$ (2 C added!).',
            'Lucas Test (conc. $\\text{HCl} + \\text{anhyd. ZnCl}_2$, $S_N 1$ mechanism): $3^\\circ$ / Allylic / Benzylic alcohols give **immediate turbidity**; $2^\\circ$ in $5\\text{ min}$; $1^\\circ$ shows NO turbidity at room temperature.',
            'Victor Meyer Test ($\\text{P}+\\text{I}_2 \\to \\text{AgNO}_2 \\to \\text{HNO}_2 \\to \\text{NaOH}$): $1^\\circ \\to$ **Red** (nitrolic acid); $2^\\circ \\to$ **Blue** (pseudonitrole); $3^\\circ \\to$ **Colourless** (no reaction).',
            'Iodoform Test ($\\text{I}_2/\\text{NaOH}$): Yellow $\\text{CHI}_3$ ppt given by alcohols containing $\\text{CH}_3\\text{CH(OH)}-$ unit (e.g. ethanol, propan-2-ol, butan-2-ol; methanol & propan-1-ol FAIL!).'
          ]
        },
        {
          heading: '2. Oxidation, Dehydration & Pinacol Rearrangement',
          points: [
            'Controlled Oxidation (stops at aldehyde): **PCC** (pyridinium chlorochromate in $\\text{CH}_2\\text{Cl}_2$), **PDC**, **Collins reagent**, or **heated Cu at $573\\text{ K}$** ($1^\\circ \\to \\text{RCHO}$, $2^\\circ \\to \\text{ketone}$, $3^\\circ \\to \\text{alkene}$ via dehydration!).',
            'Strong Oxidation: $\\text{KMnO}_4$, $\\text{K}_2\\text{Cr}_2\\text{O}_7/\\text{H}^+$, Jones reagent ($\\text{CrO}_3/\\text{H}_2\\text{SO}_4$) oxidize $1^\\circ \\to \\text{RCOOH}$ and $2^\\circ \\to \\text{ketone}$ ($3^\\circ$ resists oxidation). **Active $\\text{MnO}_2$** selectively oxidizes ONLY allylic and benzylic alcohols!',
            'Acid Dehydration ($\\text{conc. H}_2\\text{SO}_4,\\, 443\\text{ K}$): Ease order $3^\\circ > 2^\\circ > 1^\\circ$ (carbocation stability); at $413\\text{ K}$ with excess ethanol gives diethyl ether ($\\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5$).',
            'Pinacol-Pinacolone Rearrangement: Vicinal diol $+ \\text{H}^+$ forms most stable carbocation, followed by 1,2-shift to yield ketone. Migratory aptitude: $\\text{H} > \\text{Ph (EDG-aryl first)} > 3^\\circ > 2^\\circ > 1^\\circ$. Periodic acid ($\\text{HIO}_4$) or $\\text{Pb(OAc)}_4$ cleaves vicinal diols into carbonyls.'
          ]
        },
        {
          heading: '3. Phenols: Preparation, Acidity & EAS Reactions',
          points: [
            'Industrial Cumene Process: Benzene + Propene $\\xrightarrow{\\text{H}_3\\text{PO}_4}$ Cumene (isopropylbenzene) $\\xrightarrow{\\text{O}_2}$ Cumene hydroperoxide $\\xrightarrow{\\text{H}_3\\text{O}^+}$ **Phenol + Acetone** (huge NTA favorite!). Also from $\\text{PhN}_2^+\\text{Cl}^- + \\text{warm H}_2\\text{O}$ and Dow\'s process.',
            'Acidity & H-Bonding: Phenols ($pK_a \\approx 10$) are much more acidic than alcohols ($pK_a \\approx 16$) because phenoxide ion is resonance-stabilized. Order: $p$-Nitrophenol $>$ $o$-Nitrophenol (intramolecular H-bond reduces acidity and makes it **steam-volatile** with lower b.p.!) $>$ $m$-Nitrophenol $>$ Phenol $>$ $m$-Cresol $>$ $p$-Cresol.',
            'Bromination Selectivity: Phenol $+ \\text{Br}_2/\\text{H}_2\\text{O}$ (polar medium ionizes $\\text{PhOH} \\to \\text{PhO}^-$) gives **2,4,6-tribromophenol** (white ppt); Phenol $+ \\text{Br}_2/\\text{CS}_2$ at $273\\text{ K}$ gives monobrominated **$p$-bromophenol** (major).',
            'Nitration: Dil. $\\text{HNO}_3$ ($298\\text{ K}$) $\\to o$-nitrophenol + $p$-nitrophenol (separated by **steam distillation**!); Conc. $\\text{HNO}_3 \\to$ **Picric acid** (2,4,6-trinitrophenol; better yield via sulfonation first). Phenol $+ \\text{Zn dust}/\\Delta \\to$ Benzene. Neutral $\\text{FeCl}_3$ gives violet colouration.'
          ]
        },
        {
          heading: '4. Named Reactions of Phenols',
          points: [
            'Kolbe-Schmitt Reaction: Sodium phenoxide ($\\text{PhONa}$) $+ \\text{CO}_2$ ($400\\text{ K}, 4\\text{-}7\\text{ atm}$), then $\\text{H}^+ \\to$ **Salicylic acid** ($o$-hydroxybenzoic acid). Electrophile is neutral $\\text{CO}_2$.',
            'Reimer-Tiemann Reaction: Phenol $+ \\text{CHCl}_3 + \\text{aq. NaOH} \\xrightarrow{\\text{H}^+}$ **Salicylaldehyde** ($o$-major due to chelation, $p$-minor). Electrophile is neutral singlet **dichlorocarbene ($:\\text{CCl}_2$)**! Replacing $\\text{CHCl}_3$ with $\\text{CCl}_4/\\text{NaOH}$ yields **Salicylic acid**.',
            'Aspirin & Oil of Wintergreen: Salicylic acid $+ \\text{Ac}_2\\text{O}/\\text{H}^+ \\to$ **Aspirin** (acetylsalicylic acid); Salicylic acid $+ \\text{MeOH}/\\text{H}^+ \\to$ Methyl salicylate (oil of wintergreen).',
            'Fries Rearrangement: Phenyl acetate $+ \\text{anhyd. AlCl}_3 \\to o$-hydroxyacetophenone (favoured at high temp) + $p$-hydroxyacetophenone (favoured at low temp). Oxidation of phenol with $\\text{Na}_2\\text{Cr}_2\\text{O}_7/\\text{H}_2\\text{SO}_4$ gives $p$-benzoquinone.'
          ]
        },
        {
          heading: '5. Ethers: Williamson Synthesis & HI Cleavage Rules',
          points: [
            'Williamson Synthesis: $\\text{R-O}^-\\text{Na}^+ + \\text{R\'-X} \\xrightarrow{S_N 2} \\text{R-O-R\'} + \\text{NaX}$. Substrate $\\text{R\'-X}$ MUST be **$1^\\circ$ or Methyl**! If $\\text{R\'-X}$ is $3^\\circ$, strong alkoxide causes **$E2$ elimination** (gives alkene instead of ether!). Also aryl/vinyl halides FAIL.',
            'Classic Williamson Example: To prepare $t$-butyl methyl ether, ALWAYS react $(\\text{CH}_3)_3\\text{C-O}^-\\text{Na}^+ + \\text{CH}_3\\text{I}$ (NOT $\\text{CH}_3\\text{O}^-\\text{Na}^+ + t\\text{-BuBr}$, which gives isobutylene!).',
            'Cleavage of Ethers by $\\text{HI}$ (or $\\text{HBr}$, reactivity $\\text{HI} > \\text{HBr} > \\text{HCl}$): Protonated ether $\\text{R-O}^+\\text{H-R\'}$ is attacked by $\\text{I}^-$.',
            'Case A (Both $1^\\circ/2^\\circ$ alkyl): Proceeds via **$S_N 2$** — $\\text{I}^-$ attacks the **SMALLER** (less hindered) alkyl group! E.g. $\\text{CH}_3\\text{OCH}_2\\text{CH}_3 + \\text{HI} \\to \\text{CH}_3\\text{I} + \\text{CH}_3\\text{CH}_2\\text{OH}$.',
            'Case B (One group is $3^\\circ$, Benzyl, or Allyl): Proceeds via **$S_N 1$** — $\\text{I}^-$ goes to the **$3^\\circ$ / Benzyl / Allyl** group! Case C (Alkyl Aryl Ether like Anisole $\\text{Ph-O-R}$): $\\text{Ph-O}$ bond has partial double-bond character → ALWAYS breaks $\\text{O-R}$ to give **Phenol + $\\text{R-I}$** (NEVER $\\text{Ph-I}$!).'
          ]
        }
      ],
      formulas: [
        { name: 'Grignard Alcohol Synthesis', expr: '$\\text{HCHO} \\to 1^\\circ\\text{OH} \\quad | \\quad \\text{RCHO} \\to 2^\\circ\\text{OH} \\quad | \\quad \\text{RCOR\'} \\to 3^\\circ\\text{OH}$' },
        { name: 'Lucas Test Reactivity', expr: '$\\text{Benzyl/Allyl}/3^\\circ\\text{ (Instant)} > 2^\\circ\\text{ (5 min)} > 1^\\circ\\text{ (No turbidity at RT)}$' },
        { name: 'Copper Dehydration/Dehydrogenation ($573\\text{ K}$)', expr: '$1^\\circ\\text{OH} \\to \\text{RCHO} \\; | \\; 2^\\circ\\text{OH} \\to \\text{Ketone} \\; | \\; 3^\\circ\\text{OH} \\to \\text{Alkene}$' },
        { name: 'Cumene Process', expr: '$\\text{Ph-CH(CH}_3)_2 \\xrightarrow{\\text{1. O}_2,\\;\\text{2. H}_3\\text{O}^+} \\text{PhOH} + \\text{CH}_3\\text{COCH}_3$' },
        { name: 'Kolbe-Schmitt Reaction', expr: '$\\text{PhONa} + \\text{CO}_2 \\xrightarrow{400\\text{ K},\\,4\\text{-}7\\text{ atm},\\;\\text{H}^+} o\\text{-HO-C}_6\\text{H}_4\\text{-COOH}$' },
        { name: 'Reimer-Tiemann Reaction', expr: '$\\text{PhOH} + \\text{CHCl}_3 + \\text{NaOH} \\xrightarrow{\\text{H}^+} o\\text{-HO-C}_6\\text{H}_4\\text{-CHO}\\;(E^+ = \\text{ :CCl}_2)$' },
        { name: 'Williamson Synthesis Rule', expr: '$3^\\circ\\text{RO}^-\\text{Na}^+ + 1^\\circ\\text{R\'X} \\xrightarrow{S_N 2} \\text{Ether} \\quad (3^\\circ\\text{RX} \\xrightarrow{E2} \\text{Alkene!})$' },
        { name: 'HI Cleavage ($S_N 2$ vs $S_N 1$)', expr: '$1^\\circ/2^\\circ \\text{ (Smaller gets I)} \\; | \\; 3^\\circ/\\text{Benzyl (}3^\\circ\\text{ gets I)} \\; | \\; \\text{PhOR} \\to \\text{PhOH} + \\text{RI}$' },
        { name: 'Phenol Bromination Medium', expr: '$\\text{Br}_2/\\text{H}_2\\text{O} \\to 2,4,6\\text{-Tribromophenol} \\; | \\; \\text{Br}_2/\\text{CS}_2 \\to p\\text{-Bromophenol}$' }
      ],
      tricks: [
        'Star Trick: RBC Victor Meyer Code — Remember blood cells **R-B-C**: $1^\\circ$ alcohol = **R**ed, $2^\\circ$ = **B**lue, $3^\\circ$ = **C**olourless!',
        'Star Trick: Williamson Bulky-Alkoxide Mantra — Always put the bulky ($3^\\circ$/aryl) group on Oxygen ($\\text{RO}^-$) and keep the Halogen on the smallest $1^\\circ$ / methyl group!',
        'Star Trick: HI Ether Cleavage 3-Step Filter — (1) See $\\text{Ph-O-R}$? Always cut to $\\text{PhOH} + \\text{RI}$. (2) See $3^\\circ$, benzyl, or allyl? Give $\\text{I}$ to it ($S_N 1$). (3) Only $1^\\circ/2^\\circ$? Give $\\text{I}$ to the smaller group ($S_N 2$)!',
        'Star Trick: Selective Oxidants — Need aldehyde from $1^\\circ$ alcohol? Use **PCC**; have both allylic and saturated $-\\text{OH}$ in one molecule? **$\\text{MnO}_2$** oxidizes ONLY the allylic/benzylic one!'
      ],
      pyqFocus: [
        'Anisole ($\\text{PhOCH}_3$) + $\\text{HI}$ ALWAYS gives phenol + $\\text{CH}_3\\text{I}$ (never iodobenzene + methanol); similarly $t$-butyl methyl ether + $\\text{HI}$ gives $t$-butyl iodide + methanol.',
        'Reimer-Tiemann intermediate is neutral singlet dichlorocarbene ($:\\text{CCl}_2$, $6e^-$), NOT a carbocation; with $p$-cresol it also yields a cyclohexadienone side-product.',
        '$o$-Nitrophenol vs $p$-nitrophenol separation by steam distillation & acidity comparison (intramolecular vs intermolecular H-bonding).'
      ]
    },
    hi: {
      title: 'ऐल्कोहॉल, फीनॉल और ईथर (Alcohols, Phenols & Ethers)',
      tagline: 'ल्यूकास व विक्टर मेयर परीक्षण, PCC बनाम K2Cr2O7, राइमर-टीमान, कोल्बे-श्मिट, विलियमसन व HI ईथर विदलन।',
      topics: [
        {
          heading: '1. ऐल्कोहॉल का निर्माण और पहचान परीक्षण',
          points: [
            'कार्बोनिल अपचयन: $\\text{NaBH}_4$ (मृदु) केवल ऐल्डिहाइड, कीटोन व अम्ल क्लोराइड का अपचयन करता है; $\\text{LiAlH}_4$ (प्रबल) सभी कार्बोनिल (अम्ल, एस्टर, ऐमाइड, नाइट्राइल सहित) का अपचयन करता है। दोनों विलगित $\\text{C}=\\text{C}$ को नहीं छूते!',
            'ग्रिग्नार्ड विधि: $\\text{RMgX} + \\text{HCHO} \\to 1^\\circ$ ऐल्कोहॉल; $+ \\text{R\'CHO} \\to 2^\\circ$; $+ \\text{R\'COR\'\'} \\to 3^\\circ$; $+ \\text{एथिलीन ऑक्साइड} \\to 1^\\circ$ ऐल्कोहॉल (2 कार्बन बढ़ते हैं)।',
            'ल्यूकास परीक्षण (सांद्र $\\text{HCl} + \\text{निर्जल ZnCl}_2$, $S_N 1$): $3^\\circ$ / ऐलिलिक / बेंजिलिक ऐल्कोहॉल **तुरंत धुंधलापन** देते हैं; $2^\\circ$ में $5\\text{ मिनट}$ लगते हैं; $1^\\circ$ कमरे के ताप पर कोई धुंधलापन नहीं देता।',
            'विक्टर मेयर परीक्षण ($\\text{P}+\\text{I}_2 \\to \\text{AgNO}_2 \\to \\text{HNO}_2 \\to \\text{NaOH}$): $1^\\circ \\to$ **लाल** (नाइट्रोलिक अम्ल); $2^\\circ \\to$ **नीला** (स्यूडोनाइट्रोल); $3^\\circ \\to$ **रंगहीन**।',
            'आयोडोफॉर्म परीक्षण ($\\text{I}_2/\\text{NaOH}$): $\\text{CH}_3\\text{CH(OH)}-$ समूह वाले ऐल्कोहॉल (एथेनॉल, प्रोपेन-2-ऑल) पीला $\\text{CHI}_3$ अवक्षेप देते हैं; मेथेनॉल व प्रोपेन-1-ऑल फेल!'
          ]
        },
        {
          heading: '2. ऐल्कोहॉल का ऑक्सीकरण, निर्जलीकरण और पिनाकॉल पुनर्विन्यास',
          points: [
            'नियंत्रित ऑक्सीकरण (ऐल्डिहाइड पर रुकता है): **PCC** ($\\text{CH}_2\\text{Cl}_2$ में), **PDC**, या **तप्त Cu ($573\\text{ K}$)** ($1^\\circ \\to \\text{RCHO}$, $2^\\circ \\to \\text{कीटोन}$, $3^\\circ \\to \\text{एल्कीन}$ निर्जलीकरण से!)।',
            'प्रबल ऑक्सीकरण: $\\text{KMnO}_4$, $\\text{K}_2\\text{Cr}_2\\text{O}_7/\\text{H}^+$, जोन्स अभिकर्मक ($\\text{CrO}_3/\\text{H}_2\\text{SO}_4$) $1^\\circ$ को $\\text{RCOOH}$ में बदलते हैं। **सक्रिय $\\text{MnO}_2$** केवल ऐलिलिक व बेंजिलिक ऐल्कोहॉल का ऑक्सीकरण करता है!',
            'अम्लीय निर्जलीकरण ($\\text{सांद्र H}_2\\text{SO}_4,\\, 443\\text{ K}$): सुगमता क्रम $3^\\circ > 2^\\circ > 1^\\circ$; $413\\text{ K}$ पर अतिरिक्त एथेनॉल से डाइएथिल ईथर बनता है।',
            'पिनाकॉल-पिनाकोलोन पुनर्विन्यास: विसिनल डाइऑल $+ \\text{H}^+$ से अधिक स्थायी कार्बधनायन व 1,2-शिफ्ट द्वारा कीटोन। प्रवासन प्रवृत्ति: $\\text{H} > \\text{Ph (EDG-ऐरिल)} > 3^\\circ > 2^\\circ > 1^\\circ$। $\\text{HIO}_4$ विसिनल डाइऑल को तोड़कर कार्बोनिल बनाता है।'
          ]
        },
        {
          heading: '3. फीनॉल: निर्माण, अम्लता और इलेक्ट्रॉनस्नेही प्रतिस्थापन',
          points: [
            'औद्योगिक क्यूमीन प्रक्रम: क्यूमीन (आइसोप्रोपिलबेंजीन) $\\xrightarrow{\\text{O}_2}$ क्यूमीन हाइड्रोपरॉक्साइड $\\xrightarrow{\\text{H}_3\\text{O}^+}$ **फीनॉल + एसीटोन** (NTA का सुपर-फेवरेट!)। डाइएज़ोनियम लवण $+ \\text{गर्म H}_2\\text{O}$ व डाउ प्रक्रम से भी बनता है।',
            'अम्लता व H-बंध: फीनॉक्साइड आयन के अनुनाद से फीनॉल ($pK_a \\approx 10$) ऐल्कोहॉल ($pK_a \\approx 16$) से अधिक अम्लीय हैं। क्रम: $p$-नाइट्रोफीनॉल $> o$-नाइट्रोफीनॉल (अंतरा-अणुक H-बंध के कारण कम अम्लीय पर **भाप-वाष्पशील**!) $> m$-नाइट्रोफीनॉल $>$ फीनॉल $>$ क्रीसॉल।',
            'ब्रोमीनीकरण वरणात्मकता: फीनॉल $+ \\text{Br}_2/\\text{H}_2\\text{O} \\to$ **2,4,6-ट्राइब्रोमोफीनॉल** (सफेद अवक्षेप); फीनॉल $+ \\text{Br}_2/\\text{CS}_2$ ($273\\text{ K}$) $\\to$ **$p$-ब्रोमोफीनॉल** (मुख्य)।',
            'नाइट्रीकरण: तनु $\\text{HNO}_3 \\to o + p$-नाइट्रोफीनॉल (**भाप आसवन** से पृथक!); सांद्र $\\text{HNO}_3 \\to$ **पिक्रिक अम्ल**। फीनॉल $+ \\text{Zn चूर्ण}/\\Delta \\to$ बेंजीन। उदासीन $\\text{FeCl}_3$ के साथ बैंगनी रंग देता है।'
          ]
        },
        {
          heading: '4. फीनॉल की प्रमुख नेम रिएक्शन्स',
          points: [
            'कोल्बे-श्मिट अभिक्रिया: सोडियम फीनॉक्साइड ($\\text{PhONa}$) $+ \\text{CO}_2$ ($400\\text{ K}, 4\\text{-}7\\text{ atm}$), फिर $\\text{H}^+ \\to$ **सैलिसिलिक अम्ल** ($o$-हाइड्रॉक्सीबेंजोइक अम्ल)। यहाँ इलेक्ट्रॉनस्नेही उदासीन $\\text{CO}_2$ है।',
            'राइमर-टीमान अभिक्रिया: फीनॉल $+ \\text{CHCl}_3 + \\text{जलीय NaOH} \\xrightarrow{\\text{H}^+}$ **सैलिसिलैल्डिहाइड** ($o$-मुख्य)। इलेक्ट्रॉनस्नेही उदासीन सिंगलेट **डाइक्लोरोकार्बीन ($:\\text{CCl}_2$)** है! $\\text{CHCl}_3$ की जगह $\\text{CCl}_4/\\text{NaOH}$ लेने पर **सैलिसिलिक अम्ल** बनता है।',
            'एस्पिरिन व विंटरग्रीन तेल: सैलिसिलिक अम्ल $+ \\text{Ac}_2\\text{O}/\\text{H}^+ \\to$ **एस्पिरिन**; $+ \\text{MeOH}/\\text{H}^+ \\to$ मेथिल सैलिसिलेट (ऑयल ऑफ विंटरग्रीन)।',
            'फ्रीज़ पुनर्विन्यास: फेनिल एसीटेट $+ \\text{निर्जल AlCl}_3 \\to o/p$-हाइड्रॉक्सीएसीटोफीनोन। $\\text{Na}_2\\text{Cr}_2\\text{O}_7/\\text{H}_2\\text{SO}_4$ से फीनॉल का ऑक्सीकरण $p$-बेंजोक्विनोन देता है।'
          ]
        },
        {
          heading: '5. ईथर: विलियमसन संश्लेषण और HI विदलन नियम',
          points: [
            'विलियमसन संश्लेषण: $\\text{R-O}^-\\text{Na}^+ + \\text{R\'-X} \\xrightarrow{S_N 2} \\text{R-O-R\'} + \\text{NaX}$। हैलाइड $\\text{R\'-X}$ अनिवार्यतः **$1^\\circ$ या मेथिल** होना चाहिए! $3^\\circ$ हैलाइड लेने पर प्रबल ऐल्कॉक्साइड $E2$ विलोपन से एल्कीन बना देता है! ऐरिल/वाइनिल हैलाइड भी असफल।',
            'प्रसिद्ध उदाहरण: $t$-ब्यूटिल मेथिल ईथर बनाने हेतु हमेशा $(\\text{CH}_3)_3\\text{C-O}^-\\text{Na}^+ + \\text{CH}_3\\text{I}$ लें ($\\text{CH}_3\\text{O}^- + t\\text{-BuBr}$ से आइसोब्यूटिलीन बनता है!)।',
            '$\\text{HI}$ द्वारा ईथर विदलन (क्रियाशीलता $\\text{HI} > \\text{HBr} > \\text{HCl}$): पहले प्रोटॉनीकृत ईथर $\\text{R-O}^+\\text{H-R\'}$ बनता है।',
            'स्थिति A (दोनों $1^\\circ/2^\\circ$ ऐल्किल): **$S_N 2$** क्रियाविधि — $\\text{I}^-$ **छोटे** (कम बाधित) ऐल्किल समूह पर जाता है! जैसे $\\text{CH}_3\\text{OCH}_2\\text{CH}_3 + \\text{HI} \\to \\text{CH}_3\\text{I} + \\text{CH}_3\\text{CH}_2\\text{OH}$।',
            'स्थिति B (एक समूह $3^\\circ$, बेंजिल या ऐलिल): **$S_N 1$** क्रियाविधि — $\\text{I}^-$ **$3^\\circ$/बेंजिल/ऐलिल** समूह पर जाता है! स्थिति C (ऐनिसोल $\\text{Ph-O-R}$): $\\text{Ph-O}$ में आंशिक द्विबंध के कारण हमेशा **फीनॉल + $\\text{R-I}$** बनता है (कभी $\\text{Ph-I}$ नहीं!)।'
          ]
        }
      ],
      formulas: [
        { name: 'ग्रिग्नार्ड ऐल्कोहॉल संश्लेषण', expr: '$\\text{HCHO} \\to 1^\\circ\\text{OH} \\quad | \\quad \\text{RCHO} \\to 2^\\circ\\text{OH} \\quad | \\quad \\text{RCOR\'} \\to 3^\\circ\\text{OH}$' },
        { name: 'ल्यूकास परीक्षण क्रियाशीलता', expr: '$\\text{बेंजिल/ऐलिल}/3^\\circ\\text{ (तुरंत)} > 2^\\circ\\text{ (5 मिनट)} > 1^\\circ\\text{ (RT पर नहीं)}$' },
        { name: 'कॉपर द्वारा विहाइड्रोजनीकरण ($573\\text{ K}$)', expr: '$1^\\circ\\text{OH} \\to \\text{RCHO} \\; | \\; 2^\\circ\\text{OH} \\to \\text{कीटोन} \\; | \\; 3^\\circ\\text{OH} \\to \\text{एल्कीन}$' },
        { name: 'क्यूमीन प्रक्रम', expr: '$\\text{Ph-CH(CH}_3)_2 \\xrightarrow{\\text{1. O}_2,\\;\\text{2. H}_3\\text{O}^+} \\text{PhOH} + \\text{CH}_3\\text{COCH}_3$' },
        { name: 'कोल्बे-श्मिट अभिक्रिया', expr: '$\\text{PhONa} + \\text{CO}_2 \\xrightarrow{400\\text{ K},\\,4\\text{-}7\\text{ atm},\\;\\text{H}^+} o\\text{-HO-C}_6\\text{H}_4\\text{-COOH}$' },
        { name: 'राइमर-टीमान अभिक्रिया', expr: '$\\text{PhOH} + \\text{CHCl}_3 + \\text{NaOH} \\xrightarrow{\\text{H}^+} o\\text{-HO-C}_6\\text{H}_4\\text{-CHO}\\;(E^+ = \\text{ :CCl}_2)$' },
        { name: 'विलियमसन संश्लेषण नियम', expr: '$3^\\circ\\text{RO}^-\\text{Na}^+ + 1^\\circ\\text{R\'X} \\xrightarrow{S_N 2} \\text{ईथर} \\quad (3^\\circ\\text{RX} \\xrightarrow{E2} \\text{एल्कीन!})$' },
        { name: 'HI विदलन ($S_N 2$ बनाम $S_N 1$)', expr: '$1^\\circ/2^\\circ \\text{ (छोटे पर I)} \\; | \\; 3^\\circ/\\text{बेंजिल (}3^\\circ\\text{ पर I)} \\; | \\; \\text{PhOR} \\to \\text{PhOH} + \\text{RI}$' },
        { name: 'फीनॉल ब्रोमीनीकरण माध्यम', expr: '$\\text{Br}_2/\\text{H}_2\\text{O} \\to 2,4,6\\text{-ट्राइब्रोमोफीनॉल} \\; | \\; \\text{Br}_2/\\text{CS}_2 \\to p\\text{-ब्रोमोफीनॉल}$' }
      ],
      tricks: [
        'स्टार ट्रिक: RBC विक्टर मेयर कोड — रक्त कणिका **R-B-C** याद रखें: $1^\\circ$ = **R**ed (लाल), $2^\\circ$ = **B**lue (नीला), $3^\\circ$ = **C**olourless (रंगहीन)!',
        'स्टार ट्रिक: विलियमसन भारी-ऐल्कॉक्साइड मंत्र — भारी ($3^\\circ$/ऐरिल) समूह हमेशा ऑक्सीजन ($\\text{RO}^-$) पर रखें और हैलोजन सबसे छोटे $1^\\circ$/मेथिल समूह पर!',
        'स्टार ट्रिक: HI ईथर विदलन 3-स्टेप फिल्टर — (1) $\\text{Ph-O-R}$ दिखे? हमेशा $\\text{PhOH} + \\text{RI}$। (2) $3^\\circ$, बेंजिल या ऐलिल दिखे? उसे $\\text{I}$ दें ($S_N 1$)। (3) केवल $1^\\circ/2^\\circ$ हों? छोटे समूह को $\\text{I}$ दें ($S_N 2$)!',
        'स्टार ट्रिक: वरणात्मक ऑक्सीकारक — $1^\\circ$ ऐल्कोहॉल से ऐल्डिहाइड चाहिए तो **PCC**; केवल ऐलिलिक/बेंजिलिक $-\\text{OH}$ का ऑक्सीकरण करना हो तो **$\\text{MnO}_2$**!'
      ],
      pyqFocus: [
        'ऐनिसोल ($\\text{PhOCH}_3$) + $\\text{HI}$ से हमेशा फीनॉल + $\\text{CH}_3\\text{I}$ बनता है (कभी आयोडोबेंजीन नहीं); $t$-ब्यूटिल मेथिल ईथर + $\\text{HI}$ से $t$-ब्यूटिल आयोडाइड + मेथेनॉल।',
        'राइमर-टीमान का मध्यवर्ती उदासीन सिंगलेट डाइक्लोरोकार्बीन ($:\\text{CCl}_2$, $6e^-$) है, कार्बधनायन नहीं।',
        '$o$-नाइट्रोफीनॉल बनाम $p$-नाइट्रोफीनॉल का भाप आसवन से पृथक्करण और अम्लता क्रम (अंतरा-अणुक बनाम अंतराण्विक H-बंध)।'
      ]
    }
  },

  // =========================================================================
  // 5. Aldehydes, Ketones & Carboxylic Acids
  // =========================================================================
  {
    chapterId: 'chem-carbonyls',
    subject: 'chemistry',
    weight: 1,
    readTime: '9 min',
    teacherStyle: 'Manzil 2027 · Organic Chem (RA Sir / Rohit Agarwal style)',
    youtubeQuery: 'Manzil 2027 Aldehydes Ketones Carboxylic Acids JEE Wallah',
    diagrams: [],
    en: {
      title: 'Aldehydes, Ketones & Carboxylic Acids',
      tagline: 'The heaviest reaction hub of Organic Chemistry — Aldol, Cannizzaro, Haloform, HVZ, Tollens/Fehling & all named preparations.',
      topics: [
        {
          heading: '1. Named Preparations of Aldehydes & Ketones',
          points: [
            'Rosenmund Reduction: $\\text{RCOCl} + \\text{H}_2 \\xrightarrow{\\text{Pd/BaSO}_4,\\;\\text{S/quinoline}} \\text{RCHO}$ (catalyst poisoned to stop at aldehyde; cannot make $\\text{HCHO}$ since $\\text{HCOCl}$ is unstable!).',
            'Stephen Reduction & DIBAL-H: $\\text{R-CN} + \\text{SnCl}_2/\\text{HCl} \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{RCHO}$. **DIBAL-H** (diisobutylaluminium hydride, $-78^\\circ\\text{C}$) selectively reduces nitriles AND esters to aldehydes without touching $\\text{C}=\\text{C}$!',
            'Aromatic Aldehydes: **Etard Reaction** ($\\text{PhCH}_3 + \\text{CrO}_2\\text{Cl}_2/\\text{CS}_2 \\to$ brown chromium complex $\\xrightarrow{\\text{H}_3\\text{O}^+} \\text{PhCHO}$); **Gattermann-Koch** ($\\text{C}_6\\text{H}_6 + \\text{CO} + \\text{HCl} \\xrightarrow{\\text{AlCl}_3/\\text{CuCl}} \\text{PhCHO}$); side-chain chlorination ($\\text{PhCH}_3 + \\text{Cl}_2/h\\nu \\to \\text{PhCHCl}_2 \\xrightarrow{\\text{H}_2\\text{O}} \\text{PhCHO}$).',
            'Ketones: Dialkylcadmium ($2\\text{RCOCl} + \\text{R\'}_2\\text{Cd} \\to 2\\text{RCOR\'}$ — stops at ketone, unlike $\\text{RMgX}$ which over-adds to $3^\\circ$ alcohol!); Nitrile $+ \\text{RMgX} \\xrightarrow{\\text{H}_3\\text{O}^+}$ Ketone; Friedel-Crafts Acylation.'
          ]
        },
        {
          heading: '2. Nucleophilic Addition (NAR) & Deoxygenation Reductions',
          points: [
            'NAR Reactivity Order: $\\text{HCHO} > \\text{RCHO} > \\text{ArCHO} > \\text{RCOR} > \\text{ArCOR} > \\text{Ar}_2\\text{CO}$. Aldehydes beat ketones on BOTH steric (less crowding) and electronic (less $+I/+M$) grounds!',
            'Key Adducts: $\\text{HCN}/\\text{base} \\to$ cyanohydrin; $\\text{NaHSO}_3 \\to$ crystalline bisulfite adduct (aldehydes & methyl ketones ONLY; useful for purification); $\\text{ROH}/\\text{dry HCl} \\to$ hemiacetal/acetal (ketones use ethylene glycol to form cyclic ketal); $\\text{NH}_2\\text{-Z}$ derivatives (oxime, hydrazone, semicarbazone, **2,4-DNP** yellow/orange/red ppt) require optimum **pH $3.5\\text{-}4.5$**!',
            'Clemmensen Reduction ($\\text{C}=\\text{O} \\to \\text{CH}_2$): $\\text{Zn-Hg} / \\text{conc. HCl}$ (strongly ACIDIC — avoid if molecule has acid-sensitive $-\\text{OH}$, alkene, or acetal!).',
            'Wolff-Kishner Reduction ($\\text{C}=\\text{O} \\to \\text{CH}_2$): $\\text{NH}_2\\text{NH}_2,\\;\\text{KOH} / \\text{ethylene glycol},\\,\\Delta$ (strongly BASIC — avoid if molecule has base-sensitive $-\\text{X}$ or ester!). **Red P + HI** reduces almost any oxygen-containing carbonyl/acid/alcohol straight to alkane.'
          ]
        },
        {
          heading: '3. Aldol, Cannizzaro, Haloform & Perkin Reactions',
          points: [
            'Aldol Condensation: Carbonyls WITH $\\alpha$-H + dil. $\\text{NaOH}$ $\\to \\beta$-hydroxy carbonyl (aldol/ketol) $\\xrightarrow{\\Delta}$ $\\alpha,\\beta$-unsaturated carbonyl (via $E1cb$). Crossed Aldol between two $\\alpha$-H carbonyls gives 4 products; **Intramolecular Aldol** of 1,6- or 1,7-dicarbonyls forms stable 5- or 6-membered cyclic enones!',
            'Cannizzaro Reaction: Aldehydes with **NO $\\alpha$-H** ($\\text{HCHO}, \\text{PhCHO}, (\\text{CH}_3)_3\\text{CCHO}$) + conc. $50\\%\\,\\text{NaOH}$ undergo disproportionation $\\to$ $1^\\circ$ alcohol + carboxylate salt (RDS = hydride transfer!). In **Crossed Cannizzaro** with $\\text{HCHO}$, $\\text{HCHO}$ is ALWAYS oxidized to $\\text{HCOO}^-$ while the other aldehyde is reduced to alcohol! (Intramolecular: glyoxal $\\to$ glycolate).',
            'Haloform Reaction ($\\text{X}_2/\\text{NaOH}$ or $\\text{NaOX}$): Positive for $\\text{CH}_3\\text{CO}-$ (acetaldehyde, methyl ketones) and $\\text{CH}_3\\text{CH(OH)}-$ (ethanol, 2-alkanols) $\\to \\text{CHX}_3$ ($\\text{CHI}_3$ yellow ppt) + $\\text{RCOONa}$ (1 C less!). Note: $\\text{CH}_3\\text{COCl}, \\text{CH}_3\\text{COOH}, \\text{CH}_3\\text{COOR}, \\text{CH}_3\\text{CONH}_2$ FAIL haloform!',
            'Perkin Reaction: $\\text{PhCHO} + (\\text{CH}_3\\text{CO})_2\\text{O} \\xrightarrow{\\text{CH}_3\\text{COONa},\\,\\Delta} \\text{PhCH}=\\text{CHCOOH}$ (Cinnamic acid). **Benzoin Condensation**: $2\\text{PhCHO} \\xrightarrow{\\text{alc. KCN}} \\text{PhCH(OH)COPh}$.'
          ]
        },
        {
          heading: '4. Distinction Tests: Tollens\', Fehling\'s & Schiff\'s',
          points: [
            'Tollens\' Test ($[\\text{Ag(NH}_3)_2]^+$ in $\\text{NH}_4\\text{OH}$): Forms shiny **Silver Mirror** ($\\text{Ag}\\downarrow$). Positive for ALL aldehydes (both aliphatic AND aromatic $\\text{PhCHO}$!), plus **formic acid ($\\text{HCOOH}$)**, $\\alpha$-hydroxy ketones (like fructose/benzoin), and hemiacetals. Simple ketones FAIL!',
            'Fehling\'s Test ($\\text{CuSO}_4$ + Rochelle salt $\\text{Na-K tartrate}$ in $\\text{NaOH}$): Gives **brick-red $\\text{Cu}_2\\text{O}$ ppt**. Positive ONLY for **aliphatic aldehydes** (and $\\text{HCOOH}$). **Aromatic aldehydes ($\\text{PhCHO}$) FAIL Fehling\'s test!** (Same for Benedict\'s reagent).',
            'Schiff\'s Reagent (magenta dye decolourized by $\\text{SO}_2$): Pink colour restored rapidly by aldehydes, not by ketones (also failed by glucose due to cyclic hemiacetal!).'
          ]
        },
        {
          heading: '5. Carboxylic Acids & Acid Derivatives',
          points: [
            'Acidity Order: $\\text{CF}_3\\text{COOH} > \\text{CCl}_3\\text{COOH} > \\text{O}_2\\text{NCH}_2\\text{COOH} > \\text{NCCH}_2\\text{COOH} > \\text{FCH}_2\\text{COOH} > \\text{ClCH}_2\\text{COOH} > \\text{HCOOH} > \\text{PhCOOH} > \\text{CH}_3\\text{COOH}$. (Formic acid is stronger than benzoic & acetic!).',
            'HVZ Reaction (Hell-Volhard-Zelinsky): $\\text{RCH}_2\\text{COOH} + \\text{X}_2\\,(\\text{Cl}_2/\\text{Br}_2) \\xrightarrow{\\text{Red P},\\;\\text{H}_2\\text{O}} \\text{RCH(X)COOH}$ ($\\alpha$-halo acid). Requires at least ONE $\\alpha$-H ($\\text{HCOOH}, \\text{PhCOOH}, (\\text{CH}_3)_3\\text{CCOOH}$ FAIL!).',
            'Thermal Decarboxylation: $\\beta$-keto acids ($\\text{RCOCH}_2\\text{COOH}$) and gem-dicarboxylic acids (malonic acid) lose $\\text{CO}_2$ on mild heating via a 6-membered cyclic TS! Heating dicarboxylic acids: Oxalic/Malonic $\\to$ decarboxylation; Succinic/Glutaric $\\to$ cyclic anhydride; Adipic/Pimelic $\\to$ cyclic ketone (Blanc\'s rule).',
            'Fischer Esterification: $\\text{RCOOH} + \\text{R\'OH} \\xrightleftharpoons{\\text{H}^+} \\text{RCOOR\'} + \\text{H}_2\\text{O}$ ($\\text{O}^{18}$ labelling proves $\\text{C-OH}$ bond of acid and $\\text{O-H}$ bond of alcohol cleave!).',
            'Acid Derivative Reactivity ($S_N\\text{Ac}$): $\\text{RCOCl} > (\\text{RCO})_2\\text{O} > \\text{RCOOR\'} > \\text{RCONH}_2$ (better leaving group = higher reactivity!).'
          ]
        }
      ],
      formulas: [
        { name: 'Rosenmund & Stephen', expr: '$\\text{RCOCl} \\xrightarrow{\\text{H}_2/\\text{Pd-BaSO}_4} \\text{RCHO} \\quad | \\quad \\text{RCN} \\xrightarrow{\\text{SnCl}_2/\\text{HCl},\\;\\text{H}_3\\text{O}^+} \\text{RCHO}$' },
        { name: 'Etard & Gattermann-Koch', expr: '$\\text{PhCH}_3 \\xrightarrow{\\text{CrO}_2\\text{Cl}_2} \\text{PhCHO} \\quad | \\quad \\text{C}_6\\text{H}_6 + \\text{CO}/\\text{HCl} \\xrightarrow{\\text{AlCl}_3} \\text{PhCHO}$' },
        { name: 'NAR Reactivity Order', expr: '$\\text{HCHO} > \\text{RCHO} > \\text{ArCHO} > \\text{RCOR} > \\text{ArCOR} > \\text{Ar}_2\\text{CO}$' },
        { name: 'Clemmensen vs Wolff-Kishner', expr: '$>\\text{C}=\\text{O} \\xrightarrow{\\text{Zn-Hg/HCl (Acidic) or NH}_2\\text{NH}_2/\\text{KOH (Basic)}} >\\text{CH}_2$' },
        { name: 'Aldol Condensation', expr: '$2\\text{RCH}_2\\text{CHO} \\xrightarrow{\\text{dil. NaOH},\\;\\Delta} \\text{RCH}_2\\text{CH}=\\text{C(R)CHO} + \\text{H}_2\\text{O}$' },
        { name: 'Crossed Cannizzaro ($\\text{HCHO}$ Rule)', expr: '$\\text{PhCHO} + \\text{HCHO} \\xrightarrow{50\\%\\,\\text{NaOH}} \\text{PhCH}_2\\text{OH} + \\text{HCOONa}$' },
        { name: 'Haloform Reaction', expr: '$\\text{RCOCH}_3 + 3\\text{I}_2 + 4\\text{NaOH} \\to \\text{CHI}_3\\downarrow + \\text{RCOONa} + 3\\text{NaI} + 3\\text{H}_2\\text{O}$' },
        { name: 'HVZ Reaction', expr: '$\\text{RCH}_2\\text{COOH} \\xrightarrow{\\text{1. X}_2/\\text{Red P},\\;\\text{2. H}_2\\text{O}} \\text{RCH(X)COOH}$' },
        { name: 'Thermal Decarboxylation ($\\beta$-Keto Acid)', expr: '$\\text{RCOCH}_2\\text{COOH} \\xrightarrow{\\Delta} \\text{RCOCH}_3 + \\text{CO}_2\\uparrow$' },
        { name: 'Acid Derivative $S_N\\text{Ac}$ Reactivity', expr: '$\\text{RCOCl} > (\\text{RCO})_2\\text{O} > \\text{RCOOR\'} > \\text{RCONH}_2$' }
      ],
      tricks: [
        'Star Trick: Instant Aldol Product — Write one carbonyl as $\\text{C}=\\text{O}$ facing the $\\alpha$-$\\text{H}_2\\text{C}-$ of the second molecule, erase $\\text{H}_2\\text{O}$, and join with a double bond ($\\text{C}=\\text{C}$)! Works for Intramolecular Aldol too!',
        'Star Trick: Tollens vs Fehling Separator — Benzaldehyde ($\\text{PhCHO}$) gives **Silver Mirror** with Tollens\', but **FAILS** Fehling\'s test! Formic acid ($\\text{HCOOH}$) passes BOTH because it hides an aldehyde ($\\text{H-C}(=\\text{O})\\text{OH}$) group!',
        'Star Trick: Crossed Cannizzaro Golden Rule — Whichever aldehyde is MORE electrophilic ($\\text{HCHO}$ is #1!) accepts $\\text{OH}^-$ first and gets OXIDIZED to salt ($\\text{HCOO}^-$); the other gets REDUCED to alcohol!',
        'Star Trick: Clemmensen vs Wolff-Kishner Acid/Base Shield — Molecule has $-\\text{OH}$ or $\\text{C}=\\text{C}$? Use **Wolff-Kishner** (basic). Molecule has $-\\text{Cl}/-\\text{Br}$ or ester? Use **Clemmensen** (acidic)!'
      ],
      pyqFocus: [
        'Intramolecular Aldol of 2,5-hexanedione (forms 3-methylcyclopent-2-enone, 5-ring) and 2,6-heptanedione (forms 3-methylcyclohex-2-enone, 6-ring) — NTA asks this almost every year!',
        'Haloform false positives: Esters/acids/amides like $\\text{CH}_3\\text{COOC}_2\\text{H}_5$ do NOT give iodoform, whereas $\\text{C}_2\\text{H}_5\\text{OH}$ and $\\text{CH}_3\\text{CH(OH)Ph}$ DO!',
        'Optimum pH ($3.5\\text{-}4.5$) for $\\text{NH}_2\\text{-Z}$ reaction (too acidic protonates $\\text{NH}_2\\text{-Z}$, too basic fails to protonate $\\text{C}=\\text{O}$) and semicarbazide attacking via the non-amide $-\\text{NH}_2$!'
      ]
    },
    hi: {
      title: 'ऐल्डिहाइड, कीटोन और कार्बोक्सिलिक अम्ल',
      tagline: 'ऑर्गेनिक का सबसे बड़ा अभिक्रिया केंद्र — ऐल्डॉल, कैनिज़ारो, हैलोफॉर्म, HVZ, टॉलेंस/फेलिंग व सभी नेम रिएक्शन्स।',
      topics: [
        {
          heading: '1. ऐल्डिहाइड व कीटोन की प्रमुख निर्माण विधियाँ',
          points: [
            'रोज़ेनमुंड अपचयन: $\\text{RCOCl} + \\text{H}_2 \\xrightarrow{\\text{Pd/BaSO}_4,\\;\\text{S/क्विनोलिन}} \\text{RCHO}$ (उत्प्रेरक विष से ऐल्डिहाइड पर रुकता है; $\\text{HCHO}$ नहीं बन सकता क्योंकि $\\text{HCOCl}$ अस्थायी है!)।',
            'स्टीफन अपचयन व DIBAL-H: $\\text{R-CN} + \\text{SnCl}_2/\\text{HCl} \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{RCHO}$। **DIBAL-H** ($-78^\\circ\\text{C}$) नाइट्राइल और एस्टर दोनों को बिना $\\text{C}=\\text{C}$ छुए ऐल्डिहाइड में बदलता है!',
            'ऐरोमैटिक ऐल्डिहाइड: **इटार्ड अभिक्रिया** ($\\text{PhCH}_3 + \\text{CrO}_2\\text{Cl}_2/\\text{CS}_2 \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{PhCHO}$); **गैटरमान-कॉच** ($\\text{C}_6\\text{H}_6 + \\text{CO} + \\text{HCl} \\xrightarrow{\\text{AlCl}_3/\\text{CuCl}} \\text{PhCHO}$); पार्श्व-श्रृंखला क्लोरीनीकरण ($\\text{PhCHCl}_2 \\xrightarrow{\\text{H}_2\\text{O}} \\text{PhCHO}$)।',
            'कीटोन: डाइऐल्किलकैडमियम ($2\\text{RCOCl} + \\text{R\'}_2\\text{Cd} \\to 2\\text{RCOR\'}$ — ग्रिग्नार्ड की तरह $3^\\circ$ ऐल्कोहॉल तक नहीं जाता!); नाइट्राइल $+ \\text{RMgX} \\xrightarrow{\\text{H}_3\\text{O}^+}$ कीटोन; फ्रीडल-क्राफ्ट ऐसिलीकरण।'
          ]
        },
        {
          heading: '2. नाभिकस्नेही योग (NAR) और अपचयन ($\\text{C}=\\text{O} \\to \\text{CH}_2$)',
          points: [
            'NAR क्रियाशीलता क्रम: $\\text{HCHO} > \\text{RCHO} > \\text{ArCHO} > \\text{RCOR} > \\text{ArCOR} > \\text{Ar}_2\\text{CO}$। त्रिविम बाधा कम होने व इलेक्ट्रॉनिक कारणों से ऐल्डिहाइड कीटोन से अधिक क्रियाशील हैं।',
            'मुख्य योगज: $\\text{HCN}/\\text{क्षार} \\to$ सायनोहाइड्रिन; $\\text{NaHSO}_3 \\to$ क्रिस्टलीय योगज (केवल ऐल्डिहाइड व मेथिल कीटोन); $\\text{ROH}/\\text{शुष्क HCl} \\to$ ऐसिटल/कीटल; $\\text{NH}_2\\text{-Z}$ व्युत्पन्न (ऑक्सिम, हाइड्राज़ोन, **2,4-DNP** पीला/नारंगी/लाल अवक्षेप) हेतु आदर्श **pH $3.5\\text{-}4.5$** आवश्यक!',
            'क्लेमेंसन अपचयन ($\\text{C}=\\text{O} \\to \\text{CH}_2$): $\\text{Zn-Hg} / \\text{सांद्र HCl}$ (प्रबल अम्लीय — अम्ल-संवेदनशील $-\\text{OH}$ या एल्कीन होने पर न लगाएँ!)।',
            'वोल्फ-किश्नर अपचयन ($\\text{C}=\\text{O} \\to \\text{CH}_2$): $\\text{NH}_2\\text{NH}_2,\\;\\text{KOH} / \\text{ग्लाइकॉल},\\,\\Delta$ (प्रबल क्षारीय — क्षार-संवेदनशील $-\\text{X}$ या एस्टर होने पर न लगाएँ!)। **लाल P + HI** लगभग हर कार्बोनिल/अम्ल/ऐल्कोहॉल को सीधे एल्केन बना देता है।'
          ]
        },
        {
          heading: '3. ऐल्डॉल, कैनिज़ारो, हैलोफॉर्म और पर्किन अभिक्रियाएँ',
          points: [
            'ऐल्डॉल संघनन: $\\alpha$-H युक्त कार्बोनिल + तनु $\\text{NaOH} \\to \\beta$-हाइड्रॉक्सी कार्बोनिल $\\xrightarrow{\\Delta}$ $\\alpha,\\beta$-असंतृप्त कार्बोनिल। 1,6- या 1,7-डाइकार्बोनिल में **अंतरा-अणुक ऐल्डॉल** से स्थायी 5 या 6-सदस्यीय वलय बनती है!',
            'कैनिज़ारो अभिक्रिया: **बिना $\\alpha$-H** वाले ऐल्डिहाइड ($\\text{HCHO}, \\text{PhCHO}, (\\text{CH}_3)_3\\text{CCHO}$) + सांद्र $50\\%\\,\\text{NaOH} \\to$ $1^\\circ$ ऐल्कोहॉल + कार्बोक्सिलेट लवण (RDS = हाइड्राइड स्थानांतरण)। **क्रॉस कैनिज़ारो** में $\\text{HCHO}$ हमेशा ऑक्सीकृत होकर $\\text{HCOO}^-$ बनाता है!',
            'हैलोफॉर्म अभिक्रिया ($\\text{X}_2/\\text{NaOH}$): $\\text{CH}_3\\text{CO}-$ (ऐसिटैल्डिहाइड, मेथिल कीटोन) व $\\text{CH}_3\\text{CH(OH)}-$ (एथेनॉल, 2-ऐल्केनॉल) देते हैं $\\to \\text{CHI}_3$ (पीला अवक्षेप) + $\\text{RCOONa}$ ($1$ कार्बन कम!)। ध्यान दें: $\\text{CH}_3\\text{COOH}, \\text{CH}_3\\text{COOR}, \\text{CH}_3\\text{CONH}_2$ हैलोफॉर्म नहीं देते!',
            'पर्किन अभिक्रिया: $\\text{PhCHO} + \\text{Ac}_2\\text{O} \\xrightarrow{\\text{AcONa},\\,\\Delta}$ सिनेमिक अम्ल ($\\text{PhCH}=\\text{CHCOOH}$)। **बेंजोइन संघनन**: $2\\text{PhCHO} \\xrightarrow{\\text{ऐल्को. KCN}} \\text{PhCH(OH)COPh}$।'
          ]
        },
        {
          heading: '4. ऐल्डिहाइड व कीटोन के पहचान परीक्षण',
          points: [
            'टॉलेंस परीक्षण ($[\\text{Ag(NH}_3)_2]^+$): चमकदार **रजत दर्पण** ($\\text{Ag}\\downarrow$) देता है। सभी ऐल्डिहाइड (ऐलिफैटिक व ऐरोमैटिक $\\text{PhCHO}$ दोनों!), **फॉर्मिक अम्ल ($\\text{HCOOH}$)** तथा $\\alpha$-हाइड्रॉक्सी कीटोन पास होते हैं; साधारण कीटोन फेल!',
            'फेलिंग परीक्षण ($\\text{CuSO}_4$ + रोशेल लवण): **ईंट-लाल $\\text{Cu}_2\\text{O}$ अवक्षेप**। केवल **ऐलिफैटिक ऐल्डिहाइड** (व $\\text{HCOOH}$) पास होते हैं। **ऐरोमैटिक ऐल्डिहाइड ($\\text{PhCHO}$) फेलिंग परीक्षण में फेल!**',
            'शिफ अभिकर्मक: ऐल्डिहाइड गुलाबी रंग तुरंत वापस लाते हैं, कीटोन नहीं (चक्रीय संरचना के कारण ग्लूकोज़ भी फेल!)।'
          ]
        },
        {
          heading: '5. कार्बोक्सिलिक अम्ल और अम्ल व्युत्पन्न',
          points: [
            'अम्लता क्रम: $\\text{CF}_3\\text{COOH} > \\text{CCl}_3\\text{COOH} > \\text{O}_2\\text{NCH}_2\\text{COOH} > \\text{NCCH}_2\\text{COOH} > \\text{FCH}_2\\text{COOH} > \\text{ClCH}_2\\text{COOH} > \\text{HCOOH} > \\text{PhCOOH} > \\text{CH}_3\\text{COOH}$। (फॉर्मिक अम्ल बेंजोइक व एसीटिक से प्रबल है!)।',
            'HVZ अभिक्रिया (हेल-वोल्हार्ड-ज़ेलिंस्की): $\\text{RCH}_2\\text{COOH} + \\text{X}_2/\\text{लाल P} \\xrightarrow{\\text{H}_2\\text{O}} \\text{RCH(X)COOH}$ ($\\alpha$-हैलो अम्ल)। कम से कम एक $\\alpha$-H अनिवार्य ($\\text{HCOOH}, \\text{PhCOOH}$ फेल!)।',
            'तापीय विकार्बोक्सिलीकरण: $\\beta$-कीटो अम्ल व जेम-डाइकार्बोक्सिलिक अम्ल (मेलोनिक अम्ल) हल्का गर्म करने पर 6-सदस्यीय चक्रीय संक्रांति अवस्था से $\\text{CO}_2$ त्यागते हैं! (सक्सिनिक/ग्लूटैरिक $\\to$ ऐनहाइड्राइड; ऐडिपिक/पिमेलिक $\\to$ चक्रीय कीटोन)।',
            'फिशर एस्टरीकरण: $\\text{RCOOH} + \\text{R\'OH} \\xrightleftharpoons{\\text{H}^+} \\text{RCOOR\'} + \\text{H}_2\\text{O}$ ($\\text{O}^{18}$ से सिद्ध होता है कि अम्ल का $\\text{C-OH}$ और ऐल्कोहॉल का $\\text{O-H}$ बंध टूटता है!)।',
            'अम्ल व्युत्पन्न क्रियाशीलता ($S_N\\text{Ac}$): $\\text{RCOCl} > (\\text{RCO})_2\\text{O} > \\text{RCOOR\'} > \\text{RCONH}_2$ (बेहतर अवशिष्ट समूह = उच्च क्रियाशीलता)।'
          ]
        }
      ],
      formulas: [
        { name: 'रोज़ेनमुंड व स्टीफन', expr: '$\\text{RCOCl} \\xrightarrow{\\text{H}_2/\\text{Pd-BaSO}_4} \\text{RCHO} \\quad | \\quad \\text{RCN} \\xrightarrow{\\text{SnCl}_2/\\text{HCl},\\;\\text{H}_3\\text{O}^+} \\text{RCHO}$' },
        { name: 'इटार्ड व गैटरमान-कॉच', expr: '$\\text{PhCH}_3 \\xrightarrow{\\text{CrO}_2\\text{Cl}_2} \\text{PhCHO} \\quad | \\quad \\text{C}_6\\text{H}_6 + \\text{CO}/\\text{HCl} \\xrightarrow{\\text{AlCl}_3} \\text{PhCHO}$' },
        { name: 'NAR क्रियाशीलता क्रम', expr: '$\\text{HCHO} > \\text{RCHO} > \\text{ArCHO} > \\text{RCOR} > \\text{ArCOR} > \\text{Ar}_2\\text{CO}$' },
        { name: 'क्लेमेंसन बनाम वोल्फ-किश्नर', expr: '$>\\text{C}=\\text{O} \\xrightarrow{\\text{Zn-Hg/HCl (अम्लीय) या NH}_2\\text{NH}_2/\\text{KOH (क्षारीय)}} >\\text{CH}_2$' },
        { name: 'ऐल्डॉल संघनन', expr: '$2\\text{RCH}_2\\text{CHO} \\xrightarrow{\\text{तनु NaOH},\\;\\Delta} \\text{RCH}_2\\text{CH}=\\text{C(R)CHO} + \\text{H}_2\\text{O}$' },
        { name: 'क्रॉस कैनिज़ारो ($\\text{HCHO}$ नियम)', expr: '$\\text{PhCHO} + \\text{HCHO} \\xrightarrow{50\\%\\,\\text{NaOH}} \\text{PhCH}_2\\text{OH} + \\text{HCOONa}$' },
        { name: 'हैलोफॉर्म अभिक्रिया', expr: '$\\text{RCOCH}_3 + 3\\text{I}_2 + 4\\text{NaOH} \\to \\text{CHI}_3\\downarrow + \\text{RCOONa} + 3\\text{NaI} + 3\\text{H}_2\\text{O}$' },
        { name: 'HVZ अभिक्रिया', expr: '$\\text{RCH}_2\\text{COOH} \\xrightarrow{\\text{1. X}_2/\\text{लाल P},\\;\\text{2. H}_2\\text{O}} \\text{RCH(X)COOH}$' },
        { name: '$\\beta$-कीटो अम्ल विकार्बोक्सिलीकरण', expr: '$\\text{RCOCH}_2\\text{COOH} \\xrightarrow{\\Delta} \\text{RCOCH}_3 + \\text{CO}_2\\uparrow$' },
        { name: 'अम्ल व्युत्पन्न $S_N\\text{Ac}$ क्रियाशीलता', expr: '$\\text{RCOCl} > (\\text{RCO})_2\\text{O} > \\text{RCOOR\'} > \\text{RCONH}_2$' }
      ],
      tricks: [
        'स्टार ट्रिक: झटपट ऐल्डॉल उत्पाद — एक कार्बोनिल का $\\text{C}=\\text{O}$ और दूसरे का $\\alpha$-$\\text{H}_2\\text{C}-$ आमने-सामने लिखें, $\\text{H}_2\\text{O}$ हटाएँ और द्विबंध ($\\text{C}=\\text{C}$) जोड़ दें!',
        'स्टार ट्रिक: टॉलेंस बनाम फेलिंग अंतर — बेंजैल्डिहाइड ($\\text{PhCHO}$) टॉलेंस में **रजत दर्पण** देता है पर फेलिंग में **फेल** होता है! फॉर्मिक अम्ल ($\\text{HCOOH}$) छिपे ऐल्डिहाइड समूह के कारण दोनों पास करता है!',
        'स्टार ट्रिक: क्रॉस कैनिज़ारो गोल्डन रूल — जो ऐल्डिहाइड अधिक इलेक्ट्रॉनस्नेही हो ($\\text{HCHO}$ #1!) वह हमेशा ऑक्सीकृत होकर लवण ($\\text{HCOO}^-$) बनता है और दूसरा अपचयित होकर ऐल्कोहॉल!',
        'स्टार ट्रिक: क्लेमेंसन बनाम वोल्फ-किश्नर कवच — अणु में $-\\text{OH}$ या $\\text{C}=\\text{C}$ हो तो **वोल्फ-किश्नर** (क्षारीय) चुनें; $-\\text{Cl}/-\\text{Br}$ या एस्टर हो तो **क्लेमेंसन** (अम्लीय)!'
      ],
      pyqFocus: [
        '2,5-हेक्सेनडाइओन (5-सदस्यीय वलय) और 2,6-हेप्टेनडाइओन (6-सदस्यीय वलय) का अंतरा-अणुक ऐल्डॉल — NTA का लगभग हर वर्ष का प्रश्न!',
        'हैलोफॉर्म ट्रैप: एस्टर/अम्ल/ऐमाइड जैसे $\\text{CH}_3\\text{COOC}_2\\text{H}_5$ आयोडोफॉर्म नहीं देते, जबकि एथेनॉल व $\\text{CH}_3\\text{CH(OH)Ph}$ देते हैं!',
        '$\\text{NH}_2\\text{-Z}$ अभिक्रिया का आदर्श pH ($3.5\\text{-}4.5$) और सेमीकार्बाज़ाइड में गैर-ऐमाइड $-\\text{NH}_2$ का आक्रमण।'
      ]
    }
  },

  // =========================================================================
  // 6. Amines & Diazonium Salts
  // =========================================================================
  {
    chapterId: 'chem-amines',
    subject: 'chemistry',
    weight: 1,
    readTime: '7 min',
    teacherStyle: 'Manzil 2027 · Organic Chem (RA Sir / Rohit Agarwal style)',
    youtubeQuery: 'Manzil 2027 Amines Diazonium Salts JEE Wallah',
    diagrams: [],
    en: {
      title: 'Amines & Diazonium Salts',
      tagline: '213/231 basicity, Gabriel & Hofmann syntheses, Hinsberg/Carbylamine tests, aniline nitration trap & the Diazonium wheel.',
      topics: [
        {
          heading: '1. Preparation of Amines: Gabriel & Hofmann Bromamide',
          points: [
            'Reduction of Nitro/Nitriles/Amides: $\\text{RNO}_2 \\xrightarrow{\\text{Fe/HCl or Sn/HCl or H}_2/\\text{Pd}} \\text{RNH}_2$ (**$\\text{Fe/HCl}$ is industrially preferred** because $\\text{FeCl}_2$ hydrolyzes to regenerate $\\text{HCl}$ — only small catalytic $\\text{HCl}$ needed!). Nitriles $\\xrightarrow{\\text{LiAlH}_4\\text{ or Na/EtOH (Mendius)}} 1^\\circ$ amine; Amides $\\xrightarrow{\\text{LiAlH}_4} 1^\\circ$ amine (same carbon count).',
            'Gabriel Phthalimide Synthesis: Phthalimide $+ \\text{KOH} \\to$ potassium phthalimide $+ \\text{R-X} \\xrightarrow{S_N 2} N$-alkylphthalimide $\\xrightarrow{\\text{NaOH or NH}_2\\text{NH}_2} \\text{R-NH}_2$. Gives PURE **$1^\\circ$ aliphatic amines ONLY** — FAILS for aniline (aryl halides don\'t do $S_N 2$) and $3^\\circ$ alkyl halides!',
            'Hofmann Bromamide Degradation: $\\text{RCONH}_2 + \\text{Br}_2 + 4\\text{NaOH} \\to \\text{R-NH}_2 + \\text{Na}_2\\text{CO}_3 + 2\\text{NaBr} + 2\\text{H}_2\\text{O}$. Gives $1^\\circ$ amine with **1 CARBON LESS**! Proceeds via acyl nitrene / isocyanate ($\\text{R-N}=\\text{C}=\\text{O}$) intermediate with **$100\\%$ RETENTION** of configuration at a migrating chiral carbon!'
          ]
        },
        {
          heading: '2. Basicity of Amines (Gas vs Aqueous) & Aniline',
          points: [
            'Gas Phase Basicity: Purely governed by $+I$ effect $\\implies$ **$3^\\circ > 2^\\circ > 1^\\circ > \\text{NH}_3$** (for ALL alkyl groups).',
            'Aqueous Phase Basicity: Result of 3 competing factors — $+I$ effect, solvation (H-bonding of $\\text{R}_n\\text{NH}_{4-n}^+$ with $\\text{H}_2\\text{O}$), and steric hindrance! For **Methyl ($-\\text{CH}_3$)**: **$2^\\circ > 1^\\circ > 3^\\circ > \\text{NH}_3$ (213)**. For **Ethyl ($-\\text{C}_2\\text{H}_5$)**: **$2^\\circ > 3^\\circ > 1^\\circ > \\text{NH}_3$ (231)**!',
            'Aromatic Amines (Anilines): Much weaker bases than $\\text{NH}_3$ ($pK_b \\approx 9.38$ vs $4.75$) because the N lone pair delocalizes into the benzene ring. EDG ($-\\text{OCH}_3, -\\text{CH}_3$) at para increases basicity; EWG ($-\\text{NO}_2, -\\text{CN}$) decreases it.',
            'Ortho Effect in Anilines (SIP): Almost all ortho-substituted anilines ($o$-toluidine, $o$-anisidine, $o$-nitroaniline) are WEAKER bases than their $m, p$ isomers (and often weaker than aniline itself!) due to Steric Inhibition of Protonation.'
          ]
        },
        {
          heading: '3. Distinction Tests: Hinsberg, Carbylamine & $\\text{HNO}_2$',
          points: [
            'Hinsberg Test (Benzenesulfonyl chloride $\\text{PhSO}_2\\text{Cl}$ + aq. $\\text{KOH}$): **$1^\\circ$ amine** forms N-alkylbenzenesulfonamide **SOLUBLE in $\\text{KOH}$** (has acidic N-H); **$2^\\circ$ amine** forms N,N-dialkylbenzenesulfonamide **INSOLUBLE in $\\text{KOH}$** (no N-H); **$3^\\circ$ amine** does **NOT react**!',
            'Carbylamine Test (Isocyanide Test): $\\text{RNH}_2 + \\text{CHCl}_3 + 3\\text{alc. KOH} \\xrightarrow{\\Delta} \\text{R-NC}$ (foul smell) $+ 3\\text{KCl} + 3\\text{H}_2\\text{O}$. Positive ONLY for **$1^\\circ$ amines** (both aliphatic AND aromatic!). Intermediate is $: \\text{CCl}_2$.',
            'Reaction with Nitrous Acid ($\\text{NaNO}_2 + \\text{HCl},\\, 0\\text{-}5^\\circ\\text{C}$): **$1^\\circ$ aliphatic** $\\to$ unstable $\\text{RN}_2^+ \\to$ alcohol + $\\text{N}_2\\uparrow$ (quantitative gas evolution + rearrangements!); **$1^\\circ$ aromatic** $\\to$ stable diazonium salt ($\\text{ArN}_2^+\\text{Cl}^-$); **$2^\\circ$** $\\to$ yellow oily N-nitrosoamine ($\\text{R}_2\\text{N-N}=\\text{O}$, Liebermann nitroso test); **$3^\\circ$ aliphatic** $\\to$ soluble nitrite salt; **$3^\\circ$ aromatic** $\\to$ green $p$-nitrosoaniline.'
          ]
        },
        {
          heading: '4. Electrophilic Substitution in Aniline & Protection',
          points: [
            'Hyper-activation by $-\\text{NH}_2$: Aniline $+ \\text{Br}_2/\\text{H}_2\\text{O} \\to$ **2,4,6-tribromoaniline** (white ppt). To obtain monobrominated $p$-bromoaniline, first **protect** $-\\text{NH}_2$ via acetylation ($\\text{Ac}_2\\text{O}/\\text{pyridine} \\to$ acetanilide, $-\\text{NHCOCH}_3$ is moderately activating due to cross-conjugation), brominate in $\\text{CH}_3\\text{COOH}$, then hydrolyze.',
            'Direct Nitration Trap (SUPER PYQ!): Aniline $+ \\text{conc. HNO}_3/\\text{H}_2\\text{SO}_4$ at $288\\text{ K}$ gives **$51\\%$ para, $47\\%$ META, and $2\\%$ ortho-nitroaniline**! Why $47\\%$ meta? In strongly acidic medium, aniline protonates to anilinium ion ($-\\text{NH}_3^+$), which is strongly **meta-directing**! Use acetylation protection to get clean $p$-nitroaniline.',
            'Sulfonation: Aniline $+ \\text{conc. H}_2\\text{SO}_4 \\xrightarrow{453\\text{-}473\\text{ K}}$ **Sulfanilic acid** ($p$-aminobenzenesulfonic acid), which exists as a dipolar **Zwitterion** ($^+\\text{H}_3\\text{N-C}_6\\text{H}_4\\text{-SO}_3^-$).',
            'Aniline FAILS Friedel-Crafts reaction because the basic $-\\text{NH}_2$ reacts with Lewis acid $\\text{AlCl}_3$ to form a strongly deactivating $+\\text{NH}_2\\text{AlCl}_3^-$ salt.'
          ]
        },
        {
          heading: '5. Benzene Diazonium Chloride ($\\text{ArN}_2^+\\text{Cl}^-$): Synthetic Hub',
          points: [
            'Diazotization: $\\text{PhNH}_2 + \\text{NaNO}_2 + 2\\text{HCl} \\xrightarrow{273\\text{-}278\\text{ K}} \\text{PhN}_2^+\\text{Cl}^- + \\text{NaCl} + 2\\text{H}_2\\text{O}$. Stabilized by resonance (must keep ice-cold below $5^\\circ\\text{C}$!).',
            'Sandmeyer vs Gattermann: **Sandmeyer** uses $\\text{CuCl}/\\text{HCl} \\to \\text{ArCl}$, $\\text{CuBr}/\\text{HBr} \\to \\text{ArBr}$, $\\text{CuCN}/\\text{KCN} \\to \\text{ArCN}$ (better yield). **Gattermann** uses $\\text{Cu powder} + \\text{HCl/HBr}$.',
            'Other Replacements of $-\\text{N}_2^+$: $\\text{KI} \\to \\text{Ar-I}$; **Balz-Schiemann** ($\\text{HBF}_4$, then $\\Delta \\to \\text{Ar-F}$); **Deamination** ($\\text{H}_3\\text{PO}_2/\\text{H}_2\\text{O}$ or $\\text{CH}_3\\text{CH}_2\\text{OH} \\to \\text{Ar-H}$); warm $\\text{H}_2\\text{O} \\to \\text{Ar-OH}$; $\\text{HBF}_4 + \\text{NaNO}_2/\\text{Cu},\\,\\Delta \\to \\text{Ar-NO}_2$.',
            'Azo Dye Coupling (EAS where $\\text{ArN}_2^+$ is a weak electrophile): With **Phenol** at mildly basic **pH $9\\text{-}10$** $\\to$ $p$-hydroxyazobenzene (**Orange dye**); with **Aniline** at mildly acidic **pH $4\\text{-}5$** $\\to$ $p$-aminoazobenzene (**Yellow dye**).'
          ]
        }
      ],
      formulas: [
        { name: 'Gabriel Phthalimide Synthesis', expr: '$\\text{Phthalimide} \\xrightarrow{\\text{1. KOH},\\;\\text{2. R-X }(1^\\circ),\\;\\text{3. NaOH}} \\text{R-NH}_2\\text{ (Aliphatic }1^\\circ\\text{ ONLY)}$' },
        { name: 'Hofmann Bromamide Degradation', expr: '$\\text{RCONH}_2 + \\text{Br}_2 + 4\\text{NaOH} \\to \\text{R-NH}_2 + \\text{Na}_2\\text{CO}_3 + 2\\text{NaBr} + 2\\text{H}_2\\text{O}$' },
        { name: 'Aqueous Basicity Codes', expr: '$\\text{Methyl: } 2^\\circ > 1^\\circ > 3^\\circ > \\text{NH}_3\\;(213) \\quad | \\quad \\text{Ethyl: } 2^\\circ > 3^\\circ > 1^\\circ > \\text{NH}_3\\;(231)$' },
        { name: 'Hinsberg Reagent ($\\text{PhSO}_2\\text{Cl}$)', expr: '$1^\\circ \\to \\text{KOH-soluble} \\quad | \\quad 2^\\circ \\to \\text{KOH-insoluble} \\quad | \\quad 3^\\circ \\to \\text{No reaction}$' },
        { name: 'Carbylamine Test', expr: '$\\text{RNH}_2\\,(1^\\circ) + \\text{CHCl}_3 + 3\\text{KOH} \\xrightarrow{\\Delta} \\text{R-NC}\\text{ (foul)} + 3\\text{KCl} + 3\\text{H}_2\\text{O}$' },
        { name: 'Aniline Direct Nitration Ratio', expr: '$\\text{PhNH}_2 \\xrightarrow{\\text{conc. HNO}_3/\\text{H}_2\\text{SO}_4} 51\\%\\,p + 47\\%\\,m\\text{ (via }\\text{PhNH}_3^+) + 2\\%\\,o$' },
        { name: 'Diazotization ($0\\text{-}5^\\circ\\text{C}$)', expr: '$\\text{PhNH}_2 + \\text{NaNO}_2 + 2\\text{HCl} \\xrightarrow{273\\text{-}278\\text{ K}} \\text{PhN}_2^+\\text{Cl}^- + \\text{NaCl} + 2\\text{H}_2\\text{O}$' },
        { name: 'Sandmeyer & Balz-Schiemann', expr: '$\\text{ArN}_2^+ \\xrightarrow{\\text{CuX/HX}} \\text{ArX (Cl, Br, CN)} \\quad | \\quad \\xrightarrow{\\text{HBF}_4,\\;\\Delta} \\text{ArF}$' },
        { name: 'Deamination of Diazonium', expr: '$\\text{ArN}_2^+\\text{Cl}^- + \\text{H}_3\\text{PO}_2 + \\text{H}_2\\text{O} \\to \\text{Ar-H} + \\text{N}_2 + \\text{H}_3\\text{PO}_3 + \\text{HCl}$' },
        { name: 'Azo Coupling pH Rules', expr: '$\\text{PhN}_2^+ + \\text{PhOH } (\\text{pH }9\\text{-}10) \\to \\text{Orange} \\; | \\; +\\text{PhNH}_2\\,(\\text{pH }4\\text{-}5) \\to \\text{Yellow}$' }
      ],
      tricks: [
        'Star Trick: 213 (Me) & 231 (Et) Aqueous Basicity — Remember "Chhota (Me) = 213, Bada (Et) = 231"! In BOTH cases, $2^\\circ$ is #1 and $\\text{NH}_3$ is last!',
        'Star Trick: Gabriel Can\'t Touch Aniline — Whenever an NTA MCQ asks "which amine CANNOT be prepared by Gabriel phthalimide?", hunt immediately for Aniline ($\\text{PhNH}_2$), $2^\\circ/3^\\circ$ amines, or $t$-butylamine!',
        'Star Trick: Hofmann = 1-Carbon Step-Down + Retention — Simply delete the $\\text{C}=\\text{O}$ from $\\text{R-CO-NH}_2$ to get $\\text{R-NH}_2$! If $\\text{R}$ is chiral, its $R/S$ geometry is $100\\%$ retained.',
        'Star Trick: Coupling pH Memory — Phenol is acidic so give it **Base** (pH 9-10 → $\\text{PhO}^-$); Aniline is basic so give it **Mild Acid** (pH 4-5, keeps $\\text{PhNH}_2$ free without turning all of it into $\\text{PhNH}_3^+$)!'
      ],
      pyqFocus: [
        'Multi-step aromatic synthesis using Diazonium salt (especially making 1,3,5-tribromobenzene from aniline via $\\text{Br}_2/\\text{H}_2\\text{O} \\to \\text{NaNO}_2/\\text{HCl} \\to \\text{H}_3\\text{PO}_2$!).',
        'Aniline direct nitration yielding $47\\%$ meta-nitroaniline & how acetylation ($\\text{Ac}_2\\text{O}$) prevents it.',
        'Hinsberg test reagent ($\\text{PhSO}_2\\text{Cl}$) and aqueous basicity order ($pK_b$ vs $K_b$ sign trap — lower $pK_b$ = stronger base!).'
      ]
    },
    hi: {
      title: 'ऐमीन और डाइएज़ोनियम लवण (Amines & Diazonium Salts)',
      tagline: '213/231 क्षारकता, गैब्रिएल व हॉफमान संश्लेषण, हिंसबर्ग/कार्बिलऐमीन परीक्षण, ऐनिलीन नाइट्रीकरण ट्रैप व डाइएज़ोनियम चक्र।',
      topics: [
        {
          heading: '1. ऐमीन का निर्माण: गैब्रिएल और हॉफमान ब्रोमामाइड',
          points: [
            'नाइट्रो/नाइट्राइल/ऐमाइड अपचयन: $\\text{RNO}_2 \\xrightarrow{\\text{Fe/HCl या Sn/HCl या H}_2/\\text{Pd}} \\text{RNH}_2$ (**औद्योगिक रूप से $\\text{Fe/HCl}$ श्रेष्ठ** क्योंकि $\\text{FeCl}_2$ जल-अपघटित होकर पुनः $\\text{HCl}$ देता है!)। नाइट्राइल $\\xrightarrow{\\text{LiAlH}_4/\\text{मेंडियस}} 1^\\circ$ ऐमीन; ऐमाइड $\\xrightarrow{\\text{LiAlH}_4} 1^\\circ$ ऐमीन।',
            'गैब्रिएल थैलिमाइड संश्लेषण: थैलिमाइड $+ \\text{KOH} \\to + \\text{R-X} \\xrightarrow{S_N 2} \\xrightarrow{\\text{NaOH}} \\text{R-NH}_2$। इससे केवल शुद्ध **$1^\\circ$ ऐलिफैटिक ऐमीन** बनती है — ऐनिलीन (ऐरिल हैलाइड $S_N 2$ नहीं देते) व $3^\\circ$ हैलाइड पर असफल!',
            'हॉफमान ब्रोमामाइड निम्नीकरण: $\\text{RCONH}_2 + \\text{Br}_2 + 4\\text{NaOH} \\to \\text{R-NH}_2 + \\text{Na}_2\\text{CO}_3 + 2\\text{NaBr} + 2\\text{H}_2\\text{O}$। **$1$ कार्बन कम** $1^\\circ$ ऐमीन मिलती है! आइसोसायनेट ($\\text{R-N}=\\text{C}=\\text{O}$) मध्यवर्ती द्वारा प्रवासन में कायरल कार्बन का **$100\\%$ विन्यास धारण (Retention)** होता है!'
          ]
        },
        {
          heading: '2. ऐमीन की क्षारकता (गैस बनाम जलीय) और ऐनिलीन',
          points: [
            'गैसीय अवस्था: केवल $+I$ प्रभाव $\\implies$ **$3^\\circ > 2^\\circ > 1^\\circ > \\text{NH}_3$** (सभी ऐल्किल समूहों के लिए)।',
            'जलीय अवस्था: $+I$, जलयोजन (H-बंध) और त्रिविम बाधा का संयुक्त परिणाम! **मेथिल ($-\\text{CH}_3$)** हेतु: **$2^\\circ > 1^\\circ > 3^\\circ > \\text{NH}_3$ (213)**। **एथिल ($-\\text{C}_2\\text{H}_5$)** हेतु: **$2^\\circ > 3^\\circ > 1^\\circ > \\text{NH}_3$ (231)**!',
            'ऐरोमैटिक ऐमीन (ऐनिलीन): N का एकाकी युग्म बेंजीन वलय में अनुनाद करने से ऐनिलीन $\\text{NH}_3$ से बहुत दुर्बल क्षार है ($pK_b \\approx 9.38$)। पैरा पर EDG ($-\\text{OCH}_3, -\\text{CH}_3$) क्षारकता बढ़ाते हैं; EWG ($-\\text{NO}_2, -\\text{CN}$) घटाते हैं।',
            'ऐनिलीन में ऑर्थो प्रभाव (SIP): लगभग सभी ऑर्थो-प्रतिस्थापित ऐनिलीन प्रोटॉनीकरण के त्रिविम अवरोध के कारण अपने $m, p$ समावयवियों से दुर्बल क्षार होते हैं।'
          ]
        },
        {
          heading: '3. पहचान परीक्षण: हिंसबर्ग, कार्बिलऐमीन और $\\text{HNO}_2$',
          points: [
            'हिंसबर्ग परीक्षण (बेंजीनसल्फोनिल क्लोराइड $\\text{PhSO}_2\\text{Cl}$ + $\\text{KOH}$): **$1^\\circ$ ऐमीन** $\\text{KOH}$ में **विलेय** सल्फोनामाइड बनाती है (अम्लीय N-H के कारण); **$2^\\circ$ ऐमीन** **अविलेय** सल्फोनामाइड बनाती है; **$3^\\circ$ ऐमीन** कोई अभिक्रिया नहीं करती!',
            'कार्बिलऐमीन परीक्षण: $\\text{RNH}_2 + \\text{CHCl}_3 + 3\\text{ऐल्को. KOH} \\xrightarrow{\\Delta} \\text{R-NC}$ (तीव्र दुर्गंध)। केवल **$1^\\circ$ ऐमीन** (ऐलिफैटिक व ऐरोमैटिक दोनों!) देती हैं। मध्यवर्ती $: \\text{CCl}_2$ है।',
            'नाइट्रस अम्ल ($\\text{NaNO}_2 + \\text{HCl},\\, 0\\text{-}5^\\circ\\text{C}$): **$1^\\circ$ ऐलिफैटिक** $\\to$ ऐल्कोहॉल + $\\text{N}_2\\uparrow$; **$1^\\circ$ ऐरोमैटिक** $\\to$ स्थायी डाइएज़ोनियम लवण ($\\text{ArN}_2^+\\text{Cl}^-$); **$2^\\circ$** $\\to$ पीला तैलीय N-नाइट्रोसोऐमीन (लिबरमान परीक्षण); **$3^\\circ$ ऐरोमैटिक** $\\to$ हरा $p$-नाइट्रोसोऐनिलीन।'
          ]
        },
        {
          heading: '4. ऐनिलीन में इलेक्ट्रॉनस्नेही प्रतिस्थापन और रक्षण (Protection)',
          points: [
            '$-\\text{NH}_2$ की अति-सक्रियता: ऐनिलीन $+ \\text{Br}_2/\\text{H}_2\\text{O} \\to$ **2,4,6-ट्राइब्रोमोऐनिलीन** (सफेद अवक्षेप)। केवल $p$-ब्रोमोऐनिलीन पाने हेतु पहले एसिटिलीकरण ($\\text{Ac}_2\\text{O}/\\text{पिरिडीन} \\to$ ऐसिटैनिलाइड) से रक्षण करें, फिर ब्रोमीनीकरण व जल-अपघटन।',
            'सीधा नाइट्रीकरण ट्रैप (सुपर PYQ!): ऐनिलीन $+ \\text{सांद्र HNO}_3/\\text{H}_2\\text{SO}_4$ ($288\\text{ K}$) से **$51\\%$ पैरा, $47\\%$ मेटा और $2\\%$ ऑर्थो-नाइट्रोऐनिलीन** बनता है! अम्लीय माध्यम में ऐनिलीन प्रोटॉनीकृत होकर प्रबल $m$-निर्देशक ऐनिलीनियम आयन ($-\\text{NH}_3^+$) बना लेता है!',
            'सल्फोनीकरण: ऐनिलीन $+ \\text{सांद्र H}_2\\text{SO}_4 \\xrightarrow{453\\text{-}473\\text{ K}}$ **सल्फेनिलिक अम्ल**, जो द्विध्रुवी **ज़्विटर आयन** ($^+\\text{H}_3\\text{N-C}_6\\text{H}_4\\text{-SO}_3^-$) रूप में रहता है।',
            'ऐनिलीन फ्रीडल-क्राफ्ट अभिक्रिया नहीं देती क्योंकि क्षारीय $-\\text{NH}_2$ लुईस अम्ल $\\text{AlCl}_3$ के साथ लवण बना लेता है।'
          ]
        },
        {
          heading: '5. बेंजीन डाइएज़ोनियम क्लोराइड ($\\text{ArN}_2^+\\text{Cl}^-$): संश्लेषण का राजा',
          points: [
            'डाइएज़ोटीकरण: $\\text{PhNH}_2 + \\text{NaNO}_2 + 2\\text{HCl} \\xrightarrow{273\\text{-}278\\text{ K}} \\text{PhN}_2^+\\text{Cl}^- + \\text{NaCl} + 2\\text{H}_2\\text{O}$ (अनुनाद से $0\\text{-}5^\\circ\\text{C}$ पर स्थायी)।',
            'सैंडमेयर बनाम गैटरमान: **सैंडमेयर** में $\\text{CuCl}/\\text{HCl} \\to \\text{ArCl}$, $\\text{CuBr}/\\text{HBr} \\to \\text{ArBr}$, $\\text{CuCN}/\\text{KCN} \\to \\text{ArCN}$ (अधिक लब्धि)। **गैटरमान** में $\\text{Cu चूर्ण} + \\text{HCl/HBr}$।',
            '$-\\text{N}_2^+$ के अन्य प्रतिस्थापन: $\\text{KI} \\to \\text{Ar-I}$; **बाल्ज़-शीमान** ($\\text{HBF}_4, \\Delta \\to \\text{Ar-F}$); **विऐमीनीकरण** ($\\text{H}_3\\text{PO}_2/\\text{H}_2\\text{O}$ या $\\text{EtOH} \\to \\text{Ar-H}$); गर्म $\\text{H}_2\\text{O} \\to \\text{Ar-OH}$; $\\text{HBF}_4 + \\text{NaNO}_2/\\text{Cu} \\to \\text{Ar-NO}_2$।',
            'ऐज़ो युग्मन (Azo Coupling): **फीनॉल** के साथ दुर्बल क्षारीय **pH $9\\text{-}10$** पर $\\to$ $p$-हाइड्रॉक्सीऐज़ोबेंजीन (**नारंगी रंजक**); **ऐनिलीन** के साथ दुर्बल अम्लीय **pH $4\\text{-}5$** पर $\\to$ $p$-ऐमीनोऐज़ोबेंजीन (**पीला रंजक**)।'
          ]
        }
      ],
      formulas: [
        { name: 'गैब्रिएल थैलिमाइड संश्लेषण', expr: '$\\text{थैलिमाइड} \\xrightarrow{\\text{1. KOH},\\;\\text{2. R-X }(1^\\circ),\\;\\text{3. NaOH}} \\text{R-NH}_2\\text{ (केवल ऐलिफैटिक }1^\\circ\\text{)}$' },
        { name: 'हॉफमान ब्रोमामाइड निम्नीकरण', expr: '$\\text{RCONH}_2 + \\text{Br}_2 + 4\\text{NaOH} \\to \\text{R-NH}_2 + \\text{Na}_2\\text{CO}_3 + 2\\text{NaBr} + 2\\text{H}_2\\text{O}$' },
        { name: 'जलीय क्षारकता कोड', expr: '$\\text{मेथिल: } 2^\\circ > 1^\\circ > 3^\\circ > \\text{NH}_3\\;(213) \\quad | \\quad \\text{एथिल: } 2^\\circ > 3^\\circ > 1^\\circ > \\text{NH}_3\\;(231)$' },
        { name: 'हिंसबर्ग अभिकर्मक ($\\text{PhSO}_2\\text{Cl}$)', expr: '$1^\\circ \\to \\text{KOH-विलेय} \\quad | \\quad 2^\\circ \\to \\text{KOH-अविलेय} \\quad | \\quad 3^\\circ \\to \\text{अभिक्रिया नहीं}$' },
        { name: 'कार्बिलऐमीन परीक्षण', expr: '$\\text{RNH}_2\\,(1^\\circ) + \\text{CHCl}_3 + 3\\text{KOH} \\xrightarrow{\\Delta} \\text{R-NC}\\text{ (दुर्गंध)} + 3\\text{KCl} + 3\\text{H}_2\\text{O}$' },
        { name: 'ऐनिलीन सीधा नाइट्रीकरण अनुपात', expr: '$\\text{PhNH}_2 \\xrightarrow{\\text{सांद्र HNO}_3/\\text{H}_2\\text{SO}_4} 51\\%\\,p + 47\\%\\,m\\text{ (}\\text{PhNH}_3^+\\text{ से)} + 2\\%\\,o$' },
        { name: 'डाइएज़ोटीकरण ($0\\text{-}5^\\circ\\text{C}$)', expr: '$\\text{PhNH}_2 + \\text{NaNO}_2 + 2\\text{HCl} \\xrightarrow{273\\text{-}278\\text{ K}} \\text{PhN}_2^+\\text{Cl}^- + \\text{NaCl} + 2\\text{H}_2\\text{O}$' },
        { name: 'सैंडमेयर व बाल्ज़-शीमान', expr: '$\\text{ArN}_2^+ \\xrightarrow{\\text{CuX/HX}} \\text{ArX (Cl, Br, CN)} \\quad | \\quad \\xrightarrow{\\text{HBF}_4,\\;\\Delta} \\text{ArF}$' },
        { name: 'डाइएज़ोनियम का विऐमीनीकरण', expr: '$\\text{ArN}_2^+\\text{Cl}^- + \\text{H}_3\\text{PO}_2 + \\text{H}_2\\text{O} \\to \\text{Ar-H} + \\text{N}_2 + \\text{H}_3\\text{PO}_3 + \\text{HCl}$' },
        { name: 'ऐज़ो युग्मन pH नियम', expr: '$\\text{PhN}_2^+ + \\text{PhOH } (\\text{pH }9\\text{-}10) \\to \\text{नारंगी} \\; | \\; +\\text{PhNH}_2\\,(\\text{pH }4\\text{-}5) \\to \\text{पीला}$' }
      ],
      tricks: [
        'स्टार ट्रिक: 213 (Me) व 231 (Et) जलीय क्षारकता — याद रखें "छोटा (Me) = 213, बड़ा (Et) = 231"! दोनों में $2^\\circ$ नंबर #1 है और $\\text{NH}_3$ सबसे अंत में!',
        'स्टार ट्रिक: गैब्रिएल ऐनिलीन को नहीं छूता — जब भी प्रश्न पूछे "गैब्रिएल संश्लेषण से कौन-सी ऐमीन नहीं बनाई जा सकती?", तुरंत ऐनिलीन ($\\text{PhNH}_2$), $2^\\circ/3^\\circ$ ऐमीन या $t$-ब्यूटिलऐमीन चुनें!',
        'स्टार ट्रिक: हॉफमान = 1-कार्बन कटौती + विन्यास धारण — $\\text{R-CO-NH}_2$ से बस $\\text{C}=\\text{O}$ काट दें और $\\text{R-NH}_2$ पाएँ! कायरल $\\text{R}$ का विन्यास सुरक्षित रहता है।',
        'स्टार ट्रिक: युग्मन pH ट्रिक — फीनॉल अम्लीय है इसलिए उसे **क्षार** दें (pH 9-10); ऐनिलीन क्षारीय है इसलिए उसे **दुर्बल अम्ल** दें (pH 4-5)!'
      ],
      pyqFocus: [
        'डाइएज़ोनियम लवण से बहु-चरणीय संश्लेषण (विशेषकर ऐनिलीन से 1,3,5-ट्राइब्रोमोबेंजीन: $\\text{Br}_2/\\text{H}_2\\text{O} \\to \\text{NaNO}_2/\\text{HCl} \\to \\text{H}_3\\text{PO}_2$)!',
        'ऐनिलीन के सीधे नाइट्रीकरण में $47\\%$ मेटा उत्पाद बनना और एसिटिलीकरण द्वारा रक्षण।',
        'हिंसबर्ग परीक्षण और जलीय क्षारकता में $pK_b$ बनाम $K_b$ का ट्रैप (कम $pK_b$ = प्रबल क्षार!)।'
      ]
    }
  },

  // =========================================================================
  // 7. Biomolecules & Purification Methods
  // =========================================================================
  {
    chapterId: 'chem-biomolecules',
    subject: 'chemistry',
    weight: 1,
    readTime: '8 min',
    teacherStyle: 'Manzil 2027 · Organic Chem (RA Sir / Rohit Agarwal style)',
    youtubeQuery: 'Manzil 2027 Biomolecules Purification Methods JEE Wallah',
    diagrams: [],
    en: {
      title: 'Biomolecules & Purification Methods',
      tagline: 'Guaranteed 4-8 free marks in JEE Main — Glucose reactions, Sucrose/Maltose/Lactose, Amino acids, DNA/Vitamins, Lassaigne\'s & Kjeldahl/Carius.',
      topics: [
        {
          heading: '1. Carbohydrates: Glucose, Anomers & Disaccharides',
          points: [
            'Structure Proof of Glucose ($\\text{C}_6\\text{H}_{12}\\text{O}_6$, aldohexose): $\\text{HI}/\\Delta \\to n$-hexane (6 straight C); $\\text{Br}_2/\\text{H}_2\\text{O} \\to$ gluconic acid (proves $-\\text{CHO}$); conc. $\\text{HNO}_3 \\to$ saccharic acid (proves $1^\\circ\\,-\\text{OH}$ + $-\\text{CHO}$); $\\text{Ac}_2\\text{O} \\to$ pentaacetate (5 $-\\text{OH}$). Fails Schiff\'s, $\\text{NaHSO}_3$, and pentaacetate fails $\\text{NH}_2\\text{OH}$ $\\implies$ proves cyclic pyranose hemiacetal ring!',
            'Anomers, Epimers & Mutarotation: $\\alpha$-D-(+)-Glucose ($[\\alpha]=+111^\\circ$) and $\\beta$-D-(+)-Glucose ($[\\alpha]=+19^\\circ$) differ ONLY at **C-1** (Anomers); in water they equilibrate to $+52.5^\\circ$ (**Mutarotation**). **Epimers**: Glucose & Mannose (C-2 epimers); Glucose & Galactose (C-4 epimers). Glucose, Mannose & Fructose give the **SAME Osazone** (with 3 eq. $\\text{PhNHNH}_2$)!',
            'Disaccharides: **Sucrose** ($\\alpha$-D-Glc C1 $\\leftrightarrow$ $\\beta$-D-Fru C2, **NON-REDUCING**, no mutarotation, invert sugar because $+66.5^\\circ$ hydrolyzes to levorotatory mixture); **Maltose** ($\\alpha$-1,4 Glc-Glc, reducing); **Lactose** ($\\beta$-1,4 Gal-Glc, reducing).',
            'Polysaccharides: **Starch** = Amylose ($15\\text{-}20\\%$, water-soluble linear $\\alpha$-1,4) + Amylopectin ($80\\text{-}85\\%$, insoluble branched $\\alpha$-1,4 & $\\alpha$-1,6). **Cellulose** = linear $\\beta$-1,4 D-glucose. **Glycogen** = animal starch (highly branched).'
          ]
        },
        {
          heading: '2. Amino Acids, Isoelectric Point & Proteins',
          points: [
            '20 $\\alpha$-Amino Acids: All are chiral with **L-configuration** EXCEPT **Glycine** (achiral, $\\text{H}_2\\text{N-CH}_2\\text{-COOH}$). **Essential amino acids (10)**: **P**he, **V**al, **T**hr, **T**rp, **I**le, **M**et, **H**is, **A**rg, **L**eu, **L**ys (PVT TIM HALL; Arg & His are semi-essential).',
            'Zwitterion & Isoelectric Point ($pI$): pH at which amino acid has zero net charge and does NOT migrate in an electric field. Acidic AA (Asp, Glu) have low $pI \\approx 3$; Basic AA (Lys, Arg, His) have high $pI \\approx 9\\text{-}11$; Neutral AA have $pI = \\frac{pK_{a1} + pK_{a2}}{2} \\approx 6$.',
            'Proteins & Structure: Linked by planar **Peptide Bond** ($-\\text{CO-NH}-$, partial double-bond character). $1^\\circ$: amino acid sequence; $2^\\circ$: $\\alpha$-helix (intramolecular H-bond) & $\\beta$-pleated sheet (intermolecular H-bond); $3^\\circ$: 3D folding (H-bond, disulfide $-\\text{S-S}-$, ionic, van der Waals); $4^\\circ$: multi-subunit arrangement.',
            'Denaturation (heat/pH change, e.g. boiling egg, curdling milk): Destroys $2^\\circ, 3^\\circ, 4^\\circ$ structures (biological activity lost), while **$1^\\circ$ sequence remains INTACT**!'
          ]
        },
        {
          heading: '3. Vitamins & Nucleic Acids (DNA / RNA)',
          points: [
            'Vitamins: **Water-soluble** = B-complex & C (excreted in urine, not stored EXCEPT **Vitamin $\\text{B}_{12}$** — cyanocobalamin containing **Cobalt**!). **Fat-soluble** = **A, D, E, K** (stored in liver & adipose tissue).',
            'Key Deficiency Diseases (NTA Match-the-Column!): A (Xerophthalmia / Night blindness), $\\text{B}_1$ Thiamine (Beriberi), $\\text{B}_2$ Riboflavin (Cheilosis), $\\text{B}_6$ Pyridoxine (Convulsions), $\\text{B}_{12}$ (Pernicious anaemia), C Ascorbic acid (Scurvy), D (Rickets/Osteomalacia), E (Muscular weakness / RBC fragility), K (Increased blood clotting time).',
            'Nucleic Acids: **DNA** has 2-deoxy-D-ribose + bases **A, G, C, T** (double helix: $A=T$ via 2 H-bonds, $G\\equiv C$ via 3 H-bonds; Chargaff\'s rule $A=T, G=C$). **RNA** has D-ribose + bases **A, G, C, U** (single-stranded).',
            'Nucleoside = Sugar + Base (at C-1\'); Nucleotide = Sugar + Base + Phosphate (at C-5\'); joined by **$3\'\\text{-}5\'$ phosphodiester linkages**.'
          ]
        },
        {
          heading: '4. Purification of Organic Compounds',
          points: [
            'Sublimation: Direct solid $\\to$ vapour for camphor, naphthalene, benzoic acid, anthracene. Crystallization: Difference in solubilities in hot vs cold solvent.',
            'Simple Distillation: Liquids with large b.p. difference ($\\Delta T_b > 25\\text{-}40\\text{ K}$), e.g. **Chloroform ($334\\text{ K}$) + Aniline ($457\\text{ K}$)**.',
            'Fractional Distillation: Liquids with close boiling points (crude petroleum fractions, methanol + acetone).',
            'Distillation under Reduced Pressure: Liquids that decompose at/below normal b.p., e.g. **Glycerol from spent lye** in soap industry!',
            'Steam Distillation: Substances that are **steam-volatile AND immiscible with water**, e.g. **Aniline-water mixture** and separating **$o$-nitrophenol from $p$-nitrophenol**! Chromatography: Adsorption (Column, TLC — $R_f = \\frac{\\text{dist. of substance}}{\\text{dist. of solvent front}}$) & Partition (Paper chromatography).'
          ]
        },
        {
          heading: '5. Qualitative (Lassaigne\'s) & Quantitative Analysis',
          points: [
            'Lassaigne\'s Test (Sodium Fusion Extract — SFE): Converts covalent N, S, X into ionic $\\text{NaCN}, \\text{Na}_2\\text{S}, \\text{NaX}$. **Nitrogen**: SFE $+ \\text{FeSO}_4 + \\text{conc. H}_2\\text{SO}_4 \\to$ **Prussian Blue** $\\text{Fe}_4[\\text{Fe(CN)}_6]_3$. **Sulfur**: SFE $+ \\text{Na}_2[\\text{Fe(CN)}_5\\text{NO}] \\to$ **Violet** $\\text{Na}_4[\\text{Fe(CN)}_5\\text{NOS}]$ (or black $\\text{PbS}$ with lead acetate).',
            'N + S Together: Forms $\\text{NaSCN} \\xrightarrow{\\text{Fe}^{3+}}$ **Blood-red** $[\\text{Fe(SCN)}]^{2+}$! (With excess Na, $\\text{NaSCN}$ decomposes to $\\text{NaCN} + \\text{Na}_2\\text{S}$). **Halogens**: Boil SFE with conc. $\\text{HNO}_3$ first to expel $\\text{HCN}/\\text{H}_2\\text{S}$, then $\\text{AgNO}_3$ ($\\text{AgCl}$ white soluble in $\\text{NH}_4\\text{OH}$; $\\text{AgBr}$ pale yellow sparingly soluble; $\\text{AgI}$ yellow insoluble).',
            'Quantitative Analysis: **Liebig\'s method** (C as $\\text{CO}_2$, H as $\\text{H}_2\\text{O}$). **Dumas method** (N as $\\text{N}_2$ gas — universal, works for ALL N-compounds!).',
            'Kjeldahl\'s Method: Converts N to $(\\text{NH}_4)_2\\text{SO}_4 \\to \\text{NH}_3$ absorbed in standard acid. **CRITICAL EXCEPTION**: Kjeldahl **FAILS** for **Nitro ($-\\text{NO}_2$), Azo ($-\\text{N}=\\text{N}-$), and ring-N compounds (like Pyridine)**!',
            'Carius Method: Heating with fuming $\\text{HNO}_3$ in sealed tube — Halogens estimated as $\\text{AgX}$, Sulfur as $\\text{BaSO}_4$, Phosphorus as $\\text{Mg}_2\\text{P}_2\\text{O}_7$ (or ammonium phosphomolybdate).'
          ]
        }
      ],
      formulas: [
        { name: 'Glucose Key Oxidations', expr: '$\\text{Glucose} \\xrightarrow{\\text{Br}_2/\\text{H}_2\\text{O}} \\text{Gluconic acid} \\quad | \\quad \\xrightarrow{\\text{conc. HNO}_3} \\text{Saccharic acid}$' },
        { name: 'Disaccharide Linkages', expr: '$\\text{Sucrose: }\\alpha 1\\leftrightarrow\\beta 2\\text{ (Non-red.)} \\; | \\; \\text{Maltose: }\\alpha 1\\text{-}4 \\; | \\; \\text{Lactose: }\\beta 1\\text{-}4$' },
        { name: 'Isoelectric Point (Neutral AA)', expr: '$pI = \\frac{pK_{a1} + pK_{a2}}{2}$' },
        { name: 'Retardation Factor (TLC)', expr: '$R_f = \\frac{\\text{Distance moved by substance from base line}}{\\text{Distance moved by solvent front}}$' },
        { name: 'Lassaigne\'s Colour Complexes', expr: '$\\text{N: }\\text{Fe}_4[\\text{Fe(CN)}_6]_3\\text{ (Blue)} \\; | \\; \\text{S: }\\text{Na}_4[\\text{Fe(CN)}_5\\text{NOS}]\\text{ (Violet)} \\; | \\; \\text{N+S: }[\\text{Fe(SCN)}]^{2+}\\text{ (Red)}$' },
        { name: 'Liebig\'s %C and %H', expr: '$\\%\\text{C} = \\frac{12}{44}\\times\\frac{m_{\\text{CO}_2}}{m}\\times 100, \\quad \\%\\text{H} = \\frac{2}{18}\\times\\frac{m_{\\text{H}_2\\text{O}}}{m}\\times 100$' },
        { name: 'Dumas %N (STP volume $V_0$ mL)', expr: '$\\%\\text{N} = \\frac{28 \\times V_0}{22400 \\times m} \\times 100$' },
        { name: 'Kjeldahl %N Shortcut', expr: '$\\%\\text{N} = \\frac{1.4 \\times N_{\\text{acid}} \\times V_{\\text{acid used (mL)}}}{m\\text{ (g)}} = \\frac{1.4 \\times 2M_{\\text{H}_2\\text{SO}_4} \\times V}{m}$' },
        { name: 'Carius %Halogen & %Sulfur', expr: '$\\%\\text{X} = \\frac{\\text{At.wt}(X)}{\\text{M.wt}(\\text{AgX})}\\times\\frac{m_{\\text{AgX}}}{m}\\times 100, \\quad \\%\\text{S} = \\frac{32}{233}\\times\\frac{m_{\\text{BaSO}_4}}{m}\\times 100$' },
        { name: 'DNA Base Pairing (Chargaff)', expr: '$A = T\\text{ (2 H-bonds)}, \\quad G \\equiv C\\text{ (3 H-bonds)}, \\quad \\frac{A+G}{T+C} = 1$' }
      ],
      tricks: [
        'Star Trick: PVT TIM HALL — The 10 Essential Amino Acids: **P**he, **V**al, **T**hr, **T**rp, **I**le, **M**et, **H**is, **A**rg, **L**eu, **L**ys! And **Glycine** is the ONLY optically inactive (achiral) natural amino acid.',
        'Star Trick: Why Sucrose is Non-Reducing — Both anomeric carbons (C-1 of Glucose AND C-2 of Fructose) are locked together in the glycosidic bond — zero free hemiacetal = NO Tollens\', NO Fehling\'s, NO mutarotation!',
        'Star Trick: Kjeldahl Fail-Club (NAP) — **N**itro ($-\\text{NO}_2$), **A**zo ($-\\text{N}=\\text{N}-$), and **P**yridine (ring-N) CANNOT be estimated by Kjeldahl\'s method — use Dumas instead!',
        'Star Trick: NCERT Purification Exact Pairs — **Glycerol** = Reduced Pressure; **Aniline / $o$-Nitrophenol** = Steam Distillation; **$\\text{CHCl}_3$ + Aniline** = Simple Distillation; **Crude Oil** = Fractional!'
      ],
      pyqFocus: [
        'Kjeldahl and Carius numericals (remember $N = 2M$ for $\\text{H}_2\\text{SO}_4$ in Kjeldahl, and $m_{\\text{BaSO}_4} = 233$, $m_{\\text{AgBr}} = 188$, $m_{\\text{AgCl}} = 143.5$ in Carius!).',
        'Lassaigne\'s test oxidation states: In Prussian blue $\\text{Fe}_4^{3+}[\\text{Fe}^{2+}(\\text{CN})_6]_3$, outer Fe is $+3$ and inner Fe is $+2$; in nitroprusside violet complex, Fe is $+2$!',
        'Vitamins deficiency match-the-column, Vitamin $\\text{B}_{12}$ containing Cobalt, and Glucose vs Fructose vs Sucrose reducing behaviour & glycosidic linkages.'
      ]
    },
    hi: {
      title: 'जैव-अणु और कार्बनिक यौगिकों का शोधन (Biomolecules & Purification)',
      tagline: 'JEE Main में पक्के 4-8 फ्री अंक — ग्लूकोज़, सुक्रोज़/माल्टोज़/लैक्टोज़, ऐमीनो अम्ल, DNA/विटामिन, लैसेन व जेलडाल/कैरियस।',
      topics: [
        {
          heading: '1. कार्बोहाइड्रेट: ग्लूकोज़, ऐनोमर और डाइसैकेराइड',
          points: [
            'ग्लूकोज़ संरचना प्रमाण ($\\text{C}_6\\text{H}_{12}\\text{O}_6$, ऐल्डोहेक्सोज़): $\\text{HI}/\\Delta \\to n$-हेक्सेन (6 सीधी C); $\\text{Br}_2/\\text{H}_2\\text{O} \\to$ ग्लूकोनिक अम्ल ($-\\text{CHO}$ सिद्ध); सांद्र $\\text{HNO}_3 \\to$ सैकेरिक अम्ल ($1^\\circ\\,-\\text{OH}$ + $-\\text{CHO}$); $\\text{Ac}_2\\text{O} \\to$ पेंटाएसीटेट (5 $-\\text{OH}$)। शिफ, $\\text{NaHSO}_3$ व पेंटाएसीटेट का $\\text{NH}_2\\text{OH}$ से न जुड़ना चक्रीय पायरैनोज़ हेमीऐसिटल वलय सिद्ध करता है!',
            'ऐनोमर, एपीमर व परिवर्ती ध्रुवण घूर्णन (Mutarotation): $\\alpha$-D-ग्लूकोज़ ($+111^\\circ$) व $\\beta$-D-ग्लूकोज़ ($+19^\\circ$) केवल **C-1** पर भिन्न (ऐनोमर) हैं; जल में साम्य $+52.5^\\circ$ पर आता है। **एपीमर**: ग्लूकोज़ व मैनोज़ (C-2); ग्लूकोज़ व गैलेक्टोज़ (C-4)। ग्लूकोज़, मैनोज़ व फ्रक्टोज़ तीनों **समान ओसाज़ोन** बनाते हैं!',
            'डाइसैकेराइड: **सुक्रोज़** ($\\alpha$-D-Glc C1 $\\leftrightarrow$ $\\beta$-D-Fru C2, **अनअपचायी / Non-reducing**, प्रतीप शर्करा); **माल्टोज़** ($\\alpha$-1,4 Glc-Glc, अपचायी); **लैक्टोज़** ($\\beta$-1,4 Gal-Glc, अपचायी)।',
            'पॉलीसैकेराइड: **स्टार्च** = ऐमिलोज़ ($15\\text{-}20\\%$, जल-विलेय रेखीय $\\alpha$-1,4) + ऐमिलोपेक्टिन ($80\\text{-}85\\%$, अविलेय शाखित $\\alpha$-1,4 व $\\alpha$-1,6)। **सेल्युलोज़** = रेखीय $\\beta$-1,4 ग्लूकोज़। **ग्लाइकोजन** = जंतु स्टार्च।'
          ]
        },
        {
          heading: '2. ऐमीनो अम्ल, समविभव बिंदु ($pI$) और प्रोटीन',
          points: [
            '20 $\\alpha$-ऐमीनो अम्ल: **ग्लाइसिन** (अकायरल, $\\text{H}_2\\text{N-CH}_2\\text{-COOH}$) को छोड़कर सभी कायरल व **L-विन्यास** में हैं। **आवश्यक ऐमीनो अम्ल (10)**: **PVT TIM HALL** (Phe, Val, Thr, Trp, Ile, Met, His, Arg, Leu, Lys)।',
            'ज़्विटर आयन व समविभव बिंदु ($pI$): वह pH जिस पर ऐमीनो अम्ल पर कुल आवेश शून्य हो और विद्युत क्षेत्र में गति न हो। अम्लीय (Asp, Glu): $pI \\approx 3$; क्षारीय (Lys, Arg, His): $pI \\approx 9\\text{-}11$; उदासीन: $pI = \\frac{pK_{a1} + pK_{a2}}{2} \\approx 6$।',
            'प्रोटीन संरचना: समतलीय **पेप्टाइड बंध** ($-\\text{CO-NH}-$, आंशिक द्विबंध लक्षण) द्वारा जुड़े। $1^\\circ$: ऐमीनो अम्ल क्रम; $2^\\circ$: $\\alpha$-हेलिक्स (अंतरा-अणुक H-बंध) व $\\beta$-प्लीटेड शीट (अंतराण्विक H-बंध); $3^\\circ$: 3D वलन (H-बंध, डाइसल्फाइड $-\\text{S-S}-$, आयनिक); $4^\\circ$: उप-इकाइयाँ।',
            'विकृतीकरण (Denaturation — ताप/pH परिवर्तन, जैसे अंडा उबालना): $2^\\circ, 3^\\circ, 4^\\circ$ संरचना नष्ट होती है, पर **$1^\\circ$ संरचना अक्षुण्ण (INTACT)** रहती है!'
          ]
        },
        {
          heading: '3. विटामिन और न्यूक्लिक अम्ल (DNA / RNA)',
          points: [
            'विटामिन: **जल-विलेय** = B-कॉम्प्लेक्स व C (शरीर में संचित नहीं होते, अपवाद **विटामिन $\\text{B}_{12}$** — सायनोकोबालऐमीन जिसमें **कोबाल्ट Co** होता है!)। **वसा-विलेय** = **A, D, E, K** (यकृत व वसा ऊतक में संचित)।',
            'कमी से रोग (NTA मिलान प्रश्न!): A (रतौंधी/जीरोफ्थैल्मिया), $\\text{B}_1$ (बेरी-बेरी), $\\text{B}_2$ (कीलोसिस), $\\text{B}_6$ (मरोड़/ऐंठन), $\\text{B}_{12}$ (प्रणाशी रक्ताल्पता), C (स्कर्वी), D (रिकेट्स), E (मांसपेशीय कमजोरी), K (रक्त का थक्का देर से जमना)।',
            'न्यूक्लिक अम्ल: **DNA** में 2-डीऑक्सी-D-राइबोज़ + क्षारक **A, G, C, T** (द्विकुंडली: $A=T$ में 2 H-बंध, $G\\equiv C$ में 3 H-बंध; चारगाफ नियम $A=T, G=C$)। **RNA** में D-राइबोज़ + क्षारक **A, G, C, U**।',
            'न्यूक्लियोसाइड = शर्करा + क्षारक; न्यूक्लियोटाइड = शर्करा + क्षारक + फॉस्फेट (**$3\'\\text{-}5\'$ फॉस्फोडाइएस्टर बंध** से जुड़े)।'
          ]
        },
        {
          heading: '4. कार्बनिक यौगिकों की शोधन विधियाँ',
          points: [
            'ऊर्ध्वपातन (Sublimation): कपूर, नैफ्थैलीन, बेंजोइक अम्ल। क्रिस्टलन (Crystallization): विलेयता के अंतर पर आधारित।',
            'साधारण आसवन: क्वथनांक में बड़ा अंतर ($\\Delta T_b > 25\\text{-}40\\text{ K}$), जैसे **क्लोरोफॉर्म ($334\\text{ K}$) + ऐनिलीन ($457\\text{ K}$)**।',
            'प्रभाजी आसवन (Fractional): समीप क्वथनांक वाले द्रव (कच्चे पेट्रोलियम के प्रभाज)।',
            'निम्न दाब पर आसवन: वे द्रव जो अपने क्वथनांक पर अपघटित हो जाते हैं, जैसे साबुन उद्योग की **स्पेंट लाइ से ग्लिसरॉल** का पृथक्करण!',
            'भाप आसवन (Steam Distillation): **भाप-वाष्पशील तथा जल में अमिश्रणीय** पदार्थ, जैसे **ऐनिलीन-जल मिश्रण** और **$o$-नाइट्रोफीनॉल व $p$-नाइट्रोफीनॉल** का पृथक्करण! क्रोमैटोग्राफी: अधिशोषण (स्तंभ, TLC — $R_f = \\frac{\\text{पदार्थ की दूरी}}{\\text{विलायक की दूरी}}$) व विभाजन (पेपर क्रोमैटोग्राफी)।'
          ]
        },
        {
          heading: '5. गुणात्मक (लैसेन परीक्षण) और मात्रात्मक विश्लेषण',
          points: [
            'लैसेन परीक्षण (सोडियम संगलन निष्कर्ष — SFE): सहसंयोजी N, S, X को आयनिक $\\text{NaCN}, \\text{Na}_2\\text{S}, \\text{NaX}$ में बदलता है। **नाइट्रोजन**: **प्रशियन ब्लू** $\\text{Fe}_4[\\text{Fe(CN)}_6]_3$। **सल्फर**: सोडियम नाइट्रोप्रुसाइड के साथ **बैंगनी** $\\text{Na}_4[\\text{Fe(CN)}_5\\text{NOS}]$ या काला $\\text{PbS}$।',
            'N + S एक साथ: $\\text{NaSCN} \\xrightarrow{\\text{Fe}^{3+}}$ **रक्त-लाल** $[\\text{Fe(SCN)}]^{2+}$ (अधिक Na से $\\text{NaCN}+\\text{Na}_2\\text{S}$ में टूटता है)। **हैलोजन**: पहले सांद्र $\\text{HNO}_3$ के साथ उबालकर $\\text{CN}^-/\\text{S}^{2-}$ हटाएँ, फिर $\\text{AgNO}_3$ ($\\text{AgCl}$ सफेद $\\text{NH}_4\\text{OH}$ में विलेय; $\\text{AgBr}$ हल्का पीला अल्पविलेय; $\\text{AgI}$ पीला अविलेय)।',
            'मात्रात्मक विश्लेषण: **लीबिग विधि** (C व H); **ड्यूमा विधि** (N को $\\text{N}_2$ गैस रूप में — सभी नाइट्रोजन यौगिकों पर लागू!)।',
            'जेलडाल विधि (Kjeldahl): N को $\\text{NH}_3$ में बदलकर मानक अम्ल में अवशोषित करते हैं। **अति-महत्वपूर्ण अपवाद**: यह विधि **नाइट्रो ($-\\text{NO}_2$), ऐज़ो ($-\\text{N}=\\text{N}-$) और वलय-N (पिरिडीन)** यौगिकों में **असफल** है!',
            'कैरियस विधि (Carius): सधूम $\\text{HNO}_3$ के साथ बंद नली में — हैलोजन को $\\text{AgX}$, सल्फर को $\\text{BaSO}_4$, तथा फॉस्फोरस को $\\text{Mg}_2\\text{P}_2\\text{O}_7$ के रूप में मापा जाता है।'
          ]
        }
      ],
      formulas: [
        { name: 'ग्लूकोज़ के प्रमुख ऑक्सीकरण', expr: '$\\text{ग्लूकोज़} \\xrightarrow{\\text{Br}_2/\\text{H}_2\\text{O}} \\text{ग्लूकोनिक अम्ल} \\quad | \\quad \\xrightarrow{\\text{सांद्र HNO}_3} \\text{सैकेरिक अम्ल}$' },
        { name: 'डाइसैकेराइड ग्लाइकोसाइडिक बंध', expr: '$\\text{सुक्रोज़: }\\alpha 1\\leftrightarrow\\beta 2\\text{ (अनअपचायी)} \\; | \\; \\text{माल्टोज़: }\\alpha 1\\text{-}4 \\; | \\; \\text{लैक्टोज़: }\\beta 1\\text{-}4$' },
        { name: 'समविभव बिंदु (उदासीन ऐमीनो अम्ल)', expr: '$pI = \\frac{pK_{a1} + pK_{a2}}{2}$' },
        { name: 'मंदन गुणांक (TLC $R_f$)', expr: '$R_f = \\frac{\\text{आधार रेखा से पदार्थ द्वारा चली गई दूरी}}{\\text{विलायक अग्र द्वारा चली गई दूरी}}$' },
        { name: 'लैसेन रंगीन संकुल सूत्र', expr: '$\\text{N: }\\text{Fe}_4[\\text{Fe(CN)}_6]_3\\text{ (नीला)} \\; | \\; \\text{S: }\\text{Na}_4[\\text{Fe(CN)}_5\\text{NOS}]\\text{ (बैंगनी)} \\; | \\; \\text{N+S: }[\\text{Fe(SCN)}]^{2+}\\text{ (लाल)}$' },
        { name: 'लीबिग %C और %H', expr: '$\\%\\text{C} = \\frac{12}{44}\\times\\frac{m_{\\text{CO}_2}}{m}\\times 100, \\quad \\%\\text{H} = \\frac{2}{18}\\times\\frac{m_{\\text{H}_2\\text{O}}}{m}\\times 100$' },
        { name: 'ड्यूमा %N (STP आयतन $V_0$ mL)', expr: '$\\%\\text{N} = \\frac{28 \\times V_0}{22400 \\times m} \\times 100$' },
        { name: 'जेलडाल %N शॉर्टकट', expr: '$\\%\\text{N} = \\frac{1.4 \\times N_{\\text{अम्ल}} \\times V_{\\text{प्रयुक्त (mL)}}}{m\\text{ (g)}} = \\frac{1.4 \\times 2M_{\\text{H}_2\\text{SO}_4} \\times V}{m}$' },
        { name: 'कैरियस %हैलोजन व %सल्फर', expr: '$\\%\\text{X} = \\frac{\\text{पर.भार}(X)}{\\text{अणुभार}(\\text{AgX})}\\times\\frac{m_{\\text{AgX}}}{m}\\times 100, \\quad \\%\\text{S} = \\frac{32}{233}\\times\\frac{m_{\\text{BaSO}_4}}{m}\\times 100$' },
        { name: 'DNA क्षारक युग्मन (चारगाफ)', expr: '$A = T\\text{ (2 H-बंध)}, \\quad G \\equiv C\\text{ (3 H-बंध)}, \\quad \\frac{A+G}{T+C} = 1$' }
      ],
      tricks: [
        'स्टार ट्रिक: PVT TIM HALL — 10 आवश्यक ऐमीनो अम्ल: **P**he, **V**al, **T**hr, **T**rp, **I**le, **M**et, **H**is, **A**rg, **L**eu, **L**ys! और **ग्लाइसिन** एकमात्र प्रकाशिक निष्क्रिय (अकायरल) प्राकृतिक ऐमीनो अम्ल है।',
        'स्टार ट्रिक: सुक्रोज़ अनअपचायी क्यों है? — ग्लूकोज़ का C-1 और फ्रक्टोज़ का C-2 दोनों ऐनोमेरिक कार्बन बंधे होते हैं — कोई मुक्त हेमीऐसिटल नहीं = टॉलेंस, फेलिंग और म्यूटारोटेशन सब फेल!',
        'स्टार ट्रिक: जेलडाल फेल-क्लब (NAP) — **N**itro ($-\\text{NO}_2$), **A**zo ($-\\text{N}=\\text{N}-$) और **P**yridine (वलय-N) में जेलडाल विधि काम नहीं करती — वहाँ ड्यूमा विधि लगती है!',
        'स्टार ट्रिक: NCERT शोधन पक्के जोड़े — **ग्लिसरॉल** = निम्न दाब; **ऐनिलीन / $o$-नाइट्रोफीनॉल** = भाप आसवन; **$\\text{CHCl}_3$ + ऐनिलीन** = साधारण आसवन; **कच्चा तेल** = प्रभाजी आसवन!'
      ],
      pyqFocus: [
        'जेलडाल और कैरियस के आंकिक प्रश्न (जेलडाल में $\\text{H}_2\\text{SO}_4$ के लिए $N = 2M$, तथा कैरियस में $\\text{BaSO}_4=233, \\text{AgBr}=188, \\text{AgCl}=143.5$ याद रखें!)।',
        'लैसेन संकुलों में ऑक्सीकरण अवस्था: प्रशियन ब्लू $\\text{Fe}_4^{3+}[\\text{Fe}^{2+}(\\text{CN})_6]_3$ में बाहरी Fe $+3$ और भीतरी Fe $+2$ है; नाइट्रोप्रुसाइड बैंगनी संकुल में Fe $+2$ है!',
        'विटामिन कमी मिलान प्रश्न, विटामिन $\\text{B}_{12}$ में कोबाल्ट (Co), तथा सुक्रोज़/माल्टोज़/लैक्टोज़ के ग्लाइकोसाइडिक बंध।'
      ]
    }
  }
];
