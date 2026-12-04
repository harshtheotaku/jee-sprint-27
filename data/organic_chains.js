// 40 Multi-Step JEE Main Organic Synthesis Chain Puzzles (A → B → C → D)
// 100% NCERT-aligned reagents, regioselectivity, stereochemistry & carbon counts
// Pure KaTeX notation only (zero \ce{} macros)

export const ORGANIC_CHAINS = [
  // ==================== AROMATIC & DIAZONIUM ====================
  {
    id: 'chain-01',
    title: 'Benzene → Diazonium Hub → Fluorobenzene',
    category: 'Aromatic & Diazonium',
    chapterId: 'chem-amines',
    difficulty: 'Moderate',
    startCompound: '$\\mathrm{C_6H_6}$ (Benzene)',
    steps: [
      {
        reagent: '$\\mathrm{conc.\\;HNO_3 + conc.\\;H_2SO_4,\\;323\\text{--}333\\;K}$',
        ask: 'Identify intermediate (A):',
        options: [
          '$\\mathrm{C_6H_5SO_3H}$ (Benzenesulphonic acid)',
          '$\\mathrm{C_6H_5NO_2}$ (Nitrobenzene)',
          '$\\mathrm{1,3\\text{-}C_6H_4(NO_2)_2}$ (m-Dinitrobenzene)',
          '$\\mathrm{C_6H_5OH}$ (Phenol)'
        ],
        answer: 1,
        product: '$\\mathrm{C_6H_5NO_2}$',
        hint: 'Electrophilic nitration of benzene using nitronium ion ($\\mathrm{NO_2^+}$) at $323\\text{--}333\\;\\mathrm{K}$ yields nitrobenzene.'
      },
      {
        reagent: '$\\mathrm{Fe / HCl}$ (or $\\mathrm{Sn / HCl}$)',
        ask: 'Identify intermediate (B):',
        options: [
          '$\\mathrm{C_6H_5N=NC_6H_5}$ (Azobenzene)',
          '$\\mathrm{C_6H_5NHOH}$ (N-Phenylhydroxylamine)',
          '$\\mathrm{C_6H_5NH_2}$ (Aniline)',
          '$\\mathrm{C_6H_5CH_2NH_2}$ (Benzylamine)'
        ],
        answer: 2,
        product: '$\\mathrm{C_6H_5NH_2}$',
        hint: 'Acidic metal reduction ($\\mathrm{Fe/HCl}$ is preferred industrially because $\\mathrm{FeCl_2}$ hydrolyses to regenerate $\\mathrm{HCl}$) reduces nitrobenzene to aniline.'
      },
      {
        reagent: '$\\mathrm{NaNO_2 + HCl,\\;273\\text{--}278\\;K}$',
        ask: 'Identify intermediate (C):',
        options: [
          '$\\mathrm{C_6H_5N_2^+Cl^-}$ (Benzenediazonium chloride)',
          '$\\mathrm{C_6H_5NO}$ (Nitrosobenzene)',
          '$\\mathrm{C_6H_5Cl}$ (Chlorobenzene)',
          '$\\mathrm{C_6H_5OH}$ (Phenol)'
        ],
        answer: 0,
        product: '$\\mathrm{C_6H_5N_2^+Cl^-}$',
        hint: 'Diazotization of primary aromatic amines with nitrous acid at ice-cold temperature ($273\\text{--}278\\;\\mathrm{K}$) produces the resonance-stabilized diazonium salt.'
      },
      {
        reagent: '$\\mathrm{HBF_4,\\;\\Delta}$',
        ask: 'Identify final product (D) (Balz-Schiemann):',
        options: [
          '$\\mathrm{C_6H_5Cl}$ (Chlorobenzene)',
          '$\\mathrm{C_6H_6}$ (Benzene)',
          '$\\mathrm{C_6H_5BF_2}$ (Phenyldifluoroborane)',
          '$\\mathrm{C_6H_5F}$ (Fluorobenzene)'
        ],
        answer: 3,
        product: '$\\mathrm{C_6H_5F}$',
        hint: 'Thermal decomposition of benzenediazonium fluoroborate ($\\mathrm{C_6H_5N_2^+BF_4^-}$) releases $\\mathrm{N_2}$ and $\\mathrm{BF_3}$ to give fluorobenzene (Balz-Schiemann reaction).'
      }
    ]
  },
  {
    id: 'chain-02',
    title: 'Aniline → Protection → p-Bromoaniline',
    category: 'Aromatic & Diazonium',
    chapterId: 'chem-amines',
    difficulty: 'Moderate',
    startCompound: '$\\mathrm{C_6H_5NH_2}$ (Aniline)',
    steps: [
      {
        reagent: '$\\mathrm{(CH_3CO)_2O,\\;Pyridine}$',
        ask: 'Identify intermediate (A):',
        options: [
          '$\\mathrm{C_6H_5NHCOCH_3}$ (Acetanilide)',
          '$\\mathrm{4\\text{-}CH_3COC_6H_4NH_2}$ (p-Aminoacetophenone)',
          '$\\mathrm{C_6H_5N(COCH_3)_2}$ (Diacetanilide)',
          '$\\mathrm{C_6H_5CONHCH_3}$ (N-Methylbenzamide)'
        ],
        answer: 0,
        product: '$\\mathrm{C_6H_5NHCOCH_3}$',
        hint: 'Acetylation protects the strongly activating $-\\mathrm{NH_2}$ group by delocalizing nitrogen lone pair into the carbonyl oxygen, moderating ring reactivity.'
      },
      {
        reagent: '$\\mathrm{Br_2\\;in\\;CH_3COOH}$',
        ask: 'Identify major intermediate (B):',
        options: [
          '$\\text{2,4,6-Tribromoacetanilide}$',
          '$\\text{3-Bromoacetanilide}$',
          '$\\text{4-Bromoacetanilide}$',
          '$\\text{2-Bromoacetanilide}$'
        ],
        answer: 2,
        product: '$\\text{4-Bromoacetanilide}$',
        hint: 'The bulky $-\\mathrm{NHCOCH_3}$ group is moderately activating and ortho/para-directing; steric hindrance makes the para isomer strongly major.'
      },
      {
        reagent: '$\\mathrm{H_3O^+\\;or\\;OH^-,\\;\\Delta}$',
        ask: 'Identify final product (C):',
        options: [
          '$\\text{4-Bromophenol}$',
          '$\\text{4-Bromoaniline}$',
          '$\\text{3-Bromoaniline}$',
          '$\\text{2,4,6-Tribromoaniline}$'
        ],
        answer: 1,
        product: '$\\text{4-Bromoaniline}$',
        hint: 'Acid or base hydrolysis cleaves the amide protecting group, cleanly liberating para-bromoaniline without polybromination.'
      }
    ]
  },
  {
    id: 'chain-03',
    title: 'Aniline → Protection → p-Nitroaniline',
    category: 'Aromatic & Diazonium',
    chapterId: 'chem-amines',
    difficulty: 'Moderate',
    startCompound: '$\\mathrm{C_6H_5NH_2}$ (Aniline)',
    steps: [
      {
        reagent: '$\\mathrm{(CH_3CO)_2O,\\;Pyridine}$',
        ask: 'Identify intermediate (A):',
        options: [
          '$\\mathrm{C_6H_5NH_3^+CH_3COO^-}$',
          '$\\mathrm{C_6H_5N(CH_3)_2}$',
          '$\\mathrm{C_6H_5CONH_2}$',
          '$\\mathrm{C_6H_5NHCOCH_3}$ (Acetanilide)'
        ],
        answer: 3,
        product: '$\\mathrm{C_6H_5NHCOCH_3}$',
        hint: 'Direct nitration of aniline forms the meta-directing anilinium ion ($\\mathrm{C_6H_5NH_3^+}$) giving 47% meta isomer; acetylation prevents protonation.'
      },
      {
        reagent: '$\\mathrm{conc.\\;HNO_3 + conc.\\;H_2SO_4,\\;288\\;K}$',
        ask: 'Identify major intermediate (B):',
        options: [
          '$\\text{4-Nitroacetanilide}$',
          '$\\text{3-Nitroacetanilide}$',
          '$\\text{2,4-Dinitroacetanilide}$',
          '$\\text{2-Nitroacetanilide}$'
        ],
        answer: 0,
        product: '$\\text{4-Nitroacetanilide}$',
        hint: 'Nitration of acetanilide at $288\\;\\mathrm{K}$ yields 4-nitroacetanilide as the major product due to ortho steric hindrance.'
      },
      {
        reagent: '$\\mathrm{H^+\\;or\\;OH^-,\\;H_2O,\\;\\Delta}$',
        ask: 'Identify final product (C):',
        options: [
          '$\\text{3-Nitroaniline}$',
          '$\\text{4-Nitrophenol}$',
          '$\\text{4-Nitroaniline}$',
          '$\\text{2-Nitroaniline}$'
        ],
        answer: 2,
        product: '$\\text{4-Nitroaniline}$',
        hint: 'Deprotection via amide hydrolysis furnishes pure 4-nitroaniline.'
      }
    ]
  },
  {
    id: 'chain-04',
    title: 'Aniline → Sandmeyer Nitrile → Stephen → Benzyl Alcohol',
    category: 'Aromatic & Diazonium',
    chapterId: 'chem-amines',
    difficulty: 'Hard',
    startCompound: '$\\mathrm{C_6H_5NH_2}$ (Aniline)',
    steps: [
      {
        reagent: '$\\mathrm{NaNO_2 + HCl,\\;273\\text{--}278\\;K}$',
        ask: 'Identify intermediate (A):',
        options: [
          '$\\mathrm{C_6H_5NH_3^+Cl^-}$',
          '$\\mathrm{C_6H_5N_2^+Cl^-}$ (Benzenediazonium chloride)',
          '$\\mathrm{C_6H_5Cl}$ (Chlorobenzene)',
          '$\\mathrm{C_6H_5NO_2}$ (Nitrobenzene)'
        ],
        answer: 1,
        product: '$\\mathrm{C_6H_5N_2^+Cl^-}$',
        hint: 'Aniline undergoes diazotization at $0\\text{--}5^\\circ\\mathrm{C}$ to give benzenediazonium chloride.'
      },
      {
        reagent: '$\\mathrm{CuCN / KCN}$',
        ask: 'Identify intermediate (B) (Sandmeyer):',
        options: [
          '$\\mathrm{C_6H_5NC}$ (Phenyl isocyanide)',
          '$\\mathrm{C_6H_5CONH_2}$ (Benzamide)',
          '$\\mathrm{C_6H_5CH_2NH_2}$ (Benzylamine)',
          '$\\mathrm{C_6H_5CN}$ (Benzonitrile)'
        ],
        answer: 3,
        product: '$\\mathrm{C_6H_5CN}$',
        hint: 'Sandmeyer reaction with $\\mathrm{CuCN/KCN}$ replaces the diazonium group with a $-\\mathrm{CN}$ group, adding one carbon to the aromatic ring.'
      },
      {
        reagent: '$\\mathrm{(i)\\;SnCl_2 + HCl;\\;\\;(ii)\\;H_3O^+}$',
        ask: 'Identify intermediate (C) (Stephen reaction):',
        options: [
          '$\\mathrm{C_6H_5CHO}$ (Benzaldehyde)',
          '$\\mathrm{C_6H_5COOH}$ (Benzoic acid)',
          '$\\mathrm{C_6H_5CH_2NH_2}$ (Benzylamine)',
          '$\\mathrm{C_6H_5CH_3}$ (Toluene)'
        ],
        answer: 0,
        product: '$\\mathrm{C_6H_5CHO}$',
        hint: 'Stephen reduction converts a nitrile to an imine hydrochloride ($\\mathrm{C_6H_5CH=NH\\cdot HCl}$), which hydrolyses to benzaldehyde.'
      },
      {
        reagent: '$\\mathrm{NaBH_4,\\;EtOH}$',
        ask: 'Identify final product (D):',
        options: [
          '$\\mathrm{C_6H_5CH_3}$ (Toluene)',
          '$\\mathrm{C_6H_5OH}$ (Phenol)',
          '$\\mathrm{C_6H_5CH_2OH}$ (Benzyl alcohol)',
          '$\\mathrm{C_6H_5COOH}$ (Benzoic acid)'
        ],
        answer: 2,
        product: '$\\mathrm{C_6H_5CH_2OH}$',
        hint: 'Mild hydride reduction of benzaldehyde with $\\mathrm{NaBH_4}$ gives primary benzyl alcohol.'
      }
    ]
  },
  {
    id: 'chain-05',
    title: 'Aniline → 1,3,5-Tribromobenzene (Deamination)',
    category: 'Aromatic & Diazonium',
    chapterId: 'chem-amines',
    difficulty: 'Hard',
    startCompound: '$\\mathrm{C_6H_5NH_2}$ (Aniline)',
    steps: [
      {
        reagent: '$\\mathrm{Br_2 / H_2O}$',
        ask: 'Identify intermediate (A):',
        options: [
          '$\\text{4-Bromoaniline}$',
          '$\\text{2-Bromoaniline}$',
          '$\\text{3,5-Dibromoaniline}$',
          '$\\text{2,4,6-Tribromoaniline}$'
        ],
        answer: 3,
        product: '$\\text{2,4,6-Tribromoaniline}$',
        hint: 'Because $-\\mathrm{NH_2}$ is strongly activating, aniline reacts instantaneously with bromine water to form a white precipitate of 2,4,6-tribromoaniline.'
      },
      {
        reagent: '$\\mathrm{NaNO_2 + HCl,\\;273\\text{--}278\\;K}$',
        ask: 'Identify intermediate (B):',
        options: [
          '$\\text{2,4,6-Tribromobenzenediazonium chloride}$',
          '$\\text{2,4,6-Tribromophenol}$',
          '$\\text{1,2,3,5-Tetrabromobenzene}$',
          '$\\text{2,4,6-Tribromonitrobenzene}$'
        ],
        answer: 0,
        product: '$\\text{2,4,6-Tribromobenzenediazonium chloride}$',
        hint: 'Cold nitrous acid converts the amino group into the corresponding diazonium chloride.'
      },
      {
        reagent: '$\\mathrm{H_3PO_2 + H_2O}$ (or $\\mathrm{CH_3CH_2OH}$)',
        ask: 'Identify final product (C):',
        options: [
          '$\\text{2,4,6-Tribromophenol}$',
          '$\\text{1,3,5-Tribromobenzene}$',
          '$\\mathrm{C_6H_6}$ (Benzene)',
          '$\\text{1,2,3-Tribromobenzene}$'
        ],
        answer: 1,
        product: '$\\text{1,3,5-Tribromobenzene}$',
        hint: 'Hypophosphorous acid ($\\mathrm{H_3PO_2}$) reduces the diazonium group to $-\\mathrm{H}$ (oxidizing itself to $\\mathrm{H_3PO_3}$), yielding symmetrical 1,3,5-tribromobenzene.'
      }
    ]
  },
  {
    id: 'chain-06',
    title: 'Benzene → Meta-Directing Route → 1-Bromo-3-iodobenzene',
    category: 'Aromatic & Diazonium',
    chapterId: 'chem-amines',
    difficulty: 'Hard',
    startCompound: '$\\mathrm{C_6H_6}$ (Benzene)',
    steps: [
      {
        reagent: '$\\mathrm{conc.\\;HNO_3 + conc.\\;H_2SO_4,\\;323\\text{--}333\\;K}$',
        ask: 'Identify intermediate (A):',
        options: [
          '$\\mathrm{C_6H_5NO_2}$ (Nitrobenzene)',
          '$\\mathrm{C_6H_5NH_2}$ (Aniline)',
          '$\\mathrm{C_6H_5SO_3H}$ (Benzenesulphonic acid)',
          '$\\mathrm{C_6H_5NO}$ (Nitrosobenzene)'
        ],
        answer: 0,
        product: '$\\mathrm{C_6H_5NO_2}$',
        hint: 'Introducing a strongly meta-directing $-\\mathrm{NO_2}$ group first locks in the 1,3-orientation.'
      },
      {
        reagent: '$\\mathrm{Br_2 / FeBr_3,\\;\\Delta}$',
        ask: 'Identify intermediate (B):',
        options: [
          '$\\text{4-Bromonitrobenzene}$',
          '$\\text{2-Bromonitrobenzene}$',
          '$\\text{3-Bromonitrobenzene}$',
          '$\\text{2,4-Dibromonitrobenzene}$'
        ],
        answer: 2,
        product: '$\\text{3-Bromonitrobenzene}$',
        hint: 'The electron-withdrawing $-\\mathrm{NO_2}$ group directs incoming $\\mathrm{Br^+}$ exclusively to the meta position.'
      },
      {
        reagent: '$\\mathrm{Sn / HCl}$',
        ask: 'Identify intermediate (C):',
        options: [
          '$\\mathrm{C_6H_5NH_2}$ (Aniline)',
          '$\\text{3-Bromoaniline}$',
          '$\\text{4-Bromoaniline}$',
          '$\\text{3-Bromophenol}$'
        ],
        answer: 1,
        product: '$\\text{3-Bromoaniline}$',
        hint: '$\\mathrm{Sn/HCl}$ selectively reduces $-\\mathrm{NO_2}$ to $-\\mathrm{NH_2}$ without cleaving the aromatic $\\mathrm{C\\text{--}Br}$ bond.'
      },
      {
        reagent: '$\\mathrm{(i)\\;NaNO_2 + HCl\\;(273\\text{--}278\\;K);\\;\\;(ii)\\;aq.\\;KI}$',
        ask: 'Identify final product (D):',
        options: [
          '$\\text{1-Bromo-4-iodobenzene}$',
          '$\\text{1,3-Diiodobenzene}$',
          '$\\text{3-Bromophenol}$',
          '$\\text{1-Bromo-3-iodobenzene}$'
        ],
        answer: 3,
        product: '$\\text{1-Bromo-3-iodobenzene}$',
        hint: 'Warming the diazonium salt directly with aqueous $\\mathrm{KI}$ (no copper catalyst needed) replaces $-\\mathrm{N_2^+}$ with $-\\mathrm{I}$.'
      }
    ]
  },
  {
    id: 'chain-07',
    title: 'Benzene → FC Acylation → Clemmensen → n-Propylbenzene',
    category: 'Aromatic & Diazonium',
    chapterId: 'chem-hydrocarbons',
    difficulty: 'Moderate',
    startCompound: '$\\mathrm{C_6H_6}$ (Benzene)',
    steps: [
      {
        reagent: '$\\mathrm{CH_3CH_2COCl,\\;anhyd.\\;AlCl_3}$',
        ask: 'Identify intermediate (A):',
        options: [
          '$\\mathrm{C_6H_5CH(CH_3)_2}$ (Cumene)',
          '$\\mathrm{C_6H_5COCH_2CH_3}$ (Propiophenone)',
          '$\\mathrm{C_6H_5CH_2CH_2CH_3}$ (n-Propylbenzene)',
          '$\\mathrm{C_6H_5COCH_3}$ (Acetophenone)'
        ],
        answer: 1,
        product: '$\\mathrm{C_6H_5COCH_2CH_3}$',
        hint: 'Friedel-Crafts acylation proceeds via resonance-stabilized acylium ion ($\\mathrm{CH_3CH_2C\\equiv O^+}$), avoiding carbocation rearrangement.'
      },
      {
        reagent: '$\\mathrm{Zn\\text{-}Hg / conc.\\;HCl}$',
        ask: 'Identify intermediate (B) (Clemmensen):',
        options: [
          '$\\mathrm{C_6H_5CH(OH)CH_2CH_3}$',
          '$\\mathrm{C_6H_5CH(CH_3)_2}$ (Isopropylbenzene)',
          '$\\mathrm{C_6H_5CH_2CH_2CH_3}$ (n-Propylbenzene)',
          '$\\mathrm{C_6H_5CH=CHCH_3}$'
        ],
        answer: 2,
        product: '$\\mathrm{C_6H_5CH_2CH_2CH_3}$',
        hint: 'Clemmensen reduction converts the aryl ketone carbonyl ($\\mathrm{C=O}$) directly to a methylene ($-\\mathrm{CH_2}-$) group, giving unrearranged n-propylbenzene.'
      },
      {
        reagent: '$\\mathrm{(i)\\;KMnO_4 / KOH,\\;\\Delta;\\;\\;(ii)\\;H_3O^+}$',
        ask: 'Identify final product (C):',
        options: [
          '$\\mathrm{C_6H_5CH_2CH_2COOH}$',
          '$\\mathrm{C_6H_5CH_2COOH}$',
          '$\\mathrm{C_6H_5OH}$ (Phenol)',
          '$\\mathrm{C_6H_5COOH}$ (Benzoic acid)'
        ],
        answer: 3,
        product: '$\\mathrm{C_6H_5COOH}$',
        hint: 'Vigorous alkaline $\\mathrm{KMnO_4}$ oxidizes any alkyl side chain bearing at least one benzylic hydrogen all the way to benzoic acid.'
      }
    ]
  },
  {
    id: 'chain-08',
    title: 'Chlorobenzene → Dow Process → Zn Dust → Acetophenone',
    category: 'Aromatic & Diazonium',
    chapterId: 'chem-alcohols',
    difficulty: 'Moderate',
    startCompound: '$\\mathrm{C_6H_5Cl}$ (Chlorobenzene)',
    steps: [
      {
        reagent: '$\\mathrm{(i)\\;NaOH,\\;623\\;K,\\;300\\;atm;\\;\\;(ii)\\;HCl}$',
        ask: 'Identify intermediate (A) (Dow process):',
        options: [
          '$\\mathrm{C_6H_5OH}$ (Phenol)',
          '$\\mathrm{C_6H_6}$ (Benzene)',
          '$\\mathrm{C_6H_5OCH_3}$ (Anisole)',
          '$\\mathrm{C_6H_5COOH}$ (Benzoic acid)'
        ],
        answer: 0,
        product: '$\\mathrm{C_6H_5OH}$',
        hint: 'Aryl halides resist mild nucleophilic substitution; harsh Dow conditions ($623\\;\\mathrm{K},\\;300\\;\\mathrm{atm}$) followed by acidification produce phenol.'
      },
      {
        reagent: '$\\mathrm{Zn\\;dust,\\;\\Delta}$',
        ask: 'Identify intermediate (B):',
        options: [
          '$\\text{Cyclohexanol}$',
          '$\\mathrm{C_6H_5\\text{-}C_6H_5}$ (Biphenyl)',
          '$\\mathrm{C_6H_6}$ (Benzene)',
          '$\\text{1,4-Benzoquinone}$'
        ],
        answer: 2,
        product: '$\\mathrm{C_6H_6}$',
        hint: 'Heating phenol with zinc dust removes the phenolic oxygen as $\\mathrm{ZnO}$, reducing phenol back to benzene.'
      },
      {
        reagent: '$\\mathrm{CH_3COCl,\\;anhyd.\\;AlCl_3}$',
        ask: 'Identify final product (C):',
        options: [
          '$\\mathrm{C_6H_5CH_2CH_3}$ (Ethylbenzene)',
          '$\\mathrm{C_6H_5COCH_3}$ (Acetophenone)',
          '$\\mathrm{C_6H_5CH_2CHO}$',
          '$\\mathrm{C_6H_5COCl}$ (Benzoyl chloride)'
        ],
        answer: 1,
        product: '$\\mathrm{C_6H_5COCH_3}$',
        hint: 'Friedel-Crafts acetylation of benzene introduces an acetyl group ($-\\mathrm{COCH_3}$) to form acetophenone.'
      }
    ]
  },

  // ==================== ALCOHOLS & ETHERS ====================
  {
    id: 'chain-09',
    title: 'Cumene → Phenol → Kolbe Reaction → Aspirin',
    category: 'Alcohols & Ethers',
    chapterId: 'chem-alcohols',
    difficulty: 'Moderate',
    startCompound: '$\\mathrm{C_6H_5CH(CH_3)_2}$ (Cumene)',
    steps: [
      {
        reagent: '$\\mathrm{(i)\\;O_2\\;(air);\\;\\;(ii)\\;H_3O^+}$',
        ask: 'Identify aromatic intermediate (A):',
        options: [
          '$\\mathrm{C_6H_5COOH}$ (Benzoic acid)',
          '$\\mathrm{C_6H_5COCH_3}$ (Acetophenone)',
          '$\\mathrm{C_6H_5CH_2OH}$ (Benzyl alcohol)',
          '$\\mathrm{C_6H_5OH}$ (Phenol)'
        ],
        answer: 3,
        product: '$\\mathrm{C_6H_5OH}$',
        hint: 'Air oxidation of cumene forms cumene hydroperoxide, which undergoes acid-catalyzed rearrangement to phenol and acetone (main industrial route).'
      },
      {
        reagent: '$\\mathrm{aq.\\;NaOH}$',
        ask: 'Identify intermediate (B):',
        options: [
          '$\\mathrm{C_6H_5O^-Na^+}$ (Sodium phenoxide)',
          '$\\mathrm{C_6H_5ONa_2}$',
          '$\\mathrm{C_6H_5CH_2ONa}$',
          '$\\text{Sodium cyclohexoxide}$'
        ],
        answer: 0,
        product: '$\\mathrm{C_6H_5O^-Na^+}$',
        hint: 'Deprotonation of phenol creates the phenoxide ion, which is much more reactive than phenol toward the weak electrophile $\\mathrm{CO_2}$.'
      },
      {
        reagent: '$\\mathrm{(i)\\;CO_2;\\;\\;(ii)\\;H^+}$',
        ask: 'Identify intermediate (C) (Kolbe reaction):',
        options: [
          '$\\text{Salicylaldehyde (2-Hydroxybenzaldehyde)}$',
          '$\\text{Salicylic acid (2-Hydroxybenzoic acid)}$',
          '$\\text{Benzoic acid}$',
          '$\\text{4-Hydroxybenzoic acid}$'
        ],
        answer: 1,
        product: '$\\text{2-Hydroxybenzoic acid}$',
        hint: 'Kolbe reaction carboxylates sodium phenoxide predominantly at the ortho position; acidification yields salicylic acid.'
      },
      {
        reagent: '$\\mathrm{(CH_3CO)_2O,\\;H^+}$',
        ask: 'Identify final product (D):',
        options: [
          '$\\text{Methyl salicylate (Oil of wintergreen)}$',
          '$\\text{Phenyl salicylate (Salol)}$',
          '$\\text{Aspirin (2-Acetoxybenzoic acid)}$',
          '$\\text{4-Acetoxybenzoic acid}$'
        ],
        answer: 2,
        product: '$\\text{2-Acetoxybenzoic acid}$',
        hint: 'Acetylation of the phenolic $-\\mathrm{OH}$ of salicylic acid with acetic anhydride produces aspirin (2-acetoxybenzoic acid).'
      }
    ]
  },
  {
    id: 'chain-10',
    title: 'Benzene → Cumene → Reimer-Tiemann → Salicyl Alcohol',
    category: 'Alcohols & Ethers',
    chapterId: 'chem-alcohols',
    difficulty: 'Moderate',
    startCompound: '$\\mathrm{C_6H_6}$ (Benzene)',
    steps: [
      {
        reagent: '$\\mathrm{CH_3CH=CH_2,\\;H_3PO_4}$',
        ask: 'Identify intermediate (A):',
        options: [
          '$\\mathrm{C_6H_5CH_2CH_2CH_3}$ (n-Propylbenzene)',
          '$\\mathrm{C_6H_5CH(CH_3)_2}$ (Cumene)',
          '$\\mathrm{C_6H_5CH=CHCH_3}$',
          '$\\mathrm{C_6H_5CH_2CH=CH_2}$'
        ],
        answer: 1,
        product: '$\\mathrm{C_6H_5CH(CH_3)_2}$',
        hint: 'Protonation of propene forms the more stable $2^\\circ$ isopropyl carbocation, alkylating benzene to cumene.'
      },
      {
        reagent: '$\\mathrm{(i)\\;O_2;\\;\\;(ii)\\;H_3O^+}$',
        ask: 'Identify phenolic intermediate (B):',
        options: [
          '$\\mathrm{C_6H_5OH}$ (Phenol)',
          '$\\mathrm{C_6H_5CHO}$ (Benzaldehyde)',
          '$\\mathrm{C_6H_5COCH_3}$ (Acetophenone)',
          '$\\text{Resorcinol}$'
        ],
        answer: 0,
        product: '$\\mathrm{C_6H_5OH}$',
        hint: 'Cumene hydroperoxide cleaves in dilute acid to yield phenol (plus acetone byproduct).'
      },
      {
        reagent: '$\\mathrm{(i)\\;CHCl_3 + aq.\\;NaOH,\\;340\\;K;\\;\\;(ii)\\;H^+}$',
        ask: 'Identify major intermediate (C) (Reimer-Tiemann):',
        options: [
          '$\\text{Salicylic acid}$',
          '$\\text{4-Chlorophenol}$',
          '$\\text{2-Chlorobenzaldehyde}$',
          '$\\text{Salicylaldehyde (2-Hydroxybenzaldehyde)}$'
        ],
        answer: 3,
        product: '$\\text{2-Hydroxybenzaldehyde}$',
        hint: 'Reimer-Tiemann formylation uses neutral dichlorocarbene ($\\mathrm{:CCl_2}$) as the electrophile, introducing $-\\mathrm{CHO}$ at the ortho position.'
      },
      {
        reagent: '$\\mathrm{NaBH_4,\\;MeOH}$',
        ask: 'Identify final product (D):',
        options: [
          '$\\text{2-Methylphenol (o-Cresol)}$',
          '$\\text{Benzyl alcohol}$',
          '$\\text{2-(Hydroxymethyl)phenol (Salicyl alcohol)}$',
          '$\\text{Salicylic acid}$'
        ],
        answer: 2,
        product: '$\\text{2-(Hydroxymethyl)phenol}$',
        hint: '$\\mathrm{NaBH_4}$ selectively reduces the aldehyde group ($-\\mathrm{CHO} \\rightarrow -\\mathrm{CH_2OH}$) while leaving the phenolic $-\\mathrm{OH}$ and aromatic ring intact.'
      }
    ]
  },
  {
    id: 'chain-11',
    title: 'Propene → Hydroboration-Oxidation → PCC → Grignard → Saytzeff',
    category: 'Alcohols & Ethers',
    chapterId: 'chem-alcohols',
    difficulty: 'Moderate',
    startCompound: '$\\mathrm{CH_3CH=CH_2}$ (Propene)',
    steps: [
      {
        reagent: '$\\mathrm{(i)\\;B_2H_6 / THF;\\;\\;(ii)\\;H_2O_2 / OH^-}$',
        ask: 'Identify intermediate (A):',
        options: [
          '$\\mathrm{CH_3CH(OH)CH_3}$ (Propan-2-ol)',
          '$\\mathrm{CH_3CH_2CH_2OH}$ (Propan-1-ol)',
          '$\\mathrm{CH_3CH_2CHO}$ (Propanal)',
          '$\\mathrm{CH_3COCH_3}$ (Propanone)'
        ],
        answer: 1,
        product: '$\\mathrm{CH_3CH_2CH_2OH}$',
        hint: 'Hydroboration-oxidation delivers water via syn-addition in an anti-Markovnikov orientation without carbocation rearrangement.'
      },
      {
        reagent: '$\\mathrm{PCC\\;in\\;CH_2Cl_2}$',
        ask: 'Identify intermediate (B):',
        options: [
          '$\\mathrm{CH_3CH_2COOH}$ (Propanoic acid)',
          '$\\mathrm{CH_3COCH_3}$ (Propanone)',
          '$\\mathrm{CH_3CH=CH_2}$ (Propene)',
          '$\\mathrm{CH_3CH_2CHO}$ (Propanal)'
        ],
        answer: 3,
        product: '$\\mathrm{CH_3CH_2CHO}$',
        hint: 'Pyridinium chlorochromate (PCC) in anhydrous $\\mathrm{CH_2Cl_2}$ cleanly oxidizes $1^\\circ$ alcohols to aldehydes without over-oxidation to carboxylic acids.'
      },
      {
        reagent: '$\\mathrm{(i)\\;CH_3MgBr,\\;dry\\;ether;\\;\\;(ii)\\;H_3O^+}$',
        ask: 'Identify intermediate (C):',
        options: [
          '$\\mathrm{CH_3CH_2CH(OH)CH_3}$ (Butan-2-ol)',
          '$\\mathrm{CH_3CH_2CH_2CH_2OH}$ (Butan-1-ol)',
          '$\\mathrm{(CH_3)_3COH}$ (2-Methylpropan-2-ol)',
          '$\\mathrm{CH_3CH_2COCH_3}$ (Butan-2-one)'
        ],
        answer: 0,
        product: '$\\mathrm{CH_3CH_2CH(OH)CH_3}$',
        hint: 'Nucleophilic addition of $\\mathrm{CH_3MgBr}$ to any aldehyde other than formaldehyde forms a $2^\\circ$ alcohol (3C + 1C = 4C, butan-2-ol).'
      },
      {
        reagent: '$\\mathrm{conc.\\;H_2SO_4,\\;443\\;K}$',
        ask: 'Identify major final product (D):',
        options: [
          '$\\mathrm{CH_3CH_2CH=CH_2}$ (But-1-ene)',
          '$\\mathrm{(CH_3)_2C=CH_2}$ (2-Methylpropene)',
          '$\\mathrm{CH_3CH=CHCH_3}$ (But-2-ene)',
          '$\\mathrm{CH_3CH_2CH_2OCH_3}$'
        ],
        answer: 2,
        product: '$\\mathrm{CH_3CH=CHCH_3}$',
        hint: 'Acid-catalyzed dehydration of butan-2-ol follows Saytzeff rule, giving the more substituted internal alkene (but-2-ene) as the major product.'
      }
    ]
  },
  {
    id: 'chain-12',
    title: 'Propene → Oxymercuration → Dehydrogenation → Iodoform',
    category: 'Alcohols & Ethers',
    chapterId: 'chem-alcohols',
    difficulty: 'Easy',
    startCompound: '$\\mathrm{CH_3CH=CH_2}$ (Propene)',
    steps: [
      {
        reagent: '$\\mathrm{(i)\\;Hg(OAc)_2,\\;H_2O/THF;\\;\\;(ii)\\;NaBH_4 / OH^-}$',
        ask: 'Identify intermediate (A):',
        options: [
          '$\\mathrm{CH_3CH_2CH_2OH}$ (Propan-1-ol)',
          '$\\mathrm{CH_3CH_2CHO}$ (Propanal)',
          '$\\mathrm{CH_3CH(OH)CH_3}$ (Propan-2-ol)',
          '$\\mathrm{CH_3CH(OH)CH_2OH}$'
        ],
        answer: 2,
        product: '$\\mathrm{CH_3CH(OH)CH_3}$',
        hint: 'Oxymercuration-demercuration adds water in Markovnikov fashion without carbocation rearrangement, yielding propan-2-ol.'
      },
      {
        reagent: '$\\mathrm{Cu,\\;573\\;K}$',
        ask: 'Identify intermediate (B):',
        options: [
          '$\\mathrm{CH_3COCH_3}$ (Propanone)',
          '$\\mathrm{CH_3CH=CH_2}$ (Propene)',
          '$\\mathrm{CH_3CH_2CHO}$ (Propanal)',
          '$\\mathrm{CH_3COOH}$ (Ethanoic acid)'
        ],
        answer: 0,
        product: '$\\mathrm{CH_3COCH_3}$',
        hint: 'Passing vapours of a $2^\\circ$ alcohol over heated copper at $573\\;\\mathrm{K}$ causes catalytic dehydrogenation to a ketone (propanone).'
      },
      {
        reagent: '$\\mathrm{I_2 + aq.\\;NaOH,\\;\\Delta}$',
        ask: 'Identify final products (C):',
        options: [
          '$\\mathrm{CHI_3 + HCOONa}$',
          '$\\mathrm{CH_3I + CH_3COONa}$',
          '$\\mathrm{CI_4 + CH_3COONa}$',
          '$\\mathrm{CHI_3\\;(yellow\\;ppt) + CH_3COONa}$'
        ],
        answer: 3,
        product: '$\\mathrm{CHI_3 + CH_3COONa}$',
        hint: 'Methyl ketones ($\\mathrm{CH_3COR}$) give a positive haloform test, cleaving to yellow iodoform ($\\mathrm{CHI_3}$) and sodium ethanoate (1 fewer carbon).'
      }
    ]
  },
  {
    id: 'chain-13',
    title: 'tert-Butyl Alcohol → Williamson Ether → SN1 HI Cleavage',
    category: 'Alcohols & Ethers',
    chapterId: 'chem-alcohols',
    difficulty: 'Hard',
    startCompound: '$\\mathrm{(CH_3)_3COH}$ (2-Methylpropan-2-ol)',
    steps: [
      {
        reagent: '$\\mathrm{Na\\;metal}$',
        ask: 'Identify intermediate (A):',
        options: [
          '$\\mathrm{(CH_3)_3CNa}$',
          '$\\mathrm{(CH_3)_3CO^-Na^+}$ (Sodium tert-butoxide)',
          '$\\mathrm{(CH_3)_2C=CH_2}$ (2-Methylpropene)',
          '$\\mathrm{(CH_3)_3CH}$ (Isobutane)'
        ],
        answer: 1,
        product: '$\\mathrm{(CH_3)_3CO^-Na^+}$',
        hint: 'Active sodium metal reacts with the alcoholic $-\\mathrm{OH}$ group liberating $\\mathrm{H_2}$ gas and forming sodium tert-butoxide.'
      },
      {
        reagent: '$\\mathrm{CH_3Br}$',
        ask: 'Identify intermediate (B) (Williamson synthesis):',
        options: [
          '$\\mathrm{(CH_3)_2C=CH_2 + CH_3OH}$',
          '$\\mathrm{(CH_3)_3CCH_3}$ (Neopentane)',
          '$\\mathrm{(CH_3)_3COCH_3}$ (2-Methoxy-2-methylpropane)',
          '$\\mathrm{(CH_3)_3CBr + CH_3ONa}$'
        ],
        answer: 2,
        product: '$\\mathrm{(CH_3)_3COCH_3}$',
        hint: 'Williamson ether synthesis succeeds cleanly when a $3^\\circ$ alkoxide attacks an unhindered $1^\\circ$ halide ($\\mathrm{CH_3Br}$) via $\\mathrm{S_N2}$; the reverse pairing gives E2 elimination.'
      },
      {
        reagent: '$\\mathrm{conc.\\;HI\\;(1\\;equiv.,\\;373\\;K)}$',
        ask: 'Identify cleavage products (C):',
        options: [
          '$\\mathrm{(CH_3)_3COH + CH_3I}$',
          '$\\mathrm{(CH_3)_2C=CH_2 + CH_3I}$',
          '$\\mathrm{(CH_3)_3CH + CH_3OH}$',
          '$\\mathrm{(CH_3)_3CI + CH_3OH}$'
        ],
        answer: 3,
        product: '$\\mathrm{(CH_3)_3CI + CH_3OH}$',
        hint: 'Because protonated tert-butyl methyl ether dissociates into a very stable $3^\\circ$ carbocation $\\mathrm{(CH_3)_3C^+}$, cleavage proceeds via $\\mathrm{S_N1}$ giving $\\mathrm{(CH_3)_3CI}$ and $\\mathrm{CH_3OH}$.'
      }
    ]
  },
  {
    id: 'chain-14',
    title: 'Phenol → Anisole → p-Bromoanisole → Selective HI Cleavage',
    category: 'Alcohols & Ethers',
    chapterId: 'chem-alcohols',
    difficulty: 'Moderate',
    startCompound: '$\\mathrm{C_6H_5OH}$ (Phenol)',
    steps: [
      {
        reagent: '$\\mathrm{(i)\\;NaOH;\\;\\;(ii)\\;CH_3Br}$',
        ask: 'Identify intermediate (A):',
        options: [
          '$\\mathrm{C_6H_5OCH_3}$ (Anisole)',
          '$\\text{2-Methylphenol (o-Cresol)}$',
          '$\\text{4-Methylphenol (p-Cresol)}$',
          '$\\mathrm{C_6H_5CH_2OH}$ (Benzyl alcohol)'
        ],
        answer: 0,
        product: '$\\mathrm{C_6H_5OCH_3}$',
        hint: 'Phenoxide ion undergoes O-alkylation with $\\mathrm{CH_3Br}$ (Williamson synthesis) to yield methoxybenzene (anisole).'
      },
      {
        reagent: '$\\mathrm{Br_2\\;in\\;CH_3COOH}$',
        ask: 'Identify major intermediate (B):',
        options: [
          '$\\text{3-Bromoanisole}$',
          '$\\text{4-Bromoanisole}$',
          '$\\text{2,4,6-Tribromoanisole}$',
          '$\\text{2-Bromoanisole}$'
        ],
        answer: 1,
        product: '$\\text{4-Bromoanisole}$',
        hint: 'Anisole undergoes monobromination in ethanoic acid even without $\\mathrm{FeBr_3}$, yielding 4-bromoanisole as the ~90% major isomer.'
      },
      {
        reagent: '$\\mathrm{conc.\\;HI,\\;373\\;K}$',
        ask: 'Identify final products (C):',
        options: [
          '$\\text{1-Bromo-4-iodobenzene} + \\mathrm{CH_3OH}$',
          '$\\mathrm{C_6H_5OH} + \\mathrm{CH_3Br}$',
          '$\\text{4-Bromophenol} + \\mathrm{CH_3I}$',
          '$\\text{4-Iodophenol} + \\mathrm{CH_3Br}$'
        ],
        answer: 2,
        product: '$\\text{4-Bromophenol} + \\mathrm{CH_3I}$',
        hint: 'The $\\mathrm{C_{aryl}\\text{--}O}$ bond is stronger due to $sp^2$ hybridization and resonance; $\\mathrm{I^-}$ attacks the methyl group via $\\mathrm{S_N2}$ giving 4-bromophenol and $\\mathrm{CH_3I}$.'
      }
    ]
  },
  {
    id: 'chain-15',
    title: 'Ethanol → 413 K Etherification → Excess HI → Ethene',
    category: 'Alcohols & Ethers',
    chapterId: 'chem-alcohols',
    difficulty: 'Easy',
    startCompound: '$\\mathrm{CH_3CH_2OH}$ (Ethanol)',
    steps: [
      {
        reagent: '$\\mathrm{conc.\\;H_2SO_4,\\;413\\;K}$',
        ask: 'Identify major intermediate (A):',
        options: [
          '$\\mathrm{CH_2=CH_2}$ (Ethene)',
          '$\\mathrm{CH_3CHO}$ (Ethanal)',
          '$\\mathrm{CH_3CH_2OSO_3H}$',
          '$\\mathrm{CH_3CH_2OCH_2CH_3}$ (Ethoxyethane)'
        ],
        answer: 3,
        product: '$\\mathrm{CH_3CH_2OCH_2CH_3}$',
        hint: 'Dehydration of ethanol with $\\mathrm{conc.\\;H_2SO_4}$ is temperature-sensitive: $413\\;\\mathrm{K}$ yields ethoxyethane ($\\mathrm{S_N2}$), whereas $443\\;\\mathrm{K}$ yields ethene.'
      },
      {
        reagent: '$\\mathrm{excess\\;conc.\\;HI,\\;373\\;K}$',
        ask: 'Identify intermediate (B):',
        options: [
          '$\\mathrm{CH_3CH_2I}$ (Iodoethane, 2 moles)',
          '$\\mathrm{CH_3CH_2OH + CH_3CH_2I}$',
          '$\\mathrm{CH_3I}$ (Iodomethane)',
          '$\\mathrm{CH_2=CH_2}$ (Ethene)'
        ],
        answer: 0,
        product: '$\\mathrm{CH_3CH_2I}$',
        hint: 'With excess hot $\\mathrm{HI}$, the ethanol initially formed reacts further with $\\mathrm{HI}$, converting both ethyl groups completely to iodoethane.'
      },
      {
        reagent: '$\\mathrm{alc.\\;KOH,\\;\\Delta}$',
        ask: 'Identify final product (C):',
        options: [
          '$\\mathrm{CH_3CH_2OH}$ (Ethanol)',
          '$\\mathrm{CH_2=CH_2}$ (Ethene)',
          '$\\mathrm{HC\\equiv CH}$ (Ethyne)',
          '$\\mathrm{CH_3CH_2OCH_2CH_3}$'
        ],
        answer: 1,
        product: '$\\mathrm{CH_2=CH_2}$',
        hint: 'Alcoholic $\\mathrm{KOH}$ promotes $\\beta$-elimination (dehydrohalogenation) of $\\mathrm{HI}$ from iodoethane to give ethene.'
      }
    ]
  },

  // ==================== CARBONYL & ALDOL ====================
  {
    id: 'chain-16',
    title: 'Ethyne → Kucherov → Aldol → Crotonaldehyde → But-2-en-1-ol',
    category: 'Carbonyl & Aldol',
    chapterId: 'chem-carbonyls',
    difficulty: 'Moderate',
    startCompound: '$\\mathrm{HC\\equiv CH}$ (Ethyne)',
    steps: [
      {
        reagent: '$\\mathrm{HgSO_4 / dil.\\;H_2SO_4,\\;333\\;K}$',
        ask: 'Identify intermediate (A) (Kucherov hydration):',
        options: [
          '$\\mathrm{CH_3CH_2OH}$ (Ethanol)',
          '$\\mathrm{CH_3COOH}$ (Ethanoic acid)',
          '$\\mathrm{CH_3CHO}$ (Ethanal)',
          '$\\mathrm{CH_2=CHOH}$ (Vinyl alcohol, isolated)'
        ],
        answer: 2,
        product: '$\\mathrm{CH_3CHO}$',
        hint: 'Hydration of ethyne forms unstable vinyl alcohol ($\\mathrm{CH_2=CHOH}$), which immediately tautomerizes to ethanal.'
      },
      {
        reagent: '$\\mathrm{dil.\\;NaOH}$',
        ask: 'Identify intermediate (B) (Aldol addition):',
        options: [
          '$\\mathrm{CH_3CH(OH)CH_2CHO}$ (3-Hydroxybutanal)',
          '$\\mathrm{CH_3CH_2OH + CH_3COONa}$',
          '$\\mathrm{CH_3COCH_2CHO}$',
          '$\\mathrm{HOCH_2CH_2CH_2CHO}$'
        ],
        answer: 0,
        product: '$\\mathrm{CH_3CH(OH)CH_2CHO}$',
        hint: 'Ethanal has $\\alpha$-hydrogens, so dilute alkali triggers aldol addition to give the $\\beta$-hydroxy aldehyde, 3-hydroxybutanal.'
      },
      {
        reagent: '$\\mathrm{\\Delta}$',
        ask: 'Identify intermediate (C) (Aldol condensation):',
        options: [
          '$\\mathrm{CH_2=CHCH_2CHO}$ (But-3-enal)',
          '$\\mathrm{CH_3CH=CHCHO}$ (But-2-enal)',
          '$\\mathrm{CH_3CH_2CH_2CHO}$ (Butanal)',
          '$\\mathrm{CH_3CH=CHCOOH}$ (But-2-enoic acid)'
        ],
        answer: 1,
        product: '$\\mathrm{CH_3CH=CHCHO}$',
        hint: 'Heating dehydrates 3-hydroxybutanal to the conjugated $\\alpha,\\beta$-unsaturated aldehyde, but-2-enal (crotonaldehyde).'
      },
      {
        reagent: '$\\mathrm{NaBH_4,\\;EtOH}$',
        ask: 'Identify final product (D):',
        options: [
          '$\\mathrm{CH_3CH_2CH_2CH_2OH}$ (Butan-1-ol)',
          '$\\mathrm{CH_3CH_2CH_2CHO}$ (Butanal)',
          '$\\mathrm{CH_3CH=CHCH_3}$ (But-2-ene)',
          '$\\mathrm{CH_3CH=CHCH_2OH}$ (But-2-en-1-ol)'
        ],
        answer: 3,
        product: '$\\mathrm{CH_3CH=CHCH_2OH}$',
        hint: '$\\mathrm{NaBH_4}$ selectively reduces the carbonyl group ($-\\mathrm{CHO} \\rightarrow -\\mathrm{CH_2OH}$) without hydrogenating the carbon-carbon double bond.'
      }
    ]
  },
  {
    id: 'chain-17',
    title: 'Toluene → Etard → Crossed Aldol → Cinnamic Acid',
    category: 'Carbonyl & Aldol',
    chapterId: 'chem-carbonyls',
    difficulty: 'Moderate',
    startCompound: '$\\mathrm{C_6H_5CH_3}$ (Toluene)',
    steps: [
      {
        reagent: '$\\mathrm{(i)\\;CrO_2Cl_2,\\;CS_2;\\;\\;(ii)\\;H_3O^+}$',
        ask: 'Identify intermediate (A) (Etard reaction):',
        options: [
          '$\\mathrm{C_6H_5COOH}$ (Benzoic acid)',
          '$\\mathrm{C_6H_5CH_2Cl}$ (Benzyl chloride)',
          '$\\mathrm{C_6H_5CH_2OH}$ (Benzyl alcohol)',
          '$\\mathrm{C_6H_5CHO}$ (Benzaldehyde)'
        ],
        answer: 3,
        product: '$\\mathrm{C_6H_5CHO}$',
        hint: 'Chromyl chloride ($\\mathrm{CrO_2Cl_2}$) forms a brown chromium complex with the methyl group of toluene, which hydrolyses cleanly to benzaldehyde.'
      },
      {
        reagent: '$\\mathrm{CH_3CHO,\\;dil.\\;NaOH,\\;\\Delta}$',
        ask: 'Identify major intermediate (B) (Claisen-Schmidt):',
        options: [
          '$\\mathrm{C_6H_5CH=CHCHO}$ (Cinnamaldehyde)',
          '$\\mathrm{C_6H_5COCH=CH_2}$',
          '$\\mathrm{C_6H_5CH_2CH_2CHO}$',
          '$\\mathrm{C_6H_5CH(OH)CH_3}$'
        ],
        answer: 0,
        product: '$\\mathrm{C_6H_5CH=CHCHO}$',
        hint: 'Ethanal supplies the enolate that attacks benzaldehyde; dehydration yields conjugated 3-phenylprop-2-enal (cinnamaldehyde).'
      },
      {
        reagent: '$\\mathrm{(i)\\;[Ag(NH_3)_2]^+\\;OH^-,\\;\\Delta;\\;\\;(ii)\\;H^+}$',
        ask: 'Identify final product (C):',
        options: [
          '$\\mathrm{C_6H_5COOH}$ (Benzoic acid)',
          '$\\mathrm{C_6H_5CH=CHCOOH}$ (Cinnamic acid)',
          '$\\mathrm{C_6H_5CH_2CH_2COOH}$',
          '$\\mathrm{C_6H_5CH=CHCH_2OH}$'
        ],
        answer: 1,
        product: '$\\mathrm{C_6H_5CH=CHCOOH}$',
        hint: 'Tollens reagent is a mild oxidant that selectively oxidizes $-\\mathrm{CHO}$ to $-\\mathrm{COOH}$ (giving a silver mirror) without cleaving the $\\mathrm{C=C}$ bond.'
      }
    ]
  },
  {
    id: 'chain-18',
    title: 'Toluene → Side-Chain Chlorination → Benzaldehyde → Cannizzaro',
    category: 'Carbonyl & Aldol',
    chapterId: 'chem-carbonyls',
    difficulty: 'Easy',
    startCompound: '$\\mathrm{C_6H_5CH_3}$ (Toluene)',
    steps: [
      {
        reagent: '$\\mathrm{Cl_2\\;(2\\;equiv.),\\;h\\nu}$',
        ask: 'Identify intermediate (A):',
        options: [
          '$\\text{2,4-Dichlorotoluene}$',
          '$\\mathrm{C_6H_5CH_2Cl}$ (Benzyl chloride)',
          '$\\mathrm{C_6H_5CHCl_2}$ (Benzal chloride)',
          '$\\mathrm{C_6H_5CCl_3}$ (Benzotrichloride)'
        ],
        answer: 2,
        product: '$\\mathrm{C_6H_5CHCl_2}$',
        hint: 'In the presence of sunlight ($h\\nu$), free-radical chlorination occurs on the benzylic side chain; 2 equivalents yield benzal chloride.'
      },
      {
        reagent: '$\\mathrm{H_2O,\\;373\\;K}$',
        ask: 'Identify intermediate (B):',
        options: [
          '$\\mathrm{C_6H_5CHO}$ (Benzaldehyde)',
          '$\\mathrm{C_6H_5COOH}$ (Benzoic acid)',
          '$\\mathrm{C_6H_5CH_2OH}$ (Benzyl alcohol)',
          '$\\mathrm{C_6H_5COCl}$ (Benzoyl chloride)'
        ],
        answer: 0,
        product: '$\\mathrm{C_6H_5CHO}$',
        hint: 'Hydrolysis of geminal dichloride $\\mathrm{C_6H_5CHCl_2}$ forms an unstable gem-diol that loses water to give benzaldehyde (commercial method).'
      },
      {
        reagent: '$\\mathrm{conc.\\;NaOH\\;(50\\%)}$',
        ask: 'Identify final products (C) (Cannizzaro):',
        options: [
          '$\\mathrm{C_6H_5CH=CHCHO}$',
          '$\\mathrm{C_6H_5CH(OH)COC_6H_5}$',
          '$\\mathrm{C_6H_5OH + HCOONa}$',
          '$\\mathrm{C_6H_5CH_2OH + C_6H_5COONa}$'
        ],
        answer: 3,
        product: '$\\mathrm{C_6H_5CH_2OH + C_6H_5COONa}$',
        hint: 'Lacking $\\alpha$-hydrogens, benzaldehyde undergoes self-oxidation and reduction (Cannizzaro disproportionation) in concentrated alkali.'
      }
    ]
  },
  {
    id: 'chain-19',
    title: 'Acetic Acid → Rosenmund → Cyanohydrin → Lactic Acid',
    category: 'Carbonyl & Aldol',
    chapterId: 'chem-carbonyls',
    difficulty: 'Hard',
    startCompound: '$\\mathrm{CH_3COOH}$ (Ethanoic acid)',
    steps: [
      {
        reagent: '$\\mathrm{SOCl_2}$',
        ask: 'Identify intermediate (A):',
        options: [
          '$\\mathrm{CH_3CH_2Cl}$ (Chloroethane)',
          '$\\mathrm{CH_3COCl}$ (Ethanoyl chloride)',
          '$\\mathrm{ClCH_2COOH}$ (Chloroacetic acid)',
          '$\\mathrm{(CH_3CO)_2O}$ (Acetic anhydride)'
        ],
        answer: 1,
        product: '$\\mathrm{CH_3COCl}$',
        hint: 'Thionyl chloride converts carboxylic acids cleanly into acyl chlorides because the byproducts $\\mathrm{SO_2}$ and $\\mathrm{HCl}$ escape as gases.'
      },
      {
        reagent: '$\\mathrm{H_2,\\;Pd\\text{-}BaSO_4}$',
        ask: 'Identify intermediate (B) (Rosenmund):',
        options: [
          '$\\mathrm{CH_3CH_2OH}$ (Ethanol)',
          '$\\mathrm{CH_3CH_3}$ (Ethane)',
          '$\\mathrm{CH_3CHO}$ (Ethanal)',
          '$\\mathrm{CH_3COCH_3}$ (Propanone)'
        ],
        answer: 2,
        product: '$\\mathrm{CH_3CHO}$',
        hint: 'In Rosenmund reduction, $\\mathrm{BaSO_4}$ (often with sulphur/quinoline) moderates Pd activity so acyl chloride reduction stops cleanly at the aldehyde.'
      },
      {
        reagent: '$\\mathrm{HCN,\\;trace\\;OH^-}$',
        ask: 'Identify intermediate (C):',
        options: [
          '$\\mathrm{CH_3CH_2CN}$ (Propanenitrile)',
          '$\\mathrm{CH_3CH(CN)_2}$',
          '$\\mathrm{HOCH_2CH_2CN}$',
          '$\\mathrm{CH_3CH(OH)CN}$ (2-Hydroxypropanenitrile)'
        ],
        answer: 3,
        product: '$\\mathrm{CH_3CH(OH)CN}$',
        hint: 'Base generates the nucleophilic cyanide ion ($\\mathrm{CN^-}$), which adds across the aldehyde carbonyl to yield acetaldehyde cyanohydrin.'
      },
      {
        reagent: '$\\mathrm{H_3O^+,\\;\\Delta}$',
        ask: 'Identify final product (D):',
        options: [
          '$\\mathrm{CH_3CH(OH)COOH}$ (Lactic acid)',
          '$\\mathrm{CH_3CH_2COOH}$ (Propanoic acid)',
          '$\\mathrm{CH_3COCOOH}$ (Pyruvic acid)',
          '$\\mathrm{CH_2=CHCOOH}$ (Acrylic acid)'
        ],
        answer: 0,
        product: '$\\mathrm{CH_3CH(OH)COOH}$',
        hint: 'Complete acidic hydrolysis converts the nitrile ($-\\mathrm{CN}$) of the cyanohydrin to $-\\mathrm{COOH}$, yielding $\\alpha$-hydroxypropanoic acid (lactic acid).'
      }
    ]
  },
  {
    id: 'chain-20',
    title: 'Benzene → Gattermann-Koch → Perkin → Dibromocinnamic Acid',
    category: 'Carbonyl & Aldol',
    chapterId: 'chem-carbonyls',
    difficulty: 'Hard',
    startCompound: '$\\mathrm{C_6H_6}$ (Benzene)',
    steps: [
      {
        reagent: '$\\mathrm{CO + HCl,\\;anhyd.\\;AlCl_3 / CuCl}$',
        ask: 'Identify intermediate (A) (Gattermann-Koch):',
        options: [
          '$\\mathrm{C_6H_5COCl}$ (Benzoyl chloride)',
          '$\\mathrm{C_6H_5CHO}$ (Benzaldehyde)',
          '$\\mathrm{C_6H_5COOH}$ (Benzoic acid)',
          '$\\mathrm{C_6H_5CH_2Cl}$ (Benzyl chloride)'
        ],
        answer: 1,
        product: '$\\mathrm{C_6H_5CHO}$',
        hint: 'Gattermann-Koch reaction generates formyl electrophile in situ from $\\mathrm{CO + HCl}$ with $\\mathrm{AlCl_3/CuCl}$ to formylate benzene directly to benzaldehyde.'
      },
      {
        reagent: '$\\mathrm{(i)\\;(CH_3CO)_2O,\\;CH_3COONa,\\;453\\;K;\\;\\;(ii)\\;H_3O^+}$',
        ask: 'Identify intermediate (B) (Perkin reaction):',
        options: [
          '$\\mathrm{C_6H_5CH=CHCHO}$ (Cinnamaldehyde)',
          '$\\mathrm{C_6H_5CH_2COOH}$ (Phenylacetic acid)',
          '$\\mathrm{C_6H_5CH=CHCOOH}$ (Cinnamic acid)',
          '$\\mathrm{C_6H_5COCH_2COOH}$'
        ],
        answer: 2,
        product: '$\\mathrm{C_6H_5CH=CHCOOH}$',
        hint: 'Perkin condensation between an aromatic aldehyde and acetic anhydride in the presence of sodium acetate yields an $\\alpha,\\beta$-unsaturated aromatic acid (cinnamic acid).'
      },
      {
        reagent: '$\\mathrm{Br_2\\;in\\;CCl_4}$',
        ask: 'Identify final product (C):',
        options: [
          '$\\text{4-Bromocinnamic acid}$',
          '$\\text{3-Bromocinnamic acid}$',
          '$\\mathrm{C_6H_5CH=C(Br)COOH}$',
          '$\\mathrm{C_6H_5CH(Br)CH(Br)COOH}$'
        ],
        answer: 3,
        product: '$\\mathrm{C_6H_5CH(Br)CH(Br)COOH}$',
        hint: 'In inert $\\mathrm{CCl_4}$ without a Lewis acid catalyst, $\\mathrm{Br_2}$ undergoes rapid anti-addition across the alkene double bond rather than aromatic substitution.'
      }
    ]
  },
  {
    id: 'chain-21',
    title: 'Acetone → Aldol → Mesityl Oxide → Wolff-Kishner',
    category: 'Carbonyl & Aldol',
    chapterId: 'chem-carbonyls',
    difficulty: 'Moderate',
    startCompound: '$\\mathrm{CH_3COCH_3}$ (Propanone)',
    steps: [
      {
        reagent: '$\\mathrm{Ba(OH)_2}$',
        ask: 'Identify intermediate (A):',
        options: [
          '$\\mathrm{(CH_3)_2C(OH)CH_2COCH_3}$ (4-Hydroxy-4-methylpentan-2-one)',
          '$\\mathrm{CH_3CH(OH)CH_2COCH_3}$',
          '$\\mathrm{(CH_3)_2C(OH)C(OH)(CH_3)_2}$ (Pinacol)',
          '$\\mathrm{CH_3COCH_2CH_2COCH_3}$'
        ],
        answer: 0,
        product: '$\\mathrm{(CH_3)_2C(OH)CH_2COCH_3}$',
        hint: 'Self-aldol reaction of propanone catalyzed by $\\mathrm{Ba(OH)_2}$ yields the ketol 4-hydroxy-4-methylpentan-2-one (diacetone alcohol).'
      },
      {
        reagent: '$\\mathrm{\\Delta}$',
        ask: 'Identify intermediate (B):',
        options: [
          '$\\mathrm{CH_2=C(CH_3)CH_2COCH_3}$',
          '$\\mathrm{(CH_3)_2C=CHCOCH_3}$ (4-Methylpent-3-en-2-one)',
          '$\\text{1,3,5-Trimethylbenzene (Mesitylene)}$',
          '$\\mathrm{(CH_3)_2CHCH_2COCH_3}$'
        ],
        answer: 1,
        product: '$\\mathrm{(CH_3)_2C=CHCOCH_3}$',
        hint: 'Heating dehydrates the ketol to the conjugated enone, 4-methylpent-3-en-2-one (mesityl oxide); mesitylene requires $\\mathrm{conc.\\;H_2SO_4}$ trimerization.'
      },
      {
        reagent: '$\\mathrm{NH_2NH_2,\\;KOH\\;in\\;ethylene\\;glycol,\\;\\Delta}$',
        ask: 'Identify final product (C) (Wolff-Kishner):',
        options: [
          '$\\mathrm{(CH_3)_2CHCH_2CH_2CH_3}$ (2-Methylpentane)',
          '$\\mathrm{(CH_3)_2C=CHCH(OH)CH_3}$',
          '$\\mathrm{(CH_3)_2C=CHCH_2CH_3}$ (2-Methylpent-2-ene)',
          '$\\mathrm{CH_2=C(CH_3)CH_2CH_2CH_3}$'
        ],
        answer: 2,
        product: '$\\mathrm{(CH_3)_2C=CHCH_2CH_3}$',
        hint: 'Wolff-Kishner reduction converts the ketone $\\mathrm{C=O}$ to $-\\mathrm{CH_2}-$ under basic conditions without affecting the acid-sensitive alkene double bond.'
      }
    ]
  },
  {
    id: 'chain-22',
    title: 'Benzene → Acetophenone → Haloform → m-Bromobenzoic Acid',
    category: 'Carbonyl & Aldol',
    chapterId: 'chem-carbonyls',
    difficulty: 'Moderate',
    startCompound: '$\\mathrm{C_6H_6}$ (Benzene)',
    steps: [
      {
        reagent: '$\\mathrm{CH_3COCl,\\;anhyd.\\;AlCl_3}$',
        ask: 'Identify intermediate (A):',
        options: [
          '$\\mathrm{C_6H_5CHO}$ (Benzaldehyde)',
          '$\\mathrm{C_6H_5CH_2CH_3}$ (Ethylbenzene)',
          '$\\mathrm{C_6H_5COOH}$ (Benzoic acid)',
          '$\\mathrm{C_6H_5COCH_3}$ (Acetophenone)'
        ],
        answer: 3,
        product: '$\\mathrm{C_6H_5COCH_3}$',
        hint: 'Friedel-Crafts acylation with ethanoyl chloride gives the methyl aryl ketone acetophenone.'
      },
      {
        reagent: '$\\mathrm{(i)\\;NaOCl\\;(or\\;I_2 / NaOH);\\;\\;(ii)\\;H_3O^+}$',
        ask: 'Identify intermediate (B) (Haloform):',
        options: [
          '$\\mathrm{C_6H_5COOH}$ (Benzoic acid)',
          '$\\mathrm{C_6H_5CH_2COOH}$ (Phenylacetic acid)',
          '$\\mathrm{C_6H_5OH}$ (Phenol)',
          '$\\mathrm{C_6H_5CHO}$ (Benzaldehyde)'
        ],
        answer: 0,
        product: '$\\mathrm{C_6H_5COOH}$',
        hint: 'Acetophenone has a $-\\mathrm{COCH_3}$ group, so haloform oxidation cleaves off the methyl carbon as $\\mathrm{CHX_3}$ and yields benzoic acid upon acidification.'
      },
      {
        reagent: '$\\mathrm{Br_2 / FeBr_3}$',
        ask: 'Identify intermediate (C):',
        options: [
          '$\\text{4-Bromobenzoic acid}$',
          '$\\text{3-Bromobenzoic acid}$',
          '$\\text{2-Bromobenzoic acid}$',
          '$\\mathrm{C_6H_5Br}$ (Bromobenzene)'
        ],
        answer: 1,
        product: '$\\text{3-Bromobenzoic acid}$',
        hint: 'The $-\\mathrm{COOH}$ group is deactivating and meta-directing; unlike Friedel-Crafts reactions (which fail on benzoic acid), bromination proceeds cleanly at the meta position.'
      },
      {
        reagent: '$\\mathrm{CH_3OH,\\;conc.\\;H_2SO_4,\\;\\Delta}$',
        ask: 'Identify final product (D):',
        options: [
          '$\\text{3-Bromoanisole}$',
          '$\\text{3-Methoxybenzoic acid}$',
          '$\\text{Methyl 3-bromobenzoate}$',
          '$\\text{3-Bromobenzyl alcohol}$'
        ],
        answer: 2,
        product: '$\\text{Methyl 3-bromobenzoate}$',
        hint: 'Fischer esterification with methanol and an acid catalyst converts the carboxylic acid group to a methyl ester.'
      }
    ]
  },
  {
    id: 'chain-23',
    title: 'Cyclohexanone → Grignard → Saytzeff → Reductive Ozonolysis',
    category: 'Carbonyl & Aldol',
    chapterId: 'chem-carbonyls',
    difficulty: 'Hard',
    startCompound: '$\\text{Cyclohexanone}$',
    steps: [
      {
        reagent: '$\\mathrm{(i)\\;CH_3MgBr,\\;dry\\;ether;\\;\\;(ii)\\;H_3O^+}$',
        ask: 'Identify intermediate (A):',
        options: [
          '$\\text{2-Methylcyclohexanone}$',
          '$\\text{1-Methylcyclohexanol}$',
          '$\\text{Cyclohexylmethanol}$',
          '$\\text{Methylcyclohexane}$'
        ],
        answer: 1,
        product: '$\\text{1-Methylcyclohexanol}$',
        hint: 'Grignard addition of $\\mathrm{CH_3MgBr}$ to a ketone followed by acidic workup produces a tertiary alcohol, 1-methylcyclohexanol.'
      },
      {
        reagent: '$\\mathrm{conc.\\;H_2SO_4,\\;\\Delta}$',
        ask: 'Identify major intermediate (B):',
        options: [
          '$\\text{Methylenecyclohexane}$',
          '$\\text{Cyclohexene}$',
          '$\\text{3-Methylcyclohexene}$',
          '$\\text{1-Methylcyclohexene}$'
        ],
        answer: 3,
        product: '$\\text{1-Methylcyclohexene}$',
        hint: 'Acid-catalyzed dehydration obeys Saytzeff rule, favouring the trisubstituted endocyclic alkene (1-methylcyclohexene) over exocyclic methylenecyclohexane.'
      },
      {
        reagent: '$\\mathrm{(i)\\;O_3,\\;CH_2Cl_2;\\;\\;(ii)\\;Zn / H_2O}$',
        ask: 'Identify final product (C):',
        options: [
          '$\\mathrm{CH_3CO(CH_2)_4CHO}$ (6-Oxoheptanal)',
          '$\\mathrm{OHC(CH_2)_4CHO}$ (Hexanedial)',
          '$\\mathrm{CH_3CO(CH_2)_4COOH}$ (6-Oxoheptanoic acid)',
          '$\\mathrm{HOOC(CH_2)_4COOH}$ (Adipic acid)'
        ],
        answer: 0,
        product: '$\\mathrm{CH_3CO(CH_2)_4CHO}$',
        hint: 'Reductive ozonolysis cleaves the ring $\\mathrm{C=C}$ bond without further oxidation: the substituted alkene carbon becomes a ketone ($\\mathrm{CH_3CO}-$) and the $=\\mathrm{CH}-$ becomes an aldehyde ($-\\mathrm{CHO}$).'
      }
    ]
  },

  // ==================== HYDROCARBONS ====================
  {
    id: 'chain-24',
    title: 'Propyne → Alkylation → Lindlar → meso-Butane-2,3-diol',
    category: 'Hydrocarbons',
    chapterId: 'chem-hydrocarbons',
    difficulty: 'Hard',
    startCompound: '$\\mathrm{CH_3C\\equiv CH}$ (Propyne)',
    steps: [
      {
        reagent: '$\\mathrm{(i)\\;NaNH_2,\\;liq.\\;NH_3;\\;\\;(ii)\\;CH_3Br}$',
        ask: 'Identify intermediate (A):',
        options: [
          '$\\mathrm{CH_3CH_2C\\equiv CH}$ (But-1-yne)',
          '$\\mathrm{CH_3C\\equiv CCH_3}$ (But-2-yne)',
          '$\\mathrm{CH_3CH=CHCH_3}$ (But-2-ene)',
          '$\\mathrm{(CH_3)_2C=CH_2}$ (2-Methylpropene)'
        ],
        answer: 1,
        product: '$\\mathrm{CH_3C\\equiv CCH_3}$',
        hint: 'Sodamide deprotonates the acidic terminal alkyne hydrogen to form $\\mathrm{CH_3C\\equiv C^-Na^+}$, which undergoes $\\mathrm{S_N2}$ methylation with $\\mathrm{CH_3Br}$ to yield but-2-yne.'
      },
      {
        reagent: '$\\mathrm{H_2,\\;Pd / CaCO_3}$ (Lindlar catalyst)',
        ask: 'Identify intermediate (B):',
        options: [
          '$\\text{trans-But-2-ene}$',
          '$\\mathrm{CH_3CH_2CH_2CH_3}$ (n-Butane)',
          '$\\text{cis-But-2-ene}$',
          '$\\mathrm{CH_3CH_2CH=CH_2}$ (But-1-ene)'
        ],
        answer: 2,
        product: '$\\text{cis-But-2-ene}$',
        hint: 'Partially deactivated palladised charcoal (Lindlar catalyst) adds $\\mathrm{H_2}$ in a syn fashion on the metal surface, producing cis-but-2-ene.'
      },
      {
        reagent: '$\\mathrm{cold\\;dil.\\;alkaline\\;KMnO_4}$ (Baeyer reagent)',
        ask: 'Identify final stereoisomer (C):',
        options: [
          '$\\mathrm{(\\pm)\\text{-}Butane\\text{-}2,3\\text{-}diol\\;(racemic)}$',
          '$\\mathrm{CH_3COOH}$ (Ethanoic acid)',
          '$\\mathrm{CH_3CH_2CH(OH)CH_2OH}$',
          '$\\text{meso-Butane-2,3-diol}$'
        ],
        answer: 3,
        product: '$\\text{meso-Butane-2,3-diol}$',
        hint: 'Cold alkaline $\\mathrm{KMnO_4}$ performs syn-dihydroxylation; syn addition onto a symmetrical cis-alkene yields the optically inactive meso diol.'
      }
    ]
  },
  {
    id: 'chain-25',
    title: 'But-2-yne → Birch Reduction → Racemic Diol → HIO4 Cleavage',
    category: 'Hydrocarbons',
    chapterId: 'chem-hydrocarbons',
    difficulty: 'Hard',
    startCompound: '$\\mathrm{CH_3C\\equiv CCH_3}$ (But-2-yne)',
    steps: [
      {
        reagent: '$\\mathrm{Na / liq.\\;NH_3}$',
        ask: 'Identify intermediate (A) (Birch reduction):',
        options: [
          '$\\text{trans-But-2-ene}$',
          '$\\text{cis-But-2-ene}$',
          '$\\mathrm{CH_3CH_2CH_2CH_3}$ (n-Butane)',
          '$\\mathrm{CH_3CH_2CH=CH_2}$ (But-1-ene)'
        ],
        answer: 0,
        product: '$\\text{trans-But-2-ene}$',
        hint: 'Dissolving-metal reduction ($\\mathrm{Na/liq.\\;NH_3}$) proceeds via a trans-vinylic radical anion intermediate, yielding trans-but-2-ene selectively.'
      },
      {
        reagent: '$\\mathrm{cold\\;dil.\\;alkaline\\;KMnO_4}$',
        ask: 'Identify stereoisomeric intermediate (B):',
        options: [
          '$\\text{meso-Butane-2,3-diol}$',
          '$\\mathrm{(\\pm)\\text{-}Butane\\text{-}2,3\\text{-}diol\\;(racemic)}$',
          '$\\mathrm{CH_3CHO}$ (Ethanal)',
          '$\\mathrm{CH_3COCH_2CH_3}$ (Butan-2-one)'
        ],
        answer: 1,
        product: '$\\mathrm{(\\pm)\\text{-}Butane\\text{-}2,3\\text{-}diol}$',
        hint: 'Syn-dihydroxylation of a symmetrical trans-alkene produces a 50:50 enantiomeric pair: $(2R,3R)$- and $(2S,3S)$-butane-2,3-diol (racemic mixture).'
      },
      {
        reagent: '$\\mathrm{HIO_4}$',
        ask: 'Identify final product (C):',
        options: [
          '$\\mathrm{CH_3COOH}$ (Ethanoic acid)',
          '$\\mathrm{CH_3COCOCH_3}$ (Butane-2,3-dione)',
          '$\\mathrm{CH_3CHO}$ (Ethanal, 2 moles)',
          '$\\mathrm{HCHO + CH_3CH_2CHO}$'
        ],
        answer: 2,
        product: '$\\mathrm{CH_3CHO}$',
        hint: 'Periodic acid ($\\mathrm{HIO_4}$) oxidatively cleaves the $\\mathrm{C\\text{--}C}$ bond of vicinal diols; each $-\\mathrm{CH(OH)}-$ unit becomes an aldehyde ($\\mathrm{CH_3CHO}$).'
      }
    ]
  },
  {
    id: 'chain-26',
    title: 'Calcium Carbide → Ethyne → Benzene → Toluene → Benzoic Acid',
    category: 'Hydrocarbons',
    chapterId: 'chem-hydrocarbons',
    difficulty: 'Easy',
    startCompound: '$\\mathrm{CaC_2}$ (Calcium carbide)',
    steps: [
      {
        reagent: '$\\mathrm{H_2O}$',
        ask: 'Identify gaseous intermediate (A):',
        options: [
          '$\\mathrm{CH_4}$ (Methane)',
          '$\\mathrm{CH_2=CH_2}$ (Ethene)',
          '$\\mathrm{CH_3C\\equiv CH}$ (Propyne)',
          '$\\mathrm{HC\\equiv CH}$ (Ethyne)'
        ],
        answer: 3,
        product: '$\\mathrm{HC\\equiv CH}$',
        hint: 'Calcium carbide contains the acetylide ion ($\\mathrm{C_2^{2-}}$), which hydrolyses with water to release ethyne gas and $\\mathrm{Ca(OH)_2}$.'
      },
      {
        reagent: '$\\mathrm{Red\\;hot\\;Fe\\;tube,\\;873\\;K}$',
        ask: 'Identify intermediate (B):',
        options: [
          '$\\mathrm{C_6H_6}$ (Benzene)',
          '$\\text{Cyclohexane}$',
          '$\\text{1,3,5-Trimethylbenzene}$',
          '$\\mathrm{CH_2=CH\\text{-}C\\equiv CH}$'
        ],
        answer: 0,
        product: '$\\mathrm{C_6H_6}$',
        hint: 'Three molecules of ethyne undergo cyclic trimerization when passed through a red-hot iron tube at $873\\;\\mathrm{K}$ to form benzene.'
      },
      {
        reagent: '$\\mathrm{CH_3Cl,\\;anhyd.\\;AlCl_3}$',
        ask: 'Identify intermediate (C):',
        options: [
          '$\\mathrm{C_6H_5Cl}$ (Chlorobenzene)',
          '$\\mathrm{C_6H_5CH_3}$ (Toluene)',
          '$\\mathrm{C_6H_5CH_2Cl}$ (Benzyl chloride)',
          '$\\mathrm{C_6H_5COCH_3}$ (Acetophenone)'
        ],
        answer: 1,
        product: '$\\mathrm{C_6H_5CH_3}$',
        hint: 'Friedel-Crafts methylation of benzene introduces a methyl group to give toluene.'
      },
      {
        reagent: '$\\mathrm{(i)\\;KMnO_4 / KOH,\\;\\Delta;\\;\\;(ii)\\;H_3O^+}$',
        ask: 'Identify final product (D):',
        options: [
          '$\\mathrm{C_6H_5CHO}$ (Benzaldehyde)',
          '$\\mathrm{C_6H_5OH}$ (Phenol)',
          '$\\mathrm{C_6H_5COOH}$ (Benzoic acid)',
          '$\\mathrm{C_6H_5CH_2OH}$ (Benzyl alcohol)'
        ],
        answer: 2,
        product: '$\\mathrm{C_6H_5COOH}$',
        hint: 'Hot alkaline permanganate oxidizes the methyl side chain completely to carboxylate, giving benzoic acid on acidification.'
      }
    ]
  },
  {
    id: 'chain-27',
    title: 'Propene → Peroxide Effect → Wurtz Coupling → Aromatization',
    category: 'Hydrocarbons',
    chapterId: 'chem-hydrocarbons',
    difficulty: 'Moderate',
    startCompound: '$\\mathrm{CH_3CH=CH_2}$ (Propene)',
    steps: [
      {
        reagent: '$\\mathrm{HBr,\\;(C_6H_5CO)_2O_2\\;(peroxide)}$',
        ask: 'Identify intermediate (A) (Kharasch effect):',
        options: [
          '$\\mathrm{CH_3CH(Br)CH_3}$ (2-Bromopropane)',
          '$\\mathrm{CH_3CH_2CH_2Br}$ (1-Bromopropane)',
          '$\\mathrm{BrCH_2CH=CH_2}$ (Allyl bromide)',
          '$\\mathrm{CH_3CH(Br)CH_2Br}$'
        ],
        answer: 1,
        product: '$\\mathrm{CH_3CH_2CH_2Br}$',
        hint: 'In the presence of organic peroxide, $\\mathrm{HBr}$ adds via a free-radical mechanism through the more stable $2^\\circ$ radical, giving anti-Markovnikov 1-bromopropane.'
      },
      {
        reagent: '$\\mathrm{Na,\\;dry\\;ether}$',
        ask: 'Identify intermediate (B) (Wurtz reaction):',
        options: [
          '$\\mathrm{CH_3CH_2CH_3}$ (Propane)',
          '$\\mathrm{(CH_3)_2CHCH(CH_3)_2}$ (2,3-Dimethylbutane)',
          '$\\mathrm{CH_3(CH_2)_4CH_3}$ (n-Hexane)',
          '$\\mathrm{CH_3CH_2CH=CHCH_2CH_3}$ (Hex-3-ene)'
        ],
        answer: 2,
        product: '$\\mathrm{CH_3(CH_2)_4CH_3}$',
        hint: 'Wurtz coupling joins two n-propyl radicals from 1-bromopropane to double the carbon chain into symmetrical n-hexane (6C).'
      },
      {
        reagent: '$\\mathrm{Cr_2O_3 / Al_2O_3,\\;773\\;K,\\;10\\text{--}20\\;atm}$',
        ask: 'Identify final product (C) (Aromatization):',
        options: [
          '$\\text{Cyclohexane}$',
          '$\\mathrm{CH_3CH_2CH=CHCH_2CH_3}$',
          '$\\mathrm{C_6H_5CH_3}$ (Toluene)',
          '$\\mathrm{C_6H_6}$ (Benzene)'
        ],
        answer: 3,
        product: '$\\mathrm{C_6H_6}$',
        hint: 'Heating n-hexane over $\\mathrm{Cr_2O_3/Al_2O_3}$ (or $\\mathrm{V_2O_5/Mo_2O_3}$) at $773\\;\\mathrm{K}$ causes cyclization and dehydrogenation (reforming) to benzene.'
      }
    ]
  },
  {
    id: 'chain-28',
    title: '1-Bromobutane → Double-Bond Shift (But-1-ene → But-2-ene) → Ozonolysis',
    category: 'Hydrocarbons',
    chapterId: 'chem-hydrocarbons',
    difficulty: 'Moderate',
    startCompound: '$\\mathrm{CH_3CH_2CH_2CH_2Br}$ (1-Bromobutane)',
    steps: [
      {
        reagent: '$\\mathrm{alc.\\;KOH,\\;\\Delta}$',
        ask: 'Identify intermediate (A):',
        options: [
          '$\\mathrm{CH_3CH_2CH=CH_2}$ (But-1-ene)',
          '$\\mathrm{CH_3CH_2CH_2CH_2OH}$ (Butan-1-ol)',
          '$\\mathrm{CH_3CH=CHCH_3}$ (But-2-ene)',
          '$\\mathrm{CH_3CH_2C\\equiv CH}$ (But-1-yne)'
        ],
        answer: 0,
        product: '$\\mathrm{CH_3CH_2CH=CH_2}$',
        hint: 'Dehydrohalogenation of 1-bromobutane can only remove a $\\beta$-hydrogen from C-2, yielding terminal but-1-ene.'
      },
      {
        reagent: '$\\mathrm{HBr\\;(no\\;peroxide)}$',
        ask: 'Identify intermediate (B):',
        options: [
          '$\\mathrm{CH_3CH_2CH_2CH_2Br}$ (1-Bromobutane)',
          '$\\mathrm{CH_3CH_2CH(Br)CH_3}$ (2-Bromobutane)',
          '$\\mathrm{(CH_3)_3CBr}$ (tert-Butyl bromide)',
          '$\\mathrm{CH_3CH(Br)CH(Br)CH_3}$'
        ],
        answer: 1,
        product: '$\\mathrm{CH_3CH_2CH(Br)CH_3}$',
        hint: 'Without peroxide, ionic Markovnikov addition proceeds via the $2^\\circ$ butyl carbocation to form 2-bromobutane.'
      },
      {
        reagent: '$\\mathrm{alc.\\;KOH,\\;\\Delta}$',
        ask: 'Identify major intermediate (C):',
        options: [
          '$\\mathrm{CH_3CH_2CH=CH_2}$ (But-1-ene)',
          '$\\mathrm{CH_3CH_2CH(OH)CH_3}$ (Butan-2-ol)',
          '$\\mathrm{CH_3CH=CHCH_3}$ (But-2-ene)',
          '$\\mathrm{CH_3C\\equiv CCH_3}$ (But-2-yne)'
        ],
        answer: 2,
        product: '$\\mathrm{CH_3CH=CHCH_3}$',
        hint: 'E2 elimination of 2-bromobutane with $\\mathrm{alc.\\;KOH}$ obeys Saytzeff rule, giving the more substituted internal alkene (but-2-ene) as major product.'
      },
      {
        reagent: '$\\mathrm{(i)\\;O_3;\\;\\;(ii)\\;Zn / H_2O}$',
        ask: 'Identify final product (D):',
        options: [
          '$\\mathrm{HCHO + CH_3CH_2CHO}$',
          '$\\mathrm{CH_3COOH}$ (Ethanoic acid)',
          '$\\mathrm{CH_3COCH_3 + HCHO}$',
          '$\\mathrm{CH_3CHO}$ (Ethanal, 2 moles)'
        ],
        answer: 3,
        product: '$\\mathrm{CH_3CHO}$',
        hint: 'Reductive ozonolysis symmetrically cleaves but-2-ene into 2 equivalents of ethanal.'
      }
    ]
  },
  {
    id: 'chain-29',
    title: 'Sodium Acetate → Kolbe Electrolysis → Chlorination → Wurtz',
    category: 'Hydrocarbons',
    chapterId: 'chem-hydrocarbons',
    difficulty: 'Easy',
    startCompound: '$\\mathrm{CH_3COONa}$ (Sodium ethanoate)',
    steps: [
      {
        reagent: '$\\mathrm{Electrolysis\\;of\\;aq.\\;solution}$',
        ask: 'Identify hydrocarbon (A) formed at the anode:',
        options: [
          '$\\mathrm{CH_4}$ (Methane)',
          '$\\mathrm{CH_3\\text{-}CH_3}$ (Ethane)',
          '$\\mathrm{CH_2=CH_2}$ (Ethene)',
          '$\\mathrm{HC\\equiv CH}$ (Ethyne)'
        ],
        answer: 1,
        product: '$\\mathrm{CH_3\\text{-}CH_3}$',
        hint: 'In Kolbe electrolysis, acetate ions oxidize at the anode, decarboxylate to $\\cdot\\mathrm{CH_3}$ radicals, and dimerize to ethane (along with $\\mathrm{CO_2}$).'
      },
      {
        reagent: '$\\mathrm{Cl_2\\;(1\\;equiv.),\\;h\\nu}$',
        ask: 'Identify intermediate (B):',
        options: [
          '$\\mathrm{CH_3CH_2Cl}$ (Chloroethane)',
          '$\\mathrm{CH_2Cl\\text{-}CH_2Cl}$',
          '$\\mathrm{CH_3CHCl_2}$',
          '$\\mathrm{CH_3Cl}$ (Chloromethane)'
        ],
        answer: 0,
        product: '$\\mathrm{CH_3CH_2Cl}$',
        hint: 'Free-radical monochlorination of ethane replaces one hydrogen atom to produce chloroethane.'
      },
      {
        reagent: '$\\mathrm{Na,\\;dry\\;ether}$',
        ask: 'Identify final product (C):',
        options: [
          '$\\mathrm{CH_2=CH_2}$ (Ethene)',
          '$\\mathrm{(CH_3)_3CH}$ (Isobutane)',
          '$\\mathrm{CH_3CH_2CH_2CH_3}$ (n-Butane)',
          '$\\mathrm{CH_3CH_2OCH_2CH_3}$'
        ],
        answer: 2,
        product: '$\\mathrm{CH_3CH_2CH_2CH_3}$',
        hint: 'Wurtz reaction couples two ethyl units from chloroethane to build symmetrical n-butane.'
      }
    ]
  },

  // ==================== HALOALKANES & GRIGNARD ====================
  {
    id: 'chain-30',
    title: 'Ethanol → PBr3 → Grignard + HCHO → 1C Step-Up Acid',
    category: 'Haloalkanes & Grignard',
    chapterId: 'chem-haloalkanes',
    difficulty: 'Easy',
    startCompound: '$\\mathrm{CH_3CH_2OH}$ (Ethanol)',
    steps: [
      {
        reagent: '$\\mathrm{PBr_3}$',
        ask: 'Identify intermediate (A):',
        options: [
          '$\\mathrm{CH_3CH_2Br}$ (Bromoethane)',
          '$\\mathrm{CH_2=CH_2}$ (Ethene)',
          '$\\mathrm{CH_3CHBr_2}$',
          '$\\mathrm{CH_3CH_2OPBr_2}$'
        ],
        answer: 0,
        product: '$\\mathrm{CH_3CH_2Br}$',
        hint: 'Phosphorus tribromide cleanly replaces the $-\\mathrm{OH}$ group of primary alcohols with $-\\mathrm{Br}$ (forming $\\mathrm{H_3PO_3}$ byproduct).'
      },
      {
        reagent: '$\\mathrm{Mg,\\;dry\\;ether}$',
        ask: 'Identify intermediate (B):',
        options: [
          '$\\mathrm{CH_3CH_2CH_2CH_3}$ (n-Butane)',
          '$\\mathrm{CH_3CH_2MgBr}$ (Ethylmagnesium bromide)',
          '$\\mathrm{CH_3CH_3}$ (Ethane)',
          '$\\mathrm{CH_3CH_2OMgBr}$'
        ],
        answer: 1,
        product: '$\\mathrm{CH_3CH_2MgBr}$',
        hint: 'Magnesium inserts into the $\\mathrm{C\\text{--}Br}$ bond in strictly anhydrous ether to form a nucleophilic Grignard reagent.'
      },
      {
        reagent: '$\\mathrm{(i)\\;HCHO,\\;dry\\;ether;\\;\\;(ii)\\;H_3O^+}$',
        ask: 'Identify intermediate (C):',
        options: [
          '$\\mathrm{CH_3CH(OH)CH_3}$ (Propan-2-ol)',
          '$\\mathrm{CH_3CH_2CHO}$ (Propanal)',
          '$\\mathrm{CH_3CH_2CH_2OH}$ (Propan-1-ol)',
          '$\\mathrm{CH_3CH_2OH}$ (Ethanol)'
        ],
        answer: 2,
        product: '$\\mathrm{CH_3CH_2CH_2OH}$',
        hint: 'Reaction of any Grignard reagent ($\\mathrm{RMgX}$) with methanal ($\\mathrm{HCHO}$) always gives a $1^\\circ$ alcohol with one extra carbon ($\\mathrm{RCH_2OH}$).'
      },
      {
        reagent: '$\\mathrm{KMnO_4 / H^+,\\;\\Delta}$',
        ask: 'Identify final product (D):',
        options: [
          '$\\mathrm{CH_3CH_2CHO}$ (Propanal)',
          '$\\mathrm{CH_3COOH}$ (Ethanoic acid)',
          '$\\mathrm{CH_3COCH_3}$ (Propanone)',
          '$\\mathrm{CH_3CH_2COOH}$ (Propanoic acid)'
        ],
        answer: 3,
        product: '$\\mathrm{CH_3CH_2COOH}$',
        hint: 'Strong acidic permanganate oxidizes the primary alcohol propan-1-ol all the way to propanoic acid.'
      }
    ]
  },
  {
    id: 'chain-31',
    title: 'Bromoethane → Grignard + Acetone → 3° Alcohol → Cu / 573 K Trap',
    category: 'Haloalkanes & Grignard',
    chapterId: 'chem-haloalkanes',
    difficulty: 'Easy',
    startCompound: '$\\mathrm{CH_3CH_2Br}$ (Bromoethane)',
    steps: [
      {
        reagent: '$\\mathrm{Mg,\\;dry\\;ether}$',
        ask: 'Identify intermediate (A):',
        options: [
          '$\\mathrm{CH_3CH_3}$ (Ethane)',
          '$\\mathrm{CH_2=CH_2}$ (Ethene)',
          '$\\mathrm{CH_3CH_2MgBr}$ (Ethylmagnesium bromide)',
          '$\\mathrm{CH_3CH_2CH_2CH_3}$ (n-Butane)'
        ],
        answer: 2,
        product: '$\\mathrm{CH_3CH_2MgBr}$',
        hint: 'Bromoethane reacts with magnesium turnings in dry ether to give ethylmagnesium bromide.'
      },
      {
        reagent: '$\\mathrm{(i)\\;CH_3COCH_3;\\;\\;(ii)\\;H_3O^+}$',
        ask: 'Identify intermediate (B):',
        options: [
          '$\\mathrm{(CH_3)_2C(OH)CH_2CH_3}$ (2-Methylbutan-2-ol)',
          '$\\mathrm{CH_3CH_2CH(OH)CH_2CH_3}$ (Pentan-3-ol)',
          '$\\mathrm{CH_3CH_2CH_2CH(OH)CH_3}$ (Pentan-2-ol)',
          '$\\mathrm{(CH_3)_3COH}$ (2-Methylpropan-2-ol)'
        ],
        answer: 0,
        product: '$\\mathrm{(CH_3)_2C(OH)CH_2CH_3}$',
        hint: 'Grignard addition to a ketone (acetone, 3C) plus ethyl (2C) builds a 5-carbon tertiary alcohol: 2-methylbutan-2-ol.'
      },
      {
        reagent: '$\\mathrm{Cu,\\;573\\;K}$',
        ask: 'Identify major final product (C):',
        options: [
          '$\\mathrm{(CH_3)_2CHCOCH_3}$',
          '$\\mathrm{(CH_3)_2C=CHCH_3}$ (2-Methylbut-2-ene)',
          '$\\mathrm{CH_2=C(CH_3)CH_2CH_3}$ (2-Methylbut-1-ene)',
          '$\\mathrm{CH_3CH_2CH=CHCH_3}$ (Pent-2-ene)'
        ],
        answer: 1,
        product: '$\\mathrm{(CH_3)_2C=CHCH_3}$',
        hint: 'NCERT trap: lacking an $\\alpha$-hydrogen, $3^\\circ$ alcohols undergo dehydration (not dehydrogenation) over $\\mathrm{Cu}$ at $573\\;\\mathrm{K}$ to the Saytzeff alkene.'
      }
    ]
  },
  {
    id: 'chain-32',
    title: 'Bromobenzene → Grignard Carbonation → Benzoic Acid → Benzamide',
    category: 'Haloalkanes & Grignard',
    chapterId: 'chem-haloalkanes',
    difficulty: 'Easy',
    startCompound: '$\\mathrm{C_6H_5Br}$ (Bromobenzene)',
    steps: [
      {
        reagent: '$\\mathrm{Mg,\\;dry\\;ether}$',
        ask: 'Identify intermediate (A):',
        options: [
          '$\\mathrm{C_6H_5\\text{-}C_6H_5}$ (Biphenyl)',
          '$\\mathrm{C_6H_6}$ (Benzene)',
          '$\\mathrm{C_6H_5OMgBr}$',
          '$\\mathrm{C_6H_5MgBr}$ (Phenylmagnesium bromide)'
        ],
        answer: 3,
        product: '$\\mathrm{C_6H_5MgBr}$',
        hint: 'Bromobenzene forms an aryl Grignard reagent cleanly with magnesium in dry ether.'
      },
      {
        reagent: '$\\mathrm{(i)\\;CO_2\\;(dry\\;ice);\\;\\;(ii)\\;H_3O^+}$',
        ask: 'Identify intermediate (B):',
        options: [
          '$\\mathrm{C_6H_5COOH}$ (Benzoic acid)',
          '$\\mathrm{C_6H_5CHO}$ (Benzaldehyde)',
          '$\\mathrm{C_6H_5COC_6H_5}$ (Benzophenone)',
          '$\\mathrm{C_6H_5OH}$ (Phenol)'
        ],
        answer: 0,
        product: '$\\mathrm{C_6H_5COOH}$',
        hint: 'Nucleophilic attack of phenylmagnesium bromide on solid $\\mathrm{CO_2}$ followed by acidic hydrolysis adds one carboxyl carbon to give benzoic acid.'
      },
      {
        reagent: '$\\mathrm{SOCl_2}$',
        ask: 'Identify intermediate (C):',
        options: [
          '$\\mathrm{C_6H_5Cl}$ (Chlorobenzene)',
          '$\\mathrm{C_6H_5COCl}$ (Benzoyl chloride)',
          '$\\mathrm{C_6H_5CH_2Cl}$ (Benzyl chloride)',
          '$\\mathrm{(C_6H_5CO)_2O}$ (Benzoic anhydride)'
        ],
        answer: 1,
        product: '$\\mathrm{C_6H_5COCl}$',
        hint: 'Thionyl chloride converts benzoic acid into reactive benzoyl chloride with gaseous byproducts.'
      },
      {
        reagent: '$\\mathrm{NH_3\\;(excess)}$',
        ask: 'Identify final product (D):',
        options: [
          '$\\mathrm{C_6H_5NH_2}$ (Aniline)',
          '$\\mathrm{C_6H_5CN}$ (Benzonitrile)',
          '$\\mathrm{C_6H_5CONH_2}$ (Benzamide)',
          '$\\mathrm{C_6H_5CH_2NH_2}$ (Benzylamine)'
        ],
        answer: 2,
        product: '$\\mathrm{C_6H_5CONH_2}$',
        hint: 'Nucleophilic acyl substitution of benzoyl chloride with ammonia rapidly produces benzamide.'
      }
    ]
  },
  {
    id: 'chain-33',
    title: 'Ethanol → Darzens → Finkelstein → Ambident AgCN Trap',
    category: 'Haloalkanes & Grignard',
    chapterId: 'chem-haloalkanes',
    difficulty: 'Moderate',
    startCompound: '$\\mathrm{CH_3CH_2OH}$ (Ethanol)',
    steps: [
      {
        reagent: '$\\mathrm{SOCl_2,\\;Pyridine}$',
        ask: 'Identify intermediate (A) (Darzens process):',
        options: [
          '$\\mathrm{CH_3CH_2Cl}$ (Chloroethane)',
          '$\\mathrm{CH_3COCl}$ (Ethanoyl chloride)',
          '$\\mathrm{CH_2=CH_2}$ (Ethene)',
          '$\\mathrm{CH_3CHCl_2}$'
        ],
        answer: 0,
        product: '$\\mathrm{CH_3CH_2Cl}$',
        hint: 'Thionyl chloride is the best laboratory reagent for preparing pure alkyl chlorides because $\\mathrm{SO_2}$ and $\\mathrm{HCl}$ escape as gases.'
      },
      {
        reagent: '$\\mathrm{NaI\\;in\\;dry\\;acetone}$',
        ask: 'Identify intermediate (B) (Finkelstein):',
        options: [
          '$\\mathrm{CH_3CH_2OCH_3}$',
          '$\\mathrm{CH_3CH_2I}$ (Iodoethane)',
          '$\\mathrm{CH_3CH_2COCH_3}$',
          '$\\mathrm{CHI_3}$ (Iodoform)'
        ],
        answer: 1,
        product: '$\\mathrm{CH_3CH_2I}$',
        hint: 'Finkelstein halogen exchange drives forward by Le Chatelier principle because $\\mathrm{NaCl}$ precipitates out of dry acetone while $\\mathrm{NaI}$ stays dissolved.'
      },
      {
        reagent: '$\\mathrm{AgCN,\\;EtOH / H_2O}$',
        ask: 'Identify major final product (C):',
        options: [
          '$\\mathrm{CH_3CH_2CN}$ (Propanenitrile)',
          '$\\mathrm{CH_3CH_2NH_2}$ (Ethanamine)',
          '$\\mathrm{CH_3CH_2ONO}$ (Ethyl nitrite)',
          '$\\mathrm{CH_3CH_2NC}$ (Ethyl isocyanide)'
        ],
        answer: 3,
        product: '$\\mathrm{CH_3CH_2NC}$',
        hint: '$\\mathrm{AgCN}$ is predominantly covalent, so carbon is tied to Ag and nitrogen donates its lone pair to form ethyl isocyanide (unlike ionic $\\mathrm{KCN}$, which gives nitrile).'
      }
    ]
  },
  {
    id: 'chain-34',
    title: 'Propan-2-ol → Anti-Markovnikov Bromide → Swarts Fluorination',
    category: 'Haloalkanes & Grignard',
    chapterId: 'chem-haloalkanes',
    difficulty: 'Moderate',
    startCompound: '$\\mathrm{CH_3CH(OH)CH_3}$ (Propan-2-ol)',
    steps: [
      {
        reagent: '$\\mathrm{conc.\\;H_2SO_4,\\;443\\;K}$',
        ask: 'Identify intermediate (A):',
        options: [
          '$\\mathrm{CH_3COCH_3}$ (Propanone)',
          '$\\mathrm{CH_3CH=CH_2}$ (Propene)',
          '$\\mathrm{(CH_3)_2CHOCH(CH_3)_2}$',
          '$\\mathrm{CH_3CH_2CHO}$ (Propanal)'
        ],
        answer: 1,
        product: '$\\mathrm{CH_3CH=CH_2}$',
        hint: 'Heating propan-2-ol with concentrated $\\mathrm{H_2SO_4}$ at $443\\;\\mathrm{K}$ causes intramolecular dehydration to propene.'
      },
      {
        reagent: '$\\mathrm{HBr,\\;(C_6H_5CO)_2O_2}$',
        ask: 'Identify intermediate (B):',
        options: [
          '$\\mathrm{CH_3CH(Br)CH_3}$ (2-Bromopropane)',
          '$\\mathrm{CH_3CH(Br)CH_2Br}$',
          '$\\mathrm{CH_3CH_2CH_2Br}$ (1-Bromopropane)',
          '$\\mathrm{BrCH_2CH=CH_2}$'
        ],
        answer: 2,
        product: '$\\mathrm{CH_3CH_2CH_2Br}$',
        hint: 'Peroxide reverses the regioselectivity of $\\mathrm{HBr}$ addition, moving the functional group from C-2 to terminal C-1 (1-bromopropane).'
      },
      {
        reagent: '$\\mathrm{AgF\\;(or\\;Hg_2F_2)}$',
        ask: 'Identify final product (C) (Swarts reaction):',
        options: [
          '$\\mathrm{CH_3CH_2CH_2F}$ (1-Fluoropropane)',
          '$\\mathrm{CH_3CH(F)CH_3}$ (2-Fluoropropane)',
          '$\\mathrm{CH_3CH=CH_2}$ (Propene)',
          '$\\mathrm{CH_3CH_2CH_2OH}$ (Propan-1-ol)'
        ],
        answer: 0,
        product: '$\\mathrm{CH_3CH_2CH_2F}$',
        hint: 'Swarts reaction uses metallic fluorides ($\\mathrm{AgF,\\;Hg_2F_2,\\;CoF_2,\\;SbF_3}$) to cleanly synthesize alkyl fluorides by halogen exchange.'
      }
    ]
  },
  {
    id: 'chain-35',
    title: 'Bromobenzene → Wurtz-Fittig → Benzylic NBS → Phenylacetic Acid',
    category: 'Haloalkanes & Grignard',
    chapterId: 'chem-haloalkanes',
    difficulty: 'Moderate',
    startCompound: '$\\mathrm{C_6H_5Br}$ (Bromobenzene)',
    steps: [
      {
        reagent: '$\\mathrm{CH_3Br,\\;2\\,Na,\\;dry\\;ether}$',
        ask: 'Identify major cross-coupled intermediate (A) (Wurtz-Fittig):',
        options: [
          '$\\mathrm{C_6H_5CH_2CH_3}$ (Ethylbenzene)',
          '$\\mathrm{C_6H_5\\text{-}C_6H_5}$ (Biphenyl)',
          '$\\mathrm{C_6H_5CH_3}$ (Toluene)',
          '$\\mathrm{C_6H_6}$ (Benzene)'
        ],
        answer: 2,
        product: '$\\mathrm{C_6H_5CH_3}$',
        hint: 'Wurtz-Fittig reaction couples an aryl halide with an alkyl halide using sodium in dry ether to form an alkylarene (toluene).'
      },
      {
        reagent: '$\\mathrm{NBS,\\;CCl_4,\\;h\\nu}$',
        ask: 'Identify intermediate (B):',
        options: [
          '$\\text{4-Bromotoluene}$',
          '$\\text{2-Bromotoluene}$',
          '$\\mathrm{C_6H_5CHBr_2}$',
          '$\\mathrm{C_6H_5CH_2Br}$ (Benzyl bromide)'
        ],
        answer: 3,
        product: '$\\mathrm{C_6H_5CH_2Br}$',
        hint: 'N-Bromosuccinimide (NBS) under light maintains a low concentration of $\\mathrm{Br_2}$ for selective free-radical substitution at the resonance-stabilized benzylic position.'
      },
      {
        reagent: '$\\mathrm{alc.\\;KCN,\\;\\Delta}$',
        ask: 'Identify intermediate (C):',
        options: [
          '$\\mathrm{C_6H_5CH_2CN}$ (2-Phenylethanenitrile)',
          '$\\mathrm{C_6H_5CH_2NC}$ (Benzyl isocyanide)',
          '$\\mathrm{C_6H_5CN}$ (Benzonitrile)',
          '$\\mathrm{C_6H_5CH_2OH}$ (Benzyl alcohol)'
        ],
        answer: 0,
        product: '$\\mathrm{C_6H_5CH_2CN}$',
        hint: 'Ionic $\\mathrm{KCN}$ displaces bromide via $\\mathrm{S_N2}$ through carbon, forming benzyl cyanide (2-phenylethanenitrile).'
      },
      {
        reagent: '$\\mathrm{H_3O^+,\\;\\Delta}$',
        ask: 'Identify final product (D):',
        options: [
          '$\\mathrm{C_6H_5COOH}$ (Benzoic acid)',
          '$\\mathrm{C_6H_5CH_2COOH}$ (2-Phenylethanoic acid)',
          '$\\mathrm{C_6H_5CH_2CONH_2}$ (2-Phenylethanamide)',
          '$\\mathrm{C_6H_5CH_2CH_2NH_2}$'
        ],
        answer: 1,
        product: '$\\mathrm{C_6H_5CH_2COOH}$',
        hint: 'Complete acidic hydrolysis of the nitrile group converts $-\\mathrm{CN}$ to $-\\mathrm{COOH}$ while preserving the benzylic $-\\mathrm{CH_2}-$, yielding phenylacetic acid.'
      }
    ]
  },

  // ==================== AMINES & ACIDS ====================
  {
    id: 'chain-36',
    title: 'Bromoethane → 1C Step-Up Amine → Carbylamine Test',
    category: 'Amines & Acids',
    chapterId: 'chem-amines',
    difficulty: 'Easy',
    startCompound: '$\\mathrm{CH_3CH_2Br}$ (Bromoethane)',
    steps: [
      {
        reagent: '$\\mathrm{alc.\\;KCN}$',
        ask: 'Identify intermediate (A):',
        options: [
          '$\\mathrm{CH_3CH_2NC}$ (Ethyl isocyanide)',
          '$\\mathrm{CH_3CH_2CN}$ (Propanenitrile)',
          '$\\mathrm{CH_3CN}$ (Ethanenitrile)',
          '$\\mathrm{CH_2=CH_2}$ (Ethene)'
        ],
        answer: 1,
        product: '$\\mathrm{CH_3CH_2CN}$',
        hint: 'Nucleophilic substitution with $\\mathrm{KCN}$ steps up the carbon chain by one carbon (2C → 3C) to propanenitrile.'
      },
      {
        reagent: '$\\mathrm{(i)\\;LiAlH_4,\\;dry\\;ether;\\;\\;(ii)\\;H_2O}$',
        ask: 'Identify intermediate (B):',
        options: [
          '$\\mathrm{CH_3CH_2NH_2}$ (Ethanamine)',
          '$\\mathrm{CH_3CH_2CHO}$ (Propanal)',
          '$\\mathrm{CH_3CH_2CH_2NH_2}$ (Propan-1-amine)',
          '$\\mathrm{CH_3CH_2CONH_2}$ (Propanamide)'
        ],
        answer: 2,
        product: '$\\mathrm{CH_3CH_2CH_2NH_2}$',
        hint: 'Complete reduction of propanenitrile with $\\mathrm{LiAlH_4}$ (or $\\mathrm{Na/C_2H_5OH}$, Mendius) retains all 3 carbons, forming propan-1-amine.'
      },
      {
        reagent: '$\\mathrm{CHCl_3 + alc.\\;KOH,\\;\\Delta}$',
        ask: 'Identify foul-smelling final product (C) (Carbylamine):',
        options: [
          '$\\mathrm{CH_3CH_2CH_2CN}$ (Butanenitrile)',
          '$\\mathrm{CH_3CH_2CH_2OH}$ (Propan-1-ol)',
          '$\\mathrm{CH_3CH_2NC}$ (Ethyl isocyanide)',
          '$\\mathrm{CH_3CH_2CH_2NC}$ (Propyl isocyanide)'
        ],
        answer: 3,
        product: '$\\mathrm{CH_3CH_2CH_2NC}$',
        hint: 'Only primary ($1^\\circ$) aliphatic and aromatic amines give the carbylamine test with $\\mathrm{CHCl_3/KOH}$, yielding foul-smelling isocyanides.'
      }
    ]
  },
  {
    id: 'chain-37',
    title: 'Propanoic Acid → Hoffmann Step-Down → Ethanamine → Ester',
    category: 'Amines & Acids',
    chapterId: 'chem-amines',
    difficulty: 'Moderate',
    startCompound: '$\\mathrm{CH_3CH_2COOH}$ (Propanoic acid)',
    steps: [
      {
        reagent: '$\\mathrm{(i)\\;NH_3;\\;\\;(ii)\\;\\Delta}$',
        ask: 'Identify intermediate (A):',
        options: [
          '$\\mathrm{CH_3CH_2CONH_2}$ (Propanamide)',
          '$\\mathrm{CH_3CH_2CH_2NH_2}$ (Propan-1-amine)',
          '$\\mathrm{CH_3CH_2CN}$ (Propanenitrile)',
          '$\\mathrm{CH_3CH(NH_2)COOH}$ (Alanine)'
        ],
        answer: 0,
        product: '$\\mathrm{CH_3CH_2CONH_2}$',
        hint: 'Ammonia forms ammonium propanoate, which loses water on strong heating to yield propanamide.'
      },
      {
        reagent: '$\\mathrm{Br_2 + 4\\,NaOH\\;(aq.)}$',
        ask: 'Identify intermediate (B) (Hoffmann bromamide):',
        options: [
          '$\\mathrm{CH_3CH_2CH_2NH_2}$ (Propan-1-amine)',
          '$\\mathrm{CH_3CH_2NH_2}$ (Ethanamine)',
          '$\\mathrm{CH_3NH_2}$ (Methanamine)',
          '$\\mathrm{CH_3CH(Br)CONH_2}$'
        ],
        answer: 1,
        product: '$\\mathrm{CH_3CH_2NH_2}$',
        hint: 'Hoffmann bromamide degradation removes the carbonyl carbon as $\\mathrm{Na_2CO_3}$, stepping down the chain by 1 carbon (3C → 2C, ethanamine).'
      },
      {
        reagent: '$\\mathrm{NaNO_2 + HCl\\;(273\\text{--}278\\;K),\\;then\\;H_2O}$',
        ask: 'Identify intermediate (C):',
        options: [
          '$\\mathrm{CH_3CH_2N_2^+Cl^-}$ (stable salt)',
          '$\\mathrm{CH_3CHO}$ (Ethanal)',
          '$\\mathrm{CH_3CH_2OH}$ (Ethanol)',
          '$\\mathrm{CH_3COOH}$ (Ethanoic acid)'
        ],
        answer: 2,
        product: '$\\mathrm{CH_3CH_2OH}$',
        hint: 'Unlike aromatic diazonium salts, aliphatic diazonium salts are unstable even at $0^\\circ\\mathrm{C}$ and decompose quantitatively with water to release $\\mathrm{N_2}$ and form ethanol.'
      },
      {
        reagent: '$\\mathrm{CH_3COOH,\\;conc.\\;H_2SO_4,\\;\\Delta}$',
        ask: 'Identify final product (D):',
        options: [
          '$\\mathrm{CH_3CH_2OCH_2CH_3}$ (Ethoxyethane)',
          '$\\mathrm{CH_3CH_2COOCH_3}$ (Methyl propanoate)',
          '$\\mathrm{CH_3COCH_2CH_3}$ (Butan-2-one)',
          '$\\mathrm{CH_3COOCH_2CH_3}$ (Ethyl ethanoate)'
        ],
        answer: 3,
        product: '$\\mathrm{CH_3COOCH_2CH_3}$',
        hint: 'Acid-catalyzed Fischer esterification of ethanol with ethanoic acid produces the fruity-smelling ester ethyl ethanoate.'
      }
    ]
  },
  {
    id: 'chain-38',
    title: 'Phthalimide → Gabriel Synthesis → Pure 1° Amine → Hinsberg Test',
    category: 'Amines & Acids',
    chapterId: 'chem-amines',
    difficulty: 'Moderate',
    startCompound: '$\\text{Phthalimide}$',
    steps: [
      {
        reagent: '$\\mathrm{alc.\\;KOH}$',
        ask: 'Identify intermediate (A):',
        options: [
          '$\\text{Potassium phthalate}$',
          '$\\text{Potassium phthalimide}$',
          '$\\text{Phthalamide}$',
          '$\\text{Anthranilic acid}$'
        ],
        answer: 1,
        product: '$\\text{Potassium phthalimide}$',
        hint: 'The imide $\\mathrm{N\\text{--}H}$ proton is acidic due to two flanking carbonyl groups; $\\mathrm{alc.\\;KOH}$ cleanly forms nucleophilic potassium phthalimide.'
      },
      {
        reagent: '$\\mathrm{CH_3CH_2Br}$',
        ask: 'Identify intermediate (B):',
        options: [
          '$\\text{N-Ethylphthalimide}$',
          '$\\text{Ethyl phthalate}$',
          '$\\mathrm{CH_3CH_2NH_2}$ (Ethanamine)',
          '$\\text{Phthalic anhydride}$'
        ],
        answer: 0,
        product: '$\\text{N-Ethylphthalimide}$',
        hint: 'Potassium phthalimide undergoes $\\mathrm{S_N2}$ alkylation with $1^\\circ$ bromoethane (note: aryl halides do not react, so aniline cannot be synthesized via Gabriel).'
      },
      {
        reagent: '$\\mathrm{aq.\\;NaOH,\\;\\Delta}$',
        ask: 'Identify amine intermediate (C):',
        options: [
          '$\\mathrm{(CH_3CH_2)_2NH}$ (Diethylamine)',
          '$\\mathrm{CH_3CH_2OH}$ (Ethanol)',
          '$\\mathrm{CH_3CH_2NH_2}$ (Ethanamine)',
          '$\\mathrm{C_6H_5NH_2}$ (Aniline)'
        ],
        answer: 2,
        product: '$\\mathrm{CH_3CH_2NH_2}$',
        hint: 'Alkaline hydrolysis cleaves N-ethylphthalimide to yield pure primary ethanamine free of $2^\\circ$ or $3^\\circ$ amine contamination.'
      },
      {
        reagent: '$\\mathrm{C_6H_5SO_2Cl}$ (Hinsberg reagent)',
        ask: 'Identify final product (D):',
        options: [
          '$\\mathrm{C_6H_5SO_2N(CH_2CH_3)_2}$ (alkali-insoluble)',
          '$\\text{No reaction}$',
          '$\\mathrm{C_6H_5NHSO_2CH_2CH_3}$',
          '$\\mathrm{C_6H_5SO_2NHCH_2CH_3}$ (alkali-soluble)'
        ],
        answer: 3,
        product: '$\\mathrm{C_6H_5SO_2NHCH_2CH_3}$',
        hint: 'Primary amines react with benzenesulphonyl chloride to give N-alkylbenzenesulphonamide, whose remaining acidic $\\mathrm{N\\text{--}H}$ proton dissolves in $\\mathrm{aq.\\;KOH}$.'
      }
    ]
  },
  {
    id: 'chain-39',
    title: 'Propanoic Acid → HVZ Reaction → Alanine → Lactic Acid',
    category: 'Amines & Acids',
    chapterId: 'chem-carbonyls',
    difficulty: 'Hard',
    startCompound: '$\\mathrm{CH_3CH_2COOH}$ (Propanoic acid)',
    steps: [
      {
        reagent: '$\\mathrm{(i)\\;Br_2,\\;red\\;P;\\;\\;(ii)\\;H_2O}$',
        ask: 'Identify intermediate (A) (HVZ reaction):',
        options: [
          '$\\mathrm{CH_3CH_2COBr}$ (Propanoyl bromide)',
          '$\\mathrm{BrCH_2CH_2COOH}$ (3-Bromopropanoic acid)',
          '$\\mathrm{CH_3CH(Br)COOH}$ (2-Bromopropanoic acid)',
          '$\\mathrm{CH_3CH_2Br}$ (Bromoethane)'
        ],
        answer: 2,
        product: '$\\mathrm{CH_3CH(Br)COOH}$',
        hint: 'Hell-Volhard-Zelinsky (HVZ) reaction selectively halogenates the $\\alpha$-carbon of carboxylic acids possessing an $\\alpha$-hydrogen.'
      },
      {
        reagent: '$\\mathrm{excess\\;NH_3}$',
        ask: 'Identify intermediate (B):',
        options: [
          '$\\mathrm{CH_3CH(NH_2)COOH}$ (Alanine)',
          '$\\mathrm{CH_3CH_2CONH_2}$ (Propanamide)',
          '$\\mathrm{H_2NCH_2CH_2COOH}$ ($\\beta$-Alanine)',
          '$\\mathrm{CH_3CH(Br)CONH_2}$'
        ],
        answer: 0,
        product: '$\\mathrm{CH_3CH(NH_2)COOH}$',
        hint: 'Nucleophilic substitution of the $\\alpha$-bromine by excess ammonia yields the $\\alpha$-amino acid alanine (2-aminopropanoic acid).'
      },
      {
        reagent: '$\\mathrm{NaNO_2 + HCl\\;(273\\text{--}278\\;K)}$',
        ask: 'Identify final product (C):',
        options: [
          '$\\mathrm{CH_3CH_2COOH}$ (Propanoic acid)',
          '$\\mathrm{CH_3CH(OH)COOH}$ (Lactic acid)',
          '$\\mathrm{CH_3COCOOH}$ (Pyruvic acid)',
          '$\\mathrm{CH_2=CHCOOH}$ (Acrylic acid)'
        ],
        answer: 1,
        product: '$\\mathrm{CH_3CH(OH)COOH}$',
        hint: 'Nitrous acid deaminates the aliphatic primary amino group via an unstable diazonium intermediate, evolving $\\mathrm{N_2}$ and yielding 2-hydroxypropanoic acid (lactic acid).'
      }
    ]
  },
  {
    id: 'chain-40',
    title: '5-Bromopent-2-ene → KCN → DIBAL-H Selective Reduction → Tollens',
    category: 'Amines & Acids',
    chapterId: 'chem-carbonyls',
    difficulty: 'Hard',
    startCompound: '$\\mathrm{CH_3CH=CHCH_2CH_2Br}$ (5-Bromopent-2-ene)',
    steps: [
      {
        reagent: '$\\mathrm{alc.\\;KCN}$',
        ask: 'Identify intermediate (A):',
        options: [
          '$\\mathrm{CH_3CH=CHCH_2CH_2NC}$',
          '$\\mathrm{CH_3CH=CHCH=CH_2}$ (Penta-1,3-diene)',
          '$\\mathrm{CH_3CH=CHCH_2CH_2CN}$ (Hex-4-enenitrile)',
          '$\\mathrm{CH_3CH_2CH_2CH_2CH_2CN}$ (Hexanenitrile)'
        ],
        answer: 2,
        product: '$\\mathrm{CH_3CH=CHCH_2CH_2CN}$',
        hint: '$\\mathrm{S_N2}$ displacement of the primary bromide with $\\mathrm{KCN}$ extends the chain to 6 carbons, giving hex-4-enenitrile.'
      },
      {
        reagent: '$\\mathrm{(i)\\;DIBAL\\text{-}H\\;(AlH(i\\text{-}Bu)_2);\\;\\;(ii)\\;H_2O}$',
        ask: 'Identify intermediate (B):',
        options: [
          '$\\mathrm{CH_3CH_2CH_2CH_2CH_2CHO}$ (Hexanal)',
          '$\\mathrm{CH_3CH=CHCH_2CH_2CH_2NH_2}$',
          '$\\mathrm{CH_3CH=CHCH_2CH_2CH_2OH}$',
          '$\\mathrm{CH_3CH=CHCH_2CH_2CHO}$ (Hex-4-enal)'
        ],
        answer: 3,
        product: '$\\mathrm{CH_3CH=CHCH_2CH_2CHO}$',
        hint: 'Exact NCERT reagent: $\\mathrm{DIBAL\\text{-}H}$ selectively reduces nitriles to aldehydes (via imine hydrolysis) without affecting isolated $\\mathrm{C=C}$ double bonds.'
      },
      {
        reagent: '$\\mathrm{(i)\\;[Ag(NH_3)_2]^+\\;OH^-,\\;\\Delta;\\;\\;(ii)\\;H^+}$',
        ask: 'Identify final product (C):',
        options: [
          '$\\mathrm{CH_3CH=CHCH_2CH_2COOH}$ (Hex-4-enoic acid)',
          '$\\mathrm{CH_3COOH + HOOCCH_2CH_2COOH}$',
          '$\\mathrm{CH_3(CH_2)_4COOH}$ (Hexanoic acid)',
          '$\\mathrm{CH_3CH=CHCH_2CH_2CH_2OH}$'
        ],
        answer: 0,
        product: '$\\mathrm{CH_3CH=CHCH_2CH_2COOH}$',
        hint: 'Tollens reagent mildly oxidizes only the aldehyde group to a carboxylic acid while preserving the carbon-carbon double bond.'
      }
    ]
  }
];
