export const INITIAL_FLASHCARDS = [
  // ==================== PHYSICS (20 cards) ====================
  {
    id: 'fc-p1',
    subject: 'physics',
    chapter: 'Modern Physics',
    front: 'What is the Q-value formula for $\\beta^+$ decay using ATOMIC masses $M(X)$ and $M(Y)$?',
    back: '$Q = [M(X) - M(Y) - 2m_e]c^2$\n\n(Unlike $\\alpha$ and $\\beta^-$ decay, electron masses do NOT cancel in $\\beta^+$ decay — you must subtract $2m_e$!)'
  },
  {
    id: 'fc-p2',
    subject: 'physics',
    chapter: 'Modern Physics',
    front: 'In the Bohr model, how are kinetic energy $K$, potential energy $U$, and total energy $E$ related?',
    back: '$K = -E$ and $U = 2E$\n\nFor H-like species: $E_n = -13.6\\frac{Z^2}{n^2}\\text{ eV}$, $r_n = 0.529\\frac{n^2}{Z}\\text{ \\AA}$.'
  },
  {
    id: 'fc-p3',
    subject: 'physics',
    chapter: 'Electrostatics',
    front: 'What is the electric potential at the CENTER of a uniformly charged solid insulating sphere of radius $R$ and charge $Q$?',
    back: '$V_{\\text{center}} = \\frac{3}{2}\\frac{kQ}{R} = 1.5\\,V_{\\text{surface}}$\n\nGeneral inside formula: $V(r) = \\frac{kQ}{2R^3}(3R^2 - r^2)$.'
  },
  {
    id: 'fc-p4',
    subject: 'physics',
    chapter: 'Electrostatics',
    front: 'At what distance $x$ along the axis of a uniformly charged ring of radius $R$ is the electric field maximum?',
    back: '$x = \\pm\\frac{R}{\\sqrt{2}}$\n\nFormula: $E = \\frac{kQx}{(R^2+x^2)^{3/2}}$.'
  },
  {
    id: 'fc-p5',
    subject: 'physics',
    chapter: 'Capacitors',
    front: 'A dielectric slab ($K$) is inserted into a parallel-plate capacitor with the battery DISCONNECTED. How do $C, Q, V, E, U$ change?',
    back: '$Q$ stays constant.\n$C \\to KC$, $V \\to V/K$, $E \\to E/K$, $U \\to U/K$.\n\n(If battery stays CONNECTED: $V$ stays constant, $C, Q, U$ all multiply by $K$.)'
  },
  {
    id: 'fc-p6',
    subject: 'physics',
    chapter: 'Current Electricity',
    front: 'Two bulbs rated $60\\text{ W}, 220\\text{ V}$ and $100\\text{ W}, 220\\text{ V}$ are connected in SERIES across $220\\text{ V}$. Which glows brighter and why?',
    back: 'The $60\\text{ W}$ bulb glows brighter!\n\nBecause $R = V^2/P$, lower wattage means HIGHER resistance. In series ($I$ same), $P = I^2 R$, so higher $R$ dissipates more power.'
  },
  {
    id: 'fc-p7',
    subject: 'physics',
    chapter: 'Current Electricity',
    front: 'How do you convert a galvanometer ($G, I_g$) into an ammeter of range $I$ and a voltmeter of range $V$?',
    back: 'Ammeter: connect small shunt $S = \\frac{I_g G}{I - I_g}$ in PARALLEL.\nVoltmeter: connect high resistance $R = \\frac{V}{I_g} - G$ in SERIES.'
  },
  {
    id: 'fc-p8',
    subject: 'physics',
    chapter: 'Thermal Physics',
    front: 'What is the molar heat capacity $C$ for an arbitrary polytropic process $PV^x = \\text{const}$?',
    back: '$C = C_V + \\frac{R}{1 - x}$\n\nWorks for isobaric ($x=0$), isothermal ($x=1$), adiabatic ($x=\\gamma$), and any power $x$.'
  },
  {
    id: 'fc-p9',
    subject: 'physics',
    chapter: 'Thermal Physics',
    front: 'How do you find $\\gamma_{\\text{mix}}$ when $n_1$ moles of gas ($\\gamma_1$) and $n_2$ moles of gas ($\\gamma_2$) are mixed?',
    back: '$\\frac{n_1 + n_2}{\\gamma_{\\text{mix}} - 1} = \\frac{n_1}{\\gamma_1 - 1} + \\frac{n_2}{\\gamma_2 - 1}$\n\n(Comes from $C_{V,\\text{mix}} = \\frac{n_1 C_{V1} + n_2 C_{V2}}{n_1 + n_2}$ and $C_V = \\frac{R}{\\gamma - 1}$.)'
  },
  {
    id: 'fc-p10',
    subject: 'physics',
    chapter: 'Magnetism & EMI',
    front: 'What is the induced charge $q$ flowing in a closed coil of resistance $R$ when magnetic flux changes by $\\Delta\\Phi$?',
    back: '$q = \\frac{\\Delta\\Phi}{R}$\n\nCrucial fact: It is completely INDEPENDENT of the time taken for the flux to change!'
  },
  {
    id: 'fc-p11',
    subject: 'physics',
    chapter: 'AC & EM Waves',
    front: 'What is the RMS value of $I(t) = I_1 + I_2\\sin\\omega t$ (DC + AC mixed)?',
    back: '$I_{\\text{rms}} = \\sqrt{I_1^2 + \\frac{I_2^2}{2}}$\n\nGeneral rule for orthogonal harmonics: $\\sqrt{I_{\\text{dc}}^2 + \\frac{1}{2}\\sum I_{0,k}^2}$.'
  },
  {
    id: 'fc-p12',
    subject: 'physics',
    chapter: 'Ray Optics',
    front: 'What is the equivalent focal length of a lens ($f_L$) silvered on one face (mirror focal length $f_M$)?',
    back: '$\\frac{1}{f_{\\text{eq}}} = \\frac{1}{f_M} - \\frac{2}{f_L}$\n\n(Derived from $P_{\\text{eq}} = 2P_L + P_M$, using $P_M = -1/f_M$ and $P_L = +1/f_L$.)'
  },
  {
    id: 'fc-p13',
    subject: 'physics',
    chapter: 'Wave Optics',
    front: 'In YDSE, a thin transparent slab of thickness $t$ and refractive index $\\mu$ is placed in front of one slit. How far does the fringe pattern shift?',
    back: '$\\Delta y = \\frac{(\\mu - 1)t D}{d} = \\frac{(\\mu - 1)t}{\\lambda}\\,\\beta$\n\nThe shift is TOWARDS the slit covered by the slab.'
  },
  {
    id: 'fc-p14',
    subject: 'physics',
    chapter: 'Rotational Motion',
    front: 'For pure rolling down an incline $\\theta$ (with $k = I_{\\text{cm}}/MR^2$), what are acceleration $a$ and minimum friction $\\mu_{\\min}$?',
    back: '$a = \\frac{g\\sin\\theta}{1 + k}, \\quad \\mu_{\\min} = \\frac{k\\tan\\theta}{1 + k}$\n\nSolid sphere ($k=2/5$) wins the race; Ring ($k=1$) is slowest.'
  },
  {
    id: 'fc-p15',
    subject: 'physics',
    chapter: 'Gravitation',
    front: 'Compare exact $g$ at height $h$ vs depth $d$. When can you use the approximation $g_h \\approx g(1 - 2h/R)$?',
    back: 'Exact height: $g_h = \\frac{g}{(1 + h/R)^2}$. Exact depth: $g_d = g(1 - d/R)$.\n\nUse $g(1 - 2h/R)$ ONLY when $h \\ll R$ ($<5\\%$ of $R$). For $h = R$, $g_h = g/4$!'
  },
  {
    id: 'fc-p16',
    subject: 'physics',
    chapter: 'Fluids',
    front: 'Compare excess pressure inside a liquid drop, a soap bubble in air, and an air bubble inside water (all radius $R$, surface tension $T$).',
    back: 'Liquid drop: $\\frac{2T}{R}$ (1 surface)\nSoap bubble in air: $\\frac{4T}{R}$ (2 surfaces)\nAir bubble inside water: $\\frac{2T}{R}$ (1 surface!)'
  },
  {
    id: 'fc-p17',
    subject: 'physics',
    chapter: 'SHM',
    front: 'In SHM of time period $T$, how long does a particle take to go from $x = 0$ to $x = A/2$, and from $x = A/2$ to $x = A$?',
    back: '$0 \\to A/2$: $T/12$\n$A/2 \\to A$: $T/6$\n\n(Since $\\sin(\\pi/6) = 1/2$, $\\omega t = \\pi/6 \\implies t = T/12$.)'
  },
  {
    id: 'fc-p18',
    subject: 'physics',
    chapter: 'Semiconductors',
    front: 'In a Zener voltage regulator ($V_{\\text{in}}$, series resistor $R_S$, Zener $V_Z$, load $R_L$), how do you find Zener current $I_Z$?',
    back: '1. Series current $I_S = \\frac{V_{\\text{in}} - V_Z}{R_S}$\n2. Load current $I_L = \\frac{V_Z}{R_L}$\n3. Zener current $I_Z = I_S - I_L$'
  },
  {
    id: 'fc-p19',
    subject: 'physics',
    chapter: 'Wave Optics',
    front: 'Unpolarized light of intensity $I_0$ passes through two polarizers at angle $\\theta$ to each other. What is the final transmitted intensity?',
    back: '$I_{\\text{final}} = \\frac{I_0}{2}\\cos^2\\theta$\n\nDon\'t forget the factor of $1/2$ from the FIRST polarizer!'
  },
  {
    id: 'fc-p20',
    subject: 'physics',
    chapter: 'Units & Errors',
    front: 'How do you find true reading from Vernier Callipers / Screw Gauge when Zero Error is given?',
    back: '$\\text{True Reading} = \\text{Observed Reading} - (\\text{Zero Error with sign})$\n\nPositive zero error is SUBTRACTED; negative zero error is ADDED.'
  },

  // ==================== CHEMISTRY (22 cards) ====================
  {
    id: 'fc-c1',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    front: 'What are the hybridization, geometry, and magnetism of $[\\text{Ni(CN)}_4]^{2-}$, $[\\text{NiCl}_4]^{2-}$, and $[\\text{Ni(CO)}_4]$?',
    back: '$[\\text{Ni(CN)}_4]^{2-}$: $dsp^2$, square planar, diamagnetic ($n=0$)\n$[\\text{NiCl}_4]^{2-}$: $sp^3$, tetrahedral, paramagnetic ($n=2$)\n$[\\text{Ni(CO)}_4]$: $sp^3$, tetrahedral, diamagnetic ($n=0$, Ni is $3d^{10}$)'
  },
  {
    id: 'fc-c2',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    front: 'Is $[\\text{Co(H}_2\\text{O)}_6]^{3+}$ high spin or low spin? What about $[\\text{CoF}_6]^{3-}$?',
    back: '$[\\text{Co(H}_2\\text{O)}_6]^{3+}$ is LOW SPIN ($d^2sp^3$, diamagnetic)! With $\\text{Co}^{3+}$, even $\\text{H}_2\\text{O}$ and $\\text{ox}^{2-}$ act as strong-field ligands.\n$[\\text{CoF}_6]^{3-}$ is HIGH SPIN ($sp^3d^2$, $4$ unpaired $e^-$).'
  },
  {
    id: 'fc-c3',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    front: 'How does $\\Delta_t$ (tetrahedral splitting) relate to $\\Delta_0$ (octahedral splitting)?',
    back: '$\\Delta_t = \\frac{4}{9}\\Delta_0$\n\nBecause $\\Delta_t$ is smaller than pairing energy $P$, tetrahedral complexes are almost always HIGH SPIN.'
  },
  {
    id: 'fc-c4',
    subject: 'chemistry',
    chapter: 'Coordination Compounds',
    front: 'What is the oxidation state of Fe and spin-only magnetic moment in the brown ring complex $[\\text{Fe(H}_2\\text{O)}_5\\text{NO}]\\text{SO}_4$?',
    back: 'Fe is in $+1$ oxidation state ($3d^7$, NO is $\\text{NO}^+$).\nUnpaired electrons $n = 3 \\implies \\mu = \\sqrt{3(5)} = \\sqrt{15} \\approx 3.87\\text{ BM}$.'
  },
  {
    id: 'fc-c5',
    subject: 'chemistry',
    chapter: 'Chemical Bonding',
    front: 'Which even-electron diatomic molecules are PARAMAGNETIC according to MOT?',
    back: '$\\text{B}_2$ (10 $e^-$, 2 unpaired in $\\pi_{2p}$) and $\\text{O}_2$ (16 $e^-$, 2 unpaired in $\\pi^*_{2p}$).\n\nAlso remember $\\text{O}_2^+$ (BO 2.5) > $\\text{O}_2$ (2.0) > $\\text{O}_2^-$ (1.5) > $\\text{O}_2^{2-}$ (1.0).'
  },
  {
    id: 'fc-c6',
    subject: 'chemistry',
    chapter: 'Periodic Trends',
    front: 'Give the exact order of negative Electron Gain Enthalpy for Group 17 (Halogens) and Group 16 (Chalcogens).',
    back: 'Group 17: $\\text{Cl} > \\text{F} > \\text{Br} > \\text{I}$\nGroup 16: $\\text{S} > \\text{Se} > \\text{Te} > \\text{Po} > \\text{O}$ (Oxygen is the LOWEST in Group 16 due to compact $2p$ inter-electronic repulsion!)'
  },
  {
    id: 'fc-c7',
    subject: 'chemistry',
    chapter: 'd & f-Block',
    front: 'What does $\\text{KMnO}_4$ oxidize $\\text{I}^-$ to in (a) acidic medium vs (b) neutral/faintly alkaline medium?',
    back: '(a) Acidic medium: $\\text{I}^- \\to \\text{I}_2$ (and $\\text{MnO}_4^- \\to \\text{Mn}^{2+}$, $n=5$)\n(b) Neutral/faintly alkaline: $\\text{I}^- \\to \\text{IO}_3^-$ (iodate!, and $\\text{MnO}_4^- \\to \\text{MnO}_2$, $n=3$).'
  },
  {
    id: 'fc-c8',
    subject: 'chemistry',
    chapter: 'd & f-Block',
    front: 'Why is $\\text{Cr}^{2+}$ a strong reducing agent while $\\text{Mn}^{3+}$ is a strong oxidizing agent, even though both are $d^4$?',
    back: '$\\text{Cr}^{2+} (d^4) \\to \\text{Cr}^{3+} (d^3)$ gains extra stability from half-filled $t_{2g}^3$ level.\n$\\text{Mn}^{3+} (d^4) \\to \\text{Mn}^{2+} (d^5)$ gains extra stability from half-filled $d^5$ configuration!'
  },
  {
    id: 'fc-c9',
    subject: 'chemistry',
    chapter: 'GOC',
    front: 'State the basic strength order of $1^\\circ, 2^\\circ, 3^\\circ$ methyl and ethyl amines in AQUEOUS medium vs GAS phase.',
    back: 'Aqueous Methyl: $2^\\circ > 1^\\circ > 3^\\circ > \\text{NH}_3$ (213)\nAqueous Ethyl: $2^\\circ > 3^\\circ > 1^\\circ > \\text{NH}_3$ (231)\nGas phase (both): $3^\\circ > 2^\\circ > 1^\\circ > \\text{NH}_3$.'
  },
  {
    id: 'fc-c10',
    subject: 'chemistry',
    chapter: 'GOC',
    front: 'Why does $\\text{NaHCO}_3$ distinguish Carboxylic Acids from Phenols? What is the famous phenol exception?',
    back: 'Carboxylic acids are stronger than $\\text{H}_2\\text{CO}_3$, releasing $\\text{CO}_2$ gas. Normal phenol is weaker than $\\text{H}_2\\text{CO}_3$ (no reaction).\n\nException: 2,4,6-trinitrophenol (Picric acid) & 2,4-dinitrophenol DO react with $\\text{NaHCO}_3$!'
  },
  {
    id: 'fc-c11',
    subject: 'chemistry',
    chapter: 'Aldehydes & Ketones',
    front: 'When should you choose Clemmensen reduction vs Wolff-Kishner reduction for $\\text{C=O} \\to \\text{CH}_2$?',
    back: 'Clemmensen ($\\text{Zn-Hg/conc. HCl}$): acidic medium — use if BASE-sensitive groups (ester, alkyl halide) exist.\nWolff-Kishner ($\\text{NH}_2\\text{NH}_2/\\text{KOH}$): basic medium — use if ACID-sensitive groups ($\\text{-OH}$, alkene, acetal) exist.'
  },
  {
    id: 'fc-c12',
    subject: 'chemistry',
    chapter: 'Aldehydes & Ketones',
    front: 'How do Tollens\' test and Fehling\'s test differ for Benzaldehyde ($\\text{PhCHO}$)?',
    back: 'Tollens\' test ($[\\text{Ag(NH}_3)_2]^+$): POSITIVE for benzaldehyde (gives silver mirror).\nFehling\'s test: NEGATIVE for benzaldehyde (positive ONLY for aliphatic aldehydes!).'
  },
  {
    id: 'fc-c13',
    subject: 'chemistry',
    chapter: 'Amines',
    front: 'What is the product & key limitation of Gabriel Phthalimide synthesis?',
    back: 'Produces ONLY pure $1^\\circ$ ALIPHATIC amines (no $2^\\circ/3^\\circ$ contamination).\nLimitation: CANNOT prepare aromatic $1^\\circ$ amines (like aniline) because aryl halides do not undergo $S_N2$ with phthalimide anion.'
  },
  {
    id: 'fc-c14',
    subject: 'chemistry',
    chapter: 'Amines',
    front: 'Which amines give the Carbylamine test ($\\text{CHCl}_3 + \\text{alc. KOH}$)? What about Hinsberg\'s reagent ($\\text{PhSO}_2\\text{Cl}$)?',
    back: 'Carbylamine: ONLY $1^\\circ$ amines (both aliphatic & aromatic) give foul-smelling isocyanide ($R\\text{-NC}$).\nHinsberg: $1^\\circ \\to$ alkali-SOLUBLE sulfonamide; $2^\\circ \\to$ alkali-INSOLUBLE; $3^\\circ \\to$ no reaction.'
  },
  {
    id: 'fc-c15',
    subject: 'chemistry',
    chapter: 'Phenols',
    front: 'What is the attacking electrophile and major product in Reimer-Tiemann reaction of phenol?',
    back: 'Reagents: $\\text{CHCl}_3 + \\text{aq. NaOH}$.\nElectrophile: Dichlorocarbene ($:\\text{CCl}_2$, neutral!).\nMajor product: Salicylaldehyde ($o$-hydroxybenzaldehyde).'
  },
  {
    id: 'fc-c16',
    subject: 'chemistry',
    chapter: 'Biomolecules',
    front: 'Which common disaccharide is NON-REDUCING, and why?',
    back: 'Sucrose is NON-REDUCING because the glycosidic linkage joins $C1$ of $\\alpha$-D-glucose directly to $C2$ of $\\beta$-D-fructose — leaving NO free hemiacetal/hemiketal group!\n(Maltose and Lactose ARE reducing sugars.)'
  },
  {
    id: 'fc-c17',
    subject: 'chemistry',
    chapter: 'Chemical Kinetics',
    front: 'For a first-order reaction, express $t_{75\\%}$, $t_{90\\%}$, and $t_{99.9\\%}$ in terms of half-life $t_{1/2}$.',
    back: '$t_{75\\%} = 2\\,t_{1/2}$\n$t_{90\\%} \\approx 3.32\\,t_{1/2}$\n$t_{99.9\\%} \\approx 10\\,t_{1/2}$'
  },
  {
    id: 'fc-c18',
    subject: 'chemistry',
    chapter: 'Electrochemistry',
    front: 'How do you find $E_3^\\circ$ when two half-reactions ($n_1, E_1^\\circ$) and ($n_2, E_2^\\circ$) combine to form a third half-reaction ($n_3$)?',
    back: '$E_3^\\circ = \\frac{n_1 E_1^\\circ + n_2 E_2^\\circ}{n_3}$\n\n(Never add $E^\\circ$ directly! Always convert to $\\Delta G^\\circ = -nFE^\\circ$, which IS extensive/additive.)'
  },
  {
    id: 'fc-c19',
    subject: 'chemistry',
    chapter: 'Solutions',
    front: 'Give two NCERT examples each of Positive deviation (min-boiling azeotrope) and Negative deviation (max-boiling azeotrope).',
    back: 'Positive ($\\Delta H > 0, \\Delta V > 0$): Ethanol + Water, Ethanol + Acetone, $\\text{CS}_2$ + Acetone.\nNegative ($\\Delta H < 0, \\Delta V < 0$): $\\text{HNO}_3$ + Water, Chloroform + Acetone (H-bond forms!).'
  },
  {
    id: 'fc-c20',
    subject: 'chemistry',
    chapter: 'Ionic Equilibrium',
    front: 'What is the pH of a salt of Weak Acid + Weak Base (like $\\text{CH}_3\\text{COONH}_4$)? Does it depend on concentration?',
    back: '$\\text{pH} = 7 + \\frac{1}{2}(\\text{p}K_a - \\text{p}K_b)$\n\nIt is INDEPENDENT of the salt concentration $c$!'
  },
  {
    id: 'fc-c21',
    subject: 'chemistry',
    chapter: 'Atomic Structure',
    front: 'How many radial nodes, angular nodes, and total nodes does a $4d$ orbital have?',
    back: '$n = 4, l = 2$:\nRadial nodes $= n - l - 1 = 4 - 2 - 1 = 1$\nAngular nodes $= l = 2$\nTotal nodes $= n - 1 = 3$'
  },
  {
    id: 'fc-c22',
    subject: 'chemistry',
    chapter: 'Organic Reagents',
    front: 'What does $\\text{NaBH}_4$ reduce vs $\\text{LiAlH}_4$ vs DIBAL-H?',
    back: '$\\text{NaBH}_4$: mild — reduces aldehydes, ketones, acid chlorides (NOT esters, acids, amides, nitriles).\n$\\text{LiAlH}_4$: strong — reduces aldehydes, ketones, esters, acids, amides, nitriles (NOT isolated alkenes).\nDIBAL-H (at $-78^\\circ\\text{C}$): stops esters & nitriles at ALDEHYDE!'
  },

  // ==================== MATHEMATICS (20 cards) ====================
  {
    id: 'fc-m1',
    subject: 'maths',
    chapter: '3D Geometry',
    front: 'Write the shortest distance formulas for (a) skew lines and (b) parallel lines in vector form.',
    back: '(a) Skew lines: $d = \\frac{|(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{b}_1\\times\\vec{b}_2)|}{|\\vec{b}_1\\times\\vec{b}_2|}$\n(b) Parallel lines ($\\vec{b}_1 = \\vec{b}_2 = \\vec{b}$): $d = \\frac{|(\\vec{a}_2 - \\vec{a}_1)\\times\\vec{b}|}{|\\vec{b}|}$'
  },
  {
    id: 'fc-m2',
    subject: 'maths',
    chapter: 'Vectors',
    front: 'Expand the Vector Triple Product $\\vec{a}\\times(\\vec{b}\\times\\vec{c})$ and state Lagrange\'s identity.',
    back: '$\\vec{a}\\times(\\vec{b}\\times\\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}$ ("BAC - CAB" rule)\nLagrange: $|\\vec{a}\\times\\vec{b}|^2 + (\\vec{a}\\cdot\\vec{b})^2 = |\\vec{a}|^2|\\vec{b}|^2$'
  },
  {
    id: 'fc-m3',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    front: 'For an $n\\times n$ invertible matrix $A$, give $|\\text{adj } A|$, $|\\text{adj}(\\text{adj } A)|$, and $\\text{adj}(\\text{adj } A)$.',
    back: '$|\\text{adj } A| = |A|^{n-1}$\n$|\\text{adj}(\\text{adj } A)| = |A|^{(n-1)^2}$\n$\\text{adj}(\\text{adj } A) = |A|^{n-2}\\,A$'
  },
  {
    id: 'fc-m4',
    subject: 'maths',
    chapter: 'Matrices & Determinants',
    front: 'State the Cayley-Hamilton equation for a $2\\times 2$ matrix $A$.',
    back: '$A^2 - \\text{Tr}(A)\\cdot A + |A|\\cdot I = O$\n\nIn general, any square matrix satisfies its own characteristic polynomial $|A - \\lambda I| = 0$.'
  },
  {
    id: 'fc-m5',
    subject: 'maths',
    chapter: 'Limits',
    front: 'Write the first 3 non-zero Taylor series terms ($x\\to 0$) for $\\sin x, \\cos x, \\tan x, \\ln(1+x)$.',
    back: '$\\sin x = x - \\frac{x^3}{6} + \\frac{x^5}{120}$\n$\\cos x = 1 - \\frac{x^2}{2} + \\frac{x^4}{24}$\n$\\tan x = x + \\frac{x^3}{3} + \\frac{2x^5}{15}$\n$\\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3}$'
  },
  {
    id: 'fc-m6',
    subject: 'maths',
    chapter: 'Limits',
    front: 'How do you evaluate a $1^\\infty$ indeterminate limit $\\lim_{x\\to a} [f(x)]^{g(x)}$?',
    back: '$\\lim_{x\\to a}[f(x)]^{g(x)} = e^{\\lim_{x\\to a} g(x)(f(x) - 1)}$'
  },
  {
    id: 'fc-m7',
    subject: 'maths',
    chapter: 'Definite Integration',
    front: 'State Newton-Leibniz rule for differentiating $\\int_{g(x)}^{h(x)} f(t)\\,dt$.',
    back: '$\\frac{d}{dx}\\int_{g(x)}^{h(x)} f(t)\\,dt = f(h(x))\\cdot h\'(x) - f(g(x))\\cdot g\'(x)$'
  },
  {
    id: 'fc-m8',
    subject: 'maths',
    chapter: 'Definite Integration',
    front: 'What is the value of $\\int_a^b \\frac{f(x)}{f(x) + f(a+b-x)}\\,dx$ (King\'s Property corollary)?',
    back: '$\\frac{b - a}{2}$\n\nDerived instantly by adding $I = \\int_a^b \\frac{f(x)}{f(x)+f(a+b-x)}dx$ and $I = \\int_a^b \\frac{f(a+b-x)}{f(a+b-x)+f(x)}dx$.'
  },
  {
    id: 'fc-m9',
    subject: 'maths',
    chapter: 'Definite Integration',
    front: 'State Walli\'s formula for $\\int_0^{\\pi/2} \\sin^m x\\cos^n x\\,dx$. When do you multiply by $\\pi/2$?',
    back: '$\\frac{[(m-1)(m-3)\\cdots][(n-1)(n-3)\\cdots]}{(m+n)(m+n-2)\\cdots} \\cdot K$\n\nMultiply by $K = \\pi/2$ ONLY when BOTH $m$ and $n$ are even positive integers; otherwise $K = 1$.'
  },
  {
    id: 'fc-m10',
    subject: 'maths',
    chapter: 'Differential Equations',
    front: 'What is the Integrating Factor and general solution of $\\frac{dy}{dx} + P(x)y = Q(x)$?',
    back: '$\\text{IF} = e^{\\int P(x)\\,dx}$\nSolution: $y\\cdot\\text{IF} = \\int Q(x)\\cdot\\text{IF}\\,dx + C$'
  },
  {
    id: 'fc-m11',
    subject: 'maths',
    chapter: 'Statistics',
    front: 'If every observation $x_i$ is transformed to $y_i = ax_i + b$, how do Mean $\\bar{x}$, Variance $\\sigma^2$, and SD $\\sigma$ change?',
    back: 'New Mean $= a\\bar{x} + b$\nNew Variance $= a^2\\sigma^2$\nNew SD $= |a|\\sigma$\n\n(Adding $b$ does NOT affect Variance or SD!)'
  },
  {
    id: 'fc-m12',
    subject: 'maths',
    chapter: 'Statistics',
    front: 'What is the Combined Variance formula for two datasets $(n_1, \\bar{x}_1, \\sigma_1^2)$ and $(n_2, \\bar{x}_2, \\sigma_2^2)$?',
    back: '$\\sigma_{\\text{comb}}^2 = \\frac{n_1(\\sigma_1^2 + d_1^2) + n_2(\\sigma_2^2 + d_2^2)}{n_1 + n_2}$\n\nwhere $d_i = \\bar{x}_i - \\bar{x}_{\\text{comb}}$.'
  },
  {
    id: 'fc-m13',
    subject: 'maths',
    chapter: 'Binomial Theorem',
    front: 'Give the closed forms of $\\sum_{r=0}^n \\binom{n}{r}^2$ and $\\sum_{r=0}^n r\\binom{n}{r}$.',
    back: '$\\sum_{r=0}^n \\binom{n}{r}^2 = \\binom{2n}{n}$\n$\\sum_{r=0}^n r\\binom{n}{r} = n\\cdot 2^{n-1}$'
  },
  {
    id: 'fc-m14',
    subject: 'maths',
    chapter: 'PnC',
    front: 'What are the derangement counts $D_2, D_3, D_4, D_5$ and the general formula for $D_n$?',
    back: '$D_2 = 1, \\; D_3 = 2, \\; D_4 = 9, \\; D_5 = 44$\n\nFormula: $D_n = n!\\left(1 - \\frac{1}{1!} + \\frac{1}{2!} - \\dots + \\frac{(-1)^n}{n!}\\right)$.'
  },
  {
    id: 'fc-m15',
    subject: 'maths',
    chapter: 'Probability',
    front: 'For a Binomial distribution $B(n, p)$, what are the Mean and Variance? Can Variance ever exceed Mean?',
    back: 'Mean $\\mu = np$, Variance $\\sigma^2 = npq = np(1-p)$.\n\nSince $0 < q < 1$, Variance is ALWAYS strictly less than Mean ($\\sigma^2 < \\mu$).'
  },
  {
    id: 'fc-m16',
    subject: 'maths',
    chapter: 'Straight Lines',
    front: 'Give the direct formula for the IMAGE $(x\', y\')$ of point $(x_1, y_1)$ across the line $ax + by + c = 0$.',
    back: '$\\frac{x\' - x_1}{a} = \\frac{y\' - y_1}{b} = \\frac{-2(ax_1 + by_1 + c)}{a^2 + b^2}$\n\n(Change $-2$ to $-1$ to get the Foot of Perpendicular!)'
  },
  {
    id: 'fc-m17',
    subject: 'maths',
    chapter: 'Circles',
    front: 'State the orthogonality condition for two circles $x^2+y^2+2g_1x+2f_1y+c_1=0$ and $x^2+y^2+2g_2x+2f_2y+c_2=0$.',
    back: '$2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$\n\n(Ensure coefficients of $x^2, y^2$ are $+1$ first!)'
  },
  {
    id: 'fc-m18',
    subject: 'maths',
    chapter: 'Conics',
    front: 'For a focal chord of parabola $y^2 = 4ax$ with endpoints $t_1, t_2$ and inclination $\\theta$, give the relation between $t_1, t_2$ and its length.',
    back: '$t_1 t_2 = -1$\nLength $= a(t_1 - t_2)^2 = a(t + 1/t)^2 = 4a\\csc^2\\theta$.'
  },
  {
    id: 'fc-m19',
    subject: 'maths',
    chapter: 'Conics',
    front: 'If $e_1$ and $e_2$ are the eccentricities of a hyperbola and its conjugate hyperbola, how are they related?',
    back: '$\\frac{1}{e_1^2} + \\frac{1}{e_2^2} = 1$\n\nFor a rectangular hyperbola ($a = b$), $e_1 = e_2 = \\sqrt{2}$.'
  },
  {
    id: 'fc-m20',
    subject: 'maths',
    chapter: 'Area Under Curves',
    front: 'Quick shortcut for the area enclosed between $y^2 = 4ax$ and $x^2 = 4by$, and between $y^2 = 4ax$ and $y = mx$.',
    back: 'Two parabolas: $A = \\frac{16ab}{3}$\nParabola & line $y = mx$: $A = \\frac{8a^2}{3m^3}$'
  }
];
