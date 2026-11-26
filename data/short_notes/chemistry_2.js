// PW JEE Wallah Manzil 2027 One-Shot Short Notes — Inorganic Chemistry (6 Chapters)
// Complete Bilingual (English + Natural JEE Hindi) with NCERT Trends, Exceptions, Tricks & NTA PYQ Focus

export const SHORT_NOTES_CHEM_2 = [
  // =========================================================================
  // 1. PERIODIC TABLE & PERIODICITY
  // =========================================================================
  {
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    weight: 2,
    readTime: '6 min',
    teacherStyle: 'Manzil 2027 · Inorganic Chem (Om Pandey Sir style)',
    youtubeQuery: 'Manzil 2027 Periodic Table JEE Wallah',
    diagrams: [],
    en: {
      title: 'Periodic Table & Periodicity',
      tagline: 'Master every NCERT trend, d/f-block contraction & classic exception in 6 minutes',
      topics: [
        {
          heading: '1. Modern Periodic Table, Blocks & IUPAC Naming ($Z > 100$)',
          points: [
            'Modern Periodic Law (Moseley): Properties of elements are periodic functions of their atomic numbers ($Z$), proven via $\\sqrt{\\nu} = a(Z - b)$.',
            '4 Blocks: $s$-block (Groups 1–2, $ns^{1\\text{--}2}$), $p$-block (Groups 13–18, $ns^2 np^{1\\text{--}6}$), $d$-block (Groups 3–12, $(n-1)d^{1\\text{--}10} ns^{0\\text{--}2}$), $f$-block (Lanthanoids $Z=58\\text{--}71$ & Actinoids $Z=90\\text{--}103$, Group 3).',
            'IUPAC systematic naming for $Z > 100$: $0=\\text{nil}$, $1=\\text{un}$, $2=\\text{bi}$, $3=\\text{tri}$, $4=\\text{quad}$, $5=\\text{pent}$, $6=\\text{hex}$, $7=\\text{sept}$, $8=\\text{oct}$, $9=\\text{enn}$ + suffix "-ium" (e.g., $Z=119$ is Ununennium, $Uue$, Group 1).',
            'Drop final "i" of bi/tri before "-ium" (e.g., $102 = \\text{Unnilbium}$, not biium) and drop one "n" when "enn" meets "nil" ($190 \\to \\text{ennil}$).'
          ]
        },
        {
          heading: '2. Screening Effect, $Z_{\\text{eff}}$ & Atomic / Ionic Radii',
          points: [
            'Shielding power of subshells: $s > p > d > f$. Poor shielding by $d$ and $f$ electrons increases $Z_{\\text{eff}}$ sharply, causing $d$-block contraction ($Ga < Al$) and Lanthanoid contraction ($Zr \\approx Hf$, $Nb \\approx Ta$).',
            'Across a period (left to right), covalent radius decreases due to higher $Z_{\\text{eff}}$, EXCEPT noble gases (Group 18) which have the largest radius in a period because only van der Waals radius is measured.',
            'Group 13 atomic radius exception: $B < Ga < Al < In < Tl$ ($Ga$ has $10$ poorly shielding $3d$ electrons pulling valence shell inward).',
            'Isoelectronic species (same electron count): Higher nuclear charge $Z$ gives smaller radius. Example: $N^{3-} > O^{2-} > F^- > Na^+ > Mg^{2+} > Al^{3+}$.',
            'Radius comparison for same element: $r_{\\text{anion}} > r_{\\text{neutral}} > r_{\\text{cation}}$ and $r_{\\text{van der Waals}} > r_{\\text{metallic}} > r_{\\text{covalent}}$.'
          ]
        },
        {
          heading: '3. Ionization Enthalpy ($IE$) Trends & NCERT Exceptions',
          points: [
            '$IE$ increases across a period and decreases down a group. Higher penetration ($s > p > d > f$) and half-filled/full-filled stability ($p^3, p^6, d^5, d^{10}$) create classic NCERT exceptions.',
            'Period 2 $IE_1$ order: $Li < B < Be < C < O < N < F < Ne$. $Be (2s^2) > B (2p^1)$ due to $2s$ penetration; $N (2p^3) > O (2p^4)$ due to half-filled $p^3$ stability.',
            'Period 3 $IE_1$ follows the exact same twin jump: $Na < Al < Mg < Si < S < P < Cl < Ar$.',
            'Group 13 $IE_1$ zig-zag order (NCERT favorite!): $B > Tl > Ga > Al > In$ (caused by $d$-contraction in $Ga$ and $4f$-contraction in $Tl$).',
            'Group 14 $IE_1$ exception: $C > Si > Ge > Pb > Sn$ ($Pb > Sn$ due to lanthanoid contraction). Successive $IE$ always increases: $IE_1 < IE_2 < IE_3$; a huge jump marks removal from a noble-gas core.'
          ]
        },
        {
          heading: '4. Electron Gain Enthalpy ($\\Delta_{eg}H$) & Electronegativity ($\\chi$)',
          points: [
            'More negative $\\Delta_{eg}H$ means greater energy released when adding an electron. Halogens have the most negative $\\Delta_{eg}H$; noble gases, $Be, Mg, N$ have positive (endothermic) $\\Delta_{eg}H_1$.',
            '3rd period element has MORE negative $\\Delta_{eg}H$ than 2nd period element in the same group because small $2p$ orbitals suffer strong inter-electronic repulsion: $Cl > F$, $S > O$, $P > N$, $Si > C$.',
            'Oxygen has the LEAST negative $\\Delta_{eg}H$ in Group 16: $|\\Delta_{eg}H|$ order is $S > Se > Te > Po > O$. Second electron gain enthalpy ($\\Delta_{eg}H_2$, e.g., $O^- \\to O^{2-}$) is ALWAYS endothermic (positive).',
            'Electronegativity ($\\chi$) has NO units and is a bonded-atom property. Pauling values: $F(4.0) > O(3.5) > N(3.0) \\approx Cl(3.0) > Br(2.8) > I(2.5) \\approx C(2.5) > H(2.1)$.',
            'Electronegativity increases with % $s$-character ($sp > sp^2 > sp^3$) and higher oxidation state ($Fe^{3+} > Fe^{2+}$).'
          ]
        },
        {
          heading: '5. Nature of Oxides & Diagonal Relationships',
          points: [
            'Left to right across a period: oxide character changes Basic $\\to$ Amphoteric $\\to$ Acidic (e.g., $Na_2O, MgO$ basic; $Al_2O_3$ amphoteric; $SiO_2, P_4O_{10}, SO_3, Cl_2O_7$ acidic).',
            'For the same element, higher oxidation state gives a more acidic oxide: $MnO$ (basic) $< MnO_2$ (amphoteric) $< Mn_2O_7$ (strongly acidic); $CrO$ (basic), $Cr_2O_3$ (amphoteric), $CrO_3$ (acidic).',
            'Key NCERT Amphoteric Oxides: $BeO, Al_2O_3, Ga_2O_3, ZnO, SnO, SnO_2, PbO, PbO_2, Sb_2O_3, As_2O_3, Cr_2O_3, V_2O_5$.',
            'Only 4 Neutral Oxides to memorize for JEE: $CO, NO, N_2O$ (and $H_2O$). They react with neither acids nor bases.',
            'Diagonal relationships ($Li\\text{--}Mg$, $Be\\text{--}Al$, $B\\text{--}Si$) arise from nearly identical ionic potential ($\\phi = q/r$) and electronegativity.'
          ]
        }
      ],
      formulas: [
        { name: 'Effective Nuclear Charge (Slater)', expr: '$Z_{\\text{eff}} = Z - \\sigma$' },
        { name: 'Isoelectronic Radius Trend', expr: '$r \\propto \\frac{1}{Z} \\implies N^{3-} > O^{2-} > F^- > Na^+ > Mg^{2+} > Al^{3+}$' },
        { name: 'Group 13 Atomic Radius Order', expr: '$B < Ga < Al < In < Tl$' },
        { name: 'Period 2 $IE_1$ Order', expr: '$Li < B < Be < C < O < N < F < Ne$' },
        { name: 'Period 2 $IE_2$ Order', expr: '$Be < C < B < N < F < O < Ne < Li$' },
        { name: 'Group 13 $IE_1$ Order', expr: '$B > Tl > Ga > Al > In$' },
        { name: 'Halogen $|\\Delta_{eg}H|$ Magnitude', expr: '$Cl > F > Br > I$' },
        { name: 'Chalcogen $|\\Delta_{eg}H|$ Magnitude', expr: '$S > Se > Te > Po > O$' },
        { name: 'Mulliken-Pauling EN Relation', expr: '$\\chi_P = \\frac{\\chi_M}{2.8} = \\frac{IE + EA}{5.6} \\text{ (in eV)}$' }
      ],
      tricks: [
        'Star Trick: Group 13 $IE_1$ mnemonic — "Botal Gali Mein" $\\implies B > Tl > Ga > Al > In$. Never miss this NTA favorite!',
        'Star Trick: $IE_2$ Order Shortcut — Shift every element one step left to its isoelectronic neutral atom (e.g., $O^+$ becomes like $N$, $B^+$ like $Be$, $Li^+$ like $He$) and apply the $IE_1$ rule!',
        'Star Trick: Amphoteric Oxides Mnemonic — "Sab Jan Ki Aas Suno Prabhu, Allah Be-Gaana Cr-V" ($Sb, Zn, As, Sn, Pb, Al, Be, Ga, Cr^{3+}, V^{5+}$ oxides are amphoteric).',
        'Star Trick: Neutral Oxides — Just remember "CO-NO-N2O" ("Kono Nahi" — reacts with neither acid nor base!).'
      ],
      pyqFocus: [
        'NTA loves wording traps on $\\Delta_{eg}H$: "More negative $\\Delta_{eg}H$" means $Cl > F$ and $S > O$, while "most positive (least negative) $\\Delta_{eg}H$" points to noble gases ($Ne$ has the highest positive value $+116\\text{ kJ/mol}$).',
        'Match-the-column questions pairing Acidic ($Cl_2O_7, SO_3, N_2O_5$), Basic ($Na_2O, BaO$), Amphoteric ($Al_2O_3, ZnO, As_2O_3$), and Neutral ($CO, NO, N_2O$) oxides appear almost every JEE Main session.',
        'IUPAC official names & symbols for $Z = 101\\text{--}118$ (like $101 = Md$, $104 = Rf$, $106 = Sg$, $118 = Og$) paired with systematic unnil/unun names are frequent 4-mark bonus questions.'
      ]
    },
    hi: {
      title: 'आवर्त सारणी एवं आवर्तिता (Periodic Table & Periodicity)',
      tagline: 'NCERT के सभी रुझान, d/f-ब्लॉक संकुचन और क्लासिक अपवाद केवल 6 मिनट में पक्के करें',
      topics: [
        {
          heading: '1. आधुनिक आवर्त सारणी, ब्लॉक एवं IUPAC नामकरण ($Z > 100$)',
          points: [
            'आधुनिक आवर्त नियम (मोज़ले): तत्वों के गुण उनके परमाणु क्रमांक ($Z$) के आवर्ती फलन होते हैं, जिसे $\\sqrt{\\nu} = a(Z - b)$ से सिद्ध किया गया।',
            '4 ब्लॉक: $s$-ब्लॉक (वर्ग 1–2, $ns^{1\\text{--}2}$), $p$-ब्लॉक (वर्ग 13–18, $ns^2 np^{1\\text{--}6}$), $d$-ब्लॉक (वर्ग 3–12, $(n-1)d^{1\\text{--}10} ns^{0\\text{--}2}$), $f$-ब्लॉक (लैंथेनॉइड $Z=58\\text{--}71$ व एक्टिनॉइड $Z=90\\text{--}103$, वर्ग 3)।',
            '$Z > 100$ का IUPAC नामकरण: $0=\\text{nil}$, $1=\\text{un}$, $2=\\text{bi}$, $3=\\text{tri}$, $4=\\text{quad}$, $5=\\text{pent}$, $6=\\text{hex}$, $7=\\text{sept}$, $8=\\text{oct}$, $9=\\text{enn}$ + प्रत्यय "-ium" (जैसे $Z=119$ = Ununennium, $Uue$, वर्ग 1)।',
            '"-ium" से पहले bi/tri का अंतिम "i" हट जाता है ($102 = \\text{Unnilbium}$) और "enn" के बाद "nil" आने पर एक "n" हट जाता है ($190 \\to \\text{ennil}$)।'
          ]
        },
        {
          heading: '2. परिरक्षण प्रभाव (Screening), $Z_{\\text{eff}}$ और परमाणु / आयनिक त्रिज्या',
          points: [
            'उपकक्षों का परिरक्षण प्रभाव (Shielding): $s > p > d > f$। $d$ और $f$ इलेक्ट्रॉनों के दुर्बल परिरक्षण से $Z_{\\text{eff}}$ तेजी से बढ़ता है, जिससे $d$-संकुचन ($Ga < Al$) और लैंथेनॉइड संकुचन ($Zr \\approx Hf$, $Nb \\approx Ta$) होता है।',
            'आवर्त में बाएँ से दाएँ जाने पर सहसंयोजक त्रिज्या घटती है, अपवाद: उत्कृष्ट गैसें (वर्ग 18) की त्रिज्या आवर्त में सबसे बड़ी होती है क्योंकि उनकी वान्डरवाल्स त्रिज्या मापी जाती है।',
            'वर्ग 13 परमाणु त्रिज्या अपवाद: $B < Ga < Al < In < Tl$ ($Ga$ में $10$ दुर्बल परिरक्षी $3d$ इलेक्ट्रॉन संयोजी कोश को अंदर खींचते हैं)।',
            'समइलेक्ट्रॉनिक स्पीशीज़ (समान इलेक्ट्रॉन): अधिक नाभिकीय आवेश $Z$ होने पर त्रिज्या छोटी होती है। क्रम: $N^{3-} > O^{2-} > F^- > Na^+ > Mg^{2+} > Al^{3+}$।',
            'एक ही तत्व के लिए त्रिज्या क्रम: $r_{\\text{ऋणायन}} > r_{\\text{उदासीन}} > r_{\\text{धनायन}}$ तथा $r_{\\text{वान्डरवाल्स}} > r_{\\text{धात्विक}} > r_{\\text{सहसंयोजक}}$।'
          ]
        },
        {
          heading: '3. आयनन एन्थैल्पी ($IE$) के रुझान एवं NCERT अपवाद',
          points: [
            'आवर्त में बाएँ से दाएँ $IE$ बढ़ती है और वर्ग में नीचे घटती है। अधिक भेदन क्षमता ($s > p > d > f$) और अर्ध-पूरित/पूर्ण-पूरित स्थायित्व ($p^3, p^6, d^5, d^{10}$) से प्रमुख अपवाद बनते हैं।',
            'आवर्त 2 का $IE_1$ क्रम: $Li < B < Be < C < O < N < F < Ne$। $Be (2s^2) > B (2p^1)$ ($2s$ की अधिक भेदन क्षमता); $N (2p^3) > O (2p^4)$ (अर्ध-पूरित $p^3$ स्थायित्व)।',
            'आवर्त 3 में भी यही दोहरा अपवाद दिखता है: $Na < Al < Mg < Si < S < P < Cl < Ar$।',
            'वर्ग 13 का $IE_1$ ज़िग-ज़ैग क्रम (NTA का फेवरेट!): $B > Tl > Ga > Al > In$ ($Ga$ में $d$-संकुचन और $Tl$ में $4f$-संकुचन के कारण)।',
            'वर्ग 14 $IE_1$ अपवाद: $C > Si > Ge > Pb > Sn$ ($Pb > Sn$, लैंथेनॉइड संकुचन)। क्रमिक $IE$ हमेशा बढ़ती है: $IE_1 < IE_2 < IE_3$; अचानक बड़ा उछाल उत्कृष्ट गैस विन्यास को दर्शाता है।'
          ]
        },
        {
          heading: '4. इलेक्ट्रॉन लब्धि एन्थैल्पी ($\\Delta_{eg}H$) एवं विद्युत-ऋणात्मकता ($\\chi$)',
          points: [
            'अधिक ऋणात्मक $\\Delta_{eg}H$ का अर्थ है इलेक्ट्रॉन जुड़ने पर अधिक ऊर्जा मुक्त होना। हैलोजनों की $\\Delta_{eg}H$ सर्वाधिक ऋणात्मक होती है; उत्कृष्ट गैसों, $Be, Mg, N$ की $\\Delta_{eg}H_1$ धनात्मक (ऊष्माशोषी) होती है।',
            'तीसरे आवर्त के तत्वों की $\\Delta_{eg}H$ दूसरे आवर्त की तुलना में अधिक ऋणात्मक होती है क्योंकि छोटे $2p$ कक्षक में इलेक्ट्रॉन-इलेक्ट्रॉन प्रतिकर्षण अधिक होता है: $Cl > F$, $S > O$, $P > N$, $Si > C$।',
            'वर्ग 16 में ऑक्सीजन की $\\Delta_{eg}H$ सबसे कम ऋणात्मक होती है: $|\\Delta_{eg}H|$ क्रम $S > Se > Te > Po > O$। द्वितीय इलेक्ट्रॉन लब्धि एन्थैल्पी ($\\Delta_{eg}H_2$, जैसे $O^- \\to O^{2-}$) सदैव धनात्मक होती है।',
            'विद्युत-ऋणात्मकता ($\\chi$) मात्रकहीन गुण है। पॉलिंग मान: $F(4.0) > O(3.5) > N(3.0) \\approx Cl(3.0) > Br(2.8) > I(2.5) \\approx C(2.5) > H(2.1)$।',
            'प्रतिशत $s$-लक्षण ($sp > sp^2 > sp^3$) और उच्च ऑक्सीकरण अवस्था ($Fe^{3+} > Fe^{2+}$) के साथ विद्युत-ऋणात्मकता बढ़ती है।'
          ]
        },
        {
          heading: '5. ऑक्साइडों की प्रकृति एवं विकर्ण संबंध (Diagonal Relationship)',
          points: [
            'आवर्त में बाएँ से दाएँ ऑक्साइडों की प्रकृति: क्षारीय $\\to$ उभयधर्मी $\\to$ अम्लीय (जैसे $Na_2O, MgO$ क्षारीय; $Al_2O_3$ उभयधर्मी; $SiO_2, P_4O_{10}, SO_3, Cl_2O_7$ अम्लीय)।',
            'एक ही तत्व के लिए उच्च ऑक्सीकरण अवस्था का ऑक्साइड अधिक अम्लीय होता है: $MnO$ (क्षारीय) $< MnO_2$ (उभयधर्मी) $< Mn_2O_7$ (प्रबल अम्लीय); $CrO$ (क्षारीय), $Cr_2O_3$ (उभयधर्मी), $CrO_3$ (अम्लीय)।',
            'प्रमुख NCERT उभयधर्मी (Amphoteric) ऑक्साइड: $BeO, Al_2O_3, Ga_2O_3, ZnO, SnO, SnO_2, PbO, PbO_2, Sb_2O_3, As_2O_3, Cr_2O_3, V_2O_5$।',
            'JEE के लिए केवल 4 उदासीन (Neutral) ऑक्साइड याद रखें: $CO, NO, N_2O$ (और $H_2O$) — ये न अम्ल से न क्षार से अभिक्रिया करते हैं।',
            'विकर्ण संबंध ($Li\\text{--}Mg$, $Be\\text{--}Al$, $B\\text{--}Si$) लगभग समान आयनिक विभव ($\\phi = q/r$) और विद्युत-ऋणात्मकता के कारण होता है।'
          ]
        }
      ],
      formulas: [
        { name: 'प्रभावी नाभिकीय आवेश (Slater)', expr: '$Z_{\\text{eff}} = Z - \\sigma$' },
        { name: 'समइलेक्ट्रॉनिक त्रिज्या क्रम', expr: '$r \\propto \\frac{1}{Z} \\implies N^{3-} > O^{2-} > F^- > Na^+ > Mg^{2+} > Al^{3+}$' },
        { name: 'वर्ग 13 परमाणु त्रिज्या क्रम', expr: '$B < Ga < Al < In < Tl$' },
        { name: 'आवर्त 2 का $IE_1$ क्रम', expr: '$Li < B < Be < C < O < N < F < Ne$' },
        { name: 'आवर्त 2 का $IE_2$ क्रम', expr: '$Be < C < B < N < F < O < Ne < Li$' },
        { name: 'वर्ग 13 का $IE_1$ क्रम', expr: '$B > Tl > Ga > Al > In$' },
        { name: 'हैलोजन $|\\Delta_{eg}H|$ परिमाण', expr: '$Cl > F > Br > I$' },
        { name: 'वर्ग 16 $|\\Delta_{eg}H|$ परिमाण', expr: '$S > Se > Te > Po > O$' },
        { name: 'मुलिकेन-पॉलिंग संबंध', expr: '$\\chi_P = \\frac{\\chi_M}{2.8} = \\frac{IE + EA}{5.6} \\text{ (eV में)}$' }
      ],
      tricks: [
        'स्टार ट्रिक: वर्ग 13 $IE_1$ याद रखने का मंत्र — "बोटल गली में" (Botal Gali Mein) $\\implies B > Tl > Ga > Al > In$। यह NTA का सबसे प्यारा अपवाद है!',
        'स्टार ट्रिक: $IE_2$ शॉर्टकट — हर तत्व को एक कदम बाएँ खिसकाकर उसका समइलेक्ट्रॉनिक उदासीन परमाणु मान लें (जैसे $O^+ \\to N$, $Li^+ \\to He$) और सीधा $IE_1$ नियम लगा दें!',
        'स्टार ट्रिक: उभयधर्मी ऑक्साइड ट्रिक — "सब जन की आस सुनो प्रभु, अल्लाह बेगाना Cr-V" ($Sb, Zn, As, Sn, Pb, Al, Be, Ga, Cr^{3+}, V^{5+}$ के ऑक्साइड उभयधर्मी होते हैं)।',
        'स्टार ट्रिक: उदासीन ऑक्साइड — बस "CO-NO-N2O" ("कोनो नहीं" — न अम्ल, न क्षार) याद रखें!'
      ],
      pyqFocus: [
        'NTA $\\Delta_{eg}H$ की भाषा में फँसाता है: "अधिक ऋणात्मक $\\Delta_{eg}H$" का अर्थ $Cl > F$ और $S > O$ है, जबकि "सर्वाधिक धनात्मक" उत्कृष्ट गैसें ($Ne = +116\\text{ kJ/mol}$) होती हैं।',
        'अम्लीय ($Cl_2O_7, SO_3, N_2O_5$), क्षारीय ($Na_2O, BaO$), उभयधर्मी ($Al_2O_3, ZnO, As_2O_3$) और उदासीन ($CO, NO, N_2O$) ऑक्साइडों के मिलान (Match the Column) लगभग हर शिफ्ट में आते हैं।',
        '$Z = 101\\text{--}118$ के आधिकारिक IUPAC नाम ($101 = Md$, $104 = Rf$, $106 = Sg$, $118 = Og$) और सिस्टेमैटिक नामों का मिलान आसान 4 अंक दिलाता है।'
      ]
    }
  },

  // =========================================================================
  // 2. CHEMICAL BONDING & MOT
  // =========================================================================
  {
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    weight: 1,
    readTime: '8 min',
    teacherStyle: 'Manzil 2027 · Inorganic Chem (Om Pandey Sir style)',
    youtubeQuery: 'Manzil 2027 Chemical Bonding MOT JEE Wallah',
    diagrams: ['chem-vsepr-shapes', 'chem-mot-bo'],
    en: {
      title: 'Chemical Bonding & MOT',
      tagline: 'Guaranteed 2 Qs/shift — VSEPR geometry, Bent rule, Dipole moment & MOT tricks',
      topics: [
        {
          heading: '1. Ionic Bond, Lattice Energy & Fajan’s Rules',
          points: [
            'Lattice Energy ($U$) $\\propto \\frac{q_+ q_-}{r_+ + r_-}$. Higher lattice energy increases melting point and hardness (e.g., $MgO > NaF > NaCl > KCl$).',
            'Fajan’s Rules predict covalent character in ionic compounds: Small cation, large anion, high charge on either ion, and pseudo-noble gas configuration ($ns^2np^6nd^{10}$, e.g., $Cu^+, Ag^+, Zn^{2+}$) increase polarization.',
            'Example: $CuCl$ is more covalent and has lower melting point than $NaCl$ despite similar size ($r_{Cu^+} \\approx r_{Na^+}$) because $Cu^+$ has $3d^{10}$ poor shielding.',
            'Covalent character order: $LiCl > NaCl > KCl > RbCl > CsCl$; $LiI > LiBr > LiCl > LiF$; $SnCl_4 > SnCl_2$.'
          ]
        },
        {
          heading: '2. Lewis Structures, Formal Charge & Resonance',
          points: [
            'Formal charge ($FC$) helps select the most stable Lewis structure: prefer minimum $|FC|$ and negative $FC$ on the more electronegative atom.',
            'Octet rule exceptions: Electron-deficient ($BeCl_2, BF_3, AlCl_3$), expanded octet ($PCl_5, SF_6, IF_7, H_2SO_4$), and odd-electron molecules ($NO, NO_2, ClO_2$).',
            'Resonance delocalizes $\\pi$-electrons to equalize bond lengths and stabilize the molecule. Bond Order in symmetrical oxyanions: $CO_3^{2-} = 1.33$, $NO_3^- = 1.33$, $PO_4^{3-} = 1.25$, $SO_4^{2-} = 1.50$, $ClO_4^- = 1.75$.',
            'Higher bond order means shorter bond length and higher bond energy: $C-O$ bond length order is $CO < CO_2 < CO_3^{2-} < CH_3OH$.'
          ]
        },
        {
          heading: '3. Hybridization, VSEPR Theory & Bent’s Rule',
          points: [
            'Repulsion order: $\\text{lp-lp} > \\text{lp-bp} > \\text{bp-bp}$. Calculate Steric Number $SN = \\text{bp} + \\text{lp}$ to get hybridization: $2\\to sp$, $3\\to sp^2$, $4\\to sp^3$, $5\\to sp^3d$, $6\\to sp^3d^2$, $7\\to sp^3d^3$.',
            'Must-know JEE Shapes: $SF_4$ (See-saw, 1 lp), $ClF_3$ (Bent T-shape, 2 lp), $XeF_2 / I_3^-$ (Linear, 3 lp), $BrF_5 / XeOF_4$ (Square pyramidal, 1 lp), $XeF_4$ (Square planar, 2 lp), $XeF_6$ (Distorted octahedral, 1 lp).',
            'Bent’s Rule: More electronegative atoms prefer hybrid orbitals with LESS $s$-character (axial positions in $sp^3d$ TBP), while lone pairs and $\\pi$-bonds prefer MORE $s$-character (equatorial positions in TBP).',
            'Consequence of Bent’s rule: In $PCl_3F_2$, both $F$ atoms are axial (non-polar, $\\mu = 0$); in $PCl_5$, axial bonds ($219\\text{ pm}$) are longer than equatorial bonds ($204\\text{ pm}$); in $SF_4$, the lone pair is equatorial.',
            'Bond angle rules: (i) More lp $\\implies$ smaller angle ($CH_4\\,109.5^\\circ > NH_3\\,107^\\circ > H_2O\\,104.5^\\circ$). (ii) More EN central atom $\\implies$ larger angle ($NH_3 > PH_3 > AsH_3$). (iii) More EN side atom $\\implies$ smaller angle ($NH_3 > NF_3$; $H_2O > F_2O$, EXCEPT $OCl_2\\,111^\\circ > H_2O$ due to steric repulsion).'
          ]
        },
        {
          heading: '4. Dipole Moment ($\\mu$) & Hydrogen Bonding',
          points: [
            'Dipole moment $\\mu = q \\times d$ is a vector directed from $\\delta^+$ to $\\delta^-$ (and from central atom toward lone pair). $1\\text{ D} = 3.335 \\times 10^{-30}\\text{ C}\\cdot\\text{m}$.',
            'Zero dipole moment ($\\mu = 0$): Completely symmetrical geometries with identical surrounding atoms and no lone pair ($CO_2, BF_3, CH_4, PCl_5, SF_6, PCl_3F_2$) OR cancelling lone pairs ($XeF_2, XeF_4, I_3^-$).',
            'Classic comparison: $\\mu(NH_3) = 1.47\\text{ D} > \\mu(NF_3) = 0.23\\text{ D}$ because in $NH_3$ the $N-H$ bond dipoles reinforce the lone pair dipole, whereas in $NF_3$ the $N-F$ bond dipoles oppose it.',
            'Intermolecular H-bonding ($H$ attached to $F, O, N$) increases boiling point & solubility ($H_2O > H_2Te > H_2Se > H_2S$; $HF > HI > HBr > HCl$; $p$-nitrophenol has higher BP than $o$-nitrophenol).',
            'Intramolecular H-bonding (chelation, e.g., $o$-nitrophenol, salicylaldehyde) lowers boiling point and makes the compound steam volatile.'
          ]
        },
        {
          heading: '5. Molecular Orbital Theory (MOT)',
          points: [
            'For total electrons $\\le 14$ ($B_2, C_2, N_2$), $2s\\text{-}2p$ mixing raises $\\sigma_{2p_z}$ ABOVE $\\pi_{2p_x} = \\pi_{2p_y}$. For $> 14$ electrons ($O_2, F_2, Ne_2$), there is NO mixing so $\\sigma_{2p_z}$ lies BELOW $\\pi_{2p_x} = \\pi_{2p_y}$.',
            'Key NCERT MOT gems: $B_2$ ($10\\,e^-$, $BO=1$) and $O_2$ ($16\\,e^-$, $BO=2$) are PARAMAGNETIC (2 unpaired $e^-$ each). $C_2$ ($12\\,e^-$, $BO=2$) is DIAMAGNETIC and its double bond consists of TWO $\\pi$-bonds only!',
            '$O_2$ series bond order & length: $O_2^+ (2.5) > O_2 (2.0) > O_2^- (1.5) > O_2^{2-} (1.0)$. Bond length is strictly reverse: $O_2^+ < O_2 < O_2^- < O_2^{2-}$.',
            'Species with $BO = 0$ ($He_2, Be_2, Ne_2$) do NOT exist. Fractional bond orders ($H_2^+, O_2^+, O_2^-, N_2^+, N_2^-$) are always paramagnetic (odd electron count).',
            '$N_2 \\to N_2^+$ removes an electron from bonding MO (BO drops $3 \\to 2.5$, bond weakens), whereas $O_2 \\to O_2^+$ removes an electron from antibonding $\\pi^*$ MO (BO rises $2 \\to 2.5$, bond strengthens!).'
          ]
        }
      ],
      formulas: [
        { name: 'Steric Number (Hybridization)', expr: '$SN = \\frac{1}{2}(V + M - C + A)$' },
        { name: 'Formal Charge', expr: '$FC = V - L - \\frac{B}{2}$' },
        { name: 'MOT Bond Order', expr: '$BO = \\frac{N_b - N_a}{2}$' },
        { name: 'Resonance Bond Order', expr: '$BO = \\frac{\\text{Total bonds between atoms}}{\\text{Number of resonating positions}}$' },
        { name: 'Dipole Moment & % Ionic Character', expr: '$\\mu = q \\times d, \\quad \\%\\text{ Ionic} = \\frac{\\mu_{\\text{obs}}}{\\mu_{\\text{calc}}} \\times 100\\%$' },
        { name: 'MOT Order ($\\le 14\\,e^-$)', expr: '$\\sigma_{1s}, \\sigma^*_{1s}, \\sigma_{2s}, \\sigma^*_{2s}, (\\pi_{2p_x} = \\pi_{2p_y}) < \\sigma_{2p_z} < (\\pi^*_{2p_x} = \\pi^*_{2p_y}) < \\sigma^*_{2p_z}$' },
        { name: 'MOT Order ($> 14\\,e^-$)', expr: '$\\sigma_{1s}, \\sigma^*_{1s}, \\sigma_{2s}, \\sigma^*_{2s}, \\sigma_{2p_z} < (\\pi_{2p_x} = \\pi_{2p_y}) < (\\pi^*_{2p_x} = \\pi^*_{2p_y}) < \\sigma^*_{2p_z}$' },
        { name: 'Bond Stability & Length Relation', expr: '$\\text{Bond Energy} \\propto BO \\propto \\frac{1}{\\text{Bond Length}}$' },
        { name: 'Lattice Energy Proportionality', expr: '$U \\propto \\frac{|q_+ q_-|}{r_+ + r_-}$' },
        { name: 'Back-Bonding Geometry Change', expr: '$N(CH_3)_3\\,(sp^3,\\text{ pyramidal}) \\text{ vs } N(SiH_3)_3\\,(sp^2,\\text{ planar})$' }
      ],
      tricks: [
        'Star Trick: 14-Electron MOT Pyramid — $14\\,e^- \\implies BO = 3.0$. Every $\\pm 1$ electron drops $BO$ by $0.5$! ($13,15 \\to 2.5$; $12,16 \\to 2.0$; $11,17 \\to 1.5$; $10,18 \\to 1.0$; $8,20 \\to 0$).',
        'Star Trick: Instant Paramagnetism Rule — Odd total electrons = ALWAYS Paramagnetic. Even total electrons = Diamagnetic, EXCEPT $10\\,e^-$ ($B_2$) and $16\\,e^-$ ($O_2, S_2$) which are Paramagnetic!',
        'Star Trick: TBP ($sp^3d$) Placement Rule — Lone pairs and double bonds ALWAYS go to equatorial positions; most electronegative atoms ($F$) ALWAYS go to axial positions.',
        'Star Trick: Isostructural Check — Just match Valence Electron count! e.g., $XeF_2, I_3^-, ICl_2^-$ all have $22$ valence $e^-$ (3 lp + 2 bp = Linear); $XeF_4, ICl_4^-$ have $36$ valence $e^-$ (2 lp + 4 bp = Square planar).'
      ],
      pyqFocus: [
        'MOT numericals & statements on $O_2^+, O_2, O_2^-, O_2^{2-}$, $B_2, C_2, N_2^+$ (bond order, bond length, magnetic character, and whether HOMO is bonding or antibonding) appear in almost EVERY JEE Main shift.',
        'Counting total lone pairs or identifying exact VSEPR shapes of interhalogens ($ClF_3, BrF_5, I_3^-$) and Xenon compounds ($XeF_2, XeF_4, XeF_6, XeOF_4, XeO_3$) is a staple 4-mark question.',
        'Identifying polar vs non-polar molecules ($\\mu = 0$) from a list of 6–8 species (especially $NF_3$ vs $NH_3$, $SF_4$, $XeF_4$, $PCl_3F_2$, $cis$/$trans$-dichloroethene) is an NTA classic.'
      ]
    },
    hi: {
      title: 'रासायनिक आबंधन एवं अणु कक्षक सिद्धांत (Chemical Bonding & MOT)',
      tagline: 'हर शिफ्ट में 2 पक्के प्रश्न — VSEPR आकृतियाँ, बेंट नियम, द्विध्रुव आघूर्ण और MOT ट्रिक्स',
      topics: [
        {
          heading: '1. आयनिक बंध, जालक ऊर्जा (Lattice Energy) एवं फ़ाजान के नियम',
          points: [
            'जालक ऊर्जा ($U$) $\\propto \\frac{q_+ q_-}{r_+ + r_-}$। अधिक जालक ऊर्जा से गलनांक और कठोरता बढ़ती है (जैसे $MgO > NaF > NaCl > KCl$)।',
            'फ़ाजान के नियम (आयनिक यौगिकों में सहसंयोजक लक्षण): छोटा धनायन, बड़ा ऋणायन, दोनों पर अधिक आवेश और छद्म-उत्कृष्ट गैस विन्यास ($ns^2np^6nd^{10}$, जैसे $Cu^+, Ag^+, Zn^{2+}$) ध्रुवण बढ़ाते हैं।',
            'उदाहरण: लगभग समान आकार ($r_{Cu^+} \\approx r_{Na^+}$) के बावजूद $CuCl$, $NaCl$ से अधिक सहसंयोजक है और इसका गलनांक कम है, क्योंकि $Cu^+$ के $3d^{10}$ इलेक्ट्रॉनों का परिरक्षण दुर्बल है।',
            'सहसंयोजक लक्षण क्रम: $LiCl > NaCl > KCl > RbCl > CsCl$; $LiI > LiBr > LiCl > LiF$; $SnCl_4 > SnCl_2$।'
          ]
        },
        {
          heading: '2. लुईस संरचना, औपचारिक आवेश (Formal Charge) एवं अनुनाद (Resonance)',
          points: [
            'औपचारिक आवेश ($FC$) सबसे स्थायी लुईस संरचना चुनने में मदद करता है: न्यूनतम $|FC|$ और अधिक विद्युत-ऋणात्मक परमाणु पर ऋणात्मक $FC$ सबसे स्थायी होता है।',
            'अष्टक नियम के अपवाद: इलेक्ट्रॉन-न्यून ($BeCl_2, BF_3, AlCl_3$), विस्तारित अष्टक ($PCl_5, SF_6, IF_7, H_2SO_4$) और विषम-इलेक्ट्रॉन अणु ($NO, NO_2, ClO_2$)।',
            'अनुनाद $\\pi$-इलेक्ट्रॉनों का विस्थानीकरण कर सभी बंध लंबाइयाँ बराबर करता है। सममित ऑक्सी-ऋणायनों का बंध क्रम: $CO_3^{2-} = 1.33$, $NO_3^- = 1.33$, $PO_4^{3-} = 1.25$, $SO_4^{2-} = 1.50$, $ClO_4^- = 1.75$।',
            'अधिक बंध क्रम का अर्थ है छोटी बंध लंबाई और अधिक बंध ऊर्जा: $C-O$ बंध लंबाई क्रम $CO < CO_2 < CO_3^{2-} < CH_3OH$।'
          ]
        },
        {
          heading: '3. संकरण (Hybridization), VSEPR सिद्धांत एवं बेंट का नियम',
          points: [
            'प्रतिकर्षण क्रम: $\\text{lp-lp} > \\text{lp-bp} > \\text{bp-bp}$। स्टेरिक संख्या $SN = \\text{bp} + \\text{lp}$ से संकरण: $2\\to sp$, $3\\to sp^2$, $4\\to sp^3$, $5\\to sp^3d$, $6\\to sp^3d^2$, $7\\to sp^3d^3$।',
            'अति-महत्वपूर्ण JEE आकृतियाँ: $SF_4$ (सी-सॉ, 1 lp), $ClF_3$ (मुड़ा T-आकार, 2 lp), $XeF_2 / I_3^-$ (रेखीय, 3 lp), $BrF_5 / XeOF_4$ (वर्ग पिरामिडीय, 1 lp), $XeF_4$ (वर्ग समतलीय, 2 lp), $XeF_6$ (विकृत अष्टफलकीय, 1 lp)।',
            'बेंट का नियम (Bent’s Rule): अधिक विद्युत-ऋणात्मक परमाणु कम $s$-लक्षण वाले कक्षक ($sp^3d$ TBP में अक्षीय/axial स्थान) पसंद करते हैं, जबकि एकाकी युग्म (lp) और $\\pi$-बंध अधिक $s$-लक्षण वाले भूमध्यरेखीय (equatorial) स्थान पर रहते हैं।',
            'बेंट नियम के परिणाम: $PCl_3F_2$ में दोनों $F$ अक्षीय होते हैं (अध्रुवीय, $\\mu = 0$); $PCl_5$ में अक्षीय बंध ($219\\text{ pm}$) भूमध्यरेखीय बंध ($204\\text{ pm}$) से लंबे होते हैं; $SF_4$ में एकाकी युग्म भूमध्यरेखीय होता है।',
            'बंध कोण नियम: (i) अधिक lp $\\implies$ छोटा कोण ($CH_4\\,109.5^\\circ > NH_3\\,107^\\circ > H_2O\\,104.5^\\circ$)। (ii) केंद्रीय परमाणु की अधिक EN $\\implies$ बड़ा कोण ($NH_3 > PH_3 > AsH_3$)। (iii) पार्श्व परमाणु की अधिक EN $\\implies$ छोटा कोण ($NH_3 > NF_3$; $H_2O > F_2O$, अपवाद $OCl_2\\,111^\\circ > H_2O$ त्रिविम प्रतिकर्षण से)।'
          ]
        },
        {
          heading: '4. द्विध्रुव आघूर्ण ($\\mu$) एवं हाइड्रोजन बंध (Hydrogen Bonding)',
          points: [
            'द्विध्रुव आघूर्ण $\\mu = q \\times d$ एक सदिश है जिसकी दिशा $\\delta^+$ से $\\delta^-$ (और केंद्रीय परमाणु से एकाकी युग्म की ओर) होती है। $1\\text{ D} = 3.335 \\times 10^{-30}\\text{ C}\\cdot\\text{m}$।',
            'शून्य द्विध्रुव आघूर्ण ($\\mu = 0$): पूर्णतः सममित ज्यामिति जिनमें सभी पार्श्व परमाणु समान हों और कोई lp न हो ($CO_2, BF_3, CH_4, PCl_5, SF_6, PCl_3F_2$) या lp एक-दूसरे को निरस्त करें ($XeF_2, XeF_4, I_3^-$)।',
            'क्लासिक तुलना: $\\mu(NH_3) = 1.47\\text{ D} > \\mu(NF_3) = 0.23\\text{ D}$, क्योंकि $NH_3$ में $N-H$ बंध द्विध्रुव और lp द्विध्रुव एक ही दिशा में जुड़ते हैं, जबकि $NF_3$ में विपरीत दिशा में घटते हैं।',
            'अंतरा-अणुक (Intermolecular) H-बंध ($F, O, N$ से जुड़ा $H$) क्वथनांक और विलेयता बढ़ाता है ($H_2O > H_2Te > H_2Se > H_2S$; $HF > HI > HBr > HCl$; $p$-नाइट्रोफीनॉल का क्वथनांक $o$-नाइट्रोफीनॉल से अधिक)।',
            'अंतः-अणुक (Intramolecular) H-बंध (जैसे $o$-नाइट्रोफीनॉल, सैलिसिलैल्डिहाइड) क्वथनांक घटाता है और यौगिक को भाप-वाष्पशील (steam volatile) बनाता है।'
          ]
        },
        {
          heading: '5. अणु कक्षक सिद्धांत (Molecular Orbital Theory — MOT)',
          points: [
            'कुल इलेक्ट्रॉन $\\le 14$ ($B_2, C_2, N_2$) में $2s\\text{-}2p$ मिश्रण के कारण $\\sigma_{2p_z}$, $\\pi_{2p_x} = \\pi_{2p_y}$ के ऊपर रहता है। $> 14$ इलेक्ट्रॉन ($O_2, F_2, Ne_2$) में मिश्रण नहीं होता, अतः $\\sigma_{2p_z}$ नीचे रहता है।',
            'प्रमुख NCERT MOT तथ्य: $B_2$ ($10\\,e^-$, $BO=1$) और $O_2$ ($16\\,e^-$, $BO=2$) अनुचुंबकीय (Paramagnetic, 2 अयुग्मित $e^-$) हैं। $C_2$ ($12\\,e^-$, $BO=2$) प्रतिचुंबकीय है और इसके द्विबंध में केवल दो $\\pi$-बंध होते हैं!',
            '$O_2$ श्रेणी बंध क्रम व लंबाई: $O_2^+ (2.5) > O_2 (2.0) > O_2^- (1.5) > O_2^{2-} (1.0)$। बंध लंबाई ठीक उलटी: $O_2^+ < O_2 < O_2^- < O_2^{2-}$।',
            '$BO = 0$ वाली स्पीशीज़ ($He_2, Be_2, Ne_2$) का अस्तित्व नहीं होता। भिन्नात्मक बंध क्रम वाली स्पीशीज़ ($H_2^+, O_2^+, O_2^-, N_2^+, N_2^-$) सदैव अनुचुंबकीय (विषम इलेक्ट्रॉन) होती हैं।',
            '$N_2 \\to N_2^+$ में इलेक्ट्रॉन आबंधन (bonding) MO से निकलता है ($BO$: $3 \\to 2.5$, बंध कमजोर), जबकि $O_2 \\to O_2^+$ में प्रति-आबंधन ($\\pi^*$) MO से निकलता है ($BO$: $2 \\to 2.5$, बंध मजबूत!)।'
          ]
        }
      ],
      formulas: [
        { name: 'स्टेरिक संख्या (संकरण सूत्र)', expr: '$SN = \\frac{1}{2}(V + M - C + A)$' },
        { name: 'औपचारिक आवेश (Formal Charge)', expr: '$FC = V - L - \\frac{B}{2}$' },
        { name: 'MOT बंध क्रम (Bond Order)', expr: '$BO = \\frac{N_b - N_a}{2}$' },
        { name: 'अनुनाद बंध क्रम', expr: '$BO = \\frac{\\text{कुल बंध संख्या}}{\\text{अनुनादी स्थितियाँ}}$' },
        { name: 'द्विध्रुव आघूर्ण व % आयनिक लक्षण', expr: '$\\mu = q \\times d, \\quad \\%\\text{ आयनिक} = \\frac{\\mu_{\\text{obs}}}{\\mu_{\\text{calc}}} \\times 100\\%$' },
        { name: 'MOT ऊर्जा क्रम ($\\le 14\\,e^-$)', expr: '$\\sigma_{1s}, \\sigma^*_{1s}, \\sigma_{2s}, \\sigma^*_{2s}, (\\pi_{2p_x} = \\pi_{2p_y}) < \\sigma_{2p_z} < (\\pi^*_{2p_x} = \\pi^*_{2p_y}) < \\sigma^*_{2p_z}$' },
        { name: 'MOT ऊर्जा क्रम ($> 14\\,e^-$)', expr: '$\\sigma_{1s}, \\sigma^*_{1s}, \\sigma_{2s}, \\sigma^*_{2s}, \\sigma_{2p_z} < (\\pi_{2p_x} = \\pi_{2p_y}) < (\\pi^*_{2p_x} = \\pi^*_{2p_y}) < \\sigma^*_{2p_z}$' },
        { name: 'बंध ऊर्जा व बंध लंबाई संबंध', expr: '$\\text{बंध ऊर्जा} \\propto BO \\propto \\frac{1}{\\text{बंध लंबाई}}$' },
        { name: 'जालक ऊर्जा अनुपात', expr: '$U \\propto \\frac{|q_+ q_-|}{r_+ + r_-}$' },
        { name: 'बैक-बॉन्डिंग से ज्यामिति बदलाव', expr: '$N(CH_3)_3\\,(sp^3,\\text{ पिरामिडीय}) \\text{ बनाम } N(SiH_3)_3\\,(sp^2,\\text{ समतलीय})$' }
      ],
      tricks: [
        'स्टार ट्रिक: 14-इलेक्ट्रॉन MOT पिरामिड — $14\\,e^- \\implies BO = 3.0$। हर $\\pm 1$ इलेक्ट्रॉन पर $BO$ को $0.5$ घटा दें! ($13,15 \\to 2.5$; $12,16 \\to 2.0$; $11,17 \\to 1.5$; $10,18 \\to 1.0$; $8,20 \\to 0$)।',
        'स्टार ट्रिक: चुंबकीय प्रकृति तुरंत पहचानें — विषम इलेक्ट्रॉन = सदैव अनुचुंबकीय। सम इलेक्ट्रॉन = प्रतिचुंबकीय, अपवाद केवल $10\\,e^-$ ($B_2$) और $16\\,e^-$ ($O_2, S_2$) जो अनुचुंबकीय हैं!',
        'स्टार ट्रिक: TBP ($sp^3d$) स्थान नियम — एकाकी युग्म (lp) और द्विबंध सदैव भूमध्यरेखीय (equatorial) स्थान पर; सर्वाधिक विद्युत-ऋणात्मक परमाणु ($F$) सदैव अक्षीय (axial) स्थान पर।',
        'स्टार ट्रिक: सम-संरचनात्मक (Isostructural) जाँच — बस संयोजी इलेक्ट्रॉन गिन लें! जैसे $XeF_2, I_3^-, ICl_2^-$ सभी में $22$ संयोजी $e^-$ (3 lp + 2 bp = रेखीय); $XeF_4, ICl_4^-$ में $36$ संयोजी $e^-$ (वर्ग समतलीय)।'
      ],
      pyqFocus: [
        '$O_2^+, O_2, O_2^-, O_2^{2-}$, $B_2, C_2, N_2^+$ पर MOT आधारित प्रश्न (बंध क्रम, बंध लंबाई, अनुचुंबकीय/प्रतिचुंबकीय और HOMO की प्रकृति) लगभग हर JEE Main शिफ्ट में पूछे जाते हैं।',
        'इंटरहैलोजन ($ClF_3, BrF_5, I_3^-$) और ज़ीनॉन यौगिकों ($XeF_2, XeF_4, XeF_6, XeOF_4, XeO_3$) में एकाकी युग्मों की संख्या व VSEPR आकृति पर सीधा 4-अंक का प्रश्न आता है।',
        'दी गई सूची में से ध्रुवीय बनाम अध्रुवीय ($\\mu = 0$) अणु पहचानना ($NF_3$ vs $NH_3$, $SF_4$, $XeF_4$, $PCl_3F_2$) NTA का सबसे क्लासिक पैटर्न है।'
      ]
    }
  },

  // =========================================================================
  // 3. p-BLOCK ELEMENTS (TRENDS & KEY PROPERTIES)
  // =========================================================================
  {
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    weight: 2,
    readTime: '7 min',
    teacherStyle: 'Manzil 2027 · Inorganic Chem (Om Pandey Sir style)',
    youtubeQuery: 'Manzil 2027 p Block Elements JEE Wallah',
    diagrams: [],
    en: {
      title: 'p-Block Elements (Trends & Key Properties)',
      tagline: 'Rationalized 2027 syllabus — Inert pair effect, hydrides, oxoacids & Xenon chemistry',
      topics: [
        {
          heading: '1. Inert Pair Effect & Anomalous 2nd-Period Behavior',
          points: [
            'Inert Pair Effect: Reluctance of outer $ns^2$ electrons to participate in bonding in heavier $p$-block elements ($Tl, Pb, Bi$) due to poor shielding of intervening $d$ and $f$ electrons.',
            'Lower oxidation state (Group OS $- 2$) becomes more stable down Groups 13, 14, 15: $Tl^+ > Tl^{3+}$, $Pb^{2+} > Pb^{4+}$, $Bi^{3+} > Bi^{5+}$. Hence $PbO_2$ and $BiF_5$ are strong oxidizing agents!',
            'Anomalous behavior of $B, C, N, O, F$: small size, high EN, high $IE$, and ABSENCE of vacant $d$-orbitals restrict their maximum covalency to $4$ (so $BF_4^-$ exists, $[AlF_6]^{3-}$ exists, but $[BF_6]^{3-}$ and $NF_5$ do NOT exist).',
            '2nd-period elements readily form strong $p\\pi\\text{-}p\\pi$ multiple bonds ($N\\equiv N$, $O=O$, $C=O$), while heavier congeners prefer single bonds ($P_4$ tetrahedral, $S_8$ puckered crown ring).'
          ]
        },
        {
          heading: '2. Group 13 (Boron Family) & Group 14 (Carbon Family)',
          points: [
            'Lewis acidity of Boron trihalides: $BF_3 < BCl_3 < BBr_3 < BI_3$ (reverse of EN expectation!) because $2p\\pi\\text{-}2p\\pi$ back bonding from $F$ to $B$ is strongest in $BF_3$, reducing its electron deficiency.',
            'Diborane ($B_2H_6$): Two $3c\\text{-}2e$ bridging $B\\text{-}H\\text{-}B$ ("banana") bonds and four terminal $2c\\text{-}2e$ $B\\text{-}H$ bonds; both $B$ atoms are $sp^3$ hybridized. Boric acid $B(OH)_3$ is a weak MONOBASIC Lewis acid (accepts $OH^-$ from $H_2O$).',
            'Catenation in Group 14: $C \\gg Si > Ge \\approx Sn$ ($Pb$ shows no catenation). $CO_2$ is a discrete linear gas ($p\\pi\\text{-}p\\pi$), whereas $SiO_2$ is a giant 3D covalent solid ($sp^3$ $Si$, each $Si$ bonded to 4 $O$).',
            'Hydrolysis of tetrahalides: $CCl_4$ does NOT hydrolyze in water (no vacant $d$-orbitals on $C$), while $SiCl_4$ hydrolyzes vigorously to silicic acid $Si(OH)_4$ via $d$-orbital attack.'
          ]
        },
        {
          heading: '3. Group 15 (Nitrogen Family) — Hydrides, Halides & Oxoacids',
          points: [
            'Hydrides ($NH_3, PH_3, AsH_3, SbH_3, BiH_3$): Basicity & thermal stability DECREASE down the group ($NH_3 > PH_3 > AsH_3 > SbH_3 > BiH_3$); reducing character INCREASES down the group ($BiH_3$ is strongest reductant).',
            'Group 15 hydride Boiling Point order (NCERT trap!): $PH_3 < AsH_3 < NH_3 < SbH_3 < BiH_3$ ($NH_3$ has H-bonding, yet $SbH_3$ & $BiH_3$ surpass it due to larger molar mass/van der Waals forces).',
            'White $P_4$ (tetrahedral, $60^\\circ$ angle strain, very reactive, glows in dark) vs Red $P$ (polymeric chain, less reactive) vs Black $P$ (most stable). $PCl_5$ is trigonal bipyramidal in gas phase, but ionic $[PCl_4]^+[PCl_6]^-$ (tetrahedral + octahedral) in solid state!',
            'Phosphorus Oxoacids (every P has one $P=O$ & at least one $P-OH$): $H_3PO_2$ (hypophosphorous, $2$ $P-H$, monobasic, strong reductant), $H_3PO_3$ (phosphorous, $1$ $P-H$, dibasic, reductant), $H_3PO_4$ (orthophosphoric, $0$ $P-H$, tribasic, non-reducing).'
          ]
        },
        {
          heading: '4. Group 16 (Oxygen Family) — Hydrides, $SF_6$ & S-Oxoacids',
          points: [
            'Group 16 hydrides ($H_2O, H_2S, H_2Se, H_2Te$): Acidic strength & reducing character INCREASE down the group ($H_2O < H_2S < H_2Se < H_2Te$) as $E-H$ bond enthalpy decreases. Boiling Point: $H_2S < H_2Se < H_2Te < H_2O$.',
            '$SF_6$ is kinetically inert and resists hydrolysis because 6 $F$ atoms sterically shield $S$, whereas $SF_4$ (see-saw) hydrolyzes readily to $SO_2 + HF$.',
            'Key Sulphur Oxoacids: $H_2SO_4$ (OS $+6$), Oleum $H_2S_2O_7$ (pyrosulphuric, one $S-O-S$ bond), Caro’s acid $H_2SO_5$ (one peroxo $-O-O-$ linkage, OS of $S = +6$), Marshall’s acid $H_2S_2O_8$ (one $S-O-O-S$ peroxo linkage, OS of $S = +6$).',
            'Thiosulphuric acid $H_2S_2O_3$ has one $S=S$ bond (central $S$ is $+6$, terminal $S$ is $-2$; average $+2$).'
          ]
        },
        {
          heading: '5. Group 17 (Halogens) & Group 18 (Noble Gases)',
          points: [
            'Halogen $X-X$ Bond Dissociation Enthalpy exception: $Cl_2 > Br_2 > F_2 > I_2$ ($F_2$ is low due to strong lone-pair–lone-pair repulsion on tiny $F$ atoms). Yet oxidizing power is $F_2 > Cl_2 > Br_2 > I_2$ (high hydration enthalpy of $F^-$).',
            'Hydrohalic acids: Acidic & reducing strength $HF < HCl < HBr < HI$; Boiling point $HCl < HBr < HI < HF$ (H-bonding in $HF$).',
            'Chlorine oxoacids: Acidic strength & thermal stability increase with $+OS$ of $Cl$: $HOCl (+1) < HClO_2 (+3) < HClO_3 (+5) < HClO_4 (+7)$, while oxidizing power is REVERSE ($HOCl$ strongest oxidant).',
            'Interhalogens ($XX\', XX\'_3, XX\'_5, XX\'_7$ where $X$ is larger halogen): ALL are covalent, diamagnetic, and MORE reactive than parent halogens (EXCEPT $F_2$) because the $X-X\'$ bond is weaker than $X-X$.',
            'Noble Gases: Only $Xe$ forms extensive stable fluorides/oxides (first compound $Xe^+[PtF_6]^-$ by Neil Bartlett). Hydrolysis: $XeF_2$ oxidizes water to $O_2$; $XeF_4$ disproportionates to $Xe + XeO_3 + O_2 + HF$; $XeF_6$ hydrolyzes completely to $XeO_3$ (pyramidal, explosive) and partially to $XeOF_4$ / $XeO_2F_2$.'
          ]
        }
      ],
      formulas: [
        { name: 'Boron Halide Lewis Acidity', expr: '$BF_3 < BCl_3 < BBr_3 < BI_3$' },
        { name: 'Boric Acid Monobasic Lewis Action', expr: '$B(OH)_3 + 2H_2O \\rightleftharpoons [B(OH)_4]^- + H_3O^+$' },
        { name: 'Inert Pair Stability Orders', expr: '$Tl^+ > Tl^{3+}, \\quad Pb^{2+} > Pb^{4+}, \\quad Bi^{3+} > Bi^{5+}$' },
        { name: 'Group 15 Hydride BP & Basicity', expr: '$\\text{BP: } PH_3 < AsH_3 < NH_3 < SbH_3 < BiH_3; \\quad \\text{Basicity: } NH_3 > PH_3 > AsH_3 > SbH_3 > BiH_3$' },
        { name: 'Group 16 Hydride BP & Acidity', expr: '$\\text{BP: } H_2S < H_2Se < H_2Te < H_2O; \\quad \\text{Acidity: } H_2O < H_2S < H_2Se < H_2Te$' },
        { name: 'Halogen $X-X$ BDE Order', expr: '$Cl_2 > Br_2 > F_2 > I_2$' },
        { name: 'Chlorine Oxoacid Acidity Order', expr: '$HOCl < HClO_2 < HClO_3 < HClO_4$' },
        { name: 'P-Oxoacids Basicity ($P-OH$ count)', expr: '$H_3PO_2\\,(1) < H_3PO_3\\,(2) < H_3PO_4\\,(3)$' },
        { name: '$XeF_4$ Disproportionation Hydrolysis', expr: '$6XeF_4 + 12H_2O \\to 4Xe + 2XeO_3 + 24HF + 3O_2$' },
        { name: '$XeF_6$ Complete & Partial Hydrolysis', expr: '$XeF_6 + 3H_2O \\to XeO_3 + 6HF; \\quad XeF_6 + H_2O \\to XeOF_4 + 2HF$' }
      ],
      tricks: [
        'Star Trick: P-Oxoacid Basicity Rule — Always draw one $P=O$ first, then attach remaining $O$ as $P-OH$ (acidic $H$), and leftover $H$ directly as $P-H$ (reducing, NOT acidic!). So $H_3PO_2$ has 1 $OH$ + 2 $P-H$.',
        'Star Trick: S-Oxoacid Peroxo Check — Calculate oxidation state of $S$ using normal formula. If calculated $OS > +6$ (maximum group OS!), there MUST be a peroxo ($-O-O-$) bond (e.g., $H_2SO_5$ gives $+8 \\implies$ 1 peroxo bond; $H_2S_2O_8$ gives $+7 \\implies$ 1 peroxo bond)!',
        'Star Trick: Halogen BDE Mnemonic — "Cal Barfi" ($Cl_2 > Br_2 > F_2 > I_2$). $F_2$ falls behind $Br_2$ because of intense lone-pair repulsion on small $F$ atoms.',
        'Star Trick: Inert Pair Oxidizer Check — Whenever a heavy bottom element ($Tl, Pb, Bi$) sits in its MAXIMUM group oxidation state ($Tl^{3+}, Pb^{4+}, Bi^{5+}$), it desperately wants to drop by 2 $\\implies$ STRONG oxidizing agent!'
      ],
      pyqFocus: [
        'Structures, basicity, and number of $P-H / P-OH / S-O-S / S-O-O-S$ bonds in oxoacids of Phosphorus ($H_3PO_2, H_3PO_3, H_4P_2O_7$) and Sulphur ($H_2SO_5, H_2S_2O_7, H_2S_2O_8$) are asked repeatedly.',
        'Anomalous trends in Group 13–17: $BF_3 < BCl_3 < BBr_3 < BI_3$, $Cl_2 > Br_2 > F_2 > I_2$, Group 15/16/17 hydride boiling points, and solid $PCl_5$ / $PBr_5$ ionic forms ($[PCl_4]^+[PCl_6]^-$ vs $[PBr_4]^+Br^-$).',
        'Xenon compound hydrolysis products ($XeF_2, XeF_4, XeF_6$) and shapes ($XeO_3$ pyramidal, $XeOF_4$ square pyramidal, $XeO_2F_2$ see-saw) remain high-yield even in the rationalized 2027 syllabus.'
      ]
    },
    hi: {
      title: 'p-ब्लॉक के तत्व — रुझान एवं मुख्य गुण (p-Block Elements)',
      tagline: 'नवीनतम 2027 सिलेबस — अक्रिय युग्म प्रभाव, हाइड्राइड, ऑक्सी-अम्ल और ज़ीनॉन रसायन',
      topics: [
        {
          heading: '1. अक्रिय युग्म प्रभाव (Inert Pair Effect) एवं द्वितीय आवर्त का असंगत व्यवहार',
          points: [
            'अक्रिय युग्म प्रभाव: भारी $p$-ब्लॉक तत्वों ($Tl, Pb, Bi$) में बाह्य $ns^2$ इलेक्ट्रॉनों की आबंधन में भाग न लेने की प्रवृत्ति, जो भीतरी $d$ और $f$ इलेक्ट्रॉनों के दुर्बल परिरक्षण के कारण होती है।',
            'वर्ग 13, 14, 15 में नीचे जाने पर निम्न ऑक्सीकरण अवस्था (वर्ग OS $- 2$) अधिक स्थायी होती है: $Tl^+ > Tl^{3+}$, $Pb^{2+} > Pb^{4+}$, $Bi^{3+} > Bi^{5+}$। अतः $PbO_2$ और $BiF_5$ प्रबल ऑक्सीकारक हैं!',
            '$B, C, N, O, F$ का असंगत व्यवहार: छोटा आकार, उच्च EN, उच्च $IE$ और रिक्त $d$-कक्षकों की अनुपस्थिति के कारण इनकी अधिकतम सहसंयोजकता $4$ तक सीमित रहती है ($BF_4^-$ व $[AlF_6]^{3-}$ बनते हैं, पर $[BF_6]^{3-}$ व $NF_5$ नहीं बनते)।',
            'दूसरे आवर्त के तत्व प्रबल $p\\pi\\text{-}p\\pi$ बहु-बंध ($N\\equiv N$, $O=O$, $C=O$) बनाते हैं, जबकि भारी तत्व एकल बंध पसंद करते हैं ($P_4$ चतुष्फलकीय, $S_8$ मुकुट वलय)।'
          ]
        },
        {
          heading: '2. वर्ग 13 (बोरॉन परिवार) एवं वर्ग 14 (कार्बन परिवार)',
          points: [
            'बोरॉन ट्राईहैलाइडों की लुईस अम्लीयता: $BF_3 < BCl_3 < BBr_3 < BI_3$ (EN के विपरीत क्रम!), क्योंकि $BF_3$ में $F$ से $B$ की ओर $2p\\pi\\text{-}2p\\pi$ बैक-बॉन्डिंग सबसे प्रबल होती है।',
            'डाइबोरेन ($B_2H_6$): दो $3c\\text{-}2e$ सेतु $B\\text{-}H\\text{-}B$ ("बनाना") बंध और चार सिरा $2c\\text{-}2e$ $B\\text{-}H$ बंध; दोनों $B$ परमाणु $sp^3$ संकरित हैं। बोरिक अम्ल $B(OH)_3$ एक दुर्बल एक-क्षारकीय (monobasic) लुईस अम्ल है।',
            'वर्ग 14 में श्रृंखलन (Catenation): $C \\gg Si > Ge \\approx Sn$ ($Pb$ में नहीं)। $CO_2$ एक रेखीय गैस है ($p\\pi\\text{-}p\\pi$), जबकि $SiO_2$ एक विशाल 3D सहसंयोजक ठोस है ($sp^3$ $Si$, प्रत्येक $Si$ चार $O$ से जुड़ा)।',
            'टेट्राहैलाइडों का जल-अपघटन: $CCl_4$ जल-अपघटित नहीं होता ($C$ पर रिक्त $d$-कक्षक नहीं), जबकि $SiCl_4$ आसानी से जल-अपघटित होकर सिलिसिक अम्ल $Si(OH)_4$ देता है।'
          ]
        },
        {
          heading: '3. वर्ग 15 (नाइट्रोजन परिवार) — हाइड्राइड, हैलाइड एवं ऑक्सी-अम्ल',
          points: [
            'हाइड्राइड ($NH_3, PH_3, AsH_3, SbH_3, BiH_3$): क्षारीयता व ऊष्मीय स्थायित्व वर्ग में नीचे घटता है ($NH_3 > PH_3 > AsH_3 > SbH_3 > BiH_3$); अपचायक क्षमता नीचे बढ़ती है ($BiH_3$ प्रबलतम अपचायक)।',
            'वर्ग 15 हाइड्राइड क्वथनांक क्रम (NCERT ट्रैप!): $PH_3 < AsH_3 < NH_3 < SbH_3 < BiH_3$ ($NH_3$ में H-बंध के बावजूद उच्च अणुभार के कारण $SbH_3$ और $BiH_3$ का क्वथनांक अधिक होता है)।',
            'श्वेत $P_4$ ($60^\\circ$ कोणीय तनाव, सर्वाधिक क्रियाशील, अंधेरे में चमकता है) बनाम लाल $P$ (बहुलक श्रृंखला) बनाम काला $P$ (सर्वाधिक स्थायी)। ठोस $PCl_5$ आयनिक $[PCl_4]^+[PCl_6]^-$ के रूप में रहता है!',
            'फॉस्फोरस के ऑक्सी-अम्ल (प्रत्येक में एक $P=O$ व कम-से-कम एक $P-OH$): $H_3PO_2$ ($2$ $P-H$, एक-क्षारकीय, प्रबल अपचायक), $H_3PO_3$ ($1$ $P-H$, द्वि-क्षारकीय, अपचायक), $H_3PO_4$ ($0$ $P-H$, त्रि-क्षारकीय, अन-अपचायक)।'
          ]
        },
        {
          heading: '4. वर्ग 16 (ऑक्सीजन परिवार) — हाइड्राइड, $SF_6$ एवं सल्फर के ऑक्सी-अम्ल',
          points: [
            'वर्ग 16 हाइड्राइड ($H_2O, H_2S, H_2Se, H_2Te$): अम्लीय प्रबलता व अपचायक गुण नीचे बढ़ते हैं ($H_2O < H_2S < H_2Se < H_2Te$) क्योंकि $E-H$ बंध एन्थैल्पी घटती है। क्वथनांक: $H_2S < H_2Se < H_2Te < H_2O$।',
            '$SF_6$ गतिक रूप से अक्रिय है और जल-अपघटित नहीं होता क्योंकि 6 $F$ परमाणु $S$ को त्रिविम रूप से ढँक लेते हैं, जबकि $SF_4$ आसानी से जल-अपघटित होकर $SO_2 + HF$ बनाता है।',
            'प्रमुख सल्फर ऑक्सी-अम्ल: $H_2SO_4$ (OS $+6$), ओलियम $H_2S_2O_7$ (एक $S-O-S$ बंध), कैरो अम्ल $H_2SO_5$ (एक परॉक्सो $-O-O-$ बंध, $S$ का OS $= +6$), मार्शल अम्ल $H_2S_2O_8$ (एक $S-O-O-S$ परॉक्सो बंध, $S$ का OS $= +6$)।',
            'थायोसल्फ्यूरिक अम्ल $H_2S_2O_3$ में एक $S=S$ बंध होता है (केंद्रीय $S = +6$, सिरा $S = -2$; औसत $+2$)।'
          ]
        },
        {
          heading: '5. वर्ग 17 (हैलोजन) एवं वर्ग 18 (उत्कृष्ट गैसें)',
          points: [
            'हैलोजन $X-X$ बंध वियोजन एन्थैल्पी अपवाद: $Cl_2 > Br_2 > F_2 > I_2$ ($F$ के छोटे आकार व एकाकी युग्म प्रतिकर्षण से $F_2$ कम)। फिर भी ऑक्सीकारक क्षमता $F_2 > Cl_2 > Br_2 > I_2$ ($F^-$ की उच्च जलयोजन एन्थैल्पी)।',
            'हाइड्रोहैलिक अम्ल: अम्लीयता व अपचायक क्षमता $HF < HCl < HBr < HI$; क्वथनांक $HCl < HBr < HI < HF$ ($HF$ में H-बंध)।',
            'क्लोरीन के ऑक्सी-अम्ल: $+OS$ बढ़ने पर अम्लीय प्रबलता व ऊष्मीय स्थायित्व बढ़ता है: $HOCl (+1) < HClO_2 (+3) < HClO_3 (+5) < HClO_4 (+7)$, जबकि ऑक्सीकारक क्षमता ठीक उलटी ($HOCl$ सर्वाधिक)।',
            'इंटरहैलोजन ($XX\', XX\'_3, XX\'_5, XX\'_7$, जहाँ $X$ बड़ा हैलोजन है): सभी सहसंयोजक, प्रतिचुंबकीय और अपने मूल हैलोजनों ($F_2$ को छोड़कर) से अधिक क्रियाशील होते हैं क्योंकि $X-X\'$ बंध दुर्बल होता है।',
            'उत्कृष्ट गैसें: केवल $Xe$ स्थायी फ्लोराइड/ऑक्साइड बनाता है (प्रथम यौगिक $Xe^+[PtF_6]^-$ — नील बार्टलेट)। जल-अपघटन: $XeF_2$ जल से $O_2$ देता है; $XeF_4$ असमानुपातन कर $Xe + XeO_3 + O_2 + HF$ देता है; $XeF_6$ पूर्ण जल-अपघटन से $XeO_3$ (विस्फोटक) और आंशिक से $XeOF_4 / XeO_2F_2$ देता है।'
          ]
        }
      ],
      formulas: [
        { name: 'बोरॉन हैलाइड लुईस अम्लीयता', expr: '$BF_3 < BCl_3 < BBr_3 < BI_3$' },
        { name: 'बोरिक अम्ल का लुईस अम्ल व्यवहार', expr: '$B(OH)_3 + 2H_2O \\rightleftharpoons [B(OH)_4]^- + H_3O^+$' },
        { name: 'अक्रिय युग्म स्थायित्व क्रम', expr: '$Tl^+ > Tl^{3+}, \\quad Pb^{2+} > Pb^{4+}, \\quad Bi^{3+} > Bi^{5+}$' },
        { name: 'वर्ग 15 हाइड्राइड क्वथनांक व क्षारीयता', expr: '$\\text{BP: } PH_3 < AsH_3 < NH_3 < SbH_3 < BiH_3; \\quad \\text{क्षारीयता: } NH_3 > PH_3 > AsH_3 > SbH_3 > BiH_3$' },
        { name: 'वर्ग 16 हाइड्राइड क्वथनांक व अम्लीयता', expr: '$\\text{BP: } H_2S < H_2Se < H_2Te < H_2O; \\quad \\text{अम्लीयता: } H_2O < H_2S < H_2Se < H_2Te$' },
        { name: 'हैलोजन $X-X$ बंध वियोजन ऊर्जा', expr: '$Cl_2 > Br_2 > F_2 > I_2$' },
        { name: 'क्लोरीन ऑक्सी-अम्ल अम्लीयता क्रम', expr: '$HOCl < HClO_2 < HClO_3 < HClO_4$' },
        { name: 'फॉस्फोरस ऑक्सी-अम्ल क्षारकता ($P-OH$)', expr: '$H_3PO_2\\,(1) < H_3PO_3\\,(2) < H_3PO_4\\,(3)$' },
        { name: '$XeF_4$ असमानुपातन जल-अपघटन', expr: '$6XeF_4 + 12H_2O \\to 4Xe + 2XeO_3 + 24HF + 3O_2$' },
        { name: '$XeF_6$ पूर्ण व आंशिक जल-अपघटन', expr: '$XeF_6 + 3H_2O \\to XeO_3 + 6HF; \\quad XeF_6 + H_2O \\to XeOF_4 + 2HF$' }
      ],
      tricks: [
        'स्टार ट्रिक: P-ऑक्सीअम्ल क्षारकता नियम — पहले एक $P=O$ बनाएँ, फिर बचे $O$ को $P-OH$ (अम्लीय $H$) में जोड़ें और शेष $H$ को सीधे $P-H$ (अपचायक, अम्लीय नहीं!) लगाएँ। अतः $H_3PO_2$ में 1 $OH$ + 2 $P-H$।',
        'स्टार ट्रिक: S-ऑक्सीअम्ल परॉक्सो जाँच — सामान्य सूत्र से $S$ का OS निकालें। यदि मान $+6$ (अधिकतम वर्ग OS) से अधिक आए, तो परॉक्सो ($-O-O-$) बंध पक्का है (जैसे $H_2SO_5 \\to +8$, $H_2S_2O_8 \\to +7 \\implies$ 1 परॉक्सो बंध)!',
        'स्टार ट्रिक: हैलोजन BDE मंत्र — "कल बर्फी" ($Cl_2 > Br_2 > F_2 > I_2$)। छोटे $F$ परमाणुओं के lp-lp प्रतिकर्षण से $F_2$, $Br_2$ के पीछे आ जाता है।',
        'स्टार ट्रिक: अक्रिय युग्म ऑक्सीकारक पहचान — जब भी नीचे का भारी तत्व ($Tl, Pb, Bi$) अपनी अधिकतम वर्ग अवस्था ($Tl^{3+}, Pb^{4+}, Bi^{5+}$) में हो, वह 2 अंक नीचे गिरना चाहता है $\\implies$ प्रबल ऑक्सीकारक!'
      ],
      pyqFocus: [
        'फॉस्फोरस ($H_3PO_2, H_3PO_3, H_4P_2O_7$) और सल्फर ($H_2SO_5, H_2S_2O_7, H_2S_2O_8$) के ऑक्सी-अम्लों की संरचना, क्षारकता और $P-H / S-O-S / S-O-O-S$ बंधों की गिनती बार-बार पूछी जाती है।',
        'वर्ग 13–17 के प्रमुख अपवाद: $BF_3 < BCl_3 < BBr_3 < BI_3$, $Cl_2 > Br_2 > F_2 > I_2$, हाइड्राइडों के क्वथनांक और ठोस $PCl_5 / PBr_5$ के आयनिक रूप ($[PCl_4]^+[PCl_6]^-$ बनाम $[PBr_4]^+Br^-$)।',
        'ज़ीनॉन यौगिकों ($XeF_2, XeF_4, XeF_6$) के जल-अपघटन उत्पाद और आकृतियाँ ($XeO_3$ पिरामिडीय, $XeOF_4$ वर्ग पिरामिडीय, $XeO_2F_2$ सी-सॉ) नए 2027 सिलेबस में भी बेहद महत्वपूर्ण हैं।'
      ]
    }
  },

  // =========================================================================
  // 4. d & f-BLOCK ELEMENTS
  // =========================================================================
  {
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    weight: 1,
    readTime: '7 min',
    teacherStyle: 'Manzil 2027 · Inorganic Chem (Om Pandey Sir style)',
    youtubeQuery: 'Manzil 2027 d and f Block Elements JEE Wallah',
    diagrams: [],
    en: {
      title: 'd & f-Block Elements',
      tagline: 'Every NCERT $E^\\circ$ anomaly, $KMnO_4/K_2Cr_2O_7$ redox reaction & Lanthanoid contraction',
      topics: [
        {
          heading: '1. 3d-Series Configurations, Radii & Physical Properties',
          points: [
            'Transition elements must have an incompletely filled $d$-subshell in ground state or any common oxidation state. Hence $Zn, Cd, Hg$ ($d^{10}$) are NOT transition metals (only $d$-block elements).',
            '3d configuration exceptions: $Cr (24) = [Ar]3d^5 4s^1$ and $Cu (29) = [Ar]3d^{10} 4s^1$ (exchange energy + symmetrical distribution). In 4d series, $Pd (46) = [Kr]4d^{10} 5s^0$ is the only element with zero $s$-electrons!',
            'Atomic radii in 3d: decrease from $Sc \\to Cr$, stay nearly constant for $Fe, Co, Ni$ (nuclear pull balanced by $d$-electron repulsion), and slightly increase at $Cu, Zn$. $4d \\approx 5d$ radii due to lanthanoid contraction.',
            'High enthalpy of atomization & melting point peak at $Cr, Mo, W$ (max unpaired $d$-electrons), with an anomalous dip at $Mn$ and $Tc$ (half-filled $d^5$ holds electrons tightly, weakening metallic bonding).'
          ]
        },
        {
          heading: '2. Oxidation States, $E^\\circ$ Values, Magnetism & Color',
          points: [
            'Maximum OS in 3d is $+7$ in $Mn$ (in oxides $Mn_2O_7$, whereas max fluoride is $MnF_4$ because $O$ forms multiple $p\\pi\\text{-}d\\pi$ bonds). $Sc$ shows ONLY $+3$ and $Zn$ shows ONLY $+2$ in compounds.',
            '$E^\\circ(M^{2+}/M)$ is POSITIVE ONLY for $Cu$ ($+0.34\\text{ V}$) in 3d series — its high $\\Delta_{\\text{atom}}H$ and $IE_1 + IE_2$ are NOT compensated by hydration enthalpy. Hence $Cu$ cannot liberate $H_2$ from dilute acids.',
            'More negative dips in $E^\\circ(M^{2+}/M)$ occur at $Mn$ ($d^5$ stability), $Zn$ ($d^{10}$ stability), and $Ni$ (very high negative hydration enthalpy).',
            '$E^\\circ(M^{3+}/M^{2+})$ trends: $Mn^{3+} (+1.57\\text{ V})$ and $Co^{3+} (+1.97\\text{ V})$ are strong oxidants; $Cr^{2+} (-0.41\\text{ V})$ is a strong reductant (gives stable $t_{2g}^3$ $Cr^{3+}$); $Fe^{3+}/Fe^{2+}$ is moderate ($+0.77\\text{ V}$).',
            'Color arises from $d\\text{-}d$ transitions ($d^1\\text{--}d^9$ ions). $d^0$ ($Sc^{3+}, Ti^{4+}, V^{5+}$) and $d^{10}$ ($Cu^+, Zn^{2+}$) ions are colorless. Exception: $MnO_4^-$ (purple), $CrO_4^{2-}$ (yellow), $Cr_2O_7^{2-}$ (orange) are intensely colored via Ligand-to-Metal Charge Transfer (LMCT) despite $d^0$!'
          ]
        },
        {
          heading: '3. Potassium Dichromate ($K_2Cr_2O_7$) — Prep & Reactions',
          points: [
            'Preparation from Chromite ore ($FeCr_2O_4$): (1) Roast with $Na_2CO_3 + O_2 \\to Na_2CrO_4$ (yellow) $+ Fe_2O_3$. (2) Acidify with $H_2SO_4 \\to Na_2Cr_2O_7$ (orange). (3) Treat with $KCl \\to K_2Cr_2O_7$ (less soluble, crystallizes out).',
            'pH-dependent equilibrium: Yellow chromate ($CrO_4^{2-}$, tetrahedral) converts to orange dichromate ($Cr_2O_7^{2-}$) in ACIDIC medium, and reverses back to yellow chromate in BASIC medium.',
            'Structure of $Cr_2O_7^{2-}$: Two tetrahedra sharing one oxygen atom ($Cr-O-Cr$ angle $= 126^\\circ$, bridging $Cr-O = 179\\text{ pm}$, and 6 equivalent terminal $Cr-O = 163\\text{ pm}$).',
            'Strong oxidant in acidic medium ($Cr_2O_7^{2-} \\to 2Cr^{3+}$ green, $n$-factor $= 6$): oxidizes $I^- \\to I_2$, $H_2S \\to S$, $Fe^{2+} \\to Fe^{3+}$, $Sn^{2+} \\to Sn^{4+}$, and $SO_3^{2-} \\to SO_4^{2-}$.'
          ]
        },
        {
          heading: '4. Potassium Permanganate ($KMnO_4$) — Prep & pH-Dependent Redox',
          points: [
            'Preparation from Pyrolusite ($MnO_2$): Fuse with $KOH + O_2/KNO_3 \\to K_2MnO_4$ (dark green manganate, paramagnetic, 1 unpaired $e^-$). Then disproportionate in acidic/neutral medium or electrolyze $\\to KMnO_4$ (dark purple, diamagnetic, tetrahedral).',
            'Thermal decomposition of $KMnO_4$ at $513\\text{ K}$: $2KMnO_4 \\xrightarrow{\\Delta} K_2MnO_4 + MnO_2 + O_2$.',
            'Acidic medium ($n=5$, $MnO_4^- \\to Mn^{2+}$ colorless): oxidizes $I^- \\to I_2$, $Fe^{2+} \\to Fe^{3+}$, $C_2O_4^{2-} \\to CO_2$, $NO_2^- \\to NO_3^-$, $H_2S \\to S$. Note: $HCl$ is NOT used to acidify $KMnO_4$ because $MnO_4^-$ oxidizes $Cl^- \\to Cl_2$!',
            'Neutral / Faintly alkaline medium ($n=3$, $MnO_4^- \\to MnO_2$ brown ppt): oxidizes $I^- \\to IO_3^-$ (iodate!), $S_2O_3^{2-} \\to SO_4^{2-}$, and $Mn^{2+} \\to MnO_2$ (comproportionation). Strongly alkaline ($n=1$): $MnO_4^- \\to MnO_4^{2-}$ (green).'
          ]
        },
        {
          heading: '5. f-Block: Lanthanoids ($4f$) & Actinoids ($5f$)',
          points: [
            'Lanthanoid Contraction: Steady decrease in atomic/ionic radii from $La \\to Lu$ due to very poor shielding of $4f$ electrons. Consequences: $4d \\approx 5d$ radii ($Zr \\approx Hf$), difficulty in separating lanthanoids, and decreasing hydroxide basicity $La(OH)_3 > \\dots > Lu(OH)_3$.',
            'Common oxidation state of Lanthanoids is $+3$. Key exceptions driven by $4f^0, 4f^7, 4f^{14}$ stability: $Ce^{4+}$ ($4f^0$) & $Tb^{4+}$ ($4f^7$) are strong oxidants; $Eu^{2+}$ ($4f^7$) & $Yb^{2+}$ ($4f^{14}$) are strong reductants.',
            'Lanthanoid configuration notes: $Gd (64) = [Xe]4f^7 5d^1 6s^2$ and $Lu (71) = [Xe]4f^{14} 5d^1 6s^2$. Mischmetal alloy $= \\sim 95\\%$ lanthanoid metal $+ 5\\%$ $Fe$ + traces of $S, C, Ca, Al$ (used in bullets & lighter flints).',
            'Actinoids ($Z=90\\text{--}103$): ALL are radioactive; show wider range of oxidation states ($+3$ to $+7$ in $Np, Pu$) because $5f, 6d, 7s$ energies are very close; Actinoid contraction is GREATER than lanthanoid contraction (poorer shielding by $5f$ than $4f$).'
          ]
        }
      ],
      formulas: [
        { name: 'Spin-Only Magnetic Moment', expr: '$\\mu = \\sqrt{n(n+2)}\\text{ BM}$' },
        { name: 'Chromate-Dichromate pH Equilibrium', expr: '$2CrO_4^{2-}\\text{ (yellow)} + 2H^+ \\rightleftharpoons Cr_2O_7^{2-}\\text{ (orange)} + H_2O$' },
        { name: '$K_2Cr_2O_7$ Acidic Half-Reaction ($n=6$)', expr: '$Cr_2O_7^{2-} + 14H^+ + 6e^- \\to 2Cr^{3+} + 7H_2O$' },
        { name: '$KMnO_4$ Acidic Half-Reaction ($n=5$)', expr: '$MnO_4^- + 8H^+ + 5e^- \\to Mn^{2+} + 4H_2O$' },
        { name: '$KMnO_4$ Neutral/Faintly Basic ($n=3$)', expr: '$MnO_4^- + 2H_2O + 3e^- \\to MnO_2 + 4OH^-$' },
        { name: '$KMnO_4$ Strongly Alkaline ($n=1$)', expr: '$MnO_4^- + e^- \\to MnO_4^{2-}$' },
        { name: '$I^-$ Oxidation in Neutral/Basic Medium', expr: '$2MnO_4^- + I^- + H_2O \\to 2MnO_2 + IO_3^- + 2OH^-$' },
        { name: 'Manganate Disproportionation in Acid', expr: '$3MnO_4^{2-} + 4H^+ \\to 2MnO_4^- + MnO_2 + 2H_2O$' },
        { name: 'Copper Disproportionation in Water', expr: '$2Cu^+_{(aq)} \\to Cu^{2+}_{(aq)} + Cu_{(s)}$' },
        { name: 'Lanthanoid Hydroxide Basicity Order', expr: '$La(OH)_3 > Ce(OH)_3 > \\dots > Lu(OH)_3$' }
      ],
      tricks: [
        'Star Trick: $KMnO_4$ $n$-Factor Mnemonic — "BAN = 1-3-5" (Basic $= 1$, Neutral/faintly alkaline $= 3$, Acidic $= 5$)! Remember $I^-$ goes to $I_2$ in Acidic but to $IO_3^-$ in Neutral/Alkaline!',
        'Star Trick: Spin-Only $\\mu$ Fast Decimal Trick — Integer part of $\\mu$ ALWAYS equals the number of unpaired electrons $n$! ($n=1\\to 1.73$, $2\\to 2.83$, $3\\to 3.87$, $4\\to 4.90$, $5\\to 5.92\\text{ BM}$).',
        'Star Trick: Lanthanoid OS Stability — "Ce+4 & Tb+4 love taking $e^-$ (Oxidants); Eu+2 & Yb+2 love giving $e^-$ (Reductants)" — all trying to get back to $+3$!',
        'Star Trick: Why $Cr^{2+}$ is reducing while $Mn^{3+}$ is oxidizing even though both are $d^4$? $Cr^{2+} \\to Cr^{3+}$ gives half-filled $t_{2g}^3$ in water, while $Mn^{3+} \\to Mn^{2+}$ gives half-filled $3d^5$!'
      ],
      pyqFocus: [
        'Reaction of $KMnO_4$ with $I^-$ (acidic $\\to I_2$ vs neutral/faintly alkaline $\\to IO_3^-$) and $S_2O_3^{2-} \\to SO_4^{2-}$ is asked nearly every single JEE Main session.',
        'Spin-only magnetic moment numericals on $3d$ ions ($Cr^{2+}, Mn^{2+}, Fe^{3+}, Co^{2+}, Ni^{2+}$) and Lanthanoid ions ($Eu^{2+}, Gd^{3+}, Ce^{4+}, Yb^{2+}$) plus counting $d$-electrons are direct scoring questions.',
        'NCERT table reasoning questions: why $E^\\circ(Cu^{2+}/Cu)$ is positive, why $Cr_2O_7^{2-}/MnO_4^-$ are colored despite $d^0$ (LMCT), and $CrO_4^{2-} \\rightleftharpoons Cr_2O_7^{2-}$ bond count & colors.'
      ]
    },
    hi: {
      title: 'd एवं f-ब्लॉक के तत्व (d & f-Block Elements)',
      tagline: 'NCERT के सभी $E^\\circ$ अपवाद, $KMnO_4/K_2Cr_2O_7$ अभिक्रियाएँ और लैंथेनॉइड संकुचन',
      topics: [
        {
          heading: '1. 3d-श्रेणी के इलेक्ट्रॉनिक विन्यास, त्रिज्या एवं भौतिक गुण',
          points: [
            'संक्रमण तत्वों में मूल अवस्था या किसी सामान्य ऑक्सीकरण अवस्था में अपूर्ण $d$-उपकक्ष होना आवश्यक है। अतः $Zn, Cd, Hg$ ($d^{10}$) संक्रमण धातु नहीं हैं (केवल $d$-ब्लॉक तत्व हैं)।',
            '3d विन्यास अपवाद: $Cr (24) = [Ar]3d^5 4s^1$ और $Cu (29) = [Ar]3d^{10} 4s^1$ (विनिमय ऊर्जा व सममित वितरण)। 4d श्रेणी में $Pd (46) = [Kr]4d^{10} 5s^0$ एकमात्र तत्व है जिसमें $s$-इलेक्ट्रॉन शून्य हैं!',
            '3d परमाणु त्रिज्या: $Sc \\to Cr$ घटती है, $Fe, Co, Ni$ में लगभग स्थिर रहती है और $Cu, Zn$ में थोड़ी बढ़ती है। लैंथेनॉइड संकुचन के कारण $4d \\approx 5d$ त्रिज्याएँ होती हैं।',
            'कणन एन्थैल्पी और गलनांक $Cr, Mo, W$ पर अधिकतम होते हैं (अधिकतम अयुग्मित $d$-इलेक्ट्रॉन), जबकि $Mn$ और $Tc$ पर अचानक गिरावट आती है (अर्ध-पूरित $d^5$ से दुर्बल धात्विक बंध)।'
          ]
        },
        {
          heading: '2. ऑक्सीकरण अवस्थाएँ, $E^\\circ$ मान, चुंबकत्व एवं रंग',
          points: [
            '3d श्रेणी में अधिकतम OS $+7$ ($Mn$ के ऑक्साइड $Mn_2O_7$ में, जबकि फ्लोराइड केवल $MnF_4$ तक क्योंकि $O$ बहु-बंध बना सकता है)। यौगिकों में $Sc$ केवल $+3$ और $Zn$ केवल $+2$ दर्शाते हैं।',
            '3d श्रेणी में $E^\\circ(M^{2+}/M)$ केवल $Cu$ के लिए धनात्मक ($+0.34\\text{ V}$) है — इसकी उच्च $\\Delta_{\\text{atom}}H$ व $IE_1 + IE_2$ की भरपाई जलयोजन एन्थैल्पी से नहीं हो पाती। अतः $Cu$ तनु अम्लों से $H_2$ मुक्त नहीं करता।',
            '$E^\\circ(M^{2+}/M)$ में अधिक ऋणात्मक मान $Mn$ ($d^5$ स्थायित्व), $Zn$ ($d^{10}$ स्थायित्व) और $Ni$ (अधिक ऋणात्मक जलयोजन एन्थैल्पी) पर दिखते हैं।',
            '$E^\\circ(M^{3+}/M^{2+})$ रुझान: $Mn^{3+} (+1.57\\text{ V})$ और $Co^{3+} (+1.97\\text{ V})$ प्रबल ऑक्सीकारक हैं; $Cr^{2+} (-0.41\\text{ V})$ प्रबल अपचायक है (स्थायी $t_{2g}^3$ $Cr^{3+}$ बनता है)।',
            'रंग $d\\text{-}d$ संक्रमण ($d^1\\text{--}d^9$) के कारण होता है। $d^0$ ($Sc^{3+}, Ti^{4+}, V^{5+}$) और $d^{10}$ ($Cu^+, Zn^{2+}$) रंगहीन हैं। अपवाद: $MnO_4^-$ (बैंगनी), $CrO_4^{2-}$ (पीला), $Cr_2O_7^{2-}$ (नारंगी) में $d^0$ होने पर भी लिगैंड-टू-मेटल आवेश स्थानांतरण (LMCT) से गहरा रंग होता है!'
          ]
        },
        {
          heading: '3. पोटैशियम डाइक्रोमेट ($K_2Cr_2O_7$) — निर्माण एवं अभिक्रियाएँ',
          points: [
            'क्रोमाइट अयस्क ($FeCr_2O_4$) से निर्माण: (1) $Na_2CO_3 + O_2$ के साथ भर्जन $\\to Na_2CrO_4$ (पीला) $+ Fe_2O_3$। (2) $H_2SO_4$ से अम्लीकरण $\\to Na_2Cr_2O_7$ (नारंगी)। (3) $KCl$ से क्रिया $\\to K_2Cr_2O_7$ (कम विलेय, क्रिस्टलीकृत)।',
            'pH-निर्भर साम्य: पीला क्रोमेट ($CrO_4^{2-}$, चतुष्फलकीय) अम्लीय माध्यम में नारंगी डाइक्रोमेट ($Cr_2O_7^{2-}$) में और क्षारीय माध्यम में पुनः पीले क्रोमेट में बदल जाता है।',
            '$Cr_2O_7^{2-}$ की संरचना: दो चतुष्फलक एक ऑक्सीजन से जुड़े ($Cr-O-Cr$ कोण $= 126^\\circ$, सेतु $Cr-O = 179\\text{ pm}$ और 6 समान सिरा $Cr-O = 163\\text{ pm}$)।',
            'अम्लीय माध्यम में प्रबल ऑक्सीकारक ($Cr_2O_7^{2-} \\to 2Cr^{3+}$ हरा, $n$-गुणक $= 6$): यह $I^- \\to I_2$, $H_2S \\to S$, $Fe^{2+} \\to Fe^{3+}$, $Sn^{2+} \\to Sn^{4+}$ और $SO_3^{2-} \\to SO_4^{2-}$ में ऑक्सीकृत करता है।'
          ]
        },
        {
          heading: '4. पोटैशियम परमैंगनेट ($KMnO_4$) — निर्माण एवं pH-निर्भर ऑक्सीकरण',
          points: [
            'पाइरोलुसाइट ($MnO_2$) से निर्माण: $KOH + O_2/KNO_3$ से संगलन $\\to K_2MnO_4$ (गहरा हरा मैंगनेट, अनुचुंबकीय, 1 अयुग्मित $e^-$)। फिर अम्लीय/उदासीन माध्यम में असमानुपातन या विद्युत-अपघटन $\\to KMnO_4$ (गहरा बैंगनी, प्रतिचुंबकीय, चतुष्फलकीय)।',
            '$513\\text{ K}$ पर $KMnO_4$ का ऊष्मीय अपघटन: $2KMnO_4 \\xrightarrow{\\Delta} K_2MnO_4 + MnO_2 + O_2$।',
            'अम्लीय माध्यम ($n=5$, $MnO_4^- \\to Mn^{2+}$ रंगहीन): $I^- \\to I_2$, $Fe^{2+} \\to Fe^{3+}$, $C_2O_4^{2-} \\to CO_2$, $NO_2^- \\to NO_3^-$, $H_2S \\to S$। ध्यान दें: $KMnO_4$ के अम्लीकरण में $HCl$ नहीं लेते क्योंकि $Cl^- \\to Cl_2$ ऑक्सीकृत हो जाता है!',
            'उदासीन / हल्का क्षारीय माध्यम ($n=3$, $MnO_4^- \\to MnO_2$ भूरा अवक्षेप): $I^- \\to IO_3^-$ (आयोडेट!), $S_2O_3^{2-} \\to SO_4^{2-}$ और $Mn^{2+} \\to MnO_2$। प्रबल क्षारीय ($n=1$): $MnO_4^- \\to MnO_4^{2-}$ (हरा)।'
          ]
        },
        {
          heading: '5. f-ब्लॉक: लैंथेनॉइड ($4f$) एवं एक्टिनॉइड ($5f$)',
          points: [
            'लैंथेनॉइड संकुचन: $4f$ इलेक्ट्रॉनों के अत्यंत दुर्बल परिरक्षण से $La \\to Lu$ तक त्रिज्या में क्रमिक कमी। परिणाम: $4d \\approx 5d$ त्रिज्या ($Zr \\approx Hf$), पृथक्करण में कठिनाई और हाइड्रॉक्साइड क्षारीयता में कमी $La(OH)_3 > \\dots > Lu(OH)_3$।',
            'लैंथेनॉइड की सामान्य ऑक्सीकरण अवस्था $+3$ है। $4f^0, 4f^7, 4f^{14}$ स्थायित्व से प्रमुख अपवाद: $Ce^{4+}$ ($4f^0$) व $Tb^{4+}$ ($4f^7$) प्रबल ऑक्सीकारक; $Eu^{2+}$ ($4f^7$) व $Yb^{2+}$ ($4f^{14}$) प्रबल अपचायक हैं।',
            'विन्यास नोट्स: $Gd (64) = [Xe]4f^7 5d^1 6s^2$ और $Lu (71) = [Xe]4f^{14} 5d^1 6s^2$। मिशधातु (Mischmetal) $= \\sim 95\\%$ लैंथेनॉइड $+ 5\\%$ $Fe$ + अल्प $S, C, Ca, Al$।',
            'एक्टिनॉइड ($Z=90\\text{--}103$): सभी रेडियोधर्मी हैं; $5f, 6d, 7s$ की ऊर्जाएँ अति निकट होने से विस्तृत ऑक्सीकरण अवस्थाएँ ($+3$ से $+7$, $Np, Pu$ में) दर्शाते हैं; $5f$ के कमजोर परिरक्षण से एक्टिनॉइड संकुचन लैंथेनॉइड संकुचन से अधिक होता है।'
          ]
        }
      ],
      formulas: [
        { name: 'प्रचक्रण-मात्र चुंबकीय आघूर्ण', expr: '$\\mu = \\sqrt{n(n+2)}\\text{ BM}$' },
        { name: 'क्रोमेट-डाइक्रोमेट pH साम्य', expr: '$2CrO_4^{2-}\\text{ (पीला)} + 2H^+ \\rightleftharpoons Cr_2O_7^{2-}\\text{ (नारंगी)} + H_2O$' },
        { name: '$K_2Cr_2O_7$ अम्लीय अर्ध-अभिक्रिया ($n=6$)', expr: '$Cr_2O_7^{2-} + 14H^+ + 6e^- \\to 2Cr^{3+} + 7H_2O$' },
        { name: '$KMnO_4$ अम्लीय अर्ध-अभिक्रिया ($n=5$)', expr: '$MnO_4^- + 8H^+ + 5e^- \\to Mn^{2+} + 4H_2O$' },
        { name: '$KMnO_4$ उदासीन/हल्का क्षारीय ($n=3$)', expr: '$MnO_4^- + 2H_2O + 3e^- \\to MnO_2 + 4OH^-$' },
        { name: '$KMnO_4$ प्रबल क्षारीय ($n=1$)', expr: '$MnO_4^- + e^- \\to MnO_4^{2-}$' },
        { name: 'उदासीन/क्षारीय माध्यम में $I^-$ ऑक्सीकरण', expr: '$2MnO_4^- + I^- + H_2O \\to 2MnO_2 + IO_3^- + 2OH^-$' },
        { name: 'अम्ल में मैंगनेट का असमानुपातन', expr: '$3MnO_4^{2-} + 4H^+ \\to 2MnO_4^- + MnO_2 + 2H_2O$' },
        { name: 'जल में कॉपर(I) का असमानुपातन', expr: '$2Cu^+_{(aq)} \\to Cu^{2+}_{(aq)} + Cu_{(s)}$' },
        { name: 'लैंथेनॉइड हाइड्रॉक्साइड क्षारीयता क्रम', expr: '$La(OH)_3 > Ce(OH)_3 > \\dots > Lu(OH)_3$' }
      ],
      tricks: [
        'स्टार ट्रिक: $KMnO_4$ का $n$-गुणक मंत्र — "BAN = 1-3-5" (Basic/क्षारीय $= 1$, Neutral/उदासीन $= 3$, Acidic/अम्लीय $= 5$)! याद रखें $I^-$ अम्लीय में $I_2$ पर उदासीन/क्षारीय में $IO_3^-$ बनता है!',
        'स्टार ट्रिक: चुंबकीय आघूर्ण $\\mu$ की तेज़ ट्रिक — $\\mu$ का पूर्णांक भाग हमेशा अयुग्मित इलेक्ट्रॉनों $n$ के बराबर होता है! ($n=1\\to 1.73$, $2\\to 2.83$, $3\\to 3.87$, $4\\to 4.90$, $5\\to 5.92\\text{ BM}$)।',
        'स्टार ट्रिक: लैंथेनॉइड अपवाद — "Ce+4 और Tb+4 इलेक्ट्रॉन लेते हैं (ऑक्सीकारक); Eu+2 और Yb+2 इलेक्ट्रॉन देते हैं (अपचायक)" — सभी स्थायी $+3$ अवस्था में लौटना चाहते हैं!',
        'स्टार ट्रिक: दोनों $d^4$ होने के बावजूद $Cr^{2+}$ अपचायक और $Mn^{3+}$ ऑक्सीकारक क्यों हैं? $Cr^{2+} \\to Cr^{3+}$ से अर्ध-पूरित $t_{2g}^3$ और $Mn^{3+} \\to Mn^{2+}$ से अर्ध-पूरित $3d^5$ मिलता है!'
      ],
      pyqFocus: [
        '$KMnO_4$ की $I^-$ के साथ अभिक्रिया (अम्लीय $\\to I_2$ बनाम उदासीन/क्षारीय $\\to IO_3^-$) तथा $S_2O_3^{2-} \\to SO_4^{2-}$ लगभग हर JEE Main सत्र में पूछी जाती है।',
        '$3d$ आयनों ($Cr^{2+}, Mn^{2+}, Fe^{3+}, Co^{2+}, Ni^{2+}$) और लैंथेनॉइड आयनों ($Eu^{2+}, Gd^{3+}, Ce^{4+}, Yb^{2+}$) के प्रचक्रण-मात्र चुंबकीय आघूर्ण $\\mu$ पर संख्यात्मक प्रश्न सीधे 4 अंक दिलाते हैं।',
        'NCERT कारण-आधारित प्रश्न: $E^\\circ(Cu^{2+}/Cu)$ धनात्मक क्यों है, $d^0$ होने पर भी $Cr_2O_7^{2-}/MnO_4^-$ रंगीन क्यों हैं (LMCT), और $CrO_4^{2-} \\rightleftharpoons Cr_2O_7^{2-}$ में बंधों की संख्या।'
      ]
    }
  },

  // =========================================================================
  // 5. COORDINATION COMPOUNDS
  // =========================================================================
  {
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    weight: 1,
    readTime: '8 min',
    teacherStyle: 'Manzil 2027 · Inorganic Chem (Om Pandey Sir style)',
    youtubeQuery: 'Manzil 2027 Coordination Compounds JEE Wallah',
    diagrams: ['chem-cft-splitting'],
    en: {
      title: 'Coordination Compounds',
      tagline: 'Highest-ROI Inorganic chapter (2-3 Qs/shift) — Isomerism, VBT, CFT & Synergic Carbonyls',
      topics: [
        {
          heading: '1. Werner’s Theory, Ligands & IUPAC Nomenclature',
          points: [
            'Werner’s Theory: Primary valency = oxidation state (ionizable, non-directional); Secondary valency = coordination number (CN, non-ionizable, fixed geometry). Example: $CoCl_3\\cdot 4NH_3$ gives 1 mol $AgCl$ with $AgNO_3 \\implies [Co(NH_3)_4Cl_2]Cl$.',
            'Ligand denticity: Bidentate ($en$, $ox^{2-} = C_2O_4^{2-}$, $gly^-$), Hexadentate ($EDTA^{4-}$). Chelate ligands form 5- or 6-membered rings, dramatically increasing thermodynamic stability (Chelate Effect via positive $\\Delta S$).',
            'Ambidentate ligands have two donor atoms but bind through one at a time: $NO_2^-$ (nitrito-N) / $ONO^-$ (nitrito-O), $SCN^-$ (thiocyanato-S) / $NCS^-$ (thiocyanato-N), $CN^- / NC^-$.',
            'IUPAC Naming: Cation first, anion last; ligands alphabetically (ignore numerical prefixes di/tri; use bis/tris for complex ligands like ethane-1,2-diamine); add "-ate" to metal name in ANIONIC complexes (ferrate, cuprate, argentate, aurate, plumbate).'
          ]
        },
        {
          heading: '2. Isomerism (Structural, Geometrical & Optical)',
          points: [
            'Structural Isomers: Ionization ($[Co(NH_3)_5Br]SO_4$ vs $[Co(NH_3)_5SO_4]Br$), Hydrate ($[Cr(H_2O)_6]Cl_3$ violet vs $[Cr(H_2O)_5Cl]Cl_2\\cdot H_2O$ grey-green), Linkage (ambidentate ligands), Coordination ($[Co(NH_3)_6][Cr(CN)_6]$ vs $[Cr(NH_3)_6][Co(CN)_6]$).',
            'Geometrical Isomerism (GI): Absent in tetrahedral complexes! Square planar: $MA_2B_2, MA_2BC, M(AB)_2$ show cis/trans (2 GI); $MABCD$ shows 3 GI. Octahedral: $MA_4B_2, M(AA)_2B_2$ show cis/trans; $MA_3B_3$ shows fac/mer.',
            'Optical Isomerism (OI): Requires NO plane/centre of symmetry (chiral). Square planar complexes are optically INACTIVE (molecular plane is a POS). Tetrahedral $MABCD$ is optically active.',
            'Octahedral OI counts (memorize!): $[M(AA)_3]$ (2 optically active), $cis\\text{-}[M(AA)_2B_2]$ (optically active $d/l$ pair; total stereoisomers $= 3$ including inactive $trans$), $cis\\text{-}[M(AA)_2BC]$ (active; total $= 3$), $[M(AA)B_2C_2]$ (total $= 3$, 1 active cis-pair), $MA_3B_3$ (fac/mer both inactive).'
          ]
        },
        {
          heading: '3. Valence Bond Theory (VBT) & Classic Complexes',
          points: [
            'CN = 6: $d^2sp^3$ (inner orbital, low spin, strong ligand) vs $sp^3d^2$ (outer orbital, high spin, weak ligand). CN = 4: $dsp^2$ (square planar) vs $sp^3$ (tetrahedral).',
            'Nickel CN = 4 Trio (asked endlessly!): $[Ni(CN)_4]^{2-}$ ($Ni^{2+}, d^8$, $dsp^2$, square planar, diamagnetic); $[NiCl_4]^{2-}$ ($Ni^{2+}, d^8$, $sp^3$, tetrahedral, paramagnetic $2\\,e^-$); $[Ni(CO)_4]$ ($Ni^0, d^{10}$, $sp^3$, tetrahedral, diamagnetic).',
            'Iron CN = 6 Pair: $[Fe(CN)_6]^{4-}$ ($Fe^{2+}, d^6$, $d^2sp^3$, diamagnetic) vs $[Fe(H_2O)_6]^{2+}$ ($sp^3d^2$, $4$ unpaired $e^-$); $[Fe(CN)_6]^{3-}$ ($d^2sp^3$, $1$ unpaired $e^-$) vs $[FeF_6]^{3-}$ ($sp^3d^2$, $5$ unpaired $e^-$).',
            'Special $Co^{3+}$ ($d^6$) NCERT Rule: Because of high $+3$ charge, $Co^{3+}$ forms INNER-ORBITAL diamagnetic $d^2sp^3$ complexes even with $H_2O$ ($[Co(H_2O)_6]^{3+}$) and $ox^{2-}$ ($[Co(C_2O_4)_3]^{3-}$)! ONLY $[CoF_6]^{3-}$ is outer-orbital $sp^3d^2$ paramagnetic ($4\\,e^-$).'
          ]
        },
        {
          heading: '4. Crystal Field Theory (CFT), CFSE & Color',
          points: [
            'Octahedral splitting ($\\Delta_o$): Axial $e_g$ ($d_{x^2-y^2}, d_{z^2}$) rises by $+0.6\\Delta_o$; non-axial $t_{2g}$ ($d_{xy}, d_{yz}, d_{zx}$) lowers by $-0.4\\Delta_o$.',
            'Tetrahedral splitting ($\\Delta_t$): Inverted! $t_2$ rises by $+0.4\\Delta_t$ and $e$ lowers by $-0.6\\Delta_t$. Since $\\Delta_t = \\frac{4}{9}\\Delta_o < P$, tetrahedral complexes are ALWAYS high-spin!',
            'Electron filling for $d^4\\text{--}d^7$ in octahedral: If $\\Delta_o > P$ (Strong Field Ligand: $CN^-, CO, en, NH_3$), electrons pair in $t_{2g}$ (Low Spin). If $\\Delta_o < P$ (Weak Field Ligand: $I^-, Br^-, Cl^-, F^-$), electrons enter $e_g$ (High Spin).',
            'Factors increasing $\\Delta_o$: Stronger ligand in spectrochemical series, higher metal oxidation state ($M^{3+} > M^{2+}$), and heavier $d$-series ($5d > 4d > 3d$ — note $4d/5d$ complexes are almost ALWAYS low spin!).',
            'Color & Absorption: Stronger ligand $\\implies$ larger $\\Delta_o \\implies$ SHORTER absorbed wavelength $\\lambda_{\\text{abs}}$ (since $\\Delta_o = hc/\\lambda$). Example: $[Ti(H_2O)_6]^{3+}$ ($d^1$) absorbs green-yellow light and appears VIOLET; anhydrous $CuSO_4$ is white (no ligands, no splitting).'
          ]
        },
        {
          heading: '5. Metal Carbonyls, Synergic Bonding & EAN',
          points: [
            'Synergic Bonding in $M-CO$: (1) $CO$ donates lone pair into vacant metal orbital ($M \\leftarrow C$ $\\sigma$-bond). (2) Filled metal $d$-orbital donates electrons into vacant $\\pi^*$ antibonding MO of $CO$ ($M \\to C$ $\\pi$-back bond).',
            'Effect of $\\pi$-back bonding: Strengthens & shortens $M-C$ bond, while WEAKENING & lengthening $C-O$ bond (lowering $C-O$ bond order and IR stretching frequency $\\nu_{CO}$).',
            'More negative charge on the metal increases $d$-electron density $\\implies$ MORE back bonding $\\implies$ LONGER $C-O$ bond: $C-O$ bond length order is $[Mn(CO)_6]^+ < [Cr(CO)_6] < [V(CO)_6]^- < [Ti(CO)_6]^{2-}$.',
            'Key Carbonyl Structures (NCERT): $Ni(CO)_4$ (tetrahedral), $Fe(CO)_5$ (TBP), $Cr(CO)_6$ (octahedral), $Mn_2(CO)_{10}$ (one $Mn-Mn$ bond, NO bridging CO), $Co_2(CO)_8$ (one $Co-Co$ bond + TWO bridging CO).',
            'Effective Atomic Number (Sidgwick): $EAN = Z - OS + 2 \\times CN$. Most metal carbonyls obey $EAN = \\text{nearest noble gas}$ (e.g., $Ni(CO)_4, Fe(CO)_5, Cr(CO)_6$ all have $EAN = 36$).'
          ]
        }
      ],
      formulas: [
        { name: 'Octahedral CFSE', expr: '$\\text{CFSE}_{\\text{oct}} = (-0.4\\,n_{t_{2g}} + 0.6\\,n_{e_g})\\Delta_o + n_p P$' },
        { name: 'Tetrahedral CFSE', expr: '$\\text{CFSE}_{\\text{tet}} = (-0.6\\,n_e + 0.4\\,n_{t_2})\\Delta_t$' },
        { name: 'Tetrahedral vs Octahedral Splitting', expr: '$\\Delta_t = \\frac{4}{9}\\Delta_o$' },
        { name: 'Spectrochemical Series (NCERT Exact)', expr: '$I^- < Br^- < SCN^- < Cl^- < S^{2-} < F^- < OH^- < C_2O_4^{2-} < H_2O < NCS^- < edta^{4-} < NH_3 < en < CN^- < CO$' },
        { name: 'Absorption Wavelength Relation', expr: '$\\Delta_o = \\frac{hc}{\\lambda_{\\text{abs}}} \\implies \\lambda_{\\text{abs}} \\propto \\frac{1}{\\text{Ligand Strength}}$' },
        { name: 'Effective Atomic Number (EAN)', expr: '$EAN = Z - OS + 2 \\times CN$' },
        { name: 'Spin-Only Magnetic Moment', expr: '$\\mu = \\sqrt{n(n+2)}\\text{ BM}$' },
        { name: 'Carbonyl $C-O$ Bond Length Order', expr: '$[Mn(CO)_6]^+ < [Cr(CO)_6] < [V(CO)_6]^- < [Ti(CO)_6]^{2-}$' },
        { name: 'Carbonyl $M-C$ Bond Order Trend', expr: '$[Mn(CO)_6]^+ < [Cr(CO)_6] < [V(CO)_6]^-$' },
        { name: 'Classic $d^6$ $Co^{3+}$ Pairing Rule', expr: '$[CoF_6]^{3-}\\,(sp^3d^2,\\,n=4) \\text{ vs } [Co(H_2O)_6]^{3+},\\,[Co(ox)_3]^{3-}\\,(d^2sp^3,\\,n=0)$' }
      ],
      tricks: [
        'Star Trick: Spectrochemical Series Mnemonic — "I Brought Some Clumsy Snakes From Over Here, Oh Water? No, Ethylenediamine Came Calling" ($I^-, Br^-, SCN^-, Cl^-, S^{2-}, F^-, OH^-, ox^{2-}, H_2O, NCS^-, edta^{4-}, NH_3, en, CN^-, CO$).',
        'Star Trick: $d^1, d^2, d^3, d^8, d^9, d^{10}$ in Octahedral NEVER care whether the ligand is strong or weak — their electron configuration is IDENTICAL! Only $d^4, d^5, d^6, d^7$ need the strong/weak check!',
        'Star Trick: Carbonyl Bond Length Shortcut — "Anionic metal = Angry electrons pushed into $\\pi^*$ of $CO$ $\\implies$ $M-C$ becomes SHORTER/stronger, $C-O$ becomes LONGER/weaker!"',
        'Star Trick: Optical Isomerism 5-Second Check — Draw the complex; if any two identical ligands sit $180^\\circ$ opposite in a symmetrical way (e.g., $trans\\text{-}[M(en)_2Cl_2]$), a Plane of Symmetry exists $\\implies$ optically INACTIVE!'
      ],
      pyqFocus: [
        'Guaranteed 2–3 questions per JEE Main shift! CFSE calculation (watch out for sign: $-0.4\\Delta_o$ vs $+0.6\\Delta_o$), pairing energy term, and spin-only $\\mu$ matching for $Fe, Co, Ni, Cr, Mn$ complexes.',
        'Exact stereoisomer counts (GI + OI) for $[Co(en)_2Cl_2]^+$, $[Co(NH_3)_3(NO_2)_3]$, $[Pt(NH_3)_2Cl_2]$, $[Co(ox)_3]^{3-}$, and homoleptic vs heteroleptic identification.',
        'Order of wavelength absorbed ($\\lambda_{\\text{abs}}$) using the spectrochemical series (remember: stronger ligand = SMALLER $\\lambda_{\\text{abs}}$!) and synergic $C-O$ bond length / bridging $CO$ count in metal carbonyls.'
      ]
    },
    hi: {
      title: 'उपसहसंयोजन यौगिक (Coordination Compounds)',
      tagline: 'अकार्बनिक का सर्वाधिक अंकदायी अध्याय (2-3 प्रश्न/शिफ्ट) — समावयवता, VBT, CFT एवं धातु कार्बोनिल',
      topics: [
        {
          heading: '1. वर्नर का सिद्धांत, लिगैंड एवं IUPAC नामकरण',
          points: [
            'वर्नर सिद्धांत: प्राथमिक संयोजकता = ऑक्सीकरण संख्या (आयननीय, अदिशात्मक); द्वितीयक संयोजकता = उपसहसंयोजन संख्या (CN, अन-आयननीय, निश्चित ज्यामिति)। जैसे $CoCl_3\\cdot 4NH_3$ $AgNO_3$ से 1 मोल $AgCl$ देता है $\\implies [Co(NH_3)_4Cl_2]Cl$।',
            'लिगैंड दंतुरता: द्विदंतुर ($en$, $ox^{2-} = C_2O_4^{2-}$, $gly^-$), षट्दंतुर ($EDTA^{4-}$)। कीलेट लिगैंड 5 या 6 सदस्यीय वलय बनाते हैं, जिससे एन्ट्रॉपी ($\\Delta S > 0$) के कारण संकुल का स्थायित्व बहुत बढ़ जाता है (कीलेट प्रभाव)।',
            'उभयदंती (Ambidentate) लिगैंड में दो दाता परमाणु होते हैं पर एक समय में एक ही जुड़ता है: $NO_2^-/ONO^-$, $SCN^-/NCS^-$, $CN^-/NC^-$।',
            'IUPAC नामकरण: पहले धनायन फिर ऋणायन; लिगैंड वर्णमाला क्रम में (di/tri उपसर्ग न गिनें; जटिल लिगैंड के लिए bis/tris); ऋणात्मक संकुल में धातु के नाम के अंत में "-ate" (ferrate, cuprate, argentate, plumbate) जोड़ें।'
          ]
        },
        {
          heading: '2. समावयवता (संरचनात्मक, ज्यामितीय एवं प्रकाशिक)',
          points: [
            'संरचनात्मक समावयवता: आयनन ($[Co(NH_3)_5Br]SO_4$ व $[Co(NH_3)_5SO_4]Br$), जलयोजन ($[Cr(H_2O)_6]Cl_3$ बैंगनी व $[Cr(H_2O)_5Cl]Cl_2\\cdot H_2O$ धूसर-हरा), बंधन (उभयदंती लिगैंड), उपसहसंयोजन ($[Co(NH_3)_6][Cr(CN)_6]$)।',
            'ज्यामितीय समावयवता (GI): चतुष्फलकीय संकुलों में नहीं होती! वर्ग समतलीय: $MA_2B_2, MA_2BC, M(AB)_2$ में cis/trans (2 GI); $MABCD$ में 3 GI। अष्टफलकीय: $MA_4B_2, M(AA)_2B_2$ में cis/trans; $MA_3B_3$ में fac/mer।',
            'प्रकाशिक समावयवता (OI): सममिति तल (POS) व केंद्र का न होना आवश्यक है। वर्ग समतलीय संकुल प्रकाशिक रूप से निष्क्रिय होते हैं (अणु का तल ही POS है)। चतुष्फलकीय $MABCD$ प्रकाशिक सक्रिय है।',
            'अष्टफलकीय OI संख्या (याद रखें!): $[M(AA)_3]$ (2 प्रकाशिक सक्रिय), $cis\\text{-}[M(AA)_2B_2]$ (सक्रिय $d/l$ युग्म; निष्क्रिय $trans$ सहित कुल त्रिविम समावयवी $= 3$), $MA_3B_3$ (fac और mer दोनों निष्क्रिय)।'
          ]
        },
        {
          heading: '3. संयोजकता बंध सिद्धांत (VBT) एवं प्रमुख संकुल',
          points: [
            'CN = 6: $d^2sp^3$ (आंतरिक कक्षक, निम्न प्रचक्रण, प्रबल लिगैंड) बनाम $sp^3d^2$ (बाह्य कक्षक, उच्च प्रचक्रण, दुर्बल लिगैंड)। CN = 4: $dsp^2$ (वर्ग समतलीय) बनाम $sp^3$ (चतुष्फलकीय)।',
            'निकेल CN = 4 की त्रिमूर्ति (बार-बार पूछी जाती है!): $[Ni(CN)_4]^{2-}$ ($Ni^{2+}, d^8$, $dsp^2$, वर्ग समतलीय, प्रतिचुंबकीय); $[NiCl_4]^{2-}$ ($sp^3$, चतुष्फलकीय, अनुचुंबकीय $2\\,e^-$); $[Ni(CO)_4]$ ($Ni^0, d^{10}$, $sp^3$, चतुष्फलकीय, प्रतिचुंबकीय)।',
            'आयरन CN = 6 युग्म: $[Fe(CN)_6]^{4-}$ ($d^2sp^3$, प्रतिचुंबकीय) बनाम $[Fe(H_2O)_6]^{2+}$ ($sp^3d^2$, $4$ अयुग्मित $e^-$); $[Fe(CN)_6]^{3-}$ ($d^2sp^3$, $1$ अयुग्मित $e^-$) बनाम $[FeF_6]^{3-}$ ($sp^3d^2$, $5$ अयुग्मित $e^-$)।',
            'विशेष $Co^{3+}$ ($d^6$) NCERT नियम: उच्च $+3$ आवेश के कारण $Co^{3+}$ $H_2O$ ($[Co(H_2O)_6]^{3+}$) और $ox^{2-}$ ($[Co(C_2O_4)_3]^{3-}$) के साथ भी आंतरिक कक्षक प्रतिचुंबकीय ($d^2sp^3$) संकुल बनाता है! केवल $[CoF_6]^{3-}$ ही बाह्य कक्षक $sp^3d^2$ अनुचुंबकीय ($4\\,e^-$) है।'
          ]
        },
        {
          heading: '4. क्रिस्टल क्षेत्र सिद्धांत (CFT), CFSE एवं रंग',
          points: [
            'अष्टफलकीय विपाटन ($\\Delta_o$): अक्षीय $e_g$ ($d_{x^2-y^2}, d_{z^2}$) $+0.6\\Delta_o$ ऊपर जाता है; अन-अक्षीय $t_{2g}$ ($d_{xy}, d_{yz}, d_{zx}$) $-0.4\\Delta_o$ नीचे आता है।',
            'चतुष्फलकीय विपाटन ($\\Delta_t$): ठीक उलटा! $t_2$ $+0.4\\Delta_t$ ऊपर और $e$ $-0.6\\Delta_t$ नीचे। चूँकि $\\Delta_t = \\frac{4}{9}\\Delta_o < P$, चतुष्फलकीय संकुल सदैव उच्च-प्रचक्रण (high-spin) होते हैं!',
            'अष्टफलकीय में $d^4\\text{--}d^7$ भरण: यदि $\\Delta_o > P$ (प्रबल लिगैंड: $CN^-, CO, en, NH_3$), तो $t_{2g}$ में युग्मन होगा (निम्न प्रचक्रण)। यदि $\\Delta_o < P$ (दुर्बल लिगैंड: $I^-, Br^-, Cl^-, F^-$), तो $e_g$ में इलेक्ट्रॉन जाएगा (उच्च प्रचक्रण)।',
            '$\\Delta_o$ बढ़ाने वाले कारक: स्पेक्ट्रमीरासायनिक श्रेणी में प्रबल लिगैंड, धातु पर उच्च आवेश ($M^{3+} > M^{2+}$) और भारी श्रेणी ($5d > 4d > 3d$ — $4d/5d$ संकुल लगभग सदैव निम्न-प्रचक्रण होते हैं!)।',
            'रंग एवं अवशोषण: प्रबल लिगैंड $\\implies$ अधिक $\\Delta_o \\implies$ कम अवशोषित तरंगदैर्घ्य $\\lambda_{\\text{abs}}$ ($\\Delta_o = hc/\\lambda$)। उदाहरण: $[Ti(H_2O)_6]^{3+}$ ($d^1$) हरा-पीला प्रकाश सोखकर बैंगनी दिखता है; निर्जल $CuSO_4$ श्वेत है।'
          ]
        },
        {
          heading: '5. धातु कार्बोनिल, सिनर्जिक आबंधन (Synergic Bonding) एवं EAN',
          points: [
            '$M-CO$ में सिनर्जिक आबंधन: (1) $CO$ रिक्त धातु कक्षक में एकाकी युग्म देता है ($M \\leftarrow C$ $\\sigma$-बंध)। (2) भरे हुए धातु $d$-कक्षक $CO$ के रिक्त $\\pi^*$ प्रति-आबंधन कक्षक में इलेक्ट्रॉन देते हैं ($M \\to C$ $\\pi$-बैक बंध)।',
            '$\\pi$-बैक बॉन्डिंग का प्रभाव: $M-C$ बंध मजबूत व छोटा होता है, जबकि $C-O$ बंध कमजोर व लंबा हो जाता है (जिससे $C-O$ बंध क्रम और IR आवृत्ति $\\nu_{CO}$ घटती है)।',
            'धातु पर जितना अधिक ऋणात्मक आवेश होगा, बैक-बॉन्डिंग उतनी अधिक होगी और $C-O$ बंध उतना लंबा होगा: $C-O$ बंध लंबाई क्रम $[Mn(CO)_6]^+ < [Cr(CO)_6] < [V(CO)_6]^- < [Ti(CO)_6]^{2-}$।',
            'प्रमुख कार्बोनिल संरचनाएँ (NCERT): $Ni(CO)_4$ (चतुष्फलकीय), $Fe(CO)_5$ (TBP), $Cr(CO)_6$ (अष्टफलकीय), $Mn_2(CO)_{10}$ (एक $Mn-Mn$ बंध, कोई सेतु CO नहीं), $Co_2(CO)_8$ (एक $Co-Co$ बंध + दो सेतु CO)।',
            'प्रभावी परमाणु क्रमांक (EAN): $EAN = Z - OS + 2 \\times CN$। अधिकांश धातु कार्बोनिल निकटतम उत्कृष्ट गैस के EAN नियम का पालन करते हैं ($Ni(CO)_4, Fe(CO)_5, Cr(CO)_6$ सभी का $EAN = 36$)।'
          ]
        }
      ],
      formulas: [
        { name: 'अष्टफलकीय CFSE सूत्र', expr: '$\\text{CFSE}_{\\text{oct}} = (-0.4\\,n_{t_{2g}} + 0.6\\,n_{e_g})\\Delta_o + n_p P$' },
        { name: 'चतुष्फलकीय CFSE सूत्र', expr: '$\\text{CFSE}_{\\text{tet}} = (-0.6\\,n_e + 0.4\\,n_{t_2})\\Delta_t$' },
        { name: 'चतुष्फलकीय व अष्टफलकीय विपाटन संबंध', expr: '$\\Delta_t = \\frac{4}{9}\\Delta_o$' },
        { name: 'स्पेक्ट्रमीरासायनिक श्रेणी (NCERT क्रम)', expr: '$I^- < Br^- < SCN^- < Cl^- < S^{2-} < F^- < OH^- < C_2O_4^{2-} < H_2O < NCS^- < edta^{4-} < NH_3 < en < CN^- < CO$' },
        { name: 'अवशोषित तरंगदैर्घ्य संबंध', expr: '$\\Delta_o = \\frac{hc}{\\lambda_{\\text{abs}}} \\implies \\lambda_{\\text{abs}} \\propto \\frac{1}{\\text{लिगैंड प्रबलता}}$' },
        { name: 'प्रभावी परमाणु क्रमांक (EAN)', expr: '$EAN = Z - OS + 2 \\times CN$' },
        { name: 'प्रचक्रण-मात्र चुंबकीय आघूर्ण', expr: '$\\mu = \\sqrt{n(n+2)}\\text{ BM}$' },
        { name: 'कार्बोनिल में $C-O$ बंध लंबाई क्रम', expr: '$[Mn(CO)_6]^+ < [Cr(CO)_6] < [V(CO)_6]^- < [Ti(CO)_6]^{2-}$' },
        { name: 'कार्बोनिल में $M-C$ बंध क्रम', expr: '$[Mn(CO)_6]^+ < [Cr(CO)_6] < [V(CO)_6]^-$' },
        { name: 'विशेष $d^6$ $Co^{3+}$ युग्मन नियम', expr: '$[CoF_6]^{3-}\\,(sp^3d^2,\\,n=4) \\text{ बनाम } [Co(H_2O)_6]^{3+},\\,[Co(ox)_3]^{3-}\\,(d^2sp^3,\\,n=0)$' }
      ],
      tricks: [
        'स्टार ट्रिक: स्पेक्ट्रमीरासायनिक श्रेणी मंत्र — "I Brought Some Clumsy Snakes From Over Here, Oh Water? No, Ethylenediamine Came Calling" ($I^-, Br^-, SCN^-, Cl^-, S^{2-}, F^-, OH^-, ox^{2-}, H_2O, NCS^-, edta^{4-}, NH_3, en, CN^-, CO$)।',
        'स्टार ट्रिक: अष्टफलकीय संकुलों में $d^1, d^2, d^3, d^8, d^9, d^{10}$ के लिए लिगैंड प्रबल हो या दुर्बल, इलेक्ट्रॉनिक विन्यास बिल्कुल समान रहता है! प्रबल/दुर्बल की जाँच केवल $d^4, d^5, d^6, d^7$ में करें!',
        'स्टार ट्रिक: कार्बोनिल शॉर्टकट — "धातु पर ऋणात्मक आवेश = $CO$ के $\\pi^*$ में अधिक इलेक्ट्रॉन धकेलेगा $\\implies$ $M-C$ छोटा/मजबूत और $C-O$ लंबा/कमजोर!"',
        'स्टार ट्रिक: प्रकाशिक समावयवता 5-सेकंड जाँच — यदि समान लिगैंड $180^\\circ$ पर सममित रूप से आमने-सामने हों (जैसे $trans\\text{-}[M(en)_2Cl_2]$), तो सममिति तल (POS) मौजूद है $\\implies$ प्रकाशिक रूप से निष्क्रिय!'
      ],
      pyqFocus: [
        'प्रति शिफ्ट 2–3 पक्के प्रश्न! CFSE की गणना (चिह्न ध्यान रखें: $-0.4\\Delta_o$ और $+0.6\\Delta_o$), युग्मन ऊर्जा और $Fe, Co, Ni, Cr, Mn$ संकुलों के $\\mu$ का मिलान।',
        '$[Co(en)_2Cl_2]^+$, $[Co(NH_3)_3(NO_2)_3]$, $[Pt(NH_3)_2Cl_2]$, $[Co(ox)_3]^{3-}$ में कुल ज्यामितीय व प्रकाशिक समावयवियों की सटीक संख्या।',
        'स्पेक्ट्रमीरासायनिक श्रेणी से अवशोषित तरंगदैर्घ्य ($\\lambda_{\\text{abs}}$) का क्रम (याद रखें: प्रबल लिगैंड = कम $\\lambda_{\\text{abs}}$!) और धातु कार्बोनिलों में $C-O$ बंध लंबाई व सेतु $CO$ की संख्या।'
      ]
    }
  },

  // =========================================================================
  // 6. PRACTICAL CHEMISTRY & SALT ANALYSIS
  // =========================================================================
  {
    chapterId: 'chem-salt',
    subject: 'chemistry',
    weight: 2,
    readTime: '7 min',
    teacherStyle: 'Manzil 2027 · Inorganic Chem (Om Pandey Sir style)',
    youtubeQuery: 'Manzil 2027 Salt Analysis Practical Chemistry JEE Wallah',
    diagrams: [],
    en: {
      title: 'Practical Chemistry & Salt Analysis',
      tagline: 'Guaranteed 4 marks — Flame colors, Anion/Cation groups, Precipitate colors & Titrations',
      topics: [
        {
          heading: '1. Preliminary Dry Tests, Flame Colors & Borax Bead Test',
          points: [
            'Flame Test Colors (conc. $HCl$ paste on Pt wire): $Li^+$ crimson red, $Na^+$ golden yellow, $K^+$ lilac/violet, $Ca^{2+}$ brick red, $Sr^{2+}$ crimson red, $Ba^{2+}$ apple green, $Cu^{2+}$ bluish-green. ($Be, Mg$ give NO flame color due to high $IE$).',
            'Borax Bead Test ($Na_2B_4O_7\\cdot 10H_2O \\xrightarrow{\\Delta} 2NaBO_2 + B_2O_3$, glassy bead forms colored metaborates $M(BO_2)_x$): In oxidizing flame (cold) — $Cu^{2+}$ blue, $Co^{2+}$ deep blue, $Cr^{3+}$ green, $Mn^{2+}$ violet/amethyst, $Fe^{3+}$ pale yellow, $Ni^{2+}$ brown.',
            'Heating dry salts: $Cu(NO_3)_2, Pb(NO_3)_2$ evolve reddish-brown $NO_2$ gas; $NH_4Cl$ sublimes white fumes; $ZnO$ is white when cold and YELLOW when hot.'
          ]
        },
        {
          heading: '2. Anion Analysis — Dilute $H_2SO_4$ Group ($CO_3^{2-}, S^{2-}, SO_3^{2-}, NO_2^-$)',
          points: [
            '$CO_3^{2-}$: Brisk effervescence of colorless, odorless $CO_2$ turning lime water $Ca(OH)_2$ milky ($CaCO_3$), which clears on excess $CO_2$ due to soluble $Ca(HCO_3)_2$.',
            '$S^{2-}$: Rotten-egg smelling $H_2S$ turns lead acetate paper BLACK ($PbS$). Confirmatory: Sodium nitroprusside $Na_2[Fe(CN)_5NO]$ gives VIOLET/PURPLE complex $[Fe(CN)_5NOS]^{4-}$.',
            '$SO_3^{2-}$: Pungent burning-sulphur smelling $SO_2$ turns acidified $K_2Cr_2O_7$ paper GREEN ($Cr^{3+}$). Unlike $CO_2$, $SO_2$ also decolorizes pink $KMnO_4$.',
            '$NO_2^-$: Reddish-brown $NO_2$ fumes with dil. $H_2SO_4$ itself (distinguishes from $NO_3^-$ which needs conc. $H_2SO_4$!). Turns acidified starch-$KI$ paper BLUE-BLACK ($I_2$ liberated).'
          ]
        },
        {
          heading: '3. Anion Analysis — Conc. $H_2SO_4$ & Independent Groups',
          points: [
            '$Cl^-$: Pungent $HCl$ gives dense white fumes ($NH_4Cl$) with $NH_3$; white curdy $AgCl$ soluble in $NH_4OH$. Chromyl Chloride Test: Solid $Cl^- + K_2Cr_2O_7 + \\text{conc. } H_2SO_4 \\to$ deep red $CrO_2Cl_2$ vapors $\\xrightarrow{NaOH}$ yellow $Na_2CrO_4 \\xrightarrow{Pb(OAc)_2}$ yellow $PbCrO_4$ ppt! FAILS for covalent chlorides ($AgCl, HgCl_2, PbCl_2, SnCl_4$).',
            '$Br^-$ & $I^-$: $AgBr$ pale yellow (sparingly soluble in $NH_4OH$); $AgI$ bright yellow (insoluble in $NH_4OH$). Layer Test ($Cl_2$ water + $CCl_4/CHCl_3$): $Br^-$ gives ORANGE-BROWN organic layer; $I^-$ gives VIOLET organic layer.',
            '$NO_3^-$ (Brown Ring Test): Add freshly prepared $FeSO_4$ + conc. $H_2SO_4$ slowly along test tube wall $\\to$ brown ring at junction due to $[Fe(H_2O)_5(NO)]SO_4$. Here $Fe$ is in $+1$ oxidation state ($3d^7$, 3 unpaired $e^-$, $\\mu = \\sqrt{15}\\text{ BM}$) with $NO^+$ ligand!',
            '$CH_3COO^-$ gives vinegar smell + blood-red color with neutral $FeCl_3$. Independent group: $SO_4^{2-} + BaCl_2 \\to$ white $BaSO_4$ (insoluble in conc. $HCl/HNO_3$); $PO_4^{3-} + \\text{ammonium molybdate} + \\text{conc. } HNO_3 \\to$ CANARY YELLOW ppt $(NH_4)_3PO_4\\cdot 12MoO_3$.'
          ]
        },
        {
          heading: '4. Cation Analysis — Groups 0 to III ($NH_4^+$ to $Fe^{3+}, Al^{3+}$)',
          points: [
            'Group 0 ($NH_4^+$): Heat with $NaOH \\to NH_3$ gas. Nessler’s Reagent (alkaline $K_2[HgI_4]$) gives REDDISH-BROWN ppt of iodide of Millon’s base ($H_2N\\text{-}Hg\\text{-}O\\text{-}Hg\\text{-}I$).',
            'Group I (dil. $HCl$): White chlorides $PbCl_2$ (soluble in hot water, gives yellow $PbI_2$ / $PbCrO_4$), $AgCl$ (soluble in $NH_4OH$), $Hg_2Cl_2$ (turns black with $NH_4OH$).',
            'Group II ($H_2S$ in dil. $HCl$ — low $[S^{2-}]$ precipitates low-$K_{sp}$ sulfides): Black $PbS, CuS, HgS, Bi_2S_3$; Yellow $CdS, As_2S_3$; Orange $Sb_2S_3$. Confirmatory for $Cu^{2+}$: deep blue $[Cu(NH_3)_4]^{2+}$ with excess $NH_4OH$, and CHOCOLATE-BROWN $Cu_2[Fe(CN)_6]$ with $K_4[Fe(CN)_6]$.',
            'Group III ($NH_4OH + \\text{solid } NH_4Cl$ — common ion $NH_4^+$ suppresses $[OH^-]$ so Gr IV/V/VI don’t precipitate!): Reddish-brown $Fe(OH)_3$, white gelatinous $Al(OH)_3$, green $Cr(OH)_3$.',
            'Confirmatory for $Fe^{3+}$: PRUSSIAN BLUE $Fe_4[Fe(CN)_6]_3$ with $K_4[Fe(CN)_6]$, and BLOOD-RED $[Fe(SCN)]^{2+}$ with $KSCN$. ($Fe^{2+}$ gives Turnbull’s blue with $K_3[Fe(CN)_6]$, chemically identical to Prussian blue!)'
          ]
        },
        {
          heading: '5. Cation Analysis — Groups IV to VI & Volumetric Titrations',
          points: [
            'Group IV ($H_2S$ in ammoniacal $NH_4OH + NH_4Cl$ — high $[S^{2-}]$): White $ZnS$, Buff/Flesh-colored $MnS$, Black $NiS$ & $CoS$. Confirmatory for $Ni^{2+}$: ROSY-RED square planar $[Ni(DMG)_2]$ complex with dimethylglyoxime in $NH_4OH$ (contains 2 intramolecular H-bonds!).',
            'Group V ($(NH_4)_2CO_3 + NH_4OH + NH_4Cl$): White carbonates $BaCO_3, SrCO_3, CaCO_3$. Separation order in acetic acid: $Ba^{2+}$ gives yellow $BaCrO_4$ with $K_2CrO_4$; $Sr^{2+}$ gives white $SrSO_4$ with $(NH_4)_2SO_4$; $Ca^{2+}$ gives white $CaC_2O_4$ with $(NH_4)_2C_2O_4$.',
            'Group VI ($Mg^{2+}$): White crystalline ppt of $Mg(NH_4)PO_4$ with $Na_2HPO_4 + NH_4OH + NH_4Cl$.',
            'Key JEE Main Titrations: (1) $KMnO_4$ (self-indicator, $n=5$) vs Oxalic acid ($H_2C_2O_4\\cdot 2H_2O$, $n=2$) requires heating to $60^\\circ\\text{C}$ (slow initial reaction, $Mn^{2+}$ acts as autocatalyst). (2) $KMnO_4$ vs Mohr’s salt ($FeSO_4\\cdot (NH_4)_2SO_4\\cdot 6H_2O$, $n=1$) is done at ROOM TEMPERATURE (heating oxidizes $Fe^{2+}$ by air!).'
          ]
        }
      ],
      formulas: [
        { name: 'Chromyl Chloride Reaction ($Cl^-$)', expr: '$4NaCl + K_2Cr_2O_7 + 6H_2SO_4 \\to 2CrO_2Cl_2\\uparrow + 2KHSO_4 + 4NaHSO_4 + 3H_2O$' },
        { name: 'Brown Ring Complex ($NO_3^-$)', expr: '$[Fe(H_2O)_5(NO)]SO_4 \\quad (Fe = +1,\\; 3\\text{ unpaired } e^-,\\; \\mu = \\sqrt{15}\\text{ BM})$' },
        { name: 'Sodium Nitroprusside Test ($S^{2-}$)', expr: '$[Fe(CN)_5NO]^{2-} + S^{2-} \\to [Fe(CN)_5NOS]^{4-}\\text{ (violet)}$' },
        { name: 'Nessler’s Test ($NH_4^+$)', expr: '$2K_2[HgI_4] + NH_3 + 3KOH \\to H_2N\\text{-}Hg\\text{-}O\\text{-}Hg\\text{-}I\\downarrow\\text{ (brown)} + 7KI + 2H_2O$' },
        { name: 'Prussian Blue ($Fe^{3+}$)', expr: '$4Fe^{3+} + 3[Fe(CN)_6]^{4-} \\to Fe_4[Fe(CN)_6]_3\\text{ (Prussian blue)}$' },
        { name: 'Copper Ferrocyanide Test ($Cu^{2+}$)', expr: '$2Cu^{2+} + [Fe(CN)_6]^{4-} \\to Cu_2[Fe(CN)_6]\\downarrow\\text{ (chocolate brown)}$' },
        { name: 'Nickel-DMG Complex ($Ni^{2+}$)', expr: '$Ni^{2+} + 2DMGH \\xrightarrow{NH_4OH} [Ni(DMG)_2]\\downarrow\\text{ (rosy red)} + 2H^+$' },
        { name: 'Phosphate Canary Yellow Ppt', expr: '$(NH_4)_3PO_4\\cdot 12MoO_3\\text{ (ammonium phosphomolybdate)}$' },
        { name: 'Precipitation Condition ($Q_{sp}$ vs $K_{sp}$)', expr: '$Q_{sp} > K_{sp} \\implies \\text{Precipitation occurs}$' },
        { name: 'Mohr’s Salt & Oxalic Acid Titrations', expr: '$n(KMnO_4)=5,\\; n(\\text{Mohr\'s salt})=1,\\; n(\\text{Oxalic acid})=2$' }
      ],
      tricks: [
        'Star Trick: Sulfide Color Shortcut — Memorize ONLY 4 non-black sulfides: $ZnS$ (White), $MnS$ (Buff/Flesh), $CdS / As_2S_3$ (Yellow), $Sb_2S_3$ (Orange). EVERY other JEE sulfide ($PbS, CuS, HgS, Bi_2S_3, NiS, CoS, Ag_2S$) is BLACK!',
        'Star Trick: Chromyl Chloride Exception List — "Ag, Hg, Pb, Sn chlorides are COVALENT" ($AgCl, HgCl_2, PbCl_2, SnCl_4$) — they do NOT release $Cl^-$ easily, so they FAIL the chromyl chloride test!',
        'Star Trick: Brown Ring Exam Trap — Students mistakenly write $Fe = +2$! Remember $NO$ transfers an electron to $Fe^{2+}$ becoming $NO^+$, leaving $Fe$ in $+1$ oxidation state ($3d^7$, 3 unpaired electrons)!',
        'Star Trick: Cation Group Reagents Order — "Gr I: dil. $HCl$ $\\to$ Gr II: $H_2S + HCl$ $\\to$ Gr III: $NH_4OH + NH_4Cl$ $\\to$ Gr IV: $H_2S + NH_4OH$ $\\to$ Gr V: $(NH_4)_2CO_3$". Notice $NH_4Cl$ is added in Gr III & V to suppress $[OH^-]/[CO_3^{2-}]$ by common ion effect!'
      ],
      pyqFocus: [
        'Direct match-the-column questions on confirmatory tests & colors: $Ni(DMG)_2$ (rosy-red), $Cu_2[Fe(CN)_6]$ (chocolate brown), $[Fe(SCN)]^{2+}$ (blood red), Prussian blue, Millon’s base (brown), and ammonium phosphomolybdate (canary yellow).',
        'Brown ring complex $[Fe(H_2O)_5NO]^{2+}$ (oxidation state of $Fe = +1$, spin-only $\\mu = 3.87\\text{ BM}$), Sodium nitroprusside violet complex ($[Fe(CN)_5NOS]^{4-}$), and covalent chloride exceptions in the Chromyl chloride test.',
        'Practical titration questions: why dil. $H_2SO_4$ (not $HCl$ or $HNO_3$) is used in $KMnO_4$ titrations, why oxalic acid is heated to $60^\\circ\\text{C}$ while Mohr’s salt is titrated cold, and Mohr’s salt exact formula ($FeSO_4\\cdot (NH_4)_2SO_4\\cdot 6H_2O$).'
      ]
    },
    hi: {
      title: 'प्रायोगिक रसायन एवं लवण विश्लेषण (Practical Chemistry & Salt Analysis)',
      tagline: 'पक्के 4 अंक — ज्वाला रंग, ऋणायन/धनायन वर्ग, अवक्षेप रंग और अनुमापन (Titrations)',
      topics: [
        {
          heading: '1. प्रारंभिक शुष्क परीक्षण, ज्वाला रंग एवं बोरेक्स मनका परीक्षण',
          points: [
            'ज्वाला परीक्षण के रंग (सांद्र $HCl$ पेस्ट + Pt तार): $Li^+$ किरमिजी लाल, $Na^+$ सुनहरा पीला, $K^+$ बैंगनी/लिलैक, $Ca^{2+}$ ईंट जैसा लाल, $Sr^{2+}$ किरमिजी लाल, $Ba^{2+}$ सेब जैसा हरा, $Cu^{2+}$ नीला-हरा। ($Be, Mg$ उच्च $IE$ के कारण रंग नहीं देते)।',
            'बोरेक्स मनका परीक्षण ($Na_2B_4O_7\\cdot 10H_2O \\xrightarrow{\\Delta} 2NaBO_2 + B_2O_3$, रंगीन मेटाबोरेट $M(BO_2)_x$ बनते हैं): ऑक्सीकारक ज्वाला (ठंडा) — $Cu^{2+}$ नीला, $Co^{2+}$ गहरा नीला, $Cr^{3+}$ हरा, $Mn^{2+}$ बैंगनी, $Fe^{3+}$ हल्का पीला, $Ni^{2+}$ भूरा।',
            'शुष्क तापन: $Cu(NO_3)_2, Pb(NO_3)_2$ लाल-भूरा $NO_2$ देते हैं; $NH_4Cl$ सफेद धुएँ के साथ ऊर्ध्वपातित होता है; $ZnO$ ठंडा होने पर सफेद और गर्म होने पर पीला होता है।'
          ]
        },
        {
          heading: '2. ऋणायन विश्लेषण — तनु $H_2SO_4$ वर्ग ($CO_3^{2-}, S^{2-}, SO_3^{2-}, NO_2^-$)',
          points: [
            '$CO_3^{2-}$: रंगहीन, गंधहीन $CO_2$ की तीव्र बुदबुदाहट जो चूने के पानी $Ca(OH)_2$ को दूधिया ($CaCO_3$) करती है; अधिक $CO_2$ पर विलेय $Ca(HCO_3)_2$ बनकर दूधियापन गायब हो जाता है।',
            '$S^{2-}$: सड़े अंडे की गंध वाली $H_2S$ लेड एसीटेट पेपर को काला ($PbS$) करती है। पुष्टिकरण: सोडियम नाइट्रोप्रुसाइड $Na_2[Fe(CN)_5NO]$ के साथ बैंगनी संकुल $[Fe(CN)_5NOS]^{4-}$ बनता है।',
            '$SO_3^{2-}$: जलते सल्फर की तीक्ष्ण गंध वाली $SO_2$ अम्लीय $K_2Cr_2O_7$ पेपर को हरा ($Cr^{3+}$) करती है। $CO_2$ के विपरीत, $SO_2$ गुलाबी $KMnO_4$ को भी रंगहीन कर देती है।',
            '$NO_2^-$: तनु $H_2SO_4$ के साथ ही लाल-भूरा $NO_2$ धुआँ देती है (जबकि $NO_3^-$ को सांद्र $H_2SO_4$ चाहिए!)। यह अम्लीय स्टार्च-$KI$ पेपर को नीला-काला ($I_2$ मुक्त) करती है।'
          ]
        },
        {
          heading: '3. ऋणायन विश्लेषण — सांद्र $H_2SO_4$ एवं स्वतंत्र वर्ग',
          points: [
            '$Cl^-$: $HCl$ गैस $NH_3$ के साथ घना सफेद धुआँ ($NH_4Cl$) देती है; सफेद दही जैसा $AgCl$ $NH_4OH$ में विलेय है। क्रोमिल क्लोराइड परीक्षण: ठोस $Cl^- + K_2Cr_2O_7 + \\text{सांद्र } H_2SO_4 \\to$ गहरी लाल $CrO_2Cl_2$ वाष्प $\\xrightarrow{NaOH}$ पीला $Na_2CrO_4 \\xrightarrow{Pb(OAc)_2}$ पीला $PbCrO_4$ अवक्षेप! सहसंयोजक क्लोराइड ($AgCl, HgCl_2, PbCl_2, SnCl_4$) यह परीक्षण नहीं देते।',
            '$Br^-$ व $I^-$: $AgBr$ हल्का पीला ($NH_4OH$ में अल्प विलेय); $AgI$ चमकीला पीला ($NH_4OH$ में अविलेय)। परत परीक्षण ($Cl_2$ जल + $CCl_4/CHCl_3$): $Br^-$ नारंगी-भूरा रंग और $I^-$ बैंगनी रंग देता है।',
            '$NO_3^-$ (भूरा वलय परीक्षण / Brown Ring Test): ताज़ा $FeSO_4$ + सांद्र $H_2SO_4$ धीरे से डालने पर संधि पर भूरा वलय $[Fe(H_2O)_5(NO)]SO_4$ बनता है। इसमें $Fe$ की ऑक्सीकरण अवस्था $+1$ ($3d^7$, 3 अयुग्मित $e^-$, $\\mu = \\sqrt{15}\\text{ BM}$) और लिगैंड $NO^+$ होता है!',
            '$CH_3COO^-$ सिरके की गंध व उदासीन $FeCl_3$ से रक्त-लाल रंग देता है। स्वतंत्र वर्ग: $SO_4^{2-} + BaCl_2 \\to$ सफेद $BaSO_4$ (सांद्र $HCl/HNO_3$ में अविलेय); $PO_4^{3-} + \\text{अमोनियम मॉलिब्डेट} + \\text{सांद्र } HNO_3 \\to$ कैनरी पीला अवक्षेप $(NH_4)_3PO_4\\cdot 12MoO_3$।'
          ]
        },
        {
          heading: '4. धनायन विश्लेषण — वर्ग 0 से III ($NH_4^+$ से $Fe^{3+}, Al^{3+}$)',
          points: [
            'वर्ग 0 ($NH_4^+$): $NaOH$ के साथ गर्म करने पर $NH_3$ गैस। नेसलर अभिकर्मक (क्षारीय $K_2[HgI_4]$) के साथ मिलन क्षार के आयोडाइड ($H_2N\\text{-}Hg\\text{-}O\\text{-}Hg\\text{-}I$) का लाल-भूरा अवक्षेप बनता है।',
            'वर्ग I (तनु $HCl$): सफेद क्लोराइड — $PbCl_2$ (गर्म जल में विलेय, पीला $PbI_2 / PbCrO_4$ देता है), $AgCl$ ($NH_4OH$ में विलेय), $Hg_2Cl_2$ ($NH_4OH$ के साथ काला पड़ता है)।',
            'वर्ग II (तनु $HCl$ में $H_2S$ — कम $[S^{2-}]$ से निम्न $K_{sp}$ सल्फाइड अवक्षेपित): काला $PbS, CuS, HgS, Bi_2S_3$; पीला $CdS, As_2S_3$; नारंगी $Sb_2S_3$। $Cu^{2+}$ पुष्टि: अधिक $NH_4OH$ से गहरा नीला $[Cu(NH_3)_4]^{2+}$ और $K_4[Fe(CN)_6]$ से चॉकलेट-भूरा $Cu_2[Fe(CN)_6]$।',
            'वर्ग III ($NH_4OH + \\text{ठोस } NH_4Cl$ — सम-आयन $NH_4^+$ $[OH^-]$ को कम रखता है ताकि वर्ग IV/V/VI अवक्षेपित न हों!): लाल-भूरा $Fe(OH)_3$, सफेद जिलेटिन जैसा $Al(OH)_3$, हरा $Cr(OH)_3$।',
            '$Fe^{3+}$ पुष्टि: $K_4[Fe(CN)_6]$ से प्रशियन नीला (Prussian Blue) $Fe_4[Fe(CN)_6]_3$ और $KSCN$ से रक्त-लाल $[Fe(SCN)]^{2+}$। ($Fe^{2+}$ $K_3[Fe(CN)_6]$ से टर्नबुल नीला देता है, जो रासायनिक रूप से प्रशियन नीले जैसा ही है!)'
          ]
        },
        {
          heading: '5. धनायन विश्लेषण — वर्ग IV से VI एवं आयतनी अनुमापन (Titrations)',
          points: [
            'वर्ग IV (क्षारीय $NH_4OH + NH_4Cl$ में $H_2S$ — उच्च $[S^{2-}]$): सफेद $ZnS$, हल्का गुलाबी/बफ़ $MnS$, काला $NiS$ व $CoS$। $Ni^{2+}$ पुष्टि: $NH_4OH$ में डाइमेथिलग्लायॉक्सिम (DMG) के साथ गुलाबी-लाल वर्ग समतलीय $[Ni(DMG)_2]$ संकुल (2 अंतः-अणुक H-बंध सहित!)।',
            'वर्ग V ($(NH_4)_2CO_3 + NH_4OH + NH_4Cl$): सफेद कार्बोनेट $BaCO_3, SrCO_3, CaCO_3$। एसीटिक अम्ल में पृथक्करण: $Ba^{2+}$ पीला $BaCrO_4$, $Sr^{2+}$ सफेद $SrSO_4$, $Ca^{2+}$ सफेद $CaC_2O_4$ देता है।',
            'वर्ग VI ($Mg^{2+}$): $Na_2HPO_4 + NH_4OH + NH_4Cl$ के साथ $Mg(NH_4)PO_4$ का सफेद क्रिस्टलीय अवक्षेप।',
            'प्रमुख JEE Main अनुमापन: (1) $KMnO_4$ (स्व-सूचक, $n=5$) बनाम ऑक्सैलिक अम्ल ($H_2C_2O_4\\cdot 2H_2O$, $n=2$) को $60^\\circ\\text{C}$ तक गर्म करना पड़ता है ($Mn^{2+}$ स्वतः उत्प्रेरक है)। (2) $KMnO_4$ बनाम मोहर लवण ($FeSO_4\\cdot (NH_4)_2SO_4\\cdot 6H_2O$, $n=1$) कमरे के ताप पर होता है (गर्म करने पर वायु से $Fe^{2+}$ ऑक्सीकृत हो जाता है!)।'
          ]
        }
      ],
      formulas: [
        { name: 'क्रोमिल क्लोराइड अभिक्रिया ($Cl^-$)', expr: '$4NaCl + K_2Cr_2O_7 + 6H_2SO_4 \\to 2CrO_2Cl_2\\uparrow + 2KHSO_4 + 4NaHSO_4 + 3H_2O$' },
        { name: 'भूरा वलय संकुल ($NO_3^-$)', expr: '$[Fe(H_2O)_5(NO)]SO_4 \\quad (Fe = +1,\\; 3\\text{ अयुग्मित } e^-,\\; \\mu = \\sqrt{15}\\text{ BM})$' },
        { name: 'सोडियम नाइट्रोप्रुसाइड परीक्षण ($S^{2-}$)', expr: '$[Fe(CN)_5NO]^{2-} + S^{2-} \\to [Fe(CN)_5NOS]^{4-}\\text{ (बैंगनी)}$' },
        { name: 'नेसलर परीक्षण ($NH_4^+$)', expr: '$2K_2[HgI_4] + NH_3 + 3KOH \\to H_2N\\text{-}Hg\\text{-}O\\text{-}Hg\\text{-}I\\downarrow\\text{ (भूरा)} + 7KI + 2H_2O$' },
        { name: 'प्रशियन नीला ($Fe^{3+}$)', expr: '$4Fe^{3+} + 3[Fe(CN)_6]^{4-} \\to Fe_4[Fe(CN)_6]_3\\text{ (प्रशियन नीला)}$' },
        { name: 'कॉपर फेरोसायनाइड परीक्षण ($Cu^{2+}$)', expr: '$2Cu^{2+} + [Fe(CN)_6]^{4-} \\to Cu_2[Fe(CN)_6]\\downarrow\\text{ (चॉकलेट भूरा)}$' },
        { name: 'निकेल-DMG संकुल ($Ni^{2+}$)', expr: '$Ni^{2+} + 2DMGH \\xrightarrow{NH_4OH} [Ni(DMG)_2]\\downarrow\\text{ (गुलाबी-लाल)} + 2H^+$' },
        { name: 'फॉस्फेट कैनरी पीला अवक्षेप', expr: '$(NH_4)_3PO_4\\cdot 12MoO_3\\text{ (अमोनियम फॉस्फोमॉलिब्डेट)}$' },
        { name: 'अवक्षेपण की शर्त ($Q_{sp}$ बनाम $K_{sp}$)', expr: '$Q_{sp} > K_{sp} \\implies \\text{अवक्षेपण होता है}$' },
        { name: 'मोहर लवण व ऑक्सैलिक अम्ल अनुमापन', expr: '$n(KMnO_4)=5,\\; n(\\text{मोहर लवण})=1,\\; n(\\text{ऑक्सैलिक अम्ल})=2$' }
      ],
      tricks: [
        'स्टार ट्रिक: सल्फाइड रंग शॉर्टकट — केवल 4 गैर-काले सल्फाइड याद करें: $ZnS$ (सफेद), $MnS$ (हल्का गुलाबी/बफ़), $CdS / As_2S_3$ (पीला), $Sb_2S_3$ (नारंगी)। बाकी हर JEE सल्फाइड ($PbS, CuS, HgS, Bi_2S_3, NiS, CoS, Ag_2S$) काला (BLACK) है!',
        'स्टार ट्रिक: क्रोमिल क्लोराइड अपवाद — "Ag, Hg, Pb, Sn के क्लोराइड सहसंयोजक हैं" ($AgCl, HgCl_2, PbCl_2, SnCl_4$) — ये आसानी से $Cl^-$ नहीं देते, अतः क्रोमिल क्लोराइड परीक्षण नहीं देते!',
        'स्टार ट्रिक: भूरा वलय परीक्षा ट्रैप — छात्र अक्सर गलती से $Fe = +2$ लिख देते हैं! याद रखें $NO$ एक इलेक्ट्रॉन देकर $NO^+$ बनता है और $Fe$ $+1$ अवस्था ($3d^7$, 3 अयुग्मित इलेक्ट्रॉन) में आ जाता है!',
        'स्टार ट्रिक: धनायन वर्ग अभिकर्मक क्रम — "वर्ग I: तनु $HCl$ $\\to$ वर्ग II: $H_2S + HCl$ $\\to$ वर्ग III: $NH_4OH + NH_4Cl$ $\\to$ वर्ग IV: $H_2S + NH_4OH$ $\\to$ वर्ग V: $(NH_4)_2CO_3$"। वर्ग III व V में $NH_4Cl$ सम-आयन प्रभाव से $[OH^-]/[CO_3^{2-}]$ नियंत्रित करता है!'
      ],
      pyqFocus: [
        'पुष्टिकरण परीक्षण और अवक्षेप रंगों के मिलान पर सीधे प्रश्न: $Ni(DMG)_2$ (गुलाबी-लाल), $Cu_2[Fe(CN)_6]$ (चॉकलेट भूरा), $[Fe(SCN)]^{2+}$ (रक्त-लाल), प्रशियन नीला, मिलन क्षार (भूरा) और कैनरी पीला फॉस्फोमॉलिब्डेट।',
        'भूरा वलय संकुल $[Fe(H_2O)_5NO]^{2+}$ ($Fe$ का OS $= +1$, $\\mu = 3.87\\text{ BM}$), सोडियम नाइट्रोप्रुसाइड का बैंगनी संकुल ($[Fe(CN)_5NOS]^{4-}$) और क्रोमिल क्लोराइड के सहसंयोजक अपवाद।',
        'अनुमापन प्रश्न: $KMnO_4$ अनुमापन में $HCl/HNO_3$ के बजाय तनु $H_2SO_4$ क्यों लेते हैं, ऑक्सैलिक अम्ल को $60^\\circ\\text{C}$ पर गर्म व मोहर लवण को ठंडा क्यों अनुमापित करते हैं, और मोहर लवण का सटीक सूत्र।'
      ]
    }
  }
];
