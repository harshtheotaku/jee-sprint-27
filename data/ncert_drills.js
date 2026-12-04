// Lazy-loaded High-Yield NCERT Active-Recall Chemistry Drills for JEE Main 2027
// Verbatim NCERT Class 11 & 12 Organic Conversions/Reagents (60) + Inorganic Traps/Colours/Salt Analysis (50)

export const NCERT_ORGANIC_DRILLS = [
  // ==================== ALDEHYDES, KETONES & CARBOXYLIC ACIDS (16) ====================
  {
    id: 'org-01',
    chapterId: 'chem-carbonyls',
    category: 'Aldehydes & Ketones',
    prompt: 'Convert an acyl chloride directly to an aldehyde (Rosenmund Reduction):',
    reaction: '$\\text{R-COCl} \\xrightarrow{\\;?\\;} \\text{R-CHO}$',
    options: [
      '$\\text{H}_2 / \\text{Pd-BaSO}_4$ (partially poisoned with S or quinoline)',
      '$\\text{LiAlH}_4 / \\text{dry ether}$ then $\\text{H}_3\\text{O}^+$',
      '$\\text{SnCl}_2 + \\text{HCl}$ then $\\text{H}_3\\text{O}^+$',
      '$\\text{CrO}_2\\text{Cl}_2 / \\text{CS}_2$ then $\\text{H}_3\\text{O}^+$'
    ],
    answer: 0,
    ncertNote: 'NCERT Class 12 Ch. 12: $\\text{Pd}$ supported over $\\text{BaSO}_4$ (poisoned with S/quinoline) stops reduction at aldehyde; $\\text{LiAlH}_4$ over-reduces to a $1^\\circ$ alcohol. Formaldehyde cannot be prepared by this method because $\\text{HCOCl}$ is unstable.'
  },
  {
    id: 'org-02',
    chapterId: 'chem-carbonyls',
    category: 'Aldehydes & Ketones',
    prompt: 'Convert a nitrile to an aldehyde via an imine intermediate (Stephen Reaction):',
    reaction: '$\\text{R-CN} \\xrightarrow{\\;?\\;} \\text{R-CH=NH} \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{R-CHO}$',
    options: [
      '$\\text{H}_2 / \\text{Ni}$ at $473\\text{ K}$',
      '$\\text{Zn-Hg} / \\text{conc. HCl}$',
      '$\\text{NaBH}_4 / \\text{EtOH}$',
      '$\\text{SnCl}_2 + \\text{HCl}$ (followed by hydrolysis)'
    ],
    answer: 3,
    ncertNote: 'NCERT Class 12 Ch. 12: In Stephen reduction, stannous chloride ($\\text{SnCl}_2$) + $\\text{HCl}$ reduces $\\text{R-CN}$ to imine hydrochloride ($\\text{R-CH=NH}\\cdot\\text{HCl}$), which hydrolyses to $\\text{R-CHO}$.'
  },
  {
    id: 'org-03',
    chapterId: 'chem-carbonyls',
    category: 'Aldehydes & Ketones',
    prompt: 'Selectively reduce an unsaturated nitrile or ester to an aldehyde without reducing the $\\text{C=C}$ double bond:',
    reaction: '$\\text{CH}_3\\text{-CH=CH-CH}_2\\text{CH}_2\\text{-CN} \\xrightarrow{\\;?\\;} \\text{CH}_3\\text{-CH=CH-CH}_2\\text{CH}_2\\text{-CHO}$',
    options: [
      '$\\text{LiAlH}_4$ (excess), then $\\text{H}_2\\text{O}$',
      '$\\text{H}_2 / \\text{Pd-C}$',
      '$\\text{DIBAL-H}$ ($\\text{AlH(i-Bu)}_2$) at $-78^\\circ\\text{C}$, then $\\text{H}_2\\text{O}$',
      '$\\text{B}_2\\text{H}_6 / \\text{THF}$, then $\\text{H}_2\\text{O}_2 / \\text{OH}^-$'
    ],
    answer: 2,
    ncertNote: 'NCERT Class 12 Ch. 12: Diisobutylaluminium hydride ($\\text{DIBAL-H}$) at low temperature ($-78^\\circ\\text{C}$) selectively reduces nitriles and esters to aldehydes while leaving isolated $\\text{C=C}$ bonds untouched.'
  },
  {
    id: 'org-04',
    chapterId: 'chem-carbonyls',
    category: 'Aldehydes & Ketones',
    prompt: 'Oxidize toluene selectively to benzaldehyde via a chromium complex (Etard Reaction):',
    reaction: '$\\text{C}_6\\text{H}_5\\text{CH}_3 \\xrightarrow{\\;?\\;} \\text{C}_6\\text{H}_5\\text{CHO}$',
    options: [
      '$\\text{KMnO}_4 / \\text{KOH}, \\Delta$ then $\\text{H}_3\\text{O}^+$',
      '$\\text{CrO}_2\\text{Cl}_2 / \\text{CS}_2$ then $\\text{H}_3\\text{O}^+$',
      '$\\text{O}_3$ then $\\text{Zn} / \\text{H}_2\\text{O}$',
      '$\\text{CO} + \\text{HCl} / \\text{anhyd. AlCl}_3$'
    ],
    answer: 1,
    ncertNote: 'NCERT Class 12 Ch. 12: Chromyl chloride ($\\text{CrO}_2\\text{Cl}_2$) in $\\text{CS}_2$ forms a brown chromium complex $\\text{C}_6\\text{H}_5\\text{CH(OCrOHCl}_2)_2$, which hydrolyses to benzaldehyde; $\\text{KMnO}_4$ over-oxidizes to benzoic acid.'
  },
  {
    id: 'org-05',
    chapterId: 'chem-carbonyls',
    category: 'Aldehydes & Ketones',
    prompt: 'Formylate benzene directly to benzaldehyde (Gattermann-Koch Reaction):',
    reaction: '$\\text{C}_6\\text{H}_6 \\xrightarrow{\\;?\\;} \\text{C}_6\\text{H}_5\\text{CHO}$',
    options: [
      '$\\text{CHCl}_3 + \\text{aq. NaOH}$ then $\\text{H}^+$',
      '$\\text{CO} + \\text{HCl}$ in presence of $\\text{anhyd. AlCl}_3 / \\text{CuCl}$',
      '$\\text{HCN} + \\text{HCl} / \\text{ZnCl}_2$ then $\\text{H}_2\\text{O}$',
      '$\\text{CH}_3\\text{COCl} / \\text{anhyd. AlCl}_3$'
    ],
    answer: 1,
    ncertNote: 'NCERT Class 12 Ch. 12: $\\text{CO} + \\text{HCl}$ with $\\text{anhyd. AlCl}_3 / \\text{CuCl}$ generates formyl cation ($\\text{HC}^+\\text{=O}$) in situ, converting benzene directly to benzaldehyde.'
  },
  {
    id: 'org-06',
    chapterId: 'chem-carbonyls',
    category: 'Aldehydes & Ketones',
    prompt: 'Deoxygenate a ketone containing an acid-sensitive $-\\text{OH}$ group to $-\\text{CH}_2-$ without dehydrating the alcohol:',
    reaction: '$\\text{HO-CH}_2\\text{CH}_2\\text{-CO-CH}_3 \\xrightarrow{\\;?\\;} \\text{HO-CH}_2\\text{CH}_2\\text{-CH}_2\\text{-CH}_3$',
    options: [
      '$\\text{NH}_2\\text{NH}_2$, then $\\text{KOH} / \\text{ethylene glycol}, \\Delta$ (Wolff-Kishner)',
      '$\\text{Zn-Hg} / \\text{conc. HCl}$ (Clemmensen)',
      '$\\text{HI} / \\text{red P}, \\Delta$',
      '$\\text{LiAlH}_4 / \\text{ether}$'
    ],
    answer: 0,
    ncertNote: 'NCERT Class 12 Ch. 12: Acid-sensitive groups ($-\\text{OH}$, acetals, alkenes) undergo substitution/dehydration under Clemmensen ($\\text{conc. HCl}$). Use alkaline Wolff-Kishner reduction ($\\text{NH}_2\\text{NH}_2, \\text{KOH/glycol}, \\Delta$).'
  },
  {
    id: 'org-07',
    chapterId: 'chem-carbonyls',
    category: 'Aldehydes & Ketones',
    prompt: 'Deoxygenate a keto-ester or keto-halide containing a base-sensitive $-\\text{Br}$ group to $-\\text{CH}_2-$:',
    reaction: '$\\text{Br-CH}_2\\text{CH}_2\\text{-CO-CH}_3 \\xrightarrow{\\;?\\;} \\text{Br-CH}_2\\text{CH}_2\\text{-CH}_2\\text{-CH}_3$',
    options: [
      '$\\text{NH}_2\\text{NH}_2 / \\text{KOH}, \\text{ethylene glycol}, \\Delta$',
      '$\\text{NaBH}_4 / \\text{MeOH}$',
      '$\\text{NaOH} + \\text{CaO}, \\Delta$',
      '$\\text{Zn-Hg} / \\text{conc. HCl}$ (Clemmensen Reduction)'
    ],
    answer: 3,
    ncertNote: 'NCERT Class 12 Ch. 12: Base-sensitive groups (alkyl halides, esters) suffer elimination or hydrolysis under strongly basic Wolff-Kishner conditions; therefore use acidic Clemmensen reduction ($\\text{Zn-Hg / conc. HCl}$).'
  },
  {
    id: 'org-08',
    chapterId: 'chem-carbonyls',
    category: 'Aldehydes & Ketones',
    prompt: 'Identify the product when ethanal is treated with dilute $\\text{NaOH}$ followed by heating (Aldol Condensation):',
    reaction: '$2\\text{CH}_3\\text{CHO} \\xrightarrow{\\text{dil. NaOH}} [\\text{Aldol}] \\xrightarrow{\\Delta, -\\text{H}_2\\text{O}} \\; ?$',
    options: [
      '$\\text{CH}_2\\text{=CH-CH}_2\\text{CHO}$ (But-3-enal)',
      '$\\text{CH}_3\\text{CH}_2\\text{OH} + \\text{CH}_3\\text{COONa}$',
      '$\\text{CH}_3\\text{-CH=CH-CHO}$ (But-2-enal)',
      '$\\text{CH}_3\\text{COOCH}_2\\text{CH}_3$ (Ethyl ethanoate)'
    ],
    answer: 2,
    ncertNote: 'NCERT Class 12 Ch. 12: Aldehydes/ketones with at least one $\\alpha$-H undergo aldol reaction in dil. $\\text{NaOH}$ to form $\\beta$-hydroxy aldehyde ($\\text{CH}_3\\text{CH(OH)CH}_2\\text{CHO}$), which dehydrates on heating to conjugated $\\alpha,\\beta$-unsaturated aldehyde (but-2-enal).'
  },
  {
    id: 'org-09',
    chapterId: 'chem-carbonyls',
    category: 'Aldehydes & Ketones',
    prompt: 'Predict the major products of Crossed Cannizzaro reaction between benzaldehyde and formaldehyde:',
    reaction: '$\\text{C}_6\\text{H}_5\\text{CHO} + \\text{HCHO} \\xrightarrow{\\text{conc. NaOH}, \\Delta} \\; ?$',
    options: [
      '$\\text{C}_6\\text{H}_5\\text{COONa} + \\text{CH}_3\\text{OH}$',
      '$\\text{C}_6\\text{H}_5\\text{CH=CH-CHO}$',
      '$\\text{C}_6\\text{H}_5\\text{CH}_2\\text{OH} + \\text{HCOONa}$',
      '$\\text{C}_6\\text{H}_5\\text{CH}_3 + \\text{CO}_2$'
    ],
    answer: 2,
    ncertNote: 'NCERT Class 12 Ch. 12: Aldehydes lacking $\\alpha$-H disproportionate in $\\text{conc. NaOH}$. In crossed Cannizzaro with $\\text{HCHO}$, the more electrophilic $\\text{HCHO}$ is ALWAYS oxidized to $\\text{HCOONa}$, and the other aldehyde ($\\text{Ph-CHO}$) is reduced to benzyl alcohol ($\\text{Ph-CH}_2\\text{OH}$).'
  },
  {
    id: 'org-10',
    chapterId: 'chem-carbonyls',
    category: 'Aldehydes & Ketones',
    prompt: 'Which pair of compounds can be distinguished by the Iodoform test ($\\text{I}_2 + \\text{NaOH}$, yellow ppt of $\\text{CHI}_3$)?',
    reaction: '$\\text{Compound} \\xrightarrow{\\text{I}_2 + \\text{NaOH}} \\text{CHI}_3\\downarrow \\text{ (yellow)}$',
    options: [
      'Ethanal and Propanone (both positive)',
      'Pentan-2-one (positive) and Pentan-3-one (negative)',
      'Ethanol and Propan-2-ol (both positive)',
      'Propanal and Pentan-3-one (both negative)'
    ],
    answer: 1,
    ncertNote: 'NCERT Class 12 Ch. 12: Haloform test is positive for $\\text{CH}_3\\text{CO-}$ and $\\text{CH}_3\\text{CH(OH)-}$ groups. Pentan-2-one has a methyl ketone group (positive), whereas pentan-3-one does not (negative). Note: $\\text{CH}_3\\text{CHO}$ is the only aldehyde and $\\text{C}_2\\text{H}_5\\text{OH}$ is the only $1^\\circ$ alcohol giving a positive iodoform test.'
  },
  {
    id: 'org-11',
    chapterId: 'chem-carbonyls',
    category: 'Aldehydes & Ketones',
    prompt: 'Which reagent cleanly distinguishes propanal from benzaldehyde (classic JEE Main trap)?',
    reaction: '$\\text{CH}_3\\text{CH}_2\\text{CHO} \\text{ vs } \\text{C}_6\\text{H}_5\\text{CHO} \\xrightarrow{\\;?\\;}$',
    options: [
      'Fehling\'s solution — propanal gives red-brown $\\text{Cu}_2\\text{O}$ ppt, benzaldehyde does NOT',
      'Tollens\' reagent ($[\\text{Ag(NH}_3)_2]^+$) — both give silver mirror',
      '2,4-DNP reagent — both give yellow-orange hydrazone ppt',
      'Schiff\'s reagent — both restore pink colour'
    ],
    answer: 0,
    ncertNote: 'NCERT Class 12 Ch. 12: Aromatic aldehydes (like benzaldehyde) give a positive Tollens\' test (silver mirror) but DO NOT respond to Fehling\'s test! Aliphatic aldehydes respond to both Tollens\' and Fehling\'s.'
  },
  {
    id: 'org-12',
    chapterId: 'chem-carbonyls',
    category: 'Carboxylic Acids',
    prompt: 'Introduce a halogen selectively at the $\\alpha$-carbon of a carboxylic acid (Hell-Volhard-Zelinsky Reaction):',
    reaction: '$\\text{R-CH}_2\\text{COOH} \\xrightarrow{\\;?\\;} \\text{R-CH(Br)-COOH}$',
    options: [
      '$\\text{Br}_2 / \\text{FeBr}_3$',
      '$\\text{NBS} / h\\nu$',
      '$\\text{Br}_2 / \\text{NaOH}$',
      '$\\text{Br}_2 / \\text{red P}$ followed by $\\text{H}_2\\text{O}$'
    ],
    answer: 3,
    ncertNote: 'NCERT Class 12 Ch. 12: Carboxylic acids having an $\\alpha$-hydrogen undergo $\\alpha$-halogenation with $\\text{Cl}_2$ or $\\text{Br}_2$ in presence of a small amount of red phosphorus, followed by hydrolysis (HVZ reaction).'
  },
  {
    id: 'org-13',
    chapterId: 'chem-carbonyls',
    category: 'Aldehydes & Ketones',
    prompt: 'Chemoselectively reduce ONLY the ketone group in a keto-ester while leaving the ester untouched:',
    reaction: '$\\text{CH}_3\\text{-CO-CH}_2\\text{-COOC}_2\\text{H}_5 \\xrightarrow{\\;?\\;} \\text{CH}_3\\text{-CH(OH)-CH}_2\\text{-COOC}_2\\text{H}_5$',
    options: [
      '$\\text{LiAlH}_4 / \\text{dry ether}$ then $\\text{H}_3\\text{O}^+$',
      '$\\text{B}_2\\text{H}_6 / \\text{THF}$ then $\\text{H}_2\\text{O}$',
      '$\\text{H}_2 / \\text{Raney Ni}, \\text{high } P$',
      '$\\text{NaBH}_4 / \\text{EtOH}$'
    ],
    answer: 3,
    ncertNote: 'NCERT Class 12 Ch. 11 & 12: $\\text{NaBH}_4$ is a mild, chemoselective hydride donor that reduces aldehydes, ketones, and acyl chlorides, but does NOT reduce esters, carboxylic acids, nitriles, or nitro groups. $\\text{LiAlH}_4$ reduces both ketone and ester.'
  },
  {
    id: 'org-14',
    chapterId: 'chem-carbonyls',
    category: 'Carboxylic Acids',
    prompt: 'In acid-catalysed Fischer esterification with $^{18}\\text{O}$-labelled methanol, where does the $^{18}\\text{O}$ atom appear?',
    reaction: '$\\text{R-COOH} + \\text{CH}_3\\text{-}^{18}\\text{OH} \\xrightleftharpoons{\\text{H}^+} \\; ?$',
    options: [
      'In water ($\\text{H}_2\\!^{18}\\text{O}$)',
      'Equally split between ester and water',
      'In the ester ($\\text{R-CO-}^{18}\\text{OCH}_3$)',
      'In the carbonyl oxygen ($\\text{R-C(=}^{18}\\text{O)-OCH}_3$)'
    ],
    answer: 2,
    ncertNote: 'NCERT Class 12 Ch. 12: Isotopic labelling proves Fischer esterification proceeds via acyl-oxygen cleavage of the carboxylic acid ($-\\text{OH}$ leaves from acid, $-\\text{H}$ from alcohol), so $^{18}\\text{O}$ stays in the alkoxy part of the ester.'
  },
  {
    id: 'org-15',
    chapterId: 'chem-carbonyls',
    category: 'Carboxylic Acids',
    prompt: 'Convert sodium propanoate to ethane (one carbon less) via soda-lime decarboxylation:',
    reaction: '$\\text{CH}_3\\text{CH}_2\\text{COONa} \\xrightarrow{\\;?\\;} \\text{CH}_3\\text{CH}_3 + \\text{Na}_2\\text{CO}_3$',
    options: [
      'Electrolysis of aqueous solution (Kolbe)',
      '$\\text{NaOH} + \\text{CaO}$ (3:1), heat',
      '$\\text{SOCl}_2$ then $\\text{H}_2 / \\text{Pd-BaSO}_4$',
      '$\\text{Br}_2 / \\text{CCl}_4$, reflux (Hunsdiecker)'
    ],
    answer: 1,
    ncertNote: 'NCERT Class 12 Ch. 12: Heating sodium salts of carboxylic acids with soda-lime ($\\text{NaOH} + \\text{CaO}$ in $3:1$ ratio) removes $\\text{CO}_2$ as $\\text{Na}_2\\text{CO}_3$ to yield an alkane with one fewer carbon. Kolbe electrolysis instead dimerizes $\\text{R}\\cdot$ to $\\text{R-R}$ (butane here).'
  },
  {
    id: 'org-16',
    chapterId: 'chem-carbonyls',
    category: 'Carboxylic Acids',
    prompt: 'Which alkylbenzene FAILS to undergo side-chain oxidation to benzoic acid with hot alkaline $\\text{KMnO}_4$?',
    reaction: '$\\text{Ar-R} \\xrightarrow{\\text{KMnO}_4 / \\text{KOH}, \\Delta \\text{ then } \\text{H}_3\\text{O}^+} \\text{No reaction}$',
    options: [
      'tert-Butylbenzene ($\\text{C}_6\\text{H}_5\\text{C(CH}_3)_3$)',
      'Cumene ($\\text{C}_6\\text{H}_5\\text{CH(CH}_3)_2$)',
      'n-Propylbenzene ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{CH}_2\\text{CH}_3$)',
      'Toluene ($\\text{C}_6\\text{H}_5\\text{CH}_3$)'
    ],
    answer: 0,
    ncertNote: 'NCERT Class 12 Ch. 12: Primary and secondary alkyl chains attached to benzene oxidize to $-\\text{COOH}$ regardless of chain length, provided at least one benzylic $\\text{H}$ is present. Tertiary alkyl groups (tert-butylbenzene) lack benzylic $\\text{H}$ and are unaffected.'
  },

  // ==================== AMINES & DIAZONIUM SALTS (10) ====================
  {
    id: 'org-17',
    chapterId: 'chem-amines',
    category: 'Amines & Diazonium',
    prompt: 'Which amine CANNOT be prepared by Gabriel phthalimide synthesis (classic NCERT trap)?',
    reaction: '$\\text{Phthalimide} \\xrightarrow{\\text{(i) KOH (ii) R-X (iii) NaOH(aq)}} \\text{R-NH}_2$',
    options: [
      'Aniline ($\\text{C}_6\\text{H}_5\\text{NH}_2$)',
      'Benzylamine ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{NH}_2$)',
      'Ethanamine ($\\text{CH}_3\\text{CH}_2\\text{NH}_2$)',
      'Propan-1-amine ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{NH}_2$)'
    ],
    answer: 0,
    ncertNote: 'NCERT Class 12 Ch. 13: Gabriel phthalimide synthesis prepares ONLY $1^\\circ$ aliphatic (and benzylic) amines via $\\text{S}_\\text{N}2$. Aromatic $1^\\circ$ amines like aniline CANNOT be made because aryl halides do not undergo nucleophilic substitution with phthalimide anion.'
  },
  {
    id: 'org-18',
    chapterId: 'chem-amines',
    category: 'Amines & Diazonium',
    prompt: 'Convert an amide to a primary amine with ONE fewer carbon (Hoffmann Bromamide Degradation):',
    reaction: '$\\text{R-CONH}_2 \\xrightarrow{\\;?\\;} \\text{R-NH}_2$',
    options: [
      '$\\text{LiAlH}_4 / \\text{ether}$ then $\\text{H}_2\\text{O}$',
      '$\\text{HNO}_2$ ($\\text{NaNO}_2 + \\text{HCl}$)',
      '$\\text{P}_2\\text{O}_5, \\Delta$',
      '$\\text{Br}_2 + 4\\text{NaOH}$ (aqueous or ethanolic)'
    ],
    answer: 3,
    ncertNote: 'NCERT Class 12 Ch. 13: $\\text{R-CONH}_2 + \\text{Br}_2 + 4\\text{NaOH} \\to \\text{R-NH}_2 + \\text{Na}_2\\text{CO}_3 + 2\\text{NaBr} + 2\\text{H}_2\\text{O}$. The alkyl/aryl group migrates with retention of configuration via an isocyanate ($\\text{R-N=C=O}$) intermediate.'
  },
  {
    id: 'org-19',
    chapterId: 'chem-amines',
    category: 'Amines & Diazonium',
    prompt: 'Which class of amines gives a foul-smelling isocyanide in the Carbylamine test ($\\text{CHCl}_3 + \\text{alc. KOH}, \\Delta$)?',
    reaction: '$\\text{Amine} + \\text{CHCl}_3 + 3\\text{KOH} \\xrightarrow{\\Delta} \\text{R-NC (foul smell)} + 3\\text{KCl} + 3\\text{H}_2\\text{O}$',
    options: [
      'Only $1^\\circ$ aliphatic amines',
      '$1^\\circ$ and $2^\\circ$ amines only',
      'Both $1^\\circ$ aliphatic and $1^\\circ$ aromatic amines',
      'All aliphatic amines ($1^\\circ, 2^\\circ, 3^\\circ$)'
    ],
    answer: 2,
    ncertNote: 'NCERT Class 12 Ch. 13: Carbylamine test is strictly specific to PRIMARY amines (both aliphatic and aromatic, e.g. $\\text{C}_2\\text{H}_5\\text{NH}_2$ and $\\text{C}_6\\text{H}_5\\text{NH}_2$). Secondary and tertiary amines do NOT give this test.'
  },
  {
    id: 'org-20',
    chapterId: 'chem-amines',
    category: 'Amines & Diazonium',
    prompt: 'In the Hinsberg test with benzenesulphonyl chloride ($\\text{C}_6\\text{H}_5\\text{SO}_2\\text{Cl}$), how does a $2^\\circ$ amine behave?',
    reaction: '$\\text{R}_2\\text{NH} + \\text{C}_6\\text{H}_5\\text{SO}_2\\text{Cl} \\longrightarrow \\text{Sulphonamide} \\xrightarrow{\\text{aq. KOH}} \\; ?$',
    options: [
      'Forms a sulphonamide soluble in aqueous $\\text{KOH}$',
      'Forms a sulphonamide INSOLUBLE in aqueous $\\text{KOH}$',
      'Does not react with $\\text{C}_6\\text{H}_5\\text{SO}_2\\text{Cl}$ at all',
      'Liberates $\\text{N}_2$ gas briskly'
    ],
    answer: 1,
    ncertNote: 'NCERT Class 12 Ch. 13: $1^\\circ$ amine forms $\\text{PhSO}_2\\text{NHR}$ (acidic $\\text{N-H}$, soluble in $\\text{KOH}$); $2^\\circ$ amine forms $\\text{PhSO}_2\\text{NR}_2$ (no $\\text{N-H}$, insoluble in $\\text{KOH}$); $3^\\circ$ amine does not react with Hinsberg reagent.'
  },
  {
    id: 'org-21',
    chapterId: 'chem-amines',
    category: 'Amines & Diazonium',
    prompt: 'Direct nitration of aniline with $\\text{conc. HNO}_3 + \\text{conc. H}_2\\text{SO}_4$ at $288\\text{ K}$ surprisingly yields $47\\%$ of which isomer?',
    reaction: '$\\text{C}_6\\text{H}_5\\text{NH}_2 \\xrightarrow{\\text{conc. HNO}_3 / \\text{conc. H}_2\\text{SO}_4, \\; 288\\text{ K}} 51\\%\\text{ para} + 47\\%\\text{ ?} + 2\\%\\text{ ortho}$',
    options: [
      'o-Nitroaniline',
      'm-Nitroaniline',
      '2,4,6-Trinitroaniline',
      'p-Nitrosophenol'
    ],
    answer: 1,
    ncertNote: 'NCERT Class 12 Ch. 13: In strongly acidic medium, aniline protonates to the anilinium ion ($\\text{C}_6\\text{H}_5\\text{NH}_3^+$), which is strongly meta-directing — yielding $47\\%$ m-nitroaniline! Protect $-\\text{NH}_2$ as acetanilide ($(\\text{CH}_3\\text{CO})_2\\text{O}/\\text{pyridine}$) to obtain p-nitroaniline selectively.'
  },
  {
    id: 'org-22',
    chapterId: 'chem-amines',
    category: 'Amines & Diazonium',
    prompt: 'Distinguish Sandmeyer reaction from Gattermann reaction for converting $\\text{ArN}_2^+\\text{Cl}^-$ to $\\text{Ar-Cl}$:',
    reaction: '$\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- \\xrightarrow{\\;?\\;} \\text{C}_6\\text{H}_5\\text{Cl} + \\text{N}_2\\uparrow$',
    options: [
      'Sandmeyer uses $\\text{Cu}_2\\text{Cl}_2 / \\text{HCl}$; Gattermann uses $\\text{Cu powder} / \\text{HCl}$',
      'Sandmeyer uses $\\text{Cu powder} / \\text{HCl}$; Gattermann uses $\\text{Cu}_2\\text{Cl}_2 / \\text{HCl}$',
      'Sandmeyer uses $\\text{HBF}_4, \\Delta$; Gattermann uses $\\text{KI}$',
      'Sandmeyer uses $\\text{Cl}_2 / \\text{FeCl}_3$; Gattermann uses $\\text{SOCl}_2$'
    ],
    answer: 0,
    ncertNote: 'NCERT Class 12 Ch. 13: Sandmeyer reaction uses cuprous salts ($\\text{CuCl/HCl}$, $\\text{CuBr/HBr}$, or $\\text{CuCN/KCN}$), giving better yields than Gattermann reaction which uses copper powder + $\\text{HX}$. Note: $\\text{Ar-I}$ requires only warming with $\\text{KI}$ (no Cu catalyst!).'
  },
  {
    id: 'org-23',
    chapterId: 'chem-amines',
    category: 'Amines & Diazonium',
    prompt: 'Convert benzenediazonium chloride to fluorobenzene (Balz-Schiemann Reaction):',
    reaction: '$\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- \\xrightarrow{\\;?\\;} \\text{C}_6\\text{H}_5\\text{F} + \\text{BF}_3 + \\text{N}_2$',
    options: [
      '$\\text{AgF} / \\Delta$',
      '$\\text{HF} / \\text{Cu powder}$',
      '$\\text{NaF} / \\text{dry acetone}$',
      '$\\text{HBF}_4$, isolate $\\text{ArN}_2^+\\text{BF}_4^-$, then heat ($\\Delta$)'
    ],
    answer: 3,
    ncertNote: 'NCERT Class 12 Ch. 13: Treating $\\text{ArN}_2^+\\text{Cl}^-$ with fluoroboric acid ($\\text{HBF}_4$) precipitates arenediazonium fluoroborate ($\\text{ArN}_2^+\\text{BF}_4^-$), which decomposes cleanly on heating to give aryl fluoride ($\\text{Ar-F}$).'
  },
  {
    id: 'org-24',
    chapterId: 'chem-amines',
    category: 'Amines & Diazonium',
    prompt: 'Replace the diazonium group ($-\\text{N}_2^+\\text{Cl}^-$) completely by $-\\text{H}$ to obtain the parent arene:',
    reaction: '$\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- \\xrightarrow{\\;?\\;} \\text{C}_6\\text{H}_6 + \\text{N}_2$',
    options: [
      '$\\text{H}_2\\text{O}, 283\\text{ K}$ (warm)',
      '$\\text{H}_3\\text{PO}_4, \\Delta$',
      '$\\text{H}_3\\text{PO}_2 + \\text{H}_2\\text{O}$ (or $\\text{CH}_3\\text{CH}_2\\text{OH}$)',
      '$\\text{Sn} / \\text{HCl}$'
    ],
    answer: 2,
    ncertNote: 'NCERT Class 12 Ch. 13: Hypophosphorous acid ($\\text{H}_3\\text{PO}_2 + \\text{H}_2\\text{O}$, oxidized to $\\text{H}_3\\text{PO}_3$) or ethanol (oxidized to $\\text{CH}_3\\text{CHO}$) reduces diazonium salts to arenes. Warm $\\text{H}_2\\text{O}$ gives phenol instead!'
  },
  {
    id: 'org-25',
    chapterId: 'chem-amines',
    category: 'Amines & Diazonium',
    prompt: 'Select the exact pH conditions for azo coupling of $\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-$ with (i) phenol and (ii) aniline:',
    reaction: '$\\text{ArN}_2^+ + \\text{PhOH / PhNH}_2 \\xrightarrow{\\text{pH ?}} \\text{Azo dye (orange / yellow)}$',
    options: [
      '(i) Phenol: mildly acidic ($\\text{pH } 4\\text{--}5$); (ii) Aniline: mildly alkaline ($\\text{pH } 9\\text{--}10$)',
      'Both require strongly acidic medium ($\\text{pH } 1\\text{--}2$)',
      '(i) Phenol: mildly alkaline ($\\text{pH } 9\\text{--}10$); (ii) Aniline: mildly acidic ($\\text{pH } 4\\text{--}5$)',
      'Both require strongly alkaline medium ($\\text{pH } 13\\text{--}14$)'
    ],
    answer: 2,
    ncertNote: 'NCERT Class 12 Ch. 13: Phenol couples at $\\text{pH } 9\\text{--}10$ (forming reactive phenoxide $\\text{PhO}^-$, orange dye p-hydroxyazobenzene); aniline couples at $\\text{pH } 4\\text{--}5$ (free aniline without forming diazohydroxide, yellow dye p-aminoazobenzene).'
  },
  {
    id: 'org-26',
    chapterId: 'chem-amines',
    category: 'Amines & Diazonium',
    prompt: 'What is the correct decreasing order of basic strength of methyl-substituted amines in AQUEOUS solution?',
    reaction: '$\\text{Basicity in } \\text{H}_2\\text{O}: \\; \\text{CH}_3\\text{NH}_2, \\; (\\text{CH}_3)_2\\text{NH}, \\; (\\text{CH}_3)_3\\text{N}, \\; \\text{NH}_3$',
    options: [
      '$(\\text{CH}_3)_3\\text{N} > (\\text{CH}_3)_2\\text{NH} > \\text{CH}_3\\text{NH}_2 > \\text{NH}_3$',
      '$(\\text{CH}_3)_2\\text{NH} > \\text{CH}_3\\text{NH}_2 > (\\text{CH}_3)_3\\text{N} > \\text{NH}_3$',
      '$(\\text{CH}_3)_2\\text{NH} > (\\text{CH}_3)_3\\text{N} > \\text{CH}_3\\text{NH}_2 > \\text{NH}_3$',
      '$\\text{CH}_3\\text{NH}_2 > (\\text{CH}_3)_2\\text{NH} > (\\text{CH}_3)_3\\text{N} > \\text{NH}_3$'
    ],
    answer: 1,
    ncertNote: 'NCERT Class 12 Ch. 13: Due to combined inductive, solvation, and steric effects in water: Methyl series is $2^\\circ > 1^\\circ > 3^\\circ > \\text{NH}_3$ (213), while Ethyl series is $2^\\circ > 3^\\circ > 1^\\circ > \\text{NH}_3$ (231). In gas phase, both follow $3^\\circ > 2^\\circ > 1^\\circ > \\text{NH}_3$.'
  },

  // ==================== ALCOHOLS, PHENOLS & ETHERS (11) ====================
  {
    id: 'org-27',
    chapterId: 'chem-alcohols',
    category: 'Alcohols, Phenols & Ethers',
    prompt: 'Convert phenol to salicylaldehyde (Reimer-Tiemann Reaction) and identify its active electrophile:',
    reaction: '$\\text{C}_6\\text{H}_5\\text{OH} \\xrightarrow{\\;?\\;} \\text{o-HO-C}_6\\text{H}_4\\text{-CHO}$',
    options: [
      '$\\text{CHCl}_3 + \\text{aq. NaOH}$ then $\\text{H}^+$; electrophile is neutral dichlorocarbene ($:\\text{CCl}_2$)',
      '$\\text{CCl}_4 + \\text{aq. NaOH}$ then $\\text{H}^+$; electrophile is $\\text{CCl}_3^+$',
      '$\\text{CO}_2 + \\text{NaOH}$ then $\\text{H}^+$; electrophile is $\\text{CO}_2$',
      '$\\text{CH}_2\\text{Cl}_2 + \\text{AlCl}_3$; electrophile is $\\text{CH}_2\\text{Cl}^+$'
    ],
    answer: 0,
    ncertNote: 'NCERT Class 12 Ch. 11: Reimer-Tiemann uses $\\text{CHCl}_3 + \\text{aq. NaOH}$ (electrophile $:\\text{CCl}_2$) to give salicylaldehyde (o-major). Using $\\text{CCl}_4$ instead of $\\text{CHCl}_3$ gives salicylic acid.'
  },
  {
    id: 'org-28',
    chapterId: 'chem-alcohols',
    category: 'Alcohols, Phenols & Ethers',
    prompt: 'Convert phenol to 2-hydroxybenzoic acid (salicylic acid) via Kolbe\'s Reaction:',
    reaction: '$\\text{C}_6\\text{H}_5\\text{OH} \\xrightarrow{\\text{(i) NaOH}} \\text{C}_6\\text{H}_5\\text{ONa} \\xrightarrow{\\;?\\;} \\text{o-HO-C}_6\\text{H}_4\\text{-COOH}$',
    options: [
      '(ii) $\\text{CHCl}_3 / \\text{NaOH}$ (iii) $\\text{H}^+$',
      '(ii) $\\text{CO} + \\text{HCl} / \\text{AlCl}_3$',
      '(ii) $\\text{HCOOH} / \\text{H}_2\\text{SO}_4$',
      '(ii) $\\text{CO}_2$ ($400\\text{ K}, 4\\text{--}7\\text{ atm}$) (iii) $\\text{H}^+$'
    ],
    answer: 3,
    ncertNote: 'NCERT Class 12 Ch. 11: Sodium phenoxide is far more reactive than phenol toward electrophilic attack by weak electrophile $\\text{CO}_2$, giving ortho-hydroxybenzoic acid (salicylic acid) on acidification.'
  },
  {
    id: 'org-29',
    chapterId: 'chem-alcohols',
    category: 'Alcohols, Phenols & Ethers',
    prompt: 'Choose the ONLY valid reactant pair to prepare tert-butyl methyl ether via Williamson synthesis ($3^\\circ$ halide trap!):',
    reaction: '$\\text{Alkoxide} + \\text{Alkyl Halide} \\longrightarrow (\\text{CH}_3)_3\\text{C-O-CH}_3$',
    options: [
      '$\\text{CH}_3\\text{ONa} + (\\text{CH}_3)_3\\text{C-Br}$',
      '$\\text{CH}_3\\text{ONa} + (\\text{CH}_3)_3\\text{C-Cl}$',
      '$(\\text{CH}_3)_3\\text{C-OH} + \\text{CH}_3\\text{OH} / \\text{conc. H}_2\\text{SO}_4, 443\\text{ K}$',
      '$(\\text{CH}_3)_3\\text{C-ONa} + \\text{CH}_3\\text{Br}$'
    ],
    answer: 3,
    ncertNote: 'NCERT Class 12 Ch. 11: Williamson synthesis is an $\\text{S}_\\text{N}2$ reaction requiring a $1^\\circ$ alkyl halide! If a $3^\\circ$ halide like $(\\text{CH}_3)_3\\text{C-Br}$ is used with $\\text{CH}_3\\text{ONa}$, E2 elimination dominates to yield 2-methylpropene instead of ether.'
  },
  {
    id: 'org-30',
    chapterId: 'chem-alcohols',
    category: 'Alcohols, Phenols & Ethers',
    prompt: 'Predict the products when tert-butyl methyl ether is cleaved by ONE equivalent of $\\text{HI}$:',
    reaction: '$(\\text{CH}_3)_3\\text{C-O-CH}_3 + \\text{HI} \\longrightarrow \\; ?$',
    options: [
      '$(\\text{CH}_3)_3\\text{C-OH} + \\text{CH}_3\\text{I}$',
      '$(\\text{CH}_3)_2\\text{C=CH}_2 + \\text{CH}_3\\text{I} + \\text{H}_2\\text{O}$',
      '$(\\text{CH}_3)_3\\text{C-I} + \\text{CH}_3\\text{OH}$',
      '$(\\text{CH}_3)_3\\text{C-H} + \\text{HCHO} + \\text{I}_2$'
    ],
    answer: 2,
    ncertNote: 'NCERT Class 12 Ch. 11: When one group is $3^\\circ$ (or benzylic/allylic), ether cleavage with $\\text{HI}$ shifts from $\\text{S}_\\text{N}2$ to $\\text{S}_\\text{N}1$ via stable $3^\\circ$ carbocation, so $\\text{I}^-$ attacks the $3^\\circ$ carbon giving $(\\text{CH}_3)_3\\text{C-I} + \\text{CH}_3\\text{OH}$! (With anisole $\\text{Ph-O-CH}_3$, always $\\text{Ph-OH} + \\text{CH}_3\\text{I}$.)'
  },
  {
    id: 'org-31',
    chapterId: 'chem-alcohols',
    category: 'Alcohols, Phenols & Ethers',
    prompt: 'Oxidize a $1^\\circ$ allylic/unsaturated alcohol cleanly to an aldehyde without touching the $\\text{C=C}$ bond or over-oxidizing to acid:',
    reaction: '$\\text{CH}_3\\text{-CH=CH-CH}_2\\text{OH} \\xrightarrow{\\;?\\;} \\text{CH}_3\\text{-CH=CH-CHO}$',
    options: [
      '$\\text{Acidified } \\text{KMnO}_4, \\Delta$',
      '$\\text{PCC}$ (pyridinium chlorochromate) in $\\text{CH}_2\\text{Cl}_2$',
      '$\\text{Jones reagent } (\\text{CrO}_3 / \\text{H}_2\\text{SO}_4, \\text{H}_2\\text{O})$',
      '$\\text{K}_2\\text{Cr}_2\\text{O}_7 / \\text{conc. H}_2\\text{SO}_4, \\Delta$'
    ],
    answer: 1,
    ncertNote: 'NCERT Class 12 Ch. 11: $\\text{PCC}$ ($\\text{C}_5\\text{H}_5\\text{NH}^+\\text{CrO}_3\\text{Cl}^-$ in anhydrous $\\text{CH}_2\\text{Cl}_2$) stops oxidation of $1^\\circ$ alcohols at the aldehyde stage and preserves $\\text{C=C}$ bonds. Aqueous $\\text{CrO}_3/\\text{H}_2\\text{SO}_4$ (Jones) over-oxidizes to carboxylic acid.'
  },
  {
    id: 'org-32',
    chapterId: 'chem-alcohols',
    category: 'Alcohols, Phenols & Ethers',
    prompt: 'What happens when a $3^\\circ$ alcohol like 2-methylpropan-2-ol is passed over heated copper at $573\\text{ K}$?',
    reaction: '$(\\text{CH}_3)_3\\text{C-OH} \\xrightarrow{\\text{Cu}, \\; 573\\text{ K}} \\; ?$',
    options: [
      'Dehydration to 2-methylpropene ($(\\text{CH}_3)_2\\text{C=CH}_2$) + $\\text{H}_2\\text{O}$',
      'Dehydrogenation to an aldehyde',
      'Dehydrogenation to a ketone',
      'No reaction occurs'
    ],
    answer: 0,
    ncertNote: 'NCERT Class 12 Ch. 11: With $\\text{Cu}/573\\text{ K}$, $1^\\circ$ alcohols dehydrogenate to aldehydes and $2^\\circ$ alcohols dehydrogenate to ketones, but $3^\\circ$ alcohols lack $\\alpha$-H and instead undergo DEHYDRATION to alkenes!'
  },
  {
    id: 'org-33',
    chapterId: 'chem-alcohols',
    category: 'Alcohols, Phenols & Ethers',
    prompt: 'Which reagent selectively oxidizes ONLY an allylic or benzylic $-\\text{OH}$ while leaving a saturated aliphatic $-\\text{OH}$ untouched?',
    reaction: '$\\text{HO-CH}_2\\text{-CH}_2\\text{-CH=CH-CH}_2\\text{OH} \\xrightarrow{\\;?\\;} \\text{HO-CH}_2\\text{-CH}_2\\text{-CH=CH-CHO}$',
    options: [
      '$\\text{Active } \\text{MnO}_2$ in $\\text{CHCl}_3$ / acetone',
      '$\\text{PCC} / \\text{CH}_2\\text{Cl}_2$',
      '$\\text{K}_2\\text{Cr}_2\\text{O}_7 / \\text{H}^+$',
      '$\\text{Cu} / 573\\text{ K}$'
    ],
    answer: 0,
    ncertNote: 'Active $\\text{MnO}_2$ is chemoselective for allylic, benzylic, and propargylic alcohols (oxidizing them to aldehydes/ketones) while leaving ordinary saturated $1^\\circ$ and $2^\\circ$ alcohols unoxidized; $\\text{PCC}$ would oxidize both $-\\text{OH}$ groups.'
  },
  {
    id: 'org-34',
    chapterId: 'chem-alcohols',
    category: 'Alcohols, Phenols & Ethers',
    prompt: 'In the Lucas test ($\\text{conc. HCl} + \\text{anhyd. ZnCl}_2$) at room temperature, how are $1^\\circ, 2^\\circ, 3^\\circ$ alcohols distinguished?',
    reaction: '$\\text{R-OH} \\xrightarrow{\\text{conc. HCl} + \\text{anhyd. ZnCl}_2} \\text{R-Cl (turbidity)}$',
    options: [
      '$1^\\circ$: immediate; $2^\\circ$: $5\\text{ min}$; $3^\\circ$: no turbidity',
      'All three give immediate turbidity',
      '$3^\\circ$: no turbidity; $2^\\circ$: immediate; $1^\\circ$: $5\\text{ min}$',
      '$3^\\circ$: immediate turbidity; $2^\\circ$: turbidity in ~$5\\text{ min}$; $1^\\circ$: no turbidity at room temp'
    ],
    answer: 3,
    ncertNote: 'NCERT Class 12 Ch. 11: Lucas test proceeds via carbocation stability ($3^\\circ > 2^\\circ > 1^\\circ$). Note JEE trap: benzyl alcohol and allyl alcohol are $1^\\circ$ yet give IMMEDIATE turbidity because their carbocations are resonance-stabilized!'
  },
  {
    id: 'org-35',
    chapterId: 'chem-alcohols',
    category: 'Alcohols, Phenols & Ethers',
    prompt: 'In the Victor Meyer test ($\\text{P/I}_2 \\to \\text{AgNO}_2 \\to \\text{HNO}_2 \\to \\text{NaOH}$), match the final colours for $1^\\circ, 2^\\circ, 3^\\circ$ alcohols:',
    reaction: '$\\text{R-OH} \\xrightarrow{\\text{P/I}_2} \\text{R-I} \\xrightarrow{\\text{AgNO}_2} \\text{R-NO}_2 \\xrightarrow{\\text{HNO}_2, \\text{ NaOH}} \\text{Colour?}$',
    options: [
      '$1^\\circ$: Colourless; $2^\\circ$: Blue; $3^\\circ$: Blood-red',
      '$1^\\circ$: Blue; $2^\\circ$: Blood-red; $3^\\circ$: Colourless',
      '$1^\\circ$: Blood-red; $2^\\circ$: Blue; $3^\\circ$: Colourless',
      '$1^\\circ$: Violet; $2^\\circ$: Green; $3^\\circ$: Yellow'
    ],
    answer: 2,
    ncertNote: 'Classic RBC mnemonic: $1^\\circ$ alcohol forms nitrolic acid (blood-RED in alkali), $2^\\circ$ forms pseudonitrole (BLUE), and $3^\\circ$ nitroalkane lacks $\\alpha$-H so does not react with $\\text{HNO}_2$ (COLOURLESS).'
  },
  {
    id: 'org-36',
    chapterId: 'chem-alcohols',
    category: 'Alcohols, Phenols & Ethers',
    prompt: 'Compare the bromination of phenol in polar water ($\\text{Br}_2 / \\text{H}_2\\text{O}$) versus non-polar $\\text{CS}_2$ at $273\\text{ K}$:',
    reaction: '$\\text{PhOH} \\xrightarrow{\\text{Br}_2 / \\text{H}_2\\text{O}} \\text{A} \\quad ; \\quad \\text{PhOH} \\xrightarrow{\\text{Br}_2 / \\text{CS}_2, \\; 273\\text{ K}} \\text{B}$',
    options: [
      'A = p-bromophenol; B = 2,4,6-tribromophenol',
      'A = 2,4,6-tribromophenol (white ppt); B = p-bromophenol (major) + o-bromophenol',
      'A = m-bromophenol; B = 2,4-dibromophenol',
      'Both give 2,4,6-tribromophenol'
    ],
    answer: 1,
    ncertNote: 'NCERT Class 12 Ch. 11: In water, phenol ionizes to the strongly activating phenoxide ion ($\\text{PhO}^-$), giving white ppt of 2,4,6-tribromophenol even without a Lewis acid. In low-polarity $\\text{CS}_2/\\text{CHCl}_3$ at $273\\text{ K}$, ionization is suppressed, giving monobromination (p-major).'
  },
  {
    id: 'org-37',
    chapterId: 'chem-alcohols',
    category: 'Alcohols, Phenols & Ethers',
    prompt: 'In the industrial Cumene process, aerial oxidation of cumene followed by acid hydrolysis yields phenol along with which major byproduct?',
    reaction: '$\\text{Ph-CH(CH}_3)_2 \\xrightarrow{\\text{(i) O}_2 \\text{ (ii) H}_3\\text{O}^+} \\text{Ph-OH} + \\; ?$',
    options: [
      'Propanal ($\\text{CH}_3\\text{CH}_2\\text{CHO}$)',
      'Acetone ($\\text{CH}_3\\text{COCH}_3$)',
      'Methanol ($\\text{CH}_3\\text{OH}$)',
      'Acetic acid ($\\text{CH}_3\\text{COOH}$)'
    ],
    answer: 1,
    ncertNote: 'NCERT Class 12 Ch. 11: Cumene (isopropylbenzene) oxidizes to cumene hydroperoxide, which undergoes acid-catalysed rearrangement/cleavage to produce phenol and acetone in large industrial quantities.'
  },

  // ==================== HALOALKANES & HALOARENES (7) ====================
  {
    id: 'org-38',
    chapterId: 'chem-haloalkanes',
    category: 'Haloalkanes & Haloarenes',
    prompt: 'Prepare an alkyl iodide from an alkyl chloride or bromide via halide exchange (Finkelstein Reaction):',
    reaction: '$\\text{R-Br} + \\; ? \\longrightarrow \\text{R-I} + \\text{NaBr}\\downarrow$',
    options: [
      '$\\text{NaI}$ in dry acetone',
      '$\\text{KI}$ in aqueous ethanol',
      '$\\text{I}_2 / \\text{HIO}_3$',
      '$\\text{AgI} / \\text{ether}$'
    ],
    answer: 0,
    ncertNote: 'NCERT Class 12 Ch. 10: In Finkelstein reaction ($\\text{S}_\\text{N}2$), $\\text{NaI}$ is soluble in dry acetone whereas $\\text{NaCl}$ and $\\text{NaBr}$ precipitate out, shifting equilibrium completely forward by Le Chatelier\'s principle.'
  },
  {
    id: 'org-39',
    chapterId: 'chem-haloalkanes',
    category: 'Haloalkanes & Haloarenes',
    prompt: 'Best reagent to synthesize an alkyl fluoride from an alkyl bromide/chloride (Swarts Reaction):',
    reaction: '$\\text{CH}_3\\text{-Br} \\xrightarrow{\\;?\\;} \\text{CH}_3\\text{-F}$',
    options: [
      '$\\text{NaF}$ in dry acetone',
      '$\\text{F}_2 / h\\nu$',
      '$\\text{HF} / \\text{ZnCl}_2$',
      '$\\text{AgF}$ (or $\\text{Hg}_2\\text{F}_2, \\text{CoF}_2, \\text{SbF}_3$)'
    ],
    answer: 3,
    ncertNote: 'NCERT Class 12 Ch. 10: Heating an alkyl chloride/bromide with a metallic fluoride such as $\\text{AgF}, \\text{Hg}_2\\text{F}_2, \\text{CoF}_2$, or $\\text{SbF}_3$ (Swarts reaction) cleanly yields alkyl fluorides.'
  },
  {
    id: 'org-40',
    chapterId: 'chem-haloalkanes',
    category: 'Haloalkanes & Haloarenes',
    prompt: 'Predict the major products when $\\text{C}_2\\text{H}_5\\text{Br}$ reacts separately with (i) $\\text{KCN}$ and (ii) $\\text{AgCN}$ (ambident nucleophile trap):',
    reaction: '$\\text{C}_2\\text{H}_5\\text{Br} + \\text{KCN} \\to \\text{A} \\quad ; \\quad \\text{C}_2\\text{H}_5\\text{Br} + \\text{AgCN} \\to \\text{B}$',
    options: [
      'A = $\\text{C}_2\\text{H}_5\\text{NC}$; B = $\\text{C}_2\\text{H}_5\\text{CN}$',
      'Both A and B are $\\text{C}_2\\text{H}_5\\text{CN}$',
      'A = $\\text{C}_2\\text{H}_5\\text{CN}$ (propanenitrile); B = $\\text{C}_2\\text{H}_5\\text{NC}$ (ethyl isocyanide)',
      'Both A and B are $\\text{C}_2\\text{H}_5\\text{NC}$'
    ],
    answer: 2,
    ncertNote: 'NCERT Class 12 Ch. 10: $\\text{KCN}$ is predominantly ionic, releasing free $\\text{CN}^-$ which attacks via C (stronger $\\text{C-C}$ bond $\\to$ nitrile). $\\text{AgCN}$ is covalent, so only the N lone pair is free to attack ($\\to$ isocyanide). Analogously: $\\text{KNO}_2 \\to \\text{R-ONO}$, $\\text{AgNO}_2 \\to \\text{R-NO}_2$.'
  },
  {
    id: 'org-41',
    chapterId: 'chem-haloalkanes',
    category: 'Haloalkanes & Haloarenes',
    prompt: 'Why is thionyl chloride ($\\text{SOCl}_2$) preferred over $\\text{PCl}_3/\\text{PCl}_5$ for converting alcohols to alkyl chlorides?',
    reaction: '$\\text{R-OH} + \\text{SOCl}_2 \\longrightarrow \\text{R-Cl} + \\text{SO}_2\\uparrow + \\text{HCl}\\uparrow$',
    options: [
      'It works only with $3^\\circ$ alcohols',
      'It always causes carbocation rearrangement',
      'Both byproducts ($\\text{SO}_2$ and $\\text{HCl}$) are escapable gases, leaving pure $\\text{R-Cl}$',
      'It gives only racemic mixtures'
    ],
    answer: 2,
    ncertNote: 'NCERT Class 12 Ch. 10: Darzens method with $\\text{SOCl}_2$ produces pure $\\text{R-Cl}$ because $\\text{SO}_2$ and $\\text{HCl}$ escape as gases. Bonus JEE point: neat $\\text{SOCl}_2$ proceeds with retention ($\\text{S}_\\text{N}\\text{i}$), whereas $\\text{SOCl}_2 + \\text{pyridine}$ gives Walden inversion ($\\text{S}_\\text{N}2$).'
  },
  {
    id: 'org-42',
    chapterId: 'chem-haloalkanes',
    category: 'Haloalkanes & Haloarenes',
    prompt: 'Distinguish Wurtz-Fittig reaction from Fittig reaction using $\\text{Na} / \\text{dry ether}$:',
    reaction: '$\\text{C}_6\\text{H}_5\\text{Br} + \\text{CH}_3\\text{Br} + 2\\text{Na} \\xrightarrow{\\text{dry ether}} \\text{C}_6\\text{H}_5\\text{CH}_3 + 2\\text{NaBr}$',
    options: [
      '2 Alkyl halides $\\to$ Alkane is Fittig; 2 Aryl halides $\\to$ Diphenyl is Wurtz-Fittig',
      'Aryl halide + Alkyl halide $\\to$ Alkylarene is Wurtz-Fittig; 2 Aryl halides $\\to$ Diphenyl is Fittig',
      'Aryl halide + Alkyl halide $\\to$ Alkylarene is Fittig; 2 Aryl halides $\\to$ Diphenyl is Wurtz',
      'Both reactions use $\\text{Cu}$ powder (Ullmann)'
    ],
    answer: 1,
    ncertNote: 'NCERT Class 12 Ch. 10: Wurtz = $2\\text{R-X} + 2\\text{Na}$; Fittig = $2\\text{Ar-X} + 2\\text{Na} \\to \\text{Ar-Ar}$ (diphenyl); Wurtz-Fittig = $\\text{Ar-X} + \\text{R-X} + 2\\text{Na} \\to \\text{Ar-R}$ (alkylarene).'
  },
  {
    id: 'org-43',
    chapterId: 'chem-haloalkanes',
    category: 'Haloalkanes & Haloarenes',
    prompt: 'Which alkyl bromide reacts FASTEST in an $\\text{S}_\\text{N}2$ reaction with $\\text{NaI}$ in acetone?',
    reaction: '$\\text{Rate of } \\text{S}_\\text{N}2 \\text{ nucleophilic substitution}$',
    options: [
      '$\\text{CH}_3\\text{-Br}$',
      '$(\\text{CH}_3)_3\\text{C-CH}_2\\text{-Br}$ (neopentyl bromide)',
      '$(\\text{CH}_3)_3\\text{C-Br}$',
      '$(\\text{CH}_3)_2\\text{CH-Br}$'
    ],
    answer: 0,
    ncertNote: 'NCERT Class 12 Ch. 10: $\\text{S}_\\text{N}2$ rate is governed by steric hindrance ($\\text{CH}_3\\text{X} > 1^\\circ > 2^\\circ > 3^\\circ$). Classic trap: neopentyl bromide is $1^\\circ$, yet reacts extremely slowly in $\\text{S}_\\text{N}2$ due to massive $\\beta$-branching.'
  },
  {
    id: 'org-44',
    chapterId: 'chem-haloalkanes',
    category: 'Haloalkanes & Haloarenes',
    prompt: 'Chlorobenzene requires $623\\text{ K}, 300\\text{ atm}$ $\\text{NaOH}$ to hydrolyse to phenol, yet 2,4,6-trinitrochlorobenzene hydrolyses simply on warming with water because:',
    reaction: '$\\text{2,4,6-(NO}_2)_3\\text{C}_6\\text{H}_2\\text{Cl} \\xrightarrow{\\text{warm H}_2\\text{O}} \\text{Picric acid}$',
    options: [
      '$-\\text{NO}_2$ converts $\\text{C-Cl}$ to a pure ionic bond',
      '$-\\text{NO}_2$ groups stabilize an aryl carbocation via $+M$ effect',
      'It proceeds via a benzyne mechanism at $300\\text{ K}$',
      '$-\\text{NO}_2$ groups at ortho/para positions strongly stabilize the carbanion (Meisenheimer) intermediate via $-M$ effect'
    ],
    answer: 3,
    ncertNote: 'NCERT Class 12 Ch. 10: Electron-withdrawing $-\\text{NO}_2$ groups at ortho and para (NOT meta!) positions delocalize negative charge in the $\\text{S}_\\text{N}\\text{Ar}$ carbanion intermediate, drastically lowering the activation energy.'
  },

  // ==================== HYDROCARBONS (8) ====================
  {
    id: 'org-45',
    chapterId: 'chem-hydrocarbons',
    category: 'Hydrocarbons',
    prompt: 'Hydrate propene to propan-1-ol (anti-Markovnikov, syn-addition, NO rearrangement):',
    reaction: '$\\text{CH}_3\\text{-CH=CH}_2 \\xrightarrow{\\;?\\;} \\text{CH}_3\\text{-CH}_2\\text{-CH}_2\\text{OH}$',
    options: [
      'Dilute $\\text{H}_2\\text{SO}_4 / \\text{H}_2\\text{O}$',
      '(i) $\\text{Hg(OAc)}_2 / \\text{H}_2\\text{O}$ (ii) $\\text{NaBH}_4$',
      'Cold dilute alkaline $\\text{KMnO}_4$',
      '(i) $\\text{B}_2\\text{H}_6 / \\text{THF}$ (ii) $\\text{H}_2\\text{O}_2 / \\text{aq. NaOH}$ (Hydroboration-Oxidation)'
    ],
    answer: 3,
    ncertNote: 'NCERT Class 12 Ch. 11: Hydroboration-oxidation adds $\\text{H}$ and $\\text{OH}$ in a concerted syn fashion with anti-Markovnikov regioselectivity (sterically driven) and ZERO carbocation rearrangement.'
  },
  {
    id: 'org-46',
    chapterId: 'chem-hydrocarbons',
    category: 'Hydrocarbons',
    prompt: 'Convert 3,3-dimethylbut-1-ene to 3,3-dimethylbutan-2-ol (Markovnikov alcohol WITHOUT carbocation rearrangement!):',
    reaction: '$(\\text{CH}_3)_3\\text{C-CH=CH}_2 \\xrightarrow{\\;?\\;} (\\text{CH}_3)_3\\text{C-CH(OH)-CH}_3$',
    options: [
      'Dilute $\\text{H}_2\\text{SO}_4 / \\text{H}_2\\text{O}$',
      '(i) $\\text{B}_2\\text{H}_6 / \\text{THF}$ (ii) $\\text{H}_2\\text{O}_2 / \\text{OH}^-$',
      '(i) $\\text{Hg(OAc)}_2 / \\text{H}_2\\text{O-THF}$ (ii) $\\text{NaBH}_4 / \\text{OH}^-$ (Oxymercuration-Demercuration)',
      '$\\text{HBr} / \\text{ROOR}$ then $\\text{aq. KOH}$'
    ],
    answer: 2,
    ncertNote: 'Acid-catalysed hydration ($\\text{H}_3\\text{O}^+$) causes a 1,2-methyl shift giving 2,3-dimethylbutan-2-ol! Oxymercuration-demercuration proceeds via a cyclic mercurinium ion, giving strict Markovnikov hydration with NO rearrangement.'
  },
  {
    id: 'org-47',
    chapterId: 'chem-hydrocarbons',
    category: 'Hydrocarbons',
    prompt: 'Select the reagents to reduce but-2-yne selectively to (i) cis-but-2-ene and (ii) trans-but-2-ene:',
    reaction: '$\\text{CH}_3\\text{-C}\\equiv\\text{C-CH}_3 \\xrightarrow{\\text{(i)}} \\text{cis} \\quad ; \\quad \\xrightarrow{\\text{(ii)}} \\text{trans}$',
    options: [
      '(i) $\\text{Na / liq. NH}_3$; (ii) $\\text{H}_2 / \\text{Pd-CaCO}_3$ (Lindlar)',
      '(i) $\\text{H}_2 / \\text{Pd-CaCO}_3$ (Lindlar, poisoned); (ii) $\\text{Na / liq. NH}_3$ (Birch)',
      '(i) $\\text{H}_2 / \\text{Pt}$; (ii) $\\text{Zn / HCl}$',
      '(i) $\\text{LiAlH}_4$; (ii) $\\text{NaBH}_4$'
    ],
    answer: 1,
    ncertNote: 'NCERT Class 11 Ch. 13: Lindlar\'s catalyst (palladised charcoal/$\\text{CaCO}_3$ poisoned with S or quinoline) performs syn-addition giving cis-alkene. Birch reduction ($\\text{Na / liq. NH}_3$) performs anti-addition via radical anion giving trans-alkene.'
  },
  {
    id: 'org-48',
    chapterId: 'chem-hydrocarbons',
    category: 'Hydrocarbons',
    prompt: 'Compare reductive ozonolysis ($\\text{O}_3$, $\\text{Zn/H}_2\\text{O}$) vs oxidative ozonolysis ($\\text{O}_3$, $\\text{H}_2\\text{O}_2$) of $\\text{CH}_3\\text{CH=CH}_2$:',
    reaction: '$\\text{CH}_3\\text{CH=CH}_2 \\xrightarrow{\\text{O}_3 / \\text{Zn-H}_2\\text{O}} \\text{A} \\quad ; \\quad \\xrightarrow{\\text{O}_3 / \\text{H}_2\\text{O}_2} \\text{B}$',
    options: [
      'A = $\\text{CH}_3\\text{CHO} + \\text{HCHO}$; B = $\\text{CH}_3\\text{COOH} + \\text{CO}_2 + \\text{H}_2\\text{O}$',
      'A = $\\text{CH}_3\\text{COOH} + \\text{HCOOH}$; B = $\\text{CH}_3\\text{CHO} + \\text{HCHO}$',
      'Both give $\\text{CH}_3\\text{CHO} + \\text{HCHO}$',
      'A = $\\text{CH}_3\\text{CH}_2\\text{CHO}$; B = $\\text{CH}_3\\text{COCH}_3$'
    ],
    answer: 0,
    ncertNote: 'NCERT Class 11 Ch. 13: $\\text{Zn/H}_2\\text{O}$ (or $\\text{Me}_2\\text{S}$) prevents further oxidation, stopping at aldehydes/ketones. Oxidative workup ($\\text{H}_2\\text{O}_2$) oxidizes aldehydes to carboxylic acids and oxidizes $\\text{HCHO}$ all the way to $\\text{CO}_2 + \\text{H}_2\\text{O}$.'
  },
  {
    id: 'org-49',
    chapterId: 'chem-hydrocarbons',
    category: 'Hydrocarbons',
    prompt: 'Anti-Markovnikov addition in the presence of organic peroxide (Kharasch / Peroxide Effect) is observed ONLY with:',
    reaction: '$\\text{R-CH=CH}_2 + \\text{HX} \\xrightarrow{(\\text{C}_6\\text{H}_5\\text{CO})_2\\text{O}_2} \\text{R-CH}_2\\text{-CH}_2\\text{X}$',
    options: [
      '$\\text{HBr}$ ONLY (NOT $\\text{HCl}$ or $\\text{HI}$)',
      '$\\text{HCl}$ and $\\text{HBr}$',
      '$\\text{HBr}$ and $\\text{HI}$',
      'All four $\\text{HF}, \\text{HCl}, \\text{HBr}, \\text{HI}$'
    ],
    answer: 0,
    ncertNote: 'NCERT Class 11 Ch. 13: Both chain-propagation steps are exothermic ONLY for $\\text{HBr}$. With $\\text{HCl}$, H-abstraction from strong $\\text{H-Cl}$ bond is endothermic; with $\\text{HI}$, addition of $\\text{I}\\cdot$ to alkene is endothermic (so $\\text{I}\\cdot$ dimerizes to $\\text{I}_2$).'
  },
  {
    id: 'org-50',
    chapterId: 'chem-hydrocarbons',
    category: 'Hydrocarbons',
    prompt: 'Hydration of propyne with $\\text{HgSO}_4 / \\text{dil. H}_2\\text{SO}_4$ at $333\\text{ K}$ yields which major product?',
    reaction: '$\\text{CH}_3\\text{-C}\\equiv\\text{CH} + \\text{H}_2\\text{O} \\xrightarrow{\\text{Hg}^{2+} / \\text{H}^+, \\; 333\\text{ K}} \\; ?$',
    options: [
      'Propanal ($\\text{CH}_3\\text{CH}_2\\text{CHO}$)',
      'Propanoic acid ($\\text{CH}_3\\text{CH}_2\\text{COOH}$)',
      'Propan-2-ol ($\\text{CH}_3\\text{CH(OH)CH}_3$)',
      'Propanone / Acetone ($\\text{CH}_3\\text{COCH}_3$)'
    ],
    answer: 3,
    ncertNote: 'NCERT Class 11 Ch. 13: Markovnikov addition of $\\text{H}_2\\text{O}$ across propyne gives the enol $\\text{CH}_3\\text{C(OH)=CH}_2$, which tautomerizes to acetone. Ethyne is the ONLY alkyne that yields an aldehyde (ethanal) by this method!'
  },
  {
    id: 'org-51',
    chapterId: 'chem-hydrocarbons',
    category: 'Hydrocarbons',
    prompt: 'What is the major product of Friedel-Crafts alkylation of benzene with 1-chloropropane ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Cl}$) and $\\text{anhyd. AlCl}_3$?',
    reaction: '$\\text{C}_6\\text{H}_6 + \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Cl} \\xrightarrow{\\text{anhyd. AlCl}_3} \\; ?$',
    options: [
      'n-Propylbenzene (exclusively)',
      'Propiophenone',
      'Isopropylbenzene / Cumene (major, via 1,2-hydride shift)',
      'No reaction occurs'
    ],
    answer: 2,
    ncertNote: 'NCERT Class 11 Ch. 13: The initially formed $1^\\circ$ propyl carbocation rearranges via a 1,2-hydride shift to the more stable $2^\\circ$ isopropyl carbocation, yielding cumene as major product! (To make n-propylbenzene, use Friedel-Crafts acylation with $\\text{CH}_3\\text{CH}_2\\text{COCl}$ followed by Clemmensen reduction.) Also note: aniline & nitrobenzene do NOT undergo Friedel-Crafts!'
  },
  {
    id: 'org-52',
    chapterId: 'chem-hydrocarbons',
    category: 'Hydrocarbons',
    prompt: 'Cold, dilute, aqueous alkaline $\\text{KMnO}_4$ (Baeyer\'s reagent) converts an alkene into:',
    reaction: '$\\text{R-CH=CH-R} \\xrightarrow{\\text{cold, dil. alk. KMnO}_4} \\; ?$',
    options: [
      'A trans-1,2-diol (anti-addition)',
      'A cis-1,2-diol / vicinal glycol (syn-addition, decolourizing purple $\\text{KMnO}_4$)',
      'Carboxylic acids by C=C cleavage',
      'An epoxide'
    ],
    answer: 1,
    ncertNote: 'NCERT Class 11 Ch. 13: Baeyer\'s reagent ($1\\%$ cold alkaline $\\text{KMnO}_4$) performs syn-dihydroxylation to vicinal cis-diols and serves as a test for unsaturation (purple decolourizes with brown $\\text{MnO}_2$ ppt). Hot acidic $\\text{KMnO}_4$ causes oxidative cleavage to acids/ketones/$\\text{CO}_2$.'
  },

  // ==================== BIOMOLECULES & PURIFICATION (5) ====================
  {
    id: 'org-53',
    chapterId: 'chem-biomolecules',
    category: 'Biomolecules',
    prompt: 'Prolonged heating of D-glucose with $\\text{HI}$ produces n-hexane. What structural feature of glucose does this prove?',
    reaction: '$\\text{D-Glucose} \\xrightarrow{\\text{HI}, \\; \\Delta} \\text{CH}_3\\text{(CH}_2)_4\\text{CH}_3 \\text{ (n-hexane)}$',
    options: [
      'Presence of five $-\\text{OH}$ groups',
      'All six carbon atoms are linked in a straight unbranched chain',
      'Presence of an aldehyde ($-\\text{CHO}$) group',
      'Presence of a six-membered pyranose ring'
    ],
    answer: 1,
    ncertNote: 'NCERT Class 12 Ch. 14: Formation of n-hexane with $\\text{HI}, \\Delta$ proves glucose has an unbranched 6-carbon straight chain. Acetylation with $(\\text{CH}_3\\text{CO})_2\\text{O}$ (pentaacetate) proves 5 $-\\text{OH}$ groups.'
  },
  {
    id: 'org-54',
    chapterId: 'chem-biomolecules',
    category: 'Biomolecules',
    prompt: 'Identify the oxidation products of D-glucose with (i) mild $\\text{Br}_2$ water and (ii) strong $\\text{conc. HNO}_3$:',
    reaction: '$\\text{Glucose} \\xrightarrow{\\text{Br}_2 / \\text{H}_2\\text{O}} \\text{A} \\quad ; \\quad \\text{Glucose} \\xrightarrow{\\text{conc. HNO}_3} \\text{B}$',
    options: [
      'A = Gluconic acid; B = Saccharic (glucaric) acid',
      'A = Saccharic acid; B = Gluconic acid',
      'A = Sorbitol; B = Gluconic acid',
      'A = Glucosazone; B = Formic acid'
    ],
    answer: 0,
    ncertNote: 'NCERT Class 12 Ch. 14: $\\text{Br}_2$ water selectively oxidizes only the $-\\text{CHO}$ group to gluconic acid (proving $-\\text{CHO}$). $\\text{HNO}_3$ oxidizes BOTH $-\\text{CHO}$ and the terminal $1^\\circ$ $-\\text{CH}_2\\text{OH}$ to dicarboxylic saccharic acid (proving one $1^\\circ$ alcohol).'
  },
  {
    id: 'org-55',
    chapterId: 'chem-biomolecules',
    category: 'Biomolecules',
    prompt: 'Although D-glucose reacts with $\\text{NH}_2\\text{OH}$ (oxime) and $\\text{HCN}$ (cyanohydrin), which classic carbonyl tests does it FAIL, proving its cyclic hemiacetal structure?',
    reaction: '$\\text{D-Glucose (cyclic pyranose)} \\longrightarrow \\text{Negative tests?}$',
    options: [
      'Tollens\' test and Fehling\'s test',
      'Reaction with phenylhydrazine (osazone formation)',
      'Reaction with $(\\text{CH}_3\\text{CO})_2\\text{O}$ and $\\text{Br}_2$ water',
      'Schiff\'s test and $\\text{NaHSO}_3$ addition test (and glucose pentaacetate fails $\\text{NH}_2\\text{OH}$)'
    ],
    answer: 3,
    ncertNote: 'NCERT Class 12 Ch. 14: Despite having an aldehyde group in open form, D-glucose does NOT give Schiff\'s test, does NOT form a bisulphite adduct with $\\text{NaHSO}_3$, and its pentaacetate does NOT react with $\\text{NH}_2\\text{OH}$ — key evidence for the cyclic hemiacetal ring.'
  },
  {
    id: 'org-56',
    chapterId: 'chem-biomolecules',
    category: 'Biomolecules',
    prompt: 'Why is sucrose a NON-REDUCING sugar (does not reduce Fehling\'s/Tollens\' or show mutarotation)?',
    reaction: '$\\text{Sucrose} = \\alpha\\text{-D-Glucose} + \\beta\\text{-D-Fructose}$',
    options: [
      'It contains no hydroxyl groups',
      'It is a polysaccharide of starch',
      'Its glycosidic linkage involves BOTH reducing anomeric carbons ($\\text{C1}$ of $\\alpha$-D-glucose and $\\text{C2}$ of $\\beta$-D-fructose)',
      'Fructose is non-reducing in alkaline medium'
    ],
    answer: 2,
    ncertNote: 'NCERT Class 12 Ch. 14: In sucrose, $\\text{C1}$ of $\\alpha$-D-glucose is linked to $\\text{C2}$ of $\\beta$-D-fructose, locking both hemiacetal/hemiketal groups. Maltose ($\\text{C1--C4}$) and Lactose ($\\text{C1--C4}$) have one free anomeric carbon, so they ARE reducing sugars.'
  },
  {
    id: 'org-57',
    chapterId: 'chem-biomolecules',
    category: 'Purification & Analysis',
    prompt: 'In Lassaigne\'s test, when an organic compound contains BOTH nitrogen and sulphur, adding $\\text{FeCl}_3$ to the sodium fusion extract gives a blood-red colour due to:',
    reaction: '$\\text{Na} + \\text{C} + \\text{N} + \\text{S} \\xrightarrow{\\Delta} \\text{NaSCN} \\xrightarrow{\\text{Fe}^{3+}} \\; ?$',
    options: [
      '$\\text{Fe}_4[\\text{Fe(CN)}_6]_3$ (Prussian blue)',
      '$\\text{Na}_4[\\text{Fe(CN)}_5\\text{NOS}]$ (violet)',
      '$[\\text{Fe(SCN)}]^{2+}$ (blood-red complex)',
      '$\\text{Fe}_2\\text{S}_3$ (black ppt)'
    ],
    answer: 2,
    ncertNote: 'NCERT Class 11 Ch. 12: When both N and S are present, fusion with limited $\\text{Na}$ forms $\\text{NaSCN}$, which gives blood-red $[\\text{Fe(SCN)}]^{2+}$ with $\\text{Fe}^{3+}$ (no Prussian blue!). With EXCESS sodium, $\\text{NaSCN} + 2\\text{Na} \\to \\text{NaCN} + \\text{Na}_2\\text{S}$, giving separate tests for N and S.'
  },

  // ==================== GOC, PURIFICATION & ISOMERISM (3) ====================
  {
    id: 'org-58',
    chapterId: 'chem-goc',
    category: 'GOC & Analysis',
    prompt: 'Kjeldahl\'s method for quantitative estimation of nitrogen CANNOT be applied to which set of compounds?',
    reaction: '$\\text{Organic N} \\xrightarrow{\\text{conc. H}_2\\text{SO}_4} (\\text{NH}_4)_2\\text{SO}_4 \\xrightarrow{\\text{NaOH}} \\text{NH}_3\\uparrow$',
    options: [
      'Urea, aniline, and glycine',
      'Nitro compounds ($-\\text{NO}_2$), azo compounds ($-\\text{N=N}-$), and pyridine (N in ring)',
      'Aliphatic amides and amino acids',
      'Primary and secondary alkylamines'
    ],
    answer: 1,
    ncertNote: 'NCERT Class 11 Ch. 12: Kjeldahl\'s method fails for nitro compounds, azo compounds, and heterocyclic ring nitrogen (like pyridine), because their nitrogen does not convert to ammonium sulphate under these conditions. Use Dumas method ($\\text{CuO}/\\text{CO}_2 \\to \\text{N}_2$) for all N-compounds!'
  },
  {
    id: 'org-59',
    chapterId: 'chem-goc',
    category: 'GOC & Analysis',
    prompt: 'Match the NCERT purification technique: separating glycerol from spent-lye (decomposes at its normal b.p. $563\\text{ K}$) vs separating o-nitrophenol and p-nitrophenol:',
    reaction: '$\\text{Glycerol from spent-lye} \\quad ; \\quad \\text{o-Nitrophenol} + \\text{p-Nitrophenol}$',
    options: [
      'Distillation under reduced pressure ; Steam distillation',
      'Simple distillation ; Fractional distillation',
      'Steam distillation ; Sublimation',
      'Chromatography ; Differential extraction'
    ],
    answer: 0,
    ncertNote: 'NCERT Class 11 Ch. 12: Glycerol decomposes near its normal boiling point, so it is purified by distillation under reduced pressure (vacuum distillation). o-Nitrophenol is steam-volatile (intramolecular H-bond) while p-nitrophenol is not (intermolecular H-bond), so they separate cleanly by steam distillation.'
  },
  {
    id: 'org-60',
    chapterId: 'chem-goc',
    category: 'GOC & Isomerism',
    prompt: 'According to Hückel\'s $(4n+2)\\pi$ rule, which species is ANTI-AROMATIC (planar, cyclic, conjugated, $4n\\,\\pi$ electrons)?',
    reaction: '$\\text{Check cyclic conjugation & } \\pi\\text{-electron count}$',
    options: [
      'Cyclopentadienyl anion ($\\text{C}_5\\text{H}_5^-, \\; 6\\pi\\,e^-$)',
      'Tropylium cation ($\\text{C}_7\\text{H}_7^+, \\; 6\\pi\\,e^-$)',
      'Cyclooctatetraene ($\\text{C}_8\\text{H}_8$, tub-shaped)',
      'Cyclobutadiene ($\\text{C}_4\\text{H}_4, \\; 4\\pi\\,e^-$)'
    ],
    answer: 3,
    ncertNote: 'Cyclobutadiene ($4\\pi$ electrons, planar, conjugated) is anti-aromatic and highly unstable. Trap: Cyclooctatetraene ($8\\pi$) avoids anti-aromaticity by buckling into a non-planar tub shape, making it NON-AROMATIC! $\\text{C}_5\\text{H}_5^-$ and $\\text{C}_7\\text{H}_7^+$ are both $6\\pi$ aromatic.'
  }
];

export const NCERT_INORGANIC_DRILLS = [
  // ==================== d & f-BLOCK ELEMENTS (11) ====================
  {
    id: 'inorg-01',
    chapterId: 'chem-dfblock',
    category: 'd & f-Block',
    prompt: 'Which pair of transition metal ions is COLOURLESS in aqueous solution ($d^0$ or $d^{10}$ configuration)?',
    reaction: '$\\text{No unpaired } d\\text{-electrons} \\implies \\text{no } d\\text{-}d \\text{ transition}$',
    options: [
      '$\\text{Cr}^{3+}$ ($3d^3$) and $\\text{Fe}^{2+}$ ($3d^6$)',
      '$\\text{Ti}^{3+}$ ($3d^1$) and $\\text{Cu}^{2+}$ ($3d^9$)',
      '$\\text{V}^{3+}$ ($3d^2$) and $\\text{Ni}^{2+}$ ($3d^8$)',
      '$\\text{Sc}^{3+}$ ($3d^0$) and $\\text{Zn}^{2+}$ ($3d^{10}$)'
    ],
    answer: 3,
    ncertNote: 'NCERT Class 12 Ch. 8: $\\text{Sc}^{3+} (3d^0)$, $\\text{Ti}^{4+} (3d^0)$, $\\text{Cu}^+ (3d^{10})$, and $\\text{Zn}^{2+} (3d^{10})$ have no unpaired $d$-electrons and are colourless. $\\text{Ti}^{3+}$ is purple, $\\text{Cu}^{2+}$ blue, $\\text{Ni}^{2+}$ green, $\\text{Cr}^{3+}$ violet.'
  },
  {
    id: 'inorg-02',
    chapterId: 'chem-dfblock',
    category: 'd & f-Block',
    prompt: 'What are the $n$-factors (electrons gained per $\\text{MnO}_4^-$) of $\\text{KMnO}_4$ in acidic, neutral/faintly alkaline, and strongly alkaline media respectively?',
    reaction: '$\\text{MnO}_4^- \\to \\text{Mn}^{2+} \\; | \\; \\text{MnO}_2 \\; | \\; \\text{MnO}_4^{2-}$',
    options: [
      '$3, \\; 5, \\; 1$',
      '$5, \\; 1, \\; 3$',
      '$5, \\; 3, \\; 1$',
      '$7, \\; 4, \\; 2$'
    ],
    answer: 2,
    ncertNote: 'NCERT Class 12 Ch. 8: Acidic: $\\text{Mn(+7)} \\to \\text{Mn}^{2+}$ ($n=5$); Neutral/faintly alkaline: $\\text{Mn(+7)} \\to \\text{MnO}_2(+4)$ ($n=3$); Strongly alkaline: $\\text{Mn(+7)} \\to \\text{MnO}_4^{2-}(+6)$ ($n=1$, green manganate).'
  },
  {
    id: 'inorg-03',
    chapterId: 'chem-dfblock',
    category: 'd & f-Block',
    prompt: 'Compare the oxidation products of $\\text{I}^-$ with $\\text{KMnO}_4$ in (i) acidic medium and (ii) neutral/faintly alkaline medium:',
    reaction: '$\\text{I}^- + \\text{MnO}_4^- \\xrightarrow{\\text{H}^+} \\text{A} \\quad ; \\quad \\xrightarrow{\\text{neutral/OH}^-} \\text{B}$',
    options: [
      'A = $\\text{IO}_3^-$; B = $\\text{I}_2$',
      'A = $\\text{I}_2$; B = $\\text{IO}_3^-$ (iodate)',
      'Both give $\\text{I}_2$',
      'A = $\\text{I}_2$; B = $\\text{IO}_4^-$'
    ],
    answer: 1,
    ncertNote: 'NCERT Class 12 Ch. 8: One of the most repeated JEE Main traps! Acidic $\\text{KMnO}_4$ oxidizes $\\text{I}^- \\to \\text{I}_2$, whereas neutral/faintly alkaline $\\text{KMnO}_4$ oxidizes $\\text{I}^- \\to \\text{IO}_3^-$ ($\\text{2MnO}_4^- + \\text{H}_2\\text{O} + \\text{I}^- \\to 2\\text{MnO}_2 + 2\\text{OH}^- + \\text{IO}_3^-$).'
  },
  {
    id: 'inorg-04',
    chapterId: 'chem-dfblock',
    category: 'd & f-Block',
    prompt: 'Why is $\\text{KMnO}_4$ intensely dark purple even though $\\text{Mn(+7)}$ has a $3d^0$ configuration with zero $d$-electrons?',
    reaction: '$\\text{MnO}_4^- \\; (\\text{Mn}^{7+}: 3d^0) \\longrightarrow \\text{Intense purple}$',
    options: [
      'Ligand-to-Metal Charge Transfer (LMCT) from filled $\\text{O}^{2-}$ $2p$ orbitals to empty $\\text{Mn}$ $3d$ orbitals',
      '$d\\text{-}d$ transitions within $3d$ orbitals',
      'Metal-to-Ligand Charge Transfer (MLCT)',
      'Presence of unpaired electrons in $\\text{K}^+$'
    ],
    answer: 0,
    ncertNote: 'NCERT Class 12 Ch. 8: Both $\\text{MnO}_4^-$ ($d^0$, purple) and $\\text{Cr}_2\\text{O}_7^{2-}$ ($d^0$, orange) owe their intense colour to Ligand-to-Metal Charge Transfer (LMCT), NOT $d\\text{-}d$ transitions — and both are diamagnetic!'
  },
  {
    id: 'inorg-05',
    chapterId: 'chem-dfblock',
    category: 'd & f-Block',
    prompt: 'How do chromate ($\\text{CrO}_4^{2-}$) and dichromate ($\\text{Cr}_2\\text{O}_7^{2-}$) interconvert with pH?',
    reaction: '$2\\text{CrO}_4^{2-} + 2\\text{H}^+ \\rightleftharpoons \\text{Cr}_2\\text{O}_7^{2-} + \\text{H}_2\\text{O}$',
    options: [
      'Yellow $\\text{CrO}_4^{2-}$ dominates in alkaline medium; orange $\\text{Cr}_2\\text{O}_7^{2-}$ in acidic medium',
      'Yellow $\\text{CrO}_4^{2-}$ dominates in acidic medium; orange $\\text{Cr}_2\\text{O}_7^{2-}$ in alkaline medium',
      'Both are green in acidic medium due to reduction to $\\text{Cr}^{3+}$',
      'Dichromate has $\\text{Cr}$ in $+7$ state while chromate has $+6$'
    ],
    answer: 0,
    ncertNote: 'NCERT Class 12 Ch. 8: Acidifying yellow $\\text{CrO}_4^{2-}$ gives orange $\\text{Cr}_2\\text{O}_7^{2-}$; adding alkali reverses it to yellow $\\text{CrO}_4^{2-}$. Both contain tetrahedral $\\text{Cr(VI)}$; dichromate has 6 equivalent terminal $\\text{Cr-O}$ bonds ($163\\text{ pm}$) and 2 longer bridged $\\text{Cr-O}$ bonds ($179\\text{ pm}$, $\\angle\\text{Cr-O-Cr} = 126^\\circ$).'
  },
  {
    id: 'inorg-06',
    chapterId: 'chem-dfblock',
    category: 'd & f-Block',
    prompt: 'In the Chromyl Chloride test ($\\text{K}_2\\text{Cr}_2\\text{O}_7 + \\text{conc. H}_2\\text{SO}_4 + \\text{Cl}^- \\to \\text{CrO}_2\\text{Cl}_2$ red vapours), which chloride does NOT give this test?',
    reaction: '$4\\text{Cl}^- + \\text{Cr}_2\\text{O}_7^{2-} + 6\\text{H}^+ \\longrightarrow 2\\text{CrO}_2\\text{Cl}_2\\uparrow \\text{ (red)} + 3\\text{H}_2\\text{O}$',
    options: [
      '$\\text{NaCl}$',
      '$\\text{KCl}$',
      '$\\text{NH}_4\\text{Cl}$',
      '$\\text{HgCl}_2$ (and covalent chlorides like $\\text{AgCl}, \\text{PbCl}_2, \\text{Hg}_2\\text{Cl}_2$)'
    ],
    answer: 3,
    ncertNote: 'Classic JEE trap: Ionic chlorides ($\\text{NaCl}, \\text{KCl}, \\text{NH}_4\\text{Cl}$) evolve red $\\text{CrO}_2\\text{Cl}_2$ vapours (which dissolve in $\\text{NaOH}$ to yellow $\\text{Na}_2\\text{CrO}_4$). Covalent chlorides ($\\text{AgCl}, \\text{HgCl}_2, \\text{Hg}_2\\text{Cl}_2, \\text{PbCl}_2, \\text{SnCl}_2$) do NOT respond to the chromyl chloride test!'
  },
  {
    id: 'inorg-07',
    chapterId: 'chem-dfblock',
    category: 'd & f-Block',
    prompt: 'Which pair of 4d and 5d transition metals has nearly identical atomic radii ($160\\text{ pm}$ vs $159\\text{ pm}$) due to Lanthanoid Contraction?',
    reaction: '$\\text{Poor shielding by } 4f \\text{ electrons} \\implies \\text{Lanthanoid Contraction}$',
    options: [
      '$\\text{Ti}$ and $\\text{Zr}$',
      '$\\text{Sc}$ and $\\text{Y}$',
      '$\\text{Zr}$ and $\\text{Hf}$ (also $\\text{Nb/Ta}$ and $\\text{Mo/W}$)',
      '$\\text{Fe}$ and $\\text{Ru}$'
    ],
    answer: 2,
    ncertNote: 'NCERT Class 12 Ch. 8: Intervening $4f$ electrons shield poorly, causing $5d$ elements to shrink to almost the exact size of $4d$ congeners ($\\text{Zr} = 160\\text{ pm}, \\text{Hf} = 159\\text{ pm}$). Also, basicity of lanthanoid hydroxides decreases from $\\text{La(OH)}_3$ to $\\text{Lu(OH)}_3$.'
  },
  {
    id: 'inorg-08',
    chapterId: 'chem-dfblock',
    category: 'd & f-Block',
    prompt: 'Identify the correct redox character of $\\text{Ce}^{4+}$, $\\text{Eu}^{2+}$, and $\\text{Yb}^{2+}$ in aqueous solution:',
    reaction: '$\\text{Common stable state of lanthanoids} = +3$',
    options: [
      '$\\text{Ce}^{4+}$ is a strong reducing agent; $\\text{Eu}^{2+}$ and $\\text{Yb}^{2+}$ are strong oxidizing agents',
      '$\\text{Ce}^{4+}$ ($4f^0$) is a strong oxidizing agent; $\\text{Eu}^{2+}$ ($4f^7$) and $\\text{Yb}^{2+}$ ($4f^{14}$) are strong reducing agents',
      'All three are inert toward redox in water',
      '$\\text{Eu}^{2+}$ is oxidizing while $\\text{Yb}^{2+}$ is reducing'
    ],
    answer: 1,
    ncertNote: 'NCERT Class 12 Ch. 8: Despite noble-gas $4f^0$ configuration, $\\text{Ce}^{4+}$ reverts readily to $+3$ ($E^\\circ = +1.74\\text{ V}$, strong oxidant, even oxidizes water slowly). Despite $4f^7/4f^{14}$ stability, $\\text{Eu}^{2+}$ and $\\text{Yb}^{2+}$ readily oxidize back to $+3$, making them strong reducing agents.'
  },
  {
    id: 'inorg-09',
    chapterId: 'chem-dfblock',
    category: 'd & f-Block',
    prompt: 'Why is Copper the ONLY 3d transition metal with a POSITIVE standard electrode potential $E^\\circ(\\text{M}^{2+}/\\text{M}) = +0.34\\text{ V}$?',
    reaction: '$\\text{Cu}(s) \\xrightarrow{\\Delta_a H^\\circ} \\text{Cu}(g) \\xrightarrow{\\text{IE}_1+\\text{IE}_2} \\text{Cu}^{2+}(g) \\xrightarrow{\\Delta_{\\text{hyd}}H^\\circ} \\text{Cu}^{2+}(aq)$',
    options: [
      'Its hydration enthalpy is exceptionally high',
      'Its high enthalpy of atomization and high ionization enthalpies are NOT balanced by its hydration enthalpy',
      'It has a completely filled $3d^{10}$ subshell in $\\text{Cu}^{2+}$',
      'Copper forms insoluble $\\text{CuH}_2$ in water'
    ],
    answer: 1,
    ncertNote: 'NCERT Class 12 Ch. 8: The high energy needed to transform $\\text{Cu}(s) \\to \\text{Cu}^{2+}(g)$ is not compensated by $\\Delta_{\\text{hyd}}H^\\circ$, making $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0.34\\text{ V}$. Consequently, Cu does NOT liberate $\\text{H}_2$ from dilute acids (reacts only with oxidizing acids like $\\text{HNO}_3$ and hot conc. $\\text{H}_2\\text{SO}_4$).'
  },
  {
    id: 'inorg-10',
    chapterId: 'chem-dfblock',
    category: 'd & f-Block',
    prompt: 'The highest manganese fluoride is $\\text{MnF}_4$ ($+4$), whereas the highest oxide is $\\text{Mn}_2\\text{O}_7$ ($+7$). Why does oxygen stabilize higher oxidation states better than fluorine?',
    reaction: '$\\text{MnF}_4 \\; (+4) \\quad \\text{vs} \\quad \\text{Mn}_2\\text{O}_7 \\; (+7)$',
    options: [
      'Oxygen has the ability to form multiple ($p\\pi\\text{-}d\\pi$) bonds with transition metals, whereas fluorine forms only single bonds',
      'Oxygen is more electronegative than fluorine',
      'Fluoride ion is too large to fit around $\\text{Mn}^{7+}$',
      '$\\text{Mn}_2\\text{O}_7$ is purely ionic'
    ],
    answer: 0,
    ncertNote: 'NCERT Class 12 Ch. 8: Because oxygen can form double bonds ($\\text{M=O}$), $\\text{Mn}_2\\text{O}_7$ achieves $+7$ with only 4 oxygen neighbours per Mn (two tetrahedral units sharing an O bridge). Fluorine can only form single bonds, limiting coordination to $\\text{MnF}_4$.'
  },
  {
    id: 'inorg-11',
    chapterId: 'chem-dfblock',
    category: 'd & f-Block',
    prompt: 'Both $\\text{Cr}^{2+}$ and $\\text{Mn}^{3+}$ have $3d^4$ configuration, yet $\\text{Cr}^{2+}$ is REDUCING while $\\text{Mn}^{3+}$ is OXIDIZING because:',
    reaction: '$\\text{Cr}^{2+} (d^4) \\to \\text{Cr}^{3+} (d^3) \\quad ; \\quad \\text{Mn}^{3+} (d^4) \\to \\text{Mn}^{2+} (d^5)$',
    options: [
      '$\\text{Cr}^{3+}$ is diamagnetic',
      '$\\text{Cr}^{2+}$ has a larger ionic radius than $\\text{Mn}^{3+}$',
      '$\\text{Mn}^{2+}$ has stable $t_{2g}^6$ configuration',
      '$\\text{Cr}^{3+}$ has stable half-filled $t_{2g}^3$ level in water, while $\\text{Mn}^{2+}$ has extra-stable half-filled $d^5$ configuration'
    ],
    answer: 3,
    ncertNote: 'NCERT Class 12 Ch. 8: Verbatim NCERT Intext question! In aqueous octahedral $[\\text{Cr(H}_2\\text{O)}_6]^{3+}$, $d^3$ gives half-filled $t_{2g}^3$ stability ($\\text{Cr}^{2+}$ oxidizes easily, hence reducing); $\\text{Mn}^{3+} (d^4) \\to \\text{Mn}^{2+} (d^5)$ gains half-filled $3d^5$ exchange stability (hence oxidizing).'
  },

  // ==================== COORDINATION COMPOUNDS (11) ====================
  {
    id: 'inorg-12',
    chapterId: 'chem-coordination',
    category: 'Coordination Compounds',
    prompt: 'Which option shows the CORRECT increasing ligand field strength order in the NCERT spectrochemical series?',
    reaction: '$\\text{Weak-field (high-spin)} \\longrightarrow \\text{Strong-field (low-spin)}$',
    options: [
      '$\\text{I}^- < \\text{F}^- < \\text{Cl}^- < \\text{NH}_3 < \\text{H}_2\\text{O} < \\text{CO} < \\text{CN}^-$',
      '$\\text{F}^- < \\text{Cl}^- < \\text{I}^- < \\text{H}_2\\text{O} < \\text{CN}^- < \\text{NH}_3 < \\text{CO}$',
      '$\\text{I}^- < \\text{Cl}^- < \\text{F}^- < \\text{H}_2\\text{O} < \\text{NH}_3 < \\text{en} < \\text{CN}^- < \\text{CO}$',
      '$\\text{CO} < \\text{CN}^- < \\text{en} < \\text{NH}_3 < \\text{H}_2\\text{O} < \\text{Cl}^- < \\text{I}^-$'
    ],
    answer: 2,
    ncertNote: 'NCERT Class 12 Ch. 9: Exact order to memorize: $\\text{I}^- < \\text{Br}^- < \\text{SCN}^- < \\text{Cl}^- < \\text{S}^{2-} < \\text{F}^- < \\text{OH}^- < \\text{C}_2\\text{O}_4^{2-} < \\text{H}_2\\text{O} < \\text{NCS}^- < \\text{edta}^{4-} < \\text{NH}_3 < \\text{en} < \\text{CN}^- < \\text{CO}$.'
  },
  {
    id: 'inorg-13',
    chapterId: 'chem-coordination',
    category: 'Coordination Compounds',
    prompt: 'Match the hybridization and magnetism of the classic Nickel trio: $[\\text{Ni(CN)}_4]^{2-}$, $[\\text{NiCl}_4]^{2-}$, and $[\\text{Ni(CO)}_4]$:',
    reaction: '$[\\text{Ni(CN)}_4]^{2-} \\; | \\; [\\text{NiCl}_4]^{2-} \\; | \\; [\\text{Ni(CO)}_4]$',
    options: [
      '$dsp^2$ (diamagnetic) ; $sp^3$ (paramagnetic, $2e^-$) ; $dsp^2$ (diamagnetic)',
      '$sp^3$ (diamagnetic) ; $dsp^2$ (paramagnetic) ; $dsp^2$ (diamagnetic)',
      '$dsp^2$ (diamagnetic) ; $sp^3$ (paramagnetic, $2e^-$) ; $sp^3$ (diamagnetic)',
      '$sp^3$ (paramagnetic) ; $sp^3$ (paramagnetic) ; $sp^3$ (paramagnetic)'
    ],
    answer: 2,
    ncertNote: 'NCERT Class 12 Ch. 9: Top JEE Main trap! $[\\text{Ni(CN)}_4]^{2-}$ ($\\text{Ni}^{2+}, d^8$, strong $\\text{CN}^-$) is $dsp^2$ square planar, diamagnetic. $[\\text{NiCl}_4]^{2-}$ (weak $\\text{Cl}^-$) is $sp^3$ tetrahedral, paramagnetic ($2$ unpaired $e^-$). $[\\text{Ni(CO)}_4]$ ($\\text{Ni}^0$, $3d^8 4s^2 \\to 3d^{10}$ paired) is $sp^3$ tetrahedral yet DIAMAGNETIC!'
  },
  {
    id: 'inorg-14',
    chapterId: 'chem-coordination',
    category: 'Coordination Compounds',
    prompt: 'Compare $[\\text{CoF}_6]^{3-}$ and $[\\text{Co(NH}_3)_6]^{3+}$ in terms of hybridization and unpaired electrons:',
    reaction: '$\\text{Co}^{3+} \\; (3d^6): \\; [\\text{CoF}_6]^{3-} \\; \\text{vs} \\; [\\text{Co(NH}_3)_6]^{3+}$',
    options: [
      'Both are $d^2sp^3$ and diamagnetic',
      '$[\\text{CoF}_6]^{3-}$: $sp^3d^2$ outer-orbital, paramagnetic ($4$ unpaired $e^-$); $[\\text{Co(NH}_3)_6]^{3+}$: $d^2sp^3$ inner-orbital, diamagnetic ($0$ unpaired $e^-$)',
      '$[\\text{CoF}_6]^{3-}$: $d^2sp^3$ diamagnetic; $[\\text{Co(NH}_3)_6]^{3+}$: $sp^3d^2$ paramagnetic ($4$ unpaired $e^-$)',
      'Both are $sp^3d^2$ with $4$ unpaired electrons'
    ],
    answer: 1,
    ncertNote: 'NCERT Class 12 Ch. 9: Weak-field $\\text{F}^-$ keeps $\\text{Co}^{3+}$ ($d^6$) high-spin ($t_{2g}^4 e_g^2$, $4$ unpaired $e^-$, $sp^3d^2$). Strong-field $\\text{NH}_3$ pairs electrons ($t_{2g}^6 e_g^0$, diamagnetic, $d^2sp^3$).'
  },
  {
    id: 'inorg-15',
    chapterId: 'chem-coordination',
    category: 'Coordination Compounds',
    prompt: 'In the brown ring complex $[\\text{Fe(H}_2\\text{O)}_5(\\text{NO})]\\text{SO}_4$, what is the oxidation state of $\\text{Fe}$ and its spin-only magnetic moment?',
    reaction: '$[\\text{Fe(H}_2\\text{O)}_5(\\text{NO}^+)]^{2+}$',
    options: [
      '$\\text{Fe}^{+1}$, $\\mu = \\sqrt{15}\\text{ BM}$ ($3$ unpaired $e^-$)',
      '$\\text{Fe}^{2+}$, $\\mu = \\sqrt{24}\\text{ BM}$ ($4$ unpaired $e^-$)',
      '$\\text{Fe}^{3+}$, $\\mu = \\sqrt{35}\\text{ BM}$ ($5$ unpaired $e^-$)',
      '$\\text{Fe}^0$, $\\mu = 0\\text{ BM}$'
    ],
    answer: 0,
    ncertNote: 'Classic JEE Main trap! In $[\\text{Fe(H}_2\\text{O)}_5\\text{NO}]^{2+}$, NO coordinates as nitrosonium ($\\text{NO}^+$), transferring an electron to $\\text{Fe}^{2+}$ to form $\\text{Fe}^+$ ($3d^7$, high-spin, 3 unpaired electrons $\\implies \\mu = \\sqrt{3(3+2)} = \\sqrt{15} \\approx 3.87\\text{ BM}$).'
  },
  {
    id: 'inorg-16',
    chapterId: 'chem-coordination',
    category: 'Coordination Compounds',
    prompt: 'Which coordination complex is OPTICALLY INACTIVE (superimposable on its mirror image)?',
    reaction: '$\\text{Check plane / centre of symmetry in octahedral complexes}$',
    options: [
      '$[\\text{Co(en)}_3]^{3+}$',
      '$\\text{cis-}[\\text{Co(en)}_2\\text{Cl}_2]^+$',
      '$[\\text{Cr(C}_2\\text{O}_4)_3]^{3-}$',
      '$\\text{trans-}[\\text{Co(en)}_2\\text{Cl}_2]^+$'
    ],
    answer: 3,
    ncertNote: 'NCERT Class 12 Ch. 9: $\\text{trans-}[\\text{Co(en)}_2\\text{Cl}_2]^+$ possesses a plane of symmetry (and centre of inversion), making it optically inactive! Its $\\text{cis}$-isomer and tris-bidentate complexes like $[\\text{Co(en)}_3]^{3+}$ and $[\\text{Cr(ox)}_3]^{3-}$ are chiral ($d/l$ enantiomeric pairs).'
  },
  {
    id: 'inorg-17',
    chapterId: 'chem-coordination',
    category: 'Coordination Compounds',
    prompt: 'Identify the types of structural isomerism shown by (i) $[\\text{Co(NH}_3)_5(\\text{NO}_2)]\\text{Cl}_2$ vs $[\\text{Co(NH}_3)_5(\\text{ONO})]\\text{Cl}_2$, and (ii) $[\\text{Co(NH}_3)_5\\text{SO}_4]\\text{Br}$ vs $[\\text{Co(NH}_3)_5\\text{Br}]\\text{SO}_4$:',
    reaction: '$\\text{(i) Ambidentate } \\text{NO}_2^- / \\text{ONO}^- \\quad ; \\quad \\text{(ii) Counter-ion exchange}$',
    options: [
      '(i) Ionization isomerism; (ii) Linkage isomerism',
      '(i) Geometrical isomerism; (ii) Optical isomerism',
      '(i) Coordination isomerism; (ii) Solvate isomerism',
      '(i) Linkage isomerism; (ii) Ionization isomerism'
    ],
    answer: 3,
    ncertNote: 'NCERT Class 12 Ch. 9: Ambidentate ligands ($\\text{NO}_2^-/\\text{ONO}^-$, $\\text{SCN}^-/\\text{NCS}^-$) cause linkage isomerism (yellow nitro vs red nitrito). Exchange between ligand and counter-ion causes ionization isomerism (distinguished by $\\text{BaCl}_2$ vs $\\text{AgNO}_3$ ppt tests).'
  },
  {
    id: 'inorg-18',
    chapterId: 'chem-coordination',
    category: 'Coordination Compounds',
    prompt: 'Due to synergic $\\pi$-back-bonding in metal carbonyls, what is the correct INCREASING order of $\\text{C-O}$ bond length?',
    reaction: '$\\text{Filled } M(d\\pi) \\longrightarrow \\text{Empty } \\text{CO}(\\pi^*) \\text{ back-donation}$',
    options: [
      '$[\\text{V(CO)}_6]^- < [\\text{Cr(CO)}_6] < [\\text{Mn(CO)}_6]^+$',
      '$[\\text{Cr(CO)}_6] < [\\text{Mn(CO)}_6]^+ < [\\text{V(CO)}_6]^-$',
      '$[\\text{Mn(CO)}_6]^+ < [\\text{Cr(CO)}_6] < [\\text{V(CO)}_6]^-$',
      'All three have identical $\\text{C-O}$ bond lengths'
    ],
    answer: 2,
    ncertNote: 'NCERT Class 12 Ch. 9: Greater negative charge on the metal increases $d\\pi \\to \\pi^*(\\text{CO})$ back-donation, which strengthens the $\\text{M-C}$ bond and WEAKENS (lengthens) the $\\text{C-O}$ bond! Hence $\\text{C-O}$ length: $[\\text{Mn(CO)}_6]^+ < [\\text{Cr(CO)}_6] < [\\text{V(CO)}_6]^-$ (and $\\text{C-O}$ bond order / IR stretching frequency follows the exact reverse order).'
  },
  {
    id: 'inorg-19',
    chapterId: 'chem-coordination',
    category: 'Coordination Compounds',
    prompt: 'Why are low-spin tetrahedral complexes almost NEVER observed?',
    reaction: '$\\Delta_t = \\frac{4}{9}\\Delta_o$',
    options: [
      'Tetrahedral complexes have $\\Delta_t = \\frac{9}{4}\\Delta_o$',
      'The splitting energy $\\Delta_t = \\frac{4}{9}\\Delta_o$ is too small to overcome pairing energy ($\\Delta_t < P$)',
      'Tetrahedral complexes always have $d^{10}$ ions',
      'Pairing energy $P$ is zero in tetrahedral geometry'
    ],
    answer: 1,
    ncertNote: 'NCERT Class 12 Ch. 9: With only 4 ligands pointing between axes, $\\Delta_t = \\frac{4}{9}\\Delta_o$. Since $\\Delta_t$ is almost always smaller than pairing energy $P$, tetrahedral complexes remain high-spin.'
  },
  {
    id: 'inorg-20',
    chapterId: 'chem-coordination',
    category: 'Coordination Compounds',
    prompt: 'Which aqua/oxalato complex of $\\text{Co}^{3+}$ is unexpectedly DIAMAGNETIC (low-spin $d^2sp^3$)?',
    reaction: '$\\text{Co}^{3+} \\; (3d^6) \\text{ high positive charge increases } \\Delta_o$',
    options: [
      '$[\\text{Co(H}_2\\text{O)}_6]^{3+}$ and $[\\text{Co(C}_2\\text{O}_4)_3]^{3-}$',
      '$[\\text{CoF}_6]^{3-}$',
      '$[\\text{Co(H}_2\\text{O)}_6]^{2+}$',
      '$[\\text{Fe(H}_2\\text{O)}_6]^{3+}$'
    ],
    answer: 0,
    ncertNote: 'NCERT Class 12 Ch. 9: Major JEE Main exception! With high-charge $\\text{Co}^{3+}$, even O-donor ligands like $\\text{H}_2\\text{O}$ and $\\text{C}_2\\text{O}_4^{2-}$ produce $\\Delta_o > P$, making $[\\text{Co(H}_2\\text{O)}_6]^{3+}$ and $[\\text{Co(ox)}_3]^{3-}$ diamagnetic ($t_{2g}^6$). Only $[\\text{CoF}_6]^{3-}$ and $[\\text{CoF}_3(\\text{H}_2\\text{O})_3]$ are high-spin paramagnetic for $\\text{Co}^{3+}$!'
  },
  {
    id: 'inorg-21',
    chapterId: 'chem-coordination',
    category: 'Coordination Compounds',
    prompt: 'Three hydrate isomers of $\\text{CrCl}_3\\cdot 6\\text{H}_2\\text{O}$ react with excess $\\text{AgNO}_3$. Which isomer precipitates ONLY $1\\text{ mol}$ of $\\text{AgCl}$ per mole of complex?',
    reaction: '$\\text{Isomer} + \\text{excess AgNO}_3 \\longrightarrow 1\\text{ mol AgCl}\\downarrow$',
    options: [
      '$[\\text{Cr(H}_2\\text{O)}_4\\text{Cl}_2]\\text{Cl}\\cdot 2\\text{H}_2\\text{O}$ (dark green)',
      '$[\\text{Cr(H}_2\\text{O)}_5\\text{Cl}]\\text{Cl}_2\\cdot\\text{H}_2\\text{O}$ (grey-green)',
      '$[\\text{Cr(H}_2\\text{O)}_6]\\text{Cl}_3$ (violet)',
      '$[\\text{Cr(H}_2\\text{O)}_3\\text{Cl}_3]\\cdot 3\\text{H}_2\\text{O}$'
    ],
    answer: 0,
    ncertNote: 'NCERT Class 12 Ch. 9: Only ionizable counter-ion $\\text{Cl}^-$ outside the coordination sphere precipitates with $\\text{AgNO}_3$. Dark green $[\\text{Cr(H}_2\\text{O)}_4\\text{Cl}_2]\\text{Cl}\\cdot 2\\text{H}_2\\text{O}$ has $1$ counter-ion $\\text{Cl}^-$ ($\\to 1\\text{ AgCl}$); violet gives $3\\text{ AgCl}$; grey-green gives $2\\text{ AgCl}$.'
  },
  {
    id: 'inorg-22',
    chapterId: 'chem-coordination',
    category: 'Coordination Compounds',
    prompt: 'Facial ($\\text{fac}$) and Meridional ($\\text{mer}$) geometrical isomers are exhibited by which octahedral complex type?',
    reaction: '$\\text{Example: } [\\text{Co(NH}_3)_3(\\text{NO}_2)_3]$',
    options: [
      '$[\\text{Ma}_4\\text{b}_2]$',
      '$[\\text{M(AA)}_3]$',
      '$[\\text{Ma}_5\\text{b}]$',
      '$[\\text{Ma}_3\\text{b}_3]$'
    ],
    answer: 3,
    ncertNote: 'NCERT Class 12 Ch. 9: Octahedral $[\\text{Ma}_3\\text{b}_3]$ complexes (like $[\\text{Co(NH}_3)_3(\\text{NO}_2)_3]$) exist as $\\text{fac}$ (three identical ligands at adjacent corners of one triangular face, all $90^\\circ$) and $\\text{mer}$ (around a meridian, with one $180^\\circ$ pair).'
  },

  // ==================== CHEMICAL BONDING & PERIODICITY (12) ====================
  {
    id: 'inorg-23',
    chapterId: 'chem-bonding',
    category: 'Chemical Bonding',
    prompt: 'What is the correct INCREASING order of Lewis acidic strength of boron trihalides (classic back-bonding exception)?',
    reaction: '$\\text{Compare } \\text{BF}_3, \\; \\text{BCl}_3, \\; \\text{BBr}_3, \\; \\text{BI}_3$',
    options: [
      '$\\text{BI}_3 < \\text{BBr}_3 < \\text{BCl}_3 < \\text{BF}_3$',
      '$\\text{BCl}_3 < \\text{BF}_3 < \\text{BBr}_3 < \\text{BI}_3$',
      '$\\text{BF}_3 < \\text{BCl}_3 < \\text{BBr}_3 < \\text{BI}_3$',
      '$\\text{BF}_3 < \\text{BI}_3 < \\text{BBr}_3 < \\text{BCl}_3$'
    ],
    answer: 2,
    ncertNote: 'NCERT Class 11 Ch. 11: Contrary to electronegativity expectation, $\\text{BF}_3$ is the WEAKEST Lewis acid because $2p\\pi(\\text{F}) \\to 2p\\pi(\\text{B})$ back-bonding is most effective (same-size orbitals), quenching boron\'s electron deficiency. Back-bonding decreases from F to I, so acidity increases: $\\text{BF}_3 < \\text{BCl}_3 < \\text{BBr}_3 < \\text{BI}_3$.'
  },
  {
    id: 'inorg-24',
    chapterId: 'chem-periodic',
    category: 'Periodic Trends',
    prompt: 'Which halogen has the MOST NEGATIVE electron gain enthalpy ($\\Delta_{eg}H$), and why?',
    reaction: '$\\text{Order of } |\\Delta_{eg}H|: \\; \\text{Cl} > \\text{F} > \\text{Br} > \\text{I}$',
    options: [
      'Fluorine — highest electronegativity',
      'Chlorine — incoming electron faces stronger interelectronic repulsion in the compact $2p$ subshell of $\\text{F}$ than in the $3p$ subshell of $\\text{Cl}$',
      'Bromine — presence of vacant $3d$ orbitals',
      'Iodine — largest atomic radius'
    ],
    answer: 1,
    ncertNote: 'NCERT Class 11 Ch. 3: $\\Delta_{eg}H(\\text{Cl}) = -349\\text{ kJ/mol}$ is more negative than $\\text{F}$ ($-328\\text{ kJ/mol}$). The exact same Period-2 vs Period-3 anomaly occurs in Group 16: $\\text{S} > \\text{Se} > \\text{Te} > \\text{Po} > \\text{O}$ (oxygen has the LEAST negative $\\Delta_{eg}H$ in Group 16!).'
  },
  {
    id: 'inorg-25',
    chapterId: 'chem-periodic',
    category: 'Periodic Trends',
    prompt: 'Select the CORRECT increasing order of first ionization enthalpy ($\\text{IE}_1$) across Period 2 elements $\\text{B}, \\text{Be}, \\text{C}, \\text{O}, \\text{N}$:',
    reaction: '$\\text{Watch the } \\text{Be/B} \\text{ and } \\text{N/O} \\text{ anomalies!}$',
    options: [
      '$\\text{Be} < \\text{B} < \\text{C} < \\text{N} < \\text{O}$',
      '$\\text{B} < \\text{Be} < \\text{C} < \\text{O} < \\text{N}$',
      '$\\text{B} < \\text{Be} < \\text{O} < \\text{C} < \\text{N}$',
      '$\\text{Be} < \\text{C} < \\text{B} < \\text{O} < \\text{N}$'
    ],
    answer: 1,
    ncertNote: 'NCERT Class 11 Ch. 3: $\\text{IE}_1(\\text{Be}) > \\text{IE}_1(\\text{B})$ because removing a penetrating $2s$ electron from filled $2s^2$ requires more energy than a $2p^1$ electron. $\\text{IE}_1(\\text{N}) > \\text{IE}_1(\\text{O})$ due to half-filled $2p^3$ stability in N (and paired $2p$ repulsion in O). Note: for $\\text{IE}_2$, the order flips to $\\text{O} > \\text{N}$!'
  },
  {
    id: 'inorg-26',
    chapterId: 'chem-bonding',
    category: 'Chemical Bonding & MOT',
    prompt: 'Using Molecular Orbital Theory (MOT), arrange $\\text{O}_2^+, \\text{O}_2, \\text{O}_2^-, \\text{O}_2^{2-}$ in DECREASING order of bond order (and bond dissociation energy):',
    reaction: '$\\text{MOT: } \\text{O}_2 \\text{ has } 2 \\text{ unpaired } e^- \\text{ in } \\pi^*_{2p}$',
    options: [
      '$\\text{O}_2^+ \\; (2.5) > \\text{O}_2 \\; (2.0) > \\text{O}_2^- \\; (1.5) > \\text{O}_2^{2-} \\; (1.0)$',
      '$\\text{O}_2^{2-} > \\text{O}_2^- > \\text{O}_2 > \\text{O}_2^+$',
      '$\\text{O}_2 > \\text{O}_2^+ > \\text{O}_2^- > \\text{O}_2^{2-}$',
      '$\\text{O}_2^+ > \\text{O}_2^{2-} > \\text{O}_2 > \\text{O}_2^-$'
    ],
    answer: 0,
    ncertNote: 'NCERT Class 11 Ch. 4: Removing an antibonding $\\pi^*_{2p}$ electron from $\\text{O}_2$ increases bond order to $2.5$ ($\\text{O}_2^+$); adding electrons to $\\pi^*_{2p}$ lowers it ($1.5$ for superoxide $\\text{O}_2^-$, $1.0$ for peroxide $\\text{O}_2^{2-}$). Only $\\text{O}_2^{2-}$ is diamagnetic; the other three are paramagnetic!'
  },
  {
    id: 'inorg-27',
    chapterId: 'chem-bonding',
    category: 'Chemical Bonding & MOT',
    prompt: 'Due to $s\\text{-}p$ mixing ($\\pi_{2p_x}, \\pi_{2p_y}$ below $\\sigma_{2p_z}$) up to $\\text{N}_2$, what are the magnetic properties of $\\text{B}_2$ and $\\text{C}_2$?',
    reaction: '$\\text{Energy order up to } 14\\,e^-: \\; (\\pi_{2p_x} = \\pi_{2p_y}) < \\sigma_{2p_z}$',
    options: [
      'Both $\\text{B}_2$ and $\\text{C}_2$ are diamagnetic',
      'Both $\\text{B}_2$ and $\\text{C}_2$ are paramagnetic',
      '$\\text{B}_2$ is diamagnetic; $\\text{C}_2$ is paramagnetic with $1\\sigma + 1\\pi$ bond',
      '$\\text{B}_2$ is paramagnetic ($2$ unpaired $e^-$ in $\\pi_{2p}$); $\\text{C}_2$ is diamagnetic with BOTH bonds being $\\pi$-bonds'
    ],
    answer: 3,
    ncertNote: 'NCERT Class 11 Ch. 4: Because $\\pi_{2p}$ lies below $\\sigma_{2p_z}$ up to $\\text{N}_2$, $\\text{B}_2$ ($10\\,e^-$) has $\\pi_{2p_x}^1 \\pi_{2p_y}^1$ (paramagnetic, BO = 1) and $\\text{C}_2$ ($12\\,e^-$) has $\\pi_{2p_x}^2 \\pi_{2p_y}^2$ (diamagnetic, BO = 2 consisting of TWO $\\pi$ bonds — a favourite NCERT fact!).'
  },
  {
    id: 'inorg-28',
    chapterId: 'chem-bonding',
    category: 'Chemical Bonding & VSEPR',
    prompt: 'Match the VSEPR molecular shapes of $\\text{XeF}_2$, $\\text{XeF}_4$, $\\text{XeOF}_4$, and $\\text{XeF}_6$:',
    reaction: '$\\text{Steric numbers } 5, \\; 6, \\; 6, \\; 7 \\text{ around Xe}$',
    options: [
      'Bent ; Tetrahedral ; Trigonal bipyramidal ; Regular octahedral',
      'Linear ; Tetrahedral ; Square planar ; Pentagonal bipyramidal',
      'Linear ; Square planar ; Square pyramidal ; Distorted octahedral',
      'Linear ; See-saw ; Square pyramidal ; Regular octahedral'
    ],
    answer: 2,
    ncertNote: 'NCERT Class 12 Ch. 7: $\\text{XeF}_2$ ($2\\text{ bp} + 3\\text{ lp} \\to$ linear), $\\text{XeF}_4$ ($4\\text{ bp} + 2\\text{ lp} \\to$ square planar), $\\text{XeOF}_4$ ($5\\text{ bp} + 1\\text{ lp} \\to$ square pyramidal), $\\text{XeF}_6$ ($6\\text{ bp} + 1\\text{ lp} \\to$ distorted octahedral).'
  },
  {
    id: 'inorg-29',
    chapterId: 'chem-bonding',
    category: 'Chemical Bonding',
    prompt: 'Why is the dipole moment of $\\text{NH}_3$ ($1.47\\text{ D}$) much larger than that of $\\text{NF}_3$ ($0.23\\text{ D}$) even though $\\text{F}$ is far more electronegative than $\\text{H}$?',
    reaction: '$\\mu(\\text{NH}_3) = 4.90 \\times 10^{-30}\\text{ C}\\cdot\\text{m} \\; \\gg \\; \\mu(\\text{NF}_3) = 0.80 \\times 10^{-30}\\text{ C}\\cdot\\text{m}$',
    options: [
      '$\\text{NF}_3$ is planar while $\\text{NH}_3$ is pyramidal',
      '$\\text{N-F}$ bonds are completely non-polar',
      'In $\\text{NH}_3$, the lone-pair orbital dipole and resultant $\\text{N-H}$ bond dipoles point in the SAME direction; in $\\text{NF}_3$, they OPPOSE each other',
      '$\\text{NH}_3$ has a smaller bond angle than $\\text{NF}_3$'
    ],
    answer: 2,
    ncertNote: 'NCERT Class 11 Ch. 4: In $\\text{NH}_3$, $\\text{H} \\to \\text{N}$ bond moments reinforce the N lone-pair dipole. In $\\text{NF}_3$, $\\text{N} \\to \\text{F}$ bond moments oppose the N lone-pair dipole, partially cancelling out.'
  },
  {
    id: 'inorg-30',
    chapterId: 'chem-bonding',
    category: 'Chemical Bonding',
    prompt: 'Why does o-nitrophenol have a lower boiling point and higher steam volatility than p-nitrophenol?',
    reaction: '$\\text{o-Nitrophenol (steam-volatile)} \\quad \\text{vs} \\quad \\text{p-Nitrophenol (less volatile)}$',
    options: [
      'p-Nitrophenol has a higher molecular mass',
      'o-Nitrophenol forms intramolecular H-bonding (discrete molecules), whereas p-nitrophenol forms intermolecular H-bonding (associated molecules)',
      'o-Nitrophenol forms stronger intermolecular H-bonds',
      'p-Nitrophenol is ionic at room temperature'
    ],
    answer: 1,
    ncertNote: 'NCERT Class 11 Ch. 4 & Class 12 Ch. 11: Intramolecular H-bonding in o-nitrophenol chelates $-\\text{OH}$ with $-\\text{NO}_2$, preventing intermolecular association and lowering b.p. Intermolecular H-bonding in p-nitrophenol raises its b.p. and water solubility.'
  },
  {
    id: 'inorg-31',
    chapterId: 'chem-bonding',
    category: 'Chemical Bonding & VSEPR',
    prompt: 'According to Bent\'s rule in trigonal bipyramidal $\\text{PCl}_3\\text{F}_2$, where do the two fluorine atoms sit, and what is its net dipole moment?',
    reaction: '$\\text{PCl}_3\\text{F}_2 \\; (sp^3d \\text{ TBP})$',
    options: [
      'Both $\\text{F}$ axial (more electronegative atoms prefer axial $p$-rich orbitals); $\\mu = 0$',
      'Both $\\text{F}$ equatorial; $\\mu \\neq 0$',
      'One $\\text{F}$ axial and one $\\text{F}$ equatorial; $\\mu \\neq 0$',
      'Both $\\text{F}$ axial; $\\mu \\neq 0$'
    ],
    answer: 0,
    ncertNote: 'In TBP ($sp^3d$), lone pairs and less electronegative groups occupy equatorial ($sp^2$, higher $s$-character) positions, while more electronegative atoms ($\\text{F}$) occupy axial ($pd$, lower $s$-character) positions. Thus $\\text{PCl}_3\\text{F}_2$ is symmetric with $\\mu = 0$, whereas $\\text{PCl}_2\\text{F}_3$ has $\\mu \\neq 0$!'
  },
  {
    id: 'inorg-32',
    chapterId: 'chem-periodic',
    category: 'Periodic Trends',
    prompt: 'Which set contains ONLY AMPHOTERIC oxides (reacting with both acids and alkalis) as per NCERT?',
    reaction: '$\\text{Amphoteric oxide} + \\text{H}^+ / \\text{OH}^- \\longrightarrow \\text{Salt} + \\text{H}_2\\text{O}$',
    options: [
      '$\\text{CO}, \\; \\text{NO}, \\; \\text{N}_2\\text{O}$',
      '$\\text{Cl}_2\\text{O}_7, \\; \\text{SO}_3, \\; \\text{N}_2\\text{O}_5, \\; \\text{P}_4\\text{O}_{10}$',
      '$\\text{Na}_2\\text{O}, \\; \\text{CaO}, \\; \\text{MgO}, \\; \\text{BaO}$',
      '$\\text{Al}_2\\text{O}_3, \\; \\text{ZnO}, \\; \\text{BeO}, \\; \\text{PbO}$'
    ],
    answer: 3,
    ncertNote: 'NCERT Class 11 Ch. 3: Amphoteric oxides include $\\text{BeO}, \\text{Al}_2\\text{O}_3, \\text{Ga}_2\\text{O}_3, \\text{ZnO}, \\text{SnO}, \\text{SnO}_2, \\text{PbO}, \\text{PbO}_2, \\text{As}_2\\text{O}_3, \\text{Cr}_2\\text{O}_3, \\text{V}_2\\text{O}_5$. Watch the trap: $\\text{CO}, \\text{NO}, \\text{N}_2\\text{O}$ are NEUTRAL oxides, not amphoteric!'
  },
  {
    id: 'inorg-33',
    chapterId: 'chem-periodic',
    category: 'Periodic Trends',
    prompt: 'Due to diagonal relationship (similar charge/radius ratio), $\\text{Be}$ resembles $\\text{Al}$ in all EXCEPT which property?',
    reaction: '$\\text{Diagonal pair: } \\text{Be} \\longleftrightarrow \\text{Al}$',
    options: [
      'Both become passive toward $\\text{conc. HNO}_3$ due to a protective oxide film',
      'Both form amphoteric oxides and hydroxides ($\\text{Be(OH)}_2, \\text{Al(OH)}_3$)',
      'Both form covalent bridged chlorides that act as Lewis acids',
      'Both have a maximum coordination number of $6$ in complexes like $[\\text{MF}_6]^{3-}$'
    ],
    answer: 3,
    ncertNote: 'NCERT Class 11 Ch. 10: $\\text{Be}$ (Period 2, no vacant $d$-orbitals) has a MAXIMUM coordination number of $4$ ($[\\text{BeF}_4]^{2-}$), whereas $\\text{Al}$ (Period 3) can expand its covalency to $6$ ($[\\text{AlF}_6]^{3-}$).'
  },
  {
    id: 'inorg-34',
    chapterId: 'chem-bonding',
    category: 'Chemical Bonding',
    prompt: 'Why is the bond angle in $\\text{OCl}_2$ ($111^\\circ$) LARGER than in $\\text{H}_2\\text{O}$ ($104.5^\\circ$), while $\\text{OF}_2$ ($103^\\circ$) is SMALLER?',
    reaction: '$\\angle\\text{Cl-O-Cl} \\; (111^\\circ) > \\angle\\text{H-O-H} \\; (104.5^\\circ) > \\angle\\text{F-O-F} \\; (103^\\circ)$',
    options: [
      '$\\text{Cl}$ is more electronegative than $\\text{F}$',
      '$\\text{OCl}_2$ is $sp$-hybridized',
      'In $\\text{OF}_2$, high EN of $\\text{F}$ pulls bond pairs away from O (reducing bp-bp repulsion); in $\\text{OCl}_2$, steric crowding of bulky Cl atoms (and $p\\pi\\text{-}d\\pi$ interaction) widens the angle',
      '$\\text{OF}_2$ has three lone pairs on oxygen'
    ],
    answer: 2,
    ncertNote: 'In $\\text{OF}_2$, highly electronegative $\\text{F}$ draws bonding electrons toward itself, letting lone pairs compress $\\angle\\text{FOF}$ to $103^\\circ$. In $\\text{OCl}_2$, bulky $\\text{Cl}$ atoms repel sterically, opening $\\angle\\text{ClOCl}$ to $111^\\circ$ (greater than $109.5^\\circ$!).'
  },

  // ==================== p-BLOCK ELEMENTS (6) ====================
  {
    id: 'inorg-35',
    chapterId: 'chem-pblock',
    category: 'p-Block Elements',
    prompt: 'Because of the Inert Pair Effect (reluctance of $6s^2$ electrons to participate in bonding), which stability order is CORRECT?',
    reaction: '$\\text{Heavier p-block elements favour } (G - 2) \\text{ oxidation state}$',
    options: [
      '$\\text{Tl}^{3+} > \\text{Tl}^+$, $\\text{Pb}^{4+} > \\text{Pb}^{2+}$, $\\text{Bi}^{5+} > \\text{Bi}^{3+}$',
      '$\\text{Tl}^+ > \\text{Tl}^{3+}$, $\\text{Pb}^{2+} > \\text{Pb}^{4+}$, $\\text{Bi}^{3+} > \\text{Bi}^{5+}$',
      '$\\text{Sn}^{2+} > \\text{Sn}^{4+}$ and $\\text{Pb}^{4+} > \\text{Pb}^{2+}$',
      '$\\text{In}^+ > \\text{In}^{3+}$ and $\\text{Ge}^{2+} > \\text{Ge}^{4+}$'
    ],
    answer: 1,
    ncertNote: 'NCERT Class 11 & 12 p-Block: Poor shielding by intervening $d$ and $f$ electrons pulls $6s^2$ tightly in $\\text{Tl}, \\text{Pb}, \\text{Bi}$. Thus $\\text{Tl}^+, \\text{Pb}^{2+}, \\text{Bi}^{3+}$ are much more stable — making $\\text{PbO}_2$ and $\\text{Bi(V)}$ strong oxidizing agents, and $\\text{TlI}_3$ actually $\\text{Tl}^+\\text{I}_3^-$!'
  },
  {
    id: 'inorg-36',
    chapterId: 'chem-pblock',
    category: 'p-Block Elements',
    prompt: 'Match the basicity (number of ionizable $\\text{P-OH}$ protons) and $\\text{P-H}$ bonds of $\\text{H}_3\\text{PO}_2$, $\\text{H}_3\\text{PO}_3$, and $\\text{H}_3\\text{PO}_4$:',
    reaction: '$\\text{Only } \\text{P-OH} \\text{ is acidic; } \\text{P-H} \\text{ gives reducing character}$',
    options: [
      '$\\text{H}_3\\text{PO}_2$: monobasic ($2\\text{ P-H}$); $\\text{H}_3\\text{PO}_3$: dibasic ($1\\text{ P-H}$); $\\text{H}_3\\text{PO}_4$: tribasic ($0\\text{ P-H}$)',
      'All three are tribasic with zero $\\text{P-H}$ bonds',
      '$\\text{H}_3\\text{PO}_2$: dibasic ($1\\text{ P-H}$); $\\text{H}_3\\text{PO}_3$: monobasic ($2\\text{ P-H}$); $\\text{H}_3\\text{PO}_4$: tribasic',
      '$\\text{H}_3\\text{PO}_2$: tribasic; $\\text{H}_3\\text{PO}_3$: dibasic; $\\text{H}_3\\text{PO}_4$: monobasic'
    ],
    answer: 0,
    ncertNote: 'NCERT Class 12 Ch. 7: Every phosphorus oxoacid has at least one $\\text{P=O}$ and one $\\text{P-OH}$ bond. $\\text{H}_3\\text{PO}_2$ (hypophosphorous) has $2\\text{ P-H}$ bonds (monobasic, strong reducing agent, reduces $\\text{AgNO}_3 \\to \\text{Ag}$); $\\text{H}_3\\text{PO}_3$ has $1\\text{ P-H}$ (dibasic); $\\text{H}_3\\text{PO}_4$ has $0\\text{ P-H}$ (tribasic, non-reducing).'
  },
  {
    id: 'inorg-37',
    chapterId: 'chem-pblock',
    category: 'p-Block Elements',
    prompt: 'What is the true oxidation state of sulphur and the special linkage present in Marshall\'s acid ($\\text{H}_2\\text{S}_2\\text{O}_8$) and Caro\'s acid ($\\text{H}_2\\text{SO}_5$)?',
    reaction: '$\\text{H}_2\\text{S}_2\\text{O}_8 \\; (\\text{peroxodisulphuric acid}) \\quad ; \\quad \\text{H}_2\\text{SO}_5$',
    options: [
      '$+6$ in BOTH, because each contains one peroxo ($\\text{-O-O-}$) linkage (two oxygens in $-1$ state)',
      '$+7$ and $+8$ respectively, with an $\\text{S-S}$ bond',
      '$+6$ in BOTH, with an $\\text{S-O-S}$ linkage (like oleum $\\text{H}_2\\text{S}_2\\text{O}_7$)',
      '$+5$ in $\\text{H}_2\\text{S}_2\\text{O}_8$ and $+6$ in $\\text{H}_2\\text{SO}_5$'
    ],
    answer: 0,
    ncertNote: 'NCERT Class 12 Ch. 7: Sulphur cannot exceed its group oxidation state of $+6$! Both Caro\'s acid ($\\text{H}_2\\text{SO}_5$) and Marshall\'s acid ($\\text{H}_2\\text{S}_2\\text{O}_8$) have one peroxo ($\\text{-O-O-}$) bond, so S is strictly $+6$. Note: Oleum ($\\text{H}_2\\text{S}_2\\text{O}_7$) has an $\\text{S-O-S}$ bond (no peroxo).'
  },
  {
    id: 'inorg-38',
    chapterId: 'chem-pblock',
    category: 'p-Block Elements',
    prompt: 'In diborane ($\\text{B}_2\\text{H}_6$), how many atoms lie in one plane, and what are the bond types?',
    reaction: '$\\text{B}_2\\text{H}_6: \\; \\text{terminal B-H vs bridging B-H-B}$',
    options: [
      'All $8$ atoms are coplanar; six $2\\text{c-}2e^-$ bonds',
      '$6$ atoms are coplanar; two $2\\text{c-}2e^-$ bridges and four $3\\text{c-}2e^-$ terminal bonds',
      '$4$ atoms are coplanar; B is $sp^2$ hybridized',
      '$6$ atoms ($2\\text{ B} + 4\\text{ terminal H}$) are coplanar; four $2\\text{c-}2e^-$ terminal bonds and two $3\\text{c-}2e^-$ banana bridges (B is $sp^3$)'
    ],
    answer: 3,
    ncertNote: 'NCERT Class 11 Ch. 11: In $\\text{B}_2\\text{H}_6$, each B is $sp^3$; four terminal $\\text{B-H}$ bonds + two B atoms lie in one plane, while the two bridging H atoms lie perpendicular above and below this plane as $3\\text{c-}2e^-$ banana bonds. Heating $\\text{B}_2\\text{H}_6$ with $\\text{NH}_3$ (1:2) gives borazine ($\\text{B}_3\\text{N}_3\\text{H}_6$, inorganic benzene).'
  },
  {
    id: 'inorg-39',
    chapterId: 'chem-pblock',
    category: 'p-Block Elements',
    prompt: 'White phosphorus ($\\text{P}_4$) reacts with warm aqueous $\\text{NaOH}$ in an inert $\\text{CO}_2$ atmosphere to disproportionate into:',
    reaction: '$\\text{P}_4 + 3\\text{NaOH} + 3\\text{H}_2\\text{O} \\xrightarrow{\\Delta, \\text{ CO}_2} \\; ?$',
    options: [
      '$\\text{P}_2\\text{H}_4 + \\text{Na}_2\\text{HPO}_3$',
      '$\\text{PH}_3\\uparrow + 3\\text{Na}_3\\text{PO}_4$',
      '$\\text{PH}_3\\uparrow + 3\\text{NaH}_2\\text{PO}_2$ (sodium hypophosphite)',
      'White phosphorus does not react with $\\text{NaOH}$'
    ],
    answer: 2,
    ncertNote: 'NCERT Class 12 Ch. 7: Strained tetrahedral white $\\text{P}_4$ ($60^\\circ$ bond angles) disproportionates in $\\text{NaOH}$ to $\\text{PH}_3$ ($-3$) and $\\text{NaH}_2\\text{PO}_2$ ($+1$). Polymeric red phosphorus is far less reactive and does NOT react with $\\text{NaOH}$!'
  },
  {
    id: 'inorg-40',
    chapterId: 'chem-pblock',
    category: 'p-Block Elements',
    prompt: 'Identify the products when $\\text{Cl}_2$ reacts with (i) cold dilute $\\text{NaOH}$ and (ii) hot concentrated $\\text{NaOH}$:',
    reaction: '$\\text{Cl}_2 + \\text{NaOH} \\xrightarrow{\\text{cold, dil.}} \\text{A} \\quad ; \\quad \\xrightarrow{\\text{hot, conc.}} \\text{B}$',
    options: [
      'A = $\\text{NaCl} + \\text{NaClO}_3$; B = $\\text{NaCl} + \\text{NaOCl}$',
      'A = $\\text{NaCl} + \\text{NaOCl}$ (hypochlorite); B = $\\text{NaCl} + \\text{NaClO}_3$ (chlorate)',
      'A = $\\text{NaCl} + \\text{O}_2$; B = $\\text{NaCl} + \\text{NaClO}_4$',
      'Both give $\\text{NaCl} + \\text{NaClO}_3$'
    ],
    answer: 1,
    ncertNote: 'NCERT Class 12 Ch. 7: Cold/dilute $\\text{NaOH} + \\text{Cl}_2 \\to \\text{NaCl} + \\text{NaOCl} + \\text{H}_2\\text{O}$; hot/conc. $\\text{NaOH} + \\text{Cl}_2 \\to 5\\text{NaCl} + \\text{NaClO}_3 + 3\\text{H}_2\\text{O}$. Contrast with $\\text{F}_2$ (never disproportionates!): cold/dil. $\\text{NaOH} \\to \\text{NaF} + \\text{OF}_2$; hot/conc. $\\text{NaOH} \\to \\text{NaF} + \\text{O}_2$.'
  },

  // ==================== PRACTICAL CHEMISTRY & SALT ANALYSIS (10) ====================
  {
    id: 'inorg-41',
    chapterId: 'chem-salt',
    category: 'Salt Analysis',
    prompt: 'Match the precipitate colours and $\\text{NH}_4\\text{OH}$ solubility of $\\text{AgCl}$, $\\text{AgBr}$, and $\\text{AgI}$:',
    reaction: '$\\text{X}^- + \\text{AgNO}_3 \\longrightarrow \\text{AgX}\\downarrow \\xrightarrow{\\text{aq. NH}_4\\text{OH}} \\; ?$',
    options: [
      '$\\text{AgCl}$: yellow (insoluble); $\\text{AgBr}$: white (soluble); $\\text{AgI}$: pale yellow (soluble)',
      '$\\text{AgCl}$: curdy white (freely soluble); $\\text{AgBr}$: pale yellow (sparingly soluble); $\\text{AgI}$: yellow (insoluble)',
      'All three are white and completely soluble in $\\text{NH}_4\\text{OH}$',
      '$\\text{AgCl}$: white (insoluble); $\\text{AgI}$: yellow (freely soluble)'
    ],
    answer: 1,
    ncertNote: 'NCERT Practical Chemistry: $\\text{AgCl}$ dissolves easily in $\\text{NH}_4\\text{OH}$ forming $[\\text{Ag(NH}_3)_2]^+$; $\\text{AgBr}$ (pale yellow) is sparingly soluble; $\\text{AgI}$ (bright yellow, lowest $K_{sp}$) is insoluble in $\\text{NH}_4\\text{OH}$!'
  },
  {
    id: 'inorg-42',
    chapterId: 'chem-salt',
    category: 'Salt Analysis',
    prompt: 'Match the precipitate colours of Group II & Group IV metal sulphides: $\\text{CuS}$, $\\text{CdS}$, $\\text{ZnS}$, and $\\text{MnS}$:',
    reaction: '$\\text{M}^{2+} + \\text{H}_2\\text{S} \\longrightarrow \\text{MS}\\downarrow$',
    options: [
      '$\\text{CuS}$: black; $\\text{CdS}$: yellow; $\\text{ZnS}$: white; $\\text{MnS}$: buff / flesh-pink',
      '$\\text{CuS}$: blue; $\\text{CdS}$: white; $\\text{ZnS}$: yellow; $\\text{MnS}$: black',
      '$\\text{CuS}$: black; $\\text{CdS}$: orange; $\\text{ZnS}$: pink; $\\text{MnS}$: white',
      '$\\text{CuS}$: green; $\\text{CdS}$: yellow; $\\text{ZnS}$: black; $\\text{MnS}$: brown'
    ],
    answer: 0,
    ncertNote: 'NCERT Salt Analysis: Memorize sulphide colours — Black: $\\text{PbS}, \\text{CuS}, \\text{HgS}, \\text{NiS}, \\text{CoS}$; Yellow: $\\text{CdS}, \\text{As}_2\\text{S}_3, \\text{SnS}_2$; Orange: $\\text{Sb}_2\\text{S}_3$; White: $\\text{ZnS}$; Buff/flesh-pink: $\\text{MnS}$.'
  },
  {
    id: 'inorg-43',
    chapterId: 'chem-salt',
    category: 'Salt Analysis',
    prompt: 'Why is solid $\\text{NH}_4\\text{Cl}$ added BEFORE $\\text{NH}_4\\text{OH}$ in Group III cation analysis ($\\text{Fe}^{3+}, \\text{Al}^{3+}, \\text{Cr}^{3+}$), and what is the colour of $\\text{Fe(OH)}_3$?',
    reaction: '$\\text{Group III reagent: } \\text{NH}_4\\text{Cl} + \\text{NH}_4\\text{OH}$',
    options: [
      'To increase $[\\text{OH}^-]$ so Group IV precipitates too; $\\text{Fe(OH)}_3$ is dirty green',
      'To precipitate $\\text{NH}_4^+$ as chloride; $\\text{Fe(OH)}_3$ is yellow',
      'To oxidize $\\text{Fe}^{2+}$ to $\\text{Fe}^{3+}$; $\\text{Fe(OH)}_3$ is white',
      'To suppress $[\\text{OH}^-]$ via common-ion effect ($\\text{NH}_4^+$) so ONLY low-$K_{sp}$ Group III hydroxides precipitate; $\\text{Fe(OH)}_3$ is reddish-brown'
    ],
    answer: 3,
    ncertNote: 'NCERT Salt Analysis: $\\text{NH}_4\\text{Cl}$ suppresses $\\text{NH}_4\\text{OH}$ ionization via common-ion effect, preventing precipitation of higher-$K_{sp}$ hydroxides like $\\text{Zn(OH)}_2, \\text{Mn(OH)}_2, \\text{Mg(OH)}_2$. Colours: $\\text{Fe(OH)}_3$ reddish-brown, $\\text{Al(OH)}_3$ gelatinous white, $\\text{Cr(OH)}_3$ greyish-green.'
  },
  {
    id: 'inorg-44',
    chapterId: 'chem-salt',
    category: 'Salt Analysis',
    prompt: 'Alkaline Nessler\'s reagent ($\\text{K}_2[\\text{HgI}_4] + \\text{KOH}$) gives a reddish-brown precipitate with which cation?',
    reaction: '$2\\text{K}_2[\\text{HgI}_4] + \\text{NH}_3 + 3\\text{KOH} \\longrightarrow \\text{HgO}\\cdot\\text{Hg(NH}_2)\\text{I}\\downarrow \\text{ (brown)}$',
    options: [
      '$\\text{Cu}^{2+}$ (Group II)',
      '$\\text{Fe}^{3+}$ (Group III)',
      '$\\text{NH}_4^+$ (Group 0 — Ammonium ion)',
      '$\\text{Pb}^{2+}$ (Group I)'
    ],
    answer: 2,
    ncertNote: 'NCERT Salt Analysis: Nessler\'s reagent (alkaline potassium tetraiodomercurate(II), $\\text{K}_2[\\text{HgI}_4]$) is the classic confirmatory test for $\\text{NH}_4^+$ / $\\text{NH}_3$, giving reddish-brown precipitate of iodide of Millon\'s base ($\\text{H}_2\\text{N-Hg-O-Hg-I}$).'
  },
  {
    id: 'inorg-45',
    chapterId: 'chem-salt',
    category: 'Salt Analysis',
    prompt: 'Identify the formulas of (i) Prussian blue ($\\text{Fe}^{3+} + \\text{K}_4[\\text{Fe(CN)}_6]$) and (ii) the blood-red complex ($\\text{Fe}^{3+} + \\text{KSCN}$):',
    reaction: '$\\text{Confirmatory tests for } \\text{Fe}^{3+}$',
    options: [
      '(i) $\\text{K}_3[\\text{Fe(CN)}_6]$; (ii) $\\text{Fe}_2\\text{O}_3$',
      '(i) $\\text{Fe}_3[\\text{Fe(CN)}_6]_2$; (ii) $[\\text{Fe(CN)}_6]^{3-}$',
      '(i) $\\text{Fe}_4[\\text{Fe(CN)}_6]_3$; (ii) $[\\text{Fe(SCN)(H}_2\\text{O)}_5]^{2+}$',
      '(i) $[\\text{Fe(H}_2\\text{O)}_5\\text{NO}]^{2+}$; (ii) $\\text{Fe(OH)}_3$'
    ],
    answer: 2,
    ncertNote: 'NCERT Salt Analysis: $\\text{Fe}^{3+} + \\text{K}_4[\\text{Fe(CN)}_6] \\to \\text{Fe}_4[\\text{Fe(CN)}_6]_3$ (Prussian blue; note Turnbull\'s blue from $\\text{Fe}^{2+} + [\\text{Fe(CN)}_6]^{3-}$ is chemically identical $\\text{KFe}^{III}[\\text{Fe}^{II}(\\text{CN})_6]$!). With $\\text{SCN}^-$, $\\text{Fe}^{3+}$ forms blood-red $[\\text{Fe(SCN)(H}_2\\text{O)}_5]^{2+}$.'
  },
  {
    id: 'inorg-46',
    chapterId: 'chem-salt',
    category: 'Salt Analysis',
    prompt: 'Group I cation $\\text{Pb}^{2+}$ precipitates as white $\\text{PbCl}_2$ (soluble in hot water). Adding $\\text{KI}$ to the hot solution and cooling yields:',
    reaction: '$\\text{Pb}^{2+} + 2\\text{I}^- \\longrightarrow \\text{PbI}_2\\downarrow$',
    options: [
      'A white curdy precipitate soluble in $\\text{NH}_4\\text{OH}$',
      'Golden yellow spangles of $\\text{PbI}_2$ (and yellow $\\text{PbCrO}_4$ with $\\text{K}_2\\text{CrO}_4$)',
      'A scarlet-red precipitate of $\\text{HgI}_2$',
      'A black precipitate of $\\text{PbS}$'
    ],
    answer: 1,
    ncertNote: 'NCERT Salt Analysis: $\\text{PbCl}_2$ is separated from $\\text{AgCl}$ and $\\text{Hg}_2\\text{Cl}_2$ by dissolving in boiling water. Confirmatory tests: $\\text{KI}$ gives golden-yellow spangles of $\\text{PbI}_2$ (dissolves in hot water, recrystallizes on cooling); $\\text{K}_2\\text{CrO}_4$ gives yellow $\\text{PbCrO}_4$ (soluble in $\\text{NaOH}$).'
  },
  {
    id: 'inorg-47',
    chapterId: 'chem-salt',
    category: 'Salt Analysis',
    prompt: 'In ammoniacal medium, dimethylglyoxime (DMG) forms a bright rosy-red precipitate specifically with which Group IV cation?',
    reaction: '$\\text{M}^{2+} + 2\\text{DMGH} \\xrightarrow{\\text{NH}_4\\text{OH}} [\\text{M(DMG)}_2]\\downarrow \\text{ (rosy-red)}$',
    options: [
      '$\\text{Ni}^{2+}$ (square-planar $dsp^2$ complex with intramolecular H-bonds)',
      '$\\text{Co}^{2+}$',
      '$\\text{Zn}^{2+}$',
      '$\\text{Mn}^{2+}$'
    ],
    answer: 0,
    ncertNote: 'NCERT Salt Analysis & Coordination: $[\\text{Ni(DMG)}_2]$ is a neutral, diamagnetic, square-planar ($dsp^2$) rosy-red chelate containing two 5-membered chelate rings plus two 6-membered intramolecular $\\text{O-H}\\cdots\\text{O}$ H-bonded rings!'
  },
  {
    id: 'inorg-48',
    chapterId: 'chem-salt',
    category: 'Salt Analysis',
    prompt: 'Match the Bunsen flame test colours of Group V cations $\\text{Ca}^{2+}$, $\\text{Sr}^{2+}$, and $\\text{Ba}^{2+}$:',
    reaction: '$\\text{Flame test: } \\text{Ca}^{2+} \\; | \\; \\text{Sr}^{2+} \\; | \\; \\text{Ba}^{2+}$',
    options: [
      'Apple-green ; Brick-red ; Crimson-red',
      'Lilac ; Golden-yellow ; Blue-green',
      'Crimson-red ; Apple-green ; Brick-red',
      'Brick-red ; Crimson-red ; Apple-green'
    ],
    answer: 3,
    ncertNote: 'NCERT Class 11 s-Block & Salt Analysis: $\\text{Ca}^{2+}$ = brick-red, $\\text{Sr}^{2+}$ = crimson-red, $\\text{Ba}^{2+}$ = apple-green, $\\text{Cu}^{2+}$ = bluish-green. Trap: $\\text{Be}$ and $\\text{Mg}$ give NO flame colour because their valence electrons are too tightly bound to be excited by a Bunsen flame!'
  },
  {
    id: 'inorg-49',
    chapterId: 'chem-salt',
    category: 'Salt Analysis',
    prompt: 'In the Borax Bead test (oxidizing flame, cold), which pair of transition metal ions correctly matches its bead colour?',
    reaction: '$\\text{Na}_2\\text{B}_4\\text{O}_7 \\xrightarrow{\\Delta} 2\\text{NaBO}_2 + \\text{B}_2\\text{O}_3 \\xrightarrow{\\text{MO}} \\text{M(BO}_2)_2 \\text{ (metaborate)}$',
    options: [
      '$\\text{Cu}^{2+}$: violet; $\\text{Fe}^{3+}$: blue',
      '$\\text{Co}^{2+}$: green; $\\text{Cr}^{3+}$: deep blue',
      '$\\text{Mn}^{2+}$: deep blue; $\\text{Ni}^{2+}$: green',
      '$\\text{Co}^{2+}$: deep blue; $\\text{Cr}^{3+}$: green'
    ],
    answer: 3,
    ncertNote: 'NCERT Salt Analysis: Oxidizing flame (cold) borax bead colours — $\\text{Co}^{2+}$: deep blue, $\\text{Cr}^{3+}$: green, $\\text{Cu}^{2+}$: sky blue (hot green), $\\text{Mn}^{2+}$: violet/amethyst, $\\text{Ni}^{2+}$: brown, $\\text{Fe}^{3+}$: pale yellow.'
  },
  {
    id: 'inorg-50',
    chapterId: 'chem-salt',
    category: 'Salt Analysis',
    prompt: 'Which confirmatory reagent distinguishes sulphide ($\\text{S}^{2-}$) by giving a violet/purple colour, and how is $\\text{SO}_3^{2-}$ distinguished from $\\text{CO}_3^{2-}$?',
    reaction: '$\\text{Na}_2\\text{S} + \\text{Na}_2[\\text{Fe(CN)}_5\\text{NO}] \\longrightarrow \\text{Na}_4[\\text{Fe(CN)}_5\\text{NOS}] \\text{ (violet)}$',
    options: [
      'Sodium nitroprusside gives violet with $\\text{SO}_3^{2-}$; both gases turn $\\text{K}_2\\text{Cr}_2\\text{O}_7$ green',
      'Lead acetate gives violet with $\\text{S}^{2-}$; only $\\text{CO}_2$ turns lime water milky',
      'Sodium nitroprusside gives violet with $\\text{S}^{2-}$; $\\text{SO}_2$ (from $\\text{SO}_3^{2-}$) turns acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ paper green while $\\text{CO}_2$ does NOT',
      'Nessler\'s reagent gives violet with $\\text{S}^{2-}$; only $\\text{SO}_2$ turns lime water milky'
    ],
    answer: 2,
    ncertNote: 'NCERT Salt Analysis: $\\text{S}^{2-}$ gives violet $\\text{Na}_4[\\text{Fe(CN)}_5\\text{NOS}]$ with sodium nitroprusside (and black $\\text{PbS}$ with lead acetate paper). Watch the trap: BOTH $\\text{CO}_2$ and $\\text{SO}_2$ turn lime water milky, but ONLY $\\text{SO}_2$ reduces orange acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ paper to green $\\text{Cr}^{3+}$!'
  }
];

export const NCERT_DRILL_SETS = [
  {
    id: 'organic',
    title: 'Organic Reagents & Named Reactions',
    subtitle: '60 NCERT-verbatim conversions, selective reagents & JEE Main traps',
    count: NCERT_ORGANIC_DRILLS.length,
    tag: 'Organic Chem',
    estimatedMins: 15,
    categories: [...new Set(NCERT_ORGANIC_DRILLS.map((d) => d.category))]
  },
  {
    id: 'inorganic',
    title: 'Inorganic Colours, Exceptions & Salt Analysis',
    subtitle: '50 high-frequency d/f-block, coordination, bonding & salt analysis traps',
    count: NCERT_INORGANIC_DRILLS.length,
    tag: 'Inorganic Chem',
    estimatedMins: 12,
    categories: [...new Set(NCERT_INORGANIC_DRILLS.map((d) => d.category))]
  },
  {
    id: 'mixed',
    title: 'Full NCERT Chemistry Blitz',
    subtitle: 'All 110 Organic + Inorganic rapid-fire active-recall drills',
    count: NCERT_ORGANIC_DRILLS.length + NCERT_INORGANIC_DRILLS.length,
    tag: 'All Chemistry',
    estimatedMins: 25,
    categories: [
      ...new Set([
        ...NCERT_ORGANIC_DRILLS.map((d) => d.category),
        ...NCERT_INORGANIC_DRILLS.map((d) => d.category)
      ])
    ]
  }
];
