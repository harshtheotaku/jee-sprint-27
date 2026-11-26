export const CHEMISTRY_FC_2 = [
  // ==================== 1. PERIODIC TABLE & PERIODICITY (36 cards) ====================
  {
    id: 'chem-periodic-01',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'NCERT Fact',
    front: 'What is the Modern Periodic Law, and what are the period lengths (magic numbers) in the long-form Periodic Table?',
    back: 'Modern Periodic Law (Moseley): physical and chemical properties of elements are periodic functions of their **atomic numbers ($Z$)**, not atomic masses.\n\nPeriod lengths (Periods 1 to 7): $2, 8, 8, 18, 18, 32, 32$ (total $118$ elements).\nPeriod $n$ fills subshells from $ns$ up to $np$ (including $(n-1)d$ and $(n-2)f$ where allowed).'
  },
  {
    id: 'chem-periodic-02',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'NCERT Fact',
    front: 'State the IUPAC systematic naming roots for elements with $Z > 100$. What are the IUPAC systematic names and symbols for $Z = 114, 118,$ and $120$?',
    back: 'Roots: $0=$ nil (n), $1=$ un (u), $2=$ bi (b), $3=$ tri (t), $4=$ quad (q), $5=$ pent (p), $6=$ hex (h), $7=$ sept (s), $8=$ oct (o), $9=$ enn (e); add suffix **-ium**.\n\n- $Z = 114$: Ununquadium (Uuq, official: Flerovium, Fl)\n- $Z = 118$: Ununoctium (Uuo, official: Oganesson, Og)\n- $Z = 120$: Unbinilium (Ubn)\n\nRule: Drop final `i` of `bi`/`tri` before `ium` (e.g., `bium`, NOT `biium`), and drop final `n` of `enn` before `nil` (`ennil`).'
  },
  {
    id: 'chem-periodic-03',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'Shortcut',
    front: 'How do you quickly find the Period, Group, and Block of an element given only its atomic number $Z$ (e.g., $Z = 114$ or $Z = 56$)?',
    back: 'Compare $Z$ with the nearest **next** noble gas ($Z_{\\text{NG}} = 2, 10, 18, 36, 54, 86, 118$):\n- **Period** = Period of that next noble gas.\n- **Group** = $18 - (Z_{\\text{NG}} - Z)$ for $p$-block and heavy $d$-block.\n\nExamples:\n- $Z = 114$: next NG is $118$ (Period $7$) $\\Rightarrow$ Group $= 18 - (118 - 114) = 14$ ($p$-block).\n- $Z = 56$: two after $54$ (Period $5$) $\\Rightarrow$ Period $6$, Group $2$ ($s$-block).\n- Note: $Z = 58\\text{--}71$ (Period $6$) and $Z = 90\\text{--}103$ (Period $7$) all belong to **Group 3 ($f$-block)**.'
  },
  {
    id: 'chem-periodic-04',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'Concept',
    front: 'Write the general outer electronic configurations of $s$-, $p$-, $d$-, and $f$-block elements. Which element is a famous block-classification exception?',
    back: '- **$s$-block**: $ns^{1\\text{--}2}$\n- **$p$-block**: $ns^2 np^{1\\text{--}6}$ (except $\\text{He}$)\n- **$d$-block**: $(n-1)d^{1\\text{--}10} ns^{0\\text{--}2}$ (note $ns^0$ for $\\text{Pd}: [\\text{Kr}]4d^{10}5s^0$)\n- **$f$-block**: $(n-2)f^{1\\text{--}14} (n-1)d^{0\\text{--}1} ns^2$\n\n**JEE Trap**: Helium ($1s^2$) has its last electron in an $s$-orbital, yet it is placed in Group 18 ($p$-block) due to its completely filled valence shell and noble gas properties.'
  },
  {
    id: 'chem-periodic-05',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'Formula',
    front: 'State Slater\'s rules for calculating effective nuclear charge $Z_{\\text{eff}} = Z - \\sigma$ for a valence $ns/np$ electron vs a $nd/nf$ electron.',
    back: '$Z_{\\text{eff}} = Z - \\sigma$\n\nFor an electron in **$(ns, np)$**:\n- Same group $(ns, np)$: $0.35$ each ($0.30$ for $1s$)\n- $(n-1)$ shell: $0.85$ each\n- $(n-2)$ and inner shells: $1.00$ each\n\nFor an electron in **$(nd)$ or $(nf)$**:\n- Same group: $0.35$ each\n- All electrons in groups to the **left** (inner shells + same $n$ $s/p$): $1.00$ each.\n\nAcross a period, $Z_{\\text{eff}}$ increases by **$+0.65$** per step for $s/p$ electrons.'
  },
  {
    id: 'chem-periodic-06',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'Concept',
    front: 'What is the order of penetration power and shielding (screening) effect of subshells within the same principal shell $n$?',
    back: 'Penetration power & Shielding effect order:\n$$s > p > d > f$$\n\n- $s$-electrons spend the most time near the nucleus $\\Rightarrow$ tightly held and shield outer electrons very effectively.\n- $d$- and especially $f$-electrons have diffuse shapes $\\Rightarrow$ **very poor shielding**, causing higher $Z_{\\text{eff}}$ on outer electrons (giving rise to $d$-block contraction and lanthanoid contraction).'
  },
  {
    id: 'chem-periodic-07',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'JEE Trap',
    front: 'Arrange covalent radius, metallic radius, and van der Waals radius in decreasing order. Why do noble gases appear to have the largest atomic radius in their period?',
    back: 'Order of radii for the same element:\n$$r_{\\text{van der Waals}} > r_{\\text{metallic}} > r_{\\text{covalent}}$$\n\n**JEE Trap**: Atomic radius decreases from Group 1 to Group 17 across a period, then jumps sharply at Group 18 because noble gases are monoatomic and only **van der Waals radius** (non-bonded half-internuclear distance) is measured for them, not covalent radius!'
  },
  {
    id: 'chem-periodic-08',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'Formula',
    front: 'Arrange the isoelectronic series $\\text{N}^{3-}, \\text{O}^{2-}, \\text{F}^-, \\text{Na}^+, \\text{Mg}^{2+}, \\text{Al}^{3+}$ in decreasing order of ionic radius. What is the general rule?',
    back: 'Decreasing ionic radius:\n$$\\text{N}^{3-} > \\text{O}^{2-} > \\text{F}^- > \\text{Na}^+ > \\text{Mg}^{2+} > \\text{Al}^{3+}$$\n\n**Rule**: For isoelectronic species (same number of electrons, here $10\\,e^-$), ionic radius is inversely proportional to nuclear charge $Z$ (higher $Z/e$ pulls the same electron cloud closer):\n$$r \\propto \\frac{1}{Z} \\propto \\frac{e}{p}$$'
  },
  {
    id: 'chem-periodic-09',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'JEE Trap',
    front: 'Compare the radii of a parent atom, its cation, and its anion. Which is larger: $\\text{H}^-$ or $\\text{F}^-$?',
    back: 'Always: $r_{\\text{anion}} > r_{\\text{neutral atom}} > r_{\\text{cation}}$ (e.g., $\\text{Fe} > \\text{Fe}^{2+} > \\text{Fe}^{3+}$).\n\n**Classic JEE Trap**: $\\text{H}^-$ ($208\\text{ pm}$) is MUCH larger than $\\text{F}^-$ ($133\\text{ pm}$) and even larger than $\\text{Cl}^-$ ($181\\text{ pm}$) and $\\text{Br}^-$ ($196\\text{ pm}$)!\nReason: $\\text{H}^-$ has $e/p = 2/1 = 2.0$, giving minimal nuclear pull on two $1s$ electrons. Order: $\\text{I}^- > \\text{H}^- > \\text{Br}^- > \\text{Cl}^- > \\text{F}^-$.'
  },
  {
    id: 'chem-periodic-10',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'JEE Trap',
    front: 'What is the atomic radius anomaly in Group 13, and what causes it?',
    back: 'Expected: $\\text{B} < \\text{Al} < \\text{Ga} < \\text{In} < \\text{Tl}$.\n**Actual atomic radius order**:\n$$\\text{B} < \\text{Ga} (135\\text{ pm}) < \\text{Al} (143\\text{ pm}) < \\text{In} < \\text{Tl}$$\n\n**Reason**: Transition ($d$-block) contraction — Gallium is preceded by ten $3d$-electrons which have poor shielding, increasing $Z_{\\text{eff}}$ and shrinking $\\text{Ga}$ below $\\text{Al}$.\n(Note: For **ionic radii** $\\text{M}^{3+}$, the order is normal: $\\text{B}^{3+} < \\text{Al}^{3+} < \\text{Ga}^{3+} < \\text{In}^{3+} < \\text{Tl}^{3+}$.)'
  },
  {
    id: 'chem-periodic-11',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'Concept',
    front: 'Why do $4d$ and $5d$ transition elements of the same group (such as $\\text{Zr}$ & $\\text{Hf}$, $\\text{Nb}$ & $\\text{Ta}$, $\\text{Mo}$ & $\\text{W}$) have nearly identical atomic radii?',
    back: '**Lanthanoid Contraction**: Between $\\text{La}$ ($Z=57$) and $\\text{Hf}$ ($Z=72$), fourteen $4f$ electrons are added.\n\nBecause $4f$ orbitals provide extremely poor shielding, $Z_{\\text{eff}}$ increases sharply across the lanthanoids, almost exactly cancelling the size increase expected from adding the $6\\text{th}$ shell.\nResult: $r(\\text{Zr}) \\approx 160\\text{ pm} \\approx r(\\text{Hf}) = 159\\text{ pm}$ (Group 3 $\\text{Y} < \\text{La}$ does NOT show this because lanthanoids come AFTER $\\text{La}$!).'
  },
  {
    id: 'chem-periodic-12',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'Concept',
    front: 'Describe the atomic radius trend across the $3d$ transition series from $\\text{Sc}$ to $\\text{Zn}$.',
    back: '1. **$\\text{Sc} \\to \\text{Cr}$**: Decreases steadily as nuclear charge ($Z$) dominates over poor $3d$ shielding.\n2. **$\\text{Mn} \\to \\text{Ni}$**: Nearly constant ($\\text{Fe} \\approx \\text{Co} \\approx \\text{Ni}$) because increasing $Z$ is balanced by $3d$ electron shielding.\n3. **$\\text{Cu} \\to \\text{Zn}$**: **Increases** slightly ($\\text{Ni} < \\text{Cu} < \\text{Zn}$) due to strong inter-electronic repulsion in the nearly full/completely filled $3d^{10}$ subshell.'
  },
  {
    id: 'chem-periodic-13',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'JEE Trap',
    front: 'Give the exact increasing order of first ionization enthalpy ($IE_1$) across the 2nd period and explain the two anomalies.',
    back: 'Exact $IE_1$ order (2nd period):\n$$\\text{Li} < \\text{B} < \\text{Be} < \\text{C} < \\text{O} < \\text{N} < \\text{F} < \\text{Ne}$$\n\nTwo anomalies:\n1. **$\\text{Be} > \\text{B}$**: Removing a penetrating $2s$ electron from fully filled $2s^2$ ($\\text{Be}$) requires more energy than removing a $2p$ electron from $2s^2 2p^1$ ($\\text{B}$).\n2. **$\\text{N} > \\text{O}$**: $\\text{N}$ has an extra-stable half-filled $2p^3$ subshell; $\\text{O}$ ($2p^4$) has paired electrons in one $2p$ orbital experiencing repulsion.'
  },
  {
    id: 'chem-periodic-14',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'JEE Trap',
    front: 'Give the exact increasing order of first ionization enthalpy ($IE_1$) across the 3rd period.',
    back: 'Exact $IE_1$ order (3rd period):\n$$\\text{Na} < \\text{Al} < \\text{Mg} < \\text{Si} < \\text{S} < \\text{P} < \\text{Cl} < \\text{Ar}$$\n\nSame two anomalies as 2nd period:\n- **$\\text{Mg} (3s^2) > \\text{Al} (3s^2 3p^1)$** (fully filled $3s$ penetration).\n- **$\\text{P} (3p^3) > \\text{S} (3p^4)$** (half-filled $3p^3$ exchange stability).'
  },
  {
    id: 'chem-periodic-15',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'JEE Trap',
    front: 'What is the order of **second** ionization enthalpy ($IE_2$) for the 2nd period elements $\\text{Li, Be, B, C, N, O, F}$?',
    back: 'Check the electron configuration of the **monopositive ion $\\text{M}^+$**:\n- $\\text{Li}^+ (1s^2)$ has a noble gas core $\\Rightarrow$ **highest $IE_2$**!\n- $\\text{B}^+ (2s^2) > \\text{C}^+ (2s^2 2p^1)$\n- $\\text{O}^+ (2p^3) > \\text{F}^+ (2p^4)$ (half-filled stability shifts right by 1 element!)\n\nFull increasing $IE_2$ order:\n$$\\text{Be} < \\text{C} < \\text{B} < \\text{N} < \\text{F} < \\text{O} < \\text{Ne} < \\text{Li}$$'
  },
  {
    id: 'chem-periodic-16',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'NCERT Fact',
    front: 'What is the irregular (W-shaped) order of first ionization enthalpy ($IE_1$) in Group 13?',
    back: 'Exact decreasing $IE_1$ order in Group 13 (NCERT):\n$$\\text{B} > \\text{Tl} > \\text{Ga} > \\text{Al} > \\text{In}$$\n(Values in $\\text{kJ/mol}$: $\\text{B } 801,\\ \\text{Tl } 589,\\ \\text{Ga } 579,\\ \\text{Al } 577,\\ \\text{In } 558$)\n\n**Reason**:\n- $\\text{Ga} > \\text{Al}$ due to poor shielding of ten $3d$ electrons.\n- $\\text{Tl} > \\text{In}$ (and even $> \\text{Ga}, \\text{Al}$) due to poor shielding of fourteen $4f$ + ten $5d$ electrons (lanthanoid contraction).'
  },
  {
    id: 'chem-periodic-17',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'NCERT Fact',
    front: 'What is the first ionization enthalpy ($IE_1$) order in Group 14, and why is $\\text{Pb} > \\text{Sn}$?',
    back: 'Exact decreasing $IE_1$ order in Group 14:\n$$\\text{C} > \\text{Si} > \\text{Ge} > \\text{Pb} > \\text{Sn}$$\n\n**Reason**: Lead ($\\text{Pb}$, Period 6) experiences **lanthanoid contraction** (poor shielding by $4f^{14}$ and $5d^{10}$ electrons), raising $Z_{\\text{eff}}$ so that $IE_1(\\text{Pb}) = 715\\text{ kJ/mol} > IE_1(\\text{Sn}) = 708\\text{ kJ/mol}$.'
  },
  {
    id: 'chem-periodic-18',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'Shortcut',
    front: 'How do successive ionization enthalpies ($IE_1, IE_2, IE_3, IE_4 \\dots$) identify the number of valence electrons of a main-group element?',
    back: 'Successive ionization enthalpies always increase ($IE_1 < IE_2 < IE_3 < \\dots$) because removing an electron from a more positive ion requires more energy.\n\n**Shortcut**: Look for the **abrupt huge jump** (typically $3\\times$ to $10\\times$).\n- If $IE_3 \\gg IE_2$, the element has **$2$ valence electrons** (Group 2, forms $\\text{M}^{2+}$, oxide $\\text{MO}$, halide $\\text{MX}_2$).\n- Removing the $(n+1)\\text{th}$ electron breaks a stable noble-gas inner core.'
  },
  {
    id: 'chem-periodic-19',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'JEE Trap',
    front: 'Compare $IE_1$ and $IE_2$ of $\\text{Cr}$ vs $\\text{Mn}$ and $\\text{Cu}$ vs $\\text{Zn}$.',
    back: '- **$IE_1$**: $\\text{Mn} (3d^5 4s^2) > \\text{Cr} (3d^5 4s^1)$ and $\\text{Zn} (3d^{10} 4s^2) > \\text{Cu} (3d^{10} 4s^1)$ because removing an electron from a full $4s^2$ is harder than from $4s^1$.\n- **$IE_2$** (reverses!): $\\text{Cr} > \\text{Mn}$ and $\\text{Cu} > \\text{Zn}$!\n  - $\\text{Cr}^+ (3d^5)$ and $\\text{Cu}^+ (3d^{10})$ have stable half-filled / completely filled $3d$ shells, making the 2nd electron very hard to remove.\n  - $\\text{Mn}^+ (3d^5 4s^1)$ and $\\text{Zn}^+ (3d^{10} 4s^1)$ readily lose their single $4s$ electron.'
  },
  {
    id: 'chem-periodic-20',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'Formula',
    front: 'Distinguish between Electron Gain Enthalpy ($\\Delta_{eg}H$) and Electron Affinity ($EA$). What is their exact thermodynamic relation at temperature $T$?',
    back: 'For $X(g) + e^- \\rightarrow X^-(g)$:\n- **Electron Gain Enthalpy ($\\Delta_{eg}H$)**: negative when energy is released (exothermic), positive when energy is absorbed (endothermic).\n- **Electron Affinity ($EA$)**: positive when energy is released.\n\nExact relation:\n$$\\Delta_{eg}H = -EA - \\frac{5}{2}RT \\quad (\\text{at } 0\\text{ K},\\ \\Delta_{eg}H = -EA)$$\n\n**JEE Trap**: "More negative $\\Delta_{eg}H$" means HIGHER electron affinity!'
  },
  {
    id: 'chem-periodic-21',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'JEE Trap',
    front: 'What is the order of electron gain enthalpy (more negative $\\Delta_{eg}H$) for Group 17 halogens, and why does $\\text{Cl}$ beat $\\text{F}$?',
    back: 'Order of **more negative $\\Delta_{eg}H$** (i.e., magnitude $|\\Delta_{eg}H|$):\n$$\\text{Cl} (-349) > \\text{F} (-328) > \\text{Br} (-325) > \\text{I} (-295)\\ \\text{kJ/mol}$$\n\n**Reason**: Fluorine has a very compact $2p$ subshell ($n=2$); an incoming electron suffers strong inter-electronic repulsion from existing $2p$ electrons. Chlorine\'s larger $3p$ subshell accommodates the extra electron with far less repulsion.\n($\\text{Cl}$ has the **most negative $\\Delta_{eg}H$ in the entire Periodic Table**!)'
  },
  {
    id: 'chem-periodic-22',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'JEE Trap',
    front: 'What is the order of negative electron gain enthalpy ($|\\Delta_{eg}H|$) in Group 16 chalcogens? Where does Oxygen lie?',
    back: 'Order of **more negative $\\Delta_{eg}H$** in Group 16:\n$$\\text{S} (-200) > \\text{Se} (-195) > \\text{Te} (-190) > \\text{Po} (-174) > \\text{O} (-141)\\ \\text{kJ/mol}$$\n\n**Major JEE Trap**: Oxygen has the **LEAST negative** $\\Delta_{eg}H$ in all of Group 16 (even lower than $\\text{Po}$!) due to severe inter-electronic repulsion in its compact $2p$ subshell.'
  },
  {
    id: 'chem-periodic-23',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'NCERT Fact',
    front: 'Which elements have a **POSITIVE** (endothermic) first electron gain enthalpy ($\\Delta_{eg}H_1 > 0$), and which noble gas has the highest positive $\\Delta_{eg}H$?',
    back: 'Elements with $\\Delta_{eg}H_1 > 0$ (resist adding an electron):\n1. **All Noble Gases** ($ns^2 np^6$): incoming $e^-$ enters next higher shell.\n2. **Group 2 metals** ($\\text{Be}, \\text{Mg}$): fully filled $ns^2$; incoming $e^-$ enters higher-energy $np$.\n3. **Nitrogen** ($2s^2 2p^3$): stable half-filled $2p^3$ + small size.\n\n**NCERT Trap**: Among noble gases, **Neon ($\\text{Ne}$, $+116\\text{ kJ/mol}$)** has the MOST positive $\\Delta_{eg}H$, NOT $\\text{He}$ ($+48\\text{ kJ/mol}$)!\nOrder: $\\text{He} < \\text{Xe} < \\text{Kr} \\approx \\text{Ar} < \\text{Ne}$.'
  },
  {
    id: 'chem-periodic-24',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'Concept',
    front: 'Why is the second electron gain enthalpy ($\\Delta_{eg}H_2$) ALWAYS positive (endothermic) for every element, even Oxygen or Sulfur?',
    back: 'Example: $\\text{O}(g) + e^- \\rightarrow \\text{O}^-(g)$ has $\\Delta_{eg}H_1 = -141\\text{ kJ/mol}$ (exothermic), but\n$$\\text{O}^-(g) + e^- \\rightarrow \\text{O}^{2-}(g), \\quad \\Delta_{eg}H_2 = +780\\text{ kJ/mol} \\text{ (strongly endothermic)}$$\n\n**Reason**: Adding a negatively charged electron to an already negative ion ($\\text{O}^-$) requires overcoming strong **electrostatic repulsion**.\nOxide ions ($\\text{O}^{2-}$) still form stable ionic solids because high **lattice enthalpy** compensates for $\\Delta_{eg}H_2$.'
  },
  {
    id: 'chem-periodic-25',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'Formula',
    front: 'Give Pauling\'s electronegativity equation and memorize the key Pauling electronegativity values of Period 2 elements and $\\text{Cl, Br, I, H}$.',
    back: 'Pauling equation:\n$$|\\chi_A - \\chi_B| = 0.208\\sqrt{\\Delta} \\text{ (in kcal/mol)} = 0.102\\sqrt{\\Delta} \\text{ (in kJ/mol)}$$\nwhere resonance energy $\\Delta = E_{A-B} - \\sqrt{E_{A-A} \\cdot E_{B-B}}$.\n\nKey Pauling values (memorize!):\n- $\\text{F} = 4.0$, $\\text{O} = 3.5$, $\\text{N} = 3.0$, $\\text{Cl} = 3.0$ ($\\text{Cl} = 3.16$ exact, $\\text{N} = 3.04$)\n- $\\text{Br} = 2.8$, $\\text{I} = 2.5$, $\\text{C} = 2.5$, $\\text{S} = 2.5$, $\\text{H} = 2.1$, $\\text{P} = 2.1$, $\\text{B} = 2.0$, $\\text{Li} = 1.0$, $\\text{Cs} = 0.7$.'
  },
  {
    id: 'chem-periodic-26',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'Formula',
    front: 'Write the Mulliken and Allred-Rochow electronegativity formulas and the conversion between Mulliken ($\\chi_M$) and Pauling ($\\chi_P$) scales.',
    back: '1. **Mulliken scale**:\n$$\\chi_M = \\frac{IE + EA}{2} \\quad (\\text{in eV/atom})$$\nConversion to Pauling scale:\n$$\\chi_P = \\frac{\\chi_M}{2.8} = \\frac{IE + EA}{5.6} \\text{ (eV)} = \\frac{IE + EA}{540} \\text{ (kJ/mol)}$$\n2. **Allred-Rochow scale**:\n$$\\chi_{AR} = \\frac{0.359\\,Z_{\\text{eff}}}{r_{\\text{cov}}^2} + 0.744 \\quad (r_{\\text{cov}} \\text{ in \\AA})$$'
  },
  {
    id: 'chem-periodic-27',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'Concept',
    front: 'Is electronegativity a fixed constant for an element? How do hybridization and oxidation state affect it?',
    back: '**No!** Unlike $IE$ and $EA$ (properties of isolated atoms), electronegativity depends on the bonded environment:\n1. **Hybridization**: Higher $\\%s$ character pulls bonding electrons closer to the nucleus:\n$$\\text{EN}: \\quad sp\\ (3.25) > sp^2\\ (2.75) > sp^3\\ (2.50)$$\n(Explains why terminal alkynes are acidic!)\n2. **Oxidation state**: Higher positive oxidation state increases $Z_{\\text{eff}}$ and EN:\n$$\\chi(\\text{Fe}^{3+}) > \\chi(\\text{Fe}^{2+}) > \\chi(\\text{Fe})$$'
  },
  {
    id: 'chem-periodic-28',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'Formula',
    front: 'State the Hannay-Smith formula to estimate percentage ionic character of a bond $A-B$ from electronegativity difference $\\Delta\\chi$.',
    back: '$$\\text{\\% Ionic character} = 16|\\Delta\\chi| + 3.5(\\Delta\\chi)^2$$\nwhere $\\Delta\\chi = |\\chi_A - \\chi_B|$.\n\nRule of thumb:\n- $\\Delta\\chi = 0$: $100\\%$ covalent\n- $\\Delta\\chi \\approx 2.1$: $\\approx 50\\%$ ionic ($16(2.1)+3.5(4.41) \\approx 49\\%$)\n- $\\Delta\\chi > 1.7$: predominantly ionic (except $\\text{HF}$, which is polar covalent despite $\\Delta\\chi = 1.9$).'
  },
  {
    id: 'chem-periodic-29',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'Concept',
    front: 'What is a Diagonal Relationship in the Periodic Table, which three pairs show it, and what is its root cause?',
    back: 'Similarity in properties between a Period 2 element and the diagonally adjacent Period 3 element:\n$$\\text{Li} \\leftrightarrow \\text{Mg}, \\qquad \\text{Be} \\leftrightarrow \\text{Al}, \\qquad \\text{B} \\leftrightarrow \\text{Si}$$\n\n**Root Cause**: Moving right decreases radius and increases charge; moving down increases radius. These two effects cancel out, giving nearly identical **ionic potential (charge/radius ratio, $\\phi = q/r$)** and **electronegativity**.'
  },
  {
    id: 'chem-periodic-30',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'NCERT Fact',
    front: 'List the high-yield chemical similarities of $\\text{Li} - \\text{Mg}$ and $\\text{Be} - \\text{Al}$ frequently tested in JEE Main.',
    back: '**$\\text{Li}$ & $\\text{Mg}$**:\n- Both react directly with $\\text{N}_2$ to form nitrides ($\\text{Li}_3\\text{N}, \\text{Mg}_3\\text{N}_2$).\n- Carbonates/hydroxides decompose on heating to oxides; nitrates decompose to oxide $+ \\text{NO}_2 + \\text{O}_2$ (unlike $\\text{NaNO}_3 \\to \\text{NaNO}_2 + \\text{O}_2$).\n- $\\text{LiCl}$ and $\\text{MgCl}_2$ are deliquescent and soluble in ethanol.\n\n**$\\text{Be}$ & $\\text{Al}$**:\n- Both form **amphoteric** oxides/hydroxides ($\\text{BeO}, \\text{Al}_2\\text{O}_3$), covalent bridged chlorides ($\\text{BeCl}_2, \\text{Al}_2\\text{Cl}_6$), passivate with conc. $\\text{HNO}_3$, and carbides ($\\text{Be}_2\\text{C}, \\text{Al}_4\\text{C}_3$) yield **$\\text{CH}_4$** with water!'
  },
  {
    id: 'chem-periodic-31',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'NCERT Fact',
    front: 'List the important **Amphoteric Oxides** (which react with BOTH acids and bases) to memorize for JEE Main.',
    back: 'Must-know Amphoteric Oxides:\n$$\\text{BeO},\\ \\text{Al}_2\\text{O}_3,\\ \\text{Ga}_2\\text{O}_3,\\ \\text{ZnO},\\ \\text{SnO},\\ \\text{SnO}_2,\\ \\text{PbO},\\ \\text{PbO}_2$$\n$$\\text{As}_2\\text{O}_3,\\ \\text{Sb}_2\\text{O}_3,\\ \\text{Cr}_2\\text{O}_3,\\ \\text{V}_2\\text{O}_5,\\ \\text{MnO}_2$$\n\nMnemonic (main group): *"Be-Al-Ga-Zn-Sn-Pb-As-Sb"* (and transition: $\\text{Cr}_2\\text{O}_3, \\text{V}_2\\text{O}_5, \\text{MnO}_2$).\nRemember: $\\text{B}_2\\text{O}_3, \\text{SiO}_2, \\text{GeO}_2$ are **acidic**, whereas $\\text{MgO}, \\text{CaO}$ are **basic**.'
  },
  {
    id: 'chem-periodic-32',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'JEE Trap',
    front: 'Which oxides are **NEUTRAL** (neither acidic nor basic)? Do NOT confuse them with amphoteric oxides!',
    back: 'The 3 classic **Neutral Oxides** (NCERT):\n$$\\text{CO}, \\quad \\text{NO}, \\quad \\text{N}_2\\text{O} \\quad (\\text{and } \\text{H}_2\\text{O})$$\n\n**JEE Trap**: Neutral oxides do **NOT** react with either acids or bases (unlike amphoteric oxides, which react with BOTH!).\nAlso remember: $\\text{N}_2\\text{O}_3, \\text{NO}_2, \\text{N}_2\\text{O}_5$ are **acidic** oxides of nitrogen, while $\\text{NO}$ and $\\text{N}_2\\text{O}$ are **neutral**.'
  },
  {
    id: 'chem-periodic-33',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'Concept',
    front: 'How does the acidic/basic nature of oxides vary across a period, down a group, and with oxidation state of the same element?',
    back: '1. **Across a period** (left $\\to$ right): Basic $\\to$ Amphoteric $\\to$ Acidic.\n   - Period 3: $\\text{Na}_2\\text{O} \\text{ (strongly basic)} \\to \\text{MgO} \\to \\text{Al}_2\\text{O}_3 \\text{ (amphoteric)} \\to \\text{SiO}_2 \\to \\text{P}_4\\text{O}_{10} \\to \\text{SO}_3 \\to \\text{Cl}_2\\text{O}_7 \\text{ (strongly acidic)}$.\n2. **Down a group**: Basic character **increases** (metallic character increases).\n3. **Higher oxidation state** $\\Rightarrow$ **more acidic**:\n   - $\\text{CrO}$ (basic) $< \\text{Cr}_2\\text{O}_3$ (amphoteric) $< \\text{CrO}_3$ (acidic)\n   - $\\text{MnO}$ (basic) $< \\text{MnO}_2$ (amphoteric) $< \\text{Mn}_2\\text{O}_7$ (strongly acidic)'
  },
  {
    id: 'chem-periodic-34',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'Concept',
    front: 'Give the four reasons for the anomalous behavior of Period 2 elements ($\\text{Li}$ to $\\text{F}$) compared to heavier congeners in their groups.',
    back: '1. **Very small atomic/ionic size**\n2. **High electronegativity** and **large charge/radius ratio**\n3. **Absence of vacant $d$-orbitals** in the valence shell ($n=2$ has only $2s$ and $2p$) $\\Rightarrow$ **maximum covalency is 4** (so $[\\text{BF}_4]^-$ exists, NOT $[\\text{BF}_6]^{3-}$, whereas $[\\text{AlF}_6]^{3-}$ exists!)\n4. Strong ability to form **$p\\pi-p\\pi$ multiple bonds** with themselves and other Period 2 atoms ($\\text{C}=\\text{C}, \\text{C}\\equiv\\text{N}, \\text{N}\\equiv\\text{N}, \\text{O}=\\text{O}$).'
  },
  {
    id: 'chem-periodic-35',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'JEE Trap',
    front: 'Compare bare ionic radius, hydrated ionic radius, hydration enthalpy, and aqueous ionic mobility for alkali metal cations ($\\text{Li}^+$ to $\\text{Cs}^+$).',
    back: '- **Bare ionic radius**: $\\text{Li}^+ < \\text{Na}^+ < \\text{K}^+ < \\text{Rb}^+ < \\text{Cs}^+$\n- **Hydration enthalpy $|\\Delta_{\\text{hyd}}H|$**: $\\text{Li}^+ > \\text{Na}^+ > \\text{K}^+ > \\text{Rb}^+ > \\text{Cs}^+$ (highest charge density on $\\text{Li}^+$)\n- **Hydrated radius**: $\\text{Li}^+(aq) > \\text{Na}^+(aq) > \\text{K}^+(aq) > \\text{Rb}^+(aq) > \\text{Cs}^+(aq)$\n- **Ionic mobility & molar conductivity in water**: $\\text{Li}^+(aq) < \\text{Na}^+(aq) < \\text{K}^+(aq) < \\text{Rb}^+(aq) < \\text{Cs}^+(aq)$\n\n**Trap**: $\\text{Li}^+$ is the smallest bare ion, yet moves the **SLOWEST** in water because it drags the heaviest hydration shell!'
  },
  {
    id: 'chem-periodic-36',
    chapterId: 'chem-periodic',
    subject: 'chemistry',
    chapter: 'Periodic Table & Periodicity',
    tag: 'NCERT Fact',
    front: 'Recall the Periodic Table extremes often asked as 1-line JEE Main facts: highest $IE_1$, lowest $IE_1$, highest EN, most negative $\\Delta_{eg}H$, highest MP metal, and liquid elements at room temperature.',
    back: '- **Highest $IE_1$**: $\\text{He}$ ($2372\\text{ kJ/mol}$)\n- **Lowest $IE_1$**: $\\text{Cs}$ ($376\\text{ kJ/mol}$, non-radioactive)\n- **Highest Electronegativity**: $\\text{F}$ ($4.0$)\n- **Most negative $\\Delta_{eg}H$**: $\\text{Cl}$ ($-349\\text{ kJ/mol}$)\n- **Highest MP metal**: $\\text{W}$ (Tungsten); **Highest density**: $\\text{Os} \\approx \\text{Ir}$ ($\\sim 22.6\\text{ g/cm}^3$)\n- **Liquid at $25^\\circ\\text{C}$**: $\\text{Hg}$ (metal), $\\text{Br}_2$ (non-metal); near room temp ($\\sim 28\\text{--}30^\\circ\\text{C}$): $\\text{Cs}, \\text{Ga}, \\text{Fr}$.'
  },

  // ==================== 2. CHEMICAL BONDING & MOT (36 cards) ====================
  {
    id: 'chem-bonding-01',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'Formula',
    front: 'What is Lattice Enthalpy ($U$), and how does it depend on ionic charges and interionic distance? Compare $U$ of $\\text{NaCl}, \\text{MgO}, \\text{NaF},$ and $\\text{KCl}$.',
    back: 'Lattice enthalpy is the energy required to completely separate $1\\text{ mol}$ of solid ionic compound into gaseous constituent ions.\n$$|U| \\propto \\frac{|q_+ q_-|}{r_+ + r_-}$$\n\nCharge dominates over size:\n- $\\text{MgO}$ ($q_+ q_- = 4$) $\\gg \\text{NaF}$ ($q_+ q_- = 1$, small $r$) $> \\text{NaCl} > \\text{KCl}$.\nHigher lattice energy $\\Rightarrow$ higher melting point and hardness.'
  },
  {
    id: 'chem-bonding-02',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'Formula',
    front: 'Write the Born-Landé equation and the Born-Haber cycle relation for formation of $\\text{NaCl}(s)$.',
    back: '**Born-Landé Equation**:\n$$U = -\\frac{N_A M |z^+ z^-| e^2}{4\\pi\\varepsilon_0 r_0}\\left(1 - \\frac{1}{n}\\right)$$\nwhere $M$ = Madelung constant, $r_0 = r_+ + r_-$, $n$ = Born exponent.\n\n**Born-Haber Cycle** for $\\text{Na}(s) + \\frac{1}{2}\\text{Cl}_2(g) \\to \\text{NaCl}(s)$:\n$$\\Delta_f H^\\circ = \\Delta_{\\text{sub}}H + IE_1(\\text{Na}) + \\frac{1}{2}\\Delta_{\\text{diss}}H(\\text{Cl}_2) + \\Delta_{eg}H(\\text{Cl}) + U_{\\text{formation}}$$\n(Take $U_{\\text{formation}} < 0$ when energy is released.)'
  },
  {
    id: 'chem-bonding-03',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'JEE Trap',
    front: 'Why does the water solubility of Group 2 **sulfates** DECREASE down the group, while that of Group 2 **hydroxides** INCREASES down the group?',
    back: 'Dissolution enthalpy: $\\Delta H_{\\text{sol}} = \\Delta H_{\\text{lattice}} + \\Delta H_{\\text{hyd}}$ (soluble if $|\\Delta H_{\\text{hyd}}| > \\Delta H_{\\text{lattice}}$).\n\n- **Sulfates ($\\text{BeSO}_4 > \\text{MgSO}_4 > \\text{CaSO}_4 > \\text{SrSO}_4 > \\text{BaSO}_4$)**: $\\text{SO}_4^{2-}$ is HUGE ($r_- \\gg r_+$), so $r_+ + r_-$ barely changes $\\Rightarrow$ $U$ stays nearly constant while $|\\Delta H_{\\text{hyd}}|$ drops steeply down the group.\n- **Hydroxides ($\\text{Be(OH)}_2 < \\text{Mg(OH)}_2 < \\text{Ca(OH)}_2 < \\text{Sr(OH)}_2 < \\text{Ba(OH)}_2$)**: $\\text{OH}^-$ is small, so $U$ drops faster than $|\\Delta H_{\\text{hyd}}|$ down the group!'
  },
  {
    id: 'chem-bonding-04',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'Concept',
    front: 'State Fajan\'s Rules for covalent character in ionic compounds. Why is $\\text{CuCl}$ more covalent than $\\text{NaCl}$ despite similar cation radii?',
    back: 'Covalent character increases with greater **polarization** of the anion:\n1. **Smaller cation** & **higher cation charge** (higher polarizing power $\\phi = q/r$): $\\text{LiCl} > \\text{NaCl}$, $\\text{AlCl}_3 > \\text{MgCl}_2 > \\text{NaCl}$.\n2. **Larger anion** & **higher anion charge** (higher polarizability): $\\text{LiI} > \\text{LiBr} > \\text{LiCl} > \\text{LiF}$.\n3. **Pseudo-noble gas configuration** ($ns^2 np^6 nd^{10}$, $18\\,e^-$ like $\\text{Cu}^+, \\text{Ag}^+, \\text{Zn}^{2+}$) polarizes much more strongly than an $8\\,e^-$ noble gas core ($\\text{Na}^+, \\text{Ca}^{2+}$) due to poor $d$-electron shielding $\\Rightarrow$ $\\text{CuCl}$ is more covalent (lower MP, less soluble) than $\\text{NaCl}$.'
  },
  {
    id: 'chem-bonding-05',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'Concept',
    front: 'How do Fajan\'s rules explain: (a) color trend of silver halides, (b) melting point of $\\text{SnCl}_4$ vs $\\text{SnCl}_2$, and (c) thermal stability of Group 2 carbonates?',
    back: '(a) **Color**: Greater polarization lowers charge-transfer energy into the visible region: $\\text{AgF}$ (white) $\\to \\text{AgCl}$ (white) $\\to \\text{AgBr}$ (pale yellow) $\\to \\text{AgI}$ (bright yellow).\n(b) **Melting point**: $\\text{Sn}^{4+}$ has far greater polarizing power than $\\text{Sn}^{2+}$ $\\Rightarrow$ $\\text{SnCl}_4$ is a covalent liquid (low MP) while $\\text{SnCl}_2$ is an ionic solid.\n(c) **Thermal stability of carbonates**: Smaller cation polarizes $\\text{CO}_3^{2-}$ more strongly, making decomposition to $\\text{MO} + \\text{CO}_2$ easier:\n$$\\text{BeCO}_3 < \\text{MgCO}_3 < \\text{CaCO}_3 < \\text{SrCO}_3 < \\text{BaCO}_3$$'
  },
  {
    id: 'chem-bonding-06',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'Formula',
    front: 'Write the formula for Formal Charge ($FC$). Find the formal charges on all three O atoms in Ozone ($\\text{O}_3$) and on C, O in $\\text{CO}$.',
    back: '$$FC = V - L - \\frac{1}{2}S$$\n($V =$ valence $e^-$ in free atom, $L =$ non-bonding lone-pair $e^-$, $S =$ shared bonding $e^-$).\n\n- **Ozone ($\\text{O}=\\text{O}^+-\\text{O}^-$)**:\n  - Double-bonded terminal $\\text{O}$: $6 - 4 - 2 = 0$\n  - Central $\\text{O}$: $6 - 2 - 3 = +1$\n  - Single-bonded terminal $\\text{O}$: $6 - 6 - 1 = -1$\n- **$\\text{CO}$ ($^-:\\text{C}\\equiv\\text{O}:^+$)**: $\\text{C} = -1$, $\\text{O} = +1$ (explains tiny dipole moment $0.11\\text{ D}$ pointing from $\\text{O}$ to $\\text{C}$!).'
  },
  {
    id: 'chem-bonding-07',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'NCERT Fact',
    front: 'Classify the three categories of Octet Rule exceptions with classic JEE examples.',
    back: '1. **Electron-deficient (incomplete octet, $< 8\\,e^-$)**: $\\text{BeH}_2, \\text{BeCl}_2\\ (4\\,e^-)$, $\\text{BF}_3, \\text{BCl}_3, \\text{AlCl}_3\\ (6\\,e^-)$ — act as Lewis acids.\n2. **Expanded octet (hypervalent, $> 8\\,e^-$)**: $\\text{PCl}_5\\ (10\\,e^-)$, $\\text{SF}_6\\ (12\\,e^-)$, $\\text{IF}_7\\ (14\\,e^-)$, $\\text{H}_2\\text{SO}_4$ (Period $\\ge 3$).\n3. **Odd-electron molecules (paramagnetic)**: $\\text{NO}\\ (11\\text{ val }e^-)$, $\\text{NO}_2\\ (17\\text{ val }e^-)$, $\\text{ClO}_2\\ (19\\text{ val }e^-)$, $\\text{O}_2^-$ ($\\text{KO}_2$).'
  },
  {
    id: 'chem-bonding-08',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'Shortcut',
    front: 'State the Steric Number ($SN$) shortcut formula to determine hybridization and lone pairs of any central atom.',
    back: '$$SN = \\frac{1}{2}(V + M - C + A)$$\n- $V =$ valence electrons of central atom\n- $M =$ number of monovalent surrounding atoms ($\\text{H, F, Cl, Br, I}$); ignore divalent atoms like $\\text{O, S}$!\n- $C =$ positive charge on cation; $A =$ negative charge on anion.\n\n$SN = 2\\ (sp),\\ 3\\ (sp^2),\\ 4\\ (sp^3),\\ 5\\ (sp^3d),\\ 6\\ (sp^3d^2),\\ 7\\ (sp^3d^3)$.\nLone pairs $= SN - (\\text{total atoms bonded to central atom})$.\nExample $\\text{XeOF}_4$: $SN = \\frac{1}{2}(8 + 4) = 6\\ (sp^3d^2)$, bonded $= 5 \\Rightarrow 1\\text{ lp}$ (Square Pyramidal).'
  },
  {
    id: 'chem-bonding-09',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'Concept',
    front: 'State the VSEPR electron-pair repulsion order and give the exact bond angles in $\\text{CH}_4, \\text{NH}_3,$ and $\\text{H}_2\\text{O}$.',
    back: 'Repulsion order:\n$$\\text{lp}-\\text{lp} > \\text{lp}-\\text{bp} > \\text{bp}-\\text{bp}$$\n\nAll three are $sp^3$ ($SN=4$), but each lone pair compresses the bond angle by $\\approx 2.5^\\circ$:\n- $\\text{CH}_4$ ($0\\text{ lp}$): $109.5^\\circ$ (Tetrahedral)\n- $\\text{NH}_3$ ($1\\text{ lp}$): $107^\\circ$ (Trigonal Pyramidal)\n- $\\text{H}_2\\text{O}$ ($2\\text{ lp}$): $104.5^\\circ$ (Bent / V-shaped)'
  },
  {
    id: 'chem-bonding-10',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'Concept',
    front: 'Summarize all VSEPR molecular shapes for Steric Numbers $2, 3,$ and $4$ with key examples.',
    back: '- **$SN = 2$ ($sp$)**: $2\\text{ bp} + 0\\text{ lp} \\to$ **Linear** ($180^\\circ$: $\\text{BeCl}_2, \\text{CO}_2, \\text{NO}_2^+, \\text{N}_3^-$)\n- **$SN = 3$ ($sp^2$)**:\n  - $3\\text{ bp} + 0\\text{ lp} \\to$ **Trigonal Planar** ($120^\\circ$: $\\text{BF}_3, \\text{CO}_3^{2-}, \\text{NO}_3^-, \\text{SO}_3$)\n  - $2\\text{ bp} + 1\\text{ lp} \\to$ **Bent / V-shaped** ($<120^\\circ$: $\\text{SO}_2, \\text{O}_3, \\text{SnCl}_2, \\text{NO}_2^-$)\n- **$SN = 4$ ($sp^3$)**:\n  - $4\\text{ bp} + 0\\text{ lp} \\to$ **Tetrahedral** ($\\text{CH}_4, \\text{NH}_4^+, \\text{SO}_4^{2-}, \\text{ClO}_4^-$)\n  - $3\\text{ bp} + 1\\text{ lp} \\to$ **Trigonal Pyramidal** ($\\text{NH}_3, \\text{H}_3\\text{O}^+, \\text{XeO}_3, \\text{ClO}_3^-$)\n  - $2\\text{ bp} + 2\\text{ lp} \\to$ **Bent** ($\\text{H}_2\\text{O}, \\text{OF}_2, \\text{ClO}_2^-, \\text{NH}_2^-$)'
  },
  {
    id: 'chem-bonding-11',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'Diagram',
    front: 'List ALL four VSEPR molecular shapes for $SN = 5$ ($sp^3d$, trigonal bipyramidal electron geometry). Where do lone pairs ALWAYS sit?',
    back: 'Lone pairs ALWAYS occupy **equatorial** positions (only two $90^\\circ$ repulsions instead of three at axial sites):\n- $5\\text{ bp} + 0\\text{ lp}$: **Trigonal Bipyramidal** ($\\text{PCl}_5, \\text{PF}_5, \\text{Fe(CO)}_5$)\n- $4\\text{ bp} + 1\\text{ lp}$: **See-Saw** ($\\text{SF}_4, \\text{XeO}_2\\text{F}_2, \\text{TeCl}_4, \\text{IO}_2\\text{F}_2^-$)\n- $3\\text{ bp} + 2\\text{ lp}$: **T-shaped** (slightly bent, $\\approx 87.5^\\circ$: $\\text{ClF}_3, \\text{BrF}_3, \\text{ICl}_3$)\n- $2\\text{ bp} + 3\\text{ lp}$: **Linear** ($180^\\circ$: $\\text{XeF}_2, \\text{I}_3^-, \\text{ICl}_2^-, \\text{IBr}_2^-$)',
    diagram: 'chem-vsepr-shapes'
  },
  {
    id: 'chem-bonding-12',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'Diagram',
    front: 'List the VSEPR molecular shapes for $SN = 6$ ($sp^3d^2$, octahedral electron geometry). How are 2 lone pairs arranged in $\\text{XeF}_4$?',
    back: '- $6\\text{ bp} + 0\\text{ lp}$: **Octahedral** ($90^\\circ$: $\\text{SF}_6, \\text{PF}_6^-, \\text{SiF}_6^{2-}$)\n- $5\\text{ bp} + 1\\text{ lp}$: **Square Pyramidal** ($\\approx 84.8^\\circ$: $\\text{BrF}_5, \\text{IF}_5, \\text{XeOF}_4, \\text{SbF}_5^{2-}$)\n- $4\\text{ bp} + 2\\text{ lp}$: **Square Planar** ($90^\\circ$: $\\text{XeF}_4, \\text{ICl}_4^-, \\text{BrF}_4^-$)\n\nIn $\\text{XeF}_4$, the 2 lone pairs sit **trans ($180^\\circ$ apart)** to minimize $\\text{lp}-\\text{lp}$ repulsion, leaving the 4 F atoms in one square plane ($\\mu = 0$).',
    frontDiagram: 'chem-vsepr-shapes'
  },
  {
    id: 'chem-bonding-13',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'JEE Trap',
    front: 'Give the hybridization and shapes of $\\text{IF}_7$ and $\\text{XeF}_6$ ($SN = 7$, $sp^3d^3$). Which one has a non-zero dipole moment?',
    back: '- **$\\text{IF}_7$** ($7\\text{ bp} + 0\\text{ lp}$, $sp^3d^3$): **Pentagonal Bipyramidal** (symmetrical, $\\mu = 0$; $5$ equatorial at $72^\\circ$, $2$ axial at $90^\\circ$).\n- **$\\text{XeF}_6$** ($6\\text{ bp} + 1\\text{ lp}$, $sp^3d^3$): **Distorted Octahedral (capped octahedral)** in gas phase — stereochemically active lone pair distorts the octahedron (fluxional; $\\text{XeF}_6$ is polar/distorted, unlike $\\text{SF}_6$!).'
  },
  {
    id: 'chem-bonding-14',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'Concept',
    front: 'State Bent\'s Rule and apply it to determine the structures and dipole moments of $\\text{PCl}_3\\text{F}_2$ and $\\text{PCl}_2\\text{F}_3$.',
    back: '**Bent\'s Rule**: Atomic $s$-character concentrates in orbitals directed toward **electropositive substituents** (and lone pairs/multiple bonds), while $p$-character concentrates toward **more electronegative substituents**.\n\nIn TBP ($sp^3d = sp^2_{\\text{eq}} + pd_{\\text{ax}}$): axial orbitals have $0\\%\\,s$, equatorial have $33.3\\%\\,s$.\n- More EN Fluorine goes **axial** first!\n- **$\\text{PCl}_3\\text{F}_2$**: both $\\text{F}$ axial, three $\\text{Cl}$ equatorial $\\Rightarrow$ symmetric, **$\\mu = 0$**.\n- **$\\text{PCl}_2\\text{F}_3$**: two $\\text{F}$ axial, one $\\text{F}$ + two $\\text{Cl}$ equatorial $\\Rightarrow$ asymmetric, **$\\mu \\neq 0$**!'
  },
  {
    id: 'chem-bonding-15',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'JEE Trap',
    front: 'Compare axial vs equatorial bond lengths in $\\text{PCl}_5$ (TBP) vs $\\text{IF}_7$ (PBP). Why do they show OPPOSITE trends?',
    back: '- **$\\text{PCl}_5$ (TBP)**: **Axial ($219\\text{ pm}$) $>$ Equatorial ($204\\text{ pm}$)**.\n  Each axial bond suffers THREE $90^\\circ$ repulsions from equatorial bonds (and has less $s$-character), making axial bonds longer and weaker (hence $\\text{PCl}_5 \\xrightarrow{\\Delta} \\text{PCl}_3 + \\text{Cl}_2$).\n- **$\\text{IF}_7$ (PBP) — JEE Trap!**: **Equatorial ($186\\text{ pm}$) $>$ Axial ($179\\text{ pm}$)**!\n  The five equatorial bonds are squeezed into $72^\\circ$ angles, experiencing stronger crowding than the two axial bonds ($90^\\circ$).'
  },
  {
    id: 'chem-bonding-16',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'JEE Trap',
    front: 'Give the solid-state ionic structures and hybridizations of $\\text{PCl}_5(s)$, $\\text{PBr}_5(s)$, $\\text{N}_2\\text{O}_5(s)$, and $\\text{Cl}_2\\text{O}_6(s)$.',
    back: 'Several covalent molecules exist as ionic pairs in the solid state:\n- **$\\text{PCl}_5(s)$**: $[\\text{PCl}_4]^+$ ($sp^3$, tetrahedral) $[\\text{PCl}_6]^-$ ($sp^3d^2$, octahedral)\n- **$\\text{PBr}_5(s)$**: $[\\text{PBr}_4]^+$ ($sp^3$) $\\text{Br}^-$ (too bulky for $[\\text{PBr}_6]^-$!)\n- **$\\text{N}_2\\text{O}_5(s)$**: $[\\text{NO}_2]^+$ ($sp$, linear) $[\\text{NO}_3]^-$ ($sp^2$, trigonal planar)\n- **$\\text{Cl}_2\\text{O}_6(s)$**: $[\\text{ClO}_2]^+$ ($sp^2$, bent) $[\\text{ClO}_4]^-$ ($sp^3$, tetrahedral)\n- **$\\text{XeF}_6(s)$**: $[\\text{XeF}_5]^+\\text{F}^-$ (tetrameric/hexameric bridged ions).'
  },
  {
    id: 'chem-bonding-17',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'Concept',
    front: 'What is Drago\'s Rule? Which molecules obey it, and what are their bond angles?',
    back: '**Drago\'s Rule**: If a central atom belongs to **Period $\\ge 3$**, has at least one **lone pair**, and is bonded to surrounding atoms with **electronegativity $\\le 2.5$** (like $\\text{H}$), **NO hybridization occurs** — bonding uses almost pure $p$-orbitals, and the lone pair stays in a stereochemically inactive pure $s$-orbital.\n\n**Examples & Bond Angles** (all $\\approx 90^\\circ\\text{--}93^\\circ$):\n- Group 15: $\\text{PH}_3\\ (93.5^\\circ),\\ \\text{AsH}_3\\ (91.8^\\circ),\\ \\text{SbH}_3\\ (91.3^\\circ)$\n- Group 16: $\\text{H}_2\\text{S}\\ (92.1^\\circ),\\ \\text{H}_2\\text{Se}\\ (91^\\circ),\\ \\text{H}_2\\text{Te}\\ (90^\\circ)$\n(Also explains why $\\text{PH}_3$ is a much weaker base than $\\text{NH}_3$: its lone pair is in a spherical non-directional $3s$ orbital!)'
  },
  {
    id: 'chem-bonding-18',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'JEE Trap',
    front: 'Compare the bond angles in: (a) $\\text{OF}_2, \\text{H}_2\\text{O}, \\text{OCl}_2$ and (b) $\\text{PF}_3, \\text{PCl}_3, \\text{PBr}_3, \\text{PI}_3$ and (c) $\\text{NO}_2^+, \\text{NO}_2, \\text{NO}_2^-$.',
    back: '(a) **$\\text{OCl}_2\\ (111^\\circ) > \\text{H}_2\\text{O}\\ (104.5^\\circ) > \\text{OF}_2\\ (103^\\circ)$**\n- In $\\text{OF}_2$, highly EN $\\text{F}$ pulls $\\text{bp}$ away from $\\text{O}$ $\\Rightarrow$ less $\\text{bp}-\\text{bp}$ repulsion $\\Rightarrow$ smaller angle.\n- In $\\text{OCl}_2$, bulky $\\text{Cl}$ atoms cause steric repulsion (and $p\\pi-d\\pi$ backbonding) $\\Rightarrow$ opens angle to $111^\\circ$!\n\n(b) **$\\text{PF}_3\\ (97.8^\\circ) < \\text{PCl}_3\\ (100^\\circ) < \\text{PBr}_3\\ (101.5^\\circ) < \\text{PI}_3\\ (102^\\circ)$** (less EN & bulkier halogen $\\Rightarrow$ larger angle).\n\n(c) **$\\text{NO}_2^+\\ (180^\\circ,\\ 0\\text{ lp}) > \\text{NO}_2\\ (134^\\circ,\\ 1\\text{ odd }e^-) > \\text{NO}_2^-\\ (115^\\circ,\\ 1\\text{ lp})$** (1 odd $e^-$ repels less than a full lone pair!).'
  },
  {
    id: 'chem-bonding-19',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'Formula',
    front: 'How is bond angle $\\theta$ related to the fractional $s$-character ($s$) or $p$-character ($p$) of equivalent hybrid orbitals? State the effect of $\\%s$ on bond length and strength.',
    back: 'Coulson\'s Formula:\n$$\\cos\\theta = \\frac{s}{s - 1} = \\frac{p - 1}{p} = -\\frac{1}{\\lambda^2} \\quad (\\text{for } sp^{\\lambda^2})$$\nCheck: $sp\\ (s=0.5) \\Rightarrow \\cos\\theta = -1\\ (180^\\circ)$; $sp^2\\ (s=1/3) \\Rightarrow -1/2\\ (120^\\circ)$; $sp^3\\ (s=1/4) \\Rightarrow -1/3\\ (109.5^\\circ)$.\n\nHigher $\\%s$ character $\\Rightarrow$ orbital closer to nucleus $\\Rightarrow$ **shorter bond length**, **higher bond energy**, and **higher electronegativity** ($\\text{C}-\\text{H}$ bond length: $sp < sp^2 < sp^3$).'
  },
  {
    id: 'chem-bonding-20',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'JEE Trap',
    front: 'Count the exact number of $p\\pi-p\\pi$ and $p\\pi-d\\pi$ bonds in $\\text{SO}_2, \\text{SO}_3, \\text{SO}_4^{2-}, \\text{PO}_4^{3-},$ and $\\text{ClO}_4^-$.',
    back: 'Check how many unhybridized $p$ orbitals remain on the central atom after hybridization:\n- **$\\text{SO}_2$ ($sp^2$)**: 1 unhybridized $3p$ $\\Rightarrow$ **$1\\ p\\pi-p\\pi$ + $1\\ p\\pi-d\\pi$**.\n- **$\\text{SO}_3$ ($sp^2$)**: 1 unhybridized $3p$ $\\Rightarrow$ **$1\\ p\\pi-p\\pi$ + $2\\ p\\pi-d\\pi$**.\n- **$\\text{SO}_4^{2-}$ ($sp^3$)**: 0 unhybridized $3p$ $\\Rightarrow$ **$0\\ p\\pi-p\\pi$ + $2\\ p\\pi-d\\pi$**.\n- **$\\text{PO}_4^{3-}$ ($sp^3$)**: **$0\\ p\\pi-p\\pi$ + $1\\ p\\pi-d\\pi$**.\n- **$\\text{ClO}_4^-$ ($sp^3$)**: **$0\\ p\\pi-p\\pi$ + $3\\ p\\pi-d\\pi$**.\n(In $sp^3$ oxyanions, ALL $\\pi$-bonds MUST be $p\\pi-d\\pi$!)'
  },
  {
    id: 'chem-bonding-21',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'JEE Trap',
    front: 'Arrange the boron trihalides $\\text{BF}_3, \\text{BCl}_3, \\text{BBr}_3, \\text{BI}_3$ in order of Lewis acidity and explain why it opposes electronegativity.',
    back: 'Decreasing Lewis acidity:\n$$\\text{BI}_3 > \\text{BBr}_3 > \\text{BCl}_3 > \\text{BF}_3$$\n\n**Reason ($p\\pi-p\\pi$ backbonding)**:\nIn $\\text{BF}_3$, filled $2p$ orbital of $\\text{F}$ overlaps very effectively with empty $2p$ orbital of $\\text{B}$ (same size/energy, $2p\\pi-2p\\pi$), reducing electron deficiency on $\\text{B}$ and shortening $\\text{B}-\\text{F}$ bonds.\nBackbonding weakens rapidly for $3p-2p$ ($\\text{BCl}_3$), $4p-2p$ ($\\text{BBr}_3$), and $5p-2p$ ($\\text{BI}_3$), leaving $\\text{BI}_3$ the strongest Lewis acid!'
  },
  {
    id: 'chem-bonding-22',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'JEE Trap',
    front: 'Compare the geometry, hybridization, and basicity of Trimethylamine $\\text{N(CH}_3)_3$ vs Trisilylamine $\\text{N(SiH}_3)_3$.',
    back: '- **$\\text{N(CH}_3)_3$**: **$sp^3$**, **Trigonal Pyramidal** ($\\angle \\approx 108^\\circ$), **stronger Lewis base** (carbon has no vacant $d$-orbitals; N lone pair stays localized).\n- **$\\text{N(SiH}_3)_3$**: **$sp^2$**, **Trigonal Planar** ($\\angle = 120^\\circ$), **much weaker Lewis base**!\n  Reason: N lone pair in a $2p$ orbital delocalizes into vacant $3d$ orbitals of $\\text{Si}$ via **$p\\pi-d\\pi$ backbonding**, flattening the geometry and lowering availability of the lone pair.\n\nSimilarly, $\\angle\\text{Si}-\\text{O}-\\text{Si}$ in $(\\text{SiH}_3)_2\\text{O}$ ($144^\\circ$) $> \\angle\\text{C}-\\text{O}-\\text{C}$ in $(\\text{CH}_3)_2\\text{O}$ ($111^\\circ$).'
  },
  {
    id: 'chem-bonding-23',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'Concept',
    front: 'Describe the banana bonding in Diborane ($\\text{B}_2\\text{H}_6$): hybridization, number of 3c-2e & 2c-2e bonds, coplanar atoms, and bond lengths.',
    back: 'In $\\text{B}_2\\text{H}_6$:\n- Both $\\text{B}$ atoms are **$sp^3$ hybridized**.\n- **$4$ terminal $\\text{B}-\\text{H}$ bonds**: normal $2c-2e$ covalent bonds (shorter, $119\\text{ pm}$; $\\angle\\text{H}_t\\text{BH}_t = 120^\\circ$).\n- **$2$ bridging $\\text{B}-\\text{H}-\\text{B}$ (banana) bonds**: **$3c-2e$** electron-deficient bonds (longer, $134\\text{ pm}$; $\\angle\\text{H}_b\\text{BH}_b = 97^\\circ$).\n- **Maximum coplanar atoms = $6$** (both B atoms + $4$ terminal H atoms lie in one plane; the $2$ bridging H atoms lie one above and one below this plane).\n- Contrast with $\\text{Al}_2\\text{Cl}_6$: bridging $\\text{Al}-\\text{Cl}-\\text{Al}$ bonds are **$3c-4e$** (coordinate) bonds, NOT $3c-2e$!'
  },
  {
    id: 'chem-bonding-24',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'Formula',
    front: 'Define Dipole Moment ($\\mu$), state its Debye-to-SI conversion, and write the formula for $\\%$ ionic character from dipole moment.',
    back: '$$\\mu = q \\times d \\qquad (\\text{vector pointing from } +\\delta \\text{ to } -\\delta \\text{ in chemistry})$$\n$$1\\text{ D (Debye)} = 3.3356 \\times 10^{-30}\\text{ C}\\cdot\\text{m} = 10^{-18}\\text{ esu}\\cdot\\text{cm}$$\n\n$$\\text{\\% Ionic character} = \\frac{\\mu_{\\text{observed}}}{\\mu_{\\text{calculated (100\\% ionic)}}} \\times 100$$\nwhere $\\mu_{\\text{calc}} = e \\times d = (1.6 \\times 10^{-19}\\text{ C}) \\times d(\\text{m})$ (or $4.8 \\times 10^{-10}\\text{ esu} \\times d(\\text{cm})$).'
  },
  {
    id: 'chem-bonding-25',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'JEE Trap',
    front: 'Explain the three famous Dipole Moment exceptions: (1) $\\text{NH}_3 > \\text{NF}_3$, (2) $\\text{CH}_3\\text{Cl} > \\text{CH}_3\\text{F}$, and (3) $\\text{H}_2\\text{O} > \\text{HF}$.',
    back: '1. **$\\text{NH}_3\\ (1.47\\text{ D}) > \\text{NF}_3\\ (0.23\\text{ D})$**: In $\\text{NH}_3$, the orbital lone-pair dipole and $\\text{N}-\\text{H}$ bond dipoles point in the **same** direction (add up). In $\\text{NF}_3$, $\\text{N}-\\text{F}$ dipoles point away from $\\text{N}$, **opposing** the lone-pair dipole.\n2. **$\\text{CH}_3\\text{Cl}\\ (1.86\\text{ D}) > \\text{CH}_3\\text{F}\\ (1.84\\text{ D}) > \\text{CH}_3\\text{Br} > \\text{CH}_3\\text{I}$**: Although $\\text{F}$ is more electronegative, the much longer $\\text{C}-\\text{Cl}$ bond length ($d$) makes $q \\times d$ slightly larger for $\\text{CH}_3\\text{Cl}$!\n3. **$\\text{H}_2\\text{O}\\ (1.85\\text{ D}) > \\text{HF}\\ (1.78\\text{ D})$**: Vector sum of two $\\text{O}-\\text{H}$ bonds + two lone pairs exceeds the single $\\text{H}-\\text{F}$ dipole.'
  },
  {
    id: 'chem-bonding-26',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'JEE Trap',
    front: 'How do you compare dipole moments of $o, m, p$-disubstituted benzenes? Why does $p$-dihydroxybenzene (quinol) have $\\mu \\neq 0$ while $p$-dichlorobenzene has $\\mu = 0$?',
    back: 'Resultant of two identical bond dipoles $\\mu_1$ at angle $\\theta$:\n$$\\mu = \\sqrt{\\mu_1^2 + \\mu_2^2 + 2\\mu_1\\mu_2\\cos\\theta}$$\n- For identical symmetric groups ($-\\text{Cl}, -\\text{CH}_3, -\\text{NO}_2$): **ortho ($60^\\circ$) $>$ meta ($120^\\circ$) $>$ para ($180^\\circ, \\mu=0$)**.\n- For opposite-type groups (one EDG $-\\text{CH}_3$, one EWG $-\\text{NO}_2$): **para $>$ meta $>$ ortho**!\n\n**JEE Trap**: $p$-dihydroxybenzene ($\\text{HO}-\\text{C}_6\\text{H}_4-\\text{OH}$) and $p$-dimethoxybenzene have **$\\mu \\neq 0$** because the bent $-\\text{O}-\\text{H}$ groups rotate out of a strictly antiparallel arrangement, so their dipoles do not cancel!'
  },
  {
    id: 'chem-bonding-27',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'Shortcut',
    front: 'Write the shortcut formula for Resonance Bond Order and compute the exact bond order in $\\text{CO}_3^{2-}, \\text{NO}_3^-, \\text{SO}_4^{2-}, \\text{PO}_4^{3-}, \\text{ClO}_4^-,$ and $\\text{O}_3$.',
    back: '$$\\text{Bond Order} = \\frac{\\text{Total bonds between central and peripheral atoms}}{\\text{Total resonance structures / peripheral }\\sigma\\text{ bonds}} = 1 + \\frac{\\text{Total }\\pi\\text{ bonds}}{\\text{Total }\\sigma\\text{ bonds}}$$\n\n- $\\text{PO}_4^{3-}$: $1 + 1/4 = \\mathbf{1.25}$\n- $\\text{CO}_3^{2-}, \\text{NO}_3^-$: $1 + 1/3 = \\mathbf{1.33}$\n- $\\text{SO}_4^{2-}, \\text{O}_3, \\text{NO}_2^-, \\text{HCOO}^-$: $1 + 2/4 = \\mathbf{1.50}$\n- $\\text{ClO}_3^-$: $1 + 2/3 = \\mathbf{1.67}$\n- $\\text{ClO}_4^-$: $1 + 3/4 = \\mathbf{1.75}$ (shortest $\\text{Cl}-\\text{O}$ bond!)'
  },
  {
    id: 'chem-bonding-28',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'Concept',
    front: 'Write the MOT energy level sequence for homonuclear diatomics with **$\\le 14\\,e^-$** vs **$> 14\\,e^-$**. Why do they differ?',
    back: '- **For $\\le 14\\,e^-$** ($\\text{Li}_2$ to $\\text{N}_2$ — $2s\\text{--}2p$ mixing raises $\\sigma_{2p_z}$):\n$$\\sigma_{1s} < \\sigma^*_{1s} < \\sigma_{2s} < \\sigma^*_{2s} < (\\pi_{2p_x} = \\pi_{2p_y}) < \\sigma_{2p_z} < (\\pi^*_{2p_x} = \\pi^*_{2p_y}) < \\sigma^*_{2p_z}$$\n- **For $> 14\\,e^-$** ($\\text{O}_2, \\text{F}_2, \\text{Ne}_2$ — large $2s\\text{--}2p$ energy gap, no mixing):\n$$\\sigma_{1s} < \\sigma^*_{1s} < \\sigma_{2s} < \\sigma^*_{2s} < \\sigma_{2p_z} < (\\pi_{2p_x} = \\pi_{2p_y}) < (\\pi^*_{2p_x} = \\pi^*_{2p_y}) < \\sigma^*_{2p_z}$$\n\nBond Order $= \\frac{1}{2}(N_b - N_a)$.'
  },
  {
    id: 'chem-bonding-29',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'Graph',
    front: 'State the MOT Bond Order triangle shortcut for species having $8$ to $20$ total electrons, and relate Bond Order to Bond Length and Stability.',
    back: '**Triangle Shortcut** (peak at **$14\\,e^- \\Rightarrow \\text{BO} = 3$**; subtract $0.5$ for every $1\\,e^-$ away from $14$):\n- $14\\,e^-$ ($\\text{N}_2, \\text{CO}, \\text{CN}^-, \\text{NO}^+$): $\\text{BO} = 3.0$\n- $13, 15\\,e^-$ ($\\text{N}_2^+, \\text{NO}, \\text{O}_2^+$): $\\text{BO} = 2.5$\n- $12, 16\\,e^-$ ($\\text{C}_2, \\text{O}_2$): $\\text{BO} = 2.0$\n- $11, 17\\,e^-$ ($\\text{O}_2^-$): $\\text{BO} = 1.5$\n- $10, 18\\,e^-$ ($\\text{B}_2, \\text{F}_2, \\text{O}_2^{2-}$): $\\text{BO} = 1.0$\n- $8, 20\\,e^-$ ($\\text{Be}_2, \\text{Ne}_2$): $\\text{BO} = 0$ (does not exist).\n\nHigher $\\text{BO} \\Rightarrow$ **shorter bond length** and **higher bond dissociation energy**.',
    diagram: 'chem-mot-bo'
  },
  {
    id: 'chem-bonding-30',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'JEE Trap',
    front: 'State the magnetic nature and bond type (number of $\\sigma$ and $\\pi$ bonds) in $\\text{B}_2$, $\\text{C}_2$, and $\\text{O}_2$ according to MOT.',
    back: '- **$\\text{B}_2$ ($10\\,e^-$)**: $(\\pi_{2p_x}^1 = \\pi_{2p_y}^1)$ $\\Rightarrow$ **Paramagnetic** ($2$ unpaired $e^-$), $\\text{BO} = 1$, consists of **ONLY ONE $\\pi$-bond** (zero $\\sigma$-bond)!\n- **$\\text{C}_2$ ($12\\,e^-$)**: $(\\pi_{2p_x}^2 = \\pi_{2p_y}^2)$ $\\Rightarrow$ **Diamagnetic**, $\\text{BO} = 2$, its double bond consists of **TWO $\\pi$-bonds only** (NCERT favorite trap!).\n- **$\\text{O}_2$ ($16\\,e^-$)**: $(\\pi^*_{2p_x}{}^1 = \\pi^*_{2p_y}{}^1)$ $\\Rightarrow$ **Paramagnetic** ($2$ unpaired $e^-$), $\\text{BO} = 2$ ($1\\sigma + 1\\pi$).'
  },
  {
    id: 'chem-bonding-31',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'Concept',
    front: 'Compare $\\text{O}_2^+,\\ \\text{O}_2,\\ \\text{O}_2^-$ (superoxide), and $\\text{O}_2^{2-}$ (peroxide) in terms of Bond Order, Bond Length, Bond Energy, and Magnetism.',
    back: '| Species | $e^-$ | BO | Unpaired $e^-$ | Magnetism |\n|---|---|---|---|---|\n| $\\text{O}_2^+$ | $15$ | $2.5$ | $1$ | Paramagnetic |\n| $\\text{O}_2$ | $16$ | $2.0$ | $2$ | Paramagnetic |\n| $\\text{O}_2^-$ | $17$ | $1.5$ | $1$ | Paramagnetic |\n| $\\text{O}_2^{2-}$ | $18$ | $1.0$ | $0$ | **Diamagnetic** |\n\n- **Bond Energy & Stability**: $\\text{O}_2^+ > \\text{O}_2 > \\text{O}_2^- > \\text{O}_2^{2-}$\n- **Bond Length**: $\\text{O}_2^+ < \\text{O}_2 < \\text{O}_2^- < \\text{O}_2^{2-}$\n(Remember: $\\text{KO}_2$ is yellow & paramagnetic; $\\text{Na}_2\\text{O}_2$ is diamagnetic.)'
  },
  {
    id: 'chem-bonding-32',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'JEE Trap',
    front: 'Compare bond stability of $\\text{N}_2^+$ vs $\\text{N}_2^-$ (same $\\text{BO} = 2.5$). Also explain the surprising bond length change in $\\text{CO} \\to \\text{CO}^+$ and $\\text{NO} \\to \\text{NO}^+$.',
    back: '- **$\\text{N}_2^+$ vs $\\text{N}_2^-$**: Both have $\\text{BO} = 2.5$ ($1$ unpaired $e^-$), but **$\\text{N}_2^+$ is MORE stable** than $\\text{N}_2^-$ because $\\text{N}_2^-$ has an extra electron in an **antibonding** ($\\pi^*_{2p}$) MO ($N_a$ is greater).\n- **$\\text{NO} \\to \\text{NO}^+$**: Electron removed from $\\pi^*$ antibonding MO $\\Rightarrow$ $\\text{BO}$ rises from $2.5$ to $3.0$, bond **shortens**, becomes diamagnetic.\n- **$\\text{CO} \\to \\text{CO}^+$ (Classic JEE Trap!)**: Electron is removed from a slightly **antibonding** carbon-centered non-bonding $\\sigma^*$ MO $\\Rightarrow$ $\\text{C}-\\text{O}$ bond **shortens** ($112.8 \\to 111.5\\text{ pm}$, effective $\\text{BO} \\approx 3.5$)! (Do NOT blindly use $14 \\to 13\\,e^-$ to say BO drops!)'
  },
  {
    id: 'chem-bonding-33',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'Concept',
    front: 'What are the conditions for Hydrogen Bonding? Why does $\\text{KHF}_2$ exist as a stable salt while $\\text{KHCl}_2$ does not?',
    back: 'H-bonding requires $\\text{H}$ covalently bonded to a small, highly electronegative atom (**$\\text{F}, \\text{O}, \\text{N}$**; rarely $sp$-carbon like $\\text{CHCl}_3$).\nStrength order: $\\text{F}-\\text{H}\\cdots\\text{F} > \\text{O}-\\text{H}\\cdots\\text{O} > \\text{N}-\\text{H}\\cdots\\text{N}$.\n\n**$\\text{KHF}_2$ exists** because $\\text{HF}$ forms an exceptionally strong, symmetric H-bonded bifluoride ion $[\\text{F}\\cdots\\text{H}\\cdots\\text{F}]^-$ ($\\sim 160\\text{ kJ/mol}$). Chlorine is too large to form strong H-bonds, so $[\\text{HCl}_2]^-$ is unstable and $\\text{KHCl}_2$ does not exist.'
  },
  {
    id: 'chem-bonding-34',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'Concept',
    front: 'Compare Intermolecular vs Intramolecular H-bonding using $o$-nitrophenol and $p$-nitrophenol. Mention two other molecules showing intramolecular H-bonding.',
    back: '- **$o$-Nitrophenol**: **Intramolecular** H-bond (forms a 6-membered chelate ring) $\\Rightarrow$ less molecular association $\\Rightarrow$ **lower BP**, **more volatile (steam-distillable)**, **less water-soluble**.\n- **$p$-Nitrophenol**: **Intermolecular** H-bond between different molecules $\\Rightarrow$ strong association $\\Rightarrow$ **higher BP**, **less volatile**, **more water-soluble**.\n\nOther classic intramolecular H-bond examples: **salicylaldehyde** ($o$-hydroxybenzaldehyde), **salicylic acid**, **chloral hydrate** ($\\text{CCl}_3\\text{CH(OH)}_2$ — stabilizes gem-diol!).'
  },
  {
    id: 'chem-bonding-35',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'JEE Trap',
    front: 'Why is the boiling point of $\\text{H}_2\\text{O}$ ($373\\text{ K}$) HIGHER than $\\text{HF}$ ($292\\text{ K}$), even though an $\\text{F}-\\text{H}\\cdots\\text{F}$ bond is stronger than an $\\text{O}-\\text{H}\\cdots\\text{O}$ bond? Why does ice float on water?',
    back: '- **BP order**: $\\text{H}_2\\text{O}\\ (100^\\circ\\text{C}) > \\text{HF}\\ (19.5^\\circ\\text{C}) > \\text{NH}_3\\ (-33^\\circ\\text{C})$.\n  Although an individual $\\text{F}-\\text{H}\\cdots\\text{F}$ bond is stronger, each $\\text{H}_2\\text{O}$ forms a 3D network of up to **$4$ H-bonds** ($2$ H atoms + $2$ lone pairs, averaging $2$ H-bonds per molecule), whereas $\\text{HF}$ forms only $1\\text{D}$ zig-zag chains ($1$ H-bond per molecule; even survives partially in vapor as $(\\text{HF})_6$!).\n- **Ice floats**: Each $\\text{H}_2\\text{O}$ in ice is tetrahedrally H-bonded to $4$ others, creating open **hexagonal cage voids** $\\Rightarrow$ lower density than liquid water (max density of water is at $4^\\circ\\text{C}$).'
  },
  {
    id: 'chem-bonding-36',
    chapterId: 'chem-bonding',
    subject: 'chemistry',
    chapter: 'Chemical Bonding & MOT',
    tag: 'JEE Trap',
    front: 'Why do $\\text{NCl}_5$, $\\text{OF}_4$, $\\text{SCl}_6$, $\\text{PI}_5$, and $\\text{SH}_6$ NOT exist, whereas $\\text{PCl}_5$ and $\\text{SF}_6$ exist?',
    back: '- **$\\text{NCl}_5, \\text{OF}_4$**: Period 2 atoms ($\\text{N}, \\text{O}$) lack vacant $d$-orbitals $\\Rightarrow$ cannot expand octet beyond $4$ bonds.\n- **$\\text{SCl}_6, \\text{PI}_5$**: **Steric crowding** — six bulky $\\text{Cl}$ around $\\text{S}$ or five huge $\\text{I}$ around $\\text{P}$ repel too strongly.\n- **$\\text{SH}_6$**: $\\text{H}$ is not electronegative enough to contract the diffuse $3d$ orbitals of $\\text{S}$ (unlike highly EN $\\text{F}$ in $\\text{SF}_6$) and cannot supply energy for $3s/3p \\to 3d$ promotion.'
  },

  // ==================== 3. p-BLOCK ELEMENTS (36 cards) ====================
  {
    id: 'chem-pblock-01',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'Concept',
    front: 'What is the Inert Pair Effect in $p$-block elements? Give the stability and oxidizing-power orders for Groups 13, 14, and 15.',
    back: '**Inert Pair Effect**: Reluctance of the outermost $ns^2$ electron pair to participate in bonding in heavier $p$-block elements ($\\text{Tl}, \\text{Pb}, \\text{Bi}$) due to poor shielding by intervening $d$ and $f$ electrons, which pulls $ns^2$ tightly toward the nucleus.\n\n- **Lower OS stability increases down the group**:\n  - Gr 13: $\\text{Al}^+ < \\text{Ga}^+ < \\text{In}^+ < \\text{Tl}^+$ ($\\text{Tl}^+ > \\text{Tl}^{3+}$)\n  - Gr 14: $\\text{Ge}^{2+} < \\text{Sn}^{2+} < \\text{Pb}^{2+}$ ($\\text{Pb}^{2+} > \\text{Pb}^{4+}$)\n  - Gr 15: $\\text{Bi}^{3+} \\gg \\text{Bi}^{5+}$\n- **Strong oxidizing agents**: $\\text{Tl}^{3+}, \\text{PbO}_2\\ (\\text{Pb}^{4+}), \\text{NaBiO}_3\\ (\\text{Bi}^{5+})$.\n- **Reducing agent**: $\\text{SnCl}_2$ ($\\text{Sn}^{2+} \\to \\text{Sn}^{4+}$).'
  },
  {
    id: 'chem-pblock-02',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'Reaction',
    front: 'Compare the structures and hydrolysis products of $\\text{BF}_3$, $\\text{BCl}_3$, and $\\text{AlCl}_3$. Why does $\\text{BF}_3$ undergo ONLY partial hydrolysis?',
    back: '- **Structures**: $\\text{BF}_3, \\text{BCl}_3$ are monomeric trigonal planar ($sp^2$); anhydrous $\\text{AlCl}_3$ dimerizes to $\\text{Al}_2\\text{Cl}_6$ ($sp^3$, $3c-4e$ Cl bridges) to complete octet.\n- **Lewis acidity**: $\\text{BI}_3 > \\text{BBr}_3 > \\text{BCl}_3 > \\text{BF}_3$ ($2p\\pi-2p\\pi$ backbonding weakens acidity most in $\\text{BF}_3$).\n- **Hydrolysis**:\n  - $\\text{BCl}_3 + 3\\text{H}_2\\text{O} \\rightarrow \\text{H}_3\\text{BO}_3 + 3\\text{HCl}$ (complete)\n  - $4\\text{BF}_3 + 3\\text{H}_2\\text{O} \\rightarrow \\text{H}_3\\text{BO}_3 + 3\\text{H}^+[\\text{BF}_4]^-$ (partial! $\\text{HF}$ formed immediately complexes unreacted $\\text{BF}_3$ into fluoroboric acid $\\text{HBF}_4$).'
  },
  {
    id: 'chem-pblock-03',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'JEE Trap',
    front: 'Why is Orthoboric Acid ($\\text{H}_3\\text{BO}_3$) a weak **MONOBASIC** Lewis acid rather than a tribasic protic acid? How is it titrated against $\\text{NaOH}$?',
    back: '$\\text{H}_3\\text{BO}_3$ does NOT donate its own $\\text{H}^+$; instead, electron-deficient $\\text{B}$ accepts an $\\text{OH}^-$ ion from water:\n$$\\text{B(OH)}_3 + 2\\text{H}_2\\text{O} \\rightleftharpoons [\\text{B(OH)}_4]^- + \\text{H}_3\\text{O}^+ \\quad (pK_a \\approx 9.2)$$\n- **Structure**: Planar $\\text{BO}_3$ units ($sp^2$) linked by **intermolecular H-bonds** into slippery 2D sheets (soapy feel).\n- **Titration**: Too weak for direct $\\text{NaOH}$ titration; adding **cis-diols** (glycerol, mannitol, catechol) forms a stable chelate ester with $[\\text{B(OH)}_4]^-$, shifting equilibrium right and allowing sharp phenolphthalein titration!'
  },
  {
    id: 'chem-pblock-04',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'NCERT Fact',
    front: 'Write the actual structural formula of Borax ($\\text{Na}_2\\text{B}_4\\text{O}_7\\cdot 10\\text{H}_2\\text{O}$). Count its $sp^2$ vs $sp^3$ boron atoms, $\\text{B}-\\text{O}-\\text{B}$ bonds, and water of crystallization.',
    back: 'Actual formula: $$\\text{Na}_2[\\text{B}_4\\text{O}_5(\\text{OH})_4]\\cdot 8\\text{H}_2\\text{O}$$\n- **$8$ molecules** of water of crystallization (NOT $10$!).\n- **$2$ boron atoms are $sp^2$** (trigonal planar) and **$2$ boron atoms are $sp^3$** (tetrahedral, carrying $-1$ charge each).\n- **$5$ $\\text{B}-\\text{O}-\\text{B}$ linkages** and **$4$ terminal $\\text{B}-\\text{OH}$** groups.\n- **Aqueous solution** is **alkaline** (forms $\\text{NaOH}$ + weak $\\text{H}_3\\text{BO}_3$; acts as a buffer with $\\text{H}_3\\text{BO}_3 / [\\text{B(OH)}_4]^-$).\n- Heating borax swells it and melts into transparent glass bead $\\text{NaBO}_2 + \\text{B}_2\\text{O}_3$.'
  },
  {
    id: 'chem-pblock-05',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'Reaction',
    front: 'Contrast the cleavage of Diborane ($\\text{B}_2\\text{H}_6$) by $\\text{NH}_3$ vs $\\text{N(CH}_3)_3$ or $\\text{CO}$, and give the product of heating $\\text{B}_2\\text{H}_6 + \\text{NH}_3$.',
    back: '- **Unsymmetrical cleavage** (small hard bases like $\\text{NH}_3, \\text{CH}_3\\text{NH}_2$):\n  $$\\text{B}_2\\text{H}_6 + 2\\text{NH}_3 \\rightarrow [\\text{BH}_2(\\text{NH}_3)_2]^+[\\text{BH}_4]^-$$\n- **Symmetrical cleavage** (bulky/soft bases like $\\text{NMe}_3, \\text{CO}, \\text{THF}$):\n  $$\\text{B}_2\\text{H}_6 + 2\\text{NMe}_3 \\rightarrow 2\\,\\text{BH}_3\\cdot\\text{NMe}_3 \\qquad \\text{B}_2\\text{H}_6 + 2\\text{CO} \\rightarrow 2\\,\\text{BH}_3\\cdot\\text{CO}$$\n- **Heating $3\\text{B}_2\\text{H}_6 + 6\\text{NH}_3 \\xrightarrow{200^\\circ\\text{C}}$ $2\\text{B}_3\\text{N}_3\\text{H}_6$ (Borazine / Inorganic Benzene) $+ 12\\text{H}_2$**.\n  Borazine is isoelectronic & isostructural with benzene, but **MORE reactive** (polar $\\text{B}^{\\delta-}-\\text{N}^{\\delta+}$ bonds undergo addition with $\\text{HCl}$!).'
  },
  {
    id: 'chem-pblock-06',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'Reaction',
    front: 'Show the amphoteric reactions of Aluminium ($\\text{Al}$) with $\\text{HCl}$ and aqueous $\\text{NaOH}$. Why does conc. $\\text{HNO}_3$ render $\\text{Al}$ passive?',
    back: '- With acid: $2\\text{Al} + 6\\text{HCl} \\rightarrow 2\\text{AlCl}_3 + 3\\text{H}_2\\uparrow$\n- With alkali: $2\\text{Al} + 2\\text{NaOH} + 6\\text{H}_2\\text{O} \\rightarrow 2\\text{Na}^+[\\text{Al(OH)}_4]^- + 3\\text{H}_2\\uparrow$\n\n**Passivation**: Concentrated $\\text{HNO}_3$ is a strong oxidizer that forms a thin, tough, impervious protective film of **$\\text{Al}_2\\text{O}_3$** on the surface of aluminium, halting further reaction (hence conc. $\\text{HNO}_3$ can be transported in $\\text{Al}$ containers!).'
  },
  {
    id: 'chem-pblock-07',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'JEE Trap',
    front: 'What is the catenation order in Group 14? Also, why does $\\text{TlI}_3$ exist despite $\\text{Tl}^{3+}$ being unstable and a strong oxidizer?',
    back: '- **Group 14 Catenation Order**:\n  $$\\text{C} \\gg \\text{Si} > \\text{Ge} \\approx \\text{Sn} \\gg \\text{Pb} \\text{ (no catenation)}$$\n  Reason: $\\text{C}-\\text{C}$ bond energy ($348\\text{ kJ/mol}$) is much larger than $\\text{Si}-\\text{Si}$ ($297\\text{ kJ/mol}$).\n\n- **$\\text{TlI}_3$ JEE Trap**: $\\text{TlI}_3$ does **NOT** contain $\\text{Tl}^{3+}$! It is actually **Thallium(I) triiodide, $\\text{Tl}^+\\text{I}_3^-$** (oxidation state of $\\text{Tl}$ is **$+1$**, linear $\\text{I}_3^-$ anion).'
  },
  {
    id: 'chem-pblock-08',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'NCERT Fact',
    front: 'Compare Diamond and Graphite: hybridization, $\\text{C}-\\text{C}$ bond length, electrical conductivity, and **thermodynamic stability**.',
    back: '- **Diamond**: $sp^3$, rigid 3D tetrahedral network, $\\text{C}-\\text{C} = 154\\text{ pm}$, hardest natural substance, electrical insulator, high thermal conductivity.\n- **Graphite**: $sp^2$, 2D hexagonal layers held by weak van der Waals forces ($340\\text{ pm}$ apart), $\\text{C}-\\text{C} = 141.5\\text{ pm}$, soft/lubricant, conducts electricity along layers via delocalized $\\pi$-electrons.\n\n**JEE Trap**: **Graphite** (NOT diamond!) is the **thermodynamically most stable** allotrope of carbon ($\\Delta_f H^\\circ(\\text{graphite}) = 0$, whereas $\\Delta_f H^\\circ(\\text{diamond}) = +1.9\\text{ kJ/mol}$).'
  },
  {
    id: 'chem-pblock-09',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'NCERT Fact',
    front: 'State the key structural facts about Buckminsterfullerene ($\\text{C}_{60}$): hybridization, ring counts, ring fusion rule, and purity.',
    back: '- **Formula**: $\\text{C}_{60}$ (soccer-ball cage); all $60$ carbons are **$sp^2$ hybridized** (each forms $3\\sigma$ bonds + $1$ delocalized $\\pi$ electron $\\Rightarrow$ aromatic).\n- **Rings**: **$20$ six-membered rings** + **$12$ five-membered rings** (total $32$ faces).\n- **Fusion rule**: A **6-membered ring** fuses with both 6- and 5-membered rings, whereas a **5-membered ring fuses ONLY with 6-membered rings** (no two pentagons share an edge!).\n- Two distinct $\\text{C}-\\text{C}$ bond lengths ($143.5\\text{ pm}$ and $138.3\\text{ pm}$); **purest allotrope** of carbon (no dangling bonds).'
  },
  {
    id: 'chem-pblock-10',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'JEE Trap',
    front: 'Why does $\\text{SiCl}_4$ hydrolyze vigorously in water while $\\text{CCl}_4$ does NOT? Also why does $[\\text{SiF}_6]^{2-}$ exist while $[\\text{SiCl}_6]^{2-}$ does not?',
    back: '1. **Hydrolysis**: $\\text{Si}$ has **vacant $3d$ orbitals** that accept a lone pair from $\\text{H}_2\\text{O}$ to form a 5-coordinate intermediate, giving $\\text{Si(OH)}_4 + 4\\text{HCl}$. Carbon has **no $d$-orbitals**, so $\\text{CCl}_4$ cannot accommodate $\\text{H}_2\\text{O}$ (kinetically inert to water).\n2. **$[\\text{SiF}_6]^{2-}$ vs $[\\text{SiCl}_6]^{2-}$**: Six bulky $\\text{Cl}^-$ ions cannot fit around small $\\text{Si}^{4+}$ without severe **steric repulsion**, and $\\text{Cl}^-$ lone-pair interaction with $\\text{Si}^{4+}$ is weaker than that of small $\\text{F}^-$.'
  },
  {
    id: 'chem-pblock-11',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'Concept',
    front: 'Compare the structures and bonding of $\\text{CO}_2$ and $\\text{SiO}_2$ (silica). Why is $\\text{CO}_2$ a gas while $\\text{SiO}_2$ is a high-melting solid?',
    back: '- **$\\text{CO}_2$**: Discrete linear monomer ($\\text{O}=\\text{C}=\\text{O}$, $sp$). Small C and O form strong **$2p\\pi-2p\\pi$** double bonds; weak van der Waals forces between molecules $\\Rightarrow$ gas at RT (sublimes as dry ice).\n- **$\\text{SiO}_2$**: Larger $\\text{Si}$ cannot form effective $3p\\pi-2p\\pi$ bonds with $\\text{O}$. Instead, $\\text{Si}$ ($sp^3$) forms four single $\\text{Si}-\\text{O}$ bonds in a giant **3D covalent network** (each $\\text{Si}$ bonded to $4\\text{ O}$, each $\\text{O}$ bridged to $2\\text{ Si}$; $8$-membered alternating $\\text{Si}-\\text{O}$ rings) $\\Rightarrow$ very high MP ($\\sim 1700^\\circ\\text{C}$), reacts with $\\text{HF}$ ($\\to \\text{SiF}_4 / \\text{H}_2\\text{SiF}_6$) and hot $\\text{NaOH}$ ($\\to \\text{Na}_2\\text{SiO}_3$).'
  },
  {
    id: 'chem-pblock-12',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'NCERT Fact',
    front: 'What products are formed on hydrolysis of $\\text{R}_3\\text{SiCl}$, $\\text{R}_2\\text{SiCl}_2$, and $\\text{RSiCl}_3$ in silicone synthesis? What is ZSM-5 zeolite used for?',
    back: '- **$\\text{R}_3\\text{SiCl}$** $\\xrightarrow{\\text{H}_2\\text{O}}$ $\\text{R}_3\\text{Si}-\\text{O}-\\text{SiR}_3$ (dimer; used as **chain-terminating / end-blocking agent** to control polymer length).\n- **$\\text{R}_2\\text{SiCl}_2$** $\\xrightarrow{\\text{H}_2\\text{O}}$ **linear chain silicone** polymer $(-\\text{O}-\\text{SiR}_2-)_n$.\n- **$\\text{RSiCl}_3$** $\\xrightarrow{\\text{H}_2\\text{O}}$ **cross-linked 3D** silicone resin.\n- **Silicates**: Basic structural unit is tetrahedral $\\text{SiO}_4^{4-}$.\n- **ZSM-5** (aluminosilicate zeolite): Shape-selective catalyst that converts **alcohols directly into gasoline**.'
  },
  {
    id: 'chem-pblock-13',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'JEE Trap',
    front: 'Give ALL five trends for Group 15 hydrides ($\\text{NH}_3, \\text{PH}_3, \\text{AsH}_3, \\text{SbH}_3, \\text{BiH}_3$): Basicity, Thermal Stability, Reducing Power, Bond Angle, and Boiling Point.',
    back: '- **Basicity**: $\\text{NH}_3 > \\text{PH}_3 > \\text{AsH}_3 > \\text{SbH}_3 > \\text{BiH}_3$ (lone-pair electron density decreases on larger atoms).\n- **Thermal Stability**: $\\text{NH}_3 > \\text{PH}_3 > \\text{AsH}_3 > \\text{SbH}_3 > \\text{BiH}_3$ ($\\text{E}-\\text{H}$ BDE decreases).\n- **Reducing Power**: $\\text{NH}_3 < \\text{PH}_3 < \\text{AsH}_3 < \\text{SbH}_3 < \\text{BiH}_3$ (strongest reductant = $\\text{BiH}_3$).\n- **Bond Angle**: $\\text{NH}_3\\ (107.8^\\circ) > \\text{PH}_3\\ (93.6^\\circ) > \\text{AsH}_3\\ (91.8^\\circ) > \\text{SbH}_3\\ (91.3^\\circ)$.\n- **Boiling Point (JEE Trap!)**:\n  $$\\text{BiH}_3 > \\text{SbH}_3 > \\mathbf{\\text{NH}_3} > \\text{AsH}_3 > \\text{PH}_3$$\n  (H-bonding lifts $\\text{NH}_3$ above $\\text{PH}_3$ and $\\text{AsH}_3$, but NOT above heavy $\\text{SbH}_3$ and $\\text{BiH}_3$!)'
  },
  {
    id: 'chem-pblock-14',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'Concept',
    front: 'Why is $\\text{N}_2$ inert at room temperature, yet the $\\text{N}-\\text{N}$ single bond is WEAKER than the $\\text{P}-\\text{P}$ single bond? How is ultrapure $\\text{N}_2$ prepared?',
    back: '- **Inertness of $\\text{N}_2$**: Very high $\\text{N}\\equiv\\text{N}$ triple bond dissociation enthalpy ($941.4\\text{ kJ/mol}$), non-polar, short bond length ($109.8\\text{ pm}$).\n- **Single bond trap**: $\\text{N}-\\text{N}$ ($159\\text{ kJ/mol}$) $<$ $\\text{P}-\\text{P}$ ($213\\text{ kJ/mol}$) because small N atoms suffer strong **inter-electronic repulsion between non-bonding lone pairs** (explains why N shows weak catenation vs P).\n- **Ultrapure $\\text{N}_2$**: Thermal decomposition of sodium or barium azide:\n  $$\\text{Ba(N}_3)_2 \\xrightarrow{\\Delta} \\text{Ba} + 3\\text{N}_2\\uparrow \\qquad (\\text{Lab prep: } \\text{NH}_4\\text{Cl} + \\text{NaNO}_2 \\to \\text{N}_2 + 2\\text{H}_2\\text{O} + \\text{NaCl})$$'
  },
  {
    id: 'chem-pblock-15',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'NCERT Fact',
    front: 'Classify all six oxides of Nitrogen ($\\text{N}_2\\text{O}, \\text{NO}, \\text{N}_2\\text{O}_3, \\text{NO}_2, \\text{N}_2\\text{O}_4, \\text{N}_2\\text{O}_5$) by oxidation state, magnetism, nature (neutral/acidic), and presence of an $\\text{N}-\\text{N}$ bond.',
    back: '- **$\\text{N}_2\\text{O}$** ($+1$): Neutral, colorless gas, **diamagnetic**, has $\\text{N}-\\text{N}$ bond (linear).\n- **$\\text{NO}$** ($+2$): Neutral, colorless gas, **paramagnetic** ($1$ odd $e^-$).\n- **$\\text{N}_2\\text{O}_3$** ($+3$): Acidic, blue solid, diamagnetic, has **$\\text{N}-\\text{N}$ bond**.\n- **$\\text{NO}_2$** ($+4$): Acidic, brown gas, **paramagnetic** ($1$ odd $e^-$); dimerizes to colorless diamagnetic **$\\text{N}_2\\text{O}_4$** (has **$\\text{N}-\\text{N}$ bond**, planar).\n- **$\\text{N}_2\\text{O}_5$** ($+5$): Acidic, colorless solid, diamagnetic, **NO $\\text{N}-\\text{N}$ bond** (has $\\text{N}-\\text{O}-\\text{N}$ bridge! Covalency of N is **$4$**, NOT $5$!).'
  },
  {
    id: 'chem-pblock-16',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'Reaction',
    front: 'Write the nitrogen-oxide products when Copper ($\\text{Cu}$) and Zinc ($\\text{Zn}$) react with **dilute $\\text{HNO}_3$** vs **concentrated $\\text{HNO}_3$**.',
    back: '- **Copper**:\n  - $3\\text{Cu} + 8\\text{HNO}_3(\\text{dil.}) \\rightarrow 3\\text{Cu(NO}_3)_2 + 2\\mathbf{\\text{NO}} + 4\\text{H}_2\\text{O}$\n  - $\\text{Cu} + 4\\text{HNO}_3(\\text{conc.}) \\rightarrow \\text{Cu(NO}_3)_2 + 2\\mathbf{\\text{NO}_2} + 2\\text{H}_2\\text{O}$\n- **Zinc**:\n  - $4\\text{Zn} + 10\\text{HNO}_3(\\text{dil.}) \\rightarrow 4\\text{Zn(NO}_3)_2 + \\mathbf{\\text{N}_2\\text{O}} + 5\\text{H}_2\\text{O}$\n  - $\\text{Zn} + 4\\text{HNO}_3(\\text{conc.}) \\rightarrow \\text{Zn(NO}_3)_2 + 2\\mathbf{\\text{NO}_2} + 2\\text{H}_2\\text{O}$\n\n(Very dilute $\\text{HNO}_3$ with $\\text{Zn}$ gives $\\text{NH}_4\\text{NO}_3$; with $\\text{Mg/Mn}$ very dilute $\\text{HNO}_3$ evolves $\\text{H}_2$!)'
  },
  {
    id: 'chem-pblock-17',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'NCERT Fact',
    front: 'Compare White, Red, and Black Phosphorus. Write the disproportionation reaction of White Phosphorus ($\\text{P}_4$) with hot aqueous $\\text{NaOH}$.',
    back: '- **White P ($\\text{P}_4$)**: Discrete tetrahedral molecule ($60^\\circ$ angle strain, $6\\ \\text{P}-\\text{P}$ bonds, $4$ lone pairs); waxy, poisonous, **soluble in $\\text{CS}_2$**, glows in dark (chemiluminescence), catches fire in air.\n- **Red P**: Polymeric chains of $\\text{P}_4$ tetrahedra; non-poisonous, insoluble in $\\text{H}_2\\text{O}$ and $\\text{CS}_2$, does NOT glow.\n- **Black P**: Layered polymeric, **thermodynamically most stable** allotrope.\n\n**Disproportionation with $\\text{NaOH}$ (inert $\\text{CO}_2$ atm)**:\n$$\\text{P}_4 + 3\\text{NaOH} + 3\\text{H}_2\\text{O} \\rightarrow \\mathbf{\\text{PH}_3}\\uparrow (-3) + 3\\mathbf{\\text{NaH}_2\\text{PO}_2}\\ (+1)$$'
  },
  {
    id: 'chem-pblock-18',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'JEE Trap',
    front: 'Compare $\\text{H}_3\\text{PO}_2$ (hypophosphorous), $\\text{H}_3\\text{PO}_3$ (orthophosphorous), and $\\text{H}_3\\text{PO}_4$ (orthophosphoric): basicity, number of $\\text{P}-\\text{H}$ bonds, reducing nature, and **acidic strength**!',
    back: 'Every P oxoacid has at least one $\\text{P}=\\text{O}$ and one $\\text{P}-\\text{OH}$; **ONLY $\\text{P}-\\text{OH}$ hydrogens are ionizable**; $\\text{P}-\\text{H}$ bonds impart **reducing** character!\n- **$\\text{H}_3\\text{PO}_2$** ($+1$): $1\\ \\text{P}-\\text{OH}$, **$2\\ \\text{P}-\\text{H}$** $\\Rightarrow$ **Monobasic**, strongest reductant (reduces $\\text{AgNO}_3 \\to \\text{Ag}$).\n- **$\\text{H}_3\\text{PO}_3$** ($+3$): $2\\ \\text{P}-\\text{OH}$, **$1\\ \\text{P}-\\text{H}$** $\\Rightarrow$ **Dibasic**, good reductant; disproportionates on heating ($4\\text{H}_3\\text{PO}_3 \\to 3\\text{H}_3\\text{PO}_4 + \\text{PH}_3$).\n- **$\\text{H}_3\\text{PO}_4$** ($+5$): $3\\ \\text{P}-\\text{OH}$, **$0\\ \\text{P}-\\text{H}$** $\\Rightarrow$ **Tribasic**, non-reducing.\n\n**JEE Trap (Acidic strength $K_{a1}$)**: $\\mathbf{\\text{H}_3\\text{PO}_2\\ (pK_a\\ 1.2) > \\text{H}_3\\text{PO}_3\\ (1.5) > \\text{H}_3\\text{PO}_4\\ (2.1)}$!'
  },
  {
    id: 'chem-pblock-19',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'NCERT Fact',
    front: 'Identify the central linkage ($\\text{P}-\\text{P}$ vs $\\text{P}-\\text{O}-\\text{P}$) and basicity of $\\text{H}_4\\text{P}_2\\text{O}_5$, $\\text{H}_4\\text{P}_2\\text{O}_6$, $\\text{H}_4\\text{P}_2\\text{O}_7$, and cyclotrimetaphosphoric acid $(\\text{HPO}_3)_3$.',
    back: '- **$\\text{H}_4\\text{P}_2\\text{O}_5$** (Pyrophosphorous acid, $+3$): $1\\ \\text{P}-\\text{O}-\\text{P}$, $2\\ \\text{P}-\\text{H}$, $2\\ \\text{P}-\\text{OH}$ $\\Rightarrow$ **Dibasic**.\n- **$\\text{H}_4\\text{P}_2\\text{O}_6$** (Hypophosphoric acid, $+4$): **$1\\ \\text{P}-\\text{P}$ bond**, $0\\ \\text{P}-\\text{H}$, $4\\ \\text{P}-\\text{OH}$ $\\Rightarrow$ **Tetrabasic**.\n- **$\\text{H}_4\\text{P}_2\\text{O}_7$** (Pyrophosphoric acid, $+5$): $1\\ \\text{P}-\\text{O}-\\text{P}$, $0\\ \\text{P}-\\text{H}$, $4\\ \\text{P}-\\text{OH}$ $\\Rightarrow$ **Tetrabasic**.\n- **$(\\text{HPO}_3)_3$** (Cyclotrimetaphosphoric acid, $+5$): **$3\\ \\text{P}-\\text{O}-\\text{P}$** linkages in a 6-membered ring, $3\\ \\text{P}=\\text{O}$, $3\\ \\text{P}-\\text{OH}$ $\\Rightarrow$ **Tribasic**.'
  },
  {
    id: 'chem-pblock-20',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'Concept',
    front: 'Give ALL trends for Group 16 hydrides ($\\text{H}_2\\text{O}, \\text{H}_2\\text{S}, \\text{H}_2\\text{Se}, \\text{H}_2\\text{Te}$): Acidic Strength, Reducing Character, Thermal Stability, Bond Angle, and Boiling Point.',
    back: '- **Acidic Strength**: $\\text{H}_2\\text{O} < \\text{H}_2\\text{S} < \\text{H}_2\\text{Se} < \\text{H}_2\\text{Te}$ (weaker $\\text{E}-\\text{H}$ bond dissociates more easily).\n- **Reducing Power**: $\\text{H}_2\\text{O} < \\text{H}_2\\text{S} < \\text{H}_2\\text{Se} < \\text{H}_2\\text{Te}$.\n- **Thermal Stability**: $\\text{H}_2\\text{O} > \\text{H}_2\\text{S} > \\text{H}_2\\text{Se} > \\text{H}_2\\text{Te}$.\n- **Bond Angle**: $\\text{H}_2\\text{O}\\ (104.5^\\circ) > \\text{H}_2\\text{S}\\ (92.1^\\circ) > \\text{H}_2\\text{Se}\\ (91^\\circ) > \\text{H}_2\\text{Te}\\ (90^\\circ)$.\n- **Boiling Point**: $$\\mathbf{\\text{H}_2\\text{O}} > \\text{H}_2\\text{Te} > \\text{H}_2\\text{Se} > \\text{H}_2\\text{S}$$\n  (Strong 3D H-bonding puts $\\text{H}_2\\text{O}$ at the very top; volatility is reverse: $\\text{H}_2\\text{S}$ is most volatile!)'
  },
  {
    id: 'chem-pblock-21',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'NCERT Fact',
    front: 'Recall the key facts about Sulfur allotropes: $\\alpha$-rhombic vs $\\beta$-monoclinic transition temperature, $\\text{S}_8$ and $\\text{S}_6$ shapes, and magnetism of $\\text{S}_2$ vapor.',
    back: '- **Transition temperature**: **$369\\text{ K}$** ($\\alpha$-rhombic stable $< 369\\text{ K}$; $\\beta$-monoclinic stable $> 369\\text{ K}$; both coexist at $369\\text{ K}$).\n- **Solubility**: Both $\\alpha$ and $\\beta$ sulfur contain puckered **crown-shaped $\\text{S}_8$** rings and are readily soluble in $\\text{CS}_2$ (insoluble in $\\text{H}_2\\text{O}$).\n- **$\\text{S}_6$**: **Chair** conformation.\n- **$\\text{S}_2$ vapor** (dominant at $\\sim 1000\\text{ K}$): **Paramagnetic** with $2$ unpaired electrons in $\\pi^*$ orbitals, exactly like $\\text{O}_2$!\n- Single bond strength: $\\text{S}-\\text{S} > \\text{O}-\\text{O}$ (less lone-pair repulsion on larger S $\\Rightarrow$ higher catenation).'
  },
  {
    id: 'chem-pblock-22',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'Reaction',
    front: 'Summarize the structure, thermodynamic instability, quantitative estimation, and "tailing of mercury" reaction of Ozone ($\\text{O}_3$).',
    back: '- **Structure**: Angular ($117^\\circ$), $sp^2$, **diamagnetic**, two identical $\\text{O}-\\text{O}$ bonds ($128\\text{ pm}$, $\\text{BO} = 1.5$).\n- **Thermodynamic instability**: $\\text{O}_3 \\to \\frac{3}{2}\\text{O}_2$ has **$\\Delta H < 0$** and **$\\Delta S > 0$** $\\Rightarrow$ **$\\Delta G \\ll 0$** (explosive in high concentration!).\n- **Quantitative Estimation**: React $\\text{O}_3$ with excess $\\text{KI}$ buffered at $\\text{pH } 9.2$ (borate buffer) $\\to$ liberates $\\text{I}_2$, titrated against $\\text{Na}_2\\text{S}_2\\text{O}_3$.\n- **Oxidizing action**: $\\text{PbS (black)} + 4\\text{O}_3 \\to \\text{PbSO}_4\\text{ (white)} + 4\\text{O}_2$.\n- **Tailing of Hg**: $2\\text{Hg} + \\text{O}_3 \\to \\text{Hg}_2\\text{O} + \\text{O}_2$; $\\text{Hg}$ loses its meniscus and sticks to glass.'
  },
  {
    id: 'chem-pblock-23',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'Concept',
    front: 'Compare the bleaching action of $\\text{SO}_2$ vs $\\text{Cl}_2$, and give two classic tests for $\\text{SO}_2$ as a reducing agent.',
    back: '- **$\\text{SO}_2$ bleaching**: **Temporary** and **reductive** (in presence of moisture, $\\text{SO}_2 + 2\\text{H}_2\\text{O} \\to \\text{H}_2\\text{SO}_4 + 2[\\text{H}]$); atmospheric $\\text{O}_2$ slowly re-oxidizes the bleached substance back to its original color.\n- **$\\text{Cl}_2$ bleaching**: **Permanent** and **oxidative** ($\\text{Cl}_2 + \\text{H}_2\\text{O} \\to 2\\text{HCl} + [\\text{O}]$).\n- **Reducing tests of $\\text{SO}_2$**:\n  1. Decolorizes pink acidified $\\text{KMnO}_4$ ($\\text{MnO}_4^- \\to \\text{Mn}^{2+}$).\n  2. Turns orange acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ green ($\\text{Cr}_2\\text{O}_7^{2-} \\to \\text{Cr}^{3+}$).\n  3. Reduces $\\text{Fe}^{3+}$ to $\\text{Fe}^{2+}$.'
  },
  {
    id: 'chem-pblock-24',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'JEE Trap',
    front: 'Compare the structures, central linkages, and oxidation states of Sulfur in **Caro\'s acid ($\\text{H}_2\\text{SO}_5$)**, **Marshall\'s acid ($\\text{H}_2\\text{S}_2\\text{O}_8$)**, and **Oleum ($\\text{H}_2\\text{S}_2\\text{O}_7$)**.',
    back: '- **Caro\'s acid ($\\text{H}_2\\text{SO}_5$, peroxomonosulfuric acid)**: Contains **$1$ peroxy ($-\\text{O}-\\text{O}-$) linkage** ($\\text{HO}-\\text{SO}_2-\\text{O}-\\text{O}-\\text{H}$); actual OS of $\\text{S} = \\mathbf{+6}$ (NOT $+8$!).\n- **Marshall\'s acid ($\\text{H}_2\\text{S}_2\\text{O}_8$, peroxodisulfuric acid)**: Contains **$1$ peroxy ($-\\text{O}-\\text{O}-$) bridge** ($\\text{HO}_3\\text{S}-\\text{O}-\\text{O}-\\text{SO}_3\\text{H}$); actual OS of both $\\text{S} = \\mathbf{+6}$ (NOT $+7$!). Hydrolysis gives $\\text{H}_2\\text{O}_2$.\n- **Oleum / Pyrosulfuric acid ($\\text{H}_2\\text{S}_2\\text{O}_7$)**: Contains **$1\\ \\text{S}-\\text{O}-\\text{S}$ bridge** (NO peroxy bond!), OS of both $\\text{S} = +6$.'
  },
  {
    id: 'chem-pblock-25',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'JEE Trap',
    front: 'Identify the exact oxidation states of individual Sulfur atoms and number of $\\text{S}-\\text{S}$ bonds in $\\text{S}_2\\text{O}_3^{2-}$, $\\text{H}_2\\text{S}_2\\text{O}_4$, and $\\text{S}_4\\text{O}_6^{2-}$ (tetrathionate).',
    back: '- **Thiosulfate ($\\text{S}_2\\text{O}_3^{2-}$)**: Central $\\text{S} = +6$ (or $+5$), terminal $\\text{S} = -2$ (or $-1$); average $= +2$; $1\\ \\text{S}-\\text{S}$ bond (tetrahedral like $\\text{SO}_4^{2-}$ with one $\\text{O}$ replaced by $\\text{S}$).\n- **Dithionous acid ($\\text{H}_2\\text{S}_2\\text{O}_4$)**: $1\\ \\text{S}-\\text{S}$ bond, both $\\text{S} = +3$.\n- **Tetrathionate ($\\text{S}_4\\text{O}_6^{2-}$, $\\text{O}_3\\text{S}-\\text{S}-\\text{S}-\\text{SO}_3^{2-}$)**: **$3\\ \\text{S}-\\text{S}$ bonds**; the two terminal S atoms have OS $= \\mathbf{+5}$, and the two central S atoms have OS $= \\mathbf{0}$ (average $= +2.5$)! Formed in $\\text{I}_2 + 2\\text{S}_2\\text{O}_3^{2-} \\to \\text{S}_4\\text{O}_6^{2-} + 2\\text{I}^-$.'
  },
  {
    id: 'chem-pblock-26',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'JEE Trap',
    front: 'What is the exact decreasing order of Bond Dissociation Enthalpy (BDE) of halogens ($\\text{F}_2, \\text{Cl}_2, \\text{Br}_2, \\text{I}_2$), and why is $\\text{F}_2$ anomalously low?',
    back: 'Exact BDE order:\n$$\\text{Cl}_2\\ (242.6) > \\text{Br}_2\\ (192.8) > \\mathbf{\\text{F}_2\\ (158.8)} > \\text{I}_2\\ (151.1)\\ \\text{kJ/mol}$$\n\n**Reason**: Fluorine atoms are extremely small, bringing the three non-bonding **lone pairs** on each $\\text{F}$ very close together. Strong **lone pair–lone pair repulsion** weakens and stretches the $\\text{F}-\\text{F}$ bond (making $\\text{F}_2$ exceptionally reactive!).'
  },
  {
    id: 'chem-pblock-27',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'Concept',
    front: 'Why is $\\text{F}_2$ a MUCH stronger oxidizing agent in water than $\\text{Cl}_2$, even though $\\text{Cl}$ has a more negative electron gain enthalpy? How do halogens react with water?',
    back: 'Reduction $\\frac{1}{2}X_2(g) + e^- \\xrightarrow{\\text{aq}} X^-(aq)$ depends on three steps:\n$$\\Delta H = \\frac{1}{2}\\Delta_{\\text{diss}}H(X_2) + \\Delta_{eg}H(X) + \\Delta_{\\text{hyd}}H(X^-)$$\n$\\text{F}_2$ wins ($E^\\circ = +2.87\\text{ V} \\gg \\text{Cl}_2 +1.36\\text{ V}$) because of:\n1. **Very low $\\text{F}-\\text{F}$ bond dissociation enthalpy**, AND\n2. **Enormously exothermic hydration enthalpy** of tiny $\\text{F}^-$ ($-515\\text{ kJ/mol}$).\n\n**Reaction with $\\text{H}_2\\text{O}$**:\n- $2\\text{F}_2 + 2\\text{H}_2\\text{O} \\to 4\\text{HF} + \\mathbf{\\text{O}_2}$ (plus some $\\text{O}_3$ — oxidizes water!)\n- $\\text{Cl}_2 / \\text{Br}_2 + \\text{H}_2\\text{O} \\to \\text{HX} + \\text{HOX}$ (disproportionation)\n- $\\text{I}_2 + \\text{H}_2\\text{O}$ is **non-spontaneous** (reverse happens: $4\\text{I}^- + 4\\text{H}^+ + \\text{O}_2 \\to 2\\text{I}_2 + 2\\text{H}_2\\text{O}$).'
  },
  {
    id: 'chem-pblock-28',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'Concept',
    front: 'Give ALL trends for Hydrogen Halides ($\\text{HF}, \\text{HCl}, \\text{HBr}, \\text{HI}$): Acidic Strength, Thermal Stability, Reducing Power, Dipole Moment, and Boiling Point.',
    back: '- **Acidic Strength** (in water): $\\text{HF} < \\text{HCl} < \\text{HBr} < \\text{HI}$ ($\\text{H}-\\text{X}$ BDE decreases sharply down the group; $\\text{HF}$ is a weak acid!).\n- **Thermal Stability**: $\\text{HF} > \\text{HCl} > \\text{HBr} > \\text{HI}$.\n- **Reducing Power**: $\\text{HF} < \\text{HCl} < \\text{HBr} < \\text{HI}$ (conc. $\\text{H}_2\\text{SO}_4$ oxidizes $\\text{HBr} \\to \\text{Br}_2$ and $\\text{HI} \\to \\text{I}_2$, so prepare $\\text{HBr/HI}$ using $\\text{H}_3\\text{PO}_4$!).\n- **Dipole Moment**: $\\text{HF} > \\text{HCl} > \\text{HBr} > \\text{HI}$.\n- **Boiling Point**: $$\\mathbf{\\text{HF}} > \\text{HI} > \\text{HBr} > \\text{HCl}$$ (H-bonding makes $\\text{HF}$ liquid below $19.5^\\circ\\text{C}$!).'
  },
  {
    id: 'chem-pblock-29',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'Reaction',
    front: 'Write the balanced reactions of $\\text{Cl}_2$ and $\\text{F}_2$ with (a) cold dilute $\\text{NaOH}$ and (b) hot concentrated $\\text{NaOH}$.',
    back: '**Chlorine (Disproportionation)**:\n- Cold & dilute: $\\text{Cl}_2 + 2\\text{NaOH} \\rightarrow \\text{NaCl}\\ (-1) + \\mathbf{\\text{NaOCl}}\\ (+1) + \\text{H}_2\\text{O}$\n- Hot & conc.: $3\\text{Cl}_2 + 6\\text{NaOH} \\rightarrow 5\\text{NaCl}\\ (-1) + \\mathbf{\\text{NaClO}_3}\\ (+5) + 3\\text{H}_2\\text{O}$\n\n**Fluorine (NO disproportionation — $\\text{F}$ NEVER shows positive OS!)**:\n- Cold & dilute ($2\\%$): $2\\text{F}_2 + 2\\text{NaOH} \\rightarrow 2\\text{NaF} + \\mathbf{\\text{OF}_2} + \\text{H}_2\\text{O}$\n- Hot & conc.: $2\\text{F}_2 + 4\\text{NaOH} \\rightarrow 4\\text{NaF} + \\mathbf{\\text{O}_2} + 2\\text{H}_2\\text{O}$'
  },
  {
    id: 'chem-pblock-30',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'NCERT Fact',
    front: 'What is the composition of Bleaching Powder, and what are the oxidation states of the two Chlorine atoms in $\\text{CaOCl}_2$?',
    back: 'Prepared by passing $\\text{Cl}_2$ over dry slaked lime $\\text{Ca(OH)}_2$:\nActual composition (NCERT): $\\text{Ca(OCl)}_2\\cdot\\text{CaCl}_2\\cdot\\text{Ca(OH)}_2\\cdot 2\\text{H}_2\\text{O}$.\nSimplified formula: $\\text{Ca(OCl)Cl}$ ($\\text{CaOCl}_2$).\n\n**Oxidation states of Cl**:\n- In $\\text{OCl}^-$: **Cl $= +1$**\n- In $\\text{Cl}^-$: **Cl $= -1$**\n(Classic JEE trap: average is $0$, NOT individual OS!)'
  },
  {
    id: 'chem-pblock-31',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'JEE Trap',
    front: 'Compare the oxoacids of Chlorine ($\\text{HOCl}, \\text{HClO}_2, \\text{HClO}_3, \\text{HClO}_4$) for Acidic Strength, Thermal Stability, $\\text{Cl}-\\text{O}$ Bond Length, and **Oxidizing Power**.',
    back: '- **Acidic Strength**: $\\text{HOCl} < \\text{HClO}_2 < \\text{HClO}_3 < \\mathbf{\\text{HClO}_4}$ (conjugate base $\\text{ClO}_4^-$ has maximum resonance stabilization over $4$ oxygens).\n- **Thermal Stability**: $\\text{HOCl} < \\text{HClO}_2 < \\text{HClO}_3 < \\mathbf{\\text{HClO}_4}$.\n- **$\\text{Cl}-\\text{O}$ Bond Length**: $\\text{ClO}^- > \\text{ClO}_2^- > \\text{ClO}_3^- > \\mathbf{\\text{ClO}_4^-}$ (highest BO $= 1.75$).\n- **Oxidizing Power (REVERSES!)**:\n  $$\\mathbf{\\text{HOCl}} > \\text{HClO}_2 > \\text{HClO}_3 > \\text{HClO}_4$$\n  (Least stable acid $\\text{HOCl}$ releases nascent $[\\text{O}]$ most readily! Note: $\\text{F}$ forms ONLY one oxoacid, $\\text{HOF}$, where OS of $\\text{F} = -1$ and $\\text{O} = 0$!)'
  },
  {
    id: 'chem-pblock-32',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'Concept',
    front: 'Summarize Interhalogen compounds ($XX\', XX\'_3, XX\'_5, XX\'_7$, where $X$ is larger): reactivity vs halogens, shapes, and general hydrolysis rule.',
    back: '- **Reactivity**: ALL interhalogens are **MORE reactive than halogens EXCEPT $\\text{F}_2$**, because the polar $X-X\'$ bond is weaker than $X-X$ (except weak $\\text{F}-\\text{F}$).\n- **Shapes**:\n  - $XX\'$ ($\\text{ICl}, \\text{BrF}$): Linear\n  - $XX\'_3$ ($\\text{ClF}_3, \\text{BrF}_3$): **Bent T-shaped** ($sp^3d$, $2\\text{ lp}$)\n  - $XX\'_5$ ($\\text{BrF}_5, \\text{IF}_5$): **Square Pyramidal** ($sp^3d^2$, $1\\text{ lp}$)\n  - $XX\'_7$ ($\\text{IF}_7$): **Pentagonal Bipyramidal** ($sp^3d^3$, $0\\text{ lp}$)\n- **Hydrolysis rule**: Smaller halogen $X\'$ ALWAYS forms halide $\\text{H}X\'$, while larger $X$ forms its oxoacid/anion in the **SAME oxidation state** (non-redox!):\n  $$XX\' + \\text{H}_2\\text{O} \\to \\text{H}X\' + \\text{HO}X; \\quad \\text{IF}_5 + 3\\text{H}_2\\text{O} \\to 5\\text{HF} + \\text{HIO}_3$$'
  },
  {
    id: 'chem-pblock-33',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'NCERT Fact',
    front: 'How did Neil Bartlett synthesize the first noble gas compound in 1962, and why does Xenon form compounds almost exclusively with $\\text{F}$ and $\\text{O}$?',
    back: 'Bartlett first prepared red $\\text{O}_2^+[\\text{PtF}_6]^-$ using powerful oxidizer $\\text{PtF}_6$. Noting that the first ionization enthalpy of **$\\text{O}_2$ ($1175\\text{ kJ/mol}$)** is almost identical to that of **$\\text{Xe}$ ($1170\\text{ kJ/mol}$)**, he reacted $\\text{Xe}$ with $\\text{PtF}_6$ to get the red compound **$\\text{Xe}^+[\\text{PtF}_6]^-$**.\n\n- Only **$\\text{F}$ and $\\text{O}$** are electronegative enough to oxidize $\\text{Xe}$ (which has relatively low $IE_1$ among noble gases).\n- $\\text{Kr}$ forms only $\\text{KrF}_2$; $\\text{He}, \\text{Ne}, \\text{Ar}$ form NO true neutral chemical compounds.'
  },
  {
    id: 'chem-pblock-34',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'Diagram',
    front: 'Give the preparation conditions ($\\text{Xe}:\\text{F}_2$ ratio), shapes, and fluoride-donor/acceptor reactions of $\\text{XeF}_2$, $\\text{XeF}_4$, and $\\text{XeF}_6$.',
    back: '- **$\\text{XeF}_2$**: $\\text{Xe}$ in excess ($2:1$, $673\\text{ K}, 1\\text{ bar}$) $\\to$ **Linear** ($sp^3d$, $3\\text{ lp}$).\n- **$\\text{XeF}_4$**: $\\text{Xe}:\\text{F}_2 = 1:5$ ($873\\text{ K}, 7\\text{ bar}$) $\\to$ **Square Planar** ($sp^3d^2$, $2\\text{ lp}$).\n- **$\\text{XeF}_6$**: $\\text{Xe}:\\text{F}_2 = 1:20$ ($573\\text{ K}, 60\\text{--}70\\text{ bar}$) $\\to$ **Distorted Octahedral** ($sp^3d^3$, $1\\text{ lp}$).\n\n**Fluoride donor/acceptor reactions (NCERT)**:\n- Donors (with $\\text{PF}_5 / \\text{SbF}_5$): $\\text{XeF}_2 + \\text{PF}_5 \\to [\\text{XeF}]^+[\\text{PF}_6]^-$, $\\text{XeF}_4 + \\text{SbF}_5 \\to [\\text{XeF}_3]^+[\\text{SbF}_6]^-$.\n- Acceptor (with alkali fluoride $\\text{MF}$): $\\text{XeF}_6 + \\text{MF} \\to \\text{M}^+[\\text{XeF}_7]^-$ ($\\text{M} = \\text{Na, K, Rb, Cs}$).',
    diagram: 'chem-vsepr-shapes'
  },
  {
    id: 'chem-pblock-35',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'Reaction',
    front: 'Write the balanced **COMPLETE hydrolysis** equations of $\\text{XeF}_2$, $\\text{XeF}_4$, and $\\text{XeF}_6$. Which one is a NON-redox reaction?',
    back: '1. **$\\text{XeF}_2$** (redox — oxidizes water to $\\text{O}_2$):\n   $$2\\text{XeF}_2 + 2\\text{H}_2\\text{O} \\rightarrow 2\\text{Xe} + 4\\text{HF} + \\text{O}_2$$\n2. **$\\text{XeF}_4$** (redox + **disproportionation** of $\\text{Xe}^{4+}$ into $\\text{Xe}^0$ and $\\text{Xe}^{6+}$!):\n   $$6\\text{XeF}_4 + 12\\text{H}_2\\text{O} \\rightarrow 4\\text{Xe} + 2\\mathbf{\\text{XeO}_3} + 24\\text{HF} + 3\\text{O}_2$$\n3. **$\\text{XeF}_6$** (**NON-REDOX!** OS stays $+6$, NO $\\text{O}_2$ evolved!):\n   $$\\text{XeF}_6 + 3\\text{H}_2\\text{O} \\rightarrow \\mathbf{\\text{XeO}_3} + 6\\text{HF}$$'
  },
  {
    id: 'chem-pblock-36',
    chapterId: 'chem-pblock',
    subject: 'chemistry',
    chapter: 'p-Block Elements (Trends & Key Properties)',
    tag: 'Reaction',
    front: 'Write the **PARTIAL hydrolysis** reactions of $\\text{XeF}_6$ and state the hybridizations and shapes of $\\text{XeOF}_4$, $\\text{XeO}_2\\text{F}_2$, $\\text{XeO}_3$, and $\\text{XeO}_4$.',
    back: '**Partial Hydrolysis of $\\text{XeF}_6$ (both NON-redox)**:\n- $\\text{XeF}_6 + \\text{H}_2\\text{O} \\rightarrow \\mathbf{\\text{XeOF}_4} + 2\\text{HF}$\n- $\\text{XeF}_6 + 2\\text{H}_2\\text{O} \\rightarrow \\mathbf{\\text{XeO}_2\\text{F}_2} + 4\\text{HF}$\n\n**Hybridizations & Shapes**:\n- **$\\text{XeOF}_4$**: $sp^3d^2$ ($1\\text{ lp}$) $\\to$ **Square Pyramidal**\n- **$\\text{XeO}_2\\text{F}_2$**: $sp^3d$ ($1\\text{ lp}$) $\\to$ **See-Saw**\n- **$\\text{XeO}_3$**: $sp^3$ ($1\\text{ lp}$) $\\to$ **Trigonal Pyramidal** (colorless explosive solid)\n- **$\\text{XeO}_4$**: $sp^3$ ($0\\text{ lp}$) $\\to$ **Tetrahedral** (OS $= +8$)'
  },

  // ==================== 4. d & f-BLOCK ELEMENTS (36 cards) ====================
  {
    id: 'chem-dfblock-01',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'JEE Trap',
    front: 'Why are $\\text{Zn}, \\text{Cd},$ and $\\text{Hg}$ (Group 12) NOT regarded as transition elements, whereas $\\text{Cu}, \\text{Ag},$ and $\\text{Au}$ (Group 11) ARE transition elements?',
    back: '**IUPAC/NCERT Definition**: A transition element must have an **incompletely filled $d$-subshell** in its ground state OR in any of its common oxidation states.\n\n- **$\\text{Zn, Cd, Hg}$**: Have full $d^{10}$ in both ground state ($d^{10}s^2$) and common $+2$ state ($d^{10}$) $\\Rightarrow$ **NOT transition elements** (only $d$-block elements!).\n- **$\\text{Cu, Ag, Au}$**: Have $d^{10}s^1$ in ground state, but form $\\text{Cu}^{2+}$ ($3d^9$), $\\text{Ag}^{2+}$ ($4d^9$), and $\\text{Au}^{3+}$ ($5d^8$) with incomplete $d$-orbitals $\\Rightarrow$ **ARE transition elements**!'
  },
  {
    id: 'chem-dfblock-02',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'NCERT Fact',
    front: 'Write the ground-state electronic configurations of $\\text{Cr}\\ (24)$, $\\text{Cu}\\ (29)$, $\\text{Mo}\\ (42)$, $\\text{Pd}\\ (46)$, $\\text{Ag}\\ (47)$, and $\\text{Pt}\\ (78)$.',
    back: 'Key $d$-block configuration exceptions (half-filled/full $d$ exchange energy & symmetry):\n- **$\\text{Cr}\\ (24)$**: $[\\text{Ar}]\\,3d^5 4s^1$\n- **$\\text{Cu}\\ (29)$**: $[\\text{Ar}]\\,3d^{10} 4s^1$\n- **$\\text{Mo}\\ (42)$**: $[\\text{Kr}]\\,4d^5 5s^1$\n- **$\\text{Pd}\\ (46)$**: **$[\\text{Kr}]\\,4d^{10} 5s^0$** (ONLY $d$-block element with **zero** valence $s$ electrons!)\n- **$\\text{Ag}\\ (47)$**: $[\\text{Kr}]\\,4d^{10} 5s^1$\n- **$\\text{Pt}\\ (78)$**: $[\\text{Xe}]\\,4f^{14} 5d^9 6s^1$ ($\\text{Au}\\ (79): 5d^{10} 6s^1$)'
  },
  {
    id: 'chem-dfblock-03',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'Concept',
    front: 'When a $3d$ transition metal atom is ionized, which electrons are removed FIRST — $3d$ or $4s$? Write configurations of $\\text{Cr}^{3+}, \\text{Mn}^{2+}, \\text{Fe}^{2+}, \\text{Fe}^{3+}, \\text{Cu}^{2+}$.',
    back: '**$4s$ electrons are ALWAYS removed BEFORE $3d$ electrons** (in cations, $3d$ drops lower in energy than $4s$).\n\n- $\\text{Cr}^{3+}$: $[\\text{Ar}]\\,3d^3$ ($3$ unpaired $e^-$)\n- $\\text{Mn}^{2+}$: $[\\text{Ar}]\\,3d^5$ ($5$ unpaired $e^-$)\n- $\\text{Fe}^{2+}$: $[\\text{Ar}]\\,3d^6$ ($4$ unpaired $e^-$)\n- $\\text{Fe}^{3+}$: $[\\text{Ar}]\\,3d^5$ ($5$ unpaired $e^-$)\n- $\\text{Cu}^{2+}$: $[\\text{Ar}]\\,3d^9$ ($1$ unpaired $e^-$)\n\n(Shortcut: for any $\\text{M}^{2+}$ ion of the $3d$ series with atomic number $Z$, number of $3d$ electrons $= Z - 20$!)'
  },
  {
    id: 'chem-dfblock-04',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'Concept',
    front: 'Explain the density trend across the $3d$ series and why $5d$ metals (like $\\text{Os}, \\text{Ir}, \\text{Pt}$) have nearly DOUBLE the density of $4d$ metals.',
    back: '- **Across $3d$ series**: Density increases steadily from $\\text{Sc}$ ($3.4\\text{ g/cm}^3$) to $\\text{Cu}$ ($8.9\\text{ g/cm}^3$) as atomic mass increases while atomic radius decreases/stays nearly flat (slight drop at $\\text{Zn}$ due to larger radius).\n- **$5d$ vs $4d$ density jump**: Due to **lanthanoid contraction**, $5d$ elements have nearly the **same atomic radius (volume)** as $4d$ elements directly above them, while their atomic mass is almost **double** $\\Rightarrow$ density nearly doubles ($\\text{Os} \\approx 22.6\\text{ g/cm}^3$ is the densest element!).'
  },
  {
    id: 'chem-dfblock-05',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'JEE Trap',
    front: 'Explain the Melting Point and Enthalpy of Atomization ($\\Delta_a H^\\circ$) curve of $d$-block metals: where are the peaks, the anomalous DIP, and the minima?',
    back: 'Metallic bonding strength depends on the number of **unpaired $(n-1)d$ electrons** available for interatomic covalent + metallic bonding:\n- **Peaks**: Group 6 (**$\\text{Cr}, \\text{Mo}, \\text{W}$**; $d^5 s^1$ has $6$ unpaired $e^-$; $\\text{W}$ has the highest MP of any metal, $3422^\\circ\\text{C}$!).\n- **Anomalous DIP**: **$\\text{Mn}$** ($3d^5 4s^2$) and **$\\text{Tc}$** ($4d^5 5s^2$) show a sharp drop in MP & $\\Delta_a H^\\circ$ because their tightly held half-filled $d^5$ subshell resists delocalization into metallic bonds.\n- **Minima**: Group 12 (**$\\text{Zn}, \\text{Cd}, \\text{Hg}$**) have $0$ unpaired $d$-electrons $\\Rightarrow$ lowest $\\Delta_a H^\\circ$ and lowest MP ($\\text{Hg}$ is liquid!).'
  },
  {
    id: 'chem-dfblock-06',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'NCERT Fact',
    front: 'Summarize the Oxidation State range across the $3d$ series. Which $3d$ metals show ONLY ONE oxidation state, and which metals show the maximum OS in $3d$ and in the entire periodic table?',
    back: 'Variable OS arises because $(n-1)d$ and $ns$ orbitals have very close energies.\n- **Single OS only**:\n  - **$\\text{Sc}$**: ONLY **$+3$** (never $+2$!)\n  - **$\\text{Zn}$**: ONLY **$+2$**\n- **Maximum OS in $3d$ series**: **$\\text{Mn}$ ($+7$)**, e.g. $\\text{KMnO}_4, \\text{Mn}_2\\text{O}_7$ (shows all OS from $+2$ to $+7$, maximum number of OS in $3d$!).\n- **Maximum OS in entire $d$-block**: **$\\text{Os}$ ($+8$)** and **$\\text{Ru}$ ($+8$)** in $\\text{OsO}_4, \\text{RuO}_4$.\n- **Down a $d$-block group**: **Higher** oxidation states become MORE stable (opposite to $p$-block! e.g., $\\text{MoO}_3, \\text{WO}_3$ are NOT strong oxidants like $\\text{CrO}_3$).'
  },
  {
    id: 'chem-dfblock-07',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'JEE Trap',
    front: 'Why does **Oxygen** stabilize HIGHER oxidation states of transition metals than **Fluorine** (e.g., $\\text{Mn}_2\\text{O}_7$ is $+7$, whereas highest fluoride is $\\text{MnF}_4$)?',
    back: 'Although Fluorine is more electronegative than Oxygen:\n- Fluorine can form only **single $\\sigma$-bonds**, so reaching $+7$ would require crowding $7$ fluorine atoms around small $\\text{Mn}$ (sterically impossible).\n- Oxygen can form **multiple ($p\\pi-d\\pi$) bonds** ($\\text{M}=\\text{O}$), stabilizing $+7$ with just $4$ ligands around each $\\text{Mn}$ in $\\text{O}_3\\text{Mn}-\\text{O}-\\text{MnO}_3$ (and $+8$ in $\\text{OsO}_4$ vs $\\text{OsF}_6$)! Note: $\\text{MnO}_3\\text{F}$ also has $+7$.'
  },
  {
    id: 'chem-dfblock-08',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'JEE Trap',
    front: 'In the $3d$ series, which metal is the ONLY one with a **POSITIVE** standard reduction potential $E^\\circ(\\text{M}^{2+}/\\text{M})$, and why?',
    back: 'Only **Copper ($\\text{Cu}$)** has a positive value:\n$$E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0.34\\text{ V}$$\n(All other $3d$ metals from $\\text{Ti}$ to $\\text{Zn}$ have negative $E^\\circ(\\text{M}^{2+}/\\text{M})$, meaning they liberate $\\text{H}_2$ from dilute acids, whereas **$\\text{Cu}$ cannot liberate $\\text{H}_2$ from dil. $\\text{HCl}/\\text{H}_2\\text{SO}_4$**!)\n\n**Reason**: The high energy required for atomization ($\\Delta_a H$) + ionization ($IE_1 + IE_2$) of $\\text{Cu}$ is **NOT balanced** by the hydration enthalpy ($\\Delta_{\\text{hyd}}H$) of $\\text{Cu}^{2+}$.'
  },
  {
    id: 'chem-dfblock-09',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'NCERT Fact',
    front: 'Why are the $E^\\circ(\\text{M}^{2+}/\\text{M})$ values for $\\text{Mn}$ ($-1.18\\text{ V}$), $\\text{Zn}$ ($-0.76\\text{ V}$), and $\\text{Ni}$ ($-0.25\\text{ V}$) MORE negative than the general trend across the $3d$ series?',
    back: 'Although $E^\\circ(\\text{M}^{2+}/\\text{M})$ generally becomes less negative across $3d$ (as $IE_1 + IE_2$ increases), three metals dip lower (more negative):\n- **$\\text{Mn}^{2+}$**: Extra stability of half-filled **$3d^5$** configuration.\n- **$\\text{Zn}^{2+}$**: Extra stability of completely filled **$3d^{10}$** configuration.\n- **$\\text{Ni}^{2+}$ (JEE Trap!)**: NOT due to $d^5/d^{10}$, but due to its **exceptionally high negative hydration enthalpy ($\\Delta_{\\text{hyd}}H$)**!'
  },
  {
    id: 'chem-dfblock-10',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'JEE Trap',
    front: 'Explain the $E^\\circ(\\text{M}^{3+}/\\text{M}^{2+})$ values: why is $\\text{Cr}^{2+}$ strongly **REDUCING** ($-0.41\\text{ V}$) while $\\text{Mn}^{3+}$ ($+1.57\\text{ V}$) and $\\text{Co}^{3+}$ ($+1.97\\text{ V}$) are strongly **OXIDIZING**?',
    back: '- **$\\text{Cr}^{2+} \\to \\text{Cr}^{3+}$ ($E^\\circ = -0.41\\text{ V}$)**: Changes $d^4 \\to d^3$, achieving a **half-filled $t_{2g}^3$** octahedral crystal-field configuration in water $\\Rightarrow$ $\\text{Cr}^{2+}$ is a strong reducing agent (even liberates $\\text{H}_2$ from dilute acids!).\n- **$\\text{Mn}^{3+} \\to \\text{Mn}^{2+}$ ($E^\\circ = +1.57\\text{ V}$)**: Changes $d^4 \\to d^5$, gaining stable **half-filled $3d^5$** $\\Rightarrow$ $\\text{Mn}^{3+}$ is a very strong oxidizing agent.\n- **$\\text{Fe}^{3+} / \\text{Fe}^{2+}$ ($+0.77\\text{ V}$)**: Comparatively low because $\\text{Fe}^{3+}$ already has stable $3d^5$ (so $\\text{Fe}^{2+}$ is easily oxidized to $\\text{Fe}^{3+}$; $\\text{Fe}^{3+}$ is a mild oxidant).\n- **$\\text{V}^{2+}$ ($E^\\circ(\\text{V}^{3+}/\\text{V}^{2+}) = -0.26\\text{ V}$)**: Also a good reducing agent (hydrates strongly as $\\text{V}^{3+}$).'
  },
  {
    id: 'chem-dfblock-11',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'Reaction',
    front: 'Why is $\\text{Cu}^+$ unstable in aqueous solution and undergoes disproportionation, even though $\\text{Cu}^+$ has a stable $3d^{10}$ configuration?',
    back: '$$2\\text{Cu}^+(aq) \\rightarrow \\text{Cu}^{2+}(aq) + \\text{Cu}(s)$$\n($E^\\circ_{\\text{cell}} = E^\\circ(\\text{Cu}^+/\\text{Cu}) - E^\\circ(\\text{Cu}^{2+}/\\text{Cu}^+) = 0.52 - 0.15 = +0.37\\text{ V} > 0$).\n\n**Reason**: The much **more negative hydration enthalpy ($\\Delta_{\\text{hyd}}H$)** of the smaller, doubly charged $\\text{Cu}^{2+}$ ion MORE than compensates for the high second ionization enthalpy ($IE_2$) of copper!\n(In solid/insoluble form without water, $\\text{CuCl}, \\text{Cu}_2\\text{O}, \\text{Cu}_2\\text{I}_2$ are completely stable.)'
  },
  {
    id: 'chem-dfblock-12',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'Formula',
    front: 'Write the spin-only magnetic moment formula ($\\mu$) for $3d$ transition metal ions and give the exact values for $n = 1$ to $5$ unpaired electrons.',
    back: '$$\\mu = \\sqrt{n(n + 2)}\\ \\text{BM (Bohr Magneton)}$$\n(Orbital angular momentum is quenched by ligand fields in $3d$ ions.)\n\n**Quick Memorization Shortcut** (integer part equals $n$!):\n- $n = 0$: $0\\text{ BM}$ (diamagnetic)\n- $n = 1$: $\\sqrt{3} = \\mathbf{1.73\\text{ BM}}$ ($\\text{Ti}^{3+}, \\text{Cu}^{2+}$)\n- $n = 2$: $\\sqrt{8} = \\mathbf{2.84\\text{ BM}}$ ($\\text{V}^{3+}, \\text{Ni}^{2+}$)\n- $n = 3$: $\\sqrt{15} = \\mathbf{3.87\\text{ BM}}$ ($\\text{Cr}^{3+}, \\text{Co}^{2+}$)\n- $n = 4$: $\\sqrt{24} = \\mathbf{4.90\\text{ BM}}$ ($\\text{Cr}^{2+}, \\text{Fe}^{2+}$)\n- $n = 5$: $\\sqrt{35} = \\mathbf{5.92\\text{ BM}}$ ($\\text{Mn}^{2+}, \\text{Fe}^{3+}$ — maximum in $3d$!).'
  },
  {
    id: 'chem-dfblock-13',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'Concept',
    front: 'Why are most transition metal ions colored in aqueous solution? List the **COLORLESS** $3d$-block ions and key NCERT aqueous ion colors.',
    back: 'Color arises from **$d-d$ electronic transitions** (absorbing visible light to excite an electron from lower to higher split $d$-orbitals), requiring $d^1\\text{--}d^9$ configuration.\n\n- **Colorless ions ($d^0$ or $d^{10}$)**: $\\text{Sc}^{3+}\\ (d^0),\\ \\text{Ti}^{4+}\\ (d^0),\\ \\text{V}^{5+}\\ (d^0),\\ \\text{Cu}^+\\ (d^{10}),\\ \\text{Zn}^{2+}\\ (d^{10})$.\n- **Key NCERT aqueous colors**:\n  - $\\text{Ti}^{3+}\\ (d^1)$: purple\n  - $\\text{Cr}^{3+}\\ (d^3)$: violet/green\n  - $\\text{Mn}^{2+}\\ (d^5)$: very pale pink (spin-forbidden!)\n  - $\\text{Fe}^{2+}\\ (d^6)$: pale green; $\\text{Fe}^{3+}\\ (d^5)$: yellow\n  - $\\text{Co}^{2+}\\ (d^7)$: pink; $\\text{Ni}^{2+}\\ (d^8)$: green; $\\text{Cu}^{2+}\\ (d^9)$: blue.'
  },
  {
    id: 'chem-dfblock-14',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'JEE Trap',
    front: 'Why are $\\text{MnO}_4^-$ (intense purple), $\\text{Cr}_2\\text{O}_7^{2-}$ (orange), and $\\text{CrO}_4^{2-}$ (yellow) intensely colored even though their central metals have a **$d^0$** configuration?',
    back: 'They have ZERO $d$-electrons, so **$d-d$ transitions are IMPOSSIBLE**!\n\nTheir intense color arises from **Ligand-to-Metal Charge Transfer (LMCT)**: an electron is momentarily transferred from a filled $2p$ orbital of the $\\text{O}^{2-}$ ligand to an empty $3d$ orbital of the highly oxidized metal ($\\text{Mn}^{7+}$ or $\\text{Cr}^{6+}$).\n(LMCT transitions are fully spin- and Laporte-allowed, making them $1000\\times$ more intense than $d-d$ colors!)'
  },
  {
    id: 'chem-dfblock-15',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'NCERT Fact',
    front: 'Why are transition metals effective catalysts? Match these 5 NCERT industrial catalysts with their processes.',
    back: 'Reasons: (1) ability to adopt **multiple oxidation states** and form low-activation-energy intermediates, and (2) availability of vacant $d$-orbitals / large **surface area** to adsorb reactants.\n\n- **$\\text{V}_2\\text{O}_5$**: Contact process ($2\\text{SO}_2 + \\text{O}_2 \\to 2\\text{SO}_3$)\n- **Finely divided $\\text{Fe}$** (with $\\text{Mo}$ promoter): Haber process ($\\text{NH}_3$)\n- **$\\text{Ni} / \\text{Pd} / \\text{Pt}$**: Hydrogenation of fats/alkenes\n- **$\\text{TiCl}_4 + \\text{Al(C}_2\\text{H}_5)_3$ (Ziegler-Natta)**: Polymerization of ethene to HDPE\n- **$\\text{Fe}^{3+}$**: Homogeneous catalyst for $2\\text{I}^- + \\text{S}_2\\text{O}_8^{2-} \\to \\text{I}_2 + 2\\text{SO}_4^{2-}$ ($\\text{Fe}^{3+} \\leftrightarrow \\text{Fe}^{2+}$).'
  },
  {
    id: 'chem-dfblock-16',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'NCERT Fact',
    front: 'What are Interstitial Compounds of transition metals? Give 4 examples and list their 4 characteristic properties.',
    back: 'Formed when small non-metal atoms ($\\text{H}, \\text{C}, \\text{N}, \\text{B}$) get trapped inside the **interstitial voids** of transition metal crystal lattices.\nExamples (usually **non-stoichiometric**): $\\text{TiC},\\ \\text{Mn}_4\\text{N},\\ \\text{Fe}_3\\text{H},\\ \\text{VH}_{0.56},\\ \\text{TiH}_{1.7}$.\n\n**4 Key Properties (NCERT)**:\n1. **Much higher melting points** than pure metals.\n2. **Extremely hard** (some borides approach diamond).\n3. **Retain metallic conductivity**.\n4. **Chemically inert**.'
  },
  {
    id: 'chem-dfblock-17',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'NCERT Fact',
    front: 'Why do transition metals readily form substitutional alloys? Recall the compositions of Brass, Bronze, German Silver, and Stainless Steel.',
    back: 'Condition: Similar atomic radii (within **$\\sim 15\\%$** of each other) and similar crystal structures allow atoms of one metal to replace another in the lattice.\n\n- **Brass**: $\\text{Cu} + \\text{Zn}$\n- **Bronze**: $\\text{Cu} + \\text{Sn}$ (Tin)\n- **German Silver (JEE Trap!)**: $\\text{Cu} + \\text{Zn} + \\text{Ni}$ (**ZERO Silver $\\text{Ag}$!**)\n- **Gun Metal**: $\\text{Cu} + \\text{Sn} + \\text{Zn}$\n- **Stainless Steel**: $\\text{Fe} + \\text{Cr} + \\text{Ni}$ ($+ \\text{C}$).'
  },
  {
    id: 'chem-dfblock-18',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'Concept',
    front: 'Classify the oxides of Chromium ($\\text{CrO}, \\text{Cr}_2\\text{O}_3, \\text{CrO}_3$), Manganese ($\\text{MnO}, \\text{MnO}_2, \\text{Mn}_2\\text{O}_7$), and Vanadium ($\\text{V}_2\\text{O}_3, \\text{V}_2\\text{O}_4, \\text{V}_2\\text{O}_5$) by acid-base nature.',
    back: 'As oxidation state increases, ionic character decreases and **acidic character increases**:\n- **Chromium**: $\\text{CrO}$ ($+2$, basic) $<$ $\\text{Cr}_2\\text{O}_3$ ($+3$, **amphoteric**) $<$ $\\text{CrO}_3$ ($+6$, acidic $\\to \\text{H}_2\\text{CrO}_4$).\n- **Manganese**: $\\text{MnO}$ ($+2$, basic) $<$ $\\text{MnO}_2$ ($+4$, **amphoteric**) $<$ $\\text{Mn}_2\\text{O}_7$ ($+7$, strongly acidic covalent green oil $\\to \\text{HMnO}_4$).\n- **Vanadium**: $\\text{V}_2\\text{O}_3$ (basic) $<$ $\\text{V}_2\\text{O}_4$ (less basic/amphoteric) $<$ $\\text{V}_2\\text{O}_5$ (**amphoteric**, though mainly acidic!).'
  },
  {
    id: 'chem-dfblock-19',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'Reaction',
    front: 'Write the three industrial steps to prepare Potassium Dichromate ($\\text{K}_2\\text{Cr}_2\\text{O}_7$) from Chromite ore ($\\text{FeCr}_2\\text{O}_4$). Why is $\\text{K}_2\\text{Cr}_2\\text{O}_7$ preferred over $\\text{Na}_2\\text{Cr}_2\\text{O}_7$ as a primary standard?',
    back: '1. **Roasting with $\\text{Na}_2\\text{CO}_3$ in free access of air**:\n   $$4\\text{FeCr}_2\\text{O}_4 + 8\\text{Na}_2\\text{CO}_3 + 7\\text{O}_2 \\rightarrow 8\\text{Na}_2\\text{CrO}_4\\text{ (yellow)} + 2\\text{Fe}_2\\text{O}_3 + 8\\text{CO}_2$$\n2. **Acidification with $\\text{H}_2\\text{SO}_4$**:\n   $$2\\text{Na}_2\\text{CrO}_4 + 2\\text{H}^+ \\rightarrow \\text{Na}_2\\text{Cr}_2\\text{O}_7\\text{ (orange)} + 2\\text{Na}^+ + \\text{H}_2\\text{O}$$\n3. **Treatment with $\\text{KCl}$**:\n   $$\\text{Na}_2\\text{Cr}_2\\text{O}_7 + 2\\text{KCl} \\rightarrow \\text{K}_2\\text{Cr}_2\\text{O}_7\\downarrow + 2\\text{NaCl}$$\n\n**Primary standard reason**: $\\text{Na}_2\\text{Cr}_2\\text{O}_7$ is more soluble and **deliquescent (hygroscopic)**, whereas **$\\text{K}_2\\text{Cr}_2\\text{O}_7$** is less soluble, non-hygroscopic, and crystallizes pure.'
  },
  {
    id: 'chem-dfblock-20',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'Concept',
    front: 'Write the pH-dependent Chromate–Dichromate equilibrium and compare the structures and equivalent $\\text{Cr}-\\text{O}$ bond counts of $\\text{CrO}_4^{2-}$ and $\\text{Cr}_2\\text{O}_7^{2-}$.',
    back: '$$2\\text{CrO}_4^{2-}\\text{ (yellow, pH > 7)} + 2\\text{H}^+ \\rightleftharpoons \\text{Cr}_2\\text{O}_7^{2-}\\text{ (orange, pH < 7)} + \\text{H}_2\\text{O}$$\n(Non-redox equilibrium: OS of Cr $= +6$ in both!)\n\n- **$\\text{CrO}_4^{2-}$**: Tetrahedral; all **$4$ $\\text{Cr}-\\text{O}$ bonds equivalent** ($163\\text{ pm}$).\n- **$\\text{Cr}_2\\text{O}_7^{2-}$**: Two corner-sharing tetrahedra joined by a $\\text{Cr}-\\text{O}-\\text{Cr}$ bridge (**angle $= 126^\\circ$**):\n  - **$6$ equivalent terminal $\\text{Cr}-\\text{O}$ bonds** (shorter, $163\\text{ pm}$, partial double-bond character).\n  - **$2$ equivalent bridging $\\text{Cr}-\\text{O}$ bonds** (longer, $179\\text{ pm}$).'
  },
  {
    id: 'chem-dfblock-21',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'Reaction',
    front: 'Write the half-reaction and $n$-factor of acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$, and list its products with $\\text{I}^-, \\text{Fe}^{2+}, \\text{H}_2\\text{S}, \\text{Sn}^{2+},$ and $\\text{SO}_3^{2-}$.',
    back: 'Half-reaction in acidic medium (**$n$-factor $= 6$**, orange $\\to$ green):\n$$\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6e^- \\rightarrow 2\\text{Cr}^{3+} + 7\\text{H}_2\\text{O} \\quad (E^\\circ = +1.33\\text{ V})$$\n\nOxidations ($1\\text{ mol }\\text{Cr}_2\\text{O}_7^{2-}$ oxidizes):\n- $6\\text{I}^- \\rightarrow 3\\text{I}_2$\n- $6\\text{Fe}^{2+} \\rightarrow 6\\text{Fe}^{3+}$\n- $3\\text{H}_2\\text{S} \\rightarrow 3\\text{S}\\downarrow + 6\\text{H}^+$\n- $3\\text{Sn}^{2+} \\rightarrow 3\\text{Sn}^{4+}$\n- $3\\text{SO}_3^{2-} \\rightarrow 3\\text{SO}_4^{2-}$ (also $\\text{SO}_2 \\to \\text{SO}_4^{2-}$).'
  },
  {
    id: 'chem-dfblock-22',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'JEE Trap',
    front: 'What happens when acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ reacts with $\\text{H}_2\\text{O}_2$? Give the structure, oxidation state of $\\text{Cr}$, and peroxy bond count of $\\text{CrO}_5$.',
    back: '$$\\text{Cr}_2\\text{O}_7^{2-} + 2\\text{H}^+ + 4\\text{H}_2\\text{O}_2 \\rightarrow 2\\mathbf{\\text{CrO}_5}\\text{ (deep blue)} + 5\\text{H}_2\\text{O}$$\n- **Structure of $\\text{CrO}_5$**: **Butterfly structure** — $1$ oxo ($\\text{Cr}=\\text{O}$) + **$2$ peroxy ($-\\text{O}-\\text{O}-$) rings** attached to $\\text{Cr}$.\n- **Oxidation state of $\\text{Cr}$**: **$+6$** (NOT $+10$! $1(-2) + 4(-1) + x = 0 \\Rightarrow x = +6$).\n- **Stability**: Deep blue color is stabilized in **ether/amyl alcohol** (or pyridine); in water it rapidly decomposes to green $\\text{Cr}^{3+} + \\text{O}_2$.'
  },
  {
    id: 'chem-dfblock-23',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'Reaction',
    front: 'Write the industrial preparation of Potassium Permanganate ($\\text{KMnO}_4$) from Pyrolusite ore ($\\text{MnO}_2$) and the laboratory oxidation of $\\text{Mn}^{2+}$ by peroxodisulfate.',
    back: '**Industrial (2 steps)**:\n1. Fuse $\\text{MnO}_2$ with $\\text{KOH}$ and $\\text{O}_2$ (or $\\text{KNO}_3$):\n   $$2\\text{MnO}_2 + 4\\text{KOH} + \\text{O}_2 \\rightarrow 2\\mathbf{\\text{K}_2\\text{MnO}_4}\\text{ (dark green)} + 2\\text{H}_2\\text{O}$$\n2. Disproportionation in neutral/acidic medium (or electrolytic oxidation in alkaline solution):\n   $$3\\text{MnO}_4^{2-} + 4\\text{H}^+ \\rightarrow 2\\mathbf{\\text{MnO}_4^-}\\text{ (purple)} + \\text{MnO}_2 + 2\\text{H}_2\\text{O}$$\n\n**Lab oxidation of $\\text{Mn}^{2+}$ by $\\text{S}_2\\text{O}_8^{2-}$**:\n$$2\\text{Mn}^{2+} + 5\\text{S}_2\\text{O}_8^{2-} + 8\\text{H}_2\\text{O} \\rightarrow 2\\text{MnO}_4^- + 10\\text{SO}_4^{2-} + 16\\text{H}^+$$'
  },
  {
    id: 'chem-dfblock-24',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'NCERT Fact',
    front: 'Compare Manganate ($\\text{MnO}_4^{2-}$) vs Permanganate ($\\text{MnO}_4^-$) ions in geometry, color, and magnetism. What happens when solid $\\text{KMnO}_4$ is heated at $513\\text{ K}$?',
    back: '- **Manganate ($\\text{MnO}_4^{2-}$)**: $\\text{Mn}(+6) = 3d^1$, tetrahedral ($d^3s$), **dark green**, **paramagnetic** ($1$ unpaired $e^-$, $\\mu = 1.73\\text{ BM}$).\n- **Permanganate ($\\text{MnO}_4^-$)**: $\\text{Mn}(+7) = 3d^0$, tetrahedral ($d^3s$), **dark purple**, **diamagnetic** (weakly temperature-independent paramagnetic).\n\n**Thermal decomposition at $513\\text{ K}$**:\n$$2\\text{KMnO}_4 \\xrightarrow{513\\text{ K}} \\text{K}_2\\text{MnO}_4 + \\text{MnO}_2 + \\text{O}_2\\uparrow$$'
  },
  {
    id: 'chem-dfblock-25',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'Formula',
    front: 'State the reduction products and **$n$-factors** (equivalent weights) of $\\text{KMnO}_4$ in **acidic**, **neutral/faintly alkaline**, and **strongly alkaline** media.',
    back: '- **Acidic medium** ($\\text{pH} < 7$): $\\text{MnO}_4^- + 8\\text{H}^+ + 5e^- \\to \\mathbf{\\text{Mn}^{2+}} + 4\\text{H}_2\\text{O}$ $\\Rightarrow$ **$n = 5$**, $E = M/5$.\n- **Neutral / faintly alkaline**: $\\text{MnO}_4^- + 2\\text{H}_2\\text{O} + 3e^- \\to \\mathbf{\\text{MnO}_2}\\downarrow + 4\\text{OH}^-$ $\\Rightarrow$ **$n = 3$**, $E = M/3$.\n- **Strongly alkaline**: $\\text{MnO}_4^- + e^- \\to \\mathbf{\\text{MnO}_4^{2-}}$ (green) $\\Rightarrow$ **$n = 1$**, $E = M/1$.\n\nMnemonic: **A-N-B = 5-3-1**!'
  },
  {
    id: 'chem-dfblock-26',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'Reaction',
    front: 'List the oxidizing reactions of **acidified $\\text{KMnO}_4$**, and explain why **$\\text{HCl}$ is NEVER used** to acidify $\\text{KMnO}_4$ titrations.',
    back: 'Acidified $\\text{KMnO}_4$ ($\\text{MnO}_4^- \\to \\text{Mn}^{2+}$) oxidizes:\n- $\\text{C}_2\\text{O}_4^{2-} \\to 2\\text{CO}_2$ ($2\\text{MnO}_4^- : 5\\text{C}_2\\text{O}_4^{2-}$)\n- $\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$ ($1:5$)\n- $2\\text{I}^- \\to \\mathbf{\\text{I}_2}$ ($2\\text{MnO}_4^- : 10\\text{I}^-$)\n- $\\text{NO}_2^- \\to \\text{NO}_3^-$, $\\text{SO}_3^{2-} \\to \\text{SO}_4^{2-}$, $\\text{S}^{2-} \\to \\text{S}$, $\\text{H}_2\\text{O}_2 \\to \\text{O}_2$.\n\n**Why NOT $\\text{HCl}$?**: $\\text{KMnO}_4$ oxidizes $\\text{Cl}^-$ to **$\\text{Cl}_2$ gas** ($E^\\circ_{\\text{MnO}_4^-/\\text{Mn}^{2+}} = 1.51\\text{ V} > E^\\circ_{\\text{Cl}_2/\\text{Cl}^-} = 1.36\\text{ V}$), consuming extra $\\text{KMnO}_4$! Always acidify with **dilute $\\text{H}_2\\text{SO}_4$**.'
  },
  {
    id: 'chem-dfblock-27',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'JEE Trap',
    front: 'What are the products when **neutral or faintly alkaline $\\text{KMnO}_4$** reacts with (a) $\\text{I}^-$, (b) $\\text{S}_2\\text{O}_3^{2-}$, and (c) $\\text{Mn}^{2+}$?',
    back: 'Classic JEE Main favorite trap (different from acidic medium!):\n1. **With $\\text{I}^-$**: Oxidizes $\\text{I}^-$ all the way to **Iodate ($\\text{IO}_3^-$)**, NOT $\\text{I}_2$!\n   $$2\\text{MnO}_4^- + \\text{H}_2\\text{O} + \\text{I}^- \\rightarrow 2\\text{MnO}_2 + 2\\text{OH}^- + \\mathbf{\\text{IO}_3^-}$$\n2. **With Thiosulfate ($\\text{S}_2\\text{O}_3^{2-}$)**: Oxidizes almost quantitatively to **Sulfate ($\\text{SO}_4^{2-}$)**!\n   $$8\\text{MnO}_4^- + 3\\text{S}_2\\text{O}_3^{2-} + \\text{H}_2\\text{O} \\rightarrow 8\\text{MnO}_2 + 6\\mathbf{\\text{SO}_4^{2-}} + 2\\text{OH}^-$$\n3. **With $\\text{Mn}^{2+}$** (catalyzed by $\\text{ZnSO}_4/\\text{ZnO}$): Comproportionates to **$\\text{MnO}_2$**:\n   $$2\\text{MnO}_4^- + 3\\text{Mn}^{2+} + 2\\text{H}_2\\text{O} \\rightarrow 5\\mathbf{\\text{MnO}_2} + 4\\text{H}^+$$'
  },
  {
    id: 'chem-dfblock-28',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'NCERT Fact',
    front: 'What is the general electronic configuration of Lanthanoids ($Z = 58\\text{ Ce}$ to $71\\text{ Lu}$)? Which ONLY **three** lanthanoids have a $5d^1$ electron in their ground state?',
    back: 'General configuration: $[\\text{Xe}]\\,4f^{1\\text{--}14} 5d^{0\\text{--}1} 6s^2$.\n\n**ONLY 3 Lanthanoids have $5d^1$ in ground state** (memorize: **Ce, Gd, Lu**):\n- **$\\text{Ce}\\ (58)$**: $[\\text{Xe}]\\,4f^1 5d^1 6s^2$\n- **$\\text{Gd}\\ (64)$**: $[\\text{Xe}]\\,4f^7 5d^1 6s^2$ (half-filled $4f^7$ stability!)\n- **$\\text{Lu}\\ (71)$**: $[\\text{Xe}]\\,4f^{14} 5d^1 6s^2$ (completely filled $4f^{14}$!)\n\nAll other $11$ lanthanoids have **$5d^0$** (e.g., $\\text{Eu}\\ (63): 4f^7 5d^0 6s^2$, $\\text{Yb}\\ (70): 4f^{14} 5d^0 6s^2$).'
  },
  {
    id: 'chem-dfblock-29',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'JEE Trap',
    front: 'What is the most common oxidation state of Lanthanoids? Identify the key $+4$ (oxidizing) and $+2$ (reducing) lanthanoid ions and their $4f$ configurations.',
    back: '- Most common and stable oxidation state of ALL lanthanoids: **$+3$**.\n- **Important $+4$ ions (STRONG OXIDIZING AGENTS $\\to +3$)**:\n  - **$\\text{Ce}^{4+}$**: $[\\text{Xe}]\\,4f^0$ ($E^\\circ(\\text{Ce}^{4+}/\\text{Ce}^{3+}) = +1.74\\text{ V}$; used in volumetric analysis, slowly oxidizes water).\n  - **$\\text{Tb}^{4+}$**: $[\\text{Xe}]\\,4f^7$ (half-filled $4f^7$).\n- **Important $+2$ ions (STRONG REDUCING AGENTS $\\to +3$)**:\n  - **$\\text{Eu}^{2+}$**: $[\\text{Xe}]\\,4f^7$ (half-filled $4f^7$).\n  - **$\\text{Yb}^{2+}$**: $[\\text{Xe}]\\,4f^{14}$ (completely filled $4f^{14}$).\n  (Also $\\text{Sm}^{2+}$ and $\\text{Tm}^{2+}$ show $+2$, and $\\text{Pr}, \\text{Nd}, \\text{Dy}$ show $+4$ only in oxides $\\text{MO}_2$.)'
  },
  {
    id: 'chem-dfblock-30',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'Concept',
    front: 'Define Lanthanoid Contraction and list its **four** major chemical consequences tested in JEE Main.',
    back: '**Lanthanoid Contraction**: Steady, cumulative decrease in atomic and $\\text{M}^{3+}$ ionic radii from $\\text{La}^{3+}$ ($106\\text{ pm}$) to $\\text{Lu}^{3+}$ ($85\\text{ pm}$) due to poor shielding of nuclear charge by $4f$ electrons.\n\n**4 Key Consequences**:\n1. **$4d$ and $5d$ pairs have nearly identical radii & chemistry**: $\\text{Zr} \\approx \\text{Hf}$, $\\text{Nb} \\approx \\text{Ta}$, $\\text{Mo} \\approx \\text{W}$.\n2. **Basicity of hydroxides DECREASES** from $\\text{La(OH)}_3$ (most basic) to $\\text{Lu(OH)}_3$ (least basic), because smaller $\\text{Lu}^{3+}$ increases covalent character (Fajan\'s rule).\n3. **Difficulty in separating lanthanoids** (almost identical sizes $\\Rightarrow$ require ion-exchange).\n4. **High density & higher $IE_1$ of $5d$ metals** (and $\\text{Tl} > \\text{In}$, $\\text{Pb} > \\text{Sn}$).'
  },
  {
    id: 'chem-dfblock-31',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'NCERT Fact',
    front: 'What is **Mischmetal** (composition & use), which lanthanoid is **radioactive**, and what are the general reactions of lanthanoids ($\\text{Ln}$) with $\\text{H}_2\\text{O}, \\text{C}, \\text{N}_2,$ and acids?',
    back: '- **Mischmetal**: Alloy of **$\\sim 95\\%$ lanthanoid metal $+ \\sim 5\\%$ iron** + traces of $\\text{S}, \\text{C}, \\text{Ca}, \\text{Al}$. Used in **$\\text{Mg}$-based alloy** to make bullets, shell, and **lighter flints**.\n- **Only radioactive lanthanoid**: **Promethium ($\\text{Pm}, Z = 61$)**.\n- **General reactions of $\\text{Ln}$**:\n  - With acids & hot $\\text{H}_2\\text{O}$: liberate $\\text{H}_2$ ($\\to \\text{Ln(OH)}_3$).\n  - With $\\text{C}$ ($2773\\text{ K}$): $\\text{LnC}_2$ (and $\\text{Ln}_3\\text{C}, \\text{Ln}_2\\text{C}_3$).\n  - With $\\text{N}_2$ ($\\Delta$): $\\text{LnN}$; with $\\text{O}_2$: $\\text{Ln}_2\\text{O}_3$; with $\\text{S}$: $\\text{Ln}_2\\text{S}_3$.'
  },
  {
    id: 'chem-dfblock-32',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'JEE Trap',
    front: 'Why are $\\text{La}^{3+}, \\text{Gd}^{3+},$ and $\\text{Lu}^{3+}$ colorless, and why does the spin-only formula $\\mu = \\sqrt{n(n+2)}$ FAIL for most lanthanoid ions?',
    back: '- **Color**: Arises from sharp **$f-f$ transitions**. $\\text{La}^{3+}\\ (4f^0)$ and $\\text{Lu}^{3+}\\ (4f^{14})$ have no unpaired $f$-electrons $\\Rightarrow$ colorless; **$\\text{Gd}^{3+}\\ (4f^7)$** is also colorless (all transitions are spin-forbidden, UV absorption). Ions with $4f^n$ and $4f^{14-n}$ generally show similar colors.\n- **Magnetic Moment Trap**: Because $4f$ orbitals are **deeply buried** (shielded by $5s^2 5p^6$), ligand fields cannot quench their **orbital angular momentum ($L$)**! Hence $\\mu = g\\sqrt{J(J+1)}$ must be used, NOT $\\sqrt{n(n+2)}$ — except for $\\text{Gd}^{3+}$ ($4f^7, L=0$) and $\\text{Eu}^{2+}$ ($4f^7, L=0$)!'
  },
  {
    id: 'chem-dfblock-33',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'NCERT Fact',
    front: 'State the general electronic configuration, radioactivity, and oxidation state range of **Actinoids** ($Z = 90\\text{ Th}$ to $103\\text{ Lr}$). Why do actinoids show a much wider range of OS than lanthanoids?',
    back: '- **General config**: $[\\text{Rn}]\\,5f^{1\\text{--}14} 6d^{0\\text{--}1} 7s^2$ (Note: $\\text{Th}\\ (90)$ is $5f^0 6d^2 7s^2$ — NO $5f$ electron!).\n- **ALL actinoids are radioactive** (elements beyond $\\text{U}\\ (92)$ are synthetic transuranium elements).\n- **Oxidation states**: Common is $+3$, but ranges up to **$+7$** in **$\\text{Np}$ and $\\text{Pu}$** ($\\text{Th}: +4$, $\\text{Pa}: +5$, $\\text{U}: +6$, $\\text{Np/Pu}: +7$).\n- **Reason for wide OS**: The **$5f, 6d,$ and $7s$ subshells have comparable energies**, allowing electrons from all three to participate in bonding.'
  },
  {
    id: 'chem-dfblock-34',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'Concept',
    front: 'Compare **Actinoid Contraction** vs **Lanthanoid Contraction**: which is greater from element to element, and why?',
    back: '**Actinoid Contraction is GREATER** from element to element than Lanthanoid Contraction.\n\n**Reason**: **$5f$ orbitals are more diffuse and have EVEN POORER shielding** than $4f$ orbitals, causing a steeper increase in effective nuclear charge ($Z_{\\text{eff}}$) across the actinoid series.'
  },
  {
    id: 'chem-dfblock-35',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'Concept',
    front: 'List 4 key chemical differences between **Lanthanoids** and **Actinoids**.',
    back: '1. **Oxo-cations**: Actinoids readily form oxo-cations (e.g., $\\text{UO}_2^{2+},\\ \\text{PuO}_2^{2+},\\ \\text{UO}^+$); lanthanoids do **NOT**.\n2. **Oxidation states**: Lanthanoids show mainly $+3$ (plus $+2, +4$); actinoids show $+3$ up to **$+7$**.\n3. **Complex formation**: Actinoids have a **much greater tendency** to form complexes (higher charge & more exposed $5f$ orbitals).\n4. **Basicity & Radioactivity**: Actinoid compounds are more basic; ALL actinoids are radioactive (only $\\text{Pm}$ is radioactive among lanthanoids).'
  },
  {
    id: 'chem-dfblock-36',
    chapterId: 'chem-dfblock',
    subject: 'chemistry',
    chapter: 'd & f-Block Elements',
    tag: 'JEE Trap',
    front: 'Why does $\\text{CuI}_2$ NOT exist, and what happens when $\\text{CuSO}_4(aq)$ is treated with excess $\\text{KI}$? Also identify the metal oxidation states in $\\text{Fe}_3\\text{O}_4$.',
    back: '- **$\\text{Cu}^{2+} + \\text{I}^-$ reaction**: $\\text{Cu}^{2+}$ oxidizes $\\text{I}^-$ to $\\text{I}_2$ and is itself reduced to insoluble white $\\text{Cu}_2\\text{I}_2$ (hence $\\text{CuI}_2$ does NOT exist!):\n  $$2\\text{Cu}^{2+} + 4\\text{I}^- \\rightarrow \\mathbf{\\text{Cu}_2\\text{I}_2}\\downarrow\\text{ (white)} + \\mathbf{\\text{I}_2}\\text{ (brown)}$$\n  (Basis of iodometric titration of $\\text{Cu}^{2+}$! By contrast, $\\text{CuF}_2, \\text{CuCl}_2, \\text{CuBr}_2$ exist because $\\text{F}^-, \\text{Cl}^-, \\text{Br}^-$ are weaker reductants.)\n- **$\\text{Fe}_3\\text{O}_4$ (Magnetite)**: Mixed inverse-spinel oxide $\\text{FeO}\\cdot\\text{Fe}_2\\text{O}_3$ containing one $\\text{Fe}^{2+}$ and two $\\text{Fe}^{3+}$ ions.'
  },

  // ==================== 5. COORDINATION COMPOUNDS (36 cards) ====================
  {
    id: 'chem-coordination-01',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'Concept',
    front: 'Distinguish between **Primary Valency** and **Secondary Valency** in Werner\'s Coordination Theory. How many moles of $\\text{AgCl}$ precipitate per mole of $\\text{CoCl}_3\\cdot 6\\text{NH}_3$, $\\cdot 5\\text{NH}_3$, $\\cdot 4\\text{NH}_3$, and $\\cdot 3\\text{NH}_3$?',
    back: '- **Primary Valency**: **Ionizable**, satisfied by negative ions, equals **oxidation state** of metal, **non-directional**.\n- **Secondary Valency**: **Non-ionizable**, satisfied by neutral molecules or anions, equals **coordination number (CN)**, **directional** (decides geometry).\n\nMoles of $\\text{AgCl}$ precipitated with excess $\\text{AgNO}_3$ (ionic $\\text{Cl}^-$ outside bracket):\n- $[\\text{Co(NH}_3)_6]\\text{Cl}_3$ (yellow): **$3$ mol** ($4$ ions total)\n- $[\\text{Co(NH}_3)_5\\text{Cl}]\\text{Cl}_2$ (purple): **$2$ mol** ($3$ ions)\n- $[\\text{Co(NH}_3)_4\\text{Cl}_2]\\text{Cl}$ (green/violet): **$1$ mol** ($2$ ions)\n- $[\\text{Co(NH}_3)_3\\text{Cl}_3]$: **$0$ mol** (non-electrolyte!).'
  },
  {
    id: 'chem-coordination-02',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'Concept',
    front: 'Distinguish between **Double Salts** and **Coordination Complexes** with classic NCERT examples.',
    back: '- **Double Salts**: Stable only in solid state; dissociate **completely** into simple constituent ions in water and test positive for EVERY individual ion.\n  Examples: **Mohr\'s salt** $\\text{FeSO}_4\\cdot(\\text{NH}_4)_2\\text{SO}_4\\cdot 6\\text{H}_2\\text{O}$, **Carnallite** $\\text{KCl}\\cdot\\text{MgCl}_2\\cdot 6\\text{H}_2\\text{O}$, **Potash alum** $\\text{K}_2\\text{SO}_4\\cdot\\text{Al}_2(\\text{SO}_4)_3\\cdot 24\\text{H}_2\\text{O}$.\n- **Coordination Complexes**: Retain their complex ion identity in solution and do NOT give tests for tightly bound central ions/ligands.\n  Example: $\\text{K}_4[\\text{Fe(CN)}_6] \\rightarrow 4\\text{K}^+ + [\\text{Fe(CN)}_6]^{4-}$ (gives NO test for free $\\text{Fe}^{2+}$ or $\\text{CN}^-$!).'
  },
  {
    id: 'chem-coordination-03',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'NCERT Fact',
    front: 'Classify ligands by denticity (monodentate, bidentate, hexadentate, flexidentate) and describe the exact donor atoms of $\\text{EDTA}^{4-}$.',
    back: '- **Monodentate** ($1$ donor): $\\text{NH}_3, \\text{H}_2\\text{O}, \\text{Cl}^-, \\text{CN}^-, \\text{CO}, \\text{py}$.\n- **Bidentate** ($2$ donors): $\\text{en}$ ($\\text{H}_2\\text{NCH}_2\\text{CH}_2\\text{NH}_2$, neutral), $\\text{ox}^{2-}$ ($\\text{C}_2\\text{O}_4^{2-}$), $\\text{gly}^-$ (glycinato, unsymmetrical $\\text{N, O}$), $\\text{dmg}^-$ (dimethylglyoximato), $\\text{bipy}$, $\\text{phen}$.\n- **Hexadentate** ($6$ donors): **$\\text{EDTA}^{4-}$** (ethylenediaminetetraacetate) binds through **$2$ Nitrogen atoms + $4$ Oxygen atoms** (forms **$5$ five-membered chelate rings** with a metal ion!).\n- **Flexidentate**: Ligands whose denticity varies depending on the complex, e.g., $\\text{SO}_4^{2-}, \\text{CO}_3^{2-}, \\text{NO}_3^-, \\text{EDTA}^{4-}$ (can act as pentadentate/tetradentate too).'
  },
  {
    id: 'chem-coordination-04',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'Concept',
    front: 'What are **Ambidentate Ligands**? Give the four classic examples and the type of isomerism they produce.',
    back: 'An **ambidentate ligand** is a **unidentate** ligand that has TWO different donor atoms, but coordinates through only **ONE** atom at a time.\n\n**4 Key Examples**:\n1. $\\text{NO}_2^-$: through N (**nitrito-N / nitro**) vs through O (**nitrito-O**)\n2. $\\text{SCN}^-$: through S (**thiocyanato-S**) vs through N (**thiocyanato-N / isothiocyanato**)\n3. $\\text{CN}^-$: through C (**cyano**) vs through N (**isocyano**)\n4. $\\text{S}_2\\text{O}_3^{2-}$: through S vs O.\n\nThey give rise to **Linkage Isomerism**.'
  },
  {
    id: 'chem-coordination-05',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'Concept',
    front: 'What is the **Chelate Effect**, and what is its primary **thermodynamic** driving force?',
    back: 'Complexes containing **polydentate (chelating) ligands** (forming 5- or 6-membered rings with the metal) are dramatically MORE stable than analogous complexes with monodentate ligands (e.g., $[\\text{Ni(en)}_3]^{2+} \\gg [\\text{Ni(NH}_3)_6]^{2+}$).\n\n**Primary Thermodynamic Cause — ENTROPY ($\\Delta S^\\circ \\gg 0$)**:\n$$[\\text{Ni(H}_2\\text{O)}_6]^{2+} + 3\\,\\text{en} \\rightleftharpoons [\\text{Ni(en)}_3]^{2+} + 6\\,\\text{H}_2\\text{O}$$\n$4$ particles in solution become **$7$ particles** $\\Rightarrow$ large positive $\\Delta S^\\circ$ makes $\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ$ strongly negative!'
  },
  {
    id: 'chem-coordination-06',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'JEE Trap',
    front: 'How do you calculate Coordination Number (CN) for polydentate ligands? Also state the exact oxidation state of $\\text{Fe}$ in **Brown Ring** $[\\text{Fe(H}_2\\text{O)}_5(\\text{NO})]\\text{SO}_4$ and **Sodium Nitroprusside** $\\text{Na}_2[\\text{Fe(CN)}_5(\\text{NO})]$.',
    back: '$$\\text{CN} = \\sum (\\text{number of each ligand} \\times \\text{its denticity})$$\n(Counts **donor atoms / $\\sigma$-bonds**, NOT ligand molecules! E.g. $[\\text{Co(en)}_3]^{3+}$ has $\\text{CN} = 3 \\times 2 = 6$; $[\\text{Ca(EDTA)}]^{2-}$ has $\\text{CN} = 6$.)\n\n**JEE Oxidation State Traps** ($\\text{NO}$ acts as **$+1$ nitrosonium $\\text{NO}^+$** here!):\n- **Brown Ring** $[\\text{Fe(H}_2\\text{O)}_5(\\text{NO})]\\text{SO}_4$: $x + 0 + (+1) = +2 \\Rightarrow$ **$\\text{Fe} = +1$** ($3d^7$, $3$ unpaired $e^-$, $\\mu = 3.87\\text{ BM}$).\n- **Sodium Nitroprusside** $\\text{Na}_2[\\text{Fe(CN)}_5(\\text{NO})]$: $x + 5(-1) + (+1) = -2 \\Rightarrow$ **$\\text{Fe} = +2$** (diamagnetic, $d^2sp^3$!).'
  },
  {
    id: 'chem-coordination-07',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'NCERT Fact',
    front: 'Summarize the core IUPAC nomenclature rules for Coordination Compounds (order, prefixes, anionic complex metal endings).',
    back: '1. **Cation first, anion second** (neutral complexes as one word).\n2. Inside coordination sphere: **ligands in alphabetical order** (ignoring numerical prefixes `di, tri, bis, tris`), followed by **metal** and **oxidation state in Roman numerals**.\n3. Use **bis, tris, tetrakis** (with parentheses) if the ligand name already contains `di/tri` or is polydentate organic (e.g., `tris(ethane-1,2-diamine)`).\n4. **Anionic complex sphere**: metal name ends in **`-ate`** (Latin roots for some): $\\text{Fe} \\to$ **ferrate**, $\\text{Cu} \\to$ **cuprate**, $\\text{Ag} \\to$ **argentate**, $\\text{Au} \\to$ **aurate**, $\\text{Pb} \\to$ **plumbate**, $\\text{Sn} \\to$ **stannate**.'
  },
  {
    id: 'chem-coordination-08',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'JEE Trap',
    front: 'Recall the exact IUPAC spelling of tricky ligands ($\\text{NH}_3, \\text{H}_2\\text{O}, \\text{CO}, \\text{NO}, \\text{en}, \\text{Cl}^-, \\text{C}_2\\text{O}_4^{2-}$) and name $\\text{K}_3[\\text{Fe(C}_2\\text{O}_4)_3]$ and $[\\text{Pt(NH}_3)_2\\text{Cl(NO}_2)]$.',
    back: 'Tricky IUPAC ligand spellings:\n- $\\text{NH}_3$: **ammine** (double `m`!), $\\text{H}_2\\text{O}$: **aqua**, $\\text{CO}$: **carbonyl**, $\\text{NO}$: **nitrosyl**\n- $\\text{Cl}^-$: **chlorido** (anionic ligands end in `-o`), $\\text{CN}^-$: **cyanido**, $\\text{C}_2\\text{O}_4^{2-}$: **oxalato**, $\\text{en}$: **ethane-1,2-diamine**.\n\nExamples:\n- $\\text{K}_3[\\text{Fe(C}_2\\text{O}_4)_3]$: **Potassium trioxalatoferrate(III)**.\n- $[\\text{Pt(NH}_3)_2\\text{Cl(NO}_2)]$: **Diamminechloridonitrito-N-platinum(II)** (alphabetical: **a**mmine, **c**hlorido, **n**itrito).'
  },
  {
    id: 'chem-coordination-09',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'Concept',
    front: 'Distinguish **Ionization Isomerism** and **Solvate (Hydrate) Isomerism** using the classic $\\text{Co}$ and $\\text{CrCl}_3\\cdot 6\\text{H}_2\\text{O}$ examples.',
    back: '- **Ionization Isomerism**: Exchange between a ligand inside the bracket and a counter-ion outside $\\Rightarrow$ gives different ions in water.\n  Example: $[\\text{Co(NH}_3)_5\\text{SO}_4]\\text{Br}$ (red; gives $\\text{AgBr}$ ppt with $\\text{AgNO}_3$) vs $[\\text{Co(NH}_3)_5\\text{Br}]\\text{SO}_4$ (violet; gives $\\text{BaSO}_4$ ppt with $\\text{BaCl}_2$).\n- **Hydrate (Solvate) Isomerism** for $\\text{CrCl}_3\\cdot 6\\text{H}_2\\text{O}$:\n  1. $[\\text{Cr(H}_2\\text{O)}_6]\\text{Cl}_3$ — **Violet** ($3\\text{ mol AgCl}$)\n  2. $[\\text{Cr(H}_2\\text{O)}_5\\text{Cl}]\\text{Cl}_2\\cdot\\text{H}_2\\text{O}$ — **Pale/blue-green** ($2\\text{ mol AgCl}$)\n  3. $[\\text{Cr(H}_2\\text{O)}_4\\text{Cl}_2]\\text{Cl}\\cdot 2\\text{H}_2\\text{O}$ — **Dark green** ($1\\text{ mol AgCl}$).'
  },
  {
    id: 'chem-coordination-10',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'Concept',
    front: 'Distinguish **Linkage Isomerism** and **Coordination Isomerism** with NCERT examples.',
    back: '- **Linkage Isomerism**: Arises from an **ambidentate ligand** binding via two different donor atoms.\n  Example: $[\\text{Co(NH}_3)_5(\\text{NO}_2)]\\text{Cl}_2$ (**yellow**, N-bound nitro) vs $[\\text{Co(NH}_3)_5(\\text{ONO})]\\text{Cl}_2$ (**red**, O-bound nitrito).\n- **Coordination Isomerism**: Occurs when **both cation and anion are complex ions** and ligands interchange between the two metal centers.\n  Example: $[\\text{Co(NH}_3)_6][\\text{Cr(CN)}_6]$ and $[\\text{Cr(NH}_3)_6][\\text{Co(CN)}_6]$.'
  },
  {
    id: 'chem-coordination-11',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'JEE Trap',
    front: 'State the Geometrical Isomerism (GI) rules for $\\text{CN} = 4$ (Tetrahedral vs Square Planar). How many GIs do $Ma_2b_2$, $Ma_2bc$, $Mabcd$, and $M(AB)_2$ have in Square Planar geometry?',
    back: '- **Tetrahedral ($sp^3$)**: **NEVER shows GI** because all $4$ positions are equidistant and adjacent ($109.5^\\circ$ to every other ligand). (Can show optical isomerism ONLY if all $4$ ligands are different, $Mabcd$, or unsymmetrical bidentate $M(AB)_2$.)\n- **Square Planar ($dsp^2$)** GIs:\n  - $Ma_4, Ma_3b$: $0$ GI\n  - **$Ma_2b_2$** (e.g., $[\\text{Pt(NH}_3)_2\\text{Cl}_2]$): **$2$** (cis & trans)\n  - **$Ma_2bc$**: **$2$** (cis & trans wrt $a$)\n  - **$Mabcd$** (e.g., $[\\text{Pt(NH}_3)(\\text{py})(\\text{Cl})(\\text{Br})]$): **$3$** GIs (fix $a$, place $b, c,$ or $d$ trans to $a$!)\n  - **$M(AB)_2$** (unsymmetrical bidentate like $[\\text{Pt(gly)}_2]$): **$2$** (cis & trans). Square planar complexes are achiral (molecular plane = plane of symmetry)!'
  },
  {
    id: 'chem-coordination-12',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'Concept',
    front: 'Give the Geometrical Isomers of Octahedral complexes: $Ma_4b_2$, $Ma_3b_3$, $M(AA)_2b_2$, and $Ma_2b_2c_2$. Explain **fac** vs **mer** isomerism.',
    back: '- **$Ma_4b_2$** (e.g., $[\\text{Co(NH}_3)_4\\text{Cl}_2]^+$): **$2$** GIs (**cis** $90^\\circ$ & **trans** $180^\\circ$).\n- **$Ma_3b_3$** (e.g., $[\\text{Co(NH}_3)_3(\\text{NO}_2)_3]$): **$2$** GIs:\n  - **fac (facial)**: All three identical ligands occupy corners of one triangular octahedral face (all $90^\\circ$ to each other).\n  - **mer (meridional)**: Three identical ligands lie around a meridian (two are $180^\\circ$ trans to each other).\n- **$M(AA)_2b_2$** (e.g., $[\\text{Co(en)}_2\\text{Cl}_2]^+$): **$2$** GIs (cis & trans).\n- **$Ma_2b_2c_2$**: **$5$** GIs ($6$ total stereoisomers!).'
  },
  {
    id: 'chem-coordination-13',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'JEE Trap',
    front: 'Which octahedral complexes exhibit **Optical Isomerism (OI)**? Compare **cis** vs **trans** $[\\text{Co(en)}_2\\text{Cl}_2]^+$ for optical activity.',
    back: 'Optical isomerism occurs when a complex is **chiral** (lacks a plane of symmetry $\\sigma$ and center of inversion $i$).\n- **$[M(AA)_3]$** (e.g., $[\\text{Co(en)}_3]^{3+}, [\\text{Cr(ox)}_3]^{3-}$): **$0$ GI**, **$2$ Optical isomers ($d, l$)** — optically ACTIVE!\n- **$[M(AA)_2b_2]$** (e.g., $[\\text{Co(en)}_2\\text{Cl}_2]^+$):\n  - **cis-isomer**: Chiral $\\Rightarrow$ **Optically ACTIVE** ($d, l$ pair)!\n  - **trans-isomer**: Has a plane of symmetry $\\Rightarrow$ **Optically INACTIVE** (achiral)!\n- **$[M(AA)_2ab]$**: cis is optically active ($d, l$); trans is inactive.\n- **$[M(\\text{EDTA})]^{n-}$**: Optically ACTIVE ($d, l$ pair).'
  },
  {
    id: 'chem-coordination-14',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'Shortcut',
    front: 'Memorize the high-yield JEE Main **Total Stereoisomers** table for octahedral complexes: $Ma_4b_2,\\ Ma_3b_3,\\ M(AA)_2b_2,\\ Ma_3b_2c,\\ Ma_2b_2c_2,$ and $Mabcdef$.',
    back: '| Formula | GI | Enantiomeric Pairs | Total Stereoisomers |\n|---|---|---|---|\n| $Ma_4b_2,\\ Ma_3b_3$ | $2$ | $0$ | **$2$** |\n| $M(AA)_3$ | $0$ | $1$ | **$2$** |\n| $M(AA)_2b_2,\\ M(AA)_2ab$ | $2$ | $1$ (cis) | **$3$** |\n| $Ma_3b_2c$ | $3$ | $0$ | **$3$** |\n| $Ma_2b_2c_2$ | $5$ | $1$ (all-cis) | **$6$** |\n| $Mabcdef$ | $15$ | $15$ | **$30$** |\n\n(Bonus trap: $M(AB)_3$ like $[\\text{Co(gly)}_3]$ has $2$ GIs — fac & mer — BOTH optically active $\\Rightarrow$ **$4$ total stereoisomers**!)'
  },
  {
    id: 'chem-coordination-15',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'Concept',
    front: 'Contrast **Inner-Orbital ($d^2sp^3$)** vs **Outer-Orbital ($sp^3d^2$)** octahedral complexes in VBT using $[\\text{Co(NH}_3)_6]^{3+}$ and $[\\text{CoF}_6]^{3-}$.',
    back: 'Both have $\\text{Co}^{3+}$ ($3d^6$):\n- **$[\\text{Co(NH}_3)_6]^{3+}$**: Strong-field $\\text{NH}_3$ pairs up all $6$ $3d$ electrons into three $3d$ orbitals, leaving two inner $3d$ orbitals vacant $\\Rightarrow$ **$d^2sp^3$ (inner-orbital, low-spin)**, **$0$ unpaired $e^-$ (diamagnetic)**.\n- **$[\\text{CoF}_6]^{3-}$**: Weak-field $\\text{F}^-$ does NOT cause pairing ($4$ unpaired $3d$ $e^-$), forcing use of outer $4d$ orbitals $\\Rightarrow$ **$sp^3d^2$ (outer-orbital, high-spin)**, **$4$ unpaired $e^-$ (paramagnetic, $\\mu = 4.90\\text{ BM}$)**.'
  },
  {
    id: 'chem-coordination-16',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'NCERT Fact',
    front: 'Compare the famous Nickel trio: **$[\\text{Ni(CN)}_4]^{2-}$**, **$[\\text{NiCl}_4]^{2-}$**, and **$[\\text{Ni(CO)}_4]$** (oxidation state, hybridization, geometry, and magnetism).',
    back: '| Complex | Ni OS | Config | Hybridization | Geometry | Unpaired $e^-$ |\n|---|---|---|---|---|---|\n| $[\\text{Ni(CN)}_4]^{2-}$ | $+2$ | $3d^8$ | **$dsp^2$** | **Square Planar** | **$0$ (Diamagnetic)** |\n| $[\\text{NiCl}_4]^{2-}$ | $+2$ | $3d^8$ | **$sp^3$** | **Tetrahedral** | **$2$ (Paramagnetic, $2.84\\text{ BM}$)** |\n| $[\\text{Ni(CO)}_4]$ | **$0$** | $3d^{10}$* | **$sp^3$** | **Tetrahedral** | **$0$ (Diamagnetic)** |\n\n(*In $[\\text{Ni(CO)}_4]$, strong $\\text{CO}$ pushes the two $4s$ electrons of $\\text{Ni}(0)\\ [3d^8 4s^2]$ into $3d$ to make $3d^{10}$!)'
  },
  {
    id: 'chem-coordination-17',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'NCERT Fact',
    front: 'Compare hybridization and unpaired electrons in the classic $\\text{Fe}$ and $\\text{Mn}$ complexes: $[\\text{Fe(CN)}_6]^{4-}$, $[\\text{Fe(CN)}_6]^{3-}$, $[\\text{Fe(H}_2\\text{O)}_6]^{2+}$, $[\\text{FeF}_6]^{3-}$, and $[\\text{Mn(CN)}_6]^{3-}$.',
    back: '- **$[\\text{Fe(CN)}_6]^{4-}$** ($\\text{Fe}^{2+}, d^6$, SFL): **$d^2sp^3$**, **$0$** unpaired $e^-$ (diamagnetic).\n- **$[\\text{Fe(CN)}_6]^{3-}$** ($\\text{Fe}^{3+}, d^5$, SFL): **$d^2sp^3$**, **$1$** unpaired $e^-$ ($1.73\\text{ BM}$).\n- **$[\\text{Fe(H}_2\\text{O)}_6]^{2+}$** ($\\text{Fe}^{2+}, d^6$, WFL): **$sp^3d^2$**, **$4$** unpaired $e^-$ ($4.90\\text{ BM}$).\n- **$[\\text{FeF}_6]^{3-}$** ($\\text{Fe}^{3+}, d^5$, WFL): **$sp^3d^2$**, **$5$** unpaired $e^-$ ($5.92\\text{ BM}$).\n- **$[\\text{Mn(CN)}_6]^{3-}$** ($\\text{Mn}^{3+}, d^4$, SFL): **$d^2sp^3$**, **$2$** unpaired $e^-$ ($2.84\\text{ BM}$); whereas $[\\text{MnCl}_6]^{3-}$ is $sp^3d^2$ with $4$ unpaired $e^-$!'
  },
  {
    id: 'chem-coordination-18',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'JEE Trap',
    front: 'Why are **$[\\text{Co(H}_2\\text{O)}_6]^{3+}$** and **$[\\text{Co(C}_2\\text{O}_4)_3]^{3-}$** **LOW-SPIN diamagnetic ($d^2sp^3$)** even though $\\text{H}_2\\text{O}$ and $\\text{C}_2\\text{O}_4^{2-}$ are normally weak-field ligands?',
    back: 'For **$\\text{Co}^{3+}$ ($3d^6$)**, the high $+3$ charge gives a very large $\\Delta_o$, so **ALL oxygen- and nitrogen-donor ligands** ($\\text{H}_2\\text{O}, \\text{ox}^{2-}, \\text{NH}_3, \\text{en}$) act as **STRONG-FIELD ligands** ($\\Delta_o > P$), producing **low-spin $t_{2g}^6 e_g^0$ ($d^2sp^3$, diamagnetic)** complexes!\n\n- **ONLY halide complexes** of $\\text{Co}^{3+}$ — specifically **$[\\text{CoF}_6]^{3-}$** — are high-spin paramagnetic ($sp^3d^2$, $4$ unpaired $e^-$)!\n- Contrast with $\\text{Co}^{2+}$ ($d^7$): $[\\text{Co(H}_2\\text{O)}_6]^{2+}$ IS high-spin ($3$ unpaired $e^-$).'
  },
  {
    id: 'chem-coordination-19',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'JEE Trap',
    front: 'Predict the geometry, hybridization, and magnetism of **$[\\text{PtCl}_4]^{2-}$** and **$[\\text{PdCl}_4]^{2-}$** vs **$[\\text{NiCl}_4]^{2-}$**.',
    back: '- **$[\\text{NiCl}_4]^{2-}$** ($3d^8$): $\\text{Cl}^-$ is weak-field $\\Rightarrow$ **$sp^3$ Tetrahedral, paramagnetic ($2$ unpaired $e^-$)**.\n- **$[\\text{PtCl}_4]^{2-}$ ($5d^8$) & $[\\text{PdCl}_4]^{2-}$ ($4d^8$) — Classic JEE Trap!**: **$dsp^2$ Square Planar, DIAMAGNETIC ($0$ unpaired $e^-$)**!\n\n**Universal Rule**: For **$4d$ and $5d$ transition metals**, $\\Delta$ is $30\\text{--}50\\%$ larger than for $3d$ metals, while pairing energy $P$ is smaller $\\Rightarrow$ **EVERY ligand (even $\\text{Cl}^-, \\text{Br}^-, \\text{I}^-$) acts as a STRONG-FIELD ligand**, forcing low-spin / square planar ($d^8$) configurations!'
  },
  {
    id: 'chem-coordination-20',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'JEE Trap',
    front: 'State the geometry, hybridization, and number of unpaired electrons of **$[\\text{Cu(NH}_3)_4]^{2+}$** and **$[\\text{Co(NH}_3)_6]^{2+}$**.',
    back: '- **$[\\text{Cu(NH}_3)_4]^{2+}$** ($\\text{Cu}^{2+}, 3d^9$, deep blue): **Square Planar** ($dsp^2$), **$1$ unpaired $e^-$** ($\\mu = 1.73\\text{ BM}$). (In VBT it was proposed as $dsp^2$ via promotion to $4p$, though CFT/EPR shows the unpaired electron actually resides in $3d_{x^2-y^2}$.)\n- **$[\\text{Co(NH}_3)_6]^{2+}$** ($\\text{Co}^{2+}, 3d^7$): **$sp^3d^2$ (outer-orbital, high-spin)** with **$3$ unpaired $e^-$** (unlike $\\text{Co}^{3+}$; however, with $\\text{CN}^-$ it forms $[\\text{Co(CN)}_6]^{4-}$, low-spin $1$ unpaired $e^-$ which easily oxidizes to $\\text{Co}^{3+}$!).'
  },
  {
    id: 'chem-coordination-21',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'Diagram',
    front: 'Explain Crystal Field Splitting in an **Octahedral** complex: which $d$-orbitals go to $e_g$ vs $t_{2g}$, and what are their energies relative to the barycentre?',
    back: 'In an octahedral field, $6$ ligands approach **along the $\\pm x, \\pm y, \\pm z$ axes**:\n- **Axial orbitals $e_g$ ($d_{x^2-y^2},\\ d_{z^2}$)** point directly at ligands $\\Rightarrow$ strong repulsion $\\Rightarrow$ raised by **$+\\frac{3}{5}\\Delta_o = +0.6\\Delta_o$**.\n- **Non-axial orbitals $t_{2g}$ ($d_{xy},\\ d_{yz},\\ d_{xz}$)** lie between axes $\\Rightarrow$ less repulsion $\\Rightarrow$ lowered by **$-\\frac{2}{5}\\Delta_o = -0.4\\Delta_o$**.\n- Total energy gap $= \\Delta_o$ ($10\\,Dq$), and barycentre is conserved: $3(-0.4) + 2(+0.6) = 0$.',
    diagram: 'chem-cft-splitting'
  },
  {
    id: 'chem-coordination-22',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'Diagram',
    front: 'Explain Crystal Field Splitting in a **Tetrahedral** complex: write the relation between $\\Delta_t$ and $\\Delta_o$, and explain why tetrahedral complexes are ALWAYS high-spin.',
    back: 'In a tetrahedral field, $4$ ligands approach **between the axes** (alternate cube corners), so splitting is **INVERTED** (and drop subscript `g` since tetrahedron lacks a center of symmetry!):\n- **$t_2$ ($d_{xy}, d_{yz}, d_{xz}$)** is raised by **$+0.4\\Delta_t$**.\n- **$e$ ($d_{x^2-y^2}, d_{z^2}$)** is lowered by **$-0.6\\Delta_t$**.\n\n**Magnitude relation**:\n$$\\Delta_t = \\frac{4}{9}\\Delta_o \\approx 0.44\\,\\Delta_o$$\n(Factor $4/6$ from fewer ligands $\\times$ $2/3$ from non-direct approach.)\nBecause $\\Delta_t$ is so small, **$\\Delta_t < P$ ALWAYS** $\\Rightarrow$ tetrahedral complexes NEVER pair up (almost always **high-spin**)!',
    frontDiagram: 'chem-cft-splitting'
  },
  {
    id: 'chem-coordination-23',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'Formula',
    front: 'Write the exact **CFSE** (Crystal Field Stabilization Energy) formulas for Octahedral and Tetrahedral complexes, and state the condition for High-Spin vs Low-Spin.',
    back: '- **Octahedral**:\n  $$\\text{CFSE}_{\\text{oct}} = (-0.4\\,n_{t_{2g}} + 0.6\\,n_{e_g})\\Delta_o + n_p\\,P$$\n- **Tetrahedral**:\n  $$\\text{CFSE}_{\\text{tet}} = (-0.6\\,n_{e} + 0.4\\,n_{t_2})\\Delta_t$$\n(where $n_p$ is the number of **extra** electron pairs formed relative to the free ion).\n\nFor $d^4, d^5, d^6, d^7$ octahedral ions:\n- **$\\Delta_o < P$** (weak-field ligand): **High-spin** (4th $e^-$ enters $e_g$: $t_{2g}^3 e_g^1$).\n- **$\\Delta_o > P$** (strong-field ligand): **Low-spin** (4th $e^-$ pairs in $t_{2g}$: $t_{2g}^4 e_g^0$).'
  },
  {
    id: 'chem-coordination-24',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'Shortcut',
    front: 'Which octahedral $d^n$ configurations have **ZERO CFSE**, and which configuration has the **MAXIMUM CFSE** magnitude?',
    back: '- **Zero CFSE ($0\\Delta_o$)**:\n  - **$d^0$** ($t_{2g}^0 e_g^0$)\n  - **High-spin $d^5$** ($t_{2g}^3 e_g^2$: $3(-0.4) + 2(+0.6) = 0$)\n  - **$d^{10}$** ($t_{2g}^6 e_g^4$: $6(-0.4) + 4(+0.6) = 0$)\n- **Maximum CFSE magnitude**:\n  - **Low-spin $d^6$** ($t_{2g}^6 e_g^0$): **$-2.4\\Delta_o + 2P$** (e.g., $[\\text{Co(NH}_3)_6]^{3+}, [\\text{Fe(CN)}_6]^{4-}$ — explains why they are extraordinarily inert!).\n- **Other key values**: $d^3$ ($-1.2\\Delta_o$), HS $d^4$ ($-0.6\\Delta_o$), LS $d^4$ ($-1.6\\Delta_o + P$), LS $d^5$ ($-2.0\\Delta_o + 2P$), HS $d^6$ ($-0.4\\Delta_o$), $d^8$ ($-1.2\\Delta_o$), $d^9$ ($-0.6\\Delta_o$).'
  },
  {
    id: 'chem-coordination-25',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'NCERT Fact',
    front: 'Recite the **Spectrochemical Series** (NCERT exact order) from weakest to strongest field ligand.',
    back: 'Increasing field strength ($\\Delta_o$):\n$$\\text{I}^- < \\text{Br}^- < \\text{SCN}^- < \\text{Cl}^- < \\text{S}^{2-} < \\text{F}^- < \\text{OH}^- < \\text{C}_2\\text{O}_4^{2-} < \\text{H}_2\\text{O} < \\text{NCS}^- < \\text{EDTA}^{4-} < \\text{NH}_3 < \\text{en} < \\text{CN}^- < \\text{CO}$$\n\n**Easy Pattern (Donor Atom Rule)**:\n$$\\text{Halide donors (weak)} < \\text{O-donors} < \\text{N-donors} < \\text{C-donors (strong, }\\pi\\text{-acceptors)}$$\n(Note: $\\text{SCN}^-$ is S-bound weak, whereas $\\text{NCS}^-$ is N-bound stronger!)'
  },
  {
    id: 'chem-coordination-26',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'Concept',
    front: 'List the **four factors** that increase the magnitude of Crystal Field Splitting Energy ($\\Delta$).',
    back: '1. **Nature of Ligand**: Higher position in spectrochemical series ($\\text{CO}, \\text{CN}^- > \\text{NH}_3 > \\text{H}_2\\text{O} > \\text{Cl}^-$).\n2. **Oxidation state of metal**: Higher positive charge pulls ligands closer $\\Rightarrow$ larger $\\Delta_o$ ($[\\text{Co(H}_2\\text{O)}_6]^{3+} > [\\text{Co(H}_2\\text{O)}_6]^{2+}$).\n3. **Period / Principal Quantum Number**: **$5d > 4d > 3d$** (increases by $30\\text{--}50\\%$ per step: $[\\text{Ir(NH}_3)_6]^{3+} > [\\text{Rh(NH}_3)_6]^{3+} > [\\text{Co(NH}_3)_6]^{3+}$).\n4. **Geometry**: **Square Planar ($\\Delta_{sp} \\approx 1.3\\Delta_o$) $>$ Octahedral ($\\Delta_o$) $>$ Tetrahedral ($\\Delta_t = \\frac{4}{9}\\Delta_o$)**.'
  },
  {
    id: 'chem-coordination-27',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'JEE Trap',
    front: 'What is **Jahn-Teller Distortion**, which octahedral $d^n$ configurations show **STRONG** distortion, and how does it affect bond lengths in $[\\text{Cu(H}_2\\text{O)}_6]^{2+}$?',
    back: '**Jahn-Teller Theorem**: Any non-linear molecule with an **electronically degenerate** (asymmetrically filled) ground state distorts geometrically to remove degeneracy and lower energy.\n\n- **STRONG Jahn-Teller distortion** (asymmetric **$e_g$** orbitals): **High-spin $d^4$** ($\\text{Cr}^{2+}, \\text{Mn}^{3+}$), **Low-spin $d^7$** ($\\text{Co}^{2+}$), and **$d^9$** ($\\text{Cu}^{2+}$).\n- **In $[\\text{Cu(H}_2\\text{O)}_6]^{2+}$ ($t_{2g}^6 e_g^3$)**: $z$-out tetragonal elongation gives **$2$ LONGER axial $\\text{Cu}-\\text{O}$ bonds** and **$4$ SHORTER equatorial $\\text{Cu}-\\text{O}$ bonds**!\n- **NO distortion**: $d^0, d^3, \\text{HS }d^5, \\text{LS }d^6, d^8, d^{10}$ (symmetrically filled).'
  },
  {
    id: 'chem-coordination-28',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'Concept',
    front: 'How does $\\Delta_o$ determine the wavelength absorbed and observed color of a complex? Explain $[\\text{Ti(H}_2\\text{O)}_6]^{3+}$ before and after heating.',
    back: 'Energy of photon absorbed for $t_{2g} \\to e_g$ excitation:\n$$\\Delta_o = \\frac{hc}{\\lambda_{\\text{abs}}} \\implies \\text{Stronger ligand} \\Rightarrow \\text{larger }\\Delta_o \\Rightarrow \\text{SHORTER }\\lambda_{\\text{abs}}$$\nObserved color is the **complementary color** of the absorbed light (VIBGYOR wheel: Violet $\\leftrightarrow$ Yellow, Blue $\\leftrightarrow$ Orange, Green $\\leftrightarrow$ Red).\n\n- **$[\\text{Ti(H}_2\\text{O)}_6]^{3+}$ ($3d^1$)**: Absorbs **blue-green** light ($\\sim 500\\text{ nm}$) $\\Rightarrow$ appears **purple/violet**.\n- **On heating**: Loses coordinated $\\text{H}_2\\text{O}$ ligands $\\Rightarrow$ no crystal field splitting $\\Rightarrow$ becomes **colorless**! (Same for anhydrous $\\text{CuSO}_4$ white vs $\\text{CuSO}_4\\cdot 5\\text{H}_2\\text{O}$ blue!)'
  },
  {
    id: 'chem-coordination-29',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'NCERT Fact',
    front: 'Recall the exact color progression (NCERT table) when ethane-1,2-diamine ($\\text{en}$) is progressively added to aqueous $[\\text{Ni(H}_2\\text{O)}_6]^{2+}$.',
    back: 'Replacing weak $\\text{H}_2\\text{O}$ with stronger $\\text{en}$ increases $\\Delta_o$, shifting absorbed light from red $\\to$ orange $\\to$ yellow (shorter $\\lambda_{\\text{abs}}$):\n1. $[\\text{Ni(H}_2\\text{O)}_6]^{2+}$: **Green**\n2. $[\\text{Ni(H}_2\\text{O)}_4(\\text{en})]^{2+}$ ($1:1$): **Pale blue**\n3. $[\\text{Ni(H}_2\\text{O)}_2(\\text{en})_2]^{2+}$ ($1:2$): **Blue / purple**\n4. $[\\text{Ni(en)}_3]^{2+}$ ($1:3$): **Violet**.'
  },
  {
    id: 'chem-coordination-30',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'Concept',
    front: 'Explain **Synergic Bonding** in Metal Carbonyls ($\\text{M}-\\text{CO}$). Which orbitals participate in the $\\sigma$-bond and the $\\pi$-backbond?',
    back: 'Metal–carbonyl bonding has both $\\sigma$ and $\\pi$ character that mutually reinforce (**synergic**) each other:\n1. **$\\text{M} \\leftarrow \\text{C}$ $\\sigma$-bond**: Donation of a lone pair from carbon of $\\text{CO}$ into a **vacant hybrid orbital** of the metal.\n2. **$\\text{M} \\rightarrow \\text{C}$ $\\pi$-backbond**: Donation of an electron pair from a **filled metal $d$-orbital** into a **vacant antibonding $\\pi^*$ molecular orbital of $\\text{CO}$**.\n\n**Effect**: Strengthens & shortens the **$\\text{M}-\\text{C}$ bond**, while **weakening & lengthening the $\\text{C}-\\text{O}$ bond** (lowering IR stretching frequency $\\nu_{\\text{CO}}$)!'
  },
  {
    id: 'chem-coordination-31',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'JEE Trap',
    front: 'Arrange the isoelectronic carbonyls **$[\\text{V(CO)}_6]^-$**, **$[\\text{Cr(CO)}_6]$**, and **$[\\text{Mn(CO)}_6]^+$** (and free $\\text{CO}$) in order of **$\\text{C}-\\text{O}$ bond length** and **$\\text{C}-\\text{O}$ bond strength**.',
    back: 'More negative charge (higher electron density) on the metal $\\Rightarrow$ **stronger $\\pi$-backbonding** into $\\pi^*$ of $\\text{CO}$ $\\Rightarrow$ **WEAKER and LONGER $\\text{C}-\\text{O}$ bond** (and stronger, shorter $\\text{M}-\\text{C}$ bond)!\n\n- **$\\text{C}-\\text{O}$ Bond Length**:\n  $$[\\text{V(CO)}_6]^- > [\\text{Cr(CO)}_6] > [\\text{Mn(CO)}_6]^+ > \\text{free CO}$$\n- **$\\text{C}-\\text{O}$ Bond Strength & IR frequency $\\nu_{\\text{CO}}$**:\n  $$\\text{free CO} > [\\text{Mn(CO)}_6]^+ > [\\text{Cr(CO)}_6] > [\\text{V(CO)}_6]^-$$\n(Same for $[\\text{Fe(CO)}_4]^{2-} > [\\text{Co(CO)}_4]^- > [\\text{Ni(CO)}_4]$ for $\\text{C}-\\text{O}$ bond length!)'
  },
  {
    id: 'chem-coordination-32',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'NCERT Fact',
    front: 'Recall the geometries, metal–metal bonds, and bridging $\\text{CO}$ counts in $\\text{Fe(CO)}_5$, $\\text{Cr(CO)}_6$, $\\text{Mn}_2(\\text{CO})_{10}$, $\\text{Co}_2(\\text{CO})_8$, and $\\text{Fe}_2(\\text{CO})_9$.',
    back: '- **$\\text{Ni(CO)}_4$**: Tetrahedral ($0$ bridges)\n- **$\\text{Fe(CO)}_5$**: Trigonal Bipyramidal ($0$ bridges)\n- **$\\text{Cr(CO)}_6$**: Octahedral ($0$ bridges)\n- **$\\text{Mn}_2(\\text{CO})_{10}$**: **$1\\ \\text{Mn}-\\text{Mn}$ bond**, **$0$ bridging $\\text{CO}$** (two square-pyramidal $\\text{Mn(CO)}_5$ units joined directly!)\n- **$\\text{Co}_2(\\text{CO})_8$**: **$1\\ \\text{Co}-\\text{Co}$ bond** + **$2$ bridging $\\text{CO}$** + $6$ terminal $\\text{CO}$.\n- **$\\text{Fe}_2(\\text{CO})_9$**: **$1\\ \\text{Fe}-\\text{Fe}$ bond** + **$3$ bridging $\\text{CO}$** + $6$ terminal $\\text{CO}$.'
  },
  {
    id: 'chem-coordination-33',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'Formula',
    front: 'Write Sidgwick\'s **Effective Atomic Number (EAN)** formula and test it on $[\\text{Fe(CN)}_6]^{4-}$, $\\text{Fe(CO)}_5$, $\\text{Mn}_2(\\text{CO})_{10}$, and $\\text{V(CO)}_6$.',
    back: '$$\\text{EAN} = Z - (\\text{Oxidation State}) + 2 \\times (\\text{CN}) + (\\text{number of M}-\\text{M bonds})$$\nStable carbonyls usually match the next noble gas ($36, 54, 86$):\n- $[\\text{Fe(CN)}_6]^{4-}$: $26 - 2 + 12 = \\mathbf{36}$ ($\\text{Kr}$)\n- $\\text{Fe(CO)}_5$: $26 - 0 + 10 = \\mathbf{36}$\n- $\\text{Mn}_2(\\text{CO})_{10}$ (per Mn): $25 - 0 + 10 + 1\\ (\\text{Mn}-\\text{Mn}) = \\mathbf{36}$\n- **Exceptions**: $\\text{V(CO)}_6$: $23 + 12 = \\mathbf{35}$ (paramagnetic, readily reduces to $[\\text{V(CO)}_6]^-$ with $36$!); $[\\text{Fe(CN)}_6]^{3-}$: $26 - 3 + 12 = \\mathbf{35}$.'
  },
  {
    id: 'chem-coordination-34',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'NCERT Fact',
    front: 'Recall the structures, metal oxidation states, and uses of **Zeise\'s Salt**, **Ferrocene**, and **Wilkinson\'s Catalyst**.',
    back: '- **Zeise\'s Salt**: $\\text{K}[\\text{PtCl}_3(\\eta^2\\text{-C}_2\\text{H}_4)]$ — **Square Planar**, $\\text{Pt}(+2)$ ($dsp^2$); ethene binds sideways perpendicular to the $\\text{PtCl}_3$ plane via $\\pi$-donation + $\\pi^*$-backdonation (stretching $\\text{C}=\\text{C}$ bond).\n- **Ferrocene**: $[\\text{Fe}(\\eta^5\\text{-C}_5\\text{H}_5)_2]$ — orange **sandwich** $\\pi$-complex, $\\text{Fe}(+2)$ between two aromatic cyclopentadienyl anions ($\\text{EAN} = 26 - 2 + 12 = 36$, diamagnetic).\n- **Wilkinson\'s Catalyst**: **$[\\text{RhCl(PPh}_3)_3]$** — $\\text{Rh}(+1)$ ($d^8$, square planar); homogeneous catalyst for **selective hydrogenation of alkenes**.'
  },
  {
    id: 'chem-coordination-35',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'Formula',
    front: 'Relate stepwise stability constants ($K_1, K_2, \\dots, K_n$), overall stability constant ($\\beta_n$), and instability (dissociation) constant. What factors increase complex stability?',
    back: '$$\\beta_n = K_1 \\times K_2 \\times \\dots \\times K_n \\qquad \\log\\beta_n = \\sum \\log K_i$$\n$$\\text{Instability constant } K_{\\text{inst}} = \\frac{1}{\\beta_n}$$\nHigher $\\beta_n$ $\\Rightarrow$ **more thermodynamically stable** complex.\n\n**Factors increasing stability**:\n1. Higher **charge/radius ratio** of central metal cation ($\\text{Fe}^{3+} > \\text{Fe}^{2+}$).\n2. Stronger **Lewis basicity / $\\pi$-acceptor ability** of ligand.\n3. **Chelate effect** (5- and 6-membered rings) and macrocyclic effect.'
  },
  {
    id: 'chem-coordination-36',
    chapterId: 'chem-coordination',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    tag: 'NCERT Fact',
    front: 'Match these 8 NCERT Coordination Compounds with their biological, medicinal, or analytical applications: Cisplatin, EDTA, DMG, Chlorophyll, Haemoglobin, Vitamin $\\text{B}_{12}$, Hypo fixer, and Cyanide leaching.',
    back: '- **Cisplatin** (cis-$[\\text{Pt(NH}_3)_2\\text{Cl}_2]$): **Anti-cancer / chemotherapy** (trans isomer is inactive!).\n- **$\\text{Na}_2\\text{EDTA}$**: Estimation of **water hardness ($\\text{Ca}^{2+}, \\text{Mg}^{2+}$)** & **lead poisoning** treatment (given as $\\text{Ca-EDTA}$!).\n- **DMG** ($[\\text{Ni(DMG)}_2]$): Rosy-red gravimetric estimation of $\\text{Ni}^{2+}$; **D-penicillamine / desferrioxamine B**: $\\text{Cu/Fe}$ excess removal.\n- **Chlorophyll**: $\\mathbf{\\text{Mg}^{2+}}$; **Haemoglobin**: $\\mathbf{\\text{Fe}^{2+}}$; **Vitamin $\\text{B}_{12}$**: $\\mathbf{\\text{Co}}$ (cyanocobalamin); **Carboxypeptidase A**: $\\mathbf{\\text{Zn}^{2+}}$.\n- **Photography fixing**: $\\text{AgBr} + 2\\text{S}_2\\text{O}_3^{2-} \\to [\\text{Ag(S}_2\\text{O}_3)_2]^{3-} + \\text{Br}^-$.\n- **MacArthur-Forrest extraction**: $[\\text{Au(CN)}_2]^-$ and $[\\text{Ag(CN)}_2]^-$ reduced by $\\text{Zn}$.'
  },

  // ==================== 6. PRACTICAL CHEMISTRY & SALT ANALYSIS (36 cards) ====================
  {
    id: 'chem-salt-01',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'NCERT Fact',
    front: 'Memorize the **Flame Test** colors (conc. $\\text{HCl}$ paste on clean Pt wire) for $\\text{Li}^+, \\text{Na}^+, \\text{K}^+, \\text{Ca}^{2+}, \\text{Sr}^{2+}, \\text{Ba}^{2+},$ and $\\text{Cu}^{2+}$. Why do $\\text{Be}$ and $\\text{Mg}$ give NO flame color?',
    back: '- **$\\text{Li}^+$**: Crimson red\n- **$\\text{Na}^+$**: Golden yellow (persistent)\n- **$\\text{K}^+$**: Pale violet / Lilac (crimson through cobalt blue glass!)\n- **$\\text{Ca}^{2+}$**: Brick red\n- **$\\text{Sr}^{2+}$**: Crimson red\n- **$\\text{Ba}^{2+}$**: Apple green (grassy green)\n- **$\\text{Cu}^{2+}$**: Bluish-green (green flame with blue center)\n\n**Why NOT $\\text{Be}$ or $\\text{Mg}$?**: Very small size & **very high ionization enthalpy** — Bunsen flame energy is insufficient to excite their valence electrons to emit visible light!'
  },
  {
    id: 'chem-salt-02',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'NCERT Fact',
    front: 'Recall the **Borax Bead Test** colors (in oxidizing vs reducing flame, when cold) for $\\text{Cu}^{2+}, \\text{Fe}^{3+}, \\text{Co}^{2+}, \\text{Cr}^{3+}, \\text{Ni}^{2+},$ and $\\text{Mn}^{2+}$. What colored compound forms?',
    back: 'Borax melts to $\\text{NaBO}_2 + \\text{B}_2\\text{O}_3$; $\\text{B}_2\\text{O}_3$ reacts with transition metal oxides to form colored **metaborates**, e.g. $\\text{Cu(BO}_2)_2$ (blue).\n\n| Cation | Oxidizing Flame (Cold) | Reducing Flame (Cold) |\n|---|---|---|\n| **$\\text{Cu}^{2+}$** | **Blue** | **Opaque red** ($\\text{Cu}$ metal) |\n| **$\\text{Fe}^{3+}/\\text{Fe}^{2+}$** | **Yellow / pale yellow** | **Bottle green** |\n| **$\\text{Co}^{2+}$** | **Deep blue** | **Deep blue** |\n| **$\\text{Cr}^{3+}$** | **Green** | **Green** |\n| **$\\text{Ni}^{2+}$** | **Brown** | **Grey** |\n| **$\\text{Mn}^{2+}$** | **Amethyst violet** | **Colorless** |'
  },
  {
    id: 'chem-salt-03',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'NCERT Fact',
    front: 'Recall the **Dry Heating** color changes of $\\text{ZnO}$, $\\text{PbO}$, $\\text{CuCO}_3$ and the **Cobalt Nitrate Charcoal Cavity Test** colors for $\\text{Zn}^{2+}, \\text{Al}^{3+},$ and $\\text{Mg}^{2+}$.',
    back: '**Dry Heating**:\n- **$\\text{ZnO}$**: **Yellow when hot, white when cold** (metal-excess defect!).\n- **$\\text{PbO}$**: Reddish-brown hot, yellow cold.\n- **$\\text{CuCO}_3$** (green) / $\\text{Cu(NO}_3)_2$ (blue) $\\xrightarrow{\\Delta}$ black $\\text{CuO}$.\n\n**Charcoal Cavity + $\\text{Co(NO}_3)_2$ Test**:\n- **$\\text{Zn}^{2+}$**: **Rinmann\'s Green** ($\\text{CoZnO}_2$)\n- **$\\text{Al}^{3+}$**: **Thenard\'s Blue** ($\\text{CoAl}_2\\text{O}_4$)\n- **$\\text{Mg}^{2+}$**: **Pink** mass ($\\text{CoO}\\cdot\\text{MgO}$).'
  },
  {
    id: 'chem-salt-04',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'NCERT Fact',
    front: 'List the five **Dilute $\\text{H}_2\\text{SO}_4$ Group Anions** along with the gas evolved and its characteristic odor/appearance.',
    back: '1. **$\\text{CO}_3^{2-}$**: Colorless, odorless **$\\text{CO}_2$** with brisk effervescence (turns lime water milky).\n2. **$\\text{SO}_3^{2-}$**: Colorless **$\\text{SO}_2$** with pungent **burning sulfur** smell.\n3. **$\\text{S}^{2-}$**: Colorless **$\\text{H}_2\\text{S}$** with **rotten egg** smell.\n4. **$\\text{NO}_2^-$**: **Reddish-brown $\\text{NO}_2$** fumes with pungent smell.\n5. **$\\text{CH}_3\\text{COO}^-$**: Colorless **$\\text{CH}_3\\text{COOH}$** vapors with **vinegar** smell (on warming).'
  },
  {
    id: 'chem-salt-05',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'JEE Trap',
    front: 'Both $\\text{CO}_2$ (from $\\text{CO}_3^{2-}$) and $\\text{SO}_2$ (from $\\text{SO}_3^{2-}$) turn lime water milky and clear on excess passing! How do you distinguish $\\text{SO}_3^{2-}$ from $\\text{CO}_3^{2-}$?',
    back: 'Lime water reaction (BOTH give milkiness that clears due to soluble bisalt):\n- $\\text{CO}_2 \\to \\text{CaCO}_3\\downarrow \\xrightarrow{\\text{excess}} \\text{Ca(HCO}_3)_2$\n- $\\text{SO}_2 \\to \\text{CaSO}_3\\downarrow \\xrightarrow{\\text{excess}} \\text{Ca(HSO}_3)_2$\n\n**Distinguishing Test (Reducing action of $\\text{SO}_2$)**:\n- **$\\text{SO}_2$** turns filter paper dipped in **acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$** from **orange to GREEN** ($\\text{Cr}^{3+}$) and **decolorizes pink $\\text{KMnO}_4$**.\n- **$\\text{CO}_2$** has **NO effect** on acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ or $\\text{KMnO}_4$!'
  },
  {
    id: 'chem-salt-06',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'Reaction',
    front: 'Write the two confirmatory tests for **Sulfide ($\\text{S}^{2-}$)**: Lead Acetate paper test and Sodium Nitroprusside test (including the exact formula and Fe oxidation state of the violet complex!).',
    back: '1. **Lead Acetate paper**: $\\text{H}_2\\text{S}$ turns moist lead acetate paper **silvery-black** due to $\\text{PbS}$:\n   $$(\\text{CH}_3\\text{COO})_2\\text{Pb} + \\text{H}_2\\text{S} \\rightarrow \\mathbf{\\text{PbS}}\\downarrow\\text{ (black)} + 2\\text{CH}_3\\text{COOH}$$\n2. **Sodium Nitroprusside Test** (with alkaline $\\text{Na}_2\\text{S}$ solution):\n   $$\\text{Na}_2[\\text{Fe(CN)}_5(\\text{NO})] + \\text{Na}_2\\text{S} \\rightarrow \\mathbf{\\text{Na}_4[\\text{Fe(CN)}_5(\\text{NOS})]}\\text{ (deep violet/purple)}$$\n   **JEE Trap**: Oxidation state of $\\text{Fe}$ stays **$+2$** in BOTH complexes ($\\text{NOS}^-$ carries $-1$ charge)!'
  },
  {
    id: 'chem-salt-07',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'Reaction',
    front: 'State the confirmatory tests for **Nitrite ($\\text{NO}_2^-$)** and **Acetate ($\\text{CH}_3\\text{COO}^-$)**.',
    back: '**Nitrite ($\\text{NO}_2^-$)**:\n- **Starch-KI test**: Acidified $\\text{NO}_2^-$ oxidizes $\\text{I}^-$ to $\\text{I}_2$, turning starch paper **deep blue-black** ($2\\text{NO}_2^- + 2\\text{I}^- + 4\\text{H}^+ \\to 2\\text{NO} + \\text{I}_2 + 2\\text{H}_2\\text{O}$).\n- Gives brown ring with $\\text{FeSO}_4$ + **dilute** $\\text{H}_2\\text{SO}_4$ (unlike $\\text{NO}_3^-$ which needs conc. $\\text{H}_2\\text{SO}_4$!).\n\n**Acetate ($\\text{CH}_3\\text{COO}^-$)**:\n- **Neutral $\\text{FeCl}_3$ test**: Gives **blood-red / deep-red color** of $[\\text{Fe}_3(\\text{OH})_2(\\text{CH}_3\\text{COO})_6]^+$ which forms a reddish-brown ppt on boiling with water.\n- **Ester test**: Warming with $\\text{C}_2\\text{H}_5\\text{OH} + \\text{conc. H}_2\\text{SO}_4$ gives fruity smell of ethyl acetate.'
  },
  {
    id: 'chem-salt-08',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'NCERT Fact',
    front: 'List the five **Concentrated $\\text{H}_2\\text{SO}_4$ Group Anions** and their characteristic observations on heating with conc. $\\text{H}_2\\text{SO}_4$.',
    back: '1. **$\\text{Cl}^-$**: Colorless pungent **$\\text{HCl}$** gas; gives **dense white fumes** of $\\text{NH}_4\\text{Cl}$ with a glass rod dipped in $\\text{NH}_4\\text{OH}$.\n2. **$\\text{Br}^-$**: **Reddish-brown $\\text{Br}_2$** vapors (intensify on adding $\\text{MnO}_2$; turn starch paper yellow).\n3. **$\\text{I}^-$**: **Deep violet $\\text{I}_2$** vapors (turn starch paper blue-black).\n4. **$\\text{NO}_3^-$**: **Reddish-brown $\\text{NO}_2$** fumes that **intensify strongly on adding Copper turnings** (solution turns blue).\n5. **$\\text{C}_2\\text{O}_4^{2-}$**: Colorless mixture of **$\\text{CO} + \\text{CO}_2$** (turns lime water milky AND burns with a **blue flame** at tube mouth!).'
  },
  {
    id: 'chem-salt-09',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'Reaction',
    front: 'Write the three-step **Chromyl Chloride Test** confirming **Chloride ($\\text{Cl}^-$)** with exact chemical formulas and colors.',
    back: '1. Heat dry chloride salt with solid $\\text{K}_2\\text{Cr}_2\\text{O}_7$ and conc. $\\text{H}_2\\text{SO}_4$ $\\to$ **deep orange-red vapors** of **Chromyl Chloride ($\\text{CrO}_2\\text{Cl}_2$)** ($\\text{Cr} = +6$, tetrahedral):\n   $$4\\text{NaCl} + \\text{K}_2\\text{Cr}_2\\text{O}_7 + 6\\text{H}_2\\text{SO}_4 \\rightarrow 2\\mathbf{\\text{CrO}_2\\text{Cl}_2}\\uparrow + 2\\text{KHSO}_4 + 4\\text{NaHSO}_4 + 3\\text{H}_2\\text{O}$$\n2. Pass vapors into aqueous **$\\text{NaOH}$** $\\to$ **yellow solution** of **$\\text{Na}_2\\text{CrO}_4$**:\n   $$\\text{CrO}_2\\text{Cl}_2 + 4\\text{NaOH} \\rightarrow \\mathbf{\\text{Na}_2\\text{CrO}_4}\\text{ (yellow)} + 2\\text{NaCl} + 2\\text{H}_2\\text{O}$$\n3. Acidify with $\\text{CH}_3\\text{COOH}$ and add lead acetate $\\to$ **yellow ppt of $\\text{PbCrO}_4$**.'
  },
  {
    id: 'chem-salt-10',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'JEE Trap',
    front: 'Which chloride salts do **NOT** give the Chromyl Chloride Test, and why? What happens if $\\text{Br}^-$ or $\\text{I}^-$ is tested instead?',
    back: '**Exceptions (FAIL Chromyl Chloride Test)**:\n$$\\text{AgCl},\\quad \\text{HgCl}_2,\\quad \\text{Hg}_2\\text{Cl}_2,\\quad \\text{PbCl}_2,\\quad \\text{SnCl}_4,\\quad \\text{SbCl}_3$$\n**Reason**: These are predominantly **covalent / sparingly soluble chlorides** that do NOT readily release free $\\text{Cl}^-$ ions with conc. $\\text{H}_2\\text{SO}_4$!\n\n- **With $\\text{Br}^-$**: Reddish-brown $\\text{Br}_2$ vapors evolve, which dissolve in $\\text{NaOH}$ to give a **COLORLESS** solution ($\\text{NaBr} + \\text{NaOBr}$), NOT yellow $\\text{Na}_2\\text{CrO}_4$!'
  },
  {
    id: 'chem-salt-11',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'Reaction',
    front: 'Write the equations for the **Brown Ring Test** for **Nitrate ($\\text{NO}_3^-$)**. State the formula, oxidation state of $\\text{Fe}$, hybridization, and magnetic moment of the brown ring complex.',
    back: 'Add freshly prepared $\\text{FeSO}_4(aq)$ to nitrate solution, then pour conc. $\\text{H}_2\\text{SO}_4$ slowly along the test-tube wall:\n1. $\\text{NO}_3^- + 3\\text{Fe}^{2+} + 4\\text{H}^+ \\rightarrow \\text{NO} + 3\\text{Fe}^{3+} + 2\\text{H}_2\\text{O}$\n2. $[\\text{Fe(H}_2\\text{O)}_6]^{2+} + \\text{NO} \\rightarrow \\mathbf{[\\text{Fe(H}_2\\text{O)}_5(\\text{NO})]^{2+}}\\text{ (brown ring)} + \\text{H}_2\\text{O}$\n\n**Key Exam Facts**:\n- Formula: **$[\\text{Fe(H}_2\\text{O)}_5(\\text{NO})]\\text{SO}_4$**\n- $\\text{NO}$ acts as **$\\text{NO}^+$** $\\Rightarrow$ **$\\text{Fe} = +1$** ($3d^7$)\n- Hybridization: **$sp^3d^2$** (high-spin, **$3$ unpaired $e^-$**, **$\\mu = 3.87\\text{ BM}$**).\n- Note: $\\text{NO}_2^-, \\text{Br}^-, \\text{I}^-$ interfere with this test!'
  },
  {
    id: 'chem-salt-12',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'NCERT Fact',
    front: 'Compare the **$\\text{AgNO}_3$ test** (color & $\\text{NH}_4\\text{OH}$ solubility) and **Chlorine water + $\\text{CHCl}_3/\\text{CCl}_4$ Layer Test** for $\\text{Cl}^-, \\text{Br}^-,$ and $\\text{I}^-$.',
    back: '**$\\text{AgNO}_3$ Test** (in dil. $\\text{HNO}_3$):\n- **$\\text{AgCl}$**: **Curdy white** ppt, **completely soluble** in dil. $\\text{NH}_4\\text{OH}$ (forms $[\\text{Ag(NH}_3)_2]^+$).\n- **$\\text{AgBr}$**: **Pale yellow** ppt, **sparingly soluble** in dil. / soluble in conc. $\\text{NH}_4\\text{OH}$.\n- **$\\text{AgI}$**: **Bright yellow** ppt, **INSOLUBLE** in $\\text{NH}_4\\text{OH}$.\n\n**Layer Test** (add $\\text{Cl}_2$ water + $\\text{CHCl}_3$ or $\\text{CS}_2$ and shake):\n- **$\\text{Br}^-$**: Organic layer turns **orange-brown** ($\\text{Br}_2$).\n- **$\\text{I}^-$**: Organic layer turns **violet / purple** ($\\text{I}_2$).'
  },
  {
    id: 'chem-salt-13',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'Reaction',
    front: 'State the confirmatory tests for the two **Independent Group Anions**: **Sulfate ($\\text{SO}_4^{2-}$)** and **Phosphate ($\\text{PO}_4^{3-}$)**.',
    back: '- **Sulfate ($\\text{SO}_4^{2-}$)**:\n  - Add $\\text{BaCl}_2$ $\\to$ **white ppt of $\\text{BaSO}_4$**, which is **INSOLUBLE in conc. $\\text{HCl}$ and conc. $\\text{HNO}_3$** (distinguishes from $\\text{BaCO}_3, \\text{BaSO}_3, \\text{BaC}_2\\text{O}_4$ which dissolve in $\\text{HCl}$!).\n  - With lead acetate $\\to$ white $\\text{PbSO}_4$ soluble in excess hot ammonium acetate.\n- **Phosphate ($\\text{PO}_4^{3-}$)**:\n  - Boil with conc. $\\text{HNO}_3$ + excess **Ammonium Molybdate** $((\\text{NH}_4)_2\\text{MoO}_4)$ $\\to$ **canary yellow crystalline ppt** of **Ammonium Phosphomolybdate**:\n    $$\\mathbf{(\\text{NH}_4)_3\\text{PO}_4\\cdot 12\\text{MoO}_3} \\text{ or } (\\text{NH}_4)_3[\\text{PMo}_{12}\\text{O}_{40}]$$'
  },
  {
    id: 'chem-salt-14',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'Reaction',
    front: 'Write the reactions of **Lassaigne\'s Test** for Nitrogen in organic compounds. Give the exact formula of **Prussian Blue**, and name two N-containing compounds that **FAIL** this test.',
    back: 'Sodium fusion converts organic $\\text{C} + \\text{N} \\xrightarrow{\\text{Na}, \\Delta} \\text{NaCN}$.\n1. Boil SFE with $\\text{FeSO}_4$: $6\\text{CN}^- + \\text{Fe}^{2+} \\to [\\text{Fe(CN)}_6]^{4-}$\n2. Acidify with conc. $\\text{H}_2\\text{SO}_4$ (oxidizes some $\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$):\n   $$3[\\text{Fe(CN)}_6]^{4-} + 4\\text{Fe}^{3+} \\xrightarrow{x\\text{H}_2\\text{O}} \\mathbf{\\text{Fe}_4[\\text{Fe(CN)}_6]_3\\cdot x\\text{H}_2\\text{O}}\\text{ (Prussian blue)}$$\n   (Iron(III) hexacyanoferrate(II): outer Fe is $+3$, inner Fe is $+2$!)\n\n**JEE Traps (FAIL Lassaigne\'s N test)**:\n- **Hydrazine ($\\text{NH}_2\\text{NH}_2$), $\\text{NH}_2\\text{OH}$, $\\text{NH}_4\\text{Cl}$**: contain **NO carbon**, so $\\text{NaCN}$ cannot form!\n- **Diazonium salts**: lose $\\text{N}_2$ gas on heating before fusing with $\\text{Na}$.'
  },
  {
    id: 'chem-salt-15',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'JEE Trap',
    front: 'In Lassaigne\'s Test: (a) what happens when **BOTH $\\text{N}$ and $\\text{S}$** are present (e.g., thiourea)? (b) How does **excess $\\text{Na}$** change it? (c) Why must SFE be boiled with **conc. $\\text{HNO}_3$** before testing halogens?',
    back: '(a) **Both $\\text{N}$ & $\\text{S}$ present**: Fusion forms **$\\text{NaSCN}$**, which with $\\text{Fe}^{3+}$ gives a **BLOOD-RED color** of **$[\\text{Fe(SCN)}]^{2+}$** (NO Prussian blue!).\n(b) **With EXCESS Sodium metal**: $\\text{NaSCN}$ decomposes completely:\n$$\\text{NaSCN} + 2\\text{Na} \\xrightarrow{\\Delta} \\text{NaCN} + \\text{Na}_2\\text{S}$$\nallowing separate Prussian blue ($\\text{N}$) and violet nitroprusside ($\\text{S}$) tests!\n(c) **Before $\\text{AgNO}_3$ halogen test**: Boil SFE with **conc. $\\text{HNO}_3$** to decompose interfering $\\text{NaCN}$ ($\\to \\text{HCN}\\uparrow$) and $\\text{Na}_2\\text{S}$ ($\\to \\text{H}_2\\text{S}\\uparrow$), which would otherwise precipitate white $\\text{AgCN}$ or black $\\text{Ag}_2\\text{S}$!'
  },
  {
    id: 'chem-salt-16',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'Reaction',
    front: 'How is **Group 0 cation ($\\text{NH}_4^+$)** tested? Write the exact composition of **Nessler\'s Reagent** and the formula of the reddish-brown precipitate formed.',
    back: '1. Heat salt with $\\text{NaOH}$ $\\to$ pungent $\\text{NH}_3$ gas (turns moist red litmus blue; dense white fumes of $\\text{NH}_4\\text{Cl}$ with $\\text{HCl}$ rod).\n2. **Nessler\'s Reagent** = **Alkaline Potassium Tetraiodomercurate(II)** ($\\mathbf{\\text{K}_2[\\text{HgI}_4] + \\text{KOH}}$):\n   $$2\\text{K}_2[\\text{HgI}_4] + \\text{NH}_3 + 3\\text{KOH} \\rightarrow \\mathbf{\\text{H}_2\\text{N}-\\text{Hg}-\\text{O}-\\text{Hg}-\\text{I}}\\downarrow\\text{ (reddish-brown)} + 7\\text{KI} + 2\\text{H}_2\\text{O}$$\n   The reddish-brown ppt is **Iodide of Millon\'s base** ($\\text{HgO}\\cdot\\text{Hg(NH}_2)\\text{I}$).'
  },
  {
    id: 'chem-salt-17',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'NCERT Fact',
    front: 'Memorize the **Master Cation Analysis Table (Groups I to VI)**: Group Reagent and Precipitate Form for every group.',
    back: '- **Group I** ($\\text{Pb}^{2+}, \\text{Ag}^+, \\text{Hg}_2^{2+}$): **dil. $\\text{HCl}$** $\\to$ **Chlorides**\n- **Group II** ($\\text{Pb}^{2+}, \\text{Cu}^{2+}, \\text{Hg}^{2+}, \\text{Bi}^{3+}, \\text{Cd}^{2+}, \\text{As}^{3+}, \\text{Sb}^{3+}, \\text{Sn}^{2+/4+}$): **$\\text{H}_2\\text{S}$ in dil. $\\text{HCl}$** $\\to$ **Sulfides**\n- **Group III** ($\\text{Fe}^{3+}, \\text{Al}^{3+}, \\text{Cr}^{3+}$): **$\\text{NH}_4\\text{OH}$ in presence of excess $\\text{NH}_4\\text{Cl}$** $\\to$ **Hydroxides**\n- **Group IV** ($\\text{Zn}^{2+}, \\text{Mn}^{2+}, \\text{Ni}^{2+}, \\text{Co}^{2+}$): **$\\text{H}_2\\text{S}$ in $\\text{NH}_4\\text{OH} + \\text{NH}_4\\text{Cl}$** $\\to$ **Sulfides**\n- **Group V** ($\\text{Ba}^{2+}, \\text{Sr}^{2+}, \\text{Ca}^{2+}$): **$(\\text{NH}_4)_2\\text{CO}_3$ in $\\text{NH}_4\\text{OH} + \\text{NH}_4\\text{Cl}$** $\\to$ **Carbonates**\n- **Group VI** ($\\text{Mg}^{2+}$): **$\\text{Na}_2\\text{HPO}_4$ in $\\text{NH}_4\\text{OH} + \\text{NH}_4\\text{Cl}$** $\\to$ $\\text{Mg(NH}_4)\\text{PO}_4$.'
  },
  {
    id: 'chem-salt-18',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'Concept',
    front: 'Explain the role of the **Common Ion Effect** in Group II ($\\text{HCl} + \\text{H}_2\\text{S}$), Group III ($\\text{NH}_4\\text{Cl} + \\text{NH}_4\\text{OH}$), and Group IV ($\\text{NH}_4\\text{OH} + \\text{H}_2\\text{S}$).',
    back: '1. **Group II ($\\text{HCl} + \\text{H}_2\\text{S}$)**: $\\text{H}^+$ from strong $\\text{HCl}$ suppresses ionization of weak $\\text{H}_2\\text{S}$, keeping $[\\text{S}^{2-}]$ **very low** so ONLY low-$K_{sp}$ Group II sulfides precipitate (NOT higher-$K_{sp}$ Group IV sulfides!).\n2. **Group III ($\\text{NH}_4\\text{Cl} + \\text{NH}_4\\text{OH}$)**: $\\text{NH}_4^+$ from strong $\\text{NH}_4\\text{Cl}$ suppresses ionization of weak $\\text{NH}_4\\text{OH}$, keeping $[\\text{OH}^-]$ low so ONLY very low-$K_{sp}$ Group III hydroxides ($\\text{Fe, Al, Cr}$) precipitate — preventing $\\text{Zn(OH)}_2, \\text{Mn(OH)}_2, \\text{Mg(OH)}_2$!\n3. **Group IV ($\\text{NH}_4\\text{OH} + \\text{H}_2\\text{S}$)**: $\\text{OH}^-$ removes $\\text{H}^+$ from $\\text{H}_2\\text{S}$, **increasing $[\\text{S}^{2-}]$** so higher-$K_{sp}$ Group IV sulfides precipitate.'
  },
  {
    id: 'chem-salt-19',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'Reaction',
    front: 'How are the three white Group I chlorides (**$\\text{PbCl}_2, \\text{AgCl}, \\text{Hg}_2\\text{Cl}_2$**) separated and confirmed?',
    back: '1. **Boil with Hot Water**: ONLY **$\\text{PbCl}_2$ dissolves**! Cool or treat filtrate with:\n   - $\\text{KI}$ $\\to$ yellow ppt **$\\text{PbI}_2$** (dissolves on boiling, recrystallizes as **golden spangles** on cooling!).\n   - $\\text{K}_2\\text{CrO}_4$ $\\to$ yellow ppt **$\\text{PbCrO}_4$** (soluble in $\\text{NaOH}$). (Note: $\\text{Pb}^{2+}$ appears in BOTH Group I and Group II because $\\text{PbCl}_2$ is appreciably soluble!)\n2. **Treat remaining residue with $\\text{NH}_4\\text{OH}$**:\n   - **$\\text{AgCl}$ dissolves** forming colorless $[\\text{Ag(NH}_3)_2]\\text{Cl}$ (re-precipitates white $\\text{AgCl}$ with dil. $\\text{HNO}_3$).\n   - **$\\text{Hg}_2\\text{Cl}_2$ turns BLACK**: $\\text{Hg}_2\\text{Cl}_2 + 2\\text{NH}_3 \\to \\mathbf{\\text{Hg}\\text{ (black)} + \\text{Hg(NH}_2)\\text{Cl}\\text{ (white)}} + \\text{NH}_4\\text{Cl}$.'
  },
  {
    id: 'chem-salt-20',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'NCERT Fact',
    front: 'Memorize the **Group II Sulfide Precipitate Colors** and how Group IIA (Copper group) is separated from Group IIB (Arsenic group).',
    back: '**Colors of Group II Sulfides**:\n- **Black**: $\\text{PbS},\\ \\text{CuS},\\ \\text{HgS}$ ($\\text{HgS}$ is insoluble even in boiling $50\\%\\ \\text{HNO}_3$; dissolves ONLY in aqua regia!)\n- **Dark brown / Brown-black**: $\\text{Bi}_2\\text{S}_3$, $\\text{SnS}$ (brown)\n- **Yellow**: **$\\text{CdS}$**, **$\\text{As}_2\\text{S}_3$**, **$\\text{SnS}_2$**\n- **Orange**: **$\\text{Sb}_2\\text{S}_3$**\n\n**IIA vs IIB Separation**: Treat with **Yellow Ammonium Sulfide $((\\text{NH}_4)_2\\text{S}_x)$**:\n- **Group IIB** ($\\text{As, Sb, Sn}$ sulfides) **DISSOLVE** forming soluble thiosalts ($\\text{AsS}_4^{3-}, \\text{SbS}_4^{3-}, \\text{SnS}_3^{2-}$).\n- **Group IIA** ($\\text{Pb, Hg, Cu, Bi, Cd}$) remain **INSOLUBLE**.'
  },
  {
    id: 'chem-salt-21',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'Reaction',
    front: 'List the three confirmatory tests for **$\\text{Cu}^{2+}$** and explain how $\\text{Cd}^{2+}$ is detected in the presence of $\\text{Cu}^{2+}$ using $\\text{KCN}$.',
    back: '**Confirmatory tests for $\\text{Cu}^{2+}$**:\n1. Excess $\\text{NH}_4\\text{OH}$ $\\to$ **deep blue** solution of **$[\\text{Cu(NH}_3)_4]^{2+}$**.\n2. $\\text{K}_4[\\text{Fe(CN)}_6]$ in acetic acid $\\to$ **chocolate-brown ppt** of **$\\text{Cu}_2[\\text{Fe(CN)}_6]$**.\n3. $\\text{KI}$ $\\to$ white ppt of $\\text{Cu}_2\\text{I}_2$ + brown $\\text{I}_2$.\n\n**Separating $\\text{Cu}^{2+}$ & $\\text{Cd}^{2+}$ (JEE Favorite!)**: Add excess **$\\text{KCN}$** then pass $\\text{H}_2\\text{S}$:\n- $\\text{Cu}^{2+}$ forms ultra-stable **$[\\text{Cu(CN)}_4]^{3-}$** $\\Rightarrow$ **NO $\\text{CuS}$ ppt**.\n- $\\text{Cd}^{2+}$ forms less stable $[\\text{Cd(CN)}_4]^{2-}$ $\\Rightarrow$ precipitates **yellow $\\text{CdS}$**!'
  },
  {
    id: 'chem-salt-22',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'JEE Trap',
    front: 'Before precipitating **Group III cations ($\\text{Fe}^{3+}, \\text{Al}^{3+}, \\text{Cr}^{3+}$)**, why MUST we boil the Group II filtrate to expel $\\text{H}_2\\text{S}$ and then add **conc. $\\text{HNO}_3$**? State the hydroxide colors.',
    back: '1. **Boil off $\\text{H}_2\\text{S}$**: Otherwise adding $\\text{NH}_4\\text{OH}$ would prematurely precipitate Group IV sulfides!\n2. **Add conc. $\\text{HNO}_3$ & boil**: Oxidizes any **$\\text{Fe}^{2+}$ to $\\text{Fe}^{3+}$**, because **$K_{sp}(\\text{Fe(OH)}_3) \\approx 10^{-38} \\ll K_{sp}(\\text{Fe(OH)}_2) \\approx 10^{-15}$** — $\\text{Fe(OH)}_2$ would NOT precipitate completely in $\\text{NH}_4\\text{Cl} + \\text{NH}_4\\text{OH}$!\n\n**Group III Hydroxide Ppt Colors**:\n- **$\\text{Fe(OH)}_3$**: **Reddish-brown** (insoluble in excess $\\text{NaOH}$)\n- **$\\text{Al(OH)}_3$**: **Gelatinous white** (amphoteric — **dissolves in excess $\\text{NaOH}$** as $[\\text{Al(OH)}_4]^-$)\n- **$\\text{Cr(OH)}_3$**: **Dirty green / greyish-green** (dissolves in $\\text{NaOH} + \\text{H}_2\\text{O}_2$ giving yellow $\\text{Na}_2\\text{CrO}_4$).'
  },
  {
    id: 'chem-salt-23',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'Reaction',
    front: 'Give the confirmatory tests for **$\\text{Fe}^{3+}$**, **$\\text{Fe}^{2+}$**, and **$\\text{Al}^{3+}$** (Lake Test). Compare Prussian blue vs Turnbull\'s blue!',
    back: '- **$\\text{Fe}^{3+}$**:\n  - $+ \\text{K}_4[\\text{Fe(CN)}_6] \\to$ **Prussian blue** ($\\text{Fe}_4[\\text{Fe(CN)}_6]_3$).\n  - $+ \\text{KSCN} \\to$ **blood-red color** of **$[\\text{Fe(SCN)(H}_2\\text{O)}_5]^{2+}$** (disappears on adding $\\text{F}^-$ due to colorless $[\\text{FeF}_6]^{3-}$!).\n- **$\\text{Fe}^{2+}$**:\n  - $+ \\text{K}_3[\\text{Fe(CN)}_6] \\to$ **Turnbull\'s blue** (deep blue; modern Mössbauer shows it has the **EXACT same composition** as Prussian blue: $\\text{Fe}^{\\text{III}}[\\text{Fe}^{\\text{II}}(\\text{CN})_6]^-$!).\n  - $+ \\text{K}_4[\\text{Fe(CN)}_6] \\to$ white ppt turning pale blue in air.\n- **$\\text{Al}^{3+}$ (Blue Lake Test)**: Dissolve $\\text{Al(OH)}_3$ in dil. $\\text{HCl}$, add 2 drops blue litmus (turns red), then add $\\text{NH}_4\\text{OH}$ dropwise $\\to$ **blue floating precipitate ("blue lake")** as white $\\text{Al(OH)}_3$ adsorbs blue litmus dye!'
  },
  {
    id: 'chem-salt-24',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'NCERT Fact',
    front: 'Memorize the **Group IV Sulfide Precipitate Colors** ($\\text{ZnS}, \\text{MnS}, \\text{NiS}, \\text{CoS}$) and their solubility in cold dil. $\\text{HCl}$.',
    back: '- **$\\text{ZnS}$**: **Dirty white / dull white** (soluble in dil. $\\text{HCl}$)\n- **$\\text{MnS}$**: **Buff / flesh-colored / light pink** (soluble in dil. $\\text{HCl}$)\n- **$\\text{NiS}$**: **Black** (**INSOLUBLE** in cold dil. $\\text{HCl}$ once precipitated!)\n- **$\\text{CoS}$**: **Black** (**INSOLUBLE** in cold dil. $\\text{HCl}$ once precipitated!)\n\n(Both $\\text{NiS}$ and $\\text{CoS}$ dissolve in **aqua regia** or $\\text{HCl} + \\text{KClO}_3$!)'
  },
  {
    id: 'chem-salt-25',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'Reaction',
    front: 'Write the confirmatory tests for **$\\text{Ni}^{2+}$**, **$\\text{Co}^{2+}$**, **$\\text{Zn}^{2+}$**, and **$\\text{Mn}^{2+}$**.',
    back: '- **$\\text{Ni}^{2+}$**: Alkaline **Dimethylglyoxime (DMG)** + $\\text{NH}_4\\text{OH}$ $\\to$ **bright rosy-red / scarlet ppt** of **$[\\text{Ni(DMG)}_2]$** (square planar, $dsp^2$, diamagnetic, stabilized by 2 intramolecular H-bonds + 2 chelate rings!).\n- **$\\text{Co}^{2+}$**:\n  - $\\text{KNO}_2 + \\text{CH}_3\\text{COOH}$ $\\to$ **yellow ppt** of **$\\text{K}_3[\\text{Co(NO}_2)_6]$** (Fischer\'s salt).\n  - $\\text{NH}_4\\text{SCN}$ + amyl alcohol/ether $\\to$ **deep blue** organic layer of **$[\\text{Co(SCN)}_4]^{2-}$**.\n- **$\\text{Zn}^{2+}$**: $\\text{K}_4[\\text{Fe(CN)}_6]$ $\\to$ **bluish-white ppt** $\\text{Zn}_2[\\text{Fe(CN)}_6]$ (or $\\text{K}_2\\text{Zn}_3[\\text{Fe(CN)}_6]_2$).\n- **$\\text{Mn}^{2+}$**: Boil with $\\text{PbO}_2 + \\text{conc. HNO}_3$ $\\to$ **pink/purple $\\text{HMnO}_4$**.'
  },
  {
    id: 'chem-salt-26',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'JEE Trap',
    front: 'For **Group V cations ($\\text{Ba}^{2+}, \\text{Sr}^{2+}, \\text{Ca}^{2+}$)**, what is the **MANDATORY sequence** of confirmatory tests after dissolving the white carbonates in $\\text{CH}_3\\text{COOH}$, and why?',
    back: 'Mandatory order: **$\\text{Ba}^{2+} \\longrightarrow \\text{Sr}^{2+} \\longrightarrow \\text{Ca}^{2+}$** (NEVER out of order!):\n1. **Test for $\\text{Ba}^{2+}$**: Add **$\\text{K}_2\\text{CrO}_4$** $\\to$ **yellow ppt of $\\text{BaCrO}_4$** (insoluble in $\\text{CH}_3\\text{COOH}$; $\\text{SrCrO}_4/\\text{CaCrO}_4$ stay soluble).\n2. **Test for $\\text{Sr}^{2+}$** (after removing $\\text{Ba}^{2+}$): Add **$(\\text{NH}_4)_2\\text{SO}_4$** $\\to$ **white ppt of $\\text{SrSO}_4$** (if $\\text{Ba}^{2+}$ weren\'t removed first, it would give false-positive white $\\text{BaSO}_4$!).\n3. **Test for $\\text{Ca}^{2+}$** (after removing $\\text{Ba}^{2+}, \\text{Sr}^{2+}$): Add **$(\\text{NH}_4)_2\\text{C}_2\\text{O}_4$** $\\to$ **white ppt of $\\text{CaC}_2\\text{O}_4$** (if $\\text{Ba}^{2+}/\\text{Sr}^{2+}$ remained, they would also precipitate as oxalates!).'
  },
  {
    id: 'chem-salt-27',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'Reaction',
    front: 'How is **Group VI cation ($\\text{Mg}^{2+}$)** confirmed in salt analysis? Why is $\\text{Mg}^{2+}$ NOT precipitated in Group V?',
    back: '- **Why NOT in Group V?**: $\\text{NH}_4\\text{Cl}$ suppresses $[\\text{CO}_3^{2-}]$ (via $\\text{NH}_4^+ + \\text{CO}_3^{2-} \\rightleftharpoons \\text{NH}_3 + \\text{HCO}_3^-$) so the relatively high $K_{sp}$ of $\\text{MgCO}_3$ is not exceeded.\n- **Confirmatory Tests for $\\text{Mg}^{2+}$**:\n  1. Add $\\text{NH}_4\\text{Cl} + \\text{NH}_4\\text{OH} + \\text{Na}_2\\text{HPO}_4$ (scratch tube wall) $\\to$ **white crystalline ppt** of **$\\text{Mg(NH}_4)\\text{PO}_4$**.\n  2. **Magneson reagent** ($p$-nitrobenzeneazoresorcinol) + $\\text{NaOH}$ $\\to$ **sky-blue precipitate**.'
  },
  {
    id: 'chem-salt-28',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'Concept',
    front: 'State the key experimental precautions and stoichiometry for titrating **$\\text{KMnO}_4$ vs Oxalic Acid** ($\\text{H}_2\\text{C}_2\\text{O}_4\\cdot 2\\text{H}_2\\text{O}$, $M = 126$).',
    back: '$$2\\text{MnO}_4^- + 5\\text{C}_2\\text{O}_4^{2-} + 16\\text{H}^+ \\rightarrow 2\\text{Mn}^{2+} + 10\\text{CO}_2 + 8\\text{H}_2\\text{O}$$\nEquivalence: $5\\,M_1 V_1(\\text{KMnO}_4) = 2\\,M_2 V_2(\\text{oxalic acid})$.\n\n**4 Key Precautions (JEE Practical)**:\n1. **Self-indicator**: $\\text{KMnO}_4$ itself gives a permanent **pale pink** endpoint.\n2. **Heat to $60\\text{--}70^\\circ\\text{C}$** before titrating (reaction is slow at RT; do NOT boil or oxalic acid decomposes!).\n3. **Autocatalysis**: $\\text{Mn}^{2+}$ formed accelerates the reaction after the first few drops.\n4. **Acidify ONLY with dil. $\\text{H}_2\\text{SO}_4$** (NOT $\\text{HCl}$ — gets oxidized to $\\text{Cl}_2$; NOT $\\text{HNO}_3$ — itself an oxidizer!).'
  },
  {
    id: 'chem-salt-29',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'JEE Trap',
    front: 'State the formula, molar mass, stoichiometry, and TWO crucial precautions for titrating **$\\text{KMnO}_4$ vs Mohr\'s Salt**.',
    back: '**Mohr\'s Salt**: $\\text{FeSO}_4\\cdot(\\text{NH}_4)_2\\text{SO}_4\\cdot 6\\text{H}_2\\text{O}$, molar mass **$M = 392\\text{ g/mol}$**, $n$-factor $= 1$ ($\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$).\n$$\\text{MnO}_4^- + 5\\text{Fe}^{2+} + 8\\text{H}^+ \\rightarrow \\text{Mn}^{2+} + 5\\text{Fe}^{3+} + 4\\text{H}_2\\text{O}$$\nEquivalence: $5\\,M_1 V_1(\\text{KMnO}_4) = 1\\,M_2 V_2(\\text{Mohr\'s salt})$.\n\n**2 Crucial Traps**:\n1. **Do NOT heat** (perform at **room temperature**! Unlike oxalic acid, $\\text{Fe}^{2+}$ reacts instantaneously at RT, and heating causes aerial oxidation of $\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$!).\n2. **Add dil. $\\text{H}_2\\text{SO}_4$ while preparing Mohr\'s salt solution** to prevent **hydrolysis of $\\text{Fe}^{2+}$** to $\\text{Fe(OH)}_2$!'
  },
  {
    id: 'chem-salt-30',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'Concept',
    front: 'Give the pH transition ranges, color changes, and correct acid-base titration pairings for **Methyl Orange** and **Phenolphthalein**.',
    back: '- **Methyl Orange**: $\\text{pH } \\mathbf{3.1\\text{--}4.4}$; **Red (acidic) $\\leftrightarrow$ Yellow (basic)**.\n  - Best for **Strong Acid + Weak Base** (e.g., $\\text{HCl}$ vs $\\text{Na}_2\\text{CO}_3$ or $\\text{NH}_4\\text{OH}$, equivalence $\\text{pH} < 7$).\n- **Phenolphthalein**: $\\text{pH } \\mathbf{8.3\\text{--}10.0}$; **Colorless (acidic) $\\leftrightarrow$ Pink (basic)**.\n  - Best for **Weak Acid + Strong Base** (e.g., $\\text{H}_2\\text{C}_2\\text{O}_4$ or $\\text{CH}_3\\text{COOH}$ vs $\\text{NaOH}$, equivalence $\\text{pH} > 7$).\n- **Strong Acid + Strong Base**: Either indicator works.\n- **Weak Acid + Weak Base**: NO sharp pH jump $\\Rightarrow$ neither indicator is suitable!'
  },
  {
    id: 'chem-salt-31',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'NCERT Fact',
    front: 'Compare **Lyophilic** vs **Lyophobic** sols (JEE Practical Chemistry syllabus), including preparation and charge of $\\text{Fe(OH)}_3$ and $\\text{As}_2\\text{S}_3$ sols.',
    back: '- **Lyophilic sols** (starch, gum, egg albumin): Solvent-loving, prepared by simple mixing, **reversible**, very stable, NOT easily coagulated by electrolytes.\n- **Lyophobic sols**: Solvent-hating, need special methods, **irreversible**, easily coagulated by electrolytes (Hardy-Schulze rule: higher valency of opposite ion $\\Rightarrow$ greater coagulating power).\n  - **$\\text{Fe(OH)}_3$ sol** (drop $\\text{FeCl}_3$ into boiling water): **Red, POSITIVELY charged** (adsorbs $\\text{Fe}^{3+}$; coagulated best by $\\text{PO}_4^{3-} > \\text{SO}_4^{2-} > \\text{Cl}^-$).\n  - **$\\text{As}_2\\text{S}_3$ sol** (pass $\\text{H}_2\\text{S}$ into $\\text{As}_2\\text{O}_3$ soln): **Yellow, NEGATIVELY charged** (adsorbs $\\text{S}^{2-}$; coagulated best by $\\text{Al}^{3+} > \\text{Ba}^{2+} > \\text{Na}^+$).'
  },
  {
    id: 'chem-salt-32',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'JEE Trap',
    front: 'In the practical **Enthalpy of Neutralization** experiment, what is $\\Delta_{\\text{neut}}H$ for Strong Acid + Strong Base, why is it smaller for Weak Acid + Strong Base, and what is the famous **$\\text{HF}$** exception?',
    back: '- **Strong Acid + Strong Base**: Always **$-57.1\\text{ kJ/mol}$** ($-13.7\\text{ kcal/mol}$) per equivalent, corresponding to $\\text{H}^+(aq) + \\text{OH}^-(aq) \\to \\text{H}_2\\text{O}(l)$.\n- **Weak Acid (e.g., $\\text{CH}_3\\text{COOH}$) + Strong Base**: **Less exothermic** ($|\\Delta H| < 57.1\\text{ kJ/mol}$) because part of the heat is consumed in **ionizing the weak acid**.\n- **JEE Trap — $\\text{HF} + \\text{NaOH}$**: Even though $\\text{HF}$ is a weak acid, $|\\Delta_{\\text{neut}}H| \\approx \\mathbf{68.6\\text{ kJ/mol}} > 57.1\\text{ kJ/mol}$ because of the **enormously exothermic hydration enthalpy of small $\\text{F}^-$ ions**!'
  },
  {
    id: 'chem-salt-33',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'Reaction',
    front: 'Recall the reactants and products of the 4 standard **Organic Preparations** in the JEE Main Practical Chemistry syllabus: Acetanilide, $p$-Nitroacetanilide, Iodoform, and Dibenzalacetone.',
    back: '1. **Acetanilide**: Aniline $+ \\text{Ac}_2\\text{O}$ (acetic anhydride) in glacial $\\text{CH}_3\\text{COOH}$ (+ Zn dust to prevent oxidation) $\\to \\text{PhNHCOCH}_3$ (white flaky crystals).\n2. **$p$-Nitroacetanilide**: Acetanilide $+ \\text{conc. HNO}_3 + \\text{conc. H}_2\\text{SO}_4$ at $0\\text{--}5^\\circ\\text{C}$ ($-\\text{NHCOCH}_3$ is $o,p$-directing & bulky $\\Rightarrow$ major **para**).\n3. **Iodoform ($\\text{CHI}_3$)**: Ethanol or Acetone $+ \\text{I}_2 + \\text{NaOH}$ (or $\\text{Na}_2\\text{CO}_3$) $\\to$ **yellow crystalline $\\text{CHI}_3$** (antiseptic smell).\n4. **Dibenzalacetone**: $2\\,\\text{PhCHO} + \\text{CH}_3\\text{COCH}_3 \\xrightarrow{\\text{dil. NaOH}}$ **pale yellow** $\\text{PhCH}=\\text{CH}-\\text{CO}-\\text{CH}=\\text{CHPh}$ (Claisen-Schmidt condensation!).'
  },
  {
    id: 'chem-salt-34',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'Reaction',
    front: 'Summarize the practical tests for **Unsaturation**, **Alcohols** (Lucas & CAN), and **Phenols** (Neutral $\\text{FeCl}_3$ & Liebermann).',
    back: '- **Unsaturation ($\\text{C}=\\text{C}, \\text{C}\\equiv\\text{C}$)**: Decolorizes orange **$\\text{Br}_2/\\text{CCl}_4$** (no $\\text{HBr}$) and purple **Baeyer\'s reagent** (cold dil. alkaline $\\text{KMnO}_4 \\to$ brown $\\text{MnO}_2$).\n- **Alcohols**:\n  - **Ceric Ammonium Nitrate (CAN)**: Turns yellow reagent **wine-red**.\n  - **Lucas Test ($\\text{conc. HCl} + \\text{anhyd. ZnCl}_2$)**: **$3^\\circ$** alcohol gives **immediate turbidity**; **$2^\\circ$** in **$\\sim 5\\text{ min}$**; **$1^\\circ$** gives **NO turbidity at RT** (carbocation stability!).\n- **Phenols**: **Neutral $\\text{FeCl}_3$** gives **violet/purple** complex $[\\text{Fe(OPh)}_6]^{3-}$; **$\\text{Br}_2$ water** gives white ppt of $2,4,6$-tribromophenol; **Liebermann nitroso test** ($\\text{NaNO}_2 + \\text{conc. H}_2\\text{SO}_4$) gives blue/green $\\xrightarrow{\\text{H}_2\\text{O}}$ red $\\xrightarrow{\\text{NaOH}}$ blue.'
  },
  {
    id: 'chem-salt-35',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'JEE Trap',
    front: 'Compare the functional group tests for **Aldehydes**, **Ketones**, and **Carboxylic Acids**: 2,4-DNP, Tollens\', Fehling\'s, Schiff\'s, and $\\text{NaHCO}_3$. State the famous **Benzaldehyde** and **Picric Acid** traps!',
    back: '- **2,4-DNP (Brady\'s reagent)**: Yellow/orange-red ppt with **BOTH** aldehydes and ketones.\n- **Tollens\' Reagent ($[\\text{Ag(NH}_3)_2]^+$)**: **Silver mirror** with aliphatic AND aromatic aldehydes (also **$\\text{HCOOH}$** & $\\alpha$-hydroxy ketones!).\n- **Fehling\'s Test (brick-red $\\text{Cu}_2\\text{O}$)**: Positive for aliphatic aldehydes, **NEGATIVE for Benzaldehyde** (aromatic aldehydes do NOT reduce Fehling\'s!).\n- **Schiff\'s Reagent**: Restores **magenta/pink** color with aldehydes (ketones do not).\n- **$\\text{NaHCO}_3$ Test**: Brisk $\\text{CO}_2$ effervescence with **$-\\text{COOH}$** (and strongly acidic **Picric acid** $2,4,6$-trinitrophenol & sulfonic acids — phenol does NOT react!).'
  },
  {
    id: 'chem-salt-36',
    chapterId: 'chem-salt',
    subject: 'chemistry',
    chapter: 'Practical Chemistry & Salt Analysis',
    tag: 'Reaction',
    front: 'Summarize the practical tests for **Amines** (Carbylamine, Hinsberg, Azo Dye), **Carbohydrates** (Molisch), and **Proteins** (Biuret & Ninhydrin).',
    back: '- **Carbylamine Test** ($\\text{CHCl}_3 + \\text{alc. KOH}, \\Delta$): Foul-smelling isocyanide ($\\text{R}-\\text{NC}$) given **ONLY by $1^\\circ$ amines** (aliphatic & aromatic).\n- **Hinsberg Test ($\\text{PhSO}_2\\text{Cl} + \\text{KOH}$)**:\n  - **$1^\\circ$ amine**: Clear solution in $\\text{KOH}$ (acidic $\\text{N}-\\text{H}$ sulfonamide dissolves; precipitates on adding $\\text{HCl}$).\n  - **$2^\\circ$ amine**: **Insoluble** sulfonamide in $\\text{KOH}$.\n  - **$3^\\circ$ amine**: **No reaction**.\n- **Azo Dye Test** ($\\text{NaNO}_2/\\text{HCl}$ at $0\\text{--}5^\\circ\\text{C}$, then alk. $\\beta$-naphthol): **Orange-red dye** for **$1^\\circ$ aromatic amines**.\n- **Molisch Test** ($\\alpha$-naphthol + conc. $\\text{H}_2\\text{SO}_4$): **Violet ring** at junction for **all carbohydrates**.\n- **Biuret Test** (alk. $\\text{CuSO}_4$): **Violet** for proteins ($\\ge 2$ peptide bonds); **Ninhydrin**: **Violet/purple** for $\\alpha$-amino acids (yellow for proline!).'
  },
];
