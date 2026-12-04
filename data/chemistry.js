const makeItem = (label, lines, note = '') => ({
  label,
  lines,
  formula: lines.map((l) => (l.desc ? `${l.eq} — ${l.desc}` : l.eq)).join('\n'),
  note
});

export const CHEMISTRY_NOTES = [
  {
    id: 'chem-physical-core',
    syllabusId: 'chem-kinetics',
    subject: 'chemistry',
    title: 'Physical Chem: Kinetics, Electrochemistry & Solutions',
    weight: 1,
    avgQs: '4-5 Qs/shift (combined)',
    summary: 'Core numerical pillars of Chemistry — high speed, predictable templates.',
    items: [
      makeItem(
        'Zero & First Order Kinetics',
        [
          {
            eq: '$[A]_t = [A]_0 - kt, \\quad t_{1/2} = \\frac{[A]_0}{2k}$',
            desc: 'Zero-order reaction ($t_{1/2} \\propto [A]_0$; finishes completely in $t_{100\\%} = \\frac{[A]_0}{k}$)'
          },
          {
            eq: '$k = \\frac{2.303}{t}\\log\\frac{[A]_0}{[A]_t}, \\quad t_{1/2} = \\frac{0.693}{k}$',
            desc: 'First-order reaction ($t_{1/2}$ is completely independent of initial concentration $[A]_0$)'
          }
        ],
        'First-order useful milestones: $t_{75\\%} = 2t_{1/2}$, $t_{90\\%} = 3.32\\,t_{1/2}$, $t_{99.9\\%} \\approx 10\\,t_{1/2}$.'
      ),
      {
        label: 'Arrhenius Equation',
        formula: '$k = A e^{-E_a/RT}, \\quad \\log\\frac{k_2}{k_1} = \\frac{E_a}{2.303 R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)$',
        note: 'Slope of $\\ln k$ vs $1/T$ is $-E_a/R$; slope of $\\log k$ vs $1/T$ is $-E_a/(2.303R)$.'
      },
      {
        label: 'Nernst Equation & Gibbs Energy (298 K)',
        formula: '$E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{0.0591}{n}\\log Q, \\quad \\Delta G^\\circ = -nFE^\\circ_{\\text{cell}} = -2.303RT\\log K_c$',
        note: 'At equilibrium, $E_{\\text{cell}} = 0 \\implies E^\\circ_{\\text{cell}} = \\frac{0.0591}{n}\\log K_c$. Note: $E^\\circ$ is intensive (not additive); always add $\\Delta G^\\circ$!'
      },
      {
        label: 'Conductance & Kohlrausch\'s Law',
        formula: '$\\Lambda_m = \\frac{\\kappa \\times 1000}{M}, \\quad \\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{c}, \\quad \\alpha = \\frac{\\Lambda_m}{\\Lambda_m^\\circ}, \\quad K_a = \\frac{c\\alpha^2}{1-\\alpha}$',
        note: 'Faraday\'s Law: $w = \\frac{E\\cdot I\\cdot t}{96500}$, where $E = \\text{Molar Mass}/n$-factor.'
      },
      {
        label: 'Colligative Properties & van\'t Hoff Factor ($i$)',
        formula: '$\\frac{\\Delta P}{P^\\circ} = i\\chi_2, \\quad \\Delta T_b = i K_b m, \\quad \\Delta T_f = i K_f m, \\quad \\pi = i C R T$',
        note: 'Dissociation: $i = 1 + (n-1)\\alpha$. Association (dimer $n=2$): $i = 1 + \\left(\\frac{1}{n} - 1\\right)\\alpha$.'
      },
      {
        label: 'Raoult\'s Law & Ideal/Non-Ideal Deviations',
        formula: '$P_{\\text{total}} = P_A^\\circ x_A + P_B^\\circ x_B, \\quad y_A = \\frac{P_A}{P_{\\text{total}}}$',
        note: 'Positive deviation (min-boiling azeotrope): Ethanol + Water, Ethanol + Acetone. Negative deviation (max-boiling azeotrope): $\\text{HNO}_3 + \\text{H}_2\\text{O}$, Chloroform + Acetone (H-bonding!).'
      }
    ],
    traps: [
      'Never add $E^\\circ$ values directly for half-reactions with different $n$! Use $n_3 E_3^\\circ = n_1 E_1^\\circ + n_2 E_2^\\circ$.',
      'Watch $R$ units: $8.314\\text{ J/mol}\\cdot\\text{K}$ for $\\Delta G/E_a$, $0.0821\\text{ L}\\cdot\\text{atm/mol}\\cdot\\text{K}$ for osmotic pressure $\\pi = iCRT$.'
    ]
  },
  {
    id: 'chem-thermo-eq',
    syllabusId: 'chem-thermo',
    subject: 'chemistry',
    title: 'Physical Chem: Thermodynamics, Equilibrium & Atomic',
    weight: 1,
    avgQs: '3-4 Qs/shift (combined)',
    summary: 'Sign conventions, spontaneity rules, buffer/Ksp shortcuts, and quantum numbers.',
    items: [
      {
        label: 'First Law & Enthalpy (Chemistry Convention)',
        formula: '$\\Delta U = q + w, \\quad w_{\\text{rev,iso}} = -2.303\\,nRT\\log\\frac{V_2}{V_1}, \\quad \\Delta H = \\Delta U + \\Delta n_g RT$',
        note: 'Work done ON the system is $+ve$; work done BY the system (expansion) is $-ve$.'
      },
      {
        label: 'Gibbs Spontaneity & Entropy',
        formula: '$\\Delta G = \\Delta H - T\\Delta S, \\quad \\Delta S_{\\text{ideal gas}} = nC_V\\ln\\frac{T_2}{T_1} + nR\\ln\\frac{V_2}{V_1}$',
        note: 'Spontaneous when $\\Delta G < 0$. Always spontaneous if $\\Delta H < 0, \\Delta S > 0$.'
      },
      {
        label: 'Equilibrium Constants & Buffer (Henderson)',
        formula: '$K_p = K_c(RT)^{\\Delta n_g}, \\quad \\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{Salt}]}{[\\text{Acid}]}, \\quad \\text{pOH} = \\text{p}K_b + \\log\\frac{[\\text{Salt}]}{[\\text{Base}]}$',
        note: 'Salt hydrolysis: Strong base + Weak acid $\\implies \\text{pH} = 7 + \\frac{1}{2}(\\text{p}K_a + \\log c)$. Weak acid + Weak base $\\implies \\text{pH} = 7 + \\frac{1}{2}(\\text{p}K_a - \\text{p}K_b)$ (independent of $c$!).'
      },
      {
        label: 'Solubility Product ($A_x B_y$)',
        formula: '$K_{sp} = x^x y^y s^{x+y}$',
        note: 'AB: $s^2$; $AB_2$: $4s^3$; $AB_3$: $27s^4$; $A_2B_3$: $108s^5$. Precipitation occurs when $Q_{sp} > K_{sp}$.'
      },
      {
        label: 'Atomic Structure: Nodes & Quantum Numbers',
        formula: 'Radial nodes $= n - l - 1$, \\quad Angular nodes $= l$, \\quad Total nodes $= n - 1$',
        note: 'Orbital angular momentum $= \\sqrt{l(l+1)}\\frac{h}{2\\pi}$. Heisenberg: $\\Delta x \\cdot \\Delta p \\ge \\frac{h}{4\\pi}$.'
      }
    ],
    traps: [
      'In $\\Delta H = \\Delta U + \\Delta n_g RT$, count ONLY GASEOUS moles in $\\Delta n_g$! And remember $R$ is in J whereas $\\Delta H$ is often in kJ (divide $RT$ by 1000).',
      'Ionic product of water $K_w$ INCREASES with temperature (endothermic), so pure neutral water has $\\text{pH} < 7$ at $T > 25^\\circ\\text{C}$ (still neutral!).'
    ]
  },
  {
    id: 'chem-coordination',
    syllabusId: 'chem-coordination',
    subject: 'chemistry',
    title: 'Inorganic: Coordination Compounds (Highest ROI)',
    weight: 1,
    avgQs: '2-3 Qs/shift',
    summary: 'Almost guaranteed 8–12 marks every single shift. Know CFT, spectrochemical series, and isomerism cold.',
    items: [
      {
        label: 'Spectrochemical Series (Weak $\\to$ Strong)',
        formula: '$\\text{I}^- < \\text{Br}^- < \\text{SCN}^- < \\text{Cl}^- < \\text{S}^{2-} < \\text{F}^- < \\text{OH}^- < \\text{C}_2\\text{O}_4^{2-} < \\text{H}_2\\text{O} < \\text{NCS}^- < \\text{edta}^{4-} < \\text{NH}_3 < \\text{en} < \\text{CN}^- < \\text{CO}$',
        note: 'Strong field ligands ($\\Delta_0 > P$) cause pairing (low spin). $\\Delta_t = \\frac{4}{9}\\Delta_0$ (tetrahedral complexes are almost always high spin!).'
      },
      {
        label: 'CFSE Formula (Octahedral)',
        formula: '$\\text{CFSE} = (-0.4\\,n_{t_{2g}} + 0.6\\,n_{e_g})\\Delta_0 + mP$',
        note: 'For tetrahedral: $\\text{CFSE} = (-0.6\\,n_e + 0.4\\,n_{t_2})\\Delta_t$.'
      },
      {
        label: 'Spin-Only Magnetic Moment',
        formula: '$\\mu = \\sqrt{n(n+2)}\\text{ BM}$',
        note: 'Quick memorize: $n=1 \\to 1.73$, $n=2 \\to 2.83$, $n=3 \\to 3.87$, $n=4 \\to 4.90$, $n=5 \\to 5.92\\text{ BM}$.'
      },
      makeItem(
        'Must-Know Hybridizations & Exceptions',
        [
          {
            eq: '$[\\text{Ni(CN)}_4]^{2-} \\longrightarrow dsp^2$',
            desc: 'Square planar, diamagnetic ($n = 0$; strong-field $\\text{CN}^-$ pairs $3d^8$ electrons)'
          },
          {
            eq: '$[\\text{NiCl}_4]^{2-} \\longrightarrow sp^3$',
            desc: 'Tetrahedral, paramagnetic ($n = 2$ unpaired $e^-$, $\\mu = 2.83\\text{ BM}$; weak-field $\\text{Cl}^-$)'
          },
          {
            eq: '$[\\text{Ni(CO)}_4] \\longrightarrow sp^3$',
            desc: 'Tetrahedral, diamagnetic ($\\text{Ni}(0)$ is $3d^{10}$ after $4s^2$ electrons pair into $3d$)'
          }
        ],
        '$[\\text{Co(H}_2\\text{O)}_6]^{3+}$ and $[\\text{Co(ox)}_3]^{3-}$ are LOW SPIN ($d^2sp^3$, diamagnetic) even though $\\text{H}_2\\text{O}$ and $\\text{ox}^{2-}$ are weak/moderate ligands! With $\\text{Co}^{3+}$, even $\\text{H}_2\\text{O}$ pairs up.'
      ),
      makeItem(
        'Stereoisomerism Quick Count',
        [
          {
            eq: '$[Ma_4b_2] \\longrightarrow 2\\text{ GI (cis, trans)}$',
            desc: 'Both cis and trans forms possess a plane of symmetry (optically inactive)'
          },
          {
            eq: '$[Ma_3b_3] \\longrightarrow 2\\text{ GI (fac, mer)}$',
            desc: 'Facial (all $a$ on one octahedral face) vs Meridional (around meridian); both optically inactive'
          },
          {
            eq: '$[M(AA)_3] \\longrightarrow \\text{Optically active } (d, l\\text{ pair})$',
            desc: 'No geometrical isomers; exists as a non-superimposable enantiomeric pair (e.g., $[\\text{Co(en)}_3]^{3+}$)'
          }
        ],
        '$[M(AA)_2b_2]$: cis is optically active, trans is optically inactive (has POS) $\\implies$ total 3 stereoisomers.'
      ),
      {
        label: 'Synergic Bonding in Metal Carbonyls',
        formula: '$M \\to \\text{CO } (\\pi^*\\text{ backbonding}) \\implies M\\text{-}C \\text{ bond strengthens, } C\\text{-}O \\text{ bond weakens}$',
        note: 'Higher negative charge on metal ($[\\text{V(CO)}_6]^-$ vs $[\\text{Cr(CO)}_6]$ vs $[\\text{Mn(CO)}_6]^+$) $\\implies$ more backbonding $\\implies$ longer $C\\text{-}O$ bond, lower $\\nu_{CO}$.'
      }
    ],
    traps: [
      'With $4d$ and $5d$ metals (like $\\text{Pt}^{2+}, \\text{Pd}^{2+}$), ALL ligands act as strong field ($\\Delta$ is large) $\\implies$ $[\\text{PtCl}_4]^{2-}$ is square planar ($dsp^2$), NOT tetrahedral!',
      'In $[\\text{Fe(H}_2\\text{O)}_5\\text{NO}]\\text{SO}_4$ (brown ring complex), Fe is $+1$ ($3d^7$, $n=3$ unpaired, $\\mu = 3.87\\text{ BM}$) and NO is $\\text{NO}^+$.'
    ]
  },
  {
    id: 'chem-bonding-inorg',
    syllabusId: 'chem-bonding',
    subject: 'chemistry',
    title: 'Inorganic: Bonding, MOT, Periodic & d/f-Block',
    weight: 1,
    avgQs: '4-5 Qs/shift (combined)',
    summary: 'NCERT lines directly become JEE Main Assertion-Reason & Match-the-Following questions.',
    items: [
      {
        label: 'MOT Bond Order & Magnetism Shortcut',
        formula: '14 $e^-$ ($\\text{N}_2, \\text{CO}, \\text{CN}^-$): BO $= 3.0$ (diamag); step by $\\pm 0.5$ per $e^-$ away from 14',
        note: 'Paramagnetic exceptions with even electrons: $\\text{B}_2$ (10 $e^-$) and $\\text{O}_2$ (16 $e^-$) each have 2 unpaired $e^-$ in $\\pi$ orbitals!'
      },
      {
        label: 'VSEPR Shapes (JEE Favorites)',
        formula: 'Steric 5: $TBP$ ($\\text{PCl}_5$), See-saw ($\\text{SF}_4$), T-shape ($\\text{ClF}_3$), Linear ($\\text{XeF}_2, \\text{I}_3^-$)',
        note: 'Steric 6: Octahedral ($\\text{SF}_6$), Sq pyramidal ($\\text{BrF}_5, \\text{XeOF}_4$), Sq planar ($\\text{XeF}_4$). Steric 7: Distorted octahedral ($\\text{XeF}_6$).'
      },
      makeItem(
        'Periodic Trends Exceptions (NCERT Must-Know)',
        [
          {
            eq: '$\\text{IE}_1: \\quad \\text{Be} > \\text{B}, \\quad \\text{N} > \\text{O}$',
            desc: 'Fully filled $2s^2$ ($\\text{Be}$) and half-filled $2p^3$ ($\\text{N}$) require extra ionization energy'
          },
          {
            eq: '$|\\Delta_{eg}H|: \\quad \\text{Cl} > \\text{F} > \\text{Br} > \\text{I}$',
            desc: 'Halogen electron gain enthalpy anomaly (compact $2p$ repulsion lowers $\\text{F}$ below $\\text{Cl}$)'
          },
          {
            eq: '$|\\Delta_{eg}H|: \\quad \\text{S} > \\text{Se} > \\text{Te} > \\text{Po} > \\text{O}$',
            desc: 'Chalcogen anomaly: Oxygen is LEAST negative in Group 16 due to compact $2p$ inter-electronic repulsion'
          }
        ],
        'Atomic radius Group 13: $\\text{B} < \\text{Ga} < \\text{Al} < \\text{In} < \\text{Tl}$ (d-block contraction makes $\\text{Ga} < \\text{Al}$!).'
      ),
      makeItem(
        '$\\text{KMnO}_4$ & $\\text{K}_2\\text{Cr}_2\\text{O}_7$ n-Factors',
        [
          {
            eq: '$\\text{MnO}_4^- + 8\\text{H}^+ + 5e^- \\xrightarrow{\\text{Acidic}} \\text{Mn}^{2+} + 4\\text{H}_2\\text{O} \\quad (n = 5)$',
            desc: 'Purple $\\to$ colourless ($+7 \\to +2$); oxidizes $\\text{I}^- \\to \\text{I}_2$ and $\\text{C}_2\\text{O}_4^{2-} \\to \\text{CO}_2$'
          },
          {
            eq: '$\\text{MnO}_4^- + 2\\text{H}_2\\text{O} + 3e^- \\xrightarrow{\\text{Neutral / Faint alk.}} \\text{MnO}_2\\downarrow + 4\\text{OH}^- \\quad (n = 3)$',
            desc: 'Dark brown $\\text{MnO}_2$ ppt ($+7 \\to +4$); oxidizes $\\text{I}^- \\to \\text{IO}_3^-$ (iodate!)'
          },
          {
            eq: '$\\text{MnO}_4^- + e^- \\xrightarrow{\\text{Strongly alkaline}} \\text{MnO}_4^{2-} \\quad (n = 1)$',
            desc: 'Green manganate ion ($+7 \\to +6$)'
          },
          {
            eq: '$\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6e^- \\xrightarrow{\\text{Acidic}} 2\\text{Cr}^{3+} + 7\\text{H}_2\\text{O} \\quad (n = 6)$',
            desc: 'Orange dichromate $\\to$ green $\\text{Cr}^{3+}$ ($+6 \\to +3$ per Cr, total $6e^-$)'
          }
        ],
        'With $\\text{I}^-$: Acidic $\\text{MnO}_4^- \\to \\text{I}_2$; Neutral/Faint alkaline $\\text{MnO}_4^- \\to \\text{IO}_3^-$ (iodate!). $\\text{Cr}_2\\text{O}_7^{2-} \\to 2\\text{Cr}^{3+}$ ($n=6$ in acidic medium).'
      ),
      {
        label: 'd & f-Block Key Facts',
        formula: 'Lanthanoid contraction: $\\text{Zr} \\approx \\text{Hf}$, $\\text{Nb} \\approx \\text{Ta}$. Max OS: $\\text{Mn}$ ($+7$ in $3d$), $\\text{Os/Ru}$ ($+8$).',
        note: 'Strongest reducing lanthanoid: $\\text{Eu}^{2+}$ (wants $+3$); Strongest oxidizing: $\\text{Ce}^{4+}$ ($E^\\circ = +1.74\\text{ V}$, wants $+3$). Only $3d$ metal with positive $E^\\circ(M^{2+}/M)$ is $\\text{Cu}$ ($+0.34\\text{ V}$).'
      }
    ],
    traps: [
      '$\\text{Mn}^{3+}/\\text{Mn}^{2+}$ has high $+ve$ $E^\\circ$ ($+1.57\\text{ V}$, good oxidizer) while $\\text{Cr}^{2+}$ is a strong REDUCER (goes to half-filled $t_{2g}^3$ $\\text{Cr}^{3+}$!).',
      'Dipole moment of $\\text{NH}_3 > \\text{NF}_3$, and $\\text{CH}_3\\text{Cl} > \\text{CH}_3\\text{F}$ (longer $C\\text{-Cl}$ bond distance wins over F electronegativity).'
    ]
  },
  {
    id: 'chem-goc',
    syllabusId: 'chem-goc',
    subject: 'chemistry',
    title: 'Organic: GOC, Acidity/Basicity & Isomerism',
    weight: 1,
    avgQs: '2-3 Qs/shift',
    summary: 'Foundation of all Organic questions — stability orders, aromaticity, and stereochemistry.',
    items: [
      {
        label: 'Effect Priority Order',
        formula: 'Aromaticity $>$ Resonance ($M$) $>$ Hyperconjugation ($H$) $>$ Inductive ($I$)',
        note: 'Exception: Halogens ($\\text{-F, -Cl, -Br, -I}$) are $-I > +M$ overall (ring deactivating), YET ortho/para directing due to $+M$!'
      },
      {
        label: 'Aromaticity (Huckel\'s Rule)',
        formula: 'Cyclic + Planar + Fully Conjugated + $(4n+2)\\,\\pi e^-$ ($2, 6, 10, 14\\dots$)',
        note: 'Anti-aromatic: $4n\\,\\pi e^-$ (cyclobutadiene, cyclopentadienyl cation) — extremely unstable! Tropylium cation ($6\\pi$) & cyclopentadienyl anion ($6\\pi$) are aromatic.'
      },
      makeItem(
        'Amine Basicity in Aqueous Medium (JEE Favorite!)',
        [
          {
            eq: '$(\\text{CH}_3)_2\\text{NH} > \\text{CH}_3\\text{NH}_2 > (\\text{CH}_3)_3\\text{N} > \\text{NH}_3$',
            desc: 'Methylamines in water: $2^\\circ > 1^\\circ > 3^\\circ > \\text{NH}_3$ (Mnemonic: **213**)'
          },
          {
            eq: '$(\\text{C}_2\\text{H}_5)_2\\text{NH} > (\\text{C}_2\\text{H}_5)_3\\text{N} > \\text{C}_2\\text{H}_5\\text{NH}_2 > \\text{NH}_3$',
            desc: 'Ethylamines in water: $2^\\circ > 3^\\circ > 1^\\circ > \\text{NH}_3$ (Mnemonic: **231**)'
          }
        ],
        'In GAS phase (no solvation): always $3^\\circ > 2^\\circ > 1^\\circ > \\text{NH}_3$. Aniline is much less basic than aliphatic amines due to lone-pair delocalization.'
      ),
      {
        label: 'Acidic Strength Benchmarks ($pK_a$)',
        formula: '$\\text{RSO}_3\\text{H} > \\text{HCOOH} > \\text{PhCOOH} > \\text{CH}_3\\text{COOH} > \\text{H}_2\\text{CO}_3 > \\text{Phenol} > \\text{H}_2\\text{O} > \\text{ROH} > \\text{RC}\\equiv\\text{CH}$',
        note: 'Ortho-effect: ANY ortho-substituted benzoic acid (even $-\\text{CH}_3$ or $-\\text{OCH}_3$) is STRONGER than benzoic acid! Only acids stronger than $\\text{H}_2\\text{CO}_3$ give $\\text{CO}_2$ effervescence with $\\text{NaHCO}_3$ (Phenol does NOT; Picric acid DOES!).'
      },
      makeItem(
        'Optical & Geometrical Isomerism',
        [
          {
            eq: '$\\text{Total stereoisomers} = 2^n$',
            desc: 'Unsymmetrical molecule with $n$ chiral centers (all optically active, $0$ meso)'
          },
          {
            eq: '$\\text{Total} = 2^{n-1} + 2^{(n/2)-1} \\quad (n\\text{ even})$',
            desc: 'Symmetrical molecule ($n$ even): $2^{n-1}$ optically active + $2^{(n/2)-1}$ meso forms'
          },
          {
            eq: '$\\text{Total} = 2^{n-1} \\quad (n\\text{ odd})$',
            desc: 'Symmetrical molecule ($n$ odd): $2^{n-1} - 2^{(n-1)/2}$ active + $2^{(n-1)/2}$ meso forms'
          }
        ],
        'Meso compound: has chiral centers + plane/center of symmetry $\\implies$ optically INACTIVE (internal compensation).'
      )
    ],
    traps: [
      'Check if Amine basicity question asks for GAS PHASE ($3>2>1$) or AQUEOUS PHASE ($213$ for Me, $231$ for Et)!',
      'Phenol does NOT react with $\\text{NaHCO}_3$, so $\\text{NaHCO}_3$ distinguishes carboxylic acids from phenols (except 2,4,6-trinitrophenol / picric acid).'
    ]
  },
  {
    id: 'chem-named-rxns',
    syllabusId: 'chem-carbonyls',
    subject: 'chemistry',
    title: 'Organic: Master Named Reactions & Reagents',
    weight: 1,
    avgQs: '4-5 Qs/shift (across Organic)',
    summary: 'One-glance high-yield cheat sheet of the most tested JEE Main organic conversions.',
    items: [
      makeItem(
        'Carbonyl Reductions (Know the Selectivity!)',
        [
          {
            eq: '$\\text{R-CO-R\'} \\xrightarrow{\\text{Zn-Hg / conc. HCl}} \\text{R-CH}_2\\text{-R\'} + \\text{H}_2\\text{O}$',
            desc: 'Clemmensen reduction (acidic medium — safe for base-sensitive esters/halides)'
          },
          {
            eq: '$\\text{R-CO-R\'} \\xrightarrow{\\text{1. NH}_2\\text{NH}_2 \\;\\; \\text{2. KOH / glycol, } \\Delta} \\text{R-CH}_2\\text{-R\'} + \\text{N}_2\\uparrow$',
            desc: 'Wolff–Kishner reduction (basic medium — safe for acid-sensitive $-\\text{OH}$ / acetals)'
          },
          {
            eq: '$\\text{R-CHO / R}_2\\text{CO} \\xrightarrow{\\text{NaBH}_4} \\text{R-CH}_2\\text{OH / R}_2\\text{CHOH}$',
            desc: 'Mild reducer: reduces aldehydes, ketones, acid chlorides ONLY (skips esters, acids, amides)'
          }
        ],
        '$\\text{LiAlH}_4$ reduces almost every polar carbonyl (acids, esters, amides, nitriles) to alcohols/amines, while leaving isolated $\\text{C=C}$ untouched.'
      ),
      makeItem(
        'Aldol, Cannizzaro & Haloform',
        [
          {
            eq: '$2\\text{CH}_3\\text{CHO} \\xrightarrow{\\text{dil. NaOH}} \\text{CH}_3\\text{CH(OH)CH}_2\\text{CHO} \\xrightarrow{\\Delta,\\;-\\text{H}_2\\text{O}} \\text{CH}_3\\text{CH=CH-CHO}$',
            desc: 'Aldol Condensation: requires at least one $\\alpha\\text{-H}$ + dilute alkali'
          },
          {
            eq: '$2\\text{HCHO} \\xrightarrow{\\text{conc. NaOH (50\\%)}} \\text{CH}_3\\text{OH} + \\text{HCOONa}$',
            desc: 'Cannizzaro Reaction: aldehydes with NO $\\alpha\\text{-H}$ ($\\text{HCHO, PhCHO}$) disproportionate'
          },
          {
            eq: '$\\text{R-CO-CH}_3 + 3\\text{I}_2 + 4\\text{NaOH} \\xrightarrow{\\Delta} \\text{R-COONa} + \\text{CHI}_3\\downarrow\\text{ (yellow)} + 3\\text{NaI} + 3\\text{H}_2\\text{O}$',
            desc: 'Haloform Test: positive for $\\text{CH}_3\\text{CO}-$, $\\text{CH}_3\\text{CH(OH)}-$, ethanol, and acetaldehyde'
          }
        ],
        'In Crossed Cannizzaro ($\\text{HCHO} + \\text{PhCHO}$), $\\text{HCHO}$ is always oxidized to $\\text{HCOO}^-$ while $\\text{PhCHO}$ reduces to $\\text{PhCH}_2\\text{OH}$.'
      ),
      makeItem(
        'Phenol Named Reactions',
        [
          {
            eq: '$\\text{C}_6\\text{H}_5\\text{OH} \\xrightarrow{\\text{1. CHCl}_3 + \\text{aq. NaOH} \\;\\; \\text{2. H}^+} o\\text{-HO-C}_6\\text{H}_4\\text{-CHO}$',
            desc: 'Reimer–Tiemann Reaction: yields salicylaldehyde (major ortho); electrophile is dichlorocarbene $:\\text{CCl}_2$'
          },
          {
            eq: '$\\text{C}_6\\text{H}_5\\text{OH} \\xrightarrow{\\text{1. NaOH} \\;\\; \\text{2. CO}_2,\\;\\text{H}^+} o\\text{-HO-C}_6\\text{H}_4\\text{-COOH}$',
            desc: 'Kolbe’s Reaction: phenoxide + $\\text{CO}_2$ yields salicylic acid (2-hydroxybenzoic acid)'
          }
        ],
        'Phenol + $\\text{Br}_2(\\text{H}_2\\text{O}) \\to 2,4,6\\text{-tribromophenol}$ (white ppt); Phenol + $\\text{Br}_2(\\text{CS}_2) \\to p\\text{-bromophenol}$ (major).'
      ),
      makeItem(
        'Amines & Diazonium Goldmine',
        [
          {
            eq: '$\\text{R-CONH}_2 + \\text{Br}_2 + 4\\text{KOH} \\longrightarrow \\text{R-NH}_2 + \\text{K}_2\\text{CO}_3 + 2\\text{KBr} + 2\\text{H}_2\\text{O}$',
            desc: 'Hofmann Bromamide Degradation: step-down reaction giving $1^\\circ$ amine with 1 carbon LESS'
          },
          {
            eq: '$\\text{Phthalimide} \\xrightarrow{\\text{1. KOH} \\;\\; \\text{2. R-X} \\;\\; \\text{3. aq. NaOH}} \\text{R-NH}_2 \\; (1^\\circ \\text{ aliphatic only})$',
            desc: 'Gabriel Phthalimide Synthesis: prepares pure $1^\\circ$ aliphatic amines (cannot make aniline!)'
          }
        ],
        'Carbylamine ($\\text{CHCl}_3/\\text{KOH}$): foul-smelling isocyanide test ONLY for $1^\\circ$ amines (aliphatic & aromatic). Hinsberg ($\\text{PhSO}_2\\text{Cl}$): $1^\\circ$ soluble in alkali, $2^\\circ$ insoluble, $3^\\circ$ no reaction.'
      ),
      makeItem(
        'Distinguishing Tests (Direct MCQs)',
        [
          {
            eq: '$\\text{R-CHO} + 2[\\text{Ag(NH}_3)_2]^+ + 3\\text{OH}^- \\xrightarrow{\\Delta} \\text{R-COO}^- + 2\\text{Ag}\\downarrow\\text{ (silver mirror)} + 4\\text{NH}_3 + 2\\text{H}_2\\text{O}$',
            desc: 'Tollens’ Test: positive for ALL aldehydes (aliphatic + aromatic) AND formic acid ($\\text{HCOOH}$)'
          },
          {
            eq: '$\\text{R-CHO} + 2\\text{Cu}^{2+} + 5\\text{OH}^- \\xrightarrow{\\Delta} \\text{R-COO}^- + \\text{Cu}_2\\text{O}\\downarrow\\text{ (red-brown)} + 3\\text{H}_2\\text{O}$',
            desc: 'Fehling’s Test: positive ONLY for aliphatic aldehydes (NEGATIVE for benzaldehyde / aromatic aldehydes!)'
          }
        ],
        'Lucas test ($\\text{conc. HCl/ZnCl}_2$): turbidity immediate ($3^\\circ$), 5 min ($2^\\circ$), no turbidity at RT ($1^\\circ$).'
      ),
      makeItem(
        'Biomolecules Quick Facts',
        [
          {
            eq: '$\\text{Reducing Sugars: All Monosaccharides} + \\text{Maltose } (\\alpha 1\\to 4) + \\text{Lactose } (\\beta 1\\to 4)$',
            desc: 'Possess at least one free anomeric hemiacetal/hemiketal carbon — reduce Tollens’ & Fehling’s'
          },
          {
            eq: '$\\text{Non-Reducing Sugar: Sucrose } (\\alpha\\text{-D-Glucose C1} - \\beta\\text{-D-Fructose C2})$',
            desc: 'Both anomeric carbons locked in glycosidic bond — NO silver mirror and NO mutarotation'
          }
        ],
        'DNA bases: A-T (2 H-bonds), G-C (3 H-bonds). Essential amino acids mnemonic: PVT TIM HALL (Phe, Val, Thr, Trp, Ile, Met, His, Arg, Leu, Lys). Only optically inactive amino acid: Glycine.'
      )
    ],
    traps: [
      'Fehling\'s test is NEGATIVE for benzaldehyde (aromatic aldehydes), whereas Tollens\' test is POSITIVE for both aliphatic and aromatic aldehydes!',
      'Gabriel phthalimide CANNOT synthesize aniline ($\\text{ArNH}_2$) because aryl halides do not undergo $S_N2$ nucleophilic substitution.'
    ]
  }
];
