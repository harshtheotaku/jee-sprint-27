export const PHYSICS_FC_1 = [
  // ==================== 1. UNITS, DIMENSIONS & ERRORS (36 cards) ====================
  {
    id: 'phy-units-01',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'NCERT Fact',
    front: 'What are the 7 SI base quantities (with units) and 2 supplementary dimensionless units?',
    back: '7 SI Base: Length ($\\text{m}$), Mass ($\\text{kg}$), Time ($\\text{s}$), Electric Current ($\\text{A}$), Thermodynamic Temperature ($\\text{K}$), Amount of Substance ($\\text{mol}$), Luminous Intensity ($\\text{cd}$).\n\n2 Supplementary: Plane angle ($\\text{rad}$) and Solid angle ($\\text{sr}$).'
  },
  {
    id: 'phy-units-02',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'Formula',
    front: 'What are the dimensions and SI unit of the Universal Gravitational Constant $G$?',
    back: 'From $F = \\frac{Gm_1m_2}{r^2}$:\n$[G] = \\frac{[MLT^{-2}][L^2]}{[M^2]} = [M^{-1}L^3T^{-2}]$\n\nSI unit: $\\text{N}\\cdot\\text{m}^2\\text{kg}^{-2} = \\text{m}^3\\text{kg}^{-1}\\text{s}^{-2}$.'
  },
  {
    id: 'phy-units-03',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'Formula',
    front: 'What are the dimensions of Planck’s constant $h$, and which mechanics quantity shares the exact same dimensions?',
    back: 'From $E = h\\nu$: $[h] = \\frac{[ML^2T^{-2}]}{[T^{-1}]} = [ML^2T^{-1}]$ (SI unit: $\\text{J}\\cdot\\text{s}$).\n\nSame dimensions as Angular Momentum $L = mvr$ ($[ML^2T^{-1}]$) and Action.'
  },
  {
    id: 'phy-units-04',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'Formula',
    front: 'What are the dimensions and SI unit of permittivity of free space $\\varepsilon_0$?',
    back: 'From $F = \\frac{q_1q_2}{4\\pi\\varepsilon_0 r^2}$ and $[q] = [AT]$:\n$[\\varepsilon_0] = \\frac{[A^2T^2]}{[MLT^{-2}][L^2]} = [M^{-1}L^{-3}T^4A^2]$\n\nSI unit: $\\text{C}^2\\text{N}^{-1}\\text{m}^{-2}$ or $\\text{F}\\cdot\\text{m}^{-1}$.'
  },
  {
    id: 'phy-units-05',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'Formula',
    front: 'What are the dimensions and SI unit of permeability of free space $\\mu_0$?',
    back: 'From $\\frac{F}{l} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}$:\n$[\\mu_0] = \\frac{[MLT^{-2}]}{[A^2]} = [MLT^{-2}A^{-2}]$\n\nSI unit: $\\text{T}\\cdot\\text{m}\\cdot\\text{A}^{-1} = \\text{H}\\cdot\\text{m}^{-1} = \\text{N}\\cdot\\text{A}^{-2}$.'
  },
  {
    id: 'phy-units-06',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'Shortcut',
    front: 'What physical quantities do $\\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}$ and $\\sqrt{\\frac{\\mu_0}{\\varepsilon_0}}$ represent dimensionally?',
    back: '1. $\\left[\\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}\\right] = [c] = [LT^{-1}]$ (Speed of light).\n2. $\\left[\\sqrt{\\frac{\\mu_0}{\\varepsilon_0}}\\right] = [Z_0] = [ML^2T^{-3}A^{-2}]$ (Resistance / Impedance of free space, $\\approx 377\\,\\Omega$).'
  },
  {
    id: 'phy-units-07',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'Formula',
    front: 'What are the dimensions of Magnetic Field $B$?',
    back: 'From $F = IlB$: $[B] = \\frac{[MLT^{-2}]}{[A][L]} = [MT^{-2}A^{-1}]$.\n\nSI unit: $\\text{Tesla (T)} = \\text{Wb}\\cdot\\text{m}^{-2} = \\text{kg}\\cdot\\text{s}^{-2}\\text{A}^{-1}$.'
  },
  {
    id: 'phy-units-08',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'Formula',
    front: 'What are the dimensions of Magnetic Flux $\\Phi_B$ and Self-Inductance $L$?',
    back: 'Magnetic Flux ($\\Phi_B = BA$): $[\\Phi_B] = [ML^2T^{-2}A^{-1}]$ ($\\text{Weber}$).\nInductance ($\\Phi_B = LI$): $[L] = [ML^2T^{-2}A^{-2}]$ ($\\text{Henry}$).\n\nQuick check: $U = \\frac{1}{2}LI^2 \\implies [L] = [E]/[A^2]$.'
  },
  {
    id: 'phy-units-09',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'Formula',
    front: 'What are the dimensions of Electric Resistance $R$ and Capacitance $C$?',
    back: 'From $P = I^2R$: $[R] = \\frac{[ML^2T^{-3}]}{[A^2]} = [ML^2T^{-3}A^{-2}]$.\nFrom $U = \\frac{Q^2}{2C}$: $[C] = \\frac{[A^2T^2]}{[ML^2T^{-2}]} = [M^{-1}L^{-2}T^4A^2]$.'
  },
  {
    id: 'phy-units-10',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'Shortcut',
    front: 'List the 4 most frequently tested combinations in JEE Main that have the exact dimensions of TIME $[T]$.',
    back: '1. $RC$ (capacitive time constant)\n2. $\\frac{L}{R}$ (inductive time constant)\n3. $\\sqrt{LC}$ (LC oscillation period $/2\\pi$)\n4. $\\sqrt{\\frac{l}{g}}$ (pendulum) and $\\sqrt{\\frac{m}{k}}$ (spring)\n\nAlso note: $\\frac{1}{\\sqrt{LC}}$ has dimensions of angular frequency $[T^{-1}]$.'
  },
  {
    id: 'phy-units-11',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'Shortcut',
    front: 'Which 7 seemingly unrelated quantities all share the dimensions $[ML^{-1}T^{-2}]$?',
    back: '1. Pressure ($P$)\n2. Stress\n3. Elastic moduli ($Y, B, \\eta$)\n4. Energy density ($u = U/V$)\n5. Electric energy density ($\\frac{1}{2}\\varepsilon_0 E^2$)\n6. Magnetic energy density ($\\frac{B^2}{2\\mu_0}$)\n7. Dynamic pressure ($\\frac{1}{2}\\rho v^2$).'
  },
  {
    id: 'phy-units-12',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'Formula',
    front: 'What are the dimensions of Coefficient of Viscosity $\\eta$, and how is Poise related to the SI unit?',
    back: 'From $F = \\eta A\\frac{dv}{dy}$: $[\\eta] = [ML^{-1}T^{-1}]$.\n\nSI unit: $\\text{Pa}\\cdot\\text{s} = \\text{kg}\\cdot\\text{m}^{-1}\\text{s}^{-1} = \\text{decapoise}$.\n$1\\text{ Pa}\\cdot\\text{s} = 10\\text{ poise}$ ($1\\text{ poise} = 0.1\\text{ Pa}\\cdot\\text{s}$).'
  },
  {
    id: 'phy-units-13',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'Formula',
    front: 'Which two physical quantities share the dimensions $[MT^{-2}]$?',
    back: '1. Surface Tension $S = \\frac{F}{l} = \\frac{U}{A} \\implies [MT^{-2}]$\n2. Spring Constant / Force Constant $k = \\frac{F}{x} \\implies [MT^{-2}]$\n\nAlso: Energy per unit area $[ML^2T^{-2}/L^2] = [MT^{-2}]$.'
  },
  {
    id: 'phy-units-14',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'Formula',
    front: 'Compare the dimensions of Boltzmann constant $k_B$, Universal Gas Constant $R$, and Entropy $S$.',
    back: '$[k_B] = \\frac{[E]}{[T]} = [ML^2T^{-2}K^{-1}]$\n$[S] = \\frac{[\\Delta Q]}{[T]} = [ML^2T^{-2}K^{-1}]$ (same as $k_B$ and heat capacity!)\n$[R] = [ML^2T^{-2}K^{-1}\\text{mol}^{-1}]$ (extra $\\text{mol}^{-1}$!).'
  },
  {
    id: 'phy-units-15',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'Formula',
    front: 'What are the dimensions of Stefan–Boltzmann constant $\\sigma$ and Wien’s constant $b$?',
    back: 'From $\\frac{P}{A} = \\sigma T^4$: $[\\sigma] = \\frac{[ML^2T^{-3}]}{[L^2][K^4]} = [MT^{-3}K^{-4}]$ ($\\text{W}\\cdot\\text{m}^{-2}\\text{K}^{-4}$).\n\nFrom $\\lambda_m T = b$: $[b] = [LK]$ ($\\text{m}\\cdot\\text{K}$).'
  },
  {
    id: 'phy-units-16',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'Formula',
    front: 'What are the dimensions of Thermal Conductivity $K$, Latent Heat $L$, and Specific Heat Capacity $c$?',
    back: 'Thermal conductivity ($\\frac{dQ}{dt} = KA\\frac{\\Delta T}{\\Delta x}$): $[K] = [MLT^{-3}K^{-1}]$.\nLatent heat ($Q = mL$): $[L] = [L^2T^{-2}]$ (same as $v^2$ and gravitational potential!).\nSpecific heat ($Q = mc\\Delta T$): $[c] = [L^2T^{-2}K^{-1}]$.'
  },
  {
    id: 'phy-units-17',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'Concept',
    front: 'State the Principle of Dimensional Homogeneity and the rule for transcendental functions.',
    back: 'Only quantities with IDENTICAL dimensions can be added, subtracted, or equated.\n\nArguments AND outputs of $\\sin(\\theta), \\cos(\\theta), e^x, \\ln(x), a^x$ are purely dimensionless $[M^0L^0T^0]$.\nExample: In $y = A\\sin(\\omega t - kx)$, $[\\omega t] = [kx] = 1$.'
  },
  {
    id: 'phy-units-18',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'JEE Trap',
    front: 'List 4 key limitations of Dimensional Analysis frequently tested in assertion-reason questions.',
    back: '1. Cannot determine dimensionless constants (e.g., $2\\pi, \\frac{1}{2}$).\n2. Fails for equations with sums/differences of terms ($s = ut + \\frac{1}{2}at^2$).\n3. Fails for trigonometric, exponential, or logarithmic relations.\n4. Cannot solve if a quantity depends on MORE than 3 independent base variables in mechanics (4 unknowns, 3 equations).'
  },
  {
    id: 'phy-units-19',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'Formula',
    front: 'How do you convert a numerical value $n_1$ from unit system 1 to $n_2$ in system 2 using dimensions $[M^a L^b T^c]$?',
    back: '$n_1 u_1 = n_2 u_2 \\implies n_2 = n_1\\left(\\frac{M_1}{M_2}\\right)^a\\left(\\frac{L_1}{L_2}\\right)^b\\left(\\frac{T_1}{T_2}\\right)^c$\n\nKey CGS conversions: $1\\text{ N} = 10^5\\text{ dyne}$, $1\\text{ J} = 10^7\\text{ erg}$, $1\\text{ T} = 10^4\\text{ G}$.'
  },
  {
    id: 'phy-units-20',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'Shortcut',
    front: 'If Force $F$, Velocity $v$, and Time $T$ are taken as fundamental units, what are the dimensions of Mass $M$ and Energy $E$?',
    back: 'Use direct physics definitions (faster than solving 3 equations!):\n- $F = \\frac{\\Delta p}{T} = \\frac{Mv}{T} \\implies [M] = [Fv^{-1}T]$\n- $E = F \\cdot d = F(vT) \\implies [E] = [FvT]$\n- Density $\\rho = M/L^3 = [Fv^{-1}T]/[v^3T^3] = [Fv^{-4}T^{-2}]$.'
  },
  {
    id: 'phy-units-21',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'NCERT Fact',
    front: 'State the rules for trailing zeros when counting Significant Figures (SF).',
    back: '1. Trailing zeros in a number WITH a decimal point ARE significant: $2.300$ has 4 SF; $0.06900$ has 4 SF (leading zeros never count).\n2. Trailing zeros in a number WITHOUT a decimal point are NOT significant: $4700$ has 2 SF.\n3. Powers of 10 never change SF: $4.70 \\times 10^3$ has 3 SF.'
  },
  {
    id: 'phy-units-22',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'JEE Trap',
    front: 'What is the difference between Significant Figure rules for Addition/Subtraction vs Multiplication/Division?',
    back: '- Addition / Subtraction: Round answer to the LEAST number of decimal places.\n  Example: $12.11 + 18.0 + 1.012 = 31.122 \\to 31.1$ (1 decimal place).\n- Multiplication / Division: Round answer to the LEAST number of significant figures.\n  Example: $2.5 \\times 1.25 = 3.125 \\to 3.1$ (2 SF).'
  },
  {
    id: 'phy-units-23',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'NCERT Fact',
    front: 'What is the NCERT rounding-off rule when the digit to be dropped is EXACTLY $5$ (followed by nothing or zeros)?',
    back: 'Look at the preceding digit (Round-to-Even rule):\n- If preceding digit is EVEN, leave it unchanged: $3.25 \\to 3.2$.\n- If preceding digit is ODD, increase it by 1: $3.35 \\to 3.4$.\n\n(If $5$ is followed by any non-zero digit, always round UP: $3.251 \\to 3.3$.)'
  },
  {
    id: 'phy-units-24',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'Formula',
    front: 'Define Mean Absolute Error, Relative Error, and Percentage Error for measurements $a_1, a_2, \\dots, a_n$.',
    back: 'Mean: $a_m = \\frac{1}{n}\\sum a_i$\nAbsolute error: $\\Delta a_i = |a_i - a_m|$\nMean absolute error: $\\Delta a_m = \\frac{1}{n}\\sum |a_i - a_m|$\nRelative error $= \\frac{\\Delta a_m}{a_m}$, Percentage error $= \\frac{\\Delta a_m}{a_m} \\times 100\\%$.'
  },
  {
    id: 'phy-units-25',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'JEE Trap',
    front: 'How do errors propagate in Sum ($Z = A + B$) AND Difference ($Z = A - B$)?',
    back: 'In BOTH addition and subtraction, maximum absolute errors ALWAYS ADD:\n$$\\Delta Z = \\Delta A + \\Delta B$$\n\nTrap: Never subtract errors in $Z = A - B$! Relative error in $A - B$ is $\\frac{\\Delta A + \\Delta B}{A - B}$ (can become huge when $A \\approx B$!).'
  },
  {
    id: 'phy-units-26',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'Formula',
    front: 'What is the maximum fractional (and percentage) error in $Z = \\frac{A^p B^q}{C^r}$?',
    back: '$$\\left(\\frac{\\Delta Z}{Z}\\right)_{\\max} = |p|\\frac{\\Delta A}{A} + |q|\\frac{\\Delta B}{B} + |r|\\frac{\\Delta C}{C}$$\n\nEvery exponent contributes with a POSITIVE sign to the maximum possible error! Always take $|\\text{exponent}|$.'
  },
  {
    id: 'phy-units-27',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'JEE Trap',
    front: 'Two resistors $R_1 \\pm \\Delta R_1$ and $R_2 \\pm \\Delta R_2$ are in PARALLEL ($\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2}$). Find $\\frac{\\Delta R_p}{R_p}$!',
    back: 'Differentiate $\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2}$:\n$$\\frac{\\Delta R_p}{R_p^2} = \\frac{\\Delta R_1}{R_1^2} + \\frac{\\Delta R_2}{R_2^2} \\implies \\frac{\\Delta R_p}{R_p} = R_p\\left(\\frac{\\Delta R_1}{R_1^2} + \\frac{\\Delta R_2}{R_2^2}\\right)$$\n\nTrap: Do NOT apply $\\frac{\\Delta(R_1 R_2)}{R_1 R_2} + \\frac{\\Delta(R_1+R_2)}{R_1+R_2}$ — that double-counts errors because $R_1, R_2$ appear in both numerator and denominator!'
  },
  {
    id: 'phy-units-28',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'Shortcut',
    front: 'In a simple pendulum experiment, $n$ oscillations take time $t$ measured with least count $\\Delta t$. What is the percentage error in $g = \\frac{4\\pi^2 L}{T^2}$?',
    back: 'Since $T = t/n$, $\\frac{\\Delta T}{T} = \\frac{\\Delta t}{t}$ (measuring more oscillations $n$ shrinks $\\Delta T/T$!).\n$$\\frac{\\Delta g}{g} = \\frac{\\Delta L}{L} + 2\\frac{\\Delta t}{t}$$\n\nSimilarly, for thin lens $\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}$: $\\frac{\\Delta f}{f^2} = \\frac{\\Delta v}{v^2} + \\frac{\\Delta u}{u^2}$.'
  },
  {
    id: 'phy-units-29',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'Concept',
    front: 'Distinguish between Accuracy vs Precision, and Random vs Systematic Errors.',
    back: '- Accuracy: closeness to the TRUE value (affected by systematic errors).\n- Precision: closeness of repeated readings to EACH OTHER / resolution (smallest least count).\n- Random errors: unpredictable fluctuations; minimized by taking the mean of $N$ readings (error $\\propto 1/\\sqrt{N}$).\n- Systematic errors: unidirectional bias (e.g., zero error); CANNOT be removed by averaging.'
  },
  {
    id: 'phy-units-30',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'Diagram',
    front: 'What is the general Least Count (LC) formula for a Vernier Callipers where $N$ Vernier Scale Divisions coincide with $M$ Main Scale Divisions?',
    back: 'Standard case ($N\\text{ VSD} = (N-1)\\text{ MSD}$): $\\text{LC} = 1\\text{ MSD} - 1\\text{ VSD} = \\frac{1\\text{ MSD}}{N}$.\n\nGeneral case ($N\\text{ VSD} = M\\text{ MSD}$ with $M < N$): $\\text{LC} = 1\\text{ MSD} - \\frac{M}{N}\\text{ MSD} = \\left(1 - \\frac{M}{N}\\right)\\text{MSD}$.',
    diagram: 'phy-vernier'
  },
  {
    id: 'phy-units-31',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'JEE Trap',
    front: 'How do you calculate the True Reading in a Vernier Callipers or Screw Gauge with Positive vs Negative Zero Error?',
    back: 'Universal formula: True Reading = Observed Reading $-$ (Zero Error with sign).\n- Observed Reading $= \\text{MSR} + (\\text{VSR} \\times \\text{LC})$.\n- Positive Zero Error (vernier $0$ to the RIGHT of main $0$): $\\text{ZE} = +n\\times\\text{LC}$ (subtract it).\n- Negative Zero Error (vernier $0$ to the LEFT of main $0$): $\\text{ZE} = -(N - n)\\times\\text{LC}$ (add its magnitude!).'
  },
  {
    id: 'phy-units-32',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'Formula',
    front: 'State the Pitch, Least Count, and Total Reading formulas for a Screw Gauge (Micrometer).',
    back: '- $\\text{Pitch} = \\frac{\\text{Distance moved on main scale}}{\\text{Number of full rotations}}$\n- $\\text{LC} = \\frac{\\text{Pitch}}{\\text{Total divisions on circular scale (CSD)}}$\n- $\\text{Observed Reading} = \\text{PSR} + (\\text{CSR} \\times \\text{LC})$\n\nTrap: Watch for backlash error (avoid by rotating screw in ONE direction only).'
  },
  {
    id: 'phy-units-33',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'Concept',
    front: 'Can a dimensionless quantity have a unit? Can a unitless quantity have dimensions?',
    back: '- Dimensionless WITH unit: YES! Plane angle ($\\text{rad}$), Solid angle ($\\text{sr}$), Angular displacement.\n- Dimensionless WITHOUT unit: Strain, Refractive index, Relative density, $\\mu$ (friction), Poisson’s ratio, Dielectric constant $K$.\n- Unitless WITH dimensions: IMPOSSIBLE! Every quantity with non-zero dimensions MUST have a unit.'
  },
  {
    id: 'phy-units-34',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'Formula',
    front: 'In van der Waals equation $\\left(P + \\frac{a}{V^2}\\right)(V - b) = RT$ (for 1 mole), what are the dimensions of $a$, $b$, and $\\frac{a}{b}$?',
    back: 'By homogeneity:\n- $[b] = [V] = [L^3]$\n- $[a] = [PV^2] = [ML^{-1}T^{-2}][L^6] = [ML^5T^{-2}]$\n- $\\left[\\frac{a}{b}\\right] = [PV] = [ML^2T^{-2}]$ (same as Energy / Work!).'
  },
  {
    id: 'phy-units-35',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'NCERT Fact',
    front: 'Arrange $1\\text{ AU}$, $1\\text{ light year (ly)}$, and $1\\text{ parsec}$ in increasing order with approximate values.',
    back: '$1\\text{ AU} < 1\\text{ ly} < 1\\text{ parsec}$\n\n- $1\\text{ AU} \\approx 1.496 \\times 10^{11}\\text{ m}$ (Earth–Sun distance)\n- $1\\text{ ly} \\approx 9.46 \\times 10^{15}\\text{ m}$\n- $1\\text{ parsec} \\approx 3.08 \\times 10^{16}\\text{ m} \\approx 3.26\\text{ ly}$ (distance where $1\\text{ AU}$ subtends $1\\text{ arcsec}$).'
  },
  {
    id: 'phy-units-36',
    chapterId: 'phy-units',
    subject: 'physics',
    chapter: 'Units, Dimensions & Errors',
    tag: 'Formula',
    front: 'What are the dimensions of Electric Field $E$, Electric Potential $V$, Electric Flux $\\Phi_E$, and the ratio $E/B$?',
    back: '- $[E] = [F/q] = [MLT^{-3}A^{-1}]$\n- $[V] = [W/q] = [ML^2T^{-3}A^{-1}]$\n- $[\\Phi_E] = [EA] = [ML^3T^{-3}A^{-1}]$\n- $[E/B] = [LT^{-1}]$ (Speed! Recall $qE = qvB \\implies v = E/B$).'
  },

  // ==================== 2. KINEMATICS (1D, 2D & RELATIVE) (36 cards) ====================
  {
    id: 'phy-kinematics-01',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Concept',
    front: 'How are Distance vs $|\\text{Displacement}|$ and Average Speed vs $|\\text{Average Velocity}|$ always related?',
    back: '$\\text{Distance} \\ge |\\text{Displacement}|$ and $\\text{Average Speed} \\ge |\\text{Average Velocity}|$.\n\nEquality holds ONLY for motion in a straight line WITHOUT reversing direction.\nNote: Instantaneous speed is ALWAYS equal to $|\\vec{v}_{\\text{inst}}|$.'
  },
  {
    id: 'phy-kinematics-02',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Shortcut',
    front: 'What is the average speed for (a) two EQUAL distances at speeds $v_1, v_2$, and (b) two EQUAL time intervals at speeds $v_1, v_2$?',
    back: '(a) Equal distances (Harmonic Mean): $v_{\\text{avg}} = \\frac{2v_1v_2}{v_1 + v_2}$ (for $n$ equal distances: $\\frac{n}{\\sum 1/v_i}$).\n(b) Equal times (Arithmetic Mean): $v_{\\text{avg}} = \\frac{v_1 + v_2}{2}$.\n\nAlways: $\\text{AM} \\ge \\text{HM}$.'
  },
  {
    id: 'phy-kinematics-03',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Formula',
    front: 'Write the three calculus forms of instantaneous acceleration $a$ and when to use each.',
    back: '1. $a = \\frac{dv}{dt}$ (use when $v(t)$ is given)\n2. $a = \\frac{d^2x}{dt^2}$ (use when $x(t)$ is given)\n3. $a = v\\frac{dv}{dx} = \\frac{d}{dx}\\left(\\frac{v^2}{2}\\right)$ (use when $v(x)$ is given!)\n\nAlso useful if $t(x)$ is given: $v = \\frac{1}{dt/dx}$ and $a = -v^3\\frac{d^2t}{dx^2}$.'
  },
  {
    id: 'phy-kinematics-04',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'JEE Trap',
    front: 'Write the 4 standard equations of kinematics and state the STRICT condition for their validity.',
    back: '$v = u + at$, $s = ut + \\frac{1}{2}at^2$, $v^2 = u^2 + 2as$, $s = \\left(\\frac{u+v}{2}\\right)t$.\n\nSTRICT Condition: Acceleration $\\vec{a}$ must be CONSTANT (both in magnitude AND direction)!\nTrap: $s$ is displacement, NOT distance! If velocity reverses ($u$ and $a$ opposite signs), find turning time $t_0 = |u/a|$ and split distance.'
  },
  {
    id: 'phy-kinematics-05',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Formula',
    front: 'What is the displacement in the $n$-th second ($S_n$) for constant acceleration, and why is it dimensionally consistent?',
    back: '$$S_n = u + \\frac{a}{2}(2n - 1)$$\n\nDimensional check: The hidden factor is $\\Delta t = 1\\text{ s}$, so actually $S_n = u(1\\text{ s}) + \\frac{a}{2}(2n - 1)(1\\text{ s})^2$, which has dimensions $[L]$!\nTrap: Valid only if particle does NOT turn around during the $n$-th second.'
  },
  {
    id: 'phy-kinematics-06',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Shortcut',
    front: 'For a body starting from REST ($u = 0$) with constant acceleration, what are the ratios of (a) distances in successive equal time intervals and (b) times for successive equal distances?',
    back: '(a) Galileo’s Law of Odd Numbers (distances in $1\\text{st}, 2\\text{nd}, 3\\text{rd}\\dots$ equal intervals):\n$$1 : 3 : 5 : 7 : \\dots : (2n-1)$$\n(b) Times to cover successive equal distances $d, d, d\\dots$:\n$$1 : (\\sqrt{2}-1) : (\\sqrt{3}-\\sqrt{2}) : \\dots : (\\sqrt{n}-\\sqrt{n-1})$$'
  },
  {
    id: 'phy-kinematics-07',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Formula',
    front: 'What are the Stopping Distance $d_s$ and Total Stopping Distance (including reaction time $t_r$) for a vehicle moving at speed $u$ with braking deceleration $a$?',
    back: '- Braking distance: $d_s = \\frac{u^2}{2a} \\propto u^2$ (doubling speed quadruples braking distance!)\n- Braking time: $t_s = \\frac{u}{a}$\n- With driver reaction time $t_r$: $d_{\\text{total}} = u t_r + \\frac{u^2}{2a}$.'
  },
  {
    id: 'phy-kinematics-08',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Formula',
    front: 'A ball is thrown vertically upward with speed $u$ (no air drag). State $H_{\\max}$, $t_{\\text{up}}$, $T$, and the height crossed at times $t_1, t_2$.',
    back: '$H_{\\max} = \\frac{u^2}{2g}$, $t_{\\text{up}} = t_{\\text{down}} = \\frac{u}{g}$, $T = \\frac{2u}{g}$.\n\nIf it crosses the SAME height $h$ at times $t_1$ and $t_2$:\n$t_1 + t_2 = \\frac{2u}{g} = T$, and $h = \\frac{1}{2}g t_1 t_2$.'
  },
  {
    id: 'phy-kinematics-09',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Shortcut',
    front: 'From a tower of height $H$, three balls are projected: (1) upward with $u$ (hits ground in $t_1$), (2) downward with $u$ (hits in $t_2$), (3) dropped from rest (hits in $t$). Relate $t$, $H$, and $u$ to $t_1, t_2$.',
    back: '- Time of free drop: $t = \\sqrt{t_1 t_2}$\n- Height of tower: $H = \\frac{1}{2}g t_1 t_2$\n- Launch speed: $u = \\frac{1}{2}g(t_1 - t_2)$\n\n(Super high-yield JEE Main shortcut!)'
  },
  {
    id: 'phy-kinematics-10',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Shortcut',
    front: 'A car accelerates uniformly from speed $u$ to speed $v$ over distance $S$. What is its speed at the MIDPOINT of distance ($S/2$) vs MIDPOINT of time ($T/2$)?',
    back: '- At midpoint of distance ($S/2$): $v_{\\text{mid-dist}} = \\sqrt{\\frac{u^2 + v^2}{2}}$ (RMS speed!)\n- At midpoint of time ($T/2$): $v_{\\text{mid-time}} = \\frac{u + v}{2}$ (Arithmetic mean!)\n\nNote: $v_{\\text{mid-dist}} \\ge v_{\\text{mid-time}}$ always.'
  },
  {
    id: 'phy-kinematics-11',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Graph',
    front: 'What do the SLOPE and AREA of a velocity-time ($v$-$t$) graph represent?',
    back: '- Slope $\\frac{dv}{dt} = a$ (instantaneous acceleration).\n- Signed Area $\\int v\\,dt = \\Delta x$ (displacement = $A_{\\text{above}} - A_{\\text{below}}$).\n- Unsigned Area $\\int |v|\\,dt = \\text{Distance}$ ($A_{\\text{above}} + A_{\\text{below}}$).',
    diagram: 'phy-vt-graph'
  },
  {
    id: 'phy-kinematics-12',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Graph',
    front: 'How do you read velocity $v$ and the sign of acceleration $a$ from a position-time ($x$-$t$) graph?',
    back: '- Slope $\\frac{dx}{dt} = v$ (tangent slope = instantaneous velocity; chord slope = average velocity).\n- Concavity $\\frac{d^2x}{dt^2} = a$: Concave UP (cup $\\cup$) $\\implies a > 0$; Concave DOWN (cap $\\cap$) $\\implies a < 0$; Straight line $\\implies a = 0$.'
  },
  {
    id: 'phy-kinematics-13',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'JEE Trap',
    front: 'What does the area under an acceleration-time ($a$-$t$) graph give? What is the classic JEE trap?',
    back: 'Area under $a$-$t$ graph $= \\int_{t_1}^{t_2} a\\,dt = v_2 - v_1 = \\Delta v$ (CHANGE in velocity, NOT final velocity $v_2$!).\n\nTrap: Students forget to add initial velocity $u$ ($v_2 = u + \\text{Area}$), or assume particle stops when $a = 0$ (velocity is MAX/MIN when $a = 0$!).'
  },
  {
    id: 'phy-kinematics-14',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Graph',
    front: 'How do you find acceleration $a$ from (a) a $v$-$x$ graph and (b) a $v^2$-$x$ graph?',
    back: '(a) From $v$-$x$ graph: $a = v\\left(\\frac{dv}{dx}\\right) = \\text{ordinate} \\times \\text{slope}$.\n(b) From $v^2$-$x$ graph: Since $v^2 = u^2 + 2ax$, slope $= 2a$ $\\implies a = \\frac{1}{2}(\\text{slope})$.'
  },
  {
    id: 'phy-kinematics-15',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Graph',
    front: 'What does the area under an acceleration-position ($a$-$x$) graph equal?',
    back: 'Since $a = v\\frac{dv}{dx} \\implies a\\,dx = v\\,dv$:\n$$\\text{Area under } a\\text{-}x\\text{ graph} = \\int_{x_1}^{x_2} a\\,dx = \\frac{v_2^2 - v_1^2}{2}$$\n\nSo $v_2 = \\sqrt{v_1^2 + 2(\\text{Area})}$.'
  },
  {
    id: 'phy-kinematics-16',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'JEE Trap',
    front: 'How can you instantly spot an IMPOSSIBLE 1D kinematic graph in JEE Main MCQs?',
    back: 'A graph is physically IMPOSSIBLE if:\n1. Any vertical line cuts $x$-$t$ or $v$-$t$ at $\\ge 2$ points (two positions/velocities at same time $t$).\n2. Distance-$t$ graph ever decreases (distance only increases or stays flat).\n3. Speed-$t$ graph ever goes below the $t$-axis (speed $\\ge 0$ always).\n4. Time $t$ bends backward.'
  },
  {
    id: 'phy-kinematics-17',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Shortcut',
    front: 'A car starts from rest, accelerates at $\\alpha$, then decelerates at $\\beta$ to rest in total time $T$. Find $v_{\\max}$ and total distance $S$.',
    back: 'Using the triangular $v$-$t$ graph:\n- $v_{\\max} = \\left(\\frac{\\alpha\\beta}{\\alpha + \\beta}\\right)T$\n- Total distance $S = \\frac{1}{2}v_{\\max}T = \\frac{1}{2}\\left(\\frac{\\alpha\\beta}{\\alpha + \\beta}\\right)T^2$\n- Time ratio: $t_1/t_2 = \\beta/\\alpha$.'
  },
  {
    id: 'phy-kinematics-18',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'JEE Trap',
    front: 'If constant air resistance $a_{\\text{air}}$ opposes a ball thrown vertically upward, compare $t_{\\text{up}}$ vs $t_{\\text{down}}$ and return speed $v_f$ vs $u$.',
    back: '- Ascent retardation: $a_{\\text{up}} = g + a_{\\text{air}}$; Descent acceleration: $a_{\\text{down}} = g - a_{\\text{air}}$.\n- Since $H = \\frac{1}{2}a_{\\text{up}}t_{\\text{up}}^2 = \\frac{1}{2}a_{\\text{down}}t_{\\text{down}}^2$ and $a_{\\text{up}} > a_{\\text{down}}$:\n$$t_{\\text{up}} < t_{\\text{down}} \\quad\\text{and}\\quad v_{\\text{return}} < u$$'
  },
  {
    id: 'phy-kinematics-19',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Diagram',
    front: 'For a ground-to-ground projectile launched at speed $u$ and angle $\\theta$, write the formulas for $T$, $H_{\\max}$, and Range $R$.',
    back: '- Time of flight: $T = \\frac{2u\\sin\\theta}{g} = \\frac{2u_y}{g}$\n- Max height: $H = \\frac{u^2\\sin^2\\theta}{2g} = \\frac{u_y^2}{2g}$\n- Horizontal range: $R = \\frac{u^2\\sin 2\\theta}{g} = \\frac{2u_x u_y}{g}$.',
    diagram: 'phy-projectile'
  },
  {
    id: 'phy-kinematics-20',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Formula',
    front: 'Write both forms of the Equation of Trajectory of a projectile (standard and in terms of Range $R$).',
    back: '1. Standard form: $y = x\\tan\\theta - \\frac{gx^2}{2u^2\\cos^2\\theta}$\n2. Range form (super fast!): $y = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)$\n\nAlso if trajectory is given as $y = ax - bx^2$: $\\tan\\theta = a$, $R = a/b$, $H = a^2/(4b)$.'
  },
  {
    id: 'phy-kinematics-21',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Shortcut',
    front: 'Two projectiles are thrown with the same speed $u$ at complementary angles $\\theta$ and $90^\\circ - \\theta$. State the 4 key identities connecting $R, H_1, H_2, T_1, T_2$.',
    back: '1. Same horizontal range: $R_1 = R_2 = R$\n2. $H_1 + H_2 = \\frac{u^2}{2g} = \\frac{R_{\\max}}{2}$\n3. $R = 4\\sqrt{H_1 H_2}$\n4. $T_1 T_2 = \\frac{2R}{g}$ and $\\frac{T_1}{T_2} = \\tan\\theta$, $\\frac{H_1}{H_2} = \\tan^2\\theta$.'
  },
  {
    id: 'phy-kinematics-22',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Formula',
    front: 'How are Range $R$, Max Height $H$, and launch angle $\\theta$ related? When is $R = H$?',
    back: '$$R\\tan\\theta = 4H \\implies \\frac{H}{R} = \\frac{\\tan\\theta}{4}$$\n\n- Maximum range: $R_{\\max} = \\frac{u^2}{g}$ at $\\theta = 45^\\circ$ (here $H = R_{\\max}/4$).\n- $R = H$ when $\\tan\\theta = 4 \\implies \\theta = \\tan^{-1}(4) \\approx 76^\\circ$.'
  },
  {
    id: 'phy-kinematics-23',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Concept',
    front: 'For a projectile of mass $m$ launched with $(u, \\theta)$, find its velocity, KE, and angle between $\\vec{v}$ and $\\vec{a}$ at the highest point, plus total $|\\Delta\\vec{p}|$ over full flight.',
    back: '- At highest point: $v = u\\cos\\theta$ (horizontal), $K_{\\text{top}} = K_0\\cos^2\\theta$, angle between $\\vec{v}$ and $\\vec{g}$ is $90^\\circ$.\n- Momentum change from launch to top: $|\\Delta\\vec{p}| = mu\\sin\\theta$ (downward).\n- Momentum change over FULL flight: $|\\Delta\\vec{p}| = 2mu\\sin\\theta$ (downward).'
  },
  {
    id: 'phy-kinematics-24',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Formula',
    front: 'What is the Radius of Curvature $R_c$ of a projectile’s path (a) at the highest point and (b) when velocity makes angle $\\alpha$ with horizontal?',
    back: 'Using $R_c = \\frac{v^2}{a_\\perp}$ where $a_\\perp = g\\cos\\alpha$ and $v\\cos\\alpha = u\\cos\\theta$:\n- At angle $\\alpha$: $R_c = \\frac{v^2}{g\\cos\\alpha} = \\frac{u^2\\cos^2\\theta}{g\\cos^3\\alpha}$\n- At highest point ($\\alpha = 0$): $R_{c,\\min} = \\frac{u^2\\cos^2\\theta}{g}$.'
  },
  {
    id: 'phy-kinematics-25',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Formula',
    front: 'A ball is projected HORIZONTALLY with speed $u$ from a tower of height $H$. Find time of flight $T$, range $R$, landing speed $v$, and landing angle $\\phi$.',
    back: '- $T = \\sqrt{\\frac{2H}{g}}$ (same as dropping from rest!)\n- $R = u\\sqrt{\\frac{2H}{g}}$\n- Landing speed: $v = \\sqrt{u^2 + 2gH}$\n- Angle with horizontal: $\\tan\\phi = \\frac{\\sqrt{2gH}}{u}$.'
  },
  {
    id: 'phy-kinematics-26',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Shortcut',
    front: 'A projectile is launched at $(u, \\theta)$. At what time $t$ is its velocity PERPENDICULAR to its initial velocity $\\vec{u}$, and what is its speed then?',
    back: 'Set $\\vec{u}\\cdot\\vec{v} = 0 \\implies u^2 - (u\\sin\\theta)gt = 0$:\n$$t = \\frac{u}{g\\sin\\theta}, \\qquad v = u\\cot\\theta$$\n\nJEE Trap: This occurs BEFORE hitting level ground only if $t < T \\implies \\sin^2\\theta > \\frac{1}{2} \\implies \\theta > 45^\\circ$!'
  },
  {
    id: 'phy-kinematics-27',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Formula',
    front: 'For a projectile fired UP an inclined plane of angle $\\beta$ at angle $\\alpha$ with the incline, write $T$, $R$, $R_{\\max}$, and optimal $\\alpha$.',
    back: 'Resolve $g$ along incline ($-g\\sin\\beta$) and $\\perp$ incline ($-g\\cos\\beta$):\n- $T = \\frac{2u\\sin\\alpha}{g\\cos\\beta}$\n- $R = \\frac{u^2}{g\\cos^2\\beta}[\\sin(2\\alpha + \\beta) - \\sin\\beta]$\n- $R_{\\max} = \\frac{u^2}{g(1 + \\sin\\beta)}$ when $\\alpha = \\frac{\\pi}{4} - \\frac{\\beta}{2}$ (bisects angle between incline and vertical!).'
  },
  {
    id: 'phy-kinematics-28',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Formula',
    front: 'How do $R_{\\max}$ and optimal launch angle $\\alpha$ (measured from the plane) change when projecting DOWN an inclined plane of angle $\\beta$?',
    back: 'Simply replace $\\beta \\to -\\beta$ in the up-incline formulas!\n- $T = \\frac{2u\\sin\\alpha}{g\\cos\\beta}$\n- $R_{\\max} = \\frac{u^2}{g(1 - \\sin\\beta)}$ at $\\alpha = \\frac{\\pi}{4} + \\frac{\\beta}{2}$ (again bisecting the angle between the downward incline and the upward vertical!).'
  },
  {
    id: 'phy-kinematics-29',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Shortcut',
    front: 'What is the condition for a projectile thrown up an incline (angle $\\beta$) at angle $\\alpha$ to the incline to strike the plane PERPENDICULARLY?',
    back: 'At impact ($t = T$), velocity along incline $v_x = 0$:\n$u\\cos\\alpha - (g\\sin\\beta)T = 0$ with $T = \\frac{2u\\sin\\alpha}{g\\cos\\beta}$\n$$\\implies \\cot\\beta = 2\\tan\\alpha \\quad\\text{or}\\quad \\tan\\alpha = \\frac{1}{2}\\cot\\beta$$'
  },
  {
    id: 'phy-kinematics-30',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Concept',
    front: 'A fast train ($v_1$) spots a slow train ($v_2$) ahead on the same track at distance $d$ and brakes with deceleration $a$. What is the minimum $a$ to avoid collision?',
    back: 'In the frame of the slow train: $u_{\\text{rel}} = v_1 - v_2$, $a_{\\text{rel}} = -a$, final $v_{\\text{rel}} = 0$ at separation $\\le d$.\n$$0 = (v_1 - v_2)^2 - 2ad \\implies a_{\\min} = \\frac{(v_1 - v_2)^2}{2d}$$'
  },
  {
    id: 'phy-kinematics-31',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Concept',
    front: 'What is the trajectory of one projectile as seen from another projectile simultaneously in flight?',
    back: 'A STRAIGHT LINE (with constant relative velocity)!\n\nBecause both share the exact same acceleration $\\vec{g}$, $\\vec{a}_{12} = \\vec{g} - \\vec{g} = \\vec{0} \\implies \\vec{v}_{12} = \\vec{u}_1 - \\vec{u}_2 = \\text{constant}$.\nCondition to collide mid-air: $\\vec{v}_{12}$ must point along the line joining their initial positions!'
  },
  {
    id: 'phy-kinematics-32',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Formula',
    front: 'In the River-Boat problem (width $d$, river speed $v_r$, boat speed in still water $v_{br}$), how do you cross in the SHORTEST TIME?',
    back: 'Head perpendicular to the river bank ($\\theta = 0^\\circ$ from normal):\n- Minimum crossing time: $t_{\\min} = \\frac{d}{v_{br}}$\n- Downstream drift: $x = v_r \\cdot t_{\\min} = \\frac{v_r d}{v_{br}}$.'
  },
  {
    id: 'phy-kinematics-33',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'JEE Trap',
    front: 'In the River-Boat problem, what is the heading angle $\\theta$ (upstream from normal) for SHORTEST PATH when (a) $v_{br} > v_r$ and (b) $v_{br} < v_r$?',
    back: '(a) If $v_{br} > v_r$ (zero drift possible): $\\sin\\theta = \\frac{v_r}{v_{br}}$, crossing time $t = \\frac{d}{\\sqrt{v_{br}^2 - v_r^2}}$.\n(b) JEE Trap ($v_{br} < v_r$, zero drift IMPOSSIBLE!): Minimum drift occurs when $\\sin\\theta = \\frac{v_{br}}{v_r}$ (NOT $v_r/v_{br}$!), giving $x_{\\min} = \\frac{d\\sqrt{v_r^2 - v_{br}^2}}{v_{br}}$.'
  },
  {
    id: 'phy-kinematics-34',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Concept',
    front: 'In the Rain-Man problem, how do you find the direction to hold an umbrella?',
    back: 'Hold the umbrella opposite to the relative velocity of rain with respect to the man:\n$$\\vec{v}_{rm} = \\vec{v}_r - \\vec{v}_m$$\n\nIf rain falls vertically at $v_r$ and man runs horizontally at $v_m$, tilt umbrella forward at angle $\\theta$ from vertical where $\\tan\\theta = \\frac{v_m}{v_r}$.'
  },
  {
    id: 'phy-kinematics-35',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Shortcut',
    front: 'Two particles at $\\vec{r}_1, \\vec{r}_2$ move with constant velocities $\\vec{v}_1, \\vec{v}_2$. How do you find the time and distance of CLOSEST APPROACH?',
    back: 'Let $\\vec{r}_{12} = \\vec{r}_1 - \\vec{r}_2$ and $\\vec{v}_{12} = \\vec{v}_1 - \\vec{v}_2$.\nAt closest approach, $\\vec{r}_{\\text{rel}}(t) \\perp \\vec{v}_{12}$:\n- Time: $t_{\\min} = -\\frac{\\vec{r}_{12}\\cdot\\vec{v}_{12}}{|\\vec{v}_{12}|^2}$\n- Min distance: $d_{\\min} = \\frac{|\\vec{r}_{12} \\times \\vec{v}_{12}|}{|\\vec{v}_{12}|}$ (perpendicular distance from particle 2 to line of $\\vec{v}_{12}$!).'
  },
  {
    id: 'phy-kinematics-36',
    chapterId: 'phy-kinematics',
    subject: 'physics',
    chapter: 'Kinematics (1D, 2D & Relative)',
    tag: 'Shortcut',
    front: '$N$ particles at the vertices of a regular $N$-gon of side $a$ chase each other cyclically at constant speed $v$. When do they meet?',
    back: 'Rate of approach between adjacent particles is $v_{\\text{app}} = v - v\\cos\\left(\\frac{2\\pi}{N}\\right)$:\n$$t = \\frac{a}{v\\left(1 - \\cos\\frac{2\\pi}{N}\\right)}$$\n\n- Equilateral triangle ($N=3$): $t = \\frac{2a}{3v}$\n- Square ($N=4$): $t = \\frac{a}{v}$\n- Regular hexagon ($N=6$): $t = \\frac{2a}{v}$.'
  },

  // ==================== 3. LAWS OF MOTION & FRICTION (36 cards) ====================
  {
    id: 'phy-nlm-01',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Concept',
    front: 'What is the difference between Inertial and Non-Inertial frames of reference?',
    back: '- Inertial frame: Unaccelerated ($\\vec{a} = 0$, at rest or constant velocity). Newton’s laws hold directly with real forces only.\n- Non-Inertial frame: Accelerating or rotating frame. To apply $\\sum\\vec{F} = m\\vec{a}_{\\text{rel}}$, you MUST add a Pseudo Force $\\vec{F}_p = -m\\vec{a}_{\\text{frame}}$.'
  },
  {
    id: 'phy-nlm-02',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Formula',
    front: 'Write Newton’s Second Law in its most general form (valid for variable mass too).',
    back: '$$\\vec{F}_{\\text{ext}} = \\frac{d\\vec{p}}{dt} = m\\frac{d\\vec{v}}{dt} + \\vec{v}\\frac{dm}{dt}$$\n\nMore rigorously for an open system ejecting/absorbing mass at relative velocity $\\vec{v}_{\\text{rel}}$:\n$$m\\frac{d\\vec{v}}{dt} = \\vec{F}_{\\text{ext}} + \\vec{v}_{\\text{rel}}\\frac{dm}{dt}$$'
  },
  {
    id: 'phy-nlm-03',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'JEE Trap',
    front: 'Why are $mg$ and Normal reaction $N$ on a block resting on a table NOT an Action–Reaction pair?',
    back: 'Because Action–Reaction pairs MUST:\n1. Act on TWO DIFFERENT bodies (both $mg$ and $N$ act on the SAME block!).\n2. Be of the same physical nature ($mg$ is gravitational, $N$ is electromagnetic).\n\nActual reaction to $mg$ is the block pulling Earth UP; reaction to $N$ is the block pushing the table DOWN.'
  },
  {
    id: 'phy-nlm-04',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Formula',
    front: 'State the Impulse–Momentum Theorem and the graphical meaning of Impulse.',
    back: '$$\\vec{J} = \\int_{t_1}^{t_2} \\vec{F}\\,dt = \\vec{F}_{\\text{avg}}\\Delta t = \\Delta\\vec{p} = m(\\vec{v}_f - \\vec{v}_i)$$\n\n- Area under $F$-$t$ graph $=$ Impulse $= \\Delta p$.\n- Impulse is a vector pointing in the direction of $\\Delta\\vec{p}$ (NOT $\\vec{v}_i$!).'
  },
  {
    id: 'phy-nlm-05',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Formula',
    front: 'For a rocket burning fuel at rate $\\mu = \\left|\\frac{dm}{dt}\\right|$ with exhaust speed $v_{\\text{rel}}$ relative to the rocket, write Thrust and Acceleration.',
    back: '- Thrust force: $F_{\\text{th}} = v_{\\text{rel}}\\left|\\frac{dm}{dt}\\right|$ (opposite to exhaust direction)\n- Vertical launch acceleration: $a = \\frac{v_{\\text{rel}}}{m}\\left|\\frac{dm}{dt}\\right| - g$\n- Minimum burn rate to just lift off: $\\left|\\frac{dm}{dt}\\right|_{\\min} = \\frac{m_0 g}{v_{\\text{rel}}}$.'
  },
  {
    id: 'phy-nlm-06',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'JEE Trap',
    front: 'Sand falls vertically onto a horizontal conveyor belt at rate $\\frac{dm}{dt}$ while the belt moves at constant speed $v$. Find the required motor Force, motor Power, and rate of KE gain!',
    back: '- External force required: $F = v\\frac{dm}{dt}$\n- Motor power input: $P = Fv = v^2\\frac{dm}{dt}$\n- Rate of KE gain of sand: $\\frac{dK}{dt} = \\frac{1}{2}v^2\\frac{dm}{dt}$\n\nJEE Trap: Exactly HALF of the motor’s power ($\\frac{1}{2}v^2\\frac{dm}{dt}$) is dissipated as heat by friction!'
  },
  {
    id: 'phy-nlm-07',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Formula',
    front: 'What is the apparent weight (Normal force $N$) of a person of mass $m$ inside a lift accelerating vertically?',
    back: '- Accelerating UP at $a$ (or moving down & slowing): $N = m(g + a)$\n- Accelerating DOWN at $a$ (or moving up & slowing): $N = m(g - a)$\n- Free fall ($a = g$ down): $N = 0$ (weightlessness)\n- Downward $a > g$: person lifts off the floor and hits the ceiling!'
  },
  {
    id: 'phy-nlm-08',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Formula',
    front: 'State Lami’s Theorem for three coplanar concurrent forces $\\vec{F}_1, \\vec{F}_2, \\vec{F}_3$ in equilibrium.',
    back: 'If $\\vec{F}_1 + \\vec{F}_2 + \\vec{F}_3 = \\vec{0}$, and $\\alpha, \\beta, \\gamma$ are the angles opposite to $F_1, F_2, F_3$ respectively:\n$$\\frac{F_1}{\\sin\\alpha} = \\frac{F_2}{\\sin\\beta} = \\frac{F_3}{\\sin\\gamma}$$'
  },
  {
    id: 'phy-nlm-09',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Shortcut',
    front: 'Three blocks $m_1, m_2, m_3$ in contact on a smooth floor are pushed by horizontal force $F$ on $m_1$. What is the acceleration and contact force between $m_1$ and $m_2$?',
    back: '- Common acceleration: $a = \\frac{F}{m_1 + m_2 + m_3}$\n- Shortcut: Contact force (or string tension) pushes/pulls whatever mass lies AHEAD of it:\n$$N_{12} = (m_2 + m_3)a = \\frac{m_2 + m_3}{m_1 + m_2 + m_3}F$$'
  },
  {
    id: 'phy-nlm-10',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Formula',
    front: 'For an ideal Atwood machine ($m_1 > m_2$, massless pulley & string), write acceleration $a$, string tension $T$, and thrust on the pulley support.',
    back: '- Acceleration: $a = \\left(\\frac{m_1 - m_2}{m_1 + m_2}\\right)g$\n- Tension: $T = \\left(\\frac{2m_1 m_2}{m_1 + m_2}\\right)g$\n- Force on pulley clamp: $F_{\\text{clamp}} = 2T = \\frac{4m_1 m_2}{m_1 + m_2}g < (m_1 + m_2)g$ (since COM accelerates downward!).'
  },
  {
    id: 'phy-nlm-11',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Formula',
    front: 'A uniform rope of mass $M$ and length $L$ lies on a smooth floor and is pulled at one end by force $F$. What is the tension $T(x)$ at distance $x$ from the pulled end?',
    back: 'Acceleration $a = F/M$. Remaining mass behind $x$ is $M\\left(1 - \\frac{x}{L}\\right)$:\n$$T(x) = F\\left(1 - \\frac{x}{L}\\right)$$\n\nIf pulled at BOTH ends by $F_1$ (at $x=0$) and $F_2$ (at $x=L$): $T(x) = F_1\\left(1 - \\frac{x}{L}\\right) + F_2\\left(\\frac{x}{L}\\right)$.'
  },
  {
    id: 'phy-nlm-12',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Shortcut',
    front: 'State the Virtual Work Method for string constraints and the movable-pulley velocity relation.',
    back: '1. Virtual Work: For an inextensible massless string, total work by tension is ZERO:\n$$\\sum \\vec{T}\\cdot\\vec{x} = 0, \\quad \\sum \\vec{T}\\cdot\\vec{v} = 0, \\quad \\sum \\vec{T}\\cdot\\vec{a} = 0$$\n2. Movable pulley: With two parallel strands moving at $v_1, v_2$:\n$$v_p = \\frac{v_1 + v_2}{2}, \\quad a_p = \\frac{a_1 + a_2}{2}$$'
  },
  {
    id: 'phy-nlm-13',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Concept',
    front: 'What is the fundamental Wedge Constraint condition for a block staying in contact with a moving smooth wedge of angle $\\theta$?',
    back: 'The velocity (and acceleration) components of the block and the wedge PERPENDICULAR to the contact surface must be equal:\n$$v_{\\text{block},\\perp} = v_{\\text{wedge},\\perp}$$\n\nFor a block constrained to move vertically down ($a_b$) on a horizontally sliding wedge ($a_w$): $a_b\\cos\\theta = a_w\\sin\\theta \\implies a_b = a_w\\tan\\theta$.'
  },
  {
    id: 'phy-nlm-14',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Formula',
    front: 'A simple pendulum of mass $m$ hangs from the ceiling of a car accelerating horizontally at $a$. Find its equilibrium angle $\\theta$ and string tension $T$.',
    back: 'In the car’s non-inertial frame, pseudo force $ma$ acts backward. Effective gravity $\\vec{g}_{\\text{eff}} = \\vec{g} - \\vec{a}$:\n- Equilibrium angle (backward from vertical): $\\tan\\theta = \\frac{a}{g}$\n- Tension: $T = m\\sqrt{g^2 + a^2}$.'
  },
  {
    id: 'phy-nlm-15',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Shortcut',
    front: 'What horizontal acceleration $a$ must be given to a smooth wedge of angle $\\theta$ so that a block of mass $m$ on it remains stationary relative to the wedge?',
    back: 'In the wedge frame, pseudo force $ma$ acts horizontally. Balance forces along incline: $ma\\cos\\theta = mg\\sin\\theta$:\n$$a = g\\tan\\theta$$\n\nNormal reaction on block: $N = \\frac{mg}{\\cos\\theta}$.\nExternal force on (wedge $M$ + block $m$) on smooth floor: $F = (M + m)g\\tan\\theta$.'
  },
  {
    id: 'phy-nlm-16',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Formula',
    front: 'If a uniform spring of stiffness $k$ and length $L$ is cut into pieces of lengths $L_1, L_2$ (ratio $m:n$), what are the new spring constants $k_1, k_2$?',
    back: 'Spring constant is inversely proportional to natural length: $kL = \\text{constant}$.\n$$k_1 L_1 = k_2 L_2 = kL$$\n\nFor ratio $L_1 : L_2 = m : n$: $k_1 = \\frac{m+n}{m}k$ and $k_2 = \\frac{m+n}{n}k$. (Shorter spring is STIFFER!)'
  },
  {
    id: 'phy-nlm-17',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Formula',
    front: 'Write the equivalent spring constant $k_{\\text{eq}}$ for springs in Series vs Parallel.',
    back: '- Series (same force $F$, extensions add): $\\frac{1}{k_s} = \\frac{1}{k_1} + \\frac{1}{k_2} \\implies k_s = \\frac{k_1 k_2}{k_1 + k_2}$\n- Parallel (same extension $x$, forces add): $k_p = k_1 + k_2$\n\n(Exact opposite of resistors, same as capacitors!)'
  },
  {
    id: 'phy-nlm-18',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'JEE Trap',
    front: 'What is the CRUCIAL difference between cutting a STRING vs cutting a SPRING instantaneously ($t = 0^+$)?',
    back: '- Spring force DOES NOT change instantaneously (extension $x$ needs time to change, so $kx$ stays unchanged at $t = 0^+$!).\n- String tension CAN jump instantaneously (drops to zero or adjusts immediately at $t = 0^+$).\n\nClassic example: Mass $m_1$ (top, via spring) + $m_2$ (bottom, via string). Cut string $\\implies a_2 = g\\downarrow$, $a_1 = \\frac{m_2}{m_1}g\\uparrow$!'
  },
  {
    id: 'phy-nlm-19',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'JEE Trap',
    front: 'A massless spring balance is pulled horizontally by $10\\text{ N}$ on the left AND $10\\text{ N}$ on the right. What does it read?',
    back: 'It reads $10\\text{ N}$ (NOT $20\\text{ N}$ and NOT $0$!).\n\n- A spring balance always measures the Tension $T$ in its spring (calibrated as $T/g$ in kg).\n- A weighing machine always measures the Normal reaction $N$ exerted on its platform ($N/g$ in kg).'
  },
  {
    id: 'phy-nlm-20',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Graph',
    front: 'Describe the Friction vs Applied Force ($f$-$F$) graph for a block on a rough horizontal surface.',
    back: '1. Static region ($F < \\mu_s N$): $f_s = F$ (straight line at $45^\\circ$, self-adjusting!).\n2. Limiting friction peak: $f_{\\lim} = \\mu_s N$ (just before slipping).\n3. Kinetic region ($F > \\mu_s N$): drops slightly to constant $f_k = \\mu_k N$ ($\\mu_k < \\mu_s$).',
    diagram: 'phy-friction-graph'
  },
  {
    id: 'phy-nlm-21',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'JEE Trap',
    front: 'A $10\\text{ kg}$ block rests on a rough floor ($\\mu_s = 0.5, g = 10\\text{ m/s}^2$). A horizontal force of $30\\text{ N}$ is applied. What is the friction force?',
    back: '$30\\text{ N}$ (NOT $50\\text{ N}$!).\n\nLimiting friction is $f_{\\lim} = \\mu_s N = 0.5 \\times 100 = 50\\text{ N}$. Since applied force $30\\text{ N} < 50\\text{ N}$, the block stays at rest and static friction adjusts to $f_s = F_{\\text{applied}} = 30\\text{ N}$.'
  },
  {
    id: 'phy-nlm-22',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Formula',
    front: 'Define Angle of Friction ($\\lambda$) and give the range of Net Contact Force ($R$) exerted by a rough surface.',
    back: 'Angle of friction $\\lambda$ is the angle between net contact force $\\vec{R} = \\vec{N} + \\vec{f}$ and normal $\\vec{N}$ at limiting friction:\n$$\\tan\\lambda = \\frac{f_{\\lim}}{N} = \\mu_s$$\n\nRange of contact force: $N \\le R \\le N\\sqrt{1 + \\mu_s^2}$.'
  },
  {
    id: 'phy-nlm-23',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Diagram',
    front: 'Define Angle of Repose ($\\theta_r$) for a block on a rough inclined plane and relate it to $\\mu_s$.',
    back: 'Angle of repose $\\theta_r$ is the maximum inclination angle at which a block just begins to slide down on its own:\n$mg\\sin\\theta_r = \\mu_s mg\\cos\\theta_r \\implies \\tan\\theta_r = \\mu_s$.\n\nSo $\\theta_r = \\lambda$ (Angle of Repose = Angle of Friction!).\n- If $\\theta \\le \\theta_r$: block stays at rest, $f_s = mg\\sin\\theta$.',
    diagram: 'phy-incline-fbd'
  },
  {
    id: 'phy-nlm-24',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Formula',
    front: 'Write the acceleration of a block sliding (a) DOWN a rough incline ($\\theta > \\theta_r$) and (b) UP a rough incline (projected upward).',
    back: 'Normal reaction $N = mg\\cos\\theta$, kinetic friction $f_k = \\mu_k mg\\cos\\theta$:\n- Sliding DOWN: $a_{\\text{down}} = g(\\sin\\theta - \\mu_k\\cos\\theta)$\n- Moving UP (retarding): $a_{\\text{up}} = g(\\sin\\theta + \\mu_k\\cos\\theta)$ (down the incline).\n\nNotice: $t_{\\text{down}} > t_{\\text{up}}$ for same distance!'
  },
  {
    id: 'phy-nlm-25',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Shortcut',
    front: 'What is the MINIMUM force $F_{\\min}$ required to just move a block of mass $m$ on a rough horizontal floor ($\\mu_s$), and at what pulling angle $\\theta$?',
    back: 'Pulling upward at angle $\\theta$ reduces $N = mg - F\\sin\\theta$:\n$F = \\frac{\\mu_s mg}{\\cos\\theta + \\mu_s\\sin\\theta}$\n$$F_{\\min} = \\frac{\\mu_s mg}{\\sqrt{1 + \\mu_s^2}} = mg\\sin\\lambda \\quad\\text{at}\\quad \\tan\\theta = \\mu_s\\;(\\theta = \\lambda)$$'
  },
  {
    id: 'phy-nlm-26',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'JEE Trap',
    front: 'Why is PULLING a block at angle $\\theta$ easier than PUSHING? When does it become IMPOSSIBLE to move a block by pushing, no matter how large $F$ is?',
    back: '- Pulling reduces $N = mg - F\\sin\\theta \\implies$ smaller friction.\n- Pushing increases $N = mg + F\\sin\\theta \\implies F = \\frac{\\mu_s mg}{\\cos\\theta - \\mu_s\\sin\\theta}$ (angle $\\theta$ below horizontal).\n- Self-locking (impossible to move!): When $\\cos\\theta - \\mu_s\\sin\\theta \\le 0$, i.e., $\\tan\\theta \\ge \\frac{1}{\\mu_s}$ (or angle from vertical $\\phi \\le \\lambda$).'
  },
  {
    id: 'phy-nlm-27',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Formula',
    front: 'A block of mass $m$ is pressed against a rough vertical wall ($\\mu_s$) by a horizontal force $F$. Find $F_{\\min}$ to hold it up and the actual friction force if $F > F_{\\min}$.',
    back: 'Here Normal force $N = F$, and friction opposes gravity ($f_{\\lim} = \\mu_s F$):\n- Minimum horizontal force: $F_{\\min} = \\frac{mg}{\\mu_s}$.\n- Trap: If $F > F_{\\min}$, block stays at rest so static friction is STILL $f_s = mg$ (NOT $\\mu_s F$!).'
  },
  {
    id: 'phy-nlm-28',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Shortcut',
    front: 'Block $m$ sits on block $M$ on a SMOOTH floor (friction $\\mu$ between blocks). Find $F_{\\max}$ so both move together when $F$ is applied on (a) lower block $M$ and (b) upper block $m$.',
    back: 'Max friction between blocks $f_{\\max} = \\mu mg$.\n- (a) $F$ on lower block $M$: $m$ is driven by $f \\le \\mu mg \\implies a_{\\max} = \\mu g$, so $F_{\\max} = (M + m)\\mu g$.\n- (b) $F$ on upper block $m$: $M$ is driven by $f \\le \\mu mg \\implies a_{\\max} = \\frac{\\mu mg}{M}$, so $F_{\\max} = (M + m)\\frac{\\mu mg}{M}$.'
  },
  {
    id: 'phy-nlm-29',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Shortcut',
    front: 'What is the maximum fraction of a uniform flexible chain of length $L$ that can hang over the edge of a rough horizontal table ($\\mu_s$) without slipping?',
    back: 'Let length $x$ hang over edge; $(L - x)$ lies on table.\nWeight of hanging part $=$ Limiting friction on table part:\n$$\\lambda x g = \\mu_s \\lambda(L - x)g \\implies \\frac{x}{L} = \\frac{\\mu_s}{1 + \\mu_s}$$'
  },
  {
    id: 'phy-nlm-30',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Formula',
    front: 'What is the range of force $F$ applied UP a rough inclined plane ($\\theta > \\theta_r$) for which a block of mass $m$ remains AT REST?',
    back: '- Just prevents sliding DOWN ($f$ acts UP): $F_{\\min} = mg(\\sin\\theta - \\mu_s\\cos\\theta)$\n- Just about to move UP ($f$ acts DOWN): $F_{\\max} = mg(\\sin\\theta + \\mu_s\\cos\\theta)$\n\nRange for equilibrium: $mg(\\sin\\theta - \\mu_s\\cos\\theta) \\le F \\le mg(\\sin\\theta + \\mu_s\\cos\\theta)$.'
  },
  {
    id: 'phy-nlm-31',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Concept',
    front: 'Is Centripetal Force a new fundamental force? What is Centrifugal Force?',
    back: '- Centripetal force ($\\frac{mv^2}{r} = m\\omega^2 r$) is NOT a separate force — it is the NET real radial inward force (provided by tension, gravity, friction, or normal).\n- Centrifugal force ($+m\\omega^2 r$, outward) is a pseudo force used ONLY in the rotating (non-inertial) frame!'
  },
  {
    id: 'phy-nlm-32',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Formula',
    front: 'What is the maximum safe speed of a vehicle turning on a FLAT rough circular road of radius $R$?',
    back: 'Static friction provides the centripetal force: $\\frac{mv^2}{R} \\le \\mu_s mg$\n$$v_{\\max} = \\sqrt{\\mu_s g R}$$\n\nNote: Independent of the vehicle’s mass! Uses static friction $\\mu_s$ (not $\\mu_k$) because tires do not skid sideways.'
  },
  {
    id: 'phy-nlm-33',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Formula',
    front: 'What is the optimum speed $v_0$ on a FRICTIONLESS banked circular road of radius $R$ and banking angle $\\theta$?',
    back: '$N\\sin\\theta = \\frac{mv_0^2}{R}$ and $N\\cos\\theta = mg$:\n$$\\tan\\theta = \\frac{v_0^2}{Rg} \\implies v_0 = \\sqrt{Rg\\tan\\theta}$$\n\nAt this exact speed, zero sideways friction is required (no wear & tear on tires!).'
  },
  {
    id: 'phy-nlm-34',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Formula',
    front: 'Write the maximum ($v_{\\max}$) and minimum ($v_{\\min}$) safe speeds on a ROUGH banked road (angle $\\theta$, friction $\\mu_s$, radius $R$).',
    back: '- Max speed (friction acts DOWN incline): $v_{\\max} = \\sqrt{Rg\\left(\\frac{\\tan\\theta + \\mu_s}{1 - \\mu_s\\tan\\theta}\\right)} = \\sqrt{Rg\\tan(\\theta + \\lambda)}$\n- Min speed (friction acts UP incline, for $\\theta > \\lambda$): $v_{\\min} = \\sqrt{Rg\\left(\\frac{\\tan\\theta - \\mu_s}{1 + \\mu_s\\tan\\theta}\\right)} = \\sqrt{Rg\\tan(\\theta - \\lambda)}$.'
  },
  {
    id: 'phy-nlm-35',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Formula',
    front: 'By what angle $\\theta$ from the vertical must a cyclist lean inward while taking a flat circular turn of radius $R$ at speed $v$?',
    back: 'Net contact force $\\vec{R} = \\vec{N} + \\vec{f}$ must pass through the cyclist’s COM to prevent toppling:\n$$\\tan\\theta = \\frac{f}{N} = \\frac{mv^2/R}{mg} = \\frac{v^2}{Rg}$$'
  },
  {
    id: 'phy-nlm-36',
    chapterId: 'phy-nlm',
    subject: 'physics',
    chapter: 'Laws of Motion & Friction',
    tag: 'Shortcut',
    front: 'State Galileo’s Smooth-Chord Theorem: A bead slides from rest down any smooth straight chord drawn from the TOPMOST point of a vertical circle of diameter $D$. What is the time taken?',
    back: 'Chord length $l = D\\cos\\theta$, acceleration along chord $a = g\\cos\\theta$:\n$$t = \\sqrt{\\frac{2l}{a}} = \\sqrt{\\frac{2D\\cos\\theta}{g\\cos\\theta}} = \\sqrt{\\frac{2D}{g}}$$\n\nRemarkable result: The time is IDENTICAL for ALL chords, completely independent of the angle $\\theta$!'
  },

  // ==================== 4. WORK, ENERGY, POWER & CIRCULAR (36 cards) ====================
  {
    id: 'phy-wep-01',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Concept',
    front: 'Is Work done by a force frame-independent? Give a quick example.',
    back: 'NO! Work $W = \\vec{F}\\cdot\\vec{s}$ depends on the frame of reference because displacement $\\vec{s}$ depends on the observer’s frame (even though $\\vec{F}$ is same in all inertial frames).\n\nExample: A passenger holding a suitcase in a moving train does ZERO work in the train frame, but non-zero work in the ground frame if train accelerates!'
  },
  {
    id: 'phy-wep-02',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Formula',
    front: 'How do you compute Work done by a variable force $\\vec{F}(x,y,z)$?',
    back: '$$W = \\int \\vec{F}\\cdot d\\vec{r} = \\int F_x\\,dx + \\int F_y\\,dy + \\int F_z\\,dz$$\n\nIn 1D, signed area under the $F$-$x$ graph equals Work done $W$.'
  },
  {
    id: 'phy-wep-03',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Formula',
    front: 'What is the work done BY the spring force vs BY an external agent slowly stretching a spring from extension $x_1$ to $x_2$?',
    back: '- Work BY spring force: $W_{\\text{spring}} = -\\frac{1}{2}k(x_2^2 - x_1^2) = \\frac{1}{2}k(x_1^2 - x_2^2)$\n- Work BY external agent (slowly, $\\Delta K = 0$): $W_{\\text{ext}} = +\\frac{1}{2}k(x_2^2 - x_1^2) = \\Delta U_s$.\n\nTrap: Work to stretch from $x$ to $2x$ is $3$ times the work from $0$ to $x$!'
  },
  {
    id: 'phy-wep-04',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'JEE Trap',
    front: 'Can friction (static OR kinetic) do POSITIVE work on a body?',
    back: 'YES! Friction can do negative, zero, OR POSITIVE work on a single body!\n- Positive static friction: Upper block accelerated by lower block.\n- Positive kinetic friction: Parcel dropped onto a moving conveyor belt (kinetic friction speeds it up!).\n\nNote: Total work by kinetic friction on the TWO-BODY SYSTEM together is ALWAYS negative ($W_{\\text{sys}} = -f_k s_{\\text{rel}} < 0$); total work by static friction on a two-body system is ALWAYS ZERO!'
  },
  {
    id: 'phy-wep-05',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'JEE Trap',
    front: 'Is the work done by Normal Reaction $N$ or Tension $T$ always zero?',
    back: 'NO! For an individual body, $W_N$ and $W_T$ can be non-zero (e.g., normal force of an ascending lift floor does POSITIVE work on a person; tension lifts $m_2$ in an Atwood machine).\n\nHowever, for a connected system (ideal string / rigid contact), the SUM of works by internal tension or internal normal pairs is ALWAYS ZERO ($\\sum W_T = 0$, $\\sum W_N = 0$).'
  },
  {
    id: 'phy-wep-06',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Formula',
    front: 'State the Work–Energy Theorem (WET). Does it hold for non-conservative forces and non-inertial frames?',
    back: '$$W_{\\text{all forces}} = W_{\\text{cons}} + W_{\\text{non-cons}} + W_{\\text{ext}} + W_{\\text{pseudo}} = \\Delta K = K_f - K_i$$\n\nYES! WET is universally valid for ALL forces (conservative, friction, external) AND in non-inertial frames (provided you include $W_{\\text{pseudo}}$!).'
  },
  {
    id: 'phy-wep-07',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Shortcut',
    front: 'Relate Kinetic Energy $K$ and Linear Momentum $p$. What is the percentage change in $K$ if $p$ increases by $100\\%$ vs $2\\%$?',
    back: '$K = \\frac{p^2}{2m} \\iff p = \\sqrt{2mK}$.\n- Small change ($< 5\\%$): $\\frac{\\Delta K}{K} \\approx 2\\frac{\\Delta p}{p}$ (so $+2\\%$ in $p \\implies +4\\%$ in $K$).\n- Large change: NEVER use $2\\%$ rule! Use exact ratio: if $p \\to 2p$ ($+100\\%$), $K \\to 4K$ ($+300\\%$, NOT $+200\\%$!).'
  },
  {
    id: 'phy-wep-08',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Concept',
    front: 'State the 3 equivalent defining properties of a Conservative Force.',
    back: '1. Work done is path-independent (depends only on initial and final positions).\n2. Work done over ANY closed loop is ZERO: $\\oint \\vec{F}\\cdot d\\vec{r} = 0$.\n3. Curl is identically zero ($\\nabla \\times \\vec{F} = \\vec{0}$), so $\\vec{F} = -\\nabla U$.\n\nExamples: Gravity, Spring force, Electrostatic force. (Non-conservative: Friction, Viscous drag, Induced electric field).'
  },
  {
    id: 'phy-wep-09',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Concept',
    front: 'How is change in Potential Energy $\\Delta U$ defined, and can it be defined for friction?',
    back: '$$\\Delta U = U_f - U_i = -W_{\\text{conservative}} = -\\int_i^f \\vec{F}_c \\cdot d\\vec{r}$$\n\n- Potential energy is defined ONLY for conservative forces (NEVER for friction!).\n- Only $\\Delta U$ is physically meaningful; the zero reference of $U$ is arbitrary.'
  },
  {
    id: 'phy-wep-10',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Formula',
    front: 'Given potential energy $U(x, y, z)$, how do you find the conservative force vector $\\vec{F}$?',
    back: '$$\\vec{F} = -\\nabla U = -\\left(\\frac{\\partial U}{\\partial x}\\hat{i} + \\frac{\\partial U}{\\partial y}\\hat{j} + \\frac{\\partial U}{\\partial z}\\hat{k}\\right)$$\n\nIn 1D: $F = -\\frac{dU}{dx} = -(\\text{slope of } U\\text{-}x\\text{ graph})$. Force always points toward decreasing $U$!'
  },
  {
    id: 'phy-wep-11',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Graph',
    front: 'How do you identify Stable, Unstable, and Neutral Equilibrium from a potential energy function $U(x)$?',
    back: 'Equilibrium requires $F = -\\frac{dU}{dx} = 0$:\n- Stable Equilibrium: $U$ is a local MINIMUM $\\implies \\frac{d^2U}{dx^2} > 0$ (concave UP $\\cup$).\n- Unstable Equilibrium: $U$ is a local MAXIMUM $\\implies \\frac{d^2U}{dx^2} < 0$ (concave DOWN $\\cap$).\n- Neutral Equilibrium: $U = \\text{const}$ over a region $\\implies \\frac{d^2U}{dx^2} = 0$.'
  },
  {
    id: 'phy-wep-12',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Concept',
    front: 'When is Total Mechanical Energy $E = K + U$ conserved?',
    back: '$K_i + U_i = K_f + U_f$ holds whenever ALL non-conservative and external forces do ZERO net work ($W_{\\text{nc}} + W_{\\text{ext}} = 0$).\n\nNote: Non-conservative forces like static friction or normal reaction CAN be present and mechanical energy is STILL conserved if they do zero work!'
  },
  {
    id: 'phy-wep-13',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Formula',
    front: 'Write the generalized Mechanical Energy equation when friction or an external agent DOES work.',
    back: '$$W_{\\text{ext}} + W_{\\text{non-cons}} = \\Delta E_{\\text{mech}} = (K_f + U_f) - (K_i + U_i)$$\n\nEquivalently: $K_i + U_i + W_{\\text{ext}} = K_f + U_f + |W_{\\text{friction}}|$ (Initial energy + input = Final energy + heat lost).'
  },
  {
    id: 'phy-wep-14',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Shortcut',
    front: 'A uniform chain of mass $M$, length $L$ lies on a smooth table with $\\frac{1}{n}$-th of its length hanging over the edge. What is the minimum work required to pull it completely onto the table?',
    back: 'Hanging mass $= \\frac{M}{n}$; its COM is at depth $\\frac{L}{2n}$ below the table:\n$$W = \\Delta U = \\left(\\frac{M}{n}\\right)g\\left(\\frac{L}{2n}\\right) = \\frac{MgL}{2n^2}$$\n\nExample: If $\\frac{1}{3}$ hangs, $W = \\frac{MgL}{18}$.'
  },
  {
    id: 'phy-wep-15',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Shortcut',
    front: 'A block of mass $m$ is slowly dragged up a rough curved or straight incline of horizontal base $b$ and vertical height $h$ (friction $\\mu$). What is the work done by friction?',
    back: 'On any tiny element $ds$ at angle $\\theta$: $dW_f = -\\mu(mg\\cos\\theta)\\,ds = -\\mu mg\\,dx$.\nIntegrating over the whole path:\n$$W_f = -\\mu mg b$$\n\nTotal minimum work by agent $= mgh + \\mu mg b$ — completely independent of the incline profile (provided block doesn’t lift off)!'
  },
  {
    id: 'phy-wep-16',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Formula',
    front: 'A block of mass $m$ drops from height $h$ onto a vertical massless spring of stiffness $k$. Write the energy equation for max compression $x_{\\max}$ and where speed is MAX!',
    back: '- Max compression ($v = 0$): $mg(h + x_{\\max}) = \\frac{1}{2}kx_{\\max}^2$ (don’t forget the $+x_{\\max}$ in height drop!).\n- Max speed ($a = 0$, NOT at first contact!): Occurs at equilibrium compression $x_0 = \\frac{mg}{k}$ where upward spring force balances $mg$.'
  },
  {
    id: 'phy-wep-17',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'JEE Trap',
    front: 'A mass $m$ is attached to an unstretched vertical spring ($k$). Compare its maximum extension when (a) lowered SLOWLY vs (b) released SUDDENLY from rest.',
    back: '- (a) Lowered slowly (force balance $kx = mg$): $x_{\\text{eq}} = \\frac{mg}{k}$.\n- (b) Released suddenly (energy conservation $mgx = \\frac{1}{2}kx^2$): $x_{\\max} = \\frac{2mg}{k}$ (TWICE the equilibrium extension!).\n\nTrap: When lowered slowly, the hand absorbs $\\frac{m^2g^2}{2k}$ of energy.'
  },
  {
    id: 'phy-wep-18',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Formula',
    front: 'Write formulas for Instantaneous Power $P$ and Average Power $P_{\\text{avg}}$, plus unit conversions.',
    back: '- $P_{\\text{inst}} = \\frac{dW}{dt} = \\vec{F}\\cdot\\vec{v} = Fv\\cos\\theta$\n- $P_{\\text{avg}} = \\frac{\\Delta W}{\\Delta t} = \\frac{\\Delta K}{\\Delta t}$ (for net force)\n- $1\\text{ hp} = 746\\text{ W}$, $1\\text{ kWh} = 3.6 \\times 10^6\\text{ J}$ (unit of energy, NOT power!).'
  },
  {
    id: 'phy-wep-19',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Shortcut',
    front: 'A body of mass $m$ starts from rest and is driven by a CONSTANT POWER $P$. How do $v$, $x$, and $a$ scale with time $t$?',
    back: 'Since $\\frac{1}{2}mv^2 = Pt$:\n- Speed: $v = \\sqrt{\\frac{2P}{m}}\\,t^{1/2} \\propto t^{1/2}$\n- Displacement: $x = \\frac{2}{3}\\sqrt{\\frac{2P}{m}}\\,t^{3/2} \\propto t^{3/2}$\n- Acceleration: $a = \\frac{P}{mv} \\propto t^{-1/2}$ (and Force $F \\propto t^{-1/2}$).'
  },
  {
    id: 'phy-wep-20',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Formula',
    front: 'A water pump lifts water from depth $h$ and ejects it horizontally at speed $v$ through a nozzle of area $A$ (density $\\rho$). What is the required power $P$?',
    back: 'Mass flow rate $\\frac{dm}{dt} = \\rho Av$. Each kg needs PE $gh$ + KE $\\frac{1}{2}v^2$:\n$$P = \\frac{dm}{dt}\\left(gh + \\frac{1}{2}v^2\\right) = \\rho Av\\left(gh + \\frac{1}{2}v^2\\right)$$\n\nIf pump efficiency is $\\eta$: $P_{\\text{input}} = \\frac{P}{\\eta}$.'
  },
  {
    id: 'phy-wep-21',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Formula',
    front: 'In non-uniform circular motion of radius $r$, write the Centripetal acceleration $a_c$, Tangential acceleration $a_t$, and Net acceleration $a_{\\text{net}}$.',
    back: '- Centripetal (changes direction): $a_c = \\frac{v^2}{r} = \\omega^2 r = \\omega v$ (radially inward)\n- Tangential (changes speed): $a_t = \\frac{dv}{dt} = \\alpha r$ (along tangent)\n- Net: $a_{\\text{net}} = \\sqrt{a_c^2 + a_t^2}$, angle with radius $\\tan\\phi = \\frac{a_t}{a_c}$.\n\nVector form: $\\vec{a} = \\vec{\\alpha}\\times\\vec{r} + \\vec{\\omega}\\times\\vec{v}$.'
  },
  {
    id: 'phy-wep-22',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Concept',
    front: 'In circular motion, distinguish between $\\left|\\frac{d\\vec{v}}{dt}\\right|$ and $\\frac{d|\\vec{v}|}{dt}$. How much work does centripetal force do?',
    back: '- $\\left|\\frac{d\\vec{v}}{dt}\\right| = |\\vec{a}_{\\text{net}}| = \\sqrt{a_c^2 + a_t^2}$ (magnitude of total acceleration).\n- $\\frac{d|\\vec{v}|}{dt} = \\frac{dv}{dt} = a_t$ (tangential acceleration ONLY!).\n- Work done by centripetal force is ALWAYS ZERO because $\\vec{F}_c \\perp \\vec{v}$ at every instant.'
  },
  {
    id: 'phy-wep-23',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Formula',
    front: 'A bob of mass $m$ tied to a light STRING of length $R$ just completes a vertical circle. State the minimum speeds and tensions at Bottom, Horizontal, and Top.',
    back: 'Critical condition: $T_{\\text{top}} = 0 \\implies v_{\\text{top}} = \\sqrt{gR}$.\n- Bottom: $v_B = \\sqrt{5gR}$, $T_B = 6mg$\n- Horizontal: $v_H = \\sqrt{3gR}$, $T_H = 3mg$\n- Top: $v_T = \\sqrt{gR}$, $T_T = 0$.\n\n(Same results for a block looping inside a smooth circular vertical track!)'
  },
  {
    id: 'phy-wep-24',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Shortcut',
    front: 'For ANY vertical circular loop completed by a mass $m$ on a string (with bottom speed $u \\ge \\sqrt{5gR}$), what is $T_{\\text{bottom}} - T_{\\text{top}}$?',
    back: '$$T_{\\text{bottom}} - T_{\\text{top}} = 6mg$$\n\nAlways $6mg$, completely independent of $u$ and $R$!\nAlso: $T_{\\text{bottom}} - T_{\\text{horizontal}} = 3mg$ and $T_{\\text{horizontal}} - T_{\\text{top}} = 3mg$.'
  },
  {
    id: 'phy-wep-25',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'JEE Trap',
    front: 'How does the minimum bottom speed to complete a vertical circle change if the string is replaced by a MASSLESS RIGID ROD (or a bead on a circular wire)?',
    back: 'A rigid rod can exert an outward normal force (it cannot go slack!), so $v_{\\text{top}} = 0$ is sufficient!\n- Bottom: $v_{\\min} = \\sqrt{4gR} = 2\\sqrt{gR}$ (NOT $\\sqrt{5gR}$!)\n- Horizontal: $v_H = \\sqrt{2gR}$\n- Top: $v_T = 0$ (rod pushes up with $mg$).'
  },
  {
    id: 'phy-wep-26',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Concept',
    front: 'For a mass on a string of length $R$ given horizontal speed $u$ at the lowest point, classify its motion across all ranges of $u$.',
    back: '1. $0 < u \\le \\sqrt{2gR}$: Oscillates in the lower semicircle ($v$ becomes $0$ before $T = 0$).\n2. $\\sqrt{2gR} < u < \\sqrt{5gR}$: Leaves circular path in the upper semicircle ($T$ becomes $0$ while $v \\ne 0$) and follows a parabolic trajectory!\n3. $u \\ge \\sqrt{5gR}$: Completes full vertical circular motion.'
  },
  {
    id: 'phy-wep-27',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Shortcut',
    front: 'If a bob on a string ($R$) is launched at bottom with $\\sqrt{2gR} < u < \\sqrt{5gR}$, at what angle $\\phi$ ABOVE the horizontal (or height $h$ from bottom) does the string slack?',
    back: 'Setting $T = 0$ gives $v^2 = gR\\sin\\phi$, combined with $v^2 = u^2 - 2gR(1 + \\sin\\phi)$:\n$$\\sin\\phi = \\frac{u^2 - 2gR}{3gR}, \\qquad h_{\\text{slack}} = \\frac{u^2 + gR}{3g}$$\n\n(Note: $\\cos\\theta = \\frac{u^2 - 2gR}{3gR}$ if $\\theta$ is measured from the upward vertical.)'
  },
  {
    id: 'phy-wep-28',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Shortcut',
    front: 'A small block slides from rest from the top of a smooth fixed hemisphere of radius $R$. At what angle $\\theta$ (from vertical) and height does it lose contact?',
    back: 'Set $N = mg\\cos\\theta - \\frac{mv^2}{R} = 0$ and $\\frac{1}{2}mv^2 = mgR(1 - \\cos\\theta)$:\n$$\\cos\\theta = \\frac{2}{3} \\;(\\theta \\approx 48.2^\\circ)$$\n\n- Height above ground: $h = \\frac{2R}{3}$ (vertical drop $= \\frac{R}{3}$).\n- Speed at separation: $v = \\sqrt{\\frac{2}{3}gR}$.'
  },
  {
    id: 'phy-wep-29',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Formula',
    front: 'For a Conical Pendulum (length $L$, angle $\\theta$ with vertical, horizontal circle radius $r = L\\sin\\theta$), write Tension $T$, speed $v$, and Time Period $T_p$.',
    back: '$T\\cos\\theta = mg$ and $T\\sin\\theta = \\frac{mv^2}{r}$:\n- Tension: $T = \\frac{mg}{\\cos\\theta}$\n- Speed: $v = \\sqrt{gr\\tan\\theta}$\n- Time period: $T_p = 2\\pi\\sqrt{\\frac{L\\cos\\theta}{g}} = 2\\pi\\sqrt{\\frac{h}{g}}$ (depends ONLY on vertical height $h$!).'
  },
  {
    id: 'phy-wep-30',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Formula',
    front: 'In a “Death Well” / Rotor (vertical cylinder of radius $R$, friction $\\mu_s$), what is the minimum angular speed $\\omega_{\\min}$ so a rider doesn’t slip down?',
    back: 'Wall provides centripetal normal force $N = m\\omega^2 R$. Upward static friction must balance weight: $\\mu_s N \\ge mg$.\n$$\\omega_{\\min} = \\sqrt{\\frac{g}{\\mu_s R}} \\quad\\text{or}\\quad v_{\\min} = \\sqrt{\\frac{gR}{\\mu_s}}$$\n\nIndependent of the rider’s mass!'
  },
  {
    id: 'phy-wep-31',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Formula',
    front: 'Compare the Normal reaction on a car crossing (a) the top of a CONVEX bridge and (b) the bottom of a CONCAVE dip (both radius $R$, speed $v$).',
    back: '- Convex bridge (crest): $N = mg - \\frac{mv^2}{R}$ (feels lighter; loses contact when $v \\ge \\sqrt{gR}$!).\n- Concave bridge (dip): $N = mg + \\frac{mv^2}{R}$ (feels heavier; maximum stress on bridge!).'
  },
  {
    id: 'phy-wep-32',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Formula',
    front: 'Write both formulas for the Radius of Curvature $R_c$ of a curved trajectory: (a) dynamical and (b) calculus form.',
    back: '(a) Dynamical: $R_c = \\frac{v^2}{a_\\perp}$ (where $a_\\perp$ is acceleration perpendicular to velocity $\\vec{v}$).\n(b) Calculus form for $y = f(x)$:\n$$R_c = \\frac{\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^{3/2}}{\\left|\\frac{d^2y}{dx^2}\\right|}$$'
  },
  {
    id: 'phy-wep-33',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Shortcut',
    front: 'A uniform thin circular ring of mass $M$ and radius $R$ rotates in its own plane about its center at angular speed $\\omega$. What is the tension $T$ in the ring?',
    back: 'Consider a small element $dm = \\frac{M}{2\\pi}\\,d\\theta$: $2T\\sin(d\\theta/2) = dm\\,\\omega^2 R \\implies T\\,d\\theta = \\frac{M}{2\\pi}\\omega^2 R\\,d\\theta$:\n$$T = \\frac{M\\omega^2 R}{2\\pi} = \\lambda v^2$$\n\n(Maximum safe $\\omega$ before breaking: $\\omega_{\\max} = \\sqrt{\\frac{2\\pi T_{\\text{break}}}{MR}} = \\frac{1}{R}\\sqrt{\\frac{\\sigma_{\\text{break}}}{\\rho}}$.)'
  },
  {
    id: 'phy-wep-34',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Graph',
    front: 'On a $U(x)$ vs $x$ graph with a horizontal total mechanical energy line $E$, how do you locate Allowed regions, Forbidden regions, and Turning points?',
    back: 'Since $K = E - U(x) \\ge 0$:\n- Allowed region: Where $U(x) \\le E$ (curve lies BELOW the $E$ line).\n- Forbidden region: Where $U(x) > E$ ($K < 0$, classically impossible!).\n- Turning points: Intersection points where $U(x) = E$ ($K = 0, v = 0$; particle reverses direction).'
  },
  {
    id: 'phy-wep-35',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Shortcut',
    front: 'How do you quickly test if a 2D force $\\vec{F} = F_x(x,y)\\hat{i} + F_y(x,y)\\hat{j}$ is CONSERVATIVE?',
    back: 'Check if:\n$$\\frac{\\partial F_x}{\\partial y} = \\frac{\\partial F_y}{\\partial x}$$\n\n- Example 1: $\\vec{F} = y\\hat{i} + x\\hat{j} \\implies 1 = 1$ (Conservative, $U = -xy$).\n- Example 2: $\\vec{F} = y\\hat{i} - x\\hat{j} \\implies 1 \\ne -1$ (Non-conservative!).'
  },
  {
    id: 'phy-wep-36',
    chapterId: 'phy-wep',
    subject: 'physics',
    chapter: 'Work, Energy, Power & Circular',
    tag: 'Shortcut',
    front: 'A smooth bead sits on a vertical circular wire hoop of radius $R$ rotating about its vertical diameter at angular speed $\\omega$. At what angle $\\theta$ from the lowest point is it in equilibrium?',
    back: 'Balance centrifugal & gravity components along hoop: $N\\sin\\theta = m\\omega^2(R\\sin\\theta)$ and $N\\cos\\theta = mg$:\n- For $\\omega \\le \\sqrt{\\frac{g}{R}}$: only stable equilibrium at bottom ($\\theta = 0$).\n- For $\\omega > \\sqrt{\\frac{g}{R}}$: rises to $\\cos\\theta = \\frac{g}{\\omega^2 R}$!'
  },

  // ==================== 5. CENTRE OF MASS & COLLISIONS (36 cards) ====================
  {
    id: 'phy-com-01',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Formula',
    front: 'Write the Position, Velocity, and Acceleration of the Centre of Mass (COM) for discrete particles and continuous bodies.',
    back: 'Discrete: $\\vec{r}_{\\text{cm}} = \\frac{\\sum m_i \\vec{r}_i}{\\sum m_i}$, $\\vec{v}_{\\text{cm}} = \\frac{\\sum m_i \\vec{v}_i}{M}$, $\\vec{a}_{\\text{cm}} = \\frac{\\sum m_i \\vec{a}_i}{M} = \\frac{\\vec{F}_{\\text{ext}}}{M}$.\n\nContinuous: $\\vec{r}_{\\text{cm}} = \\frac{\\int \\vec{r}\\,dm}{\\int dm}$.\nNote: Internal forces NEVER affect $\\vec{a}_{\\text{cm}}$!'
  },
  {
    id: 'phy-com-02',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Shortcut',
    front: 'Two masses $m_1$ and $m_2$ are separated by distance $d$. Where does their Centre of Mass lie?',
    back: 'Distance of COM from $m_1$ and $m_2$:\n$$r_1 = \\frac{m_2 d}{m_1 + m_2}, \\qquad r_2 = \\frac{m_1 d}{m_1 + m_2}$$\n\nRatio: $m_1 r_1 = m_2 r_2 \\implies \\frac{r_1}{r_2} = \\frac{m_2}{m_1}$ (COM always lies closer to the HEAVIER mass!).'
  },
  {
    id: 'phy-com-03',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Formula',
    front: 'What is the COM distance from the center for (a) a uniform circular ARC of half-angle $\\alpha$ and (b) a uniform SEMICIRCULAR RING of radius $R$?',
    back: '- Circular arc (subtending angle $2\\alpha$, in radians): $y_{\\text{cm}} = \\frac{R\\sin\\alpha}{\\alpha}$\n- Semicircular ring ($\\alpha = \\pi/2$): $y_{\\text{cm}} = \\frac{2R}{\\pi}$ (along axis of symmetry).\n- Quarter ring ($\\alpha = \\pi/4$): $r_{\\text{cm}} = \\frac{2\\sqrt{2}R}{\\pi}$ ($x_{\\text{cm}} = y_{\\text{cm}} = \\frac{2R}{\\pi}$).'
  },
  {
    id: 'phy-com-04',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Formula',
    front: 'What is the COM distance from the center for (a) a uniform circular SECTOR of half-angle $\\alpha$ and (b) a uniform SEMICIRCULAR DISC of radius $R$?',
    back: '- Circular sector (half-angle $\\alpha$): $y_{\\text{cm}} = \\frac{2R\\sin\\alpha}{3\\alpha}$\n- Semicircular disc ($\\alpha = \\pi/2$): $y_{\\text{cm}} = \\frac{4R}{3\\pi}$\n- Quarter disc: $x_{\\text{cm}} = y_{\\text{cm}} = \\frac{4R}{3\\pi}$.'
  },
  {
    id: 'phy-com-05',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Formula',
    front: 'Compare the COM height above the flat circular base for a HOLLOW HEMISPHERE vs a SOLID HEMISPHERE of radius $R$.',
    back: '- Hollow hemisphere (shell): $y_{\\text{cm}} = \\frac{R}{2}$\n- Solid hemisphere: $y_{\\text{cm}} = \\frac{3R}{8}$\n\nMemory trick: Solid has more mass packed near the base, so $\\frac{3}{8}R = 0.375R < 0.5R$!'
  },
  {
    id: 'phy-com-06',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Formula',
    front: 'Compare the COM height above the base for a HOLLOW CONE vs a SOLID CONE of vertical height $h$.',
    back: '- Hollow cone (no base): $y_{\\text{cm}} = \\frac{h}{3}$ from base ($\\frac{2h}{3}$ from apex)\n- Solid cone: $y_{\\text{cm}} = \\frac{h}{4}$ from base ($\\frac{3h}{4}$ from apex)\n\n(Note: A uniform triangular lamina also has COM at $\\frac{h}{3}$ from any base!)'
  },
  {
    id: 'phy-com-07',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Formula',
    front: 'Where is the COM of a uniform rod of length $L$, and what if its linear mass density varies as $\\lambda(x) = kx^n$ from $x=0$ to $x=L$?',
    back: '- Uniform rod: $x_{\\text{cm}} = \\frac{L}{2}$.\n- Non-uniform rod with $\\lambda(x) = kx^n$: $x_{\\text{cm}} = \\frac{\\int_0^L x \\cdot kx^n\\,dx}{\\int_0^L kx^n\\,dx} = \\left(\\frac{n+1}{n+2}\\right)L$.\n\nExamples: $\\lambda \\propto x \\implies x_{\\text{cm}} = \\frac{2L}{3}$; $\\lambda \\propto x^2 \\implies x_{\\text{cm}} = \\frac{3L}{4}$.'
  },
  {
    id: 'phy-com-08',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Shortcut',
    front: 'How do you solve Cavity Problems for Centre of Mass using the Negative Mass Method?',
    back: 'Treat the removed cavity (mass $m$, COM at $\\vec{r}_m$) as a negative mass $-m$ superimposed on the complete body (mass $M$, COM at $\\vec{r}_M$):\n$$\\vec{r}_{\\text{rem}} = \\frac{M\\vec{r}_M - m\\vec{r}_m}{M - m}$$\n\nFor uniform 2D plates, replace mass with Area $A$; for uniform 3D solids, replace mass with Volume $V$!'
  },
  {
    id: 'phy-com-09',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Shortcut',
    front: 'A circular hole of radius $R/2$ is cut from a uniform disc of radius $R$ (or sphere of radius $R$), touching the outer edge and passing through the center. How much does the COM shift?',
    back: '- Uniform Disc ($A_1 = \\pi R^2$, $A_2 = \\frac{\\pi R^2}{4}$, $d = R/2$):\n  Shift $= \\frac{(1/4)(R/2)}{1 - 1/4} = \\frac{R}{6}$ away from the cavity!\n- Uniform Solid Sphere ($V_2/V_1 = 1/8$, $d = R/2$):\n  Shift $= \\frac{(1/8)(R/2)}{1 - 1/8} = \\frac{R}{14}$ away from the cavity!'
  },
  {
    id: 'phy-com-10',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Shortcut',
    front: 'A man of mass $m$ walks from one end to the other of a stationary boat/plank of mass $M$, length $L$ on smooth water/ice. How far does the boat shift?',
    back: 'Zero horizontal external force + initially at rest $\\implies \\Delta x_{\\text{cm}} = 0 \\implies \\sum m_i \\Delta x_i = 0$.\nIf boat shifts backward by $x$, man moves forward by $(L - x)$:\n$$m(L - x) = Mx \\implies x = \\frac{mL}{M + m}$$'
  },
  {
    id: 'phy-com-11',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'JEE Trap',
    front: 'A projectile explodes mid-air into two fragments of equal mass. One fragment falls vertically downward from rest. Where does the second fragment land?',
    back: 'Explosion is purely internal, so the COM continues along the ORIGINAL parabolic trajectory and lands at original range $R$!\nIf fragment 1 falls vertically at $x_1 = R/2$ (highest point):\n$$R = \\frac{m(R/2) + m x_2}{2m} \\implies x_2 = \\frac{3R}{2}$$\n\nTrap: Once ONE fragment hits the ground, external normal force acts and COM no longer follows the parabola!'
  },
  {
    id: 'phy-com-12',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Concept',
    front: 'State the Conservation of Linear Momentum. Can momentum be conserved along ONE axis even if an external force acts along another?',
    back: 'YES! Momentum conservation is component-wise:\n- If $F_{\\text{ext},x} = 0$, then $P_x = \\text{constant}$ even if gravity ($F_y = -Mg$) acts vertically!\n\nExample: A block sliding down a smooth movable wedge on a smooth floor conserves horizontal momentum ($P_x = 0$), NOT vertical momentum.'
  },
  {
    id: 'phy-com-13',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Shortcut',
    front: 'A stationary bomb (or gun + bullet) splits into two masses $m_1$ and $m_2$ releasing total kinetic energy $E$. What are their individual kinetic energies $K_1, K_2$?',
    back: 'Since $\\vec{p}_1 + \\vec{p}_2 = 0 \\implies |p_1| = |p_2| = p$, and $K = \\frac{p^2}{2m} \\propto \\frac{1}{m}$:\n$$\\frac{K_1}{K_2} = \\frac{m_2}{m_1}, \\qquad K_1 = \\left(\\frac{m_2}{m_1 + m_2}\\right)E, \\qquad K_2 = \\left(\\frac{m_1}{m_1 + m_2}\\right)E$$\n\nThe LIGHTER piece takes the LARGER share of kinetic energy!'
  },
  {
    id: 'phy-com-14',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Shortcut',
    front: 'Two blocks $m_1, m_2$ connected by a spring ($k$) on a smooth floor are given initial velocities $u_1, u_2$. Find the MAXIMUM compression $x_{\\max}$ of the spring!',
    back: 'At maximum compression (or extension), BOTH blocks move with the same velocity $v_{\\text{cm}}$ ($v_{\\text{rel}} = 0$). All relative KE converts into spring PE:\n$$\\frac{1}{2}k x_{\\max}^2 = \\frac{1}{2}\\mu (u_1 - u_2)^2 \\implies x_{\\max} = |u_1 - u_2|\\sqrt{\\frac{\\mu}{k}}$$\nwhere reduced mass $\\mu = \\frac{m_1 m_2}{m_1 + m_2}$.'
  },
  {
    id: 'phy-com-15',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Formula',
    front: 'How is the Total Kinetic Energy of a system in the Lab Frame related to the KE in the COM Frame?',
    back: '$$K_{\\text{lab}} = K_{\\text{about COM}} + \\frac{1}{2}M v_{\\text{cm}}^2$$\n\nFor a 2-body system: $K_{\\text{about COM}} = \\frac{1}{2}\\mu v_{\\text{rel}}^2$ where $\\mu = \\frac{m_1 m_2}{m_1 + m_2}$.\nImportant: In any collision without external forces, $\\frac{1}{2}M v_{\\text{cm}}^2$ is LOCKED (cannot be lost!), only $K_{\\text{about COM}}$ can be converted to heat/PE!'
  },
  {
    id: 'phy-com-16',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Concept',
    front: 'Define the Line of Impact (LOI) in a collision between two smooth spheres, and state which velocity components change.',
    back: 'The Line of Impact is the common normal at the point of contact (joining centers of the two spheres).\n- For smooth spheres, impulsive contact force acts ONLY along the LOI.\n- Velocity components perpendicular to the LOI remain UNCHANGED for each sphere individually!'
  },
  {
    id: 'phy-com-17',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Formula',
    front: 'Write Newton’s Law of Restitution (Coefficient of Restitution $e$). Along which direction is it valid?',
    back: '$$e = \\frac{\\text{Velocity of separation along LOI}}{\\text{Velocity of approach along LOI}} = \\frac{v_2 - v_1}{u_1 - u_2}$$\n\nValid ONLY along the Line of Impact! $e$ depends purely on the materials of the colliding bodies (independent of masses or initial speeds).'
  },
  {
    id: 'phy-com-18',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Concept',
    front: 'Classify collisions by coefficient of restitution $e$ and state whether Momentum and KE are conserved in each.',
    back: 'Linear momentum is conserved in ALL isolated collisions ($\\vec{F}_{\\text{ext,imp}} = 0$):\n- Elastic ($e = 1$): Initial KE $=$ Final KE ($\\Delta K = 0$).\n- Inelastic ($0 < e < 1$): Final KE $<$ Initial KE.\n- Perfectly Inelastic ($e = 0$): Bodies stick together ($v_1 = v_2$); MAXIMUM possible KE loss.\n- Superelastic ($e > 1$): Explosive/internal energy release; Final KE $>$ Initial KE.'
  },
  {
    id: 'phy-com-19',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Formula',
    front: 'Write the final velocities $v_1$ and $v_2$ after a 1D head-on ELASTIC ($e=1$) collision between $(m_1, u_1)$ and $(m_2, u_2)$.',
    back: '$$v_1 = \\left(\\frac{m_1 - m_2}{m_1 + m_2}\\right)u_1 + \\left(\\frac{2m_2}{m_1 + m_2}\\right)u_2$$\n$$v_2 = \\left(\\frac{2m_1}{m_1 + m_2}\\right)u_1 + \\left(\\frac{m_2 - m_1}{m_1 + m_2}\\right)u_2$$\n\nSuper-fast alternative: $v_1 = 2v_{\\text{cm}} - u_1$ and $v_2 = 2v_{\\text{cm}} - u_2$!'
  },
  {
    id: 'phy-com-20',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Shortcut',
    front: 'State the 3 classic special cases of 1D head-on Elastic Collision ($e=1$).',
    back: '1. Equal masses ($m_1 = m_2$): Bodies EXCHANGE velocities ($v_1 = u_2, v_2 = u_1$).\n2. Heavy hits light ($m_1 \\gg m_2$): Heavy keeps moving at $u_1$; light shoots off at $v_2 = 2u_1 - u_2$ (if $u_2 = 0$, $v_2 = 2u_1$!).\n3. Light hits heavy ($m_1 \\ll m_2$, wall at rest $u_2 = 0$): Light rebounds with $v_1 = -u_1$, heavy stays at rest.'
  },
  {
    id: 'phy-com-21',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Shortcut',
    front: 'A projectile of mass $m_1$ makes a 1D elastic collision with a STATIONARY target $m_2$. What fraction of $m_1$’s KE is transferred to $m_2$?',
    back: '$$\\frac{\\Delta K}{K_1} = \\frac{K_{2f}}{K_{1i}} = \\frac{4m_1 m_2}{(m_1 + m_2)^2}$$\n\n- Fraction retained by $m_1$: $\\left(\\frac{m_1 - m_2}{m_1 + m_2}\\right)^2$.\n- Maximum transfer ($100\\%$) occurs when $m_1 = m_2$ (basis of neutron moderators like $\\text{D}_2\\text{O}$ in reactors!).'
  },
  {
    id: 'phy-com-22',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Formula',
    front: 'Write the general final velocities $v_1, v_2$ in a 1D collision with arbitrary coefficient of restitution $e$.',
    back: '$$v_1 = \\frac{(m_1 - e m_2)u_1 + m_2(1 + e)u_2}{m_1 + m_2}$$\n$$v_2 = \\frac{m_1(1 + e)u_1 + (m_2 - e m_1)u_2}{m_1 + m_2}$$\n\nCompact COM form: $v_1 = v_{\\text{cm}} - e(u_1 - v_{\\text{cm}})$, $v_2 = v_{\\text{cm}} - e(u_2 - v_{\\text{cm}})$!'
  },
  {
    id: 'phy-com-23',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Formula',
    front: 'What is the EXACT loss of Kinetic Energy $\\Delta K_{\\text{loss}}$ in a 1D collision with coefficient of restitution $e$?',
    back: '$$\\Delta K_{\\text{loss}} = \\frac{1}{2}\\left(\\frac{m_1 m_2}{m_1 + m_2}\\right)(u_1 - u_2)^2(1 - e^2) = \\frac{1}{2}\\mu u_{\\text{rel}}^2 (1 - e^2)$$\n\nCheck: $e = 1 \\implies \\Delta K = 0$; $e = 0 \\implies \\Delta K_{\\max} = \\frac{1}{2}\\mu(u_1 - u_2)^2$.'
  },
  {
    id: 'phy-com-24',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Formula',
    front: 'In a Perfectly Inelastic Collision ($e = 0$) where $m_1$ hits a stationary mass $m_2$, find the common velocity $v_c$ and the fraction of KE lost.',
    back: '- Common velocity: $v_c = \\frac{m_1 u_1}{m_1 + m_2}$\n- Fraction of KE LOST: $\\frac{\\Delta K}{K_i} = \\frac{m_2}{m_1 + m_2}$\n- Fraction of KE RETAINED: $\\frac{K_f}{K_i} = \\frac{m_1}{m_1 + m_2}$.'
  },
  {
    id: 'phy-com-25',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'JEE Trap',
    front: 'In a Ballistic Pendulum (bullet $m$ at speed $u$ embeds into hanging block $M$, rising by height $h$), why can’t you equate $\\frac{1}{2}mu^2 = (m+M)gh$ directly?',
    back: 'Because embedding is PERFECTLY INELASTIC — most of the bullet’s KE is lost as heat!\nSolve in 2 strict stages:\n1. Impact (momentum conserved): $mu = (m + M)v \\implies v = \\frac{mu}{m + M}$.\n2. Swing (mechanical energy conserved): $\\frac{1}{2}(m+M)v^2 = (m+M)gh \\implies u = \\frac{m+M}{m}\\sqrt{2gh}$.'
  },
  {
    id: 'phy-com-26',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'JEE Trap',
    front: 'Is Total Kinetic Energy conserved DURING an elastic collision?',
    back: 'NO! Initial KE equals Final KE (before and after collision), NOT during contact!\n\nAt the instant of maximum deformation, both bodies move at the SAME velocity $v_{\\text{cm}}$, so KE reaches a minimum and $\\frac{1}{2}\\mu(u_1 - u_2)^2$ is temporarily stored as elastic potential energy, which is then fully restored if $e = 1$.'
  },
  {
    id: 'phy-com-27',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Shortcut',
    front: 'A smooth sphere makes an OBLIQUE (non-head-on) ELASTIC collision with an IDENTICAL stationary sphere ($m_1 = m_2$, $u_2 = 0$). What is the angle between their final velocities?',
    back: 'Always $90^\\circ$ ($\\theta_1 + \\theta_2 = 90^\\circ$)! \n\nProof: $\\vec{u}_1 = \\vec{v}_1 + \\vec{v}_2$ (momentum) and $u_1^2 = v_1^2 + v_2^2$ (KE) $\\implies 2\\vec{v}_1\\cdot\\vec{v}_2 = 0 \\implies \\vec{v}_1 \\perp \\vec{v}_2$!'
  },
  {
    id: 'phy-com-28',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Formula',
    front: 'A ball strikes a smooth fixed floor at speed $u$ making angle $\\alpha$ with the NORMAL (coefficient of restitution $e$). Find rebound speed $v$ and rebound angle $\\beta$ with the normal.',
    back: 'Parallel component unchanged ($v\\sin\\beta = u\\sin\\alpha$); normal component multiplies by $e$ ($v\\cos\\beta = eu\\cos\\alpha$):\n- Rebound speed: $v = u\\sqrt{\\sin^2\\alpha + e^2\\cos^2\\alpha}$\n- Rebound angle: $\\tan\\beta = \\frac{\\tan\\alpha}{e}$ (so $\\beta > \\alpha$ for $e < 1$!).'
  },
  {
    id: 'phy-com-29',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Formula',
    front: 'A ball is dropped from height $h$ onto a fixed floor (restitution $e$). What are its speed $v_n$ and maximum height $h_n$ after the $n$-th bounce?',
    back: 'Impact speed before 1st bounce: $v_0 = \\sqrt{2gh}$.\n- Speed after $n$-th bounce: $v_n = e^n v_0 = e^n\\sqrt{2gh}$\n- Height after $n$-th bounce: $h_n = e^{2n} h$\n- Therefore $e = \\sqrt{\\frac{h_1}{h}}$ (easy experimental way to measure $e$!).'
  },
  {
    id: 'phy-com-30',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Shortcut',
    front: 'A ball is dropped from height $h$ onto a floor with coefficient of restitution $e$. What is the TOTAL DISTANCE travelled before coming to rest?',
    back: '$H_{\\text{total}} = h + 2h_1 + 2h_2 + \\dots = h + 2h(e^2 + e^4 + e^6 + \\dots)$:\n$$H_{\\text{total}} = h\\left(\\frac{1 + e^2}{1 - e^2}\\right)$$\n\nAverage speed during the entire motion: $v_{\\text{avg}} = \\frac{H_{\\text{total}}}{T_{\\text{total}}}$.'
  },
  {
    id: 'phy-com-31',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Shortcut',
    front: 'A ball is dropped from height $h$ onto a floor with restitution $e$. What is the TOTAL TIME taken until it stops bouncing?',
    back: 'Let $t_0 = \\sqrt{\\frac{2h}{g}}$. Total time $= t_0 + 2et_0 + 2e^2 t_0 + \\dots$:\n$$T_{\\text{total}} = \\sqrt{\\frac{2h}{g}}\\left(\\frac{1 + e}{1 - e}\\right)$$\n\nNotice: $H_{\\text{total}}$ has $e^2$, while $T_{\\text{total}}$ has $e$!'
  },
  {
    id: 'phy-com-32',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Shortcut',
    front: 'A projectile launched on a smooth horizontal floor has initial range $R_0$ and bounces repeatedly with restitution $e$. Find the $n$-th bounce range and total horizontal distance before pure sliding.',
    back: 'Horizontal velocity $u_x$ stays constant; vertical velocity after $n$-th bounce is $e^n u_y$, so $T_n = e^n T_0$:\n- Range of $n$-th hop: $R_n = e^n R_0$\n- Total horizontal distance during bouncing: $R_{\\text{total}} = R_0(1 + e + e^2 + \\dots) = \\frac{R_0}{1 - e}$.'
  },
  {
    id: 'phy-com-33',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Concept',
    front: 'Define Impulse of Deformation ($J_d$) and Impulse of Restitution ($J_r$). How are they related to $e$?',
    back: '- $J_d$: Impulse exchanged from first contact to instant of maximum deformation ($v_1 = v_2 = v_{\\text{cm}}$).\n- $J_r$: Impulse exchanged from maximum deformation to separation.\n$$e = \\frac{J_r}{J_d}, \\qquad J_{\\text{total}} = J_d + J_r = (1 + e)J_d = \\mu(1 + e)(u_1 - u_2)$$'
  },
  {
    id: 'phy-com-34',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Formula',
    front: 'A horizontal water jet (density $\\rho$, area $A$, speed $v$) hits a fixed vertical plate normally. Find the force $F$ if water (a) stops dead ($e=0$), (b) rebounds elastically ($e=1$), or (c) rebounds with restitution $e$.',
    back: 'Mass hitting per second $\\frac{dm}{dt} = \\rho Av$. Force $F = \\frac{dm}{dt}\\Delta v$:\n- (a) Stops dead / slides along plate ($e = 0$): $F = \\rho A v^2$\n- (b) Elastic rebound ($e = 1$): $F = 2\\rho A v^2$\n- (c) General restitution $e$: $F = (1 + e)\\rho A v^2$.'
  },
  {
    id: 'phy-com-35',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'Formula',
    front: 'Write Tsiolkovsky’s Rocket Velocity Equation (in free space and in uniform gravity $g$).',
    back: 'Initial mass $m_0$, instantaneous mass $m$, initial speed $v_0$, exhaust speed $v_{\\text{rel}}$:\n- In gravity-free space: $v = v_0 + v_{\\text{rel}}\\ln\\left(\\frac{m_0}{m}\\right)$\n- Vertical flight in uniform $g$: $v = v_0 + v_{\\text{rel}}\\ln\\left(\\frac{m_0}{m}\\right) - gt$.'
  },
  {
    id: 'phy-com-36',
    chapterId: 'phy-com',
    subject: 'physics',
    chapter: 'Centre of Mass & Collisions',
    tag: 'JEE Trap',
    front: 'A ball hits a pivoted hanging rod. Is linear momentum of (ball + rod) conserved during the collision?',
    back: 'NO! Because the hinge/pivot exerts an unknown external impulsive reaction force $\\vec{J}_{\\text{hinge}}$ during the impact!\n\nWhat IS conserved? Angular momentum $\\vec{L}$ about the HINGE is conserved (since the hinge impulse passes through the hinge and produces ZERO torque about it!).'
  },

  // ==================== 6. ROTATIONAL MOTION (36 cards) ====================
  {
    id: 'phy-rotation-01',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Formula',
    front: 'Write the equations of uniformly accelerated rotational motion and the relation between linear and angular variables.',
    back: 'For constant angular acceleration $\\alpha$:\n$\\omega = \\omega_0 + \\alpha t$, $\\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^2$, $\\omega^2 = \\omega_0^2 + 2\\alpha\\theta$, $\\theta_n = \\omega_0 + \\frac{\\alpha}{2}(2n-1)$.\n\nLinear–Angular links: $v = \\omega r$, $a_t = \\alpha r$, $a_c = \\omega^2 r$. (Finite angular displacement $\\Delta\\theta$ is NOT a vector, only infinitesimal $d\\vec{\\theta}$ is!)'
  },
  {
    id: 'phy-rotation-02',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Concept',
    front: 'Define Moment of Inertia $I$. Which 3 physical factors does it depend on (and what does it NOT depend on)?',
    back: '$$I = \\sum m_i r_i^2 = \\int r^2\\,dm$$\nDepends on: (1) Total mass, (2) Distribution of mass relative to the axis, (3) Position & orientation of the axis.\n\nDoes NOT depend on $\\omega$, $\\alpha$, or torque $\\tau$! (Note: $I$ is a tensor, treated as scalar about a fixed axis.)'
  },
  {
    id: 'phy-rotation-03',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'JEE Trap',
    front: 'Define Radius of Gyration $k$. Is $k$ equal to the distance of the Centre of Mass from the axis?',
    back: '$$I = Mk^2 \\implies k = \\sqrt{\\frac{I}{M}} = \\sqrt{\\frac{r_1^2 + r_2^2 + \\dots + r_n^2}{n}}$$ (for equal masses: RMS distance from axis!).\n\nJEE Trap: $k$ is NOT the distance of the COM! (Example: For a rod about its COM, $r_{\\text{cm}} = 0$ while $k = L/\\sqrt{12} \\ne 0$!)'
  },
  {
    id: 'phy-rotation-04',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'JEE Trap',
    front: 'State the Parallel Axis Theorem. What is the #1 JEE mistake students make when applying it?',
    back: '$$I = I_{\\text{cm}} + Md^2$$\nValid for ANY 2D or 3D rigid body, where $d$ is the perpendicular distance between the two parallel axes.\n\n#1 Trap: One of the two axes MUST pass through the COM! You CANNOT directly relate two non-COM axes $A$ and $B$ via $I_B = I_A + Md_{AB}^2$; always go $A \\to \\text{COM} \\to B$!'
  },
  {
    id: 'phy-rotation-05',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'JEE Trap',
    front: 'State the Perpendicular Axis Theorem and its STRICT domain of validity.',
    back: '$$I_z = I_x + I_y$$\nwhere $x$ and $y$ lie IN the plane of the lamina, and $z$ is perpendicular to it at their intersection.\n\nSTRICT Restriction: Valid ONLY for flat 2D planar bodies (laminae)! NEVER apply it to 3D bodies like spheres, cubes, or cylinders!'
  },
  {
    id: 'phy-rotation-06',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Formula',
    front: 'What is the Moment of Inertia of a Uniform Thin Rod (mass $M$, length $L$) about (a) its center, (b) one end, and (c) an axis inclined at angle $\\theta$ through one end?',
    back: '- (a) $\\perp$ through center: $I = \\frac{ML^2}{12}$\n- (b) $\\perp$ through one end: $I = \\frac{ML^2}{3}$\n- (c) Through one end at angle $\\theta$ to the rod: $I = \\frac{ML^2\\sin^2\\theta}{3}$ (since perpendicular distance is $x\\sin\\theta$!).'
  },
  {
    id: 'phy-rotation-07',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Formula',
    front: 'List the 4 standard Moments of Inertia of a THIN CIRCULAR RING (mass $M$, radius $R$).',
    back: '1. Axis $\\perp$ to plane through center: $MR^2$\n2. About any diameter: $\\frac{1}{2}MR^2$\n3. About a tangent in its plane: $\\frac{3}{2}MR^2$\n4. About a tangent $\\perp$ to its plane: $2MR^2$.'
  },
  {
    id: 'phy-rotation-08',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Formula',
    front: 'List the 4 standard Moments of Inertia of a UNIFORM SOLID DISC (mass $M$, radius $R$).',
    back: '1. Axis $\\perp$ to plane through center: $\\frac{1}{2}MR^2$ (same for solid cylinder about symmetry axis!)\n2. About any diameter: $\\frac{1}{4}MR^2$\n3. About a tangent in its plane: $\\frac{5}{4}MR^2$\n4. About a tangent $\\perp$ to its plane: $\\frac{3}{2}MR^2$.\n\n(Solid cylinder of length $L$ about $\\perp$ central axis: $M\\left(\\frac{R^2}{4} + \\frac{L^2}{12}\\right)$.)'
  },
  {
    id: 'phy-rotation-09',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Formula',
    front: 'What is the Moment of Inertia of an Annular Disc (or Thick Hollow Cylinder) of mass $M$, inner radius $R_1$, outer radius $R_2$ about its central axis?',
    back: '$$I = \\frac{1}{2}M(R_1^2 + R_2^2)$$\n\nNotice the PLUS sign ($R_1^2 + R_2^2$, NOT $R_2^2 - R_1^2$!). Check limits: $R_1 = 0 \\implies \\frac{1}{2}MR_2^2$ (disc); $R_1 \\to R_2 \\implies MR^2$ (ring)!'
  },
  {
    id: 'phy-rotation-10',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Formula',
    front: 'Compare the Moments of Inertia of a HOLLOW SPHERE vs a SOLID SPHERE (mass $M$, radius $R$) about a diameter and about a tangent.',
    back: '- Hollow spherical shell: Diameter $= \\frac{2}{3}MR^2$; Tangent $= \\frac{2}{3}MR^2 + MR^2 = \\frac{5}{3}MR^2$.\n- Solid sphere: Diameter $= \\frac{2}{5}MR^2$; Tangent $= \\frac{2}{5}MR^2 + MR^2 = \\frac{7}{5}MR^2$.'
  },
  {
    id: 'phy-rotation-11',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Shortcut',
    front: 'What is the MOI of a Rectangular Plate ($a \\times b$) about its central $\\perp$ axis? State the special symmetry property of a SQUARE PLATE!',
    back: '- Rectangular lamina: $I_z = \\frac{M(a^2 + b^2)}{12}$; about central axes in plane: $\\frac{Ma^2}{12}$ and $\\frac{Mb^2}{12}$.\n- Square plate ($a \\times a$): About ANY axis lying in its plane and passing through its center (including diagonals!), the MOI is IDENTICAL:\n$$I = \\frac{Ma^2}{12}$$'
  },
  {
    id: 'phy-rotation-12',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Formula',
    front: 'What is the Moment of Inertia of a HOLLOW CONE vs a SOLID CONE (mass $M$, base radius $R$) about its central symmetry axis?',
    back: '- Hollow cone: $I = \\frac{1}{2}MR^2$ (same as a disc!)\n- Solid cone: $I = \\frac{3}{10}MR^2$\n\n(Note: Both are completely independent of the cone’s height $h$!)'
  },
  {
    id: 'phy-rotation-13',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Shortcut',
    front: 'What is the MOI of a semicircular ring, quarter disc, or solid hemisphere of mass $M$ and radius $R$ about the original symmetry axis?',
    back: 'Cutting a symmetric body into radial slices does NOT change the MOI formula when expressed in terms of the slice’s OWN mass $M$!\n- Semicircular ring (mass $M$): $I = MR^2$ (about center $\\perp$ plane)\n- Quarter disc (mass $M$): $I = \\frac{1}{2}MR^2$\n- Solid hemisphere (mass $M$): $I = \\frac{2}{5}MR^2$ (about diameter through base center!).'
  },
  {
    id: 'phy-rotation-14',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Shortcut',
    front: 'How do you find the MOI of a body with a CAVITY (e.g., a disc of mass $M$, radius $R$ with a hole of radius $R/2$ touching the edge) about the original center $O$?',
    back: 'Use $I_{\\text{rem}} = I_{\\text{full}} - I_{\\text{cavity}}$ computed about the SAME axis $O$ (don’t forget Parallel Axis Theorem for the cavity!):\nFor disc ($M, R$) minus hole ($m = M/4, r = R/2$, center at $d = R/2$):\n$I_{\\text{cavity},O} = \\frac{1}{2}\\left(\\frac{M}{4}\\right)\\left(\\frac{R}{2}\\right)^2 + \\left(\\frac{M}{4}\\right)\\left(\\frac{R}{2}\\right)^2 = \\frac{3}{32}MR^2$\n$$I_{\\text{rem},O} = \\frac{1}{2}MR^2 - \\frac{3}{32}MR^2 = \\frac{13}{32}MR^2$$'
  },
  {
    id: 'phy-rotation-15',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Concept',
    front: 'Define Torque $\\vec{\\tau}$ and Couple. What is special about the torque of a Couple?',
    back: 'Torque about origin $O$: $\\vec{\\tau} = \\vec{r} \\times \\vec{F}$, magnitude $\\tau = rF\\sin\\theta = r_\\perp F$ ($r_\\perp =$ lever arm).\n\nA Couple is two equal and opposite parallel forces ($\\sum\\vec{F} = 0$) separated by distance $d$. Its torque $\\tau = Fd$ is COMPLETELY INDEPENDENT of the choice of reference point!'
  },
  {
    id: 'phy-rotation-16',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Formula',
    front: 'When is $\\vec{\\tau}_{\\text{ext}} = I\\vec{\\alpha}$ strictly valid for a rigid body?',
    back: '$\\vec{\\tau}_{\\text{ext}} = I\\vec{\\alpha}$ (without pseudo-force torques!) is valid ONLY about:\n1. A fixed axis in an inertial frame.\n2. An axis passing through the Centre of Mass (COM) — even if the COM is accelerating!\n3. An axis whose acceleration vector points directly toward/away from the COM (e.g., pure rolling contact point on flat surface).'
  },
  {
    id: 'phy-rotation-17',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Concept',
    front: 'State the two necessary and sufficient conditions for Complete Mechanical Equilibrium of a rigid body.',
    back: '1. Translational equilibrium: $\\sum \\vec{F}_{\\text{ext}} = \\vec{0}$\n2. Rotational equilibrium: $\\sum \\vec{\\tau}_{\\text{ext}} = \\vec{0}$\n\nPro tip: If $\\sum \\vec{F} = 0$ and $\\sum \\vec{\\tau} = 0$ about ONE point, then $\\sum \\vec{\\tau} = 0$ about EVERY point in space! Always pick your torque point where the most unknown forces pass.'
  },
  {
    id: 'phy-rotation-18',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Shortcut',
    front: 'A uniform ladder rests against a SMOOTH vertical wall and a ROUGH horizontal floor ($\\mu$) at angle $\\theta$ with the floor. What is the minimum $\\mu$ so it doesn’t slip?',
    back: 'Force balance: $N_f = mg$, $f = N_w$. Torque about bottom contact: $N_w(L\\sin\\theta) = mg\\left(\\frac{L}{2}\\cos\\theta\\right) \\implies N_w = \\frac{mg}{2\\tan\\theta}$.\nSince $f = N_w \\le \\mu N_f$:\n$$\\mu_{\\min} = \\frac{1}{2\\tan\\theta} = \\frac{\\cot\\theta}{2}$$'
  },
  {
    id: 'phy-rotation-19',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Formula',
    front: 'Write the Angular Momentum $\\vec{L}$ of (a) a point particle moving in a straight line and (b) a rigid body rotating about a fixed symmetry axis.',
    back: '(a) Particle: $\\vec{L} = \\vec{r} \\times \\vec{p} = m(\\vec{r} \\times \\vec{v})$, magnitude $L = mvr\\sin\\theta = mvr_\\perp$.\n(Note: Even a particle moving in a straight line has constant non-zero $L = mvd_\\perp$ about any point not on its line!)\n(b) Fixed-axis rigid body: $L = I\\omega$.'
  },
  {
    id: 'phy-rotation-20',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Formula',
    front: 'Write the total Angular Momentum $\\vec{L}_O$ of a rigid body undergoing BOTH translation and rotation about an arbitrary point $O$.',
    back: '$$\\vec{L}_O = \\vec{L}_{\\text{about COM}} + \\vec{r}_{\\text{cm}} \\times M\\vec{v}_{\\text{cm}} = I_{\\text{cm}}\\vec{\\omega} + M(\\vec{r}_{\\text{cm}} \\times \\vec{v}_{\\text{cm}})$$\n\nWatch the SIGN (clockwise vs counterclockwise)! For pure rolling of a wheel on flat floor about the bottom point $P$: $L_P = I_{\\text{cm}}\\omega + MvR = (I_{\\text{cm}} + MR^2)\\omega = I_P\\omega$.'
  },
  {
    id: 'phy-rotation-21',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'JEE Trap',
    front: 'When a spinning skater pulls in her arms (decreasing $I_1 \\to I_2$ with $\\tau_{\\text{ext}} = 0$), angular momentum $L$ is conserved. What happens to her Rotational Kinetic Energy $K$?',
    back: '$L = I_1\\omega_1 = I_2\\omega_2 \\implies \\omega_2 = \\frac{I_1}{I_2}\\omega_1$.\nSince $K = \\frac{L^2}{2I}$:\n$$\\frac{K_2}{K_1} = \\frac{I_1}{I_2} > 1$$\n\nJEE Trap: Rotational KE INCREASES (it is NOT conserved!) because the skater’s muscles do positive internal work pulling her arms inward!'
  },
  {
    id: 'phy-rotation-22',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Formula',
    front: 'Write the formulas for Rotational Work, Rotational Power, and Rotational Kinetic Energy (in terms of $\\omega$ and $L$).',
    back: '- Rotational Work: $W = \\int \\tau\\,d\\theta$ (for constant $\\tau$: $W = \\tau\\theta$)\n- Rotational Power: $P = \\tau\\omega$\n- Rotational KE: $K_{\\text{rot}} = \\frac{1}{2}I\\omega^2 = \\frac{L^2}{2I} = \\frac{1}{2}L\\omega$.'
  },
  {
    id: 'phy-rotation-23',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Formula',
    front: 'For a body in pure rolling ($v = \\omega R$, radius of gyration $k$), write its Total KE and the ratios $K_{\\text{trans}} : K_{\\text{rot}} : K_{\\text{total}}$.',
    back: '$$K_{\\text{total}} = \\frac{1}{2}Mv^2 + \\frac{1}{2}I_{\\text{cm}}\\omega^2 = \\frac{1}{2}Mv^2\\left(1 + \\frac{k^2}{R^2}\\right)$$\n- Ratio $K_{\\text{rot}} : K_{\\text{trans}} = \\frac{k^2}{R^2} : 1$\n- Fraction of KE that is rotational $= \\frac{k^2/R^2}{1 + k^2/R^2}$ (Ring: $1/2$, Disc: $1/3$, Solid sphere: $2/7$, Hollow sphere: $2/5$).'
  },
  {
    id: 'phy-rotation-24',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Formula',
    front: 'Write the Pure Rolling (no-slipping) condition on (a) a stationary ground and (b) a plank moving horizontally at velocity $v_p$, acceleration $a_p$.',
    back: 'Zero relative velocity at the contact point:\n- (a) Stationary ground: $v_{\\text{cm}} = \\omega R$ and $a_{\\text{cm}} = \\alpha R$.\n- (b) Moving plank: $v_{\\text{cm}} - \\omega R = v_p$ and $a_{\\text{cm}} - \\alpha R = a_p$.\n\nSlipping types on fixed ground: $v_{\\text{cm}} > \\omega R$ (forward slip, $f_k$ backward); $v_{\\text{cm}} < \\omega R$ (backward slip, $f_k$ forward).'
  },
  {
    id: 'phy-rotation-25',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Concept',
    front: 'In Pure Rolling of a wheel of radius $R$ at speed $v$, where is the Instantaneous Axis of Rotation (IAOR), and what is the speed of any point on the rim at angle $\\theta$ from the bottom?',
    back: 'The IAOR is the bottom contact point $P$ ($v_P = 0$, though its acceleration is $a_P = \\omega^2 R = v^2/R$ vertically UP!).\n- Speed of any rim point at angle $\\theta$ from bottom: $v(\\theta) = 2v\\sin\\left(\\frac{\\theta}{2}\\right)$\n  - Bottom ($\\theta = 0^\\circ$): $0$\n  - Horizontal diameter ($\\theta = 90^\\circ$): $\\sqrt{2}v$\n  - Topmost point ($\\theta = 180^\\circ$): $2v$.'
  },
  {
    id: 'phy-rotation-26',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'JEE Trap',
    front: 'A horizontal force $F$ pulls a rolling body at height $h$ ABOVE its center on a rough floor. At what exact height $h$ is static friction ZERO, and when does friction act FORWARD?',
    back: 'Pure rolling without friction requires $a = F/M = \\alpha R = \\frac{Fh}{Mk^2}R$:\n$$h = \\frac{k^2}{R} \\implies f = 0$$\n- If $h > \\frac{k^2}{R}$: static friction acts FORWARD (same direction as $F$!).\n- If $h < \\frac{k^2}{R}$ (e.g., pulling at axle $h = 0$): static friction acts BACKWARD.\n\n(For a solid sphere: $h = \\frac{2}{5}R$; solid disc: $h = \\frac{1}{2}R$; ring: $h = R$.)'
  },
  {
    id: 'phy-rotation-27',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Formula',
    front: 'Write the linear acceleration $a$ of a rigid body (radius $R$, radius of gyration $k$) rolling purely down an inclined plane of angle $\\theta$.',
    back: '$$a = \\frac{g\\sin\\theta}{1 + \\frac{k^2}{R^2}}$$\n\nValues of $\\beta = 1 + \\frac{k^2}{R^2}$:\n- Solid sphere: $7/5 \\implies a = \\frac{5}{7}g\\sin\\theta$\n- Solid disc / cylinder: $3/2 \\implies a = \\frac{2}{3}g\\sin\\theta$\n- Hollow sphere: $5/3 \\implies a = \\frac{3}{5}g\\sin\\theta$\n- Thin ring / hollow cylinder: $2 \\implies a = \\frac{1}{2}g\\sin\\theta$.',
    diagram: 'phy-incline-fbd'
  },
  {
    id: 'phy-rotation-28',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Formula',
    front: 'For pure rolling down an incline of angle $\\theta$, write the static friction force $f$ required and the minimum coefficient of friction $\\mu_{\\min}$ to prevent slipping.',
    back: '$$f = \\frac{mg\\sin\\theta}{1 + \\frac{R^2}{k^2}} \\qquad\\text{and}\\qquad \\mu_{\\min} = \\frac{\\tan\\theta}{1 + \\frac{R^2}{k^2}}$$\n\nValues of $\\mu_{\\min}$: Solid sphere $= \\frac{2}{7}\\tan\\theta$, Disc $= \\frac{1}{3}\\tan\\theta$, Hollow sphere $= \\frac{2}{5}\\tan\\theta$, Ring $= \\frac{1}{2}\\tan\\theta$.\nNote: Static friction acts UP the incline whether rolling DOWN or rolling UP freely!'
  },
  {
    id: 'phy-rotation-29',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Shortcut',
    front: 'A solid sphere, solid disc, hollow sphere, and ring are released from rest simultaneously at the top of an incline. In what order do they reach the bottom? Does Mass or Radius matter?',
    back: 'Order of arrival (fastest to slowest, smallest $k^2/R^2$ wins!):\n1. Solid Sphere ($2/5$) $\\to$ 2. Solid Disc ($1/2$) $\\to$ 3. Hollow Sphere ($2/3$) $\\to$ 4. Thin Ring ($1$).\n\nCompletely INDEPENDENT of Mass $M$ and Radius $R$! (A frictionless sliding block beats ALL of them with $k^2/R^2 = 0$!)'
  },
  {
    id: 'phy-rotation-30',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Formula',
    front: 'What is the speed $v$ of a body at the bottom of an incline of vertical height $h$ after pure rolling from rest?',
    back: 'By energy conservation $mgh = \\frac{1}{2}mv^2\\left(1 + \\frac{k^2}{R^2}\\right)$:\n$$v = \\sqrt{\\frac{2gh}{1 + \\frac{k^2}{R^2}}}$$\n\nTime to reach bottom along incline of length $L$: $t = \\sqrt{\\frac{2L(1 + k^2/R^2)}{g\\sin\\theta}}$.'
  },
  {
    id: 'phy-rotation-31',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'JEE Trap',
    front: 'Why is Mechanical Energy CONSERVED during pure rolling down a ROUGH incline even though friction is present?',
    back: 'Because in pure rolling on a fixed surface, the point of contact has ZERO instantaneous velocity ($v_P = 0$), so static friction does ZERO work ($dW_f = \\vec{f}_s\\cdot\\vec{v}_P\\,dt = 0$)!\n\n(Friction merely converts part of translational KE into rotational KE without generating any heat!)'
  },
  {
    id: 'phy-rotation-32',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Shortcut',
    front: 'A ball (radius $R$, gyration $k$) is projected with pure translation $v_0$ ($\\omega_0 = 0$) on a rough horizontal floor ($\\mu$). Find its final pure-rolling speed $v_f$ and time $t$ to start pure rolling.',
    back: 'Conserve angular momentum about the bottom contact line ($\\tau_{\\text{floor}} = 0$!): $Mv_0 R = Mv_f R + Mk^2(v_f/R)$:\n$$v_f = \\frac{v_0}{1 + \\frac{k^2}{R^2}}, \\qquad t = \\frac{v_0 - v_f}{\\mu g} = \\frac{v_0}{\\mu g\\left(1 + \\frac{R^2}{k^2}\\right)}$$\n\n(Solid sphere: $v_f = \\frac{5}{7}v_0$; Disc: $v_f = \\frac{2}{3}v_0$; Ring: $v_f = \\frac{1}{2}v_0$ — independent of $\\mu$!)'
  },
  {
    id: 'phy-rotation-33',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Formula',
    front: 'In an Atwood machine with a MASSIVE PULLEY (moment of inertia $I$, radius $R$, no string slipping), what is the acceleration $a$, and are $T_1, T_2$ equal?',
    back: '$T_1 \\ne T_2$! The tension difference $(T_1 - T_2)R = I\\alpha = I\\frac{a}{R}$ rotates the pulley:\n$$a = \\frac{(m_1 - m_2)g}{m_1 + m_2 + \\frac{I}{R^2}}$$\n\nEffective inertial mass added by pulley $= \\frac{I}{R^2}$ (for a uniform disc pulley of mass $M$: adds $\\frac{M}{2}$!).'
  },
  {
    id: 'phy-rotation-34',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Shortcut',
    front: 'A uniform cylinder / ring / Yo-yo (mass $m$, radius $R$, gyration $k$) unwinds vertically from a fixed string wrapped around its rim. Find its downward acceleration $a$ and string tension $T$.',
    back: 'Exact same as rolling down a vertical incline ($\\theta = 90^\\circ$):\n$$a = \\frac{g}{1 + \\frac{k^2}{R^2}}, \\qquad T = \\frac{mg}{1 + \\frac{R^2}{k^2}}$$\n\n- Solid cylinder/disc: $a = \\frac{2}{3}g$, $T = \\frac{1}{3}mg$\n- Thin ring/hollow cylinder: $a = \\frac{1}{2}g$, $T = \\frac{1}{2}mg$.'
  },
  {
    id: 'phy-rotation-35',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Concept',
    front: 'A rectangular block of base $b$ and height $h$ sits on (a) a rough floor pushed at top by $F$, and (b) a rough incline tilted slowly. State the condition for TOPPLING BEFORE SLIDING.',
    back: 'Just before toppling, normal reaction $N$ shifts completely to the front tipping edge.\n- (a) Horizontal push at height $y$: Topples at $F_t = \\frac{mg(b/2)}{y}$; slides at $F_s = \\mu mg$. Topples first if $\\mu > \\frac{b}{2y}$ (pushed at top $y=h$: $\\mu > \\frac{b}{2h}$).\n- (b) Tilted incline: Topples at $\\tan\\theta = \\frac{b}{h}$; slides at $\\tan\\theta = \\mu$. Topples first if $\\mu > \\frac{b}{h}$ (for a cube, $\\mu > 1$!).'
  },
  {
    id: 'phy-rotation-36',
    chapterId: 'phy-rotation',
    subject: 'physics',
    chapter: 'Rotational Motion',
    tag: 'Shortcut',
    front: 'Define Angular Impulse and locate the Centre of Percussion (“sweet spot”) of a uniform rod of length $L$ hinged at one end.',
    back: '- Angular Impulse: $\\vec{J}_{\\text{ang}} = \\int \\vec{\\tau}\\,dt = \\vec{r}\\times\\vec{J} = \\Delta\\vec{L}$.\n- Centre of Percussion: Point where an impulse $J$ produces ZERO impulsive reaction at the hinge ($J_{\\text{hinge}} = 0$):\n$$x = \\frac{I_{\\text{hinge}}}{M d_{\\text{cm}}} = \\frac{ML^2/3}{M(L/2)} = \\frac{2L}{3}\\text{ from the hinge!}$$'
  },

  // ==================== 7. GRAVITATION (36 cards) ====================
  {
    id: 'phy-gravitation-01',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Formula',
    front: 'Write Newton’s Law of Universal Gravitation in vector form, the value of $G$, and 3 key properties of gravitational force.',
    back: '$$\\vec{F}_{12} = -\\frac{Gm_1m_2}{r^2}\\hat{r}_{12}, \\qquad G = 6.67 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2\\text{kg}^{-2}$$\nProperties:\n1. Always attractive, central, and conservative.\n2. Completely independent of the intervening medium (unlike electrostatic force!).\n3. Obeys Principle of Superposition (presence of a third mass does not alter force between $m_1, m_2$).'
  },
  {
    id: 'phy-gravitation-02',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Formula',
    front: 'Express surface gravity $g$ in terms of (a) Mass $M$ & Radius $R$, and (b) Mean Density $\\rho$ & Radius $R$.',
    back: '$$g = \\frac{GM}{R^2} = \\frac{4}{3}\\pi G\\rho R$$\n\n- Same mass $M$: $g \\propto \\frac{1}{R^2}$ (if Earth shrinks by $1\\%$ keeping $M$ constant, $g$ increases by $2\\%$!).\n- Same density $\\rho$: $g \\propto R$!'
  },
  {
    id: 'phy-gravitation-03',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Formula',
    front: 'Write BOTH the exact and small-altitude approximate formulas for variation of $g$ with height $h$ above Earth’s surface.',
    back: '- Exact (use whenever $h$ is comparable to $R$!): $g_h = \\frac{GM}{(R+h)^2} = \\frac{g}{\\left(1 + \\frac{h}{R}\\right)^2}$\n- Approximate (valid ONLY for $h \\ll R$): $g_h \\approx g\\left(1 - \\frac{2h}{R}\\right)$.\n\nQuick check: $g_h = g/4$ at $h = R$; $g_h = g/2$ at $h = (\\sqrt{2}-1)R \\approx 0.414R$.'
  },
  {
    id: 'phy-gravitation-04',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Formula',
    front: 'Write the formula for variation of $g$ with depth $d$ below the surface of a uniform Earth (radius $R$).',
    back: '$$g_d = g\\left(1 - \\frac{d}{R}\\right) = \\frac{4}{3}\\pi G\\rho(R - d) = \\frac{GM}{R^3}r$$\n\n- This formula is EXACT for ALL depths $0 \\le d \\le R$ (assuming uniform density).\n- At Earth’s center ($d = R$): $g = 0$ (weight $= 0$, mass unchanged!).'
  },
  {
    id: 'phy-gravitation-05',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'JEE Trap',
    front: 'At what depth $d$ is the acceleration due to gravity the SAME as at height $h$ above Earth? Compare small $h \\ll R$ vs large $h$!',
    back: '- For small $h \\ll R$: $1 - \\frac{2h}{R} = 1 - \\frac{d}{R} \\implies d = 2h$.\n- JEE Trap for LARGE $h$ (e.g., $h = R$): NEVER use $d = 2h$! Use exact equations:\n$$\\frac{1}{(1 + h/R)^2} = 1 - \\frac{d}{R} \\implies \\text{for } h = R,\\; g_h = \\frac{g}{4} \\implies d = \\frac{3R}{4}!$$'
  },
  {
    id: 'phy-gravitation-06',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Formula',
    front: 'How does Earth’s rotation ($\\omega$) affect effective gravity $g’$ at latitude $\\lambda$?',
    back: '$$g’ = g - \\omega^2 R\\cos^2\\lambda$$\n- At Poles ($\\lambda = 90^\\circ$): $g’_{\\text{pole}} = g$ (ZERO rotational effect!)\n- At Equator ($\\lambda = 0^\\circ$): $g’_{\\text{eq}} = g - \\omega^2 R$ (maximum reduction, $\\approx 0.034\\text{ m/s}^2$).\n- Note: Earth’s equatorial bulge ($R_{\\text{eq}} > R_{\\text{pole}}$ by $21\\text{ km}$) ALSO makes $g_{\\text{pole}} > g_{\\text{eq}}$!'
  },
  {
    id: 'phy-gravitation-07',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Shortcut',
    front: 'At what angular speed $\\omega_c$ of Earth would objects at the equator become weightless? What would the length of a day be?',
    back: 'Set $g’_{\\text{eq}} = g - \\omega_c^2 R = 0$:\n$$\\omega_c = \\sqrt{\\frac{g}{R}} \\approx 1.24 \\times 10^{-3}\\text{ rad/s} \\approx 17\\,\\omega_{\\text{present}}$$\n- New duration of day: $T_c = 2\\pi\\sqrt{\\frac{R}{g}} \\approx 84.6\\text{ minutes} \\approx 1.41\\text{ hours}$!\n- Weight at poles remains completely unaffected!'
  },
  {
    id: 'phy-gravitation-08',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Graph',
    front: 'Sketch and explain the variation of gravitational field intensity $g(r)$ from $r = 0$ to $r = \\infty$ for a uniform solid sphere of radius $R$.',
    back: '- Inside ($r < R$): $g(r) = \\frac{GM}{R^3}r \\propto r$ (straight line through origin).\n- Surface ($r = R$): Maximum value $g_{\\max} = \\frac{GM}{R^2}$.\n- Outside ($r > R$): $g(r) = \\frac{GM}{r^2} \\propto \\frac{1}{r^2}$ (hyperbolic decay).\n\nContinuous everywhere, sharp corner at $r = R$!',
    diagram: 'phy-g-variation'
  },
  {
    id: 'phy-gravitation-09',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'JEE Trap',
    front: 'What are the Gravitational Field $E(r)$ and Gravitational Potential $V(r)$ INSIDE a uniform Thin Spherical Shell of mass $M$, radius $R$?',
    back: '- Field inside ($r < R$): $E_{\\text{in}} = 0$ (discontinuous jump to $\\frac{GM}{R^2}$ at $r = R$!)\n- Potential inside ($r \\le R$): NOT ZERO! It is constant and equals surface potential:\n$$V_{\\text{in}} = -\\frac{GM}{R} = \\text{constant}$$\n- Outside ($r > R$): behaves like a point mass at center ($E = \\frac{GM}{r^2}$, $V = -\\frac{GM}{r}$).'
  },
  {
    id: 'phy-gravitation-10',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Formula',
    front: 'Write the Gravitational Potential $V(r)$ inside a uniform SOLID SPHERE of mass $M$, radius $R$, and its value at the center.',
    back: '$$V_{\\text{in}}(r) = -\\frac{GM}{2R^3}(3R^2 - r^2) \\qquad (r \\le R)$$\n- At surface ($r = R$): $V_s = -\\frac{GM}{R}$\n- At center ($r = 0$): $V_{\\text{center}} = -\\frac{3GM}{2R} = 1.5\\,V_s$ (deepest potential well!).\n- Graph of $V(r)$ vs $r$ is a parabola inside ($r < R$) smoothly joining $-GM/r$ outside.'
  },
  {
    id: 'phy-gravitation-11',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Formula',
    front: 'Write the Gravitational Field $E$ and Potential $V$ at distance $x$ on the axis of a uniform thin RING of mass $M$, radius $R$. Where is $E$ maximum?',
    back: '- Potential: $V = -\\frac{GM}{\\sqrt{R^2 + x^2}}$ (at center $x = 0$: $V = -\\frac{GM}{R}$)\n- Field: $E = \\frac{GMx}{(R^2 + x^2)^{3/2}}$ (towards center; $E = 0$ at $x = 0$)\n- Maximum field occurs at $x = \\pm\\frac{R}{\\sqrt{2}}$ with $E_{\\max} = \\frac{2GM}{3\\sqrt{3}R^2}$.'
  },
  {
    id: 'phy-gravitation-12',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Formula',
    front: 'Write the Gravitational Potential Energy $U$ of two masses ($m_1, m_2$ at distance $r$) and the number of interaction pairs for $N$ point masses.',
    back: '- Two masses: $U = -\\frac{Gm_1 m_2}{r}$ (reference $U(\\infty) = 0$; always negative for attractive gravity!)\n- $N$ masses: $U_{\\text{sys}} = -\\sum_{i < j} \\frac{Gm_i m_j}{r_{ij}}$ containing $\\frac{N(N-1)}{2}$ pairs.\n\nExample: 4 equal masses $m$ at corners of square of side $a$ ($6$ pairs: 4 sides + 2 diagonals): $U = -\\frac{Gm^2}{a}(4 + \\sqrt{2})$.'
  },
  {
    id: 'phy-gravitation-13',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Formula',
    front: 'What is the Gravitational Self-Energy of (a) a uniform Hollow Sphere and (b) a uniform Solid Sphere (mass $M$, radius $R$)?',
    back: '- Hollow spherical shell: $U_{\\text{self}} = -\\frac{GM^2}{2R}$\n- Uniform solid sphere: $U_{\\text{self}} = -\\frac{3GM^2}{5R}$\n\n(Work required to disperse the sphere completely to infinity $= |U_{\\text{self}}|$!)'
  },
  {
    id: 'phy-gravitation-14',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'JEE Trap',
    front: 'What is the EXACT minimum work required to lift a mass $m$ from Earth’s surface to height $h$? Why is $mgh$ wrong when $h = R$?',
    back: '$$W = \\Delta U = U_f - U_i = -\\frac{GMm}{R + h} - \\left(-\\frac{GMm}{R}\\right) = \\frac{mgh}{1 + \\frac{h}{R}}$$\n\nJEE Trap: $mgh$ assumes constant $g$ ($h \\ll R$)! At $h = R$, exact work is $\\frac{mgR}{2}$ (HALF of $mgR$!); at $h = nR$, $W = \\frac{n}{n+1}mgR$.'
  },
  {
    id: 'phy-gravitation-15',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Formula',
    front: 'Write the Escape Velocity $v_e$ from a planet’s surface. Does it depend on the projectile’s mass or launch angle?',
    back: '$$v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR} = R\\sqrt{\\frac{8}{3}\\pi G\\rho}$$\nFor Earth: $v_e \\approx 11.2\\text{ km/s}$.\n\nCompletely INDEPENDENT of projectile mass $m$ AND launch direction/angle (assuming no atmosphere and not hitting the ground)!'
  },
  {
    id: 'phy-gravitation-16',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Shortcut',
    front: 'What is the Escape Velocity from (a) height $h$ above Earth’s surface and (b) the CENTER of Earth (via a tunnel)?',
    back: 'Use $\\frac{1}{2}mv_e^2 + mV(r) = 0 \\implies v_e = \\sqrt{-2V(r)}$:\n- (a) Height $h$: $v_e(h) = \\sqrt{\\frac{2GM}{R + h}} = \\frac{v_e}{\\sqrt{1 + h/R}}$\n- (b) Center of Earth ($V_{\\text{center}} = -\\frac{3GM}{2R}$): $v_{e,\\text{center}} = \\sqrt{\\frac{3GM}{R}} = \\sqrt{\\frac{3}{2}}\\,v_e \\approx 1.225\\,v_e$!'
  },
  {
    id: 'phy-gravitation-17',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Shortcut',
    front: 'A body is projected from Earth’s surface with speed $v > v_e$ (say $v = kv_e$ with $k > 1$). What is its speed $v_\\infty$ in interstellar space (far from Earth)?',
    back: 'By conservation of energy: $\\frac{1}{2}mv^2 - \\frac{1}{2}mv_e^2 = \\frac{1}{2}mv_\\infty^2$\n$$v_\\infty = \\sqrt{v^2 - v_e^2} = v_e\\sqrt{k^2 - 1}$$\n\nTrap: Do NOT subtract $v - v_e$! (Example: If $v = 2v_e$, $v_\\infty = \\sqrt{3}\\,v_e$, NOT $v_e$!)'
  },
  {
    id: 'phy-gravitation-18',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Shortcut',
    front: 'A particle is projected vertically upward from Earth’s surface with speed $v < v_e$ (let $v = kv_e$, $k < 1$). What maximum height $h$ does it reach?',
    back: 'From $\\frac{1}{2}mv^2 = \\frac{mgh}{1 + h/R}$ with $v_e^2 = 2gR$:\n$$h = \\frac{R}{\\frac{v_e^2}{v^2} - 1} = \\frac{k^2}{1 - k^2}R$$\n\nQuick checks: $v = v_e/\\sqrt{2}$ ($k^2 = 1/2$) $\\implies h = R$; $v = v_e/2$ ($k^2 = 1/4$) $\\implies h = R/3$.'
  },
  {
    id: 'phy-gravitation-19',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Formula',
    front: 'Write the Orbital Velocity $v_o$ of a satellite in a circular orbit of radius $r = R + h$, and relate it to escape velocity $v_e$.',
    back: '$$v_o = \\sqrt{\\frac{GM}{r}} = \\sqrt{\\frac{GM}{R + h}} = R\\sqrt{\\frac{g}{R + h}}$$\n- Near Earth’s surface ($h \\ll R$): $v_o = \\sqrt{gR} \\approx 7.92\\text{ km/s}$.\n- Exact relation at ANY radius $r$: $v_e = \\sqrt{2}\\,v_o$ (a satellite needs $+41.4\\%$ speed boost to escape!).'
  },
  {
    id: 'phy-gravitation-20',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Shortcut',
    front: 'Write the Time Period $T$ of a circular satellite at radius $r$, and express the near-surface period $T_0$ purely in terms of planet density $\\rho$!',
    back: '$$T = 2\\pi\\sqrt{\\frac{r^3}{GM}}$$\nFor a low-altitude orbit ($r \\approx R$, $M = \\frac{4}{3}\\pi R^3\\rho$):\n$$T_0 = 2\\pi\\sqrt{\\frac{R}{g}} = \\sqrt{\\frac{3\\pi}{G\\rho}} \\approx 84.6\\text{ min (Earth)}$$\n\nAmazing JEE Fact: $T_0$ depends ONLY on the planet’s density $\\rho$, NOT its radius $R$!'
  },
  {
    id: 'phy-gravitation-21',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Formula',
    front: 'Write Kinetic Energy $K$, Potential Energy $U$, and Total Energy $E$ of a satellite of mass $m$ in a circular orbit of radius $r$.',
    back: '$$K = +\\frac{GMm}{2r}, \\qquad U = -\\frac{GMm}{r}, \\qquad E = K + U = -\\frac{GMm}{2r}$$\n\nGolden ratios (Virial Theorem): $K = -E = -\\frac{U}{2}$ and $U = 2E = -2K$.\n(Negative total energy $E < 0$ signifies a bound orbit!)'
  },
  {
    id: 'phy-gravitation-22',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Formula',
    front: 'State the Binding Energy (BE) of a satellite (a) on Earth’s surface, (b) in orbit of radius $r$, and (c) energy needed to launch/shift orbits.',
    back: '- On surface (at rest): $\\text{BE} = \\frac{GMm}{R}$\n- In circular orbit $r$: $\\text{BE} = -E = +\\frac{GMm}{2r}$\n- Energy to shift circular orbit $r_1 \\to r_2$: $\\Delta E = E_2 - E_1 = \\frac{GMm}{2}\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right)$\n- Total energy to launch from surface ($R$) into orbit ($r$): $\\Delta E = \\frac{GMm}{R} - \\frac{GMm}{2r}$.'
  },
  {
    id: 'phy-gravitation-23',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'JEE Trap',
    front: 'When a low-Earth satellite experiences slight atmospheric air drag, what happens to its radius $r$, total energy $E$, potential energy $U$, and ORBITAL SPEED $v$?',
    back: 'Air drag does negative work $\\implies$ Total Energy $E = -\\frac{GMm}{2r}$ DECREASES (becomes more negative):\n- Orbital radius $r$ DECREASES (spirals inward).\n- Potential energy $U$ DECREASES (by $2|\\Delta E|$).\n- JEE Trap: Kinetic energy $K$ and orbital speed $v = \\sqrt{GM/r}$ INCREASE (by $+|\\Delta E|$)!!'
  },
  {
    id: 'phy-gravitation-24',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'NCERT Fact',
    front: 'State the 4 defining characteristics of a GEOSTATIONARY (Parking) satellite.',
    back: '1. Orbit lies strictly in the EQUATORIAL plane.\n2. Sense of revolution is West to East (same as Earth’s rotation).\n3. Time period $T = 24\\text{ hours}$.\n4. Height above Earth’s surface: $h \\approx 35,800\\text{–}36,000\\text{ km}$ (orbital radius $r \\approx 42,200\\text{ km} \\approx 6.6 R_E$, speed $\\approx 3.1\\text{ km/s}$).'
  },
  {
    id: 'phy-gravitation-25',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'NCERT Fact',
    front: 'State the key characteristics and uses of POLAR SATELLITES.',
    back: '- Orbit passes over North & South poles (North–South plane).\n- Low altitude: $h \\approx 500\\text{–}800\\text{ km}$.\n- Short time period: $T \\approx 100\\text{ minutes}$ (scans the entire Earth strip-by-strip as Earth rotates beneath it!).\n- Uses: Remote sensing, meteorology, weather forecasting, environmental monitoring.'
  },
  {
    id: 'phy-gravitation-26',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Concept',
    front: 'Why does an astronaut inside an orbiting satellite feel WEIGHTLESS? Is gravity zero there?',
    back: 'NO, gravity is NOT zero (at $400\\text{ km}$, $g’ \\approx 0.89g$)! Weightlessness occurs because both the satellite and the astronaut are in continuous FREE FALL toward Earth with the exact same centripetal acceleration $a = g’$, so the normal contact force from the floor is $N = m(g’ - a) = 0$.'
  },
  {
    id: 'phy-gravitation-27',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Formula',
    front: 'State Kepler’s First Law (Law of Orbits) and the perihelion ($r_{\\min}$) & aphelion ($r_{\\max}$) distances for an ellipse of semi-major axis $a$ and eccentricity $e$.',
    back: 'Every planet orbits the Sun in an ellipse with the Sun at one of its foci:\n- Perihelion (closest): $r_{\\min} = a(1 - e)$\n- Aphelion (farthest): $r_{\\max} = a(1 + e)$\n- Semi-major axis: $a = \\frac{r_{\\min} + r_{\\max}}{2}$; Semi-minor axis: $b = a\\sqrt{1 - e^2} = \\sqrt{r_{\\min} r_{\\max}}$.'
  },
  {
    id: 'phy-gravitation-28',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Formula',
    front: 'State Kepler’s Second Law (Law of Areas) and identify the fundamental conservation law behind it.',
    back: 'The radius vector from Sun to planet sweeps out equal areas in equal times:\n$$\\frac{dA}{dt} = \\frac{L}{2m} = \\text{constant}$$\n\nThis is a direct consequence of Conservation of Angular Momentum ($\\vec{\\tau} = \\vec{r}\\times\\vec{F} = \\vec{0}$ for any central force!). Hence $v_{\\max} r_{\\min} = v_{\\min} r_{\\max}$.'
  },
  {
    id: 'phy-gravitation-29',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Formula',
    front: 'State Kepler’s Third Law (Law of Periods). Which geometric parameter of an elliptical orbit appears in it?',
    back: '$$T^2 = \\left(\\frac{4\\pi^2}{GM}\\right)a^3 \\implies T^2 \\propto a^3$$\n\nUses the SEMI-MAJOR AXIS $a = \\frac{r_{\\min} + r_{\\max}}{2}$ (NOT semi-minor axis $b$ and NOT eccentricity $e$!). Depends on central mass $M$, independent of planet mass $m$.'
  },
  {
    id: 'phy-gravitation-30',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Formula',
    front: 'For a planet in an elliptical orbit $(a, e)$, write its speeds at perihelion ($v_p$) and aphelion ($v_a$), their ratio, and Total Energy $E$.',
    back: '- Speed ratio: $\\frac{v_p}{v_a} = \\frac{r_{\\max}}{r_{\\min}} = \\frac{1 + e}{1 - e}$\n- Exact speeds: $v_p = \\sqrt{\\frac{GM}{a}\\left(\\frac{1+e}{1-e}\\right)}$, $v_a = \\sqrt{\\frac{GM}{a}\\left(\\frac{1-e}{1+e}\\right)}$\n- Total Energy: $E = -\\frac{GMm}{2a}$ (depends ONLY on semi-major axis $a$!)\n- Angular momentum: $L = m\\sqrt{GMa(1 - e^2)}$.'
  },
  {
    id: 'phy-gravitation-31',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Formula',
    front: 'In a Binary Star System ($m_1, m_2$ separated by constant distance $d$), find their orbital radii, common angular speed $\\omega$, and time period $T$.',
    back: 'Both stars orbit their common COM with the SAME $\\omega$ and SAME $T$:\n- Radii: $r_1 = \\frac{m_2 d}{m_1 + m_2}$, $r_2 = \\frac{m_1 d}{m_1 + m_2}$\n- From $\\frac{Gm_1 m_2}{d^2} = m_1\\omega^2 r_1$: $\\omega = \\sqrt{\\frac{G(m_1 + m_2)}{d^3}}$, $T = 2\\pi\\sqrt{\\frac{d^3}{G(m_1 + m_2)}}$\n- Ratio of speeds & KE: $\\frac{v_1}{v_2} = \\frac{K_1}{K_2} = \\frac{m_2}{m_1}$.'
  },
  {
    id: 'phy-gravitation-32',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Shortcut',
    front: 'A spherical cavity is scooped out inside a uniform solid sphere of density $\\rho$. Vector $\\vec{d}$ points from sphere center $O$ to cavity center $O’$. What is the gravitational field INSIDE the cavity?',
    back: 'By superposition (complete sphere $+$ negative-density cavity): $\\vec{E} = -\\frac{4}{3}\\pi G\\rho\\vec{r} + \\frac{4}{3}\\pi G\\rho(\\vec{r} - \\vec{d})$:\n$$\\vec{E}_{\\text{cavity}} = -\\frac{4}{3}\\pi G\\rho\\vec{d}$$\n\nRemarkable JEE result: The field inside the cavity is COMPLETELY UNIFORM (constant magnitude & direction parallel to $\\vec{O’O}$), independent of cavity radius!'
  },
  {
    id: 'phy-gravitation-33',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Shortcut',
    front: 'A smooth straight tunnel is dug through uniform Earth (a) along a diameter, or (b) along ANY off-center chord. A ball is dropped from one end. Describe its motion and Time Period!',
    back: 'Restoring component along ANY chord at distance $x$ from chord midpoint is $F = -m\\left(\\frac{g}{R}\\right)x$ $\\implies$ Simple Harmonic Motion (SHM)!\n$$T = 2\\pi\\sqrt{\\frac{R}{g}} \\approx 84.6\\text{ min}$$\n\nThe time period is IDENTICAL for ALL chords (and equals the near-surface satellite period!) — travel time one-way is $T/2 \\approx 42.3\\text{ min}$!'
  },
  {
    id: 'phy-gravitation-34',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Shortcut',
    front: 'Where is the NULL POINT (zero net gravitational field) between two masses $M_1$ and $M_2$ separated by distance $d$?',
    back: 'Always lies on the line segment between $M_1$ and $M_2$, closer to the smaller mass:\n$\\frac{GM_1}{x^2} = \\frac{GM_2}{(d - x)^2} \\implies$\n$$x = \\frac{d}{1 + \\sqrt{M_2/M_1}}\\quad\\text{(measured from } M_1\\text{)}$$'
  },
  {
    id: 'phy-gravitation-35',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'Concept',
    front: 'A satellite is launched HORIZONTALLY at speed $v$ from distance $r$ from Earth’s center. Identify the trajectory shape for all ranges of $v$ relative to $v_o$ and $v_e$.',
    back: '- $v < v_o$: Ellipse with launch point as apogee (may crash into Earth).\n- $v = v_o$: Circle of radius $r$.\n- $v_o < v < v_e$: Ellipse with launch point as perigee ($E < 0$).\n- $v = v_e$: Parabola ($E = 0$, just escapes).\n- $v > v_e$: Hyperbola ($E > 0$, escapes with residual speed).'
  },
  {
    id: 'phy-gravitation-36',
    chapterId: 'phy-gravitation',
    subject: 'physics',
    chapter: 'Gravitation',
    tag: 'JEE Trap',
    front: 'How do you find the MINIMUM speed $v_{\\min}$ to shoot a rock from Planet 1 ($M_1, R_1$) so that it reaches Planet 2 ($M_2, R_2$)?',
    back: 'JEE Trap: You do NOT need to give it full escape speed to $\\infty$, nor just $\\Delta U$ between surfaces!\n\nIt only needs to reach the NULL POINT $P$ (potential maximum / saddle point between the two planets) with zero speed! Once past $P$, Planet 2 pulls it in automatically:\n$$\\frac{1}{2}mv_{\\min}^2 + U(\\text{surface 1}) = U(\\text{null point } P)$$'
  },

  // ==================== 8. PROPERTIES OF SOLIDS & FLUIDS (36 cards) ====================
  {
    id: 'phy-solids-fluids-01',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'Concept',
    front: 'Define Longitudinal Stress, Shear Stress, and Volumetric Stress, along with their corresponding Strains and Hooke’s Law.',
    back: '- Longitudinal: Stress $= F_\\perp/A$, Strain $= \\Delta L/L$.\n- Shear (Tangential): Stress $= F_\\parallel/A$, Strain $= \\Delta x/L = \\tan\\theta \\approx \\theta$.\n- Volumetric (Hydraulic): Stress $= \\Delta P$, Strain $= -\\Delta V/V$.\n- Hooke’s Law (within proportional limit): $\\text{Stress} = E \\times \\text{Strain}$ ($E =$ modulus of elasticity, depends ONLY on material & temperature).'
  },
  {
    id: 'phy-solids-fluids-02',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'Graph',
    front: 'Identify the key points on a Stress–Strain curve and distinguish Ductile materials, Brittle materials, and Elastomers.',
    back: '- Linear region slope $= Y$ (Young’s modulus); Area under curve $=$ elastic energy density ($u$).\n- Ductile (e.g., copper, mild steel): LARGE plastic deformation between UTS and fracture.\n- Brittle (e.g., glass, cast iron): Fracture occurs immediately near elastic limit / UTS.\n- Elastomers (e.g., rubber, aorta tissue): NO linear Hooke region; huge elastic strain without plastic region.',
    diagram: 'phy-stress-strain'
  },
  {
    id: 'phy-solids-fluids-03',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'Formula',
    front: 'Write Young’s Modulus $Y$, the equivalent spring constant $k$ of a wire, and the dependence of Breaking Stress vs Breaking Force on wire dimensions.',
    back: '$$Y = \\frac{FL}{A\\Delta L} \\implies F = \\left(\\frac{YA}{L}\\right)\\Delta L \\implies k_{\\text{wire}} = \\frac{YA}{L}$$\n- Breaking Stress: Material property — INDEPENDENT of $L$ and $A$!\n- Breaking Force: $F_{\\text{break}} = \\sigma_{\\text{break}} \\cdot A \\propto r^2$ (independent of length $L$!).\n- Note: Steel is MORE elastic than rubber because $Y_{\\text{steel}} \\gg Y_{\\text{rubber}}$!'
  },
  {
    id: 'phy-solids-fluids-04',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'JEE Trap',
    front: 'What is the elongation $\\Delta L$ of a uniform heavy wire/rod (mass $M$, length $L$, density $\\rho$, area $A$, modulus $Y$) hanging vertically under its OWN WEIGHT?',
    back: 'Tension varies linearly from $0$ (bottom) to $Mg$ (top), so average tension is $\\frac{Mg}{2}$:\n$$\\Delta L = \\frac{MgL}{2AY} = \\frac{\\rho g L^2}{2Y}$$\n\nJEE Trap: Don’t forget the factor of $\\frac{1}{2}$! Also, maximum length a wire can hang without snapping under its own weight is $L_{\\max} = \\frac{\\sigma_{\\text{break}}}{\\rho g}$.'
  },
  {
    id: 'phy-solids-fluids-05',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'Formula',
    front: 'Define Bulk Modulus $B$, Compressibility $\\kappa$, and Shear Modulus (Modulus of Rigidity) $\\eta$. Which states of matter possess each?',
    back: '- Bulk Modulus: $B = -\\frac{\\Delta P}{\\Delta V / V}$ (exists for Solids, Liquids, AND Gases; isothermal gas $B_T = P$, adiabatic gas $B_S = \\gamma P$).\n- Compressibility: $\\kappa = \\frac{1}{B}$ ($\\text{Pa}^{-1}$).\n- Shear Modulus: $\\eta = \\frac{F/A}{\\theta}$ (exists ONLY for Solids; ideal fluids have $\\eta = 0$!).'
  },
  {
    id: 'phy-solids-fluids-06',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'NCERT Fact',
    front: 'Define Poisson’s Ratio $\\sigma$. State its theoretical range, practical range for metals, and the exact value for an incompressible material (constant volume).',
    back: '$$\\sigma = \\frac{\\text{Lateral strain}}{\\text{Longitudinal strain}} = -\\frac{\\Delta r / r}{\\Delta L / L}$$\n- Theoretical range: $-1 < \\sigma < 0.5$.\n- Practical metals: $0.2 \\le \\sigma \\le 0.4$ (steel $\\approx 0.28\\text{–}0.30$).\n- Constant volume ($\\frac{\\Delta V}{V} = (1 - 2\\sigma)\\frac{\\Delta L}{L} = 0$): $\\sigma = 0.5$.'
  },
  {
    id: 'phy-solids-fluids-07',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'Formula',
    front: 'Write the 3 fundamental inter-relations connecting $Y$, $B$, $\\eta$, and Poisson’s ratio $\\sigma$.',
    back: '1. $Y = 3B(1 - 2\\sigma)$\n2. $Y = 2\\eta(1 + \\sigma)$\n3. $\\frac{9}{Y} = \\frac{3}{\\eta} + \\frac{1}{B} \\iff Y = \\frac{9B\\eta}{3B + \\eta}$\n\nBonus from (1) & (2): $\\sigma = \\frac{3B - 2\\eta}{6B + 2\\eta}$.'
  },
  {
    id: 'phy-solids-fluids-08',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'JEE Trap',
    front: 'Write the Elastic Potential Energy Density $u$ stored in a stretched wire. If a load $Mg$ is hung SUDDENLY, how much energy is lost as heat?',
    back: '$$u = \\frac{U}{V} = \\frac{1}{2}(\\text{Stress})(\\text{Strain}) = \\frac{\\sigma^2}{2Y} = \\frac{1}{2}Y\\epsilon^2$$\nTotal elastic PE stored: $U = \\frac{1}{2}F\\Delta L$.\n\nJEE Trap: Work done by gravity when load $Mg$ stretches wire to equilibrium $\\Delta L$ is $Mg\\Delta L$, while stored PE is $\\frac{1}{2}Mg\\Delta L$ — exactly HALF ($50\\%$) is dissipated as heat!'
  },
  {
    id: 'phy-solids-fluids-09',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'Formula',
    front: 'A rod of length $L$, area $A$, modulus $Y$, linear expansion $\\alpha$ is clamped rigidly at both ends and heated by $\\Delta T$. Find Thermal Stress and Thermal Force.',
    back: 'Thermal strain prevented $= \\alpha\\Delta T$:\n- Thermal Stress: $\\sigma_{\\text{th}} = Y\\alpha\\Delta T$\n- Thermal Force: $F_{\\text{th}} = YA\\alpha\\Delta T$\n\nCrucial fact: Both Thermal Stress and Thermal Force are COMPLETELY INDEPENDENT of length $L$!'
  },
  {
    id: 'phy-solids-fluids-10',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'Formula',
    front: 'State Hydrostatic Pressure $P(h)$, Gauge Pressure, and Pascal’s Law (Hydraulic Lift).',
    back: '- Hydrostatic pressure: $P = P_0 + \\rho gh$ ($P_{\\text{gauge}} = \\rho gh$).\n- Hydrostatic Paradox: Bottom pressure depends ONLY on vertical depth $h$, NOT on container shape or total liquid weight!\n- Pascal’s Law: Pressure applied to an enclosed incompressible fluid transmits undiminished everywhere: $\\frac{F_1}{A_1} = \\frac{F_2}{A_2}$ (with $A_1 d_1 = A_2 d_2$, work conserved!).'
  },
  {
    id: 'phy-solids-fluids-11',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'Formula',
    front: 'How do the free surface and pressure behave in a container of liquid accelerating (a) vertically at $a$, and (b) horizontally at $a$?',
    back: '- (a) Vertical acceleration: Replace $g$ by $g_{\\text{eff}} = g + a$ (up) or $g - a$ (down): $P = P_0 + \\rho(g \\pm a)h$.\n- (b) Horizontal acceleration $a$: Free surface tilts backward at angle $\\theta$ where $\\tan\\theta = \\frac{a}{g}$. Pressure difference between two points at same level separated horizontally by $L$: $\\Delta P = \\rho a L$.'
  },
  {
    id: 'phy-solids-fluids-12',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'Formula',
    front: 'A cylindrical vessel of radius $R$ containing liquid rotates about its vertical symmetry axis at angular speed $\\omega$. What is the shape of the free surface and the height difference $\\Delta h$ between rim and center?',
    back: 'Free surface forms a PARABOLOID:\n$$y(r) = \\frac{\\omega^2 r^2}{2g}$$\n- Height difference between edge ($r=R$) and center ($r=0$): $\\Delta h = \\frac{\\omega^2 R^2}{2g}$.\n- Pressure difference at same level: $P(r) - P(0) = \\frac{1}{2}\\rho\\omega^2 r^2$.'
  },
  {
    id: 'phy-solids-fluids-13',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'Formula',
    front: 'State Archimedes’ Principle and the formula for Buoyant Force $F_B$. Does $F_B$ change with depth inside an incompressible liquid?',
    back: '$$F_B = \\rho_{\\text{liquid}} V_{\\text{submerged}} g_{\\text{eff}}$$\n- Acts vertically upward through the Centre of Buoyancy (COM of displaced liquid).\n- Completely INDEPENDENT of depth (as long as fully submerged in an incompressible fluid)!\n- In a freely falling lift ($g_{\\text{eff}} = 0$): $F_B = 0$!'
  },
  {
    id: 'phy-solids-fluids-14',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'JEE Trap',
    front: 'A floating ice cube melts completely in a beaker. How does the liquid level change if the liquid is (a) pure water, (b) salt water ($\\rho_L > \\rho_w$), or (c) lighter oil ($\\rho_L < \\rho_w$)? What if the ice contains a lead pebble?',
    back: 'Floating fraction: $\\frac{V_{\\text{sub}}}{V} = \\frac{\\rho_{\\text{body}}}{\\rho_L}$.\n- (a) Pure water ($\\rho_L = \\rho_w$): Level stays UNCHANGED!\n- (b) Denser liquid ($\\rho_L > \\rho_w$): Level RISES!\n- (c) Lighter liquid ($\\rho_L < \\rho_w$): Level FALLS!\n- Ice with lead pebble (sinks after melting): Level FALLS (a sinking pebble displaces its volume $V$, less than its weight-equivalent water volume $\\frac{\\rho_{\\text{Pb}}}{\\rho_w}V$!).'
  },
  {
    id: 'phy-solids-fluids-15',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'Shortcut',
    front: 'A block of density $\\rho$ floats at the interface of two immiscible liquids of densities $\\rho_1$ (top) and $\\rho_2$ (bottom) ($\\rho_1 < \\rho < \\rho_2$). What fraction of its volume lies in the bottom liquid?',
    back: 'Balance weight with sum of buoyancies: $\\rho V g = \\rho_1(V - V_2)g + \\rho_2 V_2 g$:\n$$\\frac{V_2}{V} = \\frac{\\rho - \\rho_1}{\\rho_2 - \\rho_1}, \\qquad \\frac{V_1}{V} = \\frac{\\rho_2 - \\rho}{\\rho_2 - \\rho_1}$$\n\n(Also recall apparent weight in a single liquid: $W_{\\text{app}} = W\\left(1 - \\frac{\\rho_L}{\\rho_b}\\right)$.)'
  },
  {
    id: 'phy-solids-fluids-16',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'Formula',
    front: 'Write the Equation of Continuity for an incompressible fluid and identify the conservation law it represents.',
    back: '$$A_1 v_1 = A_2 v_2 = Q\\;(\\text{volume flow rate, m}^3/\\text{s})$$\n\n- Represents Conservation of Mass ($\\rho_1 A_1 v_1 = \\rho_2 A_2 v_2$).\n- Narrower cross-section $\\implies$ faster speed ($v \\propto 1/A$).\n- Example: Falling stream of water from a tap narrows down because $v$ increases under gravity!'
  },
  {
    id: 'phy-solids-fluids-17',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'Formula',
    front: 'Write Bernoulli’s Equation and list the 4 ideal-fluid assumptions required for it to hold.',
    back: '$$P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{constant}$$\n(Represents Conservation of Mechanical Energy per unit volume along a streamline.)\n\n4 Assumptions: (1) Steady/streamline flow, (2) Incompressible ($\\rho = \\text{const}$), (3) Non-viscous ($\\eta = 0$), (4) Irrotational.'
  },
  {
    id: 'phy-solids-fluids-18',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'Formula',
    front: 'Write the Venturimeter formula for flow speed $v_1$ and volume flow rate $Q$ (areas $A_1, A_2$, pressure head difference $h$).',
    back: 'Combining $P_1 - P_2 = \\rho gh = \\frac{1}{2}\\rho(v_2^2 - v_1^2)$ and $A_1 v_1 = A_2 v_2$:\n$$v_1 = A_2\\sqrt{\\frac{2gh}{A_1^2 - A_2^2}}, \\qquad Q = A_1 A_2\\sqrt{\\frac{2gh}{A_1^2 - A_2^2}}$$\n\n(If manometer uses mercury of density $\\rho_m$ with liquid $\\rho$: replace $h$ by $h\\left(\\frac{\\rho_m}{\\rho} - 1\\right)$!)'
  },
  {
    id: 'phy-solids-fluids-19',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'Formula',
    front: 'State Torricelli’s Law for speed of efflux from a hole at depth $h$ below the free surface (both small hole $a \\ll A$ and finite hole $a$).',
    back: '- Small orifice ($a \\ll A$, open tank): $v = \\sqrt{2gh}$ (same as free fall from height $h$!).\n- Finite orifice (area $a$ in tank of area $A$): $v = \\sqrt{\\frac{2gh}{1 - (a/A)^2}}$.\n- Pressurized tank (top pressure $P_1$, outside $P_0$): $v = \\sqrt{2gh + \\frac{2(P_1 - P_0)}{\\rho}}$.'
  },
  {
    id: 'phy-solids-fluids-20',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'Shortcut',
    front: 'A tank of height $H$ is filled with water and sits on the ground. A small hole of area $a$ is punched at depth $h$ from the top. Find horizontal range $R$, max range $R_{\\max}$, and recoil thrust $F$ on the tank.',
    back: '- Horizontal range: $R = 2\\sqrt{h(H - h)}$ (same $R$ for depths $h$ and $H - h$!)\n- Max range: $R_{\\max} = H$ when the hole is at midpoint $h = H/2$!\n- Recoil thrust on tank: $F = \\rho a v^2 = 2\\rho a g h$ (twice the hydrostatic force $\\rho g h a$!).'
  },
  {
    id: 'phy-solids-fluids-21',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'Shortcut',
    front: 'What is the time taken for the water level in a cylindrical tank (area $A$) to drop from height $H_1$ to $H_2$ through a small bottom hole of area $a$?',
    back: 'From $-A\\,dy = a\\sqrt{2gy}\\,dt$:\n$$t = \\frac{A}{a}\\sqrt{\\frac{2}{g}}\\left(\\sqrt{H_1} - \\sqrt{H_2}\\right)$$\n- Time to empty completely ($H_2 = 0$): $t_{\\text{full}} = \\frac{A}{a}\\sqrt{\\frac{2H_1}{g}}$.\n- Ratio of time for top half vs bottom half: $\\frac{\\sqrt{2} - 1}{1} = \\sqrt{2} - 1 \\approx 0.414$ (bottom half takes much longer!).'
  },
  {
    id: 'phy-solids-fluids-22',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'Concept',
    front: 'Explain Aerodynamic Lift (airplane wing / blowing off roofs) and the Magnus Effect (spinning ball) via Bernoulli’s Principle.',
    back: '- Faster airflow $\\implies$ LOWER static pressure ($P + \\frac{1}{2}\\rho v^2 = \\text{const}$).\n- Aerofoil / Roof: Air moves faster over the curved top than the bottom $\\implies P_{\\text{top}} < P_{\\text{bottom}} \\implies$ upward lift $F = \\frac{1}{2}\\rho A(v_{\\text{top}}^2 - v_{\\text{bottom}}^2)$.\n- Magnus Effect: A spinning ball drags air faster on one side (spin + flow aligned), creating lower pressure and a sideways curving force!'
  },
  {
    id: 'phy-solids-fluids-23',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'JEE Trap',
    front: 'Write Newton’s Law of Viscosity and compare how viscosity $\\eta$ changes with TEMPERATURE for LIQUIDS vs GASES!',
    back: '$$F = -\\eta A\\frac{dv}{dy}$$\nJEE Trap (Opposite trends!):\n- Liquids: $\\eta$ DECREASES as temperature increases (cohesive intermolecular forces weaken).\n- Gases: $\\eta$ INCREASES as temperature increases ($\\eta \\propto \\sqrt{T}$, faster thermal diffusion transfers more momentum between layers!).'
  },
  {
    id: 'phy-solids-fluids-24',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'Formula',
    front: 'Write Stokes’ Law for viscous drag on a sphere of radius $r$ and the formula for Terminal Velocity $v_T$ (sphere density $\\rho$, fluid density $\\sigma$).',
    back: '- Stokes’ Law: $F_v = 6\\pi\\eta r v$\n- At terminal velocity ($F_v + F_B = mg$): $6\\pi\\eta r v_T + \\frac{4}{3}\\pi r^3 \\sigma g = \\frac{4}{3}\\pi r^3 \\rho g$\n$$v_T = \\frac{2r^2(\\rho - \\sigma)g}{9\\eta} \\propto r^2$$\n\n(If $N$ identical drops with terminal speed $v_T$ coalesce into one big drop, $R = N^{1/3}r \\implies v_{T,\\text{big}} = N^{2/3}v_T$!)'
  },
  {
    id: 'phy-solids-fluids-25',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'NCERT Fact',
    front: 'Define Reynolds Number $R_e$ and state the NCERT thresholds for Streamline (Laminar) vs Turbulent flow.',
    back: '$$R_e = \\frac{\\rho v D}{\\eta} = \\frac{\\text{Inertial force}}{\\text{Viscous force}}$$ ($D =$ pipe diameter, dimensionless!)\n- $R_e < 1000$: Streamline / Laminar flow\n- $1000 < R_e < 2000$: Unsteady / Transition flow\n- $R_e > 2000$: Turbulent flow.'
  },
  {
    id: 'phy-solids-fluids-26',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'Formula',
    front: 'Write Poiseuille’s Formula for laminar flow rate $Q$ through a narrow horizontal tube (radius $r$, length $L$) and its electrical analogy!',
    back: '$$Q = \\frac{\\pi \\Delta P r^4}{8\\eta L} = \\frac{\\Delta P}{R_f} \\qquad\\text{where Fluid Resistance } R_f = \\frac{8\\eta L}{\\pi r^4}$$\n\n- 4th power law: Halving the radius increases resistance $16$ times!\n- Tubes in Series: $R_{\\text{eq}} = R_1 + R_2$; in Parallel: $\\frac{1}{R_{\\text{eq}}} = \\frac{1}{R_1} + \\frac{1}{R_2}$.'
  },
  {
    id: 'phy-solids-fluids-27',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'JEE Trap',
    front: 'Define Surface Tension $T$ and Surface Energy $U$. What is the #1 JEE Trap when calculating work done on a SOAP FILM?',
    back: '- Surface Tension: $T = \\frac{F}{L}$ ($\\text{N/m}$) $=$ Surface Energy per unit area $= \\frac{W}{\\Delta A}$ ($\\text{J/m}^2$).\n- #1 JEE Trap: A soap film (or soap bubble in air) has TWO free surfaces (front & back / inner & outer), so you MUST multiply area by $2$:\n$$W = T \\cdot (2\\Delta A), \\qquad F = 2TL$$'
  },
  {
    id: 'phy-solids-fluids-28',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'Formula',
    front: 'Write the work done to (a) form a liquid drop of radius $R$, (b) blow a soap bubble of radius $R$, and (c) expand a soap bubble from radius $R_1$ to $R_2$.',
    back: '- (a) Liquid drop (1 surface): $W = 4\\pi R^2 T$\n- (b) Soap bubble (2 surfaces): $W = 8\\pi R^2 T$\n- (c) Expanding soap bubble ($R_1 \\to R_2$): $W = 8\\pi(R_2^2 - R_1^2)T$.'
  },
  {
    id: 'phy-solids-fluids-29',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'Shortcut',
    front: '$N$ identical small liquid droplets (radius $r$, density $\\rho$, specific heat $c$, surface tension $T$) coalesce into one big drop of radius $R$. Find energy released and temperature rise $\\Delta\\theta$!',
    back: 'Volume conservation: $R = N^{1/3}r$. Surface area DECREASES, so energy is RELEASED (heats the drop!):\n- Energy released: $\\Delta U = 4\\pi r^2 T(N - N^{2/3}) = 4\\pi R^3 T\\left(\\frac{1}{r} - \\frac{1}{R}\\right)$\n- Temperature rise: $\\Delta\\theta = \\frac{\\Delta U}{mc} = \\frac{3T}{\\rho c}\\left(\\frac{1}{r} - \\frac{1}{R}\\right)$.\n\n(Conversely, spraying 1 big drop into $N$ small drops absorbs heat / cools the liquid!)'
  },
  {
    id: 'phy-solids-fluids-30',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'Formula',
    front: 'Compare the Excess Pressure $\\Delta P = P_{\\text{in}} - P_{\\text{out}}$ inside (a) a liquid drop in air, (b) an air bubble inside water, and (c) a soap bubble in air.',
    back: 'Pressure is ALWAYS higher on the CONCAVE side:\n- (a) Liquid drop in air (1 free surface): $\\Delta P = \\frac{2T}{R}$\n- (b) Air bubble inside liquid (1 free surface!): $\\Delta P = \\frac{2T}{R}$ (total $P_{\\text{in}} = P_0 + \\rho gh + \\frac{2T}{R}$)\n- (c) Soap bubble in air (2 free surfaces): $\\Delta P = \\frac{4T}{R}$.'
  },
  {
    id: 'phy-solids-fluids-31',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'Shortcut',
    front: 'Two soap bubbles of radii $r_1$ and $r_2$ ($r_1 < r_2$) interact: (a) If they coalesce isothermally in VACUUM, find new radius $R$. (b) If they touch sharing a common interface, find its radius of curvature $r_c$!',
    back: '- (a) Coalesce in vacuum ($P_1 V_1 + P_2 V_2 = P V$, where $P = 4T/r$):\n  $$R = \\sqrt{r_1^2 + r_2^2}$$\n  (In atmosphere $P_0$: $P_0(R^3 - r_1^3 - r_2^3) + 4T(R^2 - r_1^2 - r_2^2) = 0$.)\n- (b) Common interface radius: $\\frac{4T}{r_c} = \\frac{4T}{r_1} - \\frac{4T}{r_2} \\implies r_c = \\frac{r_1 r_2}{r_2 - r_1}$, concave toward the SMALLER bubble (higher pressure)!'
  },
  {
    id: 'phy-solids-fluids-32',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'Concept',
    front: 'Compare Acute ($\\theta_c < 90^\\circ$) vs Obtuse ($\\theta_c > 90^\\circ$) Angle of Contact in terms of Cohesion vs Adhesion, meniscus shape, and wetting.',
    back: '- Acute ($\\theta_c < 90^\\circ$, e.g., water–glass, pure water–glass $\\theta_c \\approx 0^\\circ$): Adhesion $>$ Cohesion, concave meniscus, wets solid, capillary RISE.\n- Obtuse ($\\theta_c > 90^\\circ$, e.g., mercury–glass $\\approx 135^\\circ$): Cohesion $>$ Adhesion, convex meniscus, does NOT wet solid, capillary DEPRESSION.\n- $\\theta_c = 90^\\circ$ (water–silver): Flat meniscus, zero rise/fall.'
  },
  {
    id: 'phy-solids-fluids-33',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'Formula',
    front: 'Write Jurin’s Law for Capillary Rise $h$ in a tube of radius $r$. What happens if the tube is tilted at angle $\\alpha$ to the vertical?',
    back: '$$h = \\frac{2T\\cos\\theta_c}{\\rho g r} = \\frac{2T}{\\rho g R_{\\text{meniscus}}}$$ (so $h r = \\text{constant}$!)\n\n- Tilted tube (angle $\\alpha$ from vertical): Vertical height $h$ stays UNCHANGED, while the length of the liquid column along the tube increases to $l = \\frac{h}{\\cos\\alpha}$!\n- Weightless satellite / free fall ($g_{\\text{eff}} = 0$): Liquid rises to the very top end of the tube (does NOT overflow!).'
  },
  {
    id: 'phy-solids-fluids-34',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'JEE Trap',
    front: 'If a capillary tube of INSUFFICIENT LENGTH $l < h$ is dipped into water, does water overflow like a fountain?',
    back: 'NEVER! Overflowing would violate conservation of energy!\n\nWater rises to the top rim ($l$) and the meniscus flattens out (increasing radius of curvature $R \\to R’$ and contact angle $\\theta \\to \\theta’$) such that $h R = l R’$:\n$$R’ = \\frac{R h}{l} = \\frac{r h}{l\\cos\\theta_c} \\quad\\text{and}\\quad \\cos\\theta’ = \\frac{l}{h}\\cos\\theta_c$$'
  },
  {
    id: 'phy-solids-fluids-35',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'Shortcut',
    front: 'Write the extra downward surface tension force to lift (a) a thin needle ($L$), (b) a flat disc ($R$), (c) a thin ring ($R$) from water, and (d) force to separate two wet glass plates (area $A$, film thickness $d$).',
    back: '- (a) Horizontal needle/wire of length $L$: $F = 2TL$ (2 contact lines)\n- (b) Circular disc of radius $R$: $F = 2\\pi R T$ (1 outer perimeter)\n- (c) Thin ring of radius $R$: $F = 4\\pi R T$ (inner $+$ outer perimeters!)\n- (d) Two glass plates sandwiching liquid film ($\\theta_c = 0^\\circ$): $F = \\frac{2AT}{d}$ (for partial wetting: $\\frac{2AT\\cos\\theta_c}{d}$).'
  },
  {
    id: 'phy-solids-fluids-36',
    chapterId: 'phy-solids-fluids',
    subject: 'physics',
    chapter: 'Properties of Solids & Fluids',
    tag: 'NCERT Fact',
    front: 'How do Temperature, Soluble Impurities, and Surfactants (Detergents) affect Surface Tension $T$?',
    back: '- Temperature: $T$ DECREASES as temperature rises, and becomes ZERO at the Critical Temperature.\n- Highly soluble impurities (e.g., $\\text{NaCl}$ in water): INCREASE surface tension.\n- Sparingly soluble impurities / Surfactants (soap, detergents, phenol, oil): DECREASE surface tension sharply (allowing water to wet clothes and penetrate pores easily!).'
  }
];
