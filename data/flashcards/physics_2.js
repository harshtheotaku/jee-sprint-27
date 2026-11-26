// JEE Main 2027 Physics Flashcards — Part 2 (7 Chapters, 36 cards each = 252 cards)
// Chapters: phy-thermo, phy-shm, phy-waves, phy-electrostatics, phy-capacitors, phy-current, phy-magnetism

export const PHYSICS_FC_2 = [
  // =========================================================================
  // 1. THERMAL PHYSICS, KTG & THERMODYNAMICS (36 cards)
  // =========================================================================
  {
    id: 'phy-thermo-01',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Formula',
    front: 'Relate linear ($\\alpha$), areal ($\\beta$), and volumetric ($\\gamma$) expansion coefficients for isotropic and anisotropic solids.',
    back: 'For an isotropic solid: $\\alpha : \\beta : \\gamma = 1 : 2 : 3$, so $\\beta = 2\\alpha$ and $\\gamma = 3\\alpha$. For an anisotropic solid: $\\gamma = \\alpha_x + \\alpha_y + \\alpha_z$. Density varies as $\\rho\' \\approx \\rho(1 - \\gamma\\Delta T)$.'
  },
  {
    id: 'phy-thermo-02',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Formula',
    front: 'What is the apparent coefficient of volume expansion of a liquid in a vessel, and when does the liquid overflow?',
    back: '$\\gamma_{\\text{app}} = \\gamma_L - \\gamma_V = \\gamma_L - 3\\alpha_V$. Volume overflowed: $\\Delta V_{\\text{overflow}} = V_0(\\gamma_L - 3\\alpha_V)\\Delta T$. If $\\gamma_L > 3\\alpha_V$ level rises/overflows; if $\\gamma_L < 3\\alpha_V$ level falls.'
  },
  {
    id: 'phy-thermo-03',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'JEE Trap',
    front: 'When a metal plate with a circular hole (or a hollow metal sphere) is heated uniformly, does the cavity shrink or expand?',
    back: 'The cavity EXPANDS by the exact same fractional amount as a solid piece of the same material! Every linear dimension (hole diameter, inner radius) increases as $r\' = r(1 + \\alpha\\Delta T)$ — like a photographic enlargement.'
  },
  {
    id: 'phy-thermo-04',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Shortcut',
    front: 'Fractional time error of a metallic pendulum clock when temperature changes by $\\Delta T$?',
    back: '$\\frac{\\Delta T_{\\text{period}}}{T} = \\frac{1}{2}\\alpha\\Delta T$, so time lost/gained in duration $t$ is $\\Delta t = \\frac{1}{2}\\alpha\\Delta T \\cdot t$. In summer ($\\Delta T > 0$), $T$ increases so the clock runs SLOW (loses time); in winter it runs FAST (gains time).'
  },
  {
    id: 'phy-thermo-05',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Formula',
    front: 'Give the thermal stress in a rigidly clamped rod and the radius of curvature of a heated bimetallic strip.',
    back: 'Clamped rod thermal stress: $\\sigma = Y\\alpha\\Delta T$ and force $F = YA\\alpha\\Delta T$ (independent of length $L$). Bimetallic strip of two strips of thickness $d$ each: $R = \\frac{d}{(\\alpha_2 - \\alpha_1)\\Delta T}$, bending with the higher-$\\alpha$ metal on the outer (convex) side.'
  },
  {
    id: 'phy-thermo-06',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Concept',
    front: 'What is the foolproof JEE strategy for ice-water or water-steam calorimetry mixing problems?',
    back: 'Always check phase-change energy bounds FIRST! Compare $Q_{\\text{available}}$ from cooling hot water to $0^\\circ\\text{C}$ against $Q_{\\text{needed}} = m_{\\text{ice}}L_f$ to melt all ice. If $Q_{\\text{avail}} < Q_{\\text{needed}}$, final temperature is $0^\\circ\\text{C}$ with partial melting $m_{\\text{melted}} = Q_{\\text{avail}}/L_f$.'
  },
  {
    id: 'phy-thermo-07',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'NCERT Fact',
    front: 'Standard calorimetry constants for water, ice, and steam (in cal and SI units)?',
    back: '$s_{\\text{water}} = 1\\text{ cal g}^{-1}\\,^\\circ\\text{C}^{-1} = 4186\\text{ J kg}^{-1}\\text{K}^{-1}$; $s_{\\text{ice}} \\approx s_{\\text{steam}} \\approx 0.5\\text{ cal g}^{-1}\\,^\\circ\\text{C}^{-1}$; $L_f = 80\\text{ cal/g} = 3.35\\times 10^5\\text{ J/kg}$; $L_v = 540\\text{ cal/g} = 2.26\\times 10^6\\text{ J/kg}$. Water equivalent $W = ms$.'
  },
  {
    id: 'phy-thermo-08',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Formula',
    front: 'Write Fourier\'s law of steady-state heat conduction and define thermal resistance $R_{\\text{th}}$.',
    back: 'Heat current $H = \\frac{dQ}{dt} = -kA\\frac{dT}{dx} = \\frac{\\Delta T}{R_{\\text{th}}}$, where thermal resistance $R_{\\text{th}} = \\frac{L}{kA}$. Analogy with Ohm\'s law: $H \\leftrightarrow I$, $\\Delta T \\leftrightarrow \\Delta V$, $R_{\\text{th}} \\leftrightarrow R$.'
  },
  {
    id: 'phy-thermo-09',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Shortcut',
    front: 'Equivalent thermal conductivity $k_{\\text{eq}}$ for two slabs in series vs parallel, and junction temperature in series?',
    back: 'Series (same area): $R_{\\text{eq}} = R_1 + R_2 \\Rightarrow k_{\\text{eq}} = \\frac{L_1+L_2}{L_1/k_1 + L_2/k_2}$ ($= \\frac{2k_1k_2}{k_1+k_2}$ if $L_1=L_2$); $T_J = \\frac{(k_1/L_1)T_1 + (k_2/L_2)T_2}{k_1/L_1 + k_2/L_2}$. Parallel (same length): $k_{\\text{eq}} = \\frac{k_1A_1 + k_2A_2}{A_1+A_2}$.'
  },
  {
    id: 'phy-thermo-10',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Shortcut',
    front: 'Formula for the time taken for an ice layer on a pond to grow from thickness $x_1$ to $x_2$ when air is at $-\\theta^\\circ\\text{C}$?',
    back: '$t = \\frac{\\rho L_f}{2k\\theta}(x_2^2 - x_1^2)$. Since $t \\propto (x_2^2 - x_1^2)$, if growing from $0\\to 1\\text{ cm}$ takes $t_0$, then $1\\to 2\\text{ cm}$ takes $3t_0$ and $2\\to 3\\text{ cm}$ takes $5t_0$ (odd-number ratio $1:3:5$).'
  },
  {
    id: 'phy-thermo-11',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Formula',
    front: 'State Stefan-Boltzmann law for radiated power and net heat loss in surroundings at temperature $T_0$.',
    back: 'Radiated power: $P = e\\sigma A T^4$, where $\\sigma = 5.67\\times 10^{-8}\\text{ W m}^{-2}\\text{K}^{-4}$ and $T$ is in Kelvin. Net rate of heat loss: $P_{\\text{net}} = e\\sigma A(T^4 - T_0^4)$.'
  },
  {
    id: 'phy-thermo-12',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Formula',
    front: 'Give both the differential and JEE average-temperature forms of Newton\'s Law of Cooling.',
    back: 'Valid when $(T - T_0) \\ll T_0$: $-\\frac{dT}{dt} = K(T - T_0)$, where $K = \\frac{4e\\sigma A T_0^3}{ms}$. Average form for finite interval: $\\frac{T_1 - T_2}{t} = K\\left(\\frac{T_1 + T_2}{2} - T_0\\right)$. Exact form: $T(t) = T_0 + (T_i - T_0)e^{-Kt}$.'
  },
  {
    id: 'phy-thermo-13',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'JEE Trap',
    front: 'Two spheres of the same metal and same outer radius — one solid, one hollow — are heated to the same temperature. Which cools faster?',
    back: 'Rate of HEAT loss $P = e\\sigma A(T^4 - T_0^4)$ is the SAME for both (same $A$ and $T$). However, rate of COOLING $-\\frac{dT}{dt} = \\frac{P}{ms}$ is FASTER for the HOLLOW sphere because its mass $m$ is smaller! For solid spheres, $-\\frac{dT}{dt} \\propto \\frac{A}{m} \\propto \\frac{1}{r}$.'
  },
  {
    id: 'phy-thermo-14',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Formula',
    front: 'State Wien\'s Displacement Law and how the blackbody radiation spectrum changes with temperature.',
    back: '$\\lambda_m T = b \\approx 2.898\\times 10^{-3}\\text{ m}\\cdot\\text{K}$. As $T$ increases: (1) peak wavelength $\\lambda_m$ shifts to SHORTER wavelengths (red $\\to$ white $\\to$ blue), and (2) total area under the $E_\\lambda$ vs $\\lambda$ curve grows as $T^4$.'
  },
  {
    id: 'phy-thermo-15',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Concept',
    front: 'State Kirchhoff\'s Law of Radiation and the relation between absorptance, reflectance, and transmittance.',
    back: 'At a given wavelength and temperature, the ratio of emissive power to absorptive power is the same for all bodies and equals that of a blackbody: $\\frac{E_\\lambda}{a_\\lambda} = E_{\\lambda,\\text{black}} \\Rightarrow e_\\lambda = a_\\lambda$ (good absorbers are good emitters). Always $a + r + t = 1$.'
  },
  {
    id: 'phy-thermo-16',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Formula',
    front: 'Write the KTG pressure equation and relate pressure $P$ to translational kinetic energy density.',
    back: '$P = \\frac{1}{3}\\frac{mN}{V}v_{\\text{rms}}^2 = \\frac{1}{3}\\rho v_{\\text{rms}}^2 = \\frac{2}{3}E_{\\text{trans}}/V$. Translational KE per mole $= \\frac{3}{2}RT$; per molecule $= \\frac{3}{2}k_B T$ (independent of gas nature or molar mass!).'
  },
  {
    id: 'phy-thermo-17',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Formula',
    front: 'Compare $v_{\\text{rms}}$, $v_{\\text{avg}}$, and $v_{\\text{mp}}$ of an ideal gas at temperature $T$.',
    back: '$v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$, $v_{\\text{avg}} = \\sqrt{\\frac{8RT}{\\pi M}}$, $v_{\\text{mp}} = \\sqrt{\\frac{2RT}{M}}$. Order: $v_{\\text{rms}} > v_{\\text{avg}} > v_{\\text{mp}}$ with ratio $\\sqrt{3} : \\sqrt{8/\\pi} : \\sqrt{2} \\approx 1.732 : 1.596 : 1.414$.'
  },
  {
    id: 'phy-thermo-18',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Graph',
    front: 'How does the Maxwell-Boltzmann speed distribution curve shift when temperature $T$ increases or molar mass $M$ decreases?',
    back: 'The peak shifts to the RIGHT ($v_{\\text{mp}} \\propto \\sqrt{T/M}$) and becomes LOWER and BROADER because the total area under the curve ($\\int dN/dv\\,dv = N$) must remain constant.'
  },
  {
    id: 'phy-thermo-19',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Formula',
    front: 'Relate degrees of freedom $f$ to $U$, $C_V$, $C_P$, and $\\gamma$ for monoatomic, diatomic, and polyatomic gases.',
    back: '$U = \\frac{f}{2}nRT$, $C_V = \\frac{f}{2}R$, $C_P = \\left(\\frac{f}{2}+1\\right)R$, $\\gamma = 1 + \\frac{2}{f}$. Monoatomic: $f=3, \\gamma=5/3$; rigid diatomic/linear: $f=5, \\gamma=7/5$; non-linear polyatomic (rigid): $f=6, \\gamma=4/3$. Each vibrational mode adds $+2$ to $f$.'
  },
  {
    id: 'phy-thermo-20',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Formula',
    front: 'Give the formula for mean free path $\\lambda$ of gas molecules and its dependence on $P$ and $T$.',
    back: '$\\lambda = \\frac{1}{\\sqrt{2}\\pi d^2 n_V} = \\frac{k_B T}{\\sqrt{2}\\pi d^2 P}$, where $d$ is molecular diameter and $n_V = N/V$ is number density. At constant $V$, $\\lambda$ is independent of $T$; at constant $P$, $\\lambda \\propto T$; at constant $T$, $\\lambda \\propto 1/P$.'
  },
  {
    id: 'phy-thermo-21',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'JEE Trap',
    front: 'State the First Law of Thermodynamics in PHYSICS convention and warn about the Chemistry sign trap!',
    back: 'Physics convention: $\\Delta Q = \\Delta U + \\Delta W$, where $W = \\int P\\,dV$ is work done BY the gas ($W > 0$ in expansion, $W < 0$ in compression). Chemistry uses $\\Delta U = q + w$ with $w$ = work ON the gas. Never mix conventions in the same exam!'
  },
  {
    id: 'phy-thermo-22',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Concept',
    front: 'When is the formula $\\Delta U = n C_V \\Delta T$ valid for an ideal gas?',
    back: 'ALWAYS — for EVERY process (isochoric, isobaric, isothermal, adiabatic, polytropic, or irreversible)! Because internal energy $U$ of an ideal gas is a state function depending ONLY on temperature $T$.'
  },
  {
    id: 'phy-thermo-23',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Formula',
    front: 'Summarize $W$, $\\Delta U$, and $Q$ for an isochoric process ($V = \\text{const}$).',
    back: '$dV = 0 \\Rightarrow W = 0$, $Q = \\Delta U = n C_V \\Delta T = \\frac{V\\Delta P}{\\gamma - 1}$, and $P/T = \\text{const}$. All heat supplied goes solely into raising internal energy.'
  },
  {
    id: 'phy-thermo-24',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Shortcut',
    front: 'In an isobaric process ($P = \\text{const}$), what fractions of supplied heat $Q$ go into $\\Delta U$ and work $W$?',
    back: '$W = P\\Delta V = nR\\Delta T$, $\\Delta U = nC_V\\Delta T$, $Q = nC_P\\Delta T$. Fractions: $\\frac{\\Delta U}{Q} = \\frac{1}{\\gamma} = \\frac{f}{f+2}$ and $\\frac{W}{Q} = 1 - \\frac{1}{\\gamma} = \\frac{2}{f+2}$. (Monoatomic: $60\\%$ to $\\Delta U$, $40\\%$ to $W$; diatomic: $5/7$ to $\\Delta U$, $2/7$ to $W$.)'
  },
  {
    id: 'phy-thermo-25',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Formula',
    front: 'Summarize $W$, $\\Delta U$, and $Q$ for a reversible isothermal process ($T = \\text{const}$).',
    back: '$PV = \\text{const}$, $\\Delta T = 0 \\Rightarrow \\Delta U = 0$, so $Q = W = nRT\\ln\\left(\\frac{V_2}{V_1}\\right) = nRT\\ln\\left(\\frac{P_1}{P_2}\\right) = 2.303\\,nRT\\log_{10}\\left(\\frac{V_2}{V_1}\\right)$.'
  },
  {
    id: 'phy-thermo-26',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Formula',
    front: 'Give the three state relations and the work formula for a reversible adiabatic process ($Q = 0$).',
    back: 'State equations: $PV^\\gamma = \\text{const}$, $TV^{\\gamma-1} = \\text{const}$, $T^\\gamma P^{1-\\gamma} = \\text{const}$. Work done: $W = -\\Delta U = \\frac{P_1V_1 - P_2V_2}{\\gamma - 1} = \\frac{nR(T_1 - T_2)}{\\gamma - 1}$.'
  },
  {
    id: 'phy-thermo-27',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Graph',
    front: 'Compare the slopes of isothermal and adiabatic curves at the same intersection point on a $P$-$V$ diagram.',
    back: 'Isothermal slope: $\\left(\\frac{dP}{dV}\\right)_{\\text{iso}} = -\\frac{P}{V}$. Adiabatic slope: $\\left(\\frac{dP}{dV}\\right)_{\\text{adia}} = -\\gamma\\frac{P}{V}$. Thus $|\\text{slope}|_{\\text{adia}} = \\gamma\\,|\\text{slope}|_{\\text{iso}}$, so the adiabatic curve is ALWAYS steeper than the isotherm!',
    diagram: 'phy-pv-processes'
  },
  {
    id: 'phy-thermo-28',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'JEE Trap',
    front: 'From the same initial state $(P_0, V_0)$, compare work done in isothermal vs adiabatic EXPANSION and COMPRESSION to the same final volume.',
    back: 'In EXPANSION ($V_0 \\to V_f$): adiabatic drops faster, so $W_{\\text{isobaric}} > W_{\\text{isothermal}} > W_{\\text{adiabatic}}$. In COMPRESSION ($V_0 \\to V_f$): adiabatic rises steeper ABOVE the isotherm, so $|W_{\\text{adiabatic}}| > |W_{\\text{isothermal}}| > |W_{\\text{isobaric}}|$!'
  },
  {
    id: 'phy-thermo-29',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Concept',
    front: 'What happens to $Q$, $W$, $\\Delta U$, and $\\Delta T$ during free expansion of an ideal gas into vacuum?',
    back: 'Because $P_{\\text{ext}} = 0$ and the container is insulated: $W = 0$, $Q = 0 \\Rightarrow \\Delta U = 0 \\Rightarrow \\Delta T = 0$ ($T_f = T_i$). Note: it is an IRREVERSIBLE process, so $PV^\\gamma = c$ does NOT apply even though $Q=0$!'
  },
  {
    id: 'phy-thermo-30',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Shortcut',
    front: 'What is the molar heat capacity $C$ and work done $W$ in a polytropic process $PV^x = \\text{const}$?',
    back: '$C = C_V + \\frac{R}{1 - x} = \\frac{R}{\\gamma - 1} + \\frac{R}{1 - x}$, and $W = \\frac{nR\\Delta T}{1 - x} = \\frac{P_2V_2 - P_1V_1}{1 - x}$. Check limits: $x=0 \\to C_P$, $x=1 \\to \\infty$, $x=\\gamma \\to 0$, $x=\\infty \\to C_V$.'
  },
  {
    id: 'phy-thermo-31',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Formula',
    front: 'How do you find $C_{V,\\text{mix}}$, $C_{P,\\text{mix}}$, and $\\gamma_{\\text{mix}}$ for a mixture of $n_1$ and $n_2$ moles of two non-reacting ideal gases?',
    back: '$C_{V,\\text{mix}} = \\frac{n_1 C_{V1} + n_2 C_{V2}}{n_1 + n_2}$, $C_{P,\\text{mix}} = C_{V,\\text{mix}} + R$, and $\\gamma_{\\text{mix}} = \\frac{n_1 C_{P1} + n_2 C_{P2}}{n_1 C_{V1} + n_2 C_{V2}}$. Also $\\frac{n_1+n_2}{\\gamma_{\\text{mix}}-1} = \\frac{n_1}{\\gamma_1-1} + \\frac{n_2}{\\gamma_2-1}$.'
  },
  {
    id: 'phy-thermo-32',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'JEE Trap',
    front: 'What is the sign of net work in a clockwise cycle on a $P$-$V$ diagram vs a $V$-$P$ diagram?',
    back: 'For any cycle, $\\Delta U_{\\text{cycle}} = 0$ and $Q_{\\text{net}} = W_{\\text{net}}$. With $P$ on the y-axis and $V$ on the x-axis: CLOCKWISE $\\Rightarrow W_{\\text{net}} > 0$ (area enclosed). TRAP: If JEE swaps axes ($V$ on y-axis, $P$ on x-axis), clockwise means $W_{\\text{net}} < 0$!'
  },
  {
    id: 'phy-thermo-33',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Formula',
    front: 'Write the efficiency formula for a general cyclic heat engine vs a Carnot engine.',
    back: 'General engine: $\\eta = \\frac{W_{\\text{net}}}{Q_{\\text{absorbed}}} = 1 - \\frac{|Q_{\\text{rejected}}|}{Q_{\\text{absorbed}}}$ (use ONLY positive heat inputs in denominator!). Carnot engine: $\\eta_{\\text{Carnot}} = 1 - \\frac{T_C}{T_H}$ ($T$ strictly in Kelvin!).'
  },
  {
    id: 'phy-thermo-34',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Shortcut',
    front: 'Give the Coefficient of Performance (COP) $\\beta$ of a Carnot refrigerator and its direct relation with Carnot efficiency $\\eta$.',
    back: '$\\beta = \\frac{Q_2}{W} = \\frac{Q_2}{Q_1 - Q_2} = \\frac{T_C}{T_H - T_C} = \\frac{1 - \\eta}{\\eta}$. For a heat pump heating a room: $\\text{COP}_{\\text{HP}} = \\frac{Q_1}{W} = \\frac{T_H}{T_H - T_C} = \\beta + 1$.'
  },
  {
    id: 'phy-thermo-35',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Concept',
    front: 'What are the four reversible processes of a Carnot cycle, and what volume ratio identity holds?',
    back: '1. Isothermal expansion ($T_H$, $V_1\\to V_2$); 2. Adiabatic expansion ($V_2\\to V_3$); 3. Isothermal compression ($T_C$, $V_3\\to V_4$); 4. Adiabatic compression ($V_4\\to V_1$). Because both adiabats span $T_H$ and $T_C$: $\\frac{V_2}{V_1} = \\frac{V_3}{V_4}$.'
  },
  {
    id: 'phy-thermo-36',
    chapterId: 'phy-thermo',
    subject: 'physics',
    chapter: 'Thermal Physics, KTG & Thermodynamics',
    tag: 'Shortcut',
    front: 'What is the Bulk Modulus $B = -V\\frac{dP}{dV}$ of an ideal gas in isothermal, adiabatic, and polytropic ($PV^x = c$) processes?',
    back: 'Isothermal: $B_{\\text{iso}} = P$. Adiabatic: $B_{\\text{adia}} = \\gamma P$. Polytropic $PV^x = c$: $B = xP$. Thus $B_{\\text{adia}}/B_{\\text{iso}} = \\gamma$ (used in Laplace\'s sound speed correction!).'
  },

  // =========================================================================
  // 2. OSCILLATIONS (SHM) (36 cards)
  // =========================================================================
  {
    id: 'phy-shm-01',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Formula',
    front: 'Write the differential equation of linear SHM and express time period $T$ in terms of restoring force constant $k$.',
    back: '$\\frac{d^2x}{dt^2} + \\omega^2 x = 0 \\iff a = -\\omega^2 x$. Since $F = ma = -kx$, $\\omega = \\sqrt{\\frac{k}{m}}$ and $T = \\frac{2\\pi}{\\omega} = 2\\pi\\sqrt{\\frac{m}{k}} = 2\\pi\\sqrt{\\left|\\frac{x}{a}\\right|}$.'
  },
  {
    id: 'phy-shm-02',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Formula',
    front: 'Write $x(t)$, $v(t)$, and $a(t)$ for SHM and state the phase relationships among them.',
    back: '$x = A\\sin(\\omega t + \\phi)$, $v = \\omega A\\cos(\\omega t + \\phi) = \\omega A\\sin(\\omega t + \\phi + \\frac{\\pi}{2})$, $a = -\\omega^2 A\\sin(\\omega t + \\phi) = \\omega^2 A\\sin(\\omega t + \\phi + \\pi)$. Velocity leads $x$ by $\\pi/2$; acceleration leads $v$ by $\\pi/2$ and is $\\pi$ out of phase with $x$.'
  },
  {
    id: 'phy-shm-03',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Formula',
    front: 'Express velocity $v$ and acceleration $a$ of a particle in SHM as functions of displacement $x$.',
    back: '$v = \\pm\\omega\\sqrt{A^2 - x^2}$ and $a = -\\omega^2 x$. At mean position ($x=0$): $|v|_{\\max} = \\omega A$, $a = 0$. At extremes ($x = \\pm A$): $v = 0$, $|a|_{\\max} = \\omega^2 A$.'
  },
  {
    id: 'phy-shm-04',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Graph',
    front: 'What geometric shapes are the $v$-$x$, $a$-$x$, and $a$-$v$ graphs of SHM?',
    back: '$v$-$x$: Ellipse $\\frac{x^2}{A^2} + \\frac{v^2}{(\\omega A)^2} = 1$ (circle if $\\omega=1$). $a$-$x$: Straight line through origin with negative slope $-\\omega^2$. $a$-$v$: Ellipse $\\frac{v^2}{(\\omega A)^2} + \\frac{a^2}{(\\omega^2 A)^2} = 1$.'
  },
  {
    id: 'phy-shm-05',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Shortcut',
    front: 'How do you quickly find the time taken between any two positions $x_1$ and $x_2$ in SHM using the phasor (reference circle) method?',
    back: 'Project SHM onto a circle of radius $A$ rotating at angular speed $\\omega$. Position $x$ corresponds to phase angle $\\theta = \\sin^{-1}(x/A)$ (or $\\cos^{-1}$). Time taken is simply $t = \\frac{\\Delta\\theta}{\\omega} = \\frac{\\Delta\\theta}{2\\pi}T$!'
  },
  {
    id: 'phy-shm-06',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Shortcut',
    front: 'Memorize the golden JEE SHM time intervals from mean position $x=0$ to $A/2$, $A/\\sqrt{2}$, $\\sqrt{3}A/2$, and $A$.',
    back: '$0 \\to A/2$: $T/12$; $A/2 \\to A$: $T/6$ (twice as long because the particle slows down!); $0 \\to A/\\sqrt{2}$: $T/8$; $0 \\to \\sqrt{3}A/2$: $T/6$; $0 \\to A$: $T/4$. Shortest time between $+A/2$ and $-A/2$ is $T/6$.'
  },
  {
    id: 'phy-shm-07',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Graph',
    front: 'Write $K(x)$, $U(x)$, and total energy $E$ of SHM, and find where $K = U$.',
    back: '$U(x) = \\frac{1}{2}kx^2 = \\frac{1}{2}m\\omega^2 x^2$, $K(x) = \\frac{1}{2}k(A^2 - x^2)$, $E = K + U = \\frac{1}{2}kA^2 = \\frac{1}{2}m\\omega^2 A^2$. Both curves are parabolas intersecting where $K = U = E/2$, at $x = \\pm\\frac{A}{\\sqrt{2}}$.',
    diagram: 'phy-shm-energy'
  },
  {
    id: 'phy-shm-08',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'JEE Trap',
    front: 'If a particle executes SHM with frequency $f$, what are the oscillation frequencies of its kinetic energy $K$, potential energy $U$, and total energy $E$?',
    back: '$K \\propto \\cos^2(\\omega t) = \\frac{1+\\cos(2\\omega t)}{2}$ and $U \\propto \\sin^2(\\omega t) = \\frac{1-\\cos(2\\omega t)}{2}$. Hence BOTH $K$ and $U$ oscillate with frequency $2f$ (period $T/2$)! Total energy $E$ is constant (frequency $0$). Also $|K - U|$ oscillates at $2f$.'
  },
  {
    id: 'phy-shm-09',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'JEE Trap',
    front: 'Compare the TIME-average vs SPACE-average of $K$ and $U$ over one full cycle of SHM (taking $U(0)=0$).',
    back: 'Time average: $\\langle K \\rangle_t = \\langle U \\rangle_t = \\frac{E}{2} = \\frac{1}{4}kA^2$. Space average (over $x \\in [-A, A]$): $\\langle U \\rangle_x = \\frac{1}{2A}\\int_{-A}^{A}\\frac{1}{2}kx^2\\,dx = \\frac{E}{3}$, and $\\langle K \\rangle_x = \\frac{2E}{3}$! (Check whether JEE asks time or position average!)'
  },
  {
    id: 'phy-shm-10',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Shortcut',
    front: 'Find the mean position and amplitude of $x(t) = x_0 + a\\sin(\\omega t) + b\\cos(\\omega t)$.',
    back: 'Combine $a\\sin\\omega t + b\\cos\\omega t = \\sqrt{a^2+b^2}\\sin(\\omega t + \\phi)$ with $\\tan\\phi = b/a$. Mean position is $x = x_0$, amplitude is $A = \\sqrt{a^2+b^2}$, and extremes are $x_0 \\pm \\sqrt{a^2+b^2}$.'
  },
  {
    id: 'phy-shm-11',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Shortcut',
    front: 'If a particle in SHM has speeds $v_1$ at $x_1$ and $v_2$ at $x_2$, what are $\\omega$, $T$, and amplitude $A$?',
    back: 'From $v^2 = \\omega^2(A^2 - x^2)$: $\\omega = \\sqrt{\\frac{v_1^2 - v_2^2}{x_2^2 - x_1^2}}$, $T = 2\\pi\\sqrt{\\frac{x_2^2 - x_1^2}{v_1^2 - v_2^2}}$, and $A = \\sqrt{\\frac{v_1^2 x_2^2 - v_2^2 x_1^2}{v_1^2 - v_2^2}}$.'
  },
  {
    id: 'phy-shm-12',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Concept',
    front: 'Does the time period of a spring-block system change when moved from a horizontal table to a vertical hanging or smooth inclined setup (or to the Moon)?',
    back: 'NO! $T = 2\\pi\\sqrt{m/k}$ is completely independent of $g$ and incline angle $\\theta$. A constant force like $mg$ or $mg\\sin\\theta$ ONLY shifts the equilibrium (mean) position by $x_0 = \\frac{mg\\sin\\theta}{k}$, never $\\omega$ or $T$.'
  },
  {
    id: 'phy-shm-13',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Formula',
    front: 'State $k_{\\text{eff}}$ for springs in series vs parallel, and classify a block placed between two fixed walls via two springs.',
    back: 'Series (same tension): $\\frac{1}{k_s} = \\frac{1}{k_1} + \\frac{1}{k_2}$. Parallel (same extension): $k_p = k_1 + k_2$. A block sandwiched between two springs attached to opposite walls is in PARALLEL ($k_{\\text{eff}} = k_1 + k_2$) because displacing it by $x$ stretches one and compresses the other by $x$!'
  },
  {
    id: 'phy-shm-14',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Shortcut',
    front: 'How does the spring constant $k$ change when a uniform spring of length $L$ is cut into pieces?',
    back: 'Spring constant is inversely proportional to natural length: $k L = \\text{const}$. Cutting into $n$ equal parts makes each part stiffer with $k\' = nk$. Cutting in ratio $m:n$ gives $k_1 = \\frac{m+n}{m}k$ and $k_2 = \\frac{m+n}{n}k$.'
  },
  {
    id: 'phy-shm-15',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Formula',
    front: 'What is the time period of a block of mass $m$ attached to a uniform spring of non-negligible mass $m_s$ and stiffness $k$?',
    back: '$T = 2\\pi\\sqrt{\\frac{m + m_s/3}{k}}$. The effective oscillating mass adds one-third of the spring\'s mass ($m_{\\text{eff}} = m + \\frac{m_s}{3}$).'
  },
  {
    id: 'phy-shm-16',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Formula',
    front: 'Write the time period and amplitude ratio for two free masses $m_1, m_2$ connected by a spring $k$ on a smooth surface.',
    back: '$T = 2\\pi\\sqrt{\\frac{\\mu}{k}}$, where reduced mass $\\mu = \\frac{m_1 m_2}{m_1 + m_2}$. Since COM is at rest, $m_1 A_1 = m_2 A_2 \\Rightarrow \\frac{A_1}{A_2} = \\frac{m_2}{m_1}$ and $A_1 = \\frac{m_2}{m_1+m_2}A_{\\text{rel}}$.'
  },
  {
    id: 'phy-shm-17',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Shortcut',
    front: 'Shortcut to find $k_{\\text{eff}}$ in any massless spring-pulley-block system?',
    back: 'If block displacement $x$ causes spring stretch $x_s = \\alpha x$, then $U = \\frac{1}{2}k(\\alpha x)^2 = \\frac{1}{2}(\\alpha^2 k)x^2 \\Rightarrow k_{\\text{eff}} = \\alpha^2 k$. Equivalently, if $T_{\\text{block}} = \\alpha T_{\\text{spring}}$, then $k_{\\text{eff}} = \\alpha^2 k$ (e.g., movable pulley gives $k/4$ or $4k$).'
  },
  {
    id: 'phy-shm-18',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'JEE Trap',
    front: 'A block of mass $m$ is attached to an unstretched vertical spring $k$ and released from rest. What is the maximum extension vs equilibrium extension?',
    back: 'Equilibrium extension is $x_0 = \\frac{mg}{k}$. By energy conservation ($mgx_{\\max} = \\frac{1}{2}kx_{\\max}^2$), maximum extension is $x_{\\max} = \\frac{2mg}{k}$ (TWICE the equilibrium stretch!). The block oscillates about $x_0 = mg/k$ with amplitude $A = mg/k$.'
  },
  {
    id: 'phy-shm-19',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Formula',
    front: 'Write the time period of a simple pendulum and state the exact assumption behind it.',
    back: '$T = 2\\pi\\sqrt{\\frac{l}{g}}$, derived using $\\sin\\theta \\approx \\theta$ (valid for small angular amplitudes $\\theta_0 \\lesssim 10^\\circ$). Independent of bob mass and material; $l$ is distance from suspension point to center of mass of bob.'
  },
  {
    id: 'phy-shm-20',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'NCERT Fact',
    front: 'What is a seconds pendulum, and what is its approximate length on Earth?',
    back: 'A seconds pendulum has time period $T = 2\\text{ s}$ (takes $1\\text{ s}$ from one extreme to the other). Length: $l = \\frac{gT^2}{4\\pi^2} = \\frac{g}{\\pi^2} \\approx 0.993\\text{ m} \\approx 1\\text{ m}$ (since $g \\approx \\pi^2$).'
  },
  {
    id: 'phy-shm-21',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Formula',
    front: 'What is the time period of a simple pendulum whose length $l$ is comparable to Earth\'s radius $R_E$?',
    back: '$T = 2\\pi\\sqrt{\\frac{1}{g\\left(\\frac{1}{l} + \\frac{1}{R_E}\\right)}} = 2\\pi\\sqrt{\\frac{l R_E}{g(l + R_E)}}$. Special cases: $l = R_E \\Rightarrow T = 2\\pi\\sqrt{\\frac{R_E}{2g}} \\approx 60\\text{ min}$; $l \\to \\infty \\Rightarrow T = 2\\pi\\sqrt{\\frac{R_E}{g}} \\approx 84.6\\text{ min}$!'
  },
  {
    id: 'phy-shm-22',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Formula',
    front: 'Give $g_{\\text{eff}}$ for a simple pendulum in: (a) elevator accelerating up/down, (b) horizontally accelerating car, (c) free fall.',
    back: '$T = 2\\pi\\sqrt{l/g_{\\text{eff}}}$ with $\\vec{g}_{\\text{eff}} = \\vec{g} - \\vec{a}$. (a) Up: $g+a$; Down: $g-a$. (b) Horizontal acceleration $a$ (or circular track $a_c = v^2/R$): $g_{\\text{eff}} = \\sqrt{g^2 + a^2}$. (c) Free fall / satellite: $g_{\\text{eff}} = 0 \\Rightarrow T = \\infty$ (does not oscillate).'
  },
  {
    id: 'phy-shm-23',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Formula',
    front: 'What is the time period of a bob of mass $m$ and charge $+q$ oscillating in a uniform electric field $\\vec{E}$?',
    back: '$\\vec{g}_{\\text{eff}} = \\vec{g} + \\frac{q\\vec{E}}{m}$, so $T = 2\\pi\\sqrt{\\frac{l}{|\\vec{g} + q\\vec{E}/m|}}$. Downward $\\vec{E}$: $g + qE/m$; upward $\\vec{E}$: $|g - qE/m|$; horizontal $\\vec{E}$: $\\sqrt{g^2 + (qE/m)^2}$.'
  },
  {
    id: 'phy-shm-24',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Formula',
    front: 'How does the time period of a simple pendulum (density $\\rho_b$) change when immersed in a non-viscous liquid of density $\\rho_L < \\rho_b$?',
    back: 'Buoyancy reduces effective gravity to $g_{\\text{eff}} = g\\left(1 - \\frac{\\rho_L}{\\rho_b}\\right)$. Thus $T\' = T\\sqrt{\\frac{\\rho_b}{\\rho_b - \\rho_L}} > T$ (time period INCREASES).'
  },
  {
    id: 'phy-shm-25',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Formula',
    front: 'Write the time period of a physical (compound) pendulum and the condition for its minimum time period.',
    back: '$T = 2\\pi\\sqrt{\\frac{I}{mgd}} = 2\\pi\\sqrt{\\frac{k_G^2 + d^2}{gd}}$, where $d$ is pivot-to-COM distance and $k_G$ is radius of gyration about COM. Equivalent length $L_{\\text{eq}} = \\frac{k_G^2}{d} + d$. Minimum $T$ occurs at $d = k_G$: $T_{\\min} = 2\\pi\\sqrt{\\frac{2k_G}{g}}$.'
  },
  {
    id: 'phy-shm-26',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Formula',
    front: 'Give the time period of a torsional pendulum and note its key property regarding gravity.',
    back: 'Restoring torque $\\tau = -C\\theta \\Rightarrow T = 2\\pi\\sqrt{\\frac{I}{C}}$, where $C$ is torsional constant of the wire and $I$ is moment of inertia about the wire axis. Independent of $g$ (works identically on the Moon or in a satellite!).'
  },
  {
    id: 'phy-shm-27',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Formula',
    front: 'What is the time period of an ideal liquid column of total length $L$ oscillating in a uniform vertical U-tube?',
    back: 'Displacing one meniscus by $x$ creates level difference $2x$, restoring force $-\\rho A(2x)g$ on mass $\\rho A L$. Thus $T = 2\\pi\\sqrt{\\frac{L}{2g}}$ (independent of density $\\rho$ and area $A$). If arms are tilted at $\\theta_1, \\theta_2$ to horizontal: $T = 2\\pi\\sqrt{\\frac{L}{g(\\sin\\theta_1 + \\sin\\theta_2)}}$.'
  },
  {
    id: 'phy-shm-28',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Formula',
    front: 'Time period of vertical SHM of a floating uniform cylinder/block of height $H$ and density $\\rho_b$ in a liquid of density $\\rho_L$?',
    back: 'Extra buoyancy for depression $x$ is $-\\rho_L A g x$, so $k_{\\text{eff}} = \\rho_L A g$. Thus $T = 2\\pi\\sqrt{\\frac{m}{\\rho_L A g}} = 2\\pi\\sqrt{\\frac{h_{\\text{sub}}}{g}} = 2\\pi\\sqrt{\\frac{\\rho_b H}{\\rho_L g}}$, where $h_{\\text{sub}}$ is equilibrium submerged depth.'
  },
  {
    id: 'phy-shm-29',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Concept',
    front: 'What is the time period of a particle dropped into a smooth straight tunnel dug along ANY chord of uniform Earth?',
    back: 'Restoring force along the chord is $F = -m\\frac{GM}{R_E^3}x = -m\\frac{g}{R_E}x$. Hence $T = 2\\pi\\sqrt{\\frac{R_E}{g}} \\approx 84.6\\text{ min}$ — completely INDEPENDENT of the chord\'s distance from Earth\'s center!'
  },
  {
    id: 'phy-shm-30',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Shortcut',
    front: 'Time period of a cylinder or sphere rolling without slipping on a horizontal surface when its center is attached to a horizontal spring $k$?',
    back: 'Total KE $= \\frac{1}{2}m(1 + \\frac{k_G^2}{R^2})v^2$, PE $= \\frac{1}{2}kx^2 \\Rightarrow T = 2\\pi\\sqrt{\\frac{m(1 + k_G^2/R^2)}{k}}$. Solid cylinder ($k_G^2/R^2 = 1/2$): $T = 2\\pi\\sqrt{\\frac{3m}{2k}}$; solid sphere ($2/5$): $2\\pi\\sqrt{\\frac{7m}{5k}}$.'
  },
  {
    id: 'phy-shm-31',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Formula',
    front: 'Write the resultant amplitude and phase when two collinear SHMs of the same frequency superpose: $x_1 = A_1\\sin\\omega t$, $x_2 = A_2\\sin(\\omega t + \\phi)$.',
    back: 'Resultant is SHM with same $\\omega$: $x = A\\sin(\\omega t + \\delta)$, where $A = \\sqrt{A_1^2 + A_2^2 + 2A_1 A_2\\cos\\phi}$ and $\\tan\\delta = \\frac{A_2\\sin\\phi}{A_1 + A_2\\cos\\phi}$ (just like vector addition of phasors!).'
  },
  {
    id: 'phy-shm-32',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Concept',
    front: 'What trajectories result from superposing two perpendicular SHMs of the same frequency ($x = A_1\\sin\\omega t$, $y = A_2\\sin(\\omega t + \\phi)$)?',
    back: '$\\phi = 0$ or $\\pi$: straight line ($y = \\pm\\frac{A_2}{A_1}x$). $\\phi = \\pi/2$ with $A_1 = A_2$: circle ($x^2+y^2=A^2$). $\\phi = \\pi/2$ with $A_1 \\ne A_2$: symmetric ellipse along axes. Other $\\phi$: oblique ellipse.'
  },
  {
    id: 'phy-shm-33',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'JEE Trap',
    front: 'Which of $\\sin\\omega t + \\cos\\omega t$, $\\sin^2\\omega t$, $\\sin^3\\omega t$, and $|\\sin\\omega t|$ represent SHM, and what are their periods?',
    back: '$\\sin\\omega t + \\cos\\omega t = \\sqrt{2}\\sin(\\omega t + \\pi/4)$ IS SHM (period $T$). $\\sin^2\\omega t = \\frac{1 - \\cos 2\\omega t}{2}$ IS SHM about $1/2$ with period $T/2$! $\\sin^3\\omega t$ (mixes $\\omega$ and $3\\omega$) and $|\\sin\\omega t|$ (period $T/2$) are periodic but NOT SHM!'
  },
  {
    id: 'phy-shm-34',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'JEE Trap',
    front: 'A clay lump of mass $m_2$ is gently dropped onto an oscillating spring-block ($m_1$) at: (a) extreme position, vs (b) mean position. Compare new amplitudes!',
    back: 'In BOTH cases $\\omega\' = \\sqrt{\\frac{k}{m_1+m_2}}$. (a) At EXTREME ($v=0$): no KE lost, spring PE $\\frac{1}{2}kA^2$ unchanged $\\Rightarrow$ amplitude $A\' = A$ (UNCHANGED!). (b) At MEAN: momentum conserved $m_1(\\omega A) = (m_1+m_2)(\\omega\' A\') \\Rightarrow A\' = A\\sqrt{\\frac{m_1}{m_1+m_2}} < A$.'
  },
  {
    id: 'phy-shm-35',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Shortcut',
    front: 'Find the maximum amplitude $A_{\\max}$ so that a block on a platform oscillating vertically (or horizontally with friction $\\mu$) does NOT lose contact / slip.',
    back: 'Vertical platform: normal $N = m(g - a) \\ge 0$ at top extreme ($a = \\omega^2 A$) $\\Rightarrow A_{\\max} = \\frac{g}{\\omega^2}$. Horizontal platform: friction $f = m\\omega^2 A \\le \\mu mg \\Rightarrow A_{\\max} = \\frac{\\mu g}{\\omega^2}$.'
  },
  {
    id: 'phy-shm-36',
    chapterId: 'phy-shm',
    subject: 'physics',
    chapter: 'Oscillations (SHM)',
    tag: 'Shortcut',
    front: 'What is the fastest universal method to find $\\omega$ of any conservative oscillating system (pulleys, rollers, pivoted rods)?',
    back: 'Energy Method! Write total mechanical energy $E = \\frac{1}{2}M_{\\text{eff}}v^2 + \\frac{1}{2}K_{\\text{eff}}x^2$ (dropping linear gravity terms around equilibrium). Differentiate $\\frac{dE}{dt} = 0$ to directly get $\\omega = \\sqrt{\\frac{K_{\\text{eff}}}{M_{\\text{eff}}}}$.'
  },

  // =========================================================================
  // 3. WAVES & SOUND (36 cards)
  // =========================================================================
  {
    id: 'phy-waves-01',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Formula',
    front: 'Write the 1D linear wave equation and state the necessary condition for $y(x,t)$ to represent a traveling wave.',
    back: '$\\frac{\\partial^2 y}{\\partial t^2} = v^2\\frac{\\partial^2 y}{\\partial x^2}$. Any finite, twice-differentiable function of the form $y = f(ax \\pm bt)$ is a traveling wave with speed $v = |b/a|$. (Must stay finite for all $x,t$!)'
  },
  {
    id: 'phy-waves-02',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Concept',
    front: 'How do you instantly determine the propagation direction of $y = A\\sin(\\omega t \\pm kx + \\phi)$?',
    back: 'Check the relative signs of the $\\omega t$ and $kx$ terms: OPPOSITE signs ($\\omega t - kx$ or $kx - \\omega t$) $\\Rightarrow$ travels along $+x$; SAME signs ($\\omega t + kx$) $\\Rightarrow$ travels along $-x$.'
  },
  {
    id: 'phy-waves-03',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Formula',
    front: 'Relate wave speed $v$, frequency $f$, wavelength $\\lambda$, angular frequency $\\omega$, and wave number $k$.',
    back: '$k = \\frac{2\\pi}{\\lambda}$, $\\omega = 2\\pi f = \\frac{2\\pi}{T}$, and $v = f\\lambda = \\frac{\\omega}{k}$. Note: frequency $f$ is fixed solely by the source, wave speed $v$ by the medium, and $\\lambda = v/f$ adjusts accordingly.'
  },
  {
    id: 'phy-waves-04',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Formula',
    front: 'Relate transverse particle velocity $v_p$ to wave velocity $v$ and local string slope $\\frac{\\partial y}{\\partial x}$.',
    back: 'For a wave traveling along $+x$: $v_p = \\frac{\\partial y}{\\partial t} = -v\\frac{\\partial y}{\\partial x}$. For a wave along $-x$: $v_p = +v\\frac{\\partial y}{\\partial x}$. Maximum particle speed $v_{p,\\max} = \\omega A$.'
  },
  {
    id: 'phy-waves-05',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'JEE Trap',
    front: 'Contrast particle velocity/acceleration with wave velocity in a uniform string.',
    back: 'Wave velocity $v = \\sqrt{T/\\mu}$ is CONSTANT along a uniform string. Particle velocity $v_p = \\omega\\sqrt{A^2 - y^2}$ and particle acceleration $a_p = -\\omega^2 y$ vary sinusoidally with $x$ and $t$ (every particle does SHM perpendicular to wave travel!).'
  },
  {
    id: 'phy-waves-06',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Formula',
    front: 'Give the conversion formulas between phase difference $\\Delta\\phi$, path difference $\\Delta x$, and time difference $\\Delta t$.',
    back: '$\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta x$ (at same instant $t$), and $\\Delta\\phi = \\frac{2\\pi}{T}\\Delta t = \\omega\\Delta t$ (at same position $x$). Remember: $\\lambda \\leftrightarrow 2\\pi \\leftrightarrow T$.'
  },
  {
    id: 'phy-waves-07',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Formula',
    front: 'Write the speed of a transverse wave on a stretched wire in terms of tension $T$, linear density $\\mu$, stress $\\sigma$, and strain $\\epsilon$.',
    back: '$v = \\sqrt{\\frac{T}{\\mu}} = \\sqrt{\\frac{T}{\\rho A}} = \\sqrt{\\frac{\\sigma}{\\rho}} = \\sqrt{\\frac{Y\\epsilon}{\\rho}}$, where $\\mu = m/L = \\rho\\pi r^2$.'
  },
  {
    id: 'phy-waves-08',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Shortcut',
    front: 'A uniform rope of length $L$ hangs freely under gravity. What is the wave speed at height $x$ from the bottom, its acceleration, and time to reach the top?',
    back: 'Tension $T(x) = \\mu gx \\Rightarrow v(x) = \\sqrt{gx}$. Differentiating gives constant upward acceleration $a = v\\frac{dv}{dx} = \\frac{g}{2}$! Time to travel from bottom to top: $t = 2\\sqrt{\\frac{L}{g}}$ (independent of mass!).'
  },
  {
    id: 'phy-waves-09',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Formula',
    front: 'Give the average power transmitted along a string and the intensity $I$ of a 3D mechanical/sound wave.',
    back: 'String: $P_{\\text{avg}} = \\frac{1}{2}\\mu\\omega^2 A^2 v = 2\\pi^2 f^2 A^2 \\mu v$. 3D wave intensity: $I = \\frac{P}{S} = \\frac{1}{2}\\rho\\omega^2 A^2 v = 2\\pi^2 f^2 A^2 \\rho v \\propto f^2 A^2$.'
  },
  {
    id: 'phy-waves-10',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Shortcut',
    front: 'How do intensity $I$ and amplitude $A$ vary with distance $r$ for point, line, and plane wave sources in a non-absorbing medium?',
    back: 'Point source (spherical waves): $I \\propto 1/r^2, A \\propto 1/r$. Line source (cylindrical waves): $I \\propto 1/r, A \\propto 1/\\sqrt{r}$. Plane wave: $I = \\text{const}, A = \\text{const}$.'
  },
  {
    id: 'phy-waves-11',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Concept',
    front: 'What happens to phase, frequency, wavelength, and speed when a wave reflects from a fixed (denser) vs free (rarer) boundary?',
    back: 'Fixed/denser end ($v_2 < v_1$): reflected wave suffers a $\\pi$ phase inversion (crest $\\to$ trough). Free/rarer end ($v_2 > v_1$): NO phase change ($\\Delta\\phi = 0$). Transmitted wave NEVER undergoes phase inversion; frequency $f$ NEVER changes.'
  },
  {
    id: 'phy-waves-12',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Formula',
    front: 'Write the reflected ($A_r$) and transmitted ($A_t$) wave amplitudes at the junction of two strings with wave speeds $v_1$ and $v_2$.',
    back: '$A_r = \\frac{v_2 - v_1}{v_2 + v_1}A_i$ and $A_t = \\frac{2v_2}{v_2 + v_1}A_i$. Notice $v_2 < v_1$ (heavier second string) gives negative $A_r$ (inverted!), while $v_2 > v_1$ gives positive $A_r$ (upright).'
  },
  {
    id: 'phy-waves-13',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Formula',
    front: 'Write the speed of longitudinal waves in a thin solid rod, a bulk solid, and a liquid.',
    back: 'Thin solid rod: $v = \\sqrt{\\frac{Y}{\\rho}}$. Liquid / fluid: $v = \\sqrt{\\frac{B}{\\rho}}$. Bulk extended solid: $v = \\sqrt{\\frac{B + \\frac{4}{3}G}{\\rho}}$. Typically $v_{\\text{solid}} > v_{\\text{liquid}} > v_{\\text{gas}}$.'
  },
  {
    id: 'phy-waves-14',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Formula',
    front: 'Compare Newton\'s formula and Laplace\'s corrected formula for the speed of sound in an ideal gas.',
    back: 'Newton assumed isothermal compression ($B=P$): $v_N = \\sqrt{P/\\rho} \\approx 280\\text{ m/s}$ (wrong!). Laplace proved sound compressions are rapid and ADIABATIC ($B = \\gamma P$): $v = \\sqrt{\\frac{\\gamma P}{\\rho}} = \\sqrt{\\frac{\\gamma RT}{M}} \\approx 332\\text{ m/s}$ at $0^\\circ\\text{C}$.'
  },
  {
    id: 'phy-waves-15',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'JEE Trap',
    front: 'How do pressure, temperature, and humidity affect the speed of sound in air?',
    back: '1. Pressure: NO effect at constant $T$ (since $P/\\rho = RT/M$ is constant!). 2. Temperature: $v \\propto \\sqrt{T(\\text{K})}$; near $0^\\circ\\text{C}$, $v_t \\approx v_0 + 0.61\\,t(^\\circ\\text{C})$. 3. Humidity: Water vapour ($M=18$) is LIGHTER than dry air ($M\\approx 29$), so humid air has lower $\\rho$ and HIGHER sound speed!'
  },
  {
    id: 'phy-waves-16',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Concept',
    front: 'Relate displacement amplitude $s_0$ and excess pressure amplitude $\\Delta P_0$ of a sound wave, plus their phase difference.',
    back: 'If $s = s_0\\sin(\\omega t - kx)$, then $\\Delta P = -B\\frac{\\partial s}{\\partial x} = \\Delta P_0\\cos(\\omega t - kx)$ with $\\Delta P_0 = B k s_0 = \\rho v \\omega s_0$. Pressure and displacement are $\\pi/2$ out of phase! Intensity $I = \\frac{(\\Delta P_0)^2}{2\\rho v}$.'
  },
  {
    id: 'phy-waves-17',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Formula',
    front: 'Define sound intensity level $\\beta$ in decibels (dB) and state the quick $+3\\text{ dB}$ and $+10\\text{ dB}$ rules.',
    back: '$\\beta = 10\\log_{10}\\left(\\frac{I}{I_0}\\right)$, with threshold $I_0 = 10^{-12}\\text{ W/m}^2$. Change: $\\Delta\\beta = 10\\log_{10}(I_2/I_1)$. Doubling $I$ adds $+3\\text{ dB}$; multiplying $I$ by $10$ adds $+10\\text{ dB}$; multiplying $I$ by $10^n$ adds $+10n\\text{ dB}$.'
  },
  {
    id: 'phy-waves-18',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Formula',
    front: 'Write the resultant amplitude and intensity when two coherent waves of intensities $I_1, I_2$ interfere with phase difference $\\phi$.',
    back: '$A = \\sqrt{A_1^2 + A_2^2 + 2A_1 A_2\\cos\\phi}$ and $I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi$. For identical sources ($I_1 = I_2 = I_0$): $I = 4I_0\\cos^2(\\phi/2)$ and $A = 2A_0\\cos(\\phi/2)$.'
  },
  {
    id: 'phy-waves-19',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Formula',
    front: 'State the phase difference $\\Delta\\phi$ and path difference $\\Delta x$ conditions for constructive and destructive interference (in-phase sources).',
    back: 'Constructive ($I_{\\max}$): $\\Delta\\phi = 2n\\pi \\iff \\Delta x = n\\lambda$ ($n = 0,1,2,\\dots$). Destructive ($I_{\\min}$): $\\Delta\\phi = (2n-1)\\pi \\iff \\Delta x = (2n-1)\\frac{\\lambda}{2}$ ($n = 1,2,3,\\dots$).'
  },
  {
    id: 'phy-waves-20',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Shortcut',
    front: 'Express $I_{\\max}/I_{\\min}$ in terms of amplitude ratio $r = A_1/A_2$ or intensity ratio $I_1/I_2$.',
    back: '$\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{A_1 + A_2}{A_1 - A_2}\\right)^2 = \\left(\\frac{\\sqrt{I_1} + \\sqrt{I_2}}{\\sqrt{I_1} - \\sqrt{I_2}}\\right)^2$. Reverse shortcut: if $\\sqrt{I_{\\max}/I_{\\min}} = k$, then $\\frac{A_1}{A_2} = \\frac{k+1}{k-1}$!'
  },
  {
    id: 'phy-waves-21',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Diagram',
    front: 'Write the standard standing wave equation formed by two opposite waves and state the spacing between nodes and antinodes.',
    back: '$y = A\\sin(\\omega t - kx) + A\\sin(\\omega t + kx) = 2A\\cos(kx)\\sin(\\omega t)$ (or $2A\\sin(kx)\\cos(\\omega t)$ if node at $x=0$). Adjacent N–N $= \\lambda/2$, adjacent A–A $= \\lambda/2$, adjacent N–A $= \\lambda/4$.',
    diagram: 'phy-standing-wave'
  },
  {
    id: 'phy-waves-22',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Concept',
    front: 'State the phase relation of particles and energy transport in a standing wave.',
    back: 'All particles within the same loop (between two adjacent nodes) vibrate IN PHASE ($\\Delta\\phi = 0$) with different amplitudes; particles in adjacent loops are $\\pi$ out of phase. All particles cross the mean position simultaneously! Net energy transfer across any node is ZERO.'
  },
  {
    id: 'phy-waves-23',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Formula',
    front: 'Give the harmonic frequencies of a stretched string of length $L$ fixed at both ends, and relate harmonics to overtones.',
    back: '$f_n = \\frac{nv}{2L} = \\frac{n}{2L}\\sqrt{\\frac{T}{\\mu}}$ for $n = 1, 2, 3, \\dots$ ($n$ loops, $n+1$ nodes, $n$ antinodes). ALL harmonics ($1:2:3:\\dots$) are present. The $n$-th harmonic is the $(n-1)$-th overtone.'
  },
  {
    id: 'phy-waves-24',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Formula',
    front: 'What are the normal mode frequencies of a string fixed at one end and free (ring on frictionless rod) at the other?',
    back: '$L = (2n-1)\\frac{\\lambda}{4} \\Rightarrow f_n = \\frac{(2n-1)v}{4L}$ ($n = 1,2,3,\\dots$). Only ODD harmonics ($1:3:5:\\dots$) exist; the $p$-th overtone is the $(2p+1)$-th harmonic.'
  },
  {
    id: 'phy-waves-25',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Formula',
    front: 'How does the fundamental frequency of a sonometer wire change when the hanging mass $M$ (density $\\rho_b$) is submerged in water (density $\\rho_w$)?',
    back: 'Sonometer law: $f = \\frac{1}{2L}\\sqrt{\\frac{T}{\\mu}}$. Submerging reduces tension to $T\' = Mg\\left(1 - \\frac{\\rho_w}{\\rho_b}\\right)$, so $f\' = f\\sqrt{1 - \\frac{\\rho_w}{\\rho_b}}$. To restore resonance with the same fork, shorten length to $L\' = L\\sqrt{1 - \\frac{\\rho_w}{\\rho_b}}$.'
  },
  {
    id: 'phy-waves-26',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Shortcut',
    front: 'Two wires of lengths $L_1, L_2$ and linear densities $\\mu_1, \\mu_2$ are joined under tension $T$. What is the minimum frequency for a node at the joint?',
    back: 'Both wires oscillate at the SAME frequency $f$: $f = \\frac{n_1}{2L_1}\\sqrt{\\frac{T}{\\mu_1}} = \\frac{n_2}{2L_2}\\sqrt{\\frac{T}{\\mu_2}} \\Rightarrow \\frac{n_1}{n_2} = \\frac{L_1}{L_2}\\sqrt{\\frac{\\mu_1}{\\mu_2}}$. Reduce $\\frac{n_1}{n_2}$ to the lowest coprime integers to get the minimum frequency!'
  },
  {
    id: 'phy-waves-27',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Formula',
    front: 'Write the allowed frequencies of a CLOSED organ pipe (closed at one end, open at the other) of length $L$.',
    back: '$f_n = \\frac{(2n-1)v}{4L}$ ($n = 1,2,3,\\dots$). Fundamental $f_1 = \\frac{v}{4L}$. ONLY ODD harmonics ($1:3:5:\\dots$) are produced; consecutive overtones differ by $\\Delta f = \\frac{v}{2L} = 2f_1$.'
  },
  {
    id: 'phy-waves-28',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Formula',
    front: 'Write the allowed frequencies of an OPEN organ pipe (open at both ends) and compare with a closed pipe of equal length.',
    back: '$f_n = \\frac{nv}{2L}$ ($n = 1,2,3,\\dots$). ALL harmonics ($1:2:3:\\dots$) are produced; $\\Delta f = \\frac{v}{2L} = f_1$. For the same length $L$: $f_{1,\\text{open}} = 2 f_{1,\\text{closed}}$.'
  },
  {
    id: 'phy-waves-29',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'JEE Trap',
    front: 'At the open and closed ends of an organ pipe, where are the DISPLACEMENT nodes/antinodes vs PRESSURE nodes/antinodes?',
    back: 'Pressure & displacement are $\\pi/2$ out of phase! Open end = Displacement ANTINODE = Pressure NODE (atmospheric pressure stays constant). Closed end = Displacement NODE = Pressure ANTINODE (maximum pressure swing!).'
  },
  {
    id: 'phy-waves-30',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Formula',
    front: 'What is end correction $e$ in an organ pipe of inner radius $r$, and how does it modify effective length?',
    back: 'The pressure node forms slightly outside the open end at distance $e \\approx 0.6r = 0.3d$. Closed pipe (1 open end): $L_{\\text{eff}} = L + e$. Open pipe (2 open ends): $L_{\\text{eff}} = L + 2e$.'
  },
  {
    id: 'phy-waves-31',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Formula',
    front: 'In a resonance column tube experiment, how do you find $\\lambda$, speed of sound $v$, and end correction $e$ from the first two resonant air lengths $l_1$ and $l_2$?',
    back: '$l_1 + e = \\frac{\\lambda}{4}$ and $l_2 + e = \\frac{3\\lambda}{4}$. Subtracting eliminates $e$: $\\lambda = 2(l_2 - l_1) \\Rightarrow v = 2f(l_2 - l_1)$. End correction: $e = \\frac{l_2 - 3l_1}{2}$. (Because $e > 0$, always $l_2 > 3l_1$!)'
  },
  {
    id: 'phy-waves-32',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Formula',
    front: 'Define beats and give the beat frequency, resultant wave form, and time between a maximum and the next minimum.',
    back: 'Superposition of two nearly equal frequencies $f_1, f_2$: $y = 2A\\cos\\left(\\pi(f_1-f_2)t\\right)\\sin\\left(\\pi(f_1+f_2)t\\right)$. Beat frequency $f_{\\text{beat}} = |f_1 - f_2|$ (audible if $\\le 10\\text{ Hz}$). Max-to-max time $= \\frac{1}{|f_1-f_2|}$; max-to-next-min $= \\frac{1}{2|f_1-f_2|}$.'
  },
  {
    id: 'phy-waves-33',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'JEE Trap',
    front: 'How do waxing (loading) and filing a tuning fork affect its frequency to uniquely resolve unknown $f_2 = f_1 \\pm f_{\\text{beat}}$?',
    back: 'Waxing (adding mass to prongs) DECREASES frequency ($f_2 \\downarrow$); filing (removing mass from prongs) INCREASES frequency ($f_2 \\uparrow$). If waxing $f_2$ decreases beat frequency, then $f_2$ was originally HIGHER ($f_2 = f_1 + f_{\\text{beat}}$) — check if beats didn\'t cross zero!'
  },
  {
    id: 'phy-waves-34',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Shortcut',
    front: 'In Quincke\'s interference tube, when the sliding U-tube is pulled out by distance $d$, what is the extra path difference introduced?',
    back: 'Pulling the slider out by $d$ lengthens BOTH arms of the U-section, so $\\Delta x = 2d$! Thus moving from a maximum to the adjacent minimum requires $2d = \\lambda/2 \\Rightarrow d = \\lambda/4$, and consecutive maxima require $d = \\lambda/2$.'
  },
  {
    id: 'phy-waves-35',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Formula',
    front: 'What is the total mechanical energy trapped in ONE loop (length $\\lambda/2$) of a standing wave $y = A_{\\max}\\sin(kx)\\cos(\\omega t)$ on a string?',
    back: 'At $t=0$, all particles are at rest ($K=0$) and energy is purely potential; at $t = T/4$, $U=0$ and $K = \\int_0^{\\lambda/2}\\frac{1}{2}\\mu(\\omega A_{\\max}\\sin kx)^2\\,dx = \\frac{1}{8}\\mu\\omega^2 A_{\\max}^2\\lambda = \\frac{1}{2}\\pi^2\\mu f^2 A_{\\max}^2\\lambda$.'
  },
  {
    id: 'phy-waves-36',
    chapterId: 'phy-waves',
    subject: 'physics',
    chapter: 'Waves & Sound',
    tag: 'Concept',
    front: 'If an organ pipe\'s resonance frequency is measured when filled with gas A vs gas B (same $T$), how does $f$ scale?',
    back: 'Since $L$ is fixed, $f \\propto v = \\sqrt{\\frac{\\gamma RT}{M}}$. Thus $\\frac{f_A}{f_B} = \\sqrt{\\frac{\\gamma_A M_B}{\\gamma_B M_A}}$. For the same gas heated from $T_1$ to $T_2$ (ignoring pipe expansion): $\\frac{f_2}{f_1} = \\sqrt{\\frac{T_2}{T_1}}$.'
  },

  // =========================================================================
  // 4. ELECTROSTATICS (36 cards)
  // =========================================================================
  {
    id: 'phy-electrostatics-01',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'NCERT Fact',
    front: 'State the three fundamental properties of electric charge (quantization, conservation, and relativistic invariance).',
    back: '1. Quantization: $q = \\pm ne$, where $e = 1.602\\times 10^{-19}\\text{ C}$. 2. Conservation: total charge of an isolated system is strictly constant. 3. Invariance: unlike mass, charge does NOT depend on the velocity of the particle.'
  },
  {
    id: 'phy-electrostatics-02',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Formula',
    front: 'Write Coulomb\'s law in vector form and state the value of $k = \\frac{1}{4\\pi\\varepsilon_0}$ and $\\varepsilon_0$.',
    back: '$\\vec{F}_{12} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{|\\vec{r}_1 - \\vec{r}_2|^3}(\\vec{r}_1 - \\vec{r}_2)$. Constants: $k = \\frac{1}{4\\pi\\varepsilon_0} = 9\\times 10^9\\text{ N m}^2\\text{C}^{-2}$, $\\varepsilon_0 = 8.854\\times 10^{-12}\\text{ C}^2\\text{N}^{-1}\\text{m}^{-2}$. In a uniform dielectric $K$: $F_{\\text{net}} = F_0/K$.'
  },
  {
    id: 'phy-electrostatics-03',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'JEE Trap',
    front: 'When two point charges $q_1, q_2$ are immersed in a dielectric liquid $K$, does the direct Coulomb force exerted BY $q_1$ ON $q_2$ change?',
    back: 'NO! By superposition, the direct force between $q_1$ and $q_2$ is STILL $F_0 = \\frac{kq_1q_2}{r^2}$. What drops to $F_0/K$ is the NET electrostatic force on $q_2$ (direct force + force from induced polarized charges of the dielectric)!'
  },
  {
    id: 'phy-electrostatics-04',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Shortcut',
    front: 'Where is the null point ($E = 0$) for two point charges $q_1$ and $q_2$ separated by distance $d$ ($|q_1| < |q_2|$)?',
    back: 'Always closer to the smaller-magnitude charge $q_1$! Like charges: BETWEEN them at $x = \\frac{d}{1 + \\sqrt{|q_2/q_1|}}$ from $q_1$. Unlike charges: OUTSIDE on the $q_1$ side at $x = \\frac{d}{\\sqrt{|q_2/q_1|} - 1}$ from $q_1$.'
  },
  {
    id: 'phy-electrostatics-05',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Shortcut',
    front: 'For two free like charges $+q_1$ and $+q_2$ separated by $d$, what third charge $q_3$ puts ALL THREE charges in equilibrium?',
    back: 'Place $q_3$ at the null point $x = \\frac{d\\sqrt{q_1}}{\\sqrt{q_1}+\\sqrt{q_2}}$ from $q_1$, with opposite sign and magnitude $q_3 = -\\frac{q_1 q_2}{(\\sqrt{q_1} + \\sqrt{q_2})^2}$. (For $q_1 = q_2 = q$: $q_3 = -q/4$ at the midpoint! Always unstable in 3D.)'
  },
  {
    id: 'phy-electrostatics-06',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Shortcut',
    front: 'Two identical charged pith balls (density $\\rho_b$) hang by strings at angle $\\theta$. If immersed in a dielectric liquid ($\\rho_L, K$), when does $\\theta$ stay UNCHANGED?',
    back: 'In air: $\\tan\\theta = \\frac{F_e}{mg}$. In liquid: $\\tan\\theta\' = \\frac{F_e/K}{mg(1 - \\rho_L/\\rho_b)}$. For $\\theta\' = \\theta$: $K = \\frac{\\rho_b}{\\rho_b - \\rho_L}$! (Also in zero-gravity/satellite, $\\theta = 90^\\circ$ so strings become collinear at $180^\\circ$, $T = \\frac{kq^2}{(2L)^2}$.)'
  },
  {
    id: 'phy-electrostatics-07',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Formula',
    front: 'Give the electric field components of a finite uniformly charged rod ($\\lambda$) at perpendicular distance $d$, plus infinite & semi-infinite limits.',
    back: '$E_\\perp = \\frac{k\\lambda}{d}(\\sin\\theta_1 + \\sin\\theta_2)$ and $E_\\parallel = \\frac{k\\lambda}{d}(\\cos\\theta_2 - \\cos\\theta_1)$. Infinite rod ($\\theta_1=\\theta_2=90^\\circ$): $E = \\frac{2k\\lambda}{d} = \\frac{\\lambda}{2\\pi\\varepsilon_0 d}$. Semi-infinite ($\\theta_1=90^\\circ, \\theta_2=0$): $E_\\perp = E_\\parallel = \\frac{k\\lambda}{d}$ ($E_{\\text{net}} = \\frac{\\sqrt{2}k\\lambda}{d}$ at $45^\\circ$).'
  },
  {
    id: 'phy-electrostatics-08',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Formula',
    front: 'What is the electric field at the center of a uniformly charged circular arc of radius $R$, linear density $\\lambda$, subtending angle $\\theta$?',
    back: '$E = \\frac{2k\\lambda}{R}\\sin\\left(\\frac{\\theta}{2}\\right)$ directed along the angle bisector away from $+\\lambda$. Special cases: quarter ring ($\\theta=\\pi/2$): $\\frac{\\sqrt{2}k\\lambda}{R}$; semicircle ($\\theta=\\pi$): $\\frac{2k\\lambda}{R}$; full ring ($2\\pi$): $0$.'
  },
  {
    id: 'phy-electrostatics-09',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Formula',
    front: 'Write the electric field on the axis of a uniformly charged ring ($Q, R$), where it peaks, and the small-oscillation frequency of a $-q$ charge at its center.',
    back: '$E(x) = \\frac{kQx}{(R^2 + x^2)^{3/2}}$. $E$ is zero at $x=0$ and peaks at $x = \\pm\\frac{R}{\\sqrt{2}}$ with $E_{\\max} = \\frac{2kQ}{3\\sqrt{3}R^2}$. For $x \\ll R$, $E \\approx \\frac{kQ}{R^3}x \\Rightarrow$ a charge $-q$ executes SHM with $\\omega = \\sqrt{\\frac{kQq}{mR^3}}$.'
  },
  {
    id: 'phy-electrostatics-10',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Formula',
    front: 'Give the electric field on the axis of a uniformly charged disc ($\\sigma, R$), an infinite non-conducting sheet, and just outside a conductor.',
    back: 'Disc: $E = \\frac{\\sigma}{2\\varepsilon_0}\\left(1 - \\frac{x}{\\sqrt{x^2 + R^2}}\\right) = \\frac{\\sigma}{2\\varepsilon_0}(1 - \\cos\\alpha)$. Infinite thin sheet ($R\\to\\infty$): $E = \\frac{\\sigma}{2\\varepsilon_0}$ (uniform!). Just outside a charged conductor: $E = \\frac{\\sigma}{\\varepsilon_0}$.'
  },
  {
    id: 'phy-electrostatics-11',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Formula',
    front: 'State $E(r)$ and $V(r)$ inside and outside a uniformly charged spherical shell (or conducting sphere) of radius $R$ and charge $Q$.',
    back: 'Inside ($r < R$): $E = 0$, $V = \\frac{kQ}{R} = \\text{const}$. Outside ($r > R$): $E = \\frac{kQ}{r^2}$, $V = \\frac{kQ}{r}$ (acts like point charge at center). At $r=R$, $E$ jumps discontinuously from $0$ to $\\frac{\\sigma}{\\varepsilon_0}$, while $V$ is continuous.'
  },
  {
    id: 'phy-electrostatics-12',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Graph',
    front: 'Write $E(r)$ and $V(r)$ inside and outside a uniformly charged non-conducting solid sphere ($Q, R$), and relate $V_{\\text{center}}$ to $V_{\\text{surface}}$.',
    back: 'Inside ($r < R$): $E = \\frac{kQr}{R^3} = \\frac{\\rho r}{3\\varepsilon_0}$ (linear!), $V = \\frac{kQ}{2R^3}(3R^2 - r^2)$ (parabolic!). At center: $V(0) = \\frac{3}{2}\\frac{kQ}{R} = 1.5\\,V_{\\text{surface}}$. Outside ($r \\ge R$): $E = \\frac{kQ}{r^2}$, $V = \\frac{kQ}{r}$.',
    diagram: 'phy-sphere-ev'
  },
  {
    id: 'phy-electrostatics-13',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Shortcut',
    front: 'What is the electric field inside an off-center spherical cavity carved out of a uniformly charged solid insulating sphere ($\\rho$)?',
    back: 'By superposition ($+\\rho$ sphere + $-\\rho$ cavity): $\\vec{E}_{\\text{cavity}} = \\frac{\\rho}{3\\varepsilon_0}\\vec{c}$, where $\\vec{c} = \\vec{r}_{\\text{cavity}} - \\vec{r}_{\\text{sphere}}$ is the vector from sphere center to cavity center! The field is UNIFORM in both magnitude and direction!'
  },
  {
    id: 'phy-electrostatics-14',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'JEE Trap',
    front: 'In Gauss\'s law $\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{in}}}{\\varepsilon_0}$, which charges produce the field $\\vec{E}$ on the LHS vs the flux on the RHS?',
    back: 'The electric field $\\vec{E}$ at every point on the Gaussian surface is due to ALL charges (both inside AND outside)! However, the net electric FLUX through the closed surface depends ONLY on $q_{\\text{in}}$ (outside charges contribute zero net flux).'
  },
  {
    id: 'phy-electrostatics-15',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Shortcut',
    front: 'Flux through a cube (and through ONE face) when point charge $q$ is placed at: (a) center, (b) face center, (c) edge center, (d) corner?',
    back: '(a) Center: $\\Phi_{\\text{cube}} = \\frac{q}{\\varepsilon_0}$, each face $= \\frac{q}{6\\varepsilon_0}$. (b) Face center: $\\Phi_{\\text{cube}} = \\frac{q}{2\\varepsilon_0}$, that face $= 0$, other 5 faces $= \\frac{q}{10\\varepsilon_0}$ avg. (c) Edge center: $\\Phi_{\\text{cube}} = \\frac{q}{4\\varepsilon_0}$. (d) Corner: $\\Phi_{\\text{cube}} = \\frac{q}{8\\varepsilon_0}$; 3 adjacent faces $= 0$, each of 3 opposite faces $= \\frac{q}{24\\varepsilon_0}$!'
  },
  {
    id: 'phy-electrostatics-16',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Shortcut',
    front: 'Give the solid-angle formula for electric flux through a circular disc (or open base of a cone) due to a point charge $q$ on its axis.',
    back: 'If the disc radius $R$ subtends half-apex angle $\\theta$ at the charge $q$ (distance $h$ away, $\\cos\\theta = \\frac{h}{\\sqrt{h^2+R^2}}$): solid angle $\\Omega = 2\\pi(1 - \\cos\\theta)$ and $\\Phi = \\frac{q}{2\\varepsilon_0}(1 - \\cos\\theta)$.'
  },
  {
    id: 'phy-electrostatics-17',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Concept',
    front: 'What is the electric flux through the curved surface of an open hemisphere of radius $R$ placed in a uniform electric field $\\vec{E}$?',
    back: 'If $\\vec{E}$ is perpendicular to the circular base: $\\Phi_{\\text{curved}} = E(\\pi R^2)$ (since net flux through closed hemisphere $= 0$, magnitude equals flux through flat base!). If $\\vec{E}$ is parallel to the circular base: $\\Phi_{\\text{curved}} = 0$ (as much enters as leaves).'
  },
  {
    id: 'phy-electrostatics-18',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Formula',
    front: 'Write $E(r)$ inside and outside an infinitely long uniformly charged cylinder (hollow vs solid of density $\\rho$, radius $R$).',
    back: 'Outside ($r > R$) for both: $E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r} = \\frac{\\rho R^2}{2\\varepsilon_0 r}$. Inside ($r < R$): hollow cylinder $E = 0$; solid insulating cylinder $E = \\frac{\\rho r}{2\\varepsilon_0} \\propto r$. (Note factor $2$ for cylinder vs $3$ for sphere!)'
  },
  {
    id: 'phy-electrostatics-19',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Formula',
    front: 'How do you find $\\vec{E}$ from $V(x,y,z)$ and $\\Delta V$ from $\\vec{E}$?',
    back: '$\\vec{E} = -\\nabla V = -\\left(\\frac{\\partial V}{\\partial x}\\hat{i} + \\frac{\\partial V}{\\partial y}\\hat{j} + \\frac{\\partial V}{\\partial z}\\hat{k}\\right)$, and $V_B - V_A = -\\int_A^B \\vec{E}\\cdot d\\vec{r}$. Electric field ALWAYS points in the direction of steepest DECREASE of potential!'
  },
  {
    id: 'phy-electrostatics-20',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Concept',
    front: 'List the four defining properties of equipotential surfaces.',
    back: '1. Electric field lines are ALWAYS perpendicular to equipotential surfaces. 2. Work done in moving a charge along an equipotential surface is ZERO. 3. Two equipotential surfaces can NEVER intersect. 4. Closer spacing for equal $\\Delta V$ means STRONGER $E$ ($|E| = |\\Delta V/\\Delta r|$).'
  },
  {
    id: 'phy-electrostatics-21',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Formula',
    front: 'Write the electric potential on the axis of a ring ($Q, R$) and for two concentric shells ($R_1, Q_1$ inside $R_2, Q_2$).',
    back: 'Ring: $V(x) = \\frac{kQ}{\\sqrt{R^2 + x^2}}$ (even if charge is NON-uniformly distributed on the ring!). Concentric shells: $V_{\\text{inner}} = \\frac{kQ_1}{R_1} + \\frac{kQ_2}{R_2}$, $V_{\\text{outer}} = \\frac{k(Q_1+Q_2)}{R_2}$, so $V_{\\text{in}} - V_{\\text{out}} = kQ_1\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$ (independent of $Q_2$!).'
  },
  {
    id: 'phy-electrostatics-22',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Formula',
    front: 'Write the electrostatic potential energy of a system of $n$ point charges and relate external work vs electric field work to $\\Delta U$.',
    back: '$U = \\sum_{i < j}\\frac{k q_i q_j}{r_{ij}}$ (sum over all $\\frac{n(n-1)}{2}$ distinct pairs, with signs of $q_i$). Slowly assembling/moving charges: $W_{\\text{ext}} = +\\Delta U = U_f - U_i$, while $W_{\\text{electric}} = -\\Delta U = U_i - U_f$.'
  },
  {
    id: 'phy-electrostatics-23',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Formula',
    front: 'Define electric dipole moment $\\vec{p}$ and write $E$ on the axial and equatorial lines of a short dipole ($r \\gg d$).',
    back: '$\\vec{p} = q\\vec{d}$ directed from $-q$ to $+q$. Axial line: $\\vec{E}_{\\text{ax}} = \\frac{2k\\vec{p}}{r^3}$ (parallel to $\\vec{p}$). Equatorial line: $\\vec{E}_{\\text{eq}} = -\\frac{k\\vec{p}}{r^3}$ (anti-parallel to $\\vec{p}$). Ratio: $|E_{\\text{ax}}| = 2|E_{\\text{eq}}|$.'
  },
  {
    id: 'phy-electrostatics-24',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Formula',
    front: 'Write $V$ and $E$ of a short electric dipole at an arbitrary point $(r, \\theta)$ and the angle $\\alpha$ that $\\vec{E}$ makes with $\\vec{r}$.',
    back: '$V(r,\\theta) = \\frac{kp\\cos\\theta}{r^2} = \\frac{k\\vec{p}\\cdot\\hat{r}}{r^2}$. Radial & tangential fields: $E_r = \\frac{2kp\\cos\\theta}{r^3}$, $E_\\theta = \\frac{kp\\sin\\theta}{r^3} \\Rightarrow E = \\frac{kp}{r^3}\\sqrt{1 + 3\\cos^2\\theta}$, with $\\tan\\alpha = \\frac{E_\\theta}{E_r} = \\frac{1}{2}\\tan\\theta$.'
  },
  {
    id: 'phy-electrostatics-25',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Formula',
    front: 'Give the net force, torque, potential energy, and work to rotate a dipole $\\vec{p}$ in a uniform electric field $\\vec{E}$.',
    back: 'Net force $\\vec{F}_{\\text{net}} = 0$. Torque: $\\vec{\\tau} = \\vec{p} \\times \\vec{E}$ ($\\tau = pE\\sin\\theta$). Potential energy: $U = -\\vec{p}\\cdot\\vec{E} = -pE\\cos\\theta$. Work by external agent from $\\theta_1$ to $\\theta_2$: $W_{\\text{ext}} = U_2 - U_1 = pE(\\cos\\theta_1 - \\cos\\theta_2)$.'
  },
  {
    id: 'phy-electrostatics-26',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Formula',
    front: 'Identify stable vs unstable equilibrium of a dipole in uniform $\\vec{E}$ and give its small-oscillation time period.',
    back: '$\\theta = 0^\\circ$ ($U = -pE$): STABLE equilibrium. $\\theta = 180^\\circ$ ($U = +pE$): UNSTABLE equilibrium (work from stable to unstable $= 2pE$). For small angular oscillations about $\\theta = 0^\\circ$: $T = 2\\pi\\sqrt{\\frac{I}{pE}}$.'
  },
  {
    id: 'phy-electrostatics-27',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Formula',
    front: 'How do you find the force on a dipole in a non-uniform electric field, and how do dipole-charge and dipole-dipole forces scale with $r$?',
    back: 'Along field gradient: $F = p\\frac{dE}{dr}$ (or generally $\\vec{F} = -\\nabla U = (\\vec{p}\\cdot\\nabla)\\vec{E}$). Dipole–point charge force: $F \\propto \\frac{1}{r^3}$ (coaxial: $\\frac{2kpq}{r^3}$). Dipole–dipole force: $F \\propto \\frac{1}{r^4}$ (coaxial: $\\frac{6kp_1p_2}{r^4}$).'
  },
  {
    id: 'phy-electrostatics-28',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Concept',
    front: 'State the five electrostatic equilibrium properties of a conductor.',
    back: '1. $\\vec{E}_{\\text{inside bulk}} = 0$. 2. Entire conductor is an equipotential volume ($V = \\text{const}$). 3. Net excess charge resides ONLY on the outer surface. 4. Just outside surface, $\\vec{E} = \\frac{\\sigma}{\\varepsilon_0}\\hat{n}$ (perpendicular). 5. Surface charge density $\\sigma \\propto 1/R$ (highest at sharp points).'
  },
  {
    id: 'phy-electrostatics-29',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'JEE Trap',
    front: 'A point charge $+q$ is placed OFF-CENTER inside a cavity of a neutral conducting sphere. How do induced charges distribute on the inner vs outer surfaces?',
    back: 'Inner cavity wall gets total charge $-q$ distributed NON-UNIFORMLY (concentrated nearer $+q$) so $E=0$ in the metal. Outer spherical surface gets $+q$ distributed COMPLETELY UNIFORMLY — outside observers see a centered point charge $+q$!'
  },
  {
    id: 'phy-electrostatics-30',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Shortcut',
    front: 'State the two golden rules for charge distribution on any stack of large parallel conducting plates with charges $Q_1, Q_2, \\dots, Q_n$.',
    back: '1. The two OUTERMOST faces ALWAYS carry identical charge $Q_{\\text{outer}} = \\frac{Q_1 + Q_2 + \\dots + Q_n}{2}$! 2. Every pair of FACING inner surfaces carries equal and opposite charges ($+q$ and $-q$). Apply conservation on each plate to solve in 10 seconds!'
  },
  {
    id: 'phy-electrostatics-31',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'JEE Trap',
    front: 'Does earthing (grounding) a conductor make its charge zero?',
    back: 'NO! Earthing sets the conductor\'s POTENTIAL to zero ($V = 0$), NOT its charge! For example, if inner shell ($R_1, Q$) is inside an earthed outer shell ($R_2$), setting $V_2 = \\frac{k(Q + q_2)}{R_2} = 0$ gives $q_2 = -Q$. If inner is earthed while outer has $Q$, $q_1 = -\\frac{R_1}{R_2}Q$.'
  },
  {
    id: 'phy-electrostatics-32',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Formula',
    front: 'Compare the electrostatic self-energy of a uniformly charged conducting shell vs a uniformly charged non-conducting solid sphere ($Q, R$).',
    back: 'Hollow shell / conducting sphere: $U_{\\text{shell}} = \\frac{kQ^2}{2R} = \\frac{Q^2}{8\\pi\\varepsilon_0 R}$. Uniformly charged insulating solid sphere: $U_{\\text{solid}} = \\frac{3kQ^2}{5R} = \\frac{3Q^2}{20\\pi\\varepsilon_0 R}$ (extra $\\frac{kQ^2}{10R}$ stored inside the sphere!).'
  },
  {
    id: 'phy-electrostatics-33',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Formula',
    front: 'Write the outward electrostatic pressure on a charged conductor surface and its effect on a charged soap bubble.',
    back: '$P_e = \\frac{\\sigma^2}{2\\varepsilon_0} = \\frac{1}{2}\\varepsilon_0 E^2$ (always OUTWARD, regardless of charge sign!). Thus a soap bubble ALWAYS expands whether given $+$ or $-$ charge; equilibrium condition: $P_{\\text{in}} - P_{\\text{out}} + \\frac{\\sigma^2}{2\\varepsilon_0} = \\frac{4T}{R}$.'
  },
  {
    id: 'phy-electrostatics-34',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Shortcut',
    front: 'When $n$ identical charged spherical drops (radius $r$, charge $q$, potential $V$, capacitance $C$, energy $U$) coalesce into one big drop, how does each quantity scale?',
    back: 'Volume conserved $\\Rightarrow R = n^{1/3}r$, $Q = nq$. Therefore: $C_{\\text{big}} = n^{1/3}C$, $V_{\\text{big}} = n^{2/3}V$, $E_{\\text{surface,big}} = n^{1/3}E_s$, $\\sigma_{\\text{big}} = n^{1/3}\\sigma$, and total energy $U_{\\text{big}} = n^{5/3}U$!'
  },
  {
    id: 'phy-electrostatics-35',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Formula',
    front: 'A particle ($q, m$) enters a uniform transverse electric field $E$ of length $L$ with horizontal speed $v_0$. Find its vertical deflection $y$ and exit angle $\\theta$.',
    back: 'Horizontal: $t = L/v_0$. Vertical: $a_y = qE/m \\Rightarrow y = \\frac{1}{2}\\frac{qE}{m}\\left(\\frac{L}{v_0}\\right)^2$ (parabolic trajectory!). Exit angle: $\\tan\\theta = \\frac{v_y}{v_0} = \\frac{qEL}{mv_0^2} = \\frac{qEL}{2K_0}$.'
  },
  {
    id: 'phy-electrostatics-36',
    chapterId: 'phy-electrostatics',
    subject: 'physics',
    chapter: 'Electrostatics',
    tag: 'Concept',
    front: 'Does a grounded conducting shell shield its INTERIOR from external charges AND its EXTERIOR from internal charges?',
    back: 'YES to BOTH when grounded! An ungrounded shell shields the interior from external fields, but an internal charge $+q$ still induces $+q$ on the outer surface creating an external field. Grounding drains the outer $+q$, making $E_{\\text{out}} = 0$ too!'
  },

  // =========================================================================
  // 5. CAPACITORS (36 cards)
  // =========================================================================
  {
    id: 'phy-capacitors-01',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Formula',
    front: 'Define capacitance $C$ and give the capacitance of an isolated conducting sphere of radius $R$ (including Earth).',
    back: '$C = \\frac{Q}{V}$ (depends ONLY on geometry and dielectric medium, NOT on $Q$ or $V$). Isolated sphere in medium $K$: $C = 4\\pi\\varepsilon_0 K R$. For Earth ($R \\approx 6400\\text{ km}$): $C_{\\text{Earth}} \\approx 711\\,\\mu\\text{F}$.'
  },
  {
    id: 'phy-capacitors-02',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Formula',
    front: 'Write the capacitance, uniform electric field, and attractive force between the plates of a parallel plate capacitor ($A, d$).',
    back: '$C = \\frac{\\varepsilon_0 A}{d}$, $E = \\frac{\\sigma}{\\varepsilon_0} = \\frac{Q}{\\varepsilon_0 A} = \\frac{V}{d}$. Attractive force between plates: $F = \\frac{Q^2}{2\\varepsilon_0 A} = \\frac{1}{2}QE = \\frac{1}{2}\\frac{CV^2}{d}$.'
  },
  {
    id: 'phy-capacitors-03',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'JEE Trap',
    front: 'Why is the attractive force between the plates of a parallel plate capacitor $F = \\frac{1}{2}QE$ and NOT $QE$?',
    back: 'The total field between plates $E = \\frac{\\sigma}{\\varepsilon_0}$ is the sum of fields from BOTH plates ($\\frac{\\sigma}{2\\varepsilon_0}$ each). A plate cannot exert force on itself! The force on plate 2 is due ONLY to plate 1\'s field $E_1 = E/2$, giving $F = Q(E/2) = \\frac{Q^2}{2\\varepsilon_0 A}$.'
  },
  {
    id: 'phy-capacitors-04',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Formula',
    front: 'Compare the capacitance of a spherical capacitor (radii $a < b$) when the OUTER shell is earthed vs when the INNER shell is earthed.',
    back: 'Outer shell earthed: $C = \\frac{4\\pi\\varepsilon_0 ab}{b - a}$. Inner shell earthed (outer charged): charge resides on BOTH inner and outer faces of shell $b$, giving two capacitors in parallel: $C = \\frac{4\\pi\\varepsilon_0 ab}{b - a} + 4\\pi\\varepsilon_0 b = \\frac{4\\pi\\varepsilon_0 b^2}{b - a}$!'
  },
  {
    id: 'phy-capacitors-05',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Formula',
    front: 'Write the capacitance of a coaxial cylindrical capacitor of length $L$ and radii $a < b$ filled with dielectric $K$.',
    back: '$C = \\frac{2\\pi\\varepsilon_0 K L}{\\ln(b/a)}$. Note: capacitance per unit length is $\\frac{2\\pi\\varepsilon_0 K}{\\ln(b/a)}$, and $E(r) = \\frac{V}{r\\ln(b/a)}$ is strongest at the inner cylinder ($r = a$).'
  },
  {
    id: 'phy-capacitors-06',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Formula',
    front: 'Give the equivalent capacitance rules for series and parallel combinations and compare with resistors.',
    back: 'Series (same $Q$, $V \\propto 1/C$): $\\frac{1}{C_s} = \\frac{1}{C_1} + \\frac{1}{C_2} + \\dots$ (opposite to resistors!). Parallel (same $V$, $Q \\propto C$): $C_p = C_1 + C_2 + \\dots$. For $n$ identical capacitors $C$: $C_s = C/n$, $C_p = nC$.'
  },
  {
    id: 'phy-capacitors-07',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Shortcut',
    front: 'Write the voltage divider shortcut for two capacitors $C_1, C_2$ in series across voltage $V$, and charge divider in parallel.',
    back: 'Series: $V_1 = \\frac{C_2}{C_1 + C_2}V$, $V_2 = \\frac{C_1}{C_1 + C_2}V$ (SMALLER capacitor gets LARGER voltage!). Parallel (total charge $Q$): $Q_1 = \\frac{C_1}{C_1+C_2}Q$, $Q_2 = \\frac{C_2}{C_1+C_2}Q$.'
  },
  {
    id: 'phy-capacitors-08',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Diagram',
    front: 'State the balance condition for a Wheatstone capacitor bridge and how to compute $C_{\\text{eq}}$.',
    back: 'When $\\frac{C_1}{C_2} = \\frac{C_3}{C_4}$ (same ratio as $P/Q = R/S$), the middle bridge capacitor has zero potential difference and zero charge — remove it! Then $C_{\\text{eq}} = \\frac{C_1 C_2}{C_1+C_2} + \\frac{C_3 C_4}{C_3+C_4}$.',
    diagram: 'phy-wheatstone'
  },
  {
    id: 'phy-capacitors-09',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Shortcut',
    front: 'If $n$ identical parallel plates (area $A$, spacing $d$) are stacked and alternate plates are connected to terminals A and B, what is $C_{\\text{eq}}$?',
    back: 'There are $(n-1)$ gaps, each forming a capacitor $C_0 = \\frac{\\varepsilon_0 A}{d}$ connected in PARALLEL between A and B: $C_{\\text{eq}} = (n-1)\\frac{\\varepsilon_0 A}{d}$. For non-alternate wiring, label every plate\'s potential ($A, B, x$) and count distinct gaps!'
  },
  {
    id: 'phy-capacitors-10',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Formula',
    front: 'Give the three forms of stored energy $U$ in a capacitor and the electrostatic energy density $u$ in vacuum vs dielectric $K$.',
    back: '$U = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C} = \\frac{1}{2}QV$. Energy density per unit volume: $u = \\frac{1}{2}\\varepsilon_0 E^2$ in vacuum, and $u = \\frac{1}{2}K\\varepsilon_0 E^2$ inside a linear dielectric $K$.'
  },
  {
    id: 'phy-capacitors-11',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'JEE Trap',
    front: 'When an uncharged capacitor $C$ is connected to an ideal battery $V$ through a resistor $R$, how much work does the battery do and how much heat is lost in $R$?',
    back: 'Battery supplies charge $Q = CV$, doing work $W_b = QV = CV^2$. Energy stored in capacitor is $U = \\frac{1}{2}CV^2$. Exactly HALF ($H = \\frac{1}{2}CV^2$) is dissipated as heat in the circuit — completely INDEPENDENT of resistance $R$!'
  },
  {
    id: 'phy-capacitors-12',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Formula',
    front: 'Capacitance of a parallel plate capacitor ($A, d$) partially filled with a slab of thickness $t$ and dielectric constant $K$ (or a metal slab)?',
    back: '$C = \\frac{\\varepsilon_0 A}{d - t + \\frac{t}{K}}$, independent of where the slab is positioned between the plates! For a conducting/metal slab ($K \\to \\infty$): $C = \\frac{\\varepsilon_0 A}{d - t}$.'
  },
  {
    id: 'phy-capacitors-13',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Formula',
    front: 'Write $C_{\\text{eq}}$ and $K_{\\text{eq}}$ when multiple dielectric slabs ($t_i, K_i$) are stacked parallel to the plates (in series).',
    back: '$C_{\\text{eq}} = \\frac{\\varepsilon_0 A}{\\frac{t_1}{K_1} + \\frac{t_2}{K_2} + \\dots}$ (behaves like capacitors in series!). For two slabs of equal thickness $d/2$: $K_{\\text{eq}} = \\frac{2K_1 K_2}{K_1 + K_2}$ (harmonic mean).'
  },
  {
    id: 'phy-capacitors-14',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Formula',
    front: 'Write $C_{\\text{eq}}$ and $K_{\\text{eq}}$ when dielectric slabs ($A_i, K_i$) are placed side-by-side perpendicular to the plates (in parallel).',
    back: '$C_{\\text{eq}} = \\frac{\\varepsilon_0}{d}(K_1 A_1 + K_2 A_2 + \\dots)$ (capacitors in parallel!). For two slabs of equal area $A/2$: $K_{\\text{eq}} = \\frac{K_1 + K_2}{2}$ (arithmetic mean).'
  },
  {
    id: 'phy-capacitors-15',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Shortcut',
    front: 'How do you calculate capacitance when dielectric constant $K$ varies continuously along plate separation $x$ vs along plate width $y$?',
    back: 'Varying along $x$ (from $0$ to $d$, series elements): $\\frac{1}{C} = \\int_0^d \\frac{dx}{\\varepsilon_0 A K(x)}$. Varying along $y$ (from $0$ to $b$, parallel elements): $C = \\int_0^b \\frac{\\varepsilon_0 K(y) L\\,dy}{d}$.'
  },
  {
    id: 'phy-capacitors-16',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Concept',
    front: 'A dielectric slab $K$ is fully inserted into a charged capacitor with the battery DISCONNECTED. How do $Q, C, V, E, U$ change?',
    back: 'Battery disconnected $\\Rightarrow Q = \\text{const}$! Then: $C \\to KC$, $V \\to V/K$, $E \\to E/K$, $U = \\frac{Q^2}{2C} \\to U/K$ (energy DECREASES because the capacitor pulls the slab in, doing positive work!).'
  },
  {
    id: 'phy-capacitors-17',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Concept',
    front: 'A dielectric slab $K$ is fully inserted into a capacitor with the battery CONNECTED. How do $V, C, Q, E, U$ change?',
    back: 'Battery connected $\\Rightarrow V = \\text{const}$! Then: $C \\to KC$, $Q \\to KQ$, $E = V/d = \\text{const}$, $U = \\frac{1}{2}CV^2 \\to KU$ (energy INCREASES by $(K-1)U_0$, battery does work $W_b = 2(K-1)U_0$, half goes to pulling slab in!).'
  },
  {
    id: 'phy-capacitors-18',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'JEE Trap',
    front: 'Plate separation $d$ is doubled slowly. Compare changes in force $F$, energy $U$, and external work $W_{\\text{ext}}$ when battery is DISCONNECTED vs CONNECTED.',
    back: 'Disconnected ($Q$ const): $C\\to C/2$, $V\\to 2V$, $E$ const, $F = \\frac{Q^2}{2\\varepsilon_0 A}$ CONST, $U \\to 2U$, $W_{\\text{ext}} = +U_0$. Connected ($V$ const): $C\\to C/2$, $Q\\to Q/2$, $E\\to E/2$, $F\\to F/4$, $U\\to U/2$, $W_{\\text{ext}} = +\\frac{1}{2}U_0$ (you STILL do positive work pulling attracting plates apart!).'
  },
  {
    id: 'phy-capacitors-19',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Formula',
    front: 'What is the induced bound surface charge $q_b$ on a dielectric slab of constant $K$ inserted between capacitor plates carrying free charge $\\pm q$?',
    back: '$q_b = q\\left(1 - \\frac{1}{K}\\right)$ (and $\\sigma_b = \\sigma\\left(1 - \\frac{1}{K}\\right)$), opposite in sign to the adjacent plate\'s free charge. Check: $K=1$ (air) $\\Rightarrow q_b = 0$; $K \\to \\infty$ (metal) $\\Rightarrow q_b = q$.'
  },
  {
    id: 'phy-capacitors-20',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Formula',
    front: 'Write the pulling force on a dielectric slab partially inserted into a parallel plate capacitor (width $b$, gap $d$) at constant $V$ vs constant $Q$.',
    back: 'Constant $V$: $F = +\\frac{1}{2}V^2\\frac{dC}{dx} = \\frac{\\varepsilon_0 b(K-1)V^2}{2d}$ (CONSTANT inward force independent of $x$!). Constant $Q$: $F = +\\frac{Q^2}{2C^2}\\frac{dC}{dx}$ (inward, decreases as slab goes further in). Both pull the slab IN!'
  },
  {
    id: 'phy-capacitors-21',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Shortcut',
    front: 'How do you find the maximum safe voltage that can be applied across two series capacitors rated $(C_1, V_1)$ and $(C_2, V_2)$?',
    back: 'In series, both carry the SAME charge $q$. Find the limiting charge $q_{\\max} = \\min(C_1 V_1,\\, C_2 V_2)$ so neither breaks down. Then $V_{\\text{safe,max}} = \\frac{q_{\\max}}{C_{\\text{eq}}} = q_{\\max}\\left(\\frac{1}{C_1} + \\frac{1}{C_2}\\right)$!'
  },
  {
    id: 'phy-capacitors-22',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Formula',
    front: 'Two charged capacitors $(C_1, V_1)$ and $(C_2, V_2)$ are connected in parallel with LIKE polarity plates together. Find common potential $V_c$ and heat lost $\\Delta H$.',
    back: '$V_c = \\frac{C_1 V_1 + C_2 V_2}{C_1 + C_2}$, and heat dissipated $\\Delta H = U_i - U_f = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 - V_2)^2$. Zero heat is lost ONLY if $V_1 = V_2$.'
  },
  {
    id: 'phy-capacitors-23',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'JEE Trap',
    front: 'What changes in $V_c$ and heat lost $\\Delta H$ if two charged capacitors $(C_1, V_1)$ and $(C_2, V_2)$ are connected with OPPOSITE polarity plates together?',
    back: 'Net charge subtracts! $V_c = \\frac{|C_1 V_1 - C_2 V_2|}{C_1 + C_2}$, and $\\Delta H = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 + V_2)^2$ (PLUS sign inside!). Even if $V_1 = V_2$ and $C_1 = C_2$, $V_c = 0$ and ALL initial energy is lost as heat!'
  },
  {
    id: 'phy-capacitors-24',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Shortcut',
    front: 'State the universal master equation for heat dissipated in ANY capacitor switching circuit containing batteries.',
    back: '$H = W_{\\text{batteries}} + U_{\\text{initial}} - U_{\\text{final}}$, where $W_{\\text{battery}} = \\sum \\Delta q_i E_i$ (positive if charge $\\Delta q_i$ leaves the positive terminal of battery $E_i$, negative if pushed into it!). Works for every single JEE switching problem!'
  },
  {
    id: 'phy-capacitors-25',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'JEE Trap',
    front: 'A capacitor $C$ already charged to voltage $V$ has its battery disconnected and reconnected with REVERSED polarity. How much heat is dissipated?',
    back: 'Plate charge flips from $-CV$ to $+CV$, so charge flowing through the battery is $\\Delta q = 2CV$! Battery work $W_b = (2CV)V = 2CV^2$. Since $U_i = U_f = \\frac{1}{2}CV^2$, heat lost is $H = W_b + U_i - U_f = 2CV^2$ (4 times normal charging heat!).'
  },
  {
    id: 'phy-capacitors-26',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Graph',
    front: 'Write $q(t)$, $V_C(t)$, and $I(t)$ for charging an uncharged capacitor in a series RC circuit with battery $E$.',
    back: '$q(t) = CE\\left(1 - e^{-t/\\tau}\\right)$, $V_C(t) = E\\left(1 - e^{-t/\\tau}\\right)$, and $I(t) = \\frac{E}{R}e^{-t/\\tau}$, where time constant $\\tau = RC$. At $t = \\tau$: $q = 0.632\\,q_0$ and $I = 0.368\\,I_0$.',
    diagram: 'phy-rc-charging'
  },
  {
    id: 'phy-capacitors-27',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Formula',
    front: 'Write $q(t)$ and $I(t)$ for discharging a capacitor (initial charge $q_0$) through resistor $R$, and the total heat generated.',
    back: '$q(t) = q_0 e^{-t/\\tau}$ and $|I(t)| = \\frac{q_0}{RC}e^{-t/\\tau}$ with $\\tau = RC$. At $t = \\tau$, charge falls to $q_0/e \\approx 36.8\\%$. Total heat dissipated in $R$ as $t\\to\\infty$ equals $\\frac{q_0^2}{2C}$.'
  },
  {
    id: 'phy-capacitors-28',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Shortcut',
    front: 'How do you find the time constant $\\tau$ of a complex multi-resistor RC circuit containing one capacitor $C$?',
    back: 'Deactivate all independent sources (replace ideal batteries with SHORT CIRCUITS), then find the Thevenin equivalent resistance $R_{\\text{eq}}$ between the two terminals of the capacitor. Time constant is simply $\\tau = R_{\\text{eq}} C$!'
  },
  {
    id: 'phy-capacitors-29',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Concept',
    front: 'How do you analyze an RC circuit at $t = 0^+$ (immediately after the switch is closed)?',
    back: 'Because voltage across a capacitor cannot jump instantaneously ($q(0^+) = q(0^-)$): an UNCHARGED capacitor acts as a SHORT CIRCUIT (connecting wire, $V_C = 0$), while a pre-charged capacitor acts as an ideal battery of voltage $V_0 = q_0/C$.'
  },
  {
    id: 'phy-capacitors-30',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Concept',
    front: 'How do you analyze an RC circuit in steady state ($t \\to \\infty$)?',
    back: 'In DC steady state, a fully charged capacitor acts as an OPEN CIRCUIT (broken wire: current through the capacitor branch is ZERO!). Compute the node voltages of the remaining resistive network; the capacitor voltage equals the potential difference across its two connection nodes.'
  },
  {
    id: 'phy-capacitors-31',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Shortcut',
    front: 'Give the time taken for an RC capacitor to charge to $50\\%$, $75\\%$, and $99\\%$ of $q_0$ (or energy to reach $25\\%$ of $U_{\\max}$).',
    back: '$50\\%$ charge: $t = \\tau\\ln 2 \\approx 0.693\\tau$. $75\\%$ charge: $t = \\tau\\ln 4 = 2\\tau\\ln 2$. $99\\%$ charge: $t = \\tau\\ln 100 \\approx 4.6\\tau$. Since $U \\propto q^2$, $25\\%$ of max energy occurs at $50\\%$ charge ($t = \\tau\\ln 2$); $50\\%$ energy at $q = q_0/\\sqrt{2}$.'
  },
  {
    id: 'phy-capacitors-32',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Formula',
    front: 'How do you find the heat dissipated in resistor $R$ during a finite charging time $t$ (before steady state)?',
    back: 'Do NOT integrate $I^2 R\\,dt$! Use energy conservation: $H(t) = W_b(t) - U(t) = q(t)E - \\frac{q(t)^2}{2C}$. Instantaneous power in $R$ is $I^2 R$; rate of energy storage in $C$ is $\\frac{q}{C}I = V_C I$ (max at $q = q_0/2$, i.e. $t = \\tau\\ln 2$!).'
  },
  {
    id: 'phy-capacitors-33',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Shortcut',
    front: 'When a charged capacitor discharges through two resistors $R_1, R_2$ in series vs parallel, in what ratio is total heat divided?',
    back: 'Series (same $I$ at every instant, $P = I^2 R$): heat divides DIRECTLY as $H_1 : H_2 = R_1 : R_2$. Parallel (same $V$ at every instant, $P = V^2/R$): heat divides INVERSELY as $H_1 : H_2 = R_2 : R_1$.'
  },
  {
    id: 'phy-capacitors-34',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Shortcut',
    front: 'How do you solve an infinite ladder network of identical capacitors (series $C_1$ on top rail, parallel $C_2$ vertical rungs)?',
    back: 'Because the ladder is infinite, removing the first section leaves $C_{\\text{eq}}$ unchanged! Thus $C_{\\text{eq}} = \\frac{C_1(C_2 + C_{\\text{eq}})}{C_1 + C_2 + C_{\\text{eq}}} \\Rightarrow C_{\\text{eq}}^2 + C_2 C_{\\text{eq}} - C_1 C_2 = 0$, giving $C_{\\text{eq}} = \\frac{-C_2 + \\sqrt{C_2^2 + 4C_1 C_2}}{2}$ (for $C_1 = C_2 = C$: $\\frac{\\sqrt{5}-1}{2}C$).'
  },
  {
    id: 'phy-capacitors-35',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'Concept',
    front: 'How do mirror symmetry and folding symmetry simplify symmetric capacitor networks?',
    back: 'Perpendicular (mirror) symmetry: all nodes on the perpendicular bisector of AB are at the SAME potential $\\frac{V_A+V_B}{2}$ — any capacitor lying ON that plane carries zero charge and can be removed! Parallel (folding) symmetry: mirrored nodes have identical potentials and can be folded/merged in parallel.'
  },
  {
    id: 'phy-capacitors-36',
    chapterId: 'phy-capacitors',
    subject: 'physics',
    chapter: 'Capacitors',
    tag: 'JEE Trap',
    front: 'A very thin uncharged conducting metal foil (thickness $t \\to 0$) is inserted parallel to the plates of a capacitor ($A, d$). How does $C$ change?',
    back: 'NO CHANGE at all! Using $C = \\frac{\\varepsilon_0 A}{d - t}$ with $t \\to 0$ gives $C = \\frac{\\varepsilon_0 A}{d}$. Physically, it splits $C$ into two series capacitors of gaps $d_1, d_2$ ($d_1+d_2=d$): $\\frac{1}{C_{\\text{eq}}} = \\frac{d_1}{\\varepsilon_0 A} + \\frac{d_2}{\\varepsilon_0 A} = \\frac{d}{\\varepsilon_0 A}$.'
  },

  // =========================================================================
  // 6. CURRENT ELECTRICITY (36 cards)
  // =========================================================================
  {
    id: 'phy-current-01',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'Concept',
    front: 'Why is electric current $I = dq/dt$ a scalar even though it has both magnitude and direction?',
    back: 'Because electric current obeys ordinary algebraic (scalar) addition at junctions ($I = I_1 + I_2$, independent of the angle between wires), NOT vector addition! Current density $\\vec{J}$, however, IS a vector ($I = \\int \\vec{J}\\cdot d\\vec{A}$).'
  },
  {
    id: 'phy-current-02',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'Formula',
    front: 'Relate current $I$ to drift velocity $v_d$, and write $v_d$ in terms of electric field $E$ and relaxation time $\\tau$.',
    back: '$I = n e A v_d$ and $\\vec{v}_d = -\\frac{e\\vec{E}\\tau}{m}$, where $n$ is free-electron number density ($\\sim 10^{28}\\text{ m}^{-3}$ in metals). Typical $v_d \\sim 10^{-4}\\text{ m/s}$, whereas thermal speed $\\sim 10^5\\text{ m/s}$ and electric signal propagates at $\\sim c$.'
  },
  {
    id: 'phy-current-03',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'Formula',
    front: 'Define mobility $\\mu$, write the microscopic form of Ohm\'s law, and express resistivity $\\rho$ in terms of $n$ and $\\tau$.',
    back: 'Mobility $\\mu = \\frac{|v_d|}{E} = \\frac{e\\tau}{m}$ (SI unit: $\\text{m}^2\\text{V}^{-1}\\text{s}^{-1}$). Microscopic Ohm\'s law: $\\vec{J} = \\sigma\\vec{E} = ne\\mu\\vec{E}$. Resistivity: $\\rho = \\frac{1}{\\sigma} = \\frac{m}{ne^2\\tau}$.'
  },
  {
    id: 'phy-current-04',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'Formula',
    front: 'Write the resistance of a uniform wire and of a truncated solid cone (frustum) of length $L$ and end radii $r_1, r_2$.',
    back: 'Uniform wire: $R = \\rho\\frac{L}{A}$. Truncated cone (current along axis): integrating $dR = \\frac{\\rho\\,dx}{\\pi r(x)^2}$ gives $R = \\frac{\\rho L}{\\pi r_1 r_2}$ (geometric mean of end areas!).'
  },
  {
    id: 'phy-current-05',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'Shortcut',
    front: 'When a metal wire is stretched or drawn uniformly (volume $V = AL = \\text{const}$), how does $R$ scale with $L$, $A$, and radius $r$?',
    back: '$R = \\frac{\\rho L^2}{V} = \\frac{\\rho V}{A^2} \\Rightarrow R \\propto L^2 \\propto \\frac{1}{A^2} \\propto \\frac{1}{r^4}$. For VERY SMALL percentage changes ($< 5\\%$): $\\frac{\\Delta R}{R} \\approx 2\\frac{\\Delta L}{L} = -2\\frac{\\Delta A}{A} = -4\\frac{\\Delta r}{r}$.'
  },
  {
    id: 'phy-current-06',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'JEE Trap',
    front: 'A wire is stretched so its length increases by $100\\%$ (or $20\\%$). Why does $\\Delta R/R = 2\\Delta L/L$ fail here?',
    back: 'The differential approximation $\\Delta R/R \\approx 2\\Delta L/L$ fails for large changes! Always use exact ratios: $R_2/R_1 = (L_2/L_1)^2$. For $+100\\%$ ($L_2 = 2L_1$): $R_2 = 4R_1 \\Rightarrow +300\\%$ (NOT $200\\%$!). For $+20\\%$ ($1.2L_1$): $R_2 = 1.44R_1 \\Rightarrow +44\\%$.'
  },
  {
    id: 'phy-current-07',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'NCERT Fact',
    front: 'How does resistivity $\\rho$ vary with temperature for metals, semiconductors, and standard resistor alloys (Manganin, Constantan, Nichrome)?',
    back: '$\\rho(T) = \\rho_0[1 + \\alpha(T - T_0)]$. Metals: $\\alpha > 0$ ($\\tau$ decreases as lattice vibrations rise). Semiconductors/insulators: $\\alpha < 0$ ($n$ grows exponentially with $T$). Manganin & Constantan: very small $\\alpha \\approx 0$ and high $\\rho$, ideal for standard resistors & meter bridge wire.'
  },
  {
    id: 'phy-current-08',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'Shortcut',
    front: 'What condition makes the equivalent resistance of two resistors ($R_1, \\alpha_1$) and ($R_2, \\alpha_2$) independent of temperature?',
    back: 'Series ($R_{\\text{eq}} = R_1 + R_2$): $\\frac{dR_{\\text{eq}}}{dT} = 0 \\Rightarrow R_{10}\\alpha_1 + R_{20}\\alpha_2 = 0$ (one must have $\\alpha > 0$ and the other $\\alpha < 0$, e.g. metal + carbon). Parallel: $\\frac{\\alpha_1}{R_{10}} + \\frac{\\alpha_2}{R_{20}} = 0$.'
  },
  {
    id: 'phy-current-09',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'NCERT Fact',
    front: 'Recall the carbon resistor color code mnemonic and tolerance band values.',
    back: 'BB ROY of Great Britain had a Very Good Wife: Black $0$, Brown $1$, Red $2$, Orange $3$, Yellow $4$, Green $5$, Blue $6$, Violet $7$, Grey $8$, White $9$. Resistance $= (AB)\\times 10^C \\pm D\\%$. Tolerance $D$: Gold $\\pm 5\\%$, Silver $\\pm 10\\%$, No band $\\pm 20\\%$.'
  },
  {
    id: 'phy-current-10',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'Formula',
    front: 'Write the voltage divider (series) and current divider (parallel) shortcuts for two resistors $R_1, R_2$.',
    back: 'Series: $V_1 = \\frac{R_1}{R_1 + R_2}V$, $V_2 = \\frac{R_2}{R_1 + R_2}V$ (direct ratio!). Parallel: $I_1 = \\frac{R_2}{R_1 + R_2}I$, $I_2 = \\frac{R_1}{R_1 + R_2}I$ (inverse ratio — more current flows through the smaller resistance!).'
  },
  {
    id: 'phy-current-11',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'Shortcut',
    front: 'Memorize the equivalent resistance of a 12-resistor cube (each edge $= R$) across: (a) body diagonal, (b) face diagonal, (c) adjacent edge.',
    back: 'Body diagonal: $R_{\\text{eq}} = \\frac{5}{6}R$. Face diagonal: $R_{\\text{eq}} = \\frac{3}{4}R$. Adjacent corners (one edge): $R_{\\text{eq}} = \\frac{7}{12}R$. (Notice ordering: $\\frac{7}{12} < \\frac{3}{4} < \\frac{5}{6}$ as separation increases!)'
  },
  {
    id: 'phy-current-12',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'Concept',
    front: 'State Kirchhoff\'s Current Law (KCL) and Voltage Law (KVL) along with the conservation laws they represent.',
    back: 'KCL (Junction rule): $\\sum I_{\\text{in}} = \\sum I_{\\text{out}}$ — based on conservation of CHARGE. KVL (Loop rule): $\\sum \\Delta V = 0$ around any closed loop — based on conservation of ENERGY (conservative electrostatic field).'
  },
  {
    id: 'phy-current-13',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'Formula',
    front: 'Write the terminal potential difference $V$ of a cell ($E, r$) during discharging, charging, open circuit, and short circuit.',
    back: 'Discharging: $V = E - Ir$ (so $V < E$). Charging: $V = E + Ir$ (so $V > E$). Open circuit ($I=0$): $V = E$. Short circuit ($R=0$): $V = 0$ and $I_{\\text{sc}} = E/r$. Internal resistance: $r = R\\left(\\frac{E}{V} - 1\\right)$.'
  },
  {
    id: 'phy-current-14',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'JEE Trap',
    front: 'Can the terminal potential difference $V$ across a real cell ever be GREATER than its EMF $E$? Can it be ZERO when current is flowing?',
    back: 'YES to both! (1) $V = E + Ir > E$ whenever the cell is being CHARGED (current enters its positive terminal from a higher-voltage source). (2) $V = 0$ when the cell is short-circuited ($I = E/r$), or in a loop of identical cells in series ($V = E - \\frac{nE}{nr}\\cdot r = 0$!).'
  },
  {
    id: 'phy-current-15',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'Formula',
    front: 'Give $E_{\\text{eq}}$ and $r_{\\text{eq}}$ for $n$ identical cells ($E, r$) in series when $m$ of them are accidentally connected with reversed polarity.',
    back: 'Internal resistances ALWAYS add: $r_{\\text{eq}} = nr$. Each reversed cell cancels one forward cell, so $E_{\\text{eq}} = (n - 2m)E$ (NOT $(n - m)E$!).'
  },
  {
    id: 'phy-current-16',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'Formula',
    front: 'Write Millman\'s Theorem ($E_{\\text{eq}}$ and $r_{\\text{eq}}$) for cells $(E_1, r_1), (E_2, r_2), \\dots$ connected in parallel.',
    back: '$\\frac{1}{r_{\\text{eq}}} = \\sum \\frac{1}{r_i}$ and $E_{\\text{eq}} = \\frac{\\sum (\\pm E_i / r_i)}{\\sum (1 / r_i)}$ (take $+E_i$ or $-E_i$ depending on polarity!). For two cells: $E_{\\text{eq}} = \\frac{E_1 r_2 \\pm E_2 r_1}{r_1 + r_2}$, $r_{\\text{eq}} = \\frac{r_1 r_2}{r_1 + r_2}$.'
  },
  {
    id: 'phy-current-17',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'Formula',
    front: 'In a mixed grouping of $m$ parallel rows, each having $n$ identical cells ($E, r$) in series, when is the current through external load $R$ maximum?',
    back: '$I = \\frac{nE}{R + nr/m}$. For a fixed total number of cells $N = mn$, $I$ is maximized when total internal resistance equals external resistance: $R = \\frac{nr}{m}$ (giving $I_{\\max} = \\frac{nE}{2R} = \\frac{mE}{2r}$).'
  },
  {
    id: 'phy-current-18',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'Formula',
    front: 'State the Maximum Power Transfer Theorem for a cell ($E, r$) driving an external resistor $R$, and its efficiency at max power.',
    back: 'Power in load: $P = \\frac{E^2 R}{(R+r)^2}$. Maximum power occurs when $R = r$, with $P_{\\max} = \\frac{E^2}{4r}$. At maximum power transfer, half the power is wasted inside $r$, so efficiency $\\eta = \\frac{R}{R+r} = 50\\%$!'
  },
  {
    id: 'phy-current-19',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'Shortcut',
    front: 'If a battery ($E, r$) delivers the EXACT SAME power to two different external resistances $R_1$ and $R_2$, what is its internal resistance $r$?',
    back: 'From $\\frac{E^2 R_1}{(R_1+r)^2} = \\frac{E^2 R_2}{(R_2+r)^2}$, simplifying directly yields $r = \\sqrt{R_1 R_2}$ (geometric mean of $R_1$ and $R_2$!).'
  },
  {
    id: 'phy-current-20',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'Formula',
    front: 'How do you find the resistance and safe current rating of a bulb marked $(P_{\\text{rated}}, V_{\\text{rated}})$?',
    back: '$R = \\frac{V_{\\text{rated}}^2}{P_{\\text{rated}}}$ and $I_{\\text{safe}} = \\frac{P_{\\text{rated}}}{V_{\\text{rated}}}$. At the same voltage rating, a LOWER wattage bulb (e.g., $40\\text{ W}$) has a HIGHER resistance than a higher wattage bulb ($100\\text{ W}$)!'
  },
  {
    id: 'phy-current-21',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'JEE Trap',
    front: 'A $40\\text{ W}, 220\\text{ V}$ bulb and a $100\\text{ W}, 220\\text{ V}$ bulb are connected in SERIES vs PARALLEL across $220\\text{ V}$. Which glows brighter and which fuses first at high voltage?',
    back: 'Since $R_{40} > R_{100}$: In SERIES (same $I$, $P = I^2 R$), the $40\\text{ W}$ (lower wattage) bulb gets MORE voltage, glows BRIGHTER, and FUSES FIRST! In PARALLEL (same $V$, $P = V^2/R$), the $100\\text{ W}$ bulb glows brighter.'
  },
  {
    id: 'phy-current-22',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'Shortcut',
    front: 'Two heaters/bulbs rated $(P_1, V)$ and $(P_2, V)$ are connected across supply voltage $V$. What is their combined power in series vs parallel?',
    back: 'Series: $\\frac{1}{P_{\\text{series}}} = \\frac{1}{P_1} + \\frac{1}{P_2} \\Rightarrow P_{\\text{series}} = \\frac{P_1 P_2}{P_1 + P_2}$ (time to boil water adds: $t_s = t_1 + t_2$!). Parallel: $P_{\\text{parallel}} = P_1 + P_2$ ($\\frac{1}{t_p} = \\frac{1}{t_1} + \\frac{1}{t_2}$).'
  },
  {
    id: 'phy-current-23',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'Diagram',
    front: 'State the balanced Wheatstone Bridge condition and what happens if the battery and galvanometer are interchanged.',
    back: 'Balance condition: $\\frac{P}{Q} = \\frac{R}{S} \\iff PS = QR$, making $I_G = 0$ (middle branch can be removed or shorted without affecting $R_{\\text{eq}}$). Interchanging the battery and galvanometer PRESERVES balance!',
    diagram: 'phy-wheatstone'
  },
  {
    id: 'phy-current-24',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'Formula',
    front: 'Write the meter bridge balance formula and explain why null point near $l = 50\\text{ cm}$ minimizes measurement error.',
    back: '$\\frac{R}{S} = \\frac{l}{100 - l}$. Differentiating: $\\frac{\\Delta R}{R} = \\frac{100\\,\\Delta l}{l(100 - l)}$. Since $l(100-l)$ is MAXIMUM at $l = 50\\text{ cm}$, fractional error $\\frac{\\Delta R}{R}$ is MINIMUM when the null point is at the midpoint ($50\\text{ cm}$)!'
  },
  {
    id: 'phy-current-25',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'Formula',
    front: 'How do end-corrections $e_1, e_2$ (due to copper-strip contact resistances) modify the meter bridge equation?',
    back: '$\\frac{R}{S} = \\frac{l + e_1}{(100 - l) + e_2}$. To find $e_1, e_2$ experimentally, take two readings by swapping known resistances $R$ and $S$ (giving balance lengths $l_1$ and $l_2$).'
  },
  {
    id: 'phy-current-26',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'Formula',
    front: 'How do you convert a galvanometer ($G, I_g$) into an ammeter of range $0$–$I$, and what is its net resistance?',
    back: 'Connect a LOW resistance shunt $S = \\frac{I_g G}{I - I_g}$ in PARALLEL with $G$ (if $I = nI_g$, $S = \\frac{G}{n-1}$). Net ammeter resistance $R_A = \\frac{GS}{G+S} < S$. Ideal ammeter has $R_A = 0$ and is connected in SERIES.'
  },
  {
    id: 'phy-current-27',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'Formula',
    front: 'How do you convert a galvanometer ($G, I_g$) into a voltmeter of range $0$–$V$, and what is its net resistance?',
    back: 'Connect a HIGH resistance $R = \\frac{V}{I_g} - G$ in SERIES with $G$ (if $V = n V_g$, $R = (n-1)G$). Net voltmeter resistance $R_V = G + R$. Ideal voltmeter has $R_V = \\infty$ and is connected in PARALLEL.'
  },
  {
    id: 'phy-current-28',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'JEE Trap',
    front: 'Why does a real voltmeter always read LESS than the true voltage across resistor $R$, and when is percentage error small?',
    back: 'Connecting real voltmeter $R_V$ in parallel lowers the effective resistance to $\\frac{R R_V}{R + R_V} < R$, reducing the voltage drop across that branch! Similarly, a real ammeter $R_A$ in series increases total resistance and reads LESS than the true current. Error is tiny when $R_V \\gg R$ and $R_A \\ll R$.'
  },
  {
    id: 'phy-current-29',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'Concept',
    front: 'A steady current flows through a metallic conductor of NON-UNIFORM cross-section $A(x)$. Which quantities stay constant and which vary?',
    back: 'Current $I$ is CONSTANT at every cross-section! Therefore: current density $J = I/A \\propto 1/A$, drift velocity $v_d = \\frac{I}{neA} \\propto 1/A$, electric field $E = \\rho J \\propto 1/A$, and power per unit length $I^2\\rho/A \\propto 1/A$ — all are LARGEST at the narrowest section!'
  },
  {
    id: 'phy-current-30',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'Shortcut',
    front: 'Describe the Nodal Analysis shortcut for solving multi-loop DC circuits in one equation.',
    back: 'Pick one junction as reference $0\\text{ V}$, assign unknown potential $V$ to the central node, and write KCL as $\\sum \\frac{V - V_i}{R_i} = 0$ (sum of currents leaving the node = $0$). Instantly gives $V$ without solving simultaneous loop equations!'
  },
  {
    id: 'phy-current-31',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'Concept',
    front: 'How do you use perpendicular (mirror) and parallel (folding) symmetry to find $R_{\\text{eq}}$ of complex resistor grids?',
    back: 'Perpendicular symmetry: every node on the mirror bisector of A and B is at $\\frac{V_A+V_B}{2}$ — remove any resistor lying ALONG the mirror line, or detach crossing wires at the symmetry junction if currents mirror cleanly. Parallel symmetry: fold symmetric halves on top of each other, halving each overlapping resistor.'
  },
  {
    id: 'phy-current-32',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'Shortcut',
    front: 'A heating coil is cut into $n$ equal pieces and all $n$ pieces are connected in parallel across the same voltage $V$. How do $R$, power $P$, and boiling time $t$ change?',
    back: 'Each piece has resistance $R/n$. Putting $n$ pieces in parallel gives $R_{\\text{new}} = \\frac{R}{n^2}$. At constant voltage $V$: $P_{\\text{new}} = \\frac{V^2}{R/n^2} = n^2 P$, so boiling time drops to $t_{\\text{new}} = \\frac{t}{n^2}$!'
  },
  {
    id: 'phy-current-33',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'Concept',
    front: 'How do you find $V_A - V_B$ between two points along a branch carrying current $I$ from $A$ to $B$ through resistors and cells?',
    back: 'Walk from $A$ to $B$: start with $V_A$, subtract $IR$ when moving WITH current (add $IR$ against current), subtract $E$ when going from $+$ to $-$ terminal of a cell (add $E$ from $-$ to $+$), and equate to $V_B$. If a branch is open ($I=0$), $IR=0$ across its resistors!'
  },
  {
    id: 'phy-current-34',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'Shortcut',
    front: 'Give the Delta-to-Star ($\\Delta \\to \\text{Y}$) transformation formula for solving unbalanced bridges.',
    back: 'Replacing a triangle ($R_{12}, R_{23}, R_{31}$) by a star ($R_1, R_2, R_3$): $R_1 = \\frac{R_{12} R_{31}}{R_{12}+R_{23}+R_{31}}$ (product of two adjacent $\\Delta$ arms divided by sum of all three!). For three equal resistors $R$ in $\\Delta$, each Y arm is $R/3$.'
  },
  {
    id: 'phy-current-35',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'NCERT Fact',
    front: 'Give NCERT examples of non-ohmic conductors and identify a material exhibiting a negative differential resistance region.',
    back: 'Non-ohmic devices: p-n junction diode (asymmetric $I$-$V$), tungsten filament at high $I$ (heats up), thermistors, and GaAs (Gallium Arsenide) / tunnel diode. GaAs shows a non-unique $V$ for a given $I$ and a NEGATIVE resistance slope ($dI/dV < 0$)!'
  },
  {
    id: 'phy-current-36',
    chapterId: 'phy-current',
    subject: 'physics',
    chapter: 'Current Electricity',
    tag: 'NCERT Fact',
    front: 'Write the galvanometer resistance $G$ and figure of merit $k$ in the Half-Deflection Method practical.',
    back: 'With high series $R$ (giving deflection $\\theta$) and shunt $S$ closed (giving $\\theta/2$): $G = \\frac{RS}{R - S}$ (reduces to $G \\approx S$ when $R \\gg S$). Figure of merit (current per division): $k = \\frac{E}{(R + G)\\theta}$.'
  },

  // =========================================================================
  // 7. MOVING CHARGES & MAGNETISM (36 cards)
  // =========================================================================
  {
    id: 'phy-magnetism-01',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'Concept',
    front: 'Write the Lorentz force equation and explain why a static magnetic field NEVER changes a charged particle\'s speed or kinetic energy.',
    back: '$\\vec{F} = q(\\vec{E} + \\vec{v} \\times \\vec{B})$. Since magnetic force $\\vec{F}_m = q(\\vec{v} \\times \\vec{B})$ is ALWAYS perpendicular to velocity $\\vec{v}$, instantaneous power $P = \\vec{F}_m \\cdot \\vec{v} = 0 \\Rightarrow W_m = 0$. It only changes direction of $\\vec{v}$, never speed or $K$!'
  },
  {
    id: 'phy-magnetism-02',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'Formula',
    front: 'Write all four equivalent forms for the radius $R$ of a charged particle moving perpendicular to a uniform magnetic field $\\vec{B}$.',
    back: 'From $qvB = \\frac{mv^2}{R}$: $R = \\frac{mv}{qB} = \\frac{p}{qB} = \\frac{\\sqrt{2mK}}{qB} = \\frac{\\sqrt{2mqV}}{qB} = \\frac{1}{B}\\sqrt{\\frac{2mV}{q}}$, where $K$ is kinetic energy and $V$ is accelerating potential.'
  },
  {
    id: 'phy-magnetism-03',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'JEE Trap',
    front: 'Write the time period $T$ and cyclotron frequency $f$ of a charge in uniform $\\vec{B}$. How do they depend on speed $v$ and radius $R$?',
    back: '$T = \\frac{2\\pi m}{qB}$ and $f = \\frac{qB}{2\\pi m}$. TRAP: Both $T$ and $f$ are COMPLETELY INDEPENDENT of speed $v$, kinetic energy $K$, and orbit radius $R$ (in the non-relativistic regime)! Faster particles simply trace larger circles in the exact same time.'
  },
  {
    id: 'phy-magnetism-04',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'Shortcut',
    front: 'Compare the circular orbit radii of proton ($p$), deuteron ($d$), and alpha particle ($\\alpha$) entering uniform $\\vec{B}$ with same: (a) $v$, (b) $p$, (c) $K$, (d) accelerating $V$.',
    back: 'Masses $m = (1, 2, 4)$, charges $q = (1, 1, 2)$. (a) Same $v$ ($R\\propto m/q$): $1 : 2 : 2$. (b) Same momentum $p$ ($R\\propto 1/q$): $2 : 2 : 1$. (c) Same KE ($R\\propto \\sqrt{m}/q$): $1 : \\sqrt{2} : 1$ ($p$ and $\\alpha$ have EQUAL radii!). (d) Same $V$ ($R\\propto \\sqrt{m/q}$): $1 : \\sqrt{2} : \\sqrt{2}$.'
  },
  {
    id: 'phy-magnetism-05',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'Formula',
    front: 'A charge enters uniform $\\vec{B}$ at angle $\\theta$ ($\\ne 0, 90^\\circ$). Give the radius $R$, time period $T$, and pitch $p$ of its helical path.',
    back: 'Decompose $v_\\perp = v\\sin\\theta$ and $v_\\parallel = v\\cos\\theta$. Radius: $R = \\frac{mv\\sin\\theta}{qB}$. Period: $T = \\frac{2\\pi m}{qB}$ (independent of $\\theta$!). Pitch: $p = v_\\parallel T = \\frac{2\\pi m v\\cos\\theta}{qB}$.'
  },
  {
    id: 'phy-magnetism-06',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'Shortcut',
    front: 'A charge enters a uniform magnetic strip of width $d$ perpendicularly. What is the deviation angle $\\theta$ and the condition to reflect back?',
    back: 'If $d < R$: particle exits the far side deflected by $\\sin\\theta = \\frac{d}{R} = \\frac{qBd}{mv}$, spending time $t = \\frac{\\theta}{\\omega}$. If $d \\ge R$: particle completes a semicircle (deflection $180^\\circ$), reflects back out the entry side, spending time $t = \\frac{\\pi m}{qB} = \\frac{T}{2}$!'
  },
  {
    id: 'phy-magnetism-07',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'Formula',
    front: 'State the condition for a charged particle to pass undeflected through mutually perpendicular crossed $\\vec{E}$ and $\\vec{B}$ fields (Velocity Selector).',
    back: '$\\vec{E} + \\vec{v}\\times\\vec{B} = 0 \\Rightarrow qE = qvB \\Rightarrow v = \\frac{E}{B}$ (with $\\vec{v} \\perp \\vec{E} \\perp \\vec{B}$). Completely independent of charge $q$ (magnitude or sign!) and mass $m$.'
  },
  {
    id: 'phy-magnetism-08',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'Concept',
    front: 'Give the resonance condition and maximum kinetic energy of a cyclotron, and explain why it cannot accelerate electrons or neutrons.',
    back: 'Resonance: $f_{\\text{AC}} = \\frac{qB}{2\\pi m}$. Maximum exit KE (dee radius $R$): $K_{\\max} = \\frac{q^2 B^2 R^2}{2m}$. Neutrons: uncharged ($q=0$). Electrons: tiny mass makes them relativistic quickly, increasing $m$ and breaking resonance!'
  },
  {
    id: 'phy-magnetism-09',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'Formula',
    front: 'Write Biot-Savart\'s Law in vector form and state where the magnetic field of a straight current element is zero.',
    back: '$d\\vec{B} = \\frac{\\mu_0}{4\\pi}\\frac{I\\,d\\vec{l}\\times\\vec{r}}{r^3}$ ($|dB| = \\frac{\\mu_0}{4\\pi}\\frac{I\\,dl\\sin\\theta}{r^2}$, with $\\frac{\\mu_0}{4\\pi} = 10^{-7}\\text{ T m A}^{-1}$). Along the axis/extension of a straight wire ($\\theta = 0$ or $\\pi$), $d\\vec{B} = 0$!'
  },
  {
    id: 'phy-magnetism-10',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'Formula',
    front: 'Write the magnetic field of a finite, infinite, and semi-infinite straight wire at perpendicular distance $d$.',
    back: 'Finite wire: $B = \\frac{\\mu_0 I}{4\\pi d}(\\sin\\theta_1 + \\sin\\theta_2)$ (if point lies outside span of wire, use $|\\sin\\theta_1 - \\sin\\theta_2|$). Infinite wire: $B = \\frac{\\mu_0 I}{2\\pi d}$. Semi-infinite (opposite one end): $B = \\frac{\\mu_0 I}{4\\pi d}$.'
  },
  {
    id: 'phy-magnetism-11',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'Formula',
    front: 'Write the magnetic field at the center of a circular arc subtending angle $\\theta$ (radians) and of a full $N$-turn circular coil.',
    back: 'Circular arc of radius $R$: $B = \\frac{\\mu_0 I \\theta}{4\\pi R}$. Semicircle ($\\theta=\\pi$): $B = \\frac{\\mu_0 I}{4R}$. Full $N$-turn circular loop ($\\theta=2\\pi$): $B = \\frac{\\mu_0 N I}{2R}$.'
  },
  {
    id: 'phy-magnetism-12',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'Formula',
    front: 'Write the magnetic field on the axis of a circular coil ($N, I, R$) at distance $x$, plus its far-field ($x \\gg R$) limit and inflection points.',
    back: '$B(x) = \\frac{\\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}$. Ratio: $\\frac{B_{\\text{axis}}}{B_{\\text{center}}} = \\left(1 + \\frac{x^2}{R^2}\\right)^{-3/2}$. Far field ($x \\gg R$): $B \\approx \\frac{\\mu_0}{4\\pi}\\frac{2M}{x^3}$ ($M = NI\\pi R^2$). Inflection points ($\\frac{d^2B}{dx^2}=0$) occur at $x = \\pm\\frac{R}{2}$ (Helmholtz coil separation $= R$!).'
  },
  {
    id: 'phy-magnetism-13',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'Shortcut',
    front: 'Give the magnetic field at the center of a regular $n$-sided polygon carrying current $I$ (especially equilateral triangle & square of side $a$).',
    back: 'With inradius $r = \\frac{a}{2}\\cot(\\pi/n)$: $B = \\frac{n\\mu_0 I}{2\\pi r}\\sin\\left(\\frac{\\pi}{n}\\right)$. Square (side $a$): $B = \\frac{2\\sqrt{2}\\mu_0 I}{\\pi a}$. Equilateral triangle (side $a$): $B = \\frac{9\\mu_0 I}{2\\pi a}$. Regular hexagon (side $a$): $B = \\frac{\\sqrt{3}\\mu_0 I}{\\pi a}$.'
  },
  {
    id: 'phy-magnetism-14',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'JEE Trap',
    front: 'Current $I$ enters a uniform circular ring (or regular polygon) at point A and leaves at any other point B. What is the net magnetic field at the center?',
    back: 'ALWAYS ZERO! The two parallel paths have resistances proportional to their arc lengths ($R_1/R_2 = \\theta_1/\\theta_2$), so currents split inversely: $I_1/I_2 = \\theta_2/\\theta_1 \\Rightarrow I_1\\theta_1 = I_2\\theta_2$. Their opposite fields at the center cancel identically ($B_1 - B_2 = 0$)!'
  },
  {
    id: 'phy-magnetism-15',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'Formula',
    front: 'State Ampere\'s Circuital Law and when it can be used to easily calculate $\\vec{B}$.',
    back: '$\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{enclosed}}$. Valid for all steady currents (note: $\\vec{B}$ on LHS is due to ALL currents, line integral depends only on $I_{\\text{enc}}$). Practically useful when symmetry makes $B$ constant along the Amperian loop (infinite wire, cylinder, solenoid, toroid, sheet).'
  },
  {
    id: 'phy-magnetism-16',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'Graph',
    front: 'Describe $B(r)$ inside and outside a long solid cylindrical wire of radius $R$ carrying uniformly distributed current $I$.',
    back: 'Inside ($r < R$): $I_{\\text{enc}} = I(r^2/R^2) \\Rightarrow B = \\frac{\\mu_0 I r}{2\\pi R^2} = \\frac{\\mu_0 J r}{2} \\propto r$ (straight line from $0$). Outside ($r \\ge R$): $B = \\frac{\\mu_0 I}{2\\pi r} \\propto 1/r$ (hyperbola). Maximum $B = \\frac{\\mu_0 I}{2\\pi R}$ occurs at the surface $r = R$.'
  },
  {
    id: 'phy-magnetism-17',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'Formula',
    front: 'Give $B(r)$ for a long hollow cylindrical pipe (inner radius $R_1$, outer radius $R_2$) carrying steady current $I$.',
    back: 'Inside hollow core ($r < R_1$): $I_{\\text{enc}} = 0 \\Rightarrow B = 0$. Inside wall ($R_1 < r < R_2$): $B = \\frac{\\mu_0 I}{2\\pi r}\\left(\\frac{r^2 - R_1^2}{R_2^2 - R_1^2}\\right)$. Outside ($r \\ge R_2$): $B = \\frac{\\mu_0 I}{2\\pi r}$.'
  },
  {
    id: 'phy-magnetism-18',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'Formula',
    front: 'Write the magnetic field inside an infinitely long solenoid ($n = N/L$ turns/m), at its ends, and for a finite solenoid.',
    back: 'Deep inside long solenoid: $B = \\mu_0 n I$ (uniform, independent of radius $R$). At each open end: $B_{\\text{end}} = \\frac{1}{2}\\mu_0 n I$. Finite solenoid (angles $\\theta_1, \\theta_2$ to axis): $B = \\frac{1}{2}\\mu_0 n I(\\cos\\theta_1 - \\cos\\theta_2)$.'
  },
  {
    id: 'phy-magnetism-19',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'Concept',
    front: 'What is the magnetic field inside the core, in the inner empty space, and outside an ideal toroid ($N$ turns, current $I$)?',
    back: 'Inside the toroid core at radius $r$: $B = \\frac{\\mu_0 N I}{2\\pi r} = \\mu_0 n I$ (note: slightly non-uniform, $B \\propto 1/r$). Both in the central empty space ($r < R_1$, $I_{\\text{enc}}=0$) AND outside the toroid ($r > R_2$, net $I_{\\text{enc}} = NI - NI = 0$): $B = 0$!'
  },
  {
    id: 'phy-magnetism-20',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'Formula',
    front: 'Write the magnetic field near an infinite thin conducting sheet carrying uniform surface current density $K$ (current per unit width).',
    back: '$B = \\frac{1}{2}\\mu_0 K$, completely uniform and independent of distance from the sheet! Direction is parallel to the sheet, perpendicular to $\\vec{K}$, and opposite on the two sides of the sheet.'
  },
  {
    id: 'phy-magnetism-21',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'JEE Trap',
    front: 'How do you find the magnetic force on a curved wire of arbitrary shape in a UNIFORM magnetic field $\\vec{B}$? What about a closed loop?',
    back: '$\\vec{F} = I(\\vec{L}_{\\text{eff}} \\times \\vec{B})$, where $\\vec{L}_{\\text{eff}}$ is simply the straight displacement vector from the start point to the end point of the wire! Therefore, for ANY closed current loop (planar or 3D) in a UNIFORM $\\vec{B}$, $\\vec{L}_{\\text{eff}} = 0 \\Rightarrow \\vec{F}_{\\text{net}} = 0$!'
  },
  {
    id: 'phy-magnetism-22',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'Shortcut',
    front: 'A flexible circular wire loop of radius $R$ carries current $I$ in a perpendicular uniform field $B$ (force directed radially outward). What is the tension $T$ in the wire?',
    back: 'Consider a small arc $R\\,d\\theta$: outward force $IB(R\\,d\\theta) = 2T\\sin(d\\theta/2) \\approx T\\,d\\theta \\Rightarrow T = I B R$ (independent of $\\pi$!).'
  },
  {
    id: 'phy-magnetism-23',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'JEE Trap',
    front: 'Write the force per unit length between two long parallel current-carrying wires and state when they attract vs repel.',
    back: '$\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}$. Currents in the SAME direction ATTRACT; currents in OPPOSITE directions REPEL! (TRAP: opposite rule to like/unlike static electric charges!) Also defines $1\\text{ A}$ ($F/L = 2\\times 10^{-7}\\text{ N/m}$ at $d=1\\text{ m}$).'
  },
  {
    id: 'phy-magnetism-24',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'JEE Trap',
    front: 'Two parallel beams of electrons (or protons) travel in the SAME direction in vacuum. Do they attract or repel overall?',
    back: 'They REPEL! Although the parallel currents produce a magnetic attraction ($F_m$), the electrons also experience electrostatic repulsion ($F_e$). Since $\\frac{F_m}{F_e} = \\frac{v^2}{c^2} < 1$, electrostatic repulsion ALWAYS dominates for free charge beams! (Neutral current wires have $F_e = 0$, so they attract.)'
  },
  {
    id: 'phy-magnetism-25',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'Formula',
    front: 'Define the magnetic dipole moment $\\vec{M}$ of a current loop and write the torque and potential energy in a uniform $\\vec{B}$.',
    back: '$\\vec{M} = N I \\vec{A}$ (right-hand curl rule; unit: $\\text{A m}^2$ or $\\text{J/T}$). Torque: $\\vec{\\tau} = \\vec{M} \\times \\vec{B}$ ($\\tau = NIAB\\sin\\theta$, where $\\theta$ is angle between normal $\\vec{A}$ and $\\vec{B}$, NOT plane and $\\vec{B}$!). Energy: $U = -\\vec{M}\\cdot\\vec{B}$.'
  },
  {
    id: 'phy-magnetism-26',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'Shortcut',
    front: 'State the gyromagnetic ratio $M/L$ for ANY rigid body of uniform charge-to-mass ratio ($q/m$) rotating about an axis.',
    back: '$\\frac{M}{L} = \\frac{q}{2m}$ — universal for a rotating ring, disc, cylinder, hollow sphere, or solid sphere (with uniform $q/m$)! E.g., solid disc ($L = \\frac{1}{2}mR^2\\omega$) instantly gives $M = \\frac{1}{4}q\\omega R^2$; solid sphere gives $M = \\frac{1}{5}q\\omega R^2$.'
  },
  {
    id: 'phy-magnetism-27',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'NCERT Fact',
    front: 'Write the orbital magnetic moment of a revolving electron and the value of the Bohr Magneton $\\mu_B$.',
    back: '$M = I A = \\left(\\frac{ev}{2\\pi r}\\right)(\\pi r^2) = \\frac{evr}{2} = \\frac{e}{2m_e}L$. For Bohr\'s first orbit ($L = h/2\\pi$): $\\mu_B = \\frac{eh}{4\\pi m_e} \\approx 9.27\\times 10^{-24}\\text{ A m}^2$. Note $\\vec{M}$ is ANTI-PARALLEL to $\\vec{L}$ for a negative electron!'
  },
  {
    id: 'phy-magnetism-28',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'JEE Trap',
    front: 'Write current sensitivity $I_s$ and voltage sensitivity $V_s$ of a moving coil galvanometer. If you double the number of turns $N$, what happens to $I_s$ and $V_s$?',
    back: 'Equilibrium $NIAB = k\\theta \\Rightarrow I_s = \\frac{\\theta}{I} = \\frac{NAB}{k}$ and $V_s = \\frac{\\theta}{V} = \\frac{NAB}{kR}$. TRAP: Doubling $N$ doubles coil length and hence doubles resistance $R$! So $I_s$ DOUBLES, while $V_s$ stays UNCHANGED!'
  },
  {
    id: 'phy-magnetism-29',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'NCERT Fact',
    front: 'Why are concave pole pieces and a cylindrical soft iron core used in a Moving Coil Galvanometer?',
    back: 'They produce a RADIAL magnetic field so that the plane of the coil is ALWAYS parallel to $\\vec{B}$ ($\\theta = 90^\\circ$ between $\\vec{A}$ and $\\vec{B}$, $\\sin\\theta = 1$) at every deflection! This makes torque $\\tau = NIAB$ independent of $\\theta$ and gives a linear scale ($I \\propto \\theta$).'
  },
  {
    id: 'phy-magnetism-30',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'Formula',
    front: 'Write the axial & equatorial magnetic fields of a short bar magnet ($M = m\\cdot 2l$) and how $M$ changes when the magnet is cut.',
    back: '$B_{\\text{ax}} = \\frac{\\mu_0}{4\\pi}\\frac{2M}{r^3}$, $B_{\\text{eq}} = \\frac{\\mu_0}{4\\pi}\\frac{M}{r^3}$. Cutting along length into $n$ strips: pole strength $m\\to m/n$, $2l$ same $\\Rightarrow M\\to M/n$. Cutting transversely into $n$ pieces: $m$ same, $2l\\to 2l/n \\Rightarrow M\\to M/n$. Bending straight magnet into semicircle: $M\' = \\frac{2M}{\\pi}$.'
  },
  {
    id: 'phy-magnetism-31',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'Formula',
    front: 'Write the oscillation period of a bar magnet in a uniform field $B$ (vibration magnetometer) and the sum/difference method ratio $M_1/M_2$.',
    back: '$T = 2\\pi\\sqrt{\\frac{I}{MB}}$ (for rectangular bar, $I = \\frac{m(L^2+b^2)}{12}$). Two magnets tied together: like poles ($T_1$, $M_1+M_2$) and unlike poles ($T_2$, $|M_1-M_2|$) give $\\frac{M_1}{M_2} = \\frac{T_2^2 + T_1^2}{T_2^2 - T_1^2}$.'
  },
  {
    id: 'phy-magnetism-32',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'Formula',
    front: 'Relate magnetic field $\\vec{B}$, magnetic intensity $\\vec{H}$, magnetization $\\vec{M}$, susceptibility $\\chi$, and relative permeability $\\mu_r$.',
    back: '$\\vec{B} = \\mu_0(\\vec{H} + \\vec{M}) = \\mu_0\\mu_r\\vec{H}$, where $\\vec{M} = \\chi\\vec{H}$ (magnetic moment per unit volume, unit $\\text{A/m}$) and $\\mu_r = 1 + \\chi$. For a solenoid with core: $H = nI$ (independent of core!), $B = \\mu_0(1+\\chi)nI$.'
  },
  {
    id: 'phy-magnetism-33',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'NCERT Fact',
    front: 'List key properties, $\\chi$ range, temperature dependence, and NCERT examples of DIAMAGNETIC materials.',
    back: '$-1 \\le \\chi < 0$ (small negative), $0 \\le \\mu_r < 1$; weakly REPELLED from strong to weak field; INDEPENDENT of temperature $T$. Examples: Bi, Cu, Pb, Si, $\\text{N}_2$(STP), $\\text{H}_2\\text{O}$, NaCl, Au, Ag. Superconductors are perfect diamagnets ($\\chi = -1, \\mu_r = 0$, Meissner effect!).'
  },
  {
    id: 'phy-magnetism-34',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'NCERT Fact',
    front: 'List key properties, Curie\'s Law, and NCERT examples of PARAMAGNETIC materials.',
    back: '$\\chi$ small positive ($0 < \\chi \\ll 1$), $\\mu_r > 1$; weakly ATTRACTED from weak to strong field; unpaired electron spins. Curie\'s Law: $\\chi = \\frac{C}{T}$ (or $M = C\\frac{B_0}{T}$, holds up to saturation). Examples: Al, Na, Ca, $\\text{O}_2$(STP), $\\text{CuCl}_2$, Pt, Mn.'
  },
  {
    id: 'phy-magnetism-35',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'NCERT Fact',
    front: 'List key properties of FERROMAGNETIC materials, Curie temperature $T_C$, and Curie-Weiss Law.',
    back: '$\\chi \\gg 1$ ($\\sim 10^3$), $\\mu_r \\gg 1$; strongly attracted to strong field due to magnetic DOMAINS; exhibits hysteresis. Above Curie temperature $T_C$, ferromagnets turn PARAMAGNETIC obeying Curie-Weiss Law: $\\chi = \\frac{C}{T - T_C}$ ($T > T_C$). Examples: Fe, Co, Ni, Gd, Alnico.'
  },
  {
    id: 'phy-magnetism-36',
    chapterId: 'phy-magnetism',
    subject: 'physics',
    chapter: 'Moving Charges & Magnetism',
    tag: 'NCERT Fact',
    front: 'Contrast hysteresis properties of soft iron vs hard steel/Alnico and match each to its NCERT device application.',
    back: 'Soft iron: HIGH permeability, HIGH retentivity, LOW coercivity, NARROW hysteresis loop (low hysteresis energy loss per cycle = loop area) $\\to$ transformer cores & electromagnets. Hard steel / Alnico: HIGH retentivity + HIGH coercivity (broad loop) $\\to$ permanent magnets.'
  }
];
