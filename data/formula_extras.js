// Additional High-Yield JEE Main NCERT-Readable Formula & Master Comparison Sheets
// Complements PHYSICS_NOTES, CHEMISTRY_NOTES & MATHS_NOTES without altering any original content.
// Every item provides a structured `lines: [{ eq, desc }]` array for crisp multi-line rendering
// AND a clean newline-joined `formula` string for search, copy, flashcard export & backward compatibility.

const makeItem = (label, lines, note = '') => ({
  label,
  lines,
  formula: lines.map((l) => (l.desc ? `${l.eq}  —  ${l.desc}` : l.eq)).join('\n'),
  note
});

export const EXTRA_FORMULA_SHEETS = [
  // =========================================================================
  // 1. MASTER ORGANIC REAGENTS & CONVERSIONS CHEAT SHEET
  // =========================================================================
  {
    id: 'chem-reagents-master',
    syllabusId: 'chem-carbonyls',
    subject: 'chemistry',
    title: 'Master Organic Reagents & Conversions Cheat Sheet',
    weight: 1,
    avgQs: '3-4 Qs/shift',
    summary: 'NCERT-clean line-by-line guide to reducing, oxidizing, hydrating, deoxygenating & halogenating reagents — zero clutter.',
    items: [
      makeItem(
        'Reducing Agents: NaBH₄ vs LiAlH₄ vs DIBAL-H',
        [
          {
            eq: '$\\text{R-CHO} \\xrightarrow{\\text{NaBH}_4} \\text{R-CH}_2\\text{OH}$',
            desc: 'Aldehydes, ketones & acid chlorides only (does NOT reduce esters, acids, amides or nitriles)'
          },
          {
            eq: '$\\text{R-COOH / R-COOR\' / R-CONH}_2 \\xrightarrow{\\text{1. LiAlH}_4,\\;\\text{2. H}_2\\text{O}} \\text{R-CH}_2\\text{OH / R-CH}_2\\text{NH}_2$',
            desc: 'Strong reducer: reduces almost all polar carbonyls & nitriles (NOT isolated $\\text{C=C}$)'
          },
          {
            eq: '$\\text{R-CN} \\xrightarrow{\\text{1. DIBAL-H } (-78^\\circ\\text{C}),\\;\\text{2. H}_2\\text{O}} \\text{R-CHO}$',
            desc: 'Selective partial reduction of nitriles & esters directly to aldehydes (also reduces $\\text{R-COOR\'}$)'
          },
          {
            eq: '$\\text{R-NO}_2 \\xrightarrow{\\text{Sn/HCl or Fe/HCl}} \\text{R-NH}_2$',
            desc: 'Best NCERT reagent for reducing aromatic nitro ($\\text{Ph-NO}_2 \\to \\text{Ph-NH}_2$) using scrap Fe + HCl'
          }
        ],
        'Trap: $\\text{LiAlH}_4$ reduces aliphatic $\\text{R-NO}_2 \\to \\text{R-NH}_2$, but aromatic $\\text{Ph-NO}_2 \\to \\text{Ph-N=N-Ph}$ (azobenzene)!'
      ),
      makeItem(
        'Alkene Hydration (3 Classic NCERT Pathways)',
        [
          {
            eq: '$\\text{R-CH=CH}_2 \\xrightarrow{\\text{H}_2\\text{O} / \\text{H}^+} \\text{R-CH(OH)-CH}_3$',
            desc: 'Acid-catalyzed hydration: Markovnikov via carbocation (rearrangement POSSIBLE)'
          },
          {
            eq: '$\\text{R-CH=CH}_2 \\xrightarrow{\\text{1. Hg(OAc)}_2,\\;\\text{H}_2\\text{O} \\;\\; \\text{2. NaBH}_4} \\text{R-CH(OH)-CH}_3$',
            desc: 'Oxymercuration-demercuration: Markovnikov addition with NO rearrangement'
          },
          {
            eq: '$\\text{R-CH=CH}_2 \\xrightarrow{\\text{1. B}_2\\text{H}_6/\\text{THF} \\;\\; \\text{2. H}_2\\text{O}_2/\\text{OH}^-} \\text{R-CH}_2\\text{-CH}_2\\text{OH}$',
            desc: 'Hydroboration-oxidation: Anti-Markovnikov, net syn-addition, NO rearrangement'
          }
        ],
        'Top-3 most repeated JEE Main Organic pattern. Use HBO when you need a $1^\\circ$ alcohol from a terminal alkene.'
      ),
      makeItem(
        'Alcohol Oxidation: Mild vs Strong Oxidants',
        [
          {
            eq: '$\\text{R-CH}_2\\text{OH} \\xrightarrow{\\text{PCC or CrO}_3 \\text{ (anhyd.)}} \\text{R-CHO}$',
            desc: 'Mild oxidation: stops $1^\\circ$ alcohol cleanly at aldehyde without touching $\\text{C=C}$'
          },
          {
            eq: '$\\text{R-CH}_2\\text{OH} \\xrightarrow{\\text{Cu, } 573\\text{ K}} \\text{R-CHO} + \\text{H}_2$',
            desc: 'Catalytic dehydrogenation: $1^\\circ \\to \\text{aldehyde}$, $2^\\circ \\to \\text{ketone}$, $3^\\circ \\to \\text{alkene (dehydration!)}$'
          },
          {
            eq: '$\\text{R-CH}_2\\text{OH} \\xrightarrow{\\text{KMnO}_4/\\text{H}^+ \\text{ or Jones (CrO}_3/\\text{H}_2\\text{SO}_4)} \\text{R-COOH}$',
            desc: 'Strong oxidation: converts $1^\\circ$ alcohols directly into carboxylic acids'
          },
          {
            eq: '$\\text{Ph-CH}_2\\text{OH} \\xrightarrow{\\text{MnO}_2} \\text{Ph-CHO}$',
            desc: 'Chemoselective oxidation of ONLY allylic & benzylic alcohols to aldehydes/ketones'
          }
        ],
        '$2^\\circ$ alcohols oxidize to ketones with both mild (PCC) and strong (Jones) reagents; $3^\\circ$ alcohols resist mild oxidation.'
      ),
      makeItem(
        'Alkyne Partial Reduction & Hydration',
        [
          {
            eq: '$\\text{R-C}\\equiv\\text{C-R\'} \\xrightarrow{\\text{H}_2 / \\text{Pd-CaCO}_3 \\text{ (Lindlar)}} \\text{cis-RCH=CHR\'}$',
            desc: 'Syn-hydrogenation using poisoned Pd catalyst (Lindlar) gives cis-alkene'
          },
          {
            eq: '$\\text{R-C}\\equiv\\text{C-R\'} \\xrightarrow{\\text{Na / liq. NH}_3 \\text{ (Birch)}} \\text{trans-RCH=CHR\'}$',
            desc: 'Anti-reduction in liquid ammonia gives trans-alkene (does not work on terminal alkynes cleanly)'
          },
          {
            eq: '$\\text{R-C}\\equiv\\text{CH} + \\text{H}_2\\text{O} \\xrightarrow{\\text{HgSO}_4 / \\text{H}_2\\text{SO}_4,\\; 333\\text{ K}} \\text{R-CO-CH}_3$',
            desc: 'Kucherov hydration: Markovnikov enol tautomerizes to ketone (only $\\text{HC}\\equiv\\text{CH} \\to \\text{CH}_3\\text{CHO}$)'
          }
        ],
        'Complete hydrogenation of an alkyne with $\\text{H}_2 / \\text{Ni, Pt or Pd}$ directly yields an alkane.'
      ),
      makeItem(
        'Carbonyl Deoxygenation (C=O → CH₂)',
        [
          {
            eq: '$\\text{R}_2\\text{C=O} \\xrightarrow{\\text{Zn-Hg / conc. HCl}} \\text{R}_2\\text{CH}_2$',
            desc: 'Clemmensen reduction (acidic medium — use when base-sensitive groups like esters are present)'
          },
          {
            eq: '$\\text{R}_2\\text{C=O} \\xrightarrow{\\text{1. NH}_2\\text{NH}_2 \\;\\; \\text{2. KOH / ethylene glycol, } \\Delta} \\text{R}_2\\text{CH}_2$',
            desc: 'Wolff-Kishner reduction (basic medium — use when acid-sensitive groups like $-\\text{OH}$ are present)'
          },
          {
            eq: '$\\text{R-COOH / R-CHO / R-OH} \\xrightarrow{\\text{Red P + HI, } \\Delta} \\text{R-CH}_3$',
            desc: 'Extreme exhaustive reduction: strips oxygen from almost all O-functional groups to alkanes'
          }
        ],
        'NCERT exam favorite: pick Clemmensen vs Wolff-Kishner based on acid/base sensitivity of other functional groups.'
      ),
      makeItem(
        'Ozonolysis, Baeyer\'s Test & Peroxide Effect',
        [
          {
            eq: '$\\text{R}_2\\text{C=CHR\'} \\xrightarrow{\\text{1. O}_3 \\;\\; \\text{2. Zn/H}_2\\text{O}} \\text{R}_2\\text{C=O} + \\text{R\'CHO}$',
            desc: 'Reductive ozonolysis: cleaves $\\text{C=C}$ to aldehydes and/or ketones (no further oxidation)'
          },
          {
            eq: '$\\text{R}_2\\text{C=CHR\'} \\xrightarrow{\\text{1. O}_3 \\;\\; \\text{2. H}_2\\text{O}_2} \\text{R}_2\\text{C=O} + \\text{R\'COOH}$',
            desc: 'Oxidative ozonolysis: aldehydes oxidize further to carboxylic acids; terminal $=\\text{CH}_2 \\to \\text{CO}_2$'
          },
          {
            eq: '$\\text{R-CH=CH-R} \\xrightarrow{\\text{Cold dil. KMnO}_4 \\text{ (Baeyer\'s)}} \\text{R-CH(OH)-CH(OH)-R}$',
            desc: 'Syn-dihydroxylation; pink/purple colour discharges (test for unsaturation)'
          },
          {
            eq: '$\\text{R-CH=CH}_2 + \\text{HBr} \\xrightarrow{\\text{R}_2\\text{O}_2 \\text{ (Peroxide)}} \\text{R-CH}_2\\text{-CH}_2\\text{Br}$',
            desc: 'Kharasch free-radical anti-Markovnikov addition — works ONLY with $\\text{HBr}$ (NEVER $\\text{HCl}$ or $\\text{HI}$)'
          }
        ],
        'Hot acidic $\\text{KMnO}_4$ cleaves alkenes just like oxidative ozonolysis ($\\text{RCH=} \\to \\text{RCOOH}$, $=\\text{CH}_2 \\to \\text{CO}_2$).'
      ),
      makeItem(
        'Grignard Reagent (RMgX) & Best Halogenation',
        [
          {
            eq: '$\\text{HCHO} + \\text{RMgX} \\xrightarrow{\\text{1. dry ether} \\;\\; \\text{2. H}_3\\text{O}^+} \\text{R-CH}_2\\text{OH}$',
            desc: 'Formaldehyde gives $1^\\circ$ alcohol; other aldehydes $\\text{R\'CHO} \\to 2^\\circ$ alcohol; ketones $\\to 3^\\circ$ alcohol'
          },
          {
            eq: '$\\text{R-OH} + \\text{SOCl}_2 \\xrightarrow{\\text{Pyridine (Darzen)}} \\text{R-Cl} + \\text{SO}_2\\uparrow + \\text{HCl}\\uparrow$',
            desc: 'Best NCERT method to prepare alkyl chlorides — both by-products escape as gases'
          }
        ],
        'Grignard + $\\text{CO}_2$ followed by $\\text{H}_3\\text{O}^+$ yields carboxylic acid $\\text{R-COOH}$ with one extra carbon.'
      )
    ],
    traps: [
      'Grignard $\\text{RMgX}$ reacts instantly with ANY acidic H ($\\text{H}_2\\text{O}, \\text{ROH}, \\text{RCOOH}, \\text{RNH}_2, \\text{RC}\\equiv\\text{CH}$) to form plain alkane $\\text{R-H}$!',
      'Haloform test ($\\text{I}_2/\\text{NaOH} \\to \\text{CHI}_3$ yellow ppt) requires $\\text{CH}_3\\text{CO}-$ or $\\text{CH}_3\\text{CH(OH)}-$ (NEVER carboxylic acids, esters, or amides!).'
    ]
  },

  // =========================================================================
  // 2. NCERT ORGANIC NAMED REACTIONS MASTER SHEET (NEW!)
  // =========================================================================
  {
    id: 'chem-named-reactions-ncert',
    syllabusId: 'chem-carbonyls',
    subject: 'chemistry',
    title: 'NCERT Organic Named Reactions Master Sheet',
    weight: 1,
    avgQs: '3-4 Qs/shift',
    summary: 'All 21 highest-frequency NCERT Class 11 & 12 named reactions written as crystal-clear chemical equations with exact conditions.',
    items: [
      makeItem(
        'Haloalkanes: Wurtz, Finkelstein & Swarts',
        [
          {
            eq: '$2\\text{R-X} + 2\\text{Na} \\xrightarrow{\\text{Dry ether}} \\text{R-R} + 2\\text{NaX}$',
            desc: 'Wurtz Reaction: prepares symmetrical even-carbon alkanes (methane cannot be made; $3^\\circ$ halides eliminate)'
          },
          {
            eq: '$\\text{R-X} + \\text{NaI} \\xrightarrow{\\text{Dry acetone}} \\text{R-I} + \\text{NaX}\\downarrow \\quad (\\text{X} = \\text{Cl, Br})$',
            desc: 'Finkelstein Reaction: $S_N2$ halide exchange driven forward because $\\text{NaCl/NaBr}$ precipitates in dry acetone'
          },
          {
            eq: '$\\text{CH}_3\\text{-Br} + \\text{AgF} \\xrightarrow{\\Delta} \\text{CH}_3\\text{-F} + \\text{AgBr}\\downarrow$',
            desc: 'Swarts Reaction: best NCERT method for alkyl fluorides (uses $\\text{AgF, Hg}_2\\text{F}_2, \\text{CoF}_2$ or $\\text{SbF}_3$)'
          }
        ],
        'Wurtz-Fittig ($\\text{Ar-X} + \\text{R-X} + 2\\text{Na} \\to \\text{Ar-R}$) and Fittig ($2\\text{Ar-X} + 2\\text{Na} \\to \\text{Ar-Ar}$) use the same dry ether condition.'
      ),
      makeItem(
        'Diazonium Salts: Sandmeyer & Gattermann',
        [
          {
            eq: '$\\text{Ar-N}_2^+\\text{X}^- \\xrightarrow{\\text{Cu}_2\\text{Cl}_2/\\text{HCl} \\text{ or } \\text{Cu}_2\\text{Br}_2/\\text{HBr} \\text{ or } \\text{CuCN/KCN}} \\text{Ar-Cl / Ar-Br / Ar-CN} + \\text{N}_2\\uparrow$',
            desc: 'Sandmeyer Reaction: uses Cu(I) salts; gives higher yield than Gattermann'
          },
          {
            eq: '$\\text{Ar-N}_2^+\\text{X}^- \\xrightarrow{\\text{Cu powder} / \\text{HCl or HBr}} \\text{Ar-Cl / Ar-Br} + \\text{N}_2\\uparrow$',
            desc: 'Gattermann Reaction: uses freshly prepared copper powder + halogen acid'
          }
        ],
        'For $\\text{Ar-I}$, simply warm $\\text{Ar-N}_2^+\\text{Cl}^-$ with aqueous $\\text{KI}$ (no Cu needed). For $\\text{Ar-F}$, use Balz-Schiemann ($\\text{HBF}_4, \\Delta$).'
      ),
      makeItem(
        'Phenols & Ethers: Reimer-Tiemann, Kolbe & Williamson',
        [
          {
            eq: '$\\text{C}_6\\text{H}_5\\text{OH} \\xrightarrow{\\text{1. CHCl}_3 + \\text{aq. NaOH} \\;\\; \\text{2. H}^+} o\\text{-HO-C}_6\\text{H}_4\\text{-CHO}$',
            desc: 'Reimer-Tiemann Reaction: phenol $\\to$ salicylaldehyde (major ortho); electrophile is dichlorocarbene $:\\text{CCl}_2$'
          },
          {
            eq: '$\\text{C}_6\\text{H}_5\\text{OH} \\xrightarrow{\\text{1. NaOH} \\;\\; \\text{2. CO}_2,\\;\\text{H}^+} o\\text{-HO-C}_6\\text{H}_4\\text{-COOH}$',
            desc: 'Kolbe\'s Reaction: phenoxide + $\\text{CO}_2$ (weak electrophile) $\\to$ salicylic acid (2-hydroxybenzoic acid)'
          },
          {
            eq: '$\\text{R-X} + \\text{R\'-ONa} \\xrightarrow{S_N2} \\text{R-O-R\'} + \\text{NaX}$',
            desc: 'Williamson Ether Synthesis: alkyl halide $\\text{R-X}$ MUST be $1^\\circ$ (if $3^\\circ$, alkoxide causes $E2$ elimination to alkene!)'
          }
        ],
        'Reimer-Tiemann with $\\text{CCl}_4/\\text{NaOH}$ gives salicylic acid instead of salicylaldehyde.'
      ),
      makeItem(
        'Aldehyde Synthesis: Rosenmund, Stephen & Etard',
        [
          {
            eq: '$\\text{R-COCl} + \\text{H}_2 \\xrightarrow{\\text{Pd / BaSO}_4} \\text{R-CHO} + \\text{HCl}$',
            desc: 'Rosenmund Reduction: converts acyl chlorides (including $\\text{Ph-COCl} \\to \\text{Ph-CHO}$) cleanly to aldehydes'
          },
          {
            eq: '$\\text{R-CN} \\xrightarrow{\\text{1. SnCl}_2 + \\text{HCl} \\;\\; \\text{2. H}_3\\text{O}^+} \\text{R-CHO}$',
            desc: 'Stephen Reaction: reduces nitriles via imine hydrochloride ($\\text{R-CH=NH}\\cdot\\text{HCl}$) to aldehydes'
          },
          {
            eq: '$\\text{C}_6\\text{H}_5\\text{CH}_3 \\xrightarrow{\\text{1. CrO}_2\\text{Cl}_2 / \\text{CS}_2 \\;\\; \\text{2. H}_3\\text{O}^+} \\text{C}_6\\text{H}_5\\text{CHO}$',
            desc: 'Etard Reaction: oxidizes toluene via brown chromium complex $\\text{C}_6\\text{H}_5\\text{CH(OCrOHCl}_2)_2$ to benzaldehyde'
          }
        ],
        'Also know Gattermann-Koch: $\\text{C}_6\\text{H}_6 + \\text{CO} + \\text{HCl} \\xrightarrow{\\text{Anhyd. AlCl}_3/\\text{CuCl}} \\text{C}_6\\text{H}_5\\text{CHO}$.'
      ),
      makeItem(
        'Carbonyl Condensations: Aldol, Cross-Aldol & Cannizzaro',
        [
          {
            eq: '$2\\text{CH}_3\\text{CHO} \\xrightarrow{\\text{dil. NaOH}} \\text{CH}_3\\text{CH(OH)CH}_2\\text{CHO} \\xrightarrow{\\Delta, -\\text{H}_2\\text{O}} \\text{CH}_3\\text{CH=CH-CHO}$',
            desc: 'Aldol Condensation: requires at least one $\\alpha\\text{-H}$; gives $\\beta$-hydroxy carbonyl $\\to \\alpha,\\beta$-unsaturated carbonyl'
          },
          {
            eq: '$\\text{R-CHO} + \\text{R\'-CHO} \\xrightarrow{\\text{dil. NaOH, } \\Delta} \\text{up to 4 products}$',
            desc: 'Cross-Aldol: 2 self-aldol + 2 cross-aldol products (only 1 major product if one partner has NO $\\alpha\\text{-H}$, e.g. $\\text{Ph-CHO}$)'
          },
          {
            eq: '$2\\text{HCHO} \\xrightarrow{\\text{conc. NaOH (50\\%)}} \\text{CH}_3\\text{OH} + \\text{HCOONa}$',
            desc: 'Cannizzaro Reaction: aldehydes with NO $\\alpha\\text{-H}$ ($\\text{HCHO, PhCHO, (CH}_3)_3\\text{CCHO}$) disproportionate to alcohol + salt'
          }
        ],
        'In Crossed Cannizzaro ($\\text{HCHO} + \\text{PhCHO}$), $\\text{HCHO}$ is ALWAYS oxidized to $\\text{HCOO}^-$ while $\\text{PhCHO}$ reduces to $\\text{PhCH}_2\\text{OH}$!'
      ),
      makeItem(
        'Deoxygenation & α-Halogenation: Clemmensen, Wolff-Kishner & HVZ',
        [
          {
            eq: '$\\text{R-CO-R\'} \\xrightarrow{\\text{Zn-Hg / conc. HCl}} \\text{R-CH}_2\\text{-R\'} + \\text{H}_2\\text{O}$',
            desc: 'Clemmensen Reduction: reduces aldehyde/ketone carbonyl to $-\\text{CH}_2-$ in acidic medium'
          },
          {
            eq: '$\\text{R-CO-R\'} \\xrightarrow{\\text{1. NH}_2\\text{NH}_2 \\;\\; \\text{2. KOH / glycol, } \\Delta} \\text{R-CH}_2\\text{-R\'} + \\text{N}_2\\uparrow$',
            desc: 'Wolff-Kishner Reduction: reduces aldehyde/ketone carbonyl to $-\\text{CH}_2-$ in strongly basic medium'
          },
          {
            eq: '$\\text{R-CH}_2\\text{-COOH} \\xrightarrow{\\text{1. X}_2 / \\text{Red P} \\;\\; \\text{2. H}_2\\text{O}} \\text{R-CH(X)-COOH} \\quad (\\text{X} = \\text{Cl, Br})$',
            desc: 'Hell-Volhard-Zelinsky (HVZ): selective $\\alpha$-halogenation of carboxylic acids possessing an $\\alpha\\text{-H}$'
          }
        ],
        'Formic acid ($\\text{HCOOH}$) and benzoic acid ($\\text{PhCOOH}$) have no $\\alpha\\text{-H}$, so they do NOT give the HVZ reaction.'
      ),
      makeItem(
        'Amines: Gabriel, Hofmann Bromamide, Carbylamine & Hinsberg',
        [
          {
            eq: '$\\text{Phthalimide} \\xrightarrow{\\text{1. KOH} \\;\\; \\text{2. R-X} \\;\\; \\text{3. aq. NaOH}} \\text{R-NH}_2 \\; (1^\\circ \\text{ aliphatic only})$',
            desc: 'Gabriel Phthalimide Synthesis: pure $1^\\circ$ aliphatic amines ONLY (cannot make aniline — aryl halides resist $S_N2$)'
          },
          {
            eq: '$\\text{R-CONH}_2 + \\text{Br}_2 + 4\\text{NaOH} \\longrightarrow \\text{R-NH}_2 + \\text{Na}_2\\text{CO}_3 + 2\\text{NaBr} + 2\\text{H}_2\\text{O}$',
            desc: 'Hofmann Bromamide Degradation: step-down reaction (amine has 1 carbon LESS); retains stereochemical configuration'
          },
          {
            eq: '$\\text{R-NH}_2 + \\text{CHCl}_3 + 3\\text{KOH} \\xrightarrow{\\Delta} \\text{R-NC} + 3\\text{KCl} + 3\\text{H}_2\\text{O}$',
            desc: 'Carbylamine Test: foul-smelling isocyanide ($\\text{R-NC}$) given ONLY by $1^\\circ$ amines (both aliphatic & aromatic)'
          },
          {
            eq: '$\\text{R-NH}_2 + \\text{C}_6\\text{H}_5\\text{SO}_2\\text{Cl} \\longrightarrow \\text{C}_6\\text{H}_5\\text{SO}_2\\text{NH-R} \\; (\\text{soluble in KOH})$',
            desc: 'Hinsberg Test: $1^\\circ \\to$ alkali-soluble sulphonamide; $2^\\circ \\to$ alkali-insoluble; $3^\\circ \\to$ no reaction'
          }
        ],
        'In Hofmann bromamide degradation, the migrating group R moves with its electron pair (retention of chiral configuration at migrating carbon).'
      )
    ],
    traps: [
      'To prepare tert-butyl methyl ether via Williamson synthesis, react $\\text{(CH}_3)_3\\text{C-ONa} + \\text{CH}_3\\text{Br}$ — NEVER $\\text{(CH}_3)_3\\text{C-Br} + \\text{CH}_3\\text{ONa}$ (gives 2-methylpropene!).',
      'Gabriel phthalimide CANNOT synthesize aniline ($\\text{C}_6\\text{H}_5\\text{NH}_2$), and Carbylamine test is NEGATIVE for all $2^\\circ$ and $3^\\circ$ amines.'
    ]
  },

  // =========================================================================
  // 3. INORGANIC NCERT EXCEPTIONS, COLOURS & SALT ANALYSIS SHEET
  // =========================================================================
  {
    id: 'chem-inorganic-exceptions',
    syllabusId: 'chem-salt',
    subject: 'chemistry',
    title: 'Inorganic NCERT Exceptions, Colours & Salt Analysis Sheet',
    weight: 1,
    avgQs: '2-3 Qs/shift',
    summary: 'Direct NCERT line-by-line exceptions, redox n-factors, salt analysis tests & biomolecules — cleanly separated line by line.',
    items: [
      makeItem(
        'Ionization Enthalpy, Electron Gain & Radius Exceptions',
        [
          {
            eq: '$\\text{IE}_1: \\; \\text{Be} > \\text{B}, \\quad \\text{N} > \\text{O}, \\quad \\text{Mg} > \\text{Al}, \\quad \\text{P} > \\text{S}$',
            desc: 'Extra stability of fully-filled $ns^2$ ($\\text{Be, Mg}$) and half-filled $np^3$ ($\\text{N, P}$) subshells'
          },
          {
            eq: '$|\\Delta_{eg}H|: \\; \\text{Cl} > \\text{F} > \\text{Br} > \\text{I} \\quad \\text{and} \\quad \\text{S} > \\text{Se} > \\text{Te} > \\text{Po} > \\text{O}$',
            desc: '3rd-period elements ($\\text{Cl, S}$) beat compact 2nd-period ($\\text{F, O}$) due to lower $e^--e^-$ repulsion'
          },
          {
            eq: '$\\text{Group 13 Radius: } \\text{B} < \\text{Ga} < \\text{Al} < \\text{In} < \\text{Tl}$',
            desc: 'Poor shielding of $3d^{10}$ electrons causes $d$-block contraction so $\\text{Ga}$ is smaller than $\\text{Al}$'
          }
        ],
        'Second ionization enthalpy flips: $\\text{IE}_2(\\text{O}) > \\text{IE}_2(\\text{N})$ because $\\text{O}^+$ has half-filled $2p^3$ configuration.'
      ),
      makeItem(
        'Oxide Nature: Neutral, Amphoteric & Acidic d-Block',
        [
          {
            eq: '$\\text{Neutral Oxides: } \\text{CO}, \\; \\text{NO}, \\; \\text{N}_2\\text{O}$',
            desc: 'Only 3 common NCERT neutral non-metal oxides — memorize cold!'
          },
          {
            eq: '$\\text{Amphoteric Oxides: } \\text{Al}_2\\text{O}_3, \\; \\text{ZnO}, \\; \\text{BeO}, \\; \\text{PbO}, \\; \\text{SnO}, \\; \\text{Cr}_2\\text{O}_3, \\; \\text{V}_2\\text{O}_5$',
            desc: 'React with both acids and bases (also $\\text{PbO}_2, \\text{SnO}_2, \\text{As}_2\\text{O}_3, \\text{Sb}_2\\text{O}_3$)'
          },
          {
            eq: '$\\text{Acidic } d\\text{-Block Oxides: } \\text{Mn}_2\\text{O}_7 \\; (+7), \\; \\text{CrO}_3 \\; (+6), \\; \\text{V}_2\\text{O}_5 \\text{ (amph/acidic)}$',
            desc: 'Higher oxidation state of a transition metal $\\implies$ more covalent & more acidic oxide'
          }
        ],
        'For Manganese oxides: $\\text{MnO}$ (basic) $\\to$ $\\text{MnO}_2$ (amphoteric) $\\to$ $\\text{Mn}_2\\text{O}_7$ (strongly acidic).'
      ),
      makeItem(
        'KMnO₄ & K₂Cr₂O₇ Redox n-Factors & pH Shift',
        [
          {
            eq: '$\\text{MnO}_4^- \\xrightarrow{\\text{Acidic (H}^+)} \\text{Mn}^{2+} \\quad (n = 5)$',
            desc: 'Purple $\\to$ colourless; oxidizes $\\text{I}^- \\to \\text{I}_2$, $\\text{C}_2\\text{O}_4^{2-} \\to \\text{CO}_2$, $\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$'
          },
          {
            eq: '$\\text{MnO}_4^- \\xrightarrow{\\text{Neutral / Faint alkaline}} \\text{MnO}_2\\downarrow \\quad (n = 3)$',
            desc: 'Gives brown ppt; oxidizes $\\text{I}^- \\to \\text{IO}_3^-$ (iodate!) and $\\text{S}_2\\text{O}_3^{2-} \\to \\text{SO}_4^{2-}$'
          },
          {
            eq: '$\\text{MnO}_4^- \\xrightarrow{\\text{Strong alkaline}} \\text{MnO}_4^{2-} \\quad (n = 1)$',
            desc: 'Purple permanganate reduces to dark-green manganate ion'
          },
          {
            eq: '$\\text{Cr}_2\\text{O}_7^{2-} \\text{ (orange)} \\xrightleftharpoons[\\text{H}^+]{\\text{OH}^-} 2\\text{CrO}_4^{2-} \\text{ (yellow)}$',
            desc: 'Acidic $\\text{Cr}_2\\text{O}_7^{2-} \\to 2\\text{Cr}^{3+}$ (green, $n = 6$); both ions are coloured due to LMCT ($d^0$)'
          }
        ],
        'NCERT trap: $\\text{MnO}_4^-$, $\\text{CrO}_4^{2-}$, and $\\text{Cr}_2\\text{O}_7^{2-}$ have zero $d$-electrons — their intense colours come from Ligand-to-Metal Charge Transfer (LMCT), NOT $d\\text{-}d$ transitions!'
      ),
      makeItem(
        'Lassaigne, Brown Ring & Chromyl Chloride Tests',
        [
          {
            eq: '$\\text{NO}_3^- + \\text{FeSO}_4 + \\text{conc. H}_2\\text{SO}_4 \\longrightarrow [\\text{Fe(H}_2\\text{O)}_5\\text{NO}]^{2+}$',
            desc: 'Brown Ring Test: iron is in $+1$ state ($3d^7$, $n = 3$ unpaired $e^-$, $\\mu = 3.87\\text{ BM}$), NO is $\\text{NO}^+$'
          },
          {
            eq: '$\\text{NaCl} + \\text{K}_2\\text{Cr}_2\\text{O}_7 + \\text{conc. H}_2\\text{SO}_4 \\xrightarrow{\\Delta} \\text{CrO}_2\\text{Cl}_2\\uparrow \\text{ (orange-red)}$',
            desc: 'Chromyl Chloride Test for $\\text{Cl}^-$; FAILS for covalent chlorides ($\\text{AgCl, Hg}_2\\text{Cl}_2, \\text{PbCl}_2, \\text{SnCl}_2$)'
          },
          {
            eq: '$\\text{Lassaigne N: } \\text{Fe}_4[\\text{Fe(CN)}_6]_3 \\text{ (Prussian blue)} \\quad \\text{N+S: } [\\text{Fe(SCN)}]^{2+} \\text{ (blood-red)}$',
            desc: 'Lassaigne S with sodium nitroprusside gives violet $[\\text{Fe(CN)}_5\\text{NOS}]^{4-}$'
          }
        ],
        'Hydrazine ($\\text{NH}_2\\text{NH}_2$) and hydroxylamine contain no carbon, so they CANNOT form $\\text{NaCN}$ and fail Lassaigne\'s N test!'
      ),
      makeItem(
        'Biomolecules: Sugars, Amino Acids & Vitamins',
        [
          {
            eq: '$\\text{Non-reducing Sugar: ONLY Sucrose } (\\alpha\\text{-D-Glc C1} - \\beta\\text{-D-Fru C2})$',
            desc: 'All monosaccharides + Maltose + Lactose are reducing sugars (give Tollens & Fehling tests)'
          },
          {
            eq: '$\\text{Water-soluble Vitamins: B-complex, C} \\quad (\\text{stored: ONLY B}_{12})$',
            desc: 'Fat-soluble Vitamins: A, D, E, K (stored in liver & adipose tissue); Vitamin $\\text{B}_{12}$ contains Cobalt (Co)'
          },
          {
            eq: '$\\text{Only Optically Inactive } \\alpha\\text{-Amino Acid: Glycine } (\\text{H}_2\\text{N-CH}_2\\text{-COOH})$',
            desc: 'DNA bases: A, G, C, T (Thymine); RNA bases: A, G, C, U (Uracil); A=T has 2 H-bonds, G$\\equiv$C has 3 H-bonds'
          }
        ],
        'Deficiency diseases: A (Xerophthalmia), $\\text{B}_1$ (Beriberi), $\\text{B}_{12}$ (Pernicious anaemia), C (Scurvy), D (Rickets), K (Delayed clotting).'
      ),
      makeItem(
        'Xenon Compounds & Phosphorus Oxoacids',
        [
          {
            eq: '$\\text{XeF}_2 \\text{ (Linear, } sp^3d), \\quad \\text{XeF}_4 \\text{ (Sq. Planar, } sp^3d^2), \\quad \\text{XeOF}_4 \\text{ (Sq. Pyramidal, } sp^3d^2)$',
            desc: '$\\text{XeO}_3$ is trigonal pyramidal ($sp^3$, 1 lone pair); $\\text{XeF}_6$ is distorted octahedral ($sp^3d^3$, 1 lone pair)'
          },
          {
            eq: '$\\text{H}_3\\text{PO}_2 \\text{ (basicity 1, 2 P-H)}, \\quad \\text{H}_3\\text{PO}_3 \\text{ (basicity 2, 1 P-H)}, \\quad \\text{H}_3\\text{PO}_4 \\text{ (basicity 3, 0 P-H)}$',
            desc: 'Basicity = number of $\\text{P-OH}$ bonds; reducing character $\\propto$ number of $\\text{P-H}$ bonds'
          }
        ],
        '$\\text{H}_3\\text{PO}_2$ (hypophosphorous acid) is the strongest reducing agent among P-oxoacids and reduces $\\text{AgNO}_3$ to metallic $\\text{Ag}$.'
      )
    ],
    traps: [
      'In the $3d$ series, ONLY Copper has positive $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0.34\\text{ V}$; $\\text{Zn, Cd, Hg}$ are NOT transition metals (full $d^{10}$ in atom & ion).',
      'Group 16 hydride boiling point order: $\\text{H}_2\\text{O} > \\text{H}_2\\text{Te} > \\text{H}_2\\text{Se} > \\text{H}_2\\text{S}$; Group 15: $\\text{SbH}_3 > \\text{NH}_3 > \\text{AsH}_3 > \\text{PH}_3$!'
    ]
  },

  // =========================================================================
  // 4. DIMENSIONS & PHYSICAL CONSTANTS CHEAT SHEET (NEW!)
  // =========================================================================
  {
    id: 'phy-dimensions-constants',
    syllabusId: 'phy-units',
    subject: 'physics',
    title: 'Dimensions & Physical Constants Cheat Sheet',
    weight: 1,
    avgQs: '2-3 Qs/shift (across Physics & Chem)',
    summary: 'Every recurring JEE Main dimensional formula, electromagnetic equivalence & numerical constant on one rapid-recall sheet.',
    items: [
      makeItem(
        'Mechanics, Gravitation & Fluid Dimensions',
        [
          {
            eq: '$[G] = [M^{-1}L^3T^{-2}]$',
            desc: 'Universal gravitational constant ($\\text{N}\\cdot\\text{m}^2\\text{kg}^{-2}$)'
          },
          {
            eq: '$[\\eta] = [ML^{-1}T^{-1}]$',
            desc: 'Coefficient of viscosity ($\\text{Pa}\\cdot\\text{s} = 10\\text{ poise}$, from $F = 6\\pi\\eta r v$)'
          },
          {
            eq: '$[P] = [Y] = [\\text{Stress}] = [u_E] = [u_B] = [ML^{-1}T^{-2}]$',
            desc: 'Pressure, Elastic Moduli & EM Energy Density ($\\frac{1}{2}\\varepsilon_0 E^2$, $\\frac{B^2}{2\\mu_0}$) all share identical dimensions'
          },
          {
            eq: '$[h] = [L_{\\text{ang}}] = [ML^2T^{-1}], \\qquad [\\text{Surface Tension } T] = [k_{\\text{spring}}] = [MT^{-2}]$',
            desc: 'Planck\'s constant matches Angular Momentum; Surface Tension matches Spring Constant'
          }
        ],
        'Work, Energy, Heat and Torque all have $[ML^2T^{-2}]$, though Torque is a vector ($\\text{N}\\cdot\\text{m}$) and Work is a scalar ($\\text{J}$).'
      ),
      makeItem(
        'Electromagnetism Dimensions (Most Repeated PYQs)',
        [
          {
            eq: '$[\\varepsilon_0] = [M^{-1}L^{-3}T^4A^2], \\qquad [\\mu_0] = [MLT^{-2}A^{-2}]$',
            desc: 'Permittivity ($\\text{F}\\cdot\\text{m}^{-1}$) and Permeability ($\\text{H}\\cdot\\text{m}^{-1} = \\text{N}\\cdot\\text{A}^{-2}$)'
          },
          {
            eq: '$[B] = [MT^{-2}A^{-1}], \\qquad [\\Phi_B] = [ML^2T^{-2}A^{-1}]$',
            desc: 'Magnetic field ($\\text{Tesla}$) and Magnetic flux ($\\text{Weber}$)'
          },
          {
            eq: '$[L] = [ML^2T^{-2}A^{-2}], \\qquad [C] = [M^{-1}L^{-2}T^4A^2]$',
            desc: 'Self-inductance ($\\text{Henry}$) and Capacitance ($\\text{Farad}$)'
          },
          {
            eq: '$[R] = \\left[\\sqrt{\\frac{\\mu_0}{\\varepsilon_0}}\\right] = [ML^2T^{-3}A^{-2}]$',
            desc: 'Electrical resistance & Impedance of free space $Z_0 \\approx 377\\,\\Omega$'
          }
        ],
        'Quick check: Energy $U = \\frac{1}{2}LI^2 = \\frac{Q^2}{2C} \\implies [L] = [E]/[A^2]$ and $[C] = [A^2T^2]/[E]$.'
      ),
      makeItem(
        'Time Constants, EM Speed & Dimensionless Identities',
        [
          {
            eq: '$[RC] = \\left[\\frac{L}{R}\\right] = [\\sqrt{LC}] = [T]$',
            desc: 'All three circuit combinations represent Time (seconds)!'
          },
          {
            eq: '$\\left[\\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}\\right] = \\left[\\frac{E}{B}\\right] = [c] = [LT^{-1}]$',
            desc: 'Both expressions equal Speed of light ($\\text{m}\\cdot\\text{s}^{-1}$)'
          },
          {
            eq: '$\\left[\\frac{1}{\\mu_0}(\\vec{E}\\times\\vec{B})\\right] = [I_{\\text{intensity}}] = [MT^{-3}]$',
            desc: 'Poynting vector = Energy flux = Power per unit area ($\\text{W}\\cdot\\text{m}^{-2}$)'
          },
          {
            eq: '$\\alpha = \\frac{e^2}{2\\varepsilon_0 h c} \\approx \\frac{1}{137} \\implies [M^0L^0T^0]$',
            desc: 'Fine-structure constant is completely dimensionless'
          }
        ],
        'Direct JEE shortcut: $\\frac{1}{\\sqrt{LC}} = \\omega$ has dimensions $[T^{-1}]$, and $\\frac{L}{C}$ has dimensions of $[R^2]$.'
      ),
      makeItem(
        'Thermal & Radiation Constants Dimensions',
        [
          {
            eq: '$[k_B] = [S_{\\text{entropy}}] = [ML^2T^{-2}K^{-1}]$',
            desc: 'Boltzmann constant & Entropy ($\\text{J}\\cdot\\text{K}^{-1}$)'
          },
          {
            eq: '$[R_{\\text{gas}}] = [ML^2T^{-2}K^{-1}\\text{mol}^{-1}]$',
            desc: 'Universal gas constant ($R = N_A k_B$, $\\text{J}\\cdot\\text{mol}^{-1}\\text{K}^{-1}$)'
          },
          {
            eq: '$[\\sigma] = [MT^{-3}K^{-4}], \\qquad [b_{\\text{Wien}}] = [LK]$',
            desc: 'Stefan-Boltzmann constant ($\\text{W}\\cdot\\text{m}^{-2}\\text{K}^{-4}$) and Wien\'s constant ($\\lambda_m T = b$, $\\text{m}\\cdot\\text{K}$)'
          },
          {
            eq: '$[K_{\\text{thermal}}] = [MLT^{-3}K^{-1}]$',
            desc: 'Thermal conductivity ($\\text{W}\\cdot\\text{m}^{-1}\\text{K}^{-1}$, from $\\frac{dQ}{dt} = KA\\frac{\\Delta T}{l}$)'
          }
        ],
        'van der Waals constants: $[a] = [P V^2/n^2] = [ML^5T^{-2}\\text{mol}^{-2}]$ and $[b] = [L^3\\text{mol}^{-1}]$, so $[a/b] = [\\text{Molar Energy}]$.'
      ),
      makeItem(
        'High-Speed Modern Physics & Atomic Constants',
        [
          {
            eq: '$hc = 12400\\text{ eV}\\cdot\\text{\\AA} = 1240\\text{ eV}\\cdot\\text{nm}$',
            desc: 'Photon energy shortcut: $E(\\text{eV}) = 12400 / \\lambda(\\text{\\AA})$'
          },
          {
            eq: '$a_0 = 0.529\\text{ \\AA}, \\quad E_1 = -13.6\\text{ eV}, \\quad v_1 = \\frac{c}{137} = 2.18\\times 10^6\\text{ m/s}$',
            desc: 'Ground-state H-atom Bohr radius, energy & orbital velocity'
          },
          {
            eq: '$R_H = 1.097\\times 10^7\\text{ m}^{-1}, \\qquad \\frac{1}{R_H} \\approx 912\\text{ \\AA}$',
            desc: 'Rydberg constant & shortest Lyman wavelength ($\\lambda_{\\min} = 912\\text{ \\AA}$)'
          },
          {
            eq: '$1\\text{ amu} = 1.66\\times 10^{-27}\\text{ kg} \\equiv 931.5\\text{ MeV}/c^2$',
            desc: 'Nuclear binding energy conversion; electron rest mass $m_e c^2 = 0.511\\text{ MeV}$'
          }
        ],
        'de Broglie shortcut for accelerated electrons: $\\lambda_e \\approx \\frac{12.27}{\\sqrt{V}}\\text{ \\AA}$.'
      ),
      makeItem(
        'Physical Chemistry, EM & Math Numerical Constants',
        [
          {
            eq: '$F = 96500\\text{ C}\\cdot\\text{mol}^{-1}, \\qquad \\frac{2.303 RT}{F} = 0.0591\\text{ V } (298\\text{ K})$',
            desc: 'Faraday constant & Nernst equation factor at room temperature'
          },
          {
            eq: '$R = 8.314\\text{ J mol}^{-1}\\text{K}^{-1} = 0.0821\\text{ L}\\cdot\\text{atm mol}^{-1}\\text{K}^{-1} \\approx 2\\text{ cal mol}^{-1}\\text{K}^{-1}$',
            desc: 'Calculation tricks: $8.314 \\approx \\frac{25}{3}$ and $0.0821 \\approx \\frac{1}{12}$'
          },
          {
            eq: '$k_e = 9\\times 10^9\\text{ N}\\cdot\\text{m}^2\\text{C}^{-2}, \\quad \\varepsilon_0 = 8.854\\times 10^{-12}, \\quad \\frac{\\mu_0}{4\\pi} = 10^{-7}$',
            desc: 'Electrostatic and magnetostatic SI constants ($N_A = 6.022\\times 10^{23}\\text{ mol}^{-1}$)'
          },
          {
            eq: '$\\ln 2 = 0.693, \\quad \\log 2 = 0.301, \\quad \\log 3 = 0.477, \\quad \\log 5 = 0.699, \\quad \\log 7 = 0.845$',
            desc: 'Plus $\\pi^2 \\approx 9.87 \\approx g$ (seconds pendulum length $L \\approx 1\\text{ m}$!)'
          }
        ],
        'Also remember $k_B = 1.38\\times 10^{-23}\\text{ J}\\cdot\\text{K}^{-1}$ and $h = 6.626\\times 10^{-34}\\text{ J}\\cdot\\text{s}$.'
      )
    ],
    traps: [
      'Angle ($\\text{rad}$) and Solid Angle ($\\text{sr}$) have SI units yet are DIMENSIONLESS ($[M^0L^0T^0]$)!',
      'Watch $R$ units in Chemistry: use $8.314\\text{ J}$ for $\\Delta G, E_a$, and $0.0821\\text{ L}\\cdot\\text{atm}$ for $PV = nRT$ and $\\pi = iCRT$.'
    ]
  },

  // =========================================================================
  // 5. MECHANICS CORE: KINEMATICS, NLM, WPE, COM & GRAVITATION
  // =========================================================================
  {
    id: 'phy-mechanics-core',
    syllabusId: 'phy-gravitation',
    subject: 'physics',
    title: 'Mechanics Core: Kinematics, NLM, WPE, COM & Gravitation',
    weight: 1,
    avgQs: '4-5 Qs/shift (combined)',
    summary: 'High-speed formulas for projectile motion, banking, vertical circles, elastic collisions, satellites & experimental errors.',
    items: [
      makeItem(
        'Projectile Motion & Equation of Trajectory',
        [
          {
            eq: '$T = \\frac{2u\\sin\\theta}{g}, \\qquad H = \\frac{u^2\\sin^2\\theta}{2g}, \\qquad R = \\frac{u^2\\sin 2\\theta}{g}$',
            desc: 'Time of flight, maximum height & horizontal range on level ground'
          },
          {
            eq: '$y = x\\tan\\theta - \\frac{gx^2}{2u^2\\cos^2\\theta} = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)$',
            desc: 'Parabolic trajectory; identity linking range and height: $R\\tan\\theta = 4H$'
          }
        ],
        'Complementary angles $\\theta$ and $90^\\circ - \\theta$ give identical range $R$, with $T_1 T_2 = \\frac{2R}{g}$ and $H_1 + H_2 = \\frac{u^2}{2g}$.'
      ),
      makeItem(
        'Banking of Roads & Vertical Circular Motion',
        [
          {
            eq: '$v_{\\max} = \\sqrt{Rg\\frac{\\tan\\theta + \\mu}{1 - \\mu\\tan\\theta}}, \\qquad v_{\\text{ideal}} = \\sqrt{Rg\\tan\\theta}$',
            desc: 'Max safe speed on a banked curved road with friction $\\mu$ (replace $\\mu \\to -\\mu$ for $v_{\\min}$)'
          },
          {
            eq: '$v_{\\text{bot}} = \\sqrt{5gR}, \\qquad v_{\\text{mid}} = \\sqrt{3gR}, \\qquad v_{\\text{top}} = \\sqrt{gR}$',
            desc: 'Minimum speeds for a string to just complete a vertical circle; tension difference $T_{\\text{bot}} - T_{\\text{top}} = 6mg$'
          }
        ],
        'For a light rigid ROD instead of a string: $v_{\\text{top}} = 0 \\implies v_{\\text{bot}} = \\sqrt{4gR}$.'
      ),
      makeItem(
        '1D Collision KE Loss & Floor Rebounds',
        [
          {
            eq: '$\\Delta K_{\\text{lost}} = \\frac{1}{2}\\frac{m_1 m_2}{m_1 + m_2}(u_1 - u_2)^2(1 - e^2)$',
            desc: 'Kinetic energy lost in head-on collision with coefficient of restitution $e = \\frac{v_2 - v_1}{u_1 - u_2}$'
          },
          {
            eq: '$h_n = e^{2n} h_0, \\qquad d_{\\text{total}} = h_0\\left(\\frac{1 + e^2}{1 - e^2}\\right), \\qquad t_{\\text{total}} = \\sqrt{\\frac{2h_0}{g}}\\left(\\frac{1 + e}{1 - e}\\right)$',
            desc: 'Height after $n$th bounce, total distance & total time until a dropped ball stops bouncing'
          }
        ],
        'For head-on elastic collision ($e = 1$) between equal masses ($m_1 = m_2$), the two bodies simply exchange velocities!'
      ),
      makeItem(
        'Gravitation: Variation of g & Inside-Sphere Potential',
        [
          {
            eq: '$g_h = \\frac{g}{(1 + h/R)^2} \\approx g\\left(1 - \\frac{2h}{R}\\right) \\quad (h \\ll R)$',
            desc: 'Acceleration due to gravity at altitude $h$ above Earth\'s surface'
          },
          {
            eq: '$g_d = g\\left(1 - \\frac{d}{R}\\right), \\qquad g_\\lambda = g - \\omega^2 R\\cos^2\\lambda$',
            desc: 'Variation with depth $d$ (exact for uniform sphere) and latitude $\\lambda$ due to rotation'
          },
          {
            eq: '$V_{\\text{in}}(r) = -\\frac{GM}{2R^3}(3R^2 - r^2) \\implies V_{\\text{center}} = -\\frac{3GM}{2R} = 1.5\\,V_{\\text{surface}}$',
            desc: 'At Earth\'s center, $g = 0$ yet gravitational potential is $1.5\\times$ deeper than at the surface'
          }
        ],
        'Height vs depth equality: for small shifts, $g_h = g_d$ when $d = 2h$.'
      ),
      makeItem(
        'Satellite Speed, Energy & Kepler\'s 3rd Law',
        [
          {
            eq: '$v_o = \\sqrt{\\frac{GM}{r}}, \\qquad v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2}\\,v_{o,\\text{surf}} \\approx 11.2\\text{ km/s}$',
            desc: 'Orbital velocity at radius $r$ and escape velocity from surface (independent of launch angle & mass)'
          },
          {
            eq: '$E = -K = \\frac{U}{2} = -\\frac{GMm}{2r}, \\qquad T^2 = \\frac{4\\pi^2}{GM}r^3 \\implies T^2 \\propto r^3$',
            desc: 'Total energy of a circular orbit & Kepler\'s law of periods'
          }
        ],
        'Binding energy of a satellite $= +\\frac{GMm}{2r}$; increasing orbital radius lowers speed ($v_o \\downarrow$) but raises total energy ($E \\uparrow$).'
      ),
      makeItem(
        'Error Propagation & Experimental Least Count',
        [
          {
            eq: '$Z = \\frac{A^a B^b}{C^c} \\implies \\frac{\\Delta Z}{Z} = a\\frac{\\Delta A}{A} + b\\frac{\\Delta B}{B} + c\\frac{\\Delta C}{C}$',
            desc: 'Maximum relative (fractional) error always ADDS absolute error contributions'
          },
          {
            eq: '$\\text{Vernier LC} = 1\\text{ MSD} - 1\\text{ VSD}, \\qquad \\text{Screw Gauge LC} = \\frac{\\text{Pitch}}{\\text{CSR divisions}}$',
            desc: 'True Reading $=$ Observed Reading $-$ Zero Error (with sign!)'
          }
        ],
        'If $n$ VSD coincide with $(n-1)$ MSD, then $\\text{LC} = \\frac{1\\text{ MSD}}{n}$.'
      )
    ],
    traps: [
      'Work-Energy Theorem $W_{\\text{all}} = \\Delta K$ is ALWAYS valid — even with friction, non-conservative forces, and pseudo forces!',
      'In a Vernier calliper with negative zero error, subtracting a negative value ADDS its magnitude to the observed reading.'
    ]
  },

  // =========================================================================
  // 6. SOLIDS, FLUIDS, SHM, WAVES, CAPACITORS & EMI
  // =========================================================================
  {
    id: 'phy-fluids-shm-waves',
    syllabusId: 'phy-solids-fluids',
    subject: 'physics',
    title: 'Solids, Fluids, SHM, Waves, Capacitors & EMI',
    weight: 1,
    avgQs: '4-5 Qs/shift (combined)',
    summary: 'Formula goldmine for Elasticity, Surface Tension, Terminal Speed, Organ Pipes, RC/LR Transients & Motional EMF.',
    items: [
      makeItem(
        'Elasticity, Own-Weight Extension & Energy Density',
        [
          {
            eq: '$\\Delta L = \\frac{FL}{AY}, \\qquad \\Delta L_{\\text{own wt}} = \\frac{MgL}{2AY}$',
            desc: 'Elongation under external load $F$ vs elongation of a hanging rod under its own weight $Mg$'
          },
          {
            eq: '$u = \\frac{1}{2}(\\text{Stress})(\\text{Strain}) = \\frac{1}{2}Y\\varepsilon^2 = \\frac{\\sigma^2}{2Y}$',
            desc: 'Elastic potential energy stored per unit volume ($\\text{J}\\cdot\\text{m}^{-3}$)'
          },
          {
            eq: '$\\sigma_{\\text{thermal}} = Y\\alpha\\Delta T, \\qquad F_{\\text{thermal}} = YA\\alpha\\Delta T$',
            desc: 'Thermal stress in a clamped heated rod is completely independent of its length $L$'
          }
        ],
        'Poisson\'s ratio $\\sigma = -\\frac{\\Delta r / r}{\\Delta L / L}$ lies practically between $0$ and $0.5$ (theoretical range $-1$ to $0.5$).'
      ),
      makeItem(
        'Fluids: Surface Tension, Capillary & Terminal Velocity',
        [
          {
            eq: '$\\Delta P_{\\text{drop}} = \\frac{2T}{R}, \\qquad \\Delta P_{\\text{soap bubble}} = \\frac{4T}{R}$',
            desc: 'Excess pressure inside liquid drop (1 surface) vs soap bubble in air (2 surfaces)'
          },
          {
            eq: '$h = \\frac{2T\\cos\\theta}{r\\rho g}, \\qquad v_{\\text{efflux}} = \\sqrt{2gh}$',
            desc: 'Capillary rise height (Jurin\'s law: $hr = \\text{const}$) & Torricelli\'s efflux speed'
          },
          {
            eq: '$v_T = \\frac{2r^2(\\rho - \\sigma)g}{9\\eta} \\implies v_T \\propto r^2$',
            desc: 'Stokes\' terminal velocity of a sphere of radius $r$ and density $\\rho$ in fluid of density $\\sigma$'
          }
        ],
        'If $n$ identical small drops coalesce into 1 big drop: $R = n^{1/3}r$, terminal speed scales by $n^{2/3}$, and surface energy decreases.'
      ),
      makeItem(
        'SHM Kinematics, Energy & Spring Cutting',
        [
          {
            eq: '$v = \\omega\\sqrt{A^2 - x^2}, \\qquad a = -\\omega^2 x, \\qquad E = \\frac{1}{2}m\\omega^2 A^2$',
            desc: 'Velocity, acceleration & total mechanical energy ($K = U$ at $x = \\pm A/\\sqrt{2}$)'
          },
          {
            eq: '$T_{\\text{spring}} = 2\\pi\\sqrt{\\frac{m}{k}}, \\qquad T_{\\text{pendulum}} = 2\\pi\\sqrt{\\frac{L}{g_{\\text{eff}}}}$',
            desc: 'Spring time period is independent of $g$; pendulum period depends on $g_{\\text{eff}}$ (elevator/car acceleration)'
          }
        ],
        'Cutting a spring into $n$ equal parts multiplies stiffness by $n$ ($kL = \\text{const}$). Reduced mass for 2-body spring: $\\mu = \\frac{m_1 m_2}{m_1 + m_2}$.'
      ),
      makeItem(
        'Organ Pipes & Doppler Effect',
        [
          {
            eq: '$f_{\\text{open}} = \\frac{nv}{2L} \\; (n = 1, 2, 3\\dots), \\qquad f_{\\text{closed}} = \\frac{(2n-1)v}{4L} \\; (\\text{odd harmonics only})$',
            desc: 'Open pipe produces all harmonics; closed pipe produces ONLY odd harmonics ($1:3:5\\dots$)'
          },
          {
            eq: '$f\' = f\\left(\\frac{v \\pm v_o}{v \\mp v_s}\\right)$',
            desc: 'Doppler apparent frequency: approaching $\\implies$ higher pitch ($+$ numerator, $-$ denominator)'
          }
        ],
        'End correction for pipe of radius $r$: $e = 0.6r$ (closed pipe $L_{\\text{eff}} = L + e$; open pipe $L_{\\text{eff}} = L + 2e$).'
      ),
      makeItem(
        'Capacitor Dielectric Slab & RC Transients',
        [
          {
            eq: '$C = \\frac{\\varepsilon_0 A}{d - t + t/K}$',
            desc: 'Parallel-plate capacitor with dielectric slab of thickness $t$ & constant $K$ (metal slab: $K = \\infty$)'
          },
          {
            eq: '$q_{\\text{chg}}(t) = Q_0\\left(1 - e^{-t/RC}\\right), \\qquad q_{\\text{dis}}(t) = Q_0 e^{-t/RC}$',
            desc: 'Charging & discharging of RC circuit with time constant $\\tau = RC$'
          },
          {
            eq: '$\\Delta H_{\\text{share}} = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 - V_2)^2$',
            desc: 'Heat dissipated when two charged capacitors are connected in parallel'
          }
        ],
        'Inserting dielectric $K$: Battery connected ($V$ const) $\\implies Q \\to KQ, U \\to KU$. Battery disconnected ($Q$ const) $\\implies V \\to V/K, U \\to U/K$.'
      ),
      makeItem(
        'Motional EMF & LR Circuit Growth/Decay',
        [
          {
            eq: '$\\varepsilon_{\\text{rod}} = Blv, \\qquad \\varepsilon_{\\text{rotating rod}} = \\frac{1}{2}B\\omega L^2$',
            desc: 'Translating rod ($v \\perp B, l$) and rod rotating about one end in uniform $B$'
          },
          {
            eq: '$I_{\\text{growth}}(t) = I_0\\left(1 - e^{-Rt/L}\\right), \\qquad U_L = \\frac{1}{2}LI^2$',
            desc: 'Current growth in LR circuit ($\\tau = L/R$) and magnetic energy stored in an inductor'
          }
        ],
        'At $t = 0$: uncharged capacitor = short wire, inductor = open switch. At $t = \\infty$: capacitor = open switch, inductor = short wire!'
      )
    ],
    traps: [
      'A soap bubble in air has TWO free surfaces ($4T/R$), but an air bubble INSIDE water has only ONE surface ($2T/R$)!',
      'In SHM, kinetic and potential energies oscillate at frequency $2f$ (twice the displacement frequency $f$!).'
    ]
  },

  // =========================================================================
  // 7. COORDINATE CORE: STRAIGHT LINES, CIRCLES, TRIG & ITF
  // =========================================================================
  {
    id: 'math-coord-trig',
    syllabusId: 'math-lines',
    subject: 'maths',
    title: 'Coordinate Core: Straight Lines, Circles, Trig & ITF',
    weight: 1,
    avgQs: '3-4 Qs/shift (combined)',
    summary: 'Point-line image formulas, orthogonal circles, universal T=0 tangent rules & inverse trigonometry principal branches.',
    items: [
      makeItem(
        'Foot of Perpendicular, Mirror Image & Parallel Distance',
        [
          {
            eq: '$\\frac{h - x_1}{a} = \\frac{k - y_1}{b} = -\\frac{ax_1 + by_1 + c}{a^2 + b^2}$',
            desc: 'Foot of perpendicular $(h, k)$ from $(x_1, y_1)$ onto line $ax + by + c = 0$'
          },
          {
            eq: '$\\frac{h - x_1}{a} = \\frac{k - y_1}{b} = -\\frac{2(ax_1 + by_1 + c)}{a^2 + b^2}$',
            desc: 'Mirror image $(h, k)$ of $(x_1, y_1)$ in line $ax + by + c = 0$'
          },
          {
            eq: '$d_{\\parallel} = \\frac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}}$',
            desc: 'Perpendicular distance between parallel lines $ax + by + c_1 = 0$ and $ax + by + c_2 = 0$'
          }
        ],
        'Euler line of any triangle: Centroid $G$ divides Orthocentre $H$ and Circumcentre $O$ internally in the ratio $2 : 1$.'
      ),
      makeItem(
        'Circles: Orthogonality, Tangent Length & Chords',
        [
          {
            eq: '$2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$',
            desc: 'Condition for two circles $x^2+y^2+2g_ix+2f_iy+c_i=0$ to intersect orthogonally ($r_1^2 + r_2^2 = d^2$)'
          },
          {
            eq: '$L_{\\text{tangent}} = \\sqrt{S_1}, \\qquad \\text{Radical Axis: } S_1 - S_2 = 0$',
            desc: 'Make coefficients of $x^2, y^2$ equal to $1$ before computing $S_1$ or $S_1 - S_2 = 0$'
          },
          {
            eq: '$\\text{Chord with midpoint } (x_1, y_1): T = S_1, \\qquad \\text{Pair of tangents: } SS_1 = T^2$',
            desc: 'Both formulas apply universally to circles AND all conic sections (parabola, ellipse, hyperbola)!'
          }
        ],
        'Director circle of $x^2 + y^2 = r^2$ is $x^2 + y^2 = 2r^2$ (locus of intersection of perpendicular tangents).'
      ),
      makeItem(
        'Universal Tangent Conditions for y = mx + c',
        [
          {
            eq: '$\\text{Circle } (x^2 + y^2 = r^2): \\; c = \\pm r\\sqrt{1 + m^2}$',
            desc: 'Tangency condition for a straight line of slope $m$ to a standard circle'
          },
          {
            eq: '$\\text{Parabola } (y^2 = 4ax): \\; c = \\frac{a}{m}$',
            desc: 'Point of contact is $\\left(\\frac{a}{m^2}, \\frac{2a}{m}\\right)$; normal is $y = mx - 2am - am^3$'
          },
          {
            eq: '$\\text{Ellipse / Hyperbola } \\left(\\frac{x^2}{a^2} \\pm \\frac{y^2}{b^2} = 1\\right): \\; c^2 = a^2 m^2 \\pm b^2$',
            desc: 'Use $+$ for ellipse and $-$ for hyperbola'
          }
        ],
        'At any point $(x_1, y_1)$ ON a conic, the tangent is $T = 0$: replace $x^2 \\to xx_1$, $y^2 \\to yy_1$, $2x \\to x + x_1$, $2y \\to y + y_1$.'
      ),
      makeItem(
        'Trigonometric Range & Product Super-Identities',
        [
          {
            eq: '$-\\sqrt{a^2 + b^2} \\le a\\sin\\theta + b\\cos\\theta \\le \\sqrt{a^2 + b^2}$',
            desc: 'Exact minimum & maximum of linear combination of $\\sin\\theta$ and $\\cos\\theta$'
          },
          {
            eq: '$\\sin\\theta\\sin(60^\\circ - \\theta)\\sin(60^\\circ + \\theta) = \\frac{1}{4}\\sin 3\\theta$',
            desc: 'Triple-product shortcut (works identically for $\\cos \\to \\frac{1}{4}\\cos 3\\theta$; for $\\tan \\to \\tan 3\\theta$ without $\\frac{1}{4}$!)'
          },
          {
            eq: '$\\cos\\theta\\cos 2\\theta\\cos 2^2\\theta \\cdots \\cos 2^{n-1}\\theta = \\frac{\\sin(2^n\\theta)}{2^n\\sin\\theta}$',
            desc: 'Doubling-angle cosine product — frequent JEE Main 10-second direct hit'
          }
        ],
        'For $a\\sin^2 x + b\\cos^2 x$, the extreme values are simply $\\min(a, b)$ and $\\max(a, b)$!'
      ),
      makeItem(
        'Inverse Trigonometry Principal Branches & Addition',
        [
          {
            eq: '$\\sin^{-1}x, \\tan^{-1}x \\in \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right], \\qquad \\cos^{-1}x, \\cot^{-1}x \\in [0, \\pi]$',
            desc: 'Principal value ranges (strictly open for $\\tan^{-1}$ and $\\cot^{-1}$)'
          },
          {
            eq: '$\\sin^{-1}x + \\cos^{-1}x = \\tan^{-1}x + \\cot^{-1}x = \\sec^{-1}x + \\csc^{-1}x = \\frac{\\pi}{2}$',
            desc: 'Complementary inverse-trig identities across their respective domains'
          },
          {
            eq: '$\\tan^{-1}x + \\tan^{-1}y = \\pi + \\tan^{-1}\\left(\\frac{x + y}{1 - xy}\\right) \\quad (x > 0,\\; y > 0,\\; xy > 1)$',
            desc: 'Standard formula holds when $xy < 1$; NEVER forget the $+\\pi$ shift when $xy > 1$!'
          }
        ],
        'Always check principal range before simplifying $\\sin^{-1}(\\sin x)$ or $\\cos^{-1}(\\cos x)$!'
      )
    ],
    traps: [
      '$\\sin^{-1}(\\sin x) = x$ ONLY when $x \\in [-\\pi/2, \\pi/2]$! Fold angles like $\\sin^{-1}(\\sin 5) = 5 - 2\\pi$ back into the principal branch.',
      'For $\\tan^{-1}x + \\tan^{-1}y$, forgetting the $+\\pi$ when $x, y > 0$ and $xy > 1$ is one of the top JEE Maths sign mistakes.'
    ]
  },

  // =========================================================================
  // 8. ALGEBRA HIGH-ROI: PROBABILITY, STATISTICS, P&C & SETS
  // =========================================================================
  {
    id: 'math-prob-stats-pnc',
    syllabusId: 'math-prob',
    subject: 'maths',
    title: 'Algebra High-ROI: Probability, Statistics, P&C & Sets',
    weight: 1,
    avgQs: '4-5 Qs/shift (combined)',
    summary: 'Guaranteed scoring pillars — Variance shift/scale, Bayes, Binomial distribution, Stars & Bars, Dearrangements & Loci.',
    items: [
      makeItem(
        'Statistics: Variance, SD & Linear Transform yᵢ = axᵢ + b',
        [
          {
            eq: '$\\sigma^2 = \\frac{\\sum x_i^2}{n} - \\bar{x}^2, \\qquad \\text{CV} = \\frac{\\sigma}{\\bar{x}} \\times 100\\%$',
            desc: 'Fastest computational formula for variance & coefficient of variation'
          },
          {
            eq: '$\\bar{y} = a\\bar{x} + b, \\qquad \\sigma_y = |a|\\sigma_x, \\qquad \\sigma_y^2 = a^2\\sigma_x^2$',
            desc: 'Adding/subtracting shift $b$ has ZERO effect on Variance or Standard Deviation'
          },
          {
            eq: '$\\sigma_{\\text{comb}}^2 = \\frac{n_1(\\sigma_1^2 + d_1^2) + n_2(\\sigma_2^2 + d_2^2)}{n_1 + n_2}, \\quad d_i = \\bar{x}_i - \\bar{x}$',
            desc: 'Combined variance of two datasets (top repeated JEE Main 2024–2026 numerical!)'
          }
        ],
        'Variance of first $n$ natural numbers $1, 2, \\dots, n$ is $\\frac{n^2 - 1}{12}$.'
      ),
      makeItem(
        'Bayes\' Theorem & Binomial Distribution',
        [
          {
            eq: '$P(E_i \\mid A) = \\frac{P(E_i)\\,P(A \\mid E_i)}{\\sum_k P(E_k)\\,P(A \\mid E_k)}$',
            desc: 'Bayes\' theorem for posterior probability given observed event $A$'
          },
          {
            eq: '$P(X = r) = {^nC_r}\\,p^r q^{n-r}, \\qquad \\mu = np, \\qquad \\sigma^2 = npq$',
            desc: 'Binomial distribution ($p + q = 1$); note variance $\\sigma^2$ is always strictly less than mean $\\mu$'
          }
        ],
        'Independent events: $P(A \\cap B) = P(A)P(B)$. Mutually exclusive events ($P(A \\cap B) = 0$) with $P(A), P(B) > 0$ are NEVER independent!'
      ),
      makeItem(
        'Stars & Bars (Beggar\'s Method) & Dearrangements',
        [
          {
            eq: '$x_1 + x_2 + \\dots + x_r = n \\; (x_i \\ge 0) \\implies {^{n + r - 1}C_{r - 1}}$',
            desc: 'Non-negative integer solutions / distributing $n$ identical objects into $r$ distinct boxes'
          },
          {
            eq: '$x_1 + x_2 + \\dots + x_r = n \\; (x_i \\ge 1) \\implies {^{n - 1}C_{r - 1}}$',
            desc: 'Positive integer solutions (each box gets at least 1 identical object)'
          },
          {
            eq: '$D_n = n!\\left(1 - \\frac{1}{1!} + \\frac{1}{2!} - \\dots + \\frac{(-1)^n}{n!}\\right)$',
            desc: 'Memorize: $D_2 = 1, \\; D_3 = 2, \\; D_4 = 9, \\; D_5 = 44$'
          }
        ],
        'Number of distinct terms in multinomial expansion $(x_1 + x_2 + \\dots + x_k)^n$ is ${^{n + k - 1}C_{k - 1}}$.'
      ),
      makeItem(
        'Relations & Functions Quick Count (|A| = m, |B| = n)',
        [
          {
            eq: '$\\text{Relations } (A \\to B) = 2^{mn}, \\qquad \\text{Functions } (A \\to B) = n^m$',
            desc: 'Total binary relations and total functions from $A$ to $B$'
          },
          {
            eq: '$\\text{One-One } (n \\ge m) = {^nP_m}, \\qquad \\text{Onto } (m \\ge n) = \\sum_{k=0}^{n} (-1)^k {^nC_k}(n - k)^m$',
            desc: 'Injective (one-one) and surjective (onto) counts; bijections ($m = n$) $= n!$'
          },
          {
            eq: '$\\text{On set } A\\text{ (size } n): \\text{Reflexive} = 2^{n^2 - n}, \\quad \\text{Symmetric} = 2^{n(n+1)/2}$',
            desc: 'Both Reflexive & Symmetric $= 2^{n(n-1)/2}$; Equivalence relations for $n=3$ is $5$ (Bell number $B_3$)'
          }
        ],
        'Quick check for small onto counts: onto functions from $m$ elements to $2$ elements $= 2^m - 2$.'
      ),
      makeItem(
        'Complex Numbers: Cube Roots of Unity & Standard Loci',
        [
          {
            eq: '$1 + \\omega + \\omega^2 = 0, \\qquad \\omega^3 = 1, \\qquad \\omega = \\frac{-1 + i\\sqrt{3}}{2}$',
            desc: 'Cube roots of unity: $\\omega^2 = \\bar{\\omega} = 1/\\omega$'
          },
          {
            eq: '$\\big||z_1| - |z_2|\\big| \\le |z_1 \\pm z_2| \\le |z_1| + |z_2|$',
            desc: 'Triangle inequality for maximum and minimum modulus problems'
          },
          {
            eq: '$|z - z_1| = |z - z_2| \\text{ (perp. bisector)}, \\qquad \\arg\\left(\\frac{z - z_1}{z - z_2}\\right) = \\pm\\frac{\\pi}{2} \\text{ (circle on diam. } z_1 z_2\\text{)}$',
            desc: 'Also $|z - z_1| + |z - z_2| = 2a > |z_1 - z_2|$ is an ellipse with foci $z_1, z_2$'
          }
        ],
        'Rotation theorem (Coni method): $\\frac{z_3 - z_1}{z_2 - z_1} = \\frac{|z_3 - z_1|}{|z_2 - z_1|} e^{i\\theta}$ solves equilateral triangle & square problems in seconds.'
      )
    ],
    traps: [
      'In combined variance of two datasets, NEVER average $\\sigma_1^2$ and $\\sigma_2^2$ directly — always include $d_1^2 = (\\bar{x}_1 - \\bar{x})^2$ and $d_2^2 = (\\bar{x}_2 - \\bar{x})^2$!',
      'In Binomial distribution, check whether mean $\\mu = np$ and variance $\\sigma^2 = npq$ satisfy $0 < q = \\sigma^2/\\mu < 1$ and $n = \\mu/p \\in \\mathbb{Z}^+$!'
    ]
  }
];
