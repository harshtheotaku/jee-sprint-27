// JEE Main 2027 Physical Chemistry Revision Flashcards (Part 1: 7 Chapters)
// Chapters: Mole Concept, Atomic Structure, Thermodynamics, Equilibrium, Solutions, Electrochemistry, Chemical Kinetics

export const CHEMISTRY_FC_1 = [
  // =========================================================================
  // CHAPTER 1: MOLE CONCEPT & STOICHIOMETRY (36 cards)
  // =========================================================================
  {
    id: 'chem-mole-01',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Formula',
    front: 'What are the three fundamental ways to calculate the number of moles $n$, and what is the molar volume of an ideal gas at Old STP vs New IUPAC STP?',
    back: '$n = \\frac{\\text{Given mass } (w)}{\\text{Molar mass } (M)} = \\frac{\\text{Number of particles } (N)}{N_A} = \\frac{V_{\\text{STP}}}{V_m}$\n\n• $N_A = 6.022 \\times 10^{23}\\text{ mol}^{-1}$\n• **Old STP** ($0^\\circ\\text{C}, 1\\text{ atm}$): $V_m = 22.4\\text{ L}$\n• **New IUPAC STP** ($0^\\circ\\text{C}, 1\\text{ bar}$): $V_m = 22.7\\text{ L}$'
  },
  {
    id: 'chem-mole-02',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Concept',
    front: 'Define $1\\text{ amu}$ (or $1\\text{ u}$, unified mass) and give its exact relation with Avogadro’s number $N_A$.',
    back: '$1\\text{ u} = \\frac{1}{12} \\times (\\text{mass of one } ^{12}\\text{C atom})$\n\n$1\\text{ u} = \\frac{1}{N_A}\\text{ g} = 1.66056 \\times 10^{-24}\\text{ g} = 1.66 \\times 10^{-27}\\text{ kg}$\n\nNote: Mass of $1\\text{ atom}$ in $\\text{u}$ has the same numerical value as molar mass in $\\text{g mol}^{-1}$.'
  },
  {
    id: 'chem-mole-03',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Formula',
    front: 'How do you calculate the average atomic mass of an element from isotopic abundances and the average molar mass $M_{\\text{mix}}$ of a gas mixture?',
    back: '• **Average atomic mass**: $M_{\\text{avg}} = \\frac{\\sum (\\text{\\% abundance}_i \\times M_i)}{100}$\n• **Gas mixture**: $M_{\\text{mix}} = \\frac{\\sum n_i M_i}{\\sum n_i} = \\sum \\chi_i M_i$\n\nTip: For a binary mixture, $M_{\\text{mix}}$ always lies strictly between $M_1$ and $M_2$.'
  },
  {
    id: 'chem-mole-04',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Formula',
    front: 'Define Vapour Density (VD) of a gas and write its relation with Molar Mass $M$.',
    back: '$\\text{VD} = \\frac{\\text{Density of gas}}{\\text{Density of } \\text{H}_2\\text{ at same } T, P} = \\frac{M_{\\text{gas}}}{M_{\\text{H}_2}} = \\frac{M_{\\text{gas}}}{2}$\n\nTherefore: $M = 2 \\times \\text{VD}$\n\nMore generally, relative density of gas $A$ w.r.t. gas $B$ is $d_{A/B} = M_A / M_B$.'
  },
  {
    id: 'chem-mole-05',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Concept',
    front: 'How are Empirical Formula (EF) and Molecular Formula (MF) related?',
    back: '$\\text{MF} = (\\text{EF})_n$, where $n = \\frac{\\text{Molecular Mass}}{\\text{Empirical Formula Mass}}$\n\nSteps to find EF: Divide $\\%\\text{ mass}$ of each element by its atomic mass $\\to$ divide all quotients by the smallest quotient $\\to$ convert to simplest whole-number ratio.'
  },
  {
    id: 'chem-mole-06',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Shortcut',
    front: 'A biomolecule (like insulin or haemoglobin) contains $x\\%$ by mass of an element of atomic mass $A$. What is its MINIMUM molecular mass?',
    back: 'Minimum molecular mass assumes at least **$1\\text{ atom}$** of that element per molecule:\n\n$M_{\\min} = \\frac{A \\times 100}{x}$\n\nExample: Insulin contains $3.4\\%$ S ($A = 32$) $\\implies M_{\\min} = \\frac{32 \\times 100}{3.4} \\approx 941.2\\text{ g mol}^{-1}$.'
  },
  {
    id: 'chem-mole-07',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Shortcut',
    front: 'What is the fastest way to identify the Limiting Reagent (LR) in $aA + bB \\to cC$?',
    back: 'Compute the ratio $\\frac{\\text{Initial moles}}{\\text{Stoichiometric coefficient}}$ for each reactant:\n\nCompare $\\frac{n_A}{a}$ vs $\\frac{n_B}{b}$. The reactant with the **SMALLEST** ratio is the Limiting Reagent!\n\nMoles of product formed $= c \\times \\left(\\frac{n_{\\text{LR}}}{\\text{coeff}_{\\text{LR}}}\\right)$.'
  },
  {
    id: 'chem-mole-08',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Formula',
    front: 'How is Percentage Yield defined, and how do you handle a multi-step sequential reaction with yields $y_1\\%, y_2\\%, y_3\\%$?',
    back: '$\\text{\\% Yield} = \\frac{\\text{Actual yield}}{\\text{Theoretical yield}} \\times 100$\n\nFor sequential steps $A \\xrightarrow{y_1\\%} B \\xrightarrow{y_2\\%} C \\xrightarrow{y_3\\%} D$:\nMultiply the fractional yields: $\\text{Overall yield} = \\left(\\frac{y_1}{100}\\right)\\left(\\frac{y_2}{100}\\right)\\left(\\frac{y_3}{100}\\right) \\times 100\\%$.'
  },
  {
    id: 'chem-mole-09',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Concept',
    front: 'How is Percentage Purity of a sample calculated in gravimetric/stoichiometric problems?',
    back: '$\\text{\\% Purity} = \\frac{\\text{Mass of pure substance reacted}}{\\text{Total mass of impure sample taken}} \\times 100$\n\nKey rule: Only the **pure** portion participates in the chemical reaction; inert impurities do not form products.'
  },
  {
    id: 'chem-mole-10',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Shortcut',
    front: 'State the Principle of Atom Conservation (POAC) and explain why it is a huge JEE time-saver.',
    back: 'POAC states that **moles of atoms of an element are conserved** between reactants and products—no need to balance the chemical equation!\n\nExample for $\\text{KClO}_3 \\to \\text{KCl} + \\text{O}_2$:\nApply POAC on O atoms: $3 \\times n(\\text{KClO}_3) = 2 \\times n(\\text{O}_2)$.'
  },
  {
    id: 'chem-mole-11',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Formula',
    front: 'Define Molarity ($M$) and state whether it depends on temperature.',
    back: '$M = \\frac{\\text{Moles of solute } (n_2)}{\\text{Volume of solution in litres } (V_L)} = \\frac{w_2 \\times 1000}{M_2 \\times V_{\\text{mL}}}$\n\nUnit: $\\text{mol L}^{-1}$.\n**Temperature dependent**: Volume expands on heating, so Molarity **decreases** with increasing temperature.'
  },
  {
    id: 'chem-mole-12',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Formula',
    front: 'Define Molality ($m$) and list which concentration terms are temperature-INDEPENDENT.',
    back: '$m = \\frac{\\text{Moles of solute } (n_2)}{\\text{Mass of SOLVENT in kg } (W_1)} = \\frac{w_2 \\times 1000}{M_2 \\times w_{1(\\text{g})}}$\n\nUnit: $\\text{mol kg}^{-1}$.\n**Temperature-independent** terms (mass-only): Molality ($m$), Mole fraction ($\\chi$), $\\%w/w$, $\\text{ppm}$ ($w/w$).'
  },
  {
    id: 'chem-mole-13',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Formula',
    front: 'What is the exact relation between Molality ($m$) and solute Mole Fraction ($\\chi_2$) for a binary solution with solvent molar mass $M_1$ ($\\text{g mol}^{-1}$)?',
    back: '$m = \\frac{1000\\,\\chi_2}{(1 - \\chi_2)\\,M_1} = \\frac{1000\\,\\chi_2}{\\chi_1 M_1}$\n\nFor aqueous solutions ($M_1 = 18\\text{ g mol}^{-1}$):\n$m = \\frac{1000\\,\\chi_2}{18(1 - \\chi_2)} = \\frac{55.55\\,\\chi_2}{1 - \\chi_2}$'
  },
  {
    id: 'chem-mole-14',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Formula',
    front: 'Write the exact formula connecting Molarity ($M$), Molality ($m$), solution density $d$ ($\\text{g mL}^{-1}$), and solute molar mass $M_2$ ($\\text{g mol}^{-1}$).',
    back: '$m = \\frac{1000\\,M}{1000\\,d - M\\,M_2}$\n\nEquivalent reciprocal form (super easy to remember):\n$\\frac{1}{m} = \\frac{d}{M} - \\frac{M_2}{1000}$'
  },
  {
    id: 'chem-mole-15',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Shortcut',
    front: 'How do you directly compute Molarity ($M$) from mass percentage ($\\%w/w$) and density $d$ ($\\text{g mL}^{-1}$)?',
    back: '$M = \\frac{10 \\times (\\%w/w) \\times d}{M_2}$\n\nSimilarly, from $\\%w/v$:\n$M = \\frac{10 \\times (\\%w/v)}{M_2}$'
  },
  {
    id: 'chem-mole-16',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Formula',
    front: 'Define Parts Per Million ($\\text{ppm}$) and give its quick conversion to $\\text{mg L}^{-1}$ for dilute aqueous solutions.',
    back: '$\\text{ppm} = \\frac{\\text{Mass of solute}}{\\text{Mass of solution}} \\times 10^6$\n\nFor dilute aqueous solutions ($d \\approx 1\\text{ g mL}^{-1}$):\n$1\\text{ ppm} = 1\\text{ mg L}^{-1} = 10^{-3}\\text{ g L}^{-1}$'
  },
  {
    id: 'chem-mole-17',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Formula',
    front: 'Write the Dilution Law and the Mixing Law for two non-reacting solutions of the SAME solute.',
    back: '• **Dilution** (moles of solute constant): $M_1 V_1 = M_2 V_2$\n• **Mixing** two solutions of the same solute:\n$M_{\\text{mix}} = \\frac{M_1 V_1 + M_2 V_2}{V_1 + V_2}$\n\n(Assuming volumes are additive.)'
  },
  {
    id: 'chem-mole-18',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Formula',
    front: 'When an acid ($N_1, V_1$) is mixed with a base ($N_2, V_2$), how do you find the resulting normality and nature of the mixture?',
    back: '• If $N_1 V_1 = N_2 V_2$: **Neutral** (exact equivalence).\n• If $N_1 V_1 > N_2 V_2$: **Acidic**, $N_{\\text{res}} = \\frac{N_1 V_1 - N_2 V_2}{V_1 + V_2}$.\n• If $N_2 V_2 > N_1 V_1$: **Basic**, $N_{\\text{res}} = \\frac{N_2 V_2 - N_1 V_1}{V_1 + V_2}$.'
  },
  {
    id: 'chem-mole-19',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Formula',
    front: 'Define Normality ($N$), Equivalent Weight ($E$), and how Normality relates to Molarity ($M$).',
    back: '$E = \\frac{\\text{Molar mass } (M)}{n_f}$ (valence factor / $n$-factor)\n\n$N = \\frac{\\text{Gram equivalents}}{V_L} = \\frac{w}{E \\times V_L} = M \\times n_f$\n\nNumber of gram equivalents: $n_{\\text{eq}} = \\frac{w}{E} = n \\times n_f = N \\times V_L$.'
  },
  {
    id: 'chem-mole-20',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Concept',
    front: 'State the Law of Chemical Equivalence and how it simplifies back-titration problems.',
    back: 'In any chemical reaction, **gram equivalents of all reactants consumed equal gram equivalents of all products formed**.\n\nFor back-titration (excess reagent $A$ reacts with sample $X$, leftover $A$ titrated with $B$):\n$\\text{meq}(X) = \\text{meq}(A_{\\text{total}}) - \\text{meq}(B)$.'
  },
  {
    id: 'chem-mole-21',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'JEE Trap',
    front: 'What is the basicity ($n_f$) of $\\text{H}_3\\text{PO}_4$, $\\text{H}_3\\text{PO}_3$, $\\text{H}_3\\text{PO}_2$, and $\\text{H}_3\\text{BO}_3$?',
    back: 'Only H atoms bonded to **oxygen** ($-\\text{OH}$) are replaceable!\n\n• $\\text{H}_3\\text{PO}_4$: $n_f = 3$ (three $-\\text{OH}$)\n• $\\text{H}_3\\text{PO}_3$: $n_f = 2$ (two $-\\text{OH}$, one $\\text{P}-\\text{H}$)\n• $\\text{H}_3\\text{PO}_2$: $n_f = 1$ (one $-\\text{OH}$, two $\\text{P}-\\text{H}$)\n• $\\text{H}_3\\text{BO}_3$: $n_f = 1$ (monobasic **Lewis** acid; accepts one $\\text{OH}^-$ from $\\text{H}_2\\text{O}$).'
  },
  {
    id: 'chem-mole-22',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Concept',
    front: 'How do you find the $n$-factor ($n_f$) of bases, normal salts, and ionic species in non-redox reactions?',
    back: '• **Base**: number of replaceable $\\text{OH}^-$ ions (acidity), e.g., $\\text{Ca(OH)}_2 \\implies n_f = 2$.\n• **Salt**: total positive (or negative) charge per formula unit, e.g., $\\text{Al}_2(\\text{SO}_4)_3 \\implies n_f = 2 \\times 3 = 6$.\n• **Ion**: magnitude of its charge, e.g., $\\text{CO}_3^{2-} \\implies n_f = 2$.'
  },
  {
    id: 'chem-mole-23',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'NCERT Fact',
    front: 'What is the $n$-factor and equivalent weight of $\\text{KMnO}_4$ in acidic, neutral/faintly alkaline, and strongly alkaline media, and of $\\text{K}_2\\text{Cr}_2\\text{O}_7$ in acidic medium?',
    back: '• $\\text{KMnO}_4$ (**acidic**, $\\text{Mn}^{7+} \\to \\text{Mn}^{2+}$): $n_f = 5,\\; E = M/5$\n• $\\text{KMnO}_4$ (**neutral/faintly alkaline**, $\\text{Mn}^{7+} \\to \\text{MnO}_2$): $n_f = 3,\\; E = M/3$\n• $\\text{KMnO}_4$ (**strongly alkaline**, $\\text{Mn}^{7+} \\to \\text{MnO}_4^{2-}$): $n_f = 1,\\; E = M/1$\n• $\\text{K}_2\\text{Cr}_2\\text{O}_7$ (**acidic**, $\\text{Cr}_2^{12+} \\to 2\\text{Cr}^{3+}$): $n_f = 6,\\; E = M/6$'
  },
  {
    id: 'chem-mole-24',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Shortcut',
    front: 'How do you calculate the $n$-factor of a substance undergoing a disproportionation reaction?',
    back: 'If $n_1$ electrons are lost in oxidation and $n_2$ electrons are gained in reduction (per mole of reactant):\n\n$\\frac{1}{n_f} = \\frac{1}{n_1} + \\frac{1}{n_2} \\implies n_f = \\frac{n_1 n_2}{n_1 + n_2}$\n\nExample: $\\text{Cl}_2 \\to \\text{Cl}^- + \\text{ClO}_3^-$ ($n_1 = 10, n_2 = 2 \\implies n_f = \\frac{20}{12} = \\frac{5}{3}$).'
  },
  {
    id: 'chem-mole-25',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Formula',
    front: 'What does "$V$-volume $\\text{H}_2\\text{O}_2$" mean, and how is Volume Strength ($V$) related to Molarity, Normality, and strength in $\\text{g L}^{-1}$?',
    back: '"$V$-volume $\\text{H}_2\\text{O}_2$" means $1\\text{ L}$ of $\\text{H}_2\\text{O}_2$ solution gives $V\\text{ L}$ of $\\text{O}_2$ gas at STP ($2\\text{H}_2\\text{O}_2 \\to 2\\text{H}_2\\text{O} + \\text{O}_2$).\n\nAt Old STP ($22.4\\text{ L}$):\n• $V = 11.2 \\times M = 5.6 \\times N$\n• Strength ($\\text{g L}^{-1}$) $= \\frac{34}{11.2} V \\approx 3.035\\,V$\n\n(At New STP $22.7\\text{ L}$: $V = 11.35 \\times M = 5.675 \\times N$.)'
  },
  {
    id: 'chem-mole-26',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Shortcut',
    front: 'What does "$109\\%$ oleum" mean, and what is the shortcut to find $\\%$ free $\\text{SO}_3$ in $(100 + x)\\%$ labelled oleum?',
    back: 'Oleum is $\\text{H}_2\\text{SO}_4 + \\text{free SO}_3$. "$(100 + x)\\%$ oleum" means $100\\text{ g}$ of oleum reacts with $x\\text{ g}$ of $\\text{H}_2\\text{O}$ to form $(100 + x)\\text{ g}$ of pure $\\text{H}_2\\text{SO}_4$.\n\nSince $\\text{SO}_3 (80) + \\text{H}_2\\text{O} (18) \\to \\text{H}_2\\text{SO}_4 (98)$:\n$\\%\\text{ free SO}_3 = \\frac{80}{18} x = \\frac{40}{9} x$\n\nFor $109\\%$ oleum ($x = 9$): $\\%\\text{ free SO}_3 = 40\\%$.'
  },
  {
    id: 'chem-mole-27',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'JEE Trap',
    front: 'What is the MAXIMUM possible percentage labelling of an oleum sample?',
    back: '$122.5\\%$\n\nWhen the sample is $100\\%$ pure $\\text{SO}_3$ ($0\\%\\text{ H}_2\\text{SO}_4$), $100\\text{ g}$ of $\\text{SO}_3$ combines with $\\frac{18}{80} \\times 100 = 22.5\\text{ g}$ of $\\text{H}_2\\text{O}$, giving $122.5\\text{ g}$ of $\\text{H}_2\\text{SO}_4$.'
  },
  {
    id: 'chem-mole-28',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Formula',
    front: 'Write the general combustion equation for a hydrocarbon $\\text{C}_x\\text{H}_y$ and the volume contraction on cooling to room temperature in eudiometry.',
    back: '$\\text{C}_x\\text{H}_y(g) + \\left(x + \\frac{y}{4}\\right)\\text{O}_2(g) \\to x\\,\\text{CO}_2(g) + \\frac{y}{2}\\,\\text{H}_2\\text{O}(l)$\n\n• Volume of $\\text{CO}_2$ formed (absorbed by $\\text{KOH}$) $= x V$\n• Contraction on cooling ($\\text{H}_2\\text{O}$ condenses) $= \\left(1 + \\frac{y}{4}\\right) V$\n• For $\\text{C}_x\\text{H}_y\\text{O}_z$: $\\text{O}_2$ needed $= x + \\frac{y}{4} - \\frac{z}{2}$.'
  },
  {
    id: 'chem-mole-29',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'NCERT Fact',
    front: 'In eudiometry, which specific reagents absorb $\\text{CO}_2$, $\\text{O}_2$, $\\text{O}_3$, $\\text{CO}$, and $\\text{H}_2\\text{O}$ vapour?',
    back: '• $\\text{CO}_2, \\text{SO}_2, \\text{Cl}_2$: Aqueous $\\text{KOH}$ or $\\text{NaOH}$\n• $\\text{O}_2$: Alkaline pyrogallol\n• $\\text{O}_3$: Turpentine oil (or cinnamon oil)\n• $\\text{CO}$: Ammoniacal $\\text{Cu}_2\\text{Cl}_2$\n• $\\text{H}_2\\text{O}$ vapour: Anhydrous $\\text{CaCl}_2$ or conc. $\\text{H}_2\\text{SO}_4$'
  },
  {
    id: 'chem-mole-30',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Concept',
    front: 'Distinguish between the Law of Multiple Proportions and Gay-Lussac’s Law of Gaseous Volumes.',
    back: '• **Law of Multiple Proportions** (Dalton): When two elements form more than one compound (e.g., $\\text{CO}, \\text{CO}_2$), the masses of one element combining with a fixed mass of the other bear a simple whole-number ratio.\n• **Gay-Lussac’s Law**: Gases combine or are produced in simple ratios by **volume** at the same $T$ and $P$.'
  },
  {
    id: 'chem-mole-31',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'NCERT Fact',
    front: 'What are the significant figure rules for (i) addition/subtraction vs (ii) multiplication/division?',
    back: '• **Addition / Subtraction**: Round the answer to the **fewest decimal places** among the operands.\n• **Multiplication / Division**: Round the answer to the **fewest significant figures** among the operands.\n• Exact numbers (e.g., $20\\text{ eggs}$ or stoichiometric integers) have **infinite** significant figures.'
  },
  {
    id: 'chem-mole-32',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Shortcut',
    front: 'What is the molarity of pure water at $4^\\circ\\text{C}$ ($d = 1\\text{ g mL}^{-1}$), and what is $[\\text{SO}_4^{2-}]$ in $0.2\\text{ M Al}_2(\\text{SO}_4)_3$?',
    back: '• **Pure water**: $1\\text{ L} = 1000\\text{ g} \\implies M = \\frac{1000}{18} = 55.55\\text{ M}$.\n• $\\text{Al}_2(\\text{SO}_4)_3 \\to 2\\text{Al}^{3+} + 3\\text{SO}_4^{2-}$:\n$[\\text{Al}^{3+}] = 0.4\\text{ M}$, $[\\text{SO}_4^{2-}] = 0.6\\text{ M}$, total ion molarity $= 1.0\\text{ M}$.'
  },
  {
    id: 'chem-mole-33',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Concept',
    front: 'In double-indicator titration of a $\\text{NaOH} + \\text{Na}_2\\text{CO}_3$ mixture with $\\text{HCl}$, what reacts up to the phenolphthalein (HPh) endpoint vs the methyl orange (MeOH) endpoint?',
    back: '• **HPh endpoint** ($V_1$): Complete neutralization of $\\text{NaOH}$ + **half** neutralization of $\\text{Na}_2\\text{CO}_3$ ($\\to \\text{NaHCO}_3$).\n• **MeOH endpoint** (additional $V_2$ after HPh): Remaining half of $\\text{Na}_2\\text{CO}_3$ ($\\text{NaHCO}_3 \\to \\text{H}_2\\text{CO}_3$).\n\nThus: $\\text{meq}(\\text{Na}_2\\text{CO}_3) = 2 N V_2$ and $\\text{meq}(\\text{NaOH}) = N(V_1 - V_2)$.'
  },
  {
    id: 'chem-mole-34',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Formula',
    front: 'How is Hardness of Water expressed in $\\text{ppm}$ of $\\text{CaCO}_3$ equivalent?',
    back: '$\\text{Hardness (ppm)} = \\frac{\\text{Mass of } \\text{CaCO}_3\\text{ equivalent}}{\\text{Mass of water sample}} \\times 10^6$\n\nSince $M(\\text{CaCO}_3) = 100\\text{ g mol}^{-1}$ ($E = 50$):\n$1\\text{ mol}$ of $\\text{Ca}^{2+}$ or $\\text{Mg}^{2+}$ salt ($\\text{CaCl}_2, \\text{MgSO}_4, \\text{Ca(HCO}_3)_2$) $\\equiv 1\\text{ mol CaCO}_3 = 100\\text{ g CaCO}_3$.'
  },
  {
    id: 'chem-mole-35',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'JEE Trap',
    front: 'What are the exact charge and mass of $1\\text{ mole}$ of electrons?',
    back: '• **Charge** of $1\\text{ mol } e^-$ $= e \\times N_A = 1.602 \\times 10^{-19} \\times 6.022 \\times 10^{23} \\approx 96487\\text{ C} \\approx 96500\\text{ C} = 1\\text{ Faraday}$.\n• **Mass** of $1\\text{ mol } e^-$ $= m_e \\times N_A = 9.11 \\times 10^{-31} \\times 6.022 \\times 10^{23} \\approx 5.486 \\times 10^{-7}\\text{ kg} \\approx 0.55\\text{ mg}$.'
  },
  {
    id: 'chem-mole-36',
    chapterId: 'chem-mole',
    subject: 'chemistry',
    chapter: 'Mole Concept & Stoichiometry',
    tag: 'Formula',
    front: 'In Liebig’s combustion analysis of $w\\text{ g}$ of an organic compound giving $w_1\\text{ g CO}_2$ and $w_2\\text{ g H}_2\\text{O}$, write the formulas for $\\%\\text{C}$ and $\\%\\text{H}$.',
    back: '• $\\%\\text{C} = \\frac{12}{44} \\times \\frac{w_1}{w} \\times 100$\n• $\\%\\text{H} = \\frac{2}{18} \\times \\frac{w_2}{w} \\times 100$\n\n(If oxygen is present, $\\%\\text{O} = 100 - (\\%\\text{C} + \\%\\text{H} + \\dots)$.)'
  },

  // =========================================================================
  // CHAPTER 2: ATOMIC STRUCTURE (36 cards)
  // =========================================================================
  {
    id: 'chem-atomic-01',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'NCERT Fact',
    front: 'How does the $e/m$ ratio of cathode rays compare with that of anode (canal) rays when the gas in the discharge tube is changed?',
    back: '• **Cathode rays** (electrons): $e/m$ is **constant** ($1.7588 \\times 10^{11}\\text{ C kg}^{-1}$), independent of both the gas and electrode material.\n• **Anode rays** (positive gaseous ions): $e/m$ **depends on the nature of the gas**; it is **maximum for $\\text{H}_2$ gas** (protons).'
  },
  {
    id: 'chem-atomic-02',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'Concept',
    front: 'What did J.J. Thomson and R.A. Millikan each determine, and how was the mass of an electron found?',
    back: '• **Thomson** measured $e/m = 1.7588 \\times 10^{11}\\text{ C kg}^{-1}$.\n• **Millikan’s oil drop experiment** proved charge quantization ($q = ne$) and found $e = 1.602 \\times 10^{-19}\\text{ C}$.\n• Combining both gave $m_e = \\frac{e}{e/m} = 9.109 \\times 10^{-31}\\text{ kg}$.'
  },
  {
    id: 'chem-atomic-03',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'Formula',
    front: 'In Rutherford’s $\\alpha$-scattering experiment, write the distance of closest approach $r_0$ and the empirical nuclear radius formula.',
    back: 'Equating initial kinetic energy $K$ of an $\\alpha$-particle ($q_1 = +2e$) to electrostatic PE at $r_0$:\n$r_0 = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2Ze^2}{K}$\n\nNuclear radius: $R = R_0 A^{1/3}$ ($R_0 \\approx 1.33 \\times 10^{-15}\\text{ m}$), so nuclear density is **constant** (independent of mass number $A$).'
  },
  {
    id: 'chem-atomic-04',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'Concept',
    front: 'Arrange the electromagnetic spectrum in order of INCREASING wavelength $\\lambda$ (decreasing energy/frequency) and state the visible range.',
    back: '$\\gamma\\text{-rays} < \\text{X-rays} < \\text{UV} < \\text{Visible} < \\text{IR} < \\text{Microwaves} < \\text{Radio waves}$\n\n• **Visible range**: $400\\text{ nm}$ (Violet) to $750\\text{ nm}$ (Red).\n• Wave relations: $c = \\nu\\lambda$, wavenumber $\\bar{\\nu} = 1/\\lambda$.'
  },
  {
    id: 'chem-atomic-05',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'Shortcut',
    front: 'Write Planck’s photon energy formula and the rapid JEE Main conversion between photon energy in $\\text{eV}$ and wavelength in $\\text{\\AA}$ or $\\text{nm}$.',
    back: '$E = h\\nu = \\frac{hc}{\\lambda}$ ($h = 6.626 \\times 10^{-34}\\text{ J s}$)\n\n• $E\\,(\\text{eV}) \\approx \\frac{12400}{\\lambda\\,(\\text{\\AA})} = \\frac{1240}{\\lambda\\,(\\text{nm})}$\n• Power $P = \\frac{N}{t} \\cdot \\frac{hc}{\\lambda}$ gives photon flux $N/t$.'
  },
  {
    id: 'chem-atomic-06',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'Formula',
    front: 'Write Einstein’s Photoelectric Equation in terms of work function $\\phi_0$, threshold frequency $\\nu_0$, and stopping potential $V_0$.',
    back: '$h\\nu = \\phi_0 + K_{\\max} = h\\nu_0 + \\frac{1}{2}m_e v_{\\max}^2 = h\\nu_0 + eV_0$\n\nPhotoemission occurs ONLY if $\\nu \\ge \\nu_0$ (i.e., $\\lambda \\le \\lambda_0$), regardless of light intensity.'
  },
  {
    id: 'chem-atomic-07',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'Graph',
    front: 'In the photoelectric effect, what are the slope and intercepts of (i) $K_{\\max}$ vs $\\nu$ and (ii) $V_0$ vs $\\nu$? How does intensity affect $K_{\\max}$ and photocurrent?',
    back: '• $K_{\\max}$ vs $\\nu$: straight line, slope $= h$ (universal!), $y$-intercept $= -\\phi_0$, $x$-intercept $= \\nu_0$.\n• $V_0$ vs $\\nu$: straight line, slope $= h/e$.\n• Increasing **intensity** (at fixed $\\nu > \\nu_0$) increases **saturation photocurrent** linearly, while $K_{\\max}$ and $V_0$ remain **unchanged**.'
  },
  {
    id: 'chem-atomic-08',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'JEE Trap',
    front: 'State Bohr’s angular momentum quantization condition and specify WHICH species Bohr’s model applies to.',
    back: '$L = mvr = \\frac{nh}{2\\pi}$ ($n = 1, 2, 3, \\dots$)\n\n**JEE Trap**: Bohr’s model applies **ONLY to 1-electron (hydrogen-like) species** such as $\\text{H}, \\text{He}^+, \\text{Li}^{2+}, \\text{Be}^{3+}$—NEVER to $\\text{He}$, $\\text{Li}^+$, or multi-electron atoms!'
  },
  {
    id: 'chem-atomic-09',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'Formula',
    front: 'Write the Bohr formulas for orbit radius $r_n$ and electron velocity $v_n$ in the $n$-th orbit of a H-like ion of atomic number $Z$.',
    back: '• **Radius**: $r_n = 0.529\\,\\frac{n^2}{Z}\\text{ \\AA} = 52.9\\,\\frac{n^2}{Z}\\text{ pm}$\n• **Velocity**: $v_n = 2.188 \\times 10^6\\,\\frac{Z}{n}\\text{ m s}^{-1}$\n\nNeat ratio: $v_1/c \\approx 1/137$ (fine-structure constant $\\alpha$) for H atom.'
  },
  {
    id: 'chem-atomic-10',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'Formula',
    front: 'Write the Bohr total energy $E_n$ (in $\\text{eV}$ and $\\text{J/atom}$) and its exact ratios with Kinetic Energy $K_n$ and Potential Energy $U_n$.',
    back: '$E_n = -13.6\\,\\frac{Z^2}{n^2}\\text{ eV/atom} = -2.18 \\times 10^{-18}\\,\\frac{Z^2}{n^2}\\text{ J/atom} = -1312\\,\\frac{Z^2}{n^2}\\text{ kJ mol}^{-1}$\n\n**Virial relations**:\n$K_n = -E_n > 0$ and $U_n = 2E_n = -2K_n < 0$\n(As $n \\uparrow$: $E_n \\uparrow$, $U_n \\uparrow$, while $K_n \\downarrow$!)'
  },
  {
    id: 'chem-atomic-11',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'Shortcut',
    front: 'How do Bohr orbital Time Period ($T_n$), Revolution Frequency ($f_n$), and Equivalent Current ($I_n$) scale with $n$ and $Z$?',
    back: 'Since $T_n = \\frac{2\\pi r_n}{v_n}$, $f_n = \\frac{1}{T_n}$, and $I_n = e f_n$:\n\n• $T_n \\propto \\frac{n^3}{Z^2}$\n• $f_n \\propto \\frac{Z^2}{n^3}$\n• $I_n \\propto \\frac{Z^2}{n^3}$'
  },
  {
    id: 'chem-atomic-12',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'Concept',
    front: 'Distinguish between Ionization Energy, Separation Energy, and First Excitation Energy for an H-like species.',
    back: '• **Ionization Energy (IE)**: Energy to remove $e^-$ from **ground state** ($n=1 \\to \\infty$): $\\text{IE} = +13.6\\,Z^2\\text{ eV}$.\n• **Separation Energy**: Energy to remove $e^-$ from any **excited state** $n \\to \\infty$: $13.6\\frac{Z^2}{n^2}\\text{ eV}$.\n• **1st Excitation Energy**: $n=1 \\to 2$: $10.2\\,Z^2\\text{ eV}$.'
  },
  {
    id: 'chem-atomic-13',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'Formula',
    front: 'Write the Rydberg formula for the wavenumber $\\bar{\\nu}$ of spectral lines in H-like species and state the value of $R_H$.',
    back: '$\\bar{\\nu} = \\frac{1}{\\lambda} = R_H Z^2 \\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)$ ($n_2 > n_1$)\n\n• $R_H = 109677\\text{ cm}^{-1} \\approx 1.097 \\times 10^7\\text{ m}^{-1}$ (so $1/R_H \\approx 911.6\\text{ \\AA}$).\n• **Limiting line** (shortest $\\lambda$, highest energy): set $n_2 = \\infty$.\n• **First line** (longest $\\lambda$, lowest energy): set $n_2 = n_1 + 1$.'
  },
  {
    id: 'chem-atomic-14',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'NCERT Fact',
    front: 'List the six spectral series of the Hydrogen atom with their lower state $n_1$ and electromagnetic region.',
    back: '1. **Lyman** ($n_1 = 1$): Ultraviolet (UV)\n2. **Balmer** ($n_1 = 2$): Visible\n3. **Paschen** ($n_1 = 3$): Near IR\n4. **Brackett** ($n_1 = 4$): IR\n5. **Pfund** ($n_1 = 5$): Far IR\n6. **Humphrey** ($n_1 = 6$): Far IR'
  },
  {
    id: 'chem-atomic-15',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'JEE Trap',
    front: 'What is the maximum number of emission spectral lines obtained during de-excitation from $n_2$ to $n_1$ for (i) a SAMPLE of H-atoms vs (ii) a SINGLE H-atom?',
    back: '• **Sample (many atoms)**: $N_{\\max} = \\frac{(n_2 - n_1)(n_2 - n_1 + 1)}{2}$ (for $n \\to 1$: $\\frac{n(n-1)}{2}$).\n• **Single atom**: $N_{\\max} = n_2 - n_1$ (one step at a time: $n_2 \\to n_2 - 1 \\to \\dots \\to n_1$).\n\nAlways check whether the question says "sample" or "one atom"!'
  },
  {
    id: 'chem-atomic-16',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'Shortcut',
    front: 'For the Balmer series of Hydrogen, what are the wavelengths of the first line ($\\text{H}_\\alpha$) and the series limit, and their ratio?',
    back: '• **First line** ($3 \\to 2$): $\\frac{1}{\\lambda_{\\max}} = R_H\\left(\\frac{1}{4} - \\frac{1}{9}\\right) = \\frac{5}{36}R_H \\implies \\lambda_{\\max} = \\frac{36}{5R_H} \\approx 6563\\text{ \\AA}$.\n• **Series limit** ($\\infty \\to 2$): $\\lambda_{\\min} = \\frac{4}{R_H} \\approx 3646\\text{ \\AA}$.\n• Ratio $\\lambda_{\\max}/\\lambda_{\\min} = 9/5 = 1.8$.'
  },
  {
    id: 'chem-atomic-17',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'Formula',
    front: 'Write the de Broglie wavelength formula in terms of kinetic energy $K$ and accelerating potential $V$, plus the shortcut for an electron.',
    back: '$\\lambda = \\frac{h}{p} = \\frac{h}{mv} = \\frac{h}{\\sqrt{2mK}} = \\frac{h}{\\sqrt{2mqV}}$\n\nFor an **electron** accelerated through $V$ volts:\n$\\lambda_e \\approx \\frac{12.27}{\\sqrt{V}}\\text{ \\AA} = \\sqrt{\\frac{150}{V}}\\text{ \\AA}$'
  },
  {
    id: 'chem-atomic-18',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'Concept',
    front: 'How does de Broglie’s matter-wave hypothesis explain Bohr’s angular momentum quantization, and how many waves fit in the $n$-th orbit?',
    back: 'For a standing electron wave in a circular orbit of radius $r_n$, the circumference must be an integral multiple of $\\lambda$:\n\n$2\\pi r_n = n\\lambda = n\\frac{h}{mv} \\implies mvr_n = \\frac{nh}{2\\pi}$\n\nNumber of complete de Broglie waves in the $n$-th Bohr orbit $= n$ (and $\\lambda_n = \\frac{2\\pi r_n}{n} \\propto \\frac{n}{Z}$).'
  },
  {
    id: 'chem-atomic-19',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'Formula',
    front: 'State Heisenberg’s Uncertainty Principle in terms of position-momentum, position-velocity, and energy-time.',
    back: '• $\\Delta x \\cdot \\Delta p \\ge \\frac{h}{4\\pi}$\n• $\\Delta x \\cdot \\Delta v \\ge \\frac{h}{4\\pi m}$\n• $\\Delta E \\cdot \\Delta t \\ge \\frac{h}{4\\pi}$\n\nConsequence: Exact simultaneous trajectory (Bohr orbit) does not exist for microscopic particles; replace orbits with probability clouds (orbitals).'
  },
  {
    id: 'chem-atomic-20',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'Concept',
    front: 'Using Heisenberg’s Uncertainty Principle, why can an electron NOT exist inside the nucleus?',
    back: 'If confined inside a nucleus ($\\Delta x \\approx 10^{-15}\\text{ m}$), the minimum velocity uncertainty is:\n$\\Delta v \\ge \\frac{h}{4\\pi m_e \\Delta x} \\approx 5.8 \\times 10^{10}\\text{ m s}^{-1} \\gg c$ ($3 \\times 10^8\\text{ m s}^{-1}$).\n\nSince no particle can exceed the speed of light, electrons cannot reside inside the nucleus.'
  },
  {
    id: 'chem-atomic-21',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'Concept',
    front: 'In the Schrödinger wave equation $\\hat{H}\\psi = E\\psi$, what is the physical significance of $\\psi$ vs $|\\psi|^2$?',
    back: '• $\\psi$ (wave function / orbital): **amplitude** of the electron wave; has **no direct physical meaning** and can be positive, negative, or zero.\n• $|\\psi|^2$ (Born’s interpretation): **probability density** (probability per unit volume) of finding the electron at a point; always $\\ge 0$.'
  },
  {
    id: 'chem-atomic-22',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'Concept',
    front: 'List the four quantum numbers ($n, l, m_l, m_s$), their allowed values, and what each specifies.',
    back: '• **Principal ($n$)**: $1, 2, 3, \\dots$ — shell size & energy.\n• **Azimuthal ($l$)**: $0$ to $n-1$ — subshell shape ($s=0, p=1, d=2, f=3$).\n• **Magnetic ($m_l$)**: $-l$ to $+l$ ($2l+1$ values) — orbital orientation.\n• **Spin ($m_s$)**: $+\\frac{1}{2}$ or $-\\frac{1}{2}$ — intrinsic spin (NOT derived from Schrödinger’s equation!).'
  },
  {
    id: 'chem-atomic-23',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'Formula',
    front: 'Write the quantum mechanical formulas for Orbital Angular Momentum $L$ and its $z$-component $L_z$. What is $L$ for ANY $s$-orbital?',
    back: '• $L = \\sqrt{l(l+1)}\\,\\frac{h}{2\\pi} = \\sqrt{l(l+1)}\\,\\hbar$\n• $L_z = m_l\\,\\frac{h}{2\\pi}$\n\n**JEE Trap**: For $1s, 2s, 3s$ ($l = 0$), orbital angular momentum $L = 0$ (unlike Bohr’s $nh/2\\pi$!).'
  },
  {
    id: 'chem-atomic-24',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'Formula',
    front: 'Write the formulas for Spin Angular Momentum $S$ and Spin-Only Magnetic Moment $\\mu$ (in Bohr Magnetons).',
    back: '• **Spin angular momentum** of an electron ($s = 1/2$): $S = \\sqrt{s(s+1)}\\,\\frac{h}{2\\pi} = \\frac{\\sqrt{3}}{2}\\frac{h}{2\\pi}$.\n• **Spin-only magnetic moment** for $n$ unpaired electrons:\n$\\mu = \\sqrt{n(n+2)}\\text{ BM}$\n\nQuick values: $n=1 \\to 1.73$, $2 \\to 2.83$, $3 \\to 3.87$, $4 \\to 4.90$, $5 \\to 5.92\\text{ BM}$.'
  },
  {
    id: 'chem-atomic-25',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'Formula',
    front: 'Give the formulas for Radial (spherical) nodes, Angular (planar/conical) nodes, and Total nodes of an orbital $(n, l)$.',
    back: '• **Radial (spherical) nodes** $= n - l - 1$\n• **Angular nodes** $= l$\n• **Total nodes** $= (n - l - 1) + l = n - 1$\n\nExample for $4d$ ($n=4, l=2$): radial nodes $= 1$, angular nodes $= 2$, total nodes $= 3$.'
  },
  {
    id: 'chem-atomic-26',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'Graph',
    front: 'In the radial probability distribution curve $4\\pi r^2 R^2(r)$ vs $r$, how many maxima (peaks) and radial nodes appear for an orbital $(n, l)$?',
    back: '• **Number of maxima (peaks)** $= n - l$\n• **Number of radial nodes** (zeroes for $0 < r < \\infty$) $= n - l - 1$\n• Always starts at $0$ at $r = 0$ (because of $r^2$ factor!).\n• For $3s$: $3 - 0 = 3$ peaks and $2$ radial nodes; the **outermost peak is the tallest**.',
    diagram: 'chem-radial-nodes'
  },
  {
    id: 'chem-atomic-27',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'JEE Trap',
    front: 'Compare the value of the radial wave function $R(r)$ and probability density $R^2(r)$ at the nucleus ($r = 0$) for $s$-orbitals vs $p, d, f$-orbitals.',
    back: '• For **$s$-orbitals** ($l = 0$): $R(0) \\ne 0$ and $R^2(0)$ is **MAXIMUM** at the nucleus! (Yet $4\\pi r^2 R^2 = 0$ at $r = 0$.)\n• For **$p, d, f$-orbitals** ($l \\ge 1$): $R(0) = 0$ because $R(r) \\propto r^l$.'
  },
  {
    id: 'chem-atomic-28',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'Concept',
    front: 'Describe the nodal surfaces of the five $d$-orbitals, highlighting the special geometry of $d_{z^2}$.',
    back: '• $d_{xy}, d_{yz}, d_{xz}$: lobes **between** axes; each has **2 mutually perpendicular nodal planes** (e.g., $xz$ and $yz$ for $d_{xy}$).\n• $d_{x^2-y^2}$: lobes **along** $x, y$ axes; 2 nodal planes at $45^\\circ$ ($x = \\pm y$).\n• **$d_{z^2}$** ($m_l = 0$): doughnut ring in $xy$-plane; **ZERO nodal planes**, instead has **2 nodal CONES**!'
  },
  {
    id: 'chem-atomic-29',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'JEE Trap',
    front: 'Compare the energy order of $3s, 3p, 3d, 4s$ orbitals in (i) a Hydrogen atom vs (ii) a multi-electron atom.',
    back: '• **Hydrogen (1-electron species)**: Energy depends **ONLY on $n$**!\n$1s < 2s = 2p < 3s = 3p = 3d < 4s = 4p = 4d = 4f$\n• **Multi-electron atom**: Energy depends on **$(n + l)$** (shielding/penetration):\n$3s < 3p < 4s < 3d$.'
  },
  {
    id: 'chem-atomic-30',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'Concept',
    front: 'State the Aufbau Principle and Bohr-Bury $(n + l)$ rule for subshell filling.',
    back: '1. Orbitals are filled in order of **increasing $(n + l)$**.\n2. If two subshells have the **same $(n + l)$**, the one with **lower $n$** has lower energy and fills first.\n\nExample: $4p$ ($4+1=5$) vs $3d$ ($3+2=5$) $\\implies 3d$ fills before $4p$.\nOrder: $1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d, 5p, 6s, 4f, 5d, 6p, 7s, 5f, 6d, 7p$.'
  },
  {
    id: 'chem-atomic-31',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'Concept',
    front: 'State Pauli’s Exclusion Principle and write the capacity formulas for a shell $n$ and a subshell $l$.',
    back: '**Pauli Exclusion Principle**: No two electrons in the same atom can have the same set of all four quantum numbers ($n, l, m_l, m_s$).\n\n• Orbitals in shell $n$: $n^2$ | Max electrons in shell $n$: $2n^2$\n• Orbitals in subshell $l$: $2l + 1$ | Max electrons in subshell $l$: $2(2l + 1)$.'
  },
  {
    id: 'chem-atomic-32',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'Concept',
    front: 'State Hund’s Rule of Maximum Multiplicity and write the formula for spin multiplicity.',
    back: 'Pairing of electrons in degenerate orbitals ($p, d, f$) does **not** occur until each degenerate orbital holds one electron with **parallel spins**.\n\n**Spin multiplicity** $= 2S + 1 = n_{\\text{unpaired}} + 1$ (where $S = \\sum m_s = \\frac{n_{\\text{unpaired}}}{2}$).'
  },
  {
    id: 'chem-atomic-33',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'NCERT Fact',
    front: 'Write the ground-state configurations of $\\text{Cr}$ ($Z=24$) and $\\text{Cu}$ ($Z=29$), and give the formula for the number of exchange pairs.',
    back: '• $\\text{Cr}$ ($24$): $[\\text{Ar}]\\,3d^5 4s^1$ (NOT $3d^4 4s^2$)\n• $\\text{Cu}$ ($29$): $[\\text{Ar}]\\,3d^{10} 4s^1$ (NOT $3d^9 4s^2$)\n\nReason: Symmetrical charge distribution + maximum **exchange energy**.\nNumber of exchanges among $n$ parallel-spin electrons in a subshell $= \\frac{n(n-1)}{2}$ ($d^5 \\implies 10$ exchanges vs $d^4 \\implies 6$).'
  },
  {
    id: 'chem-atomic-34',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'JEE Trap',
    front: 'When forming a transition-metal cation like $\\text{Fe}^{2+}$ or $\\text{Cu}^{2+}$, which subshell loses electrons FIRST: $4s$ or $3d$?',
    back: 'Electrons are ALWAYS removed from the **outermost shell ($4s$, highest $n$) FIRST**, even though $4s$ was filled before $3d$!\n\n• $\\text{Fe}$ ($[\\text{Ar}]3d^6 4s^2$) $\\to \\text{Fe}^{2+}$: $[\\text{Ar}]3d^6$ (4 unpaired $e^-$)\n• $\\text{Cu}$ ($[\\text{Ar}]3d^{10} 4s^1$) $\\to \\text{Cu}^{2+}$: $[\\text{Ar}]3d^9$ (1 unpaired $e^-$).'
  },
  {
    id: 'chem-atomic-35',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'Concept',
    front: 'Define Isotopes, Isobars, Isotones, Isoelectronic species, and Isodiaphers.',
    back: '• **Isotopes**: same $Z$ (protons), different $A$ (e.g., $^{12}\\text{C}, ^{14}\\text{C}$).\n• **Isobars**: same $A$, different $Z$ (e.g., $^{14}\\text{C}, ^{14}\\text{N}$).\n• **Isotones**: same neutrons $A - Z$ (e.g., $^{14}\\text{C}, ^{15}\\text{N}, ^{16}\\text{O}$).\n• **Isoelectronic**: same total $e^-$ (e.g., $\\text{N}^{3-}, \\text{O}^{2-}, \\text{F}^-, \\text{Ne}, \\text{Na}^+$).\n• **Isodiaphers**: same neutron excess $A - 2Z$.'
  },
  {
    id: 'chem-atomic-36',
    chapterId: 'chem-atomic',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    tag: 'Shortcut',
    front: 'Given a hydrogen-like wave function $\\psi \\propto \\left(2 - \\frac{Zr}{a_0}\\right) \\frac{Zr}{a_0} e^{-Zr/(3a_0)} \\cos\\theta$, how do you instantly identify the orbital $(n, l)$?',
    back: 'Match against the general form $\\psi \\propto (\\text{polynomial of degree } n-l-1)\\,r^l\\,e^{-Zr/(na_0)}\\,Y(\\theta, \\phi)$:\n\n1. From exponential $e^{-Zr/(3a_0)}$ $\\implies n = 3$.\n2. From prefactor $r^1$ (and $\\cos\\theta$) $\\implies l = 1$ ($p_z$ orbital).\n3. Check radial nodes: polynomial degree $= 1 = n - l - 1 = 3 - 1 - 1$.\n\nAnswer: **$3p_z$ orbital**!'
  },

  // =========================================================================
  // CHAPTER 3: CHEMICAL THERMODYNAMICS & THERMOCHEMISTRY (36 cards)
  // =========================================================================
  {
    id: 'chem-thermo-01',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'Concept',
    front: 'Differentiate between Open, Closed, and Isolated systems in terms of matter and energy exchange.',
    back: '• **Open system**: Exchanges both **matter** and **energy** (e.g., open beaker of boiling water).\n• **Closed system**: Exchanges **energy** only, NOT matter (e.g., sealed conducting vessel).\n• **Isolated system**: Exchanges **neither** matter nor energy (e.g., ideal thermos flask, universe).'
  },
  {
    id: 'chem-thermo-02',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'Concept',
    front: 'Distinguish Intensive vs Extensive properties with high-yield examples, and state the ratio rule.',
    back: '• **Extensive** (depend on mass/size, additive): $m, V, n, U, H, S, G$, heat capacity $C$.\n• **Intensive** (independent of mass/size): $T, P$, density $d$, concentration $M$, $E^\\circ_{\\text{cell}}$, pH, refractive index, molar properties ($C_m, V_m, U_m$).\n• **Rule**: Ratio of two extensive properties is ALWAYS **intensive** (e.g., $d = m/V$).'
  },
  {
    id: 'chem-thermo-03',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'Concept',
    front: 'Distinguish State Functions from Path Functions. What is the change in any state function over a cyclic process?',
    back: '• **State functions** (depend only on initial & final states): $P, V, T, U, H, S, G$.\n• **Path functions** (depend on process path): heat ($q$) and work ($w$).\n• For any **cyclic process**: $\\Delta U = 0, \\Delta H = 0, \\Delta S = 0, \\Delta G = 0$, so $q_{\\text{cycle}} = -w_{\\text{cycle}}$ (IUPAC chemistry convention).'
  },
  {
    id: 'chem-thermo-04',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'JEE Trap',
    front: 'State the First Law of Thermodynamics using the IUPAC CHEMISTRY sign convention (vs Physics convention!).',
    back: '**Chemistry (IUPAC) convention**:\n$\\Delta U = q + w$ with $w = -\\int P_{\\text{ext}}\\,dV$\n\n• $q > 0$: heat absorbed **by** system.\n• $w > 0$: work done **ON** system (compression, $\\Delta V < 0$).\n• $w < 0$: work done **BY** system (expansion, $\\Delta V > 0$).\n\n(Watch out: Physics writes $\\Delta U = Q - W$ with $W = +\\int P\\,dV$!)'
  },
  {
    id: 'chem-thermo-05',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'Formula',
    front: 'Write the work done ($w$) in (i) reversible isothermal and (ii) irreversible isothermal expansion of an ideal gas, and compare their magnitudes.',
    back: 'For an ideal gas in an isothermal process ($\\Delta T = 0 \\implies \\Delta U = 0, \\Delta H = 0, q = -w$):\n\n• **Reversible**: $w_{\\text{rev}} = -nRT\\ln\\frac{V_2}{V_1} = -2.303\\,nRT\\log\\frac{V_2}{V_1} = -2.303\\,nRT\\log\\frac{P_1}{P_2}$\n• **Irreversible** (against constant $P_{\\text{ext}}$): $w_{\\text{irrev}} = -P_{\\text{ext}}(V_2 - V_1)$\n• **Expansion**: $|w_{\\text{rev}}| > |w_{\\text{irrev}}|$ (max work in rev expansion); **Compression**: $|w_{\\text{irrev}}| > |w_{\\text{rev}}|$.'
  },
  {
    id: 'chem-thermo-06',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'JEE Trap',
    front: 'An ideal gas undergoes FREE EXPANSION into vacuum ($P_{\\text{ext}} = 0$). What are $w, q, \\Delta U, \\Delta T, \\Delta H$, and $\\Delta S$?',
    back: '• $w = -P_{\\text{ext}}\\Delta V = 0$\n• Under adiabatic (or isothermal) free expansion of an ideal gas: $q = 0$, $\\Delta U = 0$, $\\Delta T = 0$, $\\Delta H = 0$.\n• **JEE Trap**: Entropy STILL INCREASES! $\\Delta S_{\\text{sys}} = nR\\ln\\frac{V_2}{V_1} > 0$ (irreversible process).'
  },
  {
    id: 'chem-thermo-07',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'Formula',
    front: 'Write the three reversible adiabatic relations for an ideal gas ($q = 0$) in terms of $\\gamma = C_P / C_V$.',
    back: '1. $PV^\\gamma = \\text{constant}$\n2. $TV^{\\gamma - 1} = \\text{constant}$\n3. $T^\\gamma P^{1 - \\gamma} = \\text{constant}$ (or $P^{1-\\gamma} T^\\gamma = \\text{const}$)\n\nNote: These relations are valid **ONLY for reversible** adiabatic processes, NOT irreversible ones!'
  },
  {
    id: 'chem-thermo-08',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'Formula',
    front: 'Write the work formula for reversible AND irreversible adiabatic processes of an ideal gas.',
    back: 'Since $q = 0$, for BOTH reversible and irreversible adiabatic processes:\n$w = \\Delta U = nC_V(T_2 - T_1)$\n\n• **Reversible**: $w = \\frac{P_2 V_2 - P_1 V_1}{\\gamma - 1} = \\frac{nR(T_2 - T_1)}{\\gamma - 1}$\n• **Irreversible** (against constant $P_{\\text{ext}}$): equate $nC_V(T_2 - T_1) = -P_{\\text{ext}}(V_2 - V_1)$ to solve for $T_2$!'
  },
  {
    id: 'chem-thermo-09',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'JEE Trap',
    front: 'An ideal gas expands adiabatically from the same $(P_1, V_1, T_1)$ to the SAME final pressure $P_2$, once reversibly and once irreversibly. Which gives a HIGHER final temperature $T_2$?',
    back: '$T_{2,\\text{irrev}} > T_{2,\\text{rev}}$ (and $V_{2,\\text{irrev}} > V_{2,\\text{rev}}$)!\n\nWhy? In expansion, $|w_{\\text{rev}}| > |w_{\\text{irrev}}|$. Since $w = nC_V(T_2 - T_1) < 0$, reversible expansion loses more internal energy, so the gas cools **more** reversibly.'
  },
  {
    id: 'chem-thermo-10',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'Formula',
    front: 'Define Enthalpy ($H$) and write the relation between $\\Delta H$ and $\\Delta U$ for a chemical reaction involving ideal gases.',
    back: '$H = U + PV$\n\nAt constant $T$: $\\Delta H = \\Delta U + \\Delta n_g RT$\n\nWhere $\\Delta n_g = (\\text{moles of gaseous products}) - (\\text{moles of gaseous reactants})$.\n**Trap**: Count ONLY gaseous species; solids and liquids are ignored! Use $R = 8.314\\text{ J K}^{-1}\\text{mol}^{-1}$ matching $\\Delta H$ units.'
  },
  {
    id: 'chem-thermo-11',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'Formula',
    front: 'Give Mayer’s relation and the values of $C_V$, $C_P$, and $\\gamma$ for monoatomic, diatomic/linear, and non-linear polyatomic ideal gases (at room $T$).',
    back: '$C_P - C_V = R$ and $C_V = \\frac{f}{2}R,\\; C_P = \\left(\\frac{f}{2}+1\\right)R,\\; \\gamma = 1 + \\frac{2}{f}$\n\n• **Monoatomic** ($\\text{He, Ar}$; $f=3$): $C_V = \\frac{3}{2}R,\\; C_P = \\frac{5}{2}R,\\; \\gamma = 1.67$\n• **Diatomic / Linear** ($\\text{N}_2, \\text{CO}_2$; $f=5$): $C_V = \\frac{5}{2}R,\\; C_P = \\frac{7}{2}R,\\; \\gamma = 1.40$\n• **Non-linear polyatomic** ($\\text{CH}_4, \\text{NH}_3$; $f=6$): $C_V = 3R,\\; C_P = 4R,\\; \\gamma = 1.33$'
  },
  {
    id: 'chem-thermo-12',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'Concept',
    front: 'What thermodynamic quantity is measured by (i) a Bomb Calorimeter and (ii) a Coffee-Cup Calorimeter?',
    back: '• **Bomb Calorimeter** (rigid steel vessel, constant $V$): measures $q_V = \\Delta U = -C_{\\text{cal}}\\Delta T$ (divided by moles reacted).\n• **Coffee-Cup Calorimeter** (open to atmosphere, constant $P$): measures $q_P = \\Delta H$.'
  },
  {
    id: 'chem-thermo-13',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'NCERT Fact',
    front: 'Define Standard Enthalpy of Formation ($\\Delta_f H^\\circ$) and list the standard reference states ($\\Delta_f H^\\circ = 0$) that JEE loves to trap students on.',
    back: '$\\Delta_f H^\\circ$ is the enthalpy change when **$1\\text{ mol}$** of a compound forms from its elements in their most stable reference states at $298\\text{ K}, 1\\text{ bar}$.\n\n**Reference states ($\\Delta_f H^\\circ = 0$)**:\n• $\\text{C(graphite)}$ (NOT diamond!)\n• $\\text{S}_8\\text{(rhombic)}$ (NOT monoclinic!)\n• $\\text{P}_4\\text{(white)}$ (by convention, even though red P is slightly more stable!)\n• $\\text{Br}_2(l)$, $\\text{I}_2(s)$, $\\text{O}_2(g)$, $\\text{H}_2(g)$.'
  },
  {
    id: 'chem-thermo-14',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'Formula',
    front: 'How do you compute $\\Delta_r H^\\circ$ of a reaction from Standard Enthalpies of Formation ($\\Delta_f H^\\circ$)?',
    back: '$\\Delta_r H^\\circ = \\sum \\nu_P\\,\\Delta_f H^\\circ(\\text{Products}) - \\sum \\nu_R\\,\\Delta_f H^\\circ(\\text{Reactants})$\n\nRemember: **Products MINUS Reactants** for $\\Delta_f H^\\circ$ (and also for $\\Delta_f G^\\circ$ and $S^\\circ$)!'
  },
  {
    id: 'chem-thermo-15',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'JEE Trap',
    front: 'How do you compute $\\Delta_r H^\\circ$ from Standard Enthalpies of Combustion ($\\Delta_c H^\\circ$)?',
    back: '$\\Delta_r H^\\circ = \\sum \\nu_R\\,\\Delta_c H^\\circ(\\text{Reactants}) - \\sum \\nu_P\\,\\Delta_c H^\\circ(\\text{Products})$\n\n**JEE Trap**: It is **Reactants MINUS Products** (opposite sign to $\\Delta_f H^\\circ$)! Note also $\\Delta_c H^\\circ$ is always negative (exothermic) for complete combustion of $1\\text{ mol}$ of substance.'
  },
  {
    id: 'chem-thermo-16',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'Concept',
    front: 'State Hess’s Law of Constant Heat Summation and its three algebraic rules.',
    back: 'Because enthalpy $H$ is a **state function**, $\\Delta H$ of a reaction is the same whether it occurs in one step or multiple steps.\n\n1. Reversing a reaction changes the sign of $\\Delta H$.\n2. Multiplying a reaction by $n$ multiplies $\\Delta H$ by $n$.\n3. Adding reactions adds their $\\Delta H$ values.'
  },
  {
    id: 'chem-thermo-17',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'Concept',
    front: 'Distinguish Enthalpy of Atomization ($\\Delta_a H^\\circ$) from Mean Bond Enthalpy using $\\text{CH}_4(g)$ as an example.',
    back: '• **Enthalpy of Atomization** ($\\Delta_a H^\\circ$): Enthalpy to break $1\\text{ mol}$ of a substance completely into **gaseous atoms**.\nFor $\\text{CH}_4(g) \\to \\text{C}(g) + 4\\text{H}(g)$, $\\Delta_a H^\\circ = 1665\\text{ kJ mol}^{-1}$.\n• **Mean $\\text{C}-\\text{H}$ Bond Enthalpy** $= \\frac{1}{4}\\Delta_a H^\\circ = 416\\text{ kJ mol}^{-1}$ (average of the 4 unequal stepwise bond dissociations).'
  },
  {
    id: 'chem-thermo-18',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'Formula',
    front: 'How do you calculate $\\Delta_r H^\\circ$ from Bond Enthalpies (BE), and what crucial phase condition applies?',
    back: '$\\Delta_r H^\\circ = \\sum \\text{BE}(\\text{bonds broken in Reactants}) - \\sum \\text{BE}(\\text{bonds formed in Products})$\n\n**Crucial Trap**: Valid **ONLY when all reactants and products are in the GASEOUS state**! If a solid/liquid is involved, first include $\\Delta_{\\text{sub}} H$ or $\\Delta_{\\text{vap}} H$.'
  },
  {
    id: 'chem-thermo-19',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'Shortcut',
    front: 'How is Resonance Energy (RE) of benzene calculated from experimental vs theoretical enthalpies of hydrogenation (or formation)?',
    back: '$\\text{RE} = \\Delta H_{\\text{exp}} - \\Delta H_{\\text{calc (Kekulé)}}$\n\nExample for benzene (hydrogenation):\n• Theoretical ($3 \\times \\text{cyclohexene}$): $3 \\times (-120) = -360\\text{ kJ mol}^{-1}$\n• Experimental: $-208\\text{ kJ mol}^{-1}$\n• Magnitude of RE $= 360 - 208 = 152\\text{ kJ mol}^{-1}$ (benzene is $152\\text{ kJ mol}^{-1}$ more stable).'
  },
  {
    id: 'chem-thermo-20',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'JEE Trap',
    front: 'What is the enthalpy of neutralization of a strong acid + strong base, what happens for weak acid/base, and why is $\\text{HF} + \\text{NaOH}$ an exception?',
    back: '• **SA + SB** ($\\text{H}^+ + \\text{OH}^- \\to \\text{H}_2\\text{O}$): $\\Delta_{\\text{neut}} H^\\circ \\approx -57.1\\text{ kJ mol}^{-1}$ ($-13.7\\text{ kcal mol}^{-1}$).\n• **WA or WB**: $|\\Delta_{\\text{neut}} H^\\circ| < 57.1\\text{ kJ mol}^{-1}$ (some heat is consumed to ionize the weak electrolyte).\n• **Exception $\\text{HF} + \\text{NaOH}$**: $\\Delta_{\\text{neut}} H^\\circ \\approx -68.6\\text{ kJ mol}^{-1}$ ($> 57.1$!) due to the **exceptionally high exothermic hydration enthalpy of small $\\text{F}^-$ ions**.'
  },
  {
    id: 'chem-thermo-21',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'Formula',
    front: 'Write the relation between Enthalpy of Solution, Lattice Enthalpy, and Hydration Enthalpy for an ionic solid $MX(s)$.',
    back: '$\\Delta_{\\text{sol}} H^\\circ = \\Delta_{\\text{lattice}} H^\\circ + \\Delta_{\\text{hyd}} H^\\circ$\n\n(Here $\\Delta_{\\text{lattice}} H^\\circ > 0$ is energy required to separate $1\\text{ mol}$ crystal into gaseous ions, and $\\Delta_{\\text{hyd}} H^\\circ < 0$ is exothermic hydration energy.)\nDissolution is favourable if $|\\Delta_{\\text{hyd}} H^\\circ| \\gtrsim \\Delta_{\\text{lattice}} H^\\circ$.'
  },
  {
    id: 'chem-thermo-22',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'Concept',
    front: 'Write the Born-Haber Cycle equation for the formation of $1\\text{ mol}$ of $\\text{NaCl}(s)$ from $\\text{Na}(s)$ and $\\frac{1}{2}\\text{Cl}_2(g)$.',
    back: '$\\Delta_f H^\\circ(\\text{NaCl}) = \\Delta_{\\text{sub}} H(\\text{Na}) + \\text{IE}_1(\\text{Na}) + \\frac{1}{2}\\Delta_{\\text{bond}} H(\\text{Cl}_2) + \\Delta_{eg} H(\\text{Cl}) - \\Delta_{\\text{lattice}} H(\\text{NaCl})$\n\n(Careful with sign convention: if lattice enthalpy is defined as formation $M^+(g) + X^-(g) \\to MX(s)$, it is negative and added.)'
  },
  {
    id: 'chem-thermo-23',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'Formula',
    front: 'State Kirchhoff’s Equation for the temperature dependence of $\\Delta_r H$ and $\\Delta_r U$.',
    back: '• $\\left(\\frac{\\partial \\Delta_r H}{\\partial T}\\right)_P = \\Delta C_P \\implies \\Delta_r H(T_2) - \\Delta_r H(T_1) = \\Delta C_P (T_2 - T_1)$\n• $\\left(\\frac{\\partial \\Delta_r U}{\\partial T}\\right)_V = \\Delta C_V \\implies \\Delta_r U(T_2) - \\Delta_r U(T_1) = \\Delta C_V (T_2 - T_1)$\n\nWhere $\\Delta C_P = \\sum \\nu_P C_{P,\\text{products}} - \\sum \\nu_R C_{P,\\text{reactants}}$.'
  },
  {
    id: 'chem-thermo-24',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'Concept',
    front: 'Relate enthalpies of sublimation, fusion, and vaporization at the same temperature, and state Trouton’s rule.',
    back: '• $\\Delta_{\\text{sub}} H = \\Delta_{\\text{fus}} H + \\Delta_{\\text{vap}} H$\n• **Trouton’s Rule**: For most non-associated normal liquids at their normal boiling point $T_b$,\n$\\Delta_{\\text{vap}} S^\\circ = \\frac{\\Delta_{\\text{vap}} H^\\circ}{T_b} \\approx 88\\text{ J K}^{-1}\\text{mol}^{-1}$ ($\\approx 21\\text{ cal K}^{-1}\\text{mol}^{-1}$).\n(H-bonded liquids like $\\text{H}_2\\text{O}$ have higher $\\Delta_{\\text{vap}} S^\\circ \\approx 109\\text{ J K}^{-1}\\text{mol}^{-1}$.)'
  },
  {
    id: 'chem-thermo-25',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'Concept',
    front: 'Define Entropy ($S$) and state the Second Law of Thermodynamics criterion for spontaneity.',
    back: '$dS = \\frac{dq_{\\text{rev}}}{T}$ (state function; unit: $\\text{J K}^{-1}\\text{mol}^{-1}$)\n\n**Second Law**:\n$\\Delta S_{\\text{total}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}} > 0$ (spontaneous / irreversible)\n$\\Delta S_{\\text{total}} = 0$ (equilibrium / reversible)\n$\\Delta S_{\\text{total}} < 0$ (non-spontaneous)'
  },
  {
    id: 'chem-thermo-26',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'Formula',
    front: 'Write both standard formulas for the entropy change $\\Delta S$ of $n$ moles of an ideal gas going from $(T_1, V_1, P_1)$ to $(T_2, V_2, P_2)$.',
    back: '• In terms of $T, V$:\n$\\Delta S = nC_V\\ln\\frac{T_2}{T_1} + nR\\ln\\frac{V_2}{V_1}$\n• In terms of $T, P$:\n$\\Delta S = nC_P\\ln\\frac{T_2}{T_1} - nR\\ln\\frac{P_2}{P_1}$\n\n(Valid for BOTH reversible and irreversible paths because $S$ is a state function!)'
  },
  {
    id: 'chem-thermo-27',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'Formula',
    front: 'Write the formulas for (i) $\\Delta S_{\\text{surr}}$ at constant $T, P$ and (ii) Entropy of mixing $\\Delta S_{\\text{mix}}$ of ideal gases at constant $T, P$.',
    back: '• **Surroundings**: $\\Delta S_{\\text{surr}} = \\frac{q_{\\text{surr}}}{T} = -\\frac{\\Delta H_{\\text{sys}}}{T}$\n• **Ideal gas mixing**: $\\Delta S_{\\text{mix}} = -R\\sum n_i \\ln \\chi_i > 0$\n\n(Since $\\chi_i < 1$, $\\ln\\chi_i < 0$, so $\\Delta S_{\\text{mix}}$ is always positive.)'
  },
  {
    id: 'chem-thermo-28',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'Formula',
    front: 'Write the entropy change formulas for melting (fusion) and boiling (vaporization) at the equilibrium transition temperature.',
    back: '• **Fusion** (at $T_m$): $\\Delta S_{\\text{fus}} = \\frac{\\Delta H_{\\text{fus}}}{T_m}$\n• **Vaporization** (at $T_b$): $\\Delta S_{\\text{vap}} = \\frac{\\Delta H_{\\text{vap}}}{T_b}$\n\nNote: Always convert $T$ to **Kelvin** and $\\Delta H$ from $\\text{kJ}$ to $\\text{J}$ when expressing $\\Delta S$ in $\\text{J K}^{-1}\\text{mol}^{-1}$!'
  },
  {
    id: 'chem-thermo-29',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'NCERT Fact',
    front: 'State the Third Law of Thermodynamics and name two exceptions that have residual entropy at $0\\text{ K}$.',
    back: '**Third Law**: The entropy of a **perfectly crystalline pure substance** approaches **zero** at absolute zero ($T = 0\\text{ K}$).\n\nThis allows calculation of **absolute entropies** $S^\\circ$ (unlike $U$ or $H$!).\nExceptions with **residual entropy** at $0\\text{ K}$: $\\text{CO}$, $\\text{NO}$, $\\text{N}_2\\text{O}$, and $\\text{H}_2\\text{O(ice)}$ (orientational disorder in crystal).'
  },
  {
    id: 'chem-thermo-30',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'Formula',
    front: 'Define Gibbs Free Energy ($G$) and state the spontaneity criterion at constant $T$ and $P$.',
    back: '$G = H - TS \\implies \\Delta G = \\Delta H - T\\Delta S$ (at constant $T$)\n\nSince $\\Delta G = -T\\Delta S_{\\text{total}}$ at constant $T, P$:\n• $\\Delta G < 0$: **Spontaneous**\n• $\\Delta G = 0$: **At equilibrium**\n• $\\Delta G > 0$: **Non-spontaneous**'
  },
  {
    id: 'chem-thermo-31',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'Concept',
    front: 'Summarize the 4-case spontaneity table for $\\Delta G = \\Delta H - T\\Delta S$ and the crossover temperature $T_e$.',
    back: '1. $\\Delta H < 0, \\Delta S > 0$: Spontaneous at **all $T$**.\n2. $\\Delta H > 0, \\Delta S < 0$: Non-spontaneous at **all $T$**.\n3. $\\Delta H < 0, \\Delta S < 0$: Spontaneous at **low $T$** ($T < \\Delta H/\\Delta S$).\n4. $\\Delta H > 0, \\Delta S > 0$: Spontaneous at **high $T$** ($T > \\Delta H/\\Delta S$).\n\nEquilibrium crossover temperature: $T_e = \\frac{\\Delta H}{\\Delta S}$.'
  },
  {
    id: 'chem-thermo-32',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'Formula',
    front: 'How are $\\Delta G$, $\\Delta G^\\circ$, and the reaction quotient $Q$ related at temperature $T$?',
    back: '$\\Delta G = \\Delta G^\\circ + RT\\ln Q = \\Delta G^\\circ + 2.303\\,RT\\log_{10} Q$\n\nAt equilibrium, $\\Delta G = 0$ and $Q = K$, NOT $\\Delta G^\\circ = 0$!'
  },
  {
    id: 'chem-thermo-33',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'Formula',
    front: 'Relate Standard Gibbs Free Energy change $\\Delta G^\\circ$ to the Equilibrium Constant $K$. What does $\\Delta G^\\circ = 0$ imply?',
    back: '$\\Delta G^\\circ = -RT\\ln K = -2.303\\,RT\\log_{10} K$\n\n• $\\Delta G^\\circ < 0 \\iff K > 1$ (products favoured)\n• $\\Delta G^\\circ = 0 \\iff K = 1$\n• $\\Delta G^\\circ > 0 \\iff K < 1$ (reactants favoured)\n\nShortcut at $298\\text{ K}$: $2.303\\,RT \\approx 5.706\\text{ kJ mol}^{-1}$.'
  },
  {
    id: 'chem-thermo-34',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'Formula',
    front: 'Write the integrated Van’t Hoff equation for how equilibrium constant $K$ varies with temperature $T$.',
    back: '$\\ln\\frac{K_2}{K_1} = \\frac{\\Delta H^\\circ}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)$\n\n$\\log_{10}\\frac{K_2}{K_1} = \\frac{\\Delta H^\\circ}{2.303\\,R}\\left(\\frac{T_2 - T_1}{T_1 T_2}\\right)$\n\nPlot of $\\ln K$ vs $1/T$ has slope $= -\\Delta H^\\circ / R$ and intercept $= \\Delta S^\\circ / R$.'
  },
  {
    id: 'chem-thermo-35',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'Concept',
    front: 'What is the physical meaning of $-\\Delta G_{T,P}$ and $-\\Delta A_{T,V}$ (Helmholtz free energy $A = U - TS$)?',
    back: '• $-\\Delta G_{T,P} = w_{\\text{non-expansion, max}} = w_{\\text{useful, max}}$ (e.g., electrical work $nFE$ in a galvanic cell).\n• $-\\Delta A_{T,V} = w_{\\text{total, max}}$ (maximum total work at constant $T, V$).'
  },
  {
    id: 'chem-thermo-36',
    chapterId: 'chem-thermo',
    subject: 'chemistry',
    chapter: 'Chemical Thermodynamics & Thermochemistry',
    tag: 'JEE Trap',
    front: 'What is the Joule-Thomson coefficient $\\mu_{JT}$, what stays constant during throttling, and why do $\\text{H}_2$ and $\\text{He}$ WARM UP on throttling at room temperature?',
    back: '• Throttling (Joule-Thomson expansion) is **isenthalpic** ($\\Delta H = 0$), with $\\mu_{JT} = \\left(\\frac{\\partial T}{\\partial P}\\right)_H$.\n• Ideal gas: $\\mu_{JT} = 0$.\n• Real gas inversion temperature: $T_i = \\frac{2a}{Rb}$. Cooling occurs only when $T < T_i$ ($\\mu_{JT} > 0$).\n• For $\\text{H}_2$ ($T_i \\approx 202\\text{ K}$) and $\\text{He}$ ($T_i \\approx 40\\text{ K}$), room temp $> T_i$, so $\\mu_{JT} < 0$ (**warming**!).'
  },

  // =========================================================================
  // CHAPTER 4: CHEMICAL & IONIC EQUILIBRIUM (36 cards)
  // =========================================================================
  {
    id: 'chem-equilibrium-01',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Concept',
    front: 'Write the Law of Mass Action expression for $K_c$ of $aA + bB \\rightleftharpoons cC + dD$, and state which phases are OMITTED from $K_c$ and $K_p$.',
    back: '$K_c = \\frac{[C]^c [D]^d}{[A]^a [B]^b}$\n\n• **Pure solids** and **pure liquids** (and excess solvent) have constant active mass $= 1$ and are **omitted** from $K_c$ and $K_p$.\n• Equilibrium is **dynamic**: $r_f = r_b \\ne 0$, and macroscopic concentrations stay constant.'
  },
  {
    id: 'chem-equilibrium-02',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Formula',
    front: 'Write the exact relations connecting $K_p$, $K_c$, and $K_x$ for a gaseous equilibrium.',
    back: '• $K_p = K_c (RT)^{\\Delta n_g}$\n• $K_p = K_x (P_{\\text{total}})^{\\Delta n_g}$\n\nWhere $\\Delta n_g = (c + d)_{\\text{gas}} - (a + b)_{\\text{gas}}$ and $R = 0.0821\\text{ L atm K}^{-1}\\text{mol}^{-1}$ (for $P$ in atm) or $0.08314\\text{ L bar K}^{-1}\\text{mol}^{-1}$ (for $P$ in bar).\nNote: If $\\Delta n_g = 0$, $K_p = K_c = K_x$.'
  },
  {
    id: 'chem-equilibrium-03',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Formula',
    front: 'How does equilibrium constant $K$ change when a reaction is (i) reversed, (ii) multiplied by $n$, or (iii) two reactions are added?',
    back: '1. **Reversed**: $K\' = \\frac{1}{K}$\n2. **Multiplied by $n$**: $K\' = K^n$ (divided by $n$: $K\' = K^{1/n}$)\n3. **Added** ($R_1 + R_2$): $K_{\\text{net}} = K_1 \\times K_2$\n4. **Subtracted** ($R_1 - R_2$): $K_{\\text{net}} = K_1 / K_2$'
  },
  {
    id: 'chem-equilibrium-04',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Concept',
    front: 'How does comparing the Reaction Quotient ($Q$) with Equilibrium Constant ($K$) predict the direction of reaction?',
    back: '• $Q < K$: Reaction proceeds **FORWARD** ($\\to$ products) to reach equilibrium.\n• $Q = K$: System is **AT EQUILIBRIUM**.\n• $Q > K$: Reaction proceeds **BACKWARD** ($\\leftarrow$ reactants) to reach equilibrium.'
  },
  {
    id: 'chem-equilibrium-05',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'JEE Trap',
    front: 'For $\\text{CaCO}_3(s) \\rightleftharpoons \\text{CaO}(s) + \\text{CO}_2(g)$, what is $K_p$, and how does adding more solid $\\text{CaCO}_3(s)$ or $\\text{CaO}(s)$ affect $P_{\\text{CO}_2}$?',
    back: '$K_p = P_{\\text{CO}_2}$\n\nAdding or removing **solid** $\\text{CaCO}_3$ or $\\text{CaO}$ has **ZERO effect** on $P_{\\text{CO}_2}$ (as long as some of both solids remain present at constant $T$!).\nSimilarly, for $\\text{NH}_4\\text{HS}(s) \\rightleftharpoons \\text{NH}_3(g) + \\text{H}_2\\text{S}(g)$, $K_p = P_{\\text{NH}_3} P_{\\text{H}_2\\text{S}} = \\frac{P_{\\text{total}}^2}{4}$.'
  },
  {
    id: 'chem-equilibrium-06',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Formula',
    front: 'Write the relation between Degree of Dissociation ($\\alpha$) and Vapour Density for a gaseous dissociation $A(g) \\rightleftharpoons nB(g)$.',
    back: '$\\alpha = \\frac{D - d}{(n - 1)\\,d} = \\frac{M_{\\text{theo}} - M_{\\text{obs}}}{(n - 1)\\,M_{\\text{obs}}}$\n\nWhere $D$ = theoretical (initial) vapour density of undissociated $A$, $d$ = observed equilibrium vapour density, and $n$ = total moles of gaseous products formed from $1\\text{ mol}$ of $A$.'
  },
  {
    id: 'chem-equilibrium-07',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Shortcut',
    front: 'Write the high-yield $K_p$ shortcuts in terms of $\\alpha$ and total pressure $P$ for (i) $\\text{PCl}_5 \\rightleftharpoons \\text{PCl}_3 + \\text{Cl}_2$ and (ii) $\\text{N}_2\\text{O}_4 \\rightleftharpoons 2\\text{NO}_2$.',
    back: '• $\\text{PCl}_5(g) \\rightleftharpoons \\text{PCl}_3(g) + \\text{Cl}_2(g)$:\n$K_p = \\frac{\\alpha^2 P}{1 - \\alpha^2}$\n• $\\text{N}_2\\text{O}_4(g) \\rightleftharpoons 2\\text{NO}_2(g)$:\n$K_p = \\frac{4\\alpha^2 P}{1 - \\alpha^2}$\n\n(For small $\\alpha$, $\\alpha \\propto \\frac{1}{\\sqrt{P}}$ in both cases!)'
  },
  {
    id: 'chem-equilibrium-08',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Concept',
    front: 'According to Le Chatelier’s Principle, how does INCREASING total pressure (decreasing volume) shift a gaseous equilibrium?',
    back: 'Increasing pressure shifts equilibrium toward the side with **FEWER moles of gas**:\n\n• $\\Delta n_g < 0$ (e.g., Haber $\\text{N}_2 + 3\\text{H}_2 \\rightleftharpoons 2\\text{NH}_3$): shifts **forward**.\n• $\\Delta n_g > 0$ (e.g., $\\text{PCl}_5 \\rightleftharpoons \\text{PCl}_3 + \\text{Cl}_2$): shifts **backward**.\n• $\\Delta n_g = 0$ (e.g., $\\text{H}_2 + \\text{I}_2 \\rightleftharpoons 2\\text{HI}$): **no shift**.'
  },
  {
    id: 'chem-equilibrium-09',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Concept',
    front: 'How does INCREASING temperature affect the equilibrium constant $K$ and equilibrium position for endothermic vs exothermic reactions?',
    back: '**Temperature is the ONLY factor that changes the value of $K$!**\n\n• **Endothermic** ($\\Delta H > 0$): $T \\uparrow \\implies K \\uparrow$ (shifts **forward**).\n• **Exothermic** ($\\Delta H < 0$): $T \\uparrow \\implies K \\downarrow$ (shifts **backward**).'
  },
  {
    id: 'chem-equilibrium-10',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'JEE Trap',
    front: 'What is the effect of adding an INERT GAS at (i) constant Volume vs (ii) constant Pressure on a gaseous equilibrium?',
    back: '• **At constant Volume**: **NO SHIFT** (partial pressures / molar concentrations of all reacting gases stay unchanged!).\n• **At constant Pressure**: Total volume increases $\\implies$ equilibrium shifts toward the side with **MORE moles of gas** (forward if $\\Delta n_g > 0$, backward if $\\Delta n_g < 0$, no shift if $\\Delta n_g = 0$).'
  },
  {
    id: 'chem-equilibrium-11',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Concept',
    front: 'How does adding a catalyst affect the equilibrium constant $K$, equilibrium concentrations, and time to reach equilibrium?',
    back: '• **$K$ and equilibrium composition**: **UNCHANGED**.\n• **Time to reach equilibrium**: **DECREASES** (a catalyst lowers $E_a$ by the exact same amount for both forward and reverse reactions, multiplying $k_f$ and $k_b$ by the same factor).'
  },
  {
    id: 'chem-equilibrium-12',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Concept',
    front: 'Why does increasing pressure LOWER the melting point of ice ($\\text{H}_2\\text{O}(s) \\rightleftharpoons \\text{H}_2\\text{O}(l)$), unlike most other solids?',
    back: 'Ice has a **larger molar volume** (lower density) than liquid water ($V_{\\text{ice}} > V_{\\text{water}}$).\n\nBy Le Chatelier’s Principle, increasing pressure favours the **denser (smaller volume) phase** $\\implies$ shifts toward liquid water $\\implies$ ice melts at a **lower temperature**.'
  },
  {
    id: 'chem-equilibrium-13',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Concept',
    front: 'Compare the Arrhenius, Brønsted-Lowry, and Lewis definitions of Acids and Bases with examples.',
    back: '• **Arrhenius**: Acid gives $\\text{H}^+$, Base gives $\\text{OH}^-$ in water.\n• **Brønsted-Lowry**: Acid is **proton ($\\text{H}^+$) donor**, Base is **proton acceptor**.\n• **Lewis**: Acid is **electron-pair acceptor** (e.g., $\\text{BF}_3, \\text{AlCl}_3, \\text{Fe}^{3+}, \\text{H}^+$); Base is **electron-pair donor** (e.g., $\\text{NH}_3, \\text{H}_2\\text{O}, \\text{OH}^-, \\text{CN}^-$).\nNote: Every Brønsted base is a Lewis base, but not every Lewis acid is a Brønsted acid!'
  },
  {
    id: 'chem-equilibrium-14',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Formula',
    front: 'For any conjugate acid-base pair (e.g., $\\text{HA}$ and $\\text{A}^-$) in water, how are $K_a$ and $K_b$ related?',
    back: '$K_a(\\text{HA}) \\times K_b(\\text{A}^-) = K_w$\n\n$\\text{p}K_a(\\text{HA}) + \\text{p}K_b(\\text{A}^-) = \\text{p}K_w = 14$ (at $25^\\circ\\text{C}$)\n\nConsequence: A **stronger acid** always has a **weaker conjugate base** (and vice versa).'
  },
  {
    id: 'chem-equilibrium-15',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'JEE Trap',
    front: 'How does the ionic product of water $K_w$ change with temperature? If pure water at $90^\\circ\\text{C}$ has $\\text{pH} = 6.2$, is it acidic?',
    back: 'Auto-ionization of water ($\\text{H}_2\\text{O} \\rightleftharpoons \\text{H}^+ + \\text{OH}^-$) is **endothermic** ($\\Delta H > 0$).\n\n• As $T \\uparrow$, $K_w \\uparrow$ and $\\text{p}K_w \\downarrow$ (neutral $\\text{pH} = \\frac{1}{2}\\text{p}K_w < 7$).\n• **JEE Trap**: Pure water at $90^\\circ\\text{C}$ with $\\text{pH} = 6.2$ is **STILL NEUTRAL** because $[\\text{H}^+] = [\\text{OH}^-] = 10^{-6.2}\\text{ M}$!'
  },
  {
    id: 'chem-equilibrium-16',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'JEE Trap',
    front: 'What is the pH of $10^{-8}\\text{ M HCl}$ aqueous solution at $25^\\circ\\text{C}$ (and why is it NOT $8$)?',
    back: 'An acid solution can NEVER have $\\text{pH} > 7$ at $25^\\circ\\text{C}$! You must include $\\text{H}^+$ from water auto-ionization:\n\n$[\\text{H}^+] = c + \\frac{K_w}{[\\text{H}^+]} \\implies [\\text{H}^+]^2 - 10^{-8}[\\text{H}^+] - 10^{-14} = 0$\n\nSolving gives $[\\text{H}^+] \\approx 1.05 \\times 10^{-7}\\text{ M} \\implies \\text{pH} \\approx 6.98$ (similarly, $10^{-8}\\text{ M NaOH}$ has $\\text{pH} \\approx 7.02$).'
  },
  {
    id: 'chem-equilibrium-17',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Formula',
    front: 'State Ostwald’s Dilution Law for a weak monoprotic acid $\\text{HA}$ (concentration $c$) and specify when the simplified approximation is valid.',
    back: '$K_a = \\frac{c\\alpha^2}{1 - \\alpha}$\n\n• If $\\alpha \\le 0.05$ (i.e., $c/K_a \\ge 400$): neglect $\\alpha$ vs $1$ $\\implies \\alpha \\approx \\sqrt{\\frac{K_a}{c}}$.\n• Thus $\\alpha \\propto \\frac{1}{\\sqrt{c}} = \\sqrt{V}$: degree of dissociation **increases on dilution** and approaches $1$ at infinite dilution.'
  },
  {
    id: 'chem-equilibrium-18',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Formula',
    front: 'Write the pH formulas for a weak monoprotic acid ($c, K_a$) and a weak monoacidic base ($c, K_b$) when $\\alpha \\ll 1$.',
    back: '• **Weak Acid**: $[\\text{H}^+] = c\\alpha = \\sqrt{K_a c} \\implies \\text{pH} = \\frac{1}{2}(\\text{p}K_a - \\log c)$\n• **Weak Base**: $[\\text{OH}^-] = c\\alpha = \\sqrt{K_b c} \\implies \\text{pOH} = \\frac{1}{2}(\\text{p}K_b - \\log c)$\n\n(If $\\alpha > 5\\%$, solve the exact quadratic $[\\text{H}^+]^2 + K_a[\\text{H}^+] - K_a c = 0$.)'
  },
  {
    id: 'chem-equilibrium-19',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Shortcut',
    front: 'How do you find $[\\text{H}^+]$ for (i) a mixture of two weak acids ($c_1, K_{a1}$ and $c_2, K_{a2}$) and (ii) a mixture of a strong acid ($c_1$) + weak acid ($c_2, K_a$)?',
    back: '• **Two weak acids** (assuming $\\alpha_1, \\alpha_2 \\ll 1$):\n$[\\text{H}^+] = \\sqrt{K_{a1} c_1 + K_{a2} c_2}$\n• **Strong acid + Weak acid**: Strong acid suppresses weak acid ionization via common ion effect:\n$[\\text{H}^+] \\approx c_1$ (and weak acid’s new $\\alpha\' = K_a / c_1$).'
  },
  {
    id: 'chem-equilibrium-20',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Concept',
    front: 'Define the Common Ion Effect and give two classic JEE applications.',
    back: 'The **suppression of dissociation of a weak electrolyte** upon adding a strong electrolyte containing a common ion (Le Chatelier’s Principle).\n\n1. Adding $\\text{NH}_4\\text{Cl}$ to $\\text{NH}_4\\text{OH}$ suppresses $[\\text{OH}^-]$ so Group III cations ($\\text{Fe}^{3+}, \\text{Al}^{3+}, \\text{Cr}^{3+}$) precipitate without Group IV/V hydroxides.\n2. Passing $\\text{HCl}$ gas into saturated $\\text{NaCl}$ precipitates pure $\\text{NaCl}$ (salting out).'
  },
  {
    id: 'chem-equilibrium-21',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Shortcut',
    front: 'For a weak diprotic acid $\\text{H}_2\\text{A}$ ($K_{a1} \\gg K_{a2}$, like $\\text{H}_2\\text{S}$ or $\\text{H}_2\\text{CO}_3$) of concentration $c$, what are $[\\text{H}^+]$, $[\\text{HA}^-]$, and $[\\text{A}^{2-}]$?',
    back: 'Because $K_{a1} \\gg K_{a2}$, almost all $\\text{H}^+$ comes from the first ionization:\n\n• $[\\text{H}^+] \\approx [\\text{HA}^-] \\approx \\sqrt{K_{a1} c}$\n• **JEE Favourite Shortcut**: From $K_{a2} = \\frac{[\\text{H}^+][\\text{A}^{2-}]}{[\\text{HA}^-]}$, canceling $[\\text{H}^+] \\approx [\\text{HA}^-]$ gives:\n$[\\text{A}^{2-}] \\approx K_{a2}$ (independent of initial concentration $c$!)'
  },
  {
    id: 'chem-equilibrium-22',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Concept',
    front: 'Salt Hydrolysis Case 1 (Strong Acid + Strong Base, e.g. $\\text{NaCl}, \\text{KNO}_3$): Does hydrolysis occur and what is the pH at $25^\\circ\\text{C}$?',
    back: '**No hydrolysis** occurs because neither the cation ($\\text{Na}^+$) nor the anion ($\\text{Cl}^-$) reacts significantly with water.\n\nThe solution remains strictly **neutral**: $\\text{pH} = 7.0$ at $25^\\circ\\text{C}$, independent of concentration.'
  },
  {
    id: 'chem-equilibrium-23',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Formula',
    front: 'Salt Hydrolysis Case 2 (Weak Acid + Strong Base, e.g. $\\text{CH}_3\\text{COONa}$, $\\text{NaCN}$): Give $K_h$, degree of hydrolysis $h$, and the pH formula.',
    back: 'Undergoes **anionic hydrolysis** ($\\text{A}^- + \\text{H}_2\\text{O} \\rightleftharpoons \\text{HA} + \\text{OH}^-$) $\\implies$ **BASIC** solution ($\\text{pH} > 7$):\n\n• $K_h = \\frac{K_w}{K_a}$, $h = \\sqrt{\\frac{K_h}{c}} = \\sqrt{\\frac{K_w}{K_a c}}$\n• $\\text{pH} = 7 + \\frac{1}{2}(\\text{p}K_a + \\log c)$ (at $25^\\circ\\text{C}$, for $h \\ll 1$).'
  },
  {
    id: 'chem-equilibrium-24',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Formula',
    front: 'Salt Hydrolysis Case 3 (Strong Acid + Weak Base, e.g. $\\text{NH}_4\\text{Cl}$, $\\text{CuSO}_4$): Give $K_h$, degree of hydrolysis $h$, and the pH formula.',
    back: 'Undergoes **cationic hydrolysis** ($\\text{BH}^+ + \\text{H}_2\\text{O} \\rightleftharpoons \\text{B} + \\text{H}_3\\text{O}^+$) $\\implies$ **ACIDIC** solution ($\\text{pH} < 7$):\n\n• $K_h = \\frac{K_w}{K_b}$, $h = \\sqrt{\\frac{K_h}{c}} = \\sqrt{\\frac{K_w}{K_b c}}$\n• $\\text{pH} = 7 - \\frac{1}{2}(\\text{p}K_b + \\log c)$ (at $25^\\circ\\text{C}$, for $h \\ll 1$).'
  },
  {
    id: 'chem-equilibrium-25',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'JEE Trap',
    front: 'Salt Hydrolysis Case 4 (Weak Acid + Weak Base, e.g. $\\text{CH}_3\\text{COONH}_4$): Give $K_h$, $h$, and the pH formula. How does concentration $c$ affect pH?',
    back: 'Undergoes **both cationic and anionic hydrolysis**:\n\n• $K_h = \\frac{K_w}{K_a K_b}$ and $h = \\sqrt{K_h} = \\sqrt{\\frac{K_w}{K_a K_b}}$\n• $\\text{pH} = 7 + \\frac{1}{2}(\\text{p}K_a - \\text{p}K_b)$\n\n**JEE Trap**: Both $h$ and $\\text{pH}$ are **COMPLETELY INDEPENDENT of concentration $c$**! Solution is acidic if $K_a > K_b$, basic if $K_b > K_a$, neutral if $K_a = K_b$.'
  },
  {
    id: 'chem-equilibrium-26',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Shortcut',
    front: 'What is the quick pH formula for an aqueous solution of an amphiprotic salt like $\\text{NaHCO}_3$, $\\text{NaH}_2\\text{PO}_4$, or $\\text{Na}_2\\text{HPO}_4$?',
    back: 'For an intermediate amphiprotic ion $\\text{HA}^-$ (between $\\text{H}_2\\text{A}$ and $\\text{A}^{2-}$):\n\n$\\text{pH} = \\frac{\\text{p}K_{a1} + \\text{p}K_{a2}}{2}$ (independent of concentration $c$ for reasonable $c$!)\n\n• For $\\text{NaH}_2\\text{PO}_4$: $\\frac{\\text{p}K_{a1} + \\text{p}K_{a2}}{2}$.\n• For $\\text{Na}_2\\text{HPO}_4$: $\\frac{\\text{p}K_{a2} + \\text{p}K_{a3}}{2}$.'
  },
  {
    id: 'chem-equilibrium-27',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Formula',
    front: 'Write the Henderson-Hasselbalch equation for an ACIDIC buffer ($\\text{HA} + \\text{NaA}$) and state the effect of moderate dilution on its pH.',
    back: '$\\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{Salt}]}{[\\text{Acid}]} = \\text{p}K_a + \\log\\frac{n_{\\text{Salt}}}{n_{\\text{Acid}}}$\n\nBecause the ratio $\\frac{[\\text{Salt}]}{[\\text{Acid}]} = \\frac{n_{\\text{Salt}}/V}{n_{\\text{Acid}}/V}$ cancels volume $V$, **moderate dilution does NOT change buffer pH**!'
  },
  {
    id: 'chem-equilibrium-28',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Formula',
    front: 'Write the Henderson-Hasselbalch equation for a BASIC buffer ($\\text{BOH} + \\text{BCl}$, e.g., $\\text{NH}_4\\text{OH} + \\text{NH}_4\\text{Cl}$) and express its pH at $25^\\circ\\text{C}$.',
    back: '$\\text{pOH} = \\text{p}K_b + \\log\\frac{[\\text{Salt}]}{[\\text{Base}]}$\n\n$\\text{pH} = 14 - \\text{pOH} = 14 - \\text{p}K_b - \\log\\frac{[\\text{Salt}]}{[\\text{Base}]}$\n\nNote: If a diprotic salt like $(\\text{NH}_4)_2\\text{SO}_4$ is used, $[\\text{conjugate acid } \\text{NH}_4^+] = 2 \\times [\\text{Salt}]$!'
  },
  {
    id: 'chem-equilibrium-29',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Concept',
    front: 'Define Buffer Capacity ($\\beta$), give the effective buffer pH range, and state the condition for MAXIMUM buffer capacity.',
    back: '• **Buffer Capacity**: $\\beta = \\frac{\\text{Moles of strong acid or base added to } 1\\text{ L buffer}}{|\\Delta\\text{pH}|}$\n• **Effective buffer range**: $\\text{pH} = \\text{p}K_a \\pm 1$ (ratio $\\frac{[\\text{Salt}]}{[\\text{Acid}]}$ between $0.1$ and $10$).\n• **Maximum buffer capacity**: occurs when $[\\text{Salt}] = [\\text{Acid}]$, i.e., at $\\text{pH} = \\text{p}K_a$ (half-equivalence point!).'
  },
  {
    id: 'chem-equilibrium-30',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Shortcut',
    front: 'How do you spot a "hidden buffer" formed when mixing a Weak Acid and a Strong Base (or Weak Base and Strong Acid)?',
    back: 'Whenever a **Weak Acid is in EXCESS** over a Strong Base (e.g., $2\\text{ mol CH}_3\\text{COOH} + 1\\text{ mol NaOH}$):\nAll $\\text{NaOH}$ converts part of $\\text{CH}_3\\text{COOH}$ into $\\text{CH}_3\\text{COONa}$, leaving $1\\text{ mol CH}_3\\text{COOH} + 1\\text{ mol CH}_3\\text{COONa}$ $\\implies$ **acidic buffer** with $\\text{pH} = \\text{p}K_a$!\n\n(If they are in exact equimolar amounts $\\implies$ salt hydrolysis, NOT a buffer!)'
  },
  {
    id: 'chem-equilibrium-31',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Formula',
    front: 'Express Solubility Product $K_{sp}$ in terms of molar solubility $s$ for $AB$, $AB_2$, $AB_3$, $A_2B_3$, and general $A_x B_y$.',
    back: 'For $A_x B_y(s) \\rightleftharpoons xA^{y+} + yB^{x-}$:\n**General formula**: $K_{sp} = x^x y^y s^{x+y}$\n\n• $AB$ ($\\text{AgCl}$): $K_{sp} = s^2$\n• $AB_2$ ($\\text{PbCl}_2, \\text{CaF}_2$): $K_{sp} = 4s^3$\n• $AB_3$ ($\\text{Fe(OH)}_3$): $K_{sp} = 27s^4$\n• $A_2B_3$ ($\\text{Bi}_2\\text{S}_3$): $K_{sp} = 108s^5$'
  },
  {
    id: 'chem-equilibrium-32',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Concept',
    front: 'How does comparing Ionic Product ($Q_{sp}$) with $K_{sp}$ determine precipitation, and which salt precipitates FIRST in selective precipitation?',
    back: '• $Q_{sp} < K_{sp}$: Unsaturated (no precipitate).\n• $Q_{sp} = K_{sp}$: Saturated equilibrium.\n• $Q_{sp} > K_{sp}$: **Precipitation occurs**.\n\n**Selective precipitation**: Do NOT blindly pick smaller $K_{sp}$—calculate the **minimum concentration of precipitating reagent required** for each salt; the one requiring the **LOWEST reagent concentration** precipitates FIRST!'
  },
  {
    id: 'chem-equilibrium-33',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Formula',
    front: 'How do you find the suppressed solubility $s\'$ of $\\text{AgCl}$ ($K_{sp}$) in a $c\\text{ M NaCl}$ solution (common ion effect)?',
    back: 'In $c\\text{ M NaCl}$, $[\\text{Ag}^+] = s\'$ and $[\\text{Cl}^-] = c + s\' \\approx c$ (since $s\' \\ll c$):\n\n$K_{sp} = s\'(c + s\') \\approx s\'c \\implies s\' \\approx \\frac{K_{sp}}{c}$\n\nFor $\\text{CaF}_2$ in $c\\text{ M NaF}$: $K_{sp} = s\'(c + 2s\')^2 \\approx s\'c^2 \\implies s\' = \\frac{K_{sp}}{c^2}$.'
  },
  {
    id: 'chem-equilibrium-34',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'NCERT Fact',
    front: 'How does pH control the selective precipitation of Group II ($\\text{CuS, PbS}$) vs Group IV ($\\text{ZnS, MnS}$) metal sulphides using $\\text{H}_2\\text{S}$?',
    back: '• **Group II** ($K_{sp}$ very low): Pass $\\text{H}_2\\text{S}$ in **acidic medium ($\\text{HCl}$)** — common ion $\\text{H}^+$ suppresses $[\\text{S}^{2-}]$ enough to precipitate ONLY Group II sulphides.\n• **Group IV** ($K_{sp}$ higher): Pass $\\text{H}_2\\text{S}$ in **basic medium ($\\text{NH}_4\\text{OH}$)** — $\\text{OH}^-$ removes $\\text{H}^+$, raising $[\\text{S}^{2-}]$ to precipitate Group IV sulphides.\n• In general, salts of **weak acids** ($\\text{CaCO}_3, \\text{Ag}_2\\text{C}_2\\text{O}_4$) are MORE soluble in acidic medium.'
  },
  {
    id: 'chem-equilibrium-35',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Concept',
    front: 'State Ostwald’s Indicator Theory equation and the pH working range of an acid-base indicator $\\text{HIn}$.',
    back: 'An indicator is a weak organic acid ($\\text{HIn} \\rightleftharpoons \\text{H}^+ + \\text{In}^-$) whose unionized and ionized forms have distinct colours:\n\n$\\text{pH} = \\text{p}K_{\\text{In}} + \\log\\frac{[\\text{In}^-]}{[\\text{HIn}]}$\n\n• **Working colour-change range**: $\\text{pH} = \\text{p}K_{\\text{In}} \\pm 1$.\n• Methyl orange: $3.1 - 4.4$ (red $\\to$ yellow); Phenolphthalein: $8.3 - 10.0$ (colourless $\\to$ pink).'
  },
  {
    id: 'chem-equilibrium-36',
    chapterId: 'chem-equilibrium',
    subject: 'chemistry',
    chapter: 'Chemical & Ionic Equilibrium',
    tag: 'Graph',
    front: 'What is the equivalence point pH and suitable indicator for all 4 types of acid-base titrations?',
    back: '1. **SA + SB** (eq $\\text{pH} = 7$, steep jump $3 - 11$): Both **phenolphthalein** and **methyl orange** work.\n2. **WA + SB** (eq $\\text{pH} > 7$, jump $7 - 11$): **Phenolphthalein** ONLY.\n3. **SA + WB** (eq $\\text{pH} < 7$, jump $3 - 7$): **Methyl orange** (or methyl red) ONLY.\n4. **WA + WB** (no sharp pH jump): **No simple indicator** is suitable!',
    diagram: 'chem-titration'
  },

  // =========================================================================
  // CHAPTER 5: SOLUTIONS & COLLIGATIVE PROPERTIES (36 cards)
  // =========================================================================
  {
    id: 'chem-solutions-01',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'NCERT Fact',
    front: 'Give NCERT examples of (i) gas in solid, (ii) liquid in solid, and (iii) solid in gas solutions.',
    back: '• **Gas in solid**: Solution of $\\text{H}_2$ in Palladium ($\\text{Pd}$).\n• **Liquid in solid**: Amalgam of Mercury ($\\text{Hg}$) with Sodium ($\\text{Na}$).\n• **Solid in gas**: Camphor in $\\text{N}_2$ gas.\n• **Solid in solid**: Copper dissolved in Gold (alloys).'
  },
  {
    id: 'chem-solutions-02',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'Concept',
    front: 'How does temperature affect the solubility of a solid solute in a liquid solvent according to Le Chatelier’s Principle?',
    back: '• **Endothermic dissolution** ($\\Delta_{\\text{sol}} H > 0$, most salts like $\\text{NaNO}_3, \\text{KCl}$): Solubility **increases** with $T$.\n• **Exothermic dissolution** ($\\Delta_{\\text{sol}} H < 0$, e.g., $\\text{Ce}_2(\\text{SO}_4)_3, \\text{Li}_2\\text{CO}_3, \\text{NaOH}$): Solubility **decreases** with $T$.\n• Pressure has almost **no effect** on solubility of solids/liquids in liquids.'
  },
  {
    id: 'chem-solutions-03',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'Formula',
    front: 'State Henry’s Law mathematically, give the units of $K_H$, and explain how $K_H$ relates to gas solubility.',
    back: '$p = K_H \\chi$ (partial pressure of gas above solution $\\propto$ its mole fraction $\\chi$ in solution)\n\n• **Units of $K_H$**: same as pressure ($\\text{bar}, \\text{atm}, \\text{kbar}$).\n• At a given pressure $p$, $\\chi = p/K_H$: **HIGHER $K_H \\implies$ LOWER solubility** of the gas!'
  },
  {
    id: 'chem-solutions-04',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'NCERT Fact',
    front: 'How does Henry’s constant $K_H$ vary with temperature, and why are aquatic species more comfortable in cold water than warm water?',
    back: 'Gas dissolution in liquid is **exothermic** ($\\Delta H < 0$). As temperature increases:\n• Gas solubility **DECREASES**, so **$K_H$ INCREASES** with $T$.\n• Cold water holds more dissolved $\\text{O}_2$ (lower $K_H$), making aquatic life more comfortable.\n• **NCERT $K_H$ order** ($293\\text{ K}$): $\\text{He} > \\text{N}_2 > \\text{H}_2 > \\text{O}_2 > \\text{CO}_2$ (so $\\text{CO}_2$ is most soluble, $\\text{He}$ least soluble).'
  },
  {
    id: 'chem-solutions-05',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'NCERT Fact',
    front: 'List three NCERT applications of Henry’s Law (including the exact composition of scuba diving tanks!).',
    back: '1. **Soft drinks/soda**: Sealed under high $\\text{CO}_2$ pressure to increase solubility.\n2. **Scuba divers ("Bends")**: To avoid painful $\\text{N}_2$ bubbles on ascent, diving tanks are diluted with **Helium** ($11.7\\%\\text{ He}, 56.2\\%\\text{ N}_2, 32.1\\%\\text{ O}_2$) because He has very low blood solubility.\n3. **Anoxia** at high altitudes: Low $p_{\\text{O}_2}$ reduces dissolved $\\text{O}_2$ in blood, causing weakness and unclear thinking.'
  },
  {
    id: 'chem-solutions-06',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'JEE Trap',
    front: 'What factors does the equilibrium Vapour Pressure ($P^\\circ$) of a pure liquid depend on—does it change if you increase container volume or surface area?',
    back: 'Vapour pressure depends **ONLY on**:\n1. **Nature of liquid** (weaker intermolecular forces $\\implies$ higher $P^\\circ$).\n2. **Temperature** ($P^\\circ$ rises exponentially with $T$: Clausius-Clapeyron equation).\n\n**JEE Trap**: Independent of surface area, amount of liquid, or container volume (as long as liquid–vapour equilibrium exists)!'
  },
  {
    id: 'chem-solutions-07',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'Formula',
    front: 'Write Raoult’s Law for a binary solution of two volatile liquids $A$ and $B$, and express $P_{\\text{total}}$ as a linear function of $\\chi_B$.',
    back: '$P_A = P_A^\\circ \\chi_A$ and $P_B = P_B^\\circ \\chi_B$\n\n$P_{\\text{total}} = P_A + P_B = P_A^\\circ \\chi_A + P_B^\\circ \\chi_B = P_A^\\circ + (P_B^\\circ - P_A^\\circ)\\chi_B$\n\n(Raoult’s law is a special case of Henry’s law where $K_H = P^\\circ$.)'
  },
  {
    id: 'chem-solutions-08',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'Formula',
    front: 'How do you find the mole fractions $y_A, y_B$ in the VAPOUR phase above an ideal binary liquid mixture? State Konowaloff’s rule.',
    back: 'By Dalton’s Law of Partial Pressures:\n$y_A = \\frac{P_A}{P_{\\text{total}}} = \\frac{P_A^\\circ \\chi_A}{P_A^\\circ \\chi_A + P_B^\\circ \\chi_B}$ and $y_B = 1 - y_A$\n\n**Konowaloff’s rule**: The vapour phase is always **RICHER in the MORE VOLATILE component** (the one with higher $P^\\circ$ and lower boiling point).'
  },
  {
    id: 'chem-solutions-09',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'Shortcut',
    front: 'What is the direct formula relating total vapour pressure $P_T$ to VAPOUR-phase mole fractions $y_A, y_B$ (without knowing $\\chi_A, \\chi_B$)?',
    back: '$\\frac{1}{P_T} = \\frac{y_A}{P_A^\\circ} + \\frac{y_B}{P_B^\\circ}$\n\n(Derived from $\\chi_A + \\chi_B = 1$ using $\\chi_A = y_A P_T / P_A^\\circ$ and $\\chi_B = y_B P_T / P_B^\\circ$. Huge JEE Main time-saver!)'
  },
  {
    id: 'chem-solutions-10',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'JEE Trap',
    front: 'State all thermodynamic conditions for an IDEAL solution—what are the signs of $\\Delta H_{\\text{mix}}, \\Delta V_{\\text{mix}}, \\Delta S_{\\text{mix}}$, and $\\Delta G_{\\text{mix}}$?',
    back: '• Intermolecular forces: $A\\text{–}B \\approx A\\text{–}A \\approx B\\text{–}B$; obeys Raoult’s law at all compositions.\n• $\\Delta H_{\\text{mix}} = 0$ and $\\Delta V_{\\text{mix}} = 0$.\n• **JEE Trap**: $\\Delta S_{\\text{mix}} > 0$ and $\\Delta G_{\\text{mix}} < 0$ (NOT zero! Mixing is still spontaneous because entropy increases!).'
  },
  {
    id: 'chem-solutions-11',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'NCERT Fact',
    front: 'List the three classic NCERT pairs that form nearly IDEAL solutions.',
    back: '1. **$n$-hexane + $n$-heptane**\n2. **Bromoethane + Chloroethane** ($\\text{C}_2\\text{H}_5\\text{Br} + \\text{C}_2\\text{H}_5\\text{Cl}$)\n3. **Benzene + Toluene** ($\\text{C}_6\\text{H}_6 + \\text{C}_6\\text{H}_5\\text{CH}_3$)\n\n(Also $\\text{CCl}_4 + \\text{SiCl}_4$ and chlorobenzene + bromobenzene.)'
  },
  {
    id: 'chem-solutions-12',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'Graph',
    front: 'Characterize POSITIVE deviation from Raoult’s Law in terms of intermolecular forces, $P_T$, $\\Delta H_{\\text{mix}}$, and $\\Delta V_{\\text{mix}}$.',
    back: '• $A\\text{–}B$ interactions are **WEAKER** than $A\\text{–}A$ and $B\\text{–}B$ $\\implies$ molecules escape more easily.\n• $P_A > P_A^\\circ \\chi_A$, $P_B > P_B^\\circ \\chi_B$, $P_{\\text{obs}} > P_{\\text{Raoult}}$\n• $\\Delta H_{\\text{mix}} > 0$ (endothermic), $\\Delta V_{\\text{mix}} > 0$ (expansion)\n• Large positive deviation forms a **minimum-boiling azeotrope**.',
    diagram: 'chem-raoult-dev'
  },
  {
    id: 'chem-solutions-13',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'NCERT Fact',
    front: 'Memorize the high-yield NCERT examples of solutions showing POSITIVE deviation from Raoult’s Law.',
    back: '1. **Ethanol + Acetone** (acetone breaks H-bonds between ethanol molecules!)\n2. **Ethanol + Water** (and Methanol + Water)\n3. **Carbon disulphide ($\\text{CS}_2$) + Acetone**\n4. **$\\text{CCl}_4$ + Benzene / Toluene / $\\text{CHCl}_3$ / $\\text{CH}_3\\text{OH}$**'
  },
  {
    id: 'chem-solutions-14',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'Graph',
    front: 'Characterize NEGATIVE deviation from Raoult’s Law in terms of intermolecular forces, $P_T$, $\\Delta H_{\\text{mix}}$, and $\\Delta V_{\\text{mix}}$.',
    back: '• $A\\text{–}B$ interactions are **STRONGER** than $A\\text{–}A$ and $B\\text{–}B$ $\\implies$ escaping tendency decreases.\n• $P_A < P_A^\\circ \\chi_A$, $P_B < P_B^\\circ \\chi_B$, $P_{\\text{obs}} < P_{\\text{Raoult}}$\n• $\\Delta H_{\\text{mix}} < 0$ (exothermic), $\\Delta V_{\\text{mix}} < 0$ (contraction)\n• Large negative deviation forms a **maximum-boiling azeotrope**.',
    frontDiagram: 'chem-raoult-dev'
  },
  {
    id: 'chem-solutions-15',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'NCERT Fact',
    front: 'Memorize the high-yield NCERT examples of solutions showing NEGATIVE deviation from Raoult’s Law.',
    back: '1. **Chloroform ($\\text{CHCl}_3$) + Acetone** (new H-bond forms between $\\text{H}$ of $\\text{CHCl}_3$ and $\\text{O}$ of acetone!)\n2. **Phenol + Aniline** (stronger intermolecular H-bonding)\n3. **$\\text{HNO}_3$ + Water** and **$\\text{HCl}$ + Water** (strong ion-dipole interactions)\n4. **Acetic acid + Pyridine**'
  },
  {
    id: 'chem-solutions-16',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'Concept',
    front: 'What is an Azeotrope (constant-boiling mixture), and why can its components NOT be separated by fractional distillation?',
    back: 'An azeotrope is a binary liquid mixture having the **exact same composition in liquid and vapour phases** ($\\chi_A = y_A$) and boiling at a **constant temperature** like a pure liquid.\n\nBecause liquid and vapour compositions are identical, fractional distillation produces no enrichment and cannot separate them.'
  },
  {
    id: 'chem-solutions-17',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'NCERT Fact',
    front: 'Contrast Minimum-Boiling Azeotropes vs Maximum-Boiling Azeotropes with their exact NCERT compositions.',
    back: '• **Minimum-boiling azeotrope** (large **+ve deviation**, boils below both pure components):\n**$95\\%$ Ethanol + $5\\%$ Water** (by volume, from sugar fermentation).\n• **Maximum-boiling azeotrope** (large **−ve deviation**, boils above both pure components):\n**$68\\%\\text{ HNO}_3 + 32\\%\\text{ H}_2\\text{O}$** by mass (b.p. $393.5\\text{ K}$).'
  },
  {
    id: 'chem-solutions-18',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'Concept',
    front: 'Define Colligative Properties and list all four colligative properties (with the non-volatile solute condition!).',
    back: 'Properties of dilute solutions containing a **non-volatile solute** that depend **ONLY on the number of solute particles** relative to solvent particles, NOT on the chemical nature of the solute:\n\n1. Relative Lowering of Vapour Pressure (RLVP)\n2. Elevation of Boiling Point ($\\Delta T_b$)\n3. Depression of Freezing Point ($\\Delta T_f$)\n4. Osmotic Pressure ($\\pi$)\n\n(Trap: Vapour pressure lowering $\\Delta P$ alone is NOT colligative; **RELATIVE** lowering $\\Delta P/P^\\circ$ is!)'
  },
  {
    id: 'chem-solutions-19',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'Formula',
    front: 'Write Raoult’s Law for Relative Lowering of Vapour Pressure (RLVP) including van’t Hoff factor $i$.',
    back: '$\\frac{P_1^\\circ - P_s}{P_1^\\circ} = i\\,\\chi_2 = \\frac{i\\,n_2}{n_1 + i\\,n_2}$\n\nFor very dilute solutions ($i\\,n_2 \\ll n_1$):\n$\\frac{P_1^\\circ - P_s}{P_1^\\circ} \\approx \\frac{i\\,n_2}{n_1} = i\\,\\frac{w_2 / M_2}{w_1 / M_1}$'
  },
  {
    id: 'chem-solutions-20',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'Shortcut',
    front: 'Write the EXACT RLVP equation that avoids ANY dilute-solution approximation (works even for concentrated solutions!).',
    back: '$\\frac{P_1^\\circ - P_s}{P_s} = \\frac{i\\,n_2}{n_1}$\n\nNotice the denominator is **$P_s$** (solution vapour pressure) instead of $P_1^\\circ$!\nDerived directly from $P_s = P_1^\\circ \\frac{n_1}{n_1 + i n_2}$. Always use this exact form when $\\chi_2$ is not tiny!'
  },
  {
    id: 'chem-solutions-21',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'Formula',
    front: 'Write the formula for Elevation of Boiling Point ($\\Delta T_b$) and explain why adding a non-volatile solute raises the boiling point.',
    back: '$\\Delta T_b = T_b - T_b^\\circ = i\\,K_b\\,m = i\\,K_b\\,\\frac{w_2 \\times 1000}{M_2 \\times w_{1(\\text{g})}}$\n\nWhy? A non-volatile solute **lowers the vapour pressure** at every $T$; therefore, the solution must be heated to a **higher temperature** for its vapour pressure to reach $1\\text{ atm}$ ($1.013\\text{ bar}$).'
  },
  {
    id: 'chem-solutions-22',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'Formula',
    front: 'Write the thermodynamic expression for Ebullioscopic Constant ($K_b$) and state its value and units for water.',
    back: '$K_b = \\frac{R\\,M_1\\,(T_b^\\circ)^2}{1000\\,\\Delta_{\\text{vap}} H} = \\frac{R\\,(T_b^\\circ)^2}{1000\\,L_{\\text{vap}}}$\n\n• Units: $\\text{K kg mol}^{-1}$ (depends ONLY on the **solvent**, NOT solute!).\n• For water: $K_b = 0.52\\text{ K kg mol}^{-1}$.'
  },
  {
    id: 'chem-solutions-23',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'Formula',
    front: 'Write the formula for Depression of Freezing Point ($\\Delta T_f$) and state what solid phase freezes out first.',
    back: '$\\Delta T_f = T_f^\\circ - T_f = i\\,K_f\\,m = i\\,K_f\\,\\frac{w_2 \\times 1000}{M_2 \\times w_{1(\\text{g})}}$\n\n• **Crucial assumption**: Only **PURE SOLID SOLVENT** freezes out (no solid solution forms). At $T_f$, vapour pressure of solution equals vapour pressure of pure solid solvent.'
  },
  {
    id: 'chem-solutions-24',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'Formula',
    front: 'Write the thermodynamic expression for Cryoscopic Constant ($K_f$) and state its value for water (and why $K_f > K_b$).',
    back: '$K_f = \\frac{R\\,M_1\\,(T_f^\\circ)^2}{1000\\,\\Delta_{\\text{fus}} H} = \\frac{R\\,(T_f^\\circ)^2}{1000\\,L_{\\text{fus}}}$\n\n• For water: $K_f = 1.86\\text{ K kg mol}^{-1}$ (units: $\\text{K kg mol}^{-1}$).\n• $K_f > K_b$ because $\\Delta_{\\text{fus}} H \\ll \\Delta_{\\text{vap}} H$ (melting requires much less enthalpy than boiling).'
  },
  {
    id: 'chem-solutions-25',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'Shortcut',
    front: 'An aqueous solution containing $w_2\\text{ g}$ solute in $W_{\\text{init}}\\text{ g}$ water is cooled below its freezing point so ice separates out. How do you find the mass of ice separated at final temperature $T_f$?',
    back: 'Only **liquid water remaining** ($W_{\\text{rem}}$) acts as solvent at equilibrium with ice at $T_f$:\n\n$\\Delta T_f = i\\,K_f\\,\\frac{n_2 \\times 1000}{W_{\\text{rem}}} \\implies W_{\\text{rem}} = \\frac{1000\\,i\\,K_f\\,n_2}{\\Delta T_f}$\n\n$\\text{Mass of ice separated} = W_{\\text{init}} - W_{\\text{rem}}$.'
  },
  {
    id: 'chem-solutions-26',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'Formula',
    front: 'Write the van’t Hoff equation for Osmotic Pressure ($\\pi$) and explain why osmotic pressure is the BEST method to measure molar masses of proteins/polymers.',
    back: '$\\pi = i\\,C\\,R\\,T = i\\,\\frac{n_2}{V}\\,R\\,T$ ($R = 0.0821\\text{ L atm K}^{-1}\\text{mol}^{-1}$)\n\nWhy best for macromolecules?\n1. Measured at **room temperature** (biomolecules denature on heating in $\\Delta T_b$!).\n2. Even for very dilute solutions ($10^{-4}\\text{ M}$), $\\pi$ is easily measurable whereas $\\Delta T_b, \\Delta T_f$ are tiny.\n3. Uses **Molarity** ($C$) instead of molality.'
  },
  {
    id: 'chem-solutions-27',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'NCERT Fact',
    front: 'Define Isotonic, Hypertonic, and Hypotonic solutions, and state the concentration of normal saline isotonic with human RBCs.',
    back: '• **Isotonic**: Same osmotic pressure ($i_1 C_1 = i_2 C_2$ at same $T$) $\\implies$ no net osmosis.\n• **Hypertonic** (higher $\\pi$): Water flows OUT of cell $\\implies$ cell **shrinks** (crenation/plasmolysis).\n• **Hypotonic** (lower $\\pi$): Water flows INTO cell $\\implies$ cell **swells/bursts** (hemolysis).\n• **Normal saline** (isotonic with blood/RBCs): **$0.9\\%\\text{ (w/v) NaCl}$**.'
  },
  {
    id: 'chem-solutions-28',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'Concept',
    front: 'What is Reverse Osmosis (RO), what pressure condition is needed, and which semipermeable membrane is used for seawater desalination (NCERT)?',
    back: 'When an external pressure **$P_{\\text{ext}} > \\pi$** is applied on the **solution side**, pure solvent flows from the concentrated solution to the pure solvent side through the SPM—this is **Reverse Osmosis**.\n\n• Membrane used in desalination: **Cellulose acetate** film (permeable to water, impermeable to salt ions).'
  },
  {
    id: 'chem-solutions-29',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'Formula',
    front: 'Write the three equivalent definitions of the van’t Hoff factor ($i$).',
    back: '$i = \\frac{\\text{Observed colligative property}}{\\text{Calculated (normal) colligative property}}$\n\n$= \\frac{\\text{Total moles of particles AFTER dissociation/association}}{\\text{Initial moles of solute BEFORE dissociation/association}}$\n\n$= \\frac{\\text{Normal (theoretical) molar mass } M_{\\text{normal}}}{\\text{Abnormal (observed) molar mass } M_{\\text{obs}}}$'
  },
  {
    id: 'chem-solutions-30',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'Formula',
    front: 'Write the van’t Hoff factor $i$ and degree of dissociation $\\alpha$ for an electrolyte $A_x B_y$ dissociating into $n$ ions ($n = x + y$).',
    back: '$i = 1 + (n - 1)\\alpha \\implies \\alpha = \\frac{i - 1}{n - 1}$\n\n• For dissociation: **$i > 1$** and **$M_{\\text{obs}} < M_{\\text{normal}}$**.\n• Complete dissociation ($\\alpha = 1$): $i = n$ (e.g., $\\text{BaCl}_2 \\implies i = 3$ in very dilute water).'
  },
  {
    id: 'chem-solutions-31',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'Formula',
    front: 'Write the van’t Hoff factor $i$ and degree of association $\\alpha$ when $n$ solute molecules associate into one aggregate ($nA \\rightleftharpoons A_n$).',
    back: '$i = 1 - \\left(1 - \\frac{1}{n}\\right)\\alpha \\implies \\alpha = \\frac{1 - i}{1 - 1/n}$\n\n• For association: **$i < 1$** and **$M_{\\text{obs}} > M_{\\text{normal}}$**.\n• **Classic NCERT example**: Acetic acid or Benzoic acid in **benzene** dimerizes ($n = 2$) via H-bonding $\\implies i = 1 - \\frac{\\alpha}{2}$ (approaches $0.5$, $M_{\\text{obs}} \\approx 2M$).'
  },
  {
    id: 'chem-solutions-32',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'JEE Trap',
    front: 'What is the ideal van’t Hoff factor $i$ for (i) $\\text{K}_4[\\text{Fe(CN)}_6]$, (ii) $\\text{K}_3[\\text{Fe(CN)}_6]$, (iii) $\\text{Al}_2(\\text{SO}_4)_3$, and (iv) glucose/urea in water?',
    back: 'Coordination spheres do **NOT** dissociate into constituent ions!\n\n• $\\text{K}_4[\\text{Fe(CN)}_6] \\to 4\\text{K}^+ + [\\text{Fe(CN)}_6]^{4-} \\implies i = 5$ (NOT $11$!)\n• $\\text{K}_3[\\text{Fe(CN)}_6] \\to 3\\text{K}^+ + [\\text{Fe(CN)}_6]^{3-} \\implies i = 4$\n• $\\text{Al}_2(\\text{SO}_4)_3 \\to 2\\text{Al}^{3+} + 3\\text{SO}_4^{2-} \\implies i = 5$\n• Glucose / Urea / Sucrose (non-electrolytes): $i = 1$.'
  },
  {
    id: 'chem-solutions-33',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'JEE Trap',
    front: 'You are given equimolar aqueous solutions of Urea, $\\text{NaCl}$, $\\text{BaCl}_2$, and $\\text{Al}_2(\\text{SO}_4)_3$. Arrange them in INCREASING order of (i) Boiling Point, (ii) Freezing Point, and (iii) Vapour Pressure.',
    back: 'Effective particle concentration $i \\cdot m$: Urea ($1$) $<$ $\\text{NaCl}$ ($2$) $<$ $\\text{BaCl}_2$ ($3$) $<$ $\\text{Al}_2(\\text{SO}_4)_3$ ($5$).\n\n• **Boiling point ($T_b$)** & **Osmotic pressure ($\\pi$)**: Urea $<$ $\\text{NaCl}$ $<$ $\\text{BaCl}_2$ $<$ $\\text{Al}_2(\\text{SO}_4)_3$.\n• **Freezing point ($T_f$)** & **Vapour pressure ($P_s$)**: **REVERSE ORDER!**\n$\\text{Al}_2(\\text{SO}_4)_3 < \\text{BaCl}_2 < \\text{NaCl} < \\text{Urea}$ (higher $\\Delta T_f \\implies$ LOWER $T_f$!).'
  },
  {
    id: 'chem-solutions-34',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'Shortcut',
    front: 'Two non-reacting solutions with osmotic pressures $\\pi_1$ (vol $V_1$) and $\\pi_2$ (vol $V_2$) are mixed at constant $T$. What is the osmotic pressure $\\pi_{\\text{mix}}$?',
    back: '$\\pi_{\\text{mix}} = \\frac{\\pi_1 V_1 + \\pi_2 V_2}{V_1 + V_2}$\n\n(Wait: if the two solutions **react**—e.g., $\\text{AgNO}_3 + \\text{NaCl} \\to \\text{AgCl}\\downarrow + \\text{NaNO}_3$—you must recount the remaining dissolved ions in $V_1 + V_2$!)'
  },
  {
    id: 'chem-solutions-35',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'JEE Trap',
    front: 'Why does adding solid $\\text{HgI}_2$ to an aqueous $\\text{KI}$ solution RAISE the freezing point (LOWER $\\Delta T_f$) instead of lowering it?',
    back: 'Complexation consumes solute ions:\n$2\\text{KI}(aq) + \\text{HgI}_2(s) \\to \\text{K}_2[\\text{HgI}_4](aq)$\n\n$2\\text{KI}$ originally gave **$4$ ions** ($2\\text{K}^+ + 2\\text{I}^-$), whereas $\\text{K}_2[\\text{HgI}_4]$ gives only **$3$ ions** ($2\\text{K}^+ + [\\text{HgI}_4]^{2-}$)!\nFewer particles $\\implies \\Delta T_f$ decreases $\\implies$ freezing point $T_f$ **INCREASES** (and vapour pressure increases)!'
  },
  {
    id: 'chem-solutions-36',
    chapterId: 'chem-solutions',
    subject: 'chemistry',
    chapter: 'Solutions & Colligative Properties',
    tag: 'Concept',
    front: 'Why is the experimental van’t Hoff factor $i$ of $0.1\\text{ M NaCl}$ slightly LESS than $2$ (around $1.87$), approaching $2.00$ only as $c \\to 0$?',
    back: 'Because of **interionic electrostatic attractions** (ion-pair / ionic atmosphere effects) in finite-concentration solutions, ions do not behave completely independently.\n\nAs dilution increases ($c \\to 0$), ions move farther apart and $i \\to n$ (exact theoretical value $2.00$).'
  },

  // =========================================================================
  // CHAPTER 6: ELECTROCHEMISTRY & REDOX (36 cards)
  // =========================================================================
  {
    id: 'chem-electro-01',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'NCERT Fact',
    front: 'What are the key exceptions to the standard oxidation numbers of Oxygen ($-2$) and Hydrogen ($+1$)?',
    back: '• **Oxygen**:\n  – Peroxides ($\\text{H}_2\\text{O}_2, \\text{Na}_2\\text{O}_2, \\text{BaO}_2$): **$-1$**\n  – Superoxides ($\\text{KO}_2, \\text{RbO}_2$): **$-\\frac{1}{2}$**\n  – Ozonides ($\\text{KO}_3$): **$-\\frac{1}{3}$**\n  – Fluorides: $\\text{OF}_2$ (**$+2$**), $\\text{O}_2\\text{F}_2$ (**$+1$**)\n• **Hydrogen**: In metal hydrides ($\\text{NaH}, \\text{CaH}_2, \\text{LiAlH}_4$): **$-1$**.'
  },
  {
    id: 'chem-electro-02',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'JEE Trap',
    front: 'Find the TRUE oxidation states of the central atom in $\\text{CrO}_5$, $\\text{H}_2\\text{SO}_5$ (Caro’s acid), and $\\text{H}_2\\text{S}_2\\text{O}_8$ (Marshall’s acid). Why does the algebraic rule fail?',
    back: 'The oxidation state of an element can **NEVER exceed its maximum group valence**! Peroxy ($-\\text{O}-\\text{O}-$) linkages have O in **$-1$** state:\n\n• **$\\text{CrO}_5$** (butterfly structure, TWO peroxy links + one $=\\text{O}$): $\\text{Cr} = +6$ (NOT $+10$!)\n• **$\\text{H}_2\\text{SO}_5$** (ONE peroxy link): $\\text{S} = +6$ (NOT $+8$!)\n• **$\\text{H}_2\\text{S}_2\\text{O}_8$** (ONE central $-\\text{O}-\\text{O}-$ bridge): each $\\text{S} = +6$ (NOT $+7$!).'
  },
  {
    id: 'chem-electro-03',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'JEE Trap',
    front: 'Give both the AVERAGE and INDIVIDUAL oxidation states of the underlined atoms in $\\text{S}_4\\text{O}_6^{2-}$, $\\text{Fe}_3\\text{O}_4$, $\\text{C}_3\\text{O}_2$, $\\text{Br}_3\\text{O}_8$, and $\\text{CaOCl}_2$.',
    back: '• **$\\text{S}_4\\text{O}_6^{2-}$** (tetrathionate): avg $+2.5$; individual **$+5, 0, 0, +5$**\n• **$\\text{Fe}_3\\text{O}_4$** ($\\text{FeO}\\cdot\\text{Fe}_2\\text{O}_3$): avg $+8/3$; individual **$+2, +3, +3$**\n• **$\\text{C}_3\\text{O}_2$** ($\\text{O=C=C=C=O}$): avg $+4/3$; individual **$+2, 0, +2$**\n• **$\\text{Br}_3\\text{O}_8$**: avg $+16/3$; individual **$+6, +4, +6$**\n• **$\\text{Ca(OCl)Cl}$** (bleaching powder): avg $0$; individual **$+1$ and $-1$**.'
  },
  {
    id: 'chem-electro-04',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'Concept',
    front: 'What is a Disproportionation reaction, what condition must the element satisfy, and why does $\\text{F}_2$ NEVER disproportionate?',
    back: 'In **disproportionation**, the **same element** in an intermediate oxidation state is simultaneously oxidized AND reduced (e.g., $\\text{Cl}_2 + 2\\text{OH}^- \\to \\text{Cl}^- + \\text{ClO}^- + \\text{H}_2\\text{O}$; $\\text{P}_4$ in $\\text{NaOH}$; $2\\text{H}_2\\text{O}_2 \\to 2\\text{H}_2\\text{O} + \\text{O}_2$).\n\n• **Condition**: Element must have at least **3 oxidation states** and start in an intermediate one.\n• **Why not $\\text{F}_2$?** Fluorine is the most electronegative element and **cannot show any positive oxidation state** ($0 \\to -1$ only).'
  },
  {
    id: 'chem-electro-05',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'Concept',
    front: 'Distinguish Iodimetry from Iodometry in redox titrations, and write the reaction of $\\text{I}_2$ with thiosulphate ($\\text{S}_2\\text{O}_3^{2-}$).',
    back: '• **Iodimetry**: Direct titration of a reducing agent using a standard $\\text{I}_2$ solution.\n• **Iodometry**: Indirect titration where an oxidizing agent (like $\\text{Cu}^{2+}, \\text{Cr}_2\\text{O}_7^{2-}$) oxidizes excess $\\text{KI}$ to liberate $\\text{I}_2$, which is then titrated with $\\text{Na}_2\\text{S}_2\\text{O}_3$ (starch indicator: blue $\\to$ colourless).\n• **Key reaction**: $2\\text{S}_2\\text{O}_3^{2-} + \\text{I}_2 \\to \\text{S}_4\\text{O}_6^{2-} + 2\\text{I}^-$ ($n_f$ of $\\text{Na}_2\\text{S}_2\\text{O}_3 = 1$, $n_f$ of $\\text{I}_2 = 2$).'
  },
  {
    id: 'chem-electro-06',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'Concept',
    front: 'Compare Galvanic (Voltaic) cells vs Electrolytic cells in terms of $\\Delta G$, electrode polarity, and IUPAC cell notation (LOAN).',
    back: '• **Always true in BOTH cells**: Oxidation at **Anode**, Reduction at **Cathode**.\n• **Galvanic cell** (spontaneous, $\\Delta G < 0$, chemical $\\to$ electrical): **LOAN** = **L**eft, **O**xidation, **A**node, **N**egative; Cathode is Positive.\n  Notation: $\\text{Zn}(s) | \\text{Zn}^{2+}(c_1) || \\text{Cu}^{2+}(c_2) | \\text{Cu}(s)$ ($||$ = salt bridge).\n• **Electrolytic cell** (non-spontaneous, $\\Delta G > 0$, electrical $\\to$ chemical): Anode is **Positive**, Cathode is **Negative**.'
  },
  {
    id: 'chem-electro-07',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'NCERT Fact',
    front: 'What is a Salt Bridge made of, what are its two functions, and why should $\\text{KCl}$ NOT be used in a cell containing $\\text{Ag}^+$ or $\\text{Pb}^{2+}$?',
    back: '• **Composition**: Inert strong electrolyte ($\\text{KCl}, \\text{KNO}_3, \\text{NH}_4\\text{NO}_3$) whose cation and anion have **nearly equal ionic mobilities**, set in agar-agar gel.\n• **Functions**: (1) Completes internal circuit; (2) Maintains **electrical neutrality** in both half-cells (minimizes liquid junction potential).\n• **Trap**: $\\text{KCl}$ reacts with $\\text{Ag}^+, \\text{Pb}^{2+}, \\text{Hg}_2^{2+}$ to precipitate insoluble $\\text{AgCl}, \\text{PbCl}_2$—use $\\text{KNO}_3$ instead!'
  },
  {
    id: 'chem-electro-08',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'Formula',
    front: 'Describe the Standard Hydrogen Electrode (SHE) and write its reduction potential $E_{\\text{H}^+/\\text{H}_2}$ as a function of pH at $298\\text{ K}$ and $P_{\\text{H}_2} = 1\\text{ bar}$.',
    back: '• **SHE**: $\\text{Pt}(s) | \\text{H}_2(g, 1\\text{ bar}) | \\text{H}^+(aq, 1\\text{ M})$; assigned $E^\\circ = 0.00\\text{ V}$ at **all temperatures**.\n• For $\\text{H}^+ + e^- \\to \\frac{1}{2}\\text{H}_2(g)$ at $298\\text{ K}$ and $P_{\\text{H}_2} = 1\\text{ bar}$:\n$E_{\\text{H}^+/\\text{H}_2} = 0 - 0.0591\\log\\frac{1}{[\\text{H}^+]} = -0.0591\\,\\text{pH}$\n\n(Example: In pure water at $\\text{pH} = 7$, $E_{\\text{H}^+/\\text{H}_2} = -0.414\\text{ V}$!)'
  },
  {
    id: 'chem-electro-09',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'Concept',
    front: 'In the Electrochemical Series (Standard Reduction Potentials $E^\\circ$), how do oxidizing/reducing powers and metal displacement trends relate to $E^\\circ$?',
    back: '• **Higher (more positive) $E^\\circ_{\\text{red}}$**: Stronger **oxidizing agent** (easily reduced). Strongest: **$\\text{F}_2$** ($+2.87\\text{ V}$).\n• **Lower (more negative) $E^\\circ_{\\text{red}}$**: Stronger **reducing agent** (easily oxidized). Strongest in aqueous solution: **$\\text{Li}$** ($-3.05\\text{ V}$, due to huge hydration enthalpy of $\\text{Li}^+$!).\n• A metal with lower $E^\\circ$ displaces a metal with higher $E^\\circ$ from its salt solution; metals with $E^\\circ < 0$ liberate $\\text{H}_2$ from dilute acids.'
  },
  {
    id: 'chem-electro-10',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'Formula',
    front: 'How do you calculate $E^\\circ_{\\text{cell}}$ from standard electrode potentials, and what is the spontaneity condition?',
    back: '$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode (SRP)}} - E^\\circ_{\\text{anode (SRP)}} = E^\\circ_{\\text{right}} - E^\\circ_{\\text{left}}$\n\nEquivalently: $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{ox (anode)}} + E^\\circ_{\\text{red (cathode)}}$ (remember $E^\\circ_{\\text{ox}} = -E^\\circ_{\\text{red}}$).\n• **Spontaneous cell reaction**: $E_{\\text{cell}} > 0$ (since $\\Delta G = -nFE_{\\text{cell}} < 0$).'
  },
  {
    id: 'chem-electro-11',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'Formula',
    front: 'Write the Nernst Equation in general form and at $298\\text{ K}$ for a cell reaction $aA + bB \\xrightarrow{n e^-} cC + dD$.',
    back: '• **General**: $E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{RT}{nF}\\ln Q = E^\\circ_{\\text{cell}} - \\frac{2.303\\,RT}{nF}\\log_{10} Q$\n• **At $298\\text{ K}$** ($\\frac{2.303\\,RT}{F} = 0.0591\\text{ V}$):\n$E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{0.0591}{n}\\log_{10}\\frac{[C]^c [D]^d}{[A]^a [B]^b}$\n\n(Pure solids and liquids have activity $= 1$; gases enter as partial pressure in bar/atm.)'
  },
  {
    id: 'chem-electro-12',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'Concept',
    front: 'How does pH affect the oxidizing power (reduction potential) of acidic $\\text{MnO}_4^- / \\text{Mn}^{2+}$ and $\\text{Cr}_2\\text{O}_7^{2-} / \\text{Cr}^{3+}$?',
    back: 'For $\\text{MnO}_4^- + 8\\text{H}^+ + 5e^- \\to \\text{Mn}^{2+} + 4\\text{H}_2\\text{O}$:\n$E = E^\\circ - \\frac{0.0591}{5}\\log\\frac{[\\text{Mn}^{2+}]}{[\\text{MnO}_4^-][\\text{H}^+]^8} = E^\\circ - \\frac{0.0591}{5}\\log\\frac{[\\text{Mn}^{2+}]}{[\\text{MnO}_4^-]} - \\frac{8}{5}(0.0591)\\,\\text{pH}$\n\n**Lowering pH** (more acidic) **INCREASES $E$** $\\implies$ makes $\\text{MnO}_4^-$ and $\\text{Cr}_2\\text{O}_7^{2-}$ **stronger oxidizing agents**!'
  },
  {
    id: 'chem-electro-13',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'Formula',
    front: 'Write the EMF formula and spontaneity condition for an Electrolyte Concentration Cell $M | M^{n+}(C_1) || M^{n+}(C_2) | M$ at $298\\text{ K}$.',
    back: 'Here both electrodes are identical, so **$E^\\circ_{\\text{cell}} = 0$**:\n\n$E_{\\text{cell}} = \\frac{0.0591}{n}\\log\\frac{C_2\\,(\\text{cathode})}{C_1\\,(\\text{anode})}$\n\n• **Spontaneous ($E_{\\text{cell}} > 0$)** when **$C_{\\text{cathode}} > C_{\\text{anode}}$** ($C_2 > C_1$).\n• For a gas electrode cell $\\text{Pt}|\\text{H}_2(P_1)|\\text{H}^+(1\\text{ M})|\\text{H}_2(P_2)|\\text{Pt}$: $E = \\frac{0.0591}{2}\\log\\frac{P_1}{P_2}$ (spontaneous if $P_1 > P_2$).'
  },
  {
    id: 'chem-electro-14',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'Formula',
    front: 'Relate $\\Delta G^\\circ$, $E^\\circ_{\\text{cell}}$, and equilibrium constant $K_c$ of a galvanic cell at $298\\text{ K}$.',
    back: '$\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}} = -2.303\\,RT\\log_{10} K_c$\n\nAt equilibrium, $E_{\\text{cell}} = 0$ and $Q = K_c$:\n$E^\\circ_{\\text{cell}} = \\frac{0.0591}{n}\\log_{10} K_c \\implies \\log_{10} K_c = \\frac{n\\,E^\\circ_{\\text{cell}}}{0.0591}$ (at $298\\text{ K}$).'
  },
  {
    id: 'chem-electro-15',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'JEE Trap',
    front: 'When combining two half-reactions (1) and (2) to form a third half-reaction (3), why can you NOT simply add $E_1^\\circ + E_2^\\circ$? Give the exact formula.',
    back: '$E^\\circ$ is an **INTENSIVE** property (independent of stoichiometry), whereas $\\Delta G^\\circ = -nFE^\\circ$ is **EXTENSIVE** (additive)!\n\nTherefore, add $\\Delta G^\\circ$ values: $\\Delta G_3^\\circ = \\Delta G_1^\\circ + \\Delta G_2^\\circ \\implies$\n**$n_3 E_3^\\circ = n_1 E_1^\\circ + n_2 E_2^\\circ \\implies E_3^\\circ = \\frac{n_1 E_1^\\circ + n_2 E_2^\\circ}{n_3}$**\n\n(Classic JEE example: finding $E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}}$ or $E^\\circ_{\\text{Fe}^{3+}/\\text{Fe}}$ from two given half-cells!)'
  },
  {
    id: 'chem-electro-16',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'Formula',
    front: 'How are $\\Delta S$ and $\\Delta H$ of a cell reaction determined from the temperature coefficient of EMF, $\\left(\\frac{\\partial E}{\\partial T}\\right)_P$?',
    back: 'Since $\\Delta G = -nFE$ and $\\Delta S = -\\left(\\frac{\\partial \\Delta G}{\\partial T}\\right)_P$:\n\n• $\\Delta S = nF\\left(\\frac{\\partial E}{\\partial T}\\right)_P$\n• $\\Delta H = \\Delta G + T\\Delta S = -nFE + nFT\\left(\\frac{\\partial E}{\\partial T}\\right)_P$'
  },
  {
    id: 'chem-electro-17',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'Shortcut',
    front: 'How is the standard potential of a Metal–Insoluble Salt–Anion electrode ($E^\\circ_{\\text{AgCl}/\\text{Ag}/\\text{Cl}^-}$) related to $E^\\circ_{\\text{Ag}^+/\\text{Ag}}$ and $K_{sp}(\\text{AgCl})$ at $298\\text{ K}$?',
    back: 'At $1\\text{ M Cl}^-$, $[\\text{Ag}^+] = K_{sp}(\\text{AgCl})$:\n\n$E^\\circ_{\\text{Cl}^-/\\text{AgCl}/\\text{Ag}} = E^\\circ_{\\text{Ag}^+/\\text{Ag}} + 0.0591\\log_{10} K_{sp}(\\text{AgCl})$\n\n(Since $K_{sp} \\ll 1$, $\\log K_{sp} < 0$, so $E^\\circ_{\\text{AgCl}/\\text{Ag}} < E^\\circ_{\\text{Ag}^+/\\text{Ag}}$.)'
  },
  {
    id: 'chem-electro-18',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'Formula',
    front: 'State Faraday’s First Law of Electrolysis and write the formula for mass $W$ deposited in terms of current $I$, time $t$, molar mass $M$, and $n_f$.',
    back: 'Mass of substance deposited or liberated at an electrode is directly proportional to the quantity of electricity $Q = It$ passed:\n\n$W = Z\\,Q = Z\\,I\\,t = \\frac{E_{\\text{eq}}}{96500}\\,I\\,t = \\frac{M}{n_f \\times 96500}\\,I\\,t$\n\nWhere $Z = \\frac{E_{\\text{eq}}}{F}$ is the electrochemical equivalent, and **$1\\text{ F} = 96487\\text{ C mol}^{-1} \\approx 96500\\text{ C}$** deposits **$1\\text{ gram equivalent}$**.'
  },
  {
    id: 'chem-electro-19',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'Formula',
    front: 'State Faraday’s Second Law of Electrolysis for multiple electrolytic cells connected in SERIES.',
    back: 'When the **same quantity of electricity** passes through different electrolytes in series, the masses deposited are proportional to their **equivalent weights**:\n\n$\\frac{W_1}{W_2} = \\frac{E_1}{E_2} \\iff \\text{Gram equivalents}_1 = \\text{Gram equivalents}_2 = \\frac{Q}{F}$'
  },
  {
    id: 'chem-electro-20',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'Shortcut',
    front: 'How many Faradays of charge are required for $1\\text{ mol}$ of: (i) $\\text{Al}^{3+} \\to \\text{Al}$, (ii) $\\text{MnO}_4^- \\to \\text{Mn}^{2+}$, (iii) $\\text{Cr}_2\\text{O}_7^{2-} \\to 2\\text{Cr}^{3+}$, and (iv) $2\\text{H}_2\\text{O} \\to \\text{O}_2$?',
    back: 'Faradays needed per mole $= $ number of moles of $e^-$ transferred:\n\n• $\\text{Al}^{3+} + 3e^- \\to \\text{Al}$: **$3\\text{ F}$**\n• $\\text{MnO}_4^- + 5e^- \\to \\text{Mn}^{2+}$: **$5\\text{ F}$**\n• $\\text{Cr}_2\\text{O}_7^{2-} + 6e^- \\to 2\\text{Cr}^{3+}$: **$6\\text{ F}$**\n• $2\\text{H}_2\\text{O} \\to \\text{O}_2 + 4\\text{H}^+ + 4e^-$: **$4\\text{ F}$ per mol $\\text{O}_2$** ($2\\text{ F}$ per mol $\\text{H}_2\\text{O}$!).'
  },
  {
    id: 'chem-electro-21',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'Concept',
    front: 'What is the Preferential Discharge Rule during electrolysis of aqueous solutions with inert electrodes?',
    back: '• **At Cathode (Reduction)**: Species with **HIGHER reduction potential ($E^\\circ_{\\text{red}}$)** is reduced first.\n  (Active metals like $\\text{Na}^+, \\text{K}^+, \\text{Ca}^{2+}, \\text{Al}^{3+}$ have lower $E^\\circ$ than water, so **$\\text{H}_2(g)$** is liberated instead of the metal!)\n• **At Anode (Oxidation)**: Species with **LOWER reduction potential** (higher oxidation potential) is oxidized first (subject to overpotential!).'
  },
  {
    id: 'chem-electro-22',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'NCERT Fact',
    front: 'Give the exact Cathode and Anode products for electrolysis of: (i) aq $\\text{NaCl}$ (Pt), (ii) aq $\\text{CuSO}_4$ (Pt vs Cu), and (iii) dilute vs conc $\\text{H}_2\\text{SO}_4$ (Pt).',
    back: '• **Aq $\\text{NaCl}$ (Pt)**: Cathode $\\to \\text{H}_2(g)$ (+ $\\text{NaOH}$ in soln); Anode $\\to \\text{Cl}_2(g)$ (**due to overpotential of $\\text{O}_2$**!).\n• **Aq $\\text{CuSO}_4$ (Pt)**: Cathode $\\to \\text{Cu}(s)$; Anode $\\to \\text{O}_2(g)$.\n• **Aq $\\text{CuSO}_4$ (Cu electrodes)**: Cathode $\\to \\text{Cu}$ deposits; Anode $\\to \\text{Cu}$ dissolves (electrorefining!).\n• **Dilute $\\text{H}_2\\text{SO}_4$**: Cathode $\\to \\text{H}_2$; Anode $\\to \\text{O}_2$.\n• **Conc. $\\text{H}_2\\text{SO}_4$ (high current density)**: Cathode $\\to \\text{H}_2$; Anode $\\to \\text{S}_2\\text{O}_8^{2-}$ (peroxodisulphate)!'
  },
  {
    id: 'chem-electro-23',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'Formula',
    front: 'Define Conductance ($G$), Conductivity ($\\kappa$), and Cell Constant ($G^*$), along with their SI units and mutual relation.',
    back: '• **Conductance**: $G = \\frac{1}{R}$ (unit: $\\text{S} = \\Omega^{-1}$)\n• **Conductivity** (specific conductance): $\\kappa = \\frac{1}{\\rho} = G \\cdot \\frac{l}{A}$ (unit: $\\text{S m}^{-1}$ or $\\text{S cm}^{-1}$)\n• **Cell constant**: $G^* = \\frac{l}{A} = \\kappa \\cdot R = \\frac{\\kappa}{G}$ (unit: $\\text{m}^{-1}$ or $\\text{cm}^{-1}$)\n\nNote: $G^*$ depends ONLY on electrode geometry, NOT on the electrolyte inside!'
  },
  {
    id: 'chem-electro-24',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'JEE Trap',
    front: 'Write the formulas for Molar Conductivity ($\\Lambda_m$) and Equivalent Conductivity ($\\Lambda_{\\text{eq}}$) in BOTH CGS ($\\text{S cm}^2\\text{mol}^{-1}$) and SI ($\\text{S m}^2\\text{mol}^{-1}$) units!',
    back: '• **CGS** (when $\\kappa$ is in $\\text{S cm}^{-1}$ and $M$ in $\\text{mol L}^{-1}$):\n$\\Lambda_m = \\frac{\\kappa \\times 1000}{M}\\text{ S cm}^2\\text{mol}^{-1}$\n• **SI** (when $\\kappa$ is in $\\text{S m}^{-1}$ and $M$ in $\\text{mol L}^{-1}$):\n$\\Lambda_m = \\frac{\\kappa}{1000\\,M}\\text{ S m}^2\\text{mol}^{-1}$ ($1\\text{ S m}^2\\text{mol}^{-1} = 10^4\\text{ S cm}^2\\text{mol}^{-1}$)\n• Relation: $\\Lambda_m = n_f \\times \\Lambda_{\\text{eq}}$.'
  },
  {
    id: 'chem-electro-25',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'JEE Trap',
    front: 'How do Conductivity ($\\kappa$) and Molar Conductivity ($\\Lambda_m$) change upon DILUTION for both strong and weak electrolytes?',
    back: '• **Conductivity ($\\kappa$) ALWAYS DECREASES on dilution** (both strong & weak) because the **number of ions per unit volume** decreases.\n• **Molar Conductivity ($\\Lambda_m$) ALWAYS INCREASES on dilution**:\n  – **Strong electrolytes**: slight linear increase (reduced interionic attraction $\\implies$ higher mobility).\n  – **Weak electrolytes**: sharp steep increase at low $c$ (huge increase in degree of dissociation $\\alpha$!).'
  },
  {
    id: 'chem-electro-26',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'Graph',
    front: 'Write the Debye-Hückel-Onsager equation and contrast the $\\Lambda_m$ vs $\\sqrt{c}$ plot for a strong electrolyte ($\\text{KCl}$) vs a weak electrolyte ($\\text{CH}_3\\text{COOH}$).',
    back: '$\\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{c}$ (for strong electrolytes)\n\n• **Strong electrolyte** ($\\text{KCl}$): Straight line with slope $= -A$ and $y$-intercept $= \\Lambda_m^\\circ$ (found by linear extrapolation to $c \\to 0$).\n• **Weak electrolyte** ($\\text{CH}_3\\text{COOH}$): Steeply curved near $c \\to 0$; **cannot** extrapolate to find $\\Lambda_m^\\circ$—must use **Kohlrausch’s Law**!\n(Note: $A$ depends on electrolyte charge type like $1\\text{–}1, 2\\text{–}1, 2\\text{–}2$.)',
    diagram: 'chem-kohlrausch'
  },
  {
    id: 'chem-electro-27',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'Formula',
    front: 'State Kohlrausch’s Law of Independent Migration of Ions mathematically for a general electrolyte $A_x B_y$.',
    back: 'At infinite dilution, each ion makes a definite, independent contribution to limiting molar conductivity regardless of its counter-ion:\n\n$\\Lambda_m^\\circ(A_x B_y) = x\\,\\lambda^\\circ_{A^{y+}} + y\\,\\lambda^\\circ_{B^{x-}}$\n\nExample: $\\Lambda_m^\\circ(\\text{Al}_2(\\text{SO}_4)_3) = 2\\,\\lambda^\\circ_{\\text{Al}^{3+}} + 3\\,\\lambda^\\circ_{\\text{SO}_4^{2-}}$.'
  },
  {
    id: 'chem-electro-28',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'Shortcut',
    front: 'Using Kohlrausch’s Law, how do you calculate $\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH})$ from strong electrolytes $\\text{CH}_3\\text{COONa}$, $\\text{HCl}$, and $\\text{NaCl}$?',
    back: '$\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH}) = \\Lambda_m^\\circ(\\text{CH}_3\\text{COONa}) + \\Lambda_m^\\circ(\\text{HCl}) - \\Lambda_m^\\circ(\\text{NaCl})$\n\nWatch stoichiometric factors for polyvalent salts! E.g., for $\\text{Ba(OH)}_2$:\n$\\Lambda_m^\\circ(\\text{Ba(OH)}_2) = \\Lambda_m^\\circ(\\text{BaCl}_2) + 2\\,\\Lambda_m^\\circ(\\text{NaOH}) - 2\\,\\Lambda_m^\\circ(\\text{NaCl})$.'
  },
  {
    id: 'chem-electro-29',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'Formula',
    front: 'How do you find the degree of dissociation ($\\alpha$) and dissociation constant ($K_a$) of a weak electrolyte from conductivity measurements?',
    back: '• $\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^\\circ}$\n• $K_a = \\frac{c\\alpha^2}{1 - \\alpha} = \\frac{c\\,\\Lambda_m^2}{\\Lambda_m^\\circ(\\Lambda_m^\\circ - \\Lambda_m)}$'
  },
  {
    id: 'chem-electro-30',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'Formula',
    front: 'How do you calculate the molar solubility $s$ and $K_{sp}$ of a sparingly soluble salt (like $\\text{AgCl}$ or $\\text{BaSO}_4$) from its saturated solution conductivity?',
    back: 'A saturated solution of a sparingly soluble salt is so dilute that $\\Lambda_m \\approx \\Lambda_m^\\circ$:\n\n$s\\,(\\text{mol L}^{-1}) = \\frac{\\kappa_{\\text{salt}} \\times 1000}{\\Lambda_m^\\circ}$ (with $\\kappa$ in $\\text{S cm}^{-1}$)\n\n**JEE Trap**: Don’t forget to subtract water’s conductivity if given: $\\kappa_{\\text{salt}} = \\kappa_{\\text{solution}} - \\kappa_{\\text{water}}$! Then $K_{sp} = s^2$ (for $AB$).'
  },
  {
    id: 'chem-electro-31',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'NCERT Fact',
    front: 'Compare the Dry Cell (Leclanché cell) and the Mercury Cell—why does the Mercury Cell maintain a CONSTANT potential of $1.35\\text{ V}$ throughout its life?',
    back: '• **Dry Cell** ($\\sim 1.5\\text{ V}$): Anode = Zn container; Cathode = carbon rod surrounded by $\\text{MnO}_2 + \\text{C}$; Electrolyte = paste of $\\text{NH}_4\\text{Cl} + \\text{ZnCl}_2$. (Voltage drops with use.)\n• **Mercury Cell** ($1.35\\text{ V}$): Anode = $\\text{Zn(Hg)}$; Cathode = $\\text{HgO} + \\text{C}$; Electrolyte = $\\text{KOH} + \\text{ZnO}$.\n  Overall: $\\text{Zn(Hg)} + \\text{HgO}(s) \\to \\text{ZnO}(s) + \\text{Hg}(l)$.\n  **No ions in solution appear in the overall reaction**, so $Q$ doesn’t change $\\implies$ **constant EMF**!'
  },
  {
    id: 'chem-electro-32',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'NCERT Fact',
    front: 'Give the electrodes, electrolyte, and overall DISCHARGING reaction of the Lead Storage Battery. What happens to the density of $\\text{H}_2\\text{SO}_4$ during discharge?',
    back: '• **Anode**: $\\text{Pb}$ | **Cathode**: grid of $\\text{Pb}$ packed with $\\text{PbO}_2$ | **Electrolyte**: $38\\%\\text{ H}_2\\text{SO}_4$ solution.\n• **Discharging overall**:\n$\\text{Pb}(s) + \\text{PbO}_2(s) + 2\\text{H}_2\\text{SO}_4(aq) \\to 2\\text{PbSO}_4(s) + 2\\text{H}_2\\text{O}(l)$\n• During discharge, $\\text{H}_2\\text{SO}_4$ is **consumed** and $\\text{H}_2\\text{O}$ is produced $\\implies$ **density of electrolyte DECREASES** (reverses on recharging!).'
  },
  {
    id: 'chem-electro-33',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'NCERT Fact',
    front: 'Write the overall discharging reaction of a Nickel–Cadmium (Ni–Cd) secondary battery.',
    back: '$\\text{Cd}(s) + 2\\text{Ni(OH)}_3(s) \\to \\text{CdO}(s) + 2\\text{Ni(OH)}_2(s) + \\text{H}_2\\text{O}(l)$\n\n• Longer life than lead storage battery, though more expensive to manufacture.'
  },
  {
    id: 'chem-electro-34',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'NCERT Fact',
    front: 'Write the Anode, Cathode, and Overall reactions of an $\\text{H}_2\\text{–O}_2$ Fuel Cell (with aq $\\text{KOH}$ electrolyte) and its thermodynamic efficiency formula.',
    back: '• **Anode**: $2\\text{H}_2(g) + 4\\text{OH}^-(aq) \\to 4\\text{H}_2\\text{O}(l) + 4e^-$\n• **Cathode**: $\\text{O}_2(g) + 2\\text{H}_2\\text{O}(l) + 4e^- \\to 4\\text{OH}^-(aq)$\n• **Overall**: $2\\text{H}_2(g) + \\text{O}_2(g) \\to 2\\text{H}_2\\text{O}(l)$\n• **Efficiency**: $\\eta = \\frac{\\Delta G}{\\Delta H} \\times 100\\%$ ($\\sim 70\\%$ vs $\\sim 40\\%$ for thermal plants; pollution-free, used in Apollo space programme!).'
  },
  {
    id: 'chem-electro-35',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'NCERT Fact',
    front: 'Explain the electrochemical mechanism of rusting of Iron (anode & cathode reactions) and how Sacrificial Protection (galvanization) prevents it.',
    back: '• **Anode**: $2\\text{Fe}(s) \\to 2\\text{Fe}^{2+} + 4e^-$ ($E^\\circ = -0.44\\text{ V}$)\n• **Cathode**: $\\text{O}_2(g) + 4\\text{H}^+(aq) + 4e^- \\to 2\\text{H}_2\\text{O}(l)$ ($E^\\circ = +1.23\\text{ V}$)\n• $\\text{Fe}^{2+}$ is further oxidized by atmospheric $\\text{O}_2$ to rust: $\\text{Fe}_2\\text{O}_3 \\cdot x\\text{H}_2\\text{O}$.\n• **Galvanization**: Coating iron with a more reactive metal (lower $E^\\circ$, e.g., **$\\text{Zn}$** or **$\\text{Mg}$**), which acts as a **sacrificial anode** and protects Fe even if the coating is scratched!'
  },
  {
    id: 'chem-electro-36',
    chapterId: 'chem-electro',
    subject: 'chemistry',
    chapter: 'Electrochemistry & Redox',
    tag: 'Graph',
    front: 'What shape does the Conductance vs Volume of $\\text{NaOH}$ graph take when titrating (i) Strong Acid ($\\text{HCl}$) + Strong Base ($\\text{NaOH}$) vs (ii) Weak Acid ($\\text{CH}_3\\text{COOH}$) + Strong Base?',
    back: '• **SA + SB**: **V-shaped**! Conductance first **falls sharply** as fast-moving $\\text{H}^+$ is replaced by slower $\\text{Na}^+$; after equivalence point, conductance **rises sharply** due to excess fast-moving $\\text{OH}^-$.\n• **WA + SB**: Starts low, **rises slowly** up to equivalence point (weak acid converts to strong salt $\\text{CH}_3\\text{COONa}$), then **rises steeply** after equivalence point due to excess $\\text{OH}^-$.'
  },

  // =========================================================================
  // CHAPTER 7: CHEMICAL KINETICS (36 cards)
  // =========================================================================
  {
    id: 'chem-kinetics-01',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Concept',
    front: 'Distinguish Average Rate of reaction from Instantaneous Rate, and explain why a minus sign is placed before reactant concentration changes.',
    back: '• **Average rate**: $r_{\\text{avg}} = -\\frac{\\Delta[R]}{\\Delta t} = +\\frac{\\Delta[P]}{\\Delta t}$ over a finite interval $\\Delta t$.\n• **Instantaneous rate**: $r_{\\text{inst}} = -\\frac{d[R]}{dt} = +\\frac{d[P]}{dt}$ (slope of tangent to concentration–time curve).\n• Minus sign ensures the reaction rate is always a **positive** quantity since $[R]$ decreases with time.'
  },
  {
    id: 'chem-kinetics-02',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Formula',
    front: 'For $aA + bB \\to cC + dD$, write the stoichiometric relation connecting Rate of Reaction (ROR) with rates of disappearance and appearance.',
    back: '$\\text{ROR} = -\\frac{1}{a}\\frac{d[A]}{dt} = -\\frac{1}{b}\\frac{d[B]}{dt} = +\\frac{1}{c}\\frac{d[C]}{dt} = +\\frac{1}{d}\\frac{d[D]}{dt}$\n\n**JEE Trap**: "Rate of disappearance of $A$" $= -\\frac{d[A]}{dt} = a \\times \\text{ROR}$ (do NOT divide by $a$ if asked for rate of disappearance of $A$!).'
  },
  {
    id: 'chem-kinetics-03',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Concept',
    front: 'Define Rate Law, Rate Constant ($k$), and Order of a reaction. What does Rate Constant $k$ depend on?',
    back: 'For $\\text{Rate} = k[A]^x[B]^y$:\n• **Overall order**: $n = x + y$ (determined **experimentally**, NOT from stoichiometry; can be $0$, integer, fractional, or negative!).\n• **Rate constant $k$** (specific reaction rate = rate when all reactant concentrations $= 1\\text{ M}$): depends ONLY on **temperature** and **catalyst** (independent of concentration!).'
  },
  {
    id: 'chem-kinetics-04',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'NCERT Fact',
    front: 'List the four key differences between Order and Molecularity of a reaction.',
    back: '1. **Order**: Experimental; applies to **both elementary and complex** reactions; can be **$0$, fractional, or negative**.\n2. **Molecularity**: Theoretical (number of colliding species in an **elementary** step); defined **ONLY for elementary reactions**; always a **positive integer ($1, 2$, or $3$)**—never $0$, fractional, or $>3$ (simultaneous collision of $>3$ molecules has negligible probability).\n3. For an **elementary** reaction, order $=$ molecularity.'
  },
  {
    id: 'chem-kinetics-05',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Formula',
    front: 'Write the general unit of rate constant $k$ for an $n$-th order reaction in concentration units and pressure units, plus specific values for $n = 0, 1, 2$.',
    back: 'General unit: $(\\text{mol L}^{-1})^{1 - n}\\text{ s}^{-1}$ (or $\\text{atm}^{1 - n}\\text{ s}^{-1}$ for gases).\n\n• **Zero order ($n=0$)**: $\\text{mol L}^{-1}\\text{ s}^{-1}$ (same as rate!)\n• **First order ($n=1$)**: $\\text{s}^{-1}$ (independent of concentration units!)\n• **Second order ($n=2$)**: $\\text{L mol}^{-1}\\text{ s}^{-1}$\n\nTip: You can instantly identify reaction order in a JEE problem just from the units of $k$!'
  },
  {
    id: 'chem-kinetics-06',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Formula',
    front: 'For a ZERO-ORDER reaction ($A \\to P$), write the integrated rate law, half-life $t_{1/2}$, and time for $100\\%$ completion.',
    back: '• **Integrated rate law**: $[A]_t = [A]_0 - kt \\implies k = \\frac{[A]_0 - [A]_t}{t}$\n• **Half-life**: $t_{1/2} = \\frac{[A]_0}{2k}$ ($t_{1/2} \\propto [A]_0$)\n• **Time for $100\\%$ completion**: $t_{100\\%} = \\frac{[A]_0}{k} = 2\\,t_{1/2}$ (zero-order reactions finish in finite time!).'
  },
  {
    id: 'chem-kinetics-07',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'NCERT Fact',
    front: 'Memorize the classic NCERT examples of ZERO-ORDER reactions.',
    back: '1. Thermal decomposition of **$\\text{NH}_3$ on hot Platinum** surface at high pressure: $2\\text{NH}_3 \\xrightarrow{\\text{Pt}, 1130\\text{ K}} \\text{N}_2 + 3\\text{H}_2$\n2. Thermal decomposition of **$\\text{HI}$ on Gold** surface.\n3. Photochemical reaction $\\text{H}_2(g) + \\text{Cl}_2(g) \\xrightarrow{h\\nu} 2\\text{HCl}(g)$ over water.\n4. Enzyme-catalyzed reactions at **very high substrate concentration** (catalyst surface saturated!).'
  },
  {
    id: 'chem-kinetics-08',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Formula',
    front: 'For a FIRST-ORDER reaction ($A \\to P$), write both exponential and logarithmic integrated rate laws, plus the two-time form.',
    back: '• **Exponential form**: $[A]_t = [A]_0\\,e^{-kt}$\n• **Logarithmic form**: $k = \\frac{1}{t}\\ln\\frac{[A]_0}{[A]_t} = \\frac{2.303}{t}\\log_{10}\\frac{[A]_0}{[A]_t}$\n• **Between times $t_1$ and $t_2$**: $k = \\frac{2.303}{t_2 - t_1}\\log_{10}\\frac{[A]_{t_1}}{[A]_{t_2}}$\n\nNote: A first-order reaction theoretically takes **infinite time** for $100\\%$ completion.'
  },
  {
    id: 'chem-kinetics-09',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Formula',
    front: 'Write the Half-Life ($t_{1/2}$) and Average Life ($\\tau$) of a first-order reaction. How does $t_{1/2}$ depend on initial concentration $[A]_0$?',
    back: '• **Half-life**: $t_{1/2} = \\frac{\\ln 2}{k} = \\frac{0.693}{k}$\n• **Average life**: $\\tau = \\frac{1}{k} = \\frac{t_{1/2}}{0.693} \\approx 1.44\\,t_{1/2}$\n\n**Key hallmark**: First-order $t_{1/2}$ is **COMPLETELY INDEPENDENT of initial concentration $[A]_0$**! (In $n$ half-lives, $[A] = [A]_0 / 2^n$.)'
  },
  {
    id: 'chem-kinetics-10',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Graph',
    front: 'Compare the key linear graphs and their slopes for Zero-order vs First-order reactions.',
    back: '• **Zero order**:\n  – $[A]$ vs $t$: straight line, slope $= -k$, intercept $= [A]_0$\n  – Rate vs $[A]$: horizontal line (constant $= k$)\n  – $t_{1/2}$ vs $[A]_0$: line through origin, slope $= 1/(2k)$\n• **First order**:\n  – $[A]$ vs $t$: exponential decay\n  – $\\ln[A]$ vs $t$: straight line, slope $= -k$ ($\\log_{10}[A]$ vs $t$: slope $= -k/2.303$)\n  – Rate vs $[A]$: line through origin, slope $= k$\n  – $t_{1/2}$ vs $[A]_0$: horizontal line (constant).',
    diagram: 'chem-kinetics-orders'
  },
  {
    id: 'chem-kinetics-11',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Shortcut',
    front: 'Memorize the golden First-Order completion time ratios ($t_{75\\%}, t_{87.5\\%}, t_{90\\%}, t_{99\\%}, t_{99.9\\%}$) in terms of $t_{1/2}$.',
    back: '• $t_{75\\%} = 2\\,t_{50\\%}$ (two half-lives: $1 \\to \\frac{1}{2} \\to \\frac{1}{4}$)\n• $t_{87.5\\%} = 3\\,t_{50\\%}$ (three half-lives: $\\frac{1}{8}$ left)\n• $t_{90\\%} = \\frac{2.303}{k} \\approx 3.32\\,t_{50\\%}$\n• $t_{99\\%} = 2\\,t_{90\\%} \\approx 6.64\\,t_{50\\%}$\n• **$t_{99.9\\%} = 3\\,t_{90\\%} \\approx 10\\,t_{50\\%}$** (favourite NCERT & JEE Main proof!)'
  },
  {
    id: 'chem-kinetics-12',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Formula',
    front: 'For a first-order gaseous reaction $A(g) \\to B(g) + C(g)$ starting with pure $A$ at initial pressure $P_i$ and total pressure $P_t$ at time $t$, write the formula for $k$ (and general $A \\to n\\text{ gas}$).',
    back: 'For $A(g) \\to B(g) + C(g)$ ($P_t = P_i + x \\implies P_A = P_i - x = 2P_i - P_t$):\n$k = \\frac{2.303}{t}\\log_{10}\\frac{P_i}{2P_i - P_t}$\n\n**General formula** for $A(g) \\to n\\text{ moles of gaseous products}$:\n$k = \\frac{2.303}{t}\\log_{10}\\frac{(n - 1)\\,P_i}{n\\,P_i - P_t}$ (or using $P_\\infty = nP_i$: $k = \\frac{2.303}{t}\\log\\frac{P_\\infty - P_i}{P_\\infty - P_t}$).'
  },
  {
    id: 'chem-kinetics-13',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Formula',
    front: 'How is first-order $k$ expressed using titration volumes ($V_0, V_t, V_\\infty$) for (i) $\\text{H}_2\\text{O}_2$ decomposition vs (ii) acid-catalyzed ester hydrolysis?',
    back: '• **$\\text{H}_2\\text{O}_2$ titrated with $\\text{KMnO}_4$** ($V_t \\propto [\\text{H}_2\\text{O}_2]_t$):\n$k = \\frac{2.303}{t}\\log_{10}\\frac{V_0}{V_t}$\n• **Ester hydrolysis** ($\\text{RCOOR}\' + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+} \\text{RCOOH} + \\text{R}\'\\text{OH}$, titrated with $\\text{NaOH}$):\n$V_0$ neutralizes acid catalyst only; $V_\\infty - V_0 \\propto [\\text{Ester}]_0$; $V_\\infty - V_t \\propto [\\text{Ester}]_t$:\n$k = \\frac{2.303}{t}\\log_{10}\\frac{V_\\infty - V_0}{V_\\infty - V_t}$'
  },
  {
    id: 'chem-kinetics-14',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Formula',
    front: 'Write the first-order rate constant formula for Inversion of Cane Sugar (sucrose hydrolysis) monitored by polarimetric optical rotation ($r_0, r_t, r_\\infty$).',
    back: '$\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}\\,(+66.5^\\circ) + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+} \\text{Glucose}\\,(+52.5^\\circ) + \\text{Fructose}\\,(-92.4^\\circ)$\n\n$k = \\frac{2.303}{t}\\log_{10}\\frac{r_0 - r_\\infty}{r_t - r_\\infty}$\n\n(Be careful with the negative sign of $r_\\infty$ when subtracting!)'
  },
  {
    id: 'chem-kinetics-15',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Formula',
    front: 'For a SECOND-ORDER reaction ($2A \\to P$ with $\\text{Rate} = k[A]^2$), write the integrated rate law, half-life $t_{1/2}$, and linear plot.',
    back: '• **Integrated rate law**: $\\frac{1}{[A]_t} - \\frac{1}{[A]_0} = kt$\n• **Half-life**: $t_{1/2} = \\frac{1}{k[A]_0}$ ($t_{1/2} \\propto \\frac{1}{[A]_0}$)\n• **Linear plot**: $\\frac{1}{[A]_t}$ vs $t$ is a straight line with slope $= +k$ and $y$-intercept $= \\frac{1}{[A]_0}$.'
  },
  {
    id: 'chem-kinetics-16',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Formula',
    front: 'Write the general integrated rate law and half-life scaling relation for an $n$-th order reaction ($n \\ne 1$).',
    back: '• **Integrated rate law** ($n \\ne 1$):\n$kt = \\frac{1}{n - 1}\\left(\\frac{1}{[A]_t^{n-1}} - \\frac{1}{[A]_0^{n-1}}\\right)$\n• **Half-life**:\n$t_{1/2} = \\frac{2^{n-1} - 1}{(n - 1)\\,k\\,[A]_0^{n-1}} \\implies t_{1/2} \\propto [A]_0^{1 - n}$\n\n(Works for $n = 0 \\implies t_{1/2} \\propto [A]_0$; $n = 1 \\implies [A]_0^0$; $n = 2 \\implies [A]_0^{-1}$; $n = 3 \\implies [A]_0^{-2}$!)'
  },
  {
    id: 'chem-kinetics-17',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Shortcut',
    front: 'Given two half-lives $t_{1/2,1}$ and $t_{1/2,2}$ at two initial concentrations $a_1$ and $a_2$, how do you directly find the reaction order $n$?',
    back: 'From $t_{1/2} \\propto a^{1 - n}$:\n\n$\\frac{t_{1/2,1}}{t_{1/2,2}} = \\left(\\frac{a_2}{a_1}\\right)^{n - 1} \\implies n = 1 + \\frac{\\log(t_{1/2,1} / t_{1/2,2})}{\\log(a_2 / a_1)}$\n\nQuick mental check: Doubling $a_0$ doubles $t_{1/2} \\implies n = 0$; no change $\\implies n = 1$; halves $t_{1/2} \\implies n = 2$; quarters $t_{1/2} \\implies n = 3$!'
  },
  {
    id: 'chem-kinetics-18',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Concept',
    front: 'Explain the Initial Rate Method for finding partial orders $x$ and $y$ in $\\text{Rate} = k[A]^x[B]^y$.',
    back: 'Compare two experiments where $[B]$ is held **constant** while $[A]$ changes:\n\n$\\frac{r_2}{r_1} = \\left(\\frac{[A]_2}{[A]_1}\\right)^x$\n\nSimilarly hold $[A]$ constant to find $y$. This is the most common tabular numerical question in JEE Main!'
  },
  {
    id: 'chem-kinetics-19',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'NCERT Fact',
    front: 'What is a Pseudo-First-Order reaction? Give its two classic NCERT examples.',
    back: 'A higher-order (usually bimolecular) reaction that behaves as **first order** because one reactant is present in **large excess** (so its concentration stays virtually constant and gets absorbed into $k\' = k[\\text{H}_2\\text{O}]$).\n\n1. **Acid-catalyzed hydrolysis of ethyl acetate**: $\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O}\\text{(excess)} \\xrightarrow{\\text{H}^+} \\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH}$\n2. **Inversion of cane sugar (sucrose)** in excess water.'
  },
  {
    id: 'chem-kinetics-20',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Formula',
    front: 'For parallel (competing) first-order reactions $A \\xrightarrow{k_1} B$ and $A \\xrightarrow{k_2} C$, write $k_{\\text{eff}}$, $t_{1/2,\\text{eff}}$, product ratio $[B]/[C]$, and overall activation energy $E_{a,\\text{eff}}$.',
    back: '• **Effective rate constant**: $k_{\\text{eff}} = k_1 + k_2$\n• **Effective half-life**: $\\frac{1}{t_{1/2,\\text{eff}}} = \\frac{1}{t_{1/2,1}} + \\frac{1}{t_{1/2,2}}$\n• **Product ratio** (at any time $t$): $\\frac{[B]}{[C]} = \\frac{k_1}{k_2}$ ($\\implies \\% B = \\frac{k_1}{k_1 + k_2} \\times 100$)\n• **Overall $E_a$**: $E_{a,\\text{eff}} = \\frac{k_1 E_{a1} + k_2 E_{a2}}{k_1 + k_2}$'
  },
  {
    id: 'chem-kinetics-21',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Formula',
    front: 'For consecutive (sequential) first-order reactions $A \\xrightarrow{k_1} B \\xrightarrow{k_2} C$ (initially pure $A$), when does intermediate $[B]$ reach its MAXIMUM, and what is $[B]_{\\max}$?',
    back: '• Time for maximum $[B]$:\n$t_{\\max} = \\frac{1}{k_1 - k_2}\\ln\\left(\\frac{k_1}{k_2}\\right)$\n• Maximum concentration of $B$:\n$[B]_{\\max} = [A]_0\\left(\\frac{k_2}{k_1}\\right)^{\\frac{k_2}{k_1 - k_2}}$\n\n(At $t = t_{\\max}$, $\\frac{d[B]}{dt} = 0 \\implies k_1[A] = k_2[B]$.)'
  },
  {
    id: 'chem-kinetics-22',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Formula',
    front: 'For a reversible first-order reaction $A \\underset{k_b}{\\overset{k_f}{\\rightleftharpoons}} B$ starting with pure $A$, how are $k_f, k_b$, equilibrium constant $K$, and approach to equilibrium related?',
    back: '• Equilibrium constant: $K = \\frac{k_f}{k_b} = \\frac{x_{\\text{eq}}}{[A]_0 - x_{\\text{eq}}}$\n• Integrated approach to equilibrium:\n$k_f + k_b = \\frac{1}{t}\\ln\\left(\\frac{x_{\\text{eq}}}{x_{\\text{eq}} - x}\\right)$\n\n(The system relaxes toward equilibrium with effective rate constant $k_f + k_b$!)'
  },
  {
    id: 'chem-kinetics-23',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Concept',
    front: 'How do you derive the rate law of a multi-step complex reaction using the Rate-Determining Step (RDS) and fast pre-equilibrium?',
    back: '1. Write the rate law directly from the **SLOWEST step (RDS)** (since it is elementary).\n2. If the RDS contains a reactive **intermediate**, eliminate it using the equilibrium constant $K_{\\text{eq}}$ of the preceding fast reversible step (or Steady-State Approximation: $\\frac{d[\\text{Int}]}{dt} = 0$).\n\nExample: $2\\text{NO} + \\text{O}_2 \\to 2\\text{NO}_2$ via fast $2\\text{NO} \\rightleftharpoons \\text{N}_2\\text{O}_2$ and slow $\\text{N}_2\\text{O}_2 + \\text{O}_2 \\to 2\\text{NO}_2 \\implies \\text{Rate} = k[\\text{NO}]^2[\\text{O}_2]$.'
  },
  {
    id: 'chem-kinetics-24',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Formula',
    front: 'Write the radioactivity decay equations (exact first-order kinetics) and the conversion between Curie ($\\text{Ci}$) and Becquerel ($\\text{Bq}$).',
    back: '• $N = N_0 e^{-\\lambda t}$, $t_{1/2} = \\frac{0.693}{\\lambda}$, average life $\\tau = \\frac{1}{\\lambda}$\n• **Activity (decay rate)**: $A = -\\frac{dN}{dt} = \\lambda N = A_0 e^{-\\lambda t}$\n• **Units**: $1\\text{ Bq} = 1\\text{ dps}$; $1\\text{ Ci} = 3.7 \\times 10^{10}\\text{ dps (Bq)}$; $1\\text{ Rd} = 10^6\\text{ dps}$.\n• Note: Radioactive decay constant $\\lambda$ is **independent of temperature and pressure**!'
  },
  {
    id: 'chem-kinetics-25',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Formula',
    front: 'Define the Temperature Coefficient ($\\mu$) of a reaction and write the quick multiplier formula for a temperature rise $\\Delta T$.',
    back: '$\\mu = \\frac{k_{T + 10}}{k_T} \\approx 2\\text{ to }3$ (typically $2$ for most reactions near room temperature).\n\nFor a temperature change $\\Delta T = T_2 - T_1$:\n$\\frac{k_2}{k_1} = \\mu^{\\Delta T / 10}$\n\nExample: If $\\mu = 2$ and $T$ rises by $40^\\circ\\text{C}$, rate increases by $2^4 = 16\\text{ times}$!'
  },
  {
    id: 'chem-kinetics-26',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Formula',
    front: 'Write the Arrhenius Equation and state the exact physical meaning and units of $A$ and $e^{-E_a/(RT)}$.',
    back: '$k = A\\,e^{-E_a / (RT)}$\n\n• **$A$** (Arrhenius / frequency / pre-exponential factor): collision frequency with proper orientation; has the **exact same units as $k$**.\n• **$e^{-E_a/(RT)}$** (Boltzmann factor): **fraction of molecules** having kinetic energy $\\ge E_a$ (dimensionless, lies between $0$ and $1$).\n• **$E_a$**: Activation energy ($\\text{J mol}^{-1}$ or $\\text{kJ mol}^{-1}$).'
  },
  {
    id: 'chem-kinetics-27',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Graph',
    front: 'What are the slope and $y$-intercept of (i) $\\ln k$ vs $1/T$ and (ii) $\\log_{10} k$ vs $1/T$ Arrhenius plots?',
    back: '• **$\\ln k$ vs $\\frac{1}{T}$**: $\\ln k = \\ln A - \\frac{E_a}{R}\\left(\\frac{1}{T}\\right)$\n  Slope $= -\\frac{E_a}{R}$, $y$-intercept $= \\ln A$.\n• **$\\log_{10} k$ vs $\\frac{1}{T}$**: $\\log_{10} k = \\log_{10} A - \\frac{E_a}{2.303\\,R}\\left(\\frac{1}{T}\\right)$\n  Slope $= -\\frac{E_a}{2.303\\,R}$, $y$-intercept $= \\log_{10} A$.\n\n**JEE Trap**: Always check whether the graph axis is $\\ln k$ or $\\log_{10} k$ before computing $E_a$!',
    diagram: 'chem-arrhenius'
  },
  {
    id: 'chem-kinetics-28',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Formula',
    front: 'Write the two-temperature Arrhenius equation relating $k_1$ at $T_1$ and $k_2$ at $T_2$.',
    back: '$\\log_{10}\\frac{k_2}{k_1} = \\frac{E_a}{2.303\\,R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right) = \\frac{E_a}{2.303\\,R}\\left(\\frac{T_2 - T_1}{T_1 T_2}\\right)$\n\n**Unit check**: Always put $T_1, T_2$ in **Kelvin**, and match $E_a$ and $R$ units ($R = 8.314\\text{ J K}^{-1}\\text{mol}^{-1}$, so convert $E_a$ from $\\text{kJ}$ to $\\text{J}$!).'
  },
  {
    id: 'chem-kinetics-29',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Formula',
    front: 'How are forward activation energy ($E_{a,f}$), backward activation energy ($E_{a,b}$), and enthalpy of reaction ($\\Delta H$) related?',
    back: '$\\Delta H = E_{a,f} - E_{a,b}$\n\n• **Endothermic** ($\\Delta H > 0$): $E_{a,f} > E_{a,b}$, and note **$E_{a,f} \\ge \\Delta H$** (minimum possible $E_{a,f}$ equals $\\Delta H$!).\n• **Exothermic** ($\\Delta H < 0$): $E_{a,f} < E_{a,b}$ ($E_{a,b} = E_{a,f} + |\\Delta H|$).'
  },
  {
    id: 'chem-kinetics-30',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Concept',
    front: 'Distinguish Threshold Energy ($E_{\\text{th}}$), Activation Energy ($E_a$), and Activated Complex (Transition State).',
    back: '• **Threshold Energy ($E_{\\text{th}}$)**: Minimum **total** energy colliding reactant molecules must possess to react.\n• **Activation Energy ($E_a$)**: Extra energy supplied above average reactant energy: $E_a = E_{\\text{th}} - E_R$.\n• **Activated Complex (Transition State)**: Short-lived, highest-energy configuration at the peak of the potential energy curve (cannot be isolated, unlike an intermediate!).'
  },
  {
    id: 'chem-kinetics-31',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'NCERT Fact',
    front: 'How does a Catalyst speed up a chemical reaction, and which thermodynamic quantities remain STRICTLY UNCHANGED by a catalyst?',
    back: '• A catalyst provides an **alternate reaction pathway of LOWER activation energy ($E_a$)** (lowering both $E_{a,f}$ and $E_{a,b}$ by the exact same amount $\\Delta E_a$).\n• **STRICTLY UNCHANGED**: $\\Delta H$, $\\Delta G$, $\\Delta S$, $K_{\\text{eq}}$, and reaction yield!\n• A catalyst can **never** make a non-spontaneous ($\\Delta G > 0$) reaction spontaneous.'
  },
  {
    id: 'chem-kinetics-32',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Shortcut',
    front: 'If a catalyst lowers activation energy by $\\Delta E_a = E_{a,\\text{uncat}} - E_{a,\\text{cat}}$ at constant temperature $T$ (same $A$), by what factor does $k$ increase?',
    back: '$\\frac{k_{\\text{cat}}}{k_{\\text{uncat}}} = e^{\\Delta E_a / (RT)} \\implies \\log_{10}\\frac{k_{\\text{cat}}}{k_{\\text{uncat}}} = \\frac{\\Delta E_a}{2.303\\,RT}$\n\nAlso, if $k_{\\text{cat}}$ at $T_1$ equals $k_{\\text{uncat}}$ at $T_2$ (same $A$): $\\frac{E_{a,\\text{cat}}}{T_1} = \\frac{E_{a,\\text{uncat}}}{T_2}$!'
  },
  {
    id: 'chem-kinetics-33',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Graph',
    front: 'How does the Maxwell-Boltzmann kinetic energy distribution curve change when temperature rises from $T$ to $T + 10\\text{ K}$, and why does reaction rate roughly double?',
    back: 'When $T$ increases by $10\\text{ K}$:\n1. The curve **broadens**, the peak **flattens (lowers)** and **shifts to the right** (higher most probable energy).\n2. Total area under the curve stays **constant** ($= 1$).\n3. The **shaded area beyond $E_a$** (fraction of molecules with $E \\ge E_a$) **roughly doubles**—that is the primary reason rate doubles (NOT just the tiny $1.7\\%$ rise in collision frequency!).'
  },
  {
    id: 'chem-kinetics-34',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'Formula',
    front: 'Write the Modified Collision Theory rate constant equation and state the two criteria for an "effective collision".',
    back: '$k = P\\,Z_{AB}\\,e^{-E_a / (RT)}$ (so Arrhenius $A = P\\,Z_{AB}$)\n\n• $Z_{AB}$: collision frequency between reactants $A$ and $B$ ($Z_{AB} \\propto \\sqrt{T}$).\n• $P$: **Probability / Steric factor** (accounts for proper spatial orientation of colliding molecules).\n• **Two criteria for effective collision**: (1) Energy $\\ge E_{\\text{th}}$ (energy barrier) AND (2) Proper orientation (orientation barrier).'
  },
  {
    id: 'chem-kinetics-35',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'JEE Trap',
    front: 'Can activation energy $E_a$ ever be ZERO or NEGATIVE? Give a classic example of each.',
    back: '• **$E_a \\approx 0$**: Free-radical recombination reactions (e.g., $\\text{CH}_3^\\bullet + \\text{CH}_3^\\bullet \\to \\text{C}_2\\text{H}_6$) — no bond breaks, so rate is practically independent of $T$.\n• **Apparent $E_a < 0$**: Complex reactions with an exothermic pre-equilibrium, famously **$2\\text{NO} + \\text{O}_2 \\to 2\\text{NO}_2$** (rate actually **decreases** with increasing $T$!).\n• For any single **elementary** reaction, $E_a \\ge 0$.'
  },
  {
    id: 'chem-kinetics-36',
    chapterId: 'chem-kinetics',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    tag: 'JEE Trap',
    front: 'From $k = A e^{-E_a/(RT)}$: (i) What does $k$ approach as $T \\to \\infty$? (ii) Between two reactions with different $E_a$, which is MORE sensitive to a change in temperature?',
    back: '• As $T \\to \\infty$: $E_a/(RT) \\to 0 \\implies e^0 = 1 \\implies$ **$k \\to A$** (maximum theoretical rate constant!).\n• **Temperature sensitivity**: $\\frac{d(\\ln k)}{dT} = \\frac{E_a}{RT^2}$. Therefore, the reaction with **HIGHER activation energy ($E_a$)** has a steeper Arrhenius slope and is **MORE sensitive to temperature changes**!'
  }
];
