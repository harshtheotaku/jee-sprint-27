// NTA JEE Main 2024-2026 Pattern "Match the List (List-I <-> List-II)" Drill Bank
// 60 curated Matrix-Match questions: 20 Physics, 20 Chemistry, 20 Mathematics
// Pure KaTeX syntax, balanced answer distribution [15, 15, 15, 15]

export const MATCH_DRILLS = [
  // =========================================================================
  // PHYSICS (20 Questions: match-phy-01 .. match-phy-20)
  // =========================================================================
  {
    id: 'match-phy-01',
    subject: 'physics',
    chapterId: 'phy-units',
    title: 'Match Physical Quantities with Dimensional Formulas',
    list1Header: 'List-I (Quantity)',
    list2Header: 'List-II (Dimensions)',
    list1: [
      { key: 'A', text: 'Gravitational constant $G$' },
      { key: 'B', text: 'Planck constant $h$' },
      { key: 'C', text: 'Coefficient of viscosity $\\eta$' },
      { key: 'D', text: 'Surface tension $T$' }
    ],
    list2: [
      { key: 'I', text: '$[ML^2T^{-1}]$' },
      { key: 'II', text: '$[M^{-1}L^3T^{-2}]$' },
      { key: 'III', text: '$[MT^{-2}]$' },
      { key: 'IV', text: '$[ML^{-1}T^{-1}]$' }
    ],
    options: [
      'A-II, B-I, C-IV, D-III',
      'A-II, B-IV, C-I, D-III',
      'A-I, B-II, C-IV, D-III',
      'A-III, B-I, C-IV, D-II'
    ],
    answer: 0,
    explanation: 'A→II ($G = Fr^2/m^2$), B→I ($h = E/\\nu$), C→IV ($\\eta = F/(A\\,dv/dy)$), D→III ($T = F/l$).'
  },
  {
    id: 'match-phy-02',
    subject: 'physics',
    chapterId: 'phy-units',
    title: 'Match Electromagnetic Constants & Quantities with Dimensions',
    list1Header: 'List-I (EM Quantity)',
    list2Header: 'List-II (Dimensional Formula)',
    list1: [
      { key: 'A', text: 'Magnetic permeability $\\mu_0$' },
      { key: 'B', text: 'Electric permittivity $\\varepsilon_0$' },
      { key: 'C', text: 'Self-inductance $L$' },
      { key: 'D', text: 'Magnetic flux $\\Phi_B$' }
    ],
    list2: [
      { key: 'I', text: '$[M^{-1}L^{-3}T^4A^2]$' },
      { key: 'II', text: '$[ML^2T^{-2}A^{-1}]$' },
      { key: 'III', text: '$[MLT^{-2}A^{-2}]$' },
      { key: 'IV', text: '$[ML^2T^{-2}A^{-2}]$' }
    ],
    options: [
      'A-III, B-IV, C-I, D-II',
      'A-I, B-III, C-IV, D-II',
      'A-III, B-I, C-IV, D-II',
      'A-IV, B-I, C-III, D-II'
    ],
    answer: 2,
    explanation: 'A→III ($\\mu_0$ from $F/l = \\mu_0 I_1 I_2/(2\\pi d)$), B→I ($\\varepsilon_0$ from $F = q^2/(4\\pi\\varepsilon_0 r^2)$), C→IV ($U = \\frac{1}{2}LI^2$), D→II ($\\Phi_B = LI$).'
  },
  {
    id: 'match-phy-03',
    subject: 'physics',
    chapterId: 'phy-ac',
    title: 'Match EM Waves with Standard Wavelength Ranges',
    list1Header: 'List-I (EM Wave)',
    list2Header: 'List-II (Wavelength Range)',
    list1: [
      { key: 'A', text: 'Microwaves' },
      { key: 'B', text: 'Infrared waves' },
      { key: 'C', text: 'Ultraviolet rays' },
      { key: 'D', text: 'X-rays' }
    ],
    list2: [
      { key: 'I', text: '$400\\,\\text{nm}$ to $1\\,\\text{nm}$' },
      { key: 'II', text: '$1\\,\\text{mm}$ to $700\\,\\text{nm}$' },
      { key: 'III', text: '$1\\,\\text{nm}$ to $10^{-3}\\,\\text{nm}$' },
      { key: 'IV', text: '$0.1\\,\\text{m}$ to $1\\,\\text{mm}$' }
    ],
    options: [
      'A-IV, B-I, C-II, D-III',
      'A-IV, B-II, C-I, D-III',
      'A-II, B-IV, C-I, D-III',
      'A-IV, B-II, C-III, D-I'
    ],
    answer: 1,
    explanation: 'A→IV (microwaves: $0.1\\,\\text{m}$–$1\\,\\text{mm}$), B→II (infrared: $1\\,\\text{mm}$–$700\\,\\text{nm}$), C→I (UV: $400\\,\\text{nm}$–$1\\,\\text{nm}$), D→III (X-rays: $1\\,\\text{nm}$–$10^{-3}\\,\\text{nm}$).'
  },
  {
    id: 'match-phy-04',
    subject: 'physics',
    chapterId: 'phy-ac',
    title: 'Match EM Spectrum Regions with Production Sources',
    list1Header: 'List-I (Radiation)',
    list2Header: 'List-II (Source / Application)',
    list1: [
      { key: 'A', text: 'Radio waves' },
      { key: 'B', text: 'Microwaves' },
      { key: 'C', text: 'Infrared waves' },
      { key: 'D', text: 'Gamma rays' }
    ],
    list2: [
      { key: 'I', text: 'Vibration of atoms and molecules (greenhouse effect)' },
      { key: 'II', text: 'Rapid acceleration and deceleration of electrons in aerials' },
      { key: 'III', text: 'Radioactive decay of atomic nuclei' },
      { key: 'IV', text: 'Klystron or magnetron valves (RADAR systems)' }
    ],
    options: [
      'A-IV, B-II, C-I, D-III',
      'A-II, B-I, C-IV, D-III',
      'A-II, B-IV, C-III, D-I',
      'A-II, B-IV, C-I, D-III'
    ],
    answer: 3,
    explanation: 'A→II (oscillating charges in aerials), B→IV (klystron/magnetron valves), C→I (molecular vibrations), D→III (nuclear decay).'
  },
  {
    id: 'match-phy-05',
    subject: 'physics',
    chapterId: 'phy-thermo',
    title: 'Match Thermodynamic Processes with Governing Relations',
    list1Header: 'List-I (Process)',
    list2Header: 'List-II (Ideal Gas Relation)',
    list1: [
      { key: 'A', text: 'Isothermal process' },
      { key: 'B', text: 'Adiabatic process' },
      { key: 'C', text: 'Isochoric process' },
      { key: 'D', text: 'Isobaric process' }
    ],
    list2: [
      { key: 'I', text: '$Q = 0,\\; PV^\\gamma = \\text{constant}$' },
      { key: 'II', text: '$W = P\\Delta V,\\; Q = nC_P\\Delta T$' },
      { key: 'III', text: '$\\Delta U = 0,\\; Q = W$' },
      { key: 'IV', text: '$W = 0,\\; Q = nC_V\\Delta T$' }
    ],
    options: [
      'A-I, B-III, C-IV, D-II',
      'A-III, B-I, C-IV, D-II',
      'A-III, B-I, C-II, D-IV',
      'A-III, B-IV, C-I, D-II'
    ],
    answer: 1,
    explanation: 'A→III ($\\Delta T = 0 \\Rightarrow \\Delta U = 0$), B→I (no heat exchange, $Q=0$), C→IV ($\\Delta V = 0 \\Rightarrow W = 0$), D→II (constant $P \\Rightarrow W = P\\Delta V$).'
  },
  {
    id: 'match-phy-06',
    subject: 'physics',
    chapterId: 'phy-thermo',
    title: 'Match Ideal Gas Types with Degrees of Freedom & Adiabatic Index',
    list1Header: 'List-I (Gas Type)',
    list2Header: 'List-II ($f$ and $\\gamma = C_P/C_V$)',
    list1: [
      { key: 'A', text: 'Monoatomic gas ($\\mathrm{He}, \\mathrm{Ar}$)' },
      { key: 'B', text: 'Rigid diatomic gas ($\\mathrm{N_2}, \\mathrm{O_2}$)' },
      { key: 'C', text: 'Rigid non-linear polyatomic gas ($\\mathrm{CH_4}$)' },
      { key: 'D', text: 'Diatomic gas with one active vibrational mode' }
    ],
    list2: [
      { key: 'I', text: '$f = 6,\\; \\gamma = 4/3$' },
      { key: 'II', text: '$f = 3,\\; \\gamma = 5/3$' },
      { key: 'III', text: '$f = 7,\\; \\gamma = 9/7$' },
      { key: 'IV', text: '$f = 5,\\; \\gamma = 7/5$' }
    ],
    options: [
      'A-II, B-IV, C-I, D-III',
      'A-II, B-I, C-IV, D-III',
      'A-IV, B-II, C-I, D-III',
      'A-II, B-IV, C-III, D-I'
    ],
    answer: 0,
    explanation: 'Using $\\gamma = 1 + 2/f$: A→II ($f=3, \\gamma=5/3$), B→IV ($f=5, \\gamma=7/5$), C→I ($f=6, \\gamma=4/3$), D→III ($f=7, \\gamma=9/7$).'
  },
  {
    id: 'match-phy-07',
    subject: 'physics',
    chapterId: 'phy-magnetism',
    title: 'Match Magnetic Materials with Susceptibility & Permeability',
    list1Header: 'List-I (Material Type)',
    list2Header: 'List-II ($\\chi$ and $\\mu_r$ Range)',
    list1: [
      { key: 'A', text: 'Diamagnetic ($\\mathrm{Bi}, \\mathrm{Cu}$)' },
      { key: 'B', text: 'Paramagnetic ($\\mathrm{Al}, \\mathrm{O_2}$)' },
      { key: 'C', text: 'Ferromagnetic ($\\mathrm{Fe}, \\mathrm{Ni}$)' },
      { key: 'D', text: 'Superconductor (Meissner state)' }
    ],
    list2: [
      { key: 'I', text: '$0 < \\chi < \\varepsilon$ (small positive), $\\mu_r > 1$' },
      { key: 'II', text: '$\\chi = -1,\\; \\mu_r = 0$' },
      { key: 'III', text: '$-1 \\le \\chi < 0$ (small negative), $0 \\le \\mu_r < 1$' },
      { key: 'IV', text: '$\\chi \\gg 1,\\; \\mu_r \\gg 1$' }
    ],
    options: [
      'A-II, B-I, C-IV, D-III',
      'A-III, B-IV, C-I, D-II',
      'A-I, B-III, C-IV, D-II',
      'A-III, B-I, C-IV, D-II'
    ],
    answer: 3,
    explanation: 'Since $\\mu_r = 1 + \\chi$: A→III (weakly repelled), B→I (weakly attracted), C→IV (strongly attracted), D→II (perfect diamagnet, $B=0$ inside).'
  },
  {
    id: 'match-phy-08',
    subject: 'physics',
    chapterId: 'phy-rotation',
    title: 'Match Rigid Bodies with Moment of Inertia about Central Axis',
    list1Header: 'List-I (Uniform Body of Mass $M$, Radius $R$)',
    list2Header: 'List-II (Moment of Inertia $I$)',
    list1: [
      { key: 'A', text: 'Thin circular ring ($\\perp$ to plane through centre)' },
      { key: 'B', text: 'Solid cylinder (about geometrical axis)' },
      { key: 'C', text: 'Solid sphere (about a diameter)' },
      { key: 'D', text: 'Thin hollow spherical shell (about a diameter)' }
    ],
    list2: [
      { key: 'I', text: '$\\frac{2}{5}MR^2$' },
      { key: 'II', text: '$MR^2$' },
      { key: 'III', text: '$\\frac{2}{3}MR^2$' },
      { key: 'IV', text: '$\\frac{1}{2}MR^2$' }
    ],
    options: [
      'A-II, B-IV, C-III, D-I',
      'A-IV, B-II, C-I, D-III',
      'A-II, B-IV, C-I, D-III',
      'A-II, B-I, C-IV, D-III'
    ],
    answer: 2,
    explanation: 'A→II (ring: $MR^2$), B→IV (solid cylinder/disc: $\\frac{1}{2}MR^2$), C→I (solid sphere: $\\frac{2}{5}MR^2$), D→III (hollow sphere: $\\frac{2}{3}MR^2$).'
  },
  {
    id: 'match-phy-09',
    subject: 'physics',
    chapterId: 'phy-rotation',
    title: 'Match Rolling Bodies on Incline ($\\theta$) with Linear Acceleration',
    list1Header: 'List-I (Pure Rolling Body)',
    list2Header: 'List-II (Acceleration $a$)',
    list1: [
      { key: 'A', text: 'Thin ring ($I = MR^2$)' },
      { key: 'B', text: 'Hollow spherical shell ($I = \\frac{2}{3}MR^2$)' },
      { key: 'C', text: 'Solid disc ($I = \\frac{1}{2}MR^2$)' },
      { key: 'D', text: 'Solid sphere ($I = \\frac{2}{5}MR^2$)' }
    ],
    list2: [
      { key: 'I', text: '$\\frac{1}{2}g\\sin\\theta$' },
      { key: 'II', text: '$\\frac{2}{3}g\\sin\\theta$' },
      { key: 'III', text: '$\\frac{5}{7}g\\sin\\theta$' },
      { key: 'IV', text: '$\\frac{3}{5}g\\sin\\theta$' }
    ],
    options: [
      'A-I, B-IV, C-II, D-III',
      'A-I, B-II, C-IV, D-III',
      'A-IV, B-I, C-II, D-III',
      'A-I, B-IV, C-III, D-II'
    ],
    answer: 0,
    explanation: 'From $a = \\frac{g\\sin\\theta}{1 + k^2/R^2}$: A→I ($1/(1+1)=1/2$), B→IV ($1/(1+2/3)=3/5$), C→II ($1/(1+1/2)=2/3$), D→III ($1/(1+2/5)=5/7$).'
  },
  {
    id: 'match-phy-10',
    subject: 'physics',
    chapterId: 'phy-solids-fluids',
    title: 'Match Fluid Mechanics Laws with Mathematical Expressions',
    list1Header: 'List-I (Law / Phenomenon)',
    list2Header: 'List-II (Formula)',
    list1: [
      { key: 'A', text: "Stokes' viscous drag force on a sphere" },
      { key: 'B', text: 'Excess pressure inside a soap bubble' },
      { key: 'C', text: "Torricelli's speed of efflux" },
      { key: 'D', text: "Poiseuille's volume flow rate" }
    ],
    list2: [
      { key: 'I', text: '$\\Delta P = \\frac{4T}{R}$' },
      { key: 'II', text: '$Q = \\frac{\\pi \\Delta P r^4}{8\\eta l}$' },
      { key: 'III', text: '$F = 6\\pi\\eta r v$' },
      { key: 'IV', text: '$v = \\sqrt{2gh}$' }
    ],
    options: [
      'A-III, B-IV, C-I, D-II',
      'A-III, B-I, C-IV, D-II',
      'A-I, B-III, C-IV, D-II',
      'A-III, B-I, C-II, D-IV'
    ],
    answer: 1,
    explanation: 'A→III (Stokes drag $6\\pi\\eta rv$), B→I (two free surfaces give $4T/R$), C→IV (efflux speed $\\sqrt{2gh}$), D→II (Poiseuille flow $\\pi\\Delta P r^4/(8\\eta l)$).'
  },
  {
    id: 'match-phy-11',
    subject: 'physics',
    chapterId: 'phy-ac',
    title: 'Match AC Circuits with Phase & Impedance Characteristics',
    list1Header: 'List-I (AC Circuit)',
    list2Header: 'List-II (Behaviour)',
    list1: [
      { key: 'A', text: 'Purely resistive ($R$) circuit' },
      { key: 'B', text: 'Purely inductive ($L$) circuit' },
      { key: 'C', text: 'Purely capacitive ($C$) circuit' },
      { key: 'D', text: 'Series $LCR$ circuit at resonance' }
    ],
    list2: [
      { key: 'I', text: 'Current leads voltage by $\\pi/2$' },
      { key: 'II', text: 'Voltage and current in phase with $Z = R$ at all frequencies' },
      { key: 'III', text: 'Occurs at $\\omega = 1/\\sqrt{LC}$ with $X_L = X_C$ and $\\cos\\phi = 1$' },
      { key: 'IV', text: 'Voltage leads current by $\\pi/2$' }
    ],
    options: [
      'A-II, B-I, C-IV, D-III',
      'A-III, B-IV, C-I, D-II',
      'A-IV, B-II, C-I, D-III',
      'A-II, B-IV, C-I, D-III'
    ],
    answer: 3,
    explanation: 'A→II (pure $R$: $\\phi=0$ for all $\\omega$), B→IV (pure $L$: $V$ leads $I$ by $\\pi/2$), C→I (pure $C$: $I$ leads $V$ by $\\pi/2$), D→III (resonance at $\\omega = 1/\\sqrt{LC}$).'
  },
  {
    id: 'match-phy-12',
    subject: 'physics',
    chapterId: 'phy-ray-optics',
    title: 'Match Optical Instruments & Eye Defects with Formulas / Corrections',
    list1Header: 'List-I (Instrument / Defect)',
    list2Header: 'List-II (Magnification / Remedy)',
    list1: [
      { key: 'A', text: 'Simple microscope (image at near point $D$)' },
      { key: 'B', text: 'Astronomical telescope (normal adjustment)' },
      { key: 'C', text: 'Myopia (nearsightedness)' },
      { key: 'D', text: 'Hypermetropia (farsightedness)' }
    ],
    list2: [
      { key: 'I', text: '$M = \\frac{f_o}{f_e},\\; L = f_o + f_e$' },
      { key: 'II', text: 'Corrected using a converging (convex) lens' },
      { key: 'III', text: '$M = 1 + \\frac{D}{f}$' },
      { key: 'IV', text: 'Corrected using a diverging (concave) lens' }
    ],
    options: [
      'A-I, B-III, C-IV, D-II',
      'A-III, B-I, C-II, D-IV',
      'A-III, B-I, C-IV, D-II',
      'A-III, B-IV, C-I, D-II'
    ],
    answer: 2,
    explanation: 'A→III ($M = 1 + D/f$ at least distance $D$), B→I (relaxed eye telescope: $M = f_o/f_e$), C→IV (myopia needs concave lens), D→II (hypermetropia needs convex lens).'
  },
  {
    id: 'match-phy-13',
    subject: 'physics',
    chapterId: 'phy-wave-optics',
    title: 'Match Wave Optics Phenomena with Governing Equations',
    list1Header: 'List-I (Phenomenon)',
    list2Header: 'List-II (Equation)',
    list1: [
      { key: 'A', text: 'YDSE fringe width' },
      { key: 'B', text: 'Single-slit diffraction first minimum' },
      { key: 'C', text: "Brewster's law of polarization" },
      { key: 'D', text: "Malus's law of transmitted intensity" }
    ],
    list2: [
      { key: 'I', text: '$\\mu = \\tan i_B$' },
      { key: 'II', text: '$\\beta = \\frac{\\lambda D}{d}$' },
      { key: 'III', text: '$I = I_0 \\cos^2\\theta$' },
      { key: 'IV', text: '$a\\sin\\theta = \\lambda$' }
    ],
    options: [
      'A-II, B-I, C-IV, D-III',
      'A-II, B-IV, C-I, D-III',
      'A-IV, B-II, C-I, D-III',
      'A-II, B-IV, C-III, D-I'
    ],
    answer: 1,
    explanation: 'A→II (YDSE $\\beta = \\lambda D/d$), B→IV (single-slit first dark fringe $a\\sin\\theta = \\lambda$), C→I (Brewster $\\mu = \\tan i_B$), D→III (Malus $I = I_0\\cos^2\\theta$).'
  },
  {
    id: 'match-phy-14',
    subject: 'physics',
    chapterId: 'phy-modern',
    title: 'Match Nuclear Decays with Changes in Atomic & Mass Numbers',
    list1Header: 'List-I (Decay Mode)',
    list2Header: 'List-II (Effect on $Z$ and $A$)',
    list1: [
      { key: 'A', text: '$\\alpha$-decay' },
      { key: 'B', text: '$\\beta^-$-decay' },
      { key: 'C', text: '$\\beta^+$-decay' },
      { key: 'D', text: '$\\gamma$-decay' }
    ],
    list2: [
      { key: 'I', text: '$Z \\to Z + 1,\\; A$ unchanged' },
      { key: 'II', text: 'Both $Z$ and $A$ remain unchanged' },
      { key: 'III', text: '$Z \\to Z - 2,\\; A \\to A - 4$' },
      { key: 'IV', text: '$Z \\to Z - 1,\\; A$ unchanged' }
    ],
    options: [
      'A-III, B-I, C-IV, D-II',
      'A-III, B-IV, C-I, D-II',
      'A-I, B-III, C-IV, D-II',
      'A-III, B-I, C-II, D-IV'
    ],
    answer: 0,
    explanation: 'A→III ($^4_2\\mathrm{He}$ emitted), B→I ($n \\to p + e^- + \\bar{\\nu}$), C→IV ($p \\to n + e^+ + \\nu$), D→II (photon emission lowers nuclear energy only).'
  },
  {
    id: 'match-phy-15',
    subject: 'physics',
    chapterId: 'phy-modern',
    title: 'Match Hydrogen Spectral Series with Transitions & Regions',
    list1Header: 'List-I (Spectral Series)',
    list2Header: 'List-II (Lower Level & EM Region)',
    list1: [
      { key: 'A', text: 'Lyman series' },
      { key: 'B', text: 'Balmer series' },
      { key: 'C', text: 'Paschen series' },
      { key: 'D', text: 'Brackett series' }
    ],
    list2: [
      { key: 'I', text: '$n_2 \\to n_1 = 3$ (Near Infrared)' },
      { key: 'II', text: '$n_2 \\to n_1 = 2$ (Visible)' },
      { key: 'III', text: '$n_2 \\to n_1 = 4$ (Infrared)' },
      { key: 'IV', text: '$n_2 \\to n_1 = 1$ (Ultraviolet)' }
    ],
    options: [
      'A-IV, B-I, C-II, D-III',
      'A-II, B-IV, C-I, D-III',
      'A-IV, B-II, C-I, D-III',
      'A-IV, B-II, C-III, D-I'
    ],
    answer: 2,
    explanation: 'A→IV (Lyman: $n_1=1$, UV), B→II (Balmer: $n_1=2$, Visible), C→I (Paschen: $n_1=3$, Near IR), D→III (Brackett: $n_1=4$, IR).'
  },
  {
    id: 'match-phy-16',
    subject: 'physics',
    chapterId: 'phy-semiconductors',
    title: 'Match Special-Purpose Diodes with Biasing & Function',
    list1Header: 'List-I (Semiconductor Device)',
    list2Header: 'List-II (Operating Mode & Role)',
    list1: [
      { key: 'A', text: 'Zener diode' },
      { key: 'B', text: 'Photodiode' },
      { key: 'C', text: 'Light Emitting Diode (LED)' },
      { key: 'D', text: 'Solar cell' }
    ],
    list2: [
      { key: 'I', text: 'Reverse biased; detects optical signals via photocurrent' },
      { key: 'II', text: 'Operates with zero external bias; converts light into emf' },
      { key: 'III', text: 'Heavily doped; operates in reverse breakdown as voltage regulator' },
      { key: 'IV', text: 'Forward biased; emits light via spontaneous recombination' }
    ],
    options: [
      'A-I, B-III, C-IV, D-II',
      'A-III, B-IV, C-I, D-II',
      'A-III, B-I, C-II, D-IV',
      'A-III, B-I, C-IV, D-II'
    ],
    answer: 3,
    explanation: 'A→III (Zener voltage regulator in reverse breakdown), B→I (photodiode reverse biased), C→IV (LED forward biased), D→II (solar cell unbiased photovoltaic mode).'
  },
  {
    id: 'match-phy-17',
    subject: 'physics',
    chapterId: 'phy-semiconductors',
    title: 'Match Digital Logic Gates with Boolean Expressions',
    list1Header: 'List-I (Logic Gate)',
    list2Header: 'List-II (Output $Y$)',
    list1: [
      { key: 'A', text: 'NAND gate' },
      { key: 'B', text: 'NOR gate' },
      { key: 'C', text: 'XOR gate' },
      { key: 'D', text: 'XNOR gate' }
    ],
    list2: [
      { key: 'I', text: '$Y = \\overline{A + B}$' },
      { key: 'II', text: '$Y = A\\cdot B + \\overline{A}\\cdot\\overline{B}$' },
      { key: 'III', text: '$Y = \\overline{A \\cdot B}$' },
      { key: 'IV', text: '$Y = A\\overline{B} + \\overline{A}B$' }
    ],
    options: [
      'A-I, B-III, C-IV, D-II',
      'A-III, B-I, C-II, D-IV',
      'A-III, B-I, C-IV, D-II',
      'A-III, B-IV, C-I, D-II'
    ],
    answer: 2,
    explanation: 'A→III (NAND $= \\overline{A\\cdot B}$), B→I (NOR $= \\overline{A+B}$), C→IV (XOR $= A\\overline{B} + \\overline{A}B$), D→II (XNOR $= AB + \\overline{A}\\,\\overline{B}$).'
  },
  {
    id: 'match-phy-18',
    subject: 'physics',
    chapterId: 'phy-gravitation',
    title: 'Match Gravitational & Orbital Quantities with Expressions',
    list1Header: 'List-I (Quantity for Planet $M, R$)',
    list2Header: 'List-II (Formula)',
    list1: [
      { key: 'A', text: 'Escape speed from surface' },
      { key: 'B', text: 'Orbital speed just above surface' },
      { key: 'C', text: 'Total energy of circular satellite at radius $r$' },
      { key: 'D', text: 'Gravitational potential inside uniform spherical shell ($r < R$)' }
    ],
    list2: [
      { key: 'I', text: '$-\\frac{GMm}{2r}$' },
      { key: 'II', text: '$\\sqrt{\\frac{2GM}{R}}$' },
      { key: 'III', text: '$-\\frac{GM}{R}$ (constant)' },
      { key: 'IV', text: '$\\sqrt{\\frac{GM}{R}}$' }
    ],
    options: [
      'A-II, B-IV, C-I, D-III',
      'A-IV, B-II, C-I, D-III',
      'A-II, B-I, C-IV, D-III',
      'A-II, B-IV, C-III, D-I'
    ],
    answer: 0,
    explanation: 'A→II ($v_e = \\sqrt{2GM/R}$), B→IV ($v_o = \\sqrt{GM/R}$), C→I ($E = K + U = -GMm/(2r)$), D→III (field is zero inside shell so $V = -GM/R$ everywhere inside).'
  },
  {
    id: 'match-phy-19',
    subject: 'physics',
    chapterId: 'phy-electrostatics',
    title: 'Match Charge Distributions with Electric Field Magnitudes',
    list1Header: 'List-I (Charge System)',
    list2Header: 'List-II (Electric Field $E$)',
    list1: [
      { key: 'A', text: 'Infinite uniformly charged straight wire ($\\lambda$)' },
      { key: 'B', text: 'Infinite non-conducting charged sheet ($\\sigma$)' },
      { key: 'C', text: 'Just outside a charged conductor ($\\sigma$)' },
      { key: 'D', text: 'Inside a uniformly charged solid sphere ($\\rho,\\; r < R$)' }
    ],
    list2: [
      { key: 'I', text: '$E = \\frac{\\sigma}{\\varepsilon_0}$' },
      { key: 'II', text: '$E = \\frac{\\sigma}{2\\varepsilon_0}$' },
      { key: 'III', text: '$E = \\frac{\\rho r}{3\\varepsilon_0}$' },
      { key: 'IV', text: '$E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}$' }
    ],
    options: [
      'A-IV, B-I, C-II, D-III',
      'A-II, B-IV, C-I, D-III',
      'A-IV, B-II, C-III, D-I',
      'A-IV, B-II, C-I, D-III'
    ],
    answer: 3,
    explanation: "By Gauss's law: A→IV (line charge $\\lambda/(2\\pi\\varepsilon_0 r)$), B→II (thin non-conducting sheet $\\sigma/(2\\varepsilon_0)$), C→I (conductor surface $\\sigma/\\varepsilon_0$), D→III (solid sphere interior $\\rho r/(3\\varepsilon_0)$)."
  },
  {
    id: 'match-phy-20',
    subject: 'physics',
    chapterId: 'phy-experimental',
    title: 'Match Lab Instruments with Working Principles & Least Counts',
    list1Header: 'List-I (Instrument)',
    list2Header: 'List-II (Least Count / Principle)',
    list1: [
      { key: 'A', text: 'Vernier callipers' },
      { key: 'B', text: 'Screw gauge (micrometer)' },
      { key: 'C', text: 'Metre bridge' },
      { key: 'D', text: 'Galvanometer converted to ammeter' }
    ],
    list2: [
      { key: 'I', text: 'Works on balanced Wheatstone bridge principle' },
      { key: 'II', text: '$\\text{LC} = 1\\,\\text{MSD} - 1\\,\\text{VSD}$' },
      { key: 'III', text: 'Low-resistance shunt connected in parallel' },
      { key: 'IV', text: '$\\text{LC} = \\frac{\\text{Pitch}}{\\text{Number of circular scale divisions}}$' }
    ],
    options: [
      'A-IV, B-II, C-I, D-III',
      'A-II, B-IV, C-I, D-III',
      'A-II, B-I, C-IV, D-III',
      'A-II, B-IV, C-III, D-I'
    ],
    answer: 1,
    explanation: 'A→II (Vernier LC $= 1\\,\\text{MSD} - 1\\,\\text{VSD}$), B→IV (Screw gauge LC $= \\text{Pitch}/N$), C→I (Metre bridge uses Wheatstone balance), D→III (ammeter requires low parallel shunt).'
  },

  // =========================================================================
  // CHEMISTRY (20 Questions: match-chem-01 .. match-chem-20)
  // =========================================================================
  {
    id: 'match-chem-01',
    subject: 'chemistry',
    chapterId: 'chem-carbonyls',
    title: 'Match Named Organic Reductions with Reagents',
    list1Header: 'List-I (Named Reaction)',
    list2Header: 'List-II (Reagent)',
    list1: [
      { key: 'A', text: 'Rosenmund reduction ($\\mathrm{RCOCl} \\to \\mathrm{RCHO}$)' },
      { key: 'B', text: 'Stephen reduction ($\\mathrm{RCN} \\to \\mathrm{RCHO}$)' },
      { key: 'C', text: 'Clemmensen reduction ($>\\mathrm{C=O} \\to >\\mathrm{CH_2}$)' },
      { key: 'D', text: 'Wolff-Kishner reduction ($>\\mathrm{C=O} \\to >\\mathrm{CH_2}$)' }
    ],
    list2: [
      { key: 'I', text: '$\\mathrm{SnCl_2 + HCl}$, followed by $\\mathrm{H_3O^+}$' },
      { key: 'II', text: '$\\mathrm{NH_2NH_2}$, then $\\mathrm{KOH}$ in ethylene glycol, $\\Delta$' },
      { key: 'III', text: '$\\mathrm{H_2 / Pd\\text{-}BaSO_4}$' },
      { key: 'IV', text: '$\\mathrm{Zn\\text{-}Hg / conc.\\;HCl}$' }
    ],
    options: [
      'A-I, B-III, C-IV, D-II',
      'A-III, B-I, C-IV, D-II',
      'A-III, B-IV, C-I, D-II',
      'A-III, B-I, C-II, D-IV'
    ],
    answer: 1,
    explanation: 'A→III (Lindlar-like poisoned $\\mathrm{Pd\\text{-}BaSO_4}$), B→I ($\\mathrm{SnCl_2/HCl}$ forms imine then hydrolyses), C→IV (acidic $\\mathrm{Zn\\text{-}Hg/HCl}$), D→II (basic hydrazine/KOH).'
  },
  {
    id: 'match-chem-02',
    subject: 'chemistry',
    chapterId: 'chem-alcohols',
    title: 'Match Named Aromatic Reactions with Reagent Systems',
    list1Header: 'List-I (Reaction)',
    list2Header: 'List-II (Reagents)',
    list1: [
      { key: 'A', text: 'Reimer-Tiemann reaction (phenol $\\to$ salicylaldehyde)' },
      { key: 'B', text: "Kolbe's reaction (phenol $\\to$ salicylic acid)" },
      { key: 'C', text: 'Etard reaction (toluene $\\to$ benzaldehyde)' },
      { key: 'D', text: 'Gatterman-Koch reaction (benzene $\\to$ benzaldehyde)' }
    ],
    list2: [
      { key: 'I', text: '$\\mathrm{CrO_2Cl_2 / CS_2}$, then $\\mathrm{H_3O^+}$' },
      { key: 'II', text: '$\\mathrm{CHCl_3 + aq.\\;NaOH}$, then $\\mathrm{H^+}$' },
      { key: 'III', text: '$\\mathrm{CO, HCl / anhyd.\\;AlCl_3, CuCl}$' },
      { key: 'IV', text: '$\\mathrm{NaOH}$, then $\\mathrm{CO_2}$ followed by $\\mathrm{H^+}$' }
    ],
    options: [
      'A-II, B-IV, C-I, D-III',
      'A-IV, B-II, C-I, D-III',
      'A-II, B-I, C-IV, D-III',
      'A-II, B-IV, C-III, D-I'
    ],
    answer: 0,
    explanation: 'A→II ($\\mathrm{CHCl_3/NaOH}$ via $: \\mathrm{CCl_2}$), B→IV (phenoxide $+\\;\\mathrm{CO_2}$), C→I (chromyl chloride oxidation), D→III ($\\mathrm{CO + HCl / AlCl_3}$ formylation).'
  },
  {
    id: 'match-chem-03',
    subject: 'chemistry',
    chapterId: 'chem-amines',
    title: 'Match Amine & Diazonium Named Reactions with Characteristics',
    list1Header: 'List-I (Named Reaction)',
    list2Header: 'List-II (Reagent / Outcome)',
    list1: [
      { key: 'A', text: 'Gabriel phthalimide synthesis' },
      { key: 'B', text: 'Hoffmann bromamide degradation' },
      { key: 'C', text: 'Carbylamine reaction' },
      { key: 'D', text: 'Sandmeyer reaction' }
    ],
    list2: [
      { key: 'I', text: '$\\mathrm{Br_2 + NaOH}$; yields $1^\\circ$ amine with one carbon less' },
      { key: 'II', text: '$\\mathrm{ArN_2^+Cl^- + CuX/HX}$ ($\\mathrm{X = Cl, Br, CN}$)' },
      { key: 'III', text: 'Produces pure aliphatic $1^\\circ$ amines (not aryl amines)' },
      { key: 'IV', text: '$\\mathrm{CHCl_3 + alc.\\;KOH}$; gives foul-smelling isocyanide with $1^\\circ$ amines' }
    ],
    options: [
      'A-I, B-III, C-IV, D-II',
      'A-III, B-IV, C-I, D-II',
      'A-III, B-I, C-II, D-IV',
      'A-III, B-I, C-IV, D-II'
    ],
    answer: 3,
    explanation: 'A→III (nucleophilic attack on $R\\text{-}X$, fails for aryl halides), B→I (amide loses $\\mathrm{C=O}$), C→IV (isocyanide test for $1^\\circ$ amines), D→II ($\\mathrm{Cu(I)}$ substitution of diazonium group).'
  },
  {
    id: 'match-chem-04',
    subject: 'chemistry',
    chapterId: 'chem-coordination',
    title: 'Match Coordination Complexes with Hybridization & Geometry',
    list1Header: 'List-I (Complex Ion)',
    list2Header: 'List-II (Hybridization, Geometry & Magnetism)',
    list1: [
      { key: 'A', text: '$[\\mathrm{Ni(CN)_4}]^{2-}$' },
      { key: 'B', text: '$[\\mathrm{NiCl_4}]^{2-}$' },
      { key: 'C', text: '$[\\mathrm{Co(NH_3)_6}]^{3+}$' },
      { key: 'D', text: '$[\\mathrm{CoF_6}]^{3-}$' }
    ],
    list2: [
      { key: 'I', text: '$sp^3$, tetrahedral, paramagnetic ($2$ unpaired $e^-$)' },
      { key: 'II', text: '$sp^3d^2$, octahedral, paramagnetic ($4$ unpaired $e^-$)' },
      { key: 'III', text: '$dsp^2$, square planar, diamagnetic' },
      { key: 'IV', text: '$d^2sp^3$, octahedral, diamagnetic' }
    ],
    options: [
      'A-I, B-III, C-IV, D-II',
      'A-III, B-I, C-II, D-IV',
      'A-III, B-I, C-IV, D-II',
      'A-III, B-IV, C-I, D-II'
    ],
    answer: 2,
    explanation: 'A→III ($\\mathrm{Ni^{2+}} 3d^8$ with strong $\\mathrm{CN^-}$: $dsp^2$), B→I ($\\mathrm{Ni^{2+}}$ with weak $\\mathrm{Cl^-}$: $sp^3$), C→IV ($\\mathrm{Co^{3+}} 3d^6$ low-spin: $d^2sp^3$), D→II ($\\mathrm{Co^{3+}}$ high-spin with $\\mathrm{F^-}$: $sp^3d^2$).'
  },
  {
    id: 'match-chem-05',
    subject: 'chemistry',
    chapterId: 'chem-coordination',
    title: 'Match Octahedral Complexes with Spin-Only Magnetic Moments',
    list1Header: 'List-I (Complex Ion)',
    list2Header: 'List-II ($\\mu = \\sqrt{n(n+2)}\\;\\mathrm{BM}$)',
    list1: [
      { key: 'A', text: '$[\\mathrm{Fe(CN)_6}]^{4-}$' },
      { key: 'B', text: '$[\\mathrm{Fe(CN)_6}]^{3-}$' },
      { key: 'C', text: '$[\\mathrm{Fe(H_2O)_6}]^{2+}$' },
      { key: 'D', text: '$[\\mathrm{Mn(H_2O)_6}]^{2+}$' }
    ],
    list2: [
      { key: 'I', text: '$4.90\\;\\mathrm{BM}$ ($n = 4$)' },
      { key: 'II', text: '$0\\;\\mathrm{BM}$ ($n = 0$)' },
      { key: 'III', text: '$5.92\\;\\mathrm{BM}$ ($n = 5$)' },
      { key: 'IV', text: '$1.73\\;\\mathrm{BM}$ ($n = 1$)' }
    ],
    options: [
      'A-II, B-IV, C-I, D-III',
      'A-IV, B-II, C-I, D-III',
      'A-II, B-I, C-IV, D-III',
      'A-II, B-IV, C-III, D-I'
    ],
    answer: 0,
    explanation: 'A→II ($\\mathrm{Fe^{2+}}: t_{2g}^6 e_g^0, n=0$), B→IV ($\\mathrm{Fe^{3+}}: t_{2g}^5 e_g^0, n=1$), C→I ($\\mathrm{Fe^{2+}}: t_{2g}^4 e_g^2, n=4, \\sqrt{24}=4.90$), D→III ($\\mathrm{Mn^{2+}}: t_{2g}^3 e_g^2, n=5, \\sqrt{35}=5.92$).'
  },
  {
    id: 'match-chem-06',
    subject: 'chemistry',
    chapterId: 'chem-coordination',
    title: 'Match Structural Isomerism Types with NCERT Complex Pairs',
    list1Header: 'List-I (Isomerism Type)',
    list2Header: 'List-II (Isomer Pair)',
    list1: [
      { key: 'A', text: 'Ionisation isomerism' },
      { key: 'B', text: 'Linkage isomerism' },
      { key: 'C', text: 'Solvate (hydrate) isomerism' },
      { key: 'D', text: 'Coordination isomerism' }
    ],
    list2: [
      { key: 'I', text: '$[\\mathrm{Cr(H_2O)_6]Cl_3}$ and $[\\mathrm{Cr(H_2O)_5Cl]Cl_2\\cdot H_2O}$' },
      { key: 'II', text: '$[\\mathrm{Co(NH_3)_5(NO_2)]Cl_2}$ and $[\\mathrm{Co(NH_3)_5(ONO)]Cl_2}$' },
      { key: 'III', text: '$[\\mathrm{Co(NH_3)_6][Cr(CN)_6]}$ and $[\\mathrm{Cr(NH_3)_6][Co(CN)_6]}$' },
      { key: 'IV', text: '$[\\mathrm{Co(NH_3)_5(SO_4)]Br}$ and $[\\mathrm{Co(NH_3)_5Br]SO_4}$' }
    ],
    options: [
      'A-IV, B-I, C-II, D-III',
      'A-II, B-IV, C-I, D-III',
      'A-IV, B-II, C-I, D-III',
      'A-IV, B-II, C-III, D-I'
    ],
    answer: 2,
    explanation: 'A→IV (different counter-ions $\\mathrm{Br^-}$ vs $\\mathrm{SO_4^{2-}}$), B→II (ambidentate $\\mathrm{NO_2^-}$ ligand), C→I (coordinated vs lattice $\\mathrm{H_2O}$), D→III (ligand exchange between cationic and anionic complexes).'
  },
  {
    id: 'match-chem-07',
    subject: 'chemistry',
    chapterId: 'chem-salt',
    title: 'Match Salt Analysis Cations with Confirmatory Precipitate Colours',
    list1Header: 'List-I (Cation + Reagent)',
    list2Header: 'List-II (Precipitate Colour)',
    list1: [
      { key: 'A', text: '$\\mathrm{Ni^{2+}}$ + dimethylglyoxime (DMG) in $\\mathrm{NH_4OH}$' },
      { key: 'B', text: '$\\mathrm{Fe^{3+}} + \\mathrm{K_4[Fe(CN)_6]}$' },
      { key: 'C', text: '$\\mathrm{Cu^{2+}} + \\mathrm{K_4[Fe(CN)_6]}$' },
      { key: 'D', text: '$\\mathrm{Pb^{2+}} + \\mathrm{K_2CrO_4}$' }
    ],
    list2: [
      { key: 'I', text: 'Prussian blue precipitate ($\\mathrm{Fe_4[Fe(CN)_6]_3}$)' },
      { key: 'II', text: 'Yellow precipitate ($\\mathrm{PbCrO_4}$)' },
      { key: 'III', text: 'Rosy red precipitate ($[\\mathrm{Ni(DMG)_2}]$)' },
      { key: 'IV', text: 'Chocolate brown precipitate ($\\mathrm{Cu_2[Fe(CN)_6]}$)' }
    ],
    options: [
      'A-III, B-IV, C-I, D-II',
      'A-III, B-I, C-IV, D-II',
      'A-I, B-III, C-IV, D-II',
      'A-III, B-I, C-II, D-IV'
    ],
    answer: 1,
    explanation: 'A→III ($[\\mathrm{Ni(DMG)_2}]$ is rosy red), B→I (Prussian blue), C→IV ($\\mathrm{Cu_2[Fe(CN)_6]}$ is chocolate brown), D→II ($\\mathrm{PbCrO_4}$ is yellow).'
  },
  {
    id: 'match-chem-08',
    subject: 'chemistry',
    chapterId: 'chem-salt',
    title: 'Match Qualitative Analysis Cation Groups with Group Reagents',
    list1Header: 'List-I (Analytical Group)',
    list2Header: 'List-II (Group Reagent)',
    list1: [
      { key: 'A', text: 'Group I ($\\mathrm{Pb^{2+}}, \\mathrm{Ag^+}$)' },
      { key: 'B', text: 'Group II ($\\mathrm{Cu^{2+}}, \\mathrm{Cd^{2+}}, \\mathrm{As^{3+}}$)' },
      { key: 'C', text: 'Group III ($\\mathrm{Fe^{3+}}, \\mathrm{Al^{3+}}$)' },
      { key: 'D', text: 'Group IV ($\\mathrm{Zn^{2+}}, \\mathrm{Mn^{2+}}, \\mathrm{Ni^{2+}}, \\mathrm{Co^{2+}}$)' }
    ],
    list2: [
      { key: 'I', text: '$\\mathrm{NH_4OH}$ in presence of excess $\\mathrm{NH_4Cl}$' },
      { key: 'II', text: 'Dilute $\\mathrm{HCl}$' },
      { key: 'III', text: '$\\mathrm{H_2S}$ gas in presence of $\\mathrm{NH_4OH}$ and $\\mathrm{NH_4Cl}$' },
      { key: 'IV', text: '$\\mathrm{H_2S}$ gas in presence of dilute $\\mathrm{HCl}$' }
    ],
    options: [
      'A-II, B-I, C-IV, D-III',
      'A-IV, B-II, C-I, D-III',
      'A-II, B-IV, C-III, D-I',
      'A-II, B-IV, C-I, D-III'
    ],
    answer: 3,
    explanation: 'A→II (insoluble chlorides with dil. $\\mathrm{HCl}$), B→IV (low-$K_{sp}$ sulphides in acidic medium), C→I (hydroxides via common-ion suppression), D→III (higher-$K_{sp}$ sulphides in basic medium).'
  },
  {
    id: 'match-chem-09',
    subject: 'chemistry',
    chapterId: 'chem-pblock',
    title: 'Match Oxoacids of Phosphorus with Basicity & Bond Counts',
    list1Header: 'List-I (Oxoacid of P)',
    list2Header: 'List-II (Basicity & Bonds)',
    list1: [
      { key: 'A', text: 'Hypophosphorous acid ($\\mathrm{H_3PO_2}$)' },
      { key: 'B', text: 'Orthophosphorous acid ($\\mathrm{H_3PO_3}$)' },
      { key: 'C', text: 'Orthophosphoric acid ($\\mathrm{H_3PO_4}$)' },
      { key: 'D', text: 'Pyrophosphoric acid ($\\mathrm{H_4P_2O_7}$)' }
    ],
    list2: [
      { key: 'I', text: 'Dibasic; one $\\mathrm{P-H}$ bond and two $\\mathrm{P-OH}$ bonds' },
      { key: 'II', text: 'Tetrabasic; one $\\mathrm{P-O-P}$ linkage and zero $\\mathrm{P-H}$ bonds' },
      { key: 'III', text: 'Monobasic; two $\\mathrm{P-H}$ bonds and one $\\mathrm{P-OH}$ bond' },
      { key: 'IV', text: 'Tribasic; zero $\\mathrm{P-H}$ bonds and three $\\mathrm{P-OH}$ bonds' }
    ],
    options: [
      'A-I, B-III, C-IV, D-II',
      'A-III, B-I, C-II, D-IV',
      'A-III, B-I, C-IV, D-II',
      'A-III, B-IV, C-I, D-II'
    ],
    answer: 2,
    explanation: 'Only $\\mathrm{P-OH}$ hydrogens are ionisable: A→III ($\\mathrm{H_3PO_2}$: 1 OH, 2 H), B→I ($\\mathrm{H_3PO_3}$: 2 OH, 1 H), C→IV ($\\mathrm{H_3PO_4}$: 3 OH, 0 H), D→II ($\\mathrm{H_4P_2O_7}$: 4 OH, 1 $\\mathrm{P-O-P}$).'
  },
  {
    id: 'match-chem-10',
    subject: 'chemistry',
    chapterId: 'chem-pblock',
    title: 'Match Oxoacids of Sulphur with Characteristic Structural Linkages',
    list1Header: 'List-I (Oxoacid of S)',
    list2Header: 'List-II (Structural Feature)',
    list1: [
      { key: 'A', text: 'Sulphurous acid ($\\mathrm{H_2SO_3}$)' },
      { key: 'B', text: 'Pyrosulphuric acid / Oleum ($\\mathrm{H_2S_2O_7}$)' },
      { key: 'C', text: "Peroxodisulphuric acid / Marshall's acid ($\\mathrm{H_2S_2O_8}$)" },
      { key: 'D', text: 'Thiosulphuric acid ($\\mathrm{H_2S_2O_3}$)' }
    ],
    list2: [
      { key: 'I', text: 'Contains one peroxo ($\\mathrm{-O-O-}$) linkage' },
      { key: 'II', text: 'One $\\mathrm{S=O}$, two $\\mathrm{S-OH}$, and one lone pair on $\\mathrm{S}$' },
      { key: 'III', text: 'Contains one $\\mathrm{S=S}$ bond' },
      { key: 'IV', text: 'Contains one $\\mathrm{S-O-S}$ linkage' }
    ],
    options: [
      'A-II, B-IV, C-I, D-III',
      'A-II, B-I, C-IV, D-III',
      'A-IV, B-II, C-I, D-III',
      'A-II, B-IV, C-III, D-I'
    ],
    answer: 0,
    explanation: 'A→II ($\\mathrm{S}$ in $+4$ state with 1 lone pair), B→IV ($\\mathrm{HO\\text{-}SO_2\\text{-}O\\text{-}SO_2\\text{-}OH}$), C→I ($\\mathrm{HO\\text{-}SO_2\\text{-}O\\text{-}O\\text{-}SO_2\\text{-}OH}$), D→III (one $\\mathrm{O}$ of $\\mathrm{H_2SO_4}$ replaced by $\\mathrm{S}$).'
  },
  {
    id: 'match-chem-11',
    subject: 'chemistry',
    chapterId: 'chem-bonding',
    title: 'Match Hypervalent Molecules with VSEPR Molecular Shapes',
    list1Header: 'List-I (Molecule)',
    list2Header: 'List-II (VSEPR Shape & Hybridization)',
    list1: [
      { key: 'A', text: '$\\mathrm{ClF_3}$' },
      { key: 'B', text: '$\\mathrm{SF_4}$' },
      { key: 'C', text: '$\\mathrm{BrF_5}$' },
      { key: 'D', text: '$\\mathrm{XeF_4}$' }
    ],
    list2: [
      { key: 'I', text: 'Square pyramidal ($sp^3d^2$, $5\\,\\text{bp} + 1\\,\\text{lp}$)' },
      { key: 'II', text: 'See-saw ($sp^3d$, $4\\,\\text{bp} + 1\\,\\text{lp}$)' },
      { key: 'III', text: 'Square planar ($sp^3d^2$, $4\\,\\text{bp} + 2\\,\\text{lp}$)' },
      { key: 'IV', text: 'Bent T-shaped ($sp^3d$, $3\\,\\text{bp} + 2\\,\\text{lp}$)' }
    ],
    options: [
      'A-IV, B-I, C-II, D-III',
      'A-IV, B-II, C-I, D-III',
      'A-II, B-IV, C-I, D-III',
      'A-IV, B-II, C-III, D-I'
    ],
    answer: 1,
    explanation: 'A→IV ($\\mathrm{ClF_3}$: 3 bp, 2 lp → T-shaped), B→II ($\\mathrm{SF_4}$: 4 bp, 1 lp → see-saw), C→I ($\\mathrm{BrF_5}$: 5 bp, 1 lp → square pyramidal), D→III ($\\mathrm{XeF_4}$: 4 bp, 2 lp → square planar).'
  },
  {
    id: 'match-chem-12',
    subject: 'chemistry',
    chapterId: 'chem-bonding',
    title: 'Match Diatomic Species with MOT Bond Order & Magnetism',
    list1Header: 'List-I (Species)',
    list2Header: 'List-II (Bond Order & Magnetic Nature)',
    list1: [
      { key: 'A', text: '$\\mathrm{O_2}$' },
      { key: 'B', text: '$\\mathrm{O_2^+}$' },
      { key: 'C', text: '$\\mathrm{O_2^{2-}}$' },
      { key: 'D', text: '$\\mathrm{N_2}$' }
    ],
    list2: [
      { key: 'I', text: 'Bond order $= 2.5$, paramagnetic ($1$ unpaired $e^-$)' },
      { key: 'II', text: 'Bond order $= 3.0$, diamagnetic ($0$ unpaired $e^-$)' },
      { key: 'III', text: 'Bond order $= 2.0$, paramagnetic ($2$ unpaired $e^-$)' },
      { key: 'IV', text: 'Bond order $= 1.0$, diamagnetic ($0$ unpaired $e^-$)' }
    ],
    options: [
      'A-I, B-III, C-IV, D-II',
      'A-III, B-IV, C-I, D-II',
      'A-III, B-I, C-II, D-IV',
      'A-III, B-I, C-IV, D-II'
    ],
    answer: 3,
    explanation: 'A→III ($\\mathrm{O_2}$, 16 $e^-$: BO $2.0$, 2 unpaired in $\\pi^*$), B→I ($\\mathrm{O_2^+}$, 15 $e^-$: BO $2.5$, 1 unpaired), C→IV ($\\mathrm{O_2^{2-}}$, 18 $e^-$: BO $1.0$, diamagnetic), D→II ($\\mathrm{N_2}$, 14 $e^-$: BO $3.0$, diamagnetic).'
  },
  {
    id: 'match-chem-13',
    subject: 'chemistry',
    chapterId: 'chem-dfblock',
    title: 'Match Aqueous 3d Transition Metal Ions with Colours',
    list1Header: 'List-I (Aqueous Ion)',
    list2Header: 'List-II (Characteristic Colour)',
    list1: [
      { key: 'A', text: '$\\mathrm{Ti^{3+}}$ ($3d^1$)' },
      { key: 'B', text: '$\\mathrm{Cu^{2+}}$ ($3d^9$)' },
      { key: 'C', text: '$\\mathrm{Ni^{2+}}$ ($3d^8$)' },
      { key: 'D', text: '$\\mathrm{Mn^{2+}}$ ($3d^5$)' }
    ],
    list2: [
      { key: 'I', text: 'Blue' },
      { key: 'II', text: 'Pink' },
      { key: 'III', text: 'Purple' },
      { key: 'IV', text: 'Green' }
    ],
    options: [
      'A-III, B-I, C-IV, D-II',
      'A-III, B-IV, C-I, D-II',
      'A-I, B-III, C-IV, D-II',
      'A-III, B-I, C-II, D-IV'
    ],
    answer: 0,
    explanation: 'Per NCERT $d$-block aqueous ion colours: A→III ($\\mathrm{Ti^{3+}}$ purple), B→I ($\\mathrm{Cu^{2+}}$ blue), C→IV ($\\mathrm{Ni^{2+}}$ green), D→II ($\\mathrm{Mn^{2+}}$ pale pink).'
  },
  {
    id: 'match-chem-14',
    subject: 'chemistry',
    chapterId: 'chem-solutions',
    title: "Match Binary Liquid Solutions with Raoult's Law Behaviour",
    list1Header: 'List-I (Liquid Mixture)',
    list2Header: 'List-II (Deviation / Azeotrope)',
    list1: [
      { key: 'A', text: '$n$-Hexane $+$ $n$-Heptane' },
      { key: 'B', text: 'Ethanol $+$ Acetone' },
      { key: 'C', text: 'Chloroform $+$ Acetone' },
      { key: 'D', text: '$68\\%$ $\\mathrm{HNO_3}$ $+$ $32\\%$ $\\mathrm{H_2O}$ (by mass)' }
    ],
    list2: [
      { key: 'I', text: 'Negative deviation ($\\Delta H_{\\text{mix}} < 0$, forms H-bond between $\\mathrm{C-H}$ and $\\mathrm{O=C}$)' },
      { key: 'II', text: 'Ideal solution ($\\Delta H_{\\text{mix}} = 0,\\; \\Delta V_{\\text{mix}} = 0$)' },
      { key: 'III', text: 'Maximum-boiling azeotrope (boils at $393.5\\;\\mathrm{K}$)' },
      { key: 'IV', text: 'Positive deviation ($\\Delta H_{\\text{mix}} > 0$, disrupts ethanol H-bonding)' }
    ],
    options: [
      'A-II, B-I, C-IV, D-III',
      'A-IV, B-II, C-I, D-III',
      'A-II, B-IV, C-I, D-III',
      'A-II, B-IV, C-III, D-I'
    ],
    answer: 2,
    explanation: 'A→II (similar alkane intermolecular forces → ideal), B→IV (acetone breaks ethanol H-bonds → positive deviation), C→I (new H-bond → negative deviation), D→III (NCERT classic maximum-boiling azeotrope).'
  },
  {
    id: 'match-chem-15',
    subject: 'chemistry',
    chapterId: 'chem-kinetics',
    title: 'Match Reaction Orders with Rate Constant Units & Half-Life',
    list1Header: 'List-I (Reaction Order $n$)',
    list2Header: 'List-II (Units of $k$ & $t_{1/2}$)',
    list1: [
      { key: 'A', text: 'Zero order ($n = 0$)' },
      { key: 'B', text: 'First order ($n = 1$)' },
      { key: 'C', text: 'Second order ($n = 2$)' },
      { key: 'D', text: 'Third order ($n = 3$)' }
    ],
    list2: [
      { key: 'I', text: '$\\mathrm{L\\;mol^{-1}\\;s^{-1}}$; $t_{1/2} = \\frac{1}{k[R]_0}$' },
      { key: 'II', text: '$\\mathrm{s^{-1}}$; $t_{1/2} = \\frac{0.693}{k}$ (independent of $[R]_0$)' },
      { key: 'III', text: '$\\mathrm{L^2\\;mol^{-2}\\;s^{-1}}$; $t_{1/2} \\propto \\frac{1}{[R]_0^2}$' },
      { key: 'IV', text: '$\\mathrm{mol\\;L^{-1}\\;s^{-1}}$; $t_{1/2} = \\frac{[R]_0}{2k}$' }
    ],
    options: [
      'A-IV, B-I, C-II, D-III',
      'A-II, B-IV, C-I, D-III',
      'A-IV, B-II, C-III, D-I',
      'A-IV, B-II, C-I, D-III'
    ],
    answer: 3,
    explanation: 'Using units $(\\mathrm{mol\\;L^{-1}})^{1-n}\\mathrm{s^{-1}}$ and $t_{1/2} \\propto [R]_0^{1-n}$: A→IV ($n=0$), B→II ($n=1$), C→I ($n=2$), D→III ($n=3$).'
  },
  {
    id: 'match-chem-16',
    subject: 'chemistry',
    chapterId: 'chem-carbonyls',
    title: 'Match Organic Identification Tests with Functional Groups',
    list1Header: 'List-I (Chemical Test)',
    list2Header: 'List-II (Substrates Distinguished / Detected)',
    list1: [
      { key: 'A', text: "Tollens' reagent (silver mirror)" },
      { key: 'B', text: "Fehling's solution (red-brown $\\mathrm{Cu_2O}$ ppt)" },
      { key: 'C', text: 'Lucas reagent ($\\mathrm{conc.\\;HCl + anhyd.\\;ZnCl_2}$)' },
      { key: 'D', text: "Hinsberg's reagent ($\\mathrm{C_6H_5SO_2Cl}$)" }
    ],
    list2: [
      { key: 'I', text: 'Aliphatic aldehydes (aromatic aldehydes do not respond)' },
      { key: 'II', text: 'Distinguishes $1^\\circ, 2^\\circ, 3^\\circ$ amines via sulphonamide solubility' },
      { key: 'III', text: 'Both aliphatic and aromatic aldehydes (plus $\\alpha$-hydroxy ketones)' },
      { key: 'IV', text: 'Distinguishes $1^\\circ, 2^\\circ, 3^\\circ$ alcohols by turbidity rate' }
    ],
    options: [
      'A-I, B-III, C-IV, D-II',
      'A-III, B-I, C-IV, D-II',
      'A-III, B-IV, C-I, D-II',
      'A-III, B-I, C-II, D-IV'
    ],
    answer: 1,
    explanation: "A→III (Tollens oxidises both $\\mathrm{RCHO}$ and $\\mathrm{ArCHO}$), B→I (Fehling fails for benzaldehyde), C→IV ($3^\\circ$ alcohol gives immediate Lucas turbidity), D→II (Hinsberg differentiates $1^\\circ, 2^\\circ, 3^\\circ$ amines)."
  },
  {
    id: 'match-chem-17',
    subject: 'chemistry',
    chapterId: 'chem-biomolecules',
    title: 'Match Vitamins with Their Deficiency Diseases',
    list1Header: 'List-I (Vitamin)',
    list2Header: 'List-II (Deficiency Disease)',
    list1: [
      { key: 'A', text: 'Vitamin $\\mathrm{B_1}$ (Thiamine)' },
      { key: 'B', text: 'Vitamin $\\mathrm{B_{12}}$ (Cyanocobalamin)' },
      { key: 'C', text: 'Vitamin $\\mathrm{C}$ (Ascorbic acid)' },
      { key: 'D', text: 'Vitamin $\\mathrm{D}$ (Calciferol)' }
    ],
    list2: [
      { key: 'I', text: 'Scurvy (bleeding gums)' },
      { key: 'II', text: 'Beri-beri' },
      { key: 'III', text: 'Rickets and osteomalacia' },
      { key: 'IV', text: 'Pernicious anaemia' }
    ],
    options: [
      'A-II, B-IV, C-I, D-III',
      'A-IV, B-II, C-I, D-III',
      'A-II, B-I, C-IV, D-III',
      'A-II, B-IV, C-III, D-I'
    ],
    answer: 0,
    explanation: 'Per NCERT Biomolecules: A→II ($\\mathrm{B_1}$ → Beri-beri), B→IV ($\\mathrm{B_{12}}$ → Pernicious anaemia), C→I (Vitamin C → Scurvy), D→III (Vitamin D → Rickets/osteomalacia).'
  },
  {
    id: 'match-chem-18',
    subject: 'chemistry',
    chapterId: 'chem-biomolecules',
    title: 'Match Carbohydrates with Glycosidic Linkages & Monomers',
    list1Header: 'List-I (Carbohydrate)',
    list2Header: 'List-II (Monomer Units & Linkage)',
    list1: [
      { key: 'A', text: 'Sucrose (non-reducing)' },
      { key: 'B', text: 'Maltose (reducing)' },
      { key: 'C', text: 'Lactose (milk sugar)' },
      { key: 'D', text: 'Cellulose (plant structural polysaccharide)' }
    ],
    list2: [
      { key: 'I', text: '$\\mathrm{C1}$ of $\\beta$-D-galactose and $\\mathrm{C4}$ of $\\beta$-D-glucose' },
      { key: 'II', text: '$\\mathrm{C1}$ of $\\alpha$-D-glucose and $\\mathrm{C4}$ of $\\alpha$-D-glucose' },
      { key: 'III', text: 'Straight-chain polymer of $\\beta$-D-glucose with $\\mathrm{C1\\text{-}C4}$ linkages' },
      { key: 'IV', text: '$\\mathrm{C1}$ of $\\alpha$-D-glucose and $\\mathrm{C2}$ of $\\beta$-D-fructose' }
    ],
    options: [
      'A-IV, B-I, C-II, D-III',
      'A-II, B-IV, C-I, D-III',
      'A-IV, B-II, C-III, D-I',
      'A-IV, B-II, C-I, D-III'
    ],
    answer: 3,
    explanation: 'A→IV (sucrose links both anomeric carbons $\\alpha$-C1 and $\\beta$-C2), B→II (maltose: $\\alpha$-1,4), C→I (lactose: $\\beta$-1,4 galactose-glucose), D→III (cellulose: linear $\\beta$-1,4 glucose).'
  },
  {
    id: 'match-chem-19',
    subject: 'chemistry',
    chapterId: 'chem-electro',
    title: 'Match Commercial Cells & Batteries with Electrode Systems',
    list1Header: 'List-I (Cell / Battery)',
    list2Header: 'List-II (Electrodes / Features)',
    list1: [
      { key: 'A', text: 'Dry cell (Leclanche cell)' },
      { key: 'B', text: 'Mercury cell' },
      { key: 'C', text: 'Lead storage battery (discharging)' },
      { key: 'D', text: '$\\mathrm{H_2\\text{-}O_2}$ fuel cell' }
    ],
    list2: [
      { key: 'I', text: '$\\mathrm{Zn\\text{-}Hg}$ anode, $\\mathrm{HgO + C}$ cathode; constant $E \\approx 1.35\\;\\mathrm{V}$' },
      { key: 'II', text: 'Porous carbon electrodes with $\\mathrm{Pt/Pd}$ catalyst and aq. $\\mathrm{NaOH}$' },
      { key: 'III', text: 'Zinc container anode, carbon rod cathode with $\\mathrm{MnO_2 + C}$' },
      { key: 'IV', text: '$\\mathrm{Pb}$ anode, $\\mathrm{PbO_2}$ cathode, $38\\%$ $\\mathrm{H_2SO_4}$ electrolyte' }
    ],
    options: [
      'A-I, B-III, C-IV, D-II',
      'A-III, B-I, C-II, D-IV',
      'A-III, B-I, C-IV, D-II',
      'A-III, B-IV, C-I, D-II'
    ],
    answer: 2,
    explanation: 'A→III (Leclanche dry cell), B→I (mercury cell has no ion concentration change, hence constant $1.35\\;\\mathrm{V}$), C→IV (lead-acid battery), D→II ($\\mathrm{H_2\\text{-}O_2}$ alkaline fuel cell).'
  },
  {
    id: 'match-chem-20',
    subject: 'chemistry',
    chapterId: 'chem-biomolecules',
    title: 'Match Organic Purification & Elemental Detection Methods',
    list1Header: 'List-I (Method / Test)',
    list2Header: 'List-II (Principle / Observation)',
    list1: [
      { key: 'A', text: 'Steam distillation' },
      { key: 'B', text: 'Chromatography' },
      { key: 'C', text: "Lassaigne's test for nitrogen" },
      { key: 'D', text: 'Carius method' }
    ],
    list2: [
      { key: 'I', text: 'Formation of Prussian blue $\\mathrm{Fe_4[Fe(CN)_6]_3}$' },
      { key: 'II', text: 'Separates steam-volatile substances immiscible with water (e.g., aniline)' },
      { key: 'III', text: 'Quantitative estimation of halogens (as $\\mathrm{AgX}$) or sulphur (as $\\mathrm{BaSO_4}$)' },
      { key: 'IV', text: 'Differential adsorption or partition between stationary and mobile phases' }
    ],
    options: [
      'A-IV, B-II, C-I, D-III',
      'A-II, B-IV, C-I, D-III',
      'A-II, B-I, C-IV, D-III',
      'A-II, B-IV, C-III, D-I'
    ],
    answer: 1,
    explanation: 'A→II (aniline-water separation), B→IV (differential migration on stationary/mobile phases), C→I (sodium fusion extract forms Prussian blue with $\\mathrm{FeSO_4/Fe^{3+}}$), D→III (fuming $\\mathrm{HNO_3}$ Carius tube estimation).'
  },

  // =========================================================================
  // MATHEMATICS (20 Questions: match-math-01 .. match-math-20)
  // =========================================================================
  {
    id: 'match-math-01',
    subject: 'maths',
    chapterId: 'math-conics',
    title: 'Match Standard Conic Equations with Eccentricity',
    list1Header: 'List-I (Conic Equation)',
    list2Header: 'List-II (Eccentricity $e$)',
    list1: [
      { key: 'A', text: '$y^2 = 12x$' },
      { key: 'B', text: '$\\frac{x^2}{25} + \\frac{y^2}{16} = 1$' },
      { key: 'C', text: '$\\frac{x^2}{9} - \\frac{y^2}{16} = 1$' },
      { key: 'D', text: '$x^2 - y^2 = 16$' }
    ],
    list2: [
      { key: 'I', text: '$e = \\frac{3}{5}$' },
      { key: 'II', text: '$e = \\sqrt{2}$' },
      { key: 'III', text: '$e = 1$' },
      { key: 'IV', text: '$e = \\frac{5}{3}$' }
    ],
    options: [
      'A-III, B-IV, C-I, D-II',
      'A-I, B-III, C-IV, D-II',
      'A-III, B-I, C-IV, D-II',
      'A-III, B-I, C-II, D-IV'
    ],
    answer: 2,
    explanation: 'A→III (parabola: $e=1$), B→I (ellipse: $\\sqrt{1 - 16/25} = 3/5$), C→IV (hyperbola: $\\sqrt{1 + 16/9} = 5/3$), D→II (rectangular hyperbola: $e = \\sqrt{2}$).'
  },
  {
    id: 'match-math-02',
    subject: 'maths',
    chapterId: 'math-conics',
    title: 'Match Standard Conics with Length of Latus Rectum',
    list1Header: 'List-I (Conic)',
    list2Header: 'List-II (Latus Rectum Length)',
    list1: [
      { key: 'A', text: '$y^2 = 8x$' },
      { key: 'B', text: '$\\frac{x^2}{16} + \\frac{y^2}{9} = 1$' },
      { key: 'C', text: '$\\frac{x^2}{9} - \\frac{y^2}{16} = 1$' },
      { key: 'D', text: '$\\frac{x^2}{9} + \\frac{y^2}{25} = 1$' }
    ],
    list2: [
      { key: 'I', text: '$\\frac{32}{3}$' },
      { key: 'II', text: '$8$' },
      { key: 'III', text: '$\\frac{18}{5}$' },
      { key: 'IV', text: '$\\frac{9}{2}$' }
    ],
    options: [
      'A-II, B-I, C-IV, D-III',
      'A-II, B-IV, C-I, D-III',
      'A-IV, B-II, C-I, D-III',
      'A-II, B-IV, C-III, D-I'
    ],
    answer: 1,
    explanation: 'A→II ($4a = 8$), B→IV ($2b^2/a = 18/4 = 9/2$), C→I ($2b^2/a = 32/3$), D→III (vertical ellipse with $a=3, b=5$: $2a^2/b = 18/5$).'
  },
  {
    id: 'match-math-03',
    subject: 'maths',
    chapterId: 'math-matrices',
    title: 'Match Matrix Determinant & Adjoint Identities ($n \\times n$ Non-Singular $A$)',
    list1Header: 'List-I (Expression)',
    list2Header: 'List-II (Equivalent Value)',
    list1: [
      { key: 'A', text: '$|kA|$ (scalar $k \\ne 0$)' },
      { key: 'B', text: '$|\\mathrm{adj}(A)|$' },
      { key: 'C', text: '$|\\mathrm{adj}(\\mathrm{adj}(A))|$' },
      { key: 'D', text: '$|A^{-1}|$' }
    ],
    list2: [
      { key: 'I', text: '$|A|^{n-1}$' },
      { key: 'II', text: '$|A|^{-1}$' },
      { key: 'III', text: '$k^n |A|$' },
      { key: 'IV', text: '$|A|^{(n-1)^2}$' }
    ],
    options: [
      'A-III, B-I, C-IV, D-II',
      'A-III, B-IV, C-I, D-II',
      'A-I, B-III, C-IV, D-II',
      'A-III, B-I, C-II, D-IV'
    ],
    answer: 0,
    explanation: 'A→III (each of $n$ rows pulls out $k$), B→I ($|A\\,\\mathrm{adj}(A)| = |A|^n$), C→IV ($|\\mathrm{adj}(A)|^{n-1} = |A|^{(n-1)^2}$), D→II ($|A||A^{-1}| = 1$).'
  },
  {
    id: 'match-math-04',
    subject: 'maths',
    chapterId: 'math-matrices',
    title: 'Match Special Square Matrices with Defining Identities',
    list1Header: 'List-I (Matrix Type)',
    list2Header: 'List-II (Condition)',
    list1: [
      { key: 'A', text: 'Orthogonal matrix' },
      { key: 'B', text: 'Skew-symmetric matrix' },
      { key: 'C', text: 'Idempotent matrix' },
      { key: 'D', text: 'Involutory matrix' }
    ],
    list2: [
      { key: 'I', text: '$A^2 = A$' },
      { key: 'II', text: '$A^T = -A$ (diagonal entries are $0$)' },
      { key: 'III', text: '$A^2 = I$' },
      { key: 'IV', text: '$A^T A = I$ (so $|A| = \\pm 1$)' }
    ],
    options: [
      'A-IV, B-I, C-II, D-III',
      'A-II, B-IV, C-I, D-III',
      'A-IV, B-II, C-III, D-I',
      'A-IV, B-II, C-I, D-III'
    ],
    answer: 3,
    explanation: 'A→IV (orthogonal: $A^T = A^{-1}$), B→II (skew-symmetric: $A^T = -A$), C→I (idempotent: $A^2 = A$), D→III (involutory: $A^2 = I$).'
  },
  {
    id: 'match-math-05',
    subject: 'maths',
    chapterId: 'math-lcd',
    title: 'Match Standard Indeterminate Limits with Exact Values',
    list1Header: 'List-I (Limit)',
    list2Header: 'List-II (Value)',
    list1: [
      { key: 'A', text: '$\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2}$' },
      { key: 'B', text: '$\\lim_{x \\to 0} \\frac{x - \\sin x}{x^3}$' },
      { key: 'C', text: '$\\lim_{x \\to 0} \\frac{\\tan x - x}{x^3}$' },
      { key: 'D', text: '$\\lim_{x \\to 0} (1 + 2x)^{1/x}$' }
    ],
    list2: [
      { key: 'I', text: '$\\frac{1}{3}$' },
      { key: 'II', text: '$\\frac{1}{2}$' },
      { key: 'III', text: '$e^2$' },
      { key: 'IV', text: '$\\frac{1}{6}$' }
    ],
    options: [
      'A-II, B-I, C-IV, D-III',
      'A-IV, B-II, C-I, D-III',
      'A-II, B-IV, C-I, D-III',
      'A-II, B-IV, C-III, D-I'
    ],
    answer: 2,
    explanation: 'Via Maclaurin series: A→II ($\\frac{x^2/2}{x^2} \\to 1/2$), B→IV ($\\frac{x^3/6}{x^3} \\to 1/6$), C→I ($\\frac{x^3/3}{x^3} \\to 1/3$), D→III ($\\exp(\\lim \\frac{2x}{x}) = e^2$).'
  },
  {
    id: 'match-math-06',
    subject: 'maths',
    chapterId: 'math-def',
    title: 'Match Classic Definite Integrals with Exact Values',
    list1Header: 'List-I (Definite Integral)',
    list2Header: 'List-II (Value)',
    list1: [
      { key: 'A', text: '$\\int_0^{\\pi/2} \\frac{\\sin^3 x}{\\sin^3 x + \\cos^3 x}\\,dx$' },
      { key: 'B', text: '$\\int_{-\\pi/2}^{\\pi/2} x^3 \\cos^2 x\\,dx$' },
      { key: 'C', text: '$\\int_0^{\\pi/2} \\ln(\\sin x)\\,dx$' },
      { key: 'D', text: '$\\int_0^{\\pi} \\sin^2 x\\,dx$' }
    ],
    list2: [
      { key: 'I', text: '$0$' },
      { key: 'II', text: '$\\frac{\\pi}{2}$' },
      { key: 'III', text: '$\\frac{\\pi}{4}$' },
      { key: 'IV', text: '$-\\frac{\\pi}{2}\\ln 2$' }
    ],
    options: [
      'A-I, B-III, C-IV, D-II',
      'A-III, B-I, C-IV, D-II',
      'A-III, B-IV, C-I, D-II',
      'A-III, B-I, C-II, D-IV'
    ],
    answer: 1,
    explanation: "A→III (King's rule gives $2I = \\pi/2 \\Rightarrow \\pi/4$), B→I (odd integrand on symmetric interval), C→IV (Euler's standard log-sine integral $-\\frac{\\pi}{2}\\ln 2$), D→II ($\\int_0^\\pi \\frac{1-\\cos 2x}{2}\\,dx = \\pi/2$)."
  },
  {
    id: 'match-math-07',
    subject: 'maths',
    chapterId: 'math-def',
    title: "Match Wallis-Formula Trigonometric Integrals with Values",
    list1Header: 'List-I (Integral on $[0, \\pi/2]$)',
    list2Header: 'List-II (Exact Value)',
    list1: [
      { key: 'A', text: '$\\int_0^{\\pi/2} \\sin^4 x\\,dx$' },
      { key: 'B', text: '$\\int_0^{\\pi/2} \\sin^5 x\\,dx$' },
      { key: 'C', text: '$\\int_0^{\\pi/2} \\sin^2 x \\cos^2 x\\,dx$' },
      { key: 'D', text: '$\\int_0^{\\pi/2} \\sin^3 x \\cos^2 x\\,dx$' }
    ],
    list2: [
      { key: 'I', text: '$\\frac{\\pi}{16}$' },
      { key: 'II', text: '$\\frac{3\\pi}{16}$' },
      { key: 'III', text: '$\\frac{2}{15}$' },
      { key: 'IV', text: '$\\frac{8}{15}$' }
    ],
    options: [
      'A-II, B-IV, C-I, D-III',
      'A-IV, B-II, C-I, D-III',
      'A-II, B-I, C-IV, D-III',
      'A-II, B-IV, C-III, D-I'
    ],
    answer: 0,
    explanation: 'By Wallis formula: A→II ($\\frac{3\\cdot 1}{4\\cdot 2}\\cdot\\frac{\\pi}{2} = \\frac{3\\pi}{16}$), B→IV ($\\frac{4\\cdot 2}{5\\cdot 3} = \\frac{8}{15}$), C→I ($\\frac{1\\cdot 1}{4\\cdot 2}\\cdot\\frac{\\pi}{2} = \\frac{\\pi}{16}$), D→III ($\\frac{2\\cdot 1}{5\\cdot 3} = \\frac{2}{15}$).'
  },
  {
    id: 'match-math-08',
    subject: 'maths',
    chapterId: 'math-de',
    title: 'Match Linear First-Order Differential Equations with Integrating Factors',
    list1Header: 'List-I (Differential Equation)',
    list2Header: 'List-II (Integrating Factor $\\mathrm{IF}$)',
    list1: [
      { key: 'A', text: '$\\frac{dy}{dx} + \\frac{y}{x} = x^2$ ($x > 0$)' },
      { key: 'B', text: '$\\frac{dy}{dx} + (\\tan x)\\,y = \\sec x$ ($0 < x < \\frac{\\pi}{2}$)' },
      { key: 'C', text: '$\\frac{dy}{dx} - \\frac{2y}{x} = x^3$ ($x > 0$)' },
      { key: 'D', text: '$\\frac{dy}{dx} + (\\cot x)\\,y = \\cos x$ ($0 < x < \\pi$)' }
    ],
    list2: [
      { key: 'I', text: '$\\sec x$' },
      { key: 'II', text: '$\\sin x$' },
      { key: 'III', text: '$x$' },
      { key: 'IV', text: '$\\frac{1}{x^2}$' }
    ],
    options: [
      'A-III, B-IV, C-I, D-II',
      'A-I, B-III, C-IV, D-II',
      'A-III, B-I, C-II, D-IV',
      'A-III, B-I, C-IV, D-II'
    ],
    answer: 3,
    explanation: 'Using $\\mathrm{IF} = e^{\\int P(x)\\,dx}$: A→III ($e^{\\ln x} = x$), B→I ($e^{\\ln\\sec x} = \\sec x$), C→IV ($e^{-2\\ln x} = x^{-2}$), D→II ($e^{\\ln\\sin x} = \\sin x$).'
  },
  {
    id: 'match-math-09',
    subject: 'maths',
    chapterId: 'math-3d',
    title: 'Match 3D Line Formulas with Geometric Meanings',
    list1Header: 'List-I (3D Expression)',
    list2Header: 'List-II (Geometric Quantity)',
    list1: [
      { key: 'A', text: '$\\frac{|(\\vec{a}_2 - \\vec{a}_1) \\cdot (\\vec{b}_1 \\times \\vec{b}_2)|}{|\\vec{b}_1 \\times \\vec{b}_2|}$' },
      { key: 'B', text: '$\\frac{|(\\vec{a}_2 - \\vec{a}_1) \\times \\vec{b}|}{|\\vec{b}|}$' },
      { key: 'C', text: '$\\cos\\theta = \\frac{|\\vec{b}_1 \\cdot \\vec{b}_2|}{|\\vec{b}_1|\\,|\\vec{b}_2|}$' },
      { key: 'D', text: '$l^2 + m^2 + n^2 = 1$' }
    ],
    list2: [
      { key: 'I', text: 'Acute angle between two lines with direction vectors $\\vec{b}_1, \\vec{b}_2$' },
      { key: 'II', text: 'Shortest distance between two skew lines' },
      { key: 'III', text: 'Fundamental identity of direction cosines of a line' },
      { key: 'IV', text: 'Distance between two parallel lines with common direction $\\vec{b}$' }
    ],
    options: [
      'A-IV, B-II, C-I, D-III',
      'A-II, B-IV, C-I, D-III',
      'A-II, B-I, C-IV, D-III',
      'A-II, B-IV, C-III, D-I'
    ],
    answer: 1,
    explanation: 'A→II (projection of $\\vec{a}_2 - \\vec{a}_1$ onto $\\vec{b}_1 \\times \\vec{b}_2$), B→IV (distance between parallel lines), C→I (acute angle between lines), D→III (direction cosines identity).'
  },
  {
    id: 'match-math-10',
    subject: 'maths',
    chapterId: 'math-complex',
    title: 'Match Complex Plane Equations with Geometric Loci',
    list1Header: 'List-I (Complex Equation, $z = x + iy$)',
    list2Header: 'List-II (Locus in Argand Plane)',
    list1: [
      { key: 'A', text: '$|z - 2| = 3$' },
      { key: 'B', text: '$|z - 1| = |z + 1|$' },
      { key: 'C', text: '$|z - 2| + |z + 2| = 6$' },
      { key: 'D', text: '$\\big||z - 3| - |z + 3|\\big| = 4$' }
    ],
    list2: [
      { key: 'I', text: 'Ellipse with foci $(\\pm 2, 0)$ and major axis $6$' },
      { key: 'II', text: 'Imaginary axis ($x = 0$)' },
      { key: 'III', text: 'Hyperbola with foci $(\\pm 3, 0)$ and transverse axis $4$' },
      { key: 'IV', text: 'Circle with centre $(2, 0)$ and radius $3$' }
    ],
    options: [
      'A-IV, B-I, C-II, D-III',
      'A-II, B-IV, C-I, D-III',
      'A-IV, B-II, C-I, D-III',
      'A-IV, B-II, C-III, D-I'
    ],
    answer: 2,
    explanation: 'A→IV (constant distance $3$ from $(2,0)$), B→II (perpendicular bisector of $(-1,0)$ and $(1,0)$), C→I (sum of focal distances $6 > 4$), D→III (difference of focal distances $4 < 6$).'
  },
  {
    id: 'match-math-11',
    subject: 'maths',
    chapterId: 'math-prob',
    title: 'Match Probability Concepts & Distributions with Formulas',
    list1Header: 'List-I (Concept / Distribution)',
    list2Header: 'List-II (Formula)',
    list1: [
      { key: 'A', text: 'Binomial distribution $B(n, p)$ ($q = 1 - p$)' },
      { key: 'B', text: "Bayes' theorem for $P(E_i \\mid A)$" },
      { key: 'C', text: 'Independent events $A$ and $B$' },
      { key: 'D', text: 'Mutually exclusive events $A$ and $B$' }
    ],
    list2: [
      { key: 'I', text: '$P(A \\cap B) = P(A)\\,P(B)$' },
      { key: 'II', text: '$\\text{Mean} = np,\\; \\text{Variance} = npq$' },
      { key: 'III', text: '$P(A \\cap B) = 0$ and $P(A \\cup B) = P(A) + P(B)$' },
      { key: 'IV', text: '$\\frac{P(E_i)\\,P(A \\mid E_i)}{\\sum_j P(E_j)\\,P(A \\mid E_j)}$' }
    ],
    options: [
      'A-II, B-IV, C-I, D-III',
      'A-IV, B-II, C-I, D-III',
      'A-II, B-I, C-IV, D-III',
      'A-II, B-IV, C-III, D-I'
    ],
    answer: 0,
    explanation: "A→II (binomial mean $np$, variance $npq$), B→IV (Bayes' posterior formula), C→I (multiplicative independence), D→III (disjoint events have zero intersection)."
  },
  {
    id: 'match-math-12',
    subject: 'maths',
    chapterId: 'math-trig',
    title: 'Match Inverse Trigonometric Functions with Principal Value Ranges',
    list1Header: 'List-I (Inverse Trig Function)',
    list2Header: 'List-II (Principal Value Branch)',
    list1: [
      { key: 'A', text: '$\\sin^{-1} x$' },
      { key: 'B', text: '$\\cos^{-1} x$' },
      { key: 'C', text: '$\\tan^{-1} x$' },
      { key: 'D', text: '$\\cot^{-1} x$' }
    ],
    list2: [
      { key: 'I', text: '$[0, \\pi]$' },
      { key: 'II', text: '$(0, \\pi)$' },
      { key: 'III', text: '$\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$' },
      { key: 'IV', text: '$\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$' }
    ],
    options: [
      'A-III, B-II, C-IV, D-I',
      'A-IV, B-I, C-III, D-II',
      'A-I, B-III, C-IV, D-II',
      'A-III, B-I, C-IV, D-II'
    ],
    answer: 3,
    explanation: 'A→III ($\\sin^{-1} x \\in [-\\pi/2, \\pi/2]$), B→I ($\\cos^{-1} x \\in [0, \\pi]$), C→IV ($\\tan^{-1} x \\in (-\\pi/2, \\pi/2)$), D→II ($\\cot^{-1} x \\in (0, \\pi)$).'
  },
  {
    id: 'match-math-13',
    subject: 'maths',
    chapterId: 'math-vectors',
    title: 'Match Vector Products & Identities with Equivalents',
    list1Header: 'List-I (Vector Expression)',
    list2Header: 'List-II (Equivalent / Meaning)',
    list1: [
      { key: 'A', text: '$\\vec{a} \\times (\\vec{b} \\times \\vec{c})$' },
      { key: 'B', text: '$|\\vec{a} \\times \\vec{b}|^2 + (\\vec{a} \\cdot \\vec{b})^2$' },
      { key: 'C', text: '$\\frac{1}{2}|\\vec{a} \\times \\vec{b}|$' },
      { key: 'D', text: '$|\\vec{a} \\cdot (\\vec{b} \\times \\vec{c})|$' }
    ],
    list2: [
      { key: 'I', text: 'Area of triangle with adjacent sides $\\vec{a}$ and $\\vec{b}$' },
      { key: 'II', text: '$|\\vec{a}|^2 |\\vec{b}|^2$' },
      { key: 'III', text: 'Volume of parallelepiped with coterminous edges $\\vec{a}, \\vec{b}, \\vec{c}$' },
      { key: 'IV', text: '$(\\vec{a} \\cdot \\vec{c})\\vec{b} - (\\vec{a} \\cdot \\vec{b})\\vec{c}$' }
    ],
    options: [
      'A-IV, B-I, C-II, D-III',
      'A-II, B-IV, C-I, D-III',
      'A-IV, B-II, C-I, D-III',
      'A-IV, B-II, C-III, D-I'
    ],
    answer: 2,
    explanation: "A→IV (BAC-CAB vector triple product), B→II (Lagrange's identity: $\\sin^2\\theta + \\cos^2\\theta = 1$), C→I (triangle area), D→III (scalar triple product volume)."
  },
  {
    id: 'match-math-14',
    subject: 'maths',
    chapterId: 'math-binomial',
    title: 'Match Binomial Coefficient Series with Closed-Form Sums',
    list1Header: 'List-I (Binomial Sum, $n \\ge 1$)',
    list2Header: 'List-II (Closed Form)',
    list1: [
      { key: 'A', text: '$\\sum_{r=0}^{n} {^nC_r}$' },
      { key: 'B', text: '$\\sum_{r=0}^{n} r \\cdot {^nC_r}$' },
      { key: 'C', text: '$\\sum_{r=0}^{n} ({^nC_r})^2$' },
      { key: 'D', text: '$\\sum_{r=0}^{n} (-1)^r {^nC_r}$' }
    ],
    list2: [
      { key: 'I', text: '$n \\cdot 2^{n-1}$' },
      { key: 'II', text: '$0$' },
      { key: 'III', text: '$2^n$' },
      { key: 'IV', text: '${^{2n}C_n}$' }
    ],
    options: [
      'A-I, B-III, C-IV, D-II',
      'A-III, B-I, C-IV, D-II',
      'A-III, B-IV, C-I, D-II',
      'A-III, B-I, C-II, D-IV'
    ],
    answer: 1,
    explanation: 'A→III (put $x=1$ in $(1+x)^n$), B→I (differentiate $(1+x)^n$ at $x=1$), C→IV (coefficient of $x^n$ in $(1+x)^n(1+x)^n$), D→II (put $x=-1$ in $(1+x)^n$).'
  },
  {
    id: 'match-math-15',
    subject: 'maths',
    chapterId: 'math-circles',
    title: 'Match Relative Positions of Two Circles with Common Tangents',
    list1Header: 'List-I (Centre Distance $d$ vs Radii $r_1, r_2$)',
    list2Header: 'List-II (Number of Common Tangents)',
    list1: [
      { key: 'A', text: '$d > r_1 + r_2$ (externally disjoint)' },
      { key: 'B', text: '$d = r_1 + r_2$ (touching externally)' },
      { key: 'C', text: '$|r_1 - r_2| < d < r_1 + r_2$ (intersecting)' },
      { key: 'D', text: '$d = |r_1 - r_2|$ ($r_1 \\ne r_2$, touching internally)' }
    ],
    list2: [
      { key: 'I', text: '$2$ common tangents' },
      { key: 'II', text: '$4$ common tangents' },
      { key: 'III', text: '$1$ common tangent' },
      { key: 'IV', text: '$3$ common tangents' }
    ],
    options: [
      'A-II, B-IV, C-I, D-III',
      'A-IV, B-II, C-I, D-III',
      'A-II, B-I, C-IV, D-III',
      'A-II, B-IV, C-III, D-I'
    ],
    answer: 0,
    explanation: 'A→II (2 direct + 2 transverse = 4), B→IV (2 direct + 1 transverse = 3), C→I (2 direct = 2), D→III (1 common tangent at internal point of contact).'
  },
  {
    id: 'match-math-16',
    subject: 'maths',
    chapterId: 'math-area',
    title: 'Match Standard Bounded Plane Regions with Enclosed Areas',
    list1Header: 'List-I (Bounded Region)',
    list2Header: 'List-II (Area)',
    list1: [
      { key: 'A', text: 'Between $y^2 = 4x$ and $x^2 = 4y$' },
      { key: 'B', text: 'Between $y = x^2$ and $y = 4$' },
      { key: 'C', text: 'Inside ellipse $\\frac{x^2}{9} + \\frac{y^2}{4} = 1$' },
      { key: 'D', text: 'Between $y = \\sin x$ and $x$-axis on $[0, \\pi]$' }
    ],
    list2: [
      { key: 'I', text: '$\\frac{32}{3}$' },
      { key: 'II', text: '$2$' },
      { key: 'III', text: '$\\frac{16}{3}$' },
      { key: 'IV', text: '$6\\pi$' }
    ],
    options: [
      'A-I, B-III, C-IV, D-II',
      'A-III, B-IV, C-I, D-II',
      'A-III, B-I, C-II, D-IV',
      'A-III, B-I, C-IV, D-II'
    ],
    answer: 3,
    explanation: 'A→III ($\\frac{16ab}{3} = \\frac{16}{3}$), B→I ($\\int_{-2}^{2}(4 - x^2)\\,dx = \\frac{32}{3}$), C→IV ($\\pi ab = 6\\pi$), D→II ($\\int_0^\\pi \\sin x\\,dx = 2$).'
  },
  {
    id: 'match-math-17',
    subject: 'maths',
    chapterId: 'math-stats',
    title: 'Match Statistical Measures Under Scaling & Shift ($y_i = ax_i + b$)',
    list1Header: 'List-I (Statistical Quantity)',
    list2Header: 'List-II (Formula)',
    list1: [
      { key: 'A', text: 'Arithmetic mean $\\bar{y}$ of $y_i = ax_i + b$' },
      { key: 'B', text: 'Variance $\\sigma_y^2$ of $y_i = ax_i + b$' },
      { key: 'C', text: 'Standard deviation $\\sigma_y$ of $y_i = ax_i + b$' },
      { key: 'D', text: 'Variance of first $n$ natural numbers $\\{1, 2, \\dots, n\\}$' }
    ],
    list2: [
      { key: 'I', text: '$|a|\\,\\sigma_x$' },
      { key: 'II', text: '$a\\bar{x} + b$' },
      { key: 'III', text: '$\\frac{n^2 - 1}{12}$' },
      { key: 'IV', text: '$a^2 \\sigma_x^2$' }
    ],
    options: [
      'A-IV, B-II, C-I, D-III',
      'A-II, B-IV, C-I, D-III',
      'A-II, B-I, C-IV, D-III',
      'A-II, B-IV, C-III, D-I'
    ],
    answer: 1,
    explanation: 'A→II (mean shifts and scales), B→IV (variance is shift-invariant and scales by $a^2$), C→I (SD scales by $|a|$), D→III ($\\frac{(n+1)(2n+1)}{6} - \\frac{(n+1)^2}{4} = \\frac{n^2 - 1}{12}$).'
  },
  {
    id: 'match-math-18',
    subject: 'maths',
    chapterId: 'math-sets',
    title: 'Match Relation Properties on a Non-Empty Set $A$ with Definitions',
    list1Header: 'List-I (Relation Type)',
    list2Header: 'List-II (Condition)',
    list1: [
      { key: 'A', text: 'Reflexive relation' },
      { key: 'B', text: 'Symmetric relation' },
      { key: 'C', text: 'Transitive relation' },
      { key: 'D', text: 'Equivalence relation' }
    ],
    list2: [
      { key: 'I', text: '$(a, b) \\in R$ and $(b, c) \\in R \\implies (a, c) \\in R$' },
      { key: 'II', text: '$(a, b) \\in R \\implies (b, a) \\in R$' },
      { key: 'III', text: 'Reflexive, symmetric, and transitive simultaneously' },
      { key: 'IV', text: '$(a, a) \\in R$ for every $a \\in A$' }
    ],
    options: [
      'A-IV, B-I, C-II, D-III',
      'A-II, B-IV, C-I, D-III',
      'A-IV, B-II, C-I, D-III',
      'A-IV, B-II, C-III, D-I'
    ],
    answer: 2,
    explanation: 'A→IV (every element relates to itself), B→II (reversibility of ordered pairs), C→I (chain closure), D→III (all three properties hold).'
  },
  {
    id: 'match-math-19',
    subject: 'maths',
    chapterId: 'math-pnc',
    title: 'Match Combinatorial Counting Problems with Formulas ($n \\ge 3$)',
    list1Header: 'List-I (Counting Problem)',
    list2Header: 'List-II (Formula)',
    list1: [
      { key: 'A', text: 'Circular permutations of $n$ distinct objects (clockwise $\\ne$ anticlockwise)' },
      { key: 'B', text: 'Necklaces of $n$ distinct beads (flipping allowed)' },
      { key: 'C', text: 'Number of diagonals of a convex $n$-gon' },
      { key: 'D', text: 'Non-negative integral solutions of $x_1 + x_2 + \\dots + x_r = n$' }
    ],
    list2: [
      { key: 'I', text: '$\\frac{(n - 1)!}{2}$' },
      { key: 'II', text: '${^{n + r - 1}C_{r - 1}}$' },
      { key: 'III', text: '$(n - 1)!$' },
      { key: 'IV', text: '$\\frac{n(n - 3)}{2}$' }
    ],
    options: [
      'A-III, B-I, C-IV, D-II',
      'A-I, B-III, C-IV, D-II',
      'A-III, B-IV, C-I, D-II',
      'A-III, B-I, C-II, D-IV'
    ],
    answer: 0,
    explanation: 'A→III (fix one object: $(n-1)!$), B→I (divide by $2$ for flip symmetry), C→IV (${^nC_2} - n = n(n-3)/2$), D→II (stars-and-bars ${^{n+r-1}C_{r-1}}$).'
  },
  {
    id: 'match-math-20',
    subject: 'maths',
    chapterId: 'math-aod',
    title: 'Match Derivative Criteria with Function Behaviour (Twice-Differentiable $f$)',
    list1Header: 'List-I (Derivative Condition)',
    list2Header: 'List-II (Conclusion)',
    list1: [
      { key: 'A', text: "$f'(c) = 0$ and $f''(c) < 0$" },
      { key: 'B', text: "$f'(c) = 0$ and $f''(c) > 0$" },
      { key: 'C', text: "$f'(x) > 0$ for all $x \\in (a, b)$" },
      { key: 'D', text: "$f''(c) = 0$ and $f''(x)$ changes sign across $x = c$" }
    ],
    list2: [
      { key: 'I', text: 'Strictly increasing on $(a, b)$' },
      { key: 'II', text: 'Strict local maximum at $x = c$' },
      { key: 'III', text: 'Point of inflection at $x = c$' },
      { key: 'IV', text: 'Strict local minimum at $x = c$' }
    ],
    options: [
      'A-IV, B-II, C-I, D-III',
      'A-II, B-I, C-IV, D-III',
      'A-II, B-IV, C-III, D-I',
      'A-II, B-IV, C-I, D-III'
    ],
    answer: 3,
    explanation: 'A→II (concave down at stationary point → local max), B→IV (concave up at stationary point → local min), C→I (positive slope → strictly increasing), D→III (concavity reversal → inflection point).'
  }
];
