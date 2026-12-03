// High-Yield Visual Comparison Tables, Mnemonics & Extra Diagram Links for Manzil Short Notes
// Purely additive — never modifies or removes existing Manzil Short Notes content!

export const EXTRA_DIAGRAMS_MAP = {
  'chem-mole': ['chem-titration'],
  'chem-periodic': ['chem-radial-nodes'],
  'chem-pblock': ['chem-vsepr-shapes'],
  'chem-dfblock': ['chem-cft-splitting'],
  'chem-goc': ['chem-sn1-sn2'],
  'chem-hydrocarbons': ['chem-sn1-sn2'],
  'chem-alcohols': ['chem-sn1-sn2'],
  'chem-carbonyls': ['chem-sn1-sn2'],
  'phy-wep': ['phy-incline-fbd'],
  'phy-com': ['phy-vt-graph'],
  'phy-rotation': ['phy-incline-fbd'],
  'phy-magnetism': ['phy-lcr-resonance'],
  'phy-emi': ['phy-rc-charging'],
  'math-quadratic': ['math-parabola'],
  'math-lines': ['math-mod-corner'],
  'math-circles': ['math-ellipse'],
  'math-aod': ['math-mod-corner'],
  'math-def': ['math-area-parabolas'],
};

export const SHORT_NOTES_COMPARE = {
  'chem-kinetics': {
    title: 'Order Comparison At-a-Glance (0th vs 1st vs 2nd)',
    headers: ['Property', 'Zero Order', 'First Order', 'Second Order'],
    rows: [
      ['Integrated Law', '$[A]_t = [A]_0 - kt$', '$k = \\frac{2.303}{t}\\log\\frac{[A]_0}{[A]_t}$', '$\\frac{1}{[A]_t} - \\frac{1}{[A]_0} = kt$'],
      ['Half-Life $t_{1/2}$', '$\\frac{[A]_0}{2k}$ ($\\propto [A]_0$)', '$\\frac{0.693}{k}$ (Independent!)', '$\\frac{1}{k[A]_0}$ ($\\propto 1/[A]_0$)'],
      ['Units of $k$', '$\\text{mol L}^{-1}\\text{s}^{-1}$', '$\\text{s}^{-1}$', '$\\text{L mol}^{-1}\\text{s}^{-1}$'],
      ['Straight Line Plot', '$[A]_t$ vs $t$', '$\\ln[A]_t$ vs $t$', '$1/[A]_t$ vs $t$'],
    ]
  },
  'chem-coordination': {
    title: 'Must-Know $d^8$ / $d^6$ Complex Geometries & Spins',
    headers: ['Complex', 'Metal State', 'Hybridization & Shape', 'Unpaired $e^-$ / Magnetism'],
    rows: [
      ['$[\\text{Ni(CN)}_4]^{2-}$', '$\\text{Ni}^{2+}\\,(3d^8)$', '$dsp^2$ · Square Planar', '$0$ · Diamagnetic'],
      ['$[\\text{NiCl}_4]^{2-}$', '$\\text{Ni}^{2+}\\,(3d^8)$', '$sp^3$ · Tetrahedral', '$2$ · Paramagnetic ($2.83$ BM)'],
      ['$[\\text{Ni(CO)}_4]$', '$\\text{Ni}^0\\,(3d^{10})$', '$sp^3$ · Tetrahedral', '$0$ · Diamagnetic'],
      ['$[\\text{Fe(CN)}_6]^{4-}$', '$\\text{Fe}^{2+}\\,(3d^6)$', '$d^2sp^3$ · Octahedral', '$0$ · Diamagnetic (Low spin)'],
      ['$[\\text{Co(H}_2\\text{O)}_6]^{3+}$', '$\\text{Co}^{3+}\\,(3d^6)$', '$d^2sp^3$ · Octahedral', '$0$ · Diamagnetic (Exception!)'],
    ]
  },
  'chem-goc': {
    title: 'Aqueous Basicity & Acidity Traps (Memory Table)',
    headers: ['System', 'Exact Order', 'Reason / JEE Trap'],
    rows: [
      ['Methylamines (aq)', '$2^\\circ > 1^\\circ > 3^\\circ > \\text{NH}_3$', 'Mnemonic: <b>213</b> (Solvation + $+I$ + steric)'],
      ['Ethylamines (aq)', '$2^\\circ > 3^\\circ > 1^\\circ > \\text{NH}_3$', 'Mnemonic: <b>231</b> (Bulkier Et boosts $+I$)'],
      ['Gas Phase Amines', '$3^\\circ > 2^\\circ > 1^\\circ > \\text{NH}_3$', 'Pure $+I$ effect (no water solvation!)'],
      ['Common Acids', '$\\text{HCOOH} > \\text{PhCOOH} > \\text{AcOH} > \\text{Phenol}$', 'Only acids stronger than $\\text{H}_2\\text{CO}_3$ react with $\\text{NaHCO}_3$'],
    ]
  },
  'chem-haloalkanes': {
    title: '$\\text{S}_\\text{N}1$ vs $\\text{S}_\\text{N}2$ Instant Comparison',
    headers: ['Feature', '$\\text{S}_\\text{N}1$', '$\\text{S}_\\text{N}2$'],
    rows: [
      ['Rate Law', 'Rate $= k[\\text{RX}]$ (1st order)', 'Rate $= k[\\text{RX}][\\text{Nu}^-]$ (2nd order)'],
      ['Substrate Order', '$3^\\circ > 2^\\circ > 1^\\circ > \\text{CH}_3\\text{X}$', '$\\text{CH}_3\\text{X} > 1^\\circ > 2^\\circ > 3^\\circ$'],
      ['Best Solvent', 'Polar Protic ($\\text{H}_2\\text{O}$, EtOH)', 'Polar Aprotic (DMSO, Acetone, DMF)'],
      ['Stereochemistry', 'Racemization (+ rearrangement!)', '100% Walden Inversion (no rearr.)'],
    ]
  },
  'chem-carbonyls': {
    title: 'Aldol vs Cannizzaro vs Haloform Quick Selector',
    headers: ['Reaction', 'Reagent', 'Structural Requirement', 'Major Product'],
    rows: [
      ['Aldol', 'dil. $\\text{NaOH}$', 'At least one $\\alpha$-H', '$\\beta$-hydroxy carbonyl $\\xrightarrow{\\Delta} \\alpha,\\beta$-unsat.'],
      ['Cannizzaro', 'conc. $\\text{NaOH}$', 'NO $\\alpha$-H ($\\text{HCHO, PhCHO}$)', 'Alcohol + Carboxylate salt'],
      ['Haloform', '$\\text{I}_2 + \\text{NaOH}$', '$\\text{CH}_3\\text{CO}-$ or $\\text{CH}_3\\text{CH(OH)}-$', 'Yellow ppt $\\text{CHI}_3$ + acid salt'],
    ]
  },
  'chem-amines': {
    title: 'Distinguishing $1^\\circ$, $2^\\circ$, $3^\\circ$ Amines (Hinsberg & Carbylamine)',
    headers: ['Test / Reagent', '$1^\\circ$ Amine', '$2^\\circ$ Amine', '$3^\\circ$ Amine'],
    rows: [
      ['Hinsberg ($\\text{PhSO}_2\\text{Cl}$)', 'Soluble in KOH', 'Insoluble ppt in KOH', 'No reaction'],
      ['Carbylamine ($\\text{CHCl}_3$/KOH)', 'Foul isocyanide smell', 'No reaction', 'No reaction'],
      ['$\\text{HNO}_2$ ($0\\text{–}5^\\circ\\text{C}$)', 'Aliph: $\\text{N}_2\\uparrow$; Arom: $\\text{ArN}_2^+$', 'Yellow oily N-nitroso', 'Soluble nitrite salt'],
    ]
  },
  'chem-bonding': {
    title: 'VSEPR Lone-Pair Distortion Cheat Table',
    headers: ['Steric No.', 'Bond + Lone Pairs', 'Molecular Shape', 'Classic Examples'],
    rows: [
      ['4 ($sp^3$)', '3 bp + 1 lp / 2 bp + 2 lp', 'Pyramidal / Bent', '$\\text{NH}_3$ ($107^\\circ$) / $\\text{H}_2\\text{O}$ ($104.5^\\circ$)'],
      ['5 ($sp^3d$)', '4+1 / 3+2 / 2+3', 'See-saw / T-shaped / Linear', '$\\text{SF}_4$ / $\\text{ClF}_3$ / $\\text{XeF}_2, \\text{I}_3^-$'],
      ['6 ($sp^3d^2$)', '5+1 / 4+2', 'Sq. Pyramidal / Sq. Planar', '$\\text{BrF}_5, \\text{XeOF}_4$ / $\\text{XeF}_4$'],
    ]
  },
  'phy-rotation': {
    title: 'Rolling Race & Moment of Inertia Master Table',
    headers: ['Rigid Body', '$I_{\\text{cm}}$', '$k^2/R^2$', 'Rolling Accel. $a / (g\\sin\\theta)$'],
    rows: [
      ['Solid Sphere', '$\\frac{2}{5}MR^2$', '$0.40$', '$\\frac{5}{7} \\approx 0.714$ (FASTEST!)'],
      ['Solid Cylinder / Disc', '$\\frac{1}{2}MR^2$', '$0.50$', '$\\frac{2}{3} \\approx 0.667$'],
      ['Hollow Sphere', '$\\frac{2}{3}MR^2$', '$0.67$', '$\\frac{3}{5} = 0.600$'],
      ['Ring / Hollow Cylinder', '$MR^2$', '$1.00$', '$\\frac{1}{2} = 0.500$ (SLOWEST)'],
    ]
  },
  'phy-capacitors': {
    title: 'Dielectric Insertion: Battery Connected vs Disconnected',
    headers: ['Quantity', 'Battery Connected ($V$ const)', 'Battery Disconnected ($Q$ const)'],
    rows: [
      ['Capacitance $C$', 'Increases ($K C$)', 'Increases ($K C$)'],
      ['Charge $Q$ / Voltage $V$', '$Q \\to K Q$, $V$ unchanged', '$Q$ unchanged, $V \\to V/K$'],
      ['Electric Field $E$', 'Unchanged', 'Decreases ($E/K$)'],
      ['Stored Energy $U$', 'Increases ($K U$)', 'Decreases ($U/K$)'],
    ]
  },
  'phy-thermo': {
    title: 'Thermodynamic Processes Quick Summary (Physics Convention)',
    headers: ['Process', 'Condition', 'Work $W$', 'Molar Heat Capacity $C$'],
    rows: [
      ['Isochoric', '$V = \\text{const}$', '$0$', '$C_V = \\frac{f}{2}R$'],
      ['Isobaric', '$P = \\text{const}$', '$P\\Delta V = nR\\Delta T$', '$C_P = C_V + R$'],
      ['Isothermal', '$T = \\text{const}$', '$nRT\\ln(V_2/V_1)$', '$\\infty$'],
      ['Adiabatic', '$Q = 0, \\; PV^\\gamma = c$', '$\\frac{P_1 V_1 - P_2 V_2}{\\gamma - 1}$', '$0$'],
    ]
  },
  'phy-modern': {
    title: 'Hydrogen Atom Bohr Energy & Spectrum Cheat Numbers',
    headers: ['Level $n$', 'Energy $E_n$', 'Radius $r_n$', 'Series Ending Here'],
    rows: [
      ['$n = 1$', '$-13.6\\text{ eV}$', '$0.529\\text{ \\AA}$', 'Lyman (UV)'],
      ['$n = 2$', '$-3.40\\text{ eV}$', '$2.12\\text{ \\AA}$', 'Balmer (Visible)'],
      ['$n = 3$', '$-1.51\\text{ eV}$', '$4.76\\text{ \\AA}$', 'Paschen (IR)'],
      ['$n = 4$', '$-0.85\\text{ eV}$', '$8.46\\text{ \\AA}$', 'Brackett (IR)'],
    ]
  },
  'math-conics': {
    title: 'Parabola vs Ellipse vs Hyperbola Master Formula Table',
    headers: ['Property', 'Parabola $y^2=4ax$', 'Ellipse $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$', 'Hyperbola $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$'],
    rows: [
      ['Eccentricity $e$', '$1$', '$\\sqrt{1 - b^2/a^2} < 1$', '$\\sqrt{1 + b^2/a^2} > 1$'],
      ['Latus Rectum', '$4a$', '$\\frac{2b^2}{a}$', '$\\frac{2b^2}{a}$'],
      ['Slope Tangent', '$y = mx + \\frac{a}{m}$', '$y = mx \\pm \\sqrt{a^2 m^2 + b^2}$', '$y = mx \\pm \\sqrt{a^2 m^2 - b^2}$'],
      ['Director Circle', 'Directrix $x = -a$', '$x^2 + y^2 = a^2 + b^2$', '$x^2 + y^2 = a^2 - b^2$'],
    ]
  },
  'math-def': {
    title: 'Definite Integration Power Rules (90% of JEE Main Questions)',
    headers: ['Rule', 'Formula', 'When to Use'],
    rows: [
      ['King\'s Rule', '$\\int_a^b f(x)\\,dx = \\int_a^b f(a+b-x)\\,dx$', 'Symmetric denominator $f(x)+f(a+b-x)$'],
      ['Queen\'s Rule', '$\\int_0^{2a} f(x)\\,dx = \\int_0^a [f(x)+f(2a-x)]\\,dx$', 'Upper limit $2a$, $\\pi$, or $2\\pi$'],
      ['Newton–Leibniz', '$\\frac{d}{dx}\\int_{g(x)}^{h(x)} f(t)\\,dt = f(h)h\' - f(g)g\'$', 'Limits with $0/0$ or functional equations'],
      ['Walli\'s Formula', '$\\int_0^{\\pi/2} \\sin^m x \\cos^n x\\,dx$', 'High powers of $\\sin x, \\cos x$ on $[0, \\pi/2]$'],
    ]
  }
};
