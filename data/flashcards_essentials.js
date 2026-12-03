// JEE Main 2027 Essential Mastery Flashcard Decks
// 3 high-ROI cross-chapter decks (75 ultra-crisp, zero-fluff exam-tested cards):
//   1. __ESS_DIMENSIONS__  — Important Dimensions & Units (25 cards)
//   2. __ESS_CONSTANTS__   — Most-Asked JEE Constants & Values (22 cards)
//   3. __ESS_NCERT_CHEM__  — NCERT Colours, Tests & Exceptions (28 cards)

export const ESSENTIAL_DECKS = [
  {
    id: '__ESS_DIMENSIONS__',
    subject: 'physics',
    title: 'Important Dimensions & Units',
    name: 'Important Dimensions & Units',
    subtitle: 'High-frequency JEE Main dimensional formulas, identical-dimension pairs & dimensionless constants',
    badge: 'Essential · 25 Cards',
    weight: 1,
    topic: 'JEE Essentials'
  },
  {
    id: '__ESS_CONSTANTS__',
    subject: 'physics',
    title: 'Most-Asked JEE Constants & Values',
    name: 'Most-Asked JEE Constants & Values',
    subtitle: 'Must-memorize Physics & Physical Chemistry constants, Bohr/nuclear shortcuts & log values',
    badge: 'Essential · 22 Cards',
    weight: 1,
    topic: 'JEE Essentials'
  },
  {
    id: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    title: 'NCERT Colours, Tests & Exceptions',
    name: 'NCERT Colours, Tests & Exceptions',
    subtitle: 'Direct NCERT 3d ion colours, salt analysis, organic tests, redox n-factors & periodic exceptions',
    badge: 'Essential · 28 Cards',
    weight: 1,
    topic: 'JEE Essentials'
  }
];

export const ESSENTIAL_FLASHCARDS = [
  // =========================================================================
  // DECK 1: IMPORTANT DIMENSIONS & UNITS (25 cards)
  // =========================================================================
  {
    id: 'ess-dim-01',
    chapterId: '__ESS_DIMENSIONS__',
    subject: 'physics',
    chapter: 'Important Dimensions & Units',
    tag: 'Formula',
    front: 'Dimensions and SI unit of Universal Gravitational Constant $G$?',
    back: '$[G] = [M^{-1}L^3T^{-2}]$\n\nSI unit: $\\text{N}\\cdot\\text{m}^2\\text{kg}^{-2} = \\text{m}^3\\text{kg}^{-1}\\text{s}^{-2}$\n\nQuick check: $G = \\frac{Fr^2}{m_1 m_2}$.'
  },
  {
    id: 'ess-dim-02',
    chapterId: '__ESS_DIMENSIONS__',
    subject: 'physics',
    chapter: 'Important Dimensions & Units',
    tag: 'Formula',
    front: 'Dimensions and SI unit of Permeability of Free Space $\\mu_0$?',
    back: '$[\\mu_0] = [MLT^{-2}A^{-2}]$\n\nSI unit: $\\text{T}\\cdot\\text{m}\\cdot\\text{A}^{-1} = \\text{H}\\cdot\\text{m}^{-1} = \\text{N}\\cdot\\text{A}^{-2}$\n\nQuick check: $\\frac{F}{l} = \\frac{\\mu_0 I_1 I_2}{2\\pi d} \\implies [\\mu_0] = [F]/[A^2]$.'
  },
  {
    id: 'ess-dim-03',
    chapterId: '__ESS_DIMENSIONS__',
    subject: 'physics',
    chapter: 'Important Dimensions & Units',
    tag: 'Formula',
    front: 'Dimensions and SI unit of Permittivity of Free Space $\\varepsilon_0$?',
    back: '$[\\varepsilon_0] = [M^{-1}L^{-3}T^4A^2]$\n\nSI unit: $\\text{C}^2\\text{N}^{-1}\\text{m}^{-2} = \\text{F}\\cdot\\text{m}^{-1}$\n\nQuick check: $F = \\frac{q_1 q_2}{4\\pi\\varepsilon_0 r^2}$ with $[q] = [AT]$.'
  },
  {
    id: 'ess-dim-04',
    chapterId: '__ESS_DIMENSIONS__',
    subject: 'physics',
    chapter: 'Important Dimensions & Units',
    tag: 'Shortcut',
    front: 'Dimensions of Planck\'s constant $h$, and which mechanics quantity shares the EXACT same dimensions?',
    back: '$[h] = [ML^2T^{-1}]$ (SI unit: $\\text{J}\\cdot\\text{s}$)\n\nIdentical to **Angular Momentum** $L = mvr = \\frac{nh}{2\\pi}$ and **Action** ($E \\cdot t$).'
  },
  {
    id: 'ess-dim-05',
    chapterId: '__ESS_DIMENSIONS__',
    subject: 'physics',
    chapter: 'Important Dimensions & Units',
    tag: 'Shortcut',
    front: 'Dimensions of Boltzmann Constant $k_B$, and which thermodynamic quantity shares its exact dimensions?',
    back: '$[k_B] = [ML^2T^{-2}K^{-1}]$ (SI unit: $\\text{J}\\cdot\\text{K}^{-1}$)\n\nIdentical to **Entropy** ($\\Delta S = \\frac{\\Delta Q}{T}$) and **Heat Capacity** ($C = \\frac{\\Delta Q}{\\Delta T}$).'
  },
  {
    id: 'ess-dim-06',
    chapterId: '__ESS_DIMENSIONS__',
    subject: 'physics',
    chapter: 'Important Dimensions & Units',
    tag: 'Formula',
    front: 'Dimensions and SI unit of Universal Gas Constant $R$?',
    back: '$[R] = [ML^2T^{-2}K^{-1}\\text{mol}^{-1}]$\n\nSI unit: $\\text{J}\\cdot\\text{mol}^{-1}\\text{K}^{-1}$\n\nQuick check: $PV = nRT$ and $R = N_A k_B$.'
  },
  {
    id: 'ess-dim-07',
    chapterId: '__ESS_DIMENSIONS__',
    subject: 'physics',
    chapter: 'Important Dimensions & Units',
    tag: 'Formula',
    front: 'Dimensions, SI unit and CGS conversion of Coefficient of Viscosity $\\eta$?',
    back: '$[\\eta] = [ML^{-1}T^{-1}]$\n\nSI unit: $\\text{Pa}\\cdot\\text{s} = \\text{N}\\cdot\\text{s}\\cdot\\text{m}^{-2} = \\text{kg}\\cdot\\text{m}^{-1}\\text{s}^{-1}$\nCGS unit: $\\text{poise}$ ($1\\text{ Pa}\\cdot\\text{s} = 10\\text{ poise}$).\n\nQuick check: Stokes\' law $F = 6\\pi\\eta r v$.'
  },
  {
    id: 'ess-dim-08',
    chapterId: '__ESS_DIMENSIONS__',
    subject: 'physics',
    chapter: 'Important Dimensions & Units',
    tag: 'Formula',
    front: 'Dimensions and SI unit of Stefan-Boltzmann Constant $\\sigma$?',
    back: '$[\\sigma] = [MT^{-3}K^{-4}]$\n\nSI unit: $\\text{W}\\cdot\\text{m}^{-2}\\text{K}^{-4}$\n\nQuick check: Intensity $I = \\frac{P}{A} = \\sigma T^4 \\implies [\\sigma] = \\frac{[MT^{-3}]}{[K^4]}$.'
  },
  {
    id: 'ess-dim-09',
    chapterId: '__ESS_DIMENSIONS__',
    subject: 'physics',
    chapter: 'Important Dimensions & Units',
    tag: 'Formula',
    front: 'Dimensions and SI unit of Wien\'s Displacement Constant $b$?',
    back: '$[b] = [LK]$\n\nSI unit: $\\text{m}\\cdot\\text{K}$\n\nQuick check: $\\lambda_m T = b \\approx 2.898\\times 10^{-3}\\text{ m}\\cdot\\text{K}$.'
  },
  {
    id: 'ess-dim-10',
    chapterId: '__ESS_DIMENSIONS__',
    subject: 'physics',
    chapter: 'Important Dimensions & Units',
    tag: 'Shortcut',
    front: 'What single physical dimension is shared by $RC$, $\\frac{L}{R}$, and $\\sqrt{LC}$?',
    back: 'All three have dimensions of **Time $[T]$** (SI unit: second)!\n\n• $\\tau_{RC} = RC$\n• $\\tau_{LR} = L/R$\n• $T_{LC} = 2\\pi\\sqrt{LC} \\implies [\\frac{1}{\\sqrt{LC}}] = [\\omega] = [T^{-1}]$'
  },
  {
    id: 'ess-dim-11',
    chapterId: '__ESS_DIMENSIONS__',
    subject: 'physics',
    chapter: 'Important Dimensions & Units',
    tag: 'Shortcut',
    front: 'What physical quantity is represented dimensionally by $\\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}$ and $\\frac{E}{B}$?',
    back: 'Both represent **Speed $[LT^{-1}]$** ($\\text{m}\\cdot\\text{s}^{-1}$):\n\n$c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = \\frac{E_0}{B_0} \\implies \\left[\\frac{1}{\\mu_0\\varepsilon_0}\\right] = [L^2T^{-2}]$ (speed squared!).'
  },
  {
    id: 'ess-dim-12',
    chapterId: '__ESS_DIMENSIONS__',
    subject: 'physics',
    chapter: 'Important Dimensions & Units',
    tag: 'Shortcut',
    front: 'Dimensions of Resistance $R$ and Impedance of Free Space $\\sqrt{\\frac{\\mu_0}{\\varepsilon_0}}$?',
    back: '$[R] = \\left[\\sqrt{\\frac{\\mu_0}{\\varepsilon_0}}\\right] = [ML^2T^{-3}A^{-2}]$ (SI unit: $\\Omega$)\n\nAlso $\\left[\\sqrt{\\frac{L}{C}}\\right] = [R]$ and $Z_0 = \\sqrt{\\frac{\\mu_0}{\\varepsilon_0}} \\approx 377\\,\\Omega$.'
  },
  {
    id: 'ess-dim-13',
    chapterId: '__ESS_DIMENSIONS__',
    subject: 'physics',
    chapter: 'Important Dimensions & Units',
    tag: 'Formula',
    front: 'Dimensions and SI unit of Magnetic Field $B$?',
    back: '$[B] = [MT^{-2}A^{-1}]$\n\nSI unit: $\\text{Tesla (T)} = \\text{Wb}\\cdot\\text{m}^{-2} = \\text{N}\\cdot\\text{A}^{-1}\\text{m}^{-1}$\n\nQuick check: $F = IlB \\implies [B] = \\frac{[MLT^{-2}]}{[A][L]}$.'
  },
  {
    id: 'ess-dim-14',
    chapterId: '__ESS_DIMENSIONS__',
    subject: 'physics',
    chapter: 'Important Dimensions & Units',
    tag: 'Formula',
    front: 'Dimensions and SI unit of Magnetic Flux $\\Phi_B$?',
    back: '$[\\Phi_B] = [ML^2T^{-2}A^{-1}]$\n\nSI unit: $\\text{Weber (Wb)} = \\text{T}\\cdot\\text{m}^2 = \\text{V}\\cdot\\text{s}$\n\nUseful ratios: $\\frac{\\Phi_B}{I} = L$ and $\\frac{\\Delta\\Phi_B}{R} = \\Delta q$.'
  },
  {
    id: 'ess-dim-15',
    chapterId: '__ESS_DIMENSIONS__',
    subject: 'physics',
    chapter: 'Important Dimensions & Units',
    tag: 'Formula',
    front: 'Dimensions and SI unit of Self-Inductance $L$ (and Mutual Inductance $M$)?',
    back: '$[L] = [ML^2T^{-2}A^{-2}]$\n\nSI unit: $\\text{Henry (H)} = \\text{Wb}\\cdot\\text{A}^{-1} = \\text{J}\\cdot\\text{A}^{-2}$\n\nQuick check: $U = \\frac{1}{2}LI^2 \\implies [L] = [E]/[A^2]$.'
  },
  {
    id: 'ess-dim-16',
    chapterId: '__ESS_DIMENSIONS__',
    subject: 'physics',
    chapter: 'Important Dimensions & Units',
    tag: 'Formula',
    front: 'Dimensions and SI unit of Capacitance $C$?',
    back: '$[C] = [M^{-1}L^{-2}T^4A^2]$\n\nSI unit: $\\text{Farad (F)} = \\text{C}\\cdot\\text{V}^{-1} = \\text{C}^2\\cdot\\text{J}^{-1}$\n\nQuick check: $U = \\frac{Q^2}{2C} \\implies [C] = \\frac{[A^2T^2]}{[ML^2T^{-2}]}$.'
  },
  {
    id: 'ess-dim-17',
    chapterId: '__ESS_DIMENSIONS__',
    subject: 'physics',
    chapter: 'Important Dimensions & Units',
    tag: 'Formula',
    front: 'Dimensions of Electric Potential $V$ (EMF $\\varepsilon$) and Electric Field $E$?',
    back: '• **Potential / EMF** ($V = W/q$): $[V] = [ML^2T^{-3}A^{-1}]$ ($\\text{Volt}$)\n• **Electric Field** ($E = F/q = V/d$): $[E] = [MLT^{-3}A^{-1}]$ ($\\text{V}\\cdot\\text{m}^{-1}$)\n• **Electric Flux** ($\\Phi_E = EA$): $[\\Phi_E] = [ML^3T^{-3}A^{-1}]$.'
  },
  {
    id: 'ess-dim-18',
    chapterId: '__ESS_DIMENSIONS__',
    subject: 'physics',
    chapter: 'Important Dimensions & Units',
    tag: 'Formula',
    front: 'Dimensions of the Poynting Vector $\\vec{S} = \\frac{1}{\\mu_0}(\\vec{E}\\times\\vec{B})$ and Wave Intensity $I$?',
    back: '$[\\vec{S}] = [I] = [MT^{-3}]$ (SI unit: $\\text{W}\\cdot\\text{m}^{-2} = \\text{J}\\cdot\\text{m}^{-2}\\text{s}^{-1}$)\n\nNote: $\\vec{E}\\times\\vec{B}$ alone (without $1/\\mu_0$) has $[\\vec{E}\\times\\vec{B}] = [M^2LT^{-5}A^{-2}]$.'
  },
  {
    id: 'ess-dim-19',
    chapterId: '__ESS_DIMENSIONS__',
    subject: 'physics',
    chapter: 'Important Dimensions & Units',
    tag: 'Shortcut',
    front: 'Name the 6 JEE quantities that ALL share the exact dimensions $[ML^{-1}T^{-2}]$ (Pressure).',
    back: 'All equal $[ML^{-1}T^{-2}]$ ($\\text{Pa} = \\text{N}\\cdot\\text{m}^{-2} = \\text{J}\\cdot\\text{m}^{-3}$):\n1. Pressure ($P$)\n2. Stress ($F/A$)\n3. Elastic Moduli ($Y, B, G$)\n4. Mechanical Energy Density ($\\frac{1}{2}\\rho v^2, \\frac{1}{2}Y\\varepsilon^2$)\n5. Electric Energy Density ($\\frac{1}{2}\\varepsilon_0 E^2$)\n6. Magnetic Energy Density ($\\frac{B^2}{2\\mu_0}$)'
  },
  {
    id: 'ess-dim-20',
    chapterId: '__ESS_DIMENSIONS__',
    subject: 'physics',
    chapter: 'Important Dimensions & Units',
    tag: 'Trap',
    front: 'Torque $\\vec{\\tau} = \\vec{r}\\times\\vec{F}$ vs Work $W = \\vec{F}\\cdot\\vec{s}$: same dimensions, what is the key distinction?',
    back: 'Both have dimensions $[ML^2T^{-2}]$ (same as Energy & Heat).\n\n• **Work**: Scalar, unit is **Joule ($\\text{J}$)**\n• **Torque**: Axial vector (pseudovector), unit is written **$\\text{N}\\cdot\\text{m}$** (NOT Joule).'
  },
  {
    id: 'ess-dim-21',
    chapterId: '__ESS_DIMENSIONS__',
    subject: 'physics',
    chapter: 'Important Dimensions & Units',
    tag: 'Shortcut',
    front: 'Which three quantities share the exact dimensions $[MT^{-2}]$?',
    back: '1. **Surface Tension** $T = F/l$ ($\\text{N}\\cdot\\text{m}^{-1}$)\n2. **Surface Energy per unit area** $E/A$ ($\\text{J}\\cdot\\text{m}^{-2}$)\n3. **Spring Constant / Force Constant** $k = F/x$ ($\\text{N}\\cdot\\text{m}^{-1}$)\n\nAll equal $[MT^{-2}]$.'
  },
  {
    id: 'ess-dim-22',
    chapterId: '__ESS_DIMENSIONS__',
    subject: 'physics',
    chapter: 'Important Dimensions & Units',
    tag: 'Formula',
    front: 'Dimensions of Thermal Conductivity $K$ and Specific Heat Capacity $s$?',
    back: '• **Thermal Conductivity** ($\\frac{dQ}{dt} = KA\\frac{\\Delta T}{l}$): $[K] = [MLT^{-3}K^{-1}]$ ($\\text{W}\\cdot\\text{m}^{-1}\\text{K}^{-1}$)\n• **Specific Heat** ($Q = ms\\Delta T$): $[s] = [L^2T^{-2}K^{-1}]$ ($\\text{J}\\cdot\\text{kg}^{-1}\\text{K}^{-1}$)\n• **Latent Heat** ($Q = mL$): $[L] = [L^2T^{-2}]$ (same as $v^2$ & gravitational potential!).'
  },
  {
    id: 'ess-dim-23',
    chapterId: '__ESS_DIMENSIONS__',
    subject: 'physics',
    chapter: 'Important Dimensions & Units',
    tag: 'Formula',
    front: 'Dimensions of van der Waals constants $a$, $b$, and the ratio $a/b$ in $\\left(P + \\frac{an^2}{V^2}\\right)(V - nb) = nRT$?',
    back: '• $[a] = [PV^2/n^2] = [ML^5T^{-2}\\text{mol}^{-2}]$\n• $[b] = [V/n] = [L^3\\text{mol}^{-1}]$\n• $[a/b] = [PV/n] = [ML^2T^{-2}\\text{mol}^{-1}]$ (same as **Molar Energy $RT$**!).'
  },
  {
    id: 'ess-dim-24',
    chapterId: '__ESS_DIMENSIONS__',
    subject: 'physics',
    chapter: 'Important Dimensions & Units',
    tag: 'Shortcut',
    front: 'What are the dimensions of the Fine-Structure Constant $\\alpha = \\frac{e^2}{2\\varepsilon_0 h c}$ and its numerical value?',
    back: '$[\\alpha] = [M^0L^0T^0]$ (**Dimensionless**!)\n\nValue: $\\alpha \\approx \\frac{1}{137} \\approx 7.3\\times 10^{-3}$\n\nNote: In the Bohr model, electron speed in the 1st orbit is $v_1 = \\alpha c = \\frac{c}{137}$.'
  },
  {
    id: 'ess-dim-25',
    chapterId: '__ESS_DIMENSIONS__',
    subject: 'physics',
    chapter: 'Important Dimensions & Units',
    tag: 'Trap',
    front: 'Name 5 JEE Main quantities that are dimensionless ($[M^0L^0T^0]$), including 2 that STILL have SI units.',
    back: '**Dimensionless WITH units**: Plane angle ($\\text{rad}$) & Solid angle ($\\text{sr}$).\n\n**Dimensionless WITHOUT units**: Strain, Refractive index ($n$), Dielectric constant ($K$), Relative permeability ($\\mu_r$), Reynolds number ($R_e$), Quality factor ($Q$), Power factor ($\\cos\\phi$).'
  },

  // =========================================================================
  // DECK 2: MOST-ASKED JEE CONSTANTS & VALUES (22 cards)
  // =========================================================================
  {
    id: 'ess-con-01',
    chapterId: '__ESS_CONSTANTS__',
    subject: 'physics',
    chapter: 'Most-Asked JEE Constants & Values',
    tag: 'Shortcut',
    front: 'Fastest value of $hc$ for photon energy calculations ($\\text{eV}\\cdot\\text{\\AA}$ and $\\text{eV}\\cdot\\text{nm}$)?',
    back: '$hc = 12400\\text{ eV}\\cdot\\text{\\AA} = 1240\\text{ eV}\\cdot\\text{nm}$\n(Exact: $12420\\text{ eV}\\cdot\\text{\\AA} = 1.986\\times 10^{-25}\\text{ J}\\cdot\\text{m}$)\n\nUse: $E(\\text{eV}) = \\frac{12400}{\\lambda(\\text{\\AA})}$.'
  },
  {
    id: 'ess-con-02',
    chapterId: '__ESS_CONSTANTS__',
    subject: 'physics',
    chapter: 'Most-Asked JEE Constants & Values',
    tag: 'Formula',
    front: 'Rydberg Constant $R_H$ and the instant value of $1/R_H$ (Lyman series limit)?',
    back: '$R_H = 1.097\\times 10^7\\text{ m}^{-1} = 109677\\text{ cm}^{-1}$\n\n$\\frac{1}{R_H} = 911.6\\text{ \\AA} \\approx 912\\text{ \\AA}$\n\nShortcut: Shortest Lyman wavelength $= 912\\text{ \\AA}$; First Lyman ($2\\to 1$) $= \\frac{4}{3}(912) = 1216\\text{ \\AA}$.'
  },
  {
    id: 'ess-con-03',
    chapterId: '__ESS_CONSTANTS__',
    subject: 'physics',
    chapter: 'Most-Asked JEE Constants & Values',
    tag: 'Formula',
    front: 'Bohr Radius $a_0$ (in $\\text{\\AA}$ and $\\text{pm}$) and general orbit radius $r_n$?',
    back: '$a_0 = 0.529\\text{ \\AA} = 52.9\\text{ pm} = 0.529\\times 10^{-10}\\text{ m}$\n\nGeneral H-like species: $r_n = 0.529\\,\\frac{n^2}{Z}\\text{ \\AA}$.'
  },
  {
    id: 'ess-con-04',
    chapterId: '__ESS_CONSTANTS__',
    subject: 'physics',
    chapter: 'Most-Asked JEE Constants & Values',
    tag: 'Formula',
    front: 'Ground-state & excited energy levels $E_1, E_2, E_3, E_4$ of the Hydrogen atom (in $\\text{eV}$)?',
    back: '$E_n = -13.6\\,\\frac{Z^2}{n^2}\\text{ eV}$\n\nFor H ($Z = 1$):\n• $E_1 = -13.6\\text{ eV}$  |  $E_2 = -3.4\\text{ eV}$\n• $E_3 = -1.51\\text{ eV}$ |  $E_4 = -0.85\\text{ eV}$\n\nKey gaps: $2\\to 1 = 10.2\\text{ eV}$, $3\\to 1 = 12.09\\text{ eV}$, $3\\to 2 = 1.89\\text{ eV}$.'
  },
  {
    id: 'ess-con-05',
    chapterId: '__ESS_CONSTANTS__',
    subject: 'physics',
    chapter: 'Most-Asked JEE Constants & Values',
    tag: 'Formula',
    front: 'Speed of an electron in the 1st Bohr orbit of Hydrogen ($v_1$) in terms of $c$ and in $\\text{m/s}$?',
    back: '$v_1 = \\frac{c}{137} = 2.18\\times 10^6\\text{ m/s}$\n\nGeneral H-like species: $v_n = 2.18\\times 10^6\\,\\frac{Z}{n}\\text{ m/s}$.'
  },
  {
    id: 'ess-con-06',
    chapterId: '__ESS_CONSTANTS__',
    subject: 'physics',
    chapter: 'Most-Asked JEE Constants & Values',
    tag: 'Formula',
    front: 'Faraday Constant $F$ (charge of 1 mole of electrons)?',
    back: '$F = N_A \\cdot e = 96485 \\approx 96500\\text{ C}\\cdot\\text{mol}^{-1}$\n\nElectrolysis shortcut: $w = \\frac{E \\cdot I \\cdot t}{96500}$ where $E = \\frac{\\text{Molar Mass}}{n\\text{-factor}}$.'
  },
  {
    id: 'ess-con-07',
    chapterId: '__ESS_CONSTANTS__',
    subject: 'physics',
    chapter: 'Most-Asked JEE Constants & Values',
    tag: 'Formula',
    front: 'Value of the Nernst factor $\\frac{2.303 RT}{F}$ and $\\frac{RT}{F}$ at $298\\text{ K}$ ($25^\\circ\\text{C}$)?',
    back: '• $\\frac{2.303 RT}{F} = 0.0591\\text{ V}$ (JEE often gives $0.059\\text{ V}$ or $0.06\\text{ V}$)\n• $\\frac{RT}{F} = 0.0257\\text{ V}$\n\nNernst: $E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{0.0591}{n}\\log Q$.'
  },
  {
    id: 'ess-con-08',
    chapterId: '__ESS_CONSTANTS__',
    subject: 'physics',
    chapter: 'Most-Asked JEE Constants & Values',
    tag: 'Formula',
    front: 'Universal Gas Constant $R$ in ALL 3 JEE units (J, L·atm, cal) + fast fraction approximations?',
    back: '• $R = 8.314\\text{ J mol}^{-1}\\text{K}^{-1} \\approx \\frac{25}{3}$\n• $R = 0.0821\\text{ L}\\cdot\\text{atm mol}^{-1}\\text{K}^{-1} \\approx \\frac{1}{12}$\n• $R = 1.987 \\approx 2\\text{ cal mol}^{-1}\\text{K}^{-1}$\n(Also $0.0831\\text{ L}\\cdot\\text{bar mol}^{-1}\\text{K}^{-1}$.)'
  },
  {
    id: 'ess-con-09',
    chapterId: '__ESS_CONSTANTS__',
    subject: 'physics',
    chapter: 'Most-Asked JEE Constants & Values',
    tag: 'NCERT Fact',
    front: 'Avogadro\'s Constant $N_A$ and Ideal Gas Molar Volume at Old STP vs IUPAC STP?',
    back: '• $N_A = 6.022\\times 10^{23}\\text{ mol}^{-1}$\n• **Old STP** ($0^\\circ\\text{C}, 1\\text{ atm}$): $V_m = 22.4\\text{ L}$\n• **IUPAC STP** ($0^\\circ\\text{C}, 1\\text{ bar}$): $V_m = 22.7\\text{ L}$.'
  },
  {
    id: 'ess-con-10',
    chapterId: '__ESS_CONSTANTS__',
    subject: 'physics',
    chapter: 'Most-Asked JEE Constants & Values',
    tag: 'Formula',
    front: 'Boltzmann Constant $k_B$ (in $\\text{J/K}$ and $\\text{eV/K}$) and thermal energy $k_B T$ at $300\\text{ K}$?',
    back: '$k_B = \\frac{R}{N_A} = 1.38\\times 10^{-23}\\text{ J}\\cdot\\text{K}^{-1} = 8.617\\times 10^{-5}\\text{ eV}\\cdot\\text{K}^{-1}$\n\nAt room temp ($300\\text{ K}$): $k_B T \\approx 0.0259\\text{ eV} \\approx \\frac{1}{40}\\text{ eV}$.'
  },
  {
    id: 'ess-con-11',
    chapterId: '__ESS_CONSTANTS__',
    subject: 'physics',
    chapter: 'Most-Asked JEE Constants & Values',
    tag: 'Formula',
    front: 'Mass & Energy Equivalent of $1\\text{ amu}$ ($1\\text{ u}$) and Electron Rest Energy $m_e c^2$?',
    back: '• $1\\text{ amu} = 1.6605\\times 10^{-27}\\text{ kg} = 1.66\\times 10^{-24}\\text{ g}$\n• **Energy equivalent**: $1\\text{ amu} \\times c^2 = 931.5\\text{ MeV}$\n• **Electron rest energy**: $m_e c^2 = 0.511\\text{ MeV}$ ($2m_e c^2 = 1.022\\text{ MeV}$ for pair production!).'
  },
  {
    id: 'ess-con-12',
    chapterId: '__ESS_CONSTANTS__',
    subject: 'physics',
    chapter: 'Most-Asked JEE Constants & Values',
    tag: 'Formula',
    front: 'Electrostatic Constant $k_e = \\frac{1}{4\\pi\\varepsilon_0}$ and Permittivity of Free Space $\\varepsilon_0$?',
    back: '• $k_e = \\frac{1}{4\\pi\\varepsilon_0} = 8.99\\times 10^9 \\approx 9\\times 10^9\\text{ N}\\cdot\\text{m}^2\\text{C}^{-2}$\n• $\\varepsilon_0 = 8.854\\times 10^{-12}\\text{ C}^2\\text{N}^{-1}\\text{m}^{-2}$ ($\\text{F}\\cdot\\text{m}^{-1}$).'
  },
  {
    id: 'ess-con-13',
    chapterId: '__ESS_CONSTANTS__',
    subject: 'physics',
    chapter: 'Most-Asked JEE Constants & Values',
    tag: 'Formula',
    front: 'Permeability of Free Space $\\mu_0$ and $\\frac{\\mu_0}{4\\pi}$?',
    back: '• $\\mu_0 = 4\\pi\\times 10^{-7}\\text{ T}\\cdot\\text{m}\\cdot\\text{A}^{-1} \\approx 1.257\\times 10^{-6}\\text{ H}\\cdot\\text{m}^{-1}$\n• $\\frac{\\mu_0}{4\\pi} = 10^{-7}\\text{ T}\\cdot\\text{m}\\cdot\\text{A}^{-1}$.'
  },
  {
    id: 'ess-con-14',
    chapterId: '__ESS_CONSTANTS__',
    subject: 'physics',
    chapter: 'Most-Asked JEE Constants & Values',
    tag: 'Formula',
    front: 'Planck\'s Constant $h$ (in $\\text{J}\\cdot\\text{s}$ and $\\text{eV}\\cdot\\text{s}$) and Reduced Planck\'s Constant $\\hbar = h/2\\pi$?',
    back: '• $h = 6.626\\times 10^{-34}\\text{ J}\\cdot\\text{s} = 4.136\\times 10^{-15}\\text{ eV}\\cdot\\text{s}$\n• $\\hbar = \\frac{h}{2\\pi} = 1.055\\times 10^{-34}\\text{ J}\\cdot\\text{s}$.'
  },
  {
    id: 'ess-con-15',
    chapterId: '__ESS_CONSTANTS__',
    subject: 'physics',
    chapter: 'Most-Asked JEE Constants & Values',
    tag: 'Formula',
    front: 'Fundamental Electron & Proton Constants ($e, m_e, m_p, e/m_e$)?',
    back: '• $e = 1.602\\times 10^{-19}\\text{ C}$\n• $m_e = 9.11\\times 10^{-31}\\text{ kg}$\n• $m_p = 1.673\\times 10^{-27}\\text{ kg} \\approx 1836\\,m_e$\n• Specific charge of electron: $\\frac{e}{m_e} = 1.76\\times 10^{11}\\text{ C}\\cdot\\text{kg}^{-1}$.'
  },
  {
    id: 'ess-con-16',
    chapterId: '__ESS_CONSTANTS__',
    subject: 'physics',
    chapter: 'Most-Asked JEE Constants & Values',
    tag: 'Formula',
    front: 'Exact numerical values of $G$, Stefan\'s constant $\\sigma$, and Wien\'s constant $b$?',
    back: '• $G = 6.67\\times 10^{-11}\\text{ N}\\cdot\\text{m}^2\\text{kg}^{-2}$\n• $\\sigma = 5.67\\times 10^{-8}\\text{ W}\\cdot\\text{m}^{-2}\\text{K}^{-4}$\n• $b = 2.898\\times 10^{-3}\\text{ m}\\cdot\\text{K} \\approx 2.9\\times 10^{-3}\\text{ m}\\cdot\\text{K}$.'
  },
  {
    id: 'ess-con-17',
    chapterId: '__ESS_CONSTANTS__',
    subject: 'physics',
    chapter: 'Most-Asked JEE Constants & Values',
    tag: 'Shortcut',
    front: 'de Broglie wavelength shortcuts for electron, proton & $\\alpha$-particle accelerated through $V$ volts, plus nuclear radius constant $R_0$?',
    back: '• $\\lambda_e = \\frac{12.27}{\\sqrt{V}}\\text{ \\AA}$  |  $\\lambda_p = \\frac{0.286}{\\sqrt{V}}\\text{ \\AA}$  |  $\\lambda_\\alpha = \\frac{0.101}{\\sqrt{V}}\\text{ \\AA}$\n• Nuclear radius: $R = R_0 A^{1/3}$ with $R_0 \\approx 1.2\\text{ fm} = 1.2\\times 10^{-15}\\text{ m}$.'
  },
  {
    id: 'ess-con-18',
    chapterId: '__ESS_CONSTANTS__',
    subject: 'physics',
    chapter: 'Most-Asked JEE Constants & Values',
    tag: 'Formula',
    front: 'Speed of Light $c$, $1\\text{ eV}$ in Joules, and Bohr Magneton $\\mu_B$?',
    back: '• $c = 3\\times 10^8\\text{ m/s}$ ($2.998\\times 10^8\\text{ m/s}$)\n• $1\\text{ eV} = 1.6\\times 10^{-19}\\text{ J}$\n• **Bohr Magneton**: $\\mu_B = \\frac{eh}{4\\pi m_e} = 9.27\\times 10^{-24}\\text{ A}\\cdot\\text{m}^2$ ($\\text{J}\\cdot\\text{T}^{-1}$).'
  },
  {
    id: 'ess-con-19',
    chapterId: '__ESS_CONSTANTS__',
    subject: 'physics',
    chapter: 'Most-Asked JEE Constants & Values',
    tag: 'Shortcut',
    front: 'Must-memorize Natural Logarithm values ($\\ln 2, \\ln 3, \\ln 5, \\ln 10$) for Kinetics & Radioactivity?',
    back: '• $\\ln 2 = 0.693$\n• $\\ln 3 = 1.099 \\approx 1.10$\n• $\\ln 5 = 1.609$\n• $\\ln 10 = 2.303$\n\nConversion: $\\ln x = 2.303\\log_{10} x$.'
  },
  {
    id: 'ess-con-20',
    chapterId: '__ESS_CONSTANTS__',
    subject: 'physics',
    chapter: 'Most-Asked JEE Constants & Values',
    tag: 'Shortcut',
    front: 'Must-memorize Base-10 Logs ($\\log 2, \\log 3, \\log 5, \\log 7$) for pH & Nernst numericals?',
    back: '• $\\log 2 = 0.301$\n• $\\log 3 = 0.477$\n• $\\log 5 = 0.699$ ($1 - \\log 2$)\n• $\\log 7 = 0.845$\n\nInstant derivatives: $\\log 4 = 0.602, \\; \\log 6 = 0.778, \\; \\log 8 = 0.903, \\; \\log 9 = 0.954$.'
  },
  {
    id: 'ess-con-21',
    chapterId: '__ESS_CONSTANTS__',
    subject: 'physics',
    chapter: 'Most-Asked JEE Constants & Values',
    tag: 'Shortcut',
    front: 'High-speed numerical shortcuts: $\\pi^2$, $\\sqrt{2}$, $\\sqrt{3}$, $\\sqrt{5}$, $e$, and $1/e$?',
    back: '• $\\pi^2 = 9.87 \\approx g$ (that\'s why a seconds pendulum $T = 2\\text{ s}$ has $L = \\frac{g}{\\pi^2} \\approx 1\\text{ m}$!)\n• $\\sqrt{2} = 1.414$, $\\sqrt{3} = 1.732$, $\\sqrt{5} = 2.236$\n• $e = 2.718$, $\\frac{1}{e} = 0.368$ (RC/LR decay left after $1\\tau$: $37\\%$; charged: $63\\%$).'
  },
  {
    id: 'ess-con-22',
    chapterId: '__ESS_CONSTANTS__',
    subject: 'physics',
    chapter: 'Most-Asked JEE Constants & Values',
    tag: 'NCERT Fact',
    front: 'Calorie-Joule, Pressure ($1\\text{ atm}$), and Water Cryoscopic/Ebullioscopic constants ($K_f, K_b$)?',
    back: '• $1\\text{ cal} = 4.184 \\approx 4.2\\text{ J}$\n• $1\\text{ atm} = 1.013\\times 10^5\\text{ Pa} = 1.013\\text{ bar} = 760\\text{ mm Hg (torr)}$\n• Water: $K_b = 0.52\\text{ K}\\cdot\\text{kg mol}^{-1}$, $K_f = 1.86\\text{ K}\\cdot\\text{kg mol}^{-1}$.'
  },

  // =========================================================================
  // DECK 3: NCERT COLOURS, TESTS & EXCEPTIONS (28 cards)
  // =========================================================================
  {
    id: 'ess-chem-01',
    chapterId: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    chapter: 'NCERT Colours, Tests & Exceptions',
    tag: 'NCERT Fact',
    front: 'NCERT Aqueous Colours of $3d$ Ions ($d^0$ to $d^5$): $\\text{Sc}^{3+}/\\text{Ti}^{4+}$, $\\text{Ti}^{3+}$, $\\text{V}^{4+}$, $\\text{V}^{3+}$, $\\text{V}^{2+}$, $\\text{Cr}^{3+}$, $\\text{Mn}^{3+}$, $\\text{Cr}^{2+}$, $\\text{Mn}^{2+}$, $\\text{Fe}^{3+}$?',
    back: '• $d^0$ ($\\text{Sc}^{3+}, \\text{Ti}^{4+}$): **Colourless**\n• $d^1$ ($\\text{Ti}^{3+}$): **Purple**  |  $d^1$ ($\\text{V}^{4+}$): **Blue**\n• $d^2$ ($\\text{V}^{3+}$): **Green**  |  $d^3$ ($\\text{V}^{2+}, \\text{Cr}^{3+}$): **Violet**\n• $d^4$ ($\\text{Mn}^{3+}$): **Violet**  |  $d^4$ ($\\text{Cr}^{2+}$): **Blue**\n• $d^5$ ($\\text{Mn}^{2+}$): **Pink**  |  $d^5$ ($\\text{Fe}^{3+}$): **Yellow**'
  },
  {
    id: 'ess-chem-02',
    chapterId: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    chapter: 'NCERT Colours, Tests & Exceptions',
    tag: 'NCERT Fact',
    front: 'NCERT Aqueous Colours of $3d$ Ions ($d^6$ to $d^{10}$): $\\text{Fe}^{2+}$, $\\text{Co}^{2+}$, $\\text{Ni}^{2+}$, $\\text{Cu}^{2+}$, $\\text{Cu}^+/\\text{Zn}^{2+}$?',
    back: '• $d^6$ ($\\text{Fe}^{2+}$): **Green**\n• $d^7$ ($\\text{Co}^{2+}$): **Pink**\n• $d^8$ ($\\text{Ni}^{2+}$): **Green**\n• $d^9$ ($\\text{Cu}^{2+}$): **Blue**\n• $d^{10}$ ($\\text{Cu}^+, \\text{Zn}^{2+}$): **Colourless** (no $d\\text{-}d$ transition possible).'
  },
  {
    id: 'ess-chem-03',
    chapterId: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    chapter: 'NCERT Colours, Tests & Exceptions',
    tag: 'Trap',
    front: 'Why are $\\text{MnO}_4^-$ (purple), $\\text{CrO}_4^{2-}$ (yellow), and $\\text{Cr}_2\\text{O}_7^{2-}$ (orange) intensely coloured despite having $d^0$ configuration?',
    back: 'Due to **LMCT (Ligand-to-Metal Charge Transfer)** from filled oxygen $2p$ orbitals to empty metal $3d$ orbitals — NOT $d\\text{-}d$ transitions!\n\nNote: $\\text{MnO}_4^{2-}$ ($d^1$, dark green) is paramagnetic, whereas $\\text{MnO}_4^-$ ($d^0$) is diamagnetic.'
  },
  {
    id: 'ess-chem-04',
    chapterId: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    chapter: 'NCERT Colours, Tests & Exceptions',
    tag: 'Formula',
    front: '$\\text{KMnO}_4$ redox products & $n$-factors in Acidic, Neutral/Faint Alkaline, and Strong Alkaline media (plus the $\\text{I}^-$ trap)?',
    back: '• **Acidic**: $\\text{MnO}_4^- \\to \\text{Mn}^{2+}$ (**$n = 5$**) — oxidizes $\\text{I}^- \\to \\text{I}_2$\n• **Neutral / Faint alkaline**: $\\text{MnO}_4^- \\to \\text{MnO}_2$ (**$n = 3$**) — oxidizes $\\text{I}^- \\to \\text{IO}_3^-$ (iodate!)\n• **Strong alkaline**: $\\text{MnO}_4^- \\to \\text{MnO}_4^{2-}$ (**$n = 1$**, dark green).'
  },
  {
    id: 'ess-chem-05',
    chapterId: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    chapter: 'NCERT Colours, Tests & Exceptions',
    tag: 'Formula',
    front: '$\\text{K}_2\\text{Cr}_2\\text{O}_7$ redox $n$-factor in acidic medium & Chromate-Dichromate pH shift?',
    back: '• **Acidic reduction**: $\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6e^- \\to 2\\text{Cr}^{3+} \\text{ (green)} + 7\\text{H}_2\\text{O}$ (**$n = 6$**)\n• **pH Shift**:\n  - Base ($\\text{OH}^-$, high pH): $\\text{Cr}_2\\text{O}_7^{2-} \\text{ (orange)} \\to \\text{CrO}_4^{2-} \\text{ (yellow)}$\n  - Acid ($\\text{H}^+$, low pH): $\\text{CrO}_4^{2-} \\text{ (yellow)} \\to \\text{Cr}_2\\text{O}_7^{2-} \\text{ (orange)}$.'
  },
  {
    id: 'ess-chem-06',
    chapterId: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    chapter: 'NCERT Colours, Tests & Exceptions',
    tag: 'NCERT Fact',
    front: 'Salt Analysis Cation Group Reagents (Groups I through V)?',
    back: '• **Group I** ($\\text{Pb}^{2+}, \\text{Ag}^+, \\text{Hg}_2^{2+}$): dil. $\\text{HCl}$\n• **Group II** ($\\text{Pb}^{2+}, \\text{Cu}^{2+}, \\text{Cd}^{2+}, \\text{Bi}^{3+}, \\text{As}^{3+}$): $\\text{H}_2\\text{S}$ in dil. $\\text{HCl}$\n• **Group III** ($\\text{Fe}^{3+}, \\text{Al}^{3+}, \\text{Cr}^{3+}$): $\\text{NH}_4\\text{OH}$ in presence of $\\text{NH}_4\\text{Cl}$\n• **Group IV** ($\\text{Zn}^{2+}, \\text{Mn}^{2+}, \\text{Co}^{2+}, \\text{Ni}^{2+}$): $\\text{H}_2\\text{S}$ in $\\text{NH}_4\\text{OH}$\n• **Group V** ($\\text{Ba}^{2+}, \\text{Sr}^{2+}, \\text{Ca}^{2+}$): $(\\text{NH}_4)_2\\text{CO}_3$ in $\\text{NH}_4\\text{OH}/\\text{NH}_4\\text{Cl}$.'
  },
  {
    id: 'ess-chem-07',
    chapterId: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    chapter: 'NCERT Colours, Tests & Exceptions',
    tag: 'NCERT Fact',
    front: 'Key Salt Analysis Precipitate Colours (Sulphides, Hydroxides & Silver Halides)?',
    back: '• **Black sulphides**: $\\text{PbS, CuS, HgS, Bi}_2\\text{S}_3, \\text{CoS, NiS}$\n• **Yellow sulphides**: $\\text{CdS, As}_2\\text{S}_3$ | **Orange**: $\\text{Sb}_2\\text{S}_3$ | **White**: $\\text{ZnS}$ | **Buff/Pink**: $\\text{MnS}$\n• **Hydroxides**: $\\text{Fe(OH)}_3$ (reddish-brown), $\\text{Al(OH)}_3$ (white gelatinous), $\\text{Cr(OH)}_3$ (green)\n• **Silver halides**: $\\text{AgCl}$ (white, sol. in $\\text{NH}_4\\text{OH}$), $\\text{AgBr}$ (pale yellow, sparingly sol.), $\\text{AgI}$ (yellow, insol.).'
  },
  {
    id: 'ess-chem-08',
    chapterId: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    chapter: 'NCERT Colours, Tests & Exceptions',
    tag: 'NCERT Fact',
    front: 'NCERT Flame Test Colours for Alkali, Alkaline Earth Metals & $\\text{Cu}^{2+}$ (and which two metals give NO colour)?',
    back: '• **Group 1**: $\\text{Li}$ (crimson red), $\\text{Na}$ (golden yellow), $\\text{K}$ (violet/lilac), $\\text{Rb}$ (red-violet), $\\text{Cs}$ (blue)\n• **Group 2**: $\\text{Ca}$ (brick red), $\\text{Sr}$ (crimson red), $\\text{Ba}$ (apple green)\n• **$\\text{Cu}^{2+}$**: bluish-green\n• **Trap**: $\\text{Be}$ and $\\text{Mg}$ give **NO** flame colour (very high ionization enthalpy!).'
  },
  {
    id: 'ess-chem-09',
    chapterId: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    chapter: 'NCERT Colours, Tests & Exceptions',
    tag: 'Test',
    front: 'Brown Ring Test for Nitrate ($\\text{NO}_3^-$): reagent, formula of brown complex, oxidation state of Fe & magnetic moment?',
    back: 'Reagents: Freshly prepared $\\text{FeSO}_4$ + conc. $\\text{H}_2\\text{SO}_4$ along test-tube wall.\n\nComplex: $[\\text{Fe(H}_2\\text{O)}_5\\text{NO}]^{2+}$\n• **Fe oxidation state**: **$+1$** ($3d^7$, NO is $\\text{NO}^+$)\n• **Unpaired $e^-$**: $n = 3 \\implies \\mu = \\sqrt{15} = 3.87\\text{ BM}$.'
  },
  {
    id: 'ess-chem-10',
    chapterId: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    chapter: 'NCERT Colours, Tests & Exceptions',
    tag: 'Test',
    front: 'Chromyl Chloride Test for $\\text{Cl}^-$: gas evolved, confirmatory ppt, and 4 chlorides that FAIL this test?',
    back: 'Solid chloride + $\\text{K}_2\\text{Cr}_2\\text{O}_7$ + conc. $\\text{H}_2\\text{SO}_4 \\xrightarrow{\\Delta} \\text{CrO}_2\\text{Cl}_2\\uparrow$ (orange-red vapours).\n\nPass into $\\text{NaOH} \\to \\text{Na}_2\\text{CrO}_4$ (yellow) $\\xrightarrow{\\text{AcOH} + \\text{Pb(OAc)}_2} \\text{PbCrO}_4\\downarrow$ (yellow ppt).\n\n**FAILS** for covalent chlorides: $\\text{AgCl}, \\text{Hg}_2\\text{Cl}_2, \\text{PbCl}_2, \\text{SnCl}_2$ (and $\\text{Br}^-, \\text{I}^-$ do not form chromyl halides).'
  },
  {
    id: 'ess-chem-11',
    chapterId: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    chapter: 'NCERT Colours, Tests & Exceptions',
    tag: 'Test',
    front: 'Nessler\'s Reagent Test: formula of reagent, ion detected, and precipitate formed?',
    back: '• **Reagent**: Alkaline $\\text{K}_2[\\text{HgI}_4]$ (in $\\text{KOH}$ / $\\text{NaOH}$)\n• **Detects**: $\\text{NH}_4^+$ ion (or $\\text{NH}_3$ gas, Group 0 cation)\n• **Result**: Reddish-brown precipitate of **iodide of Millon\'s base** ($\\text{NH}_2\\text{-Hg-O-Hg-I}$).'
  },
  {
    id: 'ess-chem-12',
    chapterId: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    chapter: 'NCERT Colours, Tests & Exceptions',
    tag: 'Test',
    front: 'Lassaigne\'s Test (Sodium Fusion Extract): colours & complexes for N, S, and N+S together (plus the classic exception)?',
    back: '• **Nitrogen**: Prussian blue $\\text{Fe}_4[\\text{Fe(CN)}_6]_3$\n• **Sulphur**: Violet $[\\text{Fe(CN)}_5\\text{NOS}]^{4-}$ (with sodium nitroprusside) or black $\\text{PbS}$\n• **N + S together**: Blood-red $[\\text{Fe(SCN)}]^{2+}$\n• **Exception**: Hydrazine ($\\text{NH}_2\\text{NH}_2$) & diazonium salts (lose $\\text{N}_2$ on heating) fail N test!'
  },
  {
    id: 'ess-chem-13',
    chapterId: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    chapter: 'NCERT Colours, Tests & Exceptions',
    tag: 'Test',
    front: 'Tollens\' Test (Silver Mirror): reagent, what gives positive, and key JEE traps?',
    back: '• **Reagent**: Ammoniacal $\\text{AgNO}_3$, i.e. $[\\text{Ag(NH}_3)_2]^+\\text{OH}^-$\n• **Positive**: ALL aldehydes (both aliphatic & aromatic like benzaldehyde), **$\\text{HCOOH}$**, $\\alpha$-hydroxy ketones (e.g. fructose!), hemiacetals & reducing sugars.\n• **Negative**: Simple ketones & non-reducing sucrose.'
  },
  {
    id: 'ess-chem-14',
    chapterId: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    chapter: 'NCERT Colours, Tests & Exceptions',
    tag: 'Test',
    front: 'Fehling\'s Test: composition, positive observation, and the #1 aromatic trap?',
    back: '• **Fehling A**: aq. $\\text{CuSO}_4$  |  **Fehling B**: alkaline sodium potassium tartrate (Rochelle salt)\n• **Positive**: Reddish-brown precipitate of $\\text{Cu}_2\\text{O}$\n• **Trap**: Positive ONLY for **aliphatic aldehydes** (and $\\text{HCOOH}$ / reducing sugars); **NEGATIVE for benzaldehyde** (aromatic aldehydes)!'
  },
  {
    id: 'ess-chem-15',
    chapterId: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    chapter: 'NCERT Colours, Tests & Exceptions',
    tag: 'Test',
    front: 'Lucas Test for $1^\\circ, 2^\\circ, 3^\\circ$ Alcohols: reagent, mechanism, timings & exception?',
    back: '• **Reagent**: $\\text{conc. HCl} + \\text{anhydrous ZnCl}_2$ ($S_N1$ via carbocation stability)\n• **$3^\\circ$ alcohol**: Immediate turbidity\n• **$2^\\circ$ alcohol**: Turbidity in ~5 minutes\n• **$1^\\circ$ alcohol**: No turbidity at room temperature (only on heating)\n• **Trap**: Allylic & benzylic $1^\\circ$ alcohols ALSO give immediate turbidity!'
  },
  {
    id: 'ess-chem-16',
    chapterId: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    chapter: 'NCERT Colours, Tests & Exceptions',
    tag: 'Test',
    front: 'Iodoform Test ($\\text{I}_2 + \\text{NaOH}$): structural requirement, product colour, and 3 non-giving traps?',
    back: '• **Requirement**: $\\text{CH}_3\\text{-CO}-$ or $\\text{CH}_3\\text{-CH(OH)}-$ group $\\to$ yellow ppt of $\\text{CHI}_3$\n• **Positive**: Ethanal ($\\text{CH}_3\\text{CHO}$), ethanol, methyl ketones, 2-alkanols\n• **Traps (NEGATIVE)**: $\\text{CH}_3\\text{COOH}$, esters ($\\text{CH}_3\\text{COOR}$), amides ($\\text{CH}_3\\text{CONH}_2$), and $1^\\circ$ alcohols other than ethanol!'
  },
  {
    id: 'ess-chem-17',
    chapterId: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    chapter: 'NCERT Colours, Tests & Exceptions',
    tag: 'Test',
    front: 'Hinsberg Test for distinguishing $1^\\circ, 2^\\circ, 3^\\circ$ Amines?',
    back: 'Reagent: Benzenesulphonyl chloride ($\\text{C}_6\\text{H}_5\\text{SO}_2\\text{Cl}$).\n\n• **$1^\\circ$ amine**: Forms $N$-alkylbenzenesulphonamide (has acidic $\\text{N-H}$) $\\implies$ **SOLUBLE in aq. $\\text{KOH}$**\n• **$2^\\circ$ amine**: Forms $N,N$-dialkylsulphonamide (no $\\text{N-H}$) $\\implies$ **INSOLUBLE in aq. $\\text{KOH}$**\n• **$3^\\circ$ amine**: **No reaction**.'
  },
  {
    id: 'ess-chem-18',
    chapterId: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    chapter: 'NCERT Colours, Tests & Exceptions',
    tag: 'Test',
    front: 'Victor Meyer Test for $1^\\circ, 2^\\circ, 3^\\circ$ Alcohols: reagent sequence & "RBC" colour result?',
    back: 'Sequence: $\\text{Red P + I}_2 \\to \\text{AgNO}_2 \\to \\text{HNO}_2 \\to \\text{aq. NaOH}$.\n\nMnemonic **R-B-C**:\n• **$1^\\circ$ alcohol**: **Red** (blood-red sodium salt of nitrolic acid)\n• **$2^\\circ$ alcohol**: **Blue** (pseudonitrol)\n• **$3^\\circ$ alcohol**: **Colourless** (no $\\alpha$-H on nitroalkane).'
  },
  {
    id: 'ess-chem-19',
    chapterId: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    chapter: 'NCERT Colours, Tests & Exceptions',
    tag: 'Test',
    front: 'Quick distinguishing tests for Phenol vs Carboxylic Acid vs Alcohol?',
    back: '• **Neutral $\\text{FeCl}_3$**: Phenol (and enols) give **violet/purple** colour; alcohols/simple acids do not.\n• **$\\text{Br}_2 / \\text{H}_2\\text{O}$**: Phenol gives **white ppt** (2,4,6-tribromophenol).\n• **aq. $\\text{NaHCO}_3$**: Carboxylic acids & picric acid give brisk $\\text{CO}_2$ effervescence; simple phenol does **NOT**!'
  },
  {
    id: 'ess-chem-20',
    chapterId: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    chapter: 'NCERT Colours, Tests & Exceptions',
    tag: 'Exception',
    front: 'NCERT Anomalous Ionization Enthalpy orders ($\\text{IE}_1$ in Period 2 & 3, plus $\\text{IE}_2$ reversals)?',
    back: '• **$\\text{IE}_1$**: $\\text{Be} > \\text{B}$, $\\text{N} > \\text{O}$, $\\text{Mg} > \\text{Al}$, $\\text{P} > \\text{S}$ (full $ns^2$ & half-filled $np^3$ stability)\n• **$\\text{IE}_2$ reversals**: $\\text{O} > \\text{N}$ ($\\text{O}^+$ is $2p^3$), $\\text{B} > \\text{Be}$, $\\text{Cu} > \\text{Zn}$ ($\\text{Cu}^+$ is $3d^{10}$), $\\text{Cr} > \\text{Mn}$ ($\\text{Cr}^+$ is $3d^5$).'
  },
  {
    id: 'ess-chem-21',
    chapterId: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    chapter: 'NCERT Colours, Tests & Exceptions',
    tag: 'Exception',
    front: 'NCERT Electron Gain Enthalpy ($|\\Delta_{eg}H|$) exact orders for Group 17 & Group 16?',
    back: '• **Group 17**: $\\text{Cl} > \\text{F} > \\text{Br} > \\text{I}$ (Chlorine has the most negative $\\Delta_{eg}H$ in the entire periodic table!)\n• **Group 16**: $\\text{S} > \\text{Se} > \\text{Te} > \\text{Po} > \\text{O}$ (Oxygen is **LOWEST** in Group 16 due to intense $2p$ inter-electronic repulsion!).'
  },
  {
    id: 'ess-chem-22',
    chapterId: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    chapter: 'NCERT Colours, Tests & Exceptions',
    tag: 'Exception',
    front: 'Major Atomic Radius exceptions: Group 13 & Lanthanoid Contraction pairs?',
    back: '• **Group 13**: $\\text{B} < \\text{Ga} < \\text{Al} < \\text{In} < \\text{Tl}$ ($\\text{Ga} < \\text{Al}$ due to poor $3d^{10}$ shielding!)\n• **Lanthanoid Contraction** ($4f$ poor shielding): $4d$ & $5d$ pairs have nearly identical radii — $\\text{Zr} \\approx \\text{Hf}$, $\\text{Nb} \\approx \\text{Ta}$, $\\text{Mo} \\approx \\text{W}$.'
  },
  {
    id: 'ess-chem-23',
    chapterId: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    chapter: 'NCERT Colours, Tests & Exceptions',
    tag: 'NCERT Fact',
    front: 'Complete NCERT classification of Neutral, Amphoteric, and Acidic $d$-block Oxides?',
    back: '• **Neutral** (only 3): $\\text{CO}, \\text{NO}, \\text{N}_2\\text{O}$\n• **Amphoteric**: $\\text{Al}_2\\text{O}_3, \\text{ZnO}, \\text{BeO}, \\text{PbO}, \\text{PbO}_2, \\text{SnO}, \\text{SnO}_2, \\text{Cr}_2\\text{O}_3, \\text{V}_2\\text{O}_5, \\text{As}_2\\text{O}_3, \\text{Sb}_2\\text{O}_3$\n• **Acidic $d$-block**: $\\text{Mn}_2\\text{O}_7, \\text{CrO}_3$ (high OS $\\implies$ acidic); **Basic**: $\\text{MnO}, \\text{CrO}, \\text{V}_2\\text{O}_3$.'
  },
  {
    id: 'ess-chem-24',
    chapterId: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    chapter: 'NCERT Colours, Tests & Exceptions',
    tag: 'Exception',
    front: 'Amine Basicity order in GAS phase vs AQUEOUS phase (Methyl `213` vs Ethyl `231`)?',
    back: '• **Gas Phase** (inductive only): Always $3^\\circ > 2^\\circ > 1^\\circ > \\text{NH}_3$\n• **Aqueous — Methyl ($\\text{R} = \\text{CH}_3$)**: $2^\\circ > 1^\\circ > 3^\\circ > \\text{NH}_3$ (**213**)\n• **Aqueous — Ethyl ($\\text{R} = \\text{C}_2\\text{H}_5$)**: $2^\\circ > 3^\\circ > 1^\\circ > \\text{NH}_3$ (**231**)\n\nReason: Combined balance of $+I$ effect, steric hindrance & H-bond solvation.'
  },
  {
    id: 'ess-chem-25',
    chapterId: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    chapter: 'NCERT Colours, Tests & Exceptions',
    tag: 'NCERT Fact',
    front: 'MOT Bond Order & Magnetic Nature of $\\text{B}_2, \\text{C}_2, \\text{N}_2, \\text{O}_2, \\text{O}_2^+, \\text{O}_2^-, \\text{O}_2^{2-}, \\text{NO}$?',
    back: '• $\\text{B}_2$ (10 $e^-$): BO $= 1$, **Paramagnetic** (2 unpaired in $\\pi$)\n• $\\text{C}_2$ (12 $e^-$): BO $= 2$, **Diamagnetic** (consists of **2 $\\pi$ bonds only**!)\n• $\\text{N}_2$ (14 $e^-$): BO $= 3$, **Diamagnetic** | $\\text{NO}$ (15 $e^-$): BO $= 2.5$, **Paramagnetic**\n• $\\text{O}_2^+$ ($2.5$, para) $>$ $\\text{O}_2$ ($2.0$, para) $>$ $\\text{O}_2^-$ ($1.5$, para) $>$ $\\text{O}_2^{2-}$ ($1.0$, **dia**).'
  },
  {
    id: 'ess-chem-26',
    chapterId: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    chapter: 'NCERT Colours, Tests & Exceptions',
    tag: 'Exception',
    front: 'NCERT Dipole Moment & Hydride Boiling Point exceptions (Groups 15, 16, 17)?',
    back: '• **Dipole Moment**: $\\mu(\\text{NH}_3) > \\mu(\\text{NF}_3)$ and $\\mu(\\text{CH}_3\\text{Cl}) > \\mu(\\text{CH}_3\\text{F})$\n• **Boiling Points**:\n  - Gr 17: $\\text{HF} > \\text{HI} > \\text{HBr} > \\text{HCl}$\n  - Gr 16: $\\text{H}_2\\text{O} > \\text{H}_2\\text{Te} > \\text{H}_2\\text{Se} > \\text{H}_2\\text{S}$\n  - Gr 15: $\\text{SbH}_3 > \\text{NH}_3 > \\text{AsH}_3 > \\text{PH}_3$ ($\\text{SbH}_3$ beats $\\text{NH}_3$!).'
  },
  {
    id: 'ess-chem-27',
    chapterId: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    chapter: 'NCERT Colours, Tests & Exceptions',
    tag: 'Exception',
    front: 'Top 3 $d$-block $E^\\circ$ & Coordination Spin Exceptions tested directly from NCERT?',
    back: '1. In $3d$ series, **ONLY $\\text{Cu}$** has positive $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0.34\\text{ V}$.\n2. $\\text{Cr}^{2+}$ is a strong **reducer** (goes to half-filled $t_{2g}^3$ $\\text{Cr}^{3+}$), while $\\text{Mn}^{3+}$ is a strong **oxidizer** (goes to $d^5$ $\\text{Mn}^{2+}$).\n3. $[\\text{Co(H}_2\\text{O)}_6]^{3+}$ and $[\\text{Co(ox)}_3]^{3-}$ are **LOW SPIN ($d^2sp^3$, diamagnetic)** even with weak-field oxygen donors!'
  },
  {
    id: 'ess-chem-28',
    chapterId: '__ESS_NCERT_CHEM__',
    subject: 'chemistry',
    chapter: 'NCERT Colours, Tests & Exceptions',
    tag: 'NCERT Fact',
    front: 'Carbylamine Test, Azo-Dye Coupling Colours & Top 2 Biomolecule Exceptions?',
    back: '• **Carbylamine** ($\\text{CHCl}_3/\\text{KOH}$): Foul isocyanide given **ONLY by $1^\\circ$ amines** (aliphatic & aromatic).\n• **Azo-Coupling** with $\\text{PhN}_2^+\\text{Cl}^-$: Phenol ($\\text{pH } 9\\text{–}10$) $\\to$ **orange dye**; Aniline ($\\text{pH } 4\\text{–}5$) $\\to$ **yellow dye**.\n• **Biomolecules**: ONLY non-reducing common disaccharide = **Sucrose**; ONLY optically inactive $\\alpha$-amino acid = **Glycine**.'
  }
];
